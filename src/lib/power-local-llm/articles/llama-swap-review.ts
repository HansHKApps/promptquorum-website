// llama-swap Review: model-swapping proxy for local AI servers (mostlygeek/llama-swap)
// Sources (all read 2026-12-25, no hands-on testing): llama-swap.ai, README, docs/config.example.yaml, llama-swap.go (listen default),
// internal/config (EffectiveAuth), release v287 (2026-12-29), GitHub API (commits up to 2026-12-30), issue 1103. No star counts in text.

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
    "originalSource": "https://llama-swap.ai",
    "nugget": {
      "angle": "one binary and one file hot-swap any compatible local model server",
      "fact": "The README says llama-swap runs multiple models and hot-swaps between them on demand with any OpenAI- or Anthropic-compatible server, using one binary and one configuration file.",
      "sourceUrl": "https://github.com/mostlygeek/llama-swap#readme",
      "readDate": "2027-01-01"
    },
    "title": "llama-swap Review: Switch Local AI Models on Demand",
    "seoTitle": "llama-swap Review: Switch Local AI Models on Demand",
    "intro": "llama-swap is an open-source proxy that starts whichever local model server a request asks for and stops the one it replaces. This review is based on the [llama-swap website](https://llama-swap.ai), the README, the example configuration and the source code.",
    "metaDescription": "llama-swap review: a free MIT proxy that hot-swaps local model servers behind one API. One binary, one YAML file, setup steps and API key settings.",
    "twitterDescription": "llama-swap review: a free MIT proxy that hot-swaps local model servers behind one API. One binary, one YAML file, setup steps and API key settings.",
    "audience": "People who run several local models on one machine and want one API address in front of them.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap review",
    "targetKeywords": [
      "llama-swap review",
      "llama-swap api key",
      "llama-swap setup",
      "llama-swap config",
      "swap local llm models",
      "llama-swap vs ollama",
      "llama.cpp model swapping"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap is a free, MIT-licensed proxy that loads local AI models on demand behind one OpenAI- and Anthropic-compatible address, so you keep your own model servers and switch between them by name.** By default it asks for no API key and listens on every network interface, so set both before you use it on a shared network.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes llama-swap worth using?",
        "answer": "According to the project, one binary and one configuration file let you hot-swap any OpenAI- or Anthropic-compatible model server on demand, and you can upgrade the servers behind it whenever you like.",
        "bullets": [
          "Bind it to this computer with --listen localhost:8080.",
          "Add apiKeys before other devices can reach it.",
          "Request and response captures are kept in a buffer; captureBuffer: 0 turns this off."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is llama-swap?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up llama-swap",
        "anchor": "setup"
      },
      {
        "label": "llama-swap Hardware Requirements",
        "anchor": "hardware-requirements"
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
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits",
        "anchor": "limits"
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
            "text": "llama-swap sits in front of your local inference servers and swaps them as requests name different models."
          },
          {
            "type": "plain-terms",
            "text": "Instead of starting and stopping model servers by hand, you describe each one in one file and ask for it by name."
          }
        ],
        "items": [
          "Current release: v287 of 29 December 2026; the latest commit on main is from 30 December 2026.",
          "It does not include your models. Outside the unified Docker image, you also install the inference server yourself.",
          "One model is loaded at a time unless you configure a matrix for running several.",
          "No paid plan is listed; the project is MIT-licensed."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on public project material."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**The defaults favour easy access, not a locked-down server.**",
        "items": [
          "Network: the [start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) defaults to `:8080`, which means every interface. Pass `--listen localhost:8080` if only this computer should connect.",
          "Keys: the [example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) describes llama-swap as default-allow when `apiKeys` is empty.",
          "Stored traffic: `captureBuffer` keeps compressed request and response captures, 5 MB by default; set it to 0 to disable.",
          "Containers: the project's container guide says the default images run as root and points to the `non-root` tags."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is llama-swap?",
        "content": [
          "**llama-swap is a single Go program with one YAML configuration file.** Each entry under `models` holds the command that starts an inference server. When a request names a model, llama-swap starts that server and stops the previous one.",
          "The project names llama.cpp and its forks, vLLM, stable-diffusion.cpp, audio.cpp and ComfyUI, and says any OpenAI- or Anthropic-compatible server works. It was originally designed for llama-server, which it calls the best supported."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it with Homebrew, WinGet, Docker or a release binary, then point it at your config file.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS and Linux",
            "How to get it": "`brew tap mostlygeek/llama-swap` then `brew install llama-swap`"
          },
          {
            "Option": "Windows",
            "How to get it": "`winget install llama-swap` (maintained by a community contributor)"
          },
          {
            "Option": "Docker",
            "How to get it": "Unified images for CUDA and Vulkan from ghcr.io"
          },
          {
            "Option": "Binaries",
            "How to get it": "[Release page](https://github.com/mostlygeek/llama-swap/releases): Linux, macOS, Windows, FreeBSD"
          },
          {
            "Option": "Website",
            "How to get it": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found on the website"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "A terminal and a hand-written config file are required. The version above, v287, was released on 29 December 2026."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up llama-swap",
        "content": [
          "**The steps follow the [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "Install with Homebrew, WinGet, Docker or a release binary.",
          "Write a config.yaml with one entry under models; its cmd starts your server and uses ${PORT} for the port.",
          "Start it with `llama-swap --config config.yaml --listen localhost:8080`.",
          "Point your client at http://localhost:8080/v1 and use the model ID from the config.",
          "Open http://localhost:8080/ui/ for the playground and logs.",
          "Add apiKeys in the config before other devices can reach it."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "llama-swap Hardware Requirements",
        "content": [
          "**llama-swap is one program; memory needs come from the models it loads.**"
        ],
        "items": [
          "**Binaries:** Linux, macOS, Windows and FreeBSD, on the [release page](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**NVIDIA Docker images:** `unified-cuda13` for RTX 20xx and newer (amd64, arm64), `unified-cuda` for Pascal to Ada cards (amd64).",
          "**Other GPUs:** `unified-vulkan` for AMD and other Vulkan-capable cards (amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Chat and embeddings on one GPU.** Define one entry per model; llama-swap loads the one each request names.",
          "**Free memory when idle.** Set a ttl so a model unloads after a timeout.",
          "**Run two at once.** A matrix lists which models may stay loaded together."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Binding loopback inside a published container.** The README says to keep LLAMA_SWAP_LISTEN on 0.0.0.0 whenever you publish a port.",
          "**Buffering in nginx.** Streamed answers break unless response buffering is off for streaming endpoints.",
          "**Slow-loading models.** The [example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) sets healthCheckTimeout to 120 seconds by default; raise it if loading stalls longer.",
          "**Leaving the default listen address.** It is reachable from your network until you change it."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**The project describes these features.**"
        ],
        "items": [
          "**On-demand swapping** of models across different server programs.",
          "**Broad API surface:** chat, completions, responses, embeddings, audio, images, video and Anthropic messages.",
          "**Web interface** at `/ui/` with a playground, request metrics, captures and logs.",
          "**Automatic unloading** after a timeout (`ttl`), preloading through hooks and a matrix for running models side by side.",
          "**Request filters** that strip or set parameters before they reach the model server."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Single-GPU users** who switch between chat, embedding, speech or image models.",
          "**llama.cpp or vLLM users** who want to keep their own server builds and flags.",
          "**Tinkerers** comfortable with YAML and a terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits",
        "items": [
          "**Waiting on a swap.** A request for an unloaded model has to wait for it to load; an open [user report](https://github.com/mostlygeek/llama-swap/issues/726) describes a client giving up during a long load.",
          "**Shared keys.** An API key protects the inference endpoints; review what else it opens, including the web interface, before handing one to someone.",
          "**Community packages.** The WinGet and MacPorts packages are not official parts of the project."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Olla](/power-local-llm/olla-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache-2.0, free",
            "Key difference": "Load balancer and failover across model servers you already run"
          },
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT, freemium",
            "Key difference": "Gateway to many providers, local and cloud"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT, free",
            "Key difference": "Downloads and runs models itself instead of wrapping your servers"
          },
          {
            "App": "[RamaLama](/power-local-llm/ramalama-review)",
            "Platforms": "macOS, Linux, Windows",
            "License": "MIT, free",
            "Key difference": "Runs models inside containers"
          }
        ],
        "note": "Choose llama-swap when you want to swap your own server commands on one machine."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does llama-swap need an API key?",
            "a": "Not by default. The example configuration says that with an empty apiKeys list, which is the default, authorization is not checked. You switch it on by adding one or more keys to the config file."
          },
          {
            "q": "Does llama-swap download models?",
            "a": "Your config file points at model files or commands that you provide. The unified Docker image bundles inference servers, and you mount your models into it."
          },
          {
            "q": "Can llama-swap load two models at once?",
            "a": "Yes, if you configure a matrix. The basic setup handles one model at a time."
          },
          {
            "q": "Does it work behind nginx?",
            "a": "The README says to disable response buffering for streaming endpoints, otherwise streamed answers break."
          },
          {
            "q": "Can MCP clients use it?",
            "a": "The documentation tools are served at `/api/mcp`, so an MCP client can ask questions about your configuration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llama-swap is a focused tool for people who run several local models and want to keep control of the underlying servers. The single binary and one-file setup are its appeal; you write the configuration by hand. Set a listen address and API keys first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — project overview and install steps.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — features, install paths and behaviour.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — defaults for apiKeys and captureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — default listen address.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — current release, 29 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Olla](/power-local-llm/olla-review) — a proxy with failover across several model servers.",
          "[LiteLLM](/power-local-llm/litellm-review) — a gateway across many model providers.",
          "[Ollama](/power-local-llm/ollama-review) — a model runtime with its own model library.",
          "[RamaLama](/power-local-llm/ramalama-review) — running models in containers.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "llama-swap Review: Switch Local AI Models on Demand",
      "description": "llama-swap review: a free MIT proxy that hot-swaps local model servers behind one API. One binary, one YAML file, setup steps and API key settings.",
      "url": "https://www.promptquorum.com/power-local-llm/llama-swap-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who run several local models on one machine"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "llama-swap"
        },
        {
          "@type": "Thing",
          "name": "Model swapping proxy"
        },
        {
          "@type": "Thing",
          "name": "Local LLM server"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llama-swap-review"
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
          "name": "llama-swap Review",
          "item": "https://www.promptquorum.com/power-local-llm/llama-swap-review"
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
    "title": "llama-swap-Rezension: Lokale Modelle nach Bedarf wechseln",
    "seoTitle": "llama-swap-Rezension: Lokale Modelle nach Bedarf wechseln",
    "intro": "llama-swap ist ein quelloffener Proxy, der den lokalen Modellserver startet, den eine Anfrage verlangt, und den vorherigen beendet. Grundlage sind die [llama-swap-Website](https://llama-swap.ai), die README, die Beispielkonfiguration und der Quellcode.",
    "metaDescription": "llama-swap-Rezension: kostenloser MIT-Proxy, der lokale Modellserver hinter einer API wechselt. Eine Binärdatei, eine YAML-Datei, Einrichtung und API-Keys.",
    "twitterDescription": "llama-swap-Rezension: kostenloser MIT-Proxy, der lokale Modellserver hinter einer API wechselt. Eine Binärdatei, eine YAML-Datei, Einrichtung und API-Keys.",
    "audience": "Alle, die mehrere lokale Modelle auf einem Rechner betreiben und dafür eine einzige API-Adresse wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap test",
    "targetKeywords": [
      "llama-swap test",
      "llama-swap api key",
      "llama-swap einrichten",
      "llama-swap konfiguration",
      "lokale llm modelle wechseln",
      "llama-swap oder ollama",
      "llama.cpp modellwechsel"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap ist ein kostenloser Proxy unter MIT-Lizenz, der lokale KI-Modelle nach Bedarf hinter einer OpenAI- und Anthropic-kompatiblen Adresse lädt: Sie behalten Ihre Modellserver und wechseln per Name.** Standardmäßig verlangt er keinen API-Key und lauscht auf jeder Netzwerkschnittstelle; stellen Sie beides ein, bevor Sie ihn in einem gemeinsam genutzten Netz verwenden.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich llama-swap?",
        "answer": "Laut Projekt wechseln eine Binärdatei und eine Konfigurationsdatei jeden OpenAI- oder Anthropic-kompatiblen Modellserver nach Bedarf, und die Server dahinter können Sie jederzeit aktualisieren.",
        "bullets": [
          "Mit --listen localhost:8080 an diesen Rechner binden.",
          "apiKeys setzen, bevor andere Geräte zugreifen.",
          "Anfragen und Antworten werden in einem Puffer gehalten; captureBuffer: 0 schaltet das ab."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist llama-swap?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "llama-swap einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen für llama-swap",
        "anchor": "hardware-requirements"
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
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen",
        "anchor": "limits"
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
            "text": "llama-swap sitzt vor Ihren lokalen Inferenzservern und wechselt sie, sobald Anfragen ein anderes Modell nennen."
          },
          {
            "type": "plain-terms",
            "text": "Statt Modellserver von Hand zu starten und zu beenden, beschreiben Sie jeden in einer Datei und rufen ihn beim Namen auf."
          }
        ],
        "items": [
          "Aktuelle Version: v287 vom 29. Dezember 2026; der neueste Commit auf main stammt vom 30. Dezember 2026.",
          "Modelle sind nicht enthalten. Außerhalb des Unified-Docker-Images installieren Sie auch den Inferenzserver selbst.",
          "Es ist jeweils ein Modell geladen, sofern Sie keine Matrix für mehrere konfigurieren.",
          "Ein kostenpflichtiger Tarif ist nicht genannt; das Projekt steht unter MIT-Lizenz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst ausprobiert: Diese Rezension stützt sich auf öffentliches Projektmaterial."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Die Voreinstellungen sind auf leichten Zugriff ausgelegt, nicht auf einen abgeschotteten Server.**",
        "items": [
          "Netzwerk: Laut [Startcode](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) ist `:8080` voreingestellt, also jede Schnittstelle. Mit `--listen localhost:8080` verbindet sich nur dieser Rechner.",
          "Schlüssel: Die [Beispielkonfiguration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) beschreibt llama-swap bei leerer `apiKeys`-Liste als „default-allow“, also offen.",
          "Gespeicherter Verkehr: `captureBuffer` hält komprimierte Anfragen und Antworten vor, standardmäßig 5 MB; der Wert 0 schaltet das ab.",
          "Container: Laut Container-Leitfaden des Projekts laufen die Standard-Images als root; dafür gibt es `non-root`-Tags."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist llama-swap?",
        "content": [
          "**llama-swap ist ein einzelnes Go-Programm mit einer YAML-Konfigurationsdatei.** Jeder Eintrag unter `models` enthält den Befehl, der einen Inferenzserver startet. Nennt eine Anfrage ein Modell, startet llama-swap diesen Server und beendet den vorherigen.",
          "Das Projekt nennt llama.cpp samt Forks, vLLM, stable-diffusion.cpp, audio.cpp und ComfyUI und sagt, jeder OpenAI- oder Anthropic-kompatible Server funktioniere. Entworfen wurde es für llama-server, der laut Projekt am besten unterstützt ist."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie es mit Homebrew, WinGet, Docker oder als Binärdatei und übergeben Sie Ihre Konfigurationsdatei.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "macOS und Linux",
            "Bezug": "`brew tap mostlygeek/llama-swap`, dann `brew install llama-swap`"
          },
          {
            "Option": "Windows",
            "Bezug": "`winget install llama-swap` (von einem Community-Mitglied gepflegt)"
          },
          {
            "Option": "Docker",
            "Bezug": "Unified-Images für CUDA und Vulkan auf ghcr.io"
          },
          {
            "Option": "Binärdateien",
            "Bezug": "[Release-Seite](https://github.com/mostlygeek/llama-swap/releases): Linux, macOS, Windows, FreeBSD"
          },
          {
            "Option": "Website",
            "Bezug": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Auf der Website nicht gefunden"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "Ein Terminal und eine selbst geschriebene Konfigurationsdatei sind nötig. Die genannte Version v287 erschien am 29. Dezember 2026."
      },
      "setup": {
        "id": "setup",
        "title": "llama-swap einrichten",
        "content": [
          "**Die Schritte folgen der [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "Installieren Sie per Homebrew, WinGet, Docker oder Release-Binärdatei.",
          "Schreiben Sie eine config.yaml mit einem Eintrag unter models; cmd startet Ihren Server und nutzt ${PORT} als Port.",
          "Starten Sie mit `llama-swap --config config.yaml --listen localhost:8080`.",
          "Richten Sie Ihren Client auf http://localhost:8080/v1 und nutzen Sie die Modell-ID aus der Konfiguration.",
          "Öffnen Sie http://localhost:8080/ui/ für Playground und Logs.",
          "Tragen Sie apiKeys ein, bevor andere Geräte zugreifen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen für llama-swap",
        "content": [
          "**llama-swap ist ein einzelnes Programm; der Speicherbedarf kommt von den geladenen Modellen.**"
        ],
        "items": [
          "**Binärdateien:** Linux, macOS, Windows und FreeBSD auf der [Release-Seite](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**Docker-Images für NVIDIA:** `unified-cuda13` ab RTX 20xx (amd64, arm64), `unified-cuda` für Karten von Pascal bis Ada (amd64).",
          "**Andere GPUs:** `unified-vulkan` für AMD und andere Vulkan-fähige Karten (amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Chat und Embeddings auf einer GPU.** Ein Eintrag je Modell; llama-swap lädt das, das die Anfrage nennt.",
          "**Speicher im Leerlauf freigeben.** Mit ttl wird ein Modell nach Ablauf entladen.",
          "**Zwei Modelle gleichzeitig.** Eine Matrix legt fest, welche zusammen geladen bleiben dürfen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Loopback im veröffentlichten Container.** Laut README muss LLAMA_SWAP_LISTEN auf 0.0.0.0 bleiben, wenn Sie einen Port veröffentlichen.",
          "**Pufferung in nginx.** Gestreamte Antworten brechen, wenn die Pufferung für Streaming-Endpunkte aktiv ist.",
          "**Langsam ladende Modelle.** healthCheckTimeout steht laut [Beispielkonfiguration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) standardmäßig auf 120 Sekunden; erhöhen Sie den Wert bei Bedarf.",
          "**Standard-Adresse beibehalten.** Damit ist der Dienst aus Ihrem Netz erreichbar."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        "items": [
          "**Modellwechsel nach Bedarf** über verschiedene Serverprogramme hinweg.",
          "**Breite API:** Chat, Completions, Responses, Embeddings, Audio, Bilder, Video und Anthropic Messages.",
          "**Weboberfläche** unter `/ui/` mit Playground, Anfragemetriken, Mitschnitten und Logs.",
          "**Automatisches Entladen** nach einer Zeitspanne (`ttl`), Vorladen über Hooks und eine Matrix für parallele Modelle.",
          "**Anfragefilter**, die Parameter entfernen oder setzen, bevor sie den Modellserver erreichen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Nutzer mit einer GPU**, die zwischen Chat-, Embedding-, Sprach- und Bildmodellen wechseln.",
          "**llama.cpp- oder vLLM-Nutzer**, die eigene Server-Builds und Parameter behalten wollen.",
          "**Bastler**, die mit YAML und Terminal vertraut sind."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen",
        "items": [
          "**Wartezeit beim Wechsel.** Eine Anfrage an ein nicht geladenes Modell muss auf das Laden warten; eine offene [Nutzermeldung](https://github.com/mostlygeek/llama-swap/issues/726) beschreibt einen Client, der bei langem Laden abbrach.",
          "**Geteilte Schlüssel.** Ein API-Key schützt die Inferenz-Endpunkte; prüfen Sie, was er sonst öffnet, auch die Weboberfläche, bevor Sie ihn weitergeben.",
          "**Community-Pakete.** Die Pakete für WinGet und MacPorts gehören nicht offiziell zum Projekt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Olla](/de/power-local-llm/olla-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache-2.0, kostenlos",
            "Wichtigster Unterschied": "Lastverteilung und Failover über bereits laufende Modellserver"
          },
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT, Freemium",
            "Wichtigster Unterschied": "Gateway zu vielen lokalen und Cloud-Anbietern"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT, kostenlos",
            "Wichtigster Unterschied": "Lädt und betreibt Modelle selbst, statt eigene Server zu umhüllen"
          },
          {
            "App": "[RamaLama](/de/power-local-llm/ramalama-review)",
            "Plattformen": "macOS, Linux, Windows",
            "Lizenz": "MIT, kostenlos",
            "Wichtigster Unterschied": "Führt Modelle in Containern aus"
          }
        ],
        "note": "llama-swap passt, wenn Sie eigene Serverbefehle auf einem Rechner wechseln wollen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Braucht llama-swap einen API-Key?",
            "a": "Standardmäßig nicht. Laut Beispielkonfiguration wird bei leerer apiKeys-Liste, der Voreinstellung, keine Berechtigung geprüft. Sie aktivieren die Prüfung mit einem oder mehreren Schlüsseln in der Konfigurationsdatei."
          },
          {
            "q": "Lädt llama-swap Modelle herunter?",
            "a": "Ihre Konfigurationsdatei verweist auf Modelldateien oder Befehle, die Sie bereitstellen. Das Unified-Docker-Image enthält Inferenzserver; die Modelle binden Sie ein."
          },
          {
            "q": "Kann llama-swap zwei Modelle gleichzeitig laden?",
            "a": "Ja, mit einer konfigurierten Matrix. Die Grundeinrichtung bedient ein Modell nach dem anderen."
          },
          {
            "q": "Funktioniert es hinter nginx?",
            "a": "Laut README müssen Sie das Antwort-Buffering für Streaming-Endpunkte abschalten, sonst brechen gestreamte Antworten."
          },
          {
            "q": "Können MCP-Clients es nutzen?",
            "a": "Die Dokumentationswerkzeuge liegen unter `/api/mcp`; ein MCP-Client kann so Fragen zu Ihrer Konfiguration stellen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "llama-swap ist ein gezieltes Werkzeug für alle, die mehrere lokale Modelle betreiben und die Server selbst kontrollieren wollen. Für die App sprechen eine Binärdatei und eine Konfigurationsdatei; die Konfiguration schreiben Sie selbst. Setzen Sie zuerst Listen-Adresse und API-Keys."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — Projektüberblick und Installationsschritte.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — Funktionen, Installationswege und Verhalten.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — Voreinstellungen für apiKeys und captureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — voreingestellte Listen-Adresse.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — aktuelle Version vom 29. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Olla](/de/power-local-llm/olla-review) — ein Proxy mit Failover über mehrere Modellserver.",
          "[LiteLLM](/de/power-local-llm/litellm-review) — ein Gateway zu vielen Modellanbietern.",
          "[Ollama](/de/power-local-llm/ollama-review) — eine Laufzeit mit eigener Modellbibliothek.",
          "[RamaLama](/de/power-local-llm/ramalama-review) — Modelle in Containern betreiben.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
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
    "title": "Avis llama-swap : changer de modèle local à la demande",
    "seoTitle": "Avis llama-swap : changer de modèle local à la demande",
    "intro": "llama-swap est un proxy open source qui démarre le serveur de modèle local demandé par une requête et arrête le précédent. Cet avis s’appuie sur le [site de llama-swap](https://llama-swap.ai), le README, la configuration d’exemple et le code source.",
    "metaDescription": "Avis sur llama-swap : proxy MIT gratuit qui permute des serveurs de modèles locaux derrière une API. Un binaire, un fichier YAML, étapes et clés API.",
    "twitterDescription": "Avis sur llama-swap : proxy MIT gratuit qui permute des serveurs de modèles locaux derrière une API. Un binaire, un fichier YAML, étapes et clés API.",
    "audience": "Les personnes qui font tourner plusieurs modèles locaux sur une machine et veulent une seule adresse d’API.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap avis",
    "targetKeywords": [
      "llama-swap avis",
      "llama-swap clé api",
      "installer llama-swap",
      "configuration llama-swap",
      "changer de modèle llm local",
      "llama-swap ou ollama",
      "llama.cpp changement de modèle"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap est un proxy gratuit sous licence MIT qui charge à la demande des modèles d’IA locale derrière une adresse compatible OpenAI et Anthropic : vous gardez vos serveurs de modèles et passez de l’un à l’autre par leur nom.** Par défaut, il ne demande pas de clé API et écoute sur toutes les interfaces réseau : réglez les deux avant de l’utiliser sur un réseau partagé.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi utiliser llama-swap ?",
        "answer": "Selon le projet, un binaire et un fichier de configuration permutent à la demande tout serveur de modèles compatible OpenAI ou Anthropic, et vous pouvez mettre ces serveurs à jour quand vous voulez.",
        "bullets": [
          "Limitez-le à cet ordinateur avec --listen localhost:8080.",
          "Ajoutez des apiKeys avant que d’autres appareils y accèdent.",
          "Les requêtes et réponses sont gardées dans un tampon ; captureBuffer: 0 le désactive."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que llama-swap ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configurer llama-swap",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle pour llama-swap",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites",
        "anchor": "limits"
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
            "text": "llama-swap se place devant vos serveurs d’inférence locaux et les échange quand les requêtes désignent d’autres modèles."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de lancer et d’arrêter des serveurs à la main, vous les décrivez dans un fichier et les appelez par leur nom."
          }
        ],
        "items": [
          "Version actuelle : v287 du 29 décembre 2026 ; le dernier commit sur main date du 30 décembre 2026.",
          "Les modèles ne sont pas fournis. Hors de l’image Docker unifiée, vous installez aussi le serveur d’inférence.",
          "Un seul modèle est chargé à la fois, sauf si vous configurez une matrice.",
          "Aucune offre payante n’est indiquée ; le projet est sous licence MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non essayé par nos soins : cet avis repose sur les documents publics du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "content": "**Les réglages par défaut privilégient la facilité d’accès, pas un serveur verrouillé.**",
        "items": [
          "Réseau : le [code de démarrage](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) utilise `:8080` par défaut, donc toutes les interfaces. Passez `--listen localhost:8080` pour n’autoriser que cet ordinateur.",
          "Clés : la [configuration d’exemple](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) indique que llama-swap autorise tout par défaut quand `apiKeys` est vide.",
          "Trafic conservé : `captureBuffer` garde des captures compressées des requêtes et réponses, 5 Mo par défaut ; la valeur 0 les désactive.",
          "Conteneurs : selon le guide du projet, les images par défaut tournent en root ; des tags `non-root` existent."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que llama-swap ?",
        "content": [
          "**llama-swap est un programme Go unique avec un fichier de configuration YAML.** Chaque entrée de `models` contient la commande qui lance un serveur d’inférence. Quand une requête nomme un modèle, llama-swap lance ce serveur et arrête le précédent.",
          "Le projet cite llama.cpp et ses forks, vLLM, stable-diffusion.cpp, audio.cpp et ComfyUI, et indique que tout serveur compatible OpenAI ou Anthropic convient. Il a été conçu à l’origine pour llama-server, qu’il dit le mieux pris en charge."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installez-le avec Homebrew, WinGet, Docker ou un binaire, puis indiquez votre fichier de configuration.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS et Linux",
            "Comment l’obtenir": "`brew tap mostlygeek/llama-swap` puis `brew install llama-swap`"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "`winget install llama-swap` (maintenu par un contributeur de la communauté)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "Images unifiées CUDA et Vulkan sur ghcr.io"
          },
          {
            "Option": "Binaires",
            "Comment l’obtenir": "[Page des versions](https://github.com/mostlygeek/llama-swap/releases) : Linux, macOS, Windows, FreeBSD"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune trouvée sur le site"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "Un terminal et un fichier de configuration écrit à la main sont nécessaires. La version v287 citée date du 29 décembre 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer llama-swap",
        "content": [
          "**Les étapes suivent le [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "Installez avec Homebrew, WinGet, Docker ou un binaire publié.",
          "Écrivez un config.yaml avec une entrée sous models ; cmd lance votre serveur et utilise ${PORT} comme port.",
          "Démarrez avec `llama-swap --config config.yaml --listen localhost:8080`.",
          "Pointez votre client vers http://localhost:8080/v1 avec l’identifiant de modèle du fichier.",
          "Ouvrez http://localhost:8080/ui/ pour le bac à sable et les journaux.",
          "Ajoutez des apiKeys avant que d’autres appareils y accèdent."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle pour llama-swap",
        "content": [
          "**llama-swap est un seul programme ; la mémoire requise dépend des modèles chargés.**"
        ],
        "items": [
          "**Binaires :** Linux, macOS, Windows et FreeBSD sur la [page des versions](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**Images Docker NVIDIA :** `unified-cuda13` à partir des RTX 20xx (amd64, arm64), `unified-cuda` pour les cartes Pascal à Ada (amd64).",
          "**Autres GPU :** `unified-vulkan` pour AMD et les autres cartes Vulkan (amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Chat et embeddings sur un GPU.** Une entrée par modèle ; llama-swap charge celui que nomme la requête.",
          "**Libérer la mémoire au repos.** Un ttl décharge le modèle après un délai.",
          "**Deux modèles à la fois.** Une matrice indique lesquels peuvent rester chargés ensemble."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Loopback dans un conteneur publié.** Le README demande de laisser LLAMA_SWAP_LISTEN sur 0.0.0.0 si vous publiez un port.",
          "**Mise en tampon dans nginx.** Le streaming casse si le tampon reste actif sur ces points d’accès.",
          "**Modèles lents à charger.** healthCheckTimeout vaut 120 secondes par défaut selon la [configuration d’exemple](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) ; augmentez-le au besoin.",
          "**Garder l’adresse par défaut.** Le service reste joignable depuis votre réseau."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Voici les fonctions décrites par le projet.**"
        ],
        "items": [
          "**Permutation à la demande** entre différents programmes serveurs.",
          "**API étendue :** chat, completions, responses, embeddings, audio, images, vidéo et messages Anthropic.",
          "**Interface web** sur `/ui/` avec bac à sable, métriques, captures et journaux.",
          "**Déchargement automatique** après un délai (`ttl`), préchargement par hooks et matrice pour des modèles en parallèle.",
          "**Filtres de requêtes** qui retirent ou fixent des paramètres avant le serveur de modèle."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Utilisateurs d’un seul GPU** qui alternent modèles de discussion, d’embeddings, de parole ou d’images.",
          "**Utilisateurs de llama.cpp ou vLLM** qui veulent garder leurs serveurs et options.",
          "**Bidouilleurs** à l’aise avec YAML et le terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites",
        "items": [
          "**Attente lors d’une permutation.** Une requête vers un modèle non chargé attend son chargement ; un [signalement d’utilisateur](https://github.com/mostlygeek/llama-swap/issues/726) encore ouvert décrit un client qui abandonne.",
          "**Clés partagées.** Une clé API protège les points d’inférence ; vérifiez ce qu’elle ouvre d’autre, interface web comprise, avant de la donner.",
          "**Paquets communautaires.** Les paquets WinGet et MacPorts ne font pas officiellement partie du projet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Olla](/fr/power-local-llm/olla-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache-2.0, gratuit",
            "Différence principale": "Répartition de charge et bascule entre serveurs déjà en service"
          },
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT, freemium",
            "Différence principale": "Passerelle vers de nombreux fournisseurs, locaux et cloud"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT, gratuit",
            "Différence principale": "Télécharge et exécute lui-même les modèles"
          },
          {
            "Application": "[RamaLama](/fr/power-local-llm/ramalama-review)",
            "Plateformes": "macOS, Linux, Windows",
            "Licence": "MIT, gratuit",
            "Différence principale": "Exécute les modèles dans des conteneurs"
          }
        ],
        "note": "Choisissez llama-swap pour permuter vos propres commandes serveur sur une machine."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "llama-swap exige-t-il une clé API ?",
            "a": "Pas par défaut. D’après la configuration d’exemple, avec une liste apiKeys vide, réglage initial, aucune autorisation n’est vérifiée. On l’active en ajoutant une ou plusieurs clés au fichier."
          },
          {
            "q": "llama-swap télécharge-t-il les modèles ?",
            "a": "Votre fichier de configuration désigne des fichiers ou des commandes que vous fournissez. L’image Docker unifiée contient des serveurs d’inférence ; vous y montez vos modèles."
          },
          {
            "q": "llama-swap peut-il charger deux modèles à la fois ?",
            "a": "Oui, avec une matrice configurée. La configuration de base traite un modèle à la fois."
          },
          {
            "q": "Fonctionne-t-il derrière nginx ?",
            "a": "Le README demande de désactiver la mise en tampon des réponses pour le streaming, sinon les réponses en flux sont cassées."
          },
          {
            "q": "Les clients MCP peuvent-ils l’utiliser ?",
            "a": "Les outils de documentation sont exposés sur `/api/mcp` : un client MCP peut interroger votre configuration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llama-swap est un outil ciblé pour qui fait tourner plusieurs modèles locaux et veut garder la main sur les serveurs. Un binaire et un fichier font son attrait ; la configuration s’écrit à la main. Réglez d’abord l’adresse d’écoute et les clés."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — présentation du projet et installation.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — fonctions, modes d’installation et comportement.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — valeurs par défaut de apiKeys et captureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — adresse d’écoute par défaut.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — version actuelle du 29 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Olla](/fr/power-local-llm/olla-review) — un proxy avec bascule entre serveurs de modèles.",
          "[LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle vers de nombreux fournisseurs.",
          "[Ollama](/fr/power-local-llm/ollama-review) — un moteur avec sa propre bibliothèque de modèles.",
          "[RamaLama](/fr/power-local-llm/ramalama-review) — exécuter des modèles en conteneurs.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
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
    "title": "Reseña de llama-swap: alterna modelos de IA local",
    "seoTitle": "Reseña de llama-swap: alterna modelos de IA local",
    "intro": "llama-swap es un proxy de código abierto que arranca el servidor de modelo local que pide cada solicitud y detiene el anterior. Esta reseña se basa en la [web de llama-swap](https://llama-swap.ai), el README, la configuración de ejemplo y el código fuente.",
    "metaDescription": "Reseña de llama-swap: proxy MIT gratuito que alterna servidores de modelos locales tras una sola API. Un binario, un archivo YAML, pasos y claves API.",
    "twitterDescription": "Reseña de llama-swap: proxy MIT gratuito que alterna servidores de modelos locales tras una sola API. Un binario, un archivo YAML, pasos y claves API.",
    "audience": "Quienes ejecutan varios modelos locales en un equipo y quieren una única dirección de API.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap análisis",
    "targetKeywords": [
      "llama-swap análisis",
      "llama-swap clave api",
      "instalar llama-swap",
      "configurar llama-swap",
      "cambiar modelos llm locales",
      "llama-swap o ollama",
      "llama.cpp cambio de modelo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap es un proxy gratuito con licencia MIT que carga modelos de IA local bajo demanda tras una dirección compatible con OpenAI y Anthropic: conservas tus servidores de modelos y cambias entre ellos por nombre.** Por defecto no pide clave API y escucha en todas las interfaces de red: configura ambas cosas antes de usarlo en una red compartida.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena usar llama-swap?",
        "answer": "Según el proyecto, un binario y un archivo de configuración alternan bajo demanda cualquier servidor de modelos compatible con OpenAI o Anthropic, y puedes actualizar esos servidores cuando quieras.",
        "bullets": [
          "Limítalo a este equipo con --listen localhost:8080.",
          "Añade apiKeys antes de que otros dispositivos puedan acceder.",
          "Las solicitudes y respuestas se guardan en un búfer; captureBuffer: 0 lo desactiva."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es llama-swap?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar llama-swap",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware de llama-swap",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites",
        "anchor": "limits"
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
            "text": "llama-swap se coloca delante de tus servidores de inferencia locales y los intercambia según el modelo que pida cada solicitud."
          },
          {
            "type": "plain-terms",
            "text": "En lugar de arrancar y parar servidores a mano, describes cada uno en un archivo y lo pides por su nombre."
          }
        ],
        "items": [
          "Versión actual: v287 del 29 de diciembre de 2026; el último commit en main es del 30 de diciembre de 2026.",
          "No incluye los modelos. Fuera de la imagen Docker unificada, instalas también el servidor de inferencia.",
          "Se carga un modelo cada vez, salvo que configures una matriz.",
          "No se indica ningún plan de pago; el proyecto usa licencia MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No lo hemos probado en persona: esta reseña se basa en material público del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Los valores iniciales favorecen el acceso fácil, no un servidor cerrado.**",
        "items": [
          "Red: el [código de arranque](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) usa `:8080` por defecto, es decir, todas las interfaces. Usa `--listen localhost:8080` si solo debe conectarse este equipo.",
          "Claves: la [configuración de ejemplo](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) describe que llama-swap permite todo por defecto si `apiKeys` está vacío.",
          "Tráfico guardado: `captureBuffer` conserva capturas comprimidas de solicitudes y respuestas, 5 MB por defecto; con 0 se desactiva.",
          "Contenedores: según la guía del proyecto, las imágenes por defecto se ejecutan como root; existen etiquetas `non-root`."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es llama-swap?",
        "content": [
          "**llama-swap es un único programa en Go con un archivo de configuración YAML.** Cada entrada de `models` contiene el comando que arranca un servidor de inferencia. Cuando una solicitud nombra un modelo, llama-swap arranca ese servidor y detiene el anterior.",
          "El proyecto cita llama.cpp y sus forks, vLLM, stable-diffusion.cpp, audio.cpp y ComfyUI, y dice que sirve cualquier servidor compatible con OpenAI o Anthropic. Se diseñó en origen para llama-server, que considera el mejor soportado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instálalo con Homebrew, WinGet, Docker o un binario y apúntalo a tu archivo de configuración.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS y Linux",
            "Cómo conseguirlo": "`brew tap mostlygeek/llama-swap` y después `brew install llama-swap`"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "`winget install llama-swap` (mantenido por un colaborador de la comunidad)"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "Imágenes unificadas para CUDA y Vulkan en ghcr.io"
          },
          {
            "Opción": "Binarios",
            "Cómo conseguirlo": "[Página de versiones](https://github.com/mostlygeek/llama-swap/releases): Linux, macOS, Windows, FreeBSD"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró en el sitio"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "Hace falta un terminal y un archivo de configuración escrito a mano. La versión v287 citada se publicó el 29 de diciembre de 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar llama-swap",
        "content": [
          "**Los pasos siguen el [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "Instala con Homebrew, WinGet, Docker o un binario de la versión.",
          "Escribe un config.yaml con una entrada en models; cmd arranca tu servidor y usa ${PORT} como puerto.",
          "Arranca con `llama-swap --config config.yaml --listen localhost:8080`.",
          "Apunta tu cliente a http://localhost:8080/v1 y usa el ID de modelo de la configuración.",
          "Abre http://localhost:8080/ui/ para el área de pruebas y los registros.",
          "Añade apiKeys antes de que otros dispositivos puedan acceder."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware de llama-swap",
        "content": [
          "**llama-swap es un solo programa; la memoria necesaria depende de los modelos que carga.**"
        ],
        "items": [
          "**Binarios:** Linux, macOS, Windows y FreeBSD en la [página de versiones](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**Imágenes Docker para NVIDIA:** `unified-cuda13` para RTX 20xx o posteriores (amd64, arm64), `unified-cuda` para tarjetas de Pascal a Ada (amd64).",
          "**Otras GPU:** `unified-vulkan` para AMD y otras tarjetas con Vulkan (amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chat y embeddings en una GPU.** Una entrada por modelo; llama-swap carga el que pide cada solicitud.",
          "**Liberar memoria en reposo.** Con ttl un modelo se descarga tras un tiempo.",
          "**Dos modelos a la vez.** Una matriz indica cuáles pueden quedar cargados juntos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Usar loopback en un contenedor publicado.** El README pide dejar LLAMA_SWAP_LISTEN en 0.0.0.0 si publicas un puerto.",
          "**Búfer en nginx.** Las respuestas en streaming se rompen si no desactivas el búfer en esos endpoints.",
          "**Modelos que cargan despacio.** healthCheckTimeout es de 120 segundos por defecto según la [configuración de ejemplo](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml); súbelo si hace falta.",
          "**Dejar la dirección por defecto.** El servicio queda accesible desde tu red."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Estas son las funciones que describe el proyecto.**"
        ],
        "items": [
          "**Cambio bajo demanda** entre distintos programas servidores.",
          "**API amplia:** chat, completions, responses, embeddings, audio, imágenes, vídeo y mensajes de Anthropic.",
          "**Interfaz web** en `/ui/` con zona de pruebas, métricas, capturas y registros.",
          "**Descarga automática** tras un tiempo (`ttl`), precarga mediante hooks y matriz para modelos en paralelo.",
          "**Filtros de solicitudes** que quitan o fijan parámetros antes de llegar al servidor."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios con una sola GPU** que alternan modelos de chat, embeddings, voz o imagen.",
          "**Usuarios de llama.cpp o vLLM** que quieren conservar sus servidores y opciones.",
          "**Aficionados** cómodos con YAML y el terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites",
        "items": [
          "**Espera al cambiar.** Una solicitud para un modelo no cargado espera a que se cargue; un [informe de usuario](https://github.com/mostlygeek/llama-swap/issues/726) abierto describe un cliente que abandona.",
          "**Claves compartidas.** Una clave API protege los puntos de inferencia; revisa qué más abre, incluida la interfaz web, antes de entregarla.",
          "**Paquetes de la comunidad.** Los paquetes de WinGet y MacPorts no forman parte oficial del proyecto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Olla](/es/power-local-llm/olla-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache-2.0, gratis",
            "Diferencia principal": "Balanceo y conmutación entre servidores que ya funcionan"
          },
          {
            "Aplicación": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT, freemium",
            "Diferencia principal": "Pasarela a muchos proveedores, locales y en la nube"
          },
          {
            "Aplicación": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT, gratis",
            "Diferencia principal": "Descarga y ejecuta los modelos por sí mismo"
          },
          {
            "Aplicación": "[RamaLama](/es/power-local-llm/ramalama-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Licencia": "MIT, gratis",
            "Diferencia principal": "Ejecuta modelos en contenedores"
          }
        ],
        "note": "Elige llama-swap para alternar tus propios comandos de servidor en un equipo."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesita llama-swap una clave API?",
            "a": "No por defecto. Según la configuración de ejemplo, con la lista apiKeys vacía, que es el valor inicial, no se comprueba la autorización. Se activa añadiendo una o varias claves al archivo."
          },
          {
            "q": "¿llama-swap descarga modelos?",
            "a": "Tu archivo de configuración apunta a archivos o comandos que aportas tú. La imagen Docker unificada incluye servidores de inferencia y en ella montas tus modelos."
          },
          {
            "q": "¿Puede cargar dos modelos a la vez?",
            "a": "Sí, si configuras una matriz. La configuración básica atiende un modelo cada vez."
          },
          {
            "q": "¿Funciona detrás de nginx?",
            "a": "El README pide desactivar el búfer de respuestas en los puntos con streaming; si no, las respuestas en flujo fallan."
          },
          {
            "q": "¿Pueden usarlo clientes MCP?",
            "a": "Las herramientas de documentación se ofrecen en `/api/mcp`, así que un cliente MCP puede preguntar sobre tu configuración."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "llama-swap es una herramienta concreta para quien usa varios modelos locales y quiere controlar los servidores. Un binario y un archivo son su atractivo; la configuración la escribes tú. Fija primero la dirección de escucha y las claves."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — descripción del proyecto e instalación.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — funciones, vías de instalación y comportamiento.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — valores por defecto de apiKeys y captureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — dirección de escucha por defecto.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — versión actual del 29 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Olla](/es/power-local-llm/olla-review) — un proxy con conmutación entre servidores de modelos.",
          "[LiteLLM](/es/power-local-llm/litellm-review) — una pasarela a muchos proveedores.",
          "[Ollama](/es/power-local-llm/ollama-review) — un entorno con su propia biblioteca de modelos.",
          "[RamaLama](/es/power-local-llm/ramalama-review) — ejecutar modelos en contenedores.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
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
    "title": "Análise do llama-swap: alterne modelos de IA local",
    "seoTitle": "Análise do llama-swap: alterne modelos de IA local",
    "intro": "O llama-swap é um proxy de código aberto que inicia o servidor de modelo local pedido por cada requisição e encerra o anterior. Esta análise usa o [site do llama-swap](https://llama-swap.ai), o README, a configuração de exemplo e o código-fonte.",
    "metaDescription": "Análise do llama-swap: proxy MIT grátis que alterna servidores de modelos locais atrás de uma API. Um binário, um arquivo YAML, passos e chaves.",
    "twitterDescription": "Análise do llama-swap: proxy MIT grátis que alterna servidores de modelos locais atrás de uma API. Um binário, um arquivo YAML, passos e chaves.",
    "audience": "Quem roda vários modelos locais em um computador e quer um único endereço de API.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap análise",
    "targetKeywords": [
      "llama-swap análise",
      "llama-swap chave de api",
      "instalar llama-swap",
      "configurar llama-swap",
      "trocar modelos llm locais",
      "llama-swap ou ollama",
      "llama.cpp troca de modelo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O llama-swap é um proxy gratuito com licença MIT que carrega modelos de IA local sob demanda atrás de um endereço compatível com OpenAI e Anthropic: você mantém seus servidores de modelos e alterna entre eles pelo nome.** Por padrão, ele não exige chave de API e escuta em todas as interfaces de rede: configure os dois antes de usá-lo em uma rede compartilhada.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena usar o llama-swap?",
        "answer": "Segundo o projeto, um binário e um arquivo de configuração alternam sob demanda qualquer servidor de modelos compatível com OpenAI ou Anthropic, e você pode atualizar esses servidores quando quiser.",
        "bullets": [
          "Restrinja a este computador com --listen localhost:8080.",
          "Adicione apiKeys antes que outros aparelhos acessem.",
          "Requisições e respostas ficam num buffer; captureBuffer: 0 desliga isso."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o llama-swap?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o llama-swap",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware do llama-swap",
        "anchor": "hardware-requirements"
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
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites",
        "anchor": "limits"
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
            "text": "O llama-swap fica na frente dos seus servidores de inferência locais e os troca conforme o modelo pedido."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de ligar e desligar servidores à mão, você descreve cada um em um arquivo e o chama pelo nome."
          }
        ],
        "items": [
          "Versão atual: v287 de 29 de dezembro de 2026; o último commit na main é de 30 de dezembro de 2026.",
          "Os modelos não vêm junto. Fora da imagem Docker unificada, você também instala o servidor de inferência.",
          "Um modelo fica carregado por vez, a menos que você configure uma matriz.",
          "Nenhum plano pago é indicado; o projeto usa licença MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia em material público do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Os padrões favorecem o acesso fácil, não um servidor trancado.**",
        "items": [
          "Rede: o [código de inicialização](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) usa `:8080` por padrão, ou seja, todas as interfaces. Use `--listen localhost:8080` se só este computador deve conectar.",
          "Chaves: a [configuração de exemplo](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) descreve que o llama-swap libera tudo quando `apiKeys` está vazio.",
          "Tráfego guardado: `captureBuffer` mantém capturas compactadas de requisições e respostas, 5 MB por padrão; com 0 fica desativado.",
          "Contêineres: segundo o guia do projeto, as imagens padrão rodam como root; há tags `non-root`."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o llama-swap?",
        "content": [
          "**O llama-swap é um único programa em Go com um arquivo de configuração YAML.** Cada entrada em `models` traz o comando que inicia um servidor de inferência. Quando a requisição cita um modelo, o llama-swap inicia esse servidor e encerra o anterior.",
          "O projeto cita llama.cpp e seus forks, vLLM, stable-diffusion.cpp, audio.cpp e ComfyUI e diz que qualquer servidor compatível com OpenAI ou Anthropic funciona. Ele foi criado para o llama-server, que afirma ser o mais bem suportado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale com Homebrew, WinGet, Docker ou um binário e aponte para o seu arquivo de configuração.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS e Linux",
            "Como obter": "`brew tap mostlygeek/llama-swap` e depois `brew install llama-swap`"
          },
          {
            "Opção": "Windows",
            "Como obter": "`winget install llama-swap` (mantido por um colaborador da comunidade)"
          },
          {
            "Opção": "Docker",
            "Como obter": "Imagens unificadas para CUDA e Vulkan no ghcr.io"
          },
          {
            "Opção": "Binários",
            "Como obter": "[Página de versões](https://github.com/mostlygeek/llama-swap/releases): Linux, macOS, Windows, FreeBSD"
          },
          {
            "Opção": "Site",
            "Como obter": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Não encontrada no site"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "É preciso usar o terminal e escrever o arquivo de configuração. A versão v287 citada saiu em 29 de dezembro de 2026."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o llama-swap",
        "content": [
          "**Os passos seguem o [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "Instale com Homebrew, WinGet, Docker ou um binário da versão.",
          "Escreva um config.yaml com uma entrada em models; cmd inicia o servidor e usa ${PORT} como porta.",
          "Inicie com `llama-swap --config config.yaml --listen localhost:8080`.",
          "Aponte o cliente para http://localhost:8080/v1 e use o ID do modelo do arquivo.",
          "Abra http://localhost:8080/ui/ para o playground e os logs.",
          "Adicione apiKeys antes que outros aparelhos acessem."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware do llama-swap",
        "content": [
          "**O llama-swap é um único programa; a memória necessária depende dos modelos carregados.**"
        ],
        "items": [
          "**Binários:** Linux, macOS, Windows e FreeBSD na [página de versões](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**Imagens Docker para NVIDIA:** `unified-cuda13` para RTX 20xx ou mais novas (amd64, arm64), `unified-cuda` para placas de Pascal a Ada (amd64).",
          "**Outras GPUs:** `unified-vulkan` para AMD e outras placas com Vulkan (amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Chat e embeddings numa GPU.** Uma entrada por modelo; o llama-swap carrega o que a requisição pedir.",
          "**Liberar memória ocioso.** Com ttl o modelo é descarregado após um tempo.",
          "**Dois modelos juntos.** Uma matriz define quais podem ficar carregados ao mesmo tempo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Loopback em contêiner publicado.** O README pede LLAMA_SWAP_LISTEN em 0.0.0.0 quando há porta publicada.",
          "**Buffer no nginx.** O streaming quebra se o buffer ficar ativo nesses endpoints.",
          "**Modelos que demoram a carregar.** healthCheckTimeout é de 120 segundos por padrão segundo a [configuração de exemplo](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml); aumente se preciso.",
          "**Manter o endereço padrão.** O serviço fica acessível na sua rede."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Estes são os recursos descritos pelo projeto.**"
        ],
        "items": [
          "**Troca sob demanda** entre diferentes programas servidores.",
          "**API ampla:** chat, completions, responses, embeddings, áudio, imagens, vídeo e mensagens da Anthropic.",
          "**Interface web** em `/ui/` com área de testes, métricas, capturas e logs.",
          "**Descarregamento automático** após um tempo (`ttl`), pré-carregamento por hooks e matriz para modelos em paralelo.",
          "**Filtros de requisição** que removem ou fixam parâmetros antes do servidor de modelo."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem tem uma só GPU** e alterna modelos de chat, embeddings, voz ou imagem.",
          "**Usuários de llama.cpp ou vLLM** que querem manter seus servidores e opções.",
          "**Quem gosta de ajustar** e se sente à vontade com YAML e terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites",
        "items": [
          "**Espera na troca.** Um pedido a um modelo não carregado aguarda o carregamento; um [relato de usuário](https://github.com/mostlygeek/llama-swap/issues/726) aberto descreve um cliente que desiste.",
          "**Chaves compartilhadas.** A chave de API protege os endpoints de inferência; veja o que mais ela libera, inclusive a interface web, antes de repassá-la.",
          "**Pacotes da comunidade.** Os pacotes de WinGet e MacPorts não são partes oficiais do projeto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Olla](/pt/power-local-llm/olla-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache-2.0, grátis",
            "Principal diferença": "Balanceamento e failover entre servidores já em uso"
          },
          {
            "Aplicativo": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT, freemium",
            "Principal diferença": "Gateway para muitos provedores, locais e na nuvem"
          },
          {
            "Aplicativo": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT, grátis",
            "Principal diferença": "Baixa e executa os modelos por conta própria"
          },
          {
            "Aplicativo": "[RamaLama](/pt/power-local-llm/ramalama-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Licença": "MIT, grátis",
            "Principal diferença": "Executa modelos em contêineres"
          }
        ],
        "note": "Escolha o llama-swap para alternar seus próprios comandos de servidor em um computador."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O llama-swap precisa de chave de API?",
            "a": "Não por padrão. Segundo a configuração de exemplo, com a lista apiKeys vazia, que é o padrão, a autorização não é verificada. Você a ativa adicionando uma ou mais chaves ao arquivo."
          },
          {
            "q": "O llama-swap baixa modelos?",
            "a": "Seu arquivo de configuração aponta para arquivos ou comandos que você fornece. A imagem Docker unificada traz servidores de inferência, e você monta seus modelos nela."
          },
          {
            "q": "Ele carrega dois modelos ao mesmo tempo?",
            "a": "Sim, se você configurar uma matriz. A configuração básica atende um modelo por vez."
          },
          {
            "q": "Funciona atrás do nginx?",
            "a": "O README pede para desativar o buffer de respostas nos endpoints com streaming; caso contrário, as respostas em fluxo quebram."
          },
          {
            "q": "Clientes MCP podem usá-lo?",
            "a": "As ferramentas de documentação ficam em `/api/mcp`, então um cliente MCP pode perguntar sobre sua configuração."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O llama-swap é uma ferramenta objetiva para quem roda vários modelos locais e quer controlar os servidores. Um binário e um arquivo são o atrativo; a configuração é escrita à mão. Defina primeiro o endereço de escuta e as chaves."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — visão geral do projeto e instalação.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — recursos, formas de instalação e funcionamento.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — padrões de apiKeys e captureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — endereço de escuta padrão.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — versão atual de 29 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Olla](/pt/power-local-llm/olla-review) — um proxy com failover entre servidores de modelos.",
          "[LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para muitos provedores.",
          "[Ollama](/pt/power-local-llm/ollama-review) — um runtime com biblioteca própria de modelos.",
          "[RamaLama](/pt/power-local-llm/ramalama-review) — rodar modelos em contêineres.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "title": "llama-swapレビュー：ローカルモデルを自動で切り替え",
    "seoTitle": "llama-swapレビュー：ローカルモデルを自動で切り替え",
    "intro": "llama-swapは、リクエストが指定するローカルのモデルサーバーを起動し、直前のサーバーを停止するオープンソースのプロキシです。本レビューは[llama-swapの公式サイト](https://llama-swap.ai)、README、設定例、ソースコードに基づきます。",
    "metaDescription": "llama-swapレビュー：ローカルのモデルサーバーを1つのAPIで切り替える無料のMIT製プロキシ。バイナリ1つとYAML1つ、設定手順とAPIキー。",
    "twitterDescription": "llama-swapレビュー：ローカルのモデルサーバーを1つのAPIで切り替える無料のMIT製プロキシ。バイナリ1つとYAML1つ、設定手順とAPIキー。",
    "audience": "一台のマシンで複数のローカルモデルを使い、APIの入口を一つにまとめたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap レビュー",
    "targetKeywords": [
      "llama-swap レビュー",
      "llama-swap APIキー",
      "llama-swap 導入",
      "llama-swap 設定",
      "ローカルLLM モデル切り替え",
      "llama-swap ollama 違い",
      "llama.cpp モデル切り替え"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swapは、OpenAI・Anthropic互換の一つのアドレスの裏でローカルAIのモデルを必要に応じて読み込む無料のMITライセンス製プロキシです。自分のモデルサーバーのまま、名前で切り替えられます。**初期設定ではAPIキーを要求せず、すべてのネットワークインターフェースで待ち受けるため、共有ネットワークで使う前に両方を設定してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "llama-swapを使う価値は何ですか？",
        "answer": "プロジェクトによると、バイナリ1つと設定ファイル1つで、OpenAIまたはAnthropic互換のモデルサーバーを必要に応じて切り替えられ、裏側のサーバーはいつでも更新できます。",
        "bullets": [
          "--listen localhost:8080でこのPCに限定します。",
          "他の機器が接続する前にapiKeysを追加します。",
          "リクエストと応答はバッファに保持され、captureBuffer: 0で無効になります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "llama-swapとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "llama-swapの設定手順",
        "anchor": "setup"
      },
      {
        "label": "llama-swapの動作要件",
        "anchor": "hardware-requirements"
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
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制約",
        "anchor": "limits"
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
        "label": "評価",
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
            "text": "llama-swapはローカルの推論サーバーの手前に置き、要求されたモデルに応じて切り替えます。"
          },
          {
            "type": "plain-terms",
            "text": "サーバーを手作業で起動・停止する代わりに、一つのファイルに書いて名前で呼び出します。"
          }
        ],
        "items": [
          "最新版は2026年12月29日のv287で、mainの最新コミットは2026年12月30日です。",
          "モデルは同梱されません。統合Dockerイメージ以外では推論サーバーも自分で用意します。",
          "マトリクスを設定しない限り、同時に読み込むモデルは一つです。",
          "有料プランの記載はなく、MITライセンスです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューはプロジェクトの公開資料に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**初期値は使いやすさ寄りで、閉じた構成ではありません。**",
        "items": [
          "ネットワーク：[起動コード](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go)の初期値は`:8080`で、全インターフェースを意味します。このPCだけにする場合は`--listen localhost:8080`を指定します。",
          "キー：[設定例](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)では、`apiKeys`が空なら全て許可される仕様と説明されています。",
          "保存される通信：`captureBuffer`は要求と応答を圧縮して保持し、初期値は5 MBです。0で無効になります。",
          "コンテナ：プロジェクトのガイドによると、標準イメージはrootで動作します。`non-root`タグがあります。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "llama-swapとは",
        "content": [
          "**llama-swapは、YAML設定ファイル一つで動くGo製の単一プログラムです。** `models`の各項目に推論サーバーの起動コマンドを書きます。要求がモデル名を指定すると、そのサーバーを起動し、前のものを停止します。",
          "対応先としてllama.cppとそのフォーク、vLLM、stable-diffusion.cpp、audio.cpp、ComfyUIが挙げられ、OpenAIまたはAnthropic互換なら動くと説明されています。もともとllama-server向けに設計され、最も対応が厚いとされます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Homebrew、WinGet、Docker、配布バイナリのいずれかで導入し、設定ファイルを指定します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS・Linux",
            "入手方法": "`brew tap mostlygeek/llama-swap`の後に`brew install llama-swap`"
          },
          {
            "項目": "Windows",
            "入手方法": "`winget install llama-swap`（コミュニティ管理）"
          },
          {
            "項目": "Docker",
            "入手方法": "ghcr.ioのCUDA・Vulkan向け統合イメージ"
          },
          {
            "項目": "バイナリ",
            "入手方法": "[リリースページ](https://github.com/mostlygeek/llama-swap/releases)：Linux、macOS、Windows、FreeBSD"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "サイト上に見当たりません"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/mostlygeek/llama-swap)、MIT"
          }
        ],
        "note": "ターミナルと手書きの設定ファイルが必要です。記載のv287は2026年12月29日公開です。"
      },
      "setup": {
        "id": "setup",
        "title": "llama-swapの設定手順",
        "content": [
          "**手順は[README](https://github.com/mostlygeek/llama-swap#readme)に沿っています。**"
        ],
        "numberedItems": [
          "Homebrew、WinGet、Docker、またはリリースのバイナリで導入します。",
          "modelsに1件だけ書いたconfig.yamlを作ります。cmdがサーバーを起動し、ポートには${PORT}を使います。",
          "`llama-swap --config config.yaml --listen localhost:8080`で起動します。",
          "クライアントをhttp://localhost:8080/v1に向け、設定のモデルIDを指定します。",
          "http://localhost:8080/ui/でプレイグラウンドとログを開きます。",
          "他の機器が接続する前にapiKeysを追加します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "llama-swapの動作要件",
        "content": [
          "**llama-swapは単体のプログラムで、必要なメモリは読み込むモデル次第です。**"
        ],
        "items": [
          "**バイナリ：**Linux、macOS、Windows、FreeBSD（[リリースページ](https://github.com/mostlygeek/llama-swap/releases/tag/v287)）。",
          "**NVIDIA向けDockerイメージ：**RTX 20xx以降は`unified-cuda13`（amd64、arm64）、PascalからAdaは`unified-cuda`（amd64）。",
          "**その他のGPU：**AMDなどVulkan対応カードは`unified-vulkan`（amd64）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**1枚のGPUでチャットと埋め込み。**モデルごとに1件定義すれば、指定されたモデルを読み込みます。",
          "**待機中はメモリを解放。**ttlで一定時間後にアンロードします。",
          "**2つ同時に実行。**matrixで同時に読み込めるモデルを指定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**公開コンテナでループバックに固定する。**READMEはポートを公開するならLLAMA_SWAP_LISTENを0.0.0.0にするよう述べています。",
          "**nginxのバッファリング。**ストリーミング用エンドポイントで無効にしないと応答が崩れます。",
          "**読み込みの遅いモデル。**[設定例](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)ではhealthCheckTimeoutの初期値は120秒です。必要なら延ばします。",
          "**初期の待ち受けアドレスのまま使う。**ネットワークから接続できる状態です。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はプロジェクトが説明する機能です。**"
        ],
        "items": [
          "**オンデマンド切り替え**：種類の異なるサーバープログラム間で切り替えます。",
          "**幅広いAPI**：chat、completions、responses、embeddings、音声、画像、動画、Anthropic messages。",
          "**Web画面**：`/ui/`で試用、リクエスト指標、キャプチャ、ログを確認できます。",
          "**自動アンロード**（`ttl`）、フックによる事前読み込み、並行実行のマトリクス。",
          "**リクエストフィルター**：サーバーに届く前にパラメータを削除・指定します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**GPUが一枚の人**で、チャット・埋め込み・音声・画像モデルを使い分ける場合。",
          "**llama.cppやvLLMの利用者**で、自前の構成を保ちたい場合。",
          "**YAMLとターミナルに慣れた人**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制約",
        "items": [
          "**切り替えの待ち時間**：未読み込みのモデルへの要求は読み込み完了まで待ちます。未解決の[利用者報告](https://github.com/mostlygeek/llama-swap/issues/726)には、クライアントが打ち切る例があります。",
          "**キーの共有**：APIキーは推論用の入口を守ります。Web画面など他に何が開くかを確認してから渡してください。",
          "**コミュニティ版パッケージ**：WinGetとMacPortsは公式の一部ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Olla](/ja/power-local-llm/olla-review)",
            "対応環境": "macOS、Windows、Linux",
            "ライセンス": "Apache-2.0・無料",
            "主な違い": "稼働中の複数サーバーへの負荷分散とフェイルオーバー"
          },
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "macOS、Windows、Linux",
            "ライセンス": "MIT・フリーミアム",
            "主な違い": "ローカルとクラウドの多数の提供元をまとめるゲートウェイ"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "macOS、Windows、Linux",
            "ライセンス": "MIT・無料",
            "主な違い": "モデルを自分で取得して実行する"
          },
          {
            "アプリ": "[RamaLama](/ja/power-local-llm/ramalama-review)",
            "対応環境": "macOS、Linux、Windows",
            "ライセンス": "MIT・無料",
            "主な違い": "モデルをコンテナで実行する"
          }
        ],
        "note": "自分のサーバーコマンドを一台で切り替えたい場合はllama-swapが向きます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "llama-swapにAPIキーは必要ですか？",
            "a": "初期設定では不要です。設定例によると、初期値である空のapiKeysでは認可を確認しません。設定ファイルにキーを追加すると有効になります。"
          },
          {
            "q": "llama-swapはモデルをダウンロードしますか",
            "a": "設定ファイルには、自分で用意したモデルやコマンドを指定します。統合Dockerイメージには推論サーバーが含まれ、モデルはマウントします。"
          },
          {
            "q": "二つのモデルを同時に読み込めますか",
            "a": "マトリクスを設定すれば可能です。基本構成は一つずつです。"
          },
          {
            "q": "nginxの後ろで使えますか",
            "a": "READMEは、ストリーミングの経路で応答バッファを無効にするよう求めています。"
          },
          {
            "q": "MCPクライアントから使えますか",
            "a": "ドキュメント用ツールが`/api/mcp`で提供され、設定について質問できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "llama-swapは、複数のローカルモデルを使いつつサーバーを自分で管理したい人向けの絞り込んだツールです。単一バイナリと一つの設定ファイルが利点で、設定は手書きします。まず待ち受けアドレスとAPIキーを設定してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — 概要と導入手順。",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — 機能、導入方法、動作。",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — apiKeysとcaptureBufferの初期値。",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — 待ち受けアドレスの初期値。",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — 2026年12月29日の最新版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Olla](/ja/power-local-llm/olla-review) — 複数サーバーのフェイルオーバーを行うプロキシ。",
          "[LiteLLM](/ja/power-local-llm/litellm-review) — 多数の提供元をまとめるゲートウェイ。",
          "[Ollama](/ja/power-local-llm/ollama-review) — 独自のモデルライブラリを持つランタイム。",
          "[RamaLama](/ja/power-local-llm/ramalama-review) — コンテナでモデルを動かすツール。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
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
    "title": "llama-swap 评测：按需切换本地 AI 模型",
    "seoTitle": "llama-swap 评测：按需切换本地 AI 模型",
    "intro": "llama-swap 是一个开源代理：按请求启动对应的本地模型服务，并停止上一个。本评测依据 [llama-swap 官网](https://llama-swap.ai)、README、示例配置和源代码。",
    "metaDescription": "llama-swap 评测：免费 MIT 代理，用一个 API 切换本地模型服务。一个二进制加一个 YAML 文件，含部署步骤与 API 密钥设置。",
    "twitterDescription": "llama-swap 评测：免费 MIT 代理，用一个 API 切换本地模型服务。一个二进制加一个 YAML 文件，含部署步骤与 API 密钥设置。",
    "audience": "在一台机器上运行多个本地模型、希望只用一个 API 地址的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap 评测",
    "targetKeywords": [
      "llama-swap 评测",
      "llama-swap API 密钥",
      "llama-swap 安装",
      "llama-swap 配置",
      "本地大模型切换",
      "llama-swap 和 ollama 区别",
      "llama.cpp 模型切换"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap 是一款免费的 MIT 许可代理，在一个兼容 OpenAI 和 Anthropic 的地址后面按需加载本地 AI 模型，你保留自己的模型服务，按名称切换。**默认情况下它不要求 API 密钥，并在所有网络接口上监听，因此在共享网络中使用前请先设置这两项。",
    "quickAnswerTop": {
      "zh": {
        "question": "llama-swap 值得使用的理由是什么？",
        "answer": "项目称，一个二进制和一个配置文件即可按需切换任何兼容 OpenAI 或 Anthropic 的模型服务，后端服务可随时升级。",
        "bullets": [
          "用 --listen localhost:8080 仅限本机访问。",
          "在其他设备访问前添加 apiKeys。",
          "请求和响应保存在缓冲区，captureBuffer: 0 可关闭。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 llama-swap？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 llama-swap",
        "anchor": "setup"
      },
      {
        "label": "llama-swap 硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限",
        "anchor": "limits"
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
            "text": "llama-swap 位于本地推理服务之前，根据请求指定的模型进行切换。"
          },
          {
            "type": "plain-terms",
            "text": "不必手动启停模型服务：在一个文件里写好每个服务，按名称调用即可。"
          }
        ],
        "items": [
          "当前版本为 2026 年 12 月 29 日发布的 v287；main 分支最新提交在 2026 年 12 月 30 日。",
          "不附带模型。除统一 Docker 镜像外，推理服务也需自行安装。",
          "除非配置矩阵，否则同一时间只加载一个模型。",
          "未列出付费方案，项目采用 MIT 许可。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未做上手测试：本评测依据项目公开资料。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**默认设置偏向方便访问，而不是封闭的服务器。**",
        "items": [
          "网络：[启动代码](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go)默认使用 `:8080`，即所有网络接口。只允许本机时请加 `--listen localhost:8080`。",
          "密钥：[示例配置](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)说明，`apiKeys` 为空时默认全部放行。",
          "保存的流量：`captureBuffer` 保留压缩后的请求和响应记录，默认 5 MB；设为 0 即关闭。",
          "容器：项目的容器指南说默认镜像以 root 运行，另有 `non-root` 标签。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 llama-swap？",
        "content": [
          "**llama-swap 是单个 Go 程序，配一个 YAML 配置文件。** `models` 下的每一项写明启动推理服务的命令。请求指定某个模型时，llama-swap 启动该服务并停止前一个。",
          "项目列出了 llama.cpp 及其分支、vLLM、stable-diffusion.cpp、audio.cpp 和 ComfyUI，并称任何兼容 OpenAI 或 Anthropic 的服务都可以用。它最初为 llama-server 设计，据称对其支持最好。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 Homebrew、WinGet、Docker 或发布的二进制文件安装，再指定配置文件。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS 和 Linux",
            "获取方式": "`brew tap mostlygeek/llama-swap`，然后 `brew install llama-swap`"
          },
          {
            "项目": "Windows",
            "获取方式": "`winget install llama-swap`（由社区贡献者维护）"
          },
          {
            "项目": "Docker",
            "获取方式": "ghcr.io 上面向 CUDA 和 Vulkan 的统一镜像"
          },
          {
            "项目": "二进制文件",
            "获取方式": "[发布页面](https://github.com/mostlygeek/llama-swap/releases)：Linux、macOS、Windows、FreeBSD"
          },
          {
            "项目": "官网",
            "获取方式": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "官网上未找到"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/mostlygeek/llama-swap)，MIT"
          }
        ],
        "note": "需要使用终端并手写配置文件。上述 v287 版本发布于 2026 年 12 月 29 日。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 llama-swap",
        "content": [
          "**步骤依照 [README](https://github.com/mostlygeek/llama-swap#readme)。**"
        ],
        "numberedItems": [
          "用 Homebrew、WinGet、Docker 或发布的二进制安装。",
          "编写 config.yaml，在 models 下写一项；cmd 启动你的服务，端口用 ${PORT}。",
          "运行 `llama-swap --config config.yaml --listen localhost:8080`。",
          "把客户端指向 http://localhost:8080/v1，使用配置中的模型 ID。",
          "打开 http://localhost:8080/ui/ 查看试用台和日志。",
          "在其他设备访问前添加 apiKeys。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "llama-swap 硬件要求",
        "content": [
          "**llama-swap 是单个程序，内存需求取决于它加载的模型。**"
        ],
        "items": [
          "**二进制：**Linux、macOS、Windows、FreeBSD，见[发布页](https://github.com/mostlygeek/llama-swap/releases/tag/v287)。",
          "**NVIDIA Docker 镜像：**RTX 20xx 及更新用 `unified-cuda13`（amd64、arm64），Pascal 到 Ada 用 `unified-cuda`（amd64）。",
          "**其他 GPU：**AMD 等支持 Vulkan 的显卡用 `unified-vulkan`（amd64）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**单卡跑对话和向量。**每个模型一项配置，按请求名称加载。",
          "**空闲时释放内存。**设置 ttl，超时后卸载。",
          "**同时运行两个。**用 matrix 指定哪些模型可以一起驻留。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在发布端口的容器里绑定回环地址。**README 要求发布端口时让 LLAMA_SWAP_LISTEN 保持 0.0.0.0。",
          "**nginx 缓冲。**流式端点不关闭缓冲会导致输出异常。",
          "**加载慢的模型。**[示例配置](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)中 healthCheckTimeout 默认 120 秒，必要时调大。",
          "**沿用默认监听地址。**此时网络中的设备可以访问。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下为项目说明的功能。**"
        ],
        "items": [
          "**按需切换**：可在不同的服务程序之间切换。",
          "**接口广泛**：chat、completions、responses、embeddings、音频、图像、视频以及 Anthropic messages。",
          "**网页界面** `/ui/`：试用、请求指标、记录和日志。",
          "**自动卸载**（`ttl`）、通过钩子预加载，以及用矩阵并行运行模型。",
          "**请求过滤器**：在到达模型服务前删除或设定参数。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**只有一块显卡**、需要在对话、嵌入、语音和图像模型间切换的人。",
          "**llama.cpp 或 vLLM 用户**，希望保留自己的服务版本和参数。",
          "**熟悉 YAML 和终端**的动手型用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限",
        "items": [
          "**切换需等待**：请求未加载的模型要等它加载完；一条未关闭的[用户反馈](https://github.com/mostlygeek/llama-swap/issues/726)称客户端因等待过久而放弃。",
          "**密钥共享**：API 密钥保护推理接口；交给他人前请确认它还能打开什么，包括网页界面。",
          "**社区软件包**：WinGet 和 MacPorts 包并非项目官方部分。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Olla](/zh/power-local-llm/olla-review)",
            "平台": "macOS、Windows、Linux",
            "许可证": "Apache-2.0，免费",
            "主要区别": "对已运行的多个模型服务做负载均衡和故障切换"
          },
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "macOS、Windows、Linux",
            "许可证": "MIT，免费增值",
            "主要区别": "连接众多本地与云端提供商的网关"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "macOS、Windows、Linux",
            "许可证": "MIT，免费",
            "主要区别": "自行下载并运行模型"
          },
          {
            "应用": "[RamaLama](/zh/power-local-llm/ramalama-review)",
            "平台": "macOS、Linux、Windows",
            "许可证": "MIT，免费",
            "主要区别": "在容器中运行模型"
          }
        ],
        "note": "想在一台机器上切换自己编写的服务命令时选 llama-swap。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "llama-swap 需要 API 密钥吗？",
            "a": "默认不需要。示例配置称，apiKeys 列表为空（默认值）时不做授权检查；在配置文件中添加一个或多个密钥即可启用。"
          },
          {
            "q": "llama-swap 会下载模型吗？",
            "a": "配置文件指向您自行提供的模型文件或命令。统一 Docker 镜像包含推理服务，模型需挂载进去。"
          },
          {
            "q": "能同时加载两个模型吗？",
            "a": "配置矩阵后可以。基础配置一次只处理一个模型。"
          },
          {
            "q": "能放在 nginx 后面吗？",
            "a": "README 要求对流式接口关闭响应缓冲，否则流式回答会出错。"
          },
          {
            "q": "MCP 客户端能用吗？",
            "a": "文档工具在 `/api/mcp` 提供，MCP 客户端可以询问您的配置问题。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "llama-swap 是一款目标明确的工具，适合运行多个本地模型又想自己掌控服务端的人。单一二进制加一个配置文件是它的优点，配置需手写。请先设置监听地址和 API 密钥。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — 项目概览与安装步骤。",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — 功能、安装方式和运行机制。",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — apiKeys 与 captureBuffer 的默认值。",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — 默认监听地址。",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — 2026 年 12 月 29 日的当前版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Olla](/zh/power-local-llm/olla-review) — 支持多模型服务故障切换的代理。",
          "[LiteLLM](/zh/power-local-llm/litellm-review) — 连接众多提供商的网关。",
          "[Ollama](/zh/power-local-llm/ollama-review) — 自带模型库的运行环境。",
          "[RamaLama](/zh/power-local-llm/ramalama-review) — 在容器中运行模型。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具合集。"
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
    "title": "مراجعة llama-swap: بدّل نماذج الذكاء المحلي عند الطلب",
    "seoTitle": "مراجعة llama-swap: بدّل نماذج الذكاء المحلي عند الطلب",
    "intro": "llama-swap وكيل مفتوح المصدر يشغّل خادم النموذج المحلي الذي يطلبه كل طلب ويوقف السابق. تستند هذه المراجعة إلى [موقع llama-swap](https://llama-swap.ai) وملف README ومثال الإعدادات والشيفرة المصدرية.",
    "metaDescription": "مراجعة llama-swap: وكيل MIT مجاني يبدّل خوادم النماذج المحلية خلف واجهة واحدة. ملف تنفيذي وملف YAML وخطوات الإعداد ومفاتيح API.",
    "twitterDescription": "مراجعة llama-swap: وكيل MIT مجاني يبدّل خوادم النماذج المحلية خلف واجهة واحدة. ملف تنفيذي وملف YAML وخطوات الإعداد ومفاتيح API.",
    "audience": "من يشغّلون عدة نماذج محلية على جهاز واحد ويريدون عنوان API واحداً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llama-swap",
    "targetKeywords": [
      "مراجعة llama-swap",
      "مفتاح API في llama-swap",
      "تثبيت llama-swap",
      "إعداد llama-swap",
      "تبديل نماذج LLM المحلية",
      "llama-swap مقابل ollama",
      "تبديل النماذج في llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap وكيل مجاني برخصة MIT يحمّل نماذج الذكاء الاصطناعي المحلي عند الطلب خلف عنوان متوافق مع OpenAI وAnthropic، فتحتفظ بخوادمك وتنتقل بينها بالاسم.** افتراضيًا لا يطلب مفتاح API ويستمع على جميع واجهات الشبكة، لذا اضبط الأمرين قبل استخدامه على شبكة مشتركة.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل llama-swap جديرًا بالاستخدام؟",
        "answer": "بحسب المشروع يبدّل ملف تنفيذي واحد وملف إعدادات واحد أي خادم نماذج متوافق مع OpenAI أو Anthropic عند الطلب، ويمكنك تحديث الخوادم خلفه متى شئت.",
        "bullets": [
          "قصره على هذا الجهاز بالخيار ‎--listen localhost:8080.",
          "أضف apiKeys قبل أن تصل إليه أجهزة أخرى.",
          "تُحفظ الطلبات والردود في ذاكرة مؤقتة، ويوقفها captureBuffer: 0."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو llama-swap؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد llama-swap",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد لتشغيل llama-swap",
        "anchor": "hardware-requirements"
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
        "label": "أهم الميزات",
        "anchor": "key-features"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود",
        "anchor": "limits"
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
            "text": "يقف llama-swap أمام خوادم الاستدلال المحلية ويبدّلها حسب النموذج المطلوب."
          },
          {
            "type": "plain-terms",
            "text": "بدلاً من تشغيل الخوادم وإيقافها يدوياً، تصف كلاً منها في ملف واحد وتطلبه باسمه."
          }
        ],
        "items": [
          "الإصدار الحالي v287 بتاريخ 29 ديسمبر 2026، وآخر إيداع على main بتاريخ 30 ديسمبر 2026.",
          "لا يتضمن النماذج. وخارج صورة Docker الموحدة تثبّت خادم الاستدلال بنفسك أيضاً.",
          "يُحمَّل نموذج واحد في كل مرة ما لم تضبط مصفوفة.",
          "لا تُذكر خطة مدفوعة، والمشروع برخصة MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجرّبه عمليًا: تستند هذه المراجعة إلى مواد المشروع العامة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**القيم الافتراضية تفضّل سهولة الوصول لا خادماً مغلقاً.**",
        "items": [
          "الشبكة: القيمة الافتراضية في [شيفرة التشغيل](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) هي `:8080` أي كل الواجهات. استخدم `--listen localhost:8080` ليتصل هذا الحاسوب وحده.",
          "المفاتيح: يصف [مثال الإعدادات](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) أن llama-swap يسمح بكل شيء افتراضياً حين تكون `apiKeys` فارغة.",
          "البيانات المحفوظة: يحتفظ `captureBuffer` بنسخ مضغوطة من الطلبات والردود بحجم 5 MB افتراضياً، والقيمة 0 تعطّله.",
          "الحاويات: يقول دليل المشروع إن الصور الافتراضية تعمل بصلاحية root، وتوجد وسوم `non-root`."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو llama-swap؟",
        "content": [
          "**llama-swap برنامج واحد مكتوب بلغة Go مع ملف إعدادات YAML.** يحتوي كل عنصر ضمن `models` على الأمر الذي يشغّل خادم استدلال. وعندما يسمّي الطلب نموذجاً يشغّل llama-swap ذلك الخادم ويوقف السابق.",
          "يذكر المشروع llama.cpp وتفرعاته وvLLM وstable-diffusion.cpp وaudio.cpp وComfyUI، ويقول إن أي خادم متوافق مع OpenAI أو Anthropic يعمل. وقد صُمّم أصلاً من أجل llama-server الذي يصفه بأنه الأفضل دعماً."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّته عبر Homebrew أو WinGet أو Docker أو ملف تنفيذي جاهز، ثم وجّهه إلى ملف إعداداتك.**"
        ],
        "columns": [
          "البند",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "البند": "macOS وLinux",
            "طريقة الحصول": "`brew tap mostlygeek/llama-swap` ثم `brew install llama-swap`"
          },
          {
            "البند": "Windows",
            "طريقة الحصول": "`winget install llama-swap` (يصونه مساهم من المجتمع)"
          },
          {
            "البند": "Docker",
            "طريقة الحصول": "صور موحدة لـ CUDA وVulkan على ghcr.io"
          },
          {
            "البند": "الملفات التنفيذية",
            "طريقة الحصول": "[صفحة الإصدارات](https://github.com/mostlygeek/llama-swap/releases): Linux وmacOS وWindows وFreeBSD"
          },
          {
            "البند": "الموقع",
            "طريقة الحصول": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "البند": "سياسة الخصوصية",
            "طريقة الحصول": "لم تُوجد على الموقع"
          },
          {
            "البند": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/mostlygeek/llama-swap)، MIT"
          }
        ],
        "note": "يلزم استخدام الطرفية وكتابة ملف الإعدادات يدويًا. صدر الإصدار v287 المذكور في 29 ديسمبر 2026."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد llama-swap",
        "content": [
          "**الخطوات مأخوذة من [README](https://github.com/mostlygeek/llama-swap#readme).**"
        ],
        "numberedItems": [
          "ثبّته عبر Homebrew أو WinGet أو Docker أو ملف تنفيذي من الإصدارات.",
          "اكتب config.yaml بإدخال واحد تحت models؛ يشغّل cmd خادمك ويستخدم ${PORT} للمنفذ.",
          "شغّله بالأمر `llama-swap --config config.yaml --listen localhost:8080`.",
          "وجّه عميلك إلى http://localhost:8080/v1 واستخدم معرّف النموذج من الملف.",
          "افتح http://localhost:8080/ui/ لساحة التجربة والسجلات.",
          "أضف apiKeys قبل أن تصل إليه أجهزة أخرى."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد لتشغيل llama-swap",
        "content": [
          "**llama-swap برنامج واحد، وحاجته إلى الذاكرة تأتي من النماذج التي يحمّلها.**"
        ],
        "items": [
          "**الملفات التنفيذية:** Linux وmacOS وWindows وFreeBSD في [صفحة الإصدارات](https://github.com/mostlygeek/llama-swap/releases/tag/v287).",
          "**صور Docker لبطاقات NVIDIA:** `unified-cuda13` من RTX 20xx فأحدث (amd64 وarm64)، و`unified-cuda` لبطاقات Pascal حتى Ada ‏(amd64).",
          "**بطاقات أخرى:** `unified-vulkan` لبطاقات AMD وغيرها الداعمة لـ Vulkan ‏(amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**دردشة وتضمينات على بطاقة واحدة.** إدخال لكل نموذج، ويُحمَّل النموذج المذكور في الطلب.",
          "**تحرير الذاكرة وقت الخمول.** يُفرَّغ النموذج بعد مهلة تحددها بـ ttl.",
          "**نموذجان معًا.** تحدد matrix النماذج التي تبقى محمّلة معًا."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ربط loopback داخل حاوية منشورة.** يطلب README إبقاء LLAMA_SWAP_LISTEN على 0.0.0.0 عند نشر منفذ.",
          "**التخزين المؤقت في nginx.** تتعطل الردود المتدفقة ما لم يُعطَّل لتلك النقاط.",
          "**النماذج بطيئة التحميل.** قيمة healthCheckTimeout الافتراضية 120 ثانية بحسب [مثال الإعدادات](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)، ارفعها عند الحاجة.",
          "**ترك عنوان الاستماع الافتراضي.** تبقى الخدمة متاحة من شبكتك."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "أهم الميزات",
        "content": [
          "**هذه الميزات كما يصفها المشروع.**"
        ],
        "items": [
          "**التبديل عند الطلب** بين برامج خوادم مختلفة.",
          "**واجهة واسعة:** chat وcompletions وresponses وembeddings والصوت والصور والفيديو ورسائل Anthropic.",
          "**واجهة ويب** على `/ui/` للتجربة ومقاييس الطلبات والنسخ المحفوظة والسجلات.",
          "**التفريغ التلقائي** بعد مهلة (`ttl`) والتحميل المسبق عبر hooks ومصفوفة للتشغيل المتوازي.",
          "**مرشحات للطلبات** تحذف معاملات أو تثبّتها قبل وصولها إلى الخادم."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب بطاقة رسومية واحدة** الذين ينتقلون بين نماذج المحادثة والتضمين والصوت والصور.",
          "**مستخدمو llama.cpp أو vLLM** الراغبون في إبقاء خوادمهم وخياراتهم.",
          "**المتمرسون** في YAML والطرفية."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود",
        "items": [
          "**الانتظار عند التبديل.** ينتظر الطلب تحميل النموذج غير المحمَّل، ويصف [بلاغ مستخدم](https://github.com/mostlygeek/llama-swap/issues/726) ما زال مفتوحاً عميلاً يتخلى عن الانتظار.",
          "**مشاركة المفاتيح.** يحمي مفتاح API نقاط الاستدلال؛ تحقّق مما يفتحه غير ذلك، ومنه واجهة الويب، قبل منحه لأحد.",
          "**حزم المجتمع.** حزمتا WinGet وMacPorts ليستا جزءاً رسمياً من المشروع."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Olla](/ar/power-local-llm/olla-review)",
            "المنصات": "macOS وWindows وLinux",
            "الترخيص": "Apache-2.0، مجاني",
            "الفرق الأساسي": "موازنة الحمل والتحويل بين خوادم تعمل بالفعل"
          },
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "macOS وWindows وLinux",
            "الترخيص": "MIT، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "بوابة إلى مزودين كثيرين محليين وسحابيين"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "macOS وWindows وLinux",
            "الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "ينزّل النماذج ويشغّلها بنفسه"
          },
          {
            "التطبيق": "[RamaLama](/ar/power-local-llm/ramalama-review)",
            "المنصات": "macOS وLinux وWindows",
            "الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "يشغّل النماذج داخل حاويات"
          }
        ],
        "note": "اختر llama-swap لتبديل أوامر خوادمك على جهاز واحد."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يحتاج llama-swap إلى مفتاح API؟",
            "a": "ليس افتراضيًا. بحسب مثال الإعدادات، عندما تكون قائمة apiKeys فارغة، وهي الحالة الافتراضية، لا يُتحقق من الصلاحية. تفعّله بإضافة مفتاح أو أكثر إلى الملف."
          },
          {
            "q": "هل ينزّل llama-swap النماذج؟",
            "a": "يشير ملف إعداداتك إلى ملفات أو أوامر توفرها أنت. تتضمن صورة Docker الموحدة خوادم الاستدلال، وتربط بها نماذجك."
          },
          {
            "q": "هل يحمّل نموذجين معاً؟",
            "a": "نعم إذا ضبطت مصفوفة. الإعداد الأساسي يخدم نموذجاً واحداً في كل مرة."
          },
          {
            "q": "هل يعمل خلف nginx؟",
            "a": "يطلب ملف README تعطيل التخزين المؤقت للردود في نقاط البث، وإلا تعطلت الردود المتدفقة."
          },
          {
            "q": "هل تستخدمه عملاء MCP؟",
            "a": "تُقدَّم أدوات التوثيق على `/api/mcp`، فيمكن لعميل MCP السؤال عن إعداداتك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "llama-swap أداة محددة الغرض لمن يشغّل عدة نماذج محلية ويريد التحكم في الخوادم. ميزته ملف تنفيذي واحد وملف إعدادات واحد، والإعداد يُكتب يدويًا. اضبط عنوان الاستماع والمفاتيح أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — نظرة على المشروع وخطوات التثبيت.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — الميزات وطرق التثبيت والسلوك.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — القيم الافتراضية لـ apiKeys وcaptureBuffer.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — عنوان الاستماع الافتراضي.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — الإصدار الحالي بتاريخ 29 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Olla](/ar/power-local-llm/olla-review) — وكيل يحوّل بين عدة خوادم نماذج عند التعطل.",
          "[LiteLLM](/ar/power-local-llm/litellm-review) — بوابة إلى مزودين كثيرين.",
          "[Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل بمكتبة نماذج خاصة.",
          "[RamaLama](/ar/power-local-llm/ramalama-review) — تشغيل النماذج في حاويات.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "title": "llama-swap 리뷰: 로컬 AI 모델을 필요할 때 교체",
    "seoTitle": "llama-swap 리뷰: 로컬 AI 모델을 필요할 때 교체",
    "intro": "llama-swap은 요청이 지정한 로컬 모델 서버를 시작하고 이전 서버를 종료하는 오픈소스 프록시입니다. 이 리뷰는 [llama-swap 공식 사이트](https://llama-swap.ai), README, 예제 설정, 소스 코드를 바탕으로 합니다.",
    "metaDescription": "llama-swap 리뷰: 로컬 모델 서버를 하나의 API 뒤에서 교체하는 무료 MIT 프록시. 바이너리 하나와 YAML 하나, 설치 단계와 API 키.",
    "twitterDescription": "llama-swap 리뷰: 로컬 모델 서버를 하나의 API 뒤에서 교체하는 무료 MIT 프록시. 바이너리 하나와 YAML 하나, 설치 단계와 API 키.",
    "audience": "한 컴퓨터에서 여러 로컬 모델을 쓰며 API 주소를 하나로 모으고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llama-swap 리뷰",
    "targetKeywords": [
      "llama-swap 리뷰",
      "llama-swap API 키",
      "llama-swap 설치",
      "llama-swap 설정",
      "로컬 LLM 모델 전환",
      "llama-swap ollama 비교",
      "llama.cpp 모델 전환"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llama-swap은 OpenAI·Anthropic 호환 주소 하나 뒤에서 로컬 AI 모델을 필요할 때 불러오는 무료 MIT 라이선스 프록시입니다. 쓰던 모델 서버를 그대로 두고 이름으로 전환합니다.** 기본 설정에서는 API 키를 요구하지 않고 모든 네트워크 인터페이스에서 수신하므로, 공유 네트워크에서 쓰기 전에 두 가지를 설정하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "llama-swap을 써 볼 만한 이유는 무엇인가요?",
        "answer": "프로젝트에 따르면 바이너리 하나와 설정 파일 하나로 OpenAI 또는 Anthropic 호환 모델 서버를 필요할 때 교체하며, 뒤의 서버는 언제든 업그레이드할 수 있습니다.",
        "bullets": [
          "--listen localhost:8080으로 이 컴퓨터에만 허용합니다.",
          "다른 기기가 접속하기 전에 apiKeys를 추가합니다.",
          "요청과 응답은 버퍼에 보관되며 captureBuffer: 0으로 끕니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "llama-swap란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "llama-swap 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "llama-swap 하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계",
        "anchor": "limits"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "llama-swap은 로컬 추론 서버 앞에서 요청한 모델에 따라 서버를 교체합니다."
          },
          {
            "type": "plain-terms",
            "text": "서버를 직접 켜고 끄는 대신 파일 하나에 적어 두고 이름으로 호출합니다."
          }
        ],
        "items": [
          "현재 버전은 2026년 12월 29일의 v287이며, main의 최신 커밋은 2026년 12월 30일입니다.",
          "모델은 포함되지 않습니다. 통합 Docker 이미지가 아니면 추론 서버도 직접 설치합니다.",
          "매트릭스를 설정하지 않으면 한 번에 모델 하나만 올립니다.",
          "유료 요금제는 안내되어 있지 않으며 MIT 라이선스입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보지 않았습니다. 이 리뷰는 프로젝트의 공개 자료를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**기본값은 잠긴 서버보다 쉬운 접근에 맞춰져 있습니다.**",
        "items": [
          "네트워크: [시작 코드](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go)의 기본값은 `:8080`으로 모든 인터페이스를 뜻합니다. 이 컴퓨터만 허용하려면 `--listen localhost:8080`을 지정하십시오.",
          "키: [예제 설정](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)은 `apiKeys`가 비어 있으면 기본적으로 모두 허용한다고 설명합니다.",
          "저장되는 트래픽: `captureBuffer`가 요청과 응답을 압축해 보관하며 기본값은 5 MB입니다. 0이면 꺼집니다.",
          "컨테이너: 프로젝트 안내에 따르면 기본 이미지는 root로 실행되며 `non-root` 태그가 있습니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "llama-swap란?",
        "content": [
          "**llama-swap은 YAML 설정 파일 하나로 동작하는 단일 Go 프로그램입니다.** `models`의 각 항목에 추론 서버를 시작하는 명령을 적습니다. 요청이 모델 이름을 지정하면 해당 서버를 시작하고 이전 서버를 종료합니다.",
          "프로젝트는 llama.cpp와 포크, vLLM, stable-diffusion.cpp, audio.cpp, ComfyUI를 언급하며 OpenAI 또는 Anthropic 호환 서버라면 동작한다고 설명합니다. 원래 llama-server용으로 설계되었고 지원이 가장 좋다고 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Homebrew, WinGet, Docker 또는 배포 바이너리로 설치한 뒤 설정 파일을 지정합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS·Linux",
            "받는 방법": "`brew tap mostlygeek/llama-swap` 후 `brew install llama-swap`"
          },
          {
            "항목": "Windows",
            "받는 방법": "`winget install llama-swap` (커뮤니티 기여자가 관리)"
          },
          {
            "항목": "Docker",
            "받는 방법": "ghcr.io의 CUDA·Vulkan 통합 이미지"
          },
          {
            "항목": "바이너리",
            "받는 방법": "[릴리스 페이지](https://github.com/mostlygeek/llama-swap/releases): Linux, macOS, Windows, FreeBSD"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[llama-swap.ai](https://llama-swap.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "사이트에서 찾지 못했습니다"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/mostlygeek/llama-swap), MIT"
          }
        ],
        "note": "터미널과 직접 작성한 설정 파일이 필요합니다. 언급한 v287은 2026년 12월 29일에 공개되었습니다."
      },
      "setup": {
        "id": "setup",
        "title": "llama-swap 설정 방법",
        "content": [
          "**단계는 [README](https://github.com/mostlygeek/llama-swap#readme)를 따릅니다.**"
        ],
        "numberedItems": [
          "Homebrew, WinGet, Docker 또는 릴리스 바이너리로 설치합니다.",
          "models에 항목 하나를 넣은 config.yaml을 작성합니다. cmd가 서버를 시작하며 포트는 ${PORT}를 씁니다.",
          "`llama-swap --config config.yaml --listen localhost:8080`으로 시작합니다.",
          "클라이언트를 http://localhost:8080/v1로 연결하고 설정의 모델 ID를 사용합니다.",
          "http://localhost:8080/ui/에서 플레이그라운드와 로그를 봅니다.",
          "다른 기기가 접속하기 전에 apiKeys를 추가합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "llama-swap 하드웨어 요구 사항",
        "content": [
          "**llama-swap은 단일 프로그램이며 필요한 메모리는 불러오는 모델에 달려 있습니다.**"
        ],
        "items": [
          "**바이너리:** Linux, macOS, Windows, FreeBSD([릴리스 페이지](https://github.com/mostlygeek/llama-swap/releases/tag/v287)).",
          "**NVIDIA Docker 이미지:** RTX 20xx 이상은 `unified-cuda13`(amd64, arm64), Pascal~Ada 카드는 `unified-cuda`(amd64).",
          "**기타 GPU:** AMD 등 Vulkan 지원 카드는 `unified-vulkan`(amd64)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**GPU 한 장에서 채팅과 임베딩.** 모델마다 항목 하나를 두면 요청이 지정한 모델을 불러옵니다.",
          "**유휴 시 메모리 해제.** ttl로 일정 시간 뒤 내립니다.",
          "**두 모델 동시 실행.** matrix로 함께 올려 둘 모델을 정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**공개한 컨테이너에서 루프백에 바인딩.** README는 포트를 공개하면 LLAMA_SWAP_LISTEN을 0.0.0.0으로 두라고 합니다.",
          "**nginx 버퍼링.** 스트리밍 엔드포인트에서 끄지 않으면 응답이 깨집니다.",
          "**로딩이 느린 모델.** [예제 설정](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml)에서 healthCheckTimeout 기본값은 120초입니다. 필요하면 늘리십시오.",
          "**기본 대기 주소 그대로 사용.** 네트워크에서 접속할 수 있는 상태입니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 설명하는 기능입니다.**"
        ],
        "items": [
          "**필요 시 전환**: 서로 다른 서버 프로그램 사이에서 교체합니다.",
          "**넓은 API**: chat, completions, responses, embeddings, 오디오, 이미지, 비디오, Anthropic messages.",
          "**웹 화면** `/ui/`: 시험 입력, 요청 지표, 캡처, 로그.",
          "**자동 언로드**(`ttl`), 훅을 통한 사전 로드, 병렬 실행용 매트릭스.",
          "**요청 필터**: 모델 서버에 전달되기 전에 매개변수를 제거하거나 지정합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**GPU가 하나인 사용자**로 채팅, 임베딩, 음성, 이미지 모델을 번갈아 쓰는 경우.",
          "**llama.cpp나 vLLM 사용자**로 자기 서버 빌드와 옵션을 유지하려는 경우.",
          "**YAML과 터미널에 익숙한 사용자**."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계",
        "items": [
          "**전환 대기**: 올라와 있지 않은 모델 요청은 로딩을 기다려야 합니다. 열려 있는 [사용자 보고](https://github.com/mostlygeek/llama-swap/issues/726)에는 클라이언트가 포기하는 사례가 있습니다.",
          "**키 공유**: API 키는 추론 엔드포인트를 보호합니다. 웹 화면 등 다른 무엇이 열리는지 확인한 뒤 건네십시오.",
          "**커뮤니티 패키지**: WinGet과 MacPorts 패키지는 공식 구성 요소가 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Olla](/ko/power-local-llm/olla-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache-2.0, 무료",
            "핵심 차이": "이미 실행 중인 여러 서버의 부하 분산과 장애 전환"
          },
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT, 부분 유료",
            "핵심 차이": "로컬·클라우드 여러 제공자를 잇는 게이트웨이"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT, 무료",
            "핵심 차이": "모델을 직접 내려받아 실행"
          },
          {
            "앱": "[RamaLama](/ko/power-local-llm/ramalama-review)",
            "플랫폼": "macOS, Linux, Windows",
            "라이선스": "MIT, 무료",
            "핵심 차이": "모델을 컨테이너에서 실행"
          }
        ],
        "note": "한 컴퓨터에서 직접 작성한 서버 명령을 전환하려면 llama-swap이 맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "llama-swap에 API 키가 필요한가요?",
            "a": "기본적으로는 아닙니다. 예제 설정에 따르면 기본값인 빈 apiKeys 목록에서는 권한을 확인하지 않습니다. 설정 파일에 키를 추가하면 켜집니다."
          },
          {
            "q": "llama-swap이 모델을 내려받습니까?",
            "a": "설정 파일에는 직접 준비한 모델 파일이나 명령을 지정합니다. 통합 Docker 이미지에는 추론 서버가 들어 있고 모델은 마운트합니다."
          },
          {
            "q": "두 모델을 동시에 올릴 수 있습니까?",
            "a": "매트릭스를 설정하면 가능합니다. 기본 구성은 한 번에 하나입니다."
          },
          {
            "q": "nginx 뒤에서 동작합니까?",
            "a": "README는 스트리밍 경로의 응답 버퍼링을 끄라고 안내합니다."
          },
          {
            "q": "MCP 클라이언트에서 쓸 수 있습니까?",
            "a": "문서 도구가 `/api/mcp`로 제공되어 설정에 대해 질문할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "llama-swap은 여러 로컬 모델을 쓰면서 서버를 직접 관리하려는 사용자를 위한 도구입니다. 바이너리 하나와 설정 파일 하나가 장점이며 설정은 직접 작성합니다. 대기 주소와 API 키부터 설정하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[llama-swap website](https://llama-swap.ai) — 프로젝트 개요와 설치 절차.",
          "[README on GitHub](https://github.com/mostlygeek/llama-swap) — 기능, 설치 방법, 동작.",
          "[Example configuration](https://github.com/mostlygeek/llama-swap/blob/main/docs/config.example.yaml) — apiKeys와 captureBuffer의 기본값.",
          "[Server start-up code](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) — 기본 대기 주소.",
          "[Release v287](https://github.com/mostlygeek/llama-swap/releases/tag/v287) — 2026년 12월 29일의 현재 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Olla](/ko/power-local-llm/olla-review) — 여러 모델 서버의 장애 전환 프록시.",
          "[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 제공자를 잇는 게이트웨이.",
          "[Ollama](/ko/power-local-llm/ollama-review) — 자체 모델 라이브러리를 가진 런타임.",
          "[RamaLama](/ko/power-local-llm/ramalama-review) — 컨테이너에서 모델 실행.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  }
}
