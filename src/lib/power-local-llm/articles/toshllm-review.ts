// ToshLLM Review: native macOS app for running local LLMs on Intel Macs with AMD GPUs (toshllm.com, github.com/engeldlgado/toshllm)
// Slug: toshllm-review
// Companion to: lm-studio-review, ollama-review, jan-review
// Sources (read 2026-12-25, no hands-on testing): toshllm.com (home, docs, contribute, support, contact), GitHub README (requirements, features, benchmarks), LICENSE (GPL-3.0), release v0.89.0 (2026-12-08), GitHub API. No HQ flag: no privacy policy or impressum (toshllm.com/privacy, /imprint are 404).

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://toshllm.com",
    "nugget": {
      "angle": "GPU-run local AI on Intel Macs with AMD cards",
      "fact": "ToshLLM bundles a patched llama.cpp so that Intel Macs with AMD GPUs run local models on the graphics card; the maker reports about 61 tokens per second with Qwen3-8B on an RX 6700 XT.",
      "sourceUrl": "https://github.com/engeldlgado/toshllm#what-is-toshllm",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM Review: Local AI on the GPU of an Intel Mac",
    "seoTitle": "ToshLLM Review: Local AI on the GPU of an Intel Mac",
    "intro": "ToshLLM is a free, GPL-3.0 native macOS app that runs open language models on Intel Macs with AMD graphics cards, using a patched build of llama.cpp. This review draws on the official site, the GitHub repository and its release notes.",
    "metaDescription": "ToshLLM is a free GPL-3.0 macOS app that runs local LLMs on the AMD graphics card of an Intel Mac, with chat, an OpenAI-style API and MCP tools.",
    "twitterDescription": "ToshLLM is a free GPL-3.0 macOS app that runs local LLMs on the AMD graphics card of an Intel Mac, with chat, an OpenAI-style API and MCP tools.",
    "audience": "Owners of Intel Macs or Hackintosh machines with an AMD graphics card who want local AI on the GPU.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ToshLLM review",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM puts the AMD graphics card of an Intel Mac to work on local language models, in a free native app with chat, an OpenAI-style API and MCP tools.** **Its maker reports about 61 tokens per second with Qwen3-8B on an RX 6700 XT; the app is in beta and needs macOS 14 or later and 16 GB of RAM.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does ToshLLM do?",
        "answer": "It runs open language models on the AMD graphics card of an Intel Mac and recommends models that fit your memory. It includes chat, Whisper dictation and an OpenAI-compatible API for other tools.",
        "bullets": [
          "Needs macOS 14 or later and 16 GB of RAM; 32 GB is recommended for 35B-class models, per the README.",
          "Serves an OpenAI-compatible API at 127.0.0.1:8080, with optional local-network access.",
          "The maker calls the app beta; its speed figures come from its own RX 6700 XT."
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
        "label": "Before You Install ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is ToshLLM?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features and Local Models",
        "anchor": "key-features"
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
            "text": "ToshLLM is a Mac app that runs local language models on the graphics card of Intel Macs with AMD GPUs."
          },
          {
            "type": "plain-terms",
            "text": "You download a disk image, open the app, and it detects your graphics card and suggests models that fit its memory."
          }
        ],
        "items": [
          "Release: v0.89.0 was published on 8 December 2026 and the latest commit read dates from 7 December 2026.",
          "Licence: GPL-3.0, according to the repository.",
          "Requirements: macOS 14 or later, an Intel Mac with an AMD GPU that supports Metal, 16 GB of RAM or more.",
          "Extras: agent tools with per-step permission, MCP client, Whisper dictation and beta image generation.",
          "Maker: an individual developer; no company or country is stated."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, the repository and its release notes, read on 25 December 2026. PromptQuorum has not installed or tested ToshLLM, so the maker’s speed figures are not verified here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install ToshLLM",
        "content": "**Five things to settle before you install: your hardware, the beta status, what the agent tools may do, optional benchmark sharing and where the speed numbers come from.**",
        "items": [
          "Hardware: the [requirements](https://github.com/engeldlgado/toshllm#requirements) list macOS 14 or later, an Intel Mac with an AMD GPU that supports Metal and 16 GB of RAM or more. Owners of Apple Silicon Macs should check the alternatives below.",
          "Status: the README calls ToshLLM beta and says it is “solid for daily use” with possible rough edges; several features, such as Dynamic MoE, video generation and cache saving, are listed as still in testing.",
          "Agent tools: the README says the model can read, edit and run files and commands, with permission asked for each step, and use tools from MCP servers you connect. Check each request before approving it.",
          "Sharing: the [contribute page](https://toshllm.com/contribute) says community benchmarks are submitted only after you review the data and confirm, so do not confirm if you want nothing to leave the Mac.",
          "Numbers: the speeds in the README were measured by the maker on an RX 6700 XT with 12 GB; yours will differ with model, context length and cooling.",
          "Alternatives: [LM Studio](/power-local-llm/lm-studio-review), [Ollama](/power-local-llm/ollama-review) and [Jan](/power-local-llm/jan-review) run on many more machines."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "What Is ToshLLM?",
        "content": [
          "**ToshLLM is a native SwiftUI app that bundles a patched llama.cpp engine so that Intel Macs with AMD graphics cards can run language models on the GPU.** The maker says stock engines produce corrupted output on AMD discrete GPUs and read model weights slowly, and that its patches fix both. The app detects your hardware, estimates memory use per model and recommends models that fit, from a curated catalog or from Hugging Face.",
          "Beyond chat it offers a local OpenAI-compatible API, a router mode that loads the model each request names, several servers at once, multi-GPU and eGPU splitting, benchmarks, Whisper dictation, vision input, and beta image and video generation. The maker also lists agent tools, optional math tools and an MCP client."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the disk image from the GitHub releases page, drag ToshLLM to Applications and open it.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Download",
            "Details": "[GitHub releases](https://github.com/engeldlgado/toshllm/releases/latest): a .dmg; a separate build without AVX2 exists for older Macs, per the README"
          },
          {
            "Option": "Install",
            "Details": "Self-contained; no Homebrew or Python needed, per the README. From 0.86.5 the app is signed and notarized by Apple"
          },
          {
            "Option": "Price",
            "Details": "Free; donations are optional, per the README"
          },
          {
            "Option": "Website",
            "Details": "[toshllm.com](https://toshllm.com)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "The latest release read for this review was v0.89.0, published on 8 December 2026. No privacy policy page was found on the site."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up ToshLLM",
        "numberedItems": [
          "Download the latest `.dmg` from the GitHub releases page; older Macs without AVX2 need the file ending in `-noavx2`.",
          "Drag ToshLLM into Applications and open it.",
          "Let the app detect your graphics card and memory.",
          "Download a model it recommends, from the catalog or Hugging Face.",
          "Chat in the app, or connect other tools to `http://127.0.0.1:8080`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Mac:** Intel with an AMD GPU that supports Metal, on macOS 14 or later.",
          "**Memory:** 16 GB of RAM minimum, 32 GB recommended for 35B-class mixture-of-experts models.",
          "**Card:** the project is developed and tuned on an RX 6700 XT with 12 GB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Model (maker’s test)",
          "Generation, tokens per second"
        ],
        "rows": [
          {
            "Model (maker’s test)": "Qwen3-8B Q4_K_M",
            "Generation, tokens per second": "61"
          },
          {
            "Model (maker’s test)": "Qwen3.5-9B Q4_K_M",
            "Generation, tokens per second": "52"
          },
          {
            "Model (maker’s test)": "gpt-oss-20B Q4_K_M",
            "Generation, tokens per second": "94"
          },
          {
            "Model (maker’s test)": "Qwen3.6-35B-A3B Q4_K_S",
            "Generation, tokens per second": "29"
          }
        ],
        "note": "Figures are the maker’s, measured on an RX 6700 XT 12 GB with engine 0.85.5; Qwen 4 models load from v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "The list below comes from the README and the site."
        ],
        "items": [
          "**Chat.** Persistent conversations, Markdown, file attachments, vision input and a live tokens-per-second readout.",
          "**Models.** A curated catalog with memory estimates for your hardware, Hugging Face browsing, and mixture-of-experts handling for models that do not fit in graphics memory.",
          "**API and servers.** An OpenAI-compatible API at 127.0.0.1:8080, router mode, and several servers at once with their own models and GPUs.",
          "**Agents and MCP.** Tools that read, edit and run files with per-step permission, a JavaScript sandbox and external MCP servers.",
          "**Audio.** Whisper.cpp dictation and a transcription and subtitle studio.",
          "**Creative (beta).** Local image generation and an experimental video mode; the README warns that a few seconds of video take minutes.",
          "**Benchmarks.** Per-configuration speed tests with history; the maker’s table lists, for example, about 61 tokens per second generating with Qwen3-8B Q4_K_M on an RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Offline chat:** keep several conversations and attach files or screenshots.",
          "**Coding assistants:** point Cline or Continue at the local API.",
          "**Transcripts:** dictate with Whisper or export subtitles as SRT or VTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**The app crashes with “illegal hardware instruction”.** Older Macs without AVX2 need the `-noavx2` build.",
          "**macOS blocks the first start.** On versions 0.86.4 and earlier, use “Open Anyway” under Privacy & Security, or update.",
          "**External coding clients feel slow.** The README says their long fixed prompts take minutes on GPUs without the attention kernel."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "Owners of Intel Macs or Hackintosh builds with an AMD GPU who want local models on the graphics card.",
          "People who want a free, source-open Mac app with a local OpenAI-style API for other tools.",
          "Tinkerers who accept beta software and read the release notes."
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
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free; proprietary",
            "Key difference": "Desktop chat app with its own engine and a model catalog; closed source"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free; MIT",
            "Key difference": "Local model runner and manager with an API; open source"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free; Apache 2.0 (variant)",
            "Key difference": "Open-source desktop chat app with local models and MCP"
          }
        ],
        "note": "Check the current project pages for platforms and pricing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which Macs does ToshLLM support?",
            "a": "Per the README, Intel Macs running macOS 14 or later with an AMD GPU that supports Metal and at least 16 GB of RAM. Apple Silicon is not named as a target."
          },
          {
            "q": "Is ToshLLM free?",
            "a": "Yes, according to the README and the site: it is GPL-3.0 and free to use, with optional donations."
          },
          {
            "q": "Does ToshLLM send my chats anywhere?",
            "a": "The README says the chats never leave the machine and there are no accounts. Optional benchmark sharing sends data to the maker’s site after you confirm."
          },
          {
            "q": "Can other tools use it?",
            "a": "The README describes an OpenAI-compatible API at 127.0.0.1:8080 that coding assistants such as Cline or Continue can connect to; large fixed prompts from them can be slow on GPUs without the Metal attention kernel."
          },
          {
            "q": "Is it stable?",
            "a": "The maker calls it beta and “solid for daily use”, with rough edges."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ToshLLM is a free, GPL-3.0 way to get local models running on the graphics card of an Intel Mac with AMD hardware, with chat, an OpenAI-compatible API, MCP and Whisper dictation. It suits owners of those Macs who are happy with beta software and check each agent permission; for other machines, the alternatives above cover more platforms."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[ToshLLM site](https://toshllm.com) — overview, docs, contribute and support pages, read 25 December 2026",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requirements, licence and commits, read 25 December 2026",
          "[Release v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — changes, published 8 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio](/power-local-llm/lm-studio-review) — desktop chat app with its own engine and a model catalog.",
          "[Ollama](/power-local-llm/ollama-review) — local model runner and manager with an API.",
          "[Jan](/power-local-llm/jan-review) — open-source desktop chat app with local models and MCP.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ToshLLM Review: Local AI on the GPU of an Intel Mac",
      "description": "ToshLLM is a free GPL-3.0 macOS app that runs local LLMs on the AMD graphics card of an Intel Mac, with chat, an OpenAI-style API and MCP tools.",
      "url": "https://www.promptquorum.com/power-local-llm/toshllm-review",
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
        "audienceType": "owners of Intel Macs with AMD graphics evaluating a local LLM app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "ToshLLM"
        },
        {
          "@type": "Thing",
          "name": "Intel Mac"
        },
        {
          "@type": "Thing",
          "name": "AMD GPU"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/toshllm-review"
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
          "name": "ToshLLM Review",
          "item": "https://www.promptquorum.com/power-local-llm/toshllm-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM Review: Lokale KI auf der GPU des Intel-Macs",
    "seoTitle": "ToshLLM Review: Lokale KI auf der GPU des Intel-Macs",
    "intro": "ToshLLM ist eine kostenlose native macOS-App unter GPL-3.0, die offene Sprachmodelle auf Intel-Macs mit AMD-Grafikkarten ausführt, mit einem angepassten llama.cpp. Diese Rezension stützt sich auf die offizielle Seite, das GitHub-Repository und die Release-Notizen.",
    "metaDescription": "ToshLLM ist eine freie macOS-App unter GPL-3.0 für lokale LLMs auf der AMD-Grafikkarte eines Intel-Macs, mit Chat, OpenAI-artiger API und MCP-Werkzeugen.",
    "twitterDescription": "ToshLLM ist eine freie macOS-App unter GPL-3.0 für lokale LLMs auf der AMD-Grafikkarte eines Intel-Macs, mit Chat, OpenAI-artiger API und MCP-Werkzeugen.",
    "audience": "Besitzer von Intel-Macs oder Hackintosh-Rechnern mit AMD-Grafikkarte, die lokale KI auf der GPU wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ToshLLM Review",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM bringt lokale Sprachmodelle auf die AMD-Grafikkarte eines Intel-Macs: eine kostenlose native App mit Chat, OpenAI-artiger API und MCP-Werkzeugen.** **Der Entwickler nennt rund 61 Token pro Sekunde mit Qwen3-8B auf einer RX 6700 XT; die App ist Beta und braucht macOS 14 oder neuer und 16 GB RAM.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht ToshLLM?",
        "answer": "Die App führt offene Sprachmodelle auf der AMD-Grafikkarte eines Intel-Macs aus und empfiehlt Modelle, die in den Speicher passen. Dazu kommen Chat, Whisper-Diktat und eine OpenAI-kompatible API für andere Programme.",
        "bullets": [
          "Braucht laut README macOS 14 oder neuer und 16 GB RAM; für Modelle der 35B-Klasse werden 32 GB empfohlen.",
          "Stellt eine OpenAI-kompatible API unter 127.0.0.1:8080 bereit, auf Wunsch auch im lokalen Netz.",
          "Der Entwickler nennt die App Beta; die Tempowerte stammen von seiner eigenen RX 6700 XT."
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
        "label": "Vor der Installation von ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist ToshLLM?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "ToshLLM einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen und lokale Modelle",
        "anchor": "key-features"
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
        "label": "Für wen es geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen und Konkurrenten",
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
            "text": "ToshLLM ist eine Mac-App, die lokale Sprachmodelle auf der Grafikkarte von Intel-Macs mit AMD-GPU ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Disk-Image herunter, öffnen die App, und sie erkennt Ihre Grafikkarte und schlägt Modelle vor, die in deren Speicher passen."
          }
        ],
        "items": [
          "Release: v0.89.0 erschien am 8. Dezember 2026, der letzte gelesene Commit stammt vom 7. Dezember 2026.",
          "Lizenz: GPL-3.0, laut Repository.",
          "Voraussetzungen: macOS 14 oder neuer, ein Intel-Mac mit Metal-fähiger AMD-GPU, 16 GB RAM oder mehr.",
          "Extras: Agenten-Werkzeuge mit Freigabe pro Schritt, MCP-Client, Whisper-Diktat und Bildgenerierung (Beta).",
          "Entwickler: eine Einzelperson; Firma oder Land sind nicht angegeben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die offizielle Website, das Repository und die Release-Notes, gelesen am 25. Dezember 2026. PromptQuorum hat ToshLLM weder installiert noch getestet; die Geschwindigkeitswerte des Entwicklers sind hier nicht überprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von ToshLLM",
        "content": "**Fünf Dinge vorab klären: Ihre Hardware, den Beta-Status, was die Agenten-Werkzeuge dürfen, das optionale Teilen von Benchmarks und woher die Geschwindigkeitswerte stammen.**",
        "items": [
          "Hardware: Die [Voraussetzungen](https://github.com/engeldlgado/toshllm#requirements) nennen macOS 14 oder neuer, einen Intel-Mac mit Metal-fähiger AMD-GPU und mindestens 16 GB RAM. Besitzer von Macs mit Apple Silicon sollten die Alternativen unten prüfen.",
          "Status: Das README nennt ToshLLM Beta und „solide für den täglichen Gebrauch“ mit möglichen Ecken und Kanten; mehrere Funktionen wie Dynamic MoE, Videogenerierung und Cache-Speicherung gelten noch als in der Erprobung.",
          "Agenten-Werkzeuge: Laut README kann das Modell Dateien und Befehle lesen, bearbeiten und ausführen, wobei jeder Schritt eine Freigabe verlangt, und Werkzeuge verbundener MCP-Server nutzen. Prüfen Sie jede Anfrage, bevor Sie zustimmen.",
          "Teilen: Die [Beitragsseite](https://toshllm.com/contribute) sagt, dass Community-Benchmarks erst nach Ihrer Prüfung der Daten und Bestätigung gesendet werden; bestätigen Sie nicht, wenn nichts den Mac verlassen soll.",
          "Zahlen: Die Geschwindigkeiten im README misst der Entwickler auf einer RX 6700 XT mit 12 GB; bei Ihnen weichen sie je nach Modell, Kontextlänge und Kühlung ab.",
          "Alternativen: [LM Studio](/de/power-local-llm/lm-studio-review), [Ollama](/de/power-local-llm/ollama-review) und [Jan](/de/power-local-llm/jan-review) laufen auf deutlich mehr Rechnern."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "Was ist ToshLLM?",
        "content": [
          "**ToshLLM ist eine native SwiftUI-App mit einem eingebauten, angepassten llama.cpp-Motor, damit Intel-Macs mit AMD-Grafikkarten Sprachmodelle auf der GPU ausführen können.** Der Entwickler sagt, Standardmotoren liefern auf AMD-Einzelkarten fehlerhafte Ausgaben und lesen Modellgewichte langsam, und seine Patches beheben beides. Die App erkennt Ihre Hardware, schätzt den Speicherbedarf je Modell und empfiehlt passende Modelle aus einem kuratierten Katalog oder von Hugging Face.",
          "Über den Chat hinaus bietet sie eine lokale OpenAI-kompatible API, einen Router-Modus, der das in jeder Anfrage genannte Modell lädt, mehrere Server gleichzeitig, Multi-GPU- und eGPU-Aufteilung, Benchmarks, Whisper-Diktat, Bildeingabe sowie Bild- und Videogenerierung (Beta). Der Entwickler nennt außerdem Agenten-Werkzeuge, optionale Mathe-Werkzeuge und einen MCP-Client."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie das Disk-Image von der GitHub-Releases-Seite herunter, ziehen Sie ToshLLM in Programme und öffnen Sie es.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Download",
            "Details": "[GitHub-Releases](https://github.com/engeldlgado/toshllm/releases/latest): eine .dmg; für ältere Macs gibt es laut README einen separaten Build ohne AVX2"
          },
          {
            "Option": "Installation",
            "Details": "Eigenständig; laut README sind weder Homebrew noch Python nötig. Ab 0.86.5 ist die App signiert und von Apple notarisiert"
          },
          {
            "Option": "Preis",
            "Details": "Kostenlos; Spenden sind freiwillig, laut README"
          },
          {
            "Option": "Website",
            "Details": "[toshllm.com](https://toshllm.com)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "Das neueste gelesene Release war v0.89.0 vom 8. Dezember 2026. Auf der Website wurde keine Datenschutzerklärung gefunden."
      },
      "setup": {
        "id": "setup",
        "title": "ToshLLM einrichten",
        "numberedItems": [
          "Die neueste `.dmg` von der GitHub-Releaseseite laden; ältere Macs ohne AVX2 brauchen die Datei mit `-noavx2`.",
          "ToshLLM in den Programme-Ordner ziehen und öffnen.",
          "Die App Grafikkarte und Speicher erkennen lassen.",
          "Ein empfohlenes Modell aus dem Katalog oder von Hugging Face laden.",
          "In der App chatten oder andere Programme mit `http://127.0.0.1:8080` verbinden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Mac:** Intel mit AMD-GPU mit Metal-Unterstützung, macOS 14 oder neuer.",
          "**Speicher:** mindestens 16 GB RAM, 32 GB empfohlen für Mixture-of-Experts-Modelle der 35B-Klasse.",
          "**Karte:** entwickelt und abgestimmt auf einer RX 6700 XT mit 12 GB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Modell (Messung des Entwicklers)",
          "Generierung, Token pro Sekunde"
        ],
        "rows": [
          {
            "Modell (Messung des Entwicklers)": "Qwen3-8B Q4_K_M",
            "Generierung, Token pro Sekunde": "61"
          },
          {
            "Modell (Messung des Entwicklers)": "Qwen3.5-9B Q4_K_M",
            "Generierung, Token pro Sekunde": "52"
          },
          {
            "Modell (Messung des Entwicklers)": "gpt-oss-20B Q4_K_M",
            "Generierung, Token pro Sekunde": "94"
          },
          {
            "Modell (Messung des Entwicklers)": "Qwen3.6-35B-A3B Q4_K_S",
            "Generierung, Token pro Sekunde": "29"
          }
        ],
        "note": "Werte des Entwicklers, gemessen auf einer RX 6700 XT 12 GB mit Engine 0.85.5; Qwen-4-Modelle laufen ab v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "Die Liste stammt aus dem README und von der Website."
        ],
        "items": [
          "**Chat.** Dauerhafte Unterhaltungen, Markdown, Dateianhänge, Bildeingabe und eine Live-Anzeige der Token pro Sekunde.",
          "**Modelle.** Ein kuratierter Katalog mit Speicherschätzungen für Ihre Hardware, Hugging-Face-Suche und Mixture-of-Experts-Steuerung für Modelle, die nicht in den Grafikspeicher passen.",
          "**API und Server.** Eine OpenAI-kompatible API unter 127.0.0.1:8080, Router-Modus und mehrere Server gleichzeitig mit eigenen Modellen und GPUs.",
          "**Agenten und MCP.** Werkzeuge zum Lesen, Bearbeiten und Ausführen von Dateien mit Freigabe pro Schritt, eine JavaScript-Sandbox und externe MCP-Server.",
          "**Audio.** Whisper.cpp-Diktat und ein Studio für Transkription und Untertitel.",
          "**Kreativ (Beta).** Lokale Bildgenerierung und ein experimenteller Videomodus; das README warnt, dass wenige Sekunden Video Minuten dauern.",
          "**Benchmarks.** Geschwindigkeitstests je Konfiguration mit Verlauf; die Tabelle des Entwicklers nennt etwa 61 Token pro Sekunde bei Qwen3-8B Q4_K_M auf einer RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Chat ohne Cloud:** mehrere Gespräche führen und Dateien oder Screenshots anhängen.",
          "**Coding-Assistenten:** Cline oder Continue auf die lokale API richten.",
          "**Transkripte:** mit Whisper diktieren oder Untertitel als SRT oder VTT exportieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Absturz mit „illegal hardware instruction“.** Ältere Macs ohne AVX2 brauchen den `-noavx2`-Build.",
          "**macOS blockiert den ersten Start.** Bis Version 0.86.4 unter Datenschutz & Sicherheit „Dennoch öffnen“ wählen oder aktualisieren.",
          "**Externe Coding-Clients wirken träge.** Laut README brauchen deren lange feste Prompts auf GPUs ohne Attention-Kernel Minuten."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es geeignet ist",
        "items": [
          "Besitzer von Intel-Macs oder Hackintosh-Rechnern mit AMD-GPU, die lokale Modelle auf der Grafikkarte wollen.",
          "Menschen, die eine kostenlose Mac-App mit offenem Quelltext und lokaler OpenAI-API für andere Werkzeuge suchen.",
          "Tüftler, die Beta-Software akzeptieren und Release-Notes lesen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen und Konkurrenten",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos; proprietär",
            "Wichtigster Unterschied": "Desktop-Chat-App mit eigenem Motor und Modellkatalog; Closed Source"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos; MIT",
            "Wichtigster Unterschied": "Modell-Runner und -Manager mit API; Open Source"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos; Apache 2.0 (Variante)",
            "Wichtigster Unterschied": "Open-Source-Desktop-Chat mit lokalen Modellen und MCP"
          }
        ],
        "note": "Plattformen und Preise auf den aktuellen Projektseiten prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Macs unterstützt ToshLLM?",
            "a": "Laut README Intel-Macs mit macOS 14 oder neuer, einer Metal-fähigen AMD-GPU und mindestens 16 GB RAM. Apple Silicon wird nicht als Ziel genannt."
          },
          {
            "q": "Ist ToshLLM kostenlos?",
            "a": "Ja, laut README und Website: Es steht unter GPL-3.0 und ist kostenlos nutzbar, Spenden sind freiwillig."
          },
          {
            "q": "Sendet ToshLLM meine Chats irgendwohin?",
            "a": "Das README sagt, die Chats verlassen den Rechner nie und es gibt keine Konten. Das optionale Teilen von Benchmarks sendet nach Ihrer Bestätigung Daten an die Website des Entwicklers."
          },
          {
            "q": "Können andere Werkzeuge es nutzen?",
            "a": "Das README beschreibt eine OpenAI-kompatible API unter 127.0.0.1:8080, mit der sich Coding-Assistenten wie Cline oder Continue verbinden können; deren große feste Prompts können auf GPUs ohne Metal-Attention-Kernel langsam sein."
          },
          {
            "q": "Ist es stabil?",
            "a": "Der Entwickler nennt es Beta und „solide für den täglichen Gebrauch“, mit Ecken und Kanten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "ToshLLM ist ein kostenloser Weg unter GPL-3.0, lokale Modelle auf der Grafikkarte eines Intel-Macs mit AMD-Hardware laufen zu lassen, mit Chat, OpenAI-kompatibler API, MCP und Whisper-Diktat. Es passt zu Besitzern dieser Macs, die mit Beta-Software zufrieden sind und jede Agenten-Freigabe prüfen; für andere Rechner decken die genannten Alternativen mehr Plattformen ab."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[ToshLLM-Website](https://toshllm.com) — Übersicht, Dokumentation, Beitrags- und Unterstützungsseiten, gelesen am 25. Dezember 2026",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, Voraussetzungen, Lizenz und Commits, gelesen am 25. Dezember 2026",
          "[Release v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — Änderungen, veröffentlicht am 8. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LM Studio](/de/power-local-llm/lm-studio-review) — Desktop-Chat-App mit eigenem Motor und Modellkatalog.",
          "[Ollama](/de/power-local-llm/ollama-review) — Modell-Runner und -Manager mit API.",
          "[Jan](/de/power-local-llm/jan-review) — Open-Source-Desktop-Chat mit lokalen Modellen und MCP.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM Review: IA local en la GPU de un Mac Intel",
    "seoTitle": "ToshLLM Review: IA local en la GPU de un Mac Intel",
    "intro": "ToshLLM es una app nativa de macOS, gratuita y con licencia GPL-3.0, que ejecuta modelos de lenguaje abiertos en Mac Intel con tarjetas gráficas AMD mediante una versión modificada de llama.cpp. Este análisis se basa en la web oficial, el repositorio de GitHub y sus notas de versión.",
    "metaDescription": "ToshLLM es una app libre de macOS (GPL-3.0) que ejecuta LLM en la tarjeta AMD de un Mac Intel, con chat, API tipo OpenAI y herramientas MCP.",
    "twitterDescription": "ToshLLM es una app libre de macOS (GPL-3.0) que ejecuta LLM en la tarjeta AMD de un Mac Intel, con chat, API tipo OpenAI y herramientas MCP.",
    "audience": "Propietarios de Mac Intel o Hackintosh con tarjeta AMD que quieren IA local en la GPU.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de ToshLLM",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM pone la tarjeta gráfica AMD de un Mac Intel a trabajar con modelos de lenguaje locales: app nativa gratuita con chat, API tipo OpenAI y herramientas MCP.** **Su autor indica unos 61 tokens por segundo con Qwen3-8B en una RX 6700 XT; la app está en beta y pide macOS 14 o posterior y 16 GB de RAM.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué hace ToshLLM?",
        "answer": "Ejecuta modelos abiertos en la tarjeta AMD de un Mac Intel y recomienda los que caben en tu memoria. Incluye chat, dictado con Whisper y una API compatible con OpenAI para otras herramientas.",
        "bullets": [
          "Necesita macOS 14 o posterior y 16 GB de RAM; se recomiendan 32 GB para modelos de clase 35B, según el README.",
          "Ofrece una API compatible con OpenAI en 127.0.0.1:8080, con acceso opcional desde la red local.",
          "El autor la llama beta; sus cifras de velocidad salen de su propia RX 6700 XT."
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
        "label": "Antes de instalar ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es ToshLLM?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones y modelos locales",
        "anchor": "key-features"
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
            "text": "ToshLLM es una app para Mac que ejecuta modelos de lenguaje locales en la tarjeta gráfica de los Mac Intel con GPU AMD."
          },
          {
            "type": "plain-terms",
            "text": "Descargas una imagen de disco, abres la app y detecta tu tarjeta gráfica y sugiere modelos que caben en su memoria."
          }
        ],
        "items": [
          "Versión: la v0.89.0 se publicó el 8 de diciembre de 2026 y el último commit leído es del 7 de diciembre de 2026.",
          "Licencia: GPL-3.0, según el repositorio.",
          "Requisitos: macOS 14 o posterior, un Mac Intel con GPU AMD compatible con Metal y 16 GB de RAM o más.",
          "Extras: herramientas de agente con permiso paso a paso, cliente MCP, dictado con Whisper y generación de imágenes en beta.",
          "Autor: un desarrollador individual; no se indica empresa ni país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio oficial, el repositorio y sus notas de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado ToshLLM, así que las cifras de velocidad del autor no están verificadas aquí."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar ToshLLM",
        "content": "**Cinco cosas que resolver antes de instalar: tu hardware, el estado beta, qué pueden hacer las herramientas de agente, el envío opcional de benchmarks y de dónde salen las cifras de velocidad.**",
        "items": [
          "Hardware: los [requisitos](https://github.com/engeldlgado/toshllm#requirements) indican macOS 14 o posterior, un Mac Intel con GPU AMD compatible con Metal y 16 GB de RAM o más. Quien tenga un Mac con Apple Silicon debería mirar las alternativas de abajo.",
          "Estado: el README llama beta a ToshLLM y lo describe como «sólido para el uso diario» con posibles asperezas; varias funciones, como Dynamic MoE, la generación de vídeo y el guardado de caché, figuran aún como en pruebas.",
          "Herramientas de agente: según el README, el modelo puede leer, editar y ejecutar archivos y comandos pidiendo permiso en cada paso, y usar herramientas de servidores MCP que conectes. Revisa cada petición antes de aprobarla.",
          "Envío: la [página de contribución](https://toshllm.com/contribute) dice que los benchmarks de la comunidad solo se envían después de que revises los datos y confirmes; no confirmes si no quieres que salga nada del Mac.",
          "Cifras: las velocidades del README las midió el autor en una RX 6700 XT de 12 GB; las tuyas variarán según el modelo, la longitud de contexto y la refrigeración.",
          "Alternativas: [LM Studio](/es/power-local-llm/lm-studio-review), [Ollama](/es/power-local-llm/ollama-review) y [Jan](/es/power-local-llm/jan-review) funcionan en muchos más equipos."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "¿Qué es ToshLLM?",
        "content": [
          "**ToshLLM es una app nativa en SwiftUI que incluye un motor llama.cpp modificado para que los Mac Intel con tarjetas gráficas AMD ejecuten modelos de lenguaje en la GPU.** El autor dice que los motores estándar producen salidas corruptas en GPU AMD dedicadas y leen los pesos del modelo con lentitud, y que sus parches corrigen ambas cosas. La app detecta tu hardware, estima el uso de memoria por modelo y recomienda los que caben, desde un catálogo curado o desde Hugging Face.",
          "Además del chat ofrece una API local compatible con OpenAI, un modo enrutador que carga el modelo que nombra cada petición, varios servidores a la vez, reparto entre varias GPU y eGPU, benchmarks, dictado con Whisper, entrada de imágenes y generación de imagen y vídeo en beta. El autor también menciona herramientas de agente, herramientas matemáticas opcionales y un cliente MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga la imagen de disco desde la página de versiones de GitHub, arrastra ToshLLM a Aplicaciones y ábrelo.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Detalles": "[Versiones en GitHub](https://github.com/engeldlgado/toshllm/releases/latest): un .dmg; existe una compilación aparte sin AVX2 para Mac antiguos, según el README"
          },
          {
            "Opción": "Instalación",
            "Detalles": "Autónoma; según el README no hacen falta Homebrew ni Python. Desde la 0.86.5 la app está firmada y notarizada por Apple"
          },
          {
            "Opción": "Precio",
            "Detalles": "Gratis; las donaciones son opcionales, según el README"
          },
          {
            "Opción": "Web",
            "Detalles": "[toshllm.com](https://toshllm.com)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "La última versión leída fue la v0.89.0, publicada el 8 de diciembre de 2026. No se encontró una página de política de privacidad en el sitio."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar ToshLLM",
        "numberedItems": [
          "Descarga el último `.dmg` de las releases de GitHub; los Mac antiguos sin AVX2 necesitan el archivo que acaba en `-noavx2`.",
          "Arrastra ToshLLM a Aplicaciones y ábrelo.",
          "Deja que detecte tu tarjeta gráfica y tu memoria.",
          "Descarga un modelo recomendado del catálogo o de Hugging Face.",
          "Chatea en la app o conecta otras herramientas a `http://127.0.0.1:8080`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Intel con GPU AMD compatible con Metal y macOS 14 o posterior.",
          "**Memoria:** 16 GB de RAM como mínimo; 32 GB recomendados para modelos mixture-of-experts de clase 35B.",
          "**Tarjeta:** el proyecto se desarrolla y ajusta en una RX 6700 XT de 12 GB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Modelo (prueba del autor)",
          "Generación, tokens por segundo"
        ],
        "rows": [
          {
            "Modelo (prueba del autor)": "Qwen3-8B Q4_K_M",
            "Generación, tokens por segundo": "61"
          },
          {
            "Modelo (prueba del autor)": "Qwen3.5-9B Q4_K_M",
            "Generación, tokens por segundo": "52"
          },
          {
            "Modelo (prueba del autor)": "gpt-oss-20B Q4_K_M",
            "Generación, tokens por segundo": "94"
          },
          {
            "Modelo (prueba del autor)": "Qwen3.6-35B-A3B Q4_K_S",
            "Generación, tokens por segundo": "29"
          }
        ],
        "note": "Cifras del autor, medidas en una RX 6700 XT de 12 GB con el motor 0.85.5; los modelos Qwen 4 cargan desde la v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "La lista procede del README y del sitio."
        ],
        "items": [
          "**Chat.** Conversaciones persistentes, Markdown, archivos adjuntos, entrada de imágenes y un indicador en vivo de tokens por segundo.",
          "**Modelos.** Un catálogo curado con estimaciones de memoria para tu hardware, búsqueda en Hugging Face y gestión de mezcla de expertos para modelos que no caben en la memoria gráfica.",
          "**API y servidores.** Una API compatible con OpenAI en 127.0.0.1:8080, modo enrutador y varios servidores a la vez, cada uno con sus modelos y GPU.",
          "**Agentes y MCP.** Herramientas para leer, editar y ejecutar archivos con permiso paso a paso, un entorno aislado de JavaScript y servidores MCP externos.",
          "**Audio.** Dictado con Whisper.cpp y un estudio de transcripción y subtítulos.",
          "**Creatividad (beta).** Generación local de imágenes y un modo de vídeo experimental; el README advierte de que unos segundos de vídeo tardan minutos.",
          "**Benchmarks.** Pruebas de velocidad por configuración con historial; la tabla del autor indica, por ejemplo, unos 61 tokens por segundo con Qwen3-8B Q4_K_M en una RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chat sin nube:** varias conversaciones con archivos o capturas adjuntos.",
          "**Asistentes de código:** apunta Cline o Continue a la API local.",
          "**Transcripciones:** dicta con Whisper o exporta subtítulos SRT o VTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**La app se cierra con «illegal hardware instruction».** Los Mac sin AVX2 necesitan la versión `-noavx2`.",
          "**macOS bloquea el primer arranque.** Hasta la 0.86.4, usa «Abrir de todos modos» en Privacidad y seguridad, o actualiza.",
          "**Clientes de código externos lentos.** Según el README, sus largos prompts fijos tardan minutos en GPU sin el kernel de atención."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Propietarios de Mac Intel o equipos Hackintosh con GPU AMD que quieren modelos locales en la tarjeta gráfica.",
          "Personas que buscan una app gratuita de código abierto para Mac con una API local tipo OpenAI para otras herramientas.",
          "Aficionados que aceptan software beta y leen las notas de versión."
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
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis; propietario",
            "Diferencia clave": "App de chat de escritorio con motor propio y catálogo de modelos; código cerrado"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis; MIT",
            "Diferencia clave": "Ejecutor y gestor de modelos locales con API; código abierto"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis; Apache 2.0 (variante)",
            "Diferencia clave": "App de chat de escritorio de código abierto con modelos locales y MCP"
          }
        ],
        "note": "Consulta plataformas y precios en las páginas actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué Mac admite ToshLLM?",
            "a": "Según el README, Mac Intel con macOS 14 o posterior, una GPU AMD compatible con Metal y al menos 16 GB de RAM. Apple Silicon no figura como destino."
          },
          {
            "q": "¿Es gratis ToshLLM?",
            "a": "Sí, según el README y el sitio: tiene licencia GPL-3.0 y se puede usar gratis, con donaciones opcionales."
          },
          {
            "q": "¿Envía ToshLLM mis chats a algún sitio?",
            "a": "El README dice que los chats nunca salen del equipo y que no hay cuentas. El envío opcional de benchmarks manda datos al sitio del autor tras tu confirmación."
          },
          {
            "q": "¿Pueden usarlo otras herramientas?",
            "a": "El README describe una API compatible con OpenAI en 127.0.0.1:8080 a la que pueden conectarse asistentes de código como Cline o Continue; sus prompts fijos y grandes pueden ser lentos en GPU sin el kernel de atención de Metal."
          },
          {
            "q": "¿Es estable?",
            "a": "El autor la llama beta y «sólida para el uso diario», con asperezas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "ToshLLM es una forma gratuita y con GPL-3.0 de ejecutar modelos locales en la tarjeta gráfica de un Mac Intel con hardware AMD, con chat, API compatible con OpenAI, MCP y dictado con Whisper. Encaja con propietarios de esos Mac a los que les va bien el software beta y que revisan cada permiso de agente; para otros equipos, las alternativas anteriores cubren más plataformas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de ToshLLM](https://toshllm.com) — resumen, documentación, páginas de contribución y apoyo, leídas el 25 de diciembre de 2026",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requisitos, licencia y commits, leídos el 25 de diciembre de 2026",
          "[Versión v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — cambios, publicada el 8 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LM Studio](/es/power-local-llm/lm-studio-review) — app de chat de escritorio con motor propio y catálogo de modelos.",
          "[Ollama](/es/power-local-llm/ollama-review) — ejecutor y gestor de modelos locales con API.",
          "[Jan](/es/power-local-llm/jan-review) — app de chat de escritorio de código abierto con modelos locales y MCP.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM Review : IA locale sur le GPU d’un Mac Intel",
    "seoTitle": "ToshLLM Review : IA locale sur le GPU d’un Mac Intel",
    "intro": "ToshLLM est une application macOS native, gratuite et sous licence GPL-3.0, qui exécute des modèles de langage ouverts sur des Mac Intel équipés de cartes graphiques AMD grâce à une version modifiée de llama.cpp. Cet article repose sur le site officiel, le dépôt GitHub et ses notes de version.",
    "metaDescription": "ToshLLM est une appli macOS libre (GPL-3.0) qui exécute des LLM sur la carte AMD d’un Mac Intel, avec chat, API de type OpenAI et outils MCP.",
    "twitterDescription": "ToshLLM est une appli macOS libre (GPL-3.0) qui exécute des LLM sur la carte AMD d’un Mac Intel, avec chat, API de type OpenAI et outils MCP.",
    "audience": "Propriétaires de Mac Intel ou de Hackintosh avec carte AMD qui veulent une IA locale sur le GPU.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis ToshLLM",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM met la carte graphique AMD d’un Mac Intel au travail sur des modèles de langage locaux : appli native gratuite avec chat, API de type OpenAI et outils MCP.** **Son auteur annonce environ 61 tokens par seconde avec Qwen3-8B sur une RX 6700 XT ; l’appli est en bêta et demande macOS 14 ou plus et 16 Go de RAM.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait ToshLLM ?",
        "answer": "Elle exécute des modèles ouverts sur la carte AMD d’un Mac Intel et recommande ceux qui tiennent en mémoire. Elle inclut le chat, la dictée Whisper et une API compatible OpenAI pour d’autres outils.",
        "bullets": [
          "Demande macOS 14 ou plus et 16 Go de RAM ; 32 Go sont recommandés pour les modèles de classe 35B, selon le README.",
          "Fournit une API compatible OpenAI sur 127.0.0.1:8080, avec accès réseau local en option.",
          "L’auteur la dit en bêta ; ses vitesses viennent de sa propre RX 6700 XT."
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
        "label": "Avant d’installer ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que ToshLLM ?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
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
            "text": "ToshLLM est une appli Mac qui exécute des modèles de langage locaux sur la carte graphique des Mac Intel à GPU AMD."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez une image disque, ouvrez l’appli, et elle détecte votre carte graphique et propose des modèles qui tiennent dans sa mémoire."
          }
        ],
        "items": [
          "Version : la v0.89.0 est sortie le 8 décembre 2026 et le dernier commit lu date du 7 décembre 2026.",
          "Licence : GPL-3.0, d’après le dépôt.",
          "Prérequis : macOS 14 ou plus, un Mac Intel avec GPU AMD compatible Metal, 16 Go de RAM ou plus.",
          "Extras : outils d’agent avec autorisation étape par étape, client MCP, dictée Whisper et génération d’images en bêta.",
          "Auteur : un développeur individuel ; ni société ni pays indiqués."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site officiel, le dépôt et ses notes de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé ToshLLM ; les chiffres de vitesse de l’auteur ne sont pas vérifiés ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer ToshLLM",
        "content": "**Cinq points à régler avant l’installation : votre matériel, le statut bêta, ce que les outils d’agent peuvent faire, le partage facultatif de benchmarks et l’origine des chiffres de vitesse.**",
        "items": [
          "Matériel : les [prérequis](https://github.com/engeldlgado/toshllm#requirements) indiquent macOS 14 ou plus, un Mac Intel avec GPU AMD compatible Metal et 16 Go de RAM ou plus. Les propriétaires de Mac Apple Silicon devraient regarder les alternatives ci-dessous.",
          "Statut : le README qualifie ToshLLM de bêta, « solide pour un usage quotidien » avec d’éventuelles aspérités ; plusieurs fonctions comme Dynamic MoE, la génération vidéo et la sauvegarde du cache sont encore listées en test.",
          "Outils d’agent : d’après le README, le modèle peut lire, modifier et exécuter des fichiers et des commandes, avec une autorisation à chaque étape, et utiliser les outils de serveurs MCP que vous connectez. Examinez chaque demande avant de l’approuver.",
          "Partage : la [page de contribution](https://toshllm.com/contribute) indique que les benchmarks communautaires ne sont envoyés qu’après que vous avez examiné les données et confirmé ; ne confirmez pas si rien ne doit quitter le Mac.",
          "Chiffres : les vitesses du README ont été mesurées par l’auteur sur une RX 6700 XT de 12 Go ; les vôtres varieront selon le modèle, la longueur de contexte et le refroidissement.",
          "Alternatives : [LM Studio](/fr/power-local-llm/lm-studio-review), [Ollama](/fr/power-local-llm/ollama-review) et [Jan](/fr/power-local-llm/jan-review) fonctionnent sur beaucoup plus de machines."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "Qu’est-ce que ToshLLM ?",
        "content": [
          "**ToshLLM est une appli native SwiftUI qui embarque un moteur llama.cpp modifié pour que les Mac Intel avec cartes graphiques AMD exécutent des modèles de langage sur le GPU.** L’auteur affirme que les moteurs standard produisent des sorties corrompues sur les GPU AMD dédiés et lisent lentement les poids du modèle, et que ses correctifs règlent les deux problèmes. L’appli détecte votre matériel, estime l’usage mémoire par modèle et recommande ceux qui conviennent, depuis un catalogue sélectionné ou depuis Hugging Face.",
          "Au-delà du chat, elle propose une API locale compatible OpenAI, un mode routeur qui charge le modèle nommé par chaque requête, plusieurs serveurs à la fois, la répartition sur plusieurs GPU et eGPU, des benchmarks, la dictée Whisper, l’entrée d’images et la génération d’images et de vidéo en bêta. L’auteur mentionne aussi des outils d’agent, des outils de calcul facultatifs et un client MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez l’image disque depuis la page des versions GitHub, glissez ToshLLM dans Applications et ouvrez-le.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Détails": "[Versions GitHub](https://github.com/engeldlgado/toshllm/releases/latest) : un .dmg ; une version distincte sans AVX2 existe pour les anciens Mac, d’après le README"
          },
          {
            "Option": "Installation",
            "Détails": "Autonome ; d’après le README, ni Homebrew ni Python ne sont nécessaires. Depuis la 0.86.5, l’appli est signée et notarisée par Apple"
          },
          {
            "Option": "Prix",
            "Détails": "Gratuit ; les dons sont facultatifs, d’après le README"
          },
          {
            "Option": "Site web",
            "Détails": "[toshllm.com](https://toshllm.com)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub : engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "La dernière version lue était la v0.89.0, publiée le 8 décembre 2026. Aucune page de politique de confidentialité n’a été trouvée sur le site."
      },
      "setup": {
        "id": "setup",
        "title": "Installer ToshLLM",
        "numberedItems": [
          "Téléchargez le dernier `.dmg` depuis les releases GitHub ; les vieux Mac sans AVX2 prennent le fichier en `-noavx2`.",
          "Glissez ToshLLM dans Applications et ouvrez-le.",
          "Laissez l’appli détecter la carte graphique et la mémoire.",
          "Téléchargez un modèle recommandé, du catalogue ou de Hugging Face.",
          "Discutez dans l’appli ou reliez d’autres outils à `http://127.0.0.1:8080`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Mac :** Intel avec GPU AMD compatible Metal, sous macOS 14 ou plus.",
          "**Mémoire :** 16 Go de RAM au minimum, 32 Go conseillés pour les modèles mixture-of-experts de classe 35B.",
          "**Carte :** projet développé et réglé sur une RX 6700 XT 12 Go."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Modèle (mesure de l’auteur)",
          "Génération, tokens par seconde"
        ],
        "rows": [
          {
            "Modèle (mesure de l’auteur)": "Qwen3-8B Q4_K_M",
            "Génération, tokens par seconde": "61"
          },
          {
            "Modèle (mesure de l’auteur)": "Qwen3.5-9B Q4_K_M",
            "Génération, tokens par seconde": "52"
          },
          {
            "Modèle (mesure de l’auteur)": "gpt-oss-20B Q4_K_M",
            "Génération, tokens par seconde": "94"
          },
          {
            "Modèle (mesure de l’auteur)": "Qwen3.6-35B-A3B Q4_K_S",
            "Génération, tokens par seconde": "29"
          }
        ],
        "note": "Chiffres de l’auteur, mesurés sur une RX 6700 XT 12 Go avec le moteur 0.85.5 ; les modèles Qwen 4 se chargent à partir de la v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "La liste vient du README et du site."
        ],
        "items": [
          "**Chat.** Conversations persistantes, Markdown, pièces jointes, entrée d’images et affichage en direct des jetons par seconde.",
          "**Modèles.** Un catalogue sélectionné avec estimations de mémoire pour votre matériel, la recherche Hugging Face et la gestion des mélanges d’experts pour les modèles qui ne tiennent pas dans la mémoire graphique.",
          "**API et serveurs.** Une API compatible OpenAI sur 127.0.0.1:8080, un mode routeur et plusieurs serveurs à la fois, chacun avec ses modèles et son GPU.",
          "**Agents et MCP.** Outils pour lire, modifier et exécuter des fichiers avec autorisation étape par étape, un bac à sable JavaScript et des serveurs MCP externes.",
          "**Audio.** Dictée Whisper.cpp et un studio de transcription et de sous-titres.",
          "**Création (bêta).** Génération d’images locale et mode vidéo expérimental ; le README prévient que quelques secondes de vidéo prennent des minutes.",
          "**Benchmarks.** Tests de vitesse par configuration avec historique ; le tableau de l’auteur indique par exemple environ 61 jetons par seconde avec Qwen3-8B Q4_K_M sur une RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Chat sans cloud :** plusieurs conversations, fichiers ou captures joints.",
          "**Assistants de code :** pointez Cline ou Continue vers l’API locale.",
          "**Transcriptions :** dictez avec Whisper ou exportez des sous-titres SRT ou VTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Plantage « illegal hardware instruction ».** Les Mac sans AVX2 ont besoin du build `-noavx2`.",
          "**macOS bloque le premier lancement.** Jusqu’à la 0.86.4, utilisez « Ouvrir quand même » dans Confidentialité et sécurité, ou mettez à jour.",
          "**Clients de code externes lents.** Selon le README, leurs longs prompts fixes prennent des minutes sur les GPU sans noyau d’attention."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "Les propriétaires de Mac Intel ou de Hackintosh avec GPU AMD qui veulent des modèles locaux sur la carte graphique.",
          "Les personnes qui cherchent une appli Mac gratuite et ouverte avec une API locale type OpenAI pour d’autres outils.",
          "Les bricoleurs qui acceptent un logiciel en bêta et lisent les notes de version."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit ; propriétaire",
            "Différence principale": "Appli de chat de bureau avec moteur propre et catalogue de modèles ; code fermé"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit ; MIT",
            "Différence principale": "Exécuteur et gestionnaire de modèles locaux avec API ; open source"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit ; Apache 2.0 (variante)",
            "Différence principale": "Appli de chat de bureau open source avec modèles locaux et MCP"
          }
        ],
        "note": "Vérifiez plateformes et prix sur les pages actuelles des projets."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quels Mac ToshLLM prend-il en charge ?",
            "a": "D’après le README, les Mac Intel sous macOS 14 ou plus avec un GPU AMD compatible Metal et au moins 16 Go de RAM. Apple Silicon n’est pas cité comme cible."
          },
          {
            "q": "ToshLLM est-il gratuit ?",
            "a": "Oui, d’après le README et le site : il est sous GPL-3.0 et gratuit, avec des dons facultatifs."
          },
          {
            "q": "ToshLLM envoie-t-il mes conversations quelque part ?",
            "a": "Le README dit que les conversations ne quittent jamais la machine et qu’il n’y a pas de comptes. Le partage facultatif de benchmarks envoie des données au site de l’auteur après votre confirmation."
          },
          {
            "q": "D’autres outils peuvent-ils l’utiliser ?",
            "a": "Le README décrit une API compatible OpenAI sur 127.0.0.1:8080 à laquelle des assistants de code comme Cline ou Continue peuvent se connecter ; leurs gros prompts fixes peuvent être lents sur les GPU sans le noyau d’attention Metal."
          },
          {
            "q": "Est-il stable ?",
            "a": "L’auteur le dit bêta et « solide pour un usage quotidien », avec des aspérités."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ToshLLM est un moyen gratuit, sous GPL-3.0, de faire tourner des modèles locaux sur la carte graphique d’un Mac Intel équipé AMD, avec chat, API compatible OpenAI, MCP et dictée Whisper. Il convient aux propriétaires de ces Mac à l’aise avec un logiciel en bêta et qui examinent chaque autorisation d’agent ; pour d’autres machines, les alternatives ci-dessus couvrent plus de plateformes."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site ToshLLM](https://toshllm.com) — présentation, documentation, pages contribution et soutien, lues le 25 décembre 2026",
          "[GitHub : engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, prérequis, licence et commits, lus le 25 décembre 2026",
          "[Version v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — changements, publiée le 8 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LM Studio](/fr/power-local-llm/lm-studio-review) — appli de chat de bureau avec moteur propre et catalogue de modèles.",
          "[Ollama](/fr/power-local-llm/ollama-review) — exécuteur et gestionnaire de modèles locaux avec API.",
          "[Jan](/fr/power-local-llm/jan-review) — appli de chat de bureau open source avec modèles locaux et MCP.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLMレビュー：Intel MacのGPUでローカルAI",
    "seoTitle": "ToshLLMレビュー：Intel MacのGPUでローカルAI",
    "intro": "ToshLLMは、AMDグラフィックスカードを搭載したIntel Mac上で、改変版llama.cppを使ってオープンな言語モデルを動かす、無料のGPL-3.0ライセンスのネイティブmacOSアプリです。本レビューは公式サイト、GitHubリポジトリ、リリースノートに基づきます。",
    "metaDescription": "ToshLLMはGPL-3.0の無料macOSアプリです。Intel MacのAMDグラフィックスでローカルLLMを動かし、チャット、OpenAI互換API、MCPツールを備えます。",
    "twitterDescription": "ToshLLMはGPL-3.0の無料macOSアプリです。Intel MacのAMDグラフィックスでローカルLLMを動かし、チャット、OpenAI互換API、MCPツールを備えます。",
    "audience": "AMDグラフィックス搭載のIntel MacやHackintoshでGPUのローカルAIを使いたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ToshLLM レビュー",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLMは、Intel MacのAMDグラフィックスカードでローカル言語モデルを動かす無料のネイティブアプリです。チャット、OpenAI互換API、MCPツールを備えます。** **開発者はRX 6700 XTでQwen3-8Bが毎秒約61トークンと報告しています。ベータ版で、macOS 14以降と16 GBのRAMが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ToshLLMは何をしますか？",
        "answer": "Intel MacのAMDカードでオープンな言語モデルを動かし、メモリに収まるモデルを推奨します。チャット、Whisperの音声入力、他のツール向けのOpenAI互換APIも備えます。",
        "bullets": [
          "READMEによるとmacOS 14以降と16 GBのRAMが必要で、35B級には32 GBが推奨です。",
          "127.0.0.1:8080でOpenAI互換APIを提供し、LAN公開も選べます。",
          "開発者はベータ版としており、速度は開発者のRX 6700 XTでの数値です。"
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
        "label": "ToshLLMをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ToshLLMとは?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ToshLLMのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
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
            "text": "ToshLLMは、AMD GPU搭載のIntel Macでローカル言語モデルをグラフィックスカード上で動かすMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ディスクイメージをダウンロードしてアプリを開くと、グラフィックスカードを検出し、そのメモリに収まるモデルを提案します。"
          }
        ],
        "items": [
          "リリース：v0.89.0は2026年12月8日公開、確認した最新コミットは12月7日です。",
          "ライセンス: リポジトリによればGPL-3.0です。",
          "要件: macOS 14以降、Metal対応のAMD GPUを搭載したIntel Mac、16 GB以上のRAM。",
          "追加機能: ステップごとに許可を求めるエージェントツール、MCPクライアント、Whisperによる音声入力、ベータ版の画像生成。",
          "開発者：個人開発で、会社や国は記載されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式サイト、リポジトリ、リリースノートに基づいています。PromptQuorumはToshLLMをインストールもテストもしていないため、開発者の速度の数値は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ToshLLMをインストールする前に",
        "content": "**インストール前に決めておく5点は、ハードウェア、ベータ版であること、エージェントツールにできること、任意のベンチマーク共有、速度の数値の出所です。**",
        "items": [
          "ハードウェア: [要件](https://github.com/engeldlgado/toshllm#requirements)には、macOS 14以降、Metal対応のAMD GPUを搭載したIntel Mac、16 GB以上のRAMが挙げられています。Apple SiliconのMacをお使いの方は、下の代替を確認してください。",
          "状態: READMEはToshLLMをベータ版で「日常使用に十分安定」としつつ粗い部分があり得ると述べ、Dynamic MoE、動画生成、キャッシュ保存などはまだテスト中と記しています。",
          "エージェントツール: READMEによると、モデルはファイルやコマンドの読み取り、編集、実行をステップごとの許可つきで行え、接続したMCPサーバーのツールも使えます。承認する前に各リクエストを確認してください。",
          "共有: [コントリビュートのページ](https://toshllm.com/contribute)によれば、コミュニティのベンチマークはデータを確認して承認した後にのみ送信されます。Macの外に何も出したくない場合は承認しないでください。",
          "数値: READMEの速度は開発者が12 GBのRX 6700 XTで測ったもので、お使いの環境ではモデル、コンテキスト長、冷却によって異なります。",
          "代替: [LM Studio](/ja/power-local-llm/lm-studio-review)、[Ollama](/ja/power-local-llm/ollama-review)、[Jan](/ja/power-local-llm/jan-review)は、はるかに多くのマシンで動きます。"
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "ToshLLMとは?",
        "content": [
          "**ToshLLMは、改変版llama.cppエンジンを同梱したネイティブSwiftUIアプリで、AMDグラフィックスカード搭載のIntel MacがGPUで言語モデルを動かせるようにします。** 開発者は、標準のエンジンではAMDの単体GPUで出力が壊れ、モデルの重みの読み込みも遅いが、自分のパッチで両方が解消されると述べています。アプリはハードウェアを検出し、モデルごとのメモリ使用量を見積もり、厳選カタログまたはHugging Faceから収まるモデルを推奨します。",
          "チャットのほかに、ローカルのOpenAI互換API、リクエストが指名したモデルを読み込むルーターモード、複数サーバーの同時実行、複数GPUやeGPUへの分割、ベンチマーク、Whisperによる音声入力、画像入力、ベータ版の画像・動画生成があります。開発者はエージェントツール、任意の数学ツール、MCPクライアントも挙げています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubのリリースページからディスクイメージをダウンロードし、ToshLLMをアプリケーションにドラッグして開きます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "内容": "[GitHubのリリース](https://github.com/engeldlgado/toshllm/releases/latest): .dmg。READMEによれば、古いMac向けにAVX2なしの別ビルドがあります"
          },
          {
            "項目": "インストール",
            "内容": "READMEによれば自己完結型で、HomebrewもPythonも不要です。0.86.5以降、アプリはAppleの署名と公証を受けています"
          },
          {
            "項目": "価格",
            "内容": "無料。READMEによれば寄付は任意です"
          },
          {
            "項目": "公式サイト",
            "内容": "[toshllm.com](https://toshllm.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)、GPL-3.0"
          }
        ],
        "note": "確認した最新リリースは2026年12月8日公開のv0.89.0です。サイトにプライバシーポリシーのページは見つかりませんでした。"
      },
      "setup": {
        "id": "setup",
        "title": "ToshLLMのセットアップ手順",
        "numberedItems": [
          "GitHubのリリースから最新の`.dmg`を取得します。AVX2のない古いMacは`-noavx2`で終わるファイルを選びます。",
          "ToshLLMをアプリケーションにドラッグして起動します。",
          "アプリにグラフィックスカードとメモリを検出させます。",
          "推奨モデルをカタログかHugging Faceから取得します。",
          "アプリ内でチャットするか、他のツールを`http://127.0.0.1:8080`に接続します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**Mac：** Metal対応AMD GPUを持つIntel MacでmacOS 14以降。",
          "**メモリ：** 最低16 GB。35B級のMoEモデルには32 GB推奨。",
          "**カード：** RX 6700 XT 12 GBで開発・調整されています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "モデル（開発者の測定）",
          "生成速度（トークン/秒）"
        ],
        "rows": [
          {
            "モデル（開発者の測定）": "Qwen3-8B Q4_K_M",
            "生成速度（トークン/秒）": "61"
          },
          {
            "モデル（開発者の測定）": "Qwen3.5-9B Q4_K_M",
            "生成速度（トークン/秒）": "52"
          },
          {
            "モデル（開発者の測定）": "gpt-oss-20B Q4_K_M",
            "生成速度（トークン/秒）": "94"
          },
          {
            "モデル（開発者の測定）": "Qwen3.6-35B-A3B Q4_K_S",
            "生成速度（トークン/秒）": "29"
          }
        ],
        "note": "開発者がRX 6700 XT 12 GBとエンジン0.85.5で測定した値です。Qwen 4はv0.89.0から読み込めます。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "以下の一覧はREADMEとサイトに基づきます。"
        ],
        "items": [
          "**チャット。** 永続的な会話、Markdown、ファイル添付、画像入力、リアルタイムのトークン毎秒表示。",
          "**モデル。** お使いのハードウェア向けのメモリ見積もり付きの厳選カタログ、Hugging Face検索、グラフィックスメモリに収まらないモデル向けのMixture-of-Experts対応。",
          "**APIとサーバー。** 127.0.0.1:8080のOpenAI互換API、ルーターモード、モデルとGPUを別々に割り当てた複数サーバーの同時実行。",
          "**エージェントとMCP。** ステップごとの許可つきでファイルを読み取り・編集・実行するツール、JavaScriptサンドボックス、外部MCPサーバー。",
          "**音声。** Whisper.cppによる音声入力と、文字起こし・字幕スタジオ。",
          "**クリエイティブ(ベータ)。** ローカルの画像生成と実験的な動画モード。READMEは、数秒の動画に数分かかると警告しています。",
          "**ベンチマーク。** 構成ごとの速度テストと履歴。開発者の表には、RX 6700 XTでQwen3-8B Q4_K_Mの生成が約61トークン毎秒と記載されています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**クラウドなしのチャット：** 複数の会話を保持し、ファイルや画面キャプチャを添付します。",
          "**コーディング支援：** ClineやContinueをローカルAPIに向けます。",
          "**文字起こし：** Whisperで音声入力し、SRTやVTTで字幕を書き出します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**「illegal hardware instruction」で落ちる。** AVX2のないMacは`-noavx2`版が必要です。",
          "**初回起動がブロックされる。** 0.86.4以前は「プライバシーとセキュリティ」で「このまま開く」を選ぶか更新します。",
          "**外部のコーディングクライアントが遅い。** READMEによると、長い固定プロンプトはアテンションカーネルのないGPUで数分かかります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "AMD GPU搭載のIntel MacやHackintoshで、グラフィックスカード上のローカルモデルを使いたい人。",
          "他のツール向けにローカルのOpenAI互換APIを備えた、無料でソース公開のMacアプリを探している人。",
          "ベータ版を受け入れ、リリースノートを読む人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料、プロプライエタリ",
            "主な違い": "独自エンジンとモデルカタログを持つデスクトップチャットアプリ(クローズドソース)"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "APIを備えたローカルモデルの実行・管理ツール(オープンソース)"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料、Apache 2.0(変種)",
            "主な違い": "ローカルモデルとMCPに対応するオープンソースのデスクトップチャットアプリ"
          }
        ],
        "note": "対応環境と価格は各プロジェクトの最新ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ToshLLMはどのMacに対応していますか?",
            "a": "READMEによれば、macOS 14以降で、Metal対応のAMD GPUと16 GB以上のRAMを備えたIntel Macです。Apple Siliconは対象として挙げられていません。"
          },
          {
            "q": "ToshLLMは無料ですか?",
            "a": "はい。READMEとサイトによれば、GPL-3.0で無料で使え、寄付は任意です。"
          },
          {
            "q": "ToshLLMは会話をどこかに送りますか?",
            "a": "READMEには、会話はマシンの外に出ず、アカウントも不要と記載されています。任意のベンチマーク共有では、承認後に開発者のサイトへデータが送られます。"
          },
          {
            "q": "他のツールから使えますか?",
            "a": "READMEは127.0.0.1:8080のOpenAI互換APIを説明しており、ClineやContinueなどのコーディングアシスタントが接続できます。それらの大きな固定プロンプトは、Metalアテンションカーネルのない GPU では遅くなることがあります。"
          },
          {
            "q": "安定していますか?",
            "a": "開発者はベータ版で「日常使用に十分安定」だが粗い部分があるとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ToshLLMは、AMDハードウェアを搭載したIntel Macのグラフィックスカードでローカルモデルを動かす、無料のGPL-3.0の方法で、チャット、OpenAI互換API、MCP、Whisper音声入力を備えます。ベータ版で問題なく、エージェントの許可を一つずつ確認できる所有者向けです。他のマシンには、上記の代替がより多くの環境に対応します。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[ToshLLMサイト](https://toshllm.com) — 概要、ドキュメント、コントリビュートとサポートのページ(2026年12月25日確認)",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README、要件、ライセンス、コミット(2026年12月25日確認)",
          "[リリースv0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 変更内容(2026年12月8日公開)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studio](/ja/power-local-llm/lm-studio-review) — 独自エンジンとモデルカタログを持つデスクトップチャットアプリ。",
          "[Ollama](/ja/power-local-llm/ollama-review) — APIを備えたローカルモデルの実行・管理ツール。",
          "[Jan](/ja/power-local-llm/jan-review) — ローカルモデルとMCPに対応するオープンソースのデスクトップチャットアプリ。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM Review: IA local na GPU de um Mac com Intel",
    "seoTitle": "ToshLLM Review: IA local na GPU de um Mac com Intel",
    "intro": "O ToshLLM é um app nativo de macOS, gratuito e com licença GPL-3.0, que roda modelos de linguagem abertos em Macs Intel com placas de vídeo AMD usando uma versão modificada do llama.cpp. Esta análise se baseia no site oficial, no repositório GitHub e nas notas de versão.",
    "metaDescription": "ToshLLM é um app livre de macOS (GPL-3.0) que roda LLMs na placa AMD de um Mac Intel, com chat, API estilo OpenAI e ferramentas MCP para outros apps.",
    "twitterDescription": "ToshLLM é um app livre de macOS (GPL-3.0) que roda LLMs na placa AMD de um Mac Intel, com chat, API estilo OpenAI e ferramentas MCP para outros apps.",
    "audience": "Donos de Macs Intel ou Hackintosh com placa AMD que querem IA local na GPU.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do ToshLLM",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**O ToshLLM coloca a placa de vídeo AMD de um Mac Intel para rodar modelos de linguagem locais: app nativo gratuito com chat, API estilo OpenAI e ferramentas MCP.** **O autor informa cerca de 61 tokens por segundo com Qwen3-8B em uma RX 6700 XT; o app está em beta e pede macOS 14 ou superior e 16 GB de RAM.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o ToshLLM faz?",
        "answer": "Ele roda modelos abertos na placa AMD de um Mac Intel e recomenda os que cabem na sua memória. Inclui chat, ditado com Whisper e uma API compatível com OpenAI para outras ferramentas.",
        "bullets": [
          "Exige macOS 14 ou superior e 16 GB de RAM; 32 GB são recomendados para modelos da classe 35B, segundo o README.",
          "Oferece uma API compatível com OpenAI em 127.0.0.1:8080, com acesso opcional pela rede local.",
          "O autor chama o app de beta; os números de velocidade vêm da própria RX 6700 XT dele."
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
        "label": "Antes de instalar o ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o ToshLLM?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos e modelos locais",
        "anchor": "key-features"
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
        "label": "Para quem é",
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
            "text": "O ToshLLM é um app para Mac que roda modelos de linguagem locais na placa de vídeo de Macs Intel com GPU AMD."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa uma imagem de disco, abre o app, e ele detecta sua placa de vídeo e sugere modelos que cabem na memória dela."
          }
        ],
        "items": [
          "Versão: a v0.89.0 saiu em 8 de dezembro de 2026 e o último commit lido é de 7 de dezembro de 2026.",
          "Licença: GPL-3.0, segundo o repositório.",
          "Requisitos: macOS 14 ou mais recente, um Mac Intel com GPU AMD compatível com Metal e 16 GB de RAM ou mais.",
          "Extras: ferramentas de agente com permissão a cada passo, cliente MCP, ditado com Whisper e geração de imagens em beta.",
          "Autor: um desenvolvedor individual; não há empresa nem país informados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site oficial, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o ToshLLM, então os números de velocidade do autor não são verificados aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o ToshLLM",
        "content": "**Cinco pontos para resolver antes de instalar: seu hardware, o status beta, o que as ferramentas de agente podem fazer, o envio opcional de benchmarks e a origem dos números de velocidade.**",
        "items": [
          "Hardware: os [requisitos](https://github.com/engeldlgado/toshllm#requirements) listam macOS 14 ou mais recente, um Mac Intel com GPU AMD compatível com Metal e 16 GB de RAM ou mais. Quem tem um Mac com Apple Silicon deve olhar as alternativas abaixo.",
          "Status: o README chama o ToshLLM de beta e «sólido para o uso diário», com possíveis arestas; vários recursos, como Dynamic MoE, geração de vídeo e gravação de cache, ainda aparecem como em teste.",
          "Ferramentas de agente: segundo o README, o modelo pode ler, editar e executar arquivos e comandos, com permissão a cada passo, e usar ferramentas de servidores MCP que você conectar. Revise cada pedido antes de aprovar.",
          "Envio: a [página de contribuição](https://toshllm.com/contribute) diz que benchmarks da comunidade só são enviados depois que você revisa os dados e confirma; não confirme se não quiser que nada saia do Mac.",
          "Números: as velocidades do README foram medidas pelo autor em uma RX 6700 XT de 12 GB; as suas variarão conforme o modelo, o tamanho do contexto e a refrigeração.",
          "Alternativas: [LM Studio](/pt/power-local-llm/lm-studio-review), [Ollama](/pt/power-local-llm/ollama-review) e [Jan](/pt/power-local-llm/jan-review) rodam em muito mais máquinas."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "O que é o ToshLLM?",
        "content": [
          "**O ToshLLM é um app nativo em SwiftUI que traz um motor llama.cpp modificado para que Macs Intel com placas de vídeo AMD rodem modelos de linguagem na GPU.** O autor diz que os motores padrão produzem saída corrompida em GPUs AMD dedicadas e leem os pesos do modelo devagar, e que seus patches corrigem os dois problemas. O app detecta seu hardware, estima o uso de memória por modelo e recomenda os que cabem, a partir de um catálogo curado ou do Hugging Face.",
          "Além do chat, oferece uma API local compatível com OpenAI, um modo roteador que carrega o modelo citado em cada pedido, vários servidores ao mesmo tempo, divisão entre várias GPUs e eGPUs, benchmarks, ditado com Whisper, entrada de imagens e geração de imagem e vídeo em beta. O autor também cita ferramentas de agente, ferramentas matemáticas opcionais e um cliente MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe a imagem de disco na página de versões do GitHub, arraste o ToshLLM para Aplicativos e abra.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Detalhes": "[Versões no GitHub](https://github.com/engeldlgado/toshllm/releases/latest): um .dmg; há uma versão separada sem AVX2 para Macs antigos, segundo o README"
          },
          {
            "Opção": "Instalação",
            "Detalhes": "Autônoma; segundo o README, não são necessários Homebrew nem Python. Desde a 0.86.5 o app é assinado e notarizado pela Apple"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Gratuito; doações são opcionais, segundo o README"
          },
          {
            "Opção": "Site",
            "Detalhes": "[toshllm.com](https://toshllm.com)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "A última versão lida foi a v0.89.0, publicada em 8 de dezembro de 2026. Nenhuma página de política de privacidade foi encontrada no site."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o ToshLLM",
        "numberedItems": [
          "Baixe o `.dmg` mais recente nas releases do GitHub; Macs antigos sem AVX2 precisam do arquivo com final `-noavx2`.",
          "Arraste o ToshLLM para Aplicativos e abra.",
          "Deixe o app detectar a placa de vídeo e a memória.",
          "Baixe um modelo recomendado, do catálogo ou do Hugging Face.",
          "Converse no app ou conecte outras ferramentas a `http://127.0.0.1:8080`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Intel com GPU AMD compatível com Metal, no macOS 14 ou superior.",
          "**Memória:** mínimo de 16 GB de RAM; 32 GB recomendados para modelos mixture-of-experts da classe 35B.",
          "**Placa:** o projeto é desenvolvido e ajustado em uma RX 6700 XT de 12 GB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Modelo (teste do autor)",
          "Geração, tokens por segundo"
        ],
        "rows": [
          {
            "Modelo (teste do autor)": "Qwen3-8B Q4_K_M",
            "Geração, tokens por segundo": "61"
          },
          {
            "Modelo (teste do autor)": "Qwen3.5-9B Q4_K_M",
            "Geração, tokens por segundo": "52"
          },
          {
            "Modelo (teste do autor)": "gpt-oss-20B Q4_K_M",
            "Geração, tokens por segundo": "94"
          },
          {
            "Modelo (teste do autor)": "Qwen3.6-35B-A3B Q4_K_S",
            "Geração, tokens por segundo": "29"
          }
        ],
        "note": "Números do autor, medidos em uma RX 6700 XT de 12 GB com o motor 0.85.5; modelos Qwen 4 carregam a partir da v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "A lista vem do README e do site."
        ],
        "items": [
          "**Chat.** Conversas persistentes, Markdown, anexos, entrada de imagens e um indicador ao vivo de tokens por segundo.",
          "**Modelos.** Um catálogo curado com estimativas de memória para o seu hardware, busca no Hugging Face e tratamento de mistura de especialistas para modelos que não cabem na memória gráfica.",
          "**API e servidores.** Uma API compatível com OpenAI em 127.0.0.1:8080, modo roteador e vários servidores ao mesmo tempo, cada um com seus modelos e GPU.",
          "**Agentes e MCP.** Ferramentas para ler, editar e executar arquivos com permissão a cada passo, um ambiente isolado de JavaScript e servidores MCP externos.",
          "**Áudio.** Ditado com Whisper.cpp e um estúdio de transcrição e legendas.",
          "**Criação (beta).** Geração local de imagens e um modo de vídeo experimental; o README avisa que poucos segundos de vídeo levam minutos.",
          "**Benchmarks.** Testes de velocidade por configuração com histórico; a tabela do autor lista, por exemplo, cerca de 61 tokens por segundo com Qwen3-8B Q4_K_M em uma RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Chat sem nuvem:** várias conversas com arquivos ou capturas anexados.",
          "**Assistentes de código:** aponte Cline ou Continue para a API local.",
          "**Transcrições:** dite com Whisper ou exporte legendas SRT ou VTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**O app fecha com “illegal hardware instruction”.** Macs sem AVX2 precisam da versão `-noavx2`.",
          "**O macOS bloqueia a primeira abertura.** Até a 0.86.4, use “Abrir mesmo assim” em Privacidade e Segurança, ou atualize.",
          "**Clientes de código externos lentos.** Segundo o README, seus longos prompts fixos levam minutos em GPUs sem o kernel de atenção."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "Donos de Macs Intel ou Hackintosh com GPU AMD que querem modelos locais na placa de vídeo.",
          "Pessoas que buscam um app gratuito e aberto para Mac com uma API local estilo OpenAI para outras ferramentas.",
          "Entusiastas que aceitam software beta e leem as notas de versão."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito; proprietário",
            "Principal diferença": "App de chat para desktop com motor próprio e catálogo de modelos; código fechado"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito; MIT",
            "Principal diferença": "Executor e gerenciador de modelos locais com API; código aberto"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito; Apache 2.0 (variante)",
            "Principal diferença": "App de chat para desktop de código aberto com modelos locais e MCP"
          }
        ],
        "note": "Confira plataformas e preços nas páginas atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais Macs o ToshLLM suporta?",
            "a": "Segundo o README, Macs Intel com macOS 14 ou mais recente, uma GPU AMD compatível com Metal e pelo menos 16 GB de RAM. Apple Silicon não é citado como alvo."
          },
          {
            "q": "O ToshLLM é gratuito?",
            "a": "Sim, segundo o README e o site: tem licença GPL-3.0 e uso gratuito, com doações opcionais."
          },
          {
            "q": "O ToshLLM envia minhas conversas para algum lugar?",
            "a": "O README diz que as conversas nunca saem da máquina e que não há contas. O envio opcional de benchmarks manda dados ao site do autor depois da sua confirmação."
          },
          {
            "q": "Outras ferramentas podem usá-lo?",
            "a": "O README descreve uma API compatível com OpenAI em 127.0.0.1:8080 à qual assistentes de código como Cline ou Continue podem se conectar; os prompts fixos e grandes deles podem ser lentos em GPUs sem o kernel de atenção do Metal."
          },
          {
            "q": "É estável?",
            "a": "O autor o chama de beta e «sólido para o uso diário», com arestas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O ToshLLM é um jeito gratuito, com GPL-3.0, de rodar modelos locais na placa de vídeo de um Mac Intel com hardware AMD, com chat, API compatível com OpenAI, MCP e ditado com Whisper. Serve a donos desses Macs que aceitam bem software beta e revisam cada permissão de agente; para outras máquinas, as alternativas acima cobrem mais plataformas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do ToshLLM](https://toshllm.com) — visão geral, documentação, páginas de contribuição e apoio, lidas em 25 de dezembro de 2026",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requisitos, licença e commits, lidos em 25 de dezembro de 2026",
          "[Versão v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — mudanças, publicada em 8 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LM Studio](/pt/power-local-llm/lm-studio-review) — app de chat para desktop com motor próprio e catálogo de modelos.",
          "[Ollama](/pt/power-local-llm/ollama-review) — executor e gerenciador de modelos locais com API.",
          "[Jan](/pt/power-local-llm/jan-review) — app de chat para desktop de código aberto com modelos locais e MCP.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة ToshLLM: ذكاء محلي على رسوميات Mac Intel",
    "seoTitle": "مراجعة ToshLLM: ذكاء محلي على رسوميات Mac Intel",
    "intro": "ToshLLM تطبيق macOS أصلي مجاني بترخيص GPL-3.0 يشغّل نماذج لغوية مفتوحة على أجهزة Mac Intel ببطاقات رسوميات AMD باستخدام نسخة معدّلة من llama.cpp. تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub وملاحظات الإصدار.",
    "metaDescription": "ToshLLM تطبيق macOS مجاني برخصة GPL-3.0 يشغّل نماذج محلية على بطاقة AMD في Mac Intel، مع دردشة وواجهة بنمط OpenAI وأدوات MCP.",
    "twitterDescription": "ToshLLM تطبيق macOS مجاني برخصة GPL-3.0 يشغّل نماذج محلية على بطاقة AMD في Mac Intel، مع دردشة وواجهة بنمط OpenAI وأدوات MCP.",
    "audience": "أصحاب أجهزة Mac Intel أو Hackintosh ببطاقة AMD الراغبون في ذكاء محلي على البطاقة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ToshLLM",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**يشغّل ToshLLM نماذج اللغة المحلية على بطاقة رسوميات AMD في Mac Intel، في تطبيق أصلي مجاني مع دردشة وواجهة بنمط OpenAI وأدوات MCP.** **يذكر المطوّر نحو 61 رمزًا في الثانية مع Qwen3-8B على RX 6700 XT؛ التطبيق بيتا ويتطلب macOS 14 أو أحدث وذاكرة 16 GB.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفعل ToshLLM؟",
        "answer": "يشغّل نماذج مفتوحة على بطاقة AMD في Mac Intel ويقترح ما يتسع له الذاكرة، ويتضمن دردشة وإملاء Whisper وواجهة متوافقة مع OpenAI لأدوات أخرى.",
        "bullets": [
          "يتطلب بحسب README نظام macOS 14 أو أحدث وذاكرة 16 GB، ويوصى بـ32 GB لنماذج فئة 35B.",
          "يوفر واجهة متوافقة مع OpenAI على 127.0.0.1:8080 مع وصول اختياري عبر الشبكة المحلية.",
          "يصفه المطوّر بأنه بيتا، وأرقام السرعة من بطاقته RX 6700 XT."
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
        "label": "قبل تثبيت ToshLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو ToshLLM؟",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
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
            "text": "ToshLLM تطبيق Mac يشغّل نماذج اللغة المحلية على بطاقة الرسوميات في أجهزة Mac Intel ذات معالج AMD الرسومي."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل صورة قرص وتفتح التطبيق فيكتشف بطاقتك الرسومية ويقترح نماذج تناسب ذاكرتها."
          }
        ],
        "items": [
          "الإصدار: صدر v0.89.0 في 8 ديسمبر 2026 وآخر إيداع مقروء بتاريخ 7 ديسمبر 2026.",
          "الترخيص: GPL-3.0 بحسب المستودع.",
          "المتطلبات: macOS 14 أو أحدث، وجهاز Mac Intel بمعالج رسوميات AMD يدعم Metal، وذاكرة 16 جيجابايت أو أكثر.",
          "إضافات: أدوات وكيل بإذن عند كل خطوة، وعميل MCP، وإملاء بـ Whisper، وتوليد صور بنسخة بيتا.",
          "المطوّر: شخص واحد، ولا يُذكر شركة أو بلد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع الرسمي والمستودع وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق ToshLLM ولم تختبره، لذا لم يُتحقق هنا من أرقام السرعة التي يذكرها المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت ToshLLM",
        "content": "**خمسة أمور تحسمها قبل التثبيت: عتادك، وحالة البيتا، وما تستطيع أدوات الوكيل فعله، ومشاركة المقاييس الاختيارية، ومصدر أرقام السرعة.**",
        "items": [
          "العتاد: تذكر [المتطلبات](https://github.com/engeldlgado/toshllm#requirements) نظام macOS 14 أو أحدث وجهاز Mac Intel بمعالج رسوميات AMD يدعم Metal وذاكرة 16 جيجابايت أو أكثر. ينبغي لأصحاب أجهزة Mac بمعالج Apple Silicon مراجعة البدائل أدناه.",
          "الحالة: يصف README التطبيق بأنه بيتا و«مستقر للاستخدام اليومي» مع احتمال وجود عيوب؛ وتُدرج ميزات عدة مثل Dynamic MoE وتوليد الفيديو وحفظ الذاكرة المؤقتة على أنها لا تزال قيد الاختبار.",
          "أدوات الوكيل: بحسب README يستطيع النموذج قراءة الملفات والأوامر وتعديلها وتنفيذها مع طلب إذن عند كل خطوة، واستخدام أدوات خوادم MCP التي تربطها. راجع كل طلب قبل الموافقة عليه.",
          "المشاركة: تقول [صفحة المساهمة](https://toshllm.com/contribute) إن مقاييس المجتمع لا تُرسل إلا بعد أن تراجع البيانات وتؤكد؛ فلا تؤكد إن كنت لا تريد أن يغادر شيء جهاز Mac.",
          "الأرقام: قاس المطوّر السرعات في README على بطاقة RX 6700 XT بذاكرة 12 جيجابايت؛ وستختلف سرعاتك بحسب النموذج وطول السياق والتبريد.",
          "البدائل: يعمل [LM Studio](/ar/power-local-llm/lm-studio-review) و[Ollama](/ar/power-local-llm/ollama-review) و[Jan](/ar/power-local-llm/jan-review) على أجهزة أكثر بكثير."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "ما هو ToshLLM؟",
        "content": [
          "**ToshLLM تطبيق SwiftUI أصلي يضم محرك llama.cpp معدّلًا كي تشغّل أجهزة Mac Intel ببطاقات رسوميات AMD النماذج اللغوية على معالج الرسوميات.** يقول المطوّر إن المحركات القياسية تنتج مخرجات تالفة على بطاقات AMD المنفصلة وتقرأ أوزان النموذج ببطء، وإن تعديلاته تعالج الأمرين. يكتشف التطبيق عتادك ويقدّر استهلاك الذاكرة لكل نموذج ويوصي بما يناسب من كتالوج منتقى أو من Hugging Face.",
          "وإلى جانب الدردشة يقدّم واجهة محلية متوافقة مع OpenAI، ووضع موجّه يحمّل النموذج المذكور في كل طلب، وعدة خوادم في آن واحد، وتقسيمًا على عدة بطاقات وeGPU، ومقاييس أداء، وإملاءً بـ Whisper، وإدخال صور، وتوليد صور وفيديو بنسخة بيتا. ويذكر المطوّر أيضًا أدوات وكيل وأدوات رياضيات اختيارية وعميل MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل صورة القرص من صفحة إصدارات GitHub واسحب ToshLLM إلى التطبيقات ثم افتحه.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "التفاصيل": "[إصدارات GitHub](https://github.com/engeldlgado/toshllm/releases/latest): ملف .dmg؛ وتوجد نسخة منفصلة بلا AVX2 للأجهزة الأقدم بحسب README"
          },
          {
            "الخيار": "التثبيت",
            "التفاصيل": "قائم بذاته؛ بحسب README لا حاجة إلى Homebrew ولا Python. ومنذ 0.86.5 التطبيق موقّع وموثّق من Apple"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني؛ والتبرعات اختيارية بحسب README"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[toshllm.com](https://toshllm.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)، GPL-3.0"
          }
        ],
        "note": "آخر إصدار قُرئ هو v0.89.0 المنشور في 8 ديسمبر 2026. لم تُعثر في الموقع على صفحة سياسة خصوصية."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد ToshLLM",
        "numberedItems": [
          "نزّل أحدث ملف `.dmg` من إصدارات GitHub؛ وأجهزة Mac القديمة بلا AVX2 تحتاج الملف المنتهي بـ `-noavx2`.",
          "اسحب ToshLLM إلى التطبيقات وافتحه.",
          "دع التطبيق يتعرف على البطاقة والذاكرة.",
          "نزّل نموذجًا موصى به من الفهرس أو Hugging Face.",
          "تحدّث داخل التطبيق أو صِل أدوات أخرى بـ `http://127.0.0.1:8080`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الجهاز:** Mac Intel ببطاقة AMD تدعم Metal ونظام macOS 14 أو أحدث.",
          "**الذاكرة:** 16 GB على الأقل، ويوصى بـ32 GB لنماذج مزيج الخبراء من فئة 35B.",
          "**البطاقة:** طُوّر المشروع وضُبط على RX 6700 XT بسعة 12 GB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "النموذج (قياس المطوّر)",
          "التوليد، رمز في الثانية"
        ],
        "rows": [
          {
            "النموذج (قياس المطوّر)": "Qwen3-8B Q4_K_M",
            "التوليد، رمز في الثانية": "61"
          },
          {
            "النموذج (قياس المطوّر)": "Qwen3.5-9B Q4_K_M",
            "التوليد، رمز في الثانية": "52"
          },
          {
            "النموذج (قياس المطوّر)": "gpt-oss-20B Q4_K_M",
            "التوليد، رمز في الثانية": "94"
          },
          {
            "النموذج (قياس المطوّر)": "Qwen3.6-35B-A3B Q4_K_S",
            "التوليد، رمز في الثانية": "29"
          }
        ],
        "note": "الأرقام للمطوّر، مقيسة على RX 6700 XT بسعة 12 GB والمحرك 0.85.5، ونماذج Qwen 4 تعمل من v0.89.0."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "القائمة من README والموقع."
        ],
        "items": [
          "**الدردشة.** محادثات دائمة وMarkdown ومرفقات وإدخال صور ومؤشر مباشر للرموز في الثانية.",
          "**النماذج.** كتالوج منتقى مع تقديرات ذاكرة لعتادك، وتصفح Hugging Face، ومعالجة مزيج الخبراء للنماذج التي لا تتسع في ذاكرة الرسوميات.",
          "**الواجهة والخوادم.** واجهة متوافقة مع OpenAI على 127.0.0.1:8080، ووضع موجّه، وعدة خوادم في آن واحد لكلٍّ نماذجه وبطاقته.",
          "**الوكلاء وMCP.** أدوات لقراءة الملفات وتعديلها وتنفيذها بإذن عند كل خطوة، وبيئة JavaScript معزولة، وخوادم MCP خارجية.",
          "**الصوت.** إملاء بـ Whisper.cpp واستوديو للنسخ والترجمة النصية.",
          "**الإبداع (بيتا).** توليد صور محلي ووضع فيديو تجريبي؛ ويحذّر README من أن بضع ثوانٍ من الفيديو تستغرق دقائق.",
          "**المقاييس.** اختبارات سرعة لكل إعداد مع سجل؛ ويذكر جدول المطوّر مثلًا نحو 61 رمزًا في الثانية عند توليد Qwen3-8B Q4_K_M على RX 6700 XT."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**دردشة دون سحابة:** عدة محادثات مع إرفاق ملفات أو لقطات شاشة.",
          "**مساعدات البرمجة:** وجّه Cline أو Continue إلى الواجهة المحلية.",
          "**التفريغ:** أمْلِ عبر Whisper أو صدّر ترجمات SRT أو VTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**يتعطل بالرسالة «illegal hardware instruction».** أجهزة Mac بلا AVX2 تحتاج نسخة `-noavx2`.",
          "**يمنع macOS التشغيل الأول.** في 0.86.4 وما قبله اختر «فتح على أي حال» من الخصوصية والأمان، أو حدّث.",
          "**بطء عملاء البرمجة الخارجيين.** بحسب README تستغرق مطالباتهم الثابتة الطويلة دقائق على البطاقات بلا نواة الانتباه."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "أصحاب أجهزة Mac Intel أو Hackintosh ببطاقة AMD الذين يريدون نماذج محلية على بطاقة الرسوميات.",
          "من يبحث عن تطبيق Mac مجاني مفتوح المصدر مع واجهة محلية بنمط OpenAI لأدوات أخرى.",
          "الهواة الذين يقبلون برامج البيتا ويقرؤون ملاحظات الإصدار."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني؛ مغلق",
            "الفرق الأساسي": "تطبيق دردشة لسطح المكتب بمحرك خاص وكتالوج نماذج؛ مغلق المصدر"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني؛ MIT",
            "الفرق الأساسي": "مشغّل ومدير نماذج محلية بواجهة برمجية؛ مفتوح المصدر"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني؛ Apache 2.0 (نسخة معدّلة)",
            "الفرق الأساسي": "تطبيق دردشة مفتوح المصدر لسطح المكتب مع نماذج محلية وMCP"
          }
        ],
        "note": "تحقق من المنصات والأسعار في الصفحات الحالية لكل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما أجهزة Mac التي يدعمها ToshLLM؟",
            "a": "بحسب README: أجهزة Mac Intel بنظام macOS 14 أو أحدث ومعالج رسوميات AMD يدعم Metal وذاكرة لا تقل عن 16 جيجابايت. ولا يُذكر Apple Silicon هدفًا."
          },
          {
            "q": "هل ToshLLM مجاني؟",
            "a": "نعم بحسب README والموقع: ترخيصه GPL-3.0 واستخدامه مجاني مع تبرعات اختيارية."
          },
          {
            "q": "هل يرسل ToshLLM محادثاتي إلى مكان ما؟",
            "a": "يقول README إن المحادثات لا تغادر الجهاز وإنه لا توجد حسابات. أما مشاركة المقاييس الاختيارية فترسل بيانات إلى موقع المطوّر بعد تأكيدك."
          },
          {
            "q": "هل تستطيع أدوات أخرى استخدامه؟",
            "a": "يصف README واجهة متوافقة مع OpenAI على 127.0.0.1:8080 يمكن لمساعدي البرمجة مثل Cline أو Continue الاتصال بها؛ وقد تكون موجّهاتها الثابتة الكبيرة بطيئة على بطاقات بلا نواة الانتباه الخاصة بـ Metal."
          },
          {
            "q": "هل هو مستقر؟",
            "a": "يصفه المطوّر بأنه بيتا و«مستقر للاستخدام اليومي» مع بعض العيوب."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "ToshLLM طريقة مجانية بترخيص GPL-3.0 لتشغيل نماذج محلية على بطاقة رسوميات جهاز Mac Intel بعتاد AMD، مع دردشة وواجهة متوافقة مع OpenAI وMCP وإملاء Whisper. يناسب أصحاب تلك الأجهزة الذين لا يمانعون برامج البيتا ويراجعون كل إذن للوكيل؛ أما الأجهزة الأخرى فالبدائل أعلاه تغطي منصات أكثر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع ToshLLM](https://toshllm.com) — نظرة عامة والوثائق وصفحتا المساهمة والدعم، قُرئت في 25 ديسمبر 2026",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README والمتطلبات والترخيص والالتزامات، قُرئت في 25 ديسمبر 2026",
          "[الإصدار v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — التغييرات، نُشر في 8 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق دردشة لسطح المكتب بمحرك خاص وكتالوج نماذج.",
          "[Ollama](/ar/power-local-llm/ollama-review) — مشغّل ومدير نماذج محلية بواجهة برمجية.",
          "[Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر لسطح المكتب مع نماذج محلية وMCP.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM 评测：用 Intel Mac 显卡跑本地 AI",
    "seoTitle": "ToshLLM 评测：用 Intel Mac 显卡跑本地 AI",
    "intro": "ToshLLM 是一款免费的 GPL-3.0 原生 macOS 应用，借助修改版 llama.cpp，在配备 AMD 显卡的 Intel Mac 上运行开放语言模型。本文依据官网、GitHub 仓库及其发布说明撰写。",
    "metaDescription": "ToshLLM 是 GPL-3.0 许可的免费 macOS 应用，可在 Intel Mac 的 AMD 显卡上运行本地大模型，提供聊天、OpenAI 风格 API 和 MCP 工具。本文说明安装与要求。",
    "twitterDescription": "ToshLLM 是 GPL-3.0 许可的免费 macOS 应用，可在 Intel Mac 的 AMD 显卡上运行本地大模型，提供聊天、OpenAI 风格 API 和 MCP 工具。本文说明安装与要求。",
    "audience": "使用 AMD 显卡的 Intel Mac 或黑苹果、想用显卡跑本地 AI 的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ToshLLM 评测",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM 让 Intel Mac 的 AMD 显卡运行本地语言模型：免费原生应用，带聊天、OpenAI 风格 API 和 MCP 工具。** **开发者称在 RX 6700 XT 上运行 Qwen3-8B 约为每秒 61 个 token；应用处于测试版，需要 macOS 14 或更高版本和 16 GB 内存。**",
    "quickAnswerTop": {
      "zh": {
        "question": "ToshLLM 能做什么？",
        "answer": "它在 Intel Mac 的 AMD 显卡上运行开源语言模型，并推荐内存能容纳的模型；还包含聊天、Whisper 听写以及供其他工具使用的 OpenAI 兼容 API。",
        "bullets": [
          "README 称需要 macOS 14 或更高版本和 16 GB 内存；35B 级模型建议 32 GB。",
          "在 127.0.0.1:8080 提供 OpenAI 兼容 API，可选开放局域网访问。",
          "开发者称其为测试版；速度数据来自其自己的 RX 6700 XT。"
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
        "label": "安装 ToshLLM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "ToshLLM 是什么？",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 ToshLLM",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "功能与本地模型",
        "anchor": "key-features"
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
            "text": "ToshLLM 是一款 Mac 应用，可在配备 AMD 显卡的 Intel Mac 上用显卡运行本地语言模型。"
          },
          {
            "type": "plain-terms",
            "text": "下载磁盘镜像并打开应用，它会检测您的显卡，并推荐显存装得下的模型。"
          }
        ],
        "items": [
          "版本：v0.89.0 于2026年12月8日发布，读到的最新提交为12月7日。",
          "许可证：据仓库为 GPL-3.0。",
          "需求：macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 的 Intel Mac、16 GB 或更多内存。",
          "附加功能：逐步授权的智能体工具、MCP 客户端、Whisper 听写和测试版图像生成。",
          "开发者：个人开发者，未注明公司或国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026 年 12 月 25 日阅读的官方网站、仓库及其发布说明。PromptQuorum 没有安装或测试 ToshLLM，因此这里没有核实开发者的速度数据。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 ToshLLM 之前",
        "content": "**安装前要先定下五件事：您的硬件、测试版状态、智能体工具能做什么、可选的基准测试共享，以及速度数据的来源。**",
        "items": [
          "硬件：[需求](https://github.com/engeldlgado/toshllm#requirements)列出 macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 的 Intel Mac，以及 16 GB 或更多内存。Apple Silicon Mac 用户应查看下面的替代品。",
          "状态：README 称 ToshLLM 为测试版，“日常使用足够稳定”但可能有毛刺；Dynamic MoE、视频生成和缓存保存等多项功能仍列为测试中。",
          "智能体工具：据 README，模型可以读取、编辑和运行文件与命令，每一步都需要授权，并可使用您连接的 MCP 服务器的工具。批准前请检查每个请求。",
          "共享：[贡献页面](https://toshllm.com/contribute)称，社区基准测试只在您检查数据并确认后才提交；如果不希望任何内容离开 Mac，请不要确认。",
          "数据：README 中的速度由开发者在 12 GB 的 RX 6700 XT 上测得；您的结果会因模型、上下文长度和散热而不同。",
          "替代品：[LM Studio](/zh/power-local-llm/lm-studio-review)、[Ollama](/zh/power-local-llm/ollama-review)和[Jan](/zh/power-local-llm/jan-review)可在更多机器上运行。"
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "ToshLLM 是什么？",
        "content": [
          "**ToshLLM 是一款原生 SwiftUI 应用，内置修改版 llama.cpp 引擎，让配备 AMD 显卡的 Intel Mac 能在 GPU 上运行语言模型。** 开发者称，标准引擎在 AMD 独立显卡上会输出乱码，并且读取模型权重很慢，他的补丁解决了这两点。应用会检测您的硬件，估算每个模型的内存占用，并从精选目录或 Hugging Face 推荐合适的模型。",
          "除聊天外，它还提供本地 OpenAI 兼容 API、按请求所指名模型加载的路由模式、同时运行多个服务器、多 GPU 和 eGPU 拆分、基准测试、Whisper 听写、图像输入，以及测试版的图像和视频生成。开发者还列出智能体工具、可选的数学工具和 MCP 客户端。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub 发布页下载磁盘镜像，把 ToshLLM 拖到“应用程序”并打开。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "下载",
            "详情": "[GitHub 发布页](https://github.com/engeldlgado/toshllm/releases/latest)：一个 .dmg；据 README，旧款 Mac 另有不含 AVX2 的构建"
          },
          {
            "项目": "安装",
            "详情": "自包含；据 README 无需 Homebrew 或 Python。自 0.86.5 起应用已由 Apple 签名并公证"
          },
          {
            "项目": "价格",
            "详情": "免费；据 README，捐赠自愿"
          },
          {
            "项目": "官网",
            "详情": "[toshllm.com](https://toshllm.com)"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub：engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)，GPL-3.0"
          }
        ],
        "note": "所读最新发布为 2026 年 12 月 8 日发布的 v0.89.0。网站上没有找到隐私政策页面。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 ToshLLM",
        "numberedItems": [
          "从 GitHub 发布页下载最新 `.dmg`；不支持 AVX2 的旧 Mac 请选文件名以 `-noavx2` 结尾的版本。",
          "将 ToshLLM 拖入“应用程序”并打开。",
          "让应用检测显卡和内存。",
          "从目录或 Hugging Face 下载推荐模型。",
          "在应用内聊天，或将其他工具连接到 `http://127.0.0.1:8080`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Mac：** 支持 Metal 的 AMD 显卡 Intel Mac，macOS 14 或更高。",
          "**内存：** 至少 16 GB；35B 级混合专家模型建议 32 GB。",
          "**显卡：** 项目在 RX 6700 XT 12 GB 上开发和调优。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "模型（开发者测试）",
          "生成速度（token/秒）"
        ],
        "rows": [
          {
            "模型（开发者测试）": "Qwen3-8B Q4_K_M",
            "生成速度（token/秒）": "61"
          },
          {
            "模型（开发者测试）": "Qwen3.5-9B Q4_K_M",
            "生成速度（token/秒）": "52"
          },
          {
            "模型（开发者测试）": "gpt-oss-20B Q4_K_M",
            "生成速度（token/秒）": "94"
          },
          {
            "模型（开发者测试）": "Qwen3.6-35B-A3B Q4_K_S",
            "生成速度（token/秒）": "29"
          }
        ],
        "note": "数据为开发者在 RX 6700 XT 12 GB、引擎 0.85.5 上测得；v0.89.0 起可加载 Qwen 4 模型。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "下列内容来自 README 和网站。"
        ],
        "items": [
          "**聊天。** 持久对话、Markdown、文件附件、图像输入和实时的每秒词元读数。",
          "**模型。** 带有针对您硬件的内存估算的精选目录、Hugging Face 浏览，以及针对显存装不下的模型的混合专家处理。",
          "**API 与服务器。** 127.0.0.1:8080 上兼容 OpenAI 的 API、路由模式，以及各有模型和 GPU 的多个服务器同时运行。",
          "**智能体与 MCP。** 逐步授权地读取、编辑和运行文件的工具、JavaScript 沙盒和外部 MCP 服务器。",
          "**音频。** Whisper.cpp 听写，以及转写和字幕工作室。",
          "**创作（测试版）。** 本地图像生成和实验性视频模式；README 警告几秒钟的视频要花几分钟。",
          "**基准测试。** 按配置进行的速度测试并保存历史；开发者的表格例如列出 RX 6700 XT 上 Qwen3-8B Q4_K_M 生成约 61 词元每秒。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**不上云聊天：** 保留多个对话，可附加文件或截图。",
          "**编程助手：** 将 Cline 或 Continue 指向本地 API。",
          "**转写：** 用 Whisper 听写，或导出 SRT、VTT 字幕。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**报 “illegal hardware instruction” 崩溃。** 不支持 AVX2 的 Mac 需用 `-noavx2` 版本。",
          "**首次启动被 macOS 拦截。** 0.86.4 及更早版本需在“隐私与安全性”中点“仍要打开”，或升级。",
          "**外部编程客户端很慢。** README 称其冗长的固定提示词在无注意力内核的显卡上需数分钟。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "拥有配备 AMD GPU 的 Intel Mac 或 Hackintosh，并希望在显卡上运行本地模型的人。",
          "想要免费、源码公开、带本地 OpenAI 风格 API 供其他工具使用的 Mac 应用的人。",
          "接受测试版软件并会阅读发布说明的爱好者。"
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
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费；专有",
            "主要区别": "自带引擎和模型目录的桌面聊天应用；闭源"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费；MIT",
            "主要区别": "带 API 的本地模型运行与管理工具；开源"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费；Apache 2.0（变体）",
            "主要区别": "支持本地模型和 MCP 的开源桌面聊天应用"
          }
        ],
        "note": "请以各项目当前页面的平台和价格为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ToshLLM 支持哪些 Mac？",
            "a": "据 README，是运行 macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 且至少 16 GB 内存的 Intel Mac。Apple Silicon 未被列为目标。"
          },
          {
            "q": "ToshLLM 免费吗？",
            "a": "是的，据 README 和网站：采用 GPL-3.0，可免费使用，捐赠自愿。"
          },
          {
            "q": "ToshLLM 会把我的聊天发到别处吗？",
            "a": "README 称聊天从不离开本机，也没有账号。可选的基准测试共享会在您确认后把数据发送到开发者的网站。"
          },
          {
            "q": "其他工具能使用它吗？",
            "a": "README 描述了 127.0.0.1:8080 上兼容 OpenAI 的 API，Cline 或 Continue 等编码助手可以连接；它们体积很大的固定提示词在没有 Metal 注意力内核的 GPU 上可能很慢。"
          },
          {
            "q": "它稳定吗？",
            "a": "开发者称其为测试版，“日常使用足够稳定”但有毛刺。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "ToshLLM 是一种免费、采用 GPL-3.0 的方式，让配备 AMD 硬件的 Intel Mac 在显卡上运行本地模型，带有聊天、兼容 OpenAI 的 API、MCP 和 Whisper 听写。它适合能接受测试版软件并逐一检查智能体授权的这类 Mac 用户；对于其他机器，上述替代品支持的平台更多。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[ToshLLM 网站](https://toshllm.com) — 概览、文档、贡献和支持页面，2026 年 12 月 25 日阅读",
          "[GitHub：engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README、需求、许可证和提交，2026 年 12 月 25 日阅读",
          "[发布 v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 变更，2026 年 12 月 8 日发布"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LM Studio](/zh/power-local-llm/lm-studio-review) — 自带引擎和模型目录的桌面聊天应用。",
          "[Ollama](/zh/power-local-llm/ollama-review) — 带 API 的本地模型运行与管理工具。",
          "[Jan](/zh/power-local-llm/jan-review) — 支持本地模型和 MCP 的开源桌面聊天应用。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "ToshLLM 리뷰: Intel Mac GPU로 돌리는 로컬 AI",
    "seoTitle": "ToshLLM 리뷰: Intel Mac GPU로 돌리는 로컬 AI",
    "intro": "ToshLLM은 AMD 그래픽 카드를 단 Intel Mac에서 수정된 llama.cpp로 오픈 언어 모델을 실행하는 무료 GPL-3.0 네이티브 macOS 앱입니다. 이 리뷰는 공식 사이트, GitHub 저장소와 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "ToshLLM은 GPL-3.0 무료 macOS 앱입니다. Intel Mac의 AMD 그래픽 카드에서 로컬 LLM을 실행하며 채팅, OpenAI 호환 API, MCP 도구를 제공합니다.",
    "twitterDescription": "ToshLLM은 GPL-3.0 무료 macOS 앱입니다. Intel Mac의 AMD 그래픽 카드에서 로컬 LLM을 실행하며 채팅, OpenAI 호환 API, MCP 도구를 제공합니다.",
    "audience": "AMD 그래픽이 있는 Intel Mac이나 해킨토시에서 GPU로 로컬 AI를 쓰려는 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ToshLLM 리뷰",
    "targetKeywords": [
      "toshllm review",
      "local llm intel mac amd gpu",
      "toshllm",
      "llama.cpp amd gpu macos",
      "run llm hackintosh rx 6700 xt",
      "toshllm mcp api"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Llama",
      "gpt-oss"
    ],
    "current_hardware_mentioned": [
      "Intel Mac",
      "AMD GPU",
      "RX 6700 XT"
    ],
    "leadAnswerBlock": "**ToshLLM은 Intel Mac의 AMD 그래픽 카드로 로컬 언어 모델을 실행하는 무료 네이티브 앱으로, 채팅과 OpenAI 호환 API, MCP 도구를 갖췄습니다.** **개발자는 RX 6700 XT에서 Qwen3-8B가 초당 약 61토큰이라고 밝힙니다. 베타이며 macOS 14 이상과 RAM 16 GB가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "ToshLLM은 무엇을 하나요?",
        "answer": "Intel Mac의 AMD 카드에서 오픈 언어 모델을 실행하고 메모리에 맞는 모델을 추천합니다. 채팅, Whisper 받아쓰기, 다른 도구용 OpenAI 호환 API도 있습니다.",
        "bullets": [
          "README 기준 macOS 14 이상과 RAM 16 GB가 필요하고 35B급은 32 GB를 권장합니다.",
          "127.0.0.1:8080에서 OpenAI 호환 API를 제공하며 로컬 네트워크 접속은 선택입니다.",
          "개발자는 베타라고 하며 속도 수치는 개발자의 RX 6700 XT 기준입니다."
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
        "label": "ToshLLM을 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "ToshLLM이란?",
        "anchor": "what-is-toshllm"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "ToshLLM 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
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
        "label": "누구에게 적합한가",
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
            "text": "ToshLLM은 AMD GPU가 있는 Intel Mac의 그래픽 카드에서 로컬 언어 모델을 실행하는 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "디스크 이미지를 내려받아 앱을 열면 그래픽 카드를 감지해 그 메모리에 맞는 모델을 제안합니다."
          }
        ],
        "items": [
          "릴리스: v0.89.0은 2026년 12월 8일 공개, 확인한 최신 커밋은 12월 7일입니다.",
          "라이선스: 저장소에 따르면 GPL-3.0입니다.",
          "요구 사항: macOS 14 이상, Metal을 지원하는 AMD GPU를 단 Intel Mac, 16 GB 이상의 RAM.",
          "부가 기능: 단계별 허가를 묻는 에이전트 도구, MCP 클라이언트, Whisper 받아쓰기, 베타 이미지 생성.",
          "개발자: 개인 개발자이며 회사나 국가는 명시되어 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 공식 사이트, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 ToshLLM을 설치하거나 테스트하지 않았으므로 개발자의 속도 수치는 여기서 검증하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ToshLLM을 설치하기 전에",
        "content": "**설치 전에 정할 다섯 가지는 하드웨어, 베타 상태, 에이전트 도구가 할 수 있는 일, 선택적 벤치마크 공유, 속도 수치의 출처입니다.**",
        "items": [
          "하드웨어: [요구 사항](https://github.com/engeldlgado/toshllm#requirements)에는 macOS 14 이상, Metal을 지원하는 AMD GPU를 단 Intel Mac, 16 GB 이상의 RAM이 나와 있습니다. Apple Silicon Mac 사용자는 아래 대안을 확인하십시오.",
          "상태: README는 ToshLLM을 베타이며 “일상 사용에 충분히 안정적”이지만 거친 부분이 있을 수 있다고 하며, Dynamic MoE, 영상 생성, 캐시 저장 같은 여러 기능은 아직 테스트 중으로 분류합니다.",
          "에이전트 도구: README에 따르면 모델은 파일과 명령을 읽고 수정하고 실행할 수 있으며 단계마다 허가를 요청하고, 연결한 MCP 서버의 도구도 쓸 수 있습니다. 승인하기 전에 각 요청을 확인하십시오.",
          "공유: [기여 페이지](https://toshllm.com/contribute)는 커뮤니티 벤치마크가 데이터를 검토하고 확인한 뒤에만 제출된다고 합니다. Mac 밖으로 아무것도 나가지 않기를 원하면 확인하지 마십시오.",
          "수치: README의 속도는 개발자가 12 GB RX 6700 XT에서 측정한 것이며, 모델, 컨텍스트 길이, 냉각에 따라 사용자 환경에서는 달라집니다.",
          "대안: [LM Studio](/ko/power-local-llm/lm-studio-review), [Ollama](/ko/power-local-llm/ollama-review), [Jan](/ko/power-local-llm/jan-review)은 훨씬 더 많은 기기에서 실행됩니다."
        ]
      },
      "overview": {
        "id": "what-is-toshllm",
        "title": "ToshLLM이란?",
        "content": [
          "**ToshLLM은 수정된 llama.cpp 엔진을 내장해, AMD 그래픽 카드를 단 Intel Mac이 GPU에서 언어 모델을 실행하게 해 주는 네이티브 SwiftUI 앱입니다.** 개발자는 표준 엔진이 AMD 단독 GPU에서 깨진 출력을 내고 모델 가중치를 느리게 읽으며, 자신의 패치가 둘 다 해결한다고 말합니다. 앱은 하드웨어를 감지하고 모델별 메모리 사용량을 추정해, 엄선된 카탈로그나 Hugging Face에서 맞는 모델을 추천합니다.",
          "채팅 외에도 로컬 OpenAI 호환 API, 각 요청이 지정한 모델을 불러오는 라우터 모드, 여러 서버 동시 실행, 다중 GPU와 eGPU 분할, 벤치마크, Whisper 받아쓰기, 이미지 입력, 베타 이미지·영상 생성을 제공합니다. 개발자는 에이전트 도구, 선택적 수학 도구, MCP 클라이언트도 언급합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**GitHub 릴리스 페이지에서 디스크 이미지를 내려받아 ToshLLM을 응용 프로그램으로 끌어다 놓고 여십시오.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[GitHub 릴리스](https://github.com/engeldlgado/toshllm/releases/latest): .dmg 파일. README에 따르면 오래된 Mac용으로 AVX2 없는 별도 빌드가 있습니다"
          },
          {
            "항목": "설치",
            "내용": "README에 따르면 독립형이라 Homebrew나 Python이 필요 없습니다. 0.86.5부터 앱은 Apple의 서명과 공증을 받았습니다"
          },
          {
            "항목": "가격",
            "내용": "무료이며 README에 따르면 후원은 선택 사항입니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[toshllm.com](https://toshllm.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0"
          }
        ],
        "note": "확인한 최신 릴리스는 2026년 12월 8일에 공개된 v0.89.0입니다. 사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
      },
      "setup": {
        "id": "setup",
        "title": "ToshLLM 설정 방법",
        "numberedItems": [
          "GitHub 릴리스에서 최신 `.dmg`를 받습니다. AVX2가 없는 구형 Mac은 `-noavx2`로 끝나는 파일을 받습니다.",
          "ToshLLM을 응용 프로그램으로 끌어다 놓고 실행합니다.",
          "앱이 그래픽 카드와 메모리를 감지하게 합니다.",
          "추천 모델을 카탈로그나 Hugging Face에서 받습니다.",
          "앱에서 채팅하거나 다른 도구를 `http://127.0.0.1:8080`에 연결합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Mac:** Metal을 지원하는 AMD GPU가 있는 Intel Mac, macOS 14 이상.",
          "**메모리:** RAM 16 GB 이상, 35B급 MoE 모델은 32 GB 권장.",
          "**카드:** RX 6700 XT 12 GB에서 개발·조정된 프로젝트입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "모델(개발자 측정)",
          "생성 속도(초당 토큰)"
        ],
        "rows": [
          {
            "모델(개발자 측정)": "Qwen3-8B Q4_K_M",
            "생성 속도(초당 토큰)": "61"
          },
          {
            "모델(개발자 측정)": "Qwen3.5-9B Q4_K_M",
            "생성 속도(초당 토큰)": "52"
          },
          {
            "모델(개발자 측정)": "gpt-oss-20B Q4_K_M",
            "생성 속도(초당 토큰)": "94"
          },
          {
            "모델(개발자 측정)": "Qwen3.6-35B-A3B Q4_K_S",
            "생성 속도(초당 토큰)": "29"
          }
        ],
        "note": "개발자가 RX 6700 XT 12 GB, 엔진 0.85.5로 측정한 값이며 Qwen 4 모델은 v0.89.0부터 불러옵니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "아래 목록은 README와 사이트에서 가져왔습니다."
        ],
        "items": [
          "**채팅.** 지속되는 대화, Markdown, 파일 첨부, 이미지 입력, 초당 토큰 실시간 표시.",
          "**모델.** 사용자의 하드웨어에 맞춘 메모리 추정이 있는 엄선된 카탈로그, Hugging Face 탐색, 그래픽 메모리에 들어가지 않는 모델을 위한 전문가 혼합 처리.",
          "**API와 서버.** 127.0.0.1:8080의 OpenAI 호환 API, 라우터 모드, 각자 모델과 GPU를 가진 여러 서버 동시 실행.",
          "**에이전트와 MCP.** 단계별 허가로 파일을 읽고 수정하고 실행하는 도구, JavaScript 샌드박스, 외부 MCP 서버.",
          "**오디오.** Whisper.cpp 받아쓰기와 전사·자막 스튜디오.",
          "**창작(베타).** 로컬 이미지 생성과 실험적 영상 모드. README는 몇 초 분량의 영상에 몇 분이 걸린다고 경고합니다.",
          "**벤치마크.** 구성별 속도 테스트와 기록. 개발자의 표에는 예를 들어 RX 6700 XT에서 Qwen3-8B Q4_K_M 생성이 약 61토큰/초로 나와 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**클라우드 없는 채팅:** 여러 대화를 유지하고 파일이나 스크린샷을 첨부합니다.",
          "**코딩 도우미:** Cline이나 Continue를 로컬 API에 연결합니다.",
          "**전사:** Whisper로 받아쓰거나 SRT·VTT 자막을 내보냅니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**“illegal hardware instruction”으로 종료됨.** AVX2가 없는 Mac은 `-noavx2` 빌드가 필요합니다.",
          "**첫 실행이 차단됨.** 0.86.4 이하에서는 개인정보 보호 및 보안에서 “그래도 열기”를 누르거나 업데이트합니다.",
          "**외부 코딩 클라이언트가 느림.** README에 따르면 긴 고정 프롬프트는 어텐션 커널이 없는 GPU에서 몇 분 걸립니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "AMD GPU를 단 Intel Mac이나 Hackintosh에서 그래픽 카드로 로컬 모델을 쓰고 싶은 사람.",
          "다른 도구용으로 로컬 OpenAI 호환 API를 갖춘 무료 소스 공개 Mac 앱을 찾는 사람.",
          "베타 소프트웨어를 받아들이고 릴리스 노트를 읽는 애호가."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료, 독점",
            "주요 차이": "자체 엔진과 모델 카탈로그를 갖춘 데스크톱 채팅 앱(비공개 소스)"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "API를 갖춘 로컬 모델 실행·관리 도구(오픈소스)"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료, Apache 2.0(변형)",
            "주요 차이": "로컬 모델과 MCP를 지원하는 오픈소스 데스크톱 채팅 앱"
          }
        ],
        "note": "플랫폼과 가격은 각 프로젝트의 최신 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ToshLLM은 어떤 Mac을 지원하나요?",
            "a": "README에 따르면 macOS 14 이상에서 Metal을 지원하는 AMD GPU와 16 GB 이상의 RAM을 갖춘 Intel Mac입니다. Apple Silicon은 대상으로 기재되어 있지 않습니다."
          },
          {
            "q": "ToshLLM은 무료인가요?",
            "a": "예. README와 사이트에 따르면 GPL-3.0이며 무료로 쓸 수 있고 후원은 선택 사항입니다."
          },
          {
            "q": "ToshLLM이 내 대화를 어딘가로 보내나요?",
            "a": "README는 대화가 기기를 떠나지 않으며 계정도 없다고 합니다. 선택적 벤치마크 공유는 사용자가 확인한 뒤 개발자의 사이트로 데이터를 보냅니다."
          },
          {
            "q": "다른 도구가 사용할 수 있나요?",
            "a": "README는 127.0.0.1:8080의 OpenAI 호환 API를 설명하며 Cline이나 Continue 같은 코딩 어시스턴트가 연결할 수 있습니다. 이들이 보내는 크고 고정된 프롬프트는 Metal 어텐션 커널이 없는 GPU에서 느릴 수 있습니다."
          },
          {
            "q": "안정적인가요?",
            "a": "개발자는 베타이며 “일상 사용에 충분히 안정적”이지만 거친 부분이 있다고 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "ToshLLM은 AMD 하드웨어를 단 Intel Mac의 그래픽 카드에서 로컬 모델을 돌리는 무료 GPL-3.0 방법으로, 채팅, OpenAI 호환 API, MCP, Whisper 받아쓰기를 갖췄습니다. 베타 소프트웨어가 괜찮고 에이전트 허가를 하나씩 확인하는 이런 Mac 소유자에게 맞으며, 다른 기기라면 위의 대안이 더 많은 플랫폼을 지원합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[ToshLLM 사이트](https://toshllm.com) — 개요, 문서, 기여 및 후원 페이지(2026년 12월 25일 확인)",
          "[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, 요구 사항, 라이선스, 커밋(2026년 12월 25일 확인)",
          "[릴리스 v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 변경 사항(2026년 12월 8일 공개)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LM Studio](/ko/power-local-llm/lm-studio-review) — 자체 엔진과 모델 카탈로그를 갖춘 데스크톱 채팅 앱.",
          "[Ollama](/ko/power-local-llm/ollama-review) — API를 갖춘 로컬 모델 실행·관리 도구.",
          "[Jan](/ko/power-local-llm/jan-review) — 로컬 모델과 MCP를 지원하는 오픈소스 데스크톱 채팅 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
