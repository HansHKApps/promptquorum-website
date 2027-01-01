// MLX Studio Review: Mac desktop app with the open vMLX engine and one local API for OpenAI, Anthropic and Ollama clients (FeatureAppPost)
// Slug: mlx-studio-review
// Companion to: omlx-review, rapid-mlx-review, mlxcel-review, lm-studio-review
// Sources (read 2027-01-01, no hands-on testing): mlx.studio (home and /download/; /privacy, /about and /imprint return 404),
// vmlx.net, the jjang-ai/vmlx GitHub repository (README, LICENSE Apache-2.0, SECURITY.md, docs/reference/configuration.md, docs/guides/server.md),
// release v1.6.106 published 2026-12-26. Maker benchmark figures (speed-ups against LM Studio, tokens per second on named Macs) are
// not repeated; the review says only that they are the maker's and unverified. "Signed and notarized" is attributed to the maker's download page.
// The site names Eric Jinho Jang as author and the download page names ShieldStack LLC as the Developer ID signer; no address or country in any
// primary source: no HQ country, no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. No currency figures (free app), so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://mlx.studio/",
    "nugget": {
      "angle": "one local server for OpenAI, Anthropic and Ollama clients",
      "fact": "One local server serves OpenAI, Anthropic and Ollama compatible APIs on one port, so Claude Code, Codex and Cursor can use models running on the Mac, per the maker.",
      "sourceUrl": "https://mlx.studio/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio Review: Free vMLX App With a Local API",
    "seoTitle": "MLX Studio Review: Free vMLX App With a Local API",
    "intro": "MLX Studio is a free Mac app that, per its maker, runs chat, coding tools, image and video generation and a local API server on Apple Silicon, using the open-source vMLX engine. This review is based on its website, download page, GitHub documentation and release notes, read on 1 January 2027.",
    "metaDescription": "MLX Studio runs local chat, coding tools and image generation on Apple Silicon, with one API for Claude Code, Codex and Cursor. Setup and requirements.",
    "twitterDescription": "Free Mac app: local chat, coding tools, images and one API for Claude Code, Codex and Cursor.",
    "audience": "Apple Silicon Mac owners who want one free app for local chat, coding tools, image generation and a local API for tools such as Claude Code, Codex and Cursor.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLX Studio review",
    "targetKeywords": [
      "mlx studio review",
      "mlx studio",
      "vmlx",
      "vmlx review",
      "mlx studio apple silicon",
      "mlx studio local ai",
      "mlx studio vs lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio is a free Mac app whose local server speaks the OpenAI, Anthropic and Ollama APIs on one port, so tools such as Claude Code, Codex and Cursor can use models running on your Mac, per the maker.** The same app offers streaming chat, 20 built-in tools and image and video generation (version 1.6.106, 26 December 2026).",
    "quickAnswerTop": {
      "en": {
        "question": "Is MLX Studio local AI?",
        "answer": "Per its website, yes: text, vision, image and video inference runs on your Mac, and internet is needed only to download models. You can also connect remote OpenAI-compatible or Anthropic endpoints and use web search tools.",
        "bullets": [
          "It needs an Apple Silicon Mac (M1 to M5) with macOS 14.5 or later and at least 8 GB of unified memory.",
          "It installs from a DMG that the maker says is signed and notarized, or the engine installs separately.",
          "The app and the vMLX engine carry an Apache-2.0 licence, with a notice that bars two companies it names from using or adapting the code.",
          "It is free and runs without an account, per the maker."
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
        "label": "Before You Install MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is MLX Studio?",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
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
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "MLX Studio is a free Mac app that runs local AI models on Apple Silicon with the open-source vMLX engine, with chat, coding tools, image and video generation and a local API."
          },
          {
            "type": "plain-terms",
            "text": "You download a DMG, let the app set up its engine, pick a model from Hugging Face and chat, or run the engine yourself with pip and point other tools at its local API."
          }
        ],
        "items": [
          "Version 1.6.106 was published on 26 December 2026.",
          "Setup: one DMG per macOS generation, or the vMLX engine from PyPI; first launch sets up the engine.",
          "Models: MLX and JANG models from Hugging Face run locally, and remote endpoints are optional.",
          "One local API serves OpenAI, Anthropic and Ollama clients, per the maker.",
          "Maker: Eric Jinho Jang; the DMGs are signed under ShieldStack LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s own pages. MLX Studio is not hands-on tested by PromptQuorum; speed, safety and privacy statements are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install MLX Studio",
        "content": "**Before you run it, check the network defaults of the standalone server and the tool permissions.**",
        "items": [
          "Check the server defaults: per the [configuration reference](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), the standalone `vmlx serve` command uses host 0.0.0.0, which accepts connections from other devices, and `--api-key` is not set by default.",
          "Operator: the site has no privacy policy, imprint or about page, names Eric Jinho Jang as author and gives no company address or country; the [download page](https://mlx.studio/download/) names ShieldStack LLC as the Developer ID signer.",
          "**Licence notice:** the licence file is Apache-2.0, but the [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) and the [NOTICE file](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) add that two companies they name are not allowed to use, copy or adapt vMLX or MLX Studio code. If you work for another organisation and rely on plain Apache-2.0 terms, read the notice first.",
          "Known limits: Intel Macs are unsupported, local inference needs macOS 14.5 or later, and the maker lists 8 GB of unified memory as the minimum with 16 GB or more recommended.",
          "Permissions: the built-in tools can read, write, move and delete files and run shell commands; the site says workspace approval settings control them.",
          "Alternatives: [oMLX](/power-local-llm/omlx-review), [Rapid-MLX](/power-local-llm/rapid-mlx-review), [mlxcel](/power-local-llm/mlxcel-review) or [LM Studio](/power-local-llm/lm-studio-review), depending on whether you want a server-first engine, a Rust runtime or a mature closed-source app."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "What Is MLX Studio?",
        "content": [
          "**MLX Studio is the desktop app and vMLX is the inference engine inside it; per the maker, both ship together as one project.** The app combines streaming chat with reasoning panels, 20 built-in tools for files, search, shell, git, web and clipboard, image and video studios, a Hugging Face model browser, a GGUF and JANG converter and a single-port API server for Claude Code, Codex and Cursor.",
          "It is published at [mlx.studio](https://mlx.studio/) and on [GitHub](https://github.com/jjang-ai/vmlx), and the site footer credits Eric Jinho Jang. PromptQuorum treats the app and the engine as one entry because the maker does."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**MLX Studio is downloaded as a DMG from the maker’s site or GitHub Releases, and the vMLX engine can also be installed with pip.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac, macOS 26.2 or later",
            "How to get it": "[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "Option": "Mac, macOS 14.5 to 15",
            "How to get it": "[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "Option": "Download page",
            "How to get it": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "Option": "Engine only",
            "How to get it": "`pip install vmlx`"
          },
          {
            "Option": "Website",
            "How to get it": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "Option": "Engine website",
            "How to get it": "[vmlx.net](https://vmlx.net)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "Version reviewed: 1.6.106, published on 26 December 2026 per the GitHub release page. The maker lists SHA-256 values on its download page and says to verify them before opening. The app is free with no account; no paid plan was found."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "content": [
          "**Install the app or the engine, then pick a model.**"
        ],
        "numberedItems": [
          "Download the DMG for your macOS from the [download page](https://mlx.studio/download/) and check its SHA-256 value.",
          "Drag MLX Studio into Applications and open it; first launch sets up the vMLX engine.",
          "Download an MLX or JANG model from Hugging Face inside the app, or select a local model folder.",
          "For the engine only, install it with `uv tool install vmlx` or `pipx install vmlx` ([README](https://github.com/jjang-ai/vmlx)).",
          "Start a server for this Mac only with `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**MLX Studio runs only on Apple Silicon Macs; how large a model you can run depends on your unified memory.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Processor",
            "What the sources say": "Apple Silicon, M1 to M5; Intel is unsupported"
          },
          {
            "Item": "macOS",
            "What the sources say": "14.5 or later for local inference; 14 or later for remote endpoints"
          },
          {
            "Item": "Memory",
            "What the sources say": "8 GB minimum, 16 GB or more recommended"
          },
          {
            "Item": "Storage",
            "What the sources say": "2 GB for the app plus model weights and optional SSD cache"
          },
          {
            "Item": "Large models",
            "What the sources say": "The maker cites 128 GB for the biggest mixture-of-experts models"
          },
          {
            "Item": "Engine only",
            "What the sources say": "Python with `pip install vmlx`; `uv`, `pipx` or a virtual environment on macOS 14 and later"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are listed on the website and in the documentation.**"
        ],
        "items": [
          "**Chat and tools.** Streaming chat with reasoning panels and 20 built-in tools for file work, search, shell commands, git, web fetch and the clipboard, with workspace approval controls.",
          "**Local API server.** One port serves OpenAI Chat, OpenAI Responses, Anthropic Messages and Ollama endpoints, with one-click setup for Claude Code, Codex and Cursor.",
          "**Image and video.** Local image generation and editing, and video generation with an OpenAI-style video API, using a long list of quantized models.",
          "**Multimodal input.** Images, audio and video can be dropped into chat for models that accept them, and text-to-speech playback is built in.",
          "**Model tools.** A browser for MLX and JANG models on Hugging Face, safetensors inspection and a local GGUF converter.",
          "**Remote endpoints.** Any OpenAI-compatible or Anthropic endpoint can be connected and used with the same chat and tools."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Per the maker, vMLX runs MLX models from a Hugging Face repository or a local folder.**"
        ],
        "items": [
          "Text, vision, mixture-of-experts, embedding, reranking and audio models are listed in the [README](https://github.com/jjang-ai/vmlx).",
          "JANG quantized models and a local GGUF converter are included.",
          "Models too large for one Mac can be split across two or more Macs with `vmlx-worker` and `--distributed`."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**Typical uses from the project’s documentation.**"
        ],
        "items": [
          "Chat with a local model and let it search files or run git commands through the built-in tools.",
          "Point an OpenAI client at `http://localhost:8000/v1` when you run `vmlx serve`.",
          "Use the desktop app’s gateway (default port 8080) with the Ollama CLI: `OLLAMA_HOST=http://localhost:8080`.",
          "Generate images after `pip install \"vmlx[image]\"` with a command such as `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker, all text, vision, image and video inference runs on your Mac, and the internet is needed only to download models.** Remote endpoints are optional, and then your prompts go to that provider; the built-in web search and fetch tools also contact the web when they run.",
          "The site has no privacy policy, so what the app stores or sends beyond this was not found; the project’s security policy says secret settings such as API keys are write-only in the app’s internal messaging. The standalone server’s default address is described under Before You Install."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maintainers’ statements, not audit results."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**Check these against the project’s README and download page.**"
        ],
        "items": [
          "**Plain `pip install` on macOS 14 or later:** it fails with “externally-managed-environment”; use `uv`, `pipx` or a virtual environment.",
          "**Picking the wrong DMG:** the Tahoe build needs macOS 26.2 or later; use the Sequoia build on 14.5 and later.",
          "**Mixing up ports:** `vmlx serve` defaults to 8000, the desktop gateway to 8080.",
          "**Staying on an old release:** the [security policy](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) recommends upgrading from versions below 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac owners with Apple Silicon** who want one free app for local chat, image generation and a local API.",
          "**Developers who use Claude Code, Codex or Cursor** and want a local OpenAI- or Anthropic-compatible endpoint on their Mac.",
          "**People who already run MLX models** and want a graphical app with a Hugging Face browser and converter."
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
            "App": "[oMLX](/power-local-llm/omlx-review)",
            "Platforms": "Mac",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "MLX inference server with paged SSD caching, built to power local coding agents"
          },
          {
            "App": "[Rapid-MLX](/power-local-llm/rapid-mlx-review)",
            "Platforms": "Mac",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "OpenAI-compatible engine for Apple Silicon, built as a backend for coding tools"
          },
          {
            "App": "[mlxcel](/power-local-llm/mlxcel-review)",
            "Platforms": "Mac, Linux, Windows",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Rust-native runtime for Apple Silicon and NVIDIA CUDA"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Closed-source desktop app with a model browser and server mode"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is MLX Studio the same as vMLX?",
            "a": "Per the maker, no: MLX Studio is the desktop app and vMLX is the open-source inference engine inside it, and you can run the engine alone with pip."
          },
          {
            "q": "Does MLX Studio work without internet?",
            "a": "The site says only model downloads need the internet; the web search and fetch tools need a connection."
          },
          {
            "q": "Is the local server reachable from other devices?",
            "a": "The configuration reference gives 0.0.0.0 as the default host for the standalone server and no API key by default, so set `--host 127.0.0.1` or an `--api-key` if you want it restricted."
          },
          {
            "q": "Does it run on an Intel Mac or Windows?",
            "a": "No. The maker lists Apple Silicon Macs only and says Intel Macs are unsupported."
          },
          {
            "q": "Who makes MLX Studio, and what is the latest version?",
            "a": "The site credits Eric Jinho Jang. The latest release at the time of checking is [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106), published on 26 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MLX Studio is worth trying if you own an Apple Silicon Mac and want chat, coding tools, image generation and a local API that Claude Code, Codex and Cursor can use, all free, with the source published under Apache-2.0 plus a usage notice that excludes two named companies. Verify the checksum, set a host and API key if you serve the engine, and review the tool approvals before giving a model file and shell access."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MLX Studio website](https://mlx.studio/) — product summary, features and maker figures, checked 1 January 2027.",
          "[Download page](https://mlx.studio/download/) — builds, requirements and signing statement.",
          "[vMLX on GitHub](https://github.com/jjang-ai/vmlx) — README, Apache-2.0 license, SECURITY.md and release v1.6.106.",
          "[Configuration reference](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — server host and API key defaults.",
          "[Release v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — release notes and assets."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[oMLX Review](/power-local-llm/omlx-review) — an MLX inference server with paged SSD caching.",
          "[Rapid-MLX Review](/power-local-llm/rapid-mlx-review) — an OpenAI-compatible engine for Apple Silicon.",
          "[mlxcel Review](/power-local-llm/mlxcel-review) — a Rust runtime for Apple Silicon and NVIDIA CUDA.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a closed-source desktop app with a model browser."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "MLX Studio Review: Free vMLX App With a Local API",
      "description": "MLX Studio runs local chat, coding tools and image generation on Apple Silicon, with one API for Claude Code, Codex and Cursor. Setup and requirements.",
      "url": "https://www.promptquorum.com/power-local-llm/mlx-studio-review",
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
        "audienceType": "People evaluating a local AI desktop app for Apple Silicon Macs"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "MLX Studio",
          "url": "https://mlx.studio/",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "macOS",
          "softwareVersion": "1.6.106",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mlx-studio-review"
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
          "name": "MLX Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/mlx-studio-review"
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio Review: Kostenlose vMLX-App mit lokaler API",
    "seoTitle": "MLX Studio Review: Kostenlose vMLX-App mit lokaler API",
    "intro": "MLX Studio ist eine kostenlose Mac-App, die laut Hersteller Chat, Coding-Werkzeuge, Bild- und Videogenerierung und einen lokalen API-Server auf Apple Silicon mit der quelloffenen Engine vMLX ausführt. Grundlage sind Website, Download-Seite, GitHub-Dokumentation und Release-Notizen, gelesen am 1. Januar 2027.",
    "metaDescription": "MLX Studio führt Chat, Coding-Werkzeuge und Bildgenerierung auf Apple Silicon aus, mit einer API für Claude Code, Codex und Cursor. Einrichtung.",
    "twitterDescription": "Kostenlose Mac-App: lokaler Chat, Coding, Bilder und eine API für Claude Code, Codex und Cursor.",
    "audience": "Besitzer von Apple-Silicon-Macs, die eine kostenlose App für lokalen Chat, Coding-Werkzeuge, Bildgenerierung und eine lokale API für Werkzeuge wie Claude Code, Codex und Cursor suchen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLX Studio Rezension",
    "targetKeywords": [
      "mlx studio rezension",
      "mlx studio",
      "vmlx",
      "vmlx rezension",
      "mlx studio apple silicon",
      "mlx studio lokale ki",
      "mlx studio vs lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio ist eine kostenlose Mac-App, deren lokaler Server laut Hersteller die APIs von OpenAI, Anthropic und Ollama über einen Port anbietet, sodass Werkzeuge wie Claude Code, Codex und Cursor Modelle auf Ihrem Mac nutzen können.** Dieselbe App bietet Streaming-Chat, 20 integrierte Werkzeuge sowie Bild- und Videogenerierung (Version 1.6.106, 26. Dezember 2026).",
    "quickAnswerTop": {
      "de": {
        "question": "Ist MLX Studio lokale KI?",
        "answer": "Laut Website ja: Text-, Vision-, Bild- und Video-Inferenz läuft auf Ihrem Mac, und Internet braucht es nur zum Laden von Modellen. Sie können auch entfernte OpenAI-kompatible oder Anthropic-Endpunkte verbinden und die Websuche nutzen.",
        "bullets": [
          "Nötig ist ein Apple-Silicon-Mac (M1 bis M5) mit macOS 14.5 oder neuer und mindestens 8 GB einheitlichem Speicher.",
          "Installiert wird per DMG, die laut Hersteller signiert und notarisiert ist; die Engine gibt es auch separat.",
          "App und Engine vMLX stehen unter Apache-2.0, mit einem Hinweis, der zwei namentlich genannten Firmen die Nutzung oder Anpassung des Codes untersagt.",
          "Sie ist laut Hersteller kostenlos und braucht kein Konto."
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
        "label": "Vor der Installation von MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist MLX Studio?",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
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
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen sich die App eignet",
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
            "text": "MLX Studio ist eine kostenlose Mac-App, die lokale KI-Modelle auf Apple Silicon mit der quelloffenen Engine vMLX ausführt, mit Chat, Coding-Werkzeugen, Bild- und Videogenerierung und einer lokalen API."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden eine DMG, lassen die App ihre Engine einrichten, wählen ein Modell von Hugging Face und chatten, oder Sie starten die Engine per pip und richten andere Werkzeuge auf ihre lokale API."
          }
        ],
        "items": [
          "Version 1.6.106 erschien am 26. Dezember 2026.",
          "Einrichtung: eine DMG je macOS-Generation oder die Engine vMLX von PyPI; der erste Start richtet die Engine ein.",
          "Modelle: MLX- und JANG-Modelle von Hugging Face laufen lokal, entfernte Endpunkte sind optional.",
          "Eine lokale API bedient laut Hersteller OpenAI-, Anthropic- und Ollama-Clients.",
          "Hersteller: Eric Jinho Jang; die DMGs sind unter ShieldStack LLC signiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die Seiten des Projekts. PromptQuorum hat MLX Studio nicht selbst getestet; Angaben zu Tempo, Sicherheit und Datenschutz sind die des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von MLX Studio",
        "content": "**Prüfen Sie vor dem Start die Netzwerk-Standards des eigenständigen Servers und die Werkzeugrechte.**",
        "items": [
          "Server-Standards prüfen: Laut [Konfigurationsreferenz](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) nutzt der Befehl `vmlx serve` den Host 0.0.0.0, der Verbindungen anderer Geräte annimmt, und `--api-key` ist standardmäßig nicht gesetzt.",
          "Betreiber: Die Website hat weder Datenschutzerklärung noch Impressum oder Über-uns-Seite, nennt Eric Jinho Jang als Autor und gibt keine Firmenadresse und kein Land an; die [Download-Seite](https://mlx.studio/download/) nennt ShieldStack LLC als Developer-ID-Signierer.",
          "**Lizenzhinweis:** Die Lizenzdatei ist Apache-2.0, doch [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) und [NOTICE-Datei](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) ergänzen, dass zwei dort genannte Firmen den Code von vMLX oder MLX Studio nicht nutzen, kopieren oder anpassen dürfen. Wenn Ihre Organisation auf reine Apache-2.0-Bedingungen angewiesen ist, lesen Sie den Hinweis vorher.",
          "Bekannte Grenzen: Intel-Macs werden nicht unterstützt, lokale Inferenz braucht macOS 14.5 oder neuer, und der Hersteller nennt 8 GB einheitlichen Speicher als Minimum und 16 GB oder mehr als empfohlen.",
          "Rechte: Die integrierten Werkzeuge können Dateien lesen, schreiben, verschieben und löschen und Shell-Befehle ausführen; laut Website steuern das die Freigaben des Arbeitsordners.",
          "Alternativen: [oMLX](/de/power-local-llm/omlx-review), [Rapid-MLX](/de/power-local-llm/rapid-mlx-review), [mlxcel](/de/power-local-llm/mlxcel-review) oder [LM Studio](/de/power-local-llm/lm-studio-review), je nachdem, ob Sie eine Server-Engine, ein Rust-Runtime oder eine ausgereifte Closed-Source-App wollen."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "Was ist MLX Studio?",
        "content": [
          "**MLX Studio ist die Desktop-App, und vMLX ist die Inferenz-Engine darin; laut Hersteller werden beide als ein Projekt ausgeliefert.** Die App vereint Streaming-Chat mit Reasoning-Panels, 20 integrierte Werkzeuge für Dateien, Suche, Shell, Git, Web und Zwischenablage, Bild- und Videostudios, einen Hugging-Face-Modellbrowser, einen GGUF- und JANG-Konverter und einen API-Server über einen einzigen Port für Claude Code, Codex und Cursor.",
          "Veröffentlicht wird es auf [mlx.studio](https://mlx.studio/) und auf [GitHub](https://github.com/jjang-ai/vmlx); die Fußzeile der Website nennt Eric Jinho Jang. PromptQuorum führt App und Engine als einen Eintrag, weil der Hersteller es auch tut."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**MLX Studio wird als DMG von der Herstellerseite oder von GitHub Releases geladen, und die vMLX-Engine lässt sich auch per pip installieren.**"
        ],
        "columns": [
          "Option",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Option": "Mac, macOS 26.2 oder neuer",
            "Bezugsquelle": "[Tahoe-DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "Option": "Mac, macOS 14.5 bis 15",
            "Bezugsquelle": "[Sequoia-DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "Option": "Download-Seite",
            "Bezugsquelle": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "Option": "Nur Engine",
            "Bezugsquelle": "`pip install vmlx`"
          },
          {
            "Option": "Website",
            "Bezugsquelle": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "Option": "Engine-Website",
            "Bezugsquelle": "[vmlx.net](https://vmlx.net)"
          },
          {
            "Option": "Quellcode",
            "Bezugsquelle": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "Geprüfte Version: 1.6.106, laut GitHub-Release-Seite am 26. Dezember 2026 veröffentlicht. Der Hersteller nennt auf der Download-Seite SHA-256-Werte und rät, sie vor dem Öffnen zu prüfen. Die App ist kostenlos und braucht kein Konto; ein bezahlter Tarif fand sich nicht."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung",
        "content": [
          "**App oder Engine installieren, dann ein Modell wählen.**"
        ],
        "numberedItems": [
          "Die DMG für Ihr macOS von der [Download-Seite](https://mlx.studio/download/) laden und den SHA-256-Wert prüfen.",
          "MLX Studio in den Programme-Ordner ziehen und öffnen; der erste Start richtet die Engine vMLX ein.",
          "In der App ein MLX- oder JANG-Modell von Hugging Face laden oder einen lokalen Modellordner wählen.",
          "Nur die Engine: mit `uv tool install vmlx` oder `pipx install vmlx` installieren ([README](https://github.com/jjang-ai/vmlx)).",
          "Server nur für diesen Mac starten: `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**MLX Studio läuft nur auf Apple-Silicon-Macs; wie große Modelle Sie ausführen können, hängt vom einheitlichen Speicher ab.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Prozessor",
            "Das sagen die Quellen": "Apple Silicon, M1 bis M5; Intel nicht unterstützt"
          },
          {
            "Punkt": "macOS",
            "Das sagen die Quellen": "14.5 oder neuer für lokale Inferenz; 14 oder neuer für entfernte Endpunkte"
          },
          {
            "Punkt": "Speicher",
            "Das sagen die Quellen": "Mindestens 8 GB, empfohlen 16 GB oder mehr"
          },
          {
            "Punkt": "Datenträger",
            "Das sagen die Quellen": "2 GB für die App plus Modellgewichte und optionalen SSD-Cache"
          },
          {
            "Punkt": "Große Modelle",
            "Das sagen die Quellen": "Der Hersteller nennt 128 GB für die größten Mixture-of-Experts-Modelle"
          },
          {
            "Punkt": "Nur Engine",
            "Das sagen die Quellen": "Python mit `pip install vmlx`; unter macOS 14 und neuer `uv`, `pipx` oder eine virtuelle Umgebung"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen nennen Website und Dokumentation.**"
        ],
        "items": [
          "**Chat und Werkzeuge.** Streaming-Chat mit Reasoning-Panels und 20 integrierte Werkzeuge für Dateiarbeit, Suche, Shell-Befehle, Git, Web-Abruf und Zwischenablage, mit Freigabekontrollen für den Arbeitsordner.",
          "**Lokaler API-Server.** Ein Port bedient OpenAI Chat, OpenAI Responses, Anthropic Messages und Ollama, mit Einrichtung per Klick für Claude Code, Codex und Cursor.",
          "**Bild und Video.** Lokale Bildgenerierung und -bearbeitung sowie Videogenerierung mit einer API im OpenAI-Stil, mit einer langen Liste quantisierter Modelle.",
          "**Multimodale Eingabe.** Bilder, Audio und Video lassen sich für passende Modelle in den Chat ziehen, und eine Sprachausgabe ist eingebaut.",
          "**Modellwerkzeuge.** Ein Browser für MLX- und JANG-Modelle auf Hugging Face, Safetensors-Inspektion und ein lokaler GGUF-Konverter.",
          "**Entfernte Endpunkte.** Jeder OpenAI-kompatible oder Anthropic-Endpunkt lässt sich verbinden und mit demselben Chat und denselben Werkzeugen nutzen."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Laut Hersteller führt vMLX MLX-Modelle aus einem Hugging-Face-Repository oder lokalen Ordner aus.**"
        ],
        "items": [
          "Text-, Vision-, Mixture-of-Experts-, Embedding-, Reranking- und Audiomodelle nennt das [README](https://github.com/jjang-ai/vmlx).",
          "JANG-quantisierte Modelle und ein lokaler GGUF-Konverter sind dabei.",
          "Für einen Mac zu große Modelle lassen sich mit `vmlx-worker` und `--distributed` auf zwei oder mehr Macs verteilen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Typische Anwendungen aus der Projektdokumentation.**"
        ],
        "items": [
          "Mit einem lokalen Modell chatten und es über die Werkzeuge Dateien durchsuchen oder Git-Befehle ausführen lassen.",
          "Einen OpenAI-Client auf `http://localhost:8000/v1` richten, wenn `vmlx serve` läuft.",
          "Das Gateway der Desktop-App (Standardport 8080) mit der Ollama-CLI nutzen: `OLLAMA_HOST=http://localhost:8080`.",
          "Nach `pip install \"vmlx[image]\"` Bilder erzeugen, etwa mit `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller läuft jede Text-, Vision-, Bild- und Video-Inferenz auf Ihrem Mac, und das Internet braucht es nur zum Laden von Modellen.** Entfernte Endpunkte sind optional, und dann gehen Ihre Prompts an diesen Anbieter; auch die integrierten Websuche- und Abruf-Werkzeuge kontaktieren das Web, wenn sie laufen.",
          "Die Website hat keine Datenschutzerklärung, daher fand sich nicht, was die App darüber hinaus speichert oder sendet; die Sicherheitsrichtlinie des Projekts sagt, geheime Einstellungen wie API-Schlüssel seien in der internen Kommunikation der App nur schreibbar. Die Standardadresse des eigenständigen Servers steht unter „Vor der Installation“."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen der Maintainer, keine Prüfergebnisse."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Prüfen Sie diese Punkte anhand von README und Download-Seite.**"
        ],
        "items": [
          "**Einfaches `pip install` ab macOS 14:** Es scheitert mit „externally-managed-environment“; nutzen Sie `uv`, `pipx` oder eine virtuelle Umgebung.",
          "**Falsche DMG:** Der Tahoe-Build braucht macOS 26.2 oder neuer; ab 14.5 den Sequoia-Build nehmen.",
          "**Ports verwechseln:** `vmlx serve` nutzt 8000, das Gateway der Desktop-App 8080.",
          "**Auf altem Stand bleiben:** Die [Sicherheitsrichtlinie](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) empfiehlt ein Update ab Versionen vor 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Mac-Besitzer mit Apple Silicon**, die eine kostenlose App für lokalen Chat, Bildgenerierung und eine lokale API wollen.",
          "**Entwickler, die Claude Code, Codex oder Cursor nutzen** und einen lokalen OpenAI- oder Anthropic-kompatiblen Endpunkt auf ihrem Mac wollen.",
          "**Menschen, die bereits MLX-Modelle nutzen** und eine grafische App mit Hugging-Face-Browser und Konverter möchten."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[oMLX](/de/power-local-llm/omlx-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "MLX-Inferenzserver mit seitenweisem SSD-Caching, gebaut für lokale Coding-Agenten"
          },
          {
            "App": "[Rapid-MLX](/de/power-local-llm/rapid-mlx-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "OpenAI-kompatible Engine für Apple Silicon, gebaut als Backend für Coding-Werkzeuge"
          },
          {
            "App": "[mlxcel](/de/power-local-llm/mlxcel-review)",
            "Plattformen": "Mac, Linux, Windows",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Rust-natives Runtime für Apple Silicon und NVIDIA CUDA"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Wesentlicher Unterschied": "Closed-Source-Desktop-App mit Modellbrowser und Server-Modus"
          }
        ],
        "note": "Angaben zu Konkurrenzprodukten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen beim jeweiligen Anbieter."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist MLX Studio dasselbe wie vMLX?",
            "a": "Laut Hersteller nein: MLX Studio ist die Desktop-App, und vMLX ist die quelloffene Inferenz-Engine darin, die sich auch allein per pip ausführen lässt."
          },
          {
            "q": "Funktioniert MLX Studio ohne Internet?",
            "a": "Die Website sagt, nur Modell-Downloads brauchen das Internet; die Websuche- und Abruf-Werkzeuge brauchen eine Verbindung."
          },
          {
            "q": "Ist der lokale Server von anderen Geräten erreichbar?",
            "a": "Die Konfigurationsreferenz nennt 0.0.0.0 als Standard-Host des eigenständigen Servers und standardmäßig keinen API-Schlüssel; setzen Sie `--host 127.0.0.1` oder einen `--api-key`, wenn Sie ihn einschränken wollen."
          },
          {
            "q": "Läuft es auf einem Intel-Mac oder unter Windows?",
            "a": "Nein. Der Hersteller nennt nur Apple-Silicon-Macs und sagt, Intel-Macs würden nicht unterstützt."
          },
          {
            "q": "Wer steht hinter MLX Studio, und was ist die neueste Version?",
            "a": "Die Website nennt Eric Jinho Jang. Das neueste Release zum Prüfzeitpunkt ist [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106), veröffentlicht am 26. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "MLX Studio lohnt einen Versuch, wenn Sie einen Apple-Silicon-Mac haben und Chat, Coding-Werkzeuge, Bildgenerierung und eine lokale API für Claude Code, Codex und Cursor kostenlos wollen, mit Quellcode unter Apache-2.0 samt einem Nutzungshinweis, der zwei genannte Firmen ausschließt. Prüfen Sie die Prüfsumme, setzen Sie Host und API-Schlüssel, wenn Sie die Engine bereitstellen, und prüfen Sie die Werkzeugfreigaben, bevor ein Modell Datei- und Shell-Zugriff erhält."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MLX-Studio-Website](https://mlx.studio/) — Produktüberblick, Funktionen und Herstellerwerte, geprüft am 1. Januar 2027.",
          "[Download-Seite](https://mlx.studio/download/) — Builds, Anforderungen und Signaturangabe.",
          "[vMLX auf GitHub](https://github.com/jjang-ai/vmlx) — README, Apache-2.0-Lizenz, SECURITY.md und Release v1.6.106.",
          "[Konfigurationsreferenz](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — Standardwerte für Server-Host und API-Schlüssel.",
          "[Release v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — Release-Notizen und Dateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[oMLX-Rezension](/de/power-local-llm/omlx-review) — ein MLX-Inferenzserver mit seitenweisem SSD-Caching.",
          "[Rapid-MLX-Rezension](/de/power-local-llm/rapid-mlx-review) — eine OpenAI-kompatible Engine für Apple Silicon.",
          "[mlxcel-Rezension](/de/power-local-llm/mlxcel-review) — ein Rust-Runtime für Apple Silicon und NVIDIA CUDA.",
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Closed-Source-Desktop-App mit Modellbrowser."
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio Review: app vMLX gratis con API local",
    "seoTitle": "MLX Studio Review: app vMLX gratis con API local",
    "intro": "MLX Studio es una app gratuita para Mac que, según su autor, ejecuta chat, herramientas de código, generación de imágenes y vídeo y un servidor de API local en Apple Silicon con el motor de código abierto vMLX. Esta reseña se basa en su web, la página de descarga, la documentación de GitHub y las notas de versión, leídas el 1 de enero de 2027.",
    "metaDescription": "MLX Studio ejecuta chat, herramientas de código e imágenes en Apple Silicon, con una sola API para Claude Code, Codex y Cursor. Instalación y requisitos.",
    "twitterDescription": "App gratuita para Mac: chat local, código, imágenes y una API para Claude Code, Codex y Cursor.",
    "audience": "Propietarios de Mac con Apple Silicon que quieren una app gratuita para chat local, herramientas de código, imágenes y una API local para Claude Code, Codex y Cursor.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de MLX Studio",
    "targetKeywords": [
      "reseña mlx studio",
      "mlx studio",
      "vmlx",
      "reseña vmlx",
      "mlx studio apple silicon",
      "mlx studio ia local",
      "mlx studio vs lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio es una app gratuita para Mac cuyo servidor local, según el autor, habla las API de OpenAI, Anthropic y Ollama en un solo puerto, de modo que herramientas como Claude Code, Codex y Cursor usen modelos que corren en tu Mac.** La misma app ofrece chat en streaming, 20 herramientas integradas y generación de imágenes y vídeo (versión 1.6.106, 26 de diciembre de 2026).",
    "quickAnswerTop": {
      "es": {
        "question": "¿MLX Studio es IA local?",
        "answer": "Según su web, sí: la inferencia de texto, visión, imagen y vídeo se ejecuta en tu Mac, e internet solo hace falta para descargar modelos. También puedes conectar puntos de acceso remotos compatibles con OpenAI o Anthropic y usar la búsqueda web.",
        "bullets": [
          "Necesita un Mac con Apple Silicon (M1 a M5), macOS 14.5 o posterior y al menos 8 GB de memoria unificada.",
          "Se instala con un DMG que el autor dice firmado y notarizado; el motor también se instala por separado.",
          "La app y el motor vMLX tienen licencia Apache-2.0, con un aviso que prohíbe a dos empresas nombradas usar o adaptar el código.",
          "Según el autor, es gratis y no pide cuenta."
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
        "label": "Antes de instalar MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es MLX Studio?",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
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
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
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
            "text": "MLX Studio es una app gratuita para Mac que ejecuta modelos de IA locales en Apple Silicon con el motor de código abierto vMLX, con chat, herramientas de programación, generación de imágenes y vídeo y una API local."
          },
          {
            "type": "plain-terms",
            "text": "Descargas un DMG, dejas que la app configure su motor, eliges un modelo de Hugging Face y chateas, o ejecutas el motor con pip y apuntas otras herramientas a su API local."
          }
        ],
        "items": [
          "La versión 1.6.106 se publicó el 26 de diciembre de 2026.",
          "Instalación: un DMG por generación de macOS, o el motor vMLX desde PyPI; el primer arranque prepara el motor.",
          "Modelos: los modelos MLX y JANG de Hugging Face corren en local y los puntos remotos son opcionales.",
          "Según el autor, una API local atiende clientes de OpenAI, Anthropic y Ollama.",
          "Autor: Eric Jinho Jang; los DMG van firmados como ShieldStack LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en las páginas del proyecto. PromptQuorum no ha probado MLX Studio de forma práctica; las afirmaciones sobre velocidad, seguridad y privacidad son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar MLX Studio",
        "content": "**Antes de usarla, revisa los valores de red del servidor independiente y los permisos de las herramientas.**",
        "items": [
          "Revisa el servidor: según la [referencia de configuración](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), el comando `vmlx serve` usa el host 0.0.0.0, que acepta conexiones de otros dispositivos, y `--api-key` no viene definida.",
          "Operador: la web no tiene política de privacidad, aviso legal ni página «sobre nosotros», nombra a Eric Jinho Jang como autor y no da dirección ni país; la [página de descarga](https://mlx.studio/download/) nombra a ShieldStack LLC como firmante Developer ID.",
          "**Aviso de licencia:** el archivo de licencia es Apache-2.0, pero el [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) y el [archivo NOTICE](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) añaden que dos empresas que nombran no pueden usar, copiar ni adaptar el código de vMLX o MLX Studio. Si tu organización cuenta con los términos de Apache-2.0 sin más, lee antes el aviso.",
          "Límites conocidos: los Mac con Intel no son compatibles, la inferencia local exige macOS 14.5 o posterior y el creador indica 8 GB de memoria unificada como mínimo y 16 GB o más como recomendado.",
          "Permisos: las herramientas integradas pueden leer, escribir, mover y borrar archivos y ejecutar comandos; según la web, las aprobaciones del espacio de trabajo los controlan.",
          "Alternativas: [oMLX](/es/power-local-llm/omlx-review), [Rapid-MLX](/es/power-local-llm/rapid-mlx-review), [mlxcel](/es/power-local-llm/mlxcel-review) o [LM Studio](/es/power-local-llm/lm-studio-review), según quieras un motor orientado a servidor, un runtime en Rust o una app madura de código cerrado."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "¿Qué es MLX Studio?",
        "content": [
          "**MLX Studio es la app de escritorio y vMLX es el motor de inferencia que lleva dentro; según el creador, ambos se distribuyen como un único proyecto.** La app reúne chat en streaming con paneles de razonamiento, 20 herramientas integradas para archivos, búsqueda, shell, git, web y portapapeles, estudios de imagen y vídeo, un explorador de modelos de Hugging Face, un conversor de GGUF y JANG y un servidor de API de un solo puerto para Claude Code, Codex y Cursor.",
          "Se publica en [mlx.studio](https://mlx.studio/) y en [GitHub](https://github.com/jjang-ai/vmlx), y el pie de la web acredita a Eric Jinho Jang. PromptQuorum trata la app y el motor como una sola entrada porque el creador también lo hace."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**MLX Studio se descarga como DMG desde la web del creador o desde GitHub Releases, y el motor vMLX también se puede instalar con pip.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac, macOS 26.2 o posterior",
            "Cómo conseguirlo": "[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "Opción": "Mac, macOS 14.5 a 15",
            "Cómo conseguirlo": "[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "Opción": "Página de descarga",
            "Cómo conseguirlo": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "Opción": "Solo el motor",
            "Cómo conseguirlo": "`pip install vmlx`"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "Opción": "Web del motor",
            "Cómo conseguirlo": "[vmlx.net](https://vmlx.net)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "Versión revisada: 1.6.106, publicada el 26 de diciembre de 2026 según la página de versiones de GitHub. El autor publica los valores SHA-256 en la página de descarga y pide verificarlos antes de abrir. La app es gratis y sin cuenta; no se ha encontrado plan de pago."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "content": [
          "**Instala la app o el motor y elige un modelo.**"
        ],
        "numberedItems": [
          "Descarga el DMG de tu macOS en la [página de descarga](https://mlx.studio/download/) y comprueba su SHA-256.",
          "Arrastra MLX Studio a Aplicaciones y ábrela; el primer arranque prepara el motor vMLX.",
          "Descarga en la app un modelo MLX o JANG de Hugging Face o elige una carpeta local.",
          "Solo el motor: instálalo con `uv tool install vmlx` o `pipx install vmlx` ([README](https://github.com/jjang-ai/vmlx)).",
          "Servidor solo para este Mac: `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**MLX Studio solo funciona en Mac con Apple Silicon; el tamaño de los modelos que puedes ejecutar depende de tu memoria unificada.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Procesador",
            "Lo que dicen las fuentes": "Apple Silicon, M1 a M5; Intel no es compatible"
          },
          {
            "Elemento": "macOS",
            "Lo que dicen las fuentes": "14.5 o posterior para inferencia local; 14 o posterior para endpoints remotos"
          },
          {
            "Elemento": "Memoria",
            "Lo que dicen las fuentes": "Mínimo 8 GB, recomendado 16 GB o más"
          },
          {
            "Elemento": "Almacenamiento",
            "Lo que dicen las fuentes": "2 GB para la app más pesos de modelos y caché SSD opcional"
          },
          {
            "Elemento": "Modelos grandes",
            "Lo que dicen las fuentes": "El creador cita 128 GB para los mayores modelos de mezcla de expertos"
          },
          {
            "Elemento": "Solo el motor",
            "Lo que dicen las fuentes": "Python con `pip install vmlx`; en macOS 14 o posterior, `uv`, `pipx` o un entorno virtual"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones figuran en la web y en la documentación.**"
        ],
        "items": [
          "**Chat y herramientas.** Chat en streaming con paneles de razonamiento y 20 herramientas integradas para archivos, búsqueda, comandos de shell, git, descarga web y portapapeles, con controles de aprobación del espacio de trabajo.",
          "**Servidor de API local.** Un puerto sirve OpenAI Chat, OpenAI Responses, Anthropic Messages y Ollama, con configuración en un clic para Claude Code, Codex y Cursor.",
          "**Imagen y vídeo.** Generación y edición local de imágenes y generación de vídeo con una API al estilo OpenAI, con una larga lista de modelos cuantizados.",
          "**Entrada multimodal.** Se pueden arrastrar imágenes, audio y vídeo al chat para modelos que los admiten, y incluye reproducción de texto a voz.",
          "**Herramientas de modelos.** Un explorador de modelos MLX y JANG de Hugging Face, inspección de safetensors y un conversor local de GGUF.",
          "**Endpoints remotos.** Se puede conectar cualquier endpoint compatible con OpenAI o Anthropic y usarlo con el mismo chat y las mismas herramientas."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Según el autor, vMLX ejecuta modelos MLX desde un repositorio de Hugging Face o una carpeta local.**"
        ],
        "items": [
          "El [README](https://github.com/jjang-ai/vmlx) cita modelos de texto, visión, mezcla de expertos, embeddings, reordenación y audio.",
          "Incluye modelos cuantizados JANG y un conversor GGUF local.",
          "Un modelo demasiado grande para un Mac se reparte entre varios con `vmlx-worker` y `--distributed`."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**Usos habituales según la documentación del proyecto.**"
        ],
        "items": [
          "Chatear con un modelo local y dejarle buscar archivos o ejecutar comandos git con las herramientas.",
          "Apuntar un cliente de OpenAI a `http://localhost:8000/v1` con `vmlx serve` en marcha.",
          "Usar la pasarela de la app (puerto 8080) con la CLI de Ollama: `OLLAMA_HOST=http://localhost:8080`.",
          "Generar imágenes tras `pip install \"vmlx[image]\"`, por ejemplo con `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el creador, toda la inferencia de texto, visión, imagen y vídeo se ejecuta en tu Mac y solo hace falta internet para descargar modelos.** Los endpoints remotos son opcionales, y entonces tus prompts van a ese proveedor; las herramientas integradas de búsqueda y descarga web también contactan con la web cuando se ejecutan.",
          "La web no tiene política de privacidad, así que no se encontró qué más guarda o envía la app; la política de seguridad del proyecto indica que los ajustes secretos, como las claves de API, son solo de escritura en la mensajería interna de la app. La dirección por defecto del servidor independiente se describe en «Antes de instalar»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones de los responsables del proyecto, no resultados de auditoría."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Revísalos con el README y la página de descarga.**"
        ],
        "items": [
          "**Un `pip install` sin más en macOS 14 o posterior:** falla con «externally-managed-environment»; usa `uv`, `pipx` o un entorno virtual.",
          "**Elegir mal el DMG:** la versión Tahoe requiere macOS 26.2; usa la Sequoia desde 14.5.",
          "**Confundir puertos:** `vmlx serve` usa 8000 y la pasarela de la app 8080.",
          "**Quedarse en una versión antigua:** la [política de seguridad](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) recomienda actualizar las versiones anteriores a 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Propietarios de Mac con Apple Silicon** que quieren una app gratuita para chat local, generación de imágenes y una API local.",
          "**Desarrolladores que usan Claude Code, Codex o Cursor** y quieren un endpoint local compatible con OpenAI o Anthropic en su Mac.",
          "**Personas que ya ejecutan modelos MLX** y quieren una app gráfica con explorador de Hugging Face y conversor."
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
            "App": "[oMLX](/es/power-local-llm/omlx-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Servidor de inferencia MLX con caché SSD paginada, creado para impulsar agentes de programación locales"
          },
          {
            "App": "[Rapid-MLX](/es/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Motor compatible con OpenAI para Apple Silicon, creado como backend de herramientas de programación"
          },
          {
            "App": "[mlxcel](/es/power-local-llm/mlxcel-review)",
            "Plataformas": "Mac, Linux, Windows",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Runtime nativo en Rust para Apple Silicon y NVIDIA CUDA"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietaria",
            "Diferencia clave": "App de escritorio de código cerrado con explorador de modelos y modo servidor"
          }
        ],
        "note": "Los datos de otras apps cambian a menudo; confirma precio, licencia y plataformas en la página de cada una."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿MLX Studio es lo mismo que vMLX?",
            "a": "Según el creador, no: MLX Studio es la app de escritorio y vMLX es el motor de inferencia de código abierto que lleva dentro, que también puedes ejecutar solo con pip."
          },
          {
            "q": "¿Funciona MLX Studio sin internet?",
            "a": "La web dice que solo las descargas de modelos necesitan internet; las herramientas de búsqueda y lectura web requieren conexión."
          },
          {
            "q": "¿Se puede acceder al servidor local desde otros dispositivos?",
            "a": "La referencia de configuración da 0.0.0.0 como host por defecto del servidor independiente y ninguna clave API; define `--host 127.0.0.1` o una `--api-key` si quieres restringirlo."
          },
          {
            "q": "¿Funciona en un Mac con Intel o en Windows?",
            "a": "No. El creador indica solo Mac con Apple Silicon y dice que los Mac con Intel no son compatibles."
          },
          {
            "q": "¿Quién hace MLX Studio y cuál es la última versión?",
            "a": "La web acredita a Eric Jinho Jang. La última versión al revisar es [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106), publicada el 26 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "MLX Studio merece una prueba si tienes un Mac con Apple Silicon y quieres chat, herramientas de código, imágenes y una API local para Claude Code, Codex y Cursor, gratis, con el código publicado bajo Apache-2.0 y un aviso de uso que excluye a dos empresas nombradas. Verifica la suma de control, define host y clave API si sirves el motor y revisa las aprobaciones antes de dar a un modelo acceso a archivos y shell."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de MLX Studio](https://mlx.studio/) — resumen del producto, funciones y cifras del creador, consultada el 1 de enero de 2027.",
          "[Página de descarga](https://mlx.studio/download/) — compilaciones, requisitos y declaración de firma.",
          "[vMLX en GitHub](https://github.com/jjang-ai/vmlx) — README, licencia Apache-2.0, SECURITY.md y versión v1.6.106.",
          "[Referencia de configuración](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — valores por defecto de host y clave de API.",
          "[Versión v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — notas de versión y archivos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de oMLX](/es/power-local-llm/omlx-review) — un servidor de inferencia MLX con caché SSD paginada.",
          "[Reseña de Rapid-MLX](/es/power-local-llm/rapid-mlx-review) — un motor compatible con OpenAI para Apple Silicon.",
          "[Reseña de mlxcel](/es/power-local-llm/mlxcel-review) — un runtime en Rust para Apple Silicon y NVIDIA CUDA.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio de código cerrado con explorador de modelos."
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio Review : app vMLX gratuite avec API locale",
    "seoTitle": "MLX Studio Review : app vMLX gratuite avec API locale",
    "intro": "MLX Studio est une app Mac gratuite qui, selon son éditeur, exécute chat, outils de code, génération d’images et de vidéos et un serveur d’API local sur Apple Silicon avec le moteur open source vMLX. Cet article s’appuie sur le site, la page de téléchargement, la documentation GitHub et les notes de version, lus le 1er janvier 2027.",
    "metaDescription": "MLX Studio exécute chat, outils de code et images sur Apple Silicon, avec une seule API pour Claude Code, Codex et Cursor. Installation et prérequis.",
    "twitterDescription": "App Mac gratuite : chat local, code, images et une API pour Claude Code, Codex et Cursor.",
    "audience": "Les propriétaires de Mac Apple Silicon qui veulent une app gratuite pour le chat local, le code, les images et une API locale pour Claude Code, Codex et Cursor.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis MLX Studio",
    "targetKeywords": [
      "avis mlx studio",
      "mlx studio",
      "vmlx",
      "avis vmlx",
      "mlx studio apple silicon",
      "mlx studio ia locale",
      "mlx studio vs lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio est une app Mac gratuite dont le serveur local, selon l’éditeur, parle les API d’OpenAI, d’Anthropic et d’Ollama sur un seul port, pour que des outils comme Claude Code, Codex et Cursor utilisent des modèles exécutés sur votre Mac.** La même app propose chat en continu, 20 outils intégrés et génération d’images et de vidéos (version 1.6.106, 26 décembre 2026).",
    "quickAnswerTop": {
      "fr": {
        "question": "MLX Studio est-il de l’IA locale ?",
        "answer": "Selon le site, oui : l’inférence texte, vision, image et vidéo tourne sur votre Mac et Internet ne sert qu’à télécharger les modèles. Vous pouvez aussi relier des points d’accès distants compatibles OpenAI ou Anthropic et utiliser la recherche web.",
        "bullets": [
          "Il faut un Mac Apple Silicon (M1 à M5) avec macOS 14.5 ou plus récent et au moins 8 Go de mémoire unifiée.",
          "Installation par un DMG que l’éditeur dit signé et notarié ; le moteur s’installe aussi seul.",
          "L’app et le moteur vMLX sont sous licence Apache-2.0, avec un avis qui interdit à deux entreprises nommées d’utiliser ou d’adapter le code.",
          "Selon l’éditeur, elle est gratuite et sans compte."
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
        "label": "Avant d’installer MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que MLX Studio ?",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installation pas à pas",
        "anchor": "setup"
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
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "À qui il s’adresse",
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
            "text": "MLX Studio est une app Mac gratuite qui exécute des modèles d’IA locaux sur Apple Silicon avec le moteur open source vMLX, avec chat, outils de programmation, génération d’images et de vidéos et une API locale."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez un DMG, laissez l’app configurer son moteur, choisissez un modèle sur Hugging Face et discutez, ou vous lancez le moteur avec pip et pointez d’autres outils vers son API locale."
          }
        ],
        "items": [
          "La version 1.6.106 est parue le 26 décembre 2026.",
          "Installation : un DMG par génération de macOS, ou le moteur vMLX depuis PyPI ; le premier lancement prépare le moteur.",
          "Modèles : les modèles MLX et JANG de Hugging Face tournent en local, les points d’accès distants sont facultatifs.",
          "Selon l’éditeur, une API locale sert les clients OpenAI, Anthropic et Ollama.",
          "Auteur : Eric Jinho Jang ; les DMG sont signés au nom de ShieldStack LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur les pages du projet. PromptQuorum n’a pas pris MLX Studio en main ; les affirmations sur la vitesse, la sécurité et la confidentialité sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer MLX Studio",
        "content": "**Avant de lancer l’app, vérifiez les réglages réseau du serveur autonome et les droits des outils.**",
        "items": [
          "Vérifiez les réglages du serveur : selon la [référence de configuration](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), la commande `vmlx serve` utilise l’hôte 0.0.0.0, qui accepte les connexions d’autres appareils, et `--api-key` n’est pas défini par défaut.",
          "Exploitant : le site n’a ni politique de confidentialité, ni mentions légales, ni page de présentation, nomme Eric Jinho Jang comme auteur et ne donne ni adresse ni pays ; la [page de téléchargement](https://mlx.studio/download/) désigne ShieldStack LLC comme signataire Developer ID.",
          "**Avis de licence :** le fichier de licence est Apache-2.0, mais le [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) et le [fichier NOTICE](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) ajoutent que deux entreprises qu’ils nomment ne sont pas autorisées à utiliser, copier ou adapter le code de vMLX ou de MLX Studio. Si votre organisation compte sur les seuls termes d’Apache-2.0, lisez d’abord cet avis.",
          "Limites connues : les Mac Intel ne sont pas pris en charge, l’inférence locale exige macOS 14.5 ou plus récent, et l’éditeur indique 8 Go de mémoire unifiée au minimum et 16 Go ou plus recommandés.",
          "Droits : les outils intégrés peuvent lire, écrire, déplacer et supprimer des fichiers et lancer des commandes shell ; le site indique que les autorisations de l’espace de travail les contrôlent.",
          "Alternatives : [oMLX](/fr/power-local-llm/omlx-review), [Rapid-MLX](/fr/power-local-llm/rapid-mlx-review), [mlxcel](/fr/power-local-llm/mlxcel-review) ou [LM Studio](/fr/power-local-llm/lm-studio-review), selon que vous voulez un moteur orienté serveur, un runtime en Rust ou une app mûre à code fermé."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "Qu’est-ce que MLX Studio ?",
        "content": [
          "**MLX Studio est l’app de bureau et vMLX le moteur d’inférence qu’elle contient ; selon l’éditeur, les deux sont livrés comme un seul projet.** L’app réunit un chat en streaming avec panneaux de raisonnement, 20 outils intégrés pour les fichiers, la recherche, le shell, git, le web et le presse-papiers, des studios d’images et de vidéos, un navigateur de modèles Hugging Face, un convertisseur GGUF et JANG et un serveur d’API sur un seul port pour Claude Code, Codex et Cursor.",
          "Elle est publiée sur [mlx.studio](https://mlx.studio/) et sur [GitHub](https://github.com/jjang-ai/vmlx), et le pied de page du site cite Eric Jinho Jang. PromptQuorum traite l’app et le moteur comme une seule entrée, car l’éditeur fait de même."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**MLX Studio se télécharge en DMG depuis le site de l’éditeur ou GitHub Releases, et le moteur vMLX peut aussi s’installer avec pip.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac, macOS 26.2 ou plus récent",
            "Comment l’obtenir": "[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "Option": "Mac, macOS 14.5 à 15",
            "Comment l’obtenir": "[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "Option": "Page de téléchargement",
            "Comment l’obtenir": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "Option": "Moteur seul",
            "Comment l’obtenir": "`pip install vmlx`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "Option": "Site du moteur",
            "Comment l’obtenir": "[vmlx.net](https://vmlx.net)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "Version examinée : 1.6.106, publiée le 26 décembre 2026 selon la page de version GitHub. L’éditeur indique les empreintes SHA-256 sur sa page de téléchargement et demande de les vérifier avant ouverture. L’app est gratuite et sans compte ; aucune formule payante n’a été trouvée."
      },
      "setup": {
        "id": "setup",
        "title": "Installation pas à pas",
        "content": [
          "**Installez l’app ou le moteur, puis choisissez un modèle.**"
        ],
        "numberedItems": [
          "Téléchargez le DMG de votre macOS sur la [page de téléchargement](https://mlx.studio/download/) et vérifiez son SHA-256.",
          "Glissez MLX Studio dans Applications et ouvrez-le ; le premier lancement prépare le moteur vMLX.",
          "Téléchargez un modèle MLX ou JANG de Hugging Face dans l’app, ou choisissez un dossier local.",
          "Moteur seul : installez-le avec `uv tool install vmlx` ou `pipx install vmlx` ([README](https://github.com/jjang-ai/vmlx)).",
          "Serveur réservé à ce Mac : `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**MLX Studio ne tourne que sur les Mac Apple Silicon ; la taille des modèles que vous pouvez exécuter dépend de votre mémoire unifiée.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Processeur",
            "Ce que disent les sources": "Apple Silicon, M1 à M5 ; Intel non pris en charge"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "14.5 ou plus récent en local ; 14 ou plus récent pour les points d’accès distants"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "8 Go minimum, 16 Go ou plus recommandés"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "2 Go pour l’app plus poids des modèles et cache SSD facultatif"
          },
          {
            "Élément": "Gros modèles",
            "Ce que disent les sources": "L’éditeur cite 128 Go pour les plus grands modèles à mélange d’experts"
          },
          {
            "Élément": "Moteur seul",
            "Ce que disent les sources": "Python avec `pip install vmlx` ; sous macOS 14 et plus, `uv`, `pipx` ou un environnement virtuel"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions figurent sur le site et dans la documentation.**"
        ],
        "items": [
          "**Chat et outils.** Chat en streaming avec panneaux de raisonnement et 20 outils intégrés pour les fichiers, la recherche, les commandes shell, git, la récupération web et le presse-papiers, avec contrôles d’approbation de l’espace de travail.",
          "**Serveur d’API local.** Un seul port sert OpenAI Chat, OpenAI Responses, Anthropic Messages et Ollama, avec configuration en un clic pour Claude Code, Codex et Cursor.",
          "**Images et vidéos.** Génération et retouche d’images en local et génération de vidéos avec une API de style OpenAI, avec une longue liste de modèles quantifiés.",
          "**Entrée multimodale.** On peut déposer images, audio et vidéo dans le chat pour les modèles qui les acceptent, et la lecture vocale du texte est intégrée.",
          "**Outils de modèles.** Un navigateur de modèles MLX et JANG sur Hugging Face, l’inspection de safetensors et un convertisseur GGUF local.",
          "**Points d’accès distants.** Tout point d’accès compatible OpenAI ou Anthropic peut être connecté et utilisé avec le même chat et les mêmes outils."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Selon l’éditeur, vMLX exécute des modèles MLX depuis un dépôt Hugging Face ou un dossier local.**"
        ],
        "items": [
          "Le [README](https://github.com/jjang-ai/vmlx) cite des modèles de texte, vision, mélange d’experts, plongements, reclassement et audio.",
          "Des modèles quantifiés JANG et un convertisseur GGUF local sont inclus.",
          "Un modèle trop grand pour un Mac se répartit sur plusieurs Mac avec `vmlx-worker` et `--distributed`."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Usages courants tirés de la documentation du projet.**"
        ],
        "items": [
          "Discuter avec un modèle local et lui faire chercher des fichiers ou lancer des commandes git via les outils intégrés.",
          "Pointer un client OpenAI vers `http://localhost:8000/v1` quand `vmlx serve` tourne.",
          "Utiliser la passerelle de l’app (port 8080 par défaut) avec la CLI Ollama : `OLLAMA_HOST=http://localhost:8080`.",
          "Générer des images après `pip install \"vmlx[image]\"`, par exemple avec `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, toute l’inférence de texte, de vision, d’images et de vidéos s’exécute sur votre Mac et Internet ne sert qu’à télécharger des modèles.** Les points d’accès distants sont facultatifs, et vos prompts partent alors chez ce fournisseur ; les outils intégrés de recherche et de récupération web contactent aussi le web quand ils s’exécutent.",
          "Le site n’a pas de politique de confidentialité, on n’a donc pas trouvé ce que l’app stocke ou envoie d’autre ; la politique de sécurité du projet indique que les réglages secrets, comme les clés d’API, sont en écriture seule dans la messagerie interne de l’app. L’adresse par défaut du serveur autonome est décrite sous « Avant d’installer »."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations des mainteneurs, non des résultats d’audit."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**Vérifiez ces points avec le README et la page de téléchargement.**"
        ],
        "items": [
          "**Un simple `pip install` sous macOS 14 ou plus :** il échoue avec « externally-managed-environment » ; utilisez `uv`, `pipx` ou un environnement virtuel.",
          "**Mauvais DMG :** la version Tahoe exige macOS 26.2 ; prenez la version Sequoia à partir de 14.5.",
          "**Confondre les ports :** `vmlx serve` utilise 8000, la passerelle de l’app 8080.",
          "**Garder une vieille version :** la [politique de sécurité](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) conseille de mettre à jour les versions antérieures à 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les propriétaires de Mac Apple Silicon** qui veulent une app gratuite pour le chat local, la génération d’images et une API locale.",
          "**Les développeurs qui utilisent Claude Code, Codex ou Cursor** et veulent un point d’accès local compatible OpenAI ou Anthropic sur leur Mac.",
          "**Les personnes qui exécutent déjà des modèles MLX** et veulent une app graphique avec navigateur Hugging Face et convertisseur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[oMLX](/fr/power-local-llm/omlx-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Serveur d’inférence MLX avec cache SSD paginé, conçu pour alimenter des agents de code locaux"
          },
          {
            "App": "[Rapid-MLX](/fr/power-local-llm/rapid-mlx-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Moteur compatible OpenAI pour Apple Silicon, conçu comme backend d’outils de programmation"
          },
          {
            "App": "[mlxcel](/fr/power-local-llm/mlxcel-review)",
            "Plateformes": "Mac, Linux, Windows",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Runtime natif en Rust pour Apple Silicon et NVIDIA CUDA"
          },
          {
            "App": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence clé": "App de bureau à code fermé avec navigateur de modèles et mode serveur"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur la page de chaque app."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "MLX Studio est-il la même chose que vMLX ?",
            "a": "Selon l’éditeur, non : MLX Studio est l’app de bureau et vMLX le moteur d’inférence open source qu’elle contient, que l’on peut aussi exécuter seul avec pip."
          },
          {
            "q": "MLX Studio fonctionne-t-il sans internet ?",
            "a": "Le site indique que seuls les téléchargements de modèles exigent Internet ; les outils de recherche et de récupération web ont besoin d’une connexion."
          },
          {
            "q": "Le serveur local est-il accessible depuis d’autres appareils ?",
            "a": "La référence de configuration donne 0.0.0.0 comme hôte par défaut du serveur autonome et aucune clé API ; définissez `--host 127.0.0.1` ou une `--api-key` pour le restreindre."
          },
          {
            "q": "Fonctionne-t-il sur un Mac Intel ou sous Windows ?",
            "a": "Non. L’éditeur ne cite que les Mac Apple Silicon et dit que les Mac Intel ne sont pas pris en charge."
          },
          {
            "q": "Qui fait MLX Studio, et quelle est la dernière version ?",
            "a": "Le site crédite Eric Jinho Jang. La dernière version au moment de la vérification est [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106), publiée le 26 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MLX Studio mérite un essai si vous avez un Mac Apple Silicon et voulez chat, outils de code, images et une API locale utilisable par Claude Code, Codex et Cursor, le tout gratuit, avec un code publié sous Apache-2.0 et un avis d’usage qui exclut deux entreprises nommées. Vérifiez l’empreinte, définissez un hôte et une clé API si vous servez le moteur, et contrôlez les autorisations avant de donner à un modèle l’accès aux fichiers et au shell."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de MLX Studio](https://mlx.studio/) — présentation du produit, fonctions et chiffres de l’éditeur, consultés le 1er janvier 2027.",
          "[Page de téléchargement](https://mlx.studio/download/) — versions, prérequis et déclaration de signature.",
          "[vMLX sur GitHub](https://github.com/jjang-ai/vmlx) — README, licence Apache-2.0, SECURITY.md et version v1.6.106.",
          "[Référence de configuration](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — valeurs par défaut de l’hôte et de la clé d’API.",
          "[Version v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — notes de version et fichiers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur oMLX](/fr/power-local-llm/omlx-review) — un serveur d’inférence MLX avec cache SSD paginé.",
          "[Avis sur Rapid-MLX](/fr/power-local-llm/rapid-mlx-review) — un moteur compatible OpenAI pour Apple Silicon.",
          "[Avis sur mlxcel](/fr/power-local-llm/mlxcel-review) — un runtime en Rust pour Apple Silicon et NVIDIA CUDA.",
          "[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une app de bureau à code fermé avec navigateur de modèles."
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studioレビュー：無料のローカルAI",
    "seoTitle": "MLX Studioレビュー：無料のローカルAI",
    "intro": "MLX Studioは、開発元によると、オープンソースのvMLXエンジンでApple Silicon上にチャット、コーディングツール、画像・動画生成、ローカルAPIサーバーを動かす無料のMacアプリです。本レビューは公式サイト、ダウンロードページ、GitHubのドキュメント、リリースノートを2027年1月1日に確認して書いています。",
    "metaDescription": "MLX StudioはApple Silicon上でチャット、コーディングツール、画像生成を動かし、1つのAPIでClaude Code、Codex、Cursorに接続できます。導入手順と必要環境を解説。",
    "twitterDescription": "無料のMacアプリ。ローカルチャット、コーディング、画像生成、各ツール向けAPI。",
    "audience": "Apple SiliconのMacで、ローカルチャット、コーディングツール、画像生成、Claude CodeやCodex、Cursor向けのローカルAPIを無料の1つのアプリで使いたい人。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLX Studio レビュー",
    "targetKeywords": [
      "mlx studio レビュー",
      "mlx studio",
      "vmlx",
      "vmlx レビュー",
      "mlx studio apple silicon",
      "mlx studio ローカルai",
      "mlx studio lm studio 比較"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studioは無料のMacアプリで、開発元によるとローカルサーバーが1つのポートでOpenAI、Anthropic、OllamaのAPIに対応するため、Claude Code、Codex、CursorなどがMac上のモデルを使えます。** 同じアプリにストリーミングチャット、20の内蔵ツール、画像・動画生成があります（バージョン1.6.106、2026年12月26日）。",
    "quickAnswerTop": {
      "ja": {
        "question": "MLX Studioはローカル AIですか？",
        "answer": "公式サイトによると、そうです。テキスト、画像認識、画像・動画の推論はMac上で動き、インターネットはモデルの入手時だけ必要です。OpenAI互換やAnthropicの外部エンドポイント接続やWeb検索も使えます。",
        "bullets": [
          "Apple Silicon（M1〜M5）のMac、macOS 14.5以降、8 GB以上のユニファイドメモリが必要です。",
          "DMGで導入します。開発元によると署名と公証済みです。エンジン単体でも導入できます。",
          "アプリとvMLXエンジンはApache-2.0ライセンスですが、名指しされた2社にはコードの利用や改変を認めないという注記があります。",
          "開発元によると無料で、アカウントは不要です。"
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
        "label": "MLX Studioをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "MLX Studioとは",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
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
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "MLX Studioは、オープンソースのvMLXエンジンでApple Silicon上のローカルAIモデルを動かす無料のMacアプリで、チャット、コーディング用ツール、画像・動画生成、ローカルAPIを備えます。"
          },
          {
            "type": "plain-terms",
            "text": "DMGをダウンロードしてアプリにエンジンを設定させ、Hugging Faceからモデルを選んでチャットします。pipでエンジンだけを動かし、ほかのツールからそのローカルAPIを使うこともできます。"
          }
        ],
        "items": [
          "バージョン1.6.106は2026年12月26日に公開されました。",
          "導入：macOSの世代ごとのDMG、またはPyPIのvMLXエンジン。初回起動でエンジンを準備します。",
          "モデル：Hugging FaceのMLX・JANGモデルがローカルで動き、外部接続は任意です。",
          "開発元によると、1つのローカルAPIがOpenAI、Anthropic、Ollamaのクライアントに対応します。",
          "作者：Eric Jinho Jang。DMGはShieldStack LLC名義で署名されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトの公開情報に基づきます。PromptQuorumはMLX Studioを実機で試していません。速度、安全性、プライバシーの説明はプロジェクトによるものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MLX Studioをインストールする前に",
        "content": "**起動前に、単体サーバーのネットワーク既定値とツールの権限を確認してください。**",
        "items": [
          "サーバー設定の確認：[設定リファレンス](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)によると、`vmlx serve`はホスト0.0.0.0を使い他の機器からの接続を受け付けます。`--api-key`は既定で未設定です。",
          "運営者：サイトにはプライバシーポリシー、運営者情報、会社概要ページがなく、作者はEric Jinho Jangと記載され、住所や国の記載はありません。[ダウンロードページ](https://mlx.studio/download/)はDeveloper IDの署名者をShieldStack LLCとしています。",
          "**ライセンスの注記：**ライセンスファイルはApache-2.0ですが、[README](https://github.com/jjang-ai/vmlx#license--attribution-notice)と[NOTICEファイル](https://github.com/jjang-ai/vmlx/blob/main/NOTICE)は、そこに名指しされた2社がvMLXやMLX Studioのコードを利用・複製・改変することを認めないと追記しています。素のApache-2.0条件を前提にする組織では、先に注記を読んでください。",
          "既知の制限：Intel Macは非対応で、ローカル推論にはmacOS 14.5以降が必要です。開発元は最小8 GB、推奨16 GB以上の統合メモリを挙げています。",
          "権限：内蔵ツールはファイルの読み書き、移動、削除とシェルコマンド実行ができます。公式サイトによると、ワークスペースの承認設定で制御します。",
          "代替ツール：サーバー重視のエンジンなら[oMLX](/ja/power-local-llm/omlx-review)や[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)、Rust製ランタイムなら[mlxcel](/ja/power-local-llm/mlxcel-review)、成熟したクローズドソースのアプリなら[LM Studio](/ja/power-local-llm/lm-studio-review)。"
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "MLX Studioとは",
        "content": [
          "**MLX Studioはデスクトップアプリで、vMLXはその中にある推論エンジンです。開発元によると、両者は1つのプロジェクトとして配布されます。** アプリには、推論過程パネル付きのストリーミングチャット、ファイル・検索・シェル・git・Web・クリップボード向けの20個の内蔵ツール、画像・動画スタジオ、Hugging Faceのモデルブラウザー、GGUFとJANGの変換ツール、Claude Code、Codex、Cursor向けの単一ポートのAPIサーバーが入っています。",
          "[mlx.studio](https://mlx.studio/)と[GitHub](https://github.com/jjang-ai/vmlx)で公開されており、サイトのフッターにはEric Jinho Jangの名前があります。開発元が1つのプロジェクトとして扱っているため、PromptQuorumもアプリとエンジンを1つの項目として扱います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**MLX Studioは開発元のサイトまたはGitHub ReleasesからDMGをダウンロードします。vMLXエンジンはpipでもインストールできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac（macOS 26.2以降）",
            "入手方法": "[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "項目": "Mac（macOS 14.5〜15）",
            "入手方法": "[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "項目": "ダウンロードページ",
            "入手方法": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "項目": "エンジンのみ",
            "入手方法": "`pip install vmlx`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "項目": "エンジンのサイト",
            "入手方法": "[vmlx.net](https://vmlx.net)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "確認したバージョン：1.6.106（GitHubのリリースページによると2026年12月26日公開）。開発元はダウンロードページにSHA-256値を掲載し、開く前の照合を案内しています。無料でアカウントは不要、有料プランは見つかりませんでした。"
      },
      "setup": {
        "id": "setup",
        "title": "導入手順",
        "content": [
          "**アプリかエンジンを入れて、モデルを選びます。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://mlx.studio/download/)から自分のmacOS向けDMGを入手し、SHA-256を照合します。",
          "MLX Studioをアプリケーションに移して起動します。初回起動でvMLXエンジンを準備します。",
          "アプリ内でHugging FaceのMLXかJANGモデルを入手するか、ローカルのモデルフォルダを選びます。",
          "エンジンのみなら`uv tool install vmlx`か`pipx install vmlx`で入れます（[README](https://github.com/jjang-ai/vmlx)）。",
          "このMac専用のサーバーは`vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`で起動します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**MLX StudioはApple Silicon搭載のMacでのみ動きます。動かせるモデルの大きさは統合メモリによって決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "プロセッサー",
            "情報源の記述": "Apple Silicon（M1〜M5）。Intelは非対応"
          },
          {
            "項目": "macOS",
            "情報源の記述": "ローカル推論は14.5以降、リモートエンドポイントは14以降"
          },
          {
            "項目": "メモリ",
            "情報源の記述": "最小8 GB、推奨16 GB以上"
          },
          {
            "項目": "ストレージ",
            "情報源の記述": "アプリに2 GB、ほかにモデルの重みと任意のSSDキャッシュ"
          },
          {
            "項目": "大型モデル",
            "情報源の記述": "開発元は最大級のMoEモデルに128 GBを挙げています"
          },
          {
            "項目": "エンジンのみ",
            "情報源の記述": "Pythonで`pip install vmlx`。macOS 14以降では`uv`、`pipx`、仮想環境を使用"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**公式サイトとドキュメントに記載された機能です。**"
        ],
        "items": [
          "**チャットとツール。** 推論過程パネル付きのストリーミングチャットと、ファイル作業、検索、シェルコマンド、git、Web取得、クリップボードの20個の内蔵ツール。ワークスペースの承認設定があります。",
          "**ローカルAPIサーバー。** 1つのポートでOpenAI Chat、OpenAI Responses、Anthropic Messages、Ollamaに対応し、Claude Code、Codex、Cursor向けにワンクリックで設定できます。",
          "**画像と動画。** ローカルでの画像生成・編集と、OpenAI形式のAPIによる動画生成。量子化モデルが多数用意されています。",
          "**マルチモーダル入力。** 対応モデル向けに画像、音声、動画をチャットへドロップでき、テキスト読み上げも内蔵です。",
          "**モデルツール。** Hugging FaceのMLXモデルとJANGモデルのブラウザー、safetensorsの検査、ローカルのGGUF変換。",
          "**リモートエンドポイント。** OpenAI互換またはAnthropicのエンドポイントを接続し、同じチャットとツールで使えます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**開発元によると、vMLXはHugging Faceのリポジトリやローカルフォルダから MLX モデルを実行します。**"
        ],
        "items": [
          "[README](https://github.com/jjang-ai/vmlx)にはテキスト、画像認識、MoE、埋め込み、再順位付け、音声のモデルが挙げられています。",
          "JANG量子化モデルとローカルのGGUF変換ツールがあります。",
          "1台に収まらないモデルは`vmlx-worker`と`--distributed`で複数のMacに分割できます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**プロジェクトのドキュメントにある使い方です。**"
        ],
        "items": [
          "ローカルモデルと会話し、内蔵ツールでファイル検索やgit操作をさせる。",
          "`vmlx serve`の起動中、OpenAIクライアントを`http://localhost:8000/v1`に向ける。",
          "アプリのゲートウェイ（既定8080）をOllama CLIで使う：`OLLAMA_HOST=http://localhost:8080`。",
          "`pip install \"vmlx[image]\"`の後、`vmlx serve z-image-turbo`などで画像を生成する。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると、テキスト、画像認識、画像生成、動画生成の推論はすべてMac上で動き、インターネットが必要なのはモデルのダウンロードだけです。** リモートエンドポイントは任意で、使うとプロンプトはその事業者へ送られます。内蔵のWeb検索・取得ツールも、実行時にはWebへ接続します。",
          "サイトにプライバシーポリシーがないため、アプリがこれ以外に何を保存・送信するかは確認できませんでした。プロジェクトのセキュリティポリシーは、APIキーなどの秘密設定はアプリ内部のやり取りで書き込み専用だと述べています。単体サーバーの初期アドレスは「インストールする前に」に書いています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明であり、監査結果ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**READMEとダウンロードページで確認できる点です。**"
        ],
        "items": [
          "**macOS 14以降で素の`pip install`：** 「externally-managed-environment」で失敗します。`uv`、`pipx`、仮想環境を使います。",
          "**DMGの選び間違い：** Tahoe版はmacOS 26.2以降が必要です。14.5以降はSequoia版を使います。",
          "**ポートの取り違え：** `vmlx serve`は8000、アプリのゲートウェイは8080です。",
          "**古い版を使い続ける：** [セキュリティポリシー](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md)は1.6.89未満からの更新を勧めています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Apple SiliconのMacを持つ人**で、ローカルチャット、画像生成、ローカルAPIを1つの無料アプリで使いたい人。",
          "**Claude Code、Codex、Cursorを使う開発者**で、MacにOpenAI互換またはAnthropic互換のローカルエンドポイントがほしい人。",
          "**すでにMLXモデルを動かしている人**で、Hugging Faceブラウザーと変換ツール付きのGUIアプリがほしい人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "料金／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[oMLX](/ja/power-local-llm/omlx-review)",
            "対応OS": "Mac",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "ページ化されたSSDキャッシュを持つMLX推論サーバー。ローカルのコーディングエージェント向け"
          },
          {
            "アプリ": "[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)",
            "対応OS": "Mac",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "Apple Silicon向けのOpenAI互換エンジン。コーディングツールのバックエンドとして作られている"
          },
          {
            "アプリ": "[mlxcel](/ja/power-local-llm/mlxcel-review)",
            "対応OS": "Mac、Linux、Windows",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "Apple SiliconとNVIDIA CUDA向けのRustネイティブのランタイム"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／プロプライエタリ",
            "主な違い": "モデルブラウザーとサーバーモードを備えたクローズドソースのデスクトップアプリ"
          }
        ],
        "note": "他製品の情報は変わりやすいため、価格、ライセンス、対応環境は各製品ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "MLX StudioとvMLXは同じものですか？",
            "a": "開発元によると別物です。MLX Studioはデスクトップアプリで、vMLXはその中にあるオープンソースの推論エンジンで、pipで単体でも動かせます。"
          },
          {
            "q": "MLX Studioはインターネットなしで動きますか？",
            "a": "公式サイトによると、インターネットが必要なのはモデルのダウンロードだけです。Web検索や取得ツールには接続が必要です。"
          },
          {
            "q": "ローカルサーバーはほかの機器から届きますか？",
            "a": "設定リファレンスでは単体サーバーの既定ホストは0.0.0.0で、APIキーは既定でありません。制限するには`--host 127.0.0.1`か`--api-key`を指定します。"
          },
          {
            "q": "IntelのMacやWindowsで動きますか？",
            "a": "いいえ。開発元はApple SiliconのMacだけを挙げ、Intel Macは非対応だと述べています。"
          },
          {
            "q": "MLX Studioを作っているのは誰で、最新バージョンは何ですか？",
            "a": "公式サイトはEric Jinho Jangを作者としています。確認時点の最新版は[v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106)（2026年12月26日公開）です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "MLX Studioは、Apple SiliconのMacでチャット、コーディングツール、画像生成、Claude CodeやCodex、Cursorで使えるローカルAPIを無料で揃えたい人（ソースはApache-2.0で公開、名指しの2社を除外する利用注記あり）に試す価値があります。チェックサムを照合し、エンジンを公開する場合はホストとAPIキーを設定し、ファイルやシェルの権限を与える前に承認設定を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[MLX Studio公式サイト](https://mlx.studio/) — 製品概要、機能、開発元の数値。2027年1月1日に確認。",
          "[ダウンロードページ](https://mlx.studio/download/) — ビルド、要件、署名に関する記述。",
          "[GitHubのvMLX](https://github.com/jjang-ai/vmlx) — README、Apache-2.0ライセンス、SECURITY.md、リリースv1.6.106。",
          "[設定リファレンス](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — サーバーのホストとAPIキーの初期値。",
          "[リリースv1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — リリースノートとファイル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[oMLXレビュー](/ja/power-local-llm/omlx-review) — ページ化されたSSDキャッシュを持つMLX推論サーバー。",
          "[Rapid-MLXレビュー](/ja/power-local-llm/rapid-mlx-review) — Apple Silicon向けのOpenAI互換エンジン。",
          "[mlxcelレビュー](/ja/power-local-llm/mlxcel-review) — Apple SiliconとNVIDIA CUDA向けのRustランタイム。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザーを備えたクローズドソースのデスクトップアプリ。"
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio Review: app vMLX grátis com API local",
    "seoTitle": "MLX Studio Review: app vMLX grátis com API local",
    "intro": "O MLX Studio é um app gratuito para Mac que, segundo o autor, executa chat, ferramentas de código, geração de imagens e vídeo e um servidor de API local no Apple Silicon com o motor de código aberto vMLX. Esta análise se baseia no site, na página de download, na documentação do GitHub e nas notas de versão, lidas em 1º de janeiro de 2027.",
    "metaDescription": "O MLX Studio roda chat, ferramentas de código e imagens no Apple Silicon, com uma só API para Claude Code, Codex e Cursor. Instalação e requisitos.",
    "twitterDescription": "App grátis para Mac: chat local, código, imagens e uma API para Claude Code, Codex e Cursor.",
    "audience": "Donos de Mac com Apple Silicon que querem um app grátis para chat local, ferramentas de código, imagens e uma API local para Claude Code, Codex e Cursor.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do MLX Studio",
    "targetKeywords": [
      "análise mlx studio",
      "mlx studio",
      "vmlx",
      "análise vmlx",
      "mlx studio apple silicon",
      "mlx studio ia local",
      "mlx studio vs lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O MLX Studio é um app gratuito para Mac cujo servidor local, segundo o autor, fala as APIs da OpenAI, Anthropic e Ollama em uma só porta, para que ferramentas como Claude Code, Codex e Cursor usem modelos rodando no seu Mac.** O mesmo app oferece chat em streaming, 20 ferramentas integradas e geração de imagens e vídeo (versão 1.6.106, 26 de dezembro de 2026).",
    "quickAnswerTop": {
      "pt": {
        "question": "O MLX Studio é IA local?",
        "answer": "Segundo o site, sim: a inferência de texto, visão, imagem e vídeo roda no seu Mac, e a internet só é necessária para baixar modelos. Também é possível conectar endpoints remotos compatíveis com OpenAI ou Anthropic e usar a busca na web.",
        "bullets": [
          "Requer um Mac com Apple Silicon (M1 a M5), macOS 14.5 ou mais novo e ao menos 8 GB de memória unificada.",
          "Instala-se por um DMG que o autor diz ser assinado e notarizado; o motor também pode ser instalado à parte.",
          "O app e o motor vMLX têm licença Apache-2.0, com um aviso que proíbe duas empresas nomeadas de usar ou adaptar o código.",
          "Segundo o autor, é grátis e não exige conta."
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
        "label": "Antes de instalar o MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o MLX Studio?",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Passos de instalação",
        "anchor": "setup"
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
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O MLX Studio é um app gratuito para Mac que roda modelos de IA locais no Apple Silicon com o motor de código aberto vMLX, com chat, ferramentas de programação, geração de imagens e vídeo e uma API local."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa um DMG, deixa o app configurar seu motor, escolhe um modelo do Hugging Face e conversa, ou roda o motor com pip e aponta outras ferramentas para a API local."
          }
        ],
        "items": [
          "A versão 1.6.106 foi publicada em 26 de dezembro de 2026.",
          "Instalação: um DMG por geração do macOS, ou o motor vMLX pelo PyPI; a primeira abertura prepara o motor.",
          "Modelos: modelos MLX e JANG do Hugging Face rodam localmente e endpoints remotos são opcionais.",
          "Segundo o autor, uma API local atende clientes OpenAI, Anthropic e Ollama.",
          "Autor: Eric Jinho Jang; os DMGs são assinados como ShieldStack LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nas páginas do projeto. O PromptQuorum não testou o MLX Studio na prática; as afirmações sobre velocidade, segurança e privacidade são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o MLX Studio",
        "content": "**Antes de rodar, confira os padrões de rede do servidor independente e as permissões das ferramentas.**",
        "items": [
          "Confira o servidor: segundo a [referência de configuração](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), o comando `vmlx serve` usa o host 0.0.0.0, que aceita conexões de outros aparelhos, e `--api-key` não vem definida.",
          "Operador: o site não tem política de privacidade, aviso legal nem página “sobre”, cita Eric Jinho Jang como autor e não informa endereço nem país; a [página de download](https://mlx.studio/download/) cita a ShieldStack LLC como assinante Developer ID.",
          "**Aviso de licença:** o arquivo de licença é Apache-2.0, mas o [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) e o [arquivo NOTICE](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) acrescentam que duas empresas ali nomeadas não podem usar, copiar nem adaptar o código do vMLX ou do MLX Studio. Se sua organização conta apenas com os termos do Apache-2.0, leia o aviso antes.",
          "Limites conhecidos: Macs Intel não são compatíveis, a inferência local exige macOS 14.5 ou posterior, e o criador indica 8 GB de memória unificada como mínimo e 16 GB ou mais como recomendado.",
          "Permissões: as ferramentas integradas podem ler, gravar, mover e apagar arquivos e executar comandos; segundo o site, as aprovações do espaço de trabalho os controlam.",
          "Alternativas: [oMLX](/pt/power-local-llm/omlx-review), [Rapid-MLX](/pt/power-local-llm/rapid-mlx-review), [mlxcel](/pt/power-local-llm/mlxcel-review) ou [LM Studio](/pt/power-local-llm/lm-studio-review), conforme você queira um motor voltado a servidor, um runtime em Rust ou um app maduro de código fechado."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "O que é o MLX Studio?",
        "content": [
          "**O MLX Studio é o app de desktop e o vMLX é o motor de inferência dentro dele; segundo o criador, os dois são distribuídos como um único projeto.** O app reúne chat em streaming com painéis de raciocínio, 20 ferramentas integradas para arquivos, busca, shell, git, web e área de transferência, estúdios de imagem e vídeo, um navegador de modelos do Hugging Face, um conversor GGUF e JANG e um servidor de API de uma única porta para Claude Code, Codex e Cursor.",
          "É publicado em [mlx.studio](https://mlx.studio/) e no [GitHub](https://github.com/jjang-ai/vmlx), e o rodapé do site credita Eric Jinho Jang. A PromptQuorum trata o app e o motor como uma única entrada porque o criador também o faz."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O MLX Studio é baixado como DMG no site do criador ou no GitHub Releases, e o motor vMLX também pode ser instalado com pip.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac, macOS 26.2 ou posterior",
            "Como obter": "[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "Opção": "Mac, macOS 14.5 a 15",
            "Como obter": "[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "Opção": "Página de download",
            "Como obter": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "Opção": "Só o motor",
            "Como obter": "`pip install vmlx`"
          },
          {
            "Opção": "Site",
            "Como obter": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "Opção": "Site do motor",
            "Como obter": "[vmlx.net](https://vmlx.net)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "Versão avaliada: 1.6.106, publicada em 26 de dezembro de 2026 segundo a página de versões no GitHub. O autor lista os valores SHA-256 na página de download e pede que sejam conferidos antes de abrir. O app é grátis e sem conta; não foi encontrado plano pago."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de instalação",
        "content": [
          "**Instale o app ou o motor e escolha um modelo.**"
        ],
        "numberedItems": [
          "Baixe o DMG do seu macOS na [página de download](https://mlx.studio/download/) e confira o SHA-256.",
          "Arraste o MLX Studio para Aplicativos e abra; a primeira abertura prepara o motor vMLX.",
          "No app, baixe um modelo MLX ou JANG do Hugging Face ou escolha uma pasta local.",
          "Só o motor: instale com `uv tool install vmlx` ou `pipx install vmlx` ([README](https://github.com/jjang-ai/vmlx)).",
          "Servidor apenas para este Mac: `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**O MLX Studio roda só em Macs com Apple Silicon; o tamanho dos modelos que você consegue executar depende da memória unificada.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Processador",
            "O que dizem as fontes": "Apple Silicon, M1 a M5; Intel não é compatível"
          },
          {
            "Item": "macOS",
            "O que dizem as fontes": "14.5 ou posterior para inferência local; 14 ou posterior para endpoints remotos"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "Mínimo de 8 GB, recomendado 16 GB ou mais"
          },
          {
            "Item": "Armazenamento",
            "O que dizem as fontes": "2 GB para o app mais pesos de modelos e cache SSD opcional"
          },
          {
            "Item": "Modelos grandes",
            "O que dizem as fontes": "O criador cita 128 GB para os maiores modelos de mistura de especialistas"
          },
          {
            "Item": "Só o motor",
            "O que dizem as fontes": "Python com `pip install vmlx`; no macOS 14 ou posterior, `uv`, `pipx` ou um ambiente virtual"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estas funções constam no site e na documentação.**"
        ],
        "items": [
          "**Chat e ferramentas.** Chat em streaming com painéis de raciocínio e 20 ferramentas integradas para arquivos, busca, comandos de shell, git, busca de páginas na web e área de transferência, com controles de aprovação da área de trabalho.",
          "**Servidor de API local.** Uma porta serve OpenAI Chat, OpenAI Responses, Anthropic Messages e Ollama, com configuração em um clique para Claude Code, Codex e Cursor.",
          "**Imagem e vídeo.** Geração e edição local de imagens e geração de vídeo com uma API no estilo OpenAI, com uma longa lista de modelos quantizados.",
          "**Entrada multimodal.** Imagens, áudio e vídeo podem ser soltos no chat para modelos que os aceitem, e há leitura de texto em voz alta.",
          "**Ferramentas de modelos.** Um navegador de modelos MLX e JANG do Hugging Face, inspeção de safetensors e um conversor GGUF local.",
          "**Endpoints remotos.** Qualquer endpoint compatível com OpenAI ou Anthropic pode ser conectado e usado com o mesmo chat e as mesmas ferramentas."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Segundo o autor, o vMLX executa modelos MLX de um repositório do Hugging Face ou de uma pasta local.**"
        ],
        "items": [
          "O [README](https://github.com/jjang-ai/vmlx) cita modelos de texto, visão, mistura de especialistas, embeddings, reclassificação e áudio.",
          "Há modelos quantizados JANG e um conversor GGUF local.",
          "Um modelo grande demais para um Mac pode ser dividido entre vários com `vmlx-worker` e `--distributed`."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**Usos comuns segundo a documentação do projeto.**"
        ],
        "items": [
          "Conversar com um modelo local e deixá-lo buscar arquivos ou rodar comandos git com as ferramentas.",
          "Apontar um cliente OpenAI para `http://localhost:8000/v1` com o `vmlx serve` ativo.",
          "Usar o gateway do app (porta 8080) com a CLI do Ollama: `OLLAMA_HOST=http://localhost:8080`.",
          "Gerar imagens após `pip install \"vmlx[image]\"`, por exemplo com `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o criador, toda a inferência de texto, visão, imagem e vídeo roda no seu Mac e a internet só é necessária para baixar modelos.** Endpoints remotos são opcionais, e então seus prompts vão para esse provedor; as ferramentas integradas de busca e de leitura de páginas também acessam a web quando são executadas.",
          "O site não tem política de privacidade, então não se encontrou o que mais o app guarda ou envia; a política de segurança do projeto diz que ajustes secretos, como chaves de API, são somente de escrita na comunicação interna do app. O endereço padrão do servidor independente é descrito em “Antes de instalar”."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações dos mantenedores, não resultados de auditoria."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Confira com o README e a página de download.**"
        ],
        "items": [
          "**Um `pip install` simples no macOS 14 ou mais novo:** falha com “externally-managed-environment”; use `uv`, `pipx` ou um ambiente virtual.",
          "**DMG errado:** a versão Tahoe exige macOS 26.2; use a Sequoia a partir do 14.5.",
          "**Confundir portas:** o `vmlx serve` usa 8000 e o gateway do app 8080.",
          "**Ficar em versão antiga:** a [política de segurança](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) recomenda atualizar versões anteriores à 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Donos de Mac com Apple Silicon** que querem um app gratuito para chat local, geração de imagens e uma API local.",
          "**Desenvolvedores que usam Claude Code, Codex ou Cursor** e querem um endpoint local compatível com OpenAI ou Anthropic no Mac.",
          "**Pessoas que já rodam modelos MLX** e querem um app gráfico com navegador do Hugging Face e conversor."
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
            "App": "[oMLX](/pt/power-local-llm/omlx-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Servidor de inferência MLX com cache SSD paginado, criado para dar suporte a agentes de programação locais"
          },
          {
            "App": "[Rapid-MLX](/pt/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Motor compatível com OpenAI para Apple Silicon, criado como backend de ferramentas de programação"
          },
          {
            "App": "[mlxcel](/pt/power-local-llm/mlxcel-review)",
            "Plataformas": "Mac, Linux, Windows",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Runtime nativo em Rust para Apple Silicon e NVIDIA CUDA"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietária",
            "Diferença principal": "App de desktop de código fechado com navegador de modelos e modo servidor"
          }
        ],
        "note": "Dados de concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O MLX Studio é o mesmo que o vMLX?",
            "a": "Segundo o criador, não: o MLX Studio é o app de desktop e o vMLX é o motor de inferência de código aberto dentro dele, que também pode ser executado sozinho com pip."
          },
          {
            "q": "O MLX Studio funciona sem internet?",
            "a": "O site diz que só os downloads de modelos exigem internet; as ferramentas de busca e leitura da web precisam de conexão."
          },
          {
            "q": "O servidor local é acessível a partir de outros dispositivos?",
            "a": "A referência de configuração indica 0.0.0.0 como host padrão do servidor independente e nenhuma chave de API; defina `--host 127.0.0.1` ou uma `--api-key` para restringi-lo."
          },
          {
            "q": "Roda em um Mac Intel ou no Windows?",
            "a": "Não. O criador cita apenas Macs com Apple Silicon e diz que Macs Intel não são compatíveis."
          },
          {
            "q": "Quem faz o MLX Studio e qual é a versão mais recente?",
            "a": "O site credita Eric Jinho Jang. A versão mais recente na data da verificação é a [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106), publicada em 26 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O MLX Studio vale um teste se você tem um Mac com Apple Silicon e quer chat, ferramentas de código, imagens e uma API local para Claude Code, Codex e Cursor, de graça, com o código publicado sob Apache-2.0 e um aviso de uso que exclui duas empresas nomeadas. Confira o checksum, defina host e chave de API se for servir o motor e revise as aprovações antes de dar a um modelo acesso a arquivos e shell."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do MLX Studio](https://mlx.studio/) — resumo do produto, recursos e números do criador, consultado em 1º de janeiro de 2027.",
          "[Página de download](https://mlx.studio/download/) — versões, requisitos e declaração de assinatura.",
          "[vMLX no GitHub](https://github.com/jjang-ai/vmlx) — README, licença Apache-2.0, SECURITY.md e versão v1.6.106.",
          "[Referência de configuração](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — padrões de host e chave de API.",
          "[Versão v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — notas de versão e arquivos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do oMLX](/pt/power-local-llm/omlx-review) — um servidor de inferência MLX com cache SSD paginado.",
          "[Análise do Rapid-MLX](/pt/power-local-llm/rapid-mlx-review) — um motor compatível com OpenAI para Apple Silicon.",
          "[Análise do mlxcel](/pt/power-local-llm/mlxcel-review) — um runtime em Rust para Apple Silicon e NVIDIA CUDA.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop de código fechado com navegador de modelos."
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
    "theme": "Easiest Desktop Apps",
    "title": "مراجعة MLX Studio: تطبيق محلي مجاني مع API",
    "seoTitle": "مراجعة MLX Studio: تطبيق محلي مجاني مع API",
    "intro": "MLX Studio تطبيق Mac مجاني يشغّل بحسب مطوّره المحادثة وأدوات البرمجة وتوليد الصور والفيديو وخادم API محليا على Apple Silicon بمحرك vMLX مفتوح المصدر. تعتمد المراجعة على الموقع وصفحة التنزيل ووثائق GitHub وملاحظات الإصدار، وقد قُرئت في 1 يناير 2027.",
    "metaDescription": "يشغّل MLX Studio المحادثة وأدوات البرمجة وتوليد الصور على Apple Silicon بواجهة API واحدة لـ Claude Code وCodex وCursor. خطوات الإعداد والمتطلبات.",
    "twitterDescription": "تطبيق Mac مجاني: محادثة محلية وبرمجة وصور وواجهة API واحدة لأدوات البرمجة.",
    "audience": "أصحاب أجهزة Mac بمعالج Apple Silicon الذين يريدون تطبيقا مجانيا للمحادثة المحلية وأدوات البرمجة وتوليد الصور وواجهة API محلية لأدوات مثل Claude Code وCodex وCursor.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة MLX Studio",
    "targetKeywords": [
      "مراجعة mlx studio",
      "mlx studio",
      "vmlx",
      "مراجعة vmlx",
      "mlx studio apple silicon",
      "mlx studio ذكاء اصطناعي محلي",
      "mlx studio مقابل lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio تطبيق Mac مجاني، وبحسب المطوّر يوفّر خادمه المحلي واجهات OpenAI وAnthropic وOllama على منفذ واحد، فتستطيع أدوات مثل Claude Code وCodex وCursor استخدام نماذج تعمل على جهازك.** ويضم التطبيق نفسه محادثة متدفقة و20 أداة مدمجة وتوليد الصور والفيديو (الإصدار 1.6.106 بتاريخ 26 ديسمبر 2026).",
    "quickAnswerTop": {
      "ar": {
        "question": "هل MLX Studio ذكاء اصطناعي محلي؟",
        "answer": "بحسب الموقع نعم: يعمل استدلال النصوص والرؤية والصور والفيديو على جهازك، ولا يلزم الإنترنت إلا لتنزيل النماذج. ويمكنك أيضا ربط نقاط وصول بعيدة متوافقة مع OpenAI أو Anthropic واستخدام بحث الويب.",
        "bullets": [
          "يحتاج جهاز Mac بمعالج Apple Silicon من M1 إلى M5 ونظام macOS 14.5 أو أحدث وذاكرة موحّدة لا تقل عن 8 GB.",
          "يُثبَّت من ملف DMG يقول المطوّر إنه موقّع وموثّق، ويمكن تثبيت المحرك منفصلا.",
          "التطبيق ومحرك vMLX برخصة Apache-2.0، مع إشعار يمنع شركتين ورد اسمهما فيه من استخدام الشفرة أو تعديلها.",
          "بحسب المطوّر هو مجاني ولا يتطلب حسابا."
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
        "label": "قبل تثبيت MLX Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو MLX Studio؟",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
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
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "MLX Studio تطبيق مجاني لأجهزة Mac يشغّل نماذج ذكاء اصطناعي محلية على Apple Silicon بمحرك vMLX المفتوح، مع دردشة وأدوات برمجة وتوليد صور وفيديو وAPI محلي."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل ملف DMG وتترك التطبيق يُعدّ محركه وتختار نموذجًا من Hugging Face وتبدأ الدردشة، أو تشغّل المحرك وحده عبر pip وتوجّه أدوات أخرى إلى واجهته المحلية."
          }
        ],
        "items": [
          "صدر الإصدار 1.6.106 في 26 ديسمبر 2026.",
          "الإعداد: ملف DMG لكل جيل من macOS، أو محرك vMLX من PyPI، ويجهّز التشغيل الأول المحرك.",
          "النماذج: تعمل نماذج MLX وJANG من Hugging Face محليا، ونقاط الوصول البعيدة اختيارية.",
          "بحسب المطوّر تخدم واجهة API محلية واحدة عملاء OpenAI وAnthropic وOllama.",
          "المؤلف: Eric Jinho Jang، وملفات DMG موقّعة باسم ShieldStack LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على صفحات المشروع. لم يجرّب PromptQuorum أداة MLX Studio عمليا، وما يخص السرعة والأمان والخصوصية تصريحات المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت MLX Studio",
        "content": "**قبل التشغيل تحقق من إعدادات الشبكة للخادم المستقل ومن صلاحيات الأدوات.**",
        "items": [
          "تحقق من الخادم: بحسب [مرجع الإعدادات](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) يستخدم الأمر `vmlx serve` المضيف 0.0.0.0 الذي يقبل اتصالات الأجهزة الأخرى، ولا يُضبط `--api-key` افتراضيا.",
          "المشغّل: لا يضم الموقع سياسة خصوصية ولا بيانات ناشر ولا صفحة تعريف، ويذكر Eric Jinho Jang مؤلفا دون عنوان أو بلد، وتذكر [صفحة التنزيل](https://mlx.studio/download/) أن ShieldStack LLC هي الموقّع بمعرّف المطوّر.",
          "**إشعار الترخيص:** ملف الترخيص هو Apache-2.0، لكن [ملف README](https://github.com/jjang-ai/vmlx#license--attribution-notice) و[ملف NOTICE](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) يضيفان أن شركتين ورد اسمهما فيهما لا يُسمح لهما باستخدام شفرة vMLX أو MLX Studio أو نسخها أو تعديلها. إذا كانت مؤسستك تعتمد على شروط Apache-2.0 وحدها، فاقرأ الإشعار أولا.",
          "حدود معروفة: أجهزة Mac بمعالجات Intel غير مدعومة، ويتطلب الاستدلال المحلي macOS 14.5 أو أحدث، ويذكر المطوّر 8 غيغابايت من الذاكرة الموحدة حدًا أدنى و16 غيغابايت أو أكثر موصى بها.",
          "الصلاحيات: تستطيع الأدوات المدمجة قراءة الملفات وكتابتها ونقلها وحذفها وتنفيذ أوامر shell، ويقول الموقع إن إعدادات الموافقة في مساحة العمل تتحكم بها.",
          "بدائل: [oMLX](/ar/power-local-llm/omlx-review) أو [Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) لمحرك موجّه للخادم، أو [mlxcel](/ar/power-local-llm/mlxcel-review) لبيئة تشغيل بلغة Rust، أو [LM Studio](/ar/power-local-llm/lm-studio-review) لتطبيق ناضج مغلق المصدر."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "ما هو MLX Studio؟",
        "content": [
          "**MLX Studio هو التطبيق المكتبي وvMLX هو محرك الاستدلال بداخله؛ وبحسب المطوّر يصدران معًا كمشروع واحد.** يجمع التطبيق دردشة متدفقة بألواح للاستدلال و20 أداة مدمجة للملفات والبحث والصدفة وgit والويب والحافظة واستوديوهات للصور والفيديو ومتصفح نماذج Hugging Face ومحوّل GGUF وJANG وخادم API بمنفذ واحد لـ Claude Code وCodex وCursor.",
          "يُنشر على [mlx.studio](https://mlx.studio/) وعلى [GitHub](https://github.com/jjang-ai/vmlx)، ويذكر تذييل الموقع Eric Jinho Jang. تتعامل PromptQuorum مع التطبيق والمحرك كإدخال واحد لأن المطوّر يفعل ذلك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل MLX Studio بصيغة DMG من موقع المطوّر أو من GitHub Releases، ويمكن تثبيت محرك vMLX أيضًا عبر pip.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac، macOS 26.2 أو أحدث",
            "كيف تحصل عليه": "[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "الخيار": "Mac، macOS 14.5 إلى 15",
            "كيف تحصل عليه": "[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "الخيار": "صفحة التنزيل",
            "كيف تحصل عليه": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "الخيار": "المحرك فقط",
            "كيف تحصل عليه": "`pip install vmlx`"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "الخيار": "موقع المحرك",
            "كيف تحصل عليه": "[vmlx.net](https://vmlx.net)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "الإصدار المراجَع: 1.6.106، نُشر في 26 ديسمبر 2026 بحسب صفحة الإصدارات في GitHub. يعرض المطوّر قيم SHA-256 في صفحة التنزيل ويطلب التحقق منها قبل الفتح. التطبيق مجاني دون حساب، ولم يُعثر على خطة مدفوعة."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "content": [
          "**ثبّت التطبيق أو المحرك ثم اختر نموذجا.**"
        ],
        "numberedItems": [
          "نزّل ملف DMG المناسب لنظامك من [صفحة التنزيل](https://mlx.studio/download/) وتحقق من SHA-256.",
          "اسحب MLX Studio إلى التطبيقات وافتحه، فالتشغيل الأول يجهّز محرك vMLX.",
          "نزّل داخل التطبيق نموذج MLX أو JANG من Hugging Face أو اختر مجلدا محليا.",
          "للمحرك وحده: ثبّته بالأمر `uv tool install vmlx` أو `pipx install vmlx` ([README](https://github.com/jjang-ai/vmlx)).",
          "خادم لهذا الجهاز فقط: `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**يعمل MLX Studio على أجهزة Mac بمعالج Apple Silicon فقط، ويتوقف حجم النماذج التي تشغّلها على الذاكرة الموحدة.**"
        ],
        "columns": [
          "العنصر",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "العنصر": "المعالج",
            "ما تقوله المصادر": "Apple Silicon من M1 إلى M5؛ وIntel غير مدعوم"
          },
          {
            "العنصر": "macOS",
            "ما تقوله المصادر": "14.5 أو أحدث للاستدلال المحلي؛ و14 أو أحدث لنقاط النهاية البعيدة"
          },
          {
            "العنصر": "الذاكرة",
            "ما تقوله المصادر": "8 غيغابايت حدًا أدنى، والموصى به 16 غيغابايت أو أكثر"
          },
          {
            "العنصر": "التخزين",
            "ما تقوله المصادر": "2 غيغابايت للتطبيق إضافة إلى أوزان النماذج وذاكرة SSD المؤقتة الاختيارية"
          },
          {
            "العنصر": "النماذج الكبيرة",
            "ما تقوله المصادر": "يذكر المطوّر 128 غيغابايت لأكبر نماذج خليط الخبراء"
          },
          {
            "العنصر": "المحرك فقط",
            "ما تقوله المصادر": "Python مع `pip install vmlx`؛ وعلى macOS 14 فأحدث `uv` أو `pipx` أو بيئة افتراضية"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**هذه الميزات واردة في الموقع والوثائق.**"
        ],
        "items": [
          "**الدردشة والأدوات.** دردشة متدفقة بألواح للاستدلال و20 أداة مدمجة للملفات والبحث وأوامر الصدفة وgit وجلب صفحات الويب والحافظة، مع ضوابط موافقة لمساحة العمل.",
          "**خادم API محلي.** منفذ واحد يخدم OpenAI Chat وOpenAI Responses وAnthropic Messages وOllama، مع إعداد بنقرة واحدة لـ Claude Code وCodex وCursor.",
          "**الصور والفيديو.** توليد الصور وتحريرها محليًا وتوليد الفيديو عبر API بأسلوب OpenAI، مع قائمة طويلة من النماذج المكمّمة.",
          "**إدخال متعدد الوسائط.** يمكن إسقاط الصور والصوت والفيديو في الدردشة للنماذج التي تقبلها، ومعه قراءة النص بصوت عالٍ.",
          "**أدوات النماذج.** متصفح لنماذج MLX وJANG على Hugging Face وفحص safetensors ومحوّل GGUF محلي.",
          "**نقاط نهاية بعيدة.** يمكن ربط أي نقطة نهاية متوافقة مع OpenAI أو Anthropic واستخدامها بالدردشة والأدوات نفسها."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**بحسب المطوّر يشغّل vMLX نماذج MLX من مستودع على Hugging Face أو من مجلد محلي.**"
        ],
        "items": [
          "يذكر [README](https://github.com/jjang-ai/vmlx) نماذج النصوص والرؤية وخليط الخبراء والتضمين وإعادة الترتيب والصوت.",
          "تتوفر نماذج JANG المكمّمة ومحوّل GGUF محلي.",
          "يمكن توزيع نموذج أكبر من جهاز واحد على عدة أجهزة Mac باستخدام `vmlx-worker` و`--distributed`."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "content": [
          "**استخدامات شائعة من وثائق المشروع.**"
        ],
        "items": [
          "المحادثة مع نموذج محلي وتكليفه بالبحث في الملفات أو تنفيذ أوامر git بالأدوات المدمجة.",
          "توجيه عميل OpenAI إلى `http://localhost:8000/v1` أثناء تشغيل `vmlx serve`.",
          "استخدام بوابة التطبيق (المنفذ 8080) مع Ollama: `OLLAMA_HOST=http://localhost:8080`.",
          "توليد الصور بعد `pip install \"vmlx[image]\"` بأمر مثل `vmlx serve z-image-turbo`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المطوّر، يعمل كل استدلال النص والرؤية والصور والفيديو على جهاز Mac ولا يلزم الإنترنت إلا لتنزيل النماذج.** نقاط النهاية البعيدة اختيارية، وعندها تذهب طلباتك إلى ذلك المزوّد؛ كما تتصل أدوات البحث وجلب الصفحات المدمجة بالويب عند تشغيلها.",
          "ليس للموقع سياسة خصوصية، لذا لم يُعثر على ما يخزّنه التطبيق أو يرسله فوق ذلك؛ وتذكر سياسة الأمان في المشروع أن الإعدادات السرية مثل مفاتيح API للكتابة فقط في المراسلة الداخلية للتطبيق. يرد العنوان الافتراضي للخادم المستقل تحت «قبل تثبيت MLX Studio»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات القائمين على المشروع وليست نتائج تدقيق."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**تحقق منها في README وصفحة التنزيل.**"
        ],
        "items": [
          "**تنفيذ `pip install` مباشرة على macOS 14 أو أحدث:** يفشل برسالة «externally-managed-environment»، فاستخدم `uv` أو `pipx` أو بيئة افتراضية.",
          "**اختيار ملف DMG خاطئ:** تتطلب نسخة Tahoe نظام macOS 26.2، واستخدم نسخة Sequoia من 14.5 فصاعدا.",
          "**الخلط بين المنافذ:** يستخدم `vmlx serve` المنفذ 8000 وبوابة التطبيق 8080.",
          "**البقاء على إصدار قديم:** توصي [سياسة الأمان](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md) بترقية الإصدارات الأقدم من 1.6.89."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب أجهزة Mac بمعالج Apple Silicon** الذين يريدون تطبيقًا مجانيًا للدردشة المحلية وتوليد الصور وواجهة API محلية.",
          "**المطورون الذين يستخدمون Claude Code أو Codex أو Cursor** ويريدون نقطة نهاية محلية متوافقة مع OpenAI أو Anthropic على جهاز Mac.",
          "**من يشغّلون نماذج MLX أصلًا** ويريدون تطبيقًا رسوميًا بمتصفح Hugging Face ومحوّل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[oMLX](/ar/power-local-llm/omlx-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "خادم استدلال MLX بتخزين مؤقت مقسّم على SSD لتشغيل وكلاء البرمجة المحليين"
          },
          {
            "التطبيق": "[Rapid-MLX](/ar/power-local-llm/rapid-mlx-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "محرك متوافق مع OpenAI لأجهزة Apple Silicon مصمم ليكون خلفية لأدوات البرمجة"
          },
          {
            "التطبيق": "[mlxcel](/ar/power-local-llm/mlxcel-review)",
            "المنصات": "Mac وLinux وWindows",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "بيئة تشغيل أصلية بلغة Rust لأجهزة Apple Silicon وNVIDIA CUDA"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / مملوك",
            "الفرق الرئيسي": "تطبيق مكتبي مغلق المصدر بمتصفح نماذج ووضع خادم"
          }
        ],
        "note": "تتغير معلومات المنافسين كثيرا، فتحقق من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل MLX Studio هو نفسه vMLX؟",
            "a": "بحسب المطوّر لا: MLX Studio هو التطبيق المكتبي وvMLX هو محرك الاستدلال مفتوح المصدر بداخله، ويمكن تشغيله وحده عبر pip."
          },
          {
            "q": "هل يعمل MLX Studio دون إنترنت؟",
            "a": "يقول الموقع إن تنزيل النماذج وحده يحتاج الإنترنت، أما أدوات البحث وجلب الويب فتحتاج اتصالا."
          },
          {
            "q": "هل يمكن الوصول إلى الخادم المحلي من أجهزة أخرى؟",
            "a": "يذكر مرجع الإعدادات 0.0.0.0 مضيفا افتراضيا للخادم المستقل دون مفتاح API افتراضي، فاضبط `--host 127.0.0.1` أو `--api-key` إن أردت تقييده."
          },
          {
            "q": "هل يعمل على جهاز Mac بمعالج Intel أو على Windows؟",
            "a": "لا. يذكر المطوّر أجهزة Mac بمعالج Apple Silicon فقط ويقول إن Intel غير مدعوم."
          },
          {
            "q": "من يصنع MLX Studio وما أحدث إصدار؟",
            "a": "ينسب الموقع التطبيق إلى Eric Jinho Jang. وأحدث إصدار وقت التحقق هو [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) المنشور في 26 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق MLX Studio التجربة إن كان لديك Mac بمعالج Apple Silicon وتريد محادثة وأدوات برمجة وتوليد صور وواجهة API محلية لـ Claude Code وCodex وCursor، مجانا، مع شفرة منشورة برخصة Apache-2.0 وإشعار استخدام يستثني شركتين محددتين. تحقق من قيمة التجزئة، واضبط المضيف ومفتاح API إن شغّلت المحرك كخادم، وراجع الموافقات قبل منح النموذج صلاحية الملفات والأوامر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع MLX Studio](https://mlx.studio/) — ملخص المنتج والميزات وأرقام المطوّر، اطُّلع عليه في 1 يناير 2027.",
          "[صفحة التنزيل](https://mlx.studio/download/) — الإصدارات والمتطلبات وبيان التوقيع.",
          "[vMLX على GitHub](https://github.com/jjang-ai/vmlx) — README وترخيص Apache-2.0 وSECURITY.md والإصدار v1.6.106.",
          "[مرجع الإعداد](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — القيم الافتراضية لمضيف الخادم ومفتاح API.",
          "[الإصدار v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — ملاحظات الإصدار والملفات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة oMLX](/ar/power-local-llm/omlx-review) — خادم استدلال MLX بتخزين مؤقت مقسّم على SSD.",
          "[مراجعة Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) — محرك متوافق مع OpenAI لأجهزة Apple Silicon.",
          "[مراجعة mlxcel](/ar/power-local-llm/mlxcel-review) — بيئة تشغيل بلغة Rust لأجهزة Apple Silicon وNVIDIA CUDA.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي مغلق المصدر بمتصفح نماذج."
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio 评测：免费的本机 AI 应用",
    "seoTitle": "MLX Studio 评测：免费的本机 AI 应用",
    "intro": "MLX Studio 是一款免费 Mac 应用，据开发者介绍，它用开源 vMLX 引擎在 Apple Silicon 上运行聊天、编程工具、图像与视频生成以及本地 API 服务器。本文依据官网、下载页、GitHub 文档和发布说明撰写，于 2027年1月1日核对。",
    "metaDescription": "MLX Studio 在 Apple Silicon 上运行聊天、编程工具和图像生成，并用一个 API 接入 Claude Code、Codex、Cursor。本文介绍安装步骤与系统要求。",
    "twitterDescription": "免费 Mac 应用：本地聊天、编程、生图，一个 API 接入常用编程工具。",
    "audience": "希望用一款免费应用完成本地聊天、编程工具、图像生成，并为 Claude Code、Codex、Cursor 提供本地 API 的 Apple Silicon Mac 用户。",
    "readTime": "阅读约 7 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLX Studio 点评",
    "targetKeywords": [
      "mlx studio 点评",
      "mlx studio",
      "vmlx",
      "vmlx 点评",
      "mlx studio apple silicon",
      "mlx studio 本地 ai",
      "mlx studio 对比 lm studio"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio 是一款免费的 Mac 应用，据开发者称，其本地服务器在一个端口上兼容 OpenAI、Anthropic 和 Ollama 接口，因此 Claude Code、Codex、Cursor 等工具可以使用在你 Mac 上运行的模型。** 同一应用还提供流式聊天、20 个内置工具以及图像和视频生成（版本 1.6.106，2026年12月26日）。",
    "quickAnswerTop": {
      "zh": {
        "question": "MLX Studio 是本地 AI 吗？",
        "answer": "官网称是的：文本、视觉、图像和视频推理在你的 Mac 上运行，只有下载模型时需要联网。你也可以连接兼容 OpenAI 或 Anthropic 的远程端点，并使用网页搜索。",
        "bullets": [
          "需要 Apple Silicon（M1 至 M5）的 Mac、macOS 14.5 或更高版本以及至少 8 GB 统一内存。",
          "通过 DMG 安装，开发者称其已签名并公证；引擎也可单独安装。",
          "应用与 vMLX 引擎采用 Apache-2.0 许可，但附有声明，禁止其点名的两家公司使用或改编代码。",
          "据开发者称，免费且无需账号。"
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
        "label": "安装 MLX Studio 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "MLX Studio 是什么",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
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
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合哪些人",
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
            "text": "MLX Studio 是一款免费的 Mac 应用，用开源的 vMLX 引擎在 Apple Silicon 上运行本地 AI 模型，提供聊天、编程工具、图像与视频生成和本地 API。"
          },
          {
            "type": "plain-terms",
            "text": "下载 DMG，让应用设置好引擎，从 Hugging Face 选一个模型即可聊天；也可以用 pip 单独运行引擎，让其他工具使用它的本地 API。"
          }
        ],
        "items": [
          "1.6.106 版于 2026年12月26日发布。",
          "安装：按 macOS 版本选择 DMG，或从 PyPI 安装 vMLX 引擎；首次启动会配置引擎。",
          "模型：Hugging Face 的 MLX 和 JANG 模型在本地运行，远程端点为可选项。",
          "据开发者称，一个本地 API 即可服务 OpenAI、Anthropic 和 Ollama 客户端。",
          "作者：Eric Jinho Jang；DMG 以 ShieldStack LLC 名义签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目自身页面撰写。PromptQuorum 未上手测试 MLX Studio；速度、安全和隐私方面的说法均来自该项目。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 MLX Studio 之前",
        "content": "**运行前，请检查独立服务器的网络默认值和工具权限。**",
        "items": [
          "检查服务器默认值：据[配置参考](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)，`vmlx serve` 默认主机为 0.0.0.0，会接受其他设备的连接，且默认未设置 `--api-key`。",
          "运营方：网站没有隐私政策、版本说明页或关于页面，注明作者为 Eric Jinho Jang，未给出公司地址或国家；[下载页](https://mlx.studio/download/)注明 Developer ID 签名方为 ShieldStack LLC。",
          "**许可声明：**许可文件为 Apache-2.0，但 [README](https://github.com/jjang-ai/vmlx#license--attribution-notice) 和 [NOTICE 文件](https://github.com/jjang-ai/vmlx/blob/main/NOTICE) 另行声明：其中点名的两家公司不得使用、复制或改编 vMLX 或 MLX Studio 的代码。如果你所在机构只按标准 Apache-2.0 条款使用软件，请先阅读该声明。",
          "已知限制：不支持 Intel Mac，本地推理需要 macOS 14.5 或更高版本，开发方列出的统一内存最低为 8 GB，建议 16 GB 或更多。",
          "权限：内置工具可以读取、写入、移动和删除文件并运行 shell 命令；官网称由工作区审批设置控制。",
          "替代方案：偏服务器的引擎可看 [oMLX](/zh/power-local-llm/omlx-review) 或 [Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)，Rust 运行时可看 [mlxcel](/zh/power-local-llm/mlxcel-review)，成熟的闭源应用可看 [LM Studio](/zh/power-local-llm/lm-studio-review)。"
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "MLX Studio 是什么",
        "content": [
          "**MLX Studio 是桌面应用，vMLX 是其中的推理引擎；据开发方称，两者作为同一个项目发布。** 应用整合了带推理过程面板的流式聊天、用于文件、搜索、命令行、git、网页和剪贴板的 20 个内置工具、图像和视频工作室、Hugging Face 模型浏览器、GGUF 与 JANG 转换器，以及面向 Claude Code、Codex 和 Cursor 的单端口 API 服务器。",
          "它发布在 [mlx.studio](https://mlx.studio/) 和 [GitHub](https://github.com/jjang-ai/vmlx)，官网页脚署名 Eric Jinho Jang。因为开发方把应用和引擎当作一个项目，PromptQuorum 也把它们作为一个条目。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**MLX Studio 从开发方官网或 GitHub Releases 下载 DMG，vMLX 引擎也可以用 pip 安装。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac，macOS 26.2 或更高",
            "获取方式": "[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "选项": "Mac，macOS 14.5 至 15",
            "获取方式": "[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "选项": "下载页",
            "获取方式": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "选项": "仅引擎",
            "获取方式": "`pip install vmlx`"
          },
          {
            "选项": "官网",
            "获取方式": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "选项": "引擎官网",
            "获取方式": "[vmlx.net](https://vmlx.net)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "核对版本：1.6.106，GitHub 发布页显示于 2026年12月26日发布。开发者在下载页列出 SHA-256 值，并建议打开前核对。应用免费且无需账号；未发现付费方案。"
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "content": [
          "**安装应用或引擎，然后选择模型。**"
        ],
        "numberedItems": [
          "在[下载页](https://mlx.studio/download/)下载适合你 macOS 的 DMG，并核对 SHA-256。",
          "把 MLX Studio 拖入“应用程序”并打开；首次启动会配置 vMLX 引擎。",
          "在应用内下载 Hugging Face 的 MLX 或 JANG 模型，或选择本地模型文件夹。",
          "只装引擎：用 `uv tool install vmlx` 或 `pipx install vmlx`（[README](https://github.com/jjang-ai/vmlx)）。",
          "仅供本机的服务器：`vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**MLX Studio 只能在 Apple Silicon Mac 上运行；能运行多大的模型取决于你的统一内存。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "处理器",
            "来源所述": "Apple Silicon，M1 至 M5；不支持 Intel"
          },
          {
            "项目": "macOS",
            "来源所述": "本地推理需 14.5 或更高；远程端点需 14 或更高"
          },
          {
            "项目": "内存",
            "来源所述": "最低 8 GB，建议 16 GB 或更多"
          },
          {
            "项目": "存储",
            "来源所述": "应用 2 GB，另加模型权重和可选的 SSD 缓存"
          },
          {
            "项目": "大型模型",
            "来源所述": "开发方称最大的混合专家模型需要 128 GB"
          },
          {
            "项目": "仅引擎",
            "来源所述": "Python，`pip install vmlx`；macOS 14 及以上建议用 `uv`、`pipx` 或虚拟环境"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下功能见于官网和文档。**"
        ],
        "items": [
          "**聊天与工具。** 带推理过程面板的流式聊天，以及用于文件操作、搜索、命令行、git、网页获取和剪贴板的 20 个内置工具，带工作区审批控制。",
          "**本地 API 服务器。** 一个端口同时提供 OpenAI Chat、OpenAI Responses、Anthropic Messages 和 Ollama 接口，并为 Claude Code、Codex 和 Cursor 提供一键设置。",
          "**图像与视频。** 本地图像生成与编辑，以及使用 OpenAI 风格 API 的视频生成，支持大量量化模型。",
          "**多模态输入。** 可把图像、音频和视频拖入聊天交给支持的模型，并内置文字转语音播放。",
          "**模型工具。** Hugging Face 上 MLX 与 JANG 模型的浏览器、safetensors 检查和本地 GGUF 转换器。",
          "**远程端点。** 可连接任何 OpenAI 兼容或 Anthropic 端点，并使用同样的聊天和工具。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据开发者称，vMLX 可运行来自 Hugging Face 仓库或本地文件夹的 MLX 模型。**"
        ],
        "items": [
          "[README](https://github.com/jjang-ai/vmlx)列出了文本、视觉、专家混合、嵌入、重排序和音频模型。",
          "提供 JANG 量化模型和本地 GGUF 转换器。",
          "单台 Mac 装不下的模型可用 `vmlx-worker` 和 `--distributed` 分配到多台 Mac。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**项目文档中的常见用法。**"
        ],
        "items": [
          "与本地模型对话，让它用内置工具搜索文件或执行 git 命令。",
          "运行 `vmlx serve` 时，把 OpenAI 客户端指向 `http://localhost:8000/v1`。",
          "用 Ollama CLI 连接应用网关（默认 8080）：`OLLAMA_HOST=http://localhost:8080`。",
          "执行 `pip install \"vmlx[image]\"` 后，用 `vmlx serve z-image-turbo` 等命令生图。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据开发方称，所有文本、视觉、图像和视频推理都在你的 Mac 上运行，只有下载模型时才需要联网。** 远程端点是可选的，使用时你的提示词会发给该服务商；内置的网页搜索和获取工具运行时也会访问网络。",
          "官网没有隐私政策，因此没有找到应用在此之外还保存或发送什么；项目的安全政策称，API 密钥等机密设置在应用内部通信中是只写的。独立服务器的默认地址见“安装之前”。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为维护者的说法，并非审计结果。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**请对照 README 和下载页检查。**"
        ],
        "items": [
          "**在 macOS 14 及以上直接 `pip install`：** 会报 “externally-managed-environment”；请用 `uv`、`pipx` 或虚拟环境。",
          "**选错 DMG：** Tahoe 版需要 macOS 26.2 及以上；14.5 起请用 Sequoia 版。",
          "**混淆端口：** `vmlx serve` 用 8000，应用网关用 8080。",
          "**停留在旧版本：** [安全政策](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md)建议低于 1.6.89 的版本升级。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**拥有 Apple Silicon Mac 的用户**，想用一款免费应用完成本地聊天、图像生成并获得本地 API。",
          "**使用 Claude Code、Codex 或 Cursor 的开发者**，想在自己的 Mac 上有一个兼容 OpenAI 或 Anthropic 的本地端点。",
          "**已经在运行 MLX 模型的人**，想要带 Hugging Face 浏览器和转换器的图形应用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[oMLX](/zh/power-local-llm/omlx-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "带分页 SSD 缓存的 MLX 推理服务器，面向本地编程智能体"
          },
          {
            "应用": "[Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "面向 Apple Silicon 的 OpenAI 兼容引擎，作为编程工具的后端"
          },
          {
            "应用": "[mlxcel](/zh/power-local-llm/mlxcel-review)",
            "平台": "Mac、Linux、Windows",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "面向 Apple Silicon 和 NVIDIA CUDA 的 Rust 原生运行时"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / 专有",
            "主要区别": "带模型浏览器和服务器模式的闭源桌面应用"
          }
        ],
        "note": "竞品信息经常变化，价格、许可和平台请以各应用页面为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "MLX Studio 和 vMLX 是一回事吗？",
            "a": "据开发方称不是：MLX Studio 是桌面应用，vMLX 是其中的开源推理引擎，也可以单独用 pip 运行。"
          },
          {
            "q": "MLX Studio 没有网络也能用吗？",
            "a": "官网称只有下载模型需要联网；网页搜索和抓取工具需要网络连接。"
          },
          {
            "q": "本地服务器能被其他设备访问吗？",
            "a": "配置参考显示独立服务器默认主机为 0.0.0.0，且默认无 API 密钥；如需限制，请设置 `--host 127.0.0.1` 或 `--api-key`。"
          },
          {
            "q": "能在 Intel Mac 或 Windows 上运行吗？",
            "a": "不能。开发方只列出 Apple Silicon Mac，并称不支持 Intel Mac。"
          },
          {
            "q": "MLX Studio 由谁开发，最新版本是什么？",
            "a": "官网署名作者为 Eric Jinho Jang。核对时的最新版本是 [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106)，2026年12月26日发布。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你有 Apple Silicon 的 Mac，想用一款免费应用（源码以 Apache-2.0 公开，并附排除两家点名公司的使用声明）完成聊天、编程工具、生图，并让 Claude Code、Codex、Cursor 使用本地 API，MLX Studio 值得一试。请核对校验值，对外提供引擎时设置主机和 API 密钥，并在授予模型文件和 shell 权限前检查审批设置。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[MLX Studio 官网](https://mlx.studio/) — 产品概述、功能和开发方给出的数字，2026 年 12 月 25 日查阅。",
          "[下载页](https://mlx.studio/download/) — 版本、要求和签名说明。",
          "[GitHub 上的 vMLX](https://github.com/jjang-ai/vmlx) — README、Apache-2.0 许可、SECURITY.md 和 v1.6.106 版本。",
          "[配置参考](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — 服务器主机和 API 密钥的默认值。",
          "[v1.6.106 发布页](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — 发布说明和文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[oMLX 点评](/zh/power-local-llm/omlx-review) — 带分页 SSD 缓存的 MLX 推理服务器。",
          "[Rapid-MLX 点评](/zh/power-local-llm/rapid-mlx-review) — 面向 Apple Silicon 的 OpenAI 兼容引擎。",
          "[mlxcel 点评](/zh/power-local-llm/mlxcel-review) — 面向 Apple Silicon 和 NVIDIA CUDA 的 Rust 运行时。",
          "[LM Studio 点评](/zh/power-local-llm/lm-studio-review) — 带模型浏览器的闭源桌面应用。"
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
    "theme": "Easiest Desktop Apps",
    "title": "MLX Studio 리뷰: 무료 로컬 AI 앱과 API",
    "seoTitle": "MLX Studio 리뷰: 무료 로컬 AI 앱과 API",
    "intro": "MLX Studio는 개발자에 따르면 오픈소스 vMLX 엔진으로 Apple Silicon에서 채팅, 코딩 도구, 이미지·영상 생성, 로컬 API 서버를 실행하는 무료 Mac 앱입니다. 이 리뷰는 웹사이트, 다운로드 페이지, GitHub 문서, 릴리스 노트를 2027년 1월 1일에 확인해 작성했습니다.",
    "metaDescription": "MLX Studio는 Apple Silicon에서 채팅, 코딩 도구, 이미지 생성을 실행하고 하나의 API로 Claude Code, Codex, Cursor를 연결합니다. 설치 단계와 사양.",
    "twitterDescription": "무료 Mac 앱: 로컬 채팅, 코딩, 이미지, 코딩 도구용 단일 API.",
    "audience": "로컬 채팅, 코딩 도구, 이미지 생성과 Claude Code, Codex, Cursor용 로컬 API를 무료 앱 하나로 쓰고 싶은 Apple Silicon Mac 사용자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLX Studio 리뷰",
    "targetKeywords": [
      "mlx studio 리뷰",
      "mlx studio",
      "vmlx",
      "vmlx 리뷰",
      "mlx studio apple silicon",
      "mlx studio 로컬 ai",
      "mlx studio lm studio 비교"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**MLX Studio는 무료 Mac 앱으로, 개발자에 따르면 로컬 서버가 하나의 포트에서 OpenAI, Anthropic, Ollama API를 지원해 Claude Code, Codex, Cursor 같은 도구가 내 Mac에서 실행되는 모델을 쓸 수 있습니다.** 같은 앱에 스트리밍 채팅, 20개 내장 도구, 이미지·영상 생성이 있습니다(버전 1.6.106, 2026년 12월 26일).",
    "quickAnswerTop": {
      "ko": {
        "question": "MLX Studio는 로컬 AI인가요?",
        "answer": "웹사이트에 따르면 그렇습니다. 텍스트, 비전, 이미지, 영상 추론은 Mac에서 실행되고 인터넷은 모델을 받을 때만 필요합니다. OpenAI 호환 또는 Anthropic 원격 엔드포인트 연결과 웹 검색도 사용할 수 있습니다.",
        "bullets": [
          "Apple Silicon(M1~M5) Mac, macOS 14.5 이상, 통합 메모리 8 GB 이상이 필요합니다.",
          "DMG로 설치하며 개발자는 서명과 공증이 되어 있다고 밝힙니다. 엔진만 따로 설치할 수도 있습니다.",
          "앱과 vMLX 엔진은 Apache-2.0 라이선스이지만, 지목한 두 회사는 코드를 사용하거나 개작할 수 없다는 고지가 붙어 있습니다.",
          "개발자에 따르면 무료이며 계정이 필요 없습니다."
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
        "label": "MLX Studio를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "MLX Studio란",
        "anchor": "what-is-mlx-studio"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 단계",
        "anchor": "setup"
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
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
            "text": "MLX Studio는 오픈소스 vMLX 엔진으로 Apple Silicon에서 로컬 AI 모델을 실행하는 무료 Mac 앱으로, 채팅, 코딩 도구, 이미지·영상 생성, 로컬 API를 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "DMG를 내려받아 앱이 엔진을 설정하게 하고, Hugging Face에서 모델을 골라 채팅합니다. pip로 엔진만 실행해 다른 도구가 로컬 API를 쓰게 할 수도 있습니다."
          }
        ],
        "items": [
          "버전 1.6.106은 2026년 12월 26일에 공개되었습니다.",
          "설치: macOS 세대별 DMG 또는 PyPI의 vMLX 엔진. 첫 실행 때 엔진을 설정합니다.",
          "모델: Hugging Face의 MLX·JANG 모델이 로컬에서 실행되며 원격 연결은 선택 사항입니다.",
          "개발자에 따르면 하나의 로컬 API가 OpenAI, Anthropic, Ollama 클라이언트를 지원합니다.",
          "제작자: Eric Jinho Jang. DMG는 ShieldStack LLC 명의로 서명됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 자체 페이지를 바탕으로 합니다. PromptQuorum은 MLX Studio를 직접 테스트하지 않았으며, 속도·보안·개인정보 설명은 프로젝트의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MLX Studio를 설치하기 전에",
        "content": "**실행 전에 단독 서버의 네트워크 기본값과 도구 권한을 확인하세요.**",
        "items": [
          "서버 기본값 확인: [설정 참조 문서](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)에 따르면 `vmlx serve`는 호스트 0.0.0.0을 사용해 다른 기기의 접속을 받으며, `--api-key`는 기본적으로 설정되어 있지 않습니다.",
          "운영자: 사이트에는 개인정보 처리방침, 사업자 정보, 소개 페이지가 없고 제작자로 Eric Jinho Jang을 표기하며 주소나 국가는 밝히지 않습니다. [다운로드 페이지](https://mlx.studio/download/)는 Developer ID 서명자를 ShieldStack LLC로 표기합니다.",
          "**라이선스 고지:** 라이선스 파일은 Apache-2.0이지만 [README](https://github.com/jjang-ai/vmlx#license--attribution-notice)와 [NOTICE 파일](https://github.com/jjang-ai/vmlx/blob/main/NOTICE)은 거기에 명시된 두 회사가 vMLX나 MLX Studio의 코드를 사용, 복제, 개작할 수 없다고 덧붙입니다. 조직에서 순수한 Apache-2.0 조건을 전제로 한다면 먼저 고지를 읽으세요.",
          "알려진 한계: Intel Mac은 지원되지 않고, 로컬 추론에는 macOS 14.5 이상이 필요하며, 개발사는 통합 메모리 최소 8 GB, 권장 16 GB 이상을 제시합니다.",
          "권한: 내장 도구는 파일 읽기, 쓰기, 이동, 삭제와 셸 명령 실행이 가능하며, 웹사이트에 따르면 작업 공간 승인 설정으로 통제합니다.",
          "대안: 서버 중심 엔진이면 [oMLX](/ko/power-local-llm/omlx-review)나 [Rapid-MLX](/ko/power-local-llm/rapid-mlx-review), Rust 런타임이면 [mlxcel](/ko/power-local-llm/mlxcel-review), 성숙한 클로즈드소스 앱이면 [LM Studio](/ko/power-local-llm/lm-studio-review)."
        ]
      },
      "overview": {
        "id": "what-is-mlx-studio",
        "title": "MLX Studio란",
        "content": [
          "**MLX Studio는 데스크톱 앱이고 vMLX는 그 안의 추론 엔진이며, 개발사에 따르면 둘은 하나의 프로젝트로 배포됩니다.** 앱에는 추론 과정 패널이 있는 스트리밍 채팅, 파일·검색·셸·git·웹·클립보드용 내장 도구 20개, 이미지·영상 스튜디오, Hugging Face 모델 브라우저, GGUF와 JANG 변환기, Claude Code·Codex·Cursor용 단일 포트 API 서버가 들어 있습니다.",
          "[mlx.studio](https://mlx.studio/)와 [GitHub](https://github.com/jjang-ai/vmlx)에서 공개되며 사이트 하단에는 Eric Jinho Jang이 표시됩니다. 개발사가 하나의 프로젝트로 다루므로 PromptQuorum도 앱과 엔진을 한 항목으로 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**MLX Studio는 개발사 사이트나 GitHub Releases에서 DMG로 내려받고, vMLX 엔진은 pip로도 설치할 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "Mac, macOS 26.2 이상",
            "입수 방법": "[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-tahoe-arm64.dmg)"
          },
          {
            "항목": "Mac, macOS 14.5~15",
            "입수 방법": "[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.106/vMLX-1.6.106-sequoia-arm64.dmg)"
          },
          {
            "항목": "다운로드 페이지",
            "입수 방법": "[mlx.studio/download](https://mlx.studio/download/)"
          },
          {
            "항목": "엔진만",
            "입수 방법": "`pip install vmlx`"
          },
          {
            "항목": "공식 사이트",
            "입수 방법": "[mlx.studio](https://mlx.studio/)"
          },
          {
            "항목": "엔진 사이트",
            "입수 방법": "[vmlx.net](https://vmlx.net)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)"
          }
        ],
        "note": "검토 버전: 1.6.106(GitHub 릴리스 페이지 기준 2026년 12월 26일 공개). 개발자는 다운로드 페이지에 SHA-256 값을 게시하고 열기 전에 확인하라고 안내합니다. 앱은 무료이며 계정이 필요 없고, 유료 요금제는 확인되지 않았습니다."
      },
      "setup": {
        "id": "setup",
        "title": "설치 단계",
        "content": [
          "**앱이나 엔진을 설치하고 모델을 고릅니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://mlx.studio/download/)에서 macOS에 맞는 DMG를 받고 SHA-256을 확인합니다.",
          "MLX Studio를 응용 프로그램으로 옮겨 실행합니다. 첫 실행 때 vMLX 엔진을 설정합니다.",
          "앱에서 Hugging Face의 MLX 또는 JANG 모델을 받거나 로컬 모델 폴더를 선택합니다.",
          "엔진만 쓰려면 `uv tool install vmlx` 또는 `pipx install vmlx`로 설치합니다([README](https://github.com/jjang-ai/vmlx)).",
          "이 Mac 전용 서버: `vmlx serve mlx-community/Qwen3-8B-4bit --host 127.0.0.1`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**MLX Studio는 Apple Silicon Mac에서만 동작하며, 실행할 수 있는 모델 크기는 통합 메모리에 달려 있습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "프로세서",
            "출처의 설명": "Apple Silicon(M1~M5). Intel은 미지원"
          },
          {
            "항목": "macOS",
            "출처의 설명": "로컬 추론은 14.5 이상, 원격 엔드포인트는 14 이상"
          },
          {
            "항목": "메모리",
            "출처의 설명": "최소 8 GB, 권장 16 GB 이상"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "앱 2 GB에 모델 가중치와 선택적 SSD 캐시 추가"
          },
          {
            "항목": "대형 모델",
            "출처의 설명": "개발사는 가장 큰 MoE 모델에 128 GB를 제시"
          },
          {
            "항목": "엔진만",
            "출처의 설명": "Python과 `pip install vmlx`. macOS 14 이상에서는 `uv`, `pipx`, 가상 환경 사용"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**다음 기능은 웹사이트와 문서에 나와 있습니다.**"
        ],
        "items": [
          "**채팅과 도구.** 추론 과정 패널이 있는 스트리밍 채팅과 파일 작업, 검색, 셸 명령, git, 웹 가져오기, 클립보드용 내장 도구 20개. 작업 공간 승인 제어가 있습니다.",
          "**로컬 API 서버.** 한 포트에서 OpenAI Chat, OpenAI Responses, Anthropic Messages, Ollama를 제공하며 Claude Code, Codex, Cursor용 원클릭 설정이 있습니다.",
          "**이미지와 영상.** 로컬 이미지 생성·편집과 OpenAI 방식 API를 쓰는 영상 생성, 많은 양자화 모델 지원.",
          "**멀티모달 입력.** 지원하는 모델에는 이미지, 오디오, 영상을 채팅에 끌어다 놓을 수 있고 텍스트 음성 재생이 내장되어 있습니다.",
          "**모델 도구.** Hugging Face의 MLX와 JANG 모델 브라우저, safetensors 검사, 로컬 GGUF 변환기.",
          "**원격 엔드포인트.** OpenAI 호환 또는 Anthropic 엔드포인트를 연결해 같은 채팅과 도구로 쓸 수 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**개발자에 따르면 vMLX는 Hugging Face 저장소나 로컬 폴더의 MLX 모델을 실행합니다.**"
        ],
        "items": [
          "[README](https://github.com/jjang-ai/vmlx)에는 텍스트, 비전, 전문가 혼합, 임베딩, 재순위, 오디오 모델이 나와 있습니다.",
          "JANG 양자화 모델과 로컬 GGUF 변환기가 포함됩니다.",
          "Mac 한 대에 담기 어려운 모델은 `vmlx-worker`와 `--distributed`로 여러 Mac에 나눌 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**프로젝트 문서에 있는 대표적인 사용법입니다.**"
        ],
        "items": [
          "로컬 모델과 대화하며 내장 도구로 파일을 찾거나 git 명령을 실행하게 하기.",
          "`vmlx serve` 실행 중 OpenAI 클라이언트를 `http://localhost:8000/v1`에 연결.",
          "앱 게이트웨이(기본 8080)를 Ollama CLI로 사용: `OLLAMA_HOST=http://localhost:8080`.",
          "`pip install \"vmlx[image]\"` 후 `vmlx serve z-image-turbo` 같은 명령으로 이미지 생성."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개발사에 따르면 텍스트, 비전, 이미지, 영상 추론은 모두 내 Mac에서 실행되고 인터넷은 모델을 내려받을 때만 필요합니다.** 원격 엔드포인트는 선택 사항이며, 쓰면 프롬프트가 그 사업자에게 갑니다. 내장 웹 검색·가져오기 도구도 실행될 때 웹에 접속합니다.",
          "사이트에 개인정보 처리방침이 없어 앱이 이 밖에 무엇을 저장하거나 보내는지는 확인하지 못했습니다. 프로젝트의 보안 정책은 API 키 같은 비밀 설정이 앱 내부 통신에서 쓰기 전용이라고 밝힙니다. 단독 서버의 기본 주소는 “설치하기 전에”에 적었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 유지관리자의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "content": [
          "**README와 다운로드 페이지에서 확인할 수 있는 항목입니다.**"
        ],
        "items": [
          "**macOS 14 이상에서 그냥 `pip install`:** “externally-managed-environment” 오류가 납니다. `uv`, `pipx` 또는 가상 환경을 쓰세요.",
          "**잘못된 DMG 선택:** Tahoe 빌드는 macOS 26.2 이상이 필요하며, 14.5 이상은 Sequoia 빌드를 씁니다.",
          "**포트 혼동:** `vmlx serve`는 8000, 앱 게이트웨이는 8080입니다.",
          "**오래된 버전 유지:** [보안 정책](https://github.com/jjang-ai/vmlx/blob/main/SECURITY.md)은 1.6.89 미만 버전의 업그레이드를 권장합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Apple Silicon Mac 사용자**로, 로컬 채팅, 이미지 생성, 로컬 API를 무료 앱 하나로 쓰고 싶은 사람.",
          "**Claude Code, Codex, Cursor를 쓰는 개발자**로, Mac에 OpenAI 또는 Anthropic 호환 로컬 엔드포인트가 필요한 사람.",
          "**이미 MLX 모델을 쓰는 사람**으로, Hugging Face 브라우저와 변환기가 있는 GUI 앱을 원하는 사람."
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
            "앱": "[oMLX](/ko/power-local-llm/omlx-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "페이지 단위 SSD 캐싱을 지원하는 MLX 추론 서버, 로컬 코딩 에이전트용"
          },
          {
            "앱": "[Rapid-MLX](/ko/power-local-llm/rapid-mlx-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "Apple Silicon용 OpenAI 호환 엔진, 코딩 도구의 백엔드로 설계"
          },
          {
            "앱": "[mlxcel](/ko/power-local-llm/mlxcel-review)",
            "플랫폼": "Mac, Linux, Windows",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "Apple Silicon과 NVIDIA CUDA용 Rust 네이티브 런타임"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "핵심 차이": "모델 브라우저와 서버 모드를 갖춘 클로즈드소스 데스크톱 앱"
          }
        ],
        "note": "경쟁 제품 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "MLX Studio와 vMLX는 같은 것인가요?",
            "a": "개발사에 따르면 다릅니다. MLX Studio는 데스크톱 앱이고 vMLX는 그 안의 오픈소스 추론 엔진이며, pip로 엔진만 따로 실행할 수도 있습니다."
          },
          {
            "q": "MLX Studio는 인터넷 없이 동작하나요?",
            "a": "웹사이트에 따르면 모델 다운로드에만 인터넷이 필요하며, 웹 검색과 가져오기 도구에는 연결이 필요합니다."
          },
          {
            "q": "로컬 서버에 다른 기기가 접속할 수 있나요?",
            "a": "설정 참조 문서상 단독 서버의 기본 호스트는 0.0.0.0이고 기본 API 키가 없습니다. 제한하려면 `--host 127.0.0.1` 또는 `--api-key`를 지정하세요."
          },
          {
            "q": "Intel Mac이나 Windows에서 동작하나요?",
            "a": "아니요. 개발사는 Apple Silicon Mac만 제시하며 Intel Mac은 지원하지 않는다고 밝힙니다."
          },
          {
            "q": "MLX Studio는 누가 만들며 최신 버전은 무엇인가요?",
            "a": "웹사이트는 제작자를 Eric Jinho Jang으로 표기합니다. 확인 시점의 최신 버전은 2026년 12월 26일에 공개된 [v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106)입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "MLX Studio는 Apple Silicon Mac에서 채팅, 코딩 도구, 이미지 생성, Claude Code·Codex·Cursor용 로컬 API를 무료로 쓰고 싶다면(소스는 Apache-2.0으로 공개되며 두 회사를 제외하는 이용 고지가 있음) 시도해 볼 만합니다. 체크섬을 확인하고, 엔진을 서버로 운영하면 호스트와 API 키를 설정하고, 모델에 파일·셸 권한을 주기 전에 승인 설정을 점검하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MLX Studio 공식 사이트](https://mlx.studio/) — 제품 개요, 기능, 개발사 수치. 2027년 1월 1일 확인.",
          "[다운로드 페이지](https://mlx.studio/download/) — 빌드, 요구 사항, 서명 설명.",
          "[GitHub의 vMLX](https://github.com/jjang-ai/vmlx) — README, Apache-2.0 라이선스, SECURITY.md, 릴리스 v1.6.106.",
          "[설정 참조](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — 서버 호스트와 API 키 기본값.",
          "[릴리스 v1.6.106](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106) — 릴리스 노트와 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[oMLX 리뷰](/ko/power-local-llm/omlx-review) — 페이지 단위 SSD 캐싱을 지원하는 MLX 추론 서버.",
          "[Rapid-MLX 리뷰](/ko/power-local-llm/rapid-mlx-review) — Apple Silicon용 OpenAI 호환 엔진.",
          "[mlxcel 리뷰](/ko/power-local-llm/mlxcel-review) — Apple Silicon과 NVIDIA CUDA용 Rust 런타임.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저를 갖춘 클로즈드소스 데스크톱 앱."
        ]
      }
    }
  }
}
