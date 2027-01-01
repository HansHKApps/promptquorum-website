// Magnitude Review: local inference engine that spreads models across GPU, RAM and SSD
// Slug: magnitude-review. Sources read 2026-12-25 (no hands-on testing): magnitude.dev (home, /download, /models, /benchmarks, llms.txt),
// docs.magnitude.dev (macOS, Windows, Linux, CLI only, Docker, hardware, network access, configuration, FAQ), README and releases of
// magnitudedev/magnitude, open issues #355, #383, #460. No privacy policy or terms page found (magnitude.dev/privacy and /terms: 404).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://magnitude.dev",
    "nugget": {
      "angle": "models bigger than your graphics memory",
      "fact": "Magnitude spreads models across GPU memory, RAM and SSD and streams sparse MoE experts so models can exceed GPU memory (maker).",
      "sourceUrl": "https://github.com/magnitudedev/magnitude#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitude LLM Review: Run Models Bigger Than Your GPU",
    "seoTitle": "Magnitude LLM Review: Run Models Bigger Than Your GPU",
    "intro": "[Magnitude](https://magnitude.dev) is a free, Apache 2.0 inference engine and desktop app. Its standout, according to its maker: it spreads a model across GPU memory, system RAM and SSD, so large mixture-of-experts models can run on ordinary Macs and PCs.",
    "metaDescription": "Magnitude LLM review: free engine that streams models from RAM and SSD so they can exceed GPU memory. Setup, hardware limits and common mistakes.",
    "twitterDescription": "Magnitude LLM review: run models larger than your graphics memory and connect your coding agent in one click. Free and Apache 2.0.",
    "audience": "People who want to run open models on their own Mac or PC and need to know the system limits, the privacy position and the known problems before they install Magnitude.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude review",
      "magnitude inference engine",
      "magnitude local ai",
      "magnitude requirements",
      "magnitude dev download",
      "run large models from ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude runs models bigger than your graphics memory by streaming parts of them from RAM and SSD, [according to its maker](https://github.com/magnitudedev/magnitude#readme).** It is free and open source, has a desktop app for macOS, Windows and Linux, and connects coding agents such as Codex, Claude Code and OpenCode with one click.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Magnitude LLM worth trying?",
        "answer": "Yes, if you want to use a model that is larger than your graphics memory with a coding agent on your own machine. Per the maker, Magnitude keeps the busiest parts on the GPU and streams the rest from RAM and SSD.",
        "bullets": [
          "Runs on Apple Silicon (Metal), NVIDIA Ampere and newer (CUDA), Vulkan 1.3 GPUs or CPU only.",
          "A fast NVMe SSD matters when a model spills to disk.",
          "Any GGUF model in a supported family, including ones you already have in LM Studio or Ollama."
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
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What Is Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Set Up Magnitude",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Models in the Magnitude Catalog",
        "anchor": "local-models"
      },
      {
        "label": "Features and API",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Magnitude runs models bigger than your graphics memory by streaming parts of them from RAM and SSD, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "You install one app, it measures your computer, suggests models and lets your coding agent talk to them on your own machine."
          }
        ],
        "items": [
          "Standout: large mixture-of-experts models can exceed your graphics memory, per the maker.",
          "License: Apache 2.0, free, with no paid plan listed.",
          "Version 0.3.60, released on 30 December 2026.",
          "Connects to agents such as Pi, OpenCode, Codex and Claude Code.",
          "Speed figures on the maker’s benchmarks page are its own; measure on your machine.",
          "No privacy policy page was found on the website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Magnitude hands-on. This review is based on the official website, documentation and repository, read on 1 January 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the desktop installer from the [official download page](https://magnitude.dev/download), or install the command line only for a server.**"
        ],
        "columns": [
          "System",
          "How to get it"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon or Intel)",
            "How to get it": "[.dmg installer](https://magnitude.dev/download)"
          },
          {
            "System": "Windows (x64 or ARM64)",
            "How to get it": "[.exe installer](https://magnitude.dev/download)"
          },
          {
            "System": "Linux (x64 or ARM64)",
            "How to get it": "[.deb, .rpm or .pkg.tar.zst](https://magnitude.dev/download); the Arch package is x64 only"
          },
          {
            "System": "Server or terminal",
            "How to get it": "[CLI only install](https://docs.magnitude.dev/installation/cli-only) or [Docker image](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "System": "Website",
            "How to get it": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "System": "Documentation",
            "How to get it": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "System": "Source code",
            "How to get it": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "System": "Privacy policy",
            "How to get it": "No page found on magnitude.dev"
          }
        ],
        "note": "Version reviewed: 0.3.60, published on 30 December 2026. Magnitude is free; model files carry their own licenses."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "What Is Magnitude?",
        "content": [
          "**Magnitude is an inference engine that loads an open model in tiers and serves it to your apps and agents.** Per the maker, the shared layers and busiest parts of a sparse mixture-of-experts model sit in GPU memory, the next tier in RAM and the rest on the SSD.",
          "The code is in [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude), and the website names Magnitude AI Inc. as the copyright holder. The app recommends models after measuring your machine, and the [models page](https://magnitude.dev/models) lists download sizes from about 1 GB to more than 250 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Magnitude",
        "numberedItems": [
          "Download the installer from the [download page](https://magnitude.dev/download) and open it (servers can use the [CLI only install](https://docs.magnitude.dev/installation/cli-only)).",
          "On first start, let Magnitude read your hardware and measure how models run on it.",
          "Choose one of up to three recommended models and click **Download**; Chat opens when the model is loaded.",
          "Open **Connections**, find your agent and click **Connect**.",
          "Choose a model on the agent’s card, copy the command shown and run it from your project folder.",
          "For another device, turn on **Network access** and use the server address and API key."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "columns": [
          "Machine",
          "Acceleration (docs)"
        ],
        "rows": [
          {
            "Machine": "Apple Silicon Mac (macOS 15+)",
            "Acceleration (docs)": "Metal"
          },
          {
            "Machine": "Intel Mac",
            "Acceleration (docs)": "CPU only"
          },
          {
            "Machine": "Windows 10 1809+ / 11",
            "Acceleration (docs)": "CPU, CUDA (Ampere+) or Vulkan 1.3"
          },
          {
            "Machine": "Linux (glibc 2.34+)",
            "Acceleration (docs)": "CPU, CUDA (Ampere+) or Vulkan 1.3"
          }
        ],
        "note": "No fixed minimum memory. Per the docs, ROCm is not used, and several GPUs can share one model."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models in the Magnitude Catalog",
        "columns": [
          "Size class",
          "Examples"
        ],
        "rows": [
          {
            "Size class": "Small",
            "Examples": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "Size class": "Medium",
            "Examples": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "Size class": "Mixture of experts",
            "Examples": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "Size class": "Largest",
            "Examples": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "Examples from the [maker’s model page](https://magnitude.dev/models). Other GGUF files in a supported family also work; run `magnitude models families` to list the families."
      },
      "features": {
        "id": "key-features",
        "title": "Features and API",
        "content": [
          "**These points come from the maker’s documentation.**"
        ],
        "items": [
          "**Local API.** OpenAI- and Anthropic-compatible endpoints on port 10100.",
          "**Closed by default.** The API is reachable only from the same computer until you turn on network access, which uses an API key.",
          "**Agent connections.** One-click setup for Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi and Cline.",
          "**Model choice.** Any GGUF model from Hugging Face in a supported family.",
          "**Automatic tuning.** Kernels and speculative decoding are tuned for your hardware when a model is downloaded.",
          "**Speed figures.** The [benchmarks page](https://magnitude.dev/benchmarks) publishes developer-reported results per machine; treat them as the maker's numbers."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Check what Magnitude found: run `magnitude hardware`.",
          "Keep memory free for other apps: `magnitude memory set --vram-reserve 4G`.",
          "Serve without the desktop app: `magnitude serve`, then `magnitude app open`.",
          "Point your own client at the OpenAI-compatible URL `http://127.0.0.1:10100/inference/v1`."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Magnitude",
        "content": "**Check your operating system and graphics card first, then decide whether the maker's speed figures matter to you.**",
        "items": [
          "System limits: the docs list [macOS 15 or later](https://docs.magnitude.dev/installation/macos), [Windows 10 version 1809 or later](https://docs.magnitude.dev/installation/windows) and [glibc 2.34 or later](https://docs.magnitude.dev/installation/linux) on Linux.",
          "GPU limits: per the [hardware page](https://docs.magnitude.dev/hardware), CUDA is used from NVIDIA Ampere (RTX 30 series) upwards, other GPUs need Vulkan 1.3, and Docker on a Mac runs on the CPU only.",
          "Known problems: a user reported speed far below the estimate on an M1 Max ([issue 383](https://github.com/magnitudedev/magnitude/issues/383), closed on 28 December 2026; it was faster but still under the estimate on 0.3.51), and a Vulkan load failure was still open on 1 January 2027 ([issue 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "Privacy: the maker says prompts, files and models stay on your machine. We found no privacy policy or terms page, and the website itself uses analytics.",
          "Alternatives: [Strata](/power-local-llm/strata-review) for another engine that uses the SSD, [KoboldCpp](/power-local-llm/koboldcpp-review) for a long-standing single-file runner."
        ],
        "note": "The bug reports are individual user reports on specific versions."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Expecting streamed models to be as fast as models that fit: the docs say streaming from RAM or SSD is slower than running fully in GPU memory.",
          "Adding RAM to GPU memory in your head: a PC with 64 GB of RAM and an 8 GB card still has 8 GB of GPU memory.",
          "Running it in Docker on a Mac and expecting GPU speed: the container runs on the CPU; use the macOS app.",
          "Getting **Connection refused** from another device: network access is off, Magnitude is not running or the address is wrong.",
          "Taking a slow first reply as a fault: the model loads on demand after it has been idle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "When it fits better"
        ],
        "rows": [
          {
            "Tool": "[Strata](/power-local-llm/strata-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "MIT",
            "When it fits better": "You want another engine that places large models across GPU, RAM and SSD"
          },
          {
            "Tool": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "AGPL-3.0",
            "When it fits better": "You want one portable program with many settings"
          },
          {
            "Tool": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "Apache 2.0",
            "When it fits better": "You want a local server with AMD hardware in focus"
          },
          {
            "Tool": "[Rapid-MLX](/power-local-llm/rapid-mlx-review)",
            "Platforms": "Mac",
            "License": "Apache 2.0",
            "When it fits better": "You only use a Mac and want an MLX-based server"
          }
        ],
        "note": "Check current platforms and licenses on each project page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "How does Magnitude run models bigger than my memory?",
            "a": "According to the maker, many large open models are sparse mixture-of-experts models where only a small part works on each token. Magnitude keeps the most used parts in GPU memory, the next tier in RAM and the rest on the SSD, and fetches them ahead of time."
          },
          {
            "q": "Does Magnitude need Ollama or LM Studio?",
            "a": "No. The maker says it has its own inference engine, so neither program is required."
          },
          {
            "q": "Does it work without internet?",
            "a": "The documentation says no connection is needed once a model is downloaded. Downloads and updates still use the network."
          },
          {
            "q": "Will streaming from the SSD wear the drive out?",
            "a": "The maker says streaming only reads from the SSD and therefore causes no flash wear; this is a developer statement."
          },
          {
            "q": "Can another computer use it?",
            "a": "Yes, after you turn on network access in the settings and use the generated API key."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Magnitude is worth a try if your models are bigger than your graphics memory and you want a coding agent to use them locally. It is at version 0.3.x, changes quickly, has an open Vulkan loading report and shows no privacy policy page, so start with a model you can easily remove and measure the speed yourself."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Magnitude website](https://magnitude.dev), [download page](https://magnitude.dev/download), [models](https://magnitude.dev/models) and [benchmarks](https://magnitude.dev/benchmarks), read 1 January 2027.",
          "[Magnitude documentation](https://docs.magnitude.dev), installation, hardware, network access and FAQ pages, read 1 January 2027.",
          "[GitHub repository](https://github.com/magnitudedev/magnitude), README, releases and issues 355, 383 and 460, read 1 January 2027.",
          "[Magnitude quick start](https://docs.magnitude.dev/get-started)",
          "[Magnitude hardware guide](https://docs.magnitude.dev/hardware)",
          "[Magnitude network access guide](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Strata Review](/power-local-llm/strata-review) — large models across GPU, RAM and SSD.",
          "[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a portable runner for local models.",
          "[Lemonade Review](/power-local-llm/lemonade-review) — a local model server.",
          "[Rapid-MLX Review](/power-local-llm/rapid-mlx-review) — a server for Apple Silicon.",
          "[Local AI Software Directory](/directory) — the full list of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Magnitude LLM Review: Run Models Bigger Than Your GPU",
      "description": "Magnitude LLM review: free engine that streams models from RAM and SSD so they can exceed GPU memory. Setup, hardware limits and common mistakes.",
      "url": "https://www.promptquorum.com/power-local-llm/magnitude-review",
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
        "audienceType": "People who run open models on their own computer"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Magnitude",
          "url": "https://magnitude.dev",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.3.60",
          "license": "https://www.apache.org/licenses/LICENSE-2.0"
        },
        {
          "@type": "Thing",
          "name": "Local inference engine"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/magnitude-review"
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
          "name": "Magnitude Review",
          "item": "https://www.promptquorum.com/power-local-llm/magnitude-review"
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
    "title": "Magnitude LLM Review: Modelle größer als Ihre GPU",
    "seoTitle": "Magnitude LLM Review: Modelle größer als Ihre GPU",
    "intro": "[Magnitude](https://magnitude.dev) ist eine kostenlose Inferenz-Engine mit Desktop-App unter Apache 2.0. Das Besondere laut Hersteller: Sie verteilt ein Modell auf Grafikspeicher, Arbeitsspeicher und SSD, sodass große Mixture-of-Experts-Modelle auf gewöhnlichen Macs und PCs laufen können.",
    "metaDescription": "Magnitude LLM Review: kostenlose Engine, die Modelle aus RAM und SSD nachlädt, sodass sie größer als der Grafikspeicher sein dürfen. Einrichtung, Fehler.",
    "twitterDescription": "Magnitude LLM Review: Modelle größer als der Grafikspeicher ausführen und den Coding-Agenten mit einem Klick verbinden. Kostenlos, Apache 2.0.",
    "audience": "Für Menschen, die offene Modelle als lokale KI auf dem eigenen Mac oder PC betreiben wollen und vor der Installation Systemgrenzen, Datenschutzlage und bekannte Probleme kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude erfahrungen",
      "magnitude inferenz engine",
      "magnitude lokale ki",
      "magnitude systemanforderungen",
      "magnitude download",
      "große modelle von ssd ausführen"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude führt Modelle aus, die größer als Ihr Grafikspeicher sind, indem es Teile davon aus RAM und SSD nachlädt, [so der Hersteller](https://github.com/magnitudedev/magnitude#readme).** Die Engine ist kostenlos und quelloffen, hat eine Desktop-App für macOS, Windows und Linux und verbindet Coding-Agenten wie Codex, Claude Code und OpenCode mit einem Klick.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Magnitude LLM?",
        "answer": "Ja, wenn Sie ein Modell, das größer als Ihr Grafikspeicher ist, mit einem Coding-Agenten auf dem eigenen Rechner nutzen möchten. Laut Hersteller bleiben die meistgenutzten Teile auf der GPU, der Rest kommt aus RAM und SSD.",
        "bullets": [
          "Läuft auf Apple Silicon (Metal), NVIDIA ab Ampere (CUDA), GPUs mit Vulkan 1.3 oder nur auf der CPU.",
          "Eine schnelle NVMe-SSD zählt, sobald ein Modell auf die SSD ausweicht.",
          "Jedes GGUF-Modell einer unterstützten Familie, auch bereits vorhandene aus LM Studio oder Ollama."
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
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Was ist Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Magnitude einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle im Magnitude-Katalog",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen und API",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Magnitude führt Modelle aus, die größer als Ihr Grafikspeicher sind, indem es Teile davon aus RAM und SSD nachlädt, so der Hersteller."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App, sie misst Ihren Rechner, schlägt Modelle vor und lässt Ihren Coding-Agenten auf dem eigenen Gerät damit arbeiten."
          }
        ],
        "items": [
          "Besonderheit: Große Mixture-of-Experts-Modelle dürfen laut Hersteller größer als der Grafikspeicher sein.",
          "Lizenz: Apache 2.0, kostenlos, kein Bezahltarif angegeben.",
          "Version 0.3.60, veröffentlicht am 30. Dezember 2026.",
          "Verbindet sich mit Agenten wie Pi, OpenCode, Codex und Claude Code.",
          "Die Tempowerte auf der Benchmark-Seite stammen vom Hersteller; messen Sie auf Ihrem Rechner.",
          "Auf der Website wurde keine Datenschutzerklärung gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Magnitude nicht selbst getestet. Diese Review beruht auf Website, Dokumentation und Repository, gelesen am 1. Januar 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": [
          "**Laden Sie das Installationsprogramm von der [offiziellen Downloadseite](https://magnitude.dev/download) oder installieren Sie für einen Server nur die Kommandozeile.**"
        ],
        "columns": [
          "System",
          "Bezugsweg"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon oder Intel)",
            "Bezugsweg": "[.dmg-Installer](https://magnitude.dev/download)"
          },
          {
            "System": "Windows (x64 oder ARM64)",
            "Bezugsweg": "[.exe-Installer](https://magnitude.dev/download)"
          },
          {
            "System": "Linux (x64 oder ARM64)",
            "Bezugsweg": "[.deb, .rpm oder .pkg.tar.zst](https://magnitude.dev/download); das Arch-Paket gibt es nur für x64"
          },
          {
            "System": "Server oder Terminal",
            "Bezugsweg": "[Nur-CLI-Installation](https://docs.magnitude.dev/installation/cli-only) oder [Docker-Image](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "System": "Website",
            "Bezugsweg": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "System": "Dokumentation",
            "Bezugsweg": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "System": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "System": "Datenschutz",
            "Bezugsweg": "Keine Seite auf magnitude.dev gefunden"
          }
        ],
        "note": "Geprüfte Version: 0.3.60, veröffentlicht am 30. Dezember 2026. Magnitude ist kostenlos; Modelldateien haben eigene Lizenzen."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Was ist Magnitude?",
        "content": [
          "**Magnitude ist eine Inferenz-Engine, die ein offenes Modell stufenweise lädt und Ihren Apps und Agenten bereitstellt.** Laut Hersteller liegen die gemeinsamen Schichten und die meistgenutzten Teile eines dünn besetzten Mixture-of-Experts-Modells im Grafikspeicher, die nächste Stufe im RAM und der Rest auf der SSD.",
          "Der Code liegt unter [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude), als Rechteinhaber nennt die Website die Magnitude AI Inc. Die App empfiehlt Modelle, nachdem sie Ihren Rechner vermessen hat; die [Modellseite](https://magnitude.dev/models) nennt Downloadgrößen von rund 1 GB bis mehr als 250 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Magnitude einrichten",
        "numberedItems": [
          "Laden Sie das Installationsprogramm von der [Downloadseite](https://magnitude.dev/download) und öffnen Sie es (Server: [reine CLI-Installation](https://docs.magnitude.dev/installation/cli-only)).",
          "Beim ersten Start liest Magnitude Ihre Hardware aus und misst, wie Modelle darauf laufen.",
          "Wählen Sie eines von bis zu drei empfohlenen Modellen und klicken Sie auf **Download**; ist es geladen, öffnet sich Chat.",
          "Öffnen Sie **Connections**, suchen Sie Ihren Agenten und klicken Sie auf **Connect**.",
          "Wählen Sie auf der Karte ein Modell, kopieren Sie den Befehl und führen Sie ihn im Projektordner aus.",
          "Für ein anderes Gerät schalten Sie **Network access** ein und verwenden Serveradresse und API-Schlüssel."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "columns": [
          "Rechner",
          "Beschleunigung (Doku)"
        ],
        "rows": [
          {
            "Rechner": "Mac mit Apple Silicon (macOS 15+)",
            "Beschleunigung (Doku)": "Metal"
          },
          {
            "Rechner": "Intel-Mac",
            "Beschleunigung (Doku)": "nur CPU"
          },
          {
            "Rechner": "Windows 10 1809+ / 11",
            "Beschleunigung (Doku)": "CPU, CUDA (ab Ampere) oder Vulkan 1.3"
          },
          {
            "Rechner": "Linux (glibc 2.34+)",
            "Beschleunigung (Doku)": "CPU, CUDA (ab Ampere) oder Vulkan 1.3"
          }
        ],
        "note": "Kein festes Mindestmaß an Speicher. ROCm wird laut Doku nicht genutzt; mehrere GPUs können sich ein Modell teilen."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle im Magnitude-Katalog",
        "columns": [
          "Größenklasse",
          "Beispiele"
        ],
        "rows": [
          {
            "Größenklasse": "Klein",
            "Beispiele": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "Größenklasse": "Mittel",
            "Beispiele": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "Größenklasse": "Mixture of Experts",
            "Beispiele": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "Größenklasse": "Am größten",
            "Beispiele": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "Beispiele von der [Modellseite des Herstellers](https://magnitude.dev/models). Andere GGUF-Dateien einer unterstützten Familie funktionieren ebenfalls; `magnitude models families` listet die Familien."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und API",
        "content": [
          "**Diese Punkte stammen aus der Dokumentation des Herstellers.**"
        ],
        "items": [
          "**Lokale API.** OpenAI- und Anthropic-kompatible Endpunkte auf Port 10100.",
          "**Standardmäßig geschlossen.** Die API ist nur vom selben Rechner erreichbar, bis Sie den Netzwerkzugriff mit API-Schlüssel einschalten.",
          "**Agenten-Anbindung.** Einrichtung per Klick für Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi und Cline.",
          "**Modellwahl.** Jedes GGUF-Modell von Hugging Face aus einer unterstützten Familie.",
          "**Automatisches Tuning.** Kernel und spekulatives Decoding werden beim Modell-Download auf Ihre Hardware abgestimmt.",
          "**Tempoangaben.** Die [Benchmark-Seite](https://magnitude.dev/benchmarks) zeigt Herstellerwerte je Rechner; lesen Sie sie als Angaben des Anbieters."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Erkannte Hardware anzeigen: `magnitude hardware`.",
          "Speicher für andere Programme freihalten: `magnitude memory set --vram-reserve 4G`.",
          "Ohne Desktop-App starten: `magnitude serve`, danach `magnitude app open`.",
          "Eigenen Client auf die OpenAI-kompatible Adresse `http://127.0.0.1:10100/inference/v1` richten."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Magnitude",
        "content": "**Prüfen Sie zuerst Betriebssystem und Grafikkarte und entscheiden Sie dann, wie viel Ihnen die Tempoangaben des Herstellers bedeuten.**",
        "items": [
          "Systemgrenzen: Die Dokumentation nennt [macOS 15 oder neuer](https://docs.magnitude.dev/installation/macos), [Windows 10 Version 1809 oder neuer](https://docs.magnitude.dev/installation/windows) und unter Linux [glibc 2.34 oder neuer](https://docs.magnitude.dev/installation/linux).",
          "GPU-Grenzen: Laut [Hardware-Seite](https://docs.magnitude.dev/hardware) wird CUDA ab NVIDIA Ampere (RTX-30-Serie) genutzt, andere GPUs brauchen Vulkan 1.3, und Docker auf dem Mac rechnet nur auf der CPU.",
          "Bekannte Probleme: Ein Nutzer meldete auf einem M1 Max deutlich weniger Tempo als geschätzt ([Issue 383](https://github.com/magnitudedev/magnitude/issues/383), am 28. Dezember 2026 geschlossen; mit 0.3.51 schneller, aber unter der Schätzung), und ein Vulkan-Ladefehler war am 1. Januar 2027 noch offen ([Issue 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "Datenschutz: Laut Hersteller bleiben Eingaben, Dateien und Modelle auf Ihrem Gerät. Eine Datenschutzerklärung oder Nutzungsbedingungen haben wir nicht gefunden, und die Website selbst setzt Analyse-Werkzeuge ein.",
          "Alternativen: [Strata](/de/power-local-llm/strata-review) als weitere Engine, die die SSD nutzt, [KoboldCpp](/de/power-local-llm/koboldcpp-review) als etabliertes Ein-Datei-Programm."
        ],
        "note": "Die Fehlerberichte sind einzelne Nutzermeldungen zu bestimmten Versionen."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Bei nachgeladenen Modellen volles Tempo erwarten: Laut Doku ist das Nachladen aus RAM oder SSD langsamer als ein Lauf komplett im Grafikspeicher.",
          "RAM zum Grafikspeicher addieren: Ein PC mit 64 GB RAM und 8-GB-Karte hat weiterhin 8 GB Grafikspeicher.",
          "Unter Docker auf dem Mac GPU-Tempo erwarten: Der Container läuft auf der CPU; nutzen Sie die macOS-App.",
          "**Connection refused** von einem anderen Gerät: Netzwerkzugriff ist aus, Magnitude läuft nicht oder die Adresse stimmt nicht.",
          "Eine langsame erste Antwort für einen Fehler halten: Nach Leerlauf wird das Modell erst bei Bedarf geladen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Lizenz",
          "Passt besser, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "[Strata](/de/power-local-llm/strata-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie eine weitere Engine suchen, die große Modelle auf GPU, RAM und SSD verteilt"
          },
          {
            "Werkzeug": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "AGPL-3.0",
            "Passt besser, wenn": "Sie ein portables Programm mit vielen Einstellungen wollen"
          },
          {
            "Werkzeug": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "Apache 2.0",
            "Passt besser, wenn": "Sie einen lokalen Server mit Schwerpunkt auf AMD-Hardware suchen"
          },
          {
            "Werkzeug": "[Rapid-MLX](/de/power-local-llm/rapid-mlx-review)",
            "Plattformen": "Mac",
            "Lizenz": "Apache 2.0",
            "Passt besser, wenn": "Sie nur den Mac nutzen und einen MLX-Server wollen"
          }
        ],
        "note": "Prüfen Sie Plattformen und Lizenzen auf den Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Wie führt Magnitude Modelle aus, die größer als mein Speicher sind?",
            "a": "Laut Hersteller sind viele große offene Modelle dünn besetzte Mixture-of-Experts-Modelle, bei denen pro Token nur ein kleiner Teil arbeitet. Magnitude hält die meistgenutzten Teile im Grafikspeicher, die nächsten im RAM und den Rest auf der SSD und lädt sie vorausschauend."
          },
          {
            "q": "Braucht Magnitude Ollama oder LM Studio?",
            "a": "Nein. Laut Hersteller bringt es eine eigene Inferenz-Engine mit, keines der beiden Programme ist nötig."
          },
          {
            "q": "Funktioniert es ohne Internet?",
            "a": "Laut Dokumentation ist nach dem Modell-Download keine Verbindung nötig. Downloads und Updates laufen weiterhin über das Netz."
          },
          {
            "q": "Nutzt das Streaming die SSD ab?",
            "a": "Der Hersteller sagt, beim Streaming werde nur gelesen, deshalb entstehe kein Flash-Verschleiß; das ist eine Herstellerangabe."
          },
          {
            "q": "Kann ein anderer Rechner darauf zugreifen?",
            "a": "Ja, nachdem Sie den Netzwerkzugriff in den Einstellungen aktiviert haben und den erzeugten API-Schlüssel verwenden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Magnitude ist einen Versuch wert, wenn Ihre Modelle größer als der Grafikspeicher sind und ein Coding-Agent sie lokal nutzen soll. Es steht bei Version 0.3.x, ändert sich schnell, hat eine offene Meldung zum Laden unter Vulkan und keine Datenschutzerklärung: Beginnen Sie mit einem leicht löschbaren Modell und messen Sie das Tempo selbst."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Magnitude-Website](https://magnitude.dev), [Downloadseite](https://magnitude.dev/download), [Modelle](https://magnitude.dev/models) und [Benchmarks](https://magnitude.dev/benchmarks), gelesen am 1. Januar 2027.",
          "[Magnitude-Dokumentation](https://docs.magnitude.dev), Seiten zu Installation, Hardware, Netzwerkzugriff und FAQ, gelesen am 1. Januar 2027.",
          "[GitHub-Repository](https://github.com/magnitudedev/magnitude), README, Releases und Issues 355, 383 und 460, gelesen am 1. Januar 2027.",
          "[Magnitude-Schnellstart](https://docs.magnitude.dev/get-started)",
          "[Magnitude-Hardwareleitfaden](https://docs.magnitude.dev/hardware)",
          "[Magnitude-Leitfaden Netzwerkzugriff](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Strata im Überblick](/de/power-local-llm/strata-review) — große Modelle auf GPU, RAM und SSD.",
          "[KoboldCpp im Überblick](/de/power-local-llm/koboldcpp-review) — portables Programm für lokale Modelle.",
          "[Lemonade im Überblick](/de/power-local-llm/lemonade-review) — lokaler Modellserver.",
          "[Rapid-MLX im Überblick](/de/power-local-llm/rapid-mlx-review) — Server für Apple Silicon.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle Werkzeuge für lokale KI."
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
    "title": "Magnitude LLM Review : des modèles plus gros que le GPU",
    "seoTitle": "Magnitude LLM Review : des modèles plus gros que le GPU",
    "intro": "[Magnitude](https://magnitude.dev) est un moteur d’inférence gratuit avec application de bureau, sous Apache 2.0. Son atout, selon l’éditeur : il répartit un modèle entre mémoire graphique, RAM et SSD, si bien que de grands modèles mixture-of-experts peuvent tourner sur des Mac et PC courants.",
    "metaDescription": "Magnitude LLM Review : moteur gratuit qui lit des parties du modèle depuis la RAM et le SSD, au-delà de la mémoire graphique. Installation et limites.",
    "twitterDescription": "Magnitude LLM Review : exécutez des modèles plus gros que votre mémoire graphique et connectez votre agent de code en un clic. Gratuit, Apache 2.0.",
    "audience": "Pour les personnes qui veulent faire tourner des modèles ouverts en IA locale sur leur Mac ou PC et connaître avant l’installation les limites système, la confidentialité et les problèmes connus.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude avis",
      "magnitude moteur d’inférence",
      "magnitude ia locale",
      "magnitude configuration requise",
      "magnitude télécharger",
      "modèles sur ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude exécute des modèles plus gros que votre mémoire graphique en lisant une partie depuis la RAM et le SSD, [selon l’éditeur](https://github.com/magnitudedev/magnitude#readme).** Gratuit et open source, il propose une application pour macOS, Windows et Linux et connecte en un clic des agents de code comme Codex, Claude Code et OpenCode.",
    "quickAnswerTop": {
      "fr": {
        "question": "Magnitude LLM vaut-il l’essai ?",
        "answer": "Oui, si vous voulez faire utiliser par un agent de code, sur votre machine, un modèle plus gros que votre mémoire graphique. Selon l’éditeur, les parties les plus sollicitées restent sur le GPU et le reste vient de la RAM et du SSD.",
        "bullets": [
          "Fonctionne sur Apple Silicon (Metal), NVIDIA Ampere ou plus récent (CUDA), GPU Vulkan 1.3 ou CPU seul.",
          "Un SSD NVMe rapide compte quand le modèle s’appuie sur le disque.",
          "Tout modèle GGUF d’une famille prise en charge, y compris ceux déjà présents dans LM Studio ou Ollama."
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
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Qu’est-ce que Magnitude ?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Installer Magnitude",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux du catalogue Magnitude",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions et API",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternatives",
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
            "text": "Magnitude exécute des modèles plus gros que votre mémoire graphique en lisant une partie depuis la RAM et le SSD, selon l’éditeur."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application, elle mesure votre ordinateur, propose des modèles et laisse votre agent de code les utiliser sur la machine."
          }
        ],
        "items": [
          "Atout : selon l’éditeur, de grands modèles mixture-of-experts peuvent dépasser la mémoire graphique.",
          "Licence Apache 2.0, gratuit, aucune offre payante affichée.",
          "Version 0.3.60, publiée le 30 décembre 2026.",
          "Se connecte à des agents comme Pi, OpenCode, Codex et Claude Code.",
          "Les vitesses de la page de benchmarks viennent de l’éditeur ; mesurez sur votre machine.",
          "Aucune politique de confidentialité trouvée sur le site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Magnitude. Cette review s’appuie sur le site officiel, la documentation et le dépôt, consultés le 1er janvier 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Téléchargez l’installateur sur la [page officielle](https://magnitude.dev/download), ou installez seulement la ligne de commande sur un serveur.**"
        ],
        "columns": [
          "Système",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Système": "macOS (Apple Silicon ou Intel)",
            "Comment l’obtenir": "[installateur .dmg](https://magnitude.dev/download)"
          },
          {
            "Système": "Windows (x64 ou ARM64)",
            "Comment l’obtenir": "[installateur .exe](https://magnitude.dev/download)"
          },
          {
            "Système": "Linux (x64 ou ARM64)",
            "Comment l’obtenir": "[.deb, .rpm ou .pkg.tar.zst](https://magnitude.dev/download) ; le paquet Arch n’existe qu’en x64"
          },
          {
            "Système": "Serveur ou terminal",
            "Comment l’obtenir": "[CLI seule](https://docs.magnitude.dev/installation/cli-only) ou [image Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Système": "Site officiel",
            "Comment l’obtenir": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Système": "Documentation",
            "Comment l’obtenir": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Système": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Système": "Confidentialité",
            "Comment l’obtenir": "Aucune page trouvée sur magnitude.dev"
          }
        ],
        "note": "Version examinée : 0.3.60, publiée le 30 décembre 2026. Magnitude est gratuit ; les modèles ont leurs propres licences."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Qu’est-ce que Magnitude ?",
        "content": [
          "**Magnitude est un moteur d’inférence qui charge un modèle ouvert par paliers et le sert à vos applications et agents.** Selon l’éditeur, les couches communes et les parties les plus sollicitées d’un modèle clairsemé à experts restent en mémoire graphique, le palier suivant en RAM et le reste sur le SSD.",
          "Le code est dans [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) et le site désigne Magnitude AI Inc. comme titulaire des droits. L’application recommande des modèles après avoir mesuré la machine ; la [page des modèles](https://magnitude.dev/models) indique des téléchargements d’environ 1 Go à plus de 250 Go."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Magnitude",
        "numberedItems": [
          "Téléchargez l’installateur depuis la [page de téléchargement](https://magnitude.dev/download) et ouvrez-le (serveur : [CLI seule](https://docs.magnitude.dev/installation/cli-only)).",
          "Au premier lancement, Magnitude lit votre matériel et mesure le comportement des modèles.",
          "Choisissez l’un des trois modèles recommandés au plus et cliquez sur **Download** ; Chat s’ouvre une fois le modèle chargé.",
          "Ouvrez **Connections**, trouvez votre agent et cliquez sur **Connect**.",
          "Choisissez un modèle sur sa carte, copiez la commande et lancez-la depuis le dossier du projet.",
          "Pour un autre appareil, activez **Network access** et utilisez l’adresse du serveur et la clé API."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "columns": [
          "Machine",
          "Accélération (doc)"
        ],
        "rows": [
          {
            "Machine": "Mac Apple Silicon (macOS 15+)",
            "Accélération (doc)": "Metal"
          },
          {
            "Machine": "Mac Intel",
            "Accélération (doc)": "CPU seul"
          },
          {
            "Machine": "Windows 10 1809+ / 11",
            "Accélération (doc)": "CPU, CUDA (Ampere+) ou Vulkan 1.3"
          },
          {
            "Machine": "Linux (glibc 2.34+)",
            "Accélération (doc)": "CPU, CUDA (Ampere+) ou Vulkan 1.3"
          }
        ],
        "note": "Aucun minimum de mémoire fixe. D’après la doc, ROCm n’est pas utilisé et plusieurs GPU peuvent partager un modèle."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux du catalogue Magnitude",
        "columns": [
          "Taille",
          "Exemples"
        ],
        "rows": [
          {
            "Taille": "Petits",
            "Exemples": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "Taille": "Moyens",
            "Exemples": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "Taille": "Mixture of experts",
            "Exemples": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "Taille": "Les plus grands",
            "Exemples": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "Exemples tirés de la [page des modèles](https://magnitude.dev/models). D’autres fichiers GGUF d’une famille prise en charge conviennent aussi ; `magnitude models families` liste les familles."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et API",
        "content": [
          "**Ces points viennent de la documentation de l’éditeur.**"
        ],
        "items": [
          "**API locale.** Points d’accès compatibles OpenAI et Anthropic sur le port 10100.",
          "**Fermée par défaut.** L’API n’est accessible que depuis la même machine tant que vous n’activez pas l’accès réseau avec clé API.",
          "**Agents.** Configuration en un clic pour Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi et Cline.",
          "**Choix des modèles.** Tout modèle GGUF de Hugging Face d’une famille prise en charge.",
          "**Réglage automatique.** Noyaux et décodage spéculatif sont ajustés à votre matériel au téléchargement du modèle.",
          "**Vitesses.** La [page de benchmarks](https://magnitude.dev/benchmarks) publie des résultats de l’éditeur par machine ; ce sont ses chiffres."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Voir le matériel détecté : `magnitude hardware`.",
          "Garder de la mémoire pour d’autres applications : `magnitude memory set --vram-reserve 4G`.",
          "Servir sans l’application : `magnitude serve`, puis `magnitude app open`.",
          "Pointer votre client vers l’adresse compatible OpenAI `http://127.0.0.1:10100/inference/v1`."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Magnitude",
        "content": "**Vérifiez d’abord le système et la carte graphique, puis voyez quel poids donner aux vitesses annoncées par l’éditeur.**",
        "items": [
          "Limites système : la documentation indique [macOS 15 ou plus récent](https://docs.magnitude.dev/installation/macos), [Windows 10 version 1809 ou plus récent](https://docs.magnitude.dev/installation/windows) et [glibc 2.34 ou plus](https://docs.magnitude.dev/installation/linux) sous Linux.",
          "Limites GPU : selon la [page matériel](https://docs.magnitude.dev/hardware), CUDA sert à partir de NVIDIA Ampere (série RTX 30), les autres GPU demandent Vulkan 1.3 et Docker sur Mac calcule sur le CPU seul.",
          "Problèmes connus : un utilisateur a signalé une vitesse bien inférieure à l’estimation sur M1 Max ([ticket 383](https://github.com/magnitudedev/magnitude/issues/383), fermé le 28 décembre 2026 ; plus rapide en 0.3.51 mais sous l’estimation) et un échec de chargement Vulkan restait ouvert le 1er janvier 2027 ([ticket 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "Confidentialité : l’éditeur affirme que requêtes, fichiers et modèles restent sur votre machine. Nous n’avons trouvé ni politique de confidentialité ni conditions, et le site utilise des outils d’analyse.",
          "Alternatives : [Strata](/fr/power-local-llm/strata-review), autre moteur qui exploite le SSD, ou [KoboldCpp](/fr/power-local-llm/koboldcpp-review), exécutable unique établi."
        ],
        "note": "Ces signalements émanent d’utilisateurs sur des versions précises."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Attendre la même vitesse d’un modèle lu depuis la RAM ou le SSD : la doc indique que c’est plus lent qu’un modèle tenant dans le GPU.",
          "Additionner la RAM et la mémoire graphique : un PC avec 64 Go de RAM et une carte de 8 Go n’a que 8 Go de mémoire graphique.",
          "Espérer la vitesse du GPU avec Docker sur Mac : le conteneur tourne sur le CPU ; utilisez l’application macOS.",
          "**Connection refused** depuis un autre appareil : accès réseau désactivé, Magnitude arrêté ou mauvaise adresse.",
          "Prendre une première réponse lente pour une panne : après une période d’inactivité, le modèle se charge à la demande."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Préférable si"
        ],
        "rows": [
          {
            "Outil": "[Strata](/fr/power-local-llm/strata-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "MIT",
            "Préférable si": "Vous voulez un autre moteur qui répartit de grands modèles entre GPU, RAM et SSD"
          },
          {
            "Outil": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "AGPL-3.0",
            "Préférable si": "Vous voulez un programme portable aux nombreux réglages"
          },
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "Apache 2.0",
            "Préférable si": "Vous cherchez un serveur local orienté matériel AMD"
          },
          {
            "Outil": "[Rapid-MLX](/fr/power-local-llm/rapid-mlx-review)",
            "Plateformes": "Mac",
            "Licence": "Apache 2.0",
            "Préférable si": "Vous n’utilisez que le Mac et voulez un serveur MLX"
          }
        ],
        "note": "Vérifiez plateformes et licences sur chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Comment Magnitude exécute-t-il des modèles plus gros que ma mémoire ?",
            "a": "Selon l’éditeur, beaucoup de grands modèles ouverts sont des mixture-of-experts clairsemés dont seule une petite partie travaille à chaque token. Magnitude garde les parties les plus utilisées en mémoire graphique, les suivantes en RAM et le reste sur le SSD, et les charge à l’avance."
          },
          {
            "q": "Magnitude a-t-il besoin d’Ollama ou de LM Studio ?",
            "a": "Non. L’éditeur indique qu’il embarque son propre moteur, aucun des deux n’est nécessaire."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "Selon la documentation, aucune connexion n’est nécessaire une fois le modèle téléchargé. Téléchargements et mises à jour passent toujours par le réseau."
          },
          {
            "q": "La lecture depuis le SSD l’use-t-elle ?",
            "a": "L’éditeur affirme que la diffusion ne fait que lire et n’use donc pas la mémoire flash ; c’est une déclaration de sa part."
          },
          {
            "q": "Un autre ordinateur peut-il l’utiliser ?",
            "a": "Oui, après activation de l’accès réseau dans les réglages et avec la clé API générée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Magnitude mérite un essai si vos modèles dépassent la mémoire graphique et qu’un agent de code doit les utiliser en local. En version 0.3.x, il évolue vite, a un signalement ouvert sur le chargement Vulkan et n’affiche pas de politique de confidentialité : commencez par un modèle facile à supprimer et mesurez la vitesse."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site Magnitude](https://magnitude.dev), [téléchargement](https://magnitude.dev/download), [modèles](https://magnitude.dev/models) et [benchmarks](https://magnitude.dev/benchmarks), consultés le 1er janvier 2027.",
          "[Documentation Magnitude](https://docs.magnitude.dev), pages installation, matériel, accès réseau et FAQ, consultées le 1er janvier 2027.",
          "[Dépôt GitHub](https://github.com/magnitudedev/magnitude), README, versions et tickets 355, 383 et 460, consultés le 1er janvier 2027.",
          "[Démarrage rapide de Magnitude](https://docs.magnitude.dev/get-started)",
          "[Guide matériel de Magnitude](https://docs.magnitude.dev/hardware)",
          "[Guide d’accès réseau de Magnitude](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Strata](/fr/power-local-llm/strata-review) — grands modèles sur GPU, RAM et SSD.",
          "[Présentation de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — programme portable pour modèles locaux.",
          "[Présentation de Lemonade](/fr/power-local-llm/lemonade-review) — serveur de modèles local.",
          "[Présentation de Rapid-MLX](/fr/power-local-llm/rapid-mlx-review) — serveur pour Apple Silicon.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    "title": "Magnitude LLM Review: modelos mayores que tu GPU",
    "seoTitle": "Magnitude LLM Review: modelos mayores que tu GPU",
    "intro": "[Magnitude](https://magnitude.dev) es un motor de inferencia gratuito con app de escritorio, bajo Apache 2.0. Lo que destaca, según su creador: reparte un modelo entre memoria gráfica, RAM y SSD, de modo que grandes modelos mixture-of-experts pueden funcionar en Mac y PC corrientes.",
    "metaDescription": "Magnitude LLM Review: motor gratuito que lee partes del modelo desde RAM y SSD, así puede superar la memoria gráfica. Instalación, límites y errores.",
    "twitterDescription": "Magnitude LLM Review: ejecuta modelos mayores que tu memoria gráfica y conecta tu agente de código con un clic. Gratis, Apache 2.0.",
    "audience": "Para quienes quieren ejecutar modelos abiertos como IA local en su Mac o PC y conocer antes de instalar los límites del sistema, la privacidad y los problemas conocidos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude opiniones",
      "magnitude motor de inferencia",
      "magnitude ia local",
      "requisitos de magnitude",
      "descargar magnitude",
      "modelos desde ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude ejecuta modelos más grandes que tu memoria gráfica leyendo partes desde la RAM y el SSD, [según su creador](https://github.com/magnitudedev/magnitude#readme).** Es gratuito y de código abierto, tiene app de escritorio para macOS, Windows y Linux y conecta agentes de código como Codex, Claude Code y OpenCode con un clic.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vale la pena probar Magnitude LLM?",
        "answer": "Sí, si quieres usar con un agente de código, en tu equipo, un modelo más grande que tu memoria gráfica. Según el creador, las partes más usadas quedan en la GPU y el resto llega desde la RAM y el SSD.",
        "bullets": [
          "Funciona en Apple Silicon (Metal), NVIDIA Ampere o posterior (CUDA), GPU con Vulkan 1.3 o solo con CPU.",
          "Un SSD NVMe rápido importa cuando el modelo se apoya en el disco.",
          "Cualquier modelo GGUF de una familia compatible, incluidos los que ya tengas en LM Studio u Ollama."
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
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "¿Qué es Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Cómo instalar Magnitude",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales del catálogo de Magnitude",
        "anchor": "local-models"
      },
      {
        "label": "Funciones y API",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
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
            "text": "Magnitude ejecuta modelos más grandes que tu memoria gráfica leyendo partes desde la RAM y el SSD, según su creador."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app, mide tu equipo, sugiere modelos y deja que tu agente de código los use en tu propia máquina."
          }
        ],
        "items": [
          "Lo que destaca: según el creador, grandes modelos mixture-of-experts pueden superar la memoria gráfica.",
          "Licencia Apache 2.0, gratis, sin plan de pago anunciado.",
          "Versión 0.3.60, publicada el 30 de diciembre de 2026.",
          "Se conecta a agentes como Pi, OpenCode, Codex y Claude Code.",
          "Las cifras de velocidad de la página de benchmarks son del creador; mide en tu equipo.",
          "No se encontró política de privacidad en la web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Magnitude. Esta review se basa en la web oficial, la documentación y el repositorio, leídos el 1 de enero de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el instalador en la [página oficial](https://magnitude.dev/download), o instala solo la línea de comandos en un servidor.**"
        ],
        "columns": [
          "Sistema",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon o Intel)",
            "Cómo obtenerlo": "[instalador .dmg](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Windows (x64 o ARM64)",
            "Cómo obtenerlo": "[instalador .exe](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Linux (x64 o ARM64)",
            "Cómo obtenerlo": "[.deb, .rpm o .pkg.tar.zst](https://magnitude.dev/download); el paquete de Arch es solo x64"
          },
          {
            "Sistema": "Servidor o terminal",
            "Cómo obtenerlo": "[solo CLI](https://docs.magnitude.dev/installation/cli-only) o [imagen Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Sistema": "Web oficial",
            "Cómo obtenerlo": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Sistema": "Documentación",
            "Cómo obtenerlo": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Sistema": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Sistema": "Privacidad",
            "Cómo obtenerlo": "No se encontró página en magnitude.dev"
          }
        ],
        "note": "Versión revisada: 0.3.60, publicada el 30 de diciembre de 2026. Magnitude es gratuito; cada modelo tiene su licencia."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "¿Qué es Magnitude?",
        "content": [
          "**Magnitude es un motor de inferencia que carga un modelo abierto por niveles y lo sirve a tus apps y agentes.** Según el creador, las capas compartidas y las partes más usadas de un modelo disperso de expertos quedan en la memoria gráfica, el siguiente nivel en la RAM y el resto en el SSD.",
          "El código está en [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) y la web nombra a Magnitude AI Inc. como titular de los derechos. La app recomienda modelos tras medir tu equipo; la [página de modelos](https://magnitude.dev/models) indica descargas de aproximadamente 1 GB a más de 250 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Magnitude",
        "numberedItems": [
          "Descarga el instalador desde la [página de descarga](https://magnitude.dev/download) y ábrelo (en servidores, [solo CLI](https://docs.magnitude.dev/installation/cli-only)).",
          "En el primer arranque, Magnitude lee tu hardware y mide cómo funcionan los modelos.",
          "Elige uno de hasta tres modelos recomendados y pulsa **Download**; al cargarse se abre Chat.",
          "Abre **Connections**, busca tu agente y pulsa **Connect**.",
          "Elige un modelo en su tarjeta, copia el comando y ejecútalo desde la carpeta del proyecto.",
          "Para otro dispositivo, activa **Network access** y usa la dirección del servidor y la clave API."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Equipo",
          "Aceleración (docs)"
        ],
        "rows": [
          {
            "Equipo": "Mac Apple Silicon (macOS 15+)",
            "Aceleración (docs)": "Metal"
          },
          {
            "Equipo": "Mac Intel",
            "Aceleración (docs)": "solo CPU"
          },
          {
            "Equipo": "Windows 10 1809+ / 11",
            "Aceleración (docs)": "CPU, CUDA (Ampere+) o Vulkan 1.3"
          },
          {
            "Equipo": "Linux (glibc 2.34+)",
            "Aceleración (docs)": "CPU, CUDA (Ampere+) o Vulkan 1.3"
          }
        ],
        "note": "No hay un mínimo fijo de memoria. Según la documentación no usa ROCm y varias GPU pueden compartir un modelo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales del catálogo de Magnitude",
        "columns": [
          "Tamaño",
          "Ejemplos"
        ],
        "rows": [
          {
            "Tamaño": "Pequeños",
            "Ejemplos": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "Tamaño": "Medianos",
            "Ejemplos": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "Tamaño": "Mixture of experts",
            "Ejemplos": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "Tamaño": "Los mayores",
            "Ejemplos": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "Ejemplos de la [página de modelos](https://magnitude.dev/models). Otros GGUF de una familia compatible también funcionan; `magnitude models families` muestra las familias."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y API",
        "content": [
          "**Estos puntos proceden de la documentación del creador.**"
        ],
        "items": [
          "**API local.** Puntos de acceso compatibles con OpenAI y Anthropic en el puerto 10100.",
          "**Cerrada por defecto.** La API solo es accesible desde el mismo equipo hasta que actives el acceso por red con clave API.",
          "**Agentes.** Configuración con un clic para Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi y Cline.",
          "**Elección de modelos.** Cualquier modelo GGUF de Hugging Face de una familia compatible.",
          "**Ajuste automático.** Los núcleos y la decodificación especulativa se ajustan a tu hardware al descargar el modelo.",
          "**Velocidad.** La [página de benchmarks](https://magnitude.dev/benchmarks) publica resultados del creador por equipo; son sus cifras."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Ver el hardware detectado: `magnitude hardware`.",
          "Reservar memoria para otras apps: `magnitude memory set --vram-reserve 4G`.",
          "Servir sin la app: `magnitude serve` y luego `magnitude app open`.",
          "Apuntar tu cliente a la URL compatible con OpenAI `http://127.0.0.1:10100/inference/v1`."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Magnitude",
        "content": "**Revisa primero el sistema y la tarjeta gráfica, y decide después cuánto peso dar a las cifras de velocidad del creador.**",
        "items": [
          "Límites del sistema: la documentación indica [macOS 15 o posterior](https://docs.magnitude.dev/installation/macos), [Windows 10 versión 1809 o posterior](https://docs.magnitude.dev/installation/windows) y [glibc 2.34 o posterior](https://docs.magnitude.dev/installation/linux) en Linux.",
          "Límites de GPU: según la [página de hardware](https://docs.magnitude.dev/hardware), CUDA se usa desde NVIDIA Ampere (serie RTX 30), otras GPU necesitan Vulkan 1.3 y Docker en Mac calcula solo con CPU.",
          "Problemas conocidos: un usuario informó de una velocidad muy inferior a la estimada en un M1 Max ([issue 383](https://github.com/magnitudedev/magnitude/issues/383), cerrado el 28 de diciembre de 2026; con 0.3.51 fue más rápido pero por debajo de la estimación) y un fallo de carga con Vulkan seguía abierto el 1 de enero de 2027 ([issue 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "Privacidad: el creador afirma que las consultas, los archivos y los modelos se quedan en tu equipo. No encontramos política de privacidad ni condiciones, y la propia web usa analítica.",
          "Alternativas: [Strata](/es/power-local-llm/strata-review), otro motor que aprovecha el SSD, o [KoboldCpp](/es/power-local-llm/koboldcpp-review), un programa consolidado en un solo archivo."
        ],
        "note": "Los avisos son informes de usuarios sobre versiones concretas."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Esperar la misma velocidad con un modelo servido desde RAM o SSD: la documentación dice que es más lento que uno que cabe en la GPU.",
          "Sumar la RAM a la memoria gráfica: un PC con 64 GB de RAM y una gráfica de 8 GB sigue teniendo 8 GB de memoria gráfica.",
          "Esperar velocidad de GPU con Docker en Mac: el contenedor usa la CPU; usa la app de macOS.",
          "**Connection refused** desde otro dispositivo: el acceso de red está apagado, Magnitude no está en marcha o la dirección es incorrecta.",
          "Tomar por fallo una primera respuesta lenta: tras estar inactivo, el modelo se carga al pedirlo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Mejor si"
        ],
        "rows": [
          {
            "Herramienta": "[Strata](/es/power-local-llm/strata-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "MIT",
            "Mejor si": "Buscas otro motor que reparta modelos grandes entre GPU, RAM y SSD"
          },
          {
            "Herramienta": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "AGPL-3.0",
            "Mejor si": "Quieres un programa portátil con muchos ajustes"
          },
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "Apache 2.0",
            "Mejor si": "Buscas un servidor local centrado en hardware AMD"
          },
          {
            "Herramienta": "[Rapid-MLX](/es/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Licencia": "Apache 2.0",
            "Mejor si": "Solo usas Mac y quieres un servidor basado en MLX"
          }
        ],
        "note": "Comprueba plataformas y licencias en cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cómo ejecuta Magnitude modelos más grandes que mi memoria?",
            "a": "Según el creador, muchos modelos abiertos grandes son mixture-of-experts dispersos en los que solo una pequeña parte trabaja en cada token. Magnitude deja lo más usado en la memoria gráfica, lo siguiente en la RAM y el resto en el SSD, y lo carga por adelantado."
          },
          {
            "q": "¿Magnitude necesita Ollama o LM Studio?",
            "a": "No. El creador indica que tiene su propio motor de inferencia, así que no hace falta ninguno."
          },
          {
            "q": "¿Funciona sin Internet?",
            "a": "Según la documentación, no hace falta conexión una vez descargado el modelo. Las descargas y actualizaciones siguen usando la red."
          },
          {
            "q": "¿Leer desde el SSD lo desgasta?",
            "a": "El creador sostiene que la transmisión solo lee y por tanto no desgasta la memoria flash; es una afirmación suya."
          },
          {
            "q": "¿Puede usarlo otro ordenador?",
            "a": "Sí, tras activar el acceso por red en los ajustes y usar la clave API generada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Magnitude merece una prueba si tus modelos superan la memoria gráfica y quieres que un agente de código los use en local. Está en la versión 0.3.x, cambia deprisa, tiene abierto un aviso de carga con Vulkan y no muestra política de privacidad: empieza con un modelo fácil de borrar y mide la velocidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Magnitude](https://magnitude.dev), [descarga](https://magnitude.dev/download), [modelos](https://magnitude.dev/models) y [benchmarks](https://magnitude.dev/benchmarks), leídos el 1 de enero de 2027.",
          "[Documentación de Magnitude](https://docs.magnitude.dev), páginas de instalación, hardware, acceso por red y FAQ, leídas el 1 de enero de 2027.",
          "[Repositorio de GitHub](https://github.com/magnitudedev/magnitude), README, versiones e incidencias 355, 383 y 460, leídos el 1 de enero de 2027.",
          "[Guía de inicio de Magnitude](https://docs.magnitude.dev/get-started)",
          "[Guía de hardware de Magnitude](https://docs.magnitude.dev/hardware)",
          "[Guía de acceso en red de Magnitude](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Strata](/es/power-local-llm/strata-review) — modelos grandes en GPU, RAM y SSD.",
          "[Reseña de KoboldCpp](/es/power-local-llm/koboldcpp-review) — programa portátil para modelos locales.",
          "[Reseña de Lemonade](/es/power-local-llm/lemonade-review) — servidor local de modelos.",
          "[Reseña de Rapid-MLX](/es/power-local-llm/rapid-mlx-review) — servidor para Apple Silicon.",
          "[Directorio de software de IA local](/es/directory) — todas las herramientas de IA local."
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
    "title": "Magnitude LLM Review: modelos maiores que a sua GPU",
    "seoTitle": "Magnitude LLM Review: modelos maiores que a sua GPU",
    "intro": "[Magnitude](https://magnitude.dev) é um motor de inferência gratuito com app de desktop, sob Apache 2.0. O destaque, segundo o criador: ele distribui um modelo entre memória de vídeo, RAM e SSD, de modo que grandes modelos mixture-of-experts podem rodar em Macs e PCs comuns.",
    "metaDescription": "Magnitude LLM Review: motor gratuito que lê partes do modelo da RAM e do SSD, para passar da memória de vídeo. Instalação, limites e erros comuns.",
    "twitterDescription": "Magnitude LLM Review: rode modelos maiores que a memória de vídeo e conecte seu agente de código com um clique. Grátis, Apache 2.0.",
    "audience": "Para quem quer rodar modelos abertos como IA local no próprio Mac ou PC e conhecer, antes de instalar, os limites do sistema, a privacidade e os problemas conhecidos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude análise",
      "magnitude motor de inferência",
      "magnitude ia local",
      "requisitos do magnitude",
      "baixar magnitude",
      "modelos no ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**O Magnitude roda modelos maiores que a sua memória de vídeo lendo partes deles da RAM e do SSD, [segundo o criador](https://github.com/magnitudedev/magnitude#readme).** É gratuito e de código aberto, tem app para macOS, Windows e Linux e conecta agentes de código como Codex, Claude Code e OpenCode com um clique.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena testar o Magnitude LLM?",
        "answer": "Sim, se você quer usar, na sua máquina e com um agente de código, um modelo maior que a memória de vídeo. Segundo o criador, as partes mais usadas ficam na GPU e o resto vem da RAM e do SSD.",
        "bullets": [
          "Roda em Apple Silicon (Metal), NVIDIA Ampere ou mais nova (CUDA), GPUs com Vulkan 1.3 ou só na CPU.",
          "Um SSD NVMe rápido importa quando o modelo recorre ao disco.",
          "Qualquer modelo GGUF de uma família suportada, inclusive os que você já tem no LM Studio ou no Ollama."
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
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que é o Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Como instalar o Magnitude",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais do catálogo do Magnitude",
        "anchor": "local-models"
      },
      {
        "label": "Recursos e API",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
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
            "text": "O Magnitude roda modelos maiores que a sua memória de vídeo lendo partes deles da RAM e do SSD, segundo o criador."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um aplicativo, ele mede seu computador, sugere modelos e deixa seu agente de código usá-los na própria máquina."
          }
        ],
        "items": [
          "Destaque: segundo o criador, grandes modelos mixture-of-experts podem ultrapassar a memória de vídeo.",
          "Licença Apache 2.0, gratuito, sem plano pago anunciado.",
          "Versão 0.3.60, publicada em 30 de dezembro de 2026.",
          "Conecta-se a agentes como Pi, OpenCode, Codex e Claude Code.",
          "Os números de velocidade da página de benchmarks são do criador; meça na sua máquina.",
          "Não encontramos política de privacidade no site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Magnitude na prática. Esta review se baseia no site oficial, na documentação e no repositório, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o instalador na [página oficial](https://magnitude.dev/download) ou instale apenas a linha de comando em um servidor.**"
        ],
        "columns": [
          "Sistema",
          "Como obter"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon ou Intel)",
            "Como obter": "[instalador .dmg](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Windows (x64 ou ARM64)",
            "Como obter": "[instalador .exe](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Linux (x64 ou ARM64)",
            "Como obter": "[.deb, .rpm ou .pkg.tar.zst](https://magnitude.dev/download); o pacote do Arch é só x64"
          },
          {
            "Sistema": "Servidor ou terminal",
            "Como obter": "[apenas CLI](https://docs.magnitude.dev/installation/cli-only) ou [imagem Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Sistema": "Site oficial",
            "Como obter": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Sistema": "Documentação",
            "Como obter": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Sistema": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Sistema": "Privacidade",
            "Como obter": "Nenhuma página encontrada em magnitude.dev"
          }
        ],
        "note": "Versão analisada: 0.3.60, publicada em 30 de dezembro de 2026. O Magnitude é gratuito; cada modelo tem sua licença."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "O que é o Magnitude?",
        "content": [
          "**Magnitude é um motor de inferência que carrega um modelo aberto em camadas e o entrega aos seus aplicativos e agentes.** Segundo o criador, as camadas comuns e as partes mais usadas de um modelo esparso de especialistas ficam na memória de vídeo, o nível seguinte na RAM e o resto no SSD.",
          "O código está em [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) e o site indica a Magnitude AI Inc. como titular dos direitos. O aplicativo recomenda modelos depois de medir o computador; a [página de modelos](https://magnitude.dev/models) informa downloads de cerca de 1 GB a mais de 250 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Magnitude",
        "numberedItems": [
          "Baixe o instalador na [página de download](https://magnitude.dev/download) e abra-o (em servidores, [só CLI](https://docs.magnitude.dev/installation/cli-only)).",
          "Na primeira execução, o Magnitude lê o hardware e mede como os modelos rodam.",
          "Escolha um de até três modelos recomendados e clique em **Download**; ao carregar, o Chat abre.",
          "Abra **Connections**, encontre seu agente e clique em **Connect**.",
          "Escolha um modelo no cartão, copie o comando e execute-o na pasta do projeto.",
          "Para outro aparelho, ative **Network access** e use o endereço do servidor e a chave de API."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Máquina",
          "Aceleração (docs)"
        ],
        "rows": [
          {
            "Máquina": "Mac Apple Silicon (macOS 15+)",
            "Aceleração (docs)": "Metal"
          },
          {
            "Máquina": "Mac Intel",
            "Aceleração (docs)": "só CPU"
          },
          {
            "Máquina": "Windows 10 1809+ / 11",
            "Aceleração (docs)": "CPU, CUDA (Ampere+) ou Vulkan 1.3"
          },
          {
            "Máquina": "Linux (glibc 2.34+)",
            "Aceleração (docs)": "CPU, CUDA (Ampere+) ou Vulkan 1.3"
          }
        ],
        "note": "Não há mínimo fixo de memória. Segundo a documentação, não usa ROCm e várias GPUs podem dividir um modelo."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais do catálogo do Magnitude",
        "columns": [
          "Tamanho",
          "Exemplos"
        ],
        "rows": [
          {
            "Tamanho": "Pequenos",
            "Exemplos": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "Tamanho": "Médios",
            "Exemplos": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "Tamanho": "Mixture of experts",
            "Exemplos": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "Tamanho": "Os maiores",
            "Exemplos": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "Exemplos da [página de modelos](https://magnitude.dev/models). Outros GGUF de uma família suportada também funcionam; `magnitude models families` lista as famílias."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e API",
        "content": [
          "**Estes pontos vêm da documentação do criador.**"
        ],
        "items": [
          "**API local.** Endpoints compatíveis com OpenAI e Anthropic na porta 10100.",
          "**Fechada por padrão.** A API só é acessível no mesmo computador até você ativar o acesso pela rede com chave de API.",
          "**Agentes.** Configuração em um clique para Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi e Cline.",
          "**Escolha de modelos.** Qualquer modelo GGUF do Hugging Face de uma família compatível.",
          "**Ajuste automático.** Kernels e decodificação especulativa são ajustados ao seu hardware no download do modelo.",
          "**Velocidade.** A [página de benchmarks](https://magnitude.dev/benchmarks) publica resultados do criador por máquina; são números dele."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Ver o hardware detectado: `magnitude hardware`.",
          "Reservar memória para outros apps: `magnitude memory set --vram-reserve 4G`.",
          "Servir sem o app: `magnitude serve` e depois `magnitude app open`.",
          "Apontar seu cliente para o endereço compatível com OpenAI `http://127.0.0.1:10100/inference/v1`."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Magnitude",
        "content": "**Confira primeiro o sistema e a placa de vídeo e depois decida quanto pesam os números de velocidade do criador.**",
        "items": [
          "Limites do sistema: a documentação cita [macOS 15 ou mais recente](https://docs.magnitude.dev/installation/macos), [Windows 10 versão 1809 ou mais recente](https://docs.magnitude.dev/installation/windows) e [glibc 2.34 ou mais recente](https://docs.magnitude.dev/installation/linux) no Linux.",
          "Limites de GPU: segundo a [página de hardware](https://docs.magnitude.dev/hardware), CUDA é usado a partir de NVIDIA Ampere (série RTX 30), outras GPUs precisam de Vulkan 1.3 e o Docker no Mac usa só a CPU.",
          "Problemas conhecidos: um usuário relatou velocidade muito abaixo da estimada em um M1 Max ([issue 383](https://github.com/magnitudedev/magnitude/issues/383), fechada em 28 de dezembro de 2026; na 0.3.51 ficou mais rápido, mas abaixo da estimativa) e uma falha de carregamento com Vulkan seguia aberta em 1º de janeiro de 2027 ([issue 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "Privacidade: o criador afirma que prompts, arquivos e modelos ficam na sua máquina. Não achamos política de privacidade nem termos, e o próprio site usa ferramentas de análise.",
          "Alternativas: [Strata](/pt/power-local-llm/strata-review), outro motor que usa o SSD, ou [KoboldCpp](/pt/power-local-llm/koboldcpp-review), um programa consolidado em arquivo único."
        ],
        "note": "Os relatos são de usuários em versões específicas."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Esperar a mesma velocidade de um modelo lido da RAM ou do SSD: a documentação diz que é mais lento que um que cabe na GPU.",
          "Somar a RAM à memória de vídeo: um PC com 64 GB de RAM e placa de 8 GB continua com 8 GB de memória de vídeo.",
          "Esperar velocidade de GPU com Docker no Mac: o contêiner roda na CPU; use o app para macOS.",
          "**Connection refused** em outro aparelho: acesso pela rede desligado, Magnitude parado ou endereço errado.",
          "Achar que uma primeira resposta lenta é defeito: depois de ocioso, o modelo carrega sob demanda."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Melhor se"
        ],
        "rows": [
          {
            "Ferramenta": "[Strata](/pt/power-local-llm/strata-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "MIT",
            "Melhor se": "Você quer outro motor que distribua modelos grandes entre GPU, RAM e SSD"
          },
          {
            "Ferramenta": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "AGPL-3.0",
            "Melhor se": "Você quer um programa portátil com muitos ajustes"
          },
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "Apache 2.0",
            "Melhor se": "Você procura um servidor local voltado a hardware AMD"
          },
          {
            "Ferramenta": "[Rapid-MLX](/pt/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Licença": "Apache 2.0",
            "Melhor se": "Você usa apenas Mac e quer um servidor baseado em MLX"
          }
        ],
        "note": "Confira plataformas e licenças em cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Como o Magnitude roda modelos maiores que a minha memória?",
            "a": "Segundo o criador, muitos modelos abertos grandes são mixture-of-experts esparsos em que só uma pequena parte trabalha a cada token. O Magnitude mantém o mais usado na memória de vídeo, o seguinte na RAM e o resto no SSD, e carrega antes de precisar."
          },
          {
            "q": "O Magnitude precisa de Ollama ou LM Studio?",
            "a": "Não. O criador informa que ele tem motor próprio, então nenhum dos dois é necessário."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Segundo a documentação, não é preciso conexão depois de baixar o modelo. Downloads e atualizações continuam usando a rede."
          },
          {
            "q": "Ler do SSD desgasta o disco?",
            "a": "O criador diz que o streaming só lê e por isso não desgasta a memória flash; é uma declaração dele."
          },
          {
            "q": "Outro computador pode usar?",
            "a": "Sim, depois de ativar o acesso pela rede nas configurações e usar a chave de API gerada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale testar o Magnitude se seus modelos não cabem na memória de vídeo e você quer que um agente de código os use localmente. Ele está na versão 0.3.x, muda depressa, tem um relato aberto de carregamento com Vulkan e não mostra política de privacidade: comece com um modelo fácil de apagar e meça a velocidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Magnitude](https://magnitude.dev), [download](https://magnitude.dev/download), [modelos](https://magnitude.dev/models) e [benchmarks](https://magnitude.dev/benchmarks), lidos em 1º de janeiro de 2027.",
          "[Documentação do Magnitude](https://docs.magnitude.dev), páginas de instalação, hardware, acesso pela rede e FAQ, lidas em 1º de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/magnitudedev/magnitude), README, versões e issues 355, 383 e 460, lidos em 1º de janeiro de 2027.",
          "[Início rápido do Magnitude](https://docs.magnitude.dev/get-started)",
          "[Guia de hardware do Magnitude](https://docs.magnitude.dev/hardware)",
          "[Guia de acesso pela rede do Magnitude](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Strata](/pt/power-local-llm/strata-review) — modelos grandes em GPU, RAM e SSD.",
          "[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — programa portátil para modelos locais.",
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review) — servidor local de modelos.",
          "[Análise do Rapid-MLX](/pt/power-local-llm/rapid-mlx-review) — servidor para Apple Silicon.",
          "[Diretório de software de IA local](/pt/directory) — todas as ferramentas de IA local."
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
    "title": "Magnitude LLM レビュー：GPUより大きいモデル",
    "seoTitle": "Magnitude LLM レビュー：GPUより大きいモデル",
    "intro": "[Magnitude](https://magnitude.dev)はApache 2.0の無料推論エンジン兼デスクトップアプリです。開発元によると特長は、モデルをGPUメモリ、RAM、SSDに分散して配置することで、大型のMoE（専門家混合）モデルを一般的なMacやPCで動かせる点です。",
    "metaDescription": "Magnitude LLM レビュー：モデルの一部をRAMやSSDから読み込み、グラフィックメモリを超えるモデルも動かせる無料エンジン。導入手順、対応環境、注意点を解説します。",
    "twitterDescription": "Magnitude LLM レビュー：グラフィックメモリより大きいモデルを動かし、コーディングエージェントをワンクリックで接続。無料、Apache 2.0。",
    "audience": "自分のMacやPCで公開モデルをローカルAIとして動かしたい人向けに、導入前のシステム条件、プライバシー、既知の問題を整理します。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude レビュー",
      "magnitude 推論エンジン",
      "magnitude ローカルAI",
      "magnitude 動作要件",
      "magnitude ダウンロード",
      "SSD 大規模モデル"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**MagnitudeはモデルをRAMやSSDから一部読み込むことで、グラフィックメモリより大きいモデルを動かします（[開発元の説明](https://github.com/magnitudedev/magnitude#readme)）。** 無料のオープンソースで、macOS・Windows・Linux向けのアプリがあり、Codex、Claude Code、OpenCodeなどのコーディングエージェントをワンクリックで接続できます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Magnitude LLMは試す価値がありますか？",
        "answer": "はい。グラフィックメモリに収まらないモデルを、手元の端末でコーディングエージェントに使わせたい場合です。開発元によると、よく使う部分はGPUに置き、残りはRAMとSSDから読み込みます。",
        "bullets": [
          "Apple Silicon（Metal）、Ampere世代以降のNVIDIA（CUDA）、Vulkan 1.3対応GPU、またはCPUのみで動作します。",
          "モデルがディスクにはみ出すときは高速なNVMe SSDが重要です。",
          "対応系列のGGUFならLM StudioやOllamaで入手済みのものも使えます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐに分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Magnitudeとは",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Magnitudeの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Magnitudeのカタログにあるローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "機能とAPI",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "MagnitudeはモデルをRAMやSSDから一部読み込むことで、グラフィックメモリより大きいモデルを動かします（開発元の説明）。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れるとパソコンを測定してモデルを提案し、コーディングエージェントが自分のマシン上のモデルを使えるようになります。"
          }
        ],
        "items": [
          "特長：開発元によると、大型のMoEモデルはグラフィックメモリを超えても動かせます。",
          "ライセンスはApache 2.0で無料、有料プランの記載はありません。",
          "バージョン0.3.60、2026年12月30日公開。",
          "Pi、OpenCode、Codex、Claude Codeなどのエージェントに接続できます。",
          "ベンチマークページの速度値は開発元のものです。自分の端末で測定してください。",
          "公式サイトにプライバシーポリシーは見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはMagnitudeを実機でテストしていません。本レビューは公式サイト、ドキュメント、リポジトリ（2027年1月1日閲覧）に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[公式ダウンロードページ](https://magnitude.dev/download)からインストーラーを取得するか、サーバーにはコマンドラインのみを入れます。**"
        ],
        "columns": [
          "対象",
          "入手方法"
        ],
        "rows": [
          {
            "対象": "macOS（Apple SiliconまたはIntel）",
            "入手方法": "[.dmgインストーラー](https://magnitude.dev/download)"
          },
          {
            "対象": "Windows（x64またはARM64）",
            "入手方法": "[.exeインストーラー](https://magnitude.dev/download)"
          },
          {
            "対象": "Linux（x64またはARM64）",
            "入手方法": "[.deb、.rpm、.pkg.tar.zst](https://magnitude.dev/download)（Arch向けはx64のみ）"
          },
          {
            "対象": "サーバー・端末",
            "入手方法": "[CLIのみ](https://docs.magnitude.dev/installation/cli-only)または[Dockerイメージ](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "対象": "公式サイト",
            "入手方法": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "対象": "ドキュメント",
            "入手方法": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "対象": "ソースコード",
            "入手方法": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "対象": "プライバシー",
            "入手方法": "magnitude.devにページは見つかりません"
          }
        ],
        "note": "確認したバージョンは2026年12月30日公開の0.3.60です。Magnitudeは無料で、モデルには個別のライセンスがあります。"
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Magnitudeとは",
        "content": [
          "**Magnitudeは公開モデルを階層的に読み込み、アプリやエージェントに提供する推論エンジンです。** 開発元によると、疎なMoEモデルの共通層とよく使う部分はGPUメモリに、次の層はRAMに、残りはSSDに置かれます。",
          "コードは[magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)にあり、サイトは権利者としてMagnitude AI Inc.を挙げています。アプリは端末を測定してからモデルを推奨し、[モデル一覧](https://magnitude.dev/models)ではダウンロード容量が約1 GBから250 GB超まで示されています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Magnitudeの導入手順",
        "numberedItems": [
          "[ダウンロードページ](https://magnitude.dev/download)からインストーラーを入手して開きます（サーバーは[CLIのみの導入](https://docs.magnitude.dev/installation/cli-only)も可能）。",
          "初回起動で、ハードウェアを読み取り、モデルの動作を測定させます。",
          "最大3つの推奨モデルから選んで**Download**を押します。読み込みが終わるとChatが開きます。",
          "**Connections**を開き、使うエージェントの**Connect**を押します。",
          "カードでモデルを選び、表示されたコマンドをプロジェクトのフォルダーで実行します。",
          "別の端末から使うには**Network access**を有効にし、サーバーのアドレスとAPIキーを指定します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "columns": [
          "端末",
          "アクセラレーション（公式）"
        ],
        "rows": [
          {
            "端末": "Apple Silicon Mac（macOS 15以降）",
            "アクセラレーション（公式）": "Metal"
          },
          {
            "端末": "Intel Mac",
            "アクセラレーション（公式）": "CPUのみ"
          },
          {
            "端末": "Windows 10 1809以降 / 11",
            "アクセラレーション（公式）": "CPU、CUDA（Ampere以降）、Vulkan 1.3"
          },
          {
            "端末": "Linux（glibc 2.34以降）",
            "アクセラレーション（公式）": "CPU、CUDA（Ampere以降）、Vulkan 1.3"
          }
        ],
        "note": "メモリの固定の下限はありません。公式ドキュメントによるとROCmは使わず、複数GPUで1つのモデルを分担できます。"
      },
      "localModels": {
        "id": "local-models",
        "title": "Magnitudeのカタログにあるローカルモデル",
        "columns": [
          "規模",
          "例"
        ],
        "rows": [
          {
            "規模": "小型",
            "例": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "規模": "中型",
            "例": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "規模": "MoE",
            "例": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "規模": "最大級",
            "例": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "例は[開発元のモデルページ](https://magnitude.dev/models)より。対応系列のほかのGGUFも使えます。`magnitude models families`で系列を表示できます。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とAPI",
        "content": [
          "**以下は開発元ドキュメントの内容です。**"
        ],
        "items": [
          "**ローカルAPI。** OpenAI互換とAnthropic互換のエンドポイントをポート10100で提供します。",
          "**初期状態は非公開。** APIキー付きのネットワークアクセスを有効にするまで、同じ端末からのみ利用できます。",
          "**エージェント連携。** Pi、OpenCode、Hermes、OpenClaw、Codex、Claude Code、Oh My Pi、Clineをワンクリックで設定できます。",
          "**モデル選択。** 対応ファミリーのHugging FaceのGGUFモデルを使えます。",
          "**自動チューニング。** モデルのダウンロード時にカーネルと投機的デコードをハードウェアに合わせます。",
          "**速度値。** [ベンチマークページ](https://magnitude.dev/benchmarks)は開発元が報告した結果で、当サイトの測定ではありません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "認識されたハードウェアを確認：`magnitude hardware`。",
          "ほかのアプリ用にメモリを残す：`magnitude memory set --vram-reserve 4G`。",
          "デスクトップアプリなしで起動：`magnitude serve`のあと`magnitude app open`。",
          "自作クライアントはOpenAI互換の`http://127.0.0.1:10100/inference/v1`に接続します。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Magnitudeをインストールする前に",
        "content": "**まずOSとグラフィックカードを確認し、そのうえで開発元の速度値をどこまで重視するか判断してください。**",
        "items": [
          "システム条件：ドキュメントは[macOS 15以降](https://docs.magnitude.dev/installation/macos)、[Windows 10 バージョン1809以降](https://docs.magnitude.dev/installation/windows)、Linuxは[glibc 2.34以降](https://docs.magnitude.dev/installation/linux)としています。",
          "GPU条件：[ハードウェアのページ](https://docs.magnitude.dev/hardware)によると、CUDAはNVIDIA Ampere（RTX 30シリーズ）以降で使われ、他のGPUはVulkan 1.3が必要で、MacのDockerはCPUのみです。",
          "既知の問題：M1 Maxで推定よりかなり遅いという利用者報告（[Issue 383](https://github.com/magnitudedev/magnitude/issues/383)、2026年12月28日にクローズ。0.3.51では高速化したものの推定には届かず）があり、Vulkanでの読み込み失敗（[Issue 355](https://github.com/magnitudedev/magnitude/issues/355)）は2027年1月1日時点で未解決です。",
          "プライバシー：開発元は、プロンプト、ファイル、モデルは手元の端末に残ると述べています。プライバシーポリシーや利用規約は見つからず、サイト自体はアクセス解析を使っています。",
          "代替：SSDを活用する別のエンジンの[Strata](/ja/power-local-llm/strata-review)や、実績ある単一ファイル型の[KoboldCpp](/ja/power-local-llm/koboldcpp-review)があります。"
        ],
        "note": "これらは特定のバージョンに対する個別の利用者報告です。"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "RAMやSSDから読み込むモデルに同じ速度を期待する：公式ドキュメントによるとGPUに収まる場合より遅くなります。",
          "RAMをGPUメモリに足して考える：RAM 64GBでも8GBのグラフィックカードならGPUメモリは8GBです。",
          "MacのDockerでGPUの速度を期待する：コンテナはCPUで動きます。macOSアプリを使ってください。",
          "別の端末で**Connection refused**：ネットワークアクセスが無効、起動していない、またはアドレスが違います。",
          "最初の応答が遅いのを故障と考える：待機後はモデルを必要になってから読み込みます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツール",
        "columns": [
          "ツール",
          "対応OS",
          "ライセンス",
          "向いている場合"
        ],
        "rows": [
          {
            "ツール": "[Strata](/ja/power-local-llm/strata-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "MIT",
            "向いている場合": "GPU・RAM・SSDに大きなモデルを分散する別のエンジンを使いたい"
          },
          {
            "ツール": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "AGPL-3.0",
            "向いている場合": "設定項目の多いポータブルなプログラムがよい"
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "Apache 2.0",
            "向いている場合": "AMDハードウェアを重視したローカルサーバーを探している"
          },
          {
            "ツール": "[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)",
            "対応OS": "Mac",
            "ライセンス": "Apache 2.0",
            "向いている場合": "Macだけを使い、MLXベースのサーバーがよい"
          }
        ],
        "note": "対応OSとライセンスは各プロジェクトで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Magnitudeはなぜメモリより大きいモデルを動かせるのですか？",
            "a": "開発元によると、大型の公開モデルの多くは疎なMoEで、1トークンで働くのは一部だけです。Magnitudeはよく使う部分をGPUメモリ、次をRAM、残りをSSDに置き、先読みします。"
          },
          {
            "q": "OllamaやLM Studioは必要ですか？",
            "a": "不要です。開発元は独自の推論エンジンを持つと説明しています。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "ドキュメントによると、モデルを一度ダウンロードすれば接続は不要です。ダウンロードと更新にはネットワークを使います。"
          },
          {
            "q": "SSDからの読み出しで寿命は縮みますか？",
            "a": "開発元は読み出しのみのためフラッシュの摩耗はないとしています。これは開発元の説明です。"
          },
          {
            "q": "別のパソコンから使えますか？",
            "a": "はい。設定でネットワークアクセスを有効にし、生成されたAPIキーを使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "モデルがGPUメモリに収まらず、コーディングエージェントからローカルで使いたい場合は試す価値があります。0.3.x台で変化が速く、Vulkanの読み込みに未解決の報告があり、プライバシーポリシーは見当たりません。削除しやすいモデルから始め、速度は自分で測ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Magnitude公式サイト](https://magnitude.dev)、[ダウンロード](https://magnitude.dev/download)、[モデル](https://magnitude.dev/models)、[ベンチマーク](https://magnitude.dev/benchmarks)（2027年1月1日閲覧）。",
          "[Magnitudeドキュメント](https://docs.magnitude.dev)のインストール、ハードウェア、ネットワーク、FAQ（2027年1月1日閲覧）。",
          "[GitHubリポジトリ](https://github.com/magnitudedev/magnitude)のREADME、リリース、Issue 355・383・460（2027年1月1日閲覧）。",
          "[Magnitude クイックスタート](https://docs.magnitude.dev/get-started)",
          "[Magnitude ハードウェアガイド](https://docs.magnitude.dev/hardware)",
          "[Magnitude ネットワークアクセスガイド](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Strataの紹介](/ja/power-local-llm/strata-review) — GPU・RAM・SSDで大きなモデルを動かす。",
          "[KoboldCppの紹介](/ja/power-local-llm/koboldcpp-review) — ポータブルなローカル実行ツール。",
          "[Lemonadeの紹介](/ja/power-local-llm/lemonade-review) — ローカルモデルサーバー。",
          "[Rapid-MLXの紹介](/ja/power-local-llm/rapid-mlx-review) — Apple Silicon向けサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全体一覧。"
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
    "title": "Magnitude LLM 评测：运行超出显存的模型",
    "seoTitle": "Magnitude LLM 评测：运行超出显存的模型",
    "intro": "[Magnitude](https://magnitude.dev) 是一款采用 Apache 2.0 许可的免费推理引擎和桌面应用。据开发者介绍，它的亮点是把模型分布到显存、内存和 SSD 上，让大型混合专家模型能在普通 Mac 和 PC 上运行。",
    "metaDescription": "Magnitude LLM 评测：免费引擎可从内存和 SSD 读取模型的一部分，让模型超出显存也能运行。本文介绍安装步骤、硬件要求、本地模型、用法示例和常见错误。",
    "twitterDescription": "Magnitude LLM 评测：运行超出显存的模型，一键连接编程智能体。免费，Apache 2.0。",
    "audience": "适合想在自己的 Mac 或 PC 上把开放模型作为本地 AI 运行、并在安装前了解系统限制、隐私情况和已知问题的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude 评测",
      "magnitude 推理引擎",
      "magnitude 本地 AI",
      "magnitude 系统要求",
      "magnitude 下载",
      "SSD 运行大模型"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude 把模型的一部分放在内存和 SSD 上读取，从而运行超出显存的模型（[开发者说明](https://github.com/magnitudedev/magnitude#readme)）。** 它免费开源，提供 macOS、Windows 和 Linux 应用，并可一键连接 Codex、Claude Code、OpenCode 等编程智能体。",
    "quickAnswerTop": {
      "zh": {
        "question": "Magnitude LLM 值得试用吗？",
        "answer": "值得，如果你想在自己的电脑上让编程智能体使用超出显存的模型。开发者称最常用的部分放在显卡上，其余从内存和 SSD 读取。",
        "bullets": [
          "支持 Apple Silicon（Metal）、Ampere 及更新的 NVIDIA 显卡（CUDA）、Vulkan 1.3 显卡或纯 CPU。",
          "模型溢出到磁盘时，高速 NVMe SSD 很重要。",
          "支持系列中的任意 GGUF 模型，包括你在 LM Studio 或 Ollama 里已有的。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "什么是 Magnitude",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "安装和设置 Magnitude",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Magnitude 目录中的本地模型",
        "anchor": "local-models"
      },
      {
        "label": "功能与 API",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "替代工具",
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
            "text": "Magnitude 把模型的一部分放在内存和 SSD 上读取，从而运行超出显存的模型（开发者说明）。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个应用后，它会测量你的电脑、推荐模型，并让你的编程智能体在本机使用这些模型。"
          }
        ],
        "items": [
          "亮点：开发者称大型混合专家模型可以超出显存运行。",
          "许可证为 Apache 2.0，免费，未列出付费方案。",
          "版本 0.3.60，2026 年 12 月 30 日发布。",
          "可连接 Pi、OpenCode、Codex、Claude Code 等智能体。",
          "基准页面的速度来自开发者，请在自己的电脑上实测。",
          "官网未找到隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Magnitude 做过实际测试。本评测依据官网、文档和仓库，读取日期为 2027 年 1 月 1 日。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从[官方下载页](https://magnitude.dev/download)获取安装程序，服务器上可只安装命令行版。**"
        ],
        "columns": [
          "系统",
          "获取方式"
        ],
        "rows": [
          {
            "系统": "macOS（Apple Silicon 或 Intel）",
            "获取方式": "[.dmg 安装程序](https://magnitude.dev/download)"
          },
          {
            "系统": "Windows（x64 或 ARM64）",
            "获取方式": "[.exe 安装程序](https://magnitude.dev/download)"
          },
          {
            "系统": "Linux（x64 或 ARM64）",
            "获取方式": "[.deb、.rpm 或 .pkg.tar.zst](https://magnitude.dev/download)，Arch 包仅支持 x64"
          },
          {
            "系统": "服务器或终端",
            "获取方式": "[仅命令行](https://docs.magnitude.dev/installation/cli-only)或 [Docker 镜像](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "系统": "官方网站",
            "获取方式": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "系统": "文档",
            "获取方式": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "系统": "源代码",
            "获取方式": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "系统": "隐私政策",
            "获取方式": "magnitude.dev 上未找到相关页面"
          }
        ],
        "note": "本文核对的版本为 2026 年 12 月 30 日发布的 0.3.60。Magnitude 免费，模型文件各有自己的许可证。"
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "什么是 Magnitude",
        "content": [
          "**Magnitude 是一款推理引擎，分层加载开放模型，并提供给你的应用和智能体使用。** 开发者称，稀疏 MoE 模型的共享层和最常用部分放在显存中，下一层放在内存中，其余放在 SSD 上。",
          "代码位于 [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)，官网将 Magnitude AI Inc. 列为版权方。应用先测量电脑再推荐模型；[模型页面](https://magnitude.dev/models)列出的下载大小从约 1 GB 到 250 GB 以上。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装和设置 Magnitude",
        "numberedItems": [
          "从[下载页](https://magnitude.dev/download)下载并打开安装程序（服务器可[仅安装 CLI](https://docs.magnitude.dev/installation/cli-only)）。",
          "首次启动时，让 Magnitude 读取硬件并测量模型运行情况。",
          "从最多三个推荐模型中选择并点击 **Download**，加载完成后会打开 Chat。",
          "打开 **Connections**，找到你的智能体并点击 **Connect**。",
          "在卡片上选择模型，复制命令，在项目文件夹中运行。",
          "要从其他设备访问，请开启 **Network access**，使用服务器地址和 API 密钥。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "columns": [
          "设备",
          "加速方式（文档）"
        ],
        "rows": [
          {
            "设备": "Apple Silicon Mac（macOS 15 以上）",
            "加速方式（文档）": "Metal"
          },
          {
            "设备": "Intel Mac",
            "加速方式（文档）": "仅 CPU"
          },
          {
            "设备": "Windows 10 1809 以上 / 11",
            "加速方式（文档）": "CPU、CUDA（Ampere 以上）或 Vulkan 1.3"
          },
          {
            "设备": "Linux（glibc 2.34 以上）",
            "加速方式（文档）": "CPU、CUDA（Ampere 以上）或 Vulkan 1.3"
          }
        ],
        "note": "没有固定的最低内存要求。据文档，不使用 ROCm，多张显卡可以分担一个模型。"
      },
      "localModels": {
        "id": "local-models",
        "title": "Magnitude 目录中的本地模型",
        "columns": [
          "规模",
          "示例"
        ],
        "rows": [
          {
            "规模": "小型",
            "示例": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "规模": "中型",
            "示例": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "规模": "混合专家",
            "示例": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "规模": "最大",
            "示例": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "示例来自[开发者模型页](https://magnitude.dev/models)。支持系列中的其他 GGUF 文件也可使用，运行 `magnitude models families` 查看系列。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与 API",
        "content": [
          "**以下内容来自开发者文档。**"
        ],
        "items": [
          "**本地 API。** 在 10100 端口提供兼容 OpenAI 和 Anthropic 的接口。",
          "**默认不对外开放。** 启用带 API 密钥的网络访问之前，只能在本机访问。",
          "**智能体连接。** 可一键配置 Pi、OpenCode、Hermes、OpenClaw、Codex、Claude Code、Oh My Pi 和 Cline。",
          "**模型选择。** 支持系列中的任意 Hugging Face GGUF 模型。",
          "**自动调优。** 下载模型时针对你的硬件调整计算内核和推测解码。",
          "**速度数据。** [基准页面](https://magnitude.dev/benchmarks)是开发者公布的各机型结果，并非本站测量。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "查看检测到的硬件：`magnitude hardware`。",
          "给其他程序留内存：`magnitude memory set --vram-reserve 4G`。",
          "不用桌面应用启动：`magnitude serve`，然后 `magnitude app open`。",
          "让自己的客户端连接 OpenAI 兼容地址 `http://127.0.0.1:10100/inference/v1`。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Magnitude 之前",
        "content": "**先核对操作系统和显卡，再决定开发者公布的速度数据对你有多重要。**",
        "items": [
          "系统限制：文档要求 [macOS 15 或更高](https://docs.magnitude.dev/installation/macos)、[Windows 10 版本 1809 或更高](https://docs.magnitude.dev/installation/windows)，Linux 需 [glibc 2.34 或更高](https://docs.magnitude.dev/installation/linux)。",
          "显卡限制：根据[硬件页面](https://docs.magnitude.dev/hardware)，CUDA 从 NVIDIA Ampere（RTX 30 系列）起使用，其他显卡需要 Vulkan 1.3，Mac 上的 Docker 仅用 CPU。",
          "已知问题：有用户报告在 M1 Max 上速度远低于预估（[Issue 383](https://github.com/magnitudedev/magnitude/issues/383)，2026 年 12 月 28 日关闭；0.3.51 有提速但仍低于预估），Vulkan 下的加载失败（[Issue 355](https://github.com/magnitudedev/magnitude/issues/355)）截至 2027 年 1 月 1 日仍未关闭。",
          "隐私：开发者称提示词、文件和模型都保留在本机。我们没有找到隐私政策或使用条款，官网本身使用访问分析工具。",
          "替代方案：同样利用 SSD 的 [Strata](/zh/power-local-llm/strata-review)，或成熟的单文件程序 [KoboldCpp](/zh/power-local-llm/koboldcpp-review)。"
        ],
        "note": "以上是针对特定版本的个别用户反馈。"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "期望从内存或 SSD 读取的模型同样快：文档称这比完全放入显存要慢。",
          "把内存算进显存：64 GB 内存配 8 GB 显卡，显存仍是 8 GB。",
          "在 Mac 的 Docker 里期待 GPU 速度：容器在 CPU 上运行，请使用 macOS 应用。",
          "从其他设备出现 **Connection refused**：未开启网络访问、程序未运行或地址不对。",
          "把首次回复慢当作故障：空闲后模型按需加载。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代工具",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "更适合的情况"
        ],
        "rows": [
          {
            "工具": "[Strata](/zh/power-local-llm/strata-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "MIT",
            "更适合的情况": "想要另一款在显存、内存和 SSD 间分配大模型的引擎"
          },
          {
            "工具": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "AGPL-3.0",
            "更适合的情况": "想要设置丰富的便携程序"
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "Apache 2.0",
            "更适合的情况": "想要侧重 AMD 硬件的本地服务器"
          },
          {
            "工具": "[Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)",
            "平台": "Mac",
            "许可证": "Apache 2.0",
            "更适合的情况": "只用 Mac，想要基于 MLX 的服务器"
          }
        ],
        "note": "请在各项目页面核对平台和许可证。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Magnitude 为什么能运行超出内存的模型？",
            "a": "开发者称，许多大型开放模型是稀疏的混合专家模型，每个词元只调用一小部分。Magnitude 把最常用的部分放在显存，次常用的放在内存，其余放在 SSD，并提前读取。"
          },
          {
            "q": "需要 Ollama 或 LM Studio 吗？",
            "a": "不需要。开发者称它自带推理引擎。"
          },
          {
            "q": "不联网能用吗？",
            "a": "文档称模型下载完成后无需联网。下载和更新仍需网络。"
          },
          {
            "q": "从 SSD 读取会磨损硬盘吗？",
            "a": "开发者称流式加载只读取，不会造成闪存磨损；这是开发者的说法。"
          },
          {
            "q": "其他电脑可以使用吗？",
            "a": "可以，在设置中开启网络访问并使用生成的 API 密钥。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果模型超出显存，又想让编程智能体在本地使用，Magnitude 值得一试。它处于 0.3.x 版本，变化很快，有一条尚未关闭的 Vulkan 加载反馈，且未见隐私政策页面：建议先用容易删除的模型，并自己实测速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Magnitude 官网](https://magnitude.dev)、[下载页](https://magnitude.dev/download)、[模型](https://magnitude.dev/models)和[基准](https://magnitude.dev/benchmarks)，2027 年 1 月 1 日读取。",
          "[Magnitude 文档](https://docs.magnitude.dev)的安装、硬件、网络访问和常见问题页面，2027 年 1 月 1 日读取。",
          "[GitHub 仓库](https://github.com/magnitudedev/magnitude)的 README、版本发布以及 Issue 355、383、460，2027 年 1 月 1 日读取。",
          "[Magnitude 快速入门](https://docs.magnitude.dev/get-started)",
          "[Magnitude 硬件指南](https://docs.magnitude.dev/hardware)",
          "[Magnitude 网络访问指南](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Strata 介绍](/zh/power-local-llm/strata-review) — 在显存、内存和 SSD 上运行大模型。",
          "[KoboldCpp 介绍](/zh/power-local-llm/koboldcpp-review) — 便携的本地模型运行器。",
          "[Lemonade 介绍](/zh/power-local-llm/lemonade-review) — 本地模型服务器。",
          "[Rapid-MLX 介绍](/zh/power-local-llm/rapid-mlx-review) — 面向 Apple Silicon 的服务器。",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。"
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
    "title": "مراجعة Magnitude LLM: نماذج أكبر من بطاقتك",
    "seoTitle": "مراجعة Magnitude LLM: نماذج أكبر من بطاقتك",
    "intro": "[Magnitude](https://magnitude.dev) محرك استدلال مجاني مع تطبيق سطح مكتب بترخيص Apache 2.0. وميزته بحسب المطوّر أنه يوزّع النموذج بين ذاكرة الرسوميات وRAM وSSD، فتعمل نماذج mixture-of-experts الكبيرة على أجهزة Mac وPC العادية.",
    "metaDescription": "مراجعة Magnitude LLM: محرك مجاني يقرأ أجزاء النموذج من RAM وSSD فيتجاوز ذاكرة الرسوميات. خطوات التثبيت ومتطلبات العتاد والأخطاء الشائعة.",
    "twitterDescription": "مراجعة Magnitude LLM: شغّل نماذج أكبر من ذاكرة الرسوميات ووصّل وكيل البرمجة بنقرة واحدة. مجاني بترخيص Apache 2.0.",
    "audience": "لمن يريد تشغيل النماذج المفتوحة كذكاء اصطناعي محلي على جهازه ومعرفة حدود النظام والخصوصية والمشكلات المعروفة قبل التثبيت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "مراجعة magnitude",
      "محرك استدلال magnitude",
      "magnitude ذكاء اصطناعي محلي",
      "متطلبات magnitude",
      "تنزيل magnitude",
      "تشغيل النماذج من ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**يشغّل Magnitude نماذج أكبر من ذاكرة الرسوميات بقراءة أجزاء منها من RAM وSSD، [بحسب المطوّر](https://github.com/magnitudedev/magnitude#readme).** وهو مجاني مفتوح المصدر، له تطبيق لأنظمة macOS وWindows وLinux، ويربط وكلاء البرمجة مثل Codex وClaude Code وOpenCode بنقرة واحدة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Magnitude LLM التجربة؟",
        "answer": "نعم، إذا أردت أن يستخدم وكيل برمجة على جهازك نموذجًا أكبر من ذاكرة الرسوميات. بحسب المطوّر تبقى الأجزاء الأكثر استخدامًا على GPU ويُقرأ الباقي من RAM وSSD.",
        "bullets": [
          "يعمل على Apple Silicon (Metal) وبطاقات NVIDIA من جيل Ampere فأحدث (CUDA) وبطاقات Vulkan 1.3 أو على المعالج وحده.",
          "يفيد قرص NVMe SSD سريع عندما يمتد النموذج إلى القرص.",
          "أي نموذج GGUF من عائلة مدعومة، بما فيها ما لديك في LM Studio أو Ollama."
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
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما هو Magnitude؟",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "إعداد Magnitude",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج المحلية في كتالوج Magnitude",
        "anchor": "local-models"
      },
      {
        "label": "الميزات وواجهة API",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "يشغّل Magnitude نماذج أكبر من ذاكرة الرسوميات بقراءة أجزاء منها من RAM وSSD، بحسب المطوّر."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا واحدًا فيقيس جهازك ويقترح نماذج ويتيح لوكيل البرمجة استخدامها على جهازك."
          }
        ],
        "items": [
          "الميزة: بحسب المطوّر يمكن لنماذج mixture-of-experts الكبيرة أن تتجاوز ذاكرة الرسوميات.",
          "الترخيص Apache 2.0 وهو مجاني دون خطة مدفوعة معلنة.",
          "الإصدار 0.3.60 الصادر في 30 ديسمبر 2026.",
          "يتصل بوكلاء مثل Pi وOpenCode وCodex وClaude Code.",
          "أرقام السرعة في صفحة القياسات من المطوّر، فقسها على جهازك.",
          "لم نعثر على سياسة خصوصية في الموقع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum برنامج Magnitude عمليًا. تستند المراجعة إلى الموقع الرسمي والوثائق والمستودع، وقُرئت في 1 يناير 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل المثبّت من [صفحة التنزيل الرسمية](https://magnitude.dev/download)، أو ثبّت سطر الأوامر فقط على الخادم.**"
        ],
        "columns": [
          "النظام",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "النظام": "macOS (Apple Silicon أو Intel)",
            "طريقة الحصول": "[مثبّت ‎.dmg](https://magnitude.dev/download)"
          },
          {
            "النظام": "Windows (x64 أو ARM64)",
            "طريقة الحصول": "[مثبّت ‎.exe](https://magnitude.dev/download)"
          },
          {
            "النظام": "Linux (x64 أو ARM64)",
            "طريقة الحصول": "[‎.deb أو ‎.rpm أو ‎.pkg.tar.zst](https://magnitude.dev/download)، وحزمة Arch لمعمارية x64 فقط"
          },
          {
            "النظام": "خادم أو طرفية",
            "طريقة الحصول": "[سطر الأوامر فقط](https://docs.magnitude.dev/installation/cli-only) أو [صورة Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "النظام": "الموقع الرسمي",
            "طريقة الحصول": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "النظام": "الوثائق",
            "طريقة الحصول": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "النظام": "الكود المصدري",
            "طريقة الحصول": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "النظام": "الخصوصية",
            "طريقة الحصول": "لم نجد صفحة على magnitude.dev"
          }
        ],
        "note": "الإصدار الذي راجعناه 0.3.60 المنشور في 30 ديسمبر 2026. البرنامج مجاني، ولكل نموذج ترخيصه."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "ما هو Magnitude؟",
        "content": [
          "**Magnitude محرك استدلال يحمّل النموذج المفتوح على مستويات ويقدمه لتطبيقاتك ووكلائك.** يقول المطور إن الطبقات المشتركة والأجزاء الأكثر استخدامًا من نموذج خبراء متناثر تبقى في ذاكرة الرسوميات، والمستوى التالي في RAM، والباقي على SSD.",
          "الكود في [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)، ويذكر الموقع Magnitude AI Inc. صاحبةً للحقوق. يقترح التطبيق النماذج بعد قياس جهازك، وتعرض [صفحة النماذج](https://magnitude.dev/models) أحجام تنزيل من نحو 1 GB إلى أكثر من 250 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Magnitude",
        "numberedItems": [
          "نزّل المثبّت من [صفحة التنزيل](https://magnitude.dev/download) وافتحه (للخوادم: [تثبيت CLI فقط](https://docs.magnitude.dev/installation/cli-only)).",
          "عند أول تشغيل دع Magnitude يقرأ العتاد ويقيس أداء النماذج.",
          "اختر واحدًا من ثلاثة نماذج مقترحة على الأكثر واضغط **Download**، فتُفتح المحادثة بعد التحميل.",
          "افتح **Connections** وابحث عن وكيلك واضغط **Connect**.",
          "اختر نموذجًا على البطاقة، وانسخ الأمر ونفّذه من مجلد المشروع.",
          "للوصول من جهاز آخر فعّل **Network access** واستخدم عنوان الخادم ومفتاح API."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "columns": [
          "الجهاز",
          "التسريع (الوثائق)"
        ],
        "rows": [
          {
            "الجهاز": "Mac بمعالج Apple (macOS 15+)",
            "التسريع (الوثائق)": "Metal"
          },
          {
            "الجهاز": "Mac بمعالج Intel",
            "التسريع (الوثائق)": "المعالج فقط"
          },
          {
            "الجهاز": "Windows 10 1809+ / 11",
            "التسريع (الوثائق)": "CPU أو CUDA (Ampere+) أو Vulkan 1.3"
          },
          {
            "الجهاز": "Linux (glibc 2.34+)",
            "التسريع (الوثائق)": "CPU أو CUDA (Ampere+) أو Vulkan 1.3"
          }
        ],
        "note": "لا يوجد حد أدنى ثابت للذاكرة. بحسب الوثائق لا يُستخدم ROCm، ويمكن لعدة بطاقات تقاسم نموذج."
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية في كتالوج Magnitude",
        "columns": [
          "الحجم",
          "أمثلة"
        ],
        "rows": [
          {
            "الحجم": "صغيرة",
            "أمثلة": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "الحجم": "متوسطة",
            "أمثلة": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "الحجم": "Mixture of experts",
            "أمثلة": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "الحجم": "الأكبر",
            "أمثلة": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "الأمثلة من [صفحة النماذج](https://magnitude.dev/models). تعمل أيضًا ملفات GGUF أخرى من عائلة مدعومة، والأمر `magnitude models families` يعرض العائلات."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات وواجهة API",
        "content": [
          "**هذه النقاط مأخوذة من وثائق المطوّر.**"
        ],
        "items": [
          "**واجهة API محلية.** نقاط وصول متوافقة مع OpenAI وAnthropic على المنفذ 10100.",
          "**مغلقة افتراضيًا.** لا يمكن الوصول إليها إلا من الجهاز نفسه حتى تفعّل الوصول عبر الشبكة بمفتاح API.",
          "**ربط الوكلاء.** إعداد بنقرة لكل من Pi وOpenCode وHermes وOpenClaw وCodex وClaude Code وOh My Pi وCline.",
          "**اختيار النماذج.** أي نموذج GGUF من Hugging Face من عائلة مدعومة.",
          "**ضبط تلقائي.** تُضبط النوى وفك الترميز التخميني وفق عتادك عند تنزيل النموذج.",
          "**أرقام السرعة.** [صفحة القياسات](https://magnitude.dev/benchmarks) تنشر نتائج أعلنها المطور لكل جهاز."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "عرض العتاد المكتشف: `magnitude hardware`.",
          "إبقاء ذاكرة لتطبيقات أخرى: `magnitude memory set --vram-reserve 4G`.",
          "التشغيل دون تطبيق سطح المكتب: `magnitude serve` ثم `magnitude app open`.",
          "وجّه عميلك إلى العنوان المتوافق مع OpenAI وهو `http://127.0.0.1:10100/inference/v1`."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Magnitude",
        "content": "**تحقق أولًا من نظام التشغيل وبطاقة الرسوميات، ثم قرر كم تعني لك أرقام السرعة التي ينشرها المطور.**",
        "items": [
          "حدود النظام: تذكر الوثائق [macOS 15 أو أحدث](https://docs.magnitude.dev/installation/macos) و[Windows 10 إصدار 1809 أو أحدث](https://docs.magnitude.dev/installation/windows) وعلى Linux [glibc 2.34 أو أحدث](https://docs.magnitude.dev/installation/linux).",
          "حدود GPU: وفق [صفحة العتاد](https://docs.magnitude.dev/hardware) يُستخدم CUDA ابتداءً من NVIDIA Ampere (سلسلة RTX 30)، وتحتاج البطاقات الأخرى إلى Vulkan 1.3، ويعمل Docker على Mac بالمعالج فقط.",
          "مشكلات معروفة: أبلغ مستخدم عن سرعة أقل كثيرًا من المقدَّرة على M1 Max ([البلاغ 383](https://github.com/magnitudedev/magnitude/issues/383)، أُغلق في 28 ديسمبر 2026؛ تحسّنت السرعة في 0.3.51 لكنها بقيت دون التقدير)، وكان فشل تحميل مع Vulkan ما زال مفتوحًا في 1 يناير 2027 ([البلاغ 355](https://github.com/magnitudedev/magnitude/issues/355)).",
          "الخصوصية: يقول المطور إن الأوامر والملفات والنماذج تبقى على جهازك. لم نجد سياسة خصوصية أو شروط استخدام، والموقع نفسه يستخدم أدوات تحليل.",
          "بدائل: [Strata](/ar/power-local-llm/strata-review) وهو محرك آخر يستفيد من SSD، أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) وهو برنامج راسخ في ملف واحد."
        ],
        "note": "هذه بلاغات فردية لمستخدمين على إصدارات محددة."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "توقّع السرعة نفسها لنموذج يُقرأ من RAM أو SSD: تذكر الوثائق أنه أبطأ من نموذج يتسع في ذاكرة الرسوميات.",
          "جمع RAM مع ذاكرة الرسوميات: حاسوب بـ64 GB وبطاقة 8 GB تبقى ذاكرة رسومياته 8 GB.",
          "توقّع سرعة GPU مع Docker على Mac: تعمل الحاوية على المعالج، فاستخدم تطبيق macOS.",
          "ظهور **Connection refused** من جهاز آخر: الوصول عبر الشبكة معطّل أو البرنامج متوقف أو العنوان خاطئ.",
          "اعتبار بطء الرد الأول عطلًا: بعد الخمول يُحمَّل النموذج عند الطلب."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "تناسبك أكثر إذا"
        ],
        "rows": [
          {
            "الأداة": "[Strata](/ar/power-local-llm/strata-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "MIT",
            "تناسبك أكثر إذا": "أردت محركًا آخر يوزّع النماذج الكبيرة بين GPU وRAM وSSD"
          },
          {
            "الأداة": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "AGPL-3.0",
            "تناسبك أكثر إذا": "أردت برنامجًا محمولًا بإعدادات كثيرة"
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "Apache 2.0",
            "تناسبك أكثر إذا": "أردت خادمًا محليًا يركّز على عتاد AMD"
          },
          {
            "الأداة": "[Rapid-MLX](/ar/power-local-llm/rapid-mlx-review)",
            "المنصات": "Mac",
            "الترخيص": "Apache 2.0",
            "تناسبك أكثر إذا": "كنت تستخدم Mac فقط وتريد خادمًا مبنيًا على MLX"
          }
        ],
        "note": "تحقق من المنصات والتراخيص في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "كيف يشغّل Magnitude نماذج أكبر من ذاكرتي؟",
            "a": "بحسب المطوّر، كثير من النماذج المفتوحة الكبيرة هي mixture-of-experts متفرقة لا يعمل منها مع كل token سوى جزء صغير. يضع Magnitude الأكثر استخدامًا في ذاكرة الرسوميات، والتالي في RAM، والباقي على SSD، ويحمّلها مسبقًا."
          },
          {
            "q": "هل يحتاج Magnitude إلى Ollama أو LM Studio؟",
            "a": "لا. يقول المطور إن له محرك استدلال خاصًا، فلا يلزم أي منهما."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "تذكر الوثائق أنه لا يلزم اتصال بعد تنزيل النموذج. أما التنزيلات والتحديثات فتستخدم الشبكة."
          },
          {
            "q": "هل تُتلف القراءة من SSD القرص؟",
            "a": "يقول المطور إن البث يقرأ فقط ولذلك لا يسبب اهتراء للذاكرة؛ وهذا تصريح من المطور."
          },
          {
            "q": "هل يمكن لجهاز آخر استخدامه؟",
            "a": "نعم، بعد تفعيل الوصول عبر الشبكة في الإعدادات واستخدام مفتاح API المُولَّد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Magnitude التجربة إن كانت نماذجك أكبر من ذاكرة الرسوميات وتريد لوكيل برمجة استخدامها محليًا. لكنه في الإصدار 0.3.x ويتغير بسرعة، وعليه بلاغ مفتوح عن التحميل مع Vulkan ولا تظهر له سياسة خصوصية، فابدأ بنموذج يسهل حذفه وقِس السرعة بنفسك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Magnitude](https://magnitude.dev) و[التنزيل](https://magnitude.dev/download) و[النماذج](https://magnitude.dev/models) و[القياسات](https://magnitude.dev/benchmarks)، قُرئت في 1 يناير 2027.",
          "[وثائق Magnitude](https://docs.magnitude.dev) عن التثبيت والعتاد والوصول عبر الشبكة والأسئلة الشائعة، قُرئت في 1 يناير 2027.",
          "[مستودع GitHub](https://github.com/magnitudedev/magnitude): ملف README والإصدارات والبلاغات 355 و383 و460، قُرئت في 1 يناير 2027.",
          "[البدء السريع مع Magnitude](https://docs.magnitude.dev/get-started)",
          "[دليل العتاد في Magnitude](https://docs.magnitude.dev/hardware)",
          "[دليل الوصول عبر الشبكة](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Strata](/ar/power-local-llm/strata-review) — نماذج كبيرة عبر GPU وRAM وSSD.",
          "[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — مشغّل محمول للنماذج المحلية.",
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي.",
          "[مراجعة Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) — خادم لأجهزة Apple Silicon.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Magnitude LLM 리뷰: GPU보다 큰 모델 실행",
    "seoTitle": "Magnitude LLM 리뷰: GPU보다 큰 모델 실행",
    "intro": "[Magnitude](https://magnitude.dev)는 Apache 2.0 라이선스의 무료 추론 엔진이자 데스크톱 앱입니다. 개발사에 따르면 특징은 모델을 그래픽 메모리, RAM, SSD에 나누어 배치해 대형 mixture-of-experts 모델을 일반 Mac과 PC에서 실행한다는 점입니다.",
    "metaDescription": "Magnitude LLM 리뷰: 모델 일부를 RAM과 SSD에서 읽어 그래픽 메모리보다 큰 모델도 실행하는 무료 엔진입니다. 설치, 하드웨어, 흔한 실수를 정리했습니다.",
    "twitterDescription": "Magnitude LLM 리뷰: 그래픽 메모리보다 큰 모델을 실행하고 코딩 에이전트를 클릭 한 번으로 연결합니다. 무료, Apache 2.0.",
    "audience": "자신의 Mac이나 PC에서 공개 모델을 로컬 AI로 실행하려는 분이 설치 전에 시스템 제한, 개인정보 상황, 알려진 문제를 확인할 수 있도록 정리했습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude 리뷰",
      "magnitude 추론 엔진",
      "magnitude 로컬 AI",
      "magnitude 시스템 요구 사항",
      "magnitude 다운로드",
      "SSD 대형 모델"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude는 모델 일부를 RAM과 SSD에서 읽어 그래픽 메모리보다 큰 모델을 실행합니다([개발사 설명](https://github.com/magnitudedev/magnitude#readme)).** 무료 오픈 소스이며 macOS, Windows, Linux용 앱이 있고 Codex, Claude Code, OpenCode 같은 코딩 에이전트를 클릭 한 번으로 연결합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Magnitude LLM을 써 볼 만한가요?",
        "answer": "네. 그래픽 메모리에 들어가지 않는 모델을 자신의 기기에서 코딩 에이전트에게 쓰게 하고 싶다면 그렇습니다. 개발사에 따르면 자주 쓰는 부분은 GPU에 두고 나머지는 RAM과 SSD에서 읽습니다.",
        "bullets": [
          "Apple Silicon(Metal), Ampere 이상 NVIDIA(CUDA), Vulkan 1.3 GPU 또는 CPU만으로 실행됩니다.",
          "모델이 디스크로 넘어갈 때는 빠른 NVMe SSD가 중요합니다.",
          "지원 계열의 GGUF 모델이면 되며 LM Studio나 Ollama에 이미 있는 것도 됩니다."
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
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Magnitude란 무엇입니까",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Magnitude 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Magnitude 카탈로그의 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "기능과 API",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "대안 도구",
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
            "text": "Magnitude는 모델 일부를 RAM과 SSD에서 읽어 그래픽 메모리보다 큰 모델을 실행합니다(개발사 설명)."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하면 컴퓨터를 측정해 모델을 추천하고 코딩 에이전트가 내 컴퓨터의 모델을 쓰도록 연결합니다."
          }
        ],
        "items": [
          "특징: 개발사에 따르면 대형 mixture-of-experts 모델은 그래픽 메모리를 넘어도 실행됩니다.",
          "라이선스는 Apache 2.0이며 무료이고 유료 요금제는 표시되어 있지 않습니다.",
          "버전 0.3.60, 2026년 12월 30일 공개.",
          "Pi, OpenCode, Codex, Claude Code 같은 에이전트에 연결됩니다.",
          "벤치마크 페이지의 속도 수치는 개발사 자료이므로 직접 측정하십시오.",
          "웹사이트에서 개인정보 처리방침을 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Magnitude를 직접 테스트하지 않았습니다. 이 리뷰는 공식 웹사이트, 문서, 저장소를 근거로 하며 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**[공식 다운로드 페이지](https://magnitude.dev/download)에서 설치 파일을 받거나 서버에는 명령줄 도구만 설치합니다.**"
        ],
        "columns": [
          "시스템",
          "받는 방법"
        ],
        "rows": [
          {
            "시스템": "macOS(Apple Silicon 또는 Intel)",
            "받는 방법": "[.dmg 설치 파일](https://magnitude.dev/download)"
          },
          {
            "시스템": "Windows(x64 또는 ARM64)",
            "받는 방법": "[.exe 설치 파일](https://magnitude.dev/download)"
          },
          {
            "시스템": "Linux(x64 또는 ARM64)",
            "받는 방법": "[.deb, .rpm 또는 .pkg.tar.zst](https://magnitude.dev/download), Arch 패키지는 x64만"
          },
          {
            "시스템": "서버 또는 터미널",
            "받는 방법": "[CLI 전용 설치](https://docs.magnitude.dev/installation/cli-only) 또는 [Docker 이미지](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "시스템": "공식 웹사이트",
            "받는 방법": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "시스템": "문서",
            "받는 방법": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "시스템": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "시스템": "개인정보 처리방침",
            "받는 방법": "magnitude.dev에서 페이지를 찾지 못함"
          }
        ],
        "note": "확인한 버전은 2026년 12월 30일에 공개된 0.3.60입니다. Magnitude는 무료이고 모델 파일에는 별도 라이선스가 있습니다."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Magnitude란 무엇입니까",
        "content": [
          "**Magnitude는 공개 모델을 단계별로 불러와 앱과 에이전트에 제공하는 추론 엔진입니다.** 개발사에 따르면 희소 MoE 모델의 공통 층과 자주 쓰는 부분은 그래픽 메모리에, 다음 단계는 RAM에, 나머지는 SSD에 둡니다.",
          "코드는 [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)에 있고 웹사이트는 저작권자로 Magnitude AI Inc.를 표시합니다. 앱은 컴퓨터를 측정한 뒤 모델을 추천하며 [모델 페이지](https://magnitude.dev/models)의 다운로드 크기는 약 1 GB부터 250 GB 이상까지입니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Magnitude 설치 방법",
        "numberedItems": [
          "[다운로드 페이지](https://magnitude.dev/download)에서 설치 파일을 받아 실행합니다(서버는 [CLI만 설치](https://docs.magnitude.dev/installation/cli-only) 가능).",
          "처음 실행하면 Magnitude가 하드웨어를 읽고 모델 동작을 측정합니다.",
          "최대 세 개의 추천 모델 중 하나를 골라 **Download**를 누르면, 로드 후 Chat이 열립니다.",
          "**Connections**에서 에이전트를 찾아 **Connect**를 누릅니다.",
          "카드에서 모델을 고르고 표시된 명령을 복사해 프로젝트 폴더에서 실행합니다.",
          "다른 기기에서 쓰려면 **Network access**를 켜고 서버 주소와 API 키를 사용합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "columns": [
          "기기",
          "가속 방식(문서)"
        ],
        "rows": [
          {
            "기기": "Apple Silicon Mac(macOS 15+)",
            "가속 방식(문서)": "Metal"
          },
          {
            "기기": "Intel Mac",
            "가속 방식(문서)": "CPU만"
          },
          {
            "기기": "Windows 10 1809+ / 11",
            "가속 방식(문서)": "CPU, CUDA(Ampere+) 또는 Vulkan 1.3"
          },
          {
            "기기": "Linux(glibc 2.34+)",
            "가속 방식(문서)": "CPU, CUDA(Ampere+) 또는 Vulkan 1.3"
          }
        ],
        "note": "고정된 최소 메모리는 없습니다. 문서에 따르면 ROCm은 쓰지 않으며 여러 GPU가 한 모델을 나눠 맡을 수 있습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "Magnitude 카탈로그의 로컬 모델",
        "columns": [
          "규모",
          "예시"
        ],
        "rows": [
          {
            "규모": "소형",
            "예시": "Qwen3.5 4B, Nemotron 3.5 Bolt E4B, Liquid LFM3 1.7B"
          },
          {
            "규모": "중형",
            "예시": "Gemma 4 12B, Qwen3.8 27B, Muse Glimmer 1.5 30B"
          },
          {
            "규모": "Mixture of experts",
            "예시": "Qwen3.6 35B-A3B, Qwen4 35B-A3B, Qwen3.8 Flash Next"
          },
          {
            "규모": "최대급",
            "예시": "DeepSeek V4.1 Flash, GLM-5.3 Flash, Mistral 5 Flash 422B"
          }
        ],
        "note": "예시는 [개발사 모델 페이지](https://magnitude.dev/models) 기준입니다. 지원 계열의 다른 GGUF 파일도 쓸 수 있으며 `magnitude models families`로 계열을 볼 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 API",
        "content": [
          "**아래 내용은 개발사 문서에서 가져온 것입니다.**"
        ],
        "items": [
          "**로컬 API.** 10100 포트에서 OpenAI·Anthropic 호환 엔드포인트를 제공합니다.",
          "**기본은 비공개.** API 키를 쓰는 네트워크 접근을 켜기 전까지 같은 컴퓨터에서만 접속됩니다.",
          "**에이전트 연결.** Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi, Cline을 한 번의 클릭으로 설정합니다.",
          "**모델 선택.** 지원 계열의 Hugging Face GGUF 모델을 사용할 수 있습니다.",
          "**자동 튜닝.** 모델을 내려받을 때 커널과 추측 디코딩을 하드웨어에 맞춥니다.",
          "**속도 수치.** [벤치마크 페이지](https://magnitude.dev/benchmarks)는 개발사가 보고한 기기별 결과입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "감지된 하드웨어 확인: `magnitude hardware`.",
          "다른 앱용 메모리 남기기: `magnitude memory set --vram-reserve 4G`.",
          "데스크톱 앱 없이 실행: `magnitude serve` 후 `magnitude app open`.",
          "직접 만든 클라이언트는 OpenAI 호환 주소 `http://127.0.0.1:10100/inference/v1`에 연결합니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Magnitude를 설치하기 전에",
        "content": "**먼저 운영체제와 그래픽 카드를 확인한 뒤 개발사의 속도 수치를 얼마나 믿을지 판단하십시오.**",
        "items": [
          "시스템 제한: 문서는 [macOS 15 이상](https://docs.magnitude.dev/installation/macos), [Windows 10 1809 버전 이상](https://docs.magnitude.dev/installation/windows), Linux는 [glibc 2.34 이상](https://docs.magnitude.dev/installation/linux)을 요구합니다.",
          "GPU 제한: [하드웨어 문서](https://docs.magnitude.dev/hardware)에 따르면 CUDA는 NVIDIA Ampere(RTX 30 시리즈)부터 쓰이고 다른 GPU는 Vulkan 1.3이 필요하며 Mac의 Docker는 CPU만 사용합니다.",
          "알려진 문제: M1 Max에서 예상보다 훨씬 느리다는 사용자 보고([이슈 383](https://github.com/magnitudedev/magnitude/issues/383), 2026년 12월 28일 종료. 0.3.51에서 빨라졌지만 예상에는 미달)가 있었고, Vulkan 로딩 실패([이슈 355](https://github.com/magnitudedev/magnitude/issues/355))는 2027년 1월 1일 기준 미해결입니다.",
          "개인정보: 개발사는 프롬프트, 파일, 모델이 기기에 남는다고 밝힙니다. 처리방침이나 약관은 찾지 못했으며 웹사이트 자체는 분석 도구를 사용합니다.",
          "대안: SSD를 활용하는 다른 엔진인 [Strata](/ko/power-local-llm/strata-review)나 오래 쓰인 단일 파일 실행기 [KoboldCpp](/ko/power-local-llm/koboldcpp-review)가 있습니다."
        ],
        "note": "위 신고는 특정 버전에 대한 개별 사용자 보고입니다."
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "RAM이나 SSD에서 읽는 모델에 같은 속도 기대: 문서에 따르면 그래픽 메모리에 모두 들어갈 때보다 느립니다.",
          "RAM을 그래픽 메모리에 더해 계산: RAM 64GB와 8GB 카드라면 그래픽 메모리는 8GB입니다.",
          "Mac의 Docker에서 GPU 속도 기대: 컨테이너는 CPU에서 실행되므로 macOS 앱을 사용하십시오.",
          "다른 기기에서 **Connection refused**: 네트워크 접근이 꺼져 있거나 실행 중이 아니거나 주소가 다릅니다.",
          "첫 응답이 느린 것을 고장으로 판단: 유휴 후에는 모델을 필요할 때 로드합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 도구",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "더 잘 맞는 경우"
        ],
        "rows": [
          {
            "도구": "[Strata](/ko/power-local-llm/strata-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "MIT",
            "더 잘 맞는 경우": "GPU·RAM·SSD에 큰 모델을 나누는 다른 엔진을 원할 때"
          },
          {
            "도구": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "AGPL-3.0",
            "더 잘 맞는 경우": "설정이 많은 휴대용 프로그램을 원할 때"
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "AMD 하드웨어에 중점을 둔 로컬 서버를 찾을 때"
          },
          {
            "도구": "[Rapid-MLX](/ko/power-local-llm/rapid-mlx-review)",
            "플랫폼": "Mac",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "Mac만 쓰고 MLX 기반 서버를 원할 때"
          }
        ],
        "note": "플랫폼과 라이선스는 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Magnitude는 어떻게 메모리보다 큰 모델을 실행하나요?",
            "a": "개발사에 따르면 많은 대형 공개 모델은 희소 mixture-of-experts 구조로, 토큰마다 일부만 작동합니다. Magnitude는 자주 쓰는 부분을 그래픽 메모리에, 다음을 RAM에, 나머지를 SSD에 두고 미리 불러옵니다."
          },
          {
            "q": "Ollama나 LM Studio가 필요합니까?",
            "a": "필요하지 않습니다. 개발사는 자체 추론 엔진이 있다고 설명합니다."
          },
          {
            "q": "인터넷 없이 작동합니까?",
            "a": "문서에 따르면 모델을 내려받은 뒤에는 연결이 필요 없습니다. 다운로드와 업데이트에는 네트워크를 씁니다."
          },
          {
            "q": "SSD에서 읽으면 수명이 줄어듭니까?",
            "a": "개발사는 읽기만 하므로 플래시 마모가 없다고 말합니다. 이는 개발사의 설명입니다."
          },
          {
            "q": "다른 컴퓨터에서 사용할 수 있습니까?",
            "a": "가능합니다. 설정에서 네트워크 접근을 켜고 생성된 API 키를 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "모델이 그래픽 메모리보다 크고 코딩 에이전트가 이를 로컬에서 쓰게 하려면 Magnitude를 써 볼 만합니다. 0.3.x 버전으로 빠르게 바뀌고 Vulkan 로딩에 관한 미해결 신고가 있으며 처리방침 페이지가 보이지 않으므로, 삭제하기 쉬운 모델로 시작해 속도를 직접 재 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Magnitude 웹사이트](https://magnitude.dev), [다운로드](https://magnitude.dev/download), [모델](https://magnitude.dev/models), [벤치마크](https://magnitude.dev/benchmarks), 2027년 1월 1일 확인.",
          "[Magnitude 문서](https://docs.magnitude.dev)의 설치, 하드웨어, 네트워크 접근, FAQ, 2027년 1월 1일 확인.",
          "[GitHub 저장소](https://github.com/magnitudedev/magnitude)의 README, 릴리스, 이슈 355·383·460, 2027년 1월 1일 확인.",
          "[Magnitude 빠른 시작](https://docs.magnitude.dev/get-started)",
          "[Magnitude 하드웨어 안내](https://docs.magnitude.dev/hardware)",
          "[Magnitude 네트워크 접근 안내](https://docs.magnitude.dev/api/network-access)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Strata 소개](/ko/power-local-llm/strata-review) — GPU·RAM·SSD에서 큰 모델 실행.",
          "[KoboldCpp 소개](/ko/power-local-llm/koboldcpp-review) — 휴대용 로컬 모델 실행기.",
          "[Lemonade 소개](/ko/power-local-llm/lemonade-review) — 로컬 모델 서버.",
          "[Rapid-MLX 소개](/ko/power-local-llm/rapid-mlx-review) — Apple Silicon용 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 모든 로컬 AI 도구."
        ]
      }
    }
  }
}
