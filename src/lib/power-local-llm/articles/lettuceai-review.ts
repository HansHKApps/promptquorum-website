// LettuceAI Review: free open-source AI roleplay app for Android, Windows, macOS and Linux (LettuceAI)
// Slug: lettuceai-review
// Sources read 2026-12-25 (no hands-on testing): lettuceai.app (robots.txt allows all), www.lettuceai.app/privacy, /terms, /docs and /docs/discovery,
// github.com/LettuceAI/app (README, CONTRIBUTING, releases: desktop and android 2.2.7 stable, dev-34 pre-release 2026-12-25, commits on main 2026-12-25).
// Content rules checked: Terms require 18+, user solely responsible for sexual/explicit content, Pure Mode filters (default Standard). Nothing in the app's own
// rules or features involves minors in sexual contexts; third-party Discovery cards (Character Tavern) were not reviewed (stated in the review).
// Privacy policy and terms name no country (contact is a Gmail address) -> no HQ flag. No pictures (owner rule 2026-12-25). No price figures, no currency localisation.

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
    "theme": "Creative & Roleplay",
    "originalSource": "https://lettuceai.app",
    "nugget": {
      "angle": "on-device long-term memory for long roleplay stories",
      "fact": "Per the maker, before every reply the app retrieves the relevant memories with Eidos 2, an embedding model that runs on the device.",
      "sourceUrl": "https://lettuceai.app",
      "readDate": "2027-01-01"
    },
    "title": "LettuceAI Review: Local AI Roleplay With Long Memory",
    "seoTitle": "LettuceAI Review: Local AI Roleplay With Long Memory",
    "intro": "LettuceAI is a free, AGPL-3.0 roleplay and character-chat app for Android, Windows, macOS and Linux with memory, lorebooks, group chats and companions. Version 3.0.2 of 31 December 2026 follows a full rewrite, released as 3.0. The [Discovery docs](https://www.lettuceai.app/docs/discovery) explain the content filter, and the [privacy policy](https://www.lettuceai.app/privacy) covers data.",
    "metaDescription": "LettuceAI is a free AGPL-3.0 roleplay app with long-term memory, group chats and lorebooks, using local models or your own API key. Setup and privacy.",
    "twitterDescription": "LettuceAI review: free open-source roleplay app with memory and group chats. Setup, hardware, local models, content settings and privacy.",
    "audience": "Roleplay users who want to know what LettuceAI runs on, what stays on the device, how its content filter and 18+ terms work and which claims the sources leave unconfirmed.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI review",
    "targetKeywords": [
      "lettuceai review",
      "lettuceai roleplay app",
      "lettuceai pure mode",
      "lettuceai local llm",
      "lettuceai android apk",
      "sillytavern alternative lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI is a free open-source AI roleplay app that keeps long stories together with memory and lorebooks, using your own API key or a local model.** Chats are stored on your device, you set the content filter level (Standard by default), and the terms limit use to adults aged 18 and over.",
    "quickAnswerTop": {
      "en": {
        "question": "Does LettuceAI filter content?",
        "answer": "LettuceAI is a roleplay app with long-term memory where you choose the filter level: per the docs, Pure Mode has four levels, Standard is the default and blocks NSFW and graphic violence, and Off allows all content.",
        "bullets": [
          "Free under AGPL-3.0; no account, no first-party server; model providers bill you directly.",
          "Desktop builds run GGUF models with a built-in llama.cpp; Android connects to Ollama or another server on your network.",
          "Terms require users to be 18 or older and make you responsible for sexual, explicit or violent content you create."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "How to Set Up LettuceAI",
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
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "LettuceAI is a free open-source app for roleplay and character chat with long-term memory, group chats, lorebooks and companions."
          },
          {
            "type": "plain-terms",
            "text": "It keeps chats on your device and sends messages straight to the model provider you choose, or runs a local model on desktop."
          }
        ],
        "items": [
          "Version: 3.0.2, released 31 December 2026, after the 3.0 rewrite the same day.",
          "Licence and price: AGPL-3.0, free; cloud providers bill their own usage.",
          "Platforms: Android 12 or newer (APK from GitHub), Windows, macOS and Linux.",
          "Content: terms require 18+; Pure Mode defaults to Standard; Discovery imports community cards from Character Tavern.",
          "Maker: LettuceAI; contact through a Gmail address."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the site, documentation, terms, privacy policy and release 3.0.2, read on 1 January 2027. Not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LettuceAI",
        "content": "**Check the filter level, the analytics option and, if you come from 2.x, make a backup first.**",
        "items": [
          "Content filter: Pure Mode is set to Standard until you change it, per the [security docs](https://www.lettuceai.app/docs/security).",
          "Analytics: builds may include anonymous Aptabase analytics that can be switched off, per the [privacy policy](https://www.lettuceai.app/privacy).",
          "Upgrading from 2.x: make a backup first and keep it; versions older than 2.2.0 go through 2.2.7, per the [3.0 notes](https://github.com/LettuceAI/app/releases/tag/v3.0.0).",
          "Signing: per the same notes, Windows installers are not code-signed and macOS packages are not notarized, so your system may warn you.",
          "Content responsibility: the [terms](https://www.lettuceai.app/terms) require users to be 18 or older and make you responsible for sexual, explicit or violent content you create or import.",
          "Alternatives: [Agnai](/power-local-llm/agnai-review), [RisuAI](/power-local-llm/risuai-review) and [SillyTavern](/local-llms/sillytavern-review) are other roleplay front ends."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "What Is LettuceAI?",
        "content": [
          "**LettuceAI is an app for AI roleplay and character chat: you make or import characters, chat one on one or in groups, and keep long stories going with memory and lorebooks.** Per the [README](https://github.com/LettuceAI/app#readme), it imports SillyTavern character cards, works with OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek and any OpenAI-compatible API, and runs GGUF models with llama.cpp on desktop or connects to Ollama and LM Studio.",
          "It is published under AGPL-3.0 at [LettuceAI/app](https://github.com/LettuceAI/app) by the LettuceAI project; the repository was created in August 2025. The site says its memory search uses Eidos 2, an on-device model, and its companion mood uses an on-device emotion model; these are the maker's descriptions."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**LettuceAI is a free download for Android, Windows, macOS and Linux from the [site](https://lettuceai.app) or the [GitHub release](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "setup EXE (about 39 MB) or MSI; a CUDA build (about 600 MB) for NVIDIA cards"
          },
          {
            "Option": "macOS",
            "How to get it": "DMG for Apple silicon or Intel (about 50 MB); Metal for local models"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage, .deb or .tar.gz (standard about 55 to 145 MB, CUDA about 540 to 630 MB); also AUR, APT and Nix"
          },
          {
            "Option": "Android",
            "How to get it": "APK for 64-bit Arm (about 142 MB) from GitHub; not on the Play Store"
          },
          {
            "Option": "Website",
            "How to get it": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Terms and privacy",
            "How to get it": "[Terms](https://www.lettuceai.app/terms) and [privacy policy](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Sizes are for release 3.0.2. The README says the app is built with Tauri 3 (alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These are the functions described in the README and documentation.**"
        ],
        "items": [
          "**Characters and groups.** Personas, one-on-one chats and group chats with several characters.",
          "**Memory and lorebooks.** Long-term memory, chapter summaries and lorebooks so long stories hold together.",
          "**Companions.** Mood and relationship change over time, per the README.",
          "**Models.** Your own API key for many providers, built-in llama.cpp on desktop, or Ollama and LM Studio.",
          "**Images and voice.** Image generation, speech recognition and text to speech.",
          "**Backups and sync.** Backups to a file and encrypted sync between your own devices."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up LettuceAI",
        "content": [
          "**From download to first chat:**"
        ],
        "numberedItems": [
          "Download the build for your system from the [release page](https://github.com/LettuceAI/app/releases/tag/v3.0.2).",
          "On Android, allow installation from unknown sources; on macOS, approve the first launch in Gatekeeper.",
          "Follow the guided setup: add a provider key, or pick a local model or your Ollama server.",
          "Create a character or import a SillyTavern card.",
          "Check Settings, Security for Pure Mode and analytics."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**Android:** a 64-bit device with Android 12 or newer and several GB of free storage, per the [installation docs](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS:** macOS 11 or newer.",
          "**Local models:** enough RAM, and ideally graphics memory; the [model browser](https://www.lettuceai.app/docs/model-browser) scores each file against your hardware.",
          "**GPU:** the standard build uses Vulkan (Metal on Mac) and falls back to the CPU; CUDA is only for NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Built-in llama.cpp (desktop):** browse and download GGUF files from Hugging Face and chat offline.",
          "**Ollama or LM Studio:** point the app at a server on your computer or network.",
          "**On the device:** Eidos 2 searches memory and Thymos reads emotions, per the maker.",
          "**Licences:** each downloaded model has its own terms."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Long campaigns:** memory, chapter summaries and lorebooks keep details.",
          "**Group scenes:** several characters in one chat, each with their own memory.",
          "**Companions:** closeness, trust and mood change as you talk, per the maker.",
          "**Import cards:** SillyTavern V2 and V3 cards load directly."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting every card to show in Discovery:** NSFW cards appear only with Pure Mode Off, per the [Discovery docs](https://www.lettuceai.app/docs/discovery).",
          "**Turning on the Host API without a token:** it binds to 0.0.0.0 by default, so other devices on your network can reach it; set a bearer token, per the [docs](https://www.lettuceai.app/docs/host-api).",
          "**Upgrading without a backup.**",
          "**Picking a model that is too big:** check the runability score first."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the privacy policy, chats, characters and keys stay on your device, and messages go straight from your device to the provider you chose.** The policy says an optional, non-identifying analytics service (Aptabase) may be included and can be disabled in the settings; Character Tavern is used for Discovery, Hugging Face for model downloads and GitHub for update checks. Cloud providers receive your prompts under their own terms; with a local model nothing needs to leave the device for generation."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Adults who want a free roleplay app** with long-term memory and group chats.",
          "**Users with their own API key or a local model** who want no account and no middleman server.",
          "**Android users** who are comfortable installing an APK outside the Play Store."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Agnai](/power-local-llm/agnai-review)",
            "Platforms": "Web",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "Roleplay front end with character cards"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Web, Windows, macOS, Linux",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "Mobile-friendly roleplay front end"
          },
          {
            "App": "[SillyTavern](/local-llms/sillytavern-review)",
            "Platforms": "Windows, macOS, Linux, web",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "Roleplay and character chat with lorebooks"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LettuceAI free?",
            "a": "Yes, the app is open source under AGPL-3.0 and has no paid tier. Model providers you connect bill you at their own prices, and local models cost nothing beyond your hardware."
          },
          {
            "q": "Can I use it without an account or internet?",
            "a": "There is no account. On desktop the built-in llama.cpp runs GGUF models without a key or internet, per the README; Android connects to Ollama or another server on your network."
          },
          {
            "q": "Does it filter content?",
            "a": "Per the docs, Pure Mode has four levels (Off, Low, Standard, Strict) with Standard as the default, which blocks NSFW and graphic violence. The site's page data also says \"No filters\", so check the setting yourself."
          },
          {
            "q": "Who may use it?",
            "a": "The terms say users must be at least 18 and legally able to enter the terms, and the privacy policy says the app is not directed to children under 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LettuceAI is a free, open-source roleplay app with memory, group chats, lorebooks and a choice of local or bring-your-own-key models. It suits adults who want long stories on their own device; set the Pure Mode level and the analytics option the way you want before you start."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LettuceAI site](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Privacy policy](https://www.lettuceai.app/privacy)",
          "[Terms of service](https://www.lettuceai.app/terms)",
          "[Discovery docs](https://www.lettuceai.app/docs/discovery)",
          "[Installation docs](https://www.lettuceai.app/docs/installation)",
          "[Security docs](https://www.lettuceai.app/docs/security)",
          "[Release 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) and [3.0 notes](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Agnai](/power-local-llm/agnai-review) — an open-source roleplay front end.",
          "[RisuAI](/power-local-llm/risuai-review) — a mobile-friendly roleplay front end.",
          "[SillyTavern](/local-llms/sillytavern-review) — roleplay and character chat with lorebooks.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LettuceAI Review: Local AI Roleplay With Long Memory",
      "description": "LettuceAI is a free AGPL-3.0 roleplay app with long-term memory, group chats and lorebooks, using local models or your own API key. Setup and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/lettuceai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "LettuceAI"
        },
        {
          "@type": "Thing",
          "name": "AI roleplay"
        },
        {
          "@type": "Thing",
          "name": "Character chat"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lettuceai-review"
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
          "name": "LettuceAI Review",
          "item": "https://www.promptquorum.com/power-local-llm/lettuceai-review"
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI Review: Lokales KI-Rollenspiel mit Gedächtnis",
    "seoTitle": "LettuceAI Review: Lokales KI-Rollenspiel mit Gedächtnis",
    "intro": "LettuceAI ist eine kostenlose Rollenspiel- und Charakter-Chat-App unter AGPL-3.0 für Android, Windows, macOS und Linux mit Gedächtnis, Lorebooks, Gruppenchats und Begleitern. Version 3.0.2 vom 31. Dezember 2026 folgt auf die als 3.0 veröffentlichte Neuentwicklung. Die [Discovery-Doku](https://www.lettuceai.app/docs/discovery) erklärt den Inhaltsfilter, die [Datenschutzerklärung](https://www.lettuceai.app/privacy) die Daten.",
    "metaDescription": "LettuceAI ist eine kostenlose Rollenspiel-App (AGPL-3.0) mit Langzeitgedächtnis, Gruppenchats und Lorebooks, mit lokalen Modellen oder API-Schlüssel.",
    "twitterDescription": "LettuceAI Review: kostenlose Open-Source-Rollenspiel-App. Einrichtung, Hardware, lokale Modelle, Inhaltsfilter und Datenschutz.",
    "audience": "Rollenspiel-Nutzer, die wissen wollen, worauf LettuceAI läuft, was auf dem Gerät bleibt, wie Inhaltsfilter und 18+-Bedingungen funktionieren und was die Quellen offenlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI Überblick",
    "targetKeywords": [
      "lettuceai review",
      "lettuceai rollenspiel app",
      "lettuceai pure mode",
      "lettuceai lokales llm",
      "lettuceai android apk",
      "sillytavern alternative lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI ist eine kostenlose Open-Source-App für KI-Rollenspiele, die lange Geschichten mit Gedächtnis und Lorebooks zusammenhält, mit eigenem API-Schlüssel oder lokalem Modell.** Chats liegen auf Ihrem Gerät, die Filterstufe wählen Sie selbst (Standard ist voreingestellt), und die Bedingungen setzen 18 Jahre voraus.",
    "quickAnswerTop": {
      "de": {
        "question": "Filtert LettuceAI Inhalte?",
        "answer": "LettuceAI ist eine Rollenspiel-App mit Langzeitgedächtnis, in der Sie die Filterstufe wählen: Laut Doku hat Pure Mode vier Stufen, Standard ist voreingestellt und blockiert NSFW und drastische Gewalt, Off lässt alles zu.",
        "bullets": [
          "Kostenlos unter AGPL-3.0; kein Konto, kein Server des Herstellers; Modellanbieter rechnen direkt mit Ihnen ab.",
          "Desktop-Builds führen GGUF-Modelle mit eingebautem llama.cpp aus; Android verbindet sich mit Ollama oder einem Server im Netzwerk.",
          "Die Bedingungen verlangen ein Alter ab 18 und machen Sie für sexuelle, explizite oder gewalthaltige Inhalte verantwortlich, die Sie erstellen."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "LettuceAI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "LettuceAI ist eine kostenlose Open-Source-App für Rollenspiel und Charakter-Chat mit Langzeitgedächtnis, Gruppenchats, Lorebooks und Begleitern."
          },
          {
            "type": "plain-terms",
            "text": "Sie speichert Chats auf Ihrem Gerät und sendet Nachrichten direkt an den gewählten Modellanbieter oder führt auf dem Desktop ein lokales Modell aus."
          }
        ],
        "items": [
          "Version: 3.0.2 vom 31. Dezember 2026, nach der Neuentwicklung 3.0 am selben Tag.",
          "Lizenz und Preis: AGPL-3.0, kostenlos; Cloud-Anbieter rechnen ihre Nutzung selbst ab.",
          "Plattformen: Android 12 oder neuer (APK von GitHub), Windows, macOS und Linux.",
          "Inhalte: Die Bedingungen verlangen 18+; Pure Mode steht auf Standard; Discovery importiert Community-Karten von Character Tavern.",
          "Anbieter: LettuceAI; Kontakt über eine Gmail-Adresse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation, Nutzungsbedingungen, Datenschutzerklärung und Release 3.0.2, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LettuceAI installieren",
        "content": "**Prüfen Sie Filterstufe und Analyse-Option, und sichern Sie vor dem Umstieg von 2.x Ihre Daten.**",
        "items": [
          "Inhaltsfilter: Pure Mode steht laut [Sicherheitsdoku](https://www.lettuceai.app/docs/security) auf Standard, bis Sie ihn ändern.",
          "Analyse: Builds können laut [Datenschutzerklärung](https://www.lettuceai.app/privacy) anonyme Aptabase-Statistik enthalten, die abschaltbar ist.",
          "Umstieg von 2.x: zuerst ein Backup anlegen und aufbewahren; Versionen vor 2.2.0 gehen laut [3.0-Hinweisen](https://github.com/LettuceAI/app/releases/tag/v3.0.0) über 2.2.7.",
          "Signierung: Laut denselben Hinweisen sind Windows-Installer nicht code-signiert und macOS-Pakete nicht notarisiert, das System kann warnen.",
          "Verantwortung: Die [Nutzungsbedingungen](https://www.lettuceai.app/terms) verlangen 18+ und machen Sie für sexuelle, explizite oder gewalttätige Inhalte verantwortlich, die Sie erstellen oder importieren.",
          "Alternativen: [Agnai](/de/power-local-llm/agnai-review), [RisuAI](/de/power-local-llm/risuai-review) und [SillyTavern](/de/local-llms/sillytavern-review) sind weitere Rollenspiel-Oberflächen."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "Was ist LettuceAI?",
        "content": [
          "**LettuceAI ist eine App für KI-Rollenspiel und Charakter-Chat: Sie erstellen oder importieren Figuren, chatten einzeln oder in Gruppen und halten lange Geschichten mit Gedächtnis und Lorebooks am Laufen.** Laut [README](https://github.com/LettuceAI/app#readme) importiert sie SillyTavern-Charakterkarten, arbeitet mit OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek und jeder OpenAI-kompatiblen API und führt auf dem Desktop GGUF-Modelle mit llama.cpp aus oder verbindet sich mit Ollama und LM Studio.",
          "Sie steht unter AGPL-3.0 auf [LettuceAI/app](https://github.com/LettuceAI/app) und stammt vom Projekt LettuceAI; das Repository entstand im August 2025. Laut Website nutzt die Gedächtnissuche Eidos 2, ein Modell auf dem Gerät, und die Stimmung der Begleiter ein Emotionsmodell auf dem Gerät; das sind Beschreibungen des Herstellers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**LettuceAI gibt es kostenlos für Android, Windows, macOS und Linux auf der [Website](https://lettuceai.app) oder im [GitHub-Release](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So bekommen Sie es": "Setup-EXE (rund 39 MB) oder MSI; CUDA-Build (rund 600 MB) für NVIDIA-Karten"
          },
          {
            "Option": "macOS",
            "So bekommen Sie es": "DMG für Apple Silicon oder Intel (rund 50 MB); Metal für lokale Modelle"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "AppImage, .deb oder .tar.gz (Standard rund 55 bis 145 MB, CUDA rund 540 bis 630 MB); auch AUR, APT und Nix"
          },
          {
            "Option": "Android",
            "So bekommen Sie es": "APK für 64-Bit-Arm (rund 142 MB) von GitHub; nicht im Play Store"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Bedingungen und Datenschutz",
            "So bekommen Sie es": "[Bedingungen](https://www.lettuceai.app/terms) und [Datenschutzerklärung](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Die Größen gelten für Release 3.0.2. Laut README ist die App mit Tauri 3 (Alpha) gebaut."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen beschreiben README und Dokumentation.**"
        ],
        "items": [
          "**Figuren und Gruppen.** Personas, Einzelchats und Gruppenchats mit mehreren Figuren.",
          "**Gedächtnis und Lorebooks.** Langzeitgedächtnis, Kapitelzusammenfassungen und Lorebooks, damit lange Geschichten zusammenhalten.",
          "**Begleiter.** Stimmung und Beziehung ändern sich laut README im Lauf der Zeit.",
          "**Modelle.** Eigener API-Schlüssel für viele Anbieter, eingebautes llama.cpp auf dem Desktop oder Ollama und LM Studio.",
          "**Bilder und Stimme.** Bilderzeugung, Spracherkennung und Text-to-Speech.",
          "**Backups und Sync.** Backups in eine Datei und verschlüsselter Sync zwischen Ihren eigenen Geräten."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LettuceAI einrichten",
        "content": [
          "**Vom Download zum ersten Chat:**"
        ],
        "numberedItems": [
          "Den Build für Ihr System von der [Release-Seite](https://github.com/LettuceAI/app/releases/tag/v3.0.2) laden.",
          "Unter Android Installation aus unbekannten Quellen erlauben; unter macOS den ersten Start in Gatekeeper freigeben.",
          "Dem Assistenten folgen: Anbieter-Schlüssel eintragen oder lokales Modell bzw. Ollama-Server wählen.",
          "Charakter anlegen oder SillyTavern-Karte importieren.",
          "Unter Einstellungen, Sicherheit Pure Mode und Analyse prüfen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Android:** 64-Bit-Gerät mit Android 12 oder neuer und mehreren GB freiem Speicher, laut [Installationsdoku](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS:** macOS 11 oder neuer.",
          "**Lokale Modelle:** genügend RAM, idealerweise Grafikspeicher; der [Modellbrowser](https://www.lettuceai.app/docs/model-browser) bewertet jede Datei für Ihre Hardware.",
          "**GPU:** Der Standard-Build nutzt Vulkan (Metal am Mac) und fällt auf die CPU zurück; CUDA nur für NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Eingebautes llama.cpp (Desktop):** GGUF-Dateien von Hugging Face suchen, laden und offline chatten.",
          "**Ollama oder LM Studio:** einen Server auf dem Rechner oder im Netz anbinden.",
          "**Auf dem Gerät:** Eidos 2 durchsucht das Gedächtnis, Thymos erkennt laut Anbieter Emotionen.",
          "**Lizenzen:** Jedes Modell hat eigene Bedingungen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Lange Kampagnen:** Gedächtnis, Kapitelzusammenfassungen und Lorebooks halten Details.",
          "**Gruppenszenen:** mehrere Charaktere in einem Chat, jeder mit eigenem Gedächtnis.",
          "**Begleiter:** Nähe, Vertrauen und Stimmung ändern sich laut Anbieter im Gespräch.",
          "**Karten importieren:** SillyTavern V2 und V3 laden direkt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Alle Karten in Discovery erwarten:** NSFW-Karten erscheinen laut [Discovery-Doku](https://www.lettuceai.app/docs/discovery) nur bei Pure Mode Off.",
          "**Host API ohne Token aktivieren:** Sie bindet standardmäßig an 0.0.0.0, Geräte im Netz erreichen sie; setzen Sie laut [Doku](https://www.lettuceai.app/docs/host-api) ein Bearer-Token.",
          "**Ohne Backup aktualisieren.**",
          "**Ein zu großes Modell wählen:** zuerst die Lauffähigkeitsbewertung prüfen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung bleiben Chats, Figuren und Schlüssel auf Ihrem Gerät, und Nachrichten gehen direkt von Ihrem Gerät an den gewählten Anbieter.** Die Erklärung sagt, ein optionaler, nicht identifizierender Analysedienst (Aptabase) könne enthalten sein und sich in den Einstellungen abschalten lassen; Character Tavern dient für Discovery, Hugging Face für Modell-Downloads und GitHub für Update-Prüfungen. Cloud-Anbieter erhalten Ihre Prompts nach ihren eigenen Bedingungen; mit einem lokalen Modell muss für die Generierung nichts das Gerät verlassen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Erwachsene, die eine kostenlose Rollenspiel-App** mit Langzeitgedächtnis und Gruppenchats suchen.",
          "**Nutzer mit eigenem API-Schlüssel oder lokalem Modell**, die kein Konto und keinen Zwischenserver wollen.",
          "**Android-Nutzer**, die eine APK außerhalb des Play Stores installieren möchten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Agnai](/de/power-local-llm/agnai-review)",
            "Plattformen": "Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Rollenspiel-Oberfläche mit Charakterkarten"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Web, Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Mobilfreundliche Rollenspiel-Oberfläche"
          },
          {
            "App": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Plattformen": "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Rollenspiel und Charakter-Chat mit Lorebooks"
          }
        ],
        "note": "Prüfen Sie Plattformen, Preis und Lizenz auf den Seiten der Projekte."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LettuceAI kostenlos?",
            "a": "Ja, die App ist Open Source unter AGPL-3.0 und hat keinen Bezahltarif. Modellanbieter, die Sie anbinden, rechnen zu eigenen Preisen ab; lokale Modelle kosten nur Ihre Hardware."
          },
          {
            "q": "Geht es ohne Konto und ohne Internet?",
            "a": "Es gibt kein Konto. Auf dem Desktop führt das eingebaute llama.cpp laut README GGUF-Modelle ohne Schlüssel und ohne Internet aus; Android verbindet sich mit Ollama oder einem Server im Netzwerk."
          },
          {
            "q": "Filtert die App Inhalte?",
            "a": "Laut Dokumentation hat Pure Mode vier Stufen (Aus, Niedrig, Standard, Streng) mit Standard als Voreinstellung, die NSFW und drastische Gewalt blockiert. Die Seitendaten der Website sagen zugleich „No filters“; prüfen Sie die Einstellung selbst."
          },
          {
            "q": "Wer darf die App nutzen?",
            "a": "Laut Bedingungen müssen Nutzer mindestens 18 und geschäftsfähig sein, und laut Datenschutzerklärung richtet sich die App nicht an Kinder unter 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LettuceAI ist eine kostenlose Open-Source-Rollenspiel-App mit Gedächtnis, Gruppenchats, Lorebooks und lokalen Modellen oder eigenem Schlüssel. Sie passt zu Erwachsenen, die lange Geschichten auf dem eigenen Gerät wollen; stellen Sie vorher Pure Mode und Analyse nach Wunsch ein."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LettuceAI-Seite](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Datenschutzerklärung](https://www.lettuceai.app/privacy)",
          "[Nutzungsbedingungen](https://www.lettuceai.app/terms)",
          "[Discovery-Dokumentation](https://www.lettuceai.app/docs/discovery)",
          "[Installationsdoku](https://www.lettuceai.app/docs/installation)",
          "[Sicherheitsdoku](https://www.lettuceai.app/docs/security)",
          "[Release 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) und [3.0-Hinweise](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Agnai](/de/power-local-llm/agnai-review) — eine quelloffene Rollenspiel-Oberfläche.",
          "[RisuAI](/de/power-local-llm/risuai-review) — eine mobilfreundliche Rollenspiel-Oberfläche.",
          "[SillyTavern](/de/local-llms/sillytavern-review) — Rollenspiel und Charakter-Chat mit Lorebooks.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI Review : jeu de rôle IA local avec mémoire",
    "seoTitle": "LettuceAI Review : jeu de rôle IA local avec mémoire",
    "intro": "LettuceAI est une appli gratuite sous AGPL-3.0 de jeu de rôle et de chat avec des personnages pour Android, Windows, macOS et Linux, avec mémoire, lorebooks, chats de groupe et compagnons. La version 3.0.2 du 31 décembre 2026 suit la réécriture complète publiée sous le numéro 3.0. La [doc Discovery](https://www.lettuceai.app/docs/discovery) explique le filtre et la [politique de confidentialité](https://www.lettuceai.app/privacy) les données.",
    "metaDescription": "LettuceAI est une appli de jeu de rôle gratuite (AGPL-3.0) avec mémoire longue, chats de groupe et lorebooks, modèles locaux ou clé API.",
    "twitterDescription": "LettuceAI Review : appli de jeu de rôle open source gratuite. Installation, matériel, modèles locaux, filtre et confidentialité.",
    "audience": "Utilisateurs de jeu de rôle qui veulent savoir sur quoi tourne LettuceAI, ce qui reste sur l’appareil, comment fonctionnent le filtre de contenu et les conditions réservées aux 18 ans et plus, et ce que les sources laissent ouvert.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LettuceAI",
    "targetKeywords": [
      "avis lettuceai",
      "lettuceai jeu de rôle",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternative sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI est une appli de jeu de rôle IA gratuite et open source qui garde la cohérence des longues histoires avec mémoire et lorebooks, avec votre clé API ou un modèle local.** Les chats restent sur votre appareil, vous choisissez le niveau de filtre (Standard par défaut) et les conditions réservent l’appli aux adultes de 18 ans et plus.",
    "quickAnswerTop": {
      "fr": {
        "question": "LettuceAI filtre-t-il les contenus ?",
        "answer": "LettuceAI est une appli de jeu de rôle à mémoire longue où vous choisissez le filtre : selon la doc, Pure Mode a quatre niveaux, Standard par défaut bloque le NSFW et la violence graphique, et Off autorise tout.",
        "bullets": [
          "Gratuit sous AGPL-3.0 ; sans compte ni serveur de l’éditeur ; les fournisseurs de modèles vous facturent directement.",
          "Les versions de bureau exécutent des modèles GGUF avec llama.cpp intégré ; Android se connecte à Ollama ou à un serveur de votre réseau.",
          "Les conditions exigent 18 ans et plus et vous rendent seul responsable des contenus sexuels, explicites ou violents que vous créez."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LettuceAI ?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Installer LettuceAI",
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
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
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
            "text": "LettuceAI est une application open source gratuite de jeu de rôle et de chat avec personnages, avec mémoire à long terme, chats de groupe, lorebooks et compagnons."
          },
          {
            "type": "plain-terms",
            "text": "Elle garde les discussions sur votre appareil et envoie les messages directement au fournisseur de modèle choisi, ou exécute un modèle local sur ordinateur."
          }
        ],
        "items": [
          "Version : 3.0.2 du 31 décembre 2026, après la réécriture 3.0 le même jour.",
          "Licence et prix : AGPL-3.0, gratuit ; les fournisseurs cloud facturent leur usage.",
          "Plateformes : Android 12 ou plus (APK depuis GitHub), Windows, macOS et Linux.",
          "Contenu : les conditions exigent 18 ans ; Pure Mode est sur Standard ; Discovery importe des cartes de la communauté Character Tavern.",
          "Éditeur : LettuceAI ; contact par une adresse Gmail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation, les conditions, la politique de confidentialité et la version 3.0.2, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LettuceAI",
        "content": "**Vérifiez le filtre et l’option d’analyse, et sauvegardez vos données avant de quitter la 2.x.**",
        "items": [
          "Filtre : selon la [doc sécurité](https://www.lettuceai.app/docs/security), Pure Mode reste sur Standard tant que vous ne le changez pas.",
          "Analyse : selon la [politique de confidentialité](https://www.lettuceai.app/privacy), certaines versions incluent une statistique anonyme Aptabase désactivable.",
          "Depuis la 2.x : faites d’abord une sauvegarde ; avant 2.2.0, passez par la 2.2.7, selon les [notes 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0).",
          "Signature : selon les mêmes notes, les installateurs Windows ne sont pas signés et les paquets macOS pas notariés ; le système peut avertir.",
          "Responsabilité : les [conditions](https://www.lettuceai.app/terms) exigent 18 ans et vous rendent responsable des contenus sexuels, explicites ou violents que vous créez ou importez.",
          "Alternatives : [Agnai](/fr/power-local-llm/agnai-review), [RisuAI](/fr/power-local-llm/risuai-review) et [SillyTavern](/fr/local-llms/sillytavern-review) sont d’autres interfaces de jeu de rôle."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "Qu’est-ce que LettuceAI ?",
        "content": [
          "**LettuceAI est une application de jeu de rôle IA et de chat avec personnages : vous créez ou importez des personnages, discutez en tête à tête ou en groupe et faites durer de longues histoires grâce à la mémoire et aux lorebooks.** Selon le [README](https://github.com/LettuceAI/app#readme), elle importe les cartes de personnages SillyTavern, fonctionne avec OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek et toute API compatible OpenAI, et exécute des modèles GGUF avec llama.cpp sur ordinateur ou se connecte à Ollama et LM Studio.",
          "Elle est publiée sous AGPL-3.0 sur [LettuceAI/app](https://github.com/LettuceAI/app) par le projet LettuceAI ; le dépôt a été créé en août 2025. Selon le site, la recherche en mémoire utilise Eidos 2, un modèle sur l’appareil, et l’humeur des compagnons un modèle d’émotions sur l’appareil ; ce sont des descriptions de l’éditeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**LettuceAI se télécharge gratuitement pour Android, Windows, macOS et Linux sur le [site](https://lettuceai.app) ou la [version GitHub](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "Setup EXE (environ 39 Mo) ou MSI ; version CUDA (environ 600 Mo) pour cartes NVIDIA"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "DMG Apple silicon ou Intel (environ 50 Mo) ; Metal pour les modèles locaux"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage, .deb ou .tar.gz (standard environ 55 à 145 Mo, CUDA environ 540 à 630 Mo) ; aussi AUR, APT et Nix"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "APK Arm 64 bits (environ 142 Mo) depuis GitHub ; pas sur le Play Store"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Conditions et confidentialité",
            "Comment l’obtenir": "[Conditions](https://www.lettuceai.app/terms) et [politique de confidentialité](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Les tailles concernent la version 3.0.2. Selon le README, l’appli est construite avec Tauri 3 (alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Voici les fonctions décrites par le README et la documentation.**"
        ],
        "items": [
          "**Personnages et groupes.** Personas, chats en tête à tête et chats de groupe avec plusieurs personnages.",
          "**Mémoire et lorebooks.** Mémoire à long terme, résumés de chapitres et lorebooks pour que les longues histoires tiennent.",
          "**Compagnons.** L’humeur et la relation évoluent avec le temps, selon le README.",
          "**Modèles.** Votre propre clé API pour de nombreux fournisseurs, llama.cpp intégré sur ordinateur, ou Ollama et LM Studio.",
          "**Images et voix.** Génération d’images, reconnaissance vocale et synthèse vocale.",
          "**Sauvegardes et synchronisation.** Sauvegardes dans un fichier et synchronisation chiffrée entre vos propres appareils."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer LettuceAI",
        "content": [
          "**Du téléchargement au premier chat :**"
        ],
        "numberedItems": [
          "Téléchargez la version de votre système sur la [page de version](https://github.com/LettuceAI/app/releases/tag/v3.0.2).",
          "Sous Android, autorisez les sources inconnues ; sous macOS, approuvez le premier lancement dans Gatekeeper.",
          "Suivez la configuration guidée : ajoutez une clé de fournisseur, ou choisissez un modèle local ou votre serveur Ollama.",
          "Créez un personnage ou importez une carte SillyTavern.",
          "Vérifiez Réglages, Sécurité pour Pure Mode et l’analyse."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Android :** appareil 64 bits avec Android 12 ou plus et plusieurs Go libres, selon la [doc d’installation](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS :** macOS 11 ou plus récent.",
          "**Modèles locaux :** assez de RAM et idéalement de mémoire graphique ; le [navigateur de modèles](https://www.lettuceai.app/docs/model-browser) note chaque fichier selon votre matériel.",
          "**GPU :** la version standard utilise Vulkan (Metal sur Mac) et bascule sur le CPU ; CUDA seulement pour NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**llama.cpp intégré (ordinateur) :** cherchez et téléchargez des GGUF de Hugging Face et discutez hors ligne.",
          "**Ollama ou LM Studio :** reliez l’appli à un serveur local ou du réseau.",
          "**Sur l’appareil :** Eidos 2 fouille la mémoire et Thymos lit les émotions, selon l’éditeur.",
          "**Licences :** chaque modèle a ses conditions."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Longues campagnes :** mémoire, résumés de chapitres et lorebooks gardent les détails.",
          "**Scènes de groupe :** plusieurs personnages dans un chat, chacun avec sa mémoire.",
          "**Compagnons :** proximité, confiance et humeur évoluent, selon l’éditeur.",
          "**Importer des cartes :** les cartes SillyTavern V2 et V3 se chargent directement."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre toutes les cartes dans Discovery :** les cartes NSFW n’apparaissent qu’avec Pure Mode Off, selon la [doc Discovery](https://www.lettuceai.app/docs/discovery).",
          "**Activer la Host API sans jeton :** elle écoute sur 0.0.0.0 par défaut, le réseau peut l’atteindre ; définissez un jeton bearer, selon la [doc](https://www.lettuceai.app/docs/host-api).",
          "**Mettre à jour sans sauvegarde.**",
          "**Choisir un modèle trop gros :** consultez d’abord la note de compatibilité."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité, discussions, personnages et clés restent sur votre appareil, et les messages vont directement de votre appareil au fournisseur choisi.** La politique indique qu’un service d’analyse facultatif et non identifiant (Aptabase) peut être inclus et désactivé dans les réglages ; Character Tavern sert à Discovery, Hugging Face aux téléchargements de modèles et GitHub aux vérifications de mise à jour. Les fournisseurs cloud reçoivent vos prompts selon leurs propres conditions ; avec un modèle local, rien ne doit quitter l’appareil pour générer."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Adultes qui veulent une application de jeu de rôle gratuite** avec mémoire à long terme et chats de groupe.",
          "**Utilisateurs avec leur propre clé API ou un modèle local** qui ne veulent ni compte ni serveur intermédiaire.",
          "**Utilisateurs Android** à l’aise pour installer un APK hors du Play Store."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Agnai](/fr/power-local-llm/agnai-review)",
            "Plateformes": "Web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Interface de jeu de rôle avec cartes de personnages"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Web, Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Interface de jeu de rôle adaptée au mobile"
          },
          {
            "Application": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "Plateformes": "Windows, macOS, Linux, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Jeu de rôle et chat avec personnages avec lorebooks"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LettuceAI est-il gratuit ?",
            "a": "Oui, l’application est open source sous AGPL-3.0 et n’a pas d’offre payante. Les fournisseurs de modèles que vous connectez vous facturent à leurs tarifs ; les modèles locaux ne coûtent que votre matériel."
          },
          {
            "q": "Peut-on l’utiliser sans compte ni internet ?",
            "a": "Il n’y a pas de compte. Sur ordinateur, llama.cpp intégré exécute des modèles GGUF sans clé ni internet, selon le README ; Android se connecte à Ollama ou à un serveur de votre réseau."
          },
          {
            "q": "Filtre-t-il le contenu ?",
            "a": "Selon la documentation, le Pure Mode a quatre niveaux (Désactivé, Faible, Standard, Strict), Standard étant le défaut et bloquant le NSFW et la violence graphique. Les données de page du site disent aussi « No filters » ; vérifiez le réglage vous-même."
          },
          {
            "q": "Qui peut l’utiliser ?",
            "a": "Selon les conditions, il faut avoir au moins 18 ans et la capacité juridique, et selon la politique de confidentialité, l’application ne s’adresse pas aux enfants de moins de 18 ans."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LettuceAI est une appli de jeu de rôle gratuite et open source avec mémoire, chats de groupe, lorebooks et modèles locaux ou votre clé. Elle convient aux adultes qui veulent de longues histoires sur leur appareil ; réglez Pure Mode et l’analyse avant de commencer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Politique de confidentialité](https://www.lettuceai.app/privacy)",
          "[Conditions d’utilisation](https://www.lettuceai.app/terms)",
          "[Documentation Discovery](https://www.lettuceai.app/docs/discovery)",
          "[Doc d’installation](https://www.lettuceai.app/docs/installation)",
          "[Doc sécurité](https://www.lettuceai.app/docs/security)",
          "[Version 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) et [notes 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Agnai](/fr/power-local-llm/agnai-review) — une interface de jeu de rôle open source.",
          "[RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle adaptée au mobile.",
          "[SillyTavern](/fr/local-llms/sillytavern-review) — jeu de rôle et chat avec personnages avec lorebooks.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI Review: rol con IA local y memoria larga",
    "seoTitle": "LettuceAI Review: rol con IA local y memoria larga",
    "intro": "LettuceAI es una app gratuita con licencia AGPL-3.0 de rol y chat con personajes para Android, Windows, macOS y Linux, con memoria, lorebooks, chats de grupo y compañeros. La versión 3.0.2, del 31 de diciembre de 2026, sigue a la reescritura completa publicada como 3.0. La [documentación de Discovery](https://www.lettuceai.app/docs/discovery) explica el filtro y la [política de privacidad](https://www.lettuceai.app/privacy) los datos.",
    "metaDescription": "LettuceAI es una app gratuita de rol (AGPL-3.0) con memoria a largo plazo, chats de grupo y lorebooks, con modelos locales o tu clave API.",
    "twitterDescription": "LettuceAI Review: app de rol open source gratuita. Instalación, hardware, modelos locales, filtro y privacidad.",
    "audience": "Usuarios de rol que quieren saber dónde funciona LettuceAI, qué queda en el dispositivo, cómo funcionan el filtro de contenido y las condiciones para mayores de 18 y qué dejan abierto las fuentes.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de LettuceAI",
    "targetKeywords": [
      "reseña lettuceai",
      "lettuceai app de rol",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternativa sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI es una app de rol con IA gratuita y de código abierto que mantiene las historias largas con memoria y lorebooks, con tu clave API o un modelo local.** Los chats quedan en tu dispositivo, tú eliges el nivel de filtro (Standard por defecto) y las condiciones limitan el uso a mayores de 18 años.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LettuceAI filtra contenidos?",
        "answer": "LettuceAI es una app de rol con memoria a largo plazo donde eliges el filtro: según la documentación, Pure Mode tiene cuatro niveles, Standard es el predeterminado y bloquea NSFW y violencia gráfica, y Off lo permite todo.",
        "bullets": [
          "Gratis con licencia AGPL-3.0; sin cuenta ni servidor del autor; los proveedores de modelos te facturan directamente.",
          "Las compilaciones de escritorio ejecutan modelos GGUF con llama.cpp integrado; Android se conecta a Ollama o a un servidor de tu red.",
          "Las condiciones exigen 18 años o más y te hacen único responsable del contenido sexual, explícito o violento que crees."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Cómo instalar LettuceAI",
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
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "LettuceAI es una app de código abierto y gratuita de rol y chat con personajes, con memoria a largo plazo, chats de grupo, lorebooks y compañeros."
          },
          {
            "type": "plain-terms",
            "text": "Guarda los chats en tu dispositivo y envía los mensajes directamente al proveedor de modelos que elijas, o ejecuta un modelo local en el escritorio."
          }
        ],
        "items": [
          "Versión: 3.0.2, del 31 de diciembre de 2026, tras la reescritura 3.0 el mismo día.",
          "Licencia y precio: AGPL-3.0, gratis; los proveedores en la nube cobran su uso.",
          "Plataformas: Android 12 o posterior (APK desde GitHub), Windows, macOS y Linux.",
          "Contenido: las condiciones exigen 18 años; Pure Mode está en Standard; Discovery importa cartas de la comunidad Character Tavern.",
          "Desarrollador: LettuceAI; contacto por una dirección de Gmail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación, las condiciones, la política de privacidad y la versión 3.0.2, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LettuceAI",
        "content": "**Revisa el filtro y la opción de analítica, y haz copia de seguridad antes de pasar desde 2.x.**",
        "items": [
          "Filtro: según la [documentación de seguridad](https://www.lettuceai.app/docs/security), Pure Mode está en Standard hasta que lo cambies.",
          "Analítica: según la [política de privacidad](https://www.lettuceai.app/privacy), algunas compilaciones incluyen estadística anónima de Aptabase que puedes desactivar.",
          "Desde 2.x: haz primero una copia; las versiones anteriores a 2.2.0 pasan por 2.2.7, según las [notas de 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0).",
          "Firma: según las mismas notas, los instaladores de Windows no están firmados y los paquetes de macOS no están notarizados; el sistema puede avisar.",
          "Responsabilidad: las [condiciones](https://www.lettuceai.app/terms) exigen 18 años y te hacen responsable del contenido sexual, explícito o violento que crees o importes.",
          "Alternativas: [Agnai](/es/power-local-llm/agnai-review), [RisuAI](/es/power-local-llm/risuai-review) y [SillyTavern](/es/local-llms/sillytavern-review) son otras interfaces de rol."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "¿Qué es LettuceAI?",
        "content": [
          "**LettuceAI es una app de rol con IA y chat con personajes: creas o importas personajes, chateas a solas o en grupo y mantienes historias largas con memoria y lorebooks.** Según el [README](https://github.com/LettuceAI/app#readme), importa tarjetas de personajes de SillyTavern, funciona con OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek y cualquier API compatible con OpenAI, y ejecuta modelos GGUF con llama.cpp en el escritorio o se conecta a Ollama y LM Studio.",
          "Se publica con licencia AGPL-3.0 en [LettuceAI/app](https://github.com/LettuceAI/app) por el proyecto LettuceAI; el repositorio se creó en agosto de 2025. Según la web, la búsqueda de memoria usa Eidos 2, un modelo en el dispositivo, y el ánimo de los compañeros un modelo de emociones en el dispositivo; son descripciones del autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**LettuceAI se descarga gratis para Android, Windows, macOS y Linux en la [web](https://lettuceai.app) o en la [versión de GitHub](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Setup EXE (unos 39 MB) o MSI; versión CUDA (unos 600 MB) para tarjetas NVIDIA"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "DMG para Apple silicon o Intel (unos 50 MB); Metal para modelos locales"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "AppImage, .deb o .tar.gz (estándar unos 55 a 145 MB, CUDA unos 540 a 630 MB); también AUR, APT y Nix"
          },
          {
            "Opción": "Android",
            "Cómo conseguirlo": "APK Arm de 64 bits (unos 142 MB) desde GitHub; no está en Play Store"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Opción": "Condiciones y privacidad",
            "Cómo conseguirlo": "[Condiciones](https://www.lettuceai.app/terms) y [política de privacidad](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Los tamaños son de la versión 3.0.2. Según el README, la app está hecha con Tauri 3 (alfa)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas son las funciones que describen el README y la documentación.**"
        ],
        "items": [
          "**Personajes y grupos.** Personas, chats individuales y chats de grupo con varios personajes.",
          "**Memoria y lorebooks.** Memoria a largo plazo, resúmenes de capítulos y lorebooks para que las historias largas se sostengan.",
          "**Compañeros.** El ánimo y la relación cambian con el tiempo, según el README.",
          "**Modelos.** Tu propia clave de API para muchos proveedores, llama.cpp integrado en el escritorio, u Ollama y LM Studio.",
          "**Imágenes y voz.** Generación de imágenes, reconocimiento de voz y síntesis de voz.",
          "**Copias y sincronización.** Copias en un archivo y sincronización cifrada entre tus propios dispositivos."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar LettuceAI",
        "content": [
          "**De la descarga al primer chat:**"
        ],
        "numberedItems": [
          "Descarga la versión de tu sistema en la [página de la versión](https://github.com/LettuceAI/app/releases/tag/v3.0.2).",
          "En Android, permite orígenes desconocidos; en macOS, aprueba el primer arranque en Gatekeeper.",
          "Sigue el asistente: añade una clave de proveedor o elige un modelo local o tu servidor Ollama.",
          "Crea un personaje o importa una carta de SillyTavern.",
          "Revisa Ajustes, Seguridad para Pure Mode y la analítica."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Android:** dispositivo de 64 bits con Android 12 o posterior y varios GB libres, según la [documentación de instalación](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS:** macOS 11 o posterior.",
          "**Modelos locales:** RAM suficiente e idealmente memoria gráfica; el [explorador de modelos](https://www.lettuceai.app/docs/model-browser) puntúa cada archivo según tu equipo.",
          "**GPU:** la versión estándar usa Vulkan (Metal en Mac) y recurre a la CPU; CUDA solo para NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**llama.cpp integrado (escritorio):** busca y descarga GGUF de Hugging Face y chatea sin conexión.",
          "**Ollama o LM Studio:** conecta la app a un servidor de tu equipo o red.",
          "**En el dispositivo:** Eidos 2 busca en la memoria y Thymos lee emociones, según el desarrollador.",
          "**Licencias:** cada modelo tiene sus condiciones."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Campañas largas:** memoria, resúmenes de capítulos y lorebooks conservan los detalles.",
          "**Escenas de grupo:** varios personajes en un chat, cada uno con su memoria.",
          "**Compañeros:** cercanía, confianza y ánimo cambian al hablar, según el desarrollador.",
          "**Importar cartas:** las cartas SillyTavern V2 y V3 se cargan directamente."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Esperar todas las cartas en Discovery:** las NSFW solo aparecen con Pure Mode Off, según la [documentación de Discovery](https://www.lettuceai.app/docs/discovery).",
          "**Activar la Host API sin token:** escucha en 0.0.0.0 por defecto y la red puede alcanzarla; define un token bearer, según la [documentación](https://www.lettuceai.app/docs/host-api).",
          "**Actualizar sin copia de seguridad.**",
          "**Elegir un modelo demasiado grande:** mira antes la puntuación de ejecución."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad, los chats, personajes y claves se quedan en tu dispositivo, y los mensajes van directamente de tu dispositivo al proveedor que elegiste.** La política dice que puede incluirse un servicio de analíticas opcional y no identificativo (Aptabase) que se puede desactivar en los ajustes; Character Tavern se usa para Discovery, Hugging Face para descargar modelos y GitHub para comprobar actualizaciones. Los proveedores en la nube reciben tus prompts según sus propias condiciones; con un modelo local nada tiene que salir del dispositivo para generar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Adultos que quieren una app de rol gratuita** con memoria a largo plazo y chats de grupo.",
          "**Usuarios con su propia clave de API o un modelo local** que no quieren cuenta ni servidor intermedio.",
          "**Usuarios de Android** que se sienten cómodos instalando un APK fuera de Play Store."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Agnai](/es/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Interfaz de rol con tarjetas de personajes"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Interfaz de rol pensada para móvil"
          },
          {
            "App": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Plataformas": "Windows, macOS, Linux, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Rol y chat con personajes con lorebooks"
          }
        ],
        "note": "Comprueba plataformas, precio y licencia en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LettuceAI es gratis?",
            "a": "Sí, la app es de código abierto con licencia AGPL-3.0 y no tiene plan de pago. Los proveedores de modelos que conectes te facturan a sus precios; los modelos locales solo cuestan tu hardware."
          },
          {
            "q": "¿Se puede usar sin cuenta ni internet?",
            "a": "No hay cuenta. En el escritorio, llama.cpp integrado ejecuta modelos GGUF sin clave ni internet, según el README; Android se conecta a Ollama o a un servidor de tu red."
          },
          {
            "q": "¿Filtra el contenido?",
            "a": "Según la documentación, el Pure Mode tiene cuatro niveles (Desactivado, Bajo, Estándar, Estricto) con Estándar por defecto, que bloquea el NSFW y la violencia gráfica. Los datos de página de la web también dicen «No filters»; comprueba tú el ajuste."
          },
          {
            "q": "¿Quién puede usarla?",
            "a": "Según las condiciones, hay que tener al menos 18 años y capacidad legal, y según la política de privacidad la app no está dirigida a menores de 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LettuceAI es una app de rol gratuita y de código abierto con memoria, chats de grupo, lorebooks y modelos locales o tu propia clave. Encaja con adultos que quieren historias largas en su dispositivo; ajusta Pure Mode y la analítica antes de empezar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Política de privacidad](https://www.lettuceai.app/privacy)",
          "[Condiciones de uso](https://www.lettuceai.app/terms)",
          "[Documentación de Discovery](https://www.lettuceai.app/docs/discovery)",
          "[Documentación de instalación](https://www.lettuceai.app/docs/installation)",
          "[Documentación de seguridad](https://www.lettuceai.app/docs/security)",
          "[Versión 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) y [notas de 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Agnai](/es/power-local-llm/agnai-review) — una interfaz de rol de código abierto.",
          "[RisuAI](/es/power-local-llm/risuai-review) — una interfaz de rol pensada para móvil.",
          "[SillyTavern](/es/local-llms/sillytavern-review) — rol y chat con personajes con lorebooks.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI Review: RPG com IA local e memória longa",
    "seoTitle": "LettuceAI Review: RPG com IA local e memória longa",
    "intro": "O LettuceAI é um app gratuito sob AGPL-3.0 de roleplay e chat com personagens para Android, Windows, macOS e Linux, com memória, lorebooks, chats em grupo e companheiros. A versão 3.0.2, de 31 de dezembro de 2026, segue a reescrita completa lançada como 3.0. A [documentação do Discovery](https://www.lettuceai.app/docs/discovery) explica o filtro e a [política de privacidade](https://www.lettuceai.app/privacy) os dados.",
    "metaDescription": "LettuceAI é um app gratuito de roleplay (AGPL-3.0) com memória de longo prazo, chats em grupo e lorebooks, com modelos locais ou sua chave de API.",
    "twitterDescription": "LettuceAI Review: app de roleplay open source gratuito. Instalação, hardware, modelos locais, filtro e privacidade.",
    "audience": "Usuários de roleplay que querem saber onde o LettuceAI roda, o que fica no dispositivo, como funcionam o filtro de conteúdo e os termos para maiores de 18 e o que as fontes deixam em aberto.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do LettuceAI",
    "targetKeywords": [
      "análise lettuceai",
      "lettuceai app de roleplay",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternativa sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O LettuceAI é um app de roleplay com IA, gratuito e de código aberto, que mantém histórias longas com memória e lorebooks, usando sua chave de API ou um modelo local.** Os chats ficam no seu aparelho, você escolhe o nível do filtro (Standard por padrão) e os termos restringem o uso a maiores de 18 anos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LettuceAI filtra conteúdo?",
        "answer": "O LettuceAI é um app de roleplay com memória longa em que você escolhe o filtro: segundo a documentação, o Pure Mode tem quatro níveis, Standard é o padrão e bloqueia NSFW e violência gráfica, e Off permite tudo.",
        "bullets": [
          "Gratuito sob a licença AGPL-3.0; sem conta e sem servidor do autor; os provedores de modelos cobram você diretamente.",
          "As versões para desktop executam modelos GGUF com llama.cpp integrado; o Android se conecta ao Ollama ou a um servidor da sua rede.",
          "Os termos exigem 18 anos ou mais e tornam você único responsável pelo conteúdo sexual, explícito ou violento que criar."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Como instalar o LettuceAI",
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
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
            "text": "O LettuceAI é um app de código aberto e gratuito de roleplay e chat com personagens, com memória de longo prazo, chats em grupo, lorebooks e companheiros."
          },
          {
            "type": "plain-terms",
            "text": "Ele guarda os chats no seu dispositivo e envia as mensagens direto ao provedor de modelos escolhido, ou executa um modelo local no desktop."
          }
        ],
        "items": [
          "Versão: 3.0.2, de 31 de dezembro de 2026, depois da reescrita 3.0 no mesmo dia.",
          "Licença e preço: AGPL-3.0, grátis; provedores na nuvem cobram o próprio uso.",
          "Plataformas: Android 12 ou mais novo (APK pelo GitHub), Windows, macOS e Linux.",
          "Conteúdo: os termos exigem 18 anos; o Pure Mode vem em Standard; o Discovery importa cartas da comunidade Character Tavern.",
          "Desenvolvedor: LettuceAI; contato por um endereço do Gmail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na documentação, nos termos, na política de privacidade e na versão 3.0.2, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LettuceAI",
        "content": "**Confira o filtro e a opção de análise, e faça backup antes de migrar da 2.x.**",
        "items": [
          "Filtro: segundo a [documentação de segurança](https://www.lettuceai.app/docs/security), o Pure Mode fica em Standard até você mudar.",
          "Análise: segundo a [política de privacidade](https://www.lettuceai.app/privacy), algumas versões incluem estatística anônima da Aptabase, que pode ser desligada.",
          "Da 2.x: faça backup antes; versões anteriores à 2.2.0 passam pela 2.2.7, segundo as [notas da 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0).",
          "Assinatura: segundo as mesmas notas, os instaladores do Windows não são assinados e os pacotes do macOS não são notarizados; o sistema pode avisar.",
          "Responsabilidade: os [termos](https://www.lettuceai.app/terms) exigem 18 anos e responsabilizam você por conteúdo sexual, explícito ou violento que criar ou importar.",
          "Alternativas: [Agnai](/pt/power-local-llm/agnai-review), [RisuAI](/pt/power-local-llm/risuai-review) e [SillyTavern](/pt/local-llms/sillytavern-review) são outras interfaces de roleplay."
        ],
        "note": "Lido em 1º de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "O que é o LettuceAI?",
        "content": [
          "**O LettuceAI é um app de roleplay com IA e chat com personagens: você cria ou importa personagens, conversa a sós ou em grupo e mantém histórias longas com memória e lorebooks.** Segundo o [README](https://github.com/LettuceAI/app#readme), ele importa cartões de personagem do SillyTavern, funciona com OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek e qualquer API compatível com OpenAI, e executa modelos GGUF com llama.cpp no desktop ou se conecta ao Ollama e ao LM Studio.",
          "Ele é publicado sob a licença AGPL-3.0 em [LettuceAI/app](https://github.com/LettuceAI/app) pelo projeto LettuceAI; o repositório foi criado em agosto de 2025. Segundo o site, a busca de memória usa o Eidos 2, um modelo no dispositivo, e o humor dos companheiros um modelo de emoções no dispositivo; são descrições do autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O LettuceAI é grátis para Android, Windows, macOS e Linux no [site](https://lettuceai.app) ou na [versão do GitHub](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "Setup EXE (cerca de 39 MB) ou MSI; versão CUDA (cerca de 600 MB) para placas NVIDIA"
          },
          {
            "Opção": "macOS",
            "Como obter": "DMG para Apple silicon ou Intel (cerca de 50 MB); Metal para modelos locais"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage, .deb ou .tar.gz (padrão cerca de 55 a 145 MB, CUDA cerca de 540 a 630 MB); também AUR, APT e Nix"
          },
          {
            "Opção": "Android",
            "Como obter": "APK Arm 64 bits (cerca de 142 MB) pelo GitHub; não está na Play Store"
          },
          {
            "Opção": "Site",
            "Como obter": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Opção": "Termos e privacidade",
            "Como obter": "[Termos](https://www.lettuceai.app/terms) e [política de privacidade](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Os tamanhos são da versão 3.0.2. Segundo o README, o app é feito com Tauri 3 (alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estas são as funções descritas no README e na documentação.**"
        ],
        "items": [
          "**Personagens e grupos.** Personas, chats individuais e chats em grupo com vários personagens.",
          "**Memória e lorebooks.** Memória de longo prazo, resumos de capítulos e lorebooks para que histórias longas se sustentem.",
          "**Companheiros.** O humor e a relação mudam com o tempo, segundo o README.",
          "**Modelos.** Sua própria chave de API para muitos provedores, llama.cpp integrado no desktop, ou Ollama e LM Studio.",
          "**Imagens e voz.** Geração de imagens, reconhecimento de fala e texto para fala.",
          "**Backups e sincronização.** Backups em arquivo e sincronização criptografada entre seus próprios dispositivos."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o LettuceAI",
        "content": [
          "**Do download ao primeiro chat:**"
        ],
        "numberedItems": [
          "Baixe a versão do seu sistema na [página da versão](https://github.com/LettuceAI/app/releases/tag/v3.0.2).",
          "No Android, permita fontes desconhecidas; no macOS, aprove a primeira abertura no Gatekeeper.",
          "Siga o assistente: adicione uma chave de provedor ou escolha um modelo local ou seu servidor Ollama.",
          "Crie um personagem ou importe uma carta do SillyTavern.",
          "Revise Configurações, Segurança para Pure Mode e análise."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Android:** aparelho 64 bits com Android 12 ou mais novo e vários GB livres, segundo a [documentação de instalação](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS:** macOS 11 ou mais novo.",
          "**Modelos locais:** RAM suficiente e de preferência memória de vídeo; o [navegador de modelos](https://www.lettuceai.app/docs/model-browser) pontua cada arquivo para o seu hardware.",
          "**GPU:** a versão padrão usa Vulkan (Metal no Mac) e cai para a CPU; CUDA só para NVIDIA."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**llama.cpp embutido (desktop):** procure e baixe GGUF do Hugging Face e converse offline.",
          "**Ollama ou LM Studio:** ligue o app a um servidor no computador ou na rede.",
          "**No aparelho:** o Eidos 2 busca na memória e o Thymos lê emoções, segundo o desenvolvedor.",
          "**Licenças:** cada modelo tem seus termos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Campanhas longas:** memória, resumos de capítulos e lorebooks guardam os detalhes.",
          "**Cenas em grupo:** vários personagens num chat, cada um com sua memória.",
          "**Companheiros:** proximidade, confiança e humor mudam na conversa, segundo o desenvolvedor.",
          "**Importar cartas:** cartas SillyTavern V2 e V3 carregam direto."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar todas as cartas no Discovery:** as NSFW só aparecem com Pure Mode Off, segundo a [documentação do Discovery](https://www.lettuceai.app/docs/discovery).",
          "**Ligar a Host API sem token:** ela escuta em 0.0.0.0 por padrão e a rede pode alcançá-la; defina um token bearer, segundo a [documentação](https://www.lettuceai.app/docs/host-api).",
          "**Atualizar sem backup.**",
          "**Escolher um modelo grande demais:** veja antes a pontuação de execução."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade, chats, personagens e chaves ficam no seu dispositivo, e as mensagens vão direto do seu dispositivo ao provedor escolhido.** A política diz que pode estar incluído um serviço de análises opcional e não identificável (Aptabase), que pode ser desligado nos ajustes; o Character Tavern é usado no Discovery, o Hugging Face para baixar modelos e o GitHub para verificar atualizações. Provedores de nuvem recebem seus prompts sob seus próprios termos; com um modelo local nada precisa sair do dispositivo para gerar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Adultos que querem um app de roleplay gratuito** com memória de longo prazo e chats em grupo.",
          "**Usuários com sua própria chave de API ou um modelo local** que não querem conta nem servidor intermediário.",
          "**Usuários de Android** que se sentem à vontade para instalar um APK fora da Play Store."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Agnai](/pt/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Interface de roleplay com cartões de personagem"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Interface de roleplay pensada para celular"
          },
          {
            "App": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Plataformas": "Windows, macOS, Linux, web",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Roleplay e chat com personagens com lorebooks"
          }
        ],
        "note": "Confira plataformas, preço e licença na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LettuceAI é gratuito?",
            "a": "Sim, o app é de código aberto sob a AGPL-3.0 e não tem plano pago. Os provedores de modelos que você conectar cobram a você pelos preços deles; modelos locais custam apenas o seu hardware."
          },
          {
            "q": "Dá para usar sem conta e sem internet?",
            "a": "Não há conta. No desktop, o llama.cpp integrado executa modelos GGUF sem chave e sem internet, segundo o README; o Android se conecta ao Ollama ou a um servidor da sua rede."
          },
          {
            "q": "Ele filtra conteúdo?",
            "a": "Segundo a documentação, o Pure Mode tem quatro níveis (Desligado, Baixo, Padrão, Estrito), com Padrão como o padrão, que bloqueia NSFW e violência gráfica. Os dados de página do site também dizem «No filters»; confira o ajuste você mesmo."
          },
          {
            "q": "Quem pode usar?",
            "a": "Segundo os termos, é preciso ter pelo menos 18 anos e capacidade legal, e segundo a política de privacidade o app não é voltado a menores de 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LettuceAI é um app de roleplay gratuito e de código aberto com memória, chats em grupo, lorebooks e modelos locais ou sua própria chave. Serve a adultos que querem histórias longas no próprio aparelho; ajuste o Pure Mode e a análise antes de começar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Política de privacidade](https://www.lettuceai.app/privacy)",
          "[Termos de uso](https://www.lettuceai.app/terms)",
          "[Documentação do Discovery](https://www.lettuceai.app/docs/discovery)",
          "[Documentação de instalação](https://www.lettuceai.app/docs/installation)",
          "[Documentação de segurança](https://www.lettuceai.app/docs/security)",
          "[Versão 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) e [notas da 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Agnai](/pt/power-local-llm/agnai-review) — uma interface de roleplay de código aberto.",
          "[RisuAI](/pt/power-local-llm/risuai-review) — uma interface de roleplay pensada para celular.",
          "[SillyTavern](/pt/local-llms/sillytavern-review) — roleplay e chat com personagens com lorebooks.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAIレビュー：記憶が続くローカルAIロールプレイ",
    "seoTitle": "LettuceAIレビュー：記憶が続くローカルAIロールプレイ",
    "intro": "LettuceAIはAndroid、Windows、macOS、Linux向けのAGPL-3.0の無料ロールプレイ・キャラクターチャットアプリで、記憶、ロアブック、グループチャット、コンパニオンを備えます。2026年12月31日のバージョン3.0.2は、3.0として公開された全面書き直しに続くものです。フィルターは[Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)、データは[プライバシーポリシー](https://www.lettuceai.app/privacy)で説明されています。",
    "metaDescription": "LettuceAIは長期記憶、グループチャット、ロアブックを備えた無料のAGPL-3.0ロールプレイアプリ。ローカルモデルか自分のAPIキーで動作。",
    "twitterDescription": "LettuceAIレビュー：無料のオープンソースRPアプリ。導入、要件、ローカルモデル、フィルターとプライバシー。",
    "audience": "LettuceAIが何で動くか、何が端末に残るか、コンテンツフィルターと18歳以上の規約がどう働くか、情報源で確認できない点を知りたいロールプレイ利用者。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI レビュー",
    "targetKeywords": [
      "lettuceai レビュー",
      "lettuceai ロールプレイ アプリ",
      "lettuceai pure mode",
      "lettuceai ローカル llm",
      "lettuceai android apk",
      "sillytavern 代替 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAIは記憶とロアブックで長い物語を保つ、無料のオープンソースAIロールプレイアプリで、自分のAPIキーかローカルモデルを使います。** チャットは端末に保存され、フィルターの強さは自分で選べて（初期値はStandard）、利用規約は18歳以上を対象としています。",
    "quickAnswerTop": {
      "ja": {
        "question": "LettuceAIはコンテンツをフィルターしますか?",
        "answer": "LettuceAIは長期記憶のあるロールプレイアプリでフィルターを選べます。ドキュメントによるとPure Modeは4段階で、初期値のStandardはNSFWと過激な暴力を遮断し、Offはすべて許可します。",
        "bullets": [
          "AGPL-3.0で無料。アカウントも提供元のサーバーもなく、モデル提供元が直接課金します。",
          "デスクトップ版は内蔵のllama.cppでGGUFモデルを実行し、AndroidはOllamaなどネットワーク上のサーバーに接続します。",
          "規約は18歳以上を求め、作成する性的・露骨・暴力的な内容の責任は利用者にあるとしています。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "LettuceAIとは",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "LettuceAIの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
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
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "代替アプリ",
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
            "text": "LettuceAIは、長期記憶、グループチャット、ロアブック、コンパニオンを備えた、ロールプレイとキャラクターチャット向けの無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "チャットを端末に保存し、選んだモデル提供元へメッセージを直接送るか、デスクトップではローカルモデルを実行します。"
          }
        ],
        "items": [
          "バージョン：3.0.2（2026年12月31日）。同日の3.0全面書き直し後。",
          "ライセンスと価格：AGPL-3.0、無料。クラウドの利用料は各社が請求。",
          "対応環境：Android 12以上（GitHubのAPK）、Windows、macOS、Linux。",
          "コンテンツ：規約は18歳以上。Pure Modeの初期値はStandard。DiscoveryはCharacter Tavernのコミュニティカードを取り込みます。",
          "開発元：LettuceAI。連絡先はGmailアドレスです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだ公式サイト、ドキュメント、利用規約、プライバシーポリシー、3.0.2に基づきます。PromptQuorumは実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LettuceAIをインストールする前に",
        "content": "**フィルターと解析の設定を確認し、2.xからの移行前にはバックアップを取ってください。**",
        "items": [
          "フィルター：[セキュリティのドキュメント](https://www.lettuceai.app/docs/security)によると、変更するまでPure ModeはStandardです。",
          "解析：[プライバシーポリシー](https://www.lettuceai.app/privacy)によると、匿名のAptabase解析を含むビルドがあり、無効にできます。",
          "2.xから：先にバックアップを作成。[3.0の案内](https://github.com/LettuceAI/app/releases/tag/v3.0.0)によると2.2.0より古い版は2.2.7を経由します。",
          "署名：同案内によるとWindowsインストーラーはコード署名なし、macOS版は公証なしで、警告が出ることがあります。",
          "責任：[利用規約](https://www.lettuceai.app/terms)は18歳以上を条件とし、作成・取り込んだ性的、露骨、暴力的な内容の責任は利用者にあります。",
          "代替候補：[Agnai](/ja/power-local-llm/agnai-review)、[RisuAI](/ja/power-local-llm/risuai-review)、[SillyTavern](/ja/local-llms/sillytavern-review)も同じくロールプレイ向けのフロントエンドです。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "LettuceAIとは",
        "content": [
          "**LettuceAIは、AIロールプレイとキャラクターチャットのアプリです。キャラクターを作成または取り込み、1対1やグループで会話し、記憶とロアブックで長い物語を続けられます。** [README](https://github.com/LettuceAI/app#readme)によると、SillyTavernのキャラクターカードを取り込み、OpenAI、Anthropic、Gemini、OpenRouter、DeepSeek、OpenAI互換APIと連携し、デスクトップではllama.cppでGGUFモデルを実行するか、OllamaやLM Studioに接続します。",
          "AGPL-3.0で[LettuceAI/app](https://github.com/LettuceAI/app)に公開されており、提供元はLettuceAIプロジェクトです。リポジトリは2025年8月に作成されました。サイトによると、記憶の検索には端末上のモデルEidos 2を、コンパニオンの気分には端末上の感情モデルを使います。これらは提供元の説明です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LettuceAIは[公式サイト](https://lettuceai.app)か[GitHubのリリース](https://github.com/LettuceAI/app/releases/tag/v3.0.2)からAndroid、Windows、macOS、Linux版を無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "セットアップEXE（約39MB）またはMSI。NVIDIA向けCUDA版（約600MB）"
          },
          {
            "項目": "macOS",
            "入手方法": "Apple siliconまたはIntel用DMG（約50MB）。ローカルモデルはMetal"
          },
          {
            "項目": "Linux",
            "入手方法": "AppImage、.deb、.tar.gz（標準版は約55〜145MB、CUDA版は約540〜630MB）。AUR、APT、Nixも"
          },
          {
            "項目": "Android",
            "入手方法": "64ビットArm用APK（約142MB、GitHub）。Playストアにはありません"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/LettuceAI/app)（AGPL-3.0）"
          },
          {
            "項目": "規約とプライバシー",
            "入手方法": "[利用規約](https://www.lettuceai.app/terms)と[プライバシーポリシー](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "サイズは3.0.2のものです。READMEによるとTauri 3（アルファ）で作られています。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**READMEとドキュメントに記載された機能です。**"
        ],
        "items": [
          "**キャラクターとグループ。** ペルソナ、1対1のチャット、複数キャラクターのグループチャット。",
          "**記憶とロアブック。** 長期記憶、章ごとの要約、ロアブックで長い物語が破綻しにくくなります。",
          "**コンパニオン。** READMEによると、気分や関係が時間とともに変化します。",
          "**モデル。** 多くの提供元に自分のAPIキーを使うか、デスクトップの内蔵llama.cpp、またはOllamaとLM Studio。",
          "**画像と音声。** 画像生成、音声認識、音声読み上げ。",
          "**バックアップと同期。** ファイルへのバックアップと、自分の端末間の暗号化同期。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LettuceAIの導入手順",
        "content": [
          "**ダウンロードから最初のチャットまで。**"
        ],
        "numberedItems": [
          "[リリースページ](https://github.com/LettuceAI/app/releases/tag/v3.0.2)から自分のOS用を入手。",
          "Androidは不明な提供元を許可し、macOSは初回起動をGatekeeperで承認。",
          "案内に沿ってプロバイダーのキーを追加するか、ローカルモデルかOllamaサーバーを選びます。",
          "キャラクターを作るかSillyTavernカードを読み込みます。",
          "設定のセキュリティでPure Modeと解析を確認。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**Android：** Android 12以上の64ビット端末と数GBの空き（[導入ドキュメント](https://www.lettuceai.app/docs/installation)）。"
        ],
        "items": [
          "**macOS：** macOS 11以上。",
          "**ローカルモデル：** 十分なRAM（できればVRAM）。[モデルブラウザー](https://www.lettuceai.app/docs/model-browser)が各ファイルを端末に合わせて採点します。",
          "**GPU：** 標準版はVulkan（MacはMetal）を使い、CPUに切り替わります。CUDAはNVIDIAのみ。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**内蔵llama.cpp（デスクトップ）：** Hugging FaceのGGUFを検索して取得し、オフラインで会話。",
          "**OllamaかLM Studio：** 端末やネットワーク上のサーバーに接続。",
          "**端末内：** 開発者によるとEidos 2が記憶を検索し、Thymosが感情を読み取ります。",
          "**ライセンス：** モデルごとに条件があります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**長期シナリオ：** 記憶、章の要約、ロアブックが細部を保ちます。",
          "**グループシーン：** 1つのチャットに複数キャラ、それぞれ独自の記憶。",
          "**コンパニオン：** 開発者によると親密さ、信頼、気分が会話で変化します。",
          "**カード読み込み：** SillyTavern V2・V3に対応。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Discoveryで全カードが出ると思う。** [Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)によるとNSFWはPure ModeがOffのときだけです。",
          "**トークンなしでHost APIを有効化。** 初期値は0.0.0.0でネットワーク内から到達できます。[ドキュメント](https://www.lettuceai.app/docs/host-api)のbearerトークンを設定してください。",
          "**バックアップなしで更新。**",
          "**大きすぎるモデルを選ぶ。** 先に実行可能性スコアを確認。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーによると、チャット、キャラクター、キーは端末に残り、メッセージは端末から選んだ提供元へ直接送られます。** ポリシーは、個人を特定しない任意の分析サービス（Aptabase）が含まれる場合があり、設定で無効にできると述べています。DiscoveryにはCharacter Tavern、モデルのダウンロードにはHugging Face、更新確認にはGitHubを使います。クラウド提供元はプロンプトを各社の規約のもとで受け取り、ローカルモデルなら生成のために端末の外へ出る必要はありません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**無料のロールプレイアプリを探す成人**で、長期記憶とグループチャットを使いたい方。",
          "**自分のAPIキーやローカルモデルを使う人**で、アカウントも中間サーバーも不要な方。",
          "**AndroidユーザーでPlayストア外のAPKを入れられる方。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Agnai](/ja/power-local-llm/agnai-review)",
            "対応OS": "Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "キャラクターカード対応のロールプレイ用フロントエンド"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "対応OS": "Web、Windows、macOS、Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "モバイル向けのロールプレイ用フロントエンド"
          },
          {
            "アプリ": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "対応OS": "Windows、macOS、Linux、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ロアブック付きのロールプレイとキャラクターチャット"
          }
        ],
        "note": "対応環境、価格、ライセンスは各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LettuceAIは無料ですか？",
            "a": "はい。アプリはAGPL-3.0のオープンソースで、有料プランはありません。接続するモデル提供元は各社の料金で課金し、ローカルモデルは自分のハードウェア以外の費用がかかりません。"
          },
          {
            "q": "アカウントやインターネットなしで使えますか？",
            "a": "アカウントはありません。READMEによると、デスクトップでは内蔵のllama.cppがキーもインターネットもなしでGGUFモデルを実行し、AndroidはOllamaなどネットワーク上のサーバーに接続します。"
          },
          {
            "q": "コンテンツをフィルターしますか？",
            "a": "ドキュメントによると、Pure Modeはオフ、低、標準、厳格の4段階で、既定の標準はNSFWと過激な暴力をブロックします。サイトのページデータには「No filters」ともあるため、設定は自分で確認してください。"
          },
          {
            "q": "誰が使えますか？",
            "a": "規約によると、利用者は18歳以上で契約能力が必要で、プライバシーポリシーによるとアプリは18歳未満の子どもを対象としていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "LettuceAIは記憶、グループチャット、ロアブックを備え、ローカルモデルか自分のキーを選べる無料のオープンソースRPアプリです。自分の端末で長い物語を楽しみたい大人に向きます。始める前にPure Modeと解析を好みに設定してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LettuceAIのサイト](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[プライバシーポリシー](https://www.lettuceai.app/privacy)",
          "[利用規約](https://www.lettuceai.app/terms)",
          "[Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)",
          "[導入ドキュメント](https://www.lettuceai.app/docs/installation)",
          "[セキュリティのドキュメント](https://www.lettuceai.app/docs/security)",
          "[リリース3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2)と[3.0の案内](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Agnai](/ja/power-local-llm/agnai-review) — オープンソースのロールプレイ用フロントエンド。",
          "[RisuAI](/ja/power-local-llm/risuai-review) — モバイル向けのロールプレイ用フロントエンド。",
          "[SillyTavern](/ja/local-llms/sillytavern-review) — ロアブック付きのロールプレイとキャラクターチャット。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI评测：记忆持久的本地AI角色扮演",
    "seoTitle": "LettuceAI评测：记忆持久的本地AI角色扮演",
    "intro": "LettuceAI 是一款 AGPL-3.0 免费角色扮演与角色聊天应用，支持 Android、Windows、macOS 和 Linux，带记忆、设定集、群聊和伴侣模式。2026 年 12 月 31 日的 3.0.2 版承接以 3.0 发布的全面重写。内容过滤见 [Discovery 文档](https://www.lettuceai.app/docs/discovery)，数据处理见[隐私政策](https://www.lettuceai.app/privacy)。",
    "metaDescription": "LettuceAI 是免费的 AGPL-3.0 角色扮演应用，带长期记忆、群聊和设定集，可用本地模型或自备 API 密钥。附安装与隐私说明。",
    "twitterDescription": "LettuceAI评测：免费开源角色扮演应用。安装、硬件、本地模型、内容过滤与隐私。",
    "audience": "想了解 LettuceAI 在什么上运行、哪些数据留在设备上、内容过滤和 18 岁以上条款如何运作，以及哪些说法尚无法证实的角色扮演用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI 评测",
    "targetKeywords": [
      "lettuceai 评测",
      "lettuceai 角色扮演 应用",
      "lettuceai pure mode",
      "lettuceai 本地 llm",
      "lettuceai android apk",
      "sillytavern 替代 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI 是一款免费开源的 AI 角色扮演应用，靠记忆和设定集让长篇故事保持连贯，可用自备 API 密钥或本地模型。** 聊天保存在你的设备上，过滤强度由你选择（默认 Standard），服务条款限定 18 岁以上成年人使用。",
    "quickAnswerTop": {
      "zh": {
        "question": "LettuceAI 会过滤内容吗?",
        "answer": "LettuceAI 是带长期记忆的角色扮演应用，过滤级别由你选：据文档，Pure Mode 有四级，默认 Standard 屏蔽 NSFW 和血腥暴力，Off 则全部允许。",
        "bullets": [
          "AGPL-3.0 许可，免费；无账户、无开发方服务器，模型提供方直接向你收费。",
          "桌面版用内置 llama.cpp 运行 GGUF 模型；Android 连接 Ollama 或网络中的其他服务器。",
          "条款要求年满 18 岁，并由你自行负责所创建的性、露骨或暴力内容。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 LettuceAI？",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "安装 LettuceAI",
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
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "替代方案",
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
            "text": "LettuceAI 是一款免费开源的角色扮演和角色聊天应用，带长期记忆、群聊、设定集和陪伴角色。"
          },
          {
            "type": "plain-terms",
            "text": "它把聊天保存在你的设备上，把消息直接发给你选择的模型提供方，或在桌面上运行本地模型。"
          }
        ],
        "items": [
          "版本：3.0.2（2026年12月31日），在当天的 3.0 重写之后。",
          "许可与价格：AGPL-3.0，免费；云端提供商按用量另行收费。",
          "平台：Android 12 及以上（GitHub 的 APK）、Windows、macOS、Linux。",
          "内容：条款要求年满 18 岁；Pure Mode 默认 Standard；Discovery 导入 Character Tavern 社区卡片。",
          "开发者：LettuceAI；联系方式为 Gmail 邮箱。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 1 日读取的官网、文档、服务条款、隐私政策和 3.0.2 版本。PromptQuorum 未实际上手试用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LettuceAI 之前",
        "content": "**请检查过滤级别与分析选项；从 2.x 升级前先备份。**",
        "items": [
          "内容过滤：据[安全文档](https://www.lettuceai.app/docs/security)，在你更改之前 Pure Mode 为 Standard。",
          "分析：据[隐私政策](https://www.lettuceai.app/privacy)，部分构建包含匿名的 Aptabase 统计，可关闭。",
          "从 2.x 升级：先备份并保存；据 [3.0 说明](https://github.com/LettuceAI/app/releases/tag/v3.0.0)，低于 2.2.0 的版本需先经 2.2.7。",
          "签名：同一说明称 Windows 安装包未做代码签名，macOS 包未公证，系统可能提示。",
          "内容责任：[服务条款](https://www.lettuceai.app/terms)要求年满 18 岁，你创建或导入的性、露骨或暴力内容由你负责。",
          "替代方案：[Agnai](/zh/power-local-llm/agnai-review)、[RisuAI](/zh/power-local-llm/risuai-review) 和 [SillyTavern](/zh/local-llms/sillytavern-review) 是其他角色扮演前端。"
        ],
        "note": "读取于 2027 年 1 月 1 日。"
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "什么是 LettuceAI？",
        "content": [
          "**LettuceAI 是用于 AI 角色扮演和角色聊天的应用：创建或导入角色，单聊或群聊，并借助记忆和设定集把长故事讲下去。** 据 [README](https://github.com/LettuceAI/app#readme)，它能导入 SillyTavern 角色卡，可配合 OpenAI、Anthropic、Gemini、OpenRouter、DeepSeek 及任何兼容 OpenAI 的 API，在桌面上用 llama.cpp 运行 GGUF 模型，或连接 Ollama 和 LM Studio。",
          "它以 AGPL-3.0 发布在 [LettuceAI/app](https://github.com/LettuceAI/app)，开发方是 LettuceAI 项目；仓库创建于 2025年8月。据网站，记忆检索使用设备端模型 Eidos 2，陪伴角色的情绪使用设备端情绪模型；这些是开发方的描述。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从[官网](https://lettuceai.app)或 [GitHub 发布页](https://github.com/LettuceAI/app/releases/tag/v3.0.2)免费下载 Android、Windows、macOS、Linux 版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "安装 EXE（约 39 MB）或 MSI；NVIDIA 用 CUDA 版（约 600 MB）"
          },
          {
            "项目": "macOS",
            "获取方式": "Apple 芯片或 Intel 版 DMG（约 50 MB）；本地模型用 Metal"
          },
          {
            "项目": "Linux",
            "获取方式": "AppImage、.deb 或 .tar.gz（标准版约 55～145 MB，CUDA 版约 540～630 MB）；另有 AUR、APT、Nix"
          },
          {
            "项目": "Android",
            "获取方式": "64 位 Arm 的 APK（约 142 MB），来自 GitHub；未上架 Play 商店"
          },
          {
            "项目": "网站",
            "获取方式": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/LettuceAI/app)（AGPL-3.0）"
          },
          {
            "项目": "条款与隐私",
            "获取方式": "[使用条款](https://www.lettuceai.app/terms)和[隐私政策](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "大小对应 3.0.2 版。README 称应用基于 Tauri 3（alpha）构建。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能来自 README 和文档。**"
        ],
        "items": [
          "**角色与群聊。** 人设、单聊，以及多个角色的群聊。",
          "**记忆与设定集。** 长期记忆、章节摘要和设定集，让长故事前后连贯。",
          "**陪伴角色。** 据 README，情绪和关系会随时间变化。",
          "**模型。** 多家提供方使用你自己的 API 密钥，桌面内置 llama.cpp，或使用 Ollama 和 LM Studio。",
          "**图像与语音。** 图像生成、语音识别和文字转语音。",
          "**备份与同步。** 备份到文件，并在你自己的设备间加密同步。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装 LettuceAI",
        "content": [
          "**从下载到第一次聊天：**"
        ],
        "numberedItems": [
          "从[发布页](https://github.com/LettuceAI/app/releases/tag/v3.0.2)下载对应系统的版本。",
          "Android 允许安装未知来源应用；macOS 首次启动需在 Gatekeeper 中放行。",
          "按引导添加提供商密钥，或选择本地模型、Ollama 服务器。",
          "创建角色或导入 SillyTavern 卡片。",
          "在设置的安全项中检查 Pure Mode 和分析。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**Android：** Android 12 及以上的 64 位设备，数 GB 可用空间，见[安装文档](https://www.lettuceai.app/docs/installation)。"
        ],
        "items": [
          "**macOS：** macOS 11 及以上。",
          "**本地模型：** 足够内存，最好有显存；[模型浏览器](https://www.lettuceai.app/docs/model-browser)会按你的硬件给每个文件打分。",
          "**GPU：** 标准版用 Vulkan（Mac 用 Metal），不行则用 CPU；CUDA 仅限 NVIDIA。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**内置 llama.cpp（桌面）：** 浏览下载 Hugging Face 的 GGUF，离线聊天。",
          "**Ollama 或 LM Studio：** 连接本机或局域网服务器。",
          "**设备端：** 开发者称 Eidos 2 检索记忆，Thymos 识别情绪。",
          "**许可：** 每个模型有自己的条款。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**长篇剧情：** 记忆、章节摘要和设定集保留细节。",
          "**群像场景：** 一个聊天多个角色，各有记忆。",
          "**伴侣模式：** 开发者称亲近、信任和情绪随对话变化。",
          "**导入卡片：** 支持 SillyTavern V2、V3。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为 Discovery 显示全部卡片：** 据 [Discovery 文档](https://www.lettuceai.app/docs/discovery)，NSFW 卡片只在 Pure Mode 为 Off 时出现。",
          "**开启 Host API 却不设令牌：** 它默认绑定 0.0.0.0，局域网可访问；按[文档](https://www.lettuceai.app/docs/host-api)设置 bearer 令牌。",
          "**不备份就升级。**",
          "**选了过大的模型：** 先看可运行评分。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策，聊天、角色和密钥保存在你的设备上，消息直接从你的设备发给你选择的提供方。** 政策称可能包含可选且不识别个人的统计分析服务（Aptabase），可在设置中关闭；Discovery 使用 Character Tavern，下载模型使用 Hugging Face，检查更新使用 GitHub。云端提供方按其自己的条款接收你的提示词；使用本地模型时，生成内容无需离开设备。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想要免费角色扮演应用的成年人**，需要长期记忆和群聊。",
          "**使用自己的 API 密钥或本地模型的用户**，不想要账户和中间服务器。",
          "**能在 Play 商店之外安装 APK 的 Android 用户。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Agnai](/zh/power-local-llm/agnai-review)",
            "平台": "Web",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "支持角色卡的角色扮演前端"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "Web、Windows、macOS、Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "适合移动端的角色扮演前端"
          },
          {
            "应用": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "平台": "Windows、macOS、Linux、Web",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "带设定集的角色扮演和角色聊天"
          }
        ],
        "note": "平台、价格和许可请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LettuceAI 免费吗？",
            "a": "是的，应用是 AGPL-3.0 的开源软件，没有付费档。你连接的模型提供方按其价格向你收费；本地模型只占用你的硬件。"
          },
          {
            "q": "能在没有账户和网络时使用吗？",
            "a": "没有账户。据 README，桌面版内置的 llama.cpp 无需密钥和网络即可运行 GGUF 模型；Android 连接 Ollama 或网络中的其他服务器。"
          },
          {
            "q": "它会过滤内容吗？",
            "a": "据文档，纯净模式有四档（关闭、低、标准、严格），默认的标准档会屏蔽 NSFW 和血腥暴力。网站的页面数据同时写着“No filters”，请自行核对设置。"
          },
          {
            "q": "谁可以使用？",
            "a": "据条款，用户须至少年满 18 岁并具备订立条款的法律能力；据隐私政策，应用不面向 18 岁以下儿童。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LettuceAI 是免费开源的角色扮演应用，带记忆、群聊、设定集，可用本地模型或自备密钥。适合想在自己设备上写长篇故事的成年人；开始前请按需设置 Pure Mode 和分析选项。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LettuceAI 网站](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[隐私政策](https://www.lettuceai.app/privacy)",
          "[使用条款](https://www.lettuceai.app/terms)",
          "[Discovery 文档](https://www.lettuceai.app/docs/discovery)",
          "[安装文档](https://www.lettuceai.app/docs/installation)",
          "[安全文档](https://www.lettuceai.app/docs/security)",
          "[3.0.2 版本](https://github.com/LettuceAI/app/releases/tag/v3.0.2)和 [3.0 说明](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Agnai](/zh/power-local-llm/agnai-review) — 开源的角色扮演前端。",
          "[RisuAI](/zh/power-local-llm/risuai-review) — 适合移动端的角色扮演前端。",
          "[SillyTavern](/zh/local-llms/sillytavern-review) — 带设定集的角色扮演和角色聊天。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Creative & Roleplay",
    "title": "مراجعة LettuceAI: لعب أدوار محلي بذاكرة طويلة",
    "seoTitle": "مراجعة LettuceAI: لعب أدوار محلي بذاكرة طويلة",
    "intro": "LettuceAI تطبيق مجاني بترخيص AGPL-3.0 للعب الأدوار والدردشة مع الشخصيات على Android وWindows وmacOS وLinux، مع ذاكرة وكتب معرفة ومحادثات جماعية ورفقاء. والإصدار 3.0.2 بتاريخ 31 ديسمبر 2026 يلي إعادة الكتابة الكاملة التي صدرت برقم 3.0. يشرح [توثيق Discovery](https://www.lettuceai.app/docs/discovery) المرشح و[سياسة الخصوصية](https://www.lettuceai.app/privacy) البيانات.",
    "metaDescription": "LettuceAI تطبيق مجاني بترخيص AGPL-3.0 للعب الأدوار بذاكرة طويلة ومحادثات جماعية وكتب معرفة، بنماذج محلية أو مفتاحك.",
    "twitterDescription": "مراجعة LettuceAI: تطبيق لعب أدوار مفتوح المصدر ومجاني. التثبيت والعتاد والنماذج المحلية والمرشح والخصوصية.",
    "audience": "مستخدمو لعب الأدوار الذين يريدون معرفة ما يعمل عليه LettuceAI، وما الذي يبقى على الجهاز، وكيف يعمل مرشّح المحتوى وشروط 18 سنة فأكثر، وما تتركه المصادر دون تأكيد.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LettuceAI",
    "targetKeywords": [
      "مراجعة lettuceai",
      "lettuceai تطبيق لعب أدوار",
      "lettuceai pure mode",
      "lettuceai نموذج محلي",
      "lettuceai android apk",
      "بديل sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI تطبيق مجاني مفتوح المصدر للعب الأدوار بالذكاء الاصطناعي، يحافظ على القصص الطويلة بالذاكرة وكتب المعرفة باستخدام مفتاح API الخاص بك أو نموذج محلي.** تُحفظ المحادثات على جهازك، وتختار أنت مستوى الترشيح (Standard افتراضيًا)، وتقصر الشروط الاستخدام على من بلغ 18 عامًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرشّح LettuceAI المحتوى؟",
        "answer": "LettuceAI تطبيق لعب أدوار بذاكرة طويلة تختار فيه مستوى الترشيح: وفق التوثيق لـ Pure Mode أربعة مستويات، وStandard الافتراضي يحجب المحتوى الصريح والعنف الدموي، وOff يسمح بكل شيء.",
        "bullets": [
          "مجاني بترخيص AGPL-3.0؛ بلا حساب وبلا خادم لدى المطوّر، وتحاسبك مزوّدات النماذج مباشرة.",
          "نسخ سطح المكتب تشغّل نماذج GGUF عبر llama.cpp المدمج؛ ويتصل أندرويد بـ Ollama أو بخادم على شبكتك.",
          "تشترط الشروط 18 سنة فأكثر وتجعلك المسؤول وحدك عن المحتوى الجنسي أو الصريح أو العنيف الذي تنشئه."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LettuceAI؟",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تثبيت LettuceAI",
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
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "قراءة ذات صلة",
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
            "text": "LettuceAI تطبيق مجاني ومفتوح المصدر للعب الأدوار والدردشة مع الشخصيات، بذاكرة طويلة المدى ومحادثات جماعية وكتب معرفة ورفقاء."
          },
          {
            "type": "plain-terms",
            "text": "يحفظ المحادثات على جهازك ويرسل الرسائل مباشرة إلى مزوّد النموذج الذي تختاره، أو يشغّل نموذجًا محليًا على سطح المكتب."
          }
        ],
        "items": [
          "الإصدار: 3.0.2 بتاريخ 31 ديسمبر 2026، بعد إعادة كتابة 3.0 في اليوم نفسه.",
          "الترخيص والسعر: AGPL-3.0 مجاني، ويحاسبك مزودو السحابة على استخدامهم.",
          "المنصات: Android 12 أو أحدث (ملف APK من GitHub) وWindows وmacOS وLinux.",
          "المحتوى: الشروط تشترط 18 عامًا؛ Pure Mode على Standard؛ ويستورد Discovery بطاقات مجتمع Character Tavern.",
          "المطوّر: LettuceAI، والتواصل عبر عنوان Gmail."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والتوثيق وشروط الخدمة وسياسة الخصوصية والإصدار 3.0.2، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LettuceAI",
        "content": "**تحقق من مستوى الترشيح وخيار التحليلات، وخذ نسخة احتياطية قبل الانتقال من 2.x.**",
        "items": [
          "المرشح: وفق [توثيق الأمان](https://www.lettuceai.app/docs/security) يبقى Pure Mode على Standard حتى تغيّره.",
          "التحليلات: وفق [سياسة الخصوصية](https://www.lettuceai.app/privacy) قد تتضمن بعض النسخ إحصاءات Aptabase مجهولة يمكن إيقافها.",
          "من 2.x: خذ نسخة احتياطية أولًا؛ وما قبل 2.2.0 يمر عبر 2.2.7 وفق [ملاحظات 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0).",
          "التوقيع: وفق الملاحظات نفسها مثبتات Windows غير موقعة وحزم macOS غير موثقة، وقد يحذرك النظام.",
          "المسؤولية: تشترط [الشروط](https://www.lettuceai.app/terms) 18 عامًا وتحمّلك مسؤولية المحتوى الجنسي أو الصريح أو العنيف الذي تنشئه أو تستورده.",
          "البدائل: [Agnai](/ar/power-local-llm/agnai-review) و[RisuAI](/ar/power-local-llm/risuai-review) و[SillyTavern](/ar/local-llms/sillytavern-review) واجهات أخرى للعب الأدوار."
        ],
        "note": "قُرئ في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "ما هو LettuceAI؟",
        "content": [
          "**LettuceAI تطبيق للعب الأدوار والدردشة مع الشخصيات بالذكاء الاصطناعي: تنشئ شخصيات أو تستوردها، وتدردش فرديًا أو جماعيًا، وتواصل قصصًا طويلة بالذاكرة وكتب المعرفة.** بحسب [README](https://github.com/LettuceAI/app#readme) يستورد بطاقات شخصيات SillyTavern، ويعمل مع OpenAI وAnthropic وGemini وOpenRouter وDeepSeek وأي واجهة متوافقة مع OpenAI، ويشغّل نماذج GGUF عبر llama.cpp على سطح المكتب أو يتصل بـ Ollama وLM Studio.",
          "يُنشر بترخيص AGPL-3.0 في [LettuceAI/app](https://github.com/LettuceAI/app) من مشروع LettuceAI؛ وأُنشئ المستودع في أغسطس 2025. بحسب الموقع يستخدم بحث الذاكرة نموذج Eidos 2 على الجهاز، ويستخدم مزاج الرفقاء نموذج مشاعر على الجهاز؛ وهذه أوصاف من المطوّر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يتوفر LettuceAI مجانًا لـ Android وWindows وmacOS وLinux من [الموقع](https://lettuceai.app) أو [إصدار GitHub](https://github.com/LettuceAI/app/releases/tag/v3.0.2).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ويندوز",
            "طريقة الحصول عليه": "ملف EXE (نحو 39 ميغابايت) أو MSI؛ ونسخة CUDA (نحو 600 ميغابايت) لبطاقات NVIDIA"
          },
          {
            "الخيار": "ماك",
            "طريقة الحصول عليه": "ملف DMG لمعالج Apple silicon أو Intel (نحو 50 ميغابايت)؛ وMetal للنماذج المحلية"
          },
          {
            "الخيار": "لينكس",
            "طريقة الحصول عليه": "AppImage أو .deb أو .tar.gz (القياسية نحو 55 إلى 145 ميغابايت وCUDA نحو 540 إلى 630 ميغابايت)؛ وأيضًا AUR وAPT وNix"
          },
          {
            "الخيار": "أندرويد",
            "طريقة الحصول عليه": "ملف APK لمعالجات Arm ‏64 بت (نحو 142 ميغابايت) من GitHub؛ غير موجود في Play"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "الخيار": "الشروط والخصوصية",
            "طريقة الحصول عليه": "[الشروط](https://www.lettuceai.app/terms) و[سياسة الخصوصية](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "الأحجام للإصدار 3.0.2. ووفق README بُني التطبيق بـ Tauri 3 (ألفا)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه الوظائف كما يصفها README والتوثيق.**"
        ],
        "items": [
          "**الشخصيات والمجموعات.** شخصيات المستخدم، ومحادثات فردية، ومحادثات جماعية بعدة شخصيات.",
          "**الذاكرة وكتب المعرفة.** ذاكرة طويلة المدى وملخصات فصول وكتب معرفة لتتماسك القصص الطويلة.",
          "**الرفقاء.** يتغير المزاج والعلاقة مع الوقت بحسب README.",
          "**النماذج.** مفتاح API الخاص بك لعدة مزوّدات، وllama.cpp مدمج على سطح المكتب، أو Ollama وLM Studio.",
          "**الصور والصوت.** توليد الصور والتعرف على الكلام وتحويل النص إلى كلام.",
          "**النسخ الاحتياطي والمزامنة.** نسخ احتياطي إلى ملف ومزامنة مشفّرة بين أجهزتك."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت LettuceAI",
        "content": [
          "**من التنزيل إلى أول محادثة:**"
        ],
        "numberedItems": [
          "نزّل النسخة المناسبة لنظامك من [صفحة الإصدار](https://github.com/LettuceAI/app/releases/tag/v3.0.2).",
          "في Android اسمح بالمصادر غير المعروفة، وفي macOS وافق على أول تشغيل عبر Gatekeeper.",
          "اتبع المعالج: أضف مفتاح مزوّد أو اختر نموذجًا محليًا أو خادم Ollama.",
          "أنشئ شخصية أو استورد بطاقة SillyTavern.",
          "تحقق من الإعدادات ثم الأمان لضبط Pure Mode والتحليلات."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**Android:** جهاز 64 بت بنظام Android 12 أو أحدث وعدة غيغابايت فارغة، وفق [توثيق التثبيت](https://www.lettuceai.app/docs/installation)."
        ],
        "items": [
          "**macOS:** الإصدار 11 أو أحدث.",
          "**النماذج المحلية:** ذاكرة كافية ويُفضل ذاكرة رسومية؛ يقيّم [متصفح النماذج](https://www.lettuceai.app/docs/model-browser) كل ملف وفق جهازك.",
          "**GPU:** النسخة القياسية تستخدم Vulkan (وMetal على Mac) وتعود إلى CPU؛ وCUDA لبطاقات NVIDIA فقط."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**llama.cpp المدمج (سطح المكتب):** ابحث ونزّل ملفات GGUF من Hugging Face وتحدث دون إنترنت.",
          "**Ollama أو LM Studio:** صل التطبيق بخادم على جهازك أو شبكتك.",
          "**على الجهاز:** يبحث Eidos 2 في الذاكرة ويقرأ Thymos المشاعر وفق المطوّر.",
          "**التراخيص:** لكل نموذج شروطه."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**حملات طويلة:** الذاكرة وملخصات الفصول وكتب المعرفة تحفظ التفاصيل.",
          "**مشاهد جماعية:** عدة شخصيات في محادثة، لكل منها ذاكرته.",
          "**الرفقاء:** القرب والثقة والمزاج تتغير بالحوار وفق المطوّر.",
          "**استيراد البطاقات:** بطاقات SillyTavern V2 وV3 تُحمّل مباشرة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقع ظهور كل البطاقات في Discovery:** بطاقات المحتوى الصريح تظهر فقط عند Pure Mode على Off وفق [توثيق Discovery](https://www.lettuceai.app/docs/discovery).",
          "**تفعيل Host API دون رمز:** يستمع على 0.0.0.0 افتراضيًا وتصل إليه شبكتك؛ اضبط رمز bearer وفق [التوثيق](https://www.lettuceai.app/docs/host-api).",
          "**التحديث دون نسخة احتياطية.**",
          "**اختيار نموذج أكبر من اللازم:** راجع درجة التشغيل أولًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب سياسة الخصوصية تبقى المحادثات والشخصيات والمفاتيح على جهازك، وتنتقل الرسائل مباشرة من جهازك إلى المزوّد الذي اخترته.** تقول السياسة إنه قد تُدرَج خدمة تحليلات اختيارية لا تحدّد الهوية (Aptabase) ويمكن إيقافها من الإعدادات؛ ويُستخدم Character Tavern لـ Discovery وHugging Face لتنزيل النماذج وGitHub للتحقق من التحديثات. وتتلقى المزوّدات السحابية مطالباتك وفق شروطها الخاصة؛ ومع نموذج محلي لا يلزم أن يغادر شيء الجهاز للتوليد."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**البالغون الذين يريدون تطبيق لعب أدوار مجانيًا** بذاكرة طويلة المدى ومحادثات جماعية.",
          "**من يملكون مفتاح API أو نموذجًا محليًا** ولا يريدون حسابًا ولا خادمًا وسيطًا.",
          "**مستخدمو أندرويد** المرتاحون لتثبيت ملف APK من خارج متجر Play."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Agnai](/ar/power-local-llm/agnai-review)",
            "المنصات": "ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "أبرز فرق": "واجهة لعب أدوار مع بطاقات شخصيات"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "ويب، ويندوز، ماك، لينكس",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "أبرز فرق": "واجهة لعب أدوار ملائمة للجوال"
          },
          {
            "التطبيق": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "المنصات": "ويندوز، ماك، لينكس، ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "أبرز فرق": "لعب أدوار ودردشة مع شخصيات وكتب معرفة"
          }
        ],
        "note": "تحقق من المنصات والسعر والترخيص في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LettuceAI مجاني؟",
            "a": "نعم، التطبيق مفتوح المصدر بترخيص AGPL-3.0 وليس له خطة مدفوعة. وتحاسبك مزوّدات النماذج التي تربطها بأسعارها؛ أما النماذج المحلية فلا تكلّف سوى عتادك."
          },
          {
            "q": "هل يعمل دون حساب ودون إنترنت؟",
            "a": "لا يوجد حساب. بحسب README يشغّل llama.cpp المدمج على سطح المكتب نماذج GGUF دون مفتاح ودون إنترنت؛ ويتصل أندرويد بـ Ollama أو بخادم على شبكتك."
          },
          {
            "q": "هل يفلتر المحتوى؟",
            "a": "بحسب الوثائق للوضع النقي أربعة مستويات (إيقاف، منخفض، قياسي، صارم) والقياسي هو الافتراضي ويحجب المحتوى الجنسي والعنف الصريح. وتقول بيانات صفحة الموقع أيضًا «No filters»؛ فتحقق من الإعداد بنفسك."
          },
          {
            "q": "من يحق له استخدامه؟",
            "a": "بحسب الشروط يجب أن يكون المستخدم في الثامنة عشرة على الأقل وذا أهلية قانونية، وبحسب سياسة الخصوصية لا يستهدف التطبيق من هم دون 18 سنة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "LettuceAI تطبيق لعب أدوار مجاني مفتوح المصدر بذاكرة ومحادثات جماعية وكتب معرفة ونماذج محلية أو مفتاحك. يناسب البالغين الذين يريدون قصصًا طويلة على أجهزتهم؛ اضبط Pure Mode والتحليلات كما تشاء قبل البدء."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[سياسة الخصوصية](https://www.lettuceai.app/privacy)",
          "[شروط الاستخدام](https://www.lettuceai.app/terms)",
          "[وثائق Discovery](https://www.lettuceai.app/docs/discovery)",
          "[توثيق التثبيت](https://www.lettuceai.app/docs/installation)",
          "[توثيق الأمان](https://www.lettuceai.app/docs/security)",
          "[الإصدار 3.0.2](https://github.com/LettuceAI/app/releases/tag/v3.0.2) و[ملاحظات 3.0](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Agnai](/ar/power-local-llm/agnai-review) — واجهة لعب أدوار مفتوحة المصدر.",
          "[RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار ملائمة للجوال.",
          "[SillyTavern](/ar/local-llms/sillytavern-review) — لعب أدوار ودردشة مع شخصيات وكتب معرفة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI 리뷰: 기억이 이어지는 로컬 AI 롤플레이",
    "seoTitle": "LettuceAI 리뷰: 기억이 이어지는 로컬 AI 롤플레이",
    "intro": "LettuceAI는 Android, Windows, macOS, Linux용 AGPL-3.0 무료 롤플레이·캐릭터 채팅 앱으로 기억, 로어북, 그룹 채팅, 컴패니언을 갖췄습니다. 2026년 12월 31일의 3.0.2는 3.0으로 나온 전면 재작성에 이은 버전입니다. 필터는 [Discovery 문서](https://www.lettuceai.app/docs/discovery), 데이터는 [개인정보 처리방침](https://www.lettuceai.app/privacy)에서 설명합니다.",
    "metaDescription": "LettuceAI는 장기 기억, 그룹 채팅, 로어북을 갖춘 AGPL-3.0 무료 롤플레이 앱으로 로컬 모델이나 내 API 키를 씁니다.",
    "twitterDescription": "LettuceAI 리뷰: 무료 오픈소스 롤플레이 앱. 설치, 사양, 로컬 모델, 필터와 개인정보.",
    "audience": "LettuceAI가 무엇으로 동작하는지, 무엇이 기기에 남는지, 콘텐츠 필터와 만 18세 이상 약관이 어떻게 작동하는지, 자료로 확인되지 않은 점이 무엇인지 알고 싶은 롤플레이 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI 리뷰",
    "targetKeywords": [
      "lettuceai 리뷰",
      "lettuceai 롤플레이 앱",
      "lettuceai pure mode",
      "lettuceai 로컬 llm",
      "lettuceai android apk",
      "sillytavern 대안 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI는 기억과 로어북으로 긴 이야기를 이어 주는 무료 오픈소스 AI 롤플레이 앱으로, 내 API 키나 로컬 모델을 사용합니다.** 채팅은 내 기기에 저장되고 필터 강도는 직접 고르며(기본 Standard), 약관상 만 18세 이상만 사용할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LettuceAI는 콘텐츠를 필터링하나요?",
        "answer": "LettuceAI는 장기 기억이 있는 롤플레이 앱이며 필터 수준을 직접 고릅니다. 문서에 따르면 Pure Mode는 4단계이고 기본 Standard는 NSFW와 잔혹한 폭력을 차단하며 Off는 모두 허용합니다.",
        "bullets": [
          "AGPL-3.0 무료이며 계정도, 제작사 서버도 없고 모델 제공업체가 직접 청구합니다.",
          "데스크톱 빌드는 내장 llama.cpp로 GGUF 모델을 실행하고 Android는 Ollama나 네트워크의 서버에 연결합니다.",
          "약관은 만 18세 이상을 요구하며 만든 성적·노골적·폭력적 콘텐츠의 책임은 사용자에게 있다고 합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "LettuceAI란?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "LettuceAI 설치 방법",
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
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LettuceAI는 장기 기억, 그룹 채팅, 로어북, 컴패니언을 갖춘 롤플레이·캐릭터 채팅용 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "채팅을 기기에 저장하고 선택한 모델 제공업체로 메시지를 직접 보내거나 데스크톱에서 로컬 모델을 실행합니다."
          }
        ],
        "items": [
          "버전: 3.0.2(2026년 12월 31일), 같은 날의 3.0 재작성 이후.",
          "라이선스와 가격: AGPL-3.0 무료, 클라우드 제공업체는 사용량을 별도 청구.",
          "플랫폼: Android 12 이상(GitHub의 APK), Windows, macOS, Linux.",
          "콘텐츠: 약관은 18세 이상, Pure Mode 기본값은 Standard, Discovery는 Character Tavern 커뮤니티 카드를 가져옵니다.",
          "개발사: LettuceAI, 연락처는 Gmail 주소입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 웹사이트, 문서, 이용약관, 개인정보 처리방침, 3.0.2 릴리스를 바탕으로 합니다. PromptQuorum이 직접 써 보지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LettuceAI 설치 전에 확인할 것",
        "content": "**필터와 분석 설정을 확인하고, 2.x에서 옮기기 전에 백업하세요.**",
        "items": [
          "필터: [보안 문서](https://www.lettuceai.app/docs/security)에 따르면 바꾸기 전까지 Pure Mode는 Standard입니다.",
          "분석: [개인정보 처리방침](https://www.lettuceai.app/privacy)에 따르면 익명 Aptabase 통계가 포함된 빌드가 있으며 끌 수 있습니다.",
          "2.x에서: 먼저 백업해 보관하고, [3.0 안내](https://github.com/LettuceAI/app/releases/tag/v3.0.0)에 따르면 2.2.0 이전은 2.2.7을 거칩니다.",
          "서명: 같은 안내에 따르면 Windows 설치 파일은 코드 서명이 없고 macOS 패키지는 공증되지 않아 경고가 뜰 수 있습니다.",
          "책임: [이용약관](https://www.lettuceai.app/terms)은 18세 이상을 요구하며, 만들거나 가져온 성적·노골적·폭력적 콘텐츠의 책임은 사용자에게 있습니다.",
          "대안: [Agnai](/ko/power-local-llm/agnai-review), [RisuAI](/ko/power-local-llm/risuai-review), [SillyTavern](/ko/local-llms/sillytavern-review)도 다른 롤플레이 프런트엔드입니다."
        ],
        "note": "2027년 1월 1일에 확인."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "LettuceAI란?",
        "content": [
          "**LettuceAI는 AI 롤플레이와 캐릭터 채팅 앱입니다. 캐릭터를 만들거나 가져와 1대1 또는 그룹으로 대화하고 기억과 로어북으로 긴 이야기를 이어 갑니다.** [README](https://github.com/LettuceAI/app#readme)에 따르면 SillyTavern 캐릭터 카드를 가져오고 OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek 및 OpenAI 호환 API와 쓰며 데스크톱에서는 llama.cpp로 GGUF 모델을 실행하거나 Ollama와 LM Studio에 연결합니다.",
          "AGPL-3.0으로 [LettuceAI/app](https://github.com/LettuceAI/app)에 공개되며 제작사는 LettuceAI 프로젝트입니다. 저장소는 2025년 8월에 만들어졌습니다. 사이트에 따르면 기억 검색은 기기 내 모델 Eidos 2를, 컴패니언의 기분은 기기 내 감정 모델을 씁니다. 이는 제작사의 설명입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**LettuceAI는 [웹사이트](https://lettuceai.app)나 [GitHub 릴리스](https://github.com/LettuceAI/app/releases/tag/v3.0.2)에서 Android, Windows, macOS, Linux용을 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "설치 EXE(약 39MB) 또는 MSI, NVIDIA용 CUDA 빌드(약 600MB)"
          },
          {
            "항목": "macOS",
            "받는 방법": "Apple silicon 또는 Intel용 DMG(약 50MB), 로컬 모델은 Metal"
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage, .deb, .tar.gz(기본 약 55~145MB, CUDA 약 540~630MB), AUR·APT·Nix도 제공"
          },
          {
            "항목": "Android",
            "받는 방법": "64비트 Arm용 APK(약 142MB, GitHub), Play 스토어에는 없음"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "항목": "약관과 개인정보",
            "받는 방법": "[이용 약관](https://www.lettuceai.app/terms)과 [개인정보 처리방침](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "크기는 3.0.2 기준입니다. README에 따르면 Tauri 3(알파)로 만들어졌습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**README와 문서가 설명하는 기능입니다.**"
        ],
        "items": [
          "**캐릭터와 그룹.** 페르소나, 1대1 채팅, 여러 캐릭터가 있는 그룹 채팅.",
          "**기억과 로어북.** 장기 기억, 챕터 요약, 로어북으로 긴 이야기가 흐트러지지 않게 합니다.",
          "**컴패니언.** README에 따르면 기분과 관계가 시간에 따라 변합니다.",
          "**모델.** 여러 제공업체에 내 API 키, 데스크톱의 내장 llama.cpp, 또는 Ollama와 LM Studio.",
          "**이미지와 음성.** 이미지 생성, 음성 인식, 텍스트 음성 변환.",
          "**백업과 동기화.** 파일로 백업하고 내 기기끼리 암호화 동기화."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "LettuceAI 설치 방법",
        "content": [
          "**다운로드부터 첫 채팅까지:**"
        ],
        "numberedItems": [
          "[릴리스 페이지](https://github.com/LettuceAI/app/releases/tag/v3.0.2)에서 운영체제용 파일을 받습니다.",
          "Android는 알 수 없는 출처 설치를 허용하고, macOS는 첫 실행을 Gatekeeper에서 승인합니다.",
          "안내에 따라 제공업체 키를 넣거나 로컬 모델 또는 Ollama 서버를 고릅니다.",
          "캐릭터를 만들거나 SillyTavern 카드를 가져옵니다.",
          "설정의 보안에서 Pure Mode와 분석을 확인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**Android:** Android 12 이상 64비트 기기와 수 GB의 여유 공간([설치 문서](https://www.lettuceai.app/docs/installation))."
        ],
        "items": [
          "**macOS:** macOS 11 이상.",
          "**로컬 모델:** 충분한 RAM(가능하면 VRAM). [모델 브라우저](https://www.lettuceai.app/docs/model-browser)가 파일마다 내 하드웨어 기준 점수를 냅니다.",
          "**GPU:** 기본 빌드는 Vulkan(Mac은 Metal)을 쓰고 CPU로 대체하며, CUDA는 NVIDIA 전용입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**내장 llama.cpp(데스크톱):** Hugging Face의 GGUF를 찾아 받아 오프라인으로 대화합니다.",
          "**Ollama 또는 LM Studio:** 내 컴퓨터나 네트워크의 서버에 연결합니다.",
          "**기기 내:** 개발자에 따르면 Eidos 2가 기억을 검색하고 Thymos가 감정을 읽습니다.",
          "**라이선스:** 모델마다 조건이 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**긴 캠페인:** 기억, 챕터 요약, 로어북이 세부를 유지합니다.",
          "**그룹 장면:** 한 채팅에 여러 캐릭터, 각자 기억.",
          "**컴패니언:** 개발자에 따르면 친밀감, 신뢰, 기분이 대화로 변합니다.",
          "**카드 가져오기:** SillyTavern V2, V3 카드를 바로 불러옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Discovery에 모든 카드가 보일 것으로 기대:** [Discovery 문서](https://www.lettuceai.app/docs/discovery)에 따르면 NSFW 카드는 Pure Mode가 Off일 때만 나옵니다.",
          "**토큰 없이 Host API 켜기:** 기본값이 0.0.0.0이라 네트워크에서 접속할 수 있습니다. [문서](https://www.lettuceai.app/docs/host-api)대로 bearer 토큰을 설정하세요.",
          "**백업 없이 업데이트.**",
          "**너무 큰 모델 선택:** 먼저 실행 가능 점수를 확인하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 처리방침에 따르면 채팅, 캐릭터, 키는 내 기기에 남고 메시지는 내 기기에서 선택한 제공업체로 직접 갑니다.** 방침은 개인을 식별하지 않는 선택적 분석 서비스(Aptabase)가 포함될 수 있고 설정에서 끌 수 있다고 합니다. Discovery에는 Character Tavern, 모델 다운로드에는 Hugging Face, 업데이트 확인에는 GitHub를 씁니다. 클라우드 제공업체는 자체 약관에 따라 프롬프트를 받으며 로컬 모델이면 생성을 위해 기기 밖으로 나갈 필요가 없습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**무료 롤플레이 앱을 찾는 성인**으로 장기 기억과 그룹 채팅을 원하는 분.",
          "**자기 API 키나 로컬 모델을 쓰는 사용자**로 계정이나 중간 서버가 필요 없는 분.",
          "**Play 스토어 밖에서 APK를 설치할 수 있는 Android 사용자.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Agnai](/ko/power-local-llm/agnai-review)",
            "플랫폼": "웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "캐릭터 카드를 지원하는 롤플레이 프런트엔드"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "웹, Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "모바일 친화적인 롤플레이 프런트엔드"
          },
          {
            "앱": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "플랫폼": "Windows, macOS, Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로어북이 있는 롤플레이·캐릭터 채팅"
          }
        ],
        "note": "플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LettuceAI는 무료인가요?",
            "a": "네, 앱은 AGPL-3.0 오픈소스이며 유료 플랜이 없습니다. 연결하는 모델 제공업체는 자체 가격으로 청구하고 로컬 모델은 하드웨어 외에 비용이 없습니다."
          },
          {
            "q": "계정이나 인터넷 없이 쓸 수 있나요?",
            "a": "계정은 없습니다. README에 따르면 데스크톱에서는 내장 llama.cpp가 키나 인터넷 없이 GGUF 모델을 실행하고 Android는 Ollama나 네트워크의 서버에 연결합니다."
          },
          {
            "q": "콘텐츠를 필터링하나요?",
            "a": "문서에 따르면 Pure Mode는 끔, 낮음, 표준, 엄격의 네 단계이며 기본값인 표준은 NSFW와 잔혹한 폭력을 차단합니다. 사이트의 페이지 데이터에는 \"No filters\"도 있으므로 설정을 직접 확인하십시오."
          },
          {
            "q": "누가 쓸 수 있나요?",
            "a": "약관에 따르면 사용자는 만 18세 이상이고 약관을 체결할 법적 능력이 있어야 하며, 개인정보 처리방침에 따르면 앱은 만 18세 미만 아동을 대상으로 하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LettuceAI는 기억, 그룹 채팅, 로어북을 갖추고 로컬 모델이나 내 키를 고를 수 있는 무료 오픈소스 롤플레이 앱입니다. 내 기기에서 긴 이야기를 원하는 성인에게 맞으며, 시작 전에 Pure Mode와 분석 설정을 원하는 대로 정하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LettuceAI 사이트](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[개인정보 처리방침](https://www.lettuceai.app/privacy)",
          "[이용 약관](https://www.lettuceai.app/terms)",
          "[Discovery 문서](https://www.lettuceai.app/docs/discovery)",
          "[설치 문서](https://www.lettuceai.app/docs/installation)",
          "[보안 문서](https://www.lettuceai.app/docs/security)",
          "[3.0.2 릴리스](https://github.com/LettuceAI/app/releases/tag/v3.0.2)와 [3.0 안내](https://github.com/LettuceAI/app/releases/tag/v3.0.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Agnai](/ko/power-local-llm/agnai-review) — 오픈소스 롤플레이 프런트엔드.",
          "[RisuAI](/ko/power-local-llm/risuai-review) — 모바일 친화적인 롤플레이 프런트엔드.",
          "[SillyTavern](/ko/local-llms/sillytavern-review) — 로어북이 있는 롤플레이·캐릭터 채팅.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  }
}
