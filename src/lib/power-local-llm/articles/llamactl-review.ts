// llamactl Review: Web Dashboard for llama.cpp, MLX and vLLM
// Slug: llamactl-review
// Companion to: llama-swap-review, ollama-review, lemonade-review, llama-cpp-explained
// Sources (all read 2026-12-25, no hands-on testing): github.com/lordmathis/llamactl (README, docs/authentication.md, docs/installation.md,
// docs/configuration.md, docs/quick-start.md, docs/managing-models.md), the v0.23.1 release (2026-11-26) and its asset list, llamactl.org (docs site).
// Free, MIT, no storefront prices: no currency localisation needed. No privacy-policy page and no impressum found: no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://llamactl.org",
    "nugget": {
      "angle": "it listens on all interfaces and management access is host access",
      "fact": "The README and configuration guide show the default host 0.0.0.0 with allowed CORS origins *, and the authentication guide says anyone with management access can configure commands, arguments, environment variables, containers and model downloads, which makes it host-administrator access.",
      "sourceUrl": "https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "llamactl Review: Web Dashboard for llama.cpp, MLX and vLLM",
    "seoTitle": "Before You Install llamactl: It Listens on All Interfaces",
    "intro": "llamactl is an MIT-licensed server with a web dashboard that starts, stops and routes requests to llama.cpp, MLX and vLLM model servers on your own machines. This review reflects the project’s README, documentation and the v0.23.1 release of 26 November 2026, as checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "llamactl listens on all interfaces by default, and management access equals host access. What to check first, install files and alternatives.",
    "twitterDescription": "llamactl listens on all interfaces by default, and management access equals host access. What to check first, install files and alternatives.",
    "audience": "People who run local model servers and want to know what llamactl needs, how it installs, what its default settings expose and which claims the sources leave unconfirmed.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamactl review",
    "targetKeywords": [
      "llamactl review",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "manage llama.cpp instances",
      "llama.cpp web dashboard",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl (version 0.23.1, released 26 November 2026) is a free, MIT-licensed server that manages llama.cpp, MLX and vLLM instances and routes OpenAI-compatible requests to them.** The statements about llamactl in this review come from the project’s own documentation; PromptQuorum has not installed or tested it.",
    "quickAnswerTop": {
      "en": {
        "question": "What does llamactl need besides itself?",
        "answer": "A backend it can start: llama-server from llama.cpp, MLX-LM on an Apple Silicon Mac, or vLLM, installed or run through Docker. llamactl itself is one program you download and run.",
        "bullets": [
          "A web dashboard on port 8080 creates, starts and stops model instances.",
          "OpenAI-compatible requests are routed to an instance by name.",
          "It can download GGUF and Safetensors models from Hugging Face.",
          "Instances can run on remote hosts and be managed from one dashboard."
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
        "label": "Before You Install llamactl",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is llamactl?",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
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
            "text": "llamactl is an MIT-licensed server with a web dashboard that manages and routes requests to llama.cpp, MLX and vLLM model servers."
          },
          {
            "type": "plain-terms",
            "text": "You run one program, open its dashboard, create an instance for each model, and point any OpenAI-compatible client at llamactl instead of at each backend."
          }
        ],
        "items": [
          "Maintenance: the latest release, 0.23.1, is dated 26 November 2026, within the last three months, so no stale-project warning applies.",
          "License: MIT, per the README.",
          "Cost: free; no paid plan is listed.",
          "Backend: not included; you install llama.cpp, MLX-LM or vLLM yourself, or run them through Docker.",
          "Maker: published under the personal GitHub account lordmathis; no company is named."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or benchmarked llamactl. Statements below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install llamactl",
        "content": "**llamactl’s server listens on all network interfaces by default, and whoever holds a management key can run commands on the host, so read the access settings before the first start.**",
        "items": [
          "What a quick install does not show: the documented default host is 0.0.0.0 and the allowed CORS origins are *, per the [configuration guide](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md); authentication is on by default for both management and inference requests.",
          "Known limit: release files exist for Windows x64, Linux x64 and arm64 and macOS Apple Silicon only, and the MLX backend works only on Apple Silicon Macs. The Docker files target CUDA and need changes for other hardware, per the [installation guide](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "Be careful: the [authentication guide](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) says management access is host-administrator access, because it can set commands, arguments, environment variables, containers and model downloads. The generated management key changes on every restart and is printed to the terminal, which logs may keep.",
          "Alternatives: [llama-swap](/power-local-llm/llama-swap-review), [Ollama](/power-local-llm/ollama-review) or [Lemonade](/power-local-llm/lemonade-review).",
          "What this page adds: the platform limits and the access facts in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested llamactl."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "What Is llamactl?",
        "content": [
          "**llamactl is a server with a web dashboard that starts, stops and routes requests to llama.cpp, MLX and vLLM model servers.** Its README describes it as “Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard”; it is published by the GitHub user lordmathis under the MIT license.",
          "Per the README, it can serve several models from one llama.cpp instance in router mode, stop idle instances after a timeout, evict the least recently used instance, limit instances per group and run backends in Docker containers. The documentation is at [llamactl.org](https://llamactl.org) and the code at [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**llamactl is downloaded from the GitHub Releases page as one archive per system, or built from source or run through Docker.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows (x64)",
            "Download": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "System": "Linux (x86-64)",
            "Download": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "System": "Linux (arm64)",
            "Download": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "System": "Mac, Apple Silicon",
            "Download": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "System": "Docker or source",
            "Download": "[Installation guide](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "System": "Website",
            "Download": "[llamactl.org](https://llamactl.org)"
          },
          {
            "System": "Source code",
            "Download": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "A backend must be installed first (see What You Need). The documentation lists no privacy policy page."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**llamactl has no hardware list of its own; the demands come from the backend and the model you run.**"
        ],
        "columns": [
          "Item",
          "What the documentation says"
        ],
        "rows": [
          {
            "Item": "llama.cpp backend",
            "What the documentation says": "llama-server installed with Homebrew or Winget, built from source or run through Docker"
          },
          {
            "Item": "MLX backend",
            "What the documentation says": "MLX-LM; macOS with Apple Silicon only"
          },
          {
            "Item": "vLLM backend",
            "What the documentation says": "vLLM installed with pip, GPU required per the README, or run through Docker"
          },
          {
            "Item": "Build from source",
            "What the documentation says": "Go 1.24 or later and Node.js 22 or later"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the documentation; none has been tested.**"
        ],
        "items": [
          "**Instance management.** A dashboard to create, start and stop instances and read their logs, with automatic restarts, idle timeouts and least-recently-used eviction.",
          "**One endpoint.** OpenAI-compatible requests go to llamactl on port 8080 and are routed to instances by name; Anthropic messages are supported depending on the backend.",
          "**Model downloads.** GGUF and Safetensors models can be downloaded from Hugging Face, including private repositories, with resumable downloads.",
          "**Router mode.** One llama.cpp instance can load and unload several models on demand.",
          "**Remote nodes and SSO.** Instances can run on remote hosts, and OpenID Connect login for the dashboard is optional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The documentation describes llamactl as a proxy in front of your own backends; PromptQuorum found no mention of telemetry or an account in the pages it read.** Model downloads go to Hugging Face when you request them, and inference requests go to the backend on your machine or to the remote nodes you configure.",
          "Two kinds of key control access: management keys for the dashboard and management API, and inference keys created in the dashboard. Authentication is required for both by default, and the startup output prints a generated management key that changes on restart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s declarations. PromptQuorum has not inspected network traffic or the source code."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** The project publishes no benchmarks; both depend on the backend and the model.",
          "**Security.** No security audit was found, and the documentation’s own warning about management access applies.",
          "**Release files.** PromptQuorum ran none of the downloads on any system.",
          "**Support.** The repository showed one open issue, about Docker-out-of-Docker support, on 25 December 2026; how fast questions are answered is unknown."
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
            "App": "[llama-swap](/power-local-llm/llama-swap-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Proxy that swaps model servers on demand; set up in a YAML file"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Own runtime and model library; no separate backend to install"
          },
          {
            "App": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, Linux, macOS",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "AMD-optimized local server with an OpenAI-compatible API"
          },
          {
            "App": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "The engine whose llama-server llamactl starts"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can llamactl run models without llama.cpp, MLX-LM or vLLM?",
            "a": "The documentation names those three backends plus custom backends for other OpenAI-compatible servers. It lists no built-in engine, so a backend must be installed or run through Docker."
          },
          {
            "q": "How do I log in the first time?",
            "a": "Per the [quick-start guide](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md), start llamactl, copy the generated management key from the terminal and enter it in the dashboard at http://localhost:8080. Set explicit management keys in the configuration to keep one across restarts."
          },
          {
            "q": "Does llamactl work on an Intel Mac?",
            "a": "The release lists a macOS file for Apple Silicon only. The documentation names building from source as another route, and PromptQuorum did not try it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llamactl is a recent, free way to manage several llama.cpp, MLX and vLLM servers behind one OpenAI-compatible endpoint and a web dashboard, with authentication on by default. Against that, it installs no backend itself, listens on all interfaces by default, treats management access as host access, and none of its behavior was tested here. It suits people who already run local model servers and want one place to start, stop and route them; anyone who prefers one install with a built-in engine may find an all-in-one tool such as Ollama simpler."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, features, installation, defaults and MIT license, checked 25 December 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — release date and file list.",
          "[Authentication guide](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [quick start](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — keys, access and first start.",
          "[Installation guide](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [managing models](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [configuration](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — backends, requirements, model downloads and defaults."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama-swap Review](/power-local-llm/llama-swap-review) — a proxy that swaps local model servers on demand.",
          "[Ollama Review](/power-local-llm/ollama-review) — a one-command runtime with its own model library.",
          "[Lemonade Review](/power-local-llm/lemonade-review) — an AMD-optimized local server.",
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the engine behind llama-server.",
          "[Local LLM Run & Serve Compared](/power-local-llm/local-llm-run-serve-compared) — the category comparison for runtimes and servers."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "llamactl Review: Web Dashboard for llama.cpp, MLX and vLLM",
      "description": "llamactl review: a free, MIT-licensed web dashboard that manages llama.cpp, MLX and vLLM instances. Install files, default access settings and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/llamactl-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a manager and router for local llama.cpp, MLX and vLLM model servers"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "llamactl"
        },
        {
          "@type": "Thing",
          "name": "llama.cpp"
        },
        {
          "@type": "Thing",
          "name": "vLLM"
        },
        {
          "@type": "Thing",
          "name": "MLX"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llamactl-review"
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
          "name": "llamactl Review",
          "item": "https://www.promptquorum.com/power-local-llm/llamactl-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "llamactl-Rezension: Web-Dashboard für llama.cpp, MLX und vLLM",
    "seoTitle": "Vor der Installation: llamactl lauscht auf allen Ports",
    "intro": "llamactl ist ein MIT-lizenzierter Server mit Web-Dashboard, der Modellserver für llama.cpp, MLX und vLLM auf Ihren eigenen Rechnern startet, stoppt und mit Anfragen versorgt. Diese Rezension stützt sich auf README, Dokumentation und das Release v0.23.1 vom 26. November 2026, geprüft am 25. Dezember 2026; PromptQuorum hat llamactl weder installiert noch getestet.",
    "metaDescription": "llamactl lauscht standardmäßig auf allen Schnittstellen, und Verwaltungszugriff ist Host-Zugriff. Was vorab zu prüfen ist, Dateien, Alternativen.",
    "twitterDescription": "llamactl lauscht standardmäßig auf allen Schnittstellen, und Verwaltungszugriff ist Host-Zugriff. Was vorab zu prüfen ist, Dateien und Alternativen.",
    "audience": "Menschen, die lokale Modellserver betreiben und wissen möchten, was llamactl braucht, wie es sich installiert, was die Standardeinstellungen freigeben und welche Aussagen die Quellen offenlassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamactl Rezension",
    "targetKeywords": [
      "llamactl rezension",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "llama.cpp instanzen verwalten",
      "llama.cpp web dashboard",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl (Version 0.23.1, veröffentlicht am 26. November 2026) ist ein kostenloser, MIT-lizenzierter Server, der llama.cpp-, MLX- und vLLM-Instanzen verwaltet und OpenAI-kompatible Anfragen an sie weiterleitet.** Die Aussagen zu llamactl in dieser Rezension stammen aus der Dokumentation des Projekts; PromptQuorum hat llamactl weder installiert noch getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Was braucht llamactl außer sich selbst?",
        "answer": "Ein Backend, das es starten kann: llama-server von llama.cpp, MLX-LM auf einem Mac mit Apple Silicon oder vLLM, installiert oder über Docker betrieben. llamactl selbst ist ein einzelnes Programm zum Herunterladen und Starten.",
        "bullets": [
          "Ein Web-Dashboard auf Port 8080 legt Modellinstanzen an, startet und stoppt sie.",
          "OpenAI-kompatible Anfragen werden anhand des Namens an eine Instanz weitergeleitet.",
          "Es kann GGUF- und Safetensors-Modelle von Hugging Face herunterladen.",
          "Instanzen können auf entfernten Hosts laufen und über ein Dashboard verwaltet werden."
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
        "label": "Bevor Sie llamactl installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist llamactl?",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenschutz und Netzwerknutzung",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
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
            "text": "llamactl ist ein MIT-lizenzierter Server mit Web-Dashboard, der Modellserver für llama.cpp, MLX und vLLM verwaltet und Anfragen an sie weiterleitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten ein Programm, öffnen das Dashboard, legen für jedes Modell eine Instanz an und richten jeden OpenAI-kompatiblen Client auf llamactl statt auf die einzelnen Backends."
          }
        ],
        "items": [
          "Pflege: Das neueste Release 0.23.1 stammt vom 26. November 2026, liegt also innerhalb der letzten drei Monate; eine Warnung vor einem veralteten Projekt entfällt.",
          "Lizenz: MIT laut README.",
          "Kosten: kostenlos; ein Bezahlplan ist nicht aufgeführt.",
          "Backend: nicht enthalten; llama.cpp, MLX-LM oder vLLM installieren Sie selbst oder betreiben sie über Docker.",
          "Urheber: veröffentlicht unter dem persönlichen GitHub-Konto lordmathis; ein Unternehmen wird nicht genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat llamactl weder installiert noch getestet oder gemessen. Die folgenden Aussagen stammen vom Projekt selbst."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie llamactl installieren",
        "content": "**Der Server von llamactl lauscht standardmäßig auf allen Netzwerkschnittstellen, und wer einen Verwaltungsschlüssel besitzt, kann Befehle auf dem Host ausführen. Lesen Sie daher vor dem ersten Start die Zugriffseinstellungen.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Konfigurationsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) ist der dokumentierte Standard-Host 0.0.0.0 und als CORS-Ursprünge sind * erlaubt; die Authentifizierung ist standardmäßig für Verwaltungs- und Inferenzanfragen aktiv.",
          "Bekannte Grenze: Release-Dateien gibt es nur für Windows x64, Linux x64 und arm64 sowie macOS mit Apple Silicon, und das MLX-Backend läuft nur auf Macs mit Apple Silicon. Die Docker-Dateien zielen auf CUDA und brauchen für andere Hardware Anpassungen, so die [Installationsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "Vorsicht: Laut [Authentifizierungsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) ist Verwaltungszugriff Administratorzugriff auf den Host, weil er Befehle, Argumente, Umgebungsvariablen, Container und Modell-Downloads festlegen kann. Der erzeugte Verwaltungsschlüssel ändert sich bei jedem Neustart und wird im Terminal ausgegeben, wo Protokolle ihn speichern können.",
          "Alternativen: [llama-swap](/de/power-local-llm/llama-swap-review), [Ollama](/de/power-local-llm/ollama-review) oder [Lemonade](/de/power-local-llm/lemonade-review).",
          "Was diese Seite ergänzt: die Plattformgrenzen und die Zugriffsfakten an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat llamactl nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "Was ist llamactl?",
        "content": [
          "**llamactl ist ein Server mit Web-Dashboard, der Modellserver für llama.cpp, MLX und vLLM startet, stoppt und mit Anfragen versorgt.** Die README beschreibt es als „Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard“; veröffentlicht wird es vom GitHub-Nutzer lordmathis unter der MIT-Lizenz.",
          "Laut README kann es mehrere Modelle über eine llama.cpp-Instanz im Router-Modus bereitstellen, inaktive Instanzen nach einem Timeout stoppen, die am längsten ungenutzte Instanz verdrängen, Instanzen pro Gruppe begrenzen und Backends in Docker-Containern ausführen. Die Dokumentation liegt unter [llamactl.org](https://llamactl.org), der Code unter [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**llamactl wird von der GitHub-Releases-Seite als ein Archiv pro System heruntergeladen, aus dem Quellcode gebaut oder über Docker betrieben.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows (x64)",
            "Download": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "System": "Linux (x86-64)",
            "Download": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "System": "Linux (arm64)",
            "Download": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "System": "Mac, Apple Silicon",
            "Download": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "System": "Docker oder Quellcode",
            "Download": "[Installationsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "System": "Website",
            "Download": "[llamactl.org](https://llamactl.org)"
          },
          {
            "System": "Quellcode",
            "Download": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "Zuvor muss ein Backend installiert sein (siehe Das brauchen Sie). Die Dokumentation nennt keine Datenschutzerklärung."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**llamactl hat keine eigene Hardwareliste; die Anforderungen ergeben sich aus dem Backend und dem Modell, das Sie ausführen.**"
        ],
        "columns": [
          "Punkt",
          "Laut Dokumentation"
        ],
        "rows": [
          {
            "Punkt": "llama.cpp-Backend",
            "Laut Dokumentation": "llama-server, installiert mit Homebrew oder Winget, aus dem Quellcode gebaut oder über Docker"
          },
          {
            "Punkt": "MLX-Backend",
            "Laut Dokumentation": "MLX-LM; nur macOS mit Apple Silicon"
          },
          {
            "Punkt": "vLLM-Backend",
            "Laut Dokumentation": "vLLM per pip installiert, laut README GPU erforderlich, oder über Docker"
          },
          {
            "Punkt": "Aus Quellcode bauen",
            "Laut Dokumentation": "Go 1.24 oder neuer und Node.js 22 oder neuer"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus der README oder der Dokumentation; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Instanzverwaltung.** Ein Dashboard zum Anlegen, Starten und Stoppen von Instanzen und zum Lesen ihrer Protokolle, mit automatischen Neustarts, Leerlauf-Timeouts und Verdrängung der am längsten ungenutzten Instanz.",
          "**Ein Endpunkt.** OpenAI-kompatible Anfragen gehen an llamactl auf Port 8080 und werden anhand des Namens an Instanzen weitergeleitet; Anthropic-Nachrichten werden je nach Backend unterstützt.",
          "**Modell-Downloads.** GGUF- und Safetensors-Modelle lassen sich von Hugging Face laden, auch aus privaten Repositories, mit fortsetzbaren Downloads.",
          "**Router-Modus.** Eine llama.cpp-Instanz kann mehrere Modelle bei Bedarf laden und entladen.",
          "**Entfernte Knoten und SSO.** Instanzen können auf entfernten Hosts laufen, und die OpenID-Connect-Anmeldung am Dashboard ist optional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Die Dokumentation beschreibt llamactl als Proxy vor Ihren eigenen Backends; PromptQuorum fand in den gelesenen Seiten keinen Hinweis auf Telemetrie oder ein Konto.** Modell-Downloads gehen an Hugging Face, wenn Sie sie anfordern, und Inferenzanfragen gehen an das Backend auf Ihrem Rechner oder an die von Ihnen konfigurierten entfernten Knoten.",
          "Zwei Arten von Schlüsseln steuern den Zugriff: Verwaltungsschlüssel für Dashboard und Verwaltungs-API sowie Inferenzschlüssel, die im Dashboard erstellt werden. Beide Arten verlangen standardmäßig Authentifizierung, und die Startausgabe zeigt einen erzeugten Verwaltungsschlüssel, der sich beim Neustart ändert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Qualität.** Das Projekt veröffentlicht keine Benchmarks; beides hängt vom Backend und vom Modell ab.",
          "**Sicherheit.** Ein Sicherheitsaudit wurde nicht gefunden, und die eigene Warnung der Dokumentation zum Verwaltungszugriff gilt.",
          "**Release-Dateien.** PromptQuorum hat keinen der Downloads auf einem System ausgeführt.",
          "**Support.** Das Repository zeigte am 25. Dezember 2026 ein offenes Issue zur Docker-out-of-Docker-Unterstützung; wie schnell Fragen beantwortet werden, ist unbekannt."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[llama-swap](/de/power-local-llm/llama-swap-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Proxy, der Modellserver bei Bedarf austauscht; Einrichtung in einer YAML-Datei"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Eigene Laufzeit und Modellbibliothek; kein separates Backend nötig"
          },
          {
            "App": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, Linux, macOS",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Für AMD optimierter lokaler Server mit OpenAI-kompatibler API"
          },
          {
            "App": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Die Engine, deren llama-server llamactl startet"
          }
        ],
        "note": "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann llamactl Modelle ohne llama.cpp, MLX-LM oder vLLM ausführen?",
            "a": "Die Dokumentation nennt diese drei Backends sowie eigene Backends für andere OpenAI-kompatible Server. Eine eingebaute Engine ist nicht aufgeführt; ein Backend muss installiert oder über Docker betrieben werden."
          },
          {
            "q": "Wie melde ich mich zum ersten Mal an?",
            "a": "Laut [Schnellstartanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) starten Sie llamactl, kopieren den erzeugten Verwaltungsschlüssel aus dem Terminal und geben ihn im Dashboard unter http://localhost:8080 ein. Legen Sie in der Konfiguration eigene Verwaltungsschlüssel fest, damit einer über Neustarts erhalten bleibt."
          },
          {
            "q": "Läuft llamactl auf einem Intel-Mac?",
            "a": "Das Release listet nur eine macOS-Datei für Apple Silicon. Die Dokumentation nennt das Bauen aus dem Quellcode als weiteren Weg; PromptQuorum hat ihn nicht ausprobiert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "llamactl ist ein junges, kostenloses Werkzeug, um mehrere llama.cpp-, MLX- und vLLM-Server hinter einem OpenAI-kompatiblen Endpunkt und einem Web-Dashboard zu verwalten, mit standardmäßig aktiver Authentifizierung. Dagegen installiert es kein Backend selbst, lauscht standardmäßig auf allen Schnittstellen, behandelt Verwaltungszugriff als Host-Zugriff, und nichts davon wurde hier getestet. Es eignet sich für Menschen, die bereits lokale Modellserver betreiben und einen Ort zum Starten, Stoppen und Weiterleiten wünschen; wer eine Installation mit eingebauter Engine bevorzugt, findet ein Komplettwerkzeug wie Ollama womöglich einfacher."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, Funktionen, Installation, Standardwerte und MIT-Lizenz, geprüft am 25. Dezember 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — Veröffentlichungsdatum und Dateiliste.",
          "[Authentifizierungsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [Schnellstart](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — Schlüssel, Zugriff und erster Start.",
          "[Installationsanleitung](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [Modellverwaltung](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [Konfiguration](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — Backends, Anforderungen, Modell-Downloads und Standardwerte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[llama-swap-Rezension](/de/power-local-llm/llama-swap-review) — ein Proxy, der lokale Modellserver bei Bedarf austauscht.",
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine Laufzeit mit eigener Modellbibliothek und Ein-Befehl-Installation.",
          "[Lemonade-Rezension](/de/power-local-llm/lemonade-review) — ein für AMD optimierter lokaler Server.",
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die Engine hinter llama-server.",
          "[Lokale LLM-Laufzeit- und Server-Tools im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — der Kategorievergleich für Laufzeitumgebungen und Server."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Test de llamactl : tableau de bord web pour llama.cpp, MLX et vLLM",
    "seoTitle": "Avant d’installer llamactl : il écoute sur tout le réseau",
    "intro": "llamactl est un serveur sous licence MIT avec un tableau de bord web, qui démarre, arrête et alimente en requêtes des serveurs de modèles llama.cpp, MLX et vLLM sur vos propres machines. Ce test s’appuie sur le README, la documentation et la version v0.23.1 du 26 novembre 2026, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé llamactl.",
    "metaDescription": "llamactl écoute par défaut sur toutes les interfaces, et l’accès de gestion équivaut à l’accès à l’hôte. À vérifier avant, fichiers et alternatives.",
    "twitterDescription": "llamactl écoute par défaut sur toutes les interfaces, et l’accès de gestion équivaut à l’accès à l’hôte. À vérifier avant, fichiers et alternatives.",
    "audience": "Les personnes qui font tourner des serveurs de modèles locaux et veulent savoir ce que llamactl exige, comment l’installer, ce que ses réglages par défaut exposent et quelles affirmations les sources laissent ouvertes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test llamactl",
    "targetKeywords": [
      "test llamactl",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "gérer des instances llama.cpp",
      "tableau de bord web llama.cpp",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl (version 0.23.1, publiée le 26 novembre 2026) est un serveur gratuit sous licence MIT qui gère des instances llama.cpp, MLX et vLLM et leur achemine des requêtes compatibles OpenAI.** Les affirmations sur llamactl dans ce test proviennent de la documentation du projet ; PromptQuorum n’a ni installé ni testé llamactl.",
    "quickAnswerTop": {
      "fr": {
        "question": "De quoi llamactl a-t-il besoin en plus de lui-même ?",
        "answer": "D’un backend qu’il peut démarrer : llama-server de llama.cpp, MLX-LM sur un Mac Apple Silicon, ou vLLM, installé ou lancé via Docker. llamactl lui-même est un seul programme à télécharger et à lancer.",
        "bullets": [
          "Un tableau de bord web sur le port 8080 crée, démarre et arrête des instances de modèles.",
          "Les requêtes compatibles OpenAI sont acheminées vers une instance selon son nom.",
          "Il peut télécharger des modèles GGUF et Safetensors depuis Hugging Face.",
          "Les instances peuvent tourner sur des hôtes distants et se gérer depuis un seul tableau de bord."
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
        "label": "Avant d’installer llamactl",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que llamactl ?",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Confidentialité et usage du réseau",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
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
        "label": "Lectures associées",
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
            "text": "llamactl est un serveur sous licence MIT avec tableau de bord web qui gère des serveurs de modèles llama.cpp, MLX et vLLM et leur achemine les requêtes."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un programme, ouvrez son tableau de bord, créez une instance par modèle et pointez n’importe quel client compatible OpenAI vers llamactl plutôt que vers chaque backend."
          }
        ],
        "items": [
          "Maintenance : la dernière version, 0.23.1, date du 26 novembre 2026, soit moins de trois mois ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : MIT, selon le README.",
          "Coût : gratuit ; aucun forfait payant n’est indiqué.",
          "Backend : non inclus ; vous installez vous-même llama.cpp, MLX-LM ou vLLM, ou vous les lancez via Docker.",
          "Auteur : publié sous le compte GitHub personnel lordmathis ; aucune société n’est nommée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni mesuré llamactl. Les affirmations ci-dessous sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer llamactl",
        "content": "**Le serveur de llamactl écoute par défaut sur toutes les interfaces réseau, et quiconque détient une clé de gestion peut exécuter des commandes sur l’hôte : lisez les réglages d’accès avant le premier démarrage.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : selon le [guide de configuration](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md), l’hôte par défaut documenté est 0.0.0.0 et les origines CORS autorisées sont * ; l’authentification est activée par défaut pour la gestion comme pour l’inférence.",
          "Limite connue : des fichiers de version existent seulement pour Windows x64, Linux x64 et arm64 et macOS Apple Silicon, et le backend MLX ne fonctionne que sur les Mac Apple Silicon. Les fichiers Docker ciblent CUDA et demandent des changements pour un autre matériel, selon le [guide d’installation](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "Prudence : le [guide d’authentification](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) indique que l’accès de gestion équivaut à un accès administrateur de l’hôte, car il peut définir commandes, arguments, variables d’environnement, conteneurs et téléchargements de modèles. La clé de gestion générée change à chaque redémarrage et s’affiche dans le terminal, que des journaux peuvent conserver.",
          "Alternatives : [llama-swap](/fr/power-local-llm/llama-swap-review), [Ollama](/fr/power-local-llm/ollama-review) ou [Lemonade](/fr/power-local-llm/lemonade-review).",
          "Ce que cette page apporte : les limites par plateforme et les faits d’accès au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé llamactl."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "Qu’est-ce que llamactl ?",
        "content": [
          "**llamactl est un serveur avec tableau de bord web qui démarre, arrête et alimente en requêtes des serveurs de modèles llama.cpp, MLX et vLLM.** Son README le décrit ainsi : « Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard » ; il est publié par l’utilisateur GitHub lordmathis sous licence MIT.",
          "Selon le README, il peut servir plusieurs modèles depuis une instance llama.cpp en mode routeur, arrêter les instances inactives après un délai, évincer l’instance la moins récemment utilisée, limiter les instances par groupe et lancer les backends dans des conteneurs Docker. La documentation se trouve sur [llamactl.org](https://llamactl.org) et le code sur [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**llamactl se télécharge depuis la page Releases de GitHub, une archive par système, ou se compile depuis les sources ou se lance via Docker.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "Windows (x64)",
            "Téléchargement": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "Système": "Linux (x86-64)",
            "Téléchargement": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "Système": "Linux (arm64)",
            "Téléchargement": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "Système": "Mac, Apple Silicon",
            "Téléchargement": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "Système": "Docker ou sources",
            "Téléchargement": "[Guide d’installation](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[llamactl.org](https://llamactl.org)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "Un backend doit être installé au préalable (voir Ce qu’il vous faut). La documentation ne mentionne aucune page de politique de confidentialité."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**llamactl n’a pas de liste matérielle propre ; les exigences viennent du backend et du modèle que vous faites tourner.**"
        ],
        "columns": [
          "Élément",
          "Selon la documentation"
        ],
        "rows": [
          {
            "Élément": "Backend llama.cpp",
            "Selon la documentation": "llama-server installé avec Homebrew ou Winget, compilé depuis les sources ou lancé via Docker"
          },
          {
            "Élément": "Backend MLX",
            "Selon la documentation": "MLX-LM ; macOS avec Apple Silicon uniquement"
          },
          {
            "Élément": "Backend vLLM",
            "Selon la documentation": "vLLM installé avec pip, GPU requis selon le README, ou lancé via Docker"
          },
          {
            "Élément": "Compilation",
            "Selon la documentation": "Go 1.24 ou plus récent et Node.js 22 ou plus récent"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du README ou de la documentation ; aucun n’a été testé.**"
        ],
        "items": [
          "**Gestion des instances.** Un tableau de bord pour créer, démarrer et arrêter des instances et lire leurs journaux, avec redémarrages automatiques, délais d’inactivité et éviction de l’instance la moins récemment utilisée.",
          "**Un seul point d’accès.** Les requêtes compatibles OpenAI vont à llamactl sur le port 8080 et sont acheminées vers les instances selon leur nom ; les messages Anthropic sont pris en charge selon le backend.",
          "**Téléchargement de modèles.** Des modèles GGUF et Safetensors se téléchargent depuis Hugging Face, y compris des dépôts privés, avec reprise des téléchargements.",
          "**Mode routeur.** Une instance llama.cpp peut charger et décharger plusieurs modèles à la demande.",
          "**Nœuds distants et SSO.** Les instances peuvent tourner sur des hôtes distants, et la connexion OpenID Connect au tableau de bord est facultative."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**La documentation décrit llamactl comme un proxy placé devant vos propres backends ; PromptQuorum n’a trouvé aucune mention de télémétrie ni de compte dans les pages lues.** Les téléchargements de modèles vont vers Hugging Face quand vous les demandez, et les requêtes d’inférence vont vers le backend de votre machine ou vers les nœuds distants que vous configurez.",
          "Deux types de clés contrôlent l’accès : des clés de gestion pour le tableau de bord et l’API de gestion, et des clés d’inférence créées dans le tableau de bord. L’authentification est exigée pour les deux par défaut, et la sortie de démarrage affiche une clé de gestion générée qui change au redémarrage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le trafic réseau ni le code source."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Le projet ne publie aucun benchmark ; les deux dépendent du backend et du modèle.",
          "**Sécurité.** Aucun audit de sécurité n’a été trouvé, et l’avertissement de la documentation sur l’accès de gestion s’applique.",
          "**Fichiers de version.** PromptQuorum n’a exécuté aucun des téléchargements, sur aucun système.",
          "**Assistance.** Le dépôt montrait une issue ouverte le 25 décembre 2026, sur la prise en charge de Docker-out-of-Docker ; la rapidité des réponses est inconnue."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[llama-swap](/fr/power-local-llm/llama-swap-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Proxy qui échange les serveurs de modèles à la demande ; configuré dans un fichier YAML"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Runtime et bibliothèque de modèles propres ; pas de backend séparé à installer"
          },
          {
            "Application": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, Linux, macOS",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Serveur local optimisé pour AMD avec API compatible OpenAI"
          },
          {
            "Application": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Le moteur dont llamactl démarre le llama-server"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "llamactl peut-il faire tourner des modèles sans llama.cpp, MLX-LM ni vLLM ?",
            "a": "La documentation nomme ces trois backends ainsi que des backends personnalisés pour d’autres serveurs compatibles OpenAI. Aucun moteur intégré n’est indiqué : un backend doit être installé ou lancé via Docker."
          },
          {
            "q": "Comment me connecter la première fois ?",
            "a": "Selon le [guide de démarrage rapide](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md), lancez llamactl, copiez la clé de gestion générée depuis le terminal et saisissez-la dans le tableau de bord sur http://localhost:8080. Définissez des clés de gestion explicites dans la configuration pour en garder une après un redémarrage."
          },
          {
            "q": "llamactl fonctionne-t-il sur un Mac Intel ?",
            "a": "La version liste un fichier macOS pour Apple Silicon uniquement. La documentation cite la compilation depuis les sources comme autre voie ; PromptQuorum ne l’a pas essayée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llamactl est un moyen récent et gratuit de gérer plusieurs serveurs llama.cpp, MLX et vLLM derrière un point d’accès compatible OpenAI et un tableau de bord web, avec une authentification activée par défaut. En revanche, il n’installe aucun backend, écoute par défaut sur toutes les interfaces, traite l’accès de gestion comme un accès à l’hôte, et rien de son comportement n’a été testé ici. Il convient aux personnes qui font déjà tourner des serveurs de modèles locaux et veulent un seul endroit pour les démarrer, les arrêter et les router ; qui préfère une seule installation avec moteur intégré trouvera peut-être un outil tout-en-un comme Ollama plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, fonctions, installation, valeurs par défaut et licence MIT, consultés le 25 décembre 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — date de version et liste des fichiers.",
          "[Guide d’authentification](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [démarrage rapide](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — clés, accès et premier démarrage.",
          "[Guide d’installation](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [gestion des modèles](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [configuration](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — backends, prérequis, téléchargements de modèles et valeurs par défaut."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de llama-swap](/fr/power-local-llm/llama-swap-review) — un proxy qui échange des serveurs de modèles locaux à la demande.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime à installation en une commande avec sa propre bibliothèque de modèles.",
          "[Test de Lemonade](/fr/power-local-llm/lemonade-review) — un serveur local optimisé pour AMD.",
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur derrière llama-server.",
          "[Exécuter et servir des LLM locaux : comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — le comparatif de catégorie des environnements d’exécution et serveurs."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reseña de llamactl: panel web para llama.cpp, MLX y vLLM",
    "seoTitle": "Antes de instalar llamactl: escucha en todas las redes",
    "intro": "llamactl es un servidor con licencia MIT y panel web que arranca, detiene y enruta peticiones a servidores de modelos llama.cpp, MLX y vLLM en tus propios equipos. Esta reseña refleja el README, la documentación y la versión v0.23.1 del 26 de noviembre de 2026, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado llamactl.",
    "metaDescription": "llamactl escucha por defecto en todas las interfaces y el acceso de gestión equivale al acceso al host. Qué revisar antes, archivos y alternativas.",
    "twitterDescription": "llamactl escucha por defecto en todas las interfaces y el acceso de gestión equivale al acceso al host. Qué revisar antes, archivos y alternativas.",
    "audience": "Personas que ejecutan servidores de modelos locales y quieren saber qué necesita llamactl, cómo se instala, qué expone su configuración por defecto y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña llamactl",
    "targetKeywords": [
      "reseña llamactl",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "gestionar instancias llama.cpp",
      "panel web llama.cpp",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl (versión 0.23.1, publicada el 26 de noviembre de 2026) es un servidor gratuito con licencia MIT que gestiona instancias de llama.cpp, MLX y vLLM y les enruta peticiones compatibles con OpenAI.** Lo que dice esta reseña sobre llamactl procede de la documentación del propio proyecto; PromptQuorum no ha instalado ni probado llamactl.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué necesita llamactl además de sí mismo?",
        "answer": "Un backend que pueda arrancar: llama-server de llama.cpp, MLX-LM en un Mac con Apple Silicon o vLLM, instalado o ejecutado con Docker. llamactl en sí es un solo programa que se descarga y se ejecuta.",
        "bullets": [
          "Un panel web en el puerto 8080 crea, arranca y detiene instancias de modelos.",
          "Las peticiones compatibles con OpenAI se enrutan a una instancia por su nombre.",
          "Puede descargar modelos GGUF y Safetensors de Hugging Face.",
          "Las instancias pueden ejecutarse en hosts remotos y gestionarse desde un solo panel."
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
        "label": "Antes de instalar llamactl",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es llamactl?",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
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
            "text": "llamactl es un servidor con licencia MIT y panel web que gestiona servidores de modelos llama.cpp, MLX y vLLM y les enruta las peticiones."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas un programa, abres su panel, creas una instancia por modelo y apuntas cualquier cliente compatible con OpenAI a llamactl en vez de a cada backend."
          }
        ],
        "items": [
          "Mantenimiento: la última versión, 0.23.1, es del 26 de noviembre de 2026, dentro de los últimos tres meses, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: MIT, según el README.",
          "Coste: gratuito; no figura ningún plan de pago.",
          "Backend: no incluido; instalas llama.cpp, MLX-LM o vLLM tú mismo, o los ejecutas con Docker.",
          "Autoría: publicado bajo la cuenta personal de GitHub lordmathis; no se nombra ninguna empresa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni medido llamactl. Las afirmaciones siguientes son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar llamactl",
        "content": "**El servidor de llamactl escucha por defecto en todas las interfaces de red y quien tenga una clave de gestión puede ejecutar comandos en el host, así que revisa los ajustes de acceso antes del primer arranque.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [guía de configuración](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md), el host por defecto documentado es 0.0.0.0 y los orígenes CORS permitidos son *; la autenticación está activada por defecto tanto para la gestión como para la inferencia.",
          "Límite conocido: hay archivos de versión solo para Windows x64, Linux x64 y arm64 y macOS con Apple Silicon, y el backend MLX solo funciona en Macs con Apple Silicon. Los archivos Docker apuntan a CUDA y requieren cambios para otro hardware, según la [guía de instalación](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "Cuidado: la [guía de autenticación](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) dice que el acceso de gestión es acceso de administrador del host, porque puede definir comandos, argumentos, variables de entorno, contenedores y descargas de modelos. La clave de gestión generada cambia en cada reinicio y se imprime en el terminal, donde los registros pueden conservarla.",
          "Alternativas: [llama-swap](/es/power-local-llm/llama-swap-review), [Ollama](/es/power-local-llm/ollama-review) o [Lemonade](/es/power-local-llm/lemonade-review).",
          "Lo que añade esta página: los límites por plataforma y los datos de acceso en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado llamactl."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "¿Qué es llamactl?",
        "content": [
          "**llamactl es un servidor con panel web que arranca, detiene y enruta peticiones a servidores de modelos llama.cpp, MLX y vLLM.** Su README lo describe como «Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard»; lo publica el usuario de GitHub lordmathis con licencia MIT.",
          "Según el README, puede servir varios modelos desde una instancia de llama.cpp en modo router, detener instancias inactivas tras un tiempo de espera, expulsar la instancia usada hace más tiempo, limitar instancias por grupo y ejecutar backends en contenedores Docker. La documentación está en [llamactl.org](https://llamactl.org) y el código en [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**llamactl se descarga desde la página Releases de GitHub, un archivo por sistema, o se compila desde el código fuente o se ejecuta con Docker.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "Windows (x64)",
            "Descarga": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "Sistema": "Linux (x86-64)",
            "Descarga": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "Sistema": "Linux (arm64)",
            "Descarga": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "Sistema": "Mac, Apple Silicon",
            "Descarga": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "Sistema": "Docker o código fuente",
            "Descarga": "[Guía de instalación](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[llamactl.org](https://llamactl.org)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "Antes hay que instalar un backend (ver Qué necesitas). La documentación no enlaza ninguna página de política de privacidad."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**llamactl no tiene una lista de hardware propia; las exigencias vienen del backend y del modelo que ejecutes.**"
        ],
        "columns": [
          "Elemento",
          "Según la documentación"
        ],
        "rows": [
          {
            "Elemento": "Backend llama.cpp",
            "Según la documentación": "llama-server instalado con Homebrew o Winget, compilado desde el código fuente o ejecutado con Docker"
          },
          {
            "Elemento": "Backend MLX",
            "Según la documentación": "MLX-LM; solo macOS con Apple Silicon"
          },
          {
            "Elemento": "Backend vLLM",
            "Según la documentación": "vLLM instalado con pip, GPU necesaria según el README, o ejecutado con Docker"
          },
          {
            "Elemento": "Compilar desde el código",
            "Según la documentación": "Go 1.24 o posterior y Node.js 22 o posterior"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente procede del README o de la documentación; ninguno se ha probado.**"
        ],
        "items": [
          "**Gestión de instancias.** Un panel para crear, arrancar y detener instancias y leer sus registros, con reinicios automáticos, tiempos de inactividad y expulsión de la instancia usada hace más tiempo.",
          "**Un solo punto de acceso.** Las peticiones compatibles con OpenAI van a llamactl en el puerto 8080 y se enrutan a las instancias por su nombre; los mensajes de Anthropic se admiten según el backend.",
          "**Descarga de modelos.** Se pueden descargar modelos GGUF y Safetensors de Hugging Face, incluidos repositorios privados, con descargas reanudables.",
          "**Modo router.** Una instancia de llama.cpp puede cargar y descargar varios modelos bajo demanda.",
          "**Nodos remotos y SSO.** Las instancias pueden ejecutarse en hosts remotos, y el inicio de sesión OpenID Connect en el panel es opcional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**La documentación describe llamactl como un proxy delante de tus propios backends; PromptQuorum no encontró ninguna mención de telemetría ni de cuenta en las páginas leídas.** Las descargas de modelos van a Hugging Face cuando las pides, y las peticiones de inferencia van al backend de tu equipo o a los nodos remotos que configures.",
          "Dos tipos de claves controlan el acceso: claves de gestión para el panel y la API de gestión, y claves de inferencia creadas en el panel. La autenticación es obligatoria para ambos por defecto, y la salida de arranque imprime una clave de gestión generada que cambia al reiniciar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** El proyecto no publica pruebas de rendimiento; ambas dependen del backend y del modelo.",
          "**Seguridad.** No se encontró ninguna auditoría de seguridad, y se aplica la propia advertencia de la documentación sobre el acceso de gestión.",
          "**Archivos de versión.** PromptQuorum no ejecutó ninguna de las descargas en ningún sistema.",
          "**Soporte.** El repositorio mostraba una incidencia abierta el 25 de diciembre de 2026, sobre la compatibilidad con Docker-out-of-Docker; se desconoce la rapidez de las respuestas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[llama-swap](/es/power-local-llm/llama-swap-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Proxy que intercambia servidores de modelos bajo demanda; se configura en un archivo YAML"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Runtime y biblioteca de modelos propios; sin backend aparte que instalar"
          },
          {
            "App": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Servidor local optimizado para AMD con API compatible con OpenAI"
          },
          {
            "App": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "El motor cuyo llama-server arranca llamactl"
          }
        ],
        "note": "Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede llamactl ejecutar modelos sin llama.cpp, MLX-LM ni vLLM?",
            "a": "La documentación nombra esos tres backends y backends personalizados para otros servidores compatibles con OpenAI. No indica ningún motor integrado, así que hay que instalar un backend o ejecutarlo con Docker."
          },
          {
            "q": "¿Cómo inicio sesión la primera vez?",
            "a": "Según la [guía de inicio rápido](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md), arranca llamactl, copia la clave de gestión generada desde el terminal e introdúcela en el panel en http://localhost:8080. Define claves de gestión explícitas en la configuración para conservar una tras reiniciar."
          },
          {
            "q": "¿Funciona llamactl en un Mac con Intel?",
            "a": "La versión lista un archivo de macOS solo para Apple Silicon. La documentación menciona compilar desde el código fuente como otra vía; PromptQuorum no la probó."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "llamactl es una forma reciente y gratuita de gestionar varios servidores llama.cpp, MLX y vLLM tras un único punto de acceso compatible con OpenAI y un panel web, con la autenticación activada por defecto. En contra, no instala ningún backend, escucha por defecto en todas las interfaces, trata el acceso de gestión como acceso al host y nada de su comportamiento se ha probado aquí. Encaja con quien ya ejecuta servidores de modelos locales y quiere un único lugar para arrancarlos, detenerlos y enrutarlos; quien prefiera una sola instalación con motor integrado quizá encuentre más sencilla una herramienta todo en uno como Ollama."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, funciones, instalación, valores por defecto y licencia MIT, consultados el 25 de diciembre de 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — fecha de la versión y lista de archivos.",
          "[Guía de autenticación](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [inicio rápido](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — claves, acceso y primer arranque.",
          "[Guía de instalación](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [gestión de modelos](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [configuración](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — backends, requisitos, descargas de modelos y valores por defecto."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de llama-swap](/es/power-local-llm/llama-swap-review) — un proxy que intercambia servidores de modelos locales bajo demanda.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime con instalación en un comando y su propia biblioteca de modelos.",
          "[Reseña de Lemonade](/es/power-local-llm/lemonade-review) — un servidor local optimizado para AMD.",
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor detrás de llama-server.",
          "[Ejecución y servicio de LLM locales comparados](/es/power-local-llm/local-llm-run-serve-compared) — la comparativa de la categoría de entornos de ejecución y servidores."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Análise do llamactl: painel web para llama.cpp, MLX e vLLM",
    "seoTitle": "Antes de instalar o llamactl: escuta em todas as redes",
    "intro": "O llamactl é um servidor com licença MIT e painel web que inicia, para e encaminha requisições para servidores de modelos llama.cpp, MLX e vLLM nas suas próprias máquinas. Esta análise reflete o README, a documentação e a versão v0.23.1 de 26 de novembro de 2026, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o llamactl.",
    "metaDescription": "O llamactl escuta em todas as interfaces por padrão, e o acesso de gerenciamento equivale ao acesso ao host. O que checar antes, arquivos e alternativas.",
    "twitterDescription": "O llamactl escuta em todas as interfaces por padrão, e o acesso de gerenciamento equivale ao acesso ao host. O que checar antes, arquivos e alternativas.",
    "audience": "Pessoas que rodam servidores de modelos locais e querem saber o que o llamactl exige, como se instala, o que suas configurações padrão expõem e quais afirmações as fontes deixam em aberto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise llamactl",
    "targetKeywords": [
      "análise llamactl",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "gerenciar instâncias llama.cpp",
      "painel web llama.cpp",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**O llamactl (versão 0.23.1, lançada em 26 de novembro de 2026) é um servidor gratuito com licença MIT que gerencia instâncias de llama.cpp, MLX e vLLM e encaminha a elas requisições compatíveis com a OpenAI.** O que esta análise diz sobre o llamactl vem da documentação do próprio projeto; a PromptQuorum não instalou nem testou o llamactl.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o llamactl precisa além dele mesmo?",
        "answer": "Um backend que ele possa iniciar: o llama-server do llama.cpp, o MLX-LM em um Mac com Apple Silicon ou o vLLM, instalado ou executado via Docker. O llamactl em si é um único programa que você baixa e executa.",
        "bullets": [
          "Um painel web na porta 8080 cria, inicia e para instâncias de modelos.",
          "Requisições compatíveis com a OpenAI são encaminhadas a uma instância pelo nome.",
          "Ele pode baixar modelos GGUF e Safetensors do Hugging Face.",
          "As instâncias podem rodar em hosts remotos e ser gerenciadas em um só painel."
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
        "label": "Antes de instalar o llamactl",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o llamactl?",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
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
        "label": "Veredicto",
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
            "text": "O llamactl é um servidor com licença MIT e painel web que gerencia servidores de modelos llama.cpp, MLX e vLLM e encaminha requisições a eles."
          },
          {
            "type": "plain-terms",
            "text": "Você executa um programa, abre o painel, cria uma instância para cada modelo e aponta qualquer cliente compatível com a OpenAI para o llamactl em vez de para cada backend."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente, 0.23.1, é de 26 de novembro de 2026, dentro dos últimos três meses, então nenhum aviso de projeto parado se aplica.",
          "Licença: MIT, segundo o README.",
          "Custo: gratuito; nenhum plano pago está listado.",
          "Backend: não incluído; você instala o llama.cpp, o MLX-LM ou o vLLM por conta própria, ou os executa via Docker.",
          "Autoria: publicado na conta pessoal do GitHub lordmathis; nenhuma empresa é citada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem mediu o llamactl. As afirmações abaixo são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o llamactl",
        "content": "**O servidor do llamactl escuta em todas as interfaces de rede por padrão, e quem tem uma chave de gerenciamento pode executar comandos no host; por isso, leia as configurações de acesso antes da primeira inicialização.**",
        "items": [
          "O que a instalação rápida não mostra: segundo o [guia de configuração](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md), o host padrão documentado é 0.0.0.0 e as origens CORS permitidas são *; a autenticação vem ativada por padrão tanto para o gerenciamento quanto para a inferência.",
          "Limite conhecido: há arquivos de versão apenas para Windows x64, Linux x64 e arm64 e macOS com Apple Silicon, e o backend MLX só funciona em Macs com Apple Silicon. Os arquivos Docker miram CUDA e exigem ajustes para outro hardware, segundo o [guia de instalação](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "Cuidado: o [guia de autenticação](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) diz que o acesso de gerenciamento é acesso de administrador do host, pois ele pode definir comandos, argumentos, variáveis de ambiente, contêineres e downloads de modelos. A chave de gerenciamento gerada muda a cada reinicialização e é impressa no terminal, onde logs podem guardá-la.",
          "Alternativas: [llama-swap](/pt/power-local-llm/llama-swap-review), [Ollama](/pt/power-local-llm/ollama-review) ou [Lemonade](/pt/power-local-llm/lemonade-review).",
          "O que esta página acrescenta: os limites por plataforma e os fatos de acesso em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o llamactl."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "O que é o llamactl?",
        "content": [
          "**O llamactl é um servidor com painel web que inicia, para e encaminha requisições a servidores de modelos llama.cpp, MLX e vLLM.** O README o descreve como “Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard”; ele é publicado pelo usuário do GitHub lordmathis sob a licença MIT.",
          "Segundo o README, ele pode servir vários modelos a partir de uma instância do llama.cpp no modo roteador, parar instâncias ociosas após um tempo limite, remover a instância usada há mais tempo, limitar instâncias por grupo e executar backends em contêineres Docker. A documentação está em [llamactl.org](https://llamactl.org) e o código em [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O llamactl é baixado na página Releases do GitHub, um arquivo por sistema, ou compilado a partir do código-fonte ou executado via Docker.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "Windows (x64)",
            "Download": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "Sistema": "Linux (x86-64)",
            "Download": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "Sistema": "Linux (arm64)",
            "Download": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "Sistema": "Mac, Apple Silicon",
            "Download": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "Sistema": "Docker ou código-fonte",
            "Download": "[Guia de instalação](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "Sistema": "Site",
            "Download": "[llamactl.org](https://llamactl.org)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "Um backend precisa ser instalado antes (veja O que você precisa). A documentação não lista nenhuma página de política de privacidade."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**O llamactl não tem uma lista de hardware própria; as exigências vêm do backend e do modelo que você executa.**"
        ],
        "columns": [
          "Item",
          "Segundo a documentação"
        ],
        "rows": [
          {
            "Item": "Backend llama.cpp",
            "Segundo a documentação": "llama-server instalado com Homebrew ou Winget, compilado do código-fonte ou executado via Docker"
          },
          {
            "Item": "Backend MLX",
            "Segundo a documentação": "MLX-LM; somente macOS com Apple Silicon"
          },
          {
            "Item": "Backend vLLM",
            "Segundo a documentação": "vLLM instalado com pip, GPU necessária segundo o README, ou executado via Docker"
          },
          {
            "Item": "Compilar do código-fonte",
            "Segundo a documentação": "Go 1.24 ou superior e Node.js 22 ou superior"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do README ou da documentação; nenhum foi testado.**"
        ],
        "items": [
          "**Gerenciamento de instâncias.** Um painel para criar, iniciar e parar instâncias e ler seus logs, com reinicializações automáticas, tempos limite de ociosidade e remoção da instância usada há mais tempo.",
          "**Um só endpoint.** Requisições compatíveis com a OpenAI vão ao llamactl na porta 8080 e são encaminhadas às instâncias pelo nome; mensagens da Anthropic são aceitas conforme o backend.",
          "**Download de modelos.** Modelos GGUF e Safetensors podem ser baixados do Hugging Face, inclusive de repositórios privados, com downloads retomáveis.",
          "**Modo roteador.** Uma instância do llama.cpp pode carregar e descarregar vários modelos sob demanda.",
          "**Nós remotos e SSO.** As instâncias podem rodar em hosts remotos, e o login OpenID Connect no painel é opcional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**A documentação descreve o llamactl como um proxy na frente dos seus próprios backends; a PromptQuorum não encontrou menção a telemetria nem a conta nas páginas lidas.** Os downloads de modelos vão ao Hugging Face quando você os pede, e as requisições de inferência vão ao backend da sua máquina ou aos nós remotos que você configurar.",
          "Dois tipos de chave controlam o acesso: chaves de gerenciamento para o painel e a API de gerenciamento, e chaves de inferência criadas no painel. A autenticação é exigida para ambos por padrão, e a saída de inicialização imprime uma chave de gerenciamento gerada que muda ao reiniciar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do projeto. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** O projeto não publica benchmarks; ambas dependem do backend e do modelo.",
          "**Segurança.** Nenhuma auditoria de segurança foi encontrada, e vale o próprio aviso da documentação sobre o acesso de gerenciamento.",
          "**Arquivos de versão.** A PromptQuorum não executou nenhum dos downloads em nenhum sistema.",
          "**Suporte.** O repositório mostrava uma issue aberta em 25 de dezembro de 2026, sobre suporte a Docker-out-of-Docker; não se sabe a rapidez das respostas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[llama-swap](/pt/power-local-llm/llama-swap-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Proxy que troca servidores de modelos sob demanda; configurado em um arquivo YAML"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Runtime e biblioteca de modelos próprios; sem backend separado para instalar"
          },
          {
            "App": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Servidor local otimizado para AMD com API compatível com a OpenAI"
          },
          {
            "App": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "O motor cujo llama-server o llamactl inicia"
          }
        ],
        "note": "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O llamactl roda modelos sem llama.cpp, MLX-LM ou vLLM?",
            "a": "A documentação cita esses três backends e backends personalizados para outros servidores compatíveis com a OpenAI. Nenhum motor embutido é listado, então um backend precisa ser instalado ou executado via Docker."
          },
          {
            "q": "Como faço login pela primeira vez?",
            "a": "Segundo o [guia de início rápido](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md), inicie o llamactl, copie a chave de gerenciamento gerada do terminal e digite-a no painel em http://localhost:8080. Defina chaves de gerenciamento explícitas na configuração para manter uma após reiniciar."
          },
          {
            "q": "O llamactl funciona em um Mac com Intel?",
            "a": "A versão lista um arquivo de macOS apenas para Apple Silicon. A documentação cita a compilação a partir do código-fonte como outro caminho; a PromptQuorum não a testou."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O llamactl é uma forma recente e gratuita de gerenciar vários servidores llama.cpp, MLX e vLLM atrás de um único endpoint compatível com a OpenAI e um painel web, com a autenticação ativada por padrão. Em contrapartida, não instala nenhum backend, escuta em todas as interfaces por padrão, trata o acesso de gerenciamento como acesso ao host, e nada do seu comportamento foi testado aqui. Serve a quem já roda servidores de modelos locais e quer um só lugar para iniciá-los, pará-los e encaminhá-los; quem prefere uma única instalação com motor embutido pode achar mais simples uma ferramenta completa como o Ollama."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, recursos, instalação, padrões e licença MIT, consultados em 25 de dezembro de 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — data da versão e lista de arquivos.",
          "[Guia de autenticação](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [início rápido](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — chaves, acesso e primeira inicialização.",
          "[Guia de instalação](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [gerenciamento de modelos](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [configuração](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — backends, requisitos, downloads de modelos e padrões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do llama-swap](/pt/power-local-llm/llama-swap-review) — um proxy que troca servidores de modelos locais sob demanda.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime com instalação em um comando e biblioteca de modelos própria.",
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review) — um servidor local otimizado para AMD.",
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor por trás do llama-server.",
          "[Runtimes e servidores de LLM locais comparados](/pt/power-local-llm/local-llm-run-serve-compared) — a comparação da categoria de runtimes e servidores."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "llamactlレビュー：llama.cpp・MLX・vLLM向けWebダッシュボード",
    "seoTitle": "llamactl導入前の確認：全インターフェースで待ち受け",
    "intro": "llamactlは、llama.cpp・MLX・vLLMのモデルサーバーを自分のマシン上で起動・停止し、リクエストを振り分ける、MITライセンスのWebダッシュボード付きサーバーです。このレビューは、README、ドキュメント、2026年11月26日のv0.23.1リリースを2026年12月25日に確認した内容に基づきます。PromptQuorumはllamactlをインストールもテストもしていません。",
    "metaDescription": "llamactlは既定で全インターフェースで待ち受け、管理アクセスはホストへのアクセスと同じです。導入前の確認点、ファイル、代替ツールを紹介します。",
    "twitterDescription": "llamactlは既定で全インターフェースで待ち受け、管理アクセスはホストへのアクセスと同じです。導入前の確認点と代替ツール。",
    "audience": "ローカルのモデルサーバーを運用していて、llamactlに必要なもの、導入方法、既定設定が何を公開するか、情報源が未確認のままにしている点を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamactl レビュー",
    "targetKeywords": [
      "llamactl レビュー",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "llama.cpp インスタンス管理",
      "llama.cpp Webダッシュボード",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl（バージョン0.23.1、2026年11月26日公開）は、llama.cpp・MLX・vLLMのインスタンスを管理し、OpenAI互換のリクエストを振り分ける、無料のMITライセンスのサーバーです。** このレビューのllamactlに関する記述はプロジェクト自身のドキュメントに基づいており、PromptQuorumはインストールもテストもしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "llamactl本体のほかに何が必要ですか？",
        "answer": "起動できるバックエンドが必要です。llama.cppのllama-server、Apple Silicon搭載MacのMLX-LM、またはvLLMのいずれかを、インストールするかDockerで実行します。llamactl自体はダウンロードして実行する単一のプログラムです。",
        "bullets": [
          "ポート8080のWebダッシュボードでモデルのインスタンスを作成・起動・停止します。",
          "OpenAI互換のリクエストは名前でインスタンスに振り分けられます。",
          "Hugging FaceからGGUFとSafetensorsのモデルをダウンロードできます。",
          "インスタンスはリモートホストでも動かせ、1つのダッシュボードで管理できます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "llamactlをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "llamactlとは",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "プライバシーとネットワーク利用",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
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
        "label": "総評",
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
            "text": "llamactlは、llama.cpp・MLX・vLLMのモデルサーバーを管理し、リクエストを振り分ける、MITライセンスのWebダッシュボード付きサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "プログラムを1つ起動してダッシュボードを開き、モデルごとにインスタンスを作成し、OpenAI互換のクライアントを各バックエンドではなくllamactlに向けます。"
          }
        ],
        "items": [
          "メンテナンス：最新リリースの0.23.1は2026年11月26日付で、直近3か月以内のため、放置プロジェクトの警告は付きません。",
          "ライセンス：READMEによるとMIT。",
          "費用：無料。有料プランの記載はありません。",
          "バックエンド：同梱されていません。llama.cpp、MLX-LM、vLLMは自分でインストールするか、Dockerで実行します。",
          "作者：個人のGitHubアカウントlordmathisで公開されており、企業名は示されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはllamactlをインストール、テスト、ベンチマークしていません。以下の記述はプロジェクト側の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llamactlをインストールする前に",
        "content": "**llamactlのサーバーは既定ですべてのネットワークインターフェースで待ち受け、管理キーを持つ人はホスト上でコマンドを実行できるため、最初の起動前にアクセス設定を確認してください。**",
        "items": [
          "かんたん導入では分からないこと：[設定ガイド](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md)によると、文書化された既定のホストは0.0.0.0、許可されるCORSオリジンは*で、認証は管理用・推論用ともに既定で有効です。",
          "既知の制限：リリースファイルはWindows x64、Linux x64とarm64、Apple Silicon搭載Macのみで、MLXバックエンドもApple Silicon搭載Macでしか動きません。DockerファイルはCUDA向けで、他のハードウェアでは変更が必要です（[インストールガイド](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)より）。",
          "注意点：[認証ガイド](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md)は、管理アクセスがコマンド、引数、環境変数、コンテナ、モデルのダウンロードを設定できるため、ホスト管理者のアクセスに相当すると述べています。自動生成の管理キーは再起動のたびに変わり、ターミナルに表示されるため、ログに残る場合があります。",
          "代替候補：[llama-swap](/ja/power-local-llm/llama-swap-review)、[Ollama](/ja/power-local-llm/ollama-review)、[Lemonade](/ja/power-local-llm/lemonade-review)。",
          "このページで分かること：プラットフォームごとの制限とアクセスに関する事実をまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはllamactlをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "llamactlとは",
        "content": [
          "**llamactlは、llama.cpp・MLX・vLLMのモデルサーバーを起動・停止し、リクエストを振り分ける、Webダッシュボード付きのサーバーです。** READMEは「Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard」と説明しており、GitHubユーザーlordmathisがMITライセンスで公開しています。",
          "READMEによると、ルーターモードで1つのllama.cppインスタンスから複数のモデルを提供し、アイドル状態のインスタンスをタイムアウトで停止し、最も長く使われていないインスタンスを退避し、グループごとにインスタンス数を制限し、バックエンドをDockerコンテナで実行できます。ドキュメントは[llamactl.org](https://llamactl.org)、コードは[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**llamactlはGitHubのReleasesページからシステムごとのアーカイブをダウンロードするか、ソースからビルドするか、Dockerで実行します。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "Windows (x64)",
            "ダウンロード": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "システム": "Linux (x86-64)",
            "ダウンロード": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "システム": "Linux (arm64)",
            "ダウンロード": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "システム": "Mac、Apple Silicon",
            "ダウンロード": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "システム": "Dockerまたはソース",
            "ダウンロード": "[インストールガイド](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "システム": "ウェブサイト",
            "ダウンロード": "[llamactl.org](https://llamactl.org)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "先にバックエンドをインストールする必要があります（「必要な環境」を参照）。ドキュメントにプライバシーポリシーのページは載っていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**llamactl自体にハードウェア要件の一覧はなく、必要条件は動かすバックエンドとモデルで決まります。**"
        ],
        "columns": [
          "項目",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "項目": "llama.cppバックエンド",
            "ドキュメントの記載": "HomebrewまたはWingetで入れたllama-server、ソースからのビルド、またはDocker"
          },
          {
            "項目": "MLXバックエンド",
            "ドキュメントの記載": "MLX-LM。Apple Silicon搭載のmacOSのみ"
          },
          {
            "項目": "vLLMバックエンド",
            "ドキュメントの記載": "pipで入れたvLLM（READMEではGPUが必要）、またはDocker"
          },
          {
            "項目": "ソースからビルド",
            "ドキュメントの記載": "Go 1.24以降とNode.js 22以降"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてREADMEまたはドキュメントの記載で、テストはしていません。**"
        ],
        "items": [
          "**インスタンス管理。** インスタンスの作成・起動・停止とログの閲覧ができるダッシュボードで、自動再起動、アイドルタイムアウト、最も長く使われていないインスタンスの退避に対応します。",
          "**単一のエンドポイント。** OpenAI互換のリクエストはポート8080のllamactlに送られ、名前でインスタンスに振り分けられます。Anthropicのメッセージはバックエンドによって対応します。",
          "**モデルのダウンロード。** Hugging FaceからGGUFとSafetensorsのモデルを、非公開リポジトリも含め、再開可能な形でダウンロードできます。",
          "**ルーターモード。** 1つのllama.cppインスタンスが複数のモデルを必要に応じて読み込み・解放できます。",
          "**リモートノードとSSO。** インスタンスはリモートホストでも動かせ、ダッシュボードへのOpenID Connectログインは任意です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**ドキュメントはllamactlを自分のバックエンドの前に置くプロキシと説明しており、PromptQuorumが読んだページにテレメトリやアカウントの記載は見つかりませんでした。** モデルのダウンロードは依頼したときにHugging Faceへ、推論リクエストは自分のマシンのバックエンドまたは設定したリモートノードへ送られます。",
          "アクセスは2種類のキーで制御されます。ダッシュボードと管理APIの管理キー、そしてダッシュボードで作成する推論キーです。どちらも既定で認証が必須で、起動時の出力には再起動で変わる管理キーが表示されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト側の説明です。PromptQuorumはネットワーク通信もソースコードも検査していません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度と品質。** プロジェクトはベンチマークを公開しておらず、どちらもバックエンドとモデルに依存します。",
          "**セキュリティ。** セキュリティ監査は見つからず、管理アクセスに関するドキュメント自身の警告がそのまま当てはまります。",
          "**リリースファイル。** PromptQuorumはどのシステムでもダウンロードしたファイルを実行していません。",
          "**サポート。** 2026年12月25日時点でリポジトリにはDocker-out-of-Docker対応に関する未解決のIssueが1件あり、返信の早さは不明です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[llama-swap](/ja/power-local-llm/llama-swap-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "モデルサーバーを必要に応じて入れ替えるプロキシ。設定はYAMLファイル"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "独自のランタイムとモデルライブラリを持ち、別のバックエンド導入は不要"
          },
          {
            "アプリ": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応プラットフォーム": "Windows、Linux、macOS",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "AMD向けに最適化された、OpenAI互換APIのローカルサーバー"
          },
          {
            "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "llamactlが起動するllama-serverのエンジン"
          }
        ],
        "note": "競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "llama.cpp、MLX-LM、vLLMなしでモデルを動かせますか？",
            "a": "ドキュメントはこの3つのバックエンドと、他のOpenAI互換サーバー向けのカスタムバックエンドを挙げています。内蔵エンジンの記載はなく、バックエンドをインストールするかDockerで実行する必要があります。"
          },
          {
            "q": "初回のログインはどうしますか？",
            "a": "[クイックスタートガイド](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md)によると、llamactlを起動し、ターミナルに表示された管理キーをコピーして http://localhost:8080 のダッシュボードに入力します。再起動後も同じキーを使うには、設定で管理キーを明示してください。"
          },
          {
            "q": "Intel Macで動きますか？",
            "a": "リリースにはApple Silicon向けのmacOSファイルしか載っていません。ドキュメントは別の方法としてソースからのビルドを挙げていますが、PromptQuorumは試していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "llamactlは、複数のllama.cpp・MLX・vLLMサーバーを、OpenAI互換の単一エンドポイントとWebダッシュボードの背後で管理できる、新しい無料の手段で、認証は既定で有効です。一方で、バックエンド自体は導入されず、既定で全インターフェースを待ち受け、管理アクセスをホストアクセスとして扱い、挙動はここではテストしていません。すでにローカルのモデルサーバーを運用していて、起動・停止・振り分けを1か所で行いたい人に向いています。バックエンド内蔵の1回のインストールを好む人には、Ollamaのようなオールインワンのツールのほうが簡単かもしれません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README、機能、インストール、既定値、MITライセンス（2026年12月25日確認）。",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — リリース日とファイル一覧。",
          "[認証ガイド](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [クイックスタート](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — キー、アクセス、初回起動。",
          "[インストールガイド](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [モデル管理](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [設定](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — バックエンド、要件、モデルのダウンロード、既定値。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama-swapレビュー](/ja/power-local-llm/llama-swap-review) — ローカルのモデルサーバーを必要に応じて入れ替えるプロキシ。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 1コマンドで導入でき、独自のモデルライブラリを持つランタイム。",
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review) — AMD向けに最適化されたローカルサーバー。",
          "[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained) — llama-serverの土台となるエンジン。",
          "[ローカルLLMの実行・サーブ環境比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムとサーバーのカテゴリ比較。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "llamactl 评测：llama.cpp、MLX 和 vLLM 的网页仪表盘",
    "seoTitle": "安装 llamactl 前须知：默认监听所有网络接口",
    "intro": "llamactl 是一个采用 MIT 许可证、带网页仪表盘的服务器，可在你自己的机器上启动、停止 llama.cpp、MLX 和 vLLM 模型服务器，并向它们转发请求。本评测依据项目的 README、文档和 2026 年 11 月 26 日的 v0.23.1 版本，于 2026 年 12 月 25 日核对；PromptQuorum 没有安装或测试过 llamactl。",
    "metaDescription": "llamactl 默认监听所有网络接口，管理权限等同于主机权限。安装前要核对什么、各系统的下载文件、可选的替代方案，以及项目来源未能证实的内容。",
    "twitterDescription": "llamactl 默认监听所有网络接口，管理权限等同于主机权限。安装前要核对什么、安装文件和替代方案。",
    "audience": "运行本地模型服务器、想了解 llamactl 需要什么、如何安装、默认设置会暴露什么，以及哪些说法来源未能证实的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamactl 评测",
    "targetKeywords": [
      "llamactl 评测",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "管理 llama.cpp 实例",
      "llama.cpp 网页仪表盘",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl（版本 0.23.1，2026 年 11 月 26 日发布）是一个免费、采用 MIT 许可证的服务器，用于管理 llama.cpp、MLX 和 vLLM 实例，并向它们转发兼容 OpenAI 的请求。** 本评测中关于 llamactl 的说法来自项目自己的文档；PromptQuorum 没有安装或测试过它。",
    "quickAnswerTop": {
      "zh": {
        "question": "除了 llamactl 本身，还需要什么？",
        "answer": "需要一个它能启动的后端：llama.cpp 的 llama-server、Apple Silicon Mac 上的 MLX-LM，或 vLLM，可以安装也可以通过 Docker 运行。llamactl 本身是一个下载后即可运行的单一程序。",
        "bullets": [
          "8080 端口的网页仪表盘可创建、启动和停止模型实例。",
          "兼容 OpenAI 的请求按名称转发到对应实例。",
          "可从 Hugging Face 下载 GGUF 和 Safetensors 模型。",
          "实例可运行在远程主机上，并在同一个仪表盘中管理。"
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
        "label": "安装 llamactl 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "llamactl 是什么？",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "隐私与网络使用",
        "anchor": "privacy"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "llamactl 是一个采用 MIT 许可证、带网页仪表盘的服务器，用于管理 llama.cpp、MLX 和 vLLM 模型服务器并向它们转发请求。"
          },
          {
            "type": "plain-terms",
            "text": "你运行一个程序，打开仪表盘，为每个模型创建一个实例，然后让任何兼容 OpenAI 的客户端连接 llamactl，而不是各个后端。"
          }
        ],
        "items": [
          "维护情况：最新版本 0.23.1 发布于 2026 年 11 月 26 日，在最近三个月内，因此不适用“项目停更”警告。",
          "许可证：根据 README 为 MIT。",
          "费用：免费；未列出付费方案。",
          "后端：不包含；llama.cpp、MLX-LM 或 vLLM 需自行安装，或通过 Docker 运行。",
          "作者：以个人 GitHub 账号 lordmathis 发布；未提及公司。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或评测过 llamactl。以下说法均来自项目自身。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 llamactl 之前",
        "content": "**llamactl 的服务器默认监听所有网络接口，持有管理密钥的人可以在主机上运行命令，因此首次启动前请先阅读访问设置。**",
        "items": [
          "快速安装看不出来的是：根据[配置指南](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md)，文档记载的默认主机是 0.0.0.0，允许的 CORS 来源为 *；管理请求和推理请求默认都需要认证。",
          "已知限制：发布文件只有 Windows x64、Linux x64 和 arm64 以及 Apple Silicon 的 macOS，MLX 后端也只能在 Apple Silicon Mac 上运行。根据[安装指南](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)，Docker 文件面向 CUDA，换用其他硬件需要修改。",
          "需要谨慎：[认证指南](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md)指出，管理权限等同于主机管理员权限，因为它可以设置命令、参数、环境变量、容器和模型下载。自动生成的管理密钥每次重启都会变化，并打印在终端中，日志可能会保存它。",
          "替代方案：[llama-swap](/zh/power-local-llm/llama-swap-review)、[Ollama](/zh/power-local-llm/ollama-review)或 [Lemonade](/zh/power-local-llm/lemonade-review)。",
          "本页补充的内容：各平台的限制和访问相关事实，集中在一处。"
        ],
        "note": "2026 年 12 月 25 日阅读；PromptQuorum 没有安装或测试过 llamactl。"
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "llamactl 是什么？",
        "content": [
          "**llamactl 是一个带网页仪表盘的服务器，用于启动、停止 llama.cpp、MLX 和 vLLM 模型服务器并向它们转发请求。** README 将其描述为“Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard”；由 GitHub 用户 lordmathis 以 MIT 许可证发布。",
          "根据 README，它可以在路由模式下用一个 llama.cpp 实例提供多个模型，空闲超时后停止实例，淘汰最久未使用的实例，按组限制实例数量，并在 Docker 容器中运行后端。文档在 [llamactl.org](https://llamactl.org)，代码在 [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**llamactl 从 GitHub Releases 页面按系统下载压缩包，也可以从源码构建或通过 Docker 运行。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "Windows (x64)",
            "下载": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "系统": "Linux (x86-64)",
            "下载": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "系统": "Linux (arm64)",
            "下载": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "系统": "Mac，Apple Silicon",
            "下载": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "系统": "Docker 或源码",
            "下载": "[安装指南](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "系统": "官方网站",
            "下载": "[llamactl.org](https://llamactl.org)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "需要先安装后端（见“配置要求”）。文档中未列出隐私政策页面。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**llamactl 本身没有硬件清单；要求取决于你运行的后端和模型。**"
        ],
        "columns": [
          "项目",
          "文档说明"
        ],
        "rows": [
          {
            "项目": "llama.cpp 后端",
            "文档说明": "用 Homebrew 或 Winget 安装的 llama-server，从源码构建，或通过 Docker 运行"
          },
          {
            "项目": "MLX 后端",
            "文档说明": "MLX-LM；仅限 Apple Silicon 的 macOS"
          },
          {
            "项目": "vLLM 后端",
            "文档说明": "用 pip 安装的 vLLM，README 称需要 GPU，或通过 Docker 运行"
          },
          {
            "项目": "从源码构建",
            "文档说明": "Go 1.24 或更高版本，以及 Node.js 22 或更高版本"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自 README 或文档；均未经测试。**"
        ],
        "items": [
          "**实例管理。** 用仪表盘创建、启动、停止实例并查看日志，支持自动重启、空闲超时和淘汰最久未使用的实例。",
          "**统一入口。** 兼容 OpenAI 的请求发送到 8080 端口的 llamactl，并按名称转发到实例；Anthropic 消息是否支持取决于后端。",
          "**模型下载。** 可从 Hugging Face 下载 GGUF 和 Safetensors 模型，包括私有仓库，并支持断点续传。",
          "**路由模式。** 一个 llama.cpp 实例可按需加载和卸载多个模型。",
          "**远程节点与 SSO。** 实例可运行在远程主机上，仪表盘的 OpenID Connect 登录是可选的。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**文档将 llamactl 描述为放在你自己后端前面的代理；在 PromptQuorum 读过的页面中，没有找到关于遥测或账号的说明。** 模型下载在你请求时发往 Hugging Face，推理请求则发往你本机的后端或你配置的远程节点。",
          "访问由两类密钥控制：用于仪表盘和管理 API 的管理密钥，以及在仪表盘中创建的推理密钥。两者默认都要求认证，启动输出会打印一个重启后会变化的管理密钥。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是项目方的说明。PromptQuorum 没有检查网络流量或源代码。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**速度与质量。** 项目没有发布基准测试；两者都取决于后端和模型。",
          "**安全性。** 没有找到安全审计，文档自身关于管理权限的警告同样适用。",
          "**发布文件。** PromptQuorum 没有在任何系统上运行过这些下载文件。",
          "**支持。** 2026 年 12 月 25 日仓库显示有一个未解决的问题，涉及对 Docker-out-of-Docker 的支持；回复速度未知。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[llama-swap](/zh/power-local-llm/llama-swap-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "按需切换模型服务器的代理；在 YAML 文件中配置"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自带运行时和模型库；无需另装后端"
          },
          {
            "应用": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows、Linux、macOS",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "针对 AMD 优化、提供兼容 OpenAI API 的本地服务器"
          },
          {
            "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "llamactl 所启动的 llama-server 背后的引擎"
          }
        ],
        "note": "竞品信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有 llama.cpp、MLX-LM 或 vLLM，llamactl 能运行模型吗？",
            "a": "文档列出这三个后端，以及用于其他兼容 OpenAI 服务器的自定义后端。未列出内置引擎，因此必须安装后端或通过 Docker 运行。"
          },
          {
            "q": "第一次怎么登录？",
            "a": "根据[快速入门指南](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md)，启动 llamactl，从终端复制生成的管理密钥，输入到 http://localhost:8080 的仪表盘中。若想在重启后保留密钥，请在配置中设置明确的管理密钥。"
          },
          {
            "q": "llamactl 能在 Intel Mac 上运行吗？",
            "a": "发布页只列出 Apple Silicon 的 macOS 文件。文档提到从源码构建是另一条途径，PromptQuorum 没有尝试过。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "llamactl 是一种较新的免费方式，可在一个兼容 OpenAI 的统一入口和网页仪表盘之后管理多个 llama.cpp、MLX 和 vLLM 服务器，且默认启用认证。另一方面，它不安装任何后端，默认监听所有接口，把管理权限等同于主机权限，其行为也没有在这里测试过。它适合已经在运行本地模型服务器、希望在一处启动、停止和转发的人；更喜欢一次安装、内置引擎的人，可能会觉得 Ollama 这类一体化工具更简单。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README、功能、安装、默认值和 MIT 许可证，2026 年 12 月 25 日核对。",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — 发布日期和文件列表。",
          "[认证指南](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [快速入门](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — 密钥、访问和首次启动。",
          "[安装指南](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [模型管理](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [配置](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — 后端、要求、模型下载和默认值。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama-swap 评测](/zh/power-local-llm/llama-swap-review) — 按需切换本地模型服务器的代理。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 一条命令即可安装、自带模型库的运行时。",
          "[Lemonade 评测](/zh/power-local-llm/lemonade-review) — 针对 AMD 优化的本地服务器。",
          "[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained) — llama-server 背后的引擎。",
          "[本地 LLM 运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行时与服务器的分类对比。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة llamactl: لوحة ويب لـ llama.cpp وMLX وvLLM",
    "seoTitle": "قبل تثبيت llamactl: يستمع على جميع واجهات الشبكة في جهازك",
    "intro": "llamactl خادم برخصة MIT ولوحة ويب، يشغّل خوادم نماذج llama.cpp وMLX وvLLM على أجهزتك ويوقفها ويوجّه الطلبات إليها. تعتمد هذه المراجعة على ملف README والتوثيق وإصدار v0.23.1 الصادر في 26 نوفمبر 2026، وقد راجعناها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة llamactl ولم تختبرها.",
    "metaDescription": "يستمع llamactl افتراضيًا على كل الواجهات، وصلاحية الإدارة تعادل صلاحية المضيف. ما يجب فحصه قبل التثبيت وملفات التنزيل والبدائل.",
    "twitterDescription": "يستمع llamactl افتراضيًا على كل الواجهات، وصلاحية الإدارة تعادل صلاحية المضيف. ما يجب فحصه قبل التثبيت وملفات التنزيل والبدائل.",
    "audience": "من يشغّلون خوادم نماذج محلية ويريدون معرفة ما يحتاجه llamactl وكيف يُثبَّت وما الذي تكشفه إعداداته الافتراضية وما تتركه المصادر دون تأكيد.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llamactl",
    "targetKeywords": [
      "مراجعة llamactl",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "إدارة نسخ llama.cpp",
      "لوحة ويب llama.cpp",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl (الإصدار 0.23.1 الصادر في 26 نوفمبر 2026) خادم مجاني برخصة MIT يدير نسخ llama.cpp وMLX وvLLM ويوجّه إليها طلبات متوافقة مع OpenAI.** العبارات المتعلقة بـ llamactl في هذه المراجعة مصدرها توثيق المشروع نفسه؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يحتاج llamactl إلى جانب نفسه؟",
        "answer": "يحتاج إلى واجهة خلفية يستطيع تشغيلها: llama-server من llama.cpp، أو MLX-LM على جهاز Mac بمعالج Apple Silicon، أو vLLM، مثبّتة أو مشغّلة عبر Docker. أما llamactl نفسه فبرنامج واحد تنزّله وتشغّله.",
        "bullets": [
          "لوحة ويب على المنفذ 8080 تنشئ نسخ النماذج وتشغّلها وتوقفها.",
          "تُوجَّه الطلبات المتوافقة مع OpenAI إلى النسخة المناسبة بحسب اسمها.",
          "يمكنه تنزيل نماذج GGUF وSafetensors من Hugging Face.",
          "يمكن تشغيل النسخ على مضيفين بعيدين وإدارتها من لوحة واحدة."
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
        "label": "قبل أن تثبّت llamactl",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو llamactl؟",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الخصوصية واستخدام الشبكة",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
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
            "text": "llamactl خادم برخصة MIT ولوحة ويب يدير خوادم نماذج llama.cpp وMLX وvLLM ويوجّه الطلبات إليها."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل برنامجًا واحدًا وتفتح لوحته وتنشئ نسخة لكل نموذج، ثم توجّه أي عميل متوافق مع OpenAI إلى llamactl بدل كل واجهة خلفية."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار 0.23.1 مؤرخ في 26 نوفمبر 2026 ضمن آخر ثلاثة أشهر، فلا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: MIT بحسب README.",
          "التكلفة: مجاني؛ ولا توجد خطة مدفوعة مذكورة.",
          "الواجهة الخلفية: غير مضمّنة؛ تثبّت llama.cpp أو MLX-LM أو vLLM بنفسك أو تشغّلها عبر Docker.",
          "الجهة المطوِّرة: منشور تحت حساب GitHub الشخصي lordmathis؛ ولا تُذكر شركة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة llamactl ولم تختبرها ولم تقِس أداءها. العبارات التالية من المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل أن تثبّت llamactl",
        "content": "**يستمع خادم llamactl افتراضيًا على كل واجهات الشبكة، ومن يملك مفتاح إدارة يستطيع تشغيل أوامر على المضيف، لذا اقرأ إعدادات الوصول قبل أول تشغيل.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [دليل الإعداد](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) فإن المضيف الافتراضي الموثَّق هو 0.0.0.0 وأصول CORS المسموح بها هي *؛ والمصادقة مفعّلة افتراضيًا لطلبات الإدارة وطلبات الاستدلال.",
          "حد معروف: ملفات الإصدار متاحة فقط لـ Windows x64 وLinux x64 وarm64 وmacOS بمعالج Apple Silicon، وتعمل الواجهة الخلفية MLX على أجهزة Mac بمعالج Apple Silicon فقط. وملفات Docker موجّهة إلى CUDA وتحتاج تعديلًا لأي عتاد آخر، بحسب [دليل التثبيت](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md).",
          "احذر: يقول [دليل المصادقة](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) إن صلاحية الإدارة تعادل صلاحية مسؤول المضيف، لأنها تستطيع ضبط الأوامر والوسائط ومتغيرات البيئة والحاويات وتنزيلات النماذج. ويتغير مفتاح الإدارة المولَّد عند كل إعادة تشغيل ويُطبع في الطرفية، وقد تحتفظ به السجلات.",
          "بدائل: [llama-swap](/ar/power-local-llm/llama-swap-review) أو [Ollama](/ar/power-local-llm/ollama-review) أو [Lemonade](/ar/power-local-llm/lemonade-review).",
          "ما تضيفه هذه الصفحة: حدود المنصات وحقائق الوصول في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة llamactl ولم تختبرها."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "ما هو llamactl؟",
        "content": [
          "**llamactl خادم بلوحة ويب يشغّل خوادم نماذج llama.cpp وMLX وvLLM ويوقفها ويوجّه الطلبات إليها.** يصفه README بأنه «Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard»؛ وينشره مستخدم GitHub باسم lordmathis برخصة MIT.",
          "بحسب README يستطيع خدمة عدة نماذج من نسخة llama.cpp واحدة في وضع الموجِّه، وإيقاف النسخ الخاملة بعد مهلة، وإخلاء النسخة الأقل استخدامًا مؤخرًا، وتحديد عدد النسخ لكل مجموعة، وتشغيل الواجهات الخلفية داخل حاويات Docker. التوثيق في [llamactl.org](https://llamactl.org) والشيفرة في [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل llamactl من صفحة Releases على GitHub بأرشيف لكل نظام، أو يُبنى من المصدر أو يُشغَّل عبر Docker.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "Windows (x64)",
            "التنزيل": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "النظام": "Linux (x86-64)",
            "التنزيل": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "النظام": "Linux (arm64)",
            "التنزيل": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "النظام": "Mac وApple Silicon",
            "التنزيل": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "النظام": "Docker أو المصدر",
            "التنزيل": "[دليل التثبيت](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "النظام": "الموقع الإلكتروني",
            "التنزيل": "[llamactl.org](https://llamactl.org)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "يجب تثبيت واجهة خلفية أولًا (انظر «ما تحتاجه»). لا يذكر التوثيق صفحة سياسة خصوصية."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**ليس لدى llamactl قائمة عتاد خاصة به؛ فالمتطلبات تأتي من الواجهة الخلفية والنموذج الذي تشغّله.**"
        ],
        "columns": [
          "البند",
          "ما يقوله التوثيق"
        ],
        "rows": [
          {
            "البند": "واجهة llama.cpp الخلفية",
            "ما يقوله التوثيق": "llama-server مثبّت عبر Homebrew أو Winget، أو مبني من المصدر، أو مشغّل عبر Docker"
          },
          {
            "البند": "واجهة MLX الخلفية",
            "ما يقوله التوثيق": "MLX-LM؛ macOS بمعالج Apple Silicon فقط"
          },
          {
            "البند": "واجهة vLLM الخلفية",
            "ما يقوله التوثيق": "vLLM مثبّت عبر pip، وتشترط README وجود GPU، أو مشغّل عبر Docker"
          },
          {
            "البند": "البناء من المصدر",
            "ما يقوله التوثيق": "Go 1.24 أو أحدث وNode.js 22 أو أحدث"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مصدره README أو التوثيق؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**إدارة النسخ.** لوحة لإنشاء النسخ وتشغيلها وإيقافها وقراءة سجلاتها، مع إعادة تشغيل تلقائية ومهل خمول وإخلاء النسخة الأقل استخدامًا مؤخرًا.",
          "**نقطة وصول واحدة.** تُرسَل الطلبات المتوافقة مع OpenAI إلى llamactl على المنفذ 8080 وتُوجَّه إلى النسخ بحسب الاسم؛ ورسائل Anthropic مدعومة بحسب الواجهة الخلفية.",
          "**تنزيل النماذج.** يمكن تنزيل نماذج GGUF وSafetensors من Hugging Face، بما فيها المستودعات الخاصة، مع تنزيلات قابلة للاستئناف.",
          "**وضع الموجِّه.** يمكن لنسخة llama.cpp واحدة تحميل عدة نماذج وإلغاء تحميلها عند الطلب.",
          "**عُقد بعيدة وSSO.** يمكن تشغيل النسخ على مضيفين بعيدين، وتسجيل الدخول إلى اللوحة عبر OpenID Connect اختياري."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**يصف التوثيق llamactl بأنه وسيط أمام واجهاتك الخلفية؛ ولم تعثر PromptQuorum على ذكر للقياس عن بُعد أو لحساب في الصفحات التي قرأتها.** تذهب تنزيلات النماذج إلى Hugging Face عندما تطلبها، وتذهب طلبات الاستدلال إلى الواجهة الخلفية على جهازك أو إلى العُقد البعيدة التي تضبطها.",
          "يتحكم نوعان من المفاتيح في الوصول: مفاتيح إدارة للوحة وواجهة الإدارة البرمجية، ومفاتيح استدلال تُنشأ في اللوحة. المصادقة مطلوبة لكليهما افتراضيًا، ويطبع إخراج بدء التشغيل مفتاح إدارة مولَّدًا يتغير عند إعادة التشغيل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** لا ينشر المشروع قياسات أداء؛ وكلاهما يعتمد على الواجهة الخلفية والنموذج.",
          "**الأمان.** لم نعثر على تدقيق أمني، وينطبق تحذير التوثيق نفسه بشأن صلاحية الإدارة.",
          "**ملفات الإصدار.** لم تشغّل PromptQuorum أيًّا من ملفات التنزيل على أي نظام.",
          "**الدعم.** أظهر المستودع في 25 ديسمبر 2026 مشكلة مفتوحة واحدة بشأن دعم Docker-out-of-Docker؛ وسرعة الرد غير معروفة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[llama-swap](/ar/power-local-llm/llama-swap-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "وسيط يبدّل خوادم النماذج عند الطلب؛ يُضبط في ملف YAML"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "بيئة تشغيل ومكتبة نماذج خاصتان به؛ لا حاجة إلى واجهة خلفية منفصلة"
          },
          {
            "التطبيق": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows وLinux وmacOS",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "خادم محلي محسَّن لعتاد AMD بواجهة برمجية متوافقة مع OpenAI"
          },
          {
            "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "المحرك الذي يشغّل llamactl خادمه llama-server"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل llamactl النماذج دون llama.cpp أو MLX-LM أو vLLM؟",
            "a": "يذكر التوثيق هذه الواجهات الثلاث، إضافة إلى واجهات مخصصة لخوادم أخرى متوافقة مع OpenAI. ولا يذكر محركًا مدمجًا، لذا يجب تثبيت واجهة خلفية أو تشغيلها عبر Docker."
          },
          {
            "q": "كيف أسجّل الدخول أول مرة؟",
            "a": "بحسب [دليل البدء السريع](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) شغّل llamactl وانسخ مفتاح الإدارة المولَّد من الطرفية وأدخله في اللوحة على http://localhost:8080. اضبط مفاتيح إدارة صريحة في الإعدادات للاحتفاظ بأحدها بعد إعادة التشغيل."
          },
          {
            "q": "هل يعمل llamactl على جهاز Mac بمعالج Intel؟",
            "a": "يسرد الإصدار ملف macOS لمعالج Apple Silicon فقط. ويذكر التوثيق البناء من المصدر طريقًا آخر، ولم تجرّبه PromptQuorum."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "llamactl وسيلة حديثة ومجانية لإدارة عدة خوادم llama.cpp وMLX وvLLM خلف نقطة وصول واحدة متوافقة مع OpenAI ولوحة ويب، مع مصادقة مفعّلة افتراضيًا. في المقابل لا يثبّت أي واجهة خلفية، ويستمع افتراضيًا على كل الواجهات، ويعامل صلاحية الإدارة كصلاحية على المضيف، ولم يُختبر أي من سلوكه هنا. يناسب من يشغّلون بالفعل خوادم نماذج محلية ويريدون مكانًا واحدًا لتشغيلها وإيقافها وتوجيه الطلبات إليها؛ ومن يفضّل تثبيتًا واحدًا بمحرك مدمج قد يجد أداة شاملة مثل Ollama أبسط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README والميزات والتثبيت والقيم الافتراضية ورخصة MIT، روجعت في 25 ديسمبر 2026.",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — تاريخ الإصدار وقائمة الملفات.",
          "[دليل المصادقة](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [البدء السريع](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — المفاتيح والوصول وأول تشغيل.",
          "[دليل التثبيت](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [إدارة النماذج](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [الإعدادات](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — الواجهات الخلفية والمتطلبات وتنزيل النماذج والقيم الافتراضية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة llama-swap](/ar/power-local-llm/llama-swap-review) — وسيط يبدّل خوادم النماذج المحلية عند الطلب.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل بتثبيت بأمر واحد ومكتبة نماذج خاصة بها.",
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review) — خادم محلي محسَّن لعتاد AMD.",
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك الذي يقوم عليه llama-server.",
          "[مقارنة أدوات التشغيل والخدمة للنماذج المحلية](/ar/power-local-llm/local-llm-run-serve-compared) — مقارنة الفئة لبيئات التشغيل والخوادم."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "llamactl 리뷰: llama.cpp·MLX·vLLM용 웹 대시보드",
    "seoTitle": "llamactl 설치 전 확인: 모든 인터페이스에서 수신",
    "intro": "llamactl은 llama.cpp, MLX, vLLM 모델 서버를 내 컴퓨터에서 시작·중지하고 요청을 전달하는, MIT 라이선스의 웹 대시보드 서버입니다. 이 리뷰는 README, 문서, 2026년 11월 26일의 v0.23.1 릴리스를 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 llamactl을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "llamactl은 기본적으로 모든 인터페이스에서 수신하며 관리 접근은 호스트 접근과 같습니다. 설치 전 확인할 점, 파일, 대안을 정리했습니다.",
    "twitterDescription": "llamactl은 기본적으로 모든 인터페이스에서 수신하며 관리 접근은 호스트 접근과 같습니다. 설치 전 확인할 점과 대안.",
    "audience": "로컬 모델 서버를 운영하며 llamactl에 무엇이 필요한지, 어떻게 설치하는지, 기본 설정이 무엇을 노출하는지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamactl 리뷰",
    "targetKeywords": [
      "llamactl 리뷰",
      "llamactl llama.cpp",
      "llamactl vllm mlx",
      "llama.cpp 인스턴스 관리",
      "llama.cpp 웹 대시보드",
      "llamactl vs llama-swap"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU (CUDA Docker images)",
      "Apple Silicon (MLX backend)"
    ],
    "leadAnswerBlock": "**llamactl(버전 0.23.1, 2026년 11월 26일 공개)은 llama.cpp, MLX, vLLM 인스턴스를 관리하고 OpenAI 호환 요청을 전달하는 무료 MIT 라이선스 서버입니다.** 이 리뷰에서 llamactl에 관한 내용은 프로젝트 자체 문서에서 가져왔으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "llamactl 외에 무엇이 필요합니까?",
        "answer": "시작할 수 있는 백엔드가 필요합니다. llama.cpp의 llama-server, Apple Silicon Mac의 MLX-LM, 또는 vLLM을 설치하거나 Docker로 실행합니다. llamactl 자체는 내려받아 실행하는 단일 프로그램입니다.",
        "bullets": [
          "포트 8080의 웹 대시보드에서 모델 인스턴스를 만들고 시작하고 중지합니다.",
          "OpenAI 호환 요청은 이름에 따라 인스턴스로 전달됩니다.",
          "Hugging Face에서 GGUF와 Safetensors 모델을 내려받을 수 있습니다.",
          "인스턴스를 원격 호스트에서 실행하고 하나의 대시보드로 관리할 수 있습니다."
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
        "label": "llamactl 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "llamactl이란",
        "anchor": "what-is-llamactl"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "개인정보 보호와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "llamactl은 llama.cpp, MLX, vLLM 모델 서버를 관리하고 요청을 전달하는 MIT 라이선스의 웹 대시보드 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로그램 하나를 실행해 대시보드를 열고, 모델마다 인스턴스를 만든 뒤, 각 백엔드 대신 llamactl을 OpenAI 호환 클라이언트의 대상으로 지정합니다."
          }
        ],
        "items": [
          "유지보수: 최신 릴리스 0.23.1은 2026년 11월 26일자로 최근 3개월 이내이므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: README 기준 MIT.",
          "비용: 무료이며 유료 플랜은 없습니다.",
          "백엔드: 포함되어 있지 않으며 llama.cpp, MLX-LM, vLLM을 직접 설치하거나 Docker로 실행합니다.",
          "제작: 개인 GitHub 계정 lordmathis로 공개되었고 회사명은 나와 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 llamactl을 설치, 테스트, 벤치마크하지 않았습니다. 아래 내용은 프로젝트 측 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llamactl 설치 전에",
        "content": "**llamactl 서버는 기본적으로 모든 네트워크 인터페이스에서 수신하며 관리 키를 가진 사람은 호스트에서 명령을 실행할 수 있으므로, 처음 시작하기 전에 접근 설정을 읽어 보십시오.**",
        "items": [
          "간단한 설치로는 알 수 없는 점: [설정 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md)에 따르면 문서화된 기본 호스트는 0.0.0.0이고 허용되는 CORS 출처는 *이며, 관리 요청과 추론 요청 모두 기본적으로 인증이 켜져 있습니다.",
          "알려진 제한: 릴리스 파일은 Windows x64, Linux x64와 arm64, Apple Silicon의 macOS만 있으며 MLX 백엔드도 Apple Silicon Mac에서만 동작합니다. [설치 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)에 따르면 Docker 파일은 CUDA용이어서 다른 하드웨어에서는 수정이 필요합니다.",
          "주의: [인증 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md)는 관리 접근이 명령, 인수, 환경 변수, 컨테이너, 모델 다운로드를 설정할 수 있으므로 호스트 관리자 접근에 해당한다고 말합니다. 자동 생성된 관리 키는 재시작할 때마다 바뀌고 터미널에 출력되므로 로그에 남을 수 있습니다.",
          "대안: [llama-swap](/ko/power-local-llm/llama-swap-review), [Ollama](/ko/power-local-llm/ollama-review), [Lemonade](/ko/power-local-llm/lemonade-review).",
          "이 페이지가 더하는 것: 플랫폼별 제한과 접근 관련 사실을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 llamactl을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-llamactl",
        "title": "llamactl이란",
        "content": [
          "**llamactl은 llama.cpp, MLX, vLLM 모델 서버를 시작·중지하고 요청을 전달하는 웹 대시보드 서버입니다.** README는 이를 “Unified management and routing for llama.cpp, MLX and vLLM models with web dashboard”라고 설명하며, GitHub 사용자 lordmathis가 MIT 라이선스로 공개했습니다.",
          "README에 따르면 라우터 모드에서 llama.cpp 인스턴스 하나로 여러 모델을 제공하고, 유휴 인스턴스를 제한 시간 후 중지하고, 가장 오래 쓰지 않은 인스턴스를 내보내고, 그룹별로 인스턴스 수를 제한하고, 백엔드를 Docker 컨테이너에서 실행할 수 있습니다. 문서는 [llamactl.org](https://llamactl.org), 코드는 [github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**llamactl은 GitHub Releases 페이지에서 시스템별 압축 파일을 내려받거나, 소스에서 빌드하거나, Docker로 실행합니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "Windows (x64)",
            "다운로드": "[llamactl-v0.23.1-windows-amd64.zip](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-windows-amd64.zip)"
          },
          {
            "시스템": "Linux (x86-64)",
            "다운로드": "[llamactl-v0.23.1-linux-amd64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-amd64.tar.gz)"
          },
          {
            "시스템": "Linux (arm64)",
            "다운로드": "[llamactl-v0.23.1-linux-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-linux-arm64.tar.gz)"
          },
          {
            "시스템": "Mac, Apple Silicon",
            "다운로드": "[llamactl-v0.23.1-macos-arm64.tar.gz](https://github.com/lordmathis/llamactl/releases/download/v0.23.1/llamactl-v0.23.1-macos-arm64.tar.gz)"
          },
          {
            "시스템": "Docker 또는 소스",
            "다운로드": "[설치 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[llamactl.org](https://llamactl.org)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/lordmathis/llamactl](https://github.com/lordmathis/llamactl)"
          }
        ],
        "note": "먼저 백엔드를 설치해야 합니다(“필요한 사양” 참조). 문서에는 개인정보 처리방침 페이지가 나와 있지 않습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**llamactl 자체에는 하드웨어 목록이 없으며, 요구 사항은 실행하는 백엔드와 모델에 따라 정해집니다.**"
        ],
        "columns": [
          "항목",
          "문서의 설명"
        ],
        "rows": [
          {
            "항목": "llama.cpp 백엔드",
            "문서의 설명": "Homebrew 또는 Winget으로 설치한 llama-server, 소스 빌드, 또는 Docker"
          },
          {
            "항목": "MLX 백엔드",
            "문서의 설명": "MLX-LM; Apple Silicon의 macOS만 해당"
          },
          {
            "항목": "vLLM 백엔드",
            "문서의 설명": "pip로 설치한 vLLM(README는 GPU 필요), 또는 Docker"
          },
          {
            "항목": "소스에서 빌드",
            "문서의 설명": "Go 1.24 이상과 Node.js 22 이상"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README 또는 문서에서 가져왔으며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**인스턴스 관리.** 인스턴스를 만들고 시작·중지하고 로그를 보는 대시보드로, 자동 재시작, 유휴 제한 시간, 가장 오래 쓰지 않은 인스턴스 내보내기를 지원합니다.",
          "**단일 엔드포인트.** OpenAI 호환 요청은 포트 8080의 llamactl로 보내져 이름에 따라 인스턴스로 전달되며, Anthropic 메시지는 백엔드에 따라 지원됩니다.",
          "**모델 다운로드.** Hugging Face에서 GGUF와 Safetensors 모델을 비공개 저장소까지 포함해 이어받기 가능하게 내려받을 수 있습니다.",
          "**라우터 모드.** llama.cpp 인스턴스 하나가 여러 모델을 필요할 때 불러오고 내릴 수 있습니다.",
          "**원격 노드와 SSO.** 인스턴스를 원격 호스트에서 실행할 수 있고, 대시보드의 OpenID Connect 로그인은 선택 사항입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**문서는 llamactl을 사용자의 백엔드 앞에 놓는 프록시로 설명하며, PromptQuorum이 읽은 페이지에서는 원격 측정이나 계정에 대한 언급을 찾지 못했습니다.** 모델 다운로드는 요청할 때 Hugging Face로, 추론 요청은 내 컴퓨터의 백엔드나 설정한 원격 노드로 갑니다.",
          "접근은 두 종류의 키로 제어됩니다. 대시보드와 관리 API용 관리 키, 그리고 대시보드에서 만드는 추론 키입니다. 둘 다 기본적으로 인증이 필요하며, 시작 출력에는 재시작 때 바뀌는 생성된 관리 키가 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽과 소스 코드를 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도와 품질.** 프로젝트는 벤치마크를 공개하지 않으며 둘 다 백엔드와 모델에 달려 있습니다.",
          "**보안.** 보안 감사는 찾지 못했으며, 관리 접근에 대한 문서 자체의 경고가 그대로 적용됩니다.",
          "**릴리스 파일.** PromptQuorum은 어떤 시스템에서도 내려받은 파일을 실행하지 않았습니다.",
          "**지원.** 2026년 12월 25일 기준 저장소에는 Docker-out-of-Docker 지원에 관한 열린 이슈가 하나 있었으며, 응답 속도는 알 수 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[llama-swap](/ko/power-local-llm/llama-swap-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "모델 서버를 필요할 때 교체하는 프록시. YAML 파일로 설정"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "자체 런타임과 모델 라이브러리 보유. 별도 백엔드 설치 불필요"
          },
          {
            "앱": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "플랫폼": "Windows, Linux, macOS",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "AMD에 최적화된, OpenAI 호환 API를 갖춘 로컬 서버"
          },
          {
            "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "llamactl이 시작하는 llama-server의 엔진"
          }
        ],
        "note": "경쟁 제품의 세부 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "llama.cpp, MLX-LM, vLLM 없이 llamactl로 모델을 실행할 수 있습니까?",
            "a": "문서는 이 세 가지 백엔드와 다른 OpenAI 호환 서버를 위한 사용자 지정 백엔드를 언급합니다. 내장 엔진은 나와 있지 않으므로 백엔드를 설치하거나 Docker로 실행해야 합니다."
          },
          {
            "q": "처음에는 어떻게 로그인합니까?",
            "a": "[빠른 시작 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md)에 따르면 llamactl을 시작하고 터미널에 표시된 관리 키를 복사해 http://localhost:8080 의 대시보드에 입력합니다. 재시작 후에도 키를 유지하려면 설정에서 관리 키를 직접 지정하십시오."
          },
          {
            "q": "Intel Mac에서 작동합니까?",
            "a": "릴리스에는 Apple Silicon용 macOS 파일만 나와 있습니다. 문서는 다른 방법으로 소스 빌드를 언급하지만 PromptQuorum은 시도하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "llamactl은 여러 llama.cpp, MLX, vLLM 서버를 OpenAI 호환 단일 엔드포인트와 웹 대시보드 뒤에서 관리하는 새로운 무료 방법이며, 인증이 기본으로 켜져 있습니다. 반면 백엔드를 직접 설치해 주지 않고, 기본적으로 모든 인터페이스에서 수신하며, 관리 접근을 호스트 접근으로 취급하고, 동작은 여기서 테스트되지 않았습니다. 이미 로컬 모델 서버를 운영하며 시작·중지·전달을 한곳에서 하고 싶은 사람에게 맞고, 엔진이 내장된 한 번의 설치를 선호한다면 Ollama 같은 올인원 도구가 더 간단할 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[llamactl](https://github.com/lordmathis/llamactl) — README, 기능, 설치, 기본값, MIT 라이선스(2026년 12월 25일 확인).",
          "[v0.23.1](https://github.com/lordmathis/llamactl/releases/tag/v0.23.1) — 릴리스 날짜와 파일 목록.",
          "[인증 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/authentication.md) / [빠른 시작](https://github.com/lordmathis/llamactl/blob/main/docs/quick-start.md) — 키, 접근, 첫 시작.",
          "[설치 가이드](https://github.com/lordmathis/llamactl/blob/main/docs/installation.md) / [모델 관리](https://github.com/lordmathis/llamactl/blob/main/docs/managing-models.md) / [설정](https://github.com/lordmathis/llamactl/blob/main/docs/configuration.md) — 백엔드, 요구 사항, 모델 다운로드, 기본값."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[llama-swap 리뷰](/ko/power-local-llm/llama-swap-review) — 로컬 모델 서버를 필요할 때 교체하는 프록시.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 명령 하나로 설치되고 자체 모델 라이브러리를 갖춘 런타임.",
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review) — AMD에 최적화된 로컬 서버.",
          "[llama.cpp 해설](/ko/power-local-llm/llama-cpp-explained) — llama-server의 기반 엔진.",
          "[로컬 LLM 실행·서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버 카테고리 비교."
        ]
      }
    }
  },
}
