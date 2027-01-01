// Voxta Review: Local AI Needs an NVIDIA GPU and a Paid Plan
// Slug: voxta-review
// Companion to: sillytavern-review, open-llm-vtuber-review, risuai-review
// Sources (all read 2026-12-25, no hands-on testing): voxta.ai (home, privacy policy updated 2026-09-28, terms updated 2026-12-15),
// doc.voxta.ai (what-is-voxta, install, hardware, FAQ, Content Hub ratings and safety) and the maker's Telegram channel t.me/s/voxta_ai
// (release posts v1.12.0 2026-10-14, v1.13.1 2026-11-20, v1.13.2 2026-11-25). robots.txt of voxta.ai and doc.voxta.ai allows crawling;
// api.voxta.ai disallows all crawling and its data is NOT used here. Prices are vendor-billed USD plans: non-EN blocks keep USD with the fallback note.
// HQ: Voxta LLC, Sheridan, Wyoming (privacy policy and terms). No impressum exists (US company).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://voxta.ai",
    "nugget": {
      "angle": "voice characters that also work on your files",
      "fact": "The maker's home page says Voxta characters talk by voice and can read, write and edit files in a workspace, search the web and use MCP tools.",
      "sourceUrl": "https://voxta.ai/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Creative & Roleplay",
    "title": "Voxta Review: Voice Characters That Also Work on Your Files",
    "seoTitle": "Voxta Review: A Voice Companion That Works on Your Files",
    "intro": "Voxta is a Windows and Linux app from [Voxta LLC](https://voxta.ai) that runs AI characters with voice, memory and tools, on your own PC or on Voxta Cloud. This review draws on the Voxta website, documentation, privacy policy, terms and the maker's release posts (version 1.13.2, announced on 25 November 2026).",
    "metaDescription": "Voxta review: AI characters you talk to that can also work on your files, per the maker. Free Lite plan, local AI options, setup and hardware.",
    "twitterDescription": "Voxta review: AI characters you talk to that can also work on your files, per the maker. Free Lite plan, local AI options, setup and hardware.",
    "audience": "People who want a voice-first AI character app on their own PC and need to know what runs locally, what it costs and what the maker's documents say about data and content.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Voxta review",
    "targetKeywords": [
      "voxta review",
      "voxta ai companion",
      "voxta local ai",
      "voxta lite free",
      "voxta nvidia gpu",
      "voxta vs sillytavern"
    ],
    "leadAnswerBlock": "**Voxta's AI characters do more than chat: per the maker, they talk with you by voice and can also read and edit files in a workspace, search the web and use MCP tools.** **Voxta (version 1.13.2) is a Windows and Linux app from Voxta LLC; the free Lite plan runs on Voxta Cloud, and local AI needs a paid plan and a GPU, with NVIDIA the smooth path per the docs.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Voxta run entirely on my own PC?",
        "answer": "Yes on a paid plan, per the maker: Voxta Full includes local AI, and the docs add that a fully local setup needs an NVIDIA graphics card, or an AMD one through the separate KoboldCpp program. The free Lite plan runs on Voxta Cloud only.",
        "bullets": [
          "What stands out: per the maker, a character you talk to can also read and edit files in a workspace.",
          "Local runners named in the docs: ExLlamaV3 and llama.cpp, for NVIDIA cards.",
          "The docs call 12 GB of video memory the comfortable start for a fully local setup.",
          "Windows 10 or 11 gets the full desktop app; there is no macOS or iOS version.",
          "Paid plans start at $6 a month; the free Lite plan gives 650 cloud credits a month."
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
        "label": "Before You Install Voxta",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Voxta?",
        "anchor": "what-is-voxta"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Voxta",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features",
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
            "text": "Voxta is a Windows and Linux app that runs AI characters with voice, memory and tools, either on your own hardware or on Voxta Cloud."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, pick a language model, a voice and a speech-to-text service, and talk with a character; the free plan uses the maker's cloud, and paid plans add local models."
          }
        ],
        "items": [
          "Maintenance: Version 1.13.2 was announced on Voxta's Telegram channel on 25 November 2026, after 1.13.1 on 20 November and 1.12.0 on 14 October.",
          "Local AI: a paid plan and a GPU, ideally NVIDIA; the free Lite plan uses Voxta Cloud.",
          "Platforms: Windows 10 and 11, Linux, and an Android app for subscribers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the Voxta website, documentation, privacy policy, terms and release posts, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Voxta."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Voxta",
        "content": [
          "**Voxta's free plan does not run AI on your PC, and its community hub includes adult-rated material, so check both before you download.**"
        ],
        "items": [
          "Free plan: the free Lite plan runs on [Voxta Cloud](https://voxta.ai) only, and local AI belongs to Voxta Full, which comes with the paid plans.",
          "Known limit: the [hardware guide](https://doc.voxta.ai/docs/server/hardware) says a fully local setup needs a GPU, with NVIDIA the smooth path, 12 GB of video memory the comfortable start and AMD only through KoboldCpp with ROCm.",
          "Be careful: the [Content Hub rules](https://doc.voxta.ai/docs/hub/ratings) rate community characters up to an explicit level that needs an 18+ confirmation, and the docs list voice services that can clone a voice from a short sample, so use only voices you have the right to use.",
          "Read the [terms](https://voxta.ai/terms): they set mandatory arbitration in Wyoming and cap liability at the greater of $500 or your spending in the last 24 months. The licence is for personal use: enterprise deployments, kiosks and resale need a separate commercial licence.",
          "Alternatives: [SillyTavern](/local-llms/sillytavern-review), [Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review) or [RisuAI](/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "What Is Voxta?",
        "content": [
          "**Voxta is an AI orchestration platform for voice and text chat with AI characters.** Per its documentation, you write a character, choose the language model, the voice and the speech recognition, and Voxta runs the conversation; the same characters work with local models or with Voxta Cloud.",
          "The maker is Voxta LLC of Sheridan, Wyoming, according to its [privacy policy](https://voxta.ai/privacy). The home page describes three uses: talking with a character, giving it a workspace of files and tools, and playing out stories, plus game integrations such as Minecraft, Elite Dangerous and Cyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Voxta downloads from the Voxta portal after a sign-in; Windows gets the full app, and the free Lite build needs no card.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Download from the portal](https://portal.voxta.ai/downloads/voxta-server): desktop app or free Lite"
          },
          {
            "Option": "Linux",
            "How to get it": "Desktop app (.deb or .tar.gz) or browser-based server"
          },
          {
            "Option": "Android",
            "How to get it": "APK from the portal, for subscribers only"
          },
          {
            "Option": "macOS and iOS",
            "How to get it": "No version available yet"
          },
          {
            "Option": "Website",
            "How to get it": "[voxta.ai](https://voxta.ai)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "Option": "Terms",
            "How to get it": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "Option": "Source code",
            "How to get it": "Proprietary per the terms; only SDKs are public"
          }
        ],
        "note": "Version reviewed: 1.13.2, announced on 25 November 2026 on Voxta's [Telegram channel](https://t.me/s/voxta_ai), the latest update found. Sign-in uses Google, Patreon or Discord, and the docs say Windows SmartScreen may flag the installer on first download."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Voxta",
        "content": [
          "**These steps follow the Voxta install and first-conversation docs.**"
        ],
        "numberedItems": [
          "Sign in at [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) and download the edition for your system: Lite is free, the full app needs a subscription.",
          "Run the installer. The docs say Windows SmartScreen may flag it on first download and give More info, then Run anyway; do that only for a file from the portal.",
          "Launch Voxta, confirm you are an adult, accept the terms and create a profile with a password; encryption is optional.",
          "In the setup wizard choose Use Voxta Cloud, or Set up manually and pick local modules for text, voice and transcription.",
          "Wait for the modules to install; for a local language model, download it now or on first use.",
          "Open Chat, then Characters, pick or create a character and press Start Chat; type or speak."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Voxta Cloud needs only a modest PC, while a fully local setup needs an NVIDIA graphics card.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Cloud use",
            "What the sources say": "PC from the last ~5 years, 8 GB RAM, no GPU, internet"
          },
          {
            "Item": "Local use",
            "What the sources say": "GPU for the language model; NVIDIA is the smooth path"
          },
          {
            "Item": "Video memory",
            "What the sources say": "8 GB small models / 12 GB comfortable / 24 GB for 30B+"
          },
          {
            "Item": "AMD cards",
            "What the sources say": "Possible via external KoboldCpp with ROCm"
          },
          {
            "Item": "Operating system",
            "What the sources say": "Windows 10/11, Linux x64 or arm64, Android 8+"
          },
          {
            "Item": "Account",
            "What the sources say": "Portal sign-in with Google, Patreon or Discord"
          }
        ],
        "note": "The video-memory tiers are the docs' rough guide; quantization and context length change them."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Task",
          "Option in the docs",
          "Where it runs"
        ],
        "rows": [
          {
            "Task": "Language model",
            "Option in the docs": "llama.cpp or ExLlamaV3",
            "Where it runs": "Your NVIDIA GPU"
          },
          {
            "Task": "Language model",
            "Option in the docs": "KoboldCpp with ROCm",
            "Where it runs": "Your AMD GPU"
          },
          {
            "Task": "Voice",
            "Option in the docs": "Coqui XTTS or Kokoro",
            "Where it runs": "Your PC"
          },
          {
            "Task": "Transcription",
            "Option in the docs": "Vosk or WhisperLive",
            "Where it runs": "Your PC"
          },
          {
            "Task": "All three",
            "Option in the docs": "Voxta Cloud",
            "Where it runs": "Maker's servers"
          }
        ],
        "note": "Local modules belong to the full app; Voxta Lite has none."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Pricing",
        "content": [
          "**Voxta Lite is free and cloud-only; the five paid plans add Voxta Full with local AI and a monthly credit allowance.**"
        ],
        "columns": [
          "Plan",
          "Price (USD, monthly)",
          "Cloud credits"
        ],
        "rows": [
          {
            "Plan": "Lite",
            "Price (USD, monthly)": "$0",
            "Cloud credits": "650 a month, 850 to start"
          },
          {
            "Plan": "User",
            "Price (USD, monthly)": "$6",
            "Cloud credits": "2,750 a month"
          },
          {
            "Plan": "Companion",
            "Price (USD, monthly)": "$12",
            "Cloud credits": "7,500 a month"
          },
          {
            "Plan": "Ultimate",
            "Price (USD, monthly)": "$24",
            "Cloud credits": "20,000 a month"
          },
          {
            "Plan": "Elite",
            "Price (USD, monthly)": "$48",
            "Cloud credits": "45,000 a month"
          },
          {
            "Plan": "Supreme",
            "Price (USD, monthly)": "$99",
            "Cloud credits": "110,000 a month"
          }
        ],
        "note": "USD prices as listed on voxta.ai on 25 December 2026. Subscription credits roll over for up to two months, free credits reset monthly, updates need an active subscription, and after cancelling you keep the version you downloaded."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These features are listed on the Voxta website or in its documentation.**"
        ],
        "items": [
          "**Voice chat.** Voice in and out with interruption mid-sentence, long-term memory across conversations and vision on request, per the home page.",
          "**Work mode.** Characters can read and edit files in a workspace, run Claude Code or OpenAI Codex, search the web and call MCP tools.",
          "**Stories.** Scenarios, places and a stage editor for visual-novel style play, with voices and generated images.",
          "**Models and voices.** Local runners ExLlamaV3 and llama.cpp, KoboldCpp for AMD, cloud providers, and voice services such as ElevenLabs, Fish Audio or local engines.",
          "**Games and extensions.** Integrations for Minecraft, Elite Dangerous, Discord and Cyberpunk 2077, plus a C# SDK and Python modules."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Talk by voice.** Speak with a character and cut in mid-sentence when you want to steer the conversation.",
          "**Work on files.** Give a character a workspace and ask it to read a document and edit it, per the home page.",
          "**Play a story.** Write a scenario with places and characters and play it like a visual novel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing into a folder with spaces.** The [troubleshooting page](https://doc.voxta.ai/docs/server/troubleshooting) says Voxta fails to start from such a path.",
          "**Choosing a model larger than your video memory.** It spills into system RAM and replies slow down; pick a smaller or more compressed model.",
          "**Copying the Data folder to another PC.** Stored API keys are tied to the original machine, so plan to enter them again.",
          "**Running low on disk space.** The docs note that local language and voice models can each take tens of gigabytes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Voxta's privacy policy says the software is local-first: by default, voice prompts, conversations and AI workflows are processed on your hardware, and the maker does not transmit or monitor local interactions.** The home page adds that with local models your conversations never leave your machine.",
          "Voxta Cloud is different: the policy says its services run on Microsoft Azure in the United States and Germany, that it stores sign-in identifiers, usage records and billing data but not prompts or responses, and it lists subprocessors including Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter and RunPod. Third-party APIs you connect follow their own policies, and server telemetry is opt-in."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are Voxta's statements, not audit results. The policy was last updated on 28 September 2026."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows users with an NVIDIA card (about 12 GB of video memory)** who want a voice-first character app with local models and accept a monthly plan.",
          "**People without a strong GPU** who are fine with a cloud backend and credits and want to start on the free Lite plan.",
          "**Tinkerers** who want game integrations, scripting and a C# SDK around the same characters."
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
            "App": "[SillyTavern](/local-llms/sillytavern-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free / AGPL 3.0",
            "Key difference": "Open-source roleplay frontend with lorebooks; needs a separate model backend"
          },
          {
            "App": "[Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted voice companion with a Live2D avatar; each part can be local or cloud"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Web, Mac, Windows, Linux",
            "Price / license": "Free / GPL 3.0",
            "Key difference": "Mobile-friendly roleplay frontend that connects to model backends"
          }
        ],
        "note": "Compare current price, license and platforms on each app's own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What happens to my copy if I cancel a paid plan?",
            "a": "Per the home page, you keep the Voxta Full version you downloaded and your credits, but new versions and new monthly credits need an active subscription."
          },
          {
            "q": "Does Voxta run on a Mac or an iPhone?",
            "a": "No. The home page lists macOS and iOS as not available yet; Linux works with a few Windows-only features, such as screen capture, missing."
          },
          {
            "q": "Can I use my own language model with Voxta?",
            "a": "Per the docs, Voxta connects local runners such as llama.cpp and ExLlamaV3 and cloud providers such as OpenAI and Anthropic through modules, and you can switch per character."
          },
          {
            "q": "Where can I ask for help?",
            "a": "Voxta lists a [Discord server](https://discord.gg/voxta), a Patreon page, its docs and [info@voxta.ai](mailto:info@voxta.ai) as contacts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Voxta is an actively updated, voice-first character app with a broad set of integrations, and it is clear about its split: the free plan uses the maker's cloud, while local AI comes with a paid plan and, in practice, an NVIDIA graphics card. Against that, the software is proprietary, the community hub includes adult-rated material, and there is no Mac or iPhone version. It suits Windows users who want character chat with voice on their own GPU or are happy to use the maker's cloud; anyone who needs an open-source or Mac-based tool should look at the alternatives above."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Voxta website](https://voxta.ai) — product description, plans and FAQ, read 25 December 2026.",
          "[Voxta privacy policy](https://voxta.ai/privacy) — last updated 28 September 2026; company, data handling and subprocessors.",
          "[Voxta terms](https://voxta.ai/terms) — last updated 15 December 2026; licence, billing and arbitration.",
          "[Voxta documentation](https://doc.voxta.ai) — install, hardware and FAQ pages and the Content Hub ratings and safety pages.",
          "[Voxta Telegram channel](https://t.me/s/voxta_ai) — release posts for versions 1.12.0, 1.13.1 and 1.13.2.",
          "[Voxta documentation: install, first conversation and troubleshooting](https://doc.voxta.ai/docs/server/get-started/install) — read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[SillyTavern Review](/local-llms/sillytavern-review) — an open-source frontend for character chat and roleplay.",
          "[Open-LLM-VTuber Review](/power-local-llm/open-llm-vtuber-review) — a self-hosted voice companion with a Live2D avatar.",
          "[RisuAI Review](/power-local-llm/risuai-review) — a mobile-friendly roleplay frontend.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Voxta Review: Voice Characters That Also Work on Your Files",
      "description": "Voxta review: AI characters you talk to that can also work on your files, per the maker. Free Lite plan, local AI options, setup and hardware.",
      "url": "https://www.promptquorum.com/power-local-llm/voxta-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a voice-first AI character app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Voxta"
        },
        {
          "@type": "Thing",
          "name": "AI companion"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        },
        {
          "@type": "Thing",
          "name": "Voxta LLC"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/voxta-review"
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
          "name": "Voxta Review",
          "item": "https://www.promptquorum.com/power-local-llm/voxta-review"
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
    "title": "Voxta-Rezension: Sprach-Charaktere, die mit Dateien arbeiten",
    "seoTitle": "Voxta Rezension: Sprach-Begleiter für Ihre Dateien",
    "intro": "Voxta ist eine Windows- und Linux-App von [Voxta LLC](https://voxta.ai), die KI-Charaktere mit Stimme, Gedächtnis und Werkzeugen auf Ihrem eigenen PC oder in der Voxta Cloud betreibt. Diese Rezension stützt sich auf die Voxta-Website, die Dokumentation, die Datenschutzerklärung, die Nutzungsbedingungen und die Versionsmeldungen des Herstellers (Version 1.13.2, am 25. November 2026 angekündigt).",
    "metaDescription": "Voxta Rezension: KI-Charaktere zum Sprechen, die laut Hersteller auch an Dateien arbeiten. Gratis-Lite-Plan, lokale KI, Einrichtung und Hardware.",
    "twitterDescription": "Voxta Rezension: KI-Charaktere zum Sprechen, die laut Hersteller auch an Dateien arbeiten. Gratis-Lite-Plan, lokale KI, Einrichtung und Hardware.",
    "audience": "Menschen, die eine sprachgesteuerte KI-Charakter-App auf dem eigenen PC wollen und wissen müssen, was lokal läuft, was es kostet und was die Unterlagen des Herstellers zu Daten und Inhalten sagen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Voxta Rezension",
    "targetKeywords": [
      "voxta rezension",
      "voxta ki begleiter",
      "voxta lokale ki",
      "voxta lite kostenlos",
      "voxta nvidia gpu",
      "voxta vs sillytavern"
    ],
    "leadAnswerBlock": "**Voxtas KI-Charaktere können mehr als chatten: Laut Hersteller sprechen Sie mit ihnen, und sie können in einem Arbeitsbereich Dateien lesen und bearbeiten, im Web suchen und MCP-Tools nutzen.** **Voxta (Version 1.13.2) ist eine Windows- und Linux-App von Voxta LLC; der kostenlose Lite-Plan läuft in der Voxta Cloud, lokale KI braucht einen Bezahlplan und eine GPU, laut Doku am reibungslosesten von NVIDIA.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Voxta komplett auf meinem eigenen PC laufen?",
        "answer": "Laut Hersteller ja, mit einem Bezahlplan: Voxta Full enthält lokale KI, und die Doku ergänzt, dass ein rein lokaler Aufbau eine NVIDIA-Grafikkarte braucht oder eine AMD-Karte über das separate Programm KoboldCpp. Der kostenlose Lite-Plan läuft nur in der Voxta Cloud.",
        "bullets": [
          "Besonderheit: Laut Hersteller kann ein Charakter, mit dem Sie sprechen, auch Dateien im Arbeitsbereich lesen und bearbeiten.",
          "Lokale Laufzeiten laut Doku: ExLlamaV3 und llama.cpp für NVIDIA-Karten.",
          "Die Doku nennt 12 GB Grafikspeicher als komfortablen Einstieg für einen rein lokalen Aufbau.",
          "Windows 10 oder 11 erhält die vollständige Desktop-App; für macOS oder iOS gibt es keine Version.",
          "Bezahlpläne beginnen bei $6 im Monat; der kostenlose Lite-Plan gibt 650 Cloud-Credits im Monat."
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
        "label": "Bevor Sie Voxta installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Voxta?",
        "anchor": "what-is-voxta"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voxta einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Funktionen",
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
            "text": "Voxta ist eine Windows- und Linux-App, die KI-Charaktere mit Stimme, Gedächtnis und Werkzeugen entweder auf Ihrer eigenen Hardware oder in der Voxta Cloud ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, wählen ein Sprachmodell, eine Stimme und einen Spracherkennungsdienst und sprechen mit einem Charakter; der kostenlose Plan nutzt die Cloud des Herstellers, Bezahlpläne ergänzen lokale Modelle."
          }
        ],
        "items": [
          "Version 1.13.2 wurde am 25. November 2026 im Telegram-Kanal von Voxta angekündigt, nach 1.13.1 am 20. November und 1.12.0 am 14. Oktober.",
          "Lokale KI: Bezahlplan und GPU, am besten NVIDIA; der kostenlose Lite-Plan nutzt die Voxta Cloud.",
          "Plattformen: Windows 10 und 11, Linux und eine Android-App für Abonnenten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Voxta-Website, die Dokumentation, die Datenschutzerklärung, die Nutzungsbedingungen und die Versionsmeldungen, gelesen am 25. Dezember 2026. PromptQuorum hat Voxta weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Voxta installieren",
        "content": [
          "**Der kostenlose Plan von Voxta führt keine KI auf Ihrem PC aus, und der Community-Hub enthält Material für Erwachsene; prüfen Sie beides vor dem Download.**"
        ],
        "items": [
          "Gratis-Plan: Der kostenlose Lite-Plan läuft nur in der [Voxta Cloud](https://voxta.ai); lokale KI gehört zu Voxta Full, das in den Bezahlplänen enthalten ist.",
          "Bekannte Grenze: Laut [Hardware-Anleitung](https://doc.voxta.ai/docs/server/hardware) braucht ein rein lokaler Aufbau eine GPU; NVIDIA ist der reibungslose Weg, 12 GB Grafikspeicher der komfortable Einstieg, AMD geht nur über KoboldCpp mit ROCm.",
          "Vorsicht: Die [Regeln des Content Hubs](https://doc.voxta.ai/docs/hub/ratings) stufen Community-Charaktere bis zu einer expliziten Stufe ein, für die eine Bestätigung ab 18 Jahren nötig ist; außerdem nennt die Doku Sprachdienste, die eine Stimme aus einer kurzen Probe klonen können – verwenden Sie nur Stimmen, zu deren Nutzung Sie berechtigt sind.",
          "Lesen Sie die [Nutzungsbedingungen](https://voxta.ai/terms): Sie sehen ein verbindliches Schiedsverfahren in Wyoming vor und begrenzen die Haftung auf den höheren Betrag aus $500 oder Ihren Ausgaben der letzten 24 Monate. Die Lizenz gilt für die private Nutzung: Unternehmenseinsatz, Kioske und Weiterverkauf brauchen eine separate kommerzielle Lizenz.",
          "Alternativen: [SillyTavern](/de/local-llms/sillytavern-review), [Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review) oder [RisuAI](/de/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "Was ist Voxta?",
        "content": [
          "**Voxta ist eine KI-Orchestrierungsplattform für Sprach- und Textchats mit KI-Charakteren.** Laut Dokumentation schreiben Sie einen Charakter, wählen Sprachmodell, Stimme und Spracherkennung, und Voxta steuert das Gespräch; dieselben Charaktere funktionieren mit lokalen Modellen oder mit der Voxta Cloud.",
          "Hersteller ist laut [Datenschutzerklärung](https://voxta.ai/privacy) die Voxta LLC in Sheridan, Wyoming. Die Startseite nennt drei Einsatzarten: mit einem Charakter sprechen, ihm einen Arbeitsbereich mit Dateien und Werkzeugen geben und Geschichten durchspielen, dazu Spielanbindungen wie Minecraft, Elite Dangerous und Cyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Voxta wird nach einer Anmeldung im Voxta-Portal heruntergeladen; Windows erhält die vollständige App, und die kostenlose Lite-Version braucht keine Karte.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Bezug": "[Download im Portal](https://portal.voxta.ai/downloads/voxta-server): Desktop-App oder kostenlose Lite-Version"
          },
          {
            "Option": "Linux",
            "Bezug": "Desktop-App (.deb oder .tar.gz) oder Server im Browser"
          },
          {
            "Option": "Android",
            "Bezug": "APK aus dem Portal, nur für Abonnenten"
          },
          {
            "Option": "macOS und iOS",
            "Bezug": "Noch keine Version verfügbar"
          },
          {
            "Option": "Website",
            "Bezug": "[voxta.ai](https://voxta.ai)"
          },
          {
            "Option": "Dokumentation",
            "Bezug": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "Bezug": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "Laut Bedingungen proprietär; nur SDKs sind öffentlich"
          }
        ],
        "note": "Geprüfte Version: 1.13.2, am 25. November 2026 im [Telegram-Kanal](https://t.me/s/voxta_ai) von Voxta angekündigt, das jüngste gefundene Update. Die Anmeldung läuft über Google, Patreon oder Discord, und laut Doku kann Windows SmartScreen den Installer beim ersten Download markieren."
      },
      "setup": {
        "id": "setup",
        "title": "Voxta einrichten",
        "content": [
          "**Die Schritte folgen der Installations- und Erste-Schritte-Doku von Voxta.**"
        ],
        "numberedItems": [
          "Bei [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) anmelden und die passende Ausgabe laden: Lite ist kostenlos, die Vollversion braucht ein Abo.",
          "Installer starten. Laut Doku kann Windows SmartScreen beim ersten Download warnen und nennt dafür „Weitere Informationen“, dann „Trotzdem ausführen“; nur bei einer Datei aus dem Portal.",
          "Voxta starten, Volljährigkeit bestätigen, Bedingungen akzeptieren und ein Profil mit Passwort anlegen; Verschlüsselung ist optional.",
          "Im Einrichtungsassistenten „Use Voxta Cloud“ wählen oder „Set up manually“ und lokale Module für Text, Stimme und Transkription bestimmen.",
          "Die Installation der Module abwarten; ein lokales Sprachmodell jetzt oder beim ersten Gebrauch laden.",
          "Chat und dann Characters öffnen, einen Charakter wählen oder anlegen, Start Chat drücken; tippen oder sprechen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Voxta Cloud braucht nur einen bescheidenen PC, ein rein lokaler Aufbau dagegen eine NVIDIA-Grafikkarte.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Cloud-Nutzung",
            "Angaben der Quellen": "PC der letzten ~5 Jahre, 8 GB RAM, keine GPU, Internet"
          },
          {
            "Punkt": "Lokale Nutzung",
            "Angaben der Quellen": "GPU für das Sprachmodell; NVIDIA ist der glatte Weg"
          },
          {
            "Punkt": "Grafikspeicher",
            "Angaben der Quellen": "8 GB kleine Modelle / 12 GB komfortabel / 24 GB für 30B+"
          },
          {
            "Punkt": "AMD-Karten",
            "Angaben der Quellen": "Möglich über externes KoboldCpp mit ROCm"
          },
          {
            "Punkt": "Betriebssystem",
            "Angaben der Quellen": "Windows 10/11, Linux x64 oder arm64, Android 8+"
          },
          {
            "Punkt": "Konto",
            "Angaben der Quellen": "Portal-Anmeldung mit Google, Patreon oder Discord"
          }
        ],
        "note": "Die Stufen für den Grafikspeicher sind eine grobe Orientierung der Doku; Quantisierung und Kontextlänge verändern sie."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Aufgabe",
          "Option laut Doku",
          "Läuft auf"
        ],
        "rows": [
          {
            "Aufgabe": "Sprachmodell",
            "Option laut Doku": "llama.cpp oder ExLlamaV3",
            "Läuft auf": "NVIDIA-GPU"
          },
          {
            "Aufgabe": "Sprachmodell",
            "Option laut Doku": "KoboldCpp mit ROCm",
            "Läuft auf": "AMD-GPU"
          },
          {
            "Aufgabe": "Stimme",
            "Option laut Doku": "Coqui XTTS oder Kokoro",
            "Läuft auf": "Eigener PC"
          },
          {
            "Aufgabe": "Transkription",
            "Option laut Doku": "Vosk oder WhisperLive",
            "Läuft auf": "Eigener PC"
          },
          {
            "Aufgabe": "Alle drei",
            "Option laut Doku": "Voxta Cloud",
            "Läuft auf": "Server des Herstellers"
          }
        ],
        "note": "Lokale Module gehören zur Vollversion; Voxta Lite enthält keine."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preise",
        "content": [
          "**Voxta Lite ist kostenlos und nur für die Cloud; die fünf Bezahlpläne ergänzen Voxta Full mit lokaler KI und ein monatliches Credit-Kontingent.**"
        ],
        "columns": [
          "Plan",
          "Preis (USD, monatlich)",
          "Cloud-Credits"
        ],
        "rows": [
          {
            "Plan": "Lite",
            "Preis (USD, monatlich)": "$0",
            "Cloud-Credits": "650 im Monat, 850 zum Start"
          },
          {
            "Plan": "User",
            "Preis (USD, monatlich)": "$6",
            "Cloud-Credits": "2.750 im Monat"
          },
          {
            "Plan": "Companion",
            "Preis (USD, monatlich)": "$12",
            "Cloud-Credits": "7.500 im Monat"
          },
          {
            "Plan": "Ultimate",
            "Preis (USD, monatlich)": "$24",
            "Cloud-Credits": "20.000 im Monat"
          },
          {
            "Plan": "Elite",
            "Preis (USD, monatlich)": "$48",
            "Cloud-Credits": "45.000 im Monat"
          },
          {
            "Plan": "Supreme",
            "Preis (USD, monatlich)": "$99",
            "Cloud-Credits": "110.000 im Monat"
          }
        ],
        "note": "Preise in US-Dollar; die Preise in Deutschland können abweichen. Stand der Angaben auf voxta.ai: 25. Dezember 2026. Credits aus Abonnements verfallen erst nach bis zu zwei Monaten, kostenlose Credits werden monatlich zurückgesetzt, Updates setzen ein aktives Abonnement voraus, und nach der Kündigung behalten Sie die heruntergeladene Version."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen nennen die Voxta-Website oder die Dokumentation.**"
        ],
        "items": [
          "**Sprachchat.** Sprache ein und aus mit Unterbrechung mitten im Satz, Langzeitgedächtnis über Gespräche hinweg und Bildverständnis auf Anfrage, laut Startseite.",
          "**Arbeitsmodus.** Charaktere können Dateien in einem Arbeitsbereich lesen und bearbeiten, Claude Code oder OpenAI Codex starten, im Web suchen und MCP-Werkzeuge aufrufen.",
          "**Geschichten.** Szenarien, Orte und ein Bühneneditor für Visual-Novel-artiges Spiel mit Stimmen und erzeugten Bildern.",
          "**Modelle und Stimmen.** Lokale Laufzeiten ExLlamaV3 und llama.cpp, KoboldCpp für AMD, Cloud-Anbieter sowie Sprachdienste wie ElevenLabs, Fish Audio oder lokale Engines.",
          "**Spiele und Erweiterungen.** Anbindungen für Minecraft, Elite Dangerous, Discord und Cyberpunk 2077 sowie ein C#-SDK und Python-Module."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Per Stimme reden.** Mit einem Charakter sprechen und mitten im Satz unterbrechen, um das Gespräch zu lenken.",
          "**Mit Dateien arbeiten.** Laut Startseite einem Charakter einen Arbeitsbereich geben und ein Dokument lesen und ändern lassen.",
          "**Eine Geschichte spielen.** Ein Szenario mit Orten und Figuren anlegen und wie eine Visual Novel spielen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Installation in einen Ordner mit Leerzeichen.** Laut [Fehlerbehebung](https://doc.voxta.ai/docs/server/troubleshooting) startet Voxta aus einem solchen Pfad nicht.",
          "**Ein Modell, das größer ist als der Grafikspeicher.** Es weicht in den Arbeitsspeicher aus und Antworten werden langsam; ein kleineres oder stärker komprimiertes Modell wählen.",
          "**Den Data-Ordner auf einen anderen PC kopieren.** Gespeicherte API-Schlüssel sind an den ursprünglichen Rechner gebunden und müssen neu eingegeben werden.",
          "**Zu wenig Speicherplatz.** Laut Doku können lokale Sprach- und Stimmmodelle jeweils Dutzende Gigabyte belegen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung ist Voxta Local-First: Standardmäßig werden Sprachbefehle, Gespräche und KI-Abläufe auf Ihrer Hardware verarbeitet, und der Hersteller überträgt oder überwacht lokale Interaktionen nicht.** Die Startseite ergänzt, dass Ihre Gespräche mit lokalen Modellen Ihren Rechner nie verlassen.",
          "Die Voxta Cloud ist anders: Laut Erklärung laufen ihre Dienste auf Microsoft Azure in den USA und in Deutschland, sie speichert Anmeldekennungen, Nutzungsdaten und Abrechnungsdaten, aber keine Prompts oder Antworten, und sie nennt Unterauftragsverarbeiter wie Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter und RunPod. Für angebundene Drittanbieter-APIs gelten deren eigene Richtlinien, und die Telemetrie des Servers ist freiwillig."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen von Voxta, keine Prüfergebnisse. Die Erklärung wurde zuletzt am 28. September 2026 aktualisiert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Windows-Nutzer mit NVIDIA-Karte (etwa 12 GB Grafikspeicher)**, die eine sprachgesteuerte Charakter-App mit lokalen Modellen wollen und einen Monatsplan akzeptieren.",
          "**Menschen ohne starke GPU**, die mit Cloud-Backend und Credits leben können und mit dem kostenlosen Lite-Plan starten möchten.",
          "**Tüftler**, die Spielanbindungen, Skripte und ein C#-SDK rund um dieselben Charaktere wollen."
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
          "Kernunterschied"
        ],
        "rows": [
          {
            "App": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL 3.0",
            "Kernunterschied": "Quelloffene Rollenspiel-Oberfläche mit Lorebooks; braucht ein separates Modell-Backend"
          },
          {
            "App": "[Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Kernunterschied": "Selbst gehosteter Sprachbegleiter mit Live2D-Avatar; jeder Teil kann lokal oder Cloud sein"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Web, Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL 3.0",
            "Kernunterschied": "Mobilfreundliche Rollenspiel-Oberfläche, die sich mit Modell-Backends verbindet"
          }
        ],
        "note": "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite, bevor Sie wählen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was passiert mit meiner Kopie, wenn ich einen Bezahlplan kündige?",
            "a": "Laut Startseite behalten Sie die heruntergeladene Version von Voxta Full und Ihre Credits, doch neue Versionen und neue monatliche Credits setzen ein aktives Abonnement voraus."
          },
          {
            "q": "Läuft Voxta auf dem Mac oder dem iPhone?",
            "a": "Nein. Die Startseite führt macOS und iOS als noch nicht verfügbar; unter Linux funktioniert es, einige Windows-Funktionen wie die Bildschirmaufnahme fehlen."
          },
          {
            "q": "Kann ich mein eigenes Sprachmodell mit Voxta nutzen?",
            "a": "Laut Doku bindet Voxta lokale Laufzeiten wie llama.cpp und ExLlamaV3 sowie Cloud-Anbieter wie OpenAI und Anthropic über Module an, und Sie können pro Charakter wechseln."
          },
          {
            "q": "Wo bekomme ich Hilfe?",
            "a": "Voxta nennt einen [Discord-Server](https://discord.gg/voxta), eine Patreon-Seite, die Doku und [info@voxta.ai](mailto:info@voxta.ai) als Kontakte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Voxta ist eine aktiv aktualisierte, sprachorientierte Charakter-App mit vielen Anbindungen und benennt die Trennung klar: Der kostenlose Plan nutzt die Cloud des Herstellers, lokale KI gibt es mit einem Bezahlplan und in der Praxis einer NVIDIA-Grafikkarte. Dagegen stehen proprietäre Software, Material für Erwachsene im Community-Hub und keine Version für Mac oder iPhone. Geeignet ist Voxta für Windows-Nutzer, die Charakter-Chats mit Stimme auf der eigenen GPU wollen oder die Cloud des Herstellers akzeptieren; wer quelloffene oder Mac-taugliche Software braucht, sollte die obigen Alternativen ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Voxta-Website](https://voxta.ai) — Produktbeschreibung, Pläne und FAQ, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung von Voxta](https://voxta.ai/privacy) — zuletzt aktualisiert am 28. September 2026; Unternehmen, Datenverarbeitung und Unterauftragsverarbeiter.",
          "[Nutzungsbedingungen von Voxta](https://voxta.ai/terms) — zuletzt aktualisiert am 15. Dezember 2026; Lizenz, Abrechnung und Schiedsverfahren.",
          "[Voxta-Dokumentation](https://doc.voxta.ai) — Seiten zu Installation, Hardware und FAQ sowie zu Einstufungen und Sicherheit des Content Hubs.",
          "[Telegram-Kanal von Voxta](https://t.me/s/voxta_ai) — Versionsmeldungen zu 1.12.0, 1.13.1 und 1.13.2.",
          "[Voxta-Dokumentation: Installation, erstes Gespräch und Fehlerbehebung](https://doc.voxta.ai/docs/server/get-started/install) — gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[SillyTavern-Rezension](/de/local-llms/sillytavern-review) — eine quelloffene Oberfläche für Charakter-Chats und Rollenspiele.",
          "[Open-LLM-VTuber-Rezension](/de/power-local-llm/open-llm-vtuber-review) — ein selbst gehosteter Sprachbegleiter mit Live2D-Avatar.",
          "[RisuAI-Rezension](/de/power-local-llm/risuai-review) — eine mobilfreundliche Rollenspiel-Oberfläche.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis sur Voxta : des personnages vocaux qui gèrent vos fichiers",
    "seoTitle": "Voxta avis : la voix qui travaille sur vos fichiers",
    "intro": "Voxta est une application Windows et Linux de [Voxta LLC](https://voxta.ai) qui fait tourner des personnages IA avec voix, mémoire et outils, sur votre PC ou sur Voxta Cloud. Cet avis s’appuie sur le site de Voxta, sa documentation, sa politique de confidentialité, ses conditions d’utilisation et les annonces de version de l’éditeur (version 1.13.2, annoncée le 25 novembre 2026).",
    "metaDescription": "Avis sur Voxta : des personnages IA à qui parler, qui travaillent aussi sur vos fichiers selon l'éditeur. Offre Lite gratuite, IA locale, matériel.",
    "twitterDescription": "Avis sur Voxta : des personnages IA à qui parler, qui travaillent aussi sur vos fichiers selon l'éditeur. Offre Lite gratuite, IA locale, matériel.",
    "audience": "Les personnes qui veulent une application de personnages IA à commande vocale sur leur propre PC et doivent savoir ce qui tourne en local, ce que cela coûte et ce que disent les documents de l’éditeur sur les données et les contenus.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Voxta",
    "targetKeywords": [
      "avis voxta",
      "voxta compagnon ia",
      "voxta ia locale",
      "voxta lite gratuit",
      "voxta gpu nvidia",
      "voxta vs sillytavern"
    ],
    "leadAnswerBlock": "**Les personnages IA de Voxta font plus que discuter : selon l'éditeur, vous leur parlez à la voix et ils peuvent aussi lire et modifier des fichiers dans un espace de travail, chercher sur le web et utiliser des outils MCP.** **Voxta (version 1.13.2) est une application Windows et Linux de Voxta LLC ; l'offre gratuite Lite tourne sur Voxta Cloud, et l'IA locale demande un abonnement et un GPU, NVIDIA étant la voie la plus simple selon la documentation.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Voxta peut-il tourner entièrement sur mon propre PC ?",
        "answer": "Oui avec un abonnement payant, selon l’éditeur : Voxta Full inclut l’IA locale, et la documentation précise qu’une installation entièrement locale exige une carte graphique NVIDIA, ou une carte AMD via le programme séparé KoboldCpp. L’offre gratuite Lite ne tourne que sur Voxta Cloud.",
        "bullets": [
          "Point fort : selon l'éditeur, un personnage avec qui vous parlez peut aussi lire et modifier des fichiers dans un espace de travail.",
          "Moteurs locaux cités dans la documentation : ExLlamaV3 et llama.cpp, pour les cartes NVIDIA.",
          "La documentation parle de 12 Go de mémoire vidéo comme point de départ confortable pour une installation entièrement locale.",
          "Windows 10 ou 11 reçoit l’application de bureau complète ; il n’existe pas de version macOS ou iOS.",
          "Les abonnements payants commencent à $6 par mois ; l’offre gratuite Lite donne 650 crédits cloud par mois."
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
        "label": "Avant d’installer Voxta",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Voxta ?",
        "anchor": "what-is-voxta"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer Voxta",
        "anchor": "setup"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d'utilisation",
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
        "label": "À qui s’adresse-t-il",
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
            "text": "Voxta est une application Windows et Linux qui fait tourner des personnages IA avec voix, mémoire et outils, sur votre matériel ou sur Voxta Cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, choisissez un modèle de langage, une voix et un service de reconnaissance vocale, puis vous parlez à un personnage ; l’offre gratuite utilise le cloud de l’éditeur, les abonnements payants ajoutent les modèles locaux."
          }
        ],
        "items": [
          "La version 1.13.2 a été annoncée sur la chaîne Telegram de Voxta le 25 novembre 2026, après la 1.13.1 le 20 novembre et la 1.12.0 le 14 octobre.",
          "IA locale : un abonnement et un GPU, idéalement NVIDIA ; l'offre gratuite Lite utilise Voxta Cloud.",
          "Plateformes : Windows 10 et 11, Linux et une application Android pour les abonnés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site de Voxta, sa documentation, sa politique de confidentialité, ses conditions d’utilisation et ses annonces de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Voxta."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Voxta",
        "content": [
          "**L’offre gratuite de Voxta ne fait pas tourner l’IA sur votre PC, et son hub communautaire contient du matériel pour adultes : vérifiez les deux avant de télécharger.**"
        ],
        "items": [
          "Offre gratuite : l’offre gratuite Lite ne tourne que sur [Voxta Cloud](https://voxta.ai), et l’IA locale relève de Voxta Full, inclus dans les abonnements payants.",
          "Limite connue : selon le [guide matériel](https://doc.voxta.ai/docs/server/hardware), une installation entièrement locale exige un GPU ; NVIDIA est la voie la plus simple, 12 Go de mémoire vidéo le point de départ confortable, et AMD passe uniquement par KoboldCpp avec ROCm.",
          "Prudence : les [règles du Content Hub](https://doc.voxta.ai/docs/hub/ratings) classent les personnages de la communauté jusqu’à un niveau explicite qui exige une confirmation de majorité, et la documentation cite des services vocaux capables de cloner une voix à partir d’un court échantillon ; n’utilisez que des voix dont vous avez le droit de vous servir.",
          "Lisez les [conditions d’utilisation](https://voxta.ai/terms) : elles prévoient un arbitrage obligatoire dans le Wyoming et plafonnent la responsabilité au plus élevé de $500 ou de vos dépenses des 24 derniers mois. La licence couvre l’usage personnel : les déploiements en entreprise, les bornes et la revente exigent une licence commerciale distincte.",
          "Alternatives : [SillyTavern](/fr/local-llms/sillytavern-review), [Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review) ou [RisuAI](/fr/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "Qu’est-ce que Voxta ?",
        "content": [
          "**Voxta est une plateforme d’orchestration IA pour des conversations vocales et textuelles avec des personnages IA.** Selon sa documentation, vous écrivez un personnage, choisissez le modèle de langage, la voix et la reconnaissance vocale, et Voxta mène la conversation ; les mêmes personnages fonctionnent avec des modèles locaux ou avec Voxta Cloud.",
          "L’éditeur est Voxta LLC, à Sheridan (Wyoming), d’après sa [politique de confidentialité](https://voxta.ai/privacy). La page d’accueil décrit trois usages : parler à un personnage, lui donner un espace de travail avec des fichiers et des outils, et jouer des histoires, ainsi que des intégrations de jeux comme Minecraft, Elite Dangerous et Cyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Voxta se télécharge depuis le portail Voxta après connexion ; Windows reçoit l’application complète, et la version gratuite Lite n’exige aucune carte bancaire.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Téléchargement sur le portail](https://portal.voxta.ai/downloads/voxta-server) : application de bureau ou Lite gratuite"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "Application de bureau (.deb ou .tar.gz) ou serveur dans le navigateur"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "APK du portail, réservé aux abonnés"
          },
          {
            "Option": "macOS et iOS",
            "Comment l’obtenir": "Aucune version disponible pour l’instant"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[voxta.ai](https://voxta.ai)"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "Option": "Conditions",
            "Comment l’obtenir": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Propriétaire selon les conditions ; seuls les SDK sont publics"
          }
        ],
        "note": "Version examinée : 1.13.2, annoncée le 25 novembre 2026 sur la [chaîne Telegram](https://t.me/s/voxta_ai) de Voxta, dernière mise à jour trouvée. La connexion passe par Google, Patreon ou Discord, et selon la documentation Windows SmartScreen peut signaler l’installateur au premier téléchargement."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Voxta",
        "content": [
          "**Ces étapes suivent la documentation d'installation et de première conversation de Voxta.**"
        ],
        "numberedItems": [
          "Connectez-vous sur [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) et téléchargez l'édition adaptée : Lite est gratuite, l'application complète demande un abonnement.",
          "Lancez l'installateur. La documentation indique que Windows SmartScreen peut le signaler et propose « Informations complémentaires » puis « Exécuter quand même » ; faites-le seulement pour un fichier venant du portail.",
          "Ouvrez Voxta, confirmez être majeur, acceptez les conditions et créez un profil avec mot de passe ; le chiffrement est facultatif.",
          "Dans l'assistant, choisissez « Use Voxta Cloud », ou « Set up manually » puis des modules locaux pour le texte, la voix et la transcription.",
          "Attendez l'installation des modules ; téléchargez un modèle de langage local tout de suite ou à la première utilisation.",
          "Ouvrez Chat puis Characters, choisissez ou créez un personnage, cliquez sur Start Chat ; écrivez ou parlez."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Voxta Cloud se contente d’un PC modeste, alors qu’une installation entièrement locale exige une carte graphique NVIDIA.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Usage cloud",
            "Ce que disent les sources": "PC de moins de ~5 ans, 8 Go de RAM, sans GPU, internet"
          },
          {
            "Élément": "Usage local",
            "Ce que disent les sources": "GPU pour le modèle de langage ; NVIDIA est la voie simple"
          },
          {
            "Élément": "Mémoire vidéo",
            "Ce que disent les sources": "8 Go petits modèles / 12 Go confortable / 24 Go pour 30B+"
          },
          {
            "Élément": "Cartes AMD",
            "Ce que disent les sources": "Possible via KoboldCpp externe avec ROCm"
          },
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows 10/11, Linux x64 ou arm64, Android 8+"
          },
          {
            "Élément": "Compte",
            "Ce que disent les sources": "Connexion au portail via Google, Patreon ou Discord"
          }
        ],
        "note": "Les paliers de mémoire vidéo sont un repère approximatif de la documentation ; la quantification et la longueur de contexte les modifient."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Tâche",
          "Option documentée",
          "Où ça tourne"
        ],
        "rows": [
          {
            "Tâche": "Modèle de langage",
            "Option documentée": "llama.cpp ou ExLlamaV3",
            "Où ça tourne": "GPU NVIDIA"
          },
          {
            "Tâche": "Modèle de langage",
            "Option documentée": "KoboldCpp avec ROCm",
            "Où ça tourne": "GPU AMD"
          },
          {
            "Tâche": "Voix",
            "Option documentée": "Coqui XTTS ou Kokoro",
            "Où ça tourne": "Votre PC"
          },
          {
            "Tâche": "Transcription",
            "Option documentée": "Vosk ou WhisperLive",
            "Où ça tourne": "Votre PC"
          },
          {
            "Tâche": "Les trois",
            "Option documentée": "Voxta Cloud",
            "Où ça tourne": "Serveurs de l'éditeur"
          }
        ],
        "note": "Les modules locaux font partie de l'application complète ; Voxta Lite n'en a aucun."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Tarifs",
        "content": [
          "**Voxta Lite est gratuit et réservé au cloud ; les cinq abonnements payants ajoutent Voxta Full avec l’IA locale et une allocation mensuelle de crédits.**"
        ],
        "columns": [
          "Offre",
          "Prix (USD, par mois)",
          "Crédits cloud"
        ],
        "rows": [
          {
            "Offre": "Lite",
            "Prix (USD, par mois)": "$0",
            "Crédits cloud": "650 par mois, 850 au départ"
          },
          {
            "Offre": "User",
            "Prix (USD, par mois)": "$6",
            "Crédits cloud": "2 750 par mois"
          },
          {
            "Offre": "Companion",
            "Prix (USD, par mois)": "$12",
            "Crédits cloud": "7 500 par mois"
          },
          {
            "Offre": "Ultimate",
            "Prix (USD, par mois)": "$24",
            "Crédits cloud": "20 000 par mois"
          },
          {
            "Offre": "Elite",
            "Prix (USD, par mois)": "$48",
            "Crédits cloud": "45 000 par mois"
          },
          {
            "Offre": "Supreme",
            "Prix (USD, par mois)": "$99",
            "Crédits cloud": "110 000 par mois"
          }
        ],
        "note": "Prix en dollars US ; les prix en France peuvent varier. Tarifs affichés sur voxta.ai le 25 décembre 2026. Les crédits d’abonnement sont reportés jusqu’à deux mois, les crédits gratuits sont remis à zéro chaque mois, les mises à jour exigent un abonnement actif, et après résiliation vous gardez la version téléchargée."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Ces fonctions sont annoncées sur le site de Voxta ou dans sa documentation.**"
        ],
        "items": [
          "**Conversation vocale.** Voix en entrée et en sortie avec interruption en pleine phrase, mémoire à long terme entre les conversations et vision à la demande, selon la page d’accueil.",
          "**Mode travail.** Les personnages peuvent lire et modifier des fichiers dans un espace de travail, lancer Claude Code ou OpenAI Codex, chercher sur le web et appeler des outils MCP.",
          "**Histoires.** Scénarios, lieux et éditeur de scène pour un jeu de type roman visuel, avec voix et images générées.",
          "**Modèles et voix.** Moteurs locaux ExLlamaV3 et llama.cpp, KoboldCpp pour AMD, fournisseurs cloud, et services vocaux comme ElevenLabs, Fish Audio ou des moteurs locaux.",
          "**Jeux et extensions.** Intégrations pour Minecraft, Elite Dangerous, Discord et Cyberpunk 2077, plus un SDK C# et des modules Python."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Parler à la voix.** Discutez avec un personnage et coupez-lui la parole pour orienter la conversation.",
          "**Travailler sur des fichiers.** Donnez un espace de travail à un personnage et demandez-lui de lire puis modifier un document, d'après la page d'accueil.",
          "**Jouer une histoire.** Écrivez un scénario avec lieux et personnages et jouez-le comme un roman visuel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer dans un dossier dont le chemin contient des espaces.** La [page de dépannage](https://doc.voxta.ai/docs/server/troubleshooting) indique que Voxta ne démarre pas dans ce cas.",
          "**Choisir un modèle plus grand que la mémoire vidéo.** Il déborde en mémoire vive et les réponses ralentissent ; prenez un modèle plus petit ou plus compressé.",
          "**Copier le dossier Data sur un autre PC.** Les clés API enregistrées sont liées à la machine d'origine : il faudra les saisir à nouveau.",
          "**Manquer d'espace disque.** La documentation signale que chaque modèle local de langage ou de voix peut peser des dizaines de gigaoctets."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité de Voxta affirme que le logiciel est « local d’abord » : par défaut, les commandes vocales, les conversations et les flux de travail IA sont traités sur votre matériel, et l’éditeur ne transmet ni ne surveille les interactions locales.** La page d’accueil ajoute qu’avec des modèles locaux vos conversations ne quittent jamais votre machine.",
          "Voxta Cloud est différent : selon la politique, ses services tournent sur Microsoft Azure aux États-Unis et en Allemagne, elle conserve des identifiants de connexion, des relevés d’usage et des données de facturation mais pas les prompts ni les réponses, et elle cite des sous-traitants dont Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter et RunPod. Les API tierces que vous connectez suivent leurs propres politiques, et la télémétrie du serveur est facultative."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de Voxta, pas des résultats d’audit. La politique a été mise à jour pour la dernière fois le 28 septembre 2026."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les utilisateurs Windows avec une carte NVIDIA (environ 12 Go de mémoire vidéo)** qui veulent une application de personnages à commande vocale avec des modèles locaux et acceptent un abonnement mensuel.",
          "**Les personnes sans GPU puissant** qui s’accommodent d’un backend cloud et de crédits et veulent commencer avec l’offre gratuite Lite.",
          "**Les bricoleurs** qui veulent des intégrations de jeux, des scripts et un SDK C# autour des mêmes personnages."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / AGPL 3.0",
            "Différence clé": "Interface de jeu de rôle open source avec lorebooks ; exige un backend de modèle séparé"
          },
          {
            "Appli": "[Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Compagnon vocal auto-hébergé avec avatar Live2D ; chaque brique peut être locale ou cloud"
          },
          {
            "Appli": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Web, Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL 3.0",
            "Différence clé": "Interface de jeu de rôle adaptée au mobile qui se connecte à des backends de modèles"
          }
        ],
        "note": "Comparez le prix, la licence et les plateformes actuels sur la page de chaque appli avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Que devient ma copie si je résilie un abonnement payant ?",
            "a": "Selon la page d’accueil, vous gardez la version de Voxta Full téléchargée et vos crédits, mais les nouvelles versions et les nouveaux crédits mensuels exigent un abonnement actif."
          },
          {
            "q": "Voxta fonctionne-t-il sur Mac ou sur iPhone ?",
            "a": "Non. La page d’accueil indique macOS et iOS comme pas encore disponibles ; sous Linux cela fonctionne, mais quelques fonctions propres à Windows, comme la capture d’écran, manquent."
          },
          {
            "q": "Puis-je utiliser mon propre modèle de langage avec Voxta ?",
            "a": "Selon la documentation, Voxta relie des moteurs locaux comme llama.cpp et ExLlamaV3 et des fournisseurs cloud comme OpenAI et Anthropic via des modules, et vous pouvez changer par personnage."
          },
          {
            "q": "Où demander de l’aide ?",
            "a": "Voxta indique un [serveur Discord](https://discord.gg/voxta), une page Patreon, sa documentation et [info@voxta.ai](mailto:info@voxta.ai) comme contacts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Voxta est une application de personnages à commande vocale, mise à jour activement et riche en intégrations, qui annonce clairement sa répartition : l’offre gratuite utilise le cloud de l’éditeur, tandis que l’IA locale vient avec un abonnement payant et, en pratique, une carte graphique NVIDIA. En face, le logiciel est propriétaire, le hub communautaire contient du matériel pour adultes et il n’existe pas de version Mac ou iPhone. Il convient aux utilisateurs Windows qui veulent des conversations avec voix sur leur propre GPU ou acceptent le cloud de l’éditeur ; qui a besoin d’un outil open source ou pour Mac regardera les alternatives ci-dessus."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Voxta](https://voxta.ai) — description du produit, offres et FAQ, consulté le 25 décembre 2026.",
          "[Politique de confidentialité de Voxta](https://voxta.ai/privacy) — dernière mise à jour le 28 septembre 2026 ; société, traitement des données et sous-traitants.",
          "[Conditions d’utilisation de Voxta](https://voxta.ai/terms) — dernière mise à jour le 15 décembre 2026 ; licence, facturation et arbitrage.",
          "[Documentation de Voxta](https://doc.voxta.ai) — pages d’installation, de matériel et de FAQ ainsi que les pages de classement et de sécurité du Content Hub.",
          "[Chaîne Telegram de Voxta](https://t.me/s/voxta_ai) — annonces des versions 1.12.0, 1.13.1 et 1.13.2.",
          "[Documentation Voxta : installation, première conversation et dépannage](https://doc.voxta.ai/docs/server/get-started/install) — consultée le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis SillyTavern](/fr/local-llms/sillytavern-review) — une interface open source pour le chat de personnages et le jeu de rôle.",
          "[Avis Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review) — un compagnon vocal auto-hébergé avec avatar Live2D.",
          "[Avis RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle adaptée au mobile.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Reseña de Voxta: personajes de voz que trabajan con tus archivos",
    "seoTitle": "Voxta reseña: voz que trabaja con tus archivos",
    "intro": "Voxta es una aplicación para Windows y Linux de [Voxta LLC](https://voxta.ai) que ejecuta personajes de IA con voz, memoria y herramientas, en tu propio PC o en Voxta Cloud. Esta reseña se basa en el sitio de Voxta, su documentación, su política de privacidad, sus términos y los avisos de versión del fabricante (versión 1.13.2, anunciada el 25 de noviembre de 2026).",
    "metaDescription": "Reseña de Voxta: personajes de IA con los que hablas y que, según el fabricante, también trabajan con tus archivos. Lite gratis, IA local y requisitos.",
    "twitterDescription": "Reseña de Voxta: personajes de IA con los que hablas y que, según el fabricante, también trabajan con tus archivos. Lite gratis, IA local y requisitos.",
    "audience": "Personas que quieren una app de personajes de IA por voz en su propio PC y necesitan saber qué se ejecuta en local, cuánto cuesta y qué dicen los documentos del fabricante sobre datos y contenido.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Voxta",
    "targetKeywords": [
      "reseña voxta",
      "voxta compañero ia",
      "voxta ia local",
      "voxta lite gratis",
      "voxta gpu nvidia",
      "voxta vs sillytavern"
    ],
    "leadAnswerBlock": "**Los personajes de IA de Voxta hacen más que chatear: según el fabricante, hablas con ellos por voz y además pueden leer y editar archivos en un espacio de trabajo, buscar en la web y usar herramientas MCP.** **Voxta (versión 1.13.2) es una aplicación para Windows y Linux de Voxta LLC; el plan gratuito Lite funciona en Voxta Cloud y la IA local exige un plan de pago y una GPU, siendo NVIDIA la vía más sencilla según la documentación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Voxta funcionar por completo en mi propio PC?",
        "answer": "Sí con un plan de pago, según el fabricante: Voxta Full incluye IA local, y la documentación añade que una configuración totalmente local necesita una tarjeta gráfica NVIDIA, o una AMD mediante el programa aparte KoboldCpp. El plan gratuito Lite solo funciona en Voxta Cloud.",
        "bullets": [
          "Lo que destaca: según el fabricante, un personaje con el que hablas también puede leer y editar archivos en un espacio de trabajo.",
          "Motores locales que cita la documentación: ExLlamaV3 y llama.cpp, para tarjetas NVIDIA.",
          "La documentación considera 12 GB de memoria de vídeo el punto de partida cómodo para una configuración totalmente local.",
          "Windows 10 u 11 recibe la aplicación de escritorio completa; no hay versión para macOS ni iOS.",
          "Los planes de pago empiezan en $6 al mes; el plan gratuito Lite da 650 créditos de nube al mes."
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
        "label": "Antes de instalar Voxta",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Voxta?",
        "anchor": "what-is-voxta"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Voxta",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
      },
      {
        "label": "Funciones",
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Voxta es una aplicación para Windows y Linux que ejecuta personajes de IA con voz, memoria y herramientas, en tu propio hardware o en Voxta Cloud."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la aplicación, eliges un modelo de lenguaje, una voz y un servicio de reconocimiento de voz, y hablas con un personaje; el plan gratuito usa la nube del fabricante y los planes de pago añaden modelos locales."
          }
        ],
        "items": [
          "La versión 1.13.2 se anunció en el canal de Telegram de Voxta el 25 de noviembre de 2026, tras la 1.13.1 el 20 de noviembre y la 1.12.0 el 14 de octubre.",
          "IA local: plan de pago y GPU, preferiblemente NVIDIA; el plan gratuito Lite usa Voxta Cloud.",
          "Plataformas: Windows 10 y 11, Linux y una app para Android para suscriptores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el sitio de Voxta, su documentación, su política de privacidad, sus términos y sus avisos de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Voxta."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Voxta",
        "content": [
          "**El plan gratuito de Voxta no ejecuta IA en tu PC, y su hub comunitario incluye material para adultos; revisa ambas cosas antes de descargar.**"
        ],
        "items": [
          "Plan gratuito: el plan gratuito Lite solo funciona en [Voxta Cloud](https://voxta.ai), y la IA local pertenece a Voxta Full, que viene con los planes de pago.",
          "Límite conocido: según la [guía de hardware](https://doc.voxta.ai/docs/server/hardware), una configuración totalmente local necesita una GPU; NVIDIA es el camino fácil, 12 GB de memoria de vídeo el punto de partida cómodo y AMD solo mediante KoboldCpp con ROCm.",
          "Cuidado: las [reglas del Content Hub](https://doc.voxta.ai/docs/hub/ratings) clasifican los personajes de la comunidad hasta un nivel explícito que exige confirmar que eres mayor de 18 años, y la documentación enumera servicios de voz que pueden clonar una voz a partir de una muestra breve; usa solo voces que tengas derecho a usar.",
          "Lee los [términos](https://voxta.ai/terms): establecen arbitraje obligatorio en Wyoming y limitan la responsabilidad a lo mayor entre $500 y lo que hayas gastado en los últimos 24 meses. La licencia es para uso personal: los despliegues empresariales, los quioscos y la reventa requieren una licencia comercial aparte.",
          "Alternativas: [SillyTavern](/es/local-llms/sillytavern-review), [Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review) o [RisuAI](/es/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "¿Qué es Voxta?",
        "content": [
          "**Voxta es una plataforma de orquestación de IA para chats de voz y de texto con personajes de IA.** Según su documentación, escribes un personaje, eliges el modelo de lenguaje, la voz y el reconocimiento de voz, y Voxta conduce la conversación; los mismos personajes funcionan con modelos locales o con Voxta Cloud.",
          "El fabricante es Voxta LLC, de Sheridan (Wyoming), según su [política de privacidad](https://voxta.ai/privacy). La página de inicio describe tres usos: hablar con un personaje, darle un espacio de trabajo con archivos y herramientas, y vivir historias, además de integraciones con juegos como Minecraft, Elite Dangerous y Cyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Voxta se descarga desde el portal de Voxta tras iniciar sesión; Windows recibe la app completa, y la versión gratuita Lite no pide tarjeta.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Descarga en el portal](https://portal.voxta.ai/downloads/voxta-server): app de escritorio o Lite gratuita"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "App de escritorio (.deb o .tar.gz) o servidor en el navegador"
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "APK del portal, solo para suscriptores"
          },
          {
            "Opción": "macOS e iOS",
            "Cómo obtenerlo": "Aún no hay versión disponible"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[voxta.ai](https://voxta.ai)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "Opción": "Términos",
            "Cómo obtenerlo": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "Propietario según los términos; solo los SDK son públicos"
          }
        ],
        "note": "Versión revisada: 1.13.2, anunciada el 25 de noviembre de 2026 en el [canal de Telegram](https://t.me/s/voxta_ai) de Voxta, la última actualización encontrada. El inicio de sesión usa Google, Patreon o Discord, y según la documentación Windows SmartScreen puede marcar el instalador en la primera descarga."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Voxta",
        "content": [
          "**Los pasos siguen la documentación de instalación y primera conversación de Voxta.**"
        ],
        "numberedItems": [
          "Inicia sesión en [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) y descarga la edición para tu sistema: Lite es gratis, la app completa requiere suscripción.",
          "Ejecuta el instalador. La documentación dice que Windows SmartScreen puede marcarlo e indica Más información y Ejecutar de todas formas; hazlo solo con un archivo del portal.",
          "Abre Voxta, confirma que eres adulto, acepta los términos y crea un perfil con contraseña; el cifrado es opcional.",
          "En el asistente elige Use Voxta Cloud, o Set up manually y selecciona módulos locales de texto, voz y transcripción.",
          "Espera a que se instalen los módulos; descarga el modelo de lenguaje local ahora o al usarlo por primera vez.",
          "Abre Chat y Characters, elige o crea un personaje y pulsa Start Chat; escribe o habla."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Voxta Cloud solo necesita un PC modesto, mientras que una configuración totalmente local necesita una tarjeta gráfica NVIDIA.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Uso en la nube",
            "Lo que dicen las fuentes": "PC de los últimos ~5 años, 8 GB de RAM, sin GPU, internet"
          },
          {
            "Elemento": "Uso local",
            "Lo que dicen las fuentes": "GPU para el modelo de lenguaje; NVIDIA es el camino fácil"
          },
          {
            "Elemento": "Memoria de vídeo",
            "Lo que dicen las fuentes": "8 GB modelos pequeños / 12 GB cómodo / 24 GB para 30B+"
          },
          {
            "Elemento": "Tarjetas AMD",
            "Lo que dicen las fuentes": "Posible con KoboldCpp externo y ROCm"
          },
          {
            "Elemento": "Sistema",
            "Lo que dicen las fuentes": "Windows 10/11, Linux x64 o arm64, Android 8+"
          },
          {
            "Elemento": "Cuenta",
            "Lo que dicen las fuentes": "Acceso al portal con Google, Patreon o Discord"
          }
        ],
        "note": "Los niveles de memoria de vídeo son una guía aproximada de la documentación; la cuantización y la longitud de contexto los cambian."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Tarea",
          "Opción en la doc.",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Tarea": "Modelo de lenguaje",
            "Opción en la doc.": "llama.cpp o ExLlamaV3",
            "Dónde se ejecuta": "Tu GPU NVIDIA"
          },
          {
            "Tarea": "Modelo de lenguaje",
            "Opción en la doc.": "KoboldCpp con ROCm",
            "Dónde se ejecuta": "Tu GPU AMD"
          },
          {
            "Tarea": "Voz",
            "Opción en la doc.": "Coqui XTTS o Kokoro",
            "Dónde se ejecuta": "Tu PC"
          },
          {
            "Tarea": "Transcripción",
            "Opción en la doc.": "Vosk o WhisperLive",
            "Dónde se ejecuta": "Tu PC"
          },
          {
            "Tarea": "Las tres",
            "Opción en la doc.": "Voxta Cloud",
            "Dónde se ejecuta": "Servidores del fabricante"
          }
        ],
        "note": "Los módulos locales son de la app completa; Voxta Lite no incluye ninguno."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Precios",
        "content": [
          "**Voxta Lite es gratuito y solo de nube; los cinco planes de pago añaden Voxta Full con IA local y una asignación mensual de créditos.**"
        ],
        "columns": [
          "Plan",
          "Precio (USD, mensual)",
          "Créditos de nube"
        ],
        "rows": [
          {
            "Plan": "Lite",
            "Precio (USD, mensual)": "$0",
            "Créditos de nube": "650 al mes, 850 al empezar"
          },
          {
            "Plan": "User",
            "Precio (USD, mensual)": "$6",
            "Créditos de nube": "2,750 al mes"
          },
          {
            "Plan": "Companion",
            "Precio (USD, mensual)": "$12",
            "Créditos de nube": "7,500 al mes"
          },
          {
            "Plan": "Ultimate",
            "Precio (USD, mensual)": "$24",
            "Créditos de nube": "20,000 al mes"
          },
          {
            "Plan": "Elite",
            "Precio (USD, mensual)": "$48",
            "Créditos de nube": "45,000 al mes"
          },
          {
            "Plan": "Supreme",
            "Precio (USD, mensual)": "$99",
            "Créditos de nube": "110,000 al mes"
          }
        ],
        "note": "Precios en dólares estadounidenses, tal como figuran en voxta.ai el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales. Los créditos de suscripción se acumulan hasta dos meses, los gratuitos se reinician cada mes, las actualizaciones exigen una suscripción activa y, al cancelar, conservas la versión descargada."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas funciones aparecen en el sitio de Voxta o en su documentación.**"
        ],
        "items": [
          "**Chat de voz.** Voz de entrada y salida con interrupción a mitad de frase, memoria a largo plazo entre conversaciones y visión bajo petición, según la página de inicio.",
          "**Modo de trabajo.** Los personajes pueden leer y editar archivos en un espacio de trabajo, ejecutar Claude Code u OpenAI Codex, buscar en la web y llamar a herramientas MCP.",
          "**Historias.** Escenarios, lugares y un editor de escenas para juego al estilo novela visual, con voces e imágenes generadas.",
          "**Modelos y voces.** Motores locales ExLlamaV3 y llama.cpp, KoboldCpp para AMD, proveedores en la nube y servicios de voz como ElevenLabs, Fish Audio o motores locales.",
          "**Juegos y extensiones.** Integraciones para Minecraft, Elite Dangerous, Discord y Cyberpunk 2077, además de un SDK de C# y módulos de Python."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Hablar por voz.** Conversa con un personaje e interrúmpelo a media frase para dirigir la charla.",
          "**Trabajar con archivos.** Según la página principal, da a un personaje un espacio de trabajo y pídele que lea y edite un documento.",
          "**Jugar una historia.** Crea un escenario con lugares y personajes y juégalo como una novela visual."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar en una carpeta con espacios en la ruta.** La [página de solución de problemas](https://doc.voxta.ai/docs/server/troubleshooting) dice que Voxta no arranca así.",
          "**Elegir un modelo mayor que tu memoria de vídeo.** Pasa a la RAM y las respuestas se ralentizan; usa un modelo más pequeño o más comprimido.",
          "**Copiar la carpeta Data a otro PC.** Las claves API guardadas están ligadas al equipo original, así que tendrás que introducirlas de nuevo.",
          "**Quedarse sin espacio en disco.** La documentación indica que cada modelo local de lenguaje o voz puede ocupar decenas de gigabytes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad de Voxta dice que el software es «local primero»: por defecto, las indicaciones de voz, las conversaciones y los flujos de IA se procesan en tu hardware, y el fabricante no transmite ni supervisa las interacciones locales.** La página de inicio añade que con modelos locales tus conversaciones nunca salen de tu equipo.",
          "Voxta Cloud es distinto: según la política, sus servicios se ejecutan en Microsoft Azure en Estados Unidos y Alemania, guarda identificadores de inicio de sesión, registros de uso y datos de facturación pero no prompts ni respuestas, y enumera subencargados como Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter y RunPod. Las API de terceros que conectes siguen sus propias políticas, y la telemetría del servidor es opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de Voxta, no resultados de una auditoría. La política se actualizó por última vez el 28 de septiembre de 2026."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows con tarjeta NVIDIA (unos 12 GB de memoria de vídeo)** que quieren una app de personajes por voz con modelos locales y aceptan un plan mensual.",
          "**Personas sin una GPU potente** que aceptan un backend en la nube y créditos y quieren empezar con el plan gratuito Lite.",
          "**Aficionados a trastear** que quieren integraciones con juegos, scripts y un SDK de C# alrededor de los mismos personajes."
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
            "App": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / AGPL 3.0",
            "Diferencia clave": "Interfaz de rol de código abierto con lorebooks; necesita un backend de modelo aparte"
          },
          {
            "App": "[Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Compañero de voz autoalojado con avatar Live2D; cada pieza puede ser local o en la nube"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Web, Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL 3.0",
            "Diferencia clave": "Interfaz de rol apta para móvil que se conecta a backends de modelos"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué pasa con mi copia si cancelo un plan de pago?",
            "a": "Según la página de inicio, conservas la versión de Voxta Full que descargaste y tus créditos, pero las versiones nuevas y los créditos mensuales nuevos exigen una suscripción activa."
          },
          {
            "q": "¿Funciona Voxta en Mac o en iPhone?",
            "a": "No. La página de inicio indica macOS e iOS como aún no disponibles; en Linux funciona, pero faltan algunas funciones exclusivas de Windows, como la captura de pantalla."
          },
          {
            "q": "¿Puedo usar mi propio modelo de lenguaje con Voxta?",
            "a": "Según la documentación, Voxta conecta motores locales como llama.cpp y ExLlamaV3 y proveedores en la nube como OpenAI y Anthropic mediante módulos, y puedes cambiar por personaje."
          },
          {
            "q": "¿Dónde puedo pedir ayuda?",
            "a": "Voxta indica un [servidor de Discord](https://discord.gg/voxta), una página de Patreon, su documentación y [info@voxta.ai](mailto:info@voxta.ai) como contactos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Voxta es una app de personajes por voz, con actualizaciones frecuentes y muchas integraciones, que deja clara su división: el plan gratuito usa la nube del fabricante, mientras que la IA local llega con un plan de pago y, en la práctica, una tarjeta gráfica NVIDIA. En contra, el software es propietario, el hub comunitario incluye material para adultos y no hay versión para Mac ni iPhone. Encaja con usuarios de Windows que quieren charlas con voz en su propia GPU o aceptan la nube del fabricante; quien necesite una herramienta de código abierto o para Mac debería mirar las alternativas de arriba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Voxta](https://voxta.ai) — descripción del producto, planes y preguntas frecuentes, leído el 25 de diciembre de 2026.",
          "[Política de privacidad de Voxta](https://voxta.ai/privacy) — última actualización el 28 de septiembre de 2026; empresa, tratamiento de datos y subencargados.",
          "[Términos de Voxta](https://voxta.ai/terms) — última actualización el 15 de diciembre de 2026; licencia, facturación y arbitraje.",
          "[Documentación de Voxta](https://doc.voxta.ai) — páginas de instalación, hardware y preguntas frecuentes, y las de clasificación y seguridad del Content Hub.",
          "[Canal de Telegram de Voxta](https://t.me/s/voxta_ai) — avisos de las versiones 1.12.0, 1.13.1 y 1.13.2.",
          "[Documentación de Voxta: instalación, primera conversación y solución de problemas](https://doc.voxta.ai/docs/server/get-started/install) — consultada el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de SillyTavern](/es/local-llms/sillytavern-review) — una interfaz de código abierto para chat con personajes y juego de rol.",
          "[Reseña de Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review) — un compañero de voz autoalojado con avatar Live2D.",
          "[Reseña de RisuAI](/es/power-local-llm/risuai-review) — una interfaz de juego de rol apta para móvil.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Análise do Voxta: personagens de voz que mexem nos seus arquivos",
    "seoTitle": "Voxta análise: voz que trabalha com seus arquivos",
    "intro": "O Voxta é um aplicativo para Windows e Linux da [Voxta LLC](https://voxta.ai) que executa personagens de IA com voz, memória e ferramentas, no seu próprio PC ou na Voxta Cloud. Esta análise se baseia no site do Voxta, na documentação, na política de privacidade, nos termos e nos avisos de versão do fabricante (versão 1.13.2, anunciada em 25 de novembro de 2026).",
    "metaDescription": "Análise do Voxta: personagens de IA para conversar por voz que, segundo o fabricante, também trabalham com arquivos. Lite grátis, IA local e requisitos.",
    "twitterDescription": "Análise do Voxta: personagens de IA para conversar por voz que, segundo o fabricante, também trabalham com arquivos. Lite grátis, IA local e requisitos.",
    "audience": "Pessoas que querem um app de personagens de IA por voz no próprio PC e precisam saber o que roda localmente, quanto custa e o que os documentos do fabricante dizem sobre dados e conteúdo.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Voxta",
    "targetKeywords": [
      "análise voxta",
      "voxta companheiro ia",
      "voxta ia local",
      "voxta lite grátis",
      "voxta gpu nvidia",
      "voxta vs sillytavern"
    ],
    "leadAnswerBlock": "**Os personagens de IA do Voxta fazem mais do que conversar: segundo o fabricante, você fala com eles por voz e eles também leem e editam arquivos em um espaço de trabalho, pesquisam na web e usam ferramentas MCP.** **O Voxta (versão 1.13.2) é um aplicativo para Windows e Linux da Voxta LLC; o plano gratuito Lite roda na Voxta Cloud, e a IA local exige plano pago e uma GPU, sendo NVIDIA o caminho mais simples segundo a documentação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Voxta pode rodar inteiramente no meu próprio PC?",
        "answer": "Sim, com um plano pago, segundo o fabricante: o Voxta Full inclui IA local, e a documentação acrescenta que uma configuração totalmente local exige uma placa de vídeo NVIDIA, ou uma AMD por meio do programa separado KoboldCpp. O plano gratuito Lite roda apenas na Voxta Cloud.",
        "bullets": [
          "O destaque: segundo o fabricante, um personagem com quem você fala também pode ler e editar arquivos em um espaço de trabalho.",
          "Motores locais citados na documentação: ExLlamaV3 e llama.cpp, para placas NVIDIA.",
          "A documentação considera 12 GB de memória de vídeo o ponto de partida confortável para uma configuração totalmente local.",
          "O Windows 10 ou 11 recebe o aplicativo de desktop completo; não há versão para macOS nem iOS.",
          "Os planos pagos começam em $6 por mês; o plano gratuito Lite dá 650 créditos de nuvem por mês."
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
        "label": "Antes de instalar o Voxta",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Voxta?",
        "anchor": "what-is-voxta"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Voxta",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
      },
      {
        "label": "Recursos",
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O Voxta é um aplicativo para Windows e Linux que executa personagens de IA com voz, memória e ferramentas, no seu hardware ou na Voxta Cloud."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o aplicativo, escolhe um modelo de linguagem, uma voz e um serviço de reconhecimento de fala e conversa com um personagem; o plano gratuito usa a nuvem do fabricante, e os planos pagos acrescentam modelos locais."
          }
        ],
        "items": [
          "A versão 1.13.2 foi anunciada no canal do Telegram do Voxta em 25 de novembro de 2026, depois da 1.13.1 em 20 de novembro e da 1.12.0 em 14 de outubro.",
          "IA local: plano pago e GPU, de preferência NVIDIA; o plano gratuito Lite usa a Voxta Cloud.",
          "Plataformas: Windows 10 e 11, Linux e um app Android para assinantes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site do Voxta, na documentação, na política de privacidade, nos termos e nos avisos de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Voxta."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Voxta",
        "content": [
          "**O plano gratuito do Voxta não executa IA no seu PC, e o hub da comunidade inclui material para adultos; confira os dois antes de baixar.**"
        ],
        "items": [
          "Plano gratuito: o plano gratuito Lite roda apenas na [Voxta Cloud](https://voxta.ai), e a IA local pertence ao Voxta Full, incluído nos planos pagos.",
          "Limite conhecido: segundo o [guia de hardware](https://doc.voxta.ai/docs/server/hardware), uma configuração totalmente local exige uma GPU; NVIDIA é o caminho fácil, 12 GB de memória de vídeo o ponto de partida confortável e AMD só via KoboldCpp com ROCm.",
          "Cuidado: as [regras do Content Hub](https://doc.voxta.ai/docs/hub/ratings) classificam personagens da comunidade até um nível explícito que exige confirmação de maioridade, e a documentação lista serviços de voz que podem clonar uma voz a partir de uma amostra curta; use apenas vozes que você tenha direito de usar.",
          "Leia os [termos](https://voxta.ai/terms): eles preveem arbitragem obrigatória em Wyoming e limitam a responsabilidade ao maior valor entre $500 e o que você gastou nos últimos 24 meses. A licença é para uso pessoal: implantações corporativas, quiosques e revenda exigem uma licença comercial separada.",
          "Alternativas: [SillyTavern](/pt/local-llms/sillytavern-review), [Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review) ou [RisuAI](/pt/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "O que é o Voxta?",
        "content": [
          "**O Voxta é uma plataforma de orquestração de IA para conversas por voz e texto com personagens de IA.** Segundo a documentação, você escreve um personagem, escolhe o modelo de linguagem, a voz e o reconhecimento de fala, e o Voxta conduz a conversa; os mesmos personagens funcionam com modelos locais ou com a Voxta Cloud.",
          "O fabricante é a Voxta LLC, de Sheridan (Wyoming), segundo a [política de privacidade](https://voxta.ai/privacy). A página inicial descreve três usos: conversar com um personagem, dar a ele um espaço de trabalho com arquivos e ferramentas e viver histórias, além de integrações com jogos como Minecraft, Elite Dangerous e Cyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Voxta é baixado no portal do Voxta depois de um login; o Windows recebe o app completo, e a versão gratuita Lite não pede cartão.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Download no portal](https://portal.voxta.ai/downloads/voxta-server): app de desktop ou Lite gratuito"
          },
          {
            "Opção": "Linux",
            "Como obter": "App de desktop (.deb ou .tar.gz) ou servidor no navegador"
          },
          {
            "Opção": "Android",
            "Como obter": "APK do portal, apenas para assinantes"
          },
          {
            "Opção": "macOS e iOS",
            "Como obter": "Nenhuma versão disponível ainda"
          },
          {
            "Opção": "Site",
            "Como obter": "[voxta.ai](https://voxta.ai)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "Opção": "Termos",
            "Como obter": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Proprietário segundo os termos; só os SDKs são públicos"
          }
        ],
        "note": "Versão analisada: 1.13.2, anunciada em 25 de novembro de 2026 no [canal do Telegram](https://t.me/s/voxta_ai) do Voxta, a atualização mais recente encontrada. O login usa Google, Patreon ou Discord, e segundo a documentação o Windows SmartScreen pode sinalizar o instalador no primeiro download."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Voxta",
        "content": [
          "**Os passos seguem a documentação de instalação e primeira conversa do Voxta.**"
        ],
        "numberedItems": [
          "Entre em [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) e baixe a edição para o seu sistema: Lite é grátis, o app completo exige assinatura.",
          "Execute o instalador. A documentação diz que o Windows SmartScreen pode sinalizá-lo e indica Mais informações e Executar assim mesmo; faça isso só com um arquivo do portal.",
          "Abra o Voxta, confirme que é maior de idade, aceite os termos e crie um perfil com senha; a criptografia é opcional.",
          "No assistente escolha Use Voxta Cloud, ou Set up manually e selecione módulos locais de texto, voz e transcrição.",
          "Aguarde a instalação dos módulos; baixe o modelo de linguagem local agora ou no primeiro uso.",
          "Abra Chat e Characters, escolha ou crie um personagem e clique em Start Chat; digite ou fale."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**A Voxta Cloud só precisa de um PC modesto, enquanto uma configuração totalmente local exige uma placa de vídeo NVIDIA.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Uso na nuvem",
            "O que dizem as fontes": "PC dos últimos ~5 anos, 8 GB de RAM, sem GPU, internet"
          },
          {
            "Item": "Uso local",
            "O que dizem as fontes": "GPU para o modelo de linguagem; NVIDIA é o caminho fácil"
          },
          {
            "Item": "Memória de vídeo",
            "O que dizem as fontes": "8 GB modelos pequenos / 12 GB confortável / 24 GB para 30B+"
          },
          {
            "Item": "Placas AMD",
            "O que dizem as fontes": "Possível via KoboldCpp externo com ROCm"
          },
          {
            "Item": "Sistema",
            "O que dizem as fontes": "Windows 10/11, Linux x64 ou arm64, Android 8+"
          },
          {
            "Item": "Conta",
            "O que dizem as fontes": "Login no portal com Google, Patreon ou Discord"
          }
        ],
        "note": "As faixas de memória de vídeo são um guia aproximado da documentação; a quantização e o tamanho do contexto as alteram."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Tarefa",
          "Opção na doc.",
          "Onde roda"
        ],
        "rows": [
          {
            "Tarefa": "Modelo de linguagem",
            "Opção na doc.": "llama.cpp ou ExLlamaV3",
            "Onde roda": "Sua GPU NVIDIA"
          },
          {
            "Tarefa": "Modelo de linguagem",
            "Opção na doc.": "KoboldCpp com ROCm",
            "Onde roda": "Sua GPU AMD"
          },
          {
            "Tarefa": "Voz",
            "Opção na doc.": "Coqui XTTS ou Kokoro",
            "Onde roda": "Seu PC"
          },
          {
            "Tarefa": "Transcrição",
            "Opção na doc.": "Vosk ou WhisperLive",
            "Onde roda": "Seu PC"
          },
          {
            "Tarefa": "As três",
            "Opção na doc.": "Voxta Cloud",
            "Onde roda": "Servidores do fabricante"
          }
        ],
        "note": "Os módulos locais são do app completo; o Voxta Lite não tem nenhum."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preços",
        "content": [
          "**O Voxta Lite é gratuito e só de nuvem; os cinco planos pagos acrescentam o Voxta Full com IA local e uma cota mensal de créditos.**"
        ],
        "columns": [
          "Plano",
          "Preço (USD, mensal)",
          "Créditos de nuvem"
        ],
        "rows": [
          {
            "Plano": "Lite",
            "Preço (USD, mensal)": "$0",
            "Créditos de nuvem": "650 por mês, 850 no início"
          },
          {
            "Plano": "User",
            "Preço (USD, mensal)": "$6",
            "Créditos de nuvem": "2.750 por mês"
          },
          {
            "Plano": "Companion",
            "Preço (USD, mensal)": "$12",
            "Créditos de nuvem": "7.500 por mês"
          },
          {
            "Plano": "Ultimate",
            "Preço (USD, mensal)": "$24",
            "Créditos de nuvem": "20.000 por mês"
          },
          {
            "Plano": "Elite",
            "Preço (USD, mensal)": "$48",
            "Créditos de nuvem": "45.000 por mês"
          },
          {
            "Plano": "Supreme",
            "Preço (USD, mensal)": "$99",
            "Créditos de nuvem": "110.000 por mês"
          }
        ],
        "note": "Preços em dólares americanos, como listados em voxta.ai em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação. Os créditos de assinatura acumulam por até dois meses, os gratuitos são zerados todo mês, as atualizações exigem assinatura ativa e, ao cancelar, você mantém a versão baixada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estes recursos constam no site do Voxta ou na documentação.**"
        ],
        "items": [
          "**Chat de voz.** Voz de entrada e saída com interrupção no meio da frase, memória de longo prazo entre conversas e visão sob demanda, segundo a página inicial.",
          "**Modo de trabalho.** Os personagens podem ler e editar arquivos num espaço de trabalho, executar o Claude Code ou o OpenAI Codex, pesquisar na web e chamar ferramentas MCP.",
          "**Histórias.** Cenários, lugares e um editor de palco para jogo no estilo visual novel, com vozes e imagens geradas.",
          "**Modelos e vozes.** Motores locais ExLlamaV3 e llama.cpp, KoboldCpp para AMD, provedores de nuvem e serviços de voz como ElevenLabs, Fish Audio ou motores locais.",
          "**Jogos e extensões.** Integrações com Minecraft, Elite Dangerous, Discord e Cyberpunk 2077, além de um SDK em C# e módulos em Python."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Conversar por voz.** Fale com um personagem e interrompa no meio da frase para conduzir a conversa.",
          "**Trabalhar com arquivos.** Segundo a página inicial, dê a um personagem um espaço de trabalho e peça que leia e edite um documento.",
          "**Jogar uma história.** Crie um cenário com locais e personagens e jogue como uma visual novel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar em uma pasta com espaços no caminho.** A [página de solução de problemas](https://doc.voxta.ai/docs/server/troubleshooting) diz que o Voxta não inicia assim.",
          "**Escolher um modelo maior que a memória de vídeo.** Ele vai para a RAM e as respostas ficam lentas; use um modelo menor ou mais comprimido.",
          "**Copiar a pasta Data para outro PC.** As chaves de API salvas ficam vinculadas à máquina original; será preciso digitá-las de novo.",
          "**Ficar sem espaço em disco.** A documentação observa que cada modelo local de linguagem ou voz pode ocupar dezenas de gigabytes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade do Voxta diz que o software é «local primeiro»: por padrão, comandos de voz, conversas e fluxos de IA são processados no seu hardware, e o fabricante não transmite nem monitora as interações locais.** A página inicial acrescenta que, com modelos locais, suas conversas nunca saem da sua máquina.",
          "A Voxta Cloud é diferente: segundo a política, seus serviços rodam no Microsoft Azure nos Estados Unidos e na Alemanha, guardam identificadores de login, registros de uso e dados de cobrança, mas não prompts nem respostas, e ela lista suboperadores como Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter e RunPod. As APIs de terceiros que você conectar seguem as próprias políticas, e a telemetria do servidor é opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do Voxta, não resultados de auditoria. A política foi atualizada pela última vez em 28 de setembro de 2026."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Windows com placa NVIDIA (cerca de 12 GB de memória de vídeo)** que querem um app de personagens por voz com modelos locais e aceitam um plano mensal.",
          "**Pessoas sem uma GPU forte** que aceitam um backend na nuvem e créditos e querem começar com o plano gratuito Lite.",
          "**Quem gosta de mexer** e quer integrações com jogos, scripts e um SDK em C# em torno dos mesmos personagens."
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
            "App": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis / AGPL 3.0",
            "Diferença principal": "Interface de roleplay de código aberto com lorebooks; precisa de um backend de modelo separado"
          },
          {
            "App": "[Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Companheiro de voz auto-hospedado com avatar Live2D; cada parte pode ser local ou na nuvem"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Web, Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL 3.0",
            "Diferença principal": "Interface de roleplay amigável ao celular que se conecta a backends de modelos"
          }
        ],
        "note": "Compare preço, licença e plataformas atuais na página de cada app antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que acontece com a minha cópia se eu cancelar um plano pago?",
            "a": "Segundo a página inicial, você mantém a versão do Voxta Full que baixou e seus créditos, mas versões novas e novos créditos mensais exigem uma assinatura ativa."
          },
          {
            "q": "O Voxta funciona no Mac ou no iPhone?",
            "a": "Não. A página inicial lista macOS e iOS como ainda não disponíveis; no Linux funciona, mas faltam alguns recursos exclusivos do Windows, como a captura de tela."
          },
          {
            "q": "Posso usar meu próprio modelo de linguagem com o Voxta?",
            "a": "Segundo a documentação, o Voxta conecta motores locais como llama.cpp e ExLlamaV3 e provedores de nuvem como OpenAI e Anthropic por meio de módulos, e você pode trocar por personagem."
          },
          {
            "q": "Onde posso pedir ajuda?",
            "a": "O Voxta indica um [servidor no Discord](https://discord.gg/voxta), uma página no Patreon, a documentação e [info@voxta.ai](mailto:info@voxta.ai) como contatos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Voxta é um app de personagens por voz, atualizado com frequência e cheio de integrações, que deixa clara a sua divisão: o plano gratuito usa a nuvem do fabricante, enquanto a IA local vem com um plano pago e, na prática, uma placa de vídeo NVIDIA. Em contrapartida, o software é proprietário, o hub da comunidade inclui material para adultos e não há versão para Mac nem iPhone. Serve para usuários de Windows que querem conversas com voz na própria GPU ou aceitam a nuvem do fabricante; quem precisa de uma ferramenta de código aberto ou para Mac deve olhar as alternativas acima."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Voxta](https://voxta.ai) — descrição do produto, planos e perguntas frequentes, lido em 25 de dezembro de 2026.",
          "[Política de privacidade do Voxta](https://voxta.ai/privacy) — última atualização em 28 de setembro de 2026; empresa, tratamento de dados e suboperadores.",
          "[Termos do Voxta](https://voxta.ai/terms) — última atualização em 15 de dezembro de 2026; licença, cobrança e arbitragem.",
          "[Documentação do Voxta](https://doc.voxta.ai) — páginas de instalação, hardware e perguntas frequentes e as de classificação e segurança do Content Hub.",
          "[Canal do Telegram do Voxta](https://t.me/s/voxta_ai) — avisos das versões 1.12.0, 1.13.1 e 1.13.2.",
          "[Documentação do Voxta: instalação, primeira conversa e solução de problemas](https://doc.voxta.ai/docs/server/get-started/install) — consultada em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do SillyTavern](/pt/local-llms/sillytavern-review) — uma interface de código aberto para chat com personagens e roleplay.",
          "[Análise do Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review) — um companheiro de voz auto-hospedado com avatar Live2D.",
          "[Análise do RisuAI](/pt/power-local-llm/risuai-review) — uma interface de roleplay amigável ao celular.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Voxtaレビュー：ファイル作業もできる音声AIキャラクター",
    "seoTitle": "Voxtaレビュー：ファイル作業もできる音声AI相棒",
    "intro": "Voxtaは、[Voxta LLC](https://voxta.ai)が提供するWindows／Linux向けアプリで、音声・記憶・ツールを備えたAIキャラクターを自分のPCまたはVoxta Cloudで動かします。 このレビューは、Voxtaのサイト、ドキュメント、プライバシーポリシー、利用規約、開発元のリリース告知（バージョン1.13.2、2026年11月25日に告知）に基づいています。",
    "metaDescription": "Voxtaレビュー：声で話せるAIキャラクターが、開発元によればファイル作業もこなします。無料Liteプラン、ローカルAIの選択肢、設定手順とハードウェア要件。",
    "twitterDescription": "Voxtaレビュー：声で話せるAIキャラクターが、開発元によればファイル作業もこなします。無料Liteプラン、ローカルAIの選択肢、設定手順とハードウェア要件。",
    "audience": "音声で話せるAIキャラクターアプリを自分のPCで使いたく、何がローカルで動くのか、費用はいくらか、データやコンテンツについて開発元の文書が何と述べているかを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Voxtaレビュー",
    "targetKeywords": [
      "voxta レビュー",
      "voxta aiコンパニオン",
      "voxta ローカルai",
      "voxta lite 無料",
      "voxta nvidia gpu",
      "voxta sillytavern 比較"
    ],
    "leadAnswerBlock": "**VoxtaのAIキャラクターは雑談にとどまりません。開発元によれば、声で会話できるうえに、ワークスペース内のファイルの読み書き、Web検索、MCPツールの利用もできます。** **Voxta（バージョン1.13.2）はVoxta LLCのWindows／Linux向けアプリです。無料のLiteプランはVoxta Cloudで動き、ローカルAIには有料プランとGPUが必要で、ドキュメントではNVIDIAが最も扱いやすいとされています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Voxtaは自分のPCだけで完結して動きますか？",
        "answer": "開発元によれば、有料プランなら可能です。Voxta FullにはローカルAIが含まれ、ドキュメントは、完全ローカル構成にはNVIDIA製グラフィックスカードが必要（AMD製の場合は別プログラムのKoboldCpp経由）と補足しています。無料のLiteプランはVoxta Cloudでのみ動作します。",
        "bullets": [
          "注目点：開発元によれば、声で話しているキャラクターがワークスペースのファイルを読み書きできます。",
          "ドキュメントが挙げるローカル実行基盤：NVIDIAカード向けのExLlamaV3とllama.cpp。",
          "ドキュメントは、完全ローカル構成の快適な出発点としてビデオメモリ12 GBを挙げています。",
          "Windows 10／11には完全版デスクトップアプリがあり、macOS版・iOS版はありません。",
          "有料プランは月額$6から。無料のLiteプランは毎月650クラウドクレジットです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Voxtaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Voxtaとは",
        "anchor": "what-is-voxta"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Voxtaの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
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
            "text": "Voxtaは、音声・記憶・ツールを備えたAIキャラクターを自分のハードウェアまたはVoxta Cloudで動かす、Windows／Linux向けアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリをインストールし、言語モデル・音声・音声認識サービスを選んでキャラクターと話します。無料プランは開発元のクラウドを使い、有料プランでローカルモデルが加わります。"
          }
        ],
        "items": [
          "バージョン1.13.2は2026年11月25日にVoxtaのTelegramチャンネルで告知されました（1.13.1は11月20日、1.12.0は10月14日）。",
          "ローカルAI：有料プランとGPU（NVIDIA推奨）。無料のLiteプランはVoxta Cloudを使います。",
          "対応環境：Windows 10／11、Linux、サブスク利用者向けのAndroidアプリ。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、Voxtaのサイト、ドキュメント、プライバシーポリシー、利用規約、リリース告知を2026年12月25日に読んだ内容に基づきます。PromptQuorumはVoxtaをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voxtaをインストールする前に",
        "content": [
          "**Voxtaの無料プランはAIを自分のPCでは動かさず、コミュニティハブには成人向け素材も含まれます。ダウンロード前に両方を確認してください。**"
        ],
        "items": [
          "無料プラン：無料のLiteプランは[Voxta Cloud](https://voxta.ai)専用で、ローカルAIは有料プランに付属するVoxta Fullの機能です。",
          "既知の制限：[ハードウェアガイド](https://doc.voxta.ai/docs/server/hardware)によると、完全ローカル構成にはGPUが必要で、NVIDIAが最もスムーズ、快適な出発点はビデオメモリ12 GB、AMDはKoboldCppとROCmを使う場合のみです。",
          "注意点：[Content Hubの規則](https://doc.voxta.ai/docs/hub/ratings)では、コミュニティのキャラクターが露骨な表現を含む区分まで格付けされ、閲覧には18歳以上の確認が必要です。またドキュメントには短いサンプルから声をクローンできる音声サービスが載っているため、使用権のある声だけを使ってください。",
          "[利用規約](https://voxta.ai/terms)も確認してください。ワイオミング州での強制仲裁を定め、責任の上限を$500か過去24か月の支払額のいずれか大きい方としています。ライセンスは個人利用向けで、企業での導入、キオスク端末、再販には別途の商用ライセンスが必要です。",
          "代替候補：[SillyTavern](/ja/local-llms/sillytavern-review)、[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)、[RisuAI](/ja/power-local-llm/risuai-review)。"
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "Voxtaとは",
        "content": [
          "**Voxtaは、AIキャラクターとの音声・テキストチャットのためのAIオーケストレーション基盤です。** ドキュメントによれば、キャラクターを作成し、言語モデル・音声・音声認識を選ぶと、Voxtaが会話を進行します。同じキャラクターをローカルモデルでもVoxta Cloudでも使えます。",
          "[プライバシーポリシー](https://voxta.ai/privacy)によれば、提供元は米ワイオミング州シェリダンのVoxta LLCです。トップページは、キャラクターとの会話、ファイルとツールを備えた作業スペースを任せること、物語を遊ぶことの3つの使い方に加え、Minecraft、Elite Dangerous、Cyberpunk 2077などのゲーム連携を挙げています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Voxtaはサインイン後にVoxtaポータルからダウンロードします。Windowsには完全版があり、無料のLite版はカード登録が不要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "[ポータルからダウンロード](https://portal.voxta.ai/downloads/voxta-server)：デスクトップアプリまたは無料のLite"
          },
          {
            "項目": "Linux",
            "入手方法": "デスクトップアプリ（.debまたは.tar.gz）、またはブラウザ利用のサーバー"
          },
          {
            "項目": "Android",
            "入手方法": "ポータルのAPK（購読者のみ）"
          },
          {
            "項目": "macOS・iOS",
            "入手方法": "現時点で提供なし"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[voxta.ai](https://voxta.ai)"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "入手方法": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "規約上はプロプライエタリ。公開はSDKのみ"
          }
        ],
        "note": "確認したバージョン：1.13.2。2026年11月25日にVoxtaの[Telegramチャンネル](https://t.me/s/voxta_ai)で告知されたもので、見つかった最新の更新です。サインインはGoogle、Patreon、Discordで行い、ドキュメントによれば初回ダウンロード時にWindows SmartScreenが警告することがあります。"
      },
      "setup": {
        "id": "setup",
        "title": "Voxtaの設定手順",
        "content": [
          "**手順はVoxtaのインストールおよび初回会話のドキュメントに沿っています。**"
        ],
        "numberedItems": [
          "[portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server)にサインインし、自分の環境向けの版をダウンロードします。Liteは無料、フル版はサブスクリプションが必要です。",
          "インストーラーを実行します。ドキュメントによればWindows SmartScreenが警告することがあり、「詳細情報」から「実行」を選ぶ手順が示されています。ポータルから入手したファイルに限って行ってください。",
          "Voxtaを起動し、成人であることを確認して規約に同意し、パスワード付きのプロフィールを作成します。暗号化は任意です。",
          "セットアップウィザードで「Use Voxta Cloud」を選ぶか、「Set up manually」でテキスト・音声・文字起こしのローカルモジュールを選びます。",
          "モジュールのインストールを待ちます。ローカル言語モデルは今すぐ、または初回利用時にダウンロードします。",
          "Chatの中のCharactersを開き、キャラクターを選ぶか作成してStart Chatを押し、入力するか話しかけます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要環境",
        "content": [
          "**Voxta Cloudなら控えめなPCで足りますが、完全ローカル構成にはNVIDIA製グラフィックスカードが必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "クラウド利用",
            "情報源の記述": "直近約5年以内のPC、RAM 8 GB、GPU不要、ネット接続"
          },
          {
            "項目": "ローカル利用",
            "情報源の記述": "言語モデル用のGPU。NVIDIAが最もスムーズ"
          },
          {
            "項目": "ビデオメモリ",
            "情報源の記述": "8 GB小型モデル／12 GB快適／24 GBで30B以上"
          },
          {
            "項目": "AMDカード",
            "情報源の記述": "外部のKoboldCppとROCmで可能"
          },
          {
            "項目": "OS",
            "情報源の記述": "Windows 10/11、Linux x64またはarm64、Android 8以降"
          },
          {
            "項目": "アカウント",
            "情報源の記述": "Google、Patreon、Discordでポータルにサインイン"
          }
        ],
        "note": "ビデオメモリの区分はドキュメントの大まかな目安で、量子化やコンテキスト長によって変わります。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "役割",
          "ドキュメントの選択肢",
          "実行場所"
        ],
        "rows": [
          {
            "役割": "言語モデル",
            "ドキュメントの選択肢": "llama.cppまたはExLlamaV3",
            "実行場所": "NVIDIA GPU"
          },
          {
            "役割": "言語モデル",
            "ドキュメントの選択肢": "ROCm版KoboldCpp",
            "実行場所": "AMD GPU"
          },
          {
            "役割": "音声",
            "ドキュメントの選択肢": "Coqui XTTSまたはKokoro",
            "実行場所": "自分のPC"
          },
          {
            "役割": "文字起こし",
            "ドキュメントの選択肢": "VoskまたはWhisperLive",
            "実行場所": "自分のPC"
          },
          {
            "役割": "上記すべて",
            "ドキュメントの選択肢": "Voxta Cloud",
            "実行場所": "開発元のサーバー"
          }
        ],
        "note": "ローカルモジュールはフル版の機能で、Voxta Liteには含まれません。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "料金",
        "content": [
          "**Voxta Liteは無料でクラウド専用です。5つの有料プランは、ローカルAIを含むVoxta Fullと毎月のクレジット枠を加えます。**"
        ],
        "columns": [
          "プラン",
          "料金（USD、月額）",
          "クラウドクレジット"
        ],
        "rows": [
          {
            "プラン": "Lite",
            "料金（USD、月額）": "$0",
            "クラウドクレジット": "毎月650、開始時850"
          },
          {
            "プラン": "User",
            "料金（USD、月額）": "$6",
            "クラウドクレジット": "毎月2,750"
          },
          {
            "プラン": "Companion",
            "料金（USD、月額）": "$12",
            "クラウドクレジット": "毎月7,500"
          },
          {
            "プラン": "Ultimate",
            "料金（USD、月額）": "$24",
            "クラウドクレジット": "毎月20,000"
          },
          {
            "プラン": "Elite",
            "料金（USD、月額）": "$48",
            "クラウドクレジット": "毎月45,000"
          },
          {
            "プラン": "Supreme",
            "料金（USD、月額）": "$99",
            "クラウドクレジット": "毎月110,000"
          }
        ],
        "note": "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。2026年12月25日時点のvoxta.ai掲載価格です。購読クレジットは最大2か月繰り越され、無料クレジットは毎月リセットされます。更新には有効な購読が必要で、解約後もダウンロード済みのバージョンは使い続けられます。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はVoxtaのサイトまたはドキュメントに掲載されている機能です。**"
        ],
        "items": [
          "**音声チャット。** トップページによると、音声の入出力、文の途中での割り込み、会話をまたぐ長期記憶、依頼時の画像理解に対応します。",
          "**作業モード。** キャラクターは作業スペース内のファイルを読み書きし、Claude CodeやOpenAI Codexを起動し、Web検索やMCPツールの呼び出しもできます。",
          "**物語。** シナリオ、場所、ステージエディターを備え、音声と生成画像によるビジュアルノベル風のプレイができます。",
          "**モデルと音声。** ローカル実行基盤のExLlamaV3とllama.cpp、AMD向けのKoboldCpp、クラウド提供元、ElevenLabsやFish Audio、ローカルエンジンなどの音声サービス。",
          "**ゲームと拡張。** Minecraft、Elite Dangerous、Discord、Cyberpunk 2077との連携、C# SDK、Pythonモジュール。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**声で話す。** キャラクターと会話し、途中で割り込んで話の流れを変えます。",
          "**ファイル作業。** ホームページによれば、キャラクターにワークスペースを与えて文書を読ませ、編集させられます。",
          "**物語を遊ぶ。** 場所と登場人物を設定したシナリオを作り、ビジュアルノベルのように遊びます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**空白を含むパスのフォルダーにインストールする。** [トラブルシューティング](https://doc.voxta.ai/docs/server/troubleshooting)によれば、その場所からはVoxtaが起動しません。",
          "**ビデオメモリより大きいモデルを選ぶ。** システムRAMにはみ出して応答が遅くなります。より小さいか強く量子化したモデルを選びます。",
          "**Dataフォルダーを別のPCにコピーする。** 保存したAPIキーは元のマシンに紐づくため、再入力が必要です。",
          "**ディスク容量の不足。** ドキュメントによれば、ローカルの言語モデルや音声モデルはそれぞれ数十GBになることがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Voxtaのプライバシーポリシーは、ソフトウェアはローカルファーストで、既定では音声入力・会話・AIワークフローをお使いのハードウェア上で処理し、開発元はローカルのやり取りを送信も監視もしないとしています。** トップページは、ローカルモデルなら会話がマシンの外に出ないと補足しています。",
          "Voxta Cloudは異なります。ポリシーによれば、サービスは米国とドイツのMicrosoft Azure上で動き、サインイン識別子・利用記録・請求データを保管しますがプロンプトや応答は保管せず、Deepgram、ElevenLabs、Cartesia、UnrealSpeech、OpenRouter、RunPodなどの処理委託先を挙げています。接続するサードパーティAPIにはそれぞれのポリシーが適用され、サーバーのテレメトリーは任意です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはVoxtaの記述であり、監査結果ではありません。ポリシーの最終更新は2026年9月28日です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**NVIDIAカード（ビデオメモリ約12 GB）を持つWindowsユーザー**で、ローカルモデルで動く音声重視のキャラクターアプリを求め、月額プランを受け入れられる方。",
          "**強力なGPUを持たない方**で、クラウドとクレジット制を許容し、無料のLiteから始めたい方。",
          "**カスタマイズ好きな方**で、同じキャラクターにゲーム連携・スクリプト・C# SDKを組み合わせたい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "対応OS": "Mac、Windows、Linux、Web",
            "価格／ライセンス": "無料／AGPL 3.0",
            "主な違い": "ロアブックを備えたオープンソースのロールプレイ用フロントエンド。別途モデルのバックエンドが必要"
          },
          {
            "アプリ": "[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Live2Dアバター付きの自己ホスト型音声コンパニオン。各構成要素をローカルまたはクラウドにできる"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "対応OS": "Web、Mac、Windows、Linux",
            "価格／ライセンス": "無料／GPL 3.0",
            "主な違い": "モデルのバックエンドに接続する、モバイル向けのロールプレイ用フロントエンド"
          }
        ],
        "note": "選ぶ前に、各アプリのページで最新の価格・ライセンス・対応OSを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "有料プランを解約すると、手元のバージョンはどうなりますか？",
            "a": "トップページによれば、ダウンロード済みのVoxta Fullとクレジットは残りますが、新バージョンと毎月の新規クレジットには有効な購読が必要です。"
          },
          {
            "q": "VoxtaはMacやiPhoneで動きますか？",
            "a": "いいえ。トップページはmacOSとiOSを未提供としています。Linuxでは動作しますが、画面キャプチャなどWindows専用の機能が一部使えません。"
          },
          {
            "q": "自分の言語モデルをVoxtaで使えますか？",
            "a": "ドキュメントによれば、Voxtaはllama.cppやExLlamaV3などのローカル実行基盤と、OpenAIやAnthropicなどのクラウド提供元をモジュールで接続でき、キャラクターごとに切り替えられます。"
          },
          {
            "q": "困ったときの問い合わせ先は？",
            "a": "Voxtaは[Discordサーバー](https://discord.gg/voxta)、Patreonページ、ドキュメント、[info@voxta.ai](mailto:info@voxta.ai)を連絡先として挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Voxtaは、頻繁に更新され連携も豊富な、音声重視のキャラクターアプリです。無料プランは開発元のクラウドを使い、ローカルAIは有料プランと、実際にはNVIDIA製グラフィックスカードが前提という区分を明確にしています。一方で、ソフトウェアはプロプライエタリで、コミュニティハブには成人向け素材が含まれ、Mac版・iPhone版はありません。自分のGPUで音声付きキャラクターチャットをしたいWindowsユーザーや、開発元のクラウドで構わない方に向きます。オープンソースやMac対応のツールが必要な方は、上の代替候補を見てください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Voxtaサイト](https://voxta.ai) — 製品説明、プラン、FAQ。2026年12月25日に確認。",
          "[Voxtaプライバシーポリシー](https://voxta.ai/privacy) — 2026年9月28日更新。運営会社、データの扱い、処理委託先。",
          "[Voxta利用規約](https://voxta.ai/terms) — 2026年12月15日更新。ライセンス、請求、仲裁。",
          "[Voxtaドキュメント](https://doc.voxta.ai) — インストール、ハードウェア、FAQのページと、Content Hubの格付け・安全のページ。",
          "[VoxtaのTelegramチャンネル](https://t.me/s/voxta_ai) — バージョン1.12.0、1.13.1、1.13.2のリリース告知。",
          "[Voxtaドキュメント：インストール・初回会話・トラブルシューティング](https://doc.voxta.ai/docs/server/get-started/install) — 2027年1月1日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[SillyTavernレビュー](/ja/local-llms/sillytavern-review) — キャラクターチャットとロールプレイ向けのオープンソースのフロントエンド。",
          "[Open-LLM-VTuberレビュー](/ja/power-local-llm/open-llm-vtuber-review) — Live2Dアバター付きの自己ホスト型音声コンパニオン。",
          "[RisuAIレビュー](/ja/power-local-llm/risuai-review) — モバイル向けのロールプレイ用フロントエンド。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。"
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
    "title": "Voxta 评测：还能处理文件的语音 AI 角色",
    "seoTitle": "Voxta 评测：会处理文件的语音 AI 伙伴",
    "intro": "Voxta 是 [Voxta LLC](https://voxta.ai) 推出的 Windows 和 Linux 应用，可在你自己的电脑或 Voxta Cloud 上运行带语音、记忆和工具的 AI 角色。 本评测基于 Voxta 官网、文档、隐私政策、使用条款和开发方的版本公告（1.13.2 版，2026 年 11 月 25 日发布公告）。",
    "metaDescription": "Voxta 评测：可以语音对话的 AI 角色，据开发方说还能处理你的文件。免费 Lite 方案、本地 AI 选项、设置步骤与硬件要求一次看清。",
    "twitterDescription": "Voxta 评测：可以语音对话的 AI 角色，据开发方说还能处理你的文件。免费 Lite 方案、本地 AI 选项、设置步骤与硬件要求一次看清。",
    "audience": "想在自己电脑上使用语音交互 AI 角色应用，并想了解哪些功能在本地运行、价格多少、开发方文件如何说明数据与内容的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Voxta 评测",
    "targetKeywords": [
      "voxta 评测",
      "voxta ai 伴侣",
      "voxta 本地 ai",
      "voxta lite 免费",
      "voxta nvidia 显卡",
      "voxta 对比 sillytavern"
    ],
    "leadAnswerBlock": "**Voxta 的 AI 角色不只会聊天：据开发方介绍，你可以用语音与它们交谈，它们还能在工作区读写文件、搜索网络并调用 MCP 工具。** **Voxta（1.13.2 版）是 Voxta LLC 推出的 Windows 和 Linux 应用；免费的 Lite 方案在 Voxta Cloud 上运行，本地 AI 需要付费方案和显卡，文档称 NVIDIA 显卡最省事。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Voxta 能完全在我自己的电脑上运行吗？",
        "answer": "据开发方说明，付费方案可以：Voxta Full 包含本地 AI，文档补充说，完全本地的配置需要 NVIDIA 显卡，AMD 显卡则需借助另外的 KoboldCpp 程序。免费的 Lite 方案只在 Voxta Cloud 上运行。",
        "bullets": [
          "亮点：据开发方介绍，与你语音对话的角色还能读写工作区里的文件。",
          "文档提到的本地运行组件：面向 NVIDIA 显卡的 ExLlamaV3 和 llama.cpp。",
          "文档把 12 GB 显存视为完全本地配置比较舒适的起点。",
          "Windows 10 或 11 提供完整桌面应用；没有 macOS 或 iOS 版本。",
          "付费方案每月 $6 起；免费 Lite 方案每月提供 650 云端额度。"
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
        "label": "安装 Voxta 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Voxta 是什么？",
        "anchor": "what-is-voxta"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "Voxta 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "功能",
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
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
            "text": "Voxta 是一款 Windows 和 Linux 应用，可在你自己的硬件或 Voxta Cloud 上运行带语音、记忆和工具的 AI 角色。"
          },
          {
            "type": "plain-terms",
            "text": "你安装应用，选择语言模型、声音和语音识别服务，然后与角色对话；免费方案使用开发方的云端，付费方案增加本地模型。"
          }
        ],
        "items": [
          "1.13.2 版于 2026 年 11 月 25 日在 Voxta 的 Telegram 频道发布公告，此前 1.13.1 版于 11 月 20 日、1.12.0 版于 10 月 14 日发布。",
          "本地 AI：需付费方案和显卡，最好是 NVIDIA；免费的 Lite 方案使用 Voxta Cloud。",
          "平台：Windows 10 和 11、Linux，以及面向订阅用户的 Android 应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026 年 12 月 25 日阅读的 Voxta 官网、文档、隐私政策、使用条款和版本公告。PromptQuorum 没有安装、运行或测量过 Voxta。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Voxta 之前",
        "content": [
          "**Voxta 的免费方案不在你的电脑上运行 AI，其社区内容库还包含成人分级内容；下载前请先确认这两点。**"
        ],
        "items": [
          "免费方案：免费的 Lite 方案只在 [Voxta Cloud](https://voxta.ai) 上运行，本地 AI 属于 Voxta Full，随付费方案提供。",
          "已知限制：据[硬件指南](https://doc.voxta.ai/docs/server/hardware)，完全本地的配置需要 GPU，NVIDIA 最顺畅，12 GB 显存是舒适起点，AMD 只能通过 KoboldCpp 搭配 ROCm。",
          "注意：[Content Hub 规则](https://doc.voxta.ai/docs/hub/ratings)把社区角色分级到露骨级别，浏览需确认年满 18 岁；文档还列出可根据短样本克隆声音的语音服务，请只使用你有权使用的声音。",
          "请阅读[使用条款](https://voxta.ai/terms)：其中约定在怀俄明州进行强制仲裁，并把责任上限定为 $500 与你过去 24 个月支出两者中的较高者。该许可仅限个人使用：企业部署、自助终端和转售需要另行取得商业许可。",
          "替代方案：[SillyTavern](/zh/local-llms/sillytavern-review)、[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review) 或 [RisuAI](/zh/power-local-llm/risuai-review)。"
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "Voxta 是什么？",
        "content": [
          "**Voxta 是一个用于与 AI 角色进行语音和文字聊天的 AI 编排平台。** 据其文档，你编写角色，选择语言模型、声音和语音识别，由 Voxta 负责驱动对话；同一批角色既可用本地模型，也可用 Voxta Cloud。",
          "据其[隐私政策](https://voxta.ai/privacy)，开发方是位于美国怀俄明州谢里登的 Voxta LLC。首页介绍了三种用法：与角色对话、给它配备含文件和工具的工作区、玩故事，另有 Minecraft、Elite Dangerous、Cyberpunk 2077 等游戏集成。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**登录后即可从 Voxta 门户下载；Windows 提供完整应用，免费的 Lite 版无需绑定银行卡。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Windows",
            "获取方式": "[从门户下载](https://portal.voxta.ai/downloads/voxta-server)：桌面应用或免费 Lite"
          },
          {
            "选项": "Linux",
            "获取方式": "桌面应用（.deb 或 .tar.gz）或浏览器访问的服务器"
          },
          {
            "选项": "Android",
            "获取方式": "门户提供的 APK，仅限订阅用户"
          },
          {
            "选项": "macOS 和 iOS",
            "获取方式": "暂无版本"
          },
          {
            "选项": "官网",
            "获取方式": "[voxta.ai](https://voxta.ai)"
          },
          {
            "选项": "文档",
            "获取方式": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "选项": "使用条款",
            "获取方式": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "选项": "源代码",
            "获取方式": "条款称为专有软件；仅 SDK 公开"
          }
        ],
        "note": "评测版本：1.13.2，于 2026 年 11 月 25 日在 Voxta 的 [Telegram 频道](https://t.me/s/voxta_ai)发布公告，是找到的最新更新。登录支持 Google、Patreon 或 Discord；文档称首次下载时 Windows SmartScreen 可能给出警告。"
      },
      "setup": {
        "id": "setup",
        "title": "Voxta 设置步骤",
        "content": [
          "**步骤依据 Voxta 的安装文档和首次对话文档。**"
        ],
        "numberedItems": [
          "登录 [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server)，下载适合你系统的版本：Lite 免费，完整版需要订阅。",
          "运行安装程序。文档称 Windows SmartScreen 可能给出警告，并给出“更多信息”再“仍要运行”的操作；仅对从门户下载的文件这样做。",
          "启动 Voxta，确认已成年并接受条款，创建带密码的个人资料；加密为可选项。",
          "在设置向导中选择“Use Voxta Cloud”，或选择“Set up manually”，挑选文本、语音和转写的本地模块。",
          "等待模块安装完成；本地语言模型可以现在下载，也可以首次使用时下载。",
          "打开 Chat 下的 Characters，选择或新建角色，点击 Start Chat，打字或说话即可。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**Voxta Cloud 只需普通配置的电脑，而完全本地的配置需要 NVIDIA 显卡。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "云端使用",
            "资料说明": "近约 5 年内的电脑，8 GB 内存，无需 GPU，需联网"
          },
          {
            "项目": "本地使用",
            "资料说明": "语言模型需要 GPU；NVIDIA 最顺畅"
          },
          {
            "项目": "显存",
            "资料说明": "8 GB 小模型 / 12 GB 舒适 / 24 GB 可用 30B 以上"
          },
          {
            "项目": "AMD 显卡",
            "资料说明": "可通过外部 KoboldCpp 搭配 ROCm"
          },
          {
            "项目": "操作系统",
            "资料说明": "Windows 10/11、Linux x64 或 arm64、Android 8+"
          },
          {
            "项目": "账号",
            "资料说明": "用 Google、Patreon 或 Discord 登录门户"
          }
        ],
        "note": "显存分档是文档给出的粗略参考，量化方式和上下文长度会改变它。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "任务",
          "文档中的选项",
          "运行位置"
        ],
        "rows": [
          {
            "任务": "语言模型",
            "文档中的选项": "llama.cpp 或 ExLlamaV3",
            "运行位置": "NVIDIA 显卡"
          },
          {
            "任务": "语言模型",
            "文档中的选项": "ROCm 版 KoboldCpp",
            "运行位置": "AMD 显卡"
          },
          {
            "任务": "语音",
            "文档中的选项": "Coqui XTTS 或 Kokoro",
            "运行位置": "你的电脑"
          },
          {
            "任务": "语音转写",
            "文档中的选项": "Vosk 或 WhisperLive",
            "运行位置": "你的电脑"
          },
          {
            "任务": "以上三项",
            "文档中的选项": "Voxta Cloud",
            "运行位置": "开发方服务器"
          }
        ],
        "note": "本地模块属于完整版；Voxta Lite 不含任何本地模块。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "价格",
        "content": [
          "**Voxta Lite 免费且仅限云端；五档付费方案加入含本地 AI 的 Voxta Full 和每月的额度。**"
        ],
        "columns": [
          "方案",
          "价格（USD，按月）",
          "云端额度"
        ],
        "rows": [
          {
            "方案": "Lite",
            "价格（USD，按月）": "$0",
            "云端额度": "每月 650，起始 850"
          },
          {
            "方案": "User",
            "价格（USD，按月）": "$6",
            "云端额度": "每月 2,750"
          },
          {
            "方案": "Companion",
            "价格（USD，按月）": "$12",
            "云端额度": "每月 7,500"
          },
          {
            "方案": "Ultimate",
            "价格（USD，按月）": "$24",
            "云端额度": "每月 20,000"
          },
          {
            "方案": "Elite",
            "价格（USD，按月）": "$48",
            "云端额度": "每月 45,000"
          },
          {
            "方案": "Supreme",
            "价格（USD，按月）": "$99",
            "云端额度": "每月 110,000"
          }
        ],
        "note": "价格为 voxta.ai 在 2026 年 12 月 25 日列出的美元价格。订阅额度最多可顺延两个月，免费额度每月重置，更新需要有效订阅，取消后可继续使用已下载的版本。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能来自 Voxta 官网或文档。**"
        ],
        "items": [
          "**语音聊天。** 据首页，支持语音输入输出、句中打断、跨对话的长期记忆，以及按需读取图像。",
          "**工作模式。** 角色可在工作区中读写文件、运行 Claude Code 或 OpenAI Codex、搜索网页并调用 MCP 工具。",
          "**故事。** 场景、地点和舞台编辑器，可玩视觉小说式的内容，带语音和生成图像。",
          "**模型与声音。** 本地运行组件 ExLlamaV3 和 llama.cpp、面向 AMD 的 KoboldCpp、云端服务商，以及 ElevenLabs、Fish Audio 或本地引擎等语音服务。",
          "**游戏与扩展。** 与 Minecraft、Elite Dangerous、Discord 和 Cyberpunk 2077 的集成，另有 C# SDK 和 Python 模块。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**语音交谈。** 与角色对话，并可在它说话中途插话引导话题。",
          "**处理文件。** 据官网首页介绍，给角色一个工作区，让它阅读并修改文档。",
          "**演一段故事。** 编写包含地点和角色的场景，像视觉小说一样游玩。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**安装到路径含空格的文件夹。** [故障排除页面](https://doc.voxta.ai/docs/server/troubleshooting)指出这样 Voxta 无法启动。",
          "**选用超过显存的模型。** 模型会溢出到系统内存，回复变慢；换更小或量化程度更高的模型。",
          "**把 Data 文件夹复制到另一台电脑。** 保存的 API 密钥与原机器绑定，需要重新输入。",
          "**磁盘空间不足。** 文档提醒，每个本地语言或语音模型都可能占用数十 GB。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Voxta 的隐私政策称软件以本地优先为原则：默认情况下，语音输入、对话和 AI 工作流都在你的硬件上处理，开发方不传输也不监控本地交互。** 首页补充说，使用本地模型时你的对话不会离开你的电脑。",
          "Voxta Cloud 则不同：政策称其服务运行在美国和德国的 Microsoft Azure 上，保存登录标识、使用记录和账单数据，但不保存提示词或回复，并列出 Deepgram、ElevenLabs、Cartesia、UnrealSpeech、OpenRouter 和 RunPod 等子处理方。你接入的第三方 API 适用其各自的政策，服务器遥测为可选。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是 Voxta 自己的说法，不是审计结果。该政策最后更新于 2026 年 9 月 28 日。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**拥有 NVIDIA 显卡（约 12 GB 显存）的 Windows 用户**，想用本地模型运行语音优先的角色应用，并接受按月付费。",
          "**没有高性能 GPU 的用户**，可以接受云端后端和额度制，想从免费的 Lite 开始。",
          "**喜欢折腾的用户**，想围绕同一批角色使用游戏集成、脚本和 C# SDK。"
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
            "应用": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格 / 许可": "免费 / AGPL 3.0",
            "主要区别": "带设定书的开源角色扮演前端；需要另外的模型后端"
          },
          {
            "应用": "[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "带 Live2D 形象的自托管语音伙伴；各组件可本地或云端"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "网页、Mac、Windows、Linux",
            "价格 / 许可": "免费 / GPL 3.0",
            "主要区别": "适合手机的角色扮演前端，可连接各类模型后端"
          }
        ],
        "note": "选择前请在各应用自己的页面核对最新价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "取消付费方案后，我手里的版本会怎样？",
            "a": "据首页，你会保留已下载的 Voxta Full 和已有额度，但新版本和每月新额度需要有效订阅。"
          },
          {
            "q": "Voxta 能在 Mac 或 iPhone 上运行吗？",
            "a": "不能。首页把 macOS 和 iOS 标为暂未提供；Linux 可用，但缺少屏幕捕获等少数 Windows 专属功能。"
          },
          {
            "q": "我能在 Voxta 中使用自己的语言模型吗？",
            "a": "据文档，Voxta 通过模块接入 llama.cpp、ExLlamaV3 等本地运行组件，以及 OpenAI、Anthropic 等云端服务商，并可按角色切换。"
          },
          {
            "q": "遇到问题去哪里求助？",
            "a": "Voxta 列出的联系渠道有 [Discord 服务器](https://discord.gg/voxta)、Patreon 页面、文档和 [info@voxta.ai](mailto:info@voxta.ai)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Voxta 是一款更新频繁、集成丰富的语音优先角色应用，并清楚说明了分工：免费方案使用开发方的云端，本地 AI 则随付费方案提供，实际上还要有 NVIDIA 显卡。不足之处在于软件为专有软件、社区内容库含成人分级内容、没有 Mac 或 iPhone 版本。它适合想在自己的 GPU 上进行语音角色聊天、或愿意使用开发方云端的 Windows 用户；需要开源或 Mac 工具的读者请看上面的替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Voxta 官网](https://voxta.ai) — 产品介绍、方案和常见问题，阅读于 2026 年 12 月 25 日。",
          "[Voxta 隐私政策](https://voxta.ai/privacy) — 最后更新于 2026 年 9 月 28 日；公司信息、数据处理和子处理方。",
          "[Voxta 使用条款](https://voxta.ai/terms) — 最后更新于 2026 年 12 月 15 日；许可、计费和仲裁。",
          "[Voxta 文档](https://doc.voxta.ai) — 安装、硬件和常见问题页面，以及 Content Hub 的分级与安全页面。",
          "[Voxta 的 Telegram 频道](https://t.me/s/voxta_ai) — 1.12.0、1.13.1 和 1.13.2 版的发布公告。",
          "[Voxta 文档：安装、首次对话与故障排除](https://doc.voxta.ai/docs/server/get-started/install) — 2027 年 1 月 1 日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[SillyTavern 评测](/zh/local-llms/sillytavern-review) — 用于角色聊天和角色扮演的开源前端。",
          "[Open-LLM-VTuber 评测](/zh/power-local-llm/open-llm-vtuber-review) — 带 Live2D 形象的自托管语音伙伴。",
          "[RisuAI 评测](/zh/power-local-llm/risuai-review) — 适合手机的角色扮演前端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "مراجعة Voxta: شخصيات صوتية تعمل أيضًا على ملفاتك",
    "seoTitle": "مراجعة Voxta: رفيق صوتي يعمل على ملفاتك",
    "intro": "Voxta تطبيق لنظامي Windows وLinux من شركة [Voxta LLC](https://voxta.ai) يشغّل شخصيات ذكاء اصطناعي بصوت وذاكرة وأدوات، على حاسوبك أو على Voxta Cloud. تستند هذه المراجعة إلى موقع Voxta ووثائقه وسياسة الخصوصية والشروط وإعلانات الإصدارات من المطوّر (الإصدار 1.13.2، أُعلن عنه في 25 نوفمبر 2026).",
    "metaDescription": "مراجعة Voxta: شخصيات ذكاء اصطناعي تحدثها صوتيًا وتعمل على ملفاتك بحسب المطوّر. خطة Lite مجانية وخيارات الذكاء المحلي وخطوات الإعداد.",
    "twitterDescription": "مراجعة Voxta: شخصيات ذكاء اصطناعي تحدثها صوتيًا وتعمل على ملفاتك بحسب المطوّر. خطة Lite مجانية وخيارات الذكاء المحلي وخطوات الإعداد.",
    "audience": "من يريدون تطبيق شخصيات ذكاء اصطناعي صوتيًا على حاسوبهم الخاص ويحتاجون إلى معرفة ما يعمل محليًا وكم يكلّف وماذا تقول وثائق المطوّر عن البيانات والمحتوى.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Voxta",
    "targetKeywords": [
      "مراجعة voxta",
      "voxta رفيق ذكاء اصطناعي",
      "voxta ذكاء اصطناعي محلي",
      "voxta lite مجاني",
      "voxta بطاقة nvidia",
      "voxta مقابل sillytavern"
    ],
    "leadAnswerBlock": "**شخصيات Voxta تفعل أكثر من الدردشة: بحسب المطوّر تتحدث معها صوتيًا، ويمكنها أيضًا قراءة الملفات وتعديلها في مساحة عمل والبحث في الويب واستخدام أدوات MCP.** **Voxta (الإصدار 1.13.2) تطبيق لنظامي Windows وLinux من Voxta LLC؛ تعمل خطة Lite المجانية على Voxta Cloud، ويحتاج الذكاء المحلي إلى خطة مدفوعة وبطاقة رسوميات، وNVIDIA هي الأسهل بحسب الوثائق.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن تشغيل Voxta بالكامل على حاسوبي؟",
        "answer": "نعم مع خطة مدفوعة بحسب المطوّر: تتضمن Voxta Full الذكاء الاصطناعي المحلي، وتضيف الوثائق أن الإعداد المحلي بالكامل يحتاج بطاقة رسوميات من NVIDIA، أو بطاقة AMD عبر برنامج KoboldCpp المنفصل. أما خطة Lite المجانية فتعمل على Voxta Cloud فقط.",
        "bullets": [
          "ما يميّزه: بحسب المطوّر يمكن للشخصية التي تتحدث معها أن تقرأ الملفات في مساحة العمل وتعدّلها.",
          "محركات التشغيل المحلية المذكورة في الوثائق: ExLlamaV3 وllama.cpp لبطاقات NVIDIA.",
          "تعدّ الوثائق 12 GB من ذاكرة الفيديو بداية مريحة للإعداد المحلي بالكامل.",
          "يحصل Windows 10 أو 11 على تطبيق سطح المكتب الكامل؛ ولا توجد نسخة لنظامي macOS أو iOS.",
          "تبدأ الخطط المدفوعة من $6 شهريًا؛ وتمنح خطة Lite المجانية 650 رصيدًا سحابيًا في الشهر."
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
        "label": "قبل تثبيت Voxta",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Voxta؟",
        "anchor": "what-is-voxta"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Voxta",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "المزايا",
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
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Voxta تطبيق لنظامي Windows وLinux يشغّل شخصيات ذكاء اصطناعي بصوت وذاكرة وأدوات، إما على عتادك أو على Voxta Cloud."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتختار نموذجًا لغويًا وصوتًا وخدمة للتعرّف على الكلام ثم تتحدث مع شخصية؛ تستخدم الخطة المجانية سحابة المطوّر، وتضيف الخطط المدفوعة النماذج المحلية."
          }
        ],
        "items": [
          "أُعلن عن الإصدار 1.13.2 على قناة Telegram الخاصة بـ Voxta في 25 نوفمبر 2026، بعد 1.13.1 في 20 نوفمبر و1.12.0 في 14 أكتوبر.",
          "الذكاء المحلي: خطة مدفوعة وبطاقة رسوميات، ويفضل NVIDIA؛ وخطة Lite المجانية تستخدم Voxta Cloud.",
          "المنصات: Windows 10 و11 وLinux وتطبيق Android للمشتركين."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع Voxta ووثائقه وسياسة الخصوصية والشروط وإعلانات الإصدارات، التي قرأناها في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Voxta أو تشغيله أو قياس أدائه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Voxta",
        "content": [
          "**لا تشغّل خطة Voxta المجانية الذكاء الاصطناعي على حاسوبك، ويضم مركز المجتمع مواد للبالغين، لذا تحقق من الأمرين قبل التنزيل.**"
        ],
        "items": [
          "الخطة المجانية: خطة Lite المجانية تعمل على [Voxta Cloud](https://voxta.ai) فقط، والذكاء الاصطناعي المحلي جزء من Voxta Full المرفقة بالخطط المدفوعة.",
          "قيد معروف: وفق [دليل العتاد](https://doc.voxta.ai/docs/server/hardware) يحتاج الإعداد المحلي بالكامل إلى GPU؛ وNVIDIA هي الطريق السلس، و12 GB من ذاكرة الفيديو بداية مريحة، وAMD فقط عبر KoboldCpp مع ROCm.",
          "احذر: تصنّف [قواعد Content Hub](https://doc.voxta.ai/docs/hub/ratings) شخصيات المجتمع حتى مستوى صريح يتطلب تأكيد بلوغ 18 عامًا، كما تذكر الوثائق خدمات صوتية تستطيع استنساخ صوت من عيّنة قصيرة، فاستخدم فقط أصواتًا لديك الحق في استخدامها.",
          "اقرأ [الشروط](https://voxta.ai/terms): فهي تنص على تحكيم إلزامي في وايومنغ وتحدّد المسؤولية بالأكبر بين $500 وما أنفقته في آخر 24 شهرًا. الترخيص للاستخدام الشخصي: يتطلب النشر في المؤسسات وأجهزة الأكشاك وإعادة البيع ترخيصًا تجاريًا منفصلًا.",
          "البدائل: [SillyTavern](/ar/local-llms/sillytavern-review) أو [Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review) أو [RisuAI](/ar/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "ما هو Voxta؟",
        "content": [
          "**Voxta منصة لتنسيق الذكاء الاصطناعي للمحادثات الصوتية والنصية مع شخصيات الذكاء الاصطناعي.** وفق وثائقه، تكتب شخصية وتختار النموذج اللغوي والصوت والتعرّف على الكلام، ويتولى Voxta إدارة المحادثة؛ وتعمل الشخصيات نفسها مع نماذج محلية أو مع Voxta Cloud.",
          "الجهة المطوّرة هي Voxta LLC في شيريدان بولاية وايومنغ بحسب [سياسة الخصوصية](https://voxta.ai/privacy). تصف الصفحة الرئيسية ثلاثة استخدامات: التحدث مع شخصية، ومنحها مساحة عمل فيها ملفات وأدوات، ولعب القصص، إضافة إلى تكاملات مع ألعاب مثل Minecraft وElite Dangerous وCyberpunk 2077."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل Voxta من بوابة Voxta بعد تسجيل الدخول؛ ويحصل Windows على التطبيق الكامل، ولا تتطلب نسخة Lite المجانية بطاقة دفع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[التنزيل من البوابة](https://portal.voxta.ai/downloads/voxta-server): تطبيق سطح المكتب أو Lite المجاني"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "تطبيق سطح المكتب (.deb أو .tar.gz) أو خادم عبر المتصفح"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "ملف APK من البوابة، للمشتركين فقط"
          },
          {
            "الخيار": "macOS وiOS",
            "طريقة الحصول": "لا توجد نسخة متاحة بعد"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[voxta.ai](https://voxta.ai)"
          },
          {
            "الخيار": "الوثائق",
            "طريقة الحصول": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "الخيار": "الشروط",
            "طريقة الحصول": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "مملوكة وفق الشروط؛ حزم SDK فقط عامة"
          }
        ],
        "note": "الإصدار الذي راجعناه: 1.13.2، أُعلن عنه في 25 نوفمبر 2026 على [قناة Telegram](https://t.me/s/voxta_ai) الخاصة بـ Voxta، وهو آخر تحديث وجدناه. يتم تسجيل الدخول عبر Google أو Patreon أو Discord، وتقول الوثائق إن Windows SmartScreen قد ينبّه إلى المثبّت عند أول تنزيل."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Voxta",
        "content": [
          "**تتبع الخطوات وثائق التثبيت والمحادثة الأولى لدى Voxta.**"
        ],
        "numberedItems": [
          "سجّل الدخول في [portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server) ونزّل النسخة المناسبة لنظامك: Lite مجانية والتطبيق الكامل يتطلب اشتراكًا.",
          "شغّل المثبّت. تقول الوثائق إن Windows SmartScreen قد ينبّه إليه وتذكر «مزيد من المعلومات» ثم «التشغيل على أي حال»؛ افعل ذلك فقط لملف من البوابة.",
          "افتح Voxta وأكّد أنك بالغ ووافق على الشروط وأنشئ ملفًا شخصيًا بكلمة مرور؛ التشفير اختياري.",
          "في معالج الإعداد اختر Use Voxta Cloud، أو Set up manually ثم وحدات محلية للنص والصوت والتفريغ.",
          "انتظر تثبيت الوحدات؛ ونزّل النموذج اللغوي المحلي الآن أو عند أول استخدام.",
          "افتح Chat ثم Characters واختر شخصية أو أنشئها واضغط Start Chat، ثم اكتب أو تحدّث."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج Voxta Cloud إلى حاسوب متواضع فقط، بينما يحتاج الإعداد المحلي بالكامل إلى بطاقة رسوميات NVIDIA.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "الاستخدام السحابي",
            "ما تقوله المصادر": "حاسوب من آخر ~5 سنوات، ذاكرة 8 GB، دون GPU، إنترنت"
          },
          {
            "البند": "الاستخدام المحلي",
            "ما تقوله المصادر": "GPU للنموذج اللغوي؛ NVIDIA هي الطريق السلس"
          },
          {
            "البند": "ذاكرة الفيديو",
            "ما تقوله المصادر": "8 GB نماذج صغيرة / 12 GB مريح / 24 GB لنماذج 30B+"
          },
          {
            "البند": "بطاقات AMD",
            "ما تقوله المصادر": "ممكنة عبر KoboldCpp خارجي مع ROCm"
          },
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows 10/11 وLinux x64 أو arm64 وAndroid 8+"
          },
          {
            "البند": "الحساب",
            "ما تقوله المصادر": "تسجيل الدخول إلى البوابة عبر Google أو Patreon أو Discord"
          }
        ],
        "note": "مستويات ذاكرة الفيديو دليل تقريبي من الوثائق، ويغيّرها نوع التكميم وطول السياق."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المهمة",
          "الخيار في الوثائق",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "المهمة": "النموذج اللغوي",
            "الخيار في الوثائق": "llama.cpp أو ExLlamaV3",
            "مكان التشغيل": "بطاقة NVIDIA"
          },
          {
            "المهمة": "النموذج اللغوي",
            "الخيار في الوثائق": "KoboldCpp مع ROCm",
            "مكان التشغيل": "بطاقة AMD"
          },
          {
            "المهمة": "الصوت",
            "الخيار في الوثائق": "Coqui XTTS أو Kokoro",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "المهمة": "التفريغ",
            "الخيار في الوثائق": "Vosk أو WhisperLive",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "المهمة": "الثلاثة",
            "الخيار في الوثائق": "Voxta Cloud",
            "مكان التشغيل": "خوادم المطوّر"
          }
        ],
        "note": "الوحدات المحلية تخص التطبيق الكامل؛ ولا تتضمن Voxta Lite أيًّا منها."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "الأسعار",
        "content": [
          "**Voxta Lite مجانية وسحابية فقط؛ وتضيف الخطط المدفوعة الخمس Voxta Full مع الذكاء الاصطناعي المحلي وحصة شهرية من الأرصدة.**"
        ],
        "columns": [
          "الخطة",
          "السعر (USD، شهريًا)",
          "الأرصدة السحابية"
        ],
        "rows": [
          {
            "الخطة": "Lite",
            "السعر (USD، شهريًا)": "$0",
            "الأرصدة السحابية": "650 شهريًا، و850 عند البدء"
          },
          {
            "الخطة": "User",
            "السعر (USD، شهريًا)": "$6",
            "الأرصدة السحابية": "2,750 شهريًا"
          },
          {
            "الخطة": "Companion",
            "السعر (USD، شهريًا)": "$12",
            "الأرصدة السحابية": "7,500 شهريًا"
          },
          {
            "الخطة": "Ultimate",
            "السعر (USD، شهريًا)": "$24",
            "الأرصدة السحابية": "20,000 شهريًا"
          },
          {
            "الخطة": "Elite",
            "السعر (USD، شهريًا)": "$48",
            "الأرصدة السحابية": "45,000 شهريًا"
          },
          {
            "الخطة": "Supreme",
            "السعر (USD، شهريًا)": "$99",
            "الأرصدة السحابية": "110,000 شهريًا"
          }
        ],
        "note": "الأسعار بالدولار الأمريكي كما وردت في voxta.ai بتاريخ 25 ديسمبر 2026. تُرحَّل أرصدة الاشتراك حتى شهرين، وتُعاد الأرصدة المجانية كل شهر، وتتطلب التحديثات اشتراكًا نشطًا، وبعد الإلغاء تحتفظ بالنسخة التي نزّلتها."
      },
      "features": {
        "id": "key-features",
        "title": "المزايا",
        "content": [
          "**هذه المزايا مذكورة في موقع Voxta أو وثائقه.**"
        ],
        "items": [
          "**المحادثة الصوتية.** إدخال وإخراج صوتي مع إمكانية المقاطعة في منتصف الجملة، وذاكرة طويلة المدى عبر المحادثات، وفهم الصور عند الطلب، بحسب الصفحة الرئيسية.",
          "**وضع العمل.** تستطيع الشخصيات قراءة الملفات وتحريرها في مساحة عمل، وتشغيل Claude Code أو OpenAI Codex، والبحث في الويب واستدعاء أدوات MCP.",
          "**القصص.** سيناريوهات وأماكن ومحرر مشاهد للّعب بأسلوب الرواية المرئية، مع أصوات وصور مولَّدة.",
          "**النماذج والأصوات.** محركات محلية ExLlamaV3 وllama.cpp، وKoboldCpp لبطاقات AMD، ومزوّدون سحابيون، وخدمات صوتية مثل ElevenLabs وFish Audio أو محركات محلية.",
          "**الألعاب والإضافات.** تكاملات مع Minecraft وElite Dangerous وDiscord وCyberpunk 2077، إضافة إلى SDK بلغة C# ووحدات Python."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**التحدث صوتيًا.** حادث شخصية وقاطعها في منتصف الجملة لتوجيه الحديث.",
          "**العمل على الملفات.** بحسب الصفحة الرئيسية امنح الشخصية مساحة عمل واطلب منها قراءة مستند وتعديله.",
          "**لعب قصة.** اكتب سيناريو بأماكن وشخصيات والعبه كرواية مرئية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت في مجلد يحتوي مساره على مسافات.** تقول [صفحة استكشاف الأخطاء](https://doc.voxta.ai/docs/server/troubleshooting) إن Voxta لا يعمل من مسار كهذا.",
          "**اختيار نموذج أكبر من ذاكرة الفيديو.** ينتقل إلى ذاكرة النظام فتبطؤ الردود؛ اختر نموذجًا أصغر أو أكثر ضغطًا.",
          "**نسخ مجلد Data إلى حاسوب آخر.** مفاتيح API المحفوظة مرتبطة بالجهاز الأصلي وستحتاج إلى إدخالها من جديد.",
          "**نقص مساحة القرص.** تشير الوثائق إلى أن كل نموذج محلي لغوي أو صوتي قد يشغل عشرات الغيغابايت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة خصوصية Voxta إن البرنامج «محلي أولًا»: افتراضيًا تُعالَج الأوامر الصوتية والمحادثات وسير عمل الذكاء الاصطناعي على عتادك، ولا يرسل المطوّر التفاعلات المحلية ولا يراقبها.** وتضيف الصفحة الرئيسية أنه مع النماذج المحلية لا تغادر محادثاتك جهازك.",
          "يختلف Voxta Cloud: تقول السياسة إن خدماته تعمل على Microsoft Azure في الولايات المتحدة وألمانيا، وإنه يخزّن معرّفات تسجيل الدخول وسجلات الاستخدام وبيانات الفوترة دون الأوامر أو الردود، وتذكر معالجين فرعيين منهم Deepgram وElevenLabs وCartesia وUnrealSpeech وOpenRouter وRunPod. وتخضع واجهات API الخارجية التي تربطها لسياساتها الخاصة، وقياس الاستخدام عن بُعد في الخادم اختياري."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من Voxta وليست نتائج تدقيق. آخر تحديث للسياسة كان في 28 سبتمبر 2026."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Windows ببطاقة NVIDIA (نحو 12 GB من ذاكرة الفيديو)** الذين يريدون تطبيق شخصيات صوتيًا بنماذج محلية ويقبلون خطة شهرية.",
          "**من لا يملكون GPU قوية** ويقبلون خلفية سحابية وأرصدة ويريدون البدء بخطة Lite المجانية.",
          "**هواة التعديل** الذين يريدون تكاملات الألعاب والبرمجة النصية وSDK بلغة C# حول الشخصيات نفسها."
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
            "التطبيق": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "المنصات": "Mac وWindows وLinux وويب",
            "السعر / الترخيص": "مجاني / AGPL 3.0",
            "الفرق الرئيسي": "واجهة مفتوحة المصدر للعب الأدوار مع دفاتر المعرفة؛ تحتاج خلفية نموذج منفصلة"
          },
          {
            "التطبيق": "[Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "رفيق صوتي مستضاف ذاتيًا بصورة Live2D؛ ويمكن أن يكون كل جزء محليًا أو سحابيًا"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "ويب وMac وWindows وLinux",
            "السعر / الترخيص": "مجاني / GPL 3.0",
            "الفرق الرئيسي": "واجهة للعب الأدوار مناسبة للهاتف تتصل بخلفيات النماذج"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ماذا يحدث لنسختي إذا ألغيت خطة مدفوعة؟",
            "a": "بحسب الصفحة الرئيسية، تحتفظ بنسخة Voxta Full التي نزّلتها وبأرصدتك، لكن الإصدارات الجديدة والأرصدة الشهرية الجديدة تتطلب اشتراكًا نشطًا."
          },
          {
            "q": "هل يعمل Voxta على Mac أو iPhone؟",
            "a": "لا. تذكر الصفحة الرئيسية macOS وiOS على أنهما غير متاحين بعد؛ ويعمل على Linux مع غياب بعض الميزات الخاصة بـ Windows مثل التقاط الشاشة."
          },
          {
            "q": "هل يمكنني استخدام نموذجي اللغوي الخاص مع Voxta؟",
            "a": "بحسب الوثائق، يربط Voxta محركات محلية مثل llama.cpp وExLlamaV3 ومزوّدين سحابيين مثل OpenAI وAnthropic عبر وحدات، ويمكنك التبديل لكل شخصية."
          },
          {
            "q": "أين أطلب المساعدة؟",
            "a": "يذكر Voxta [خادم Discord](https://discord.gg/voxta) وصفحة Patreon ووثائقه و[info@voxta.ai](mailto:info@voxta.ai) كجهات اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Voxta تطبيق شخصيات صوتي يُحدَّث بنشاط وله تكاملات واسعة، ويوضح تقسيمه بصراحة: الخطة المجانية تستخدم سحابة المطوّر، بينما يأتي الذكاء الاصطناعي المحلي مع خطة مدفوعة وعمليًا بطاقة رسوميات NVIDIA. في المقابل، البرنامج مملوك، ويضم مركز المجتمع مواد للبالغين، ولا توجد نسخة لـ Mac أو iPhone. يناسب مستخدمي Windows الذين يريدون محادثات شخصيات صوتية على GPU الخاصة بهم أو يقبلون سحابة المطوّر؛ ومن يحتاج أداة مفتوحة المصدر أو لنظام Mac فليطّلع على البدائل أعلاه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Voxta](https://voxta.ai) — وصف المنتج والخطط والأسئلة الشائعة، اطّلعنا عليه في 25 ديسمبر 2026.",
          "[سياسة خصوصية Voxta](https://voxta.ai/privacy) — آخر تحديث 28 سبتمبر 2026؛ الشركة ومعالجة البيانات والمعالجون الفرعيون.",
          "[شروط Voxta](https://voxta.ai/terms) — آخر تحديث 15 ديسمبر 2026؛ الترخيص والفوترة والتحكيم.",
          "[وثائق Voxta](https://doc.voxta.ai) — صفحات التثبيت والعتاد والأسئلة الشائعة، وصفحات التصنيف والأمان في Content Hub.",
          "[قناة Voxta على Telegram](https://t.me/s/voxta_ai) — إعلانات الإصدارات 1.12.0 و1.13.1 و1.13.2.",
          "[وثائق Voxta: التثبيت والمحادثة الأولى واستكشاف الأخطاء](https://doc.voxta.ai/docs/server/get-started/install) — اطُّلع عليها في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة SillyTavern](/ar/local-llms/sillytavern-review) — واجهة مفتوحة المصدر لمحادثات الشخصيات ولعب الأدوار.",
          "[مراجعة Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review) — رفيق صوتي مستضاف ذاتيًا بصورة Live2D.",
          "[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — واجهة للعب الأدوار مناسبة للهاتف.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "title": "Voxta 리뷰: 파일 작업까지 하는 음성 AI 캐릭터",
    "seoTitle": "Voxta 리뷰: 파일 작업도 하는 음성 AI 동반자",
    "intro": "Voxta는 [Voxta LLC](https://voxta.ai)가 만든 Windows·Linux용 앱으로, 음성·기억·도구를 갖춘 AI 캐릭터를 내 PC 또는 Voxta Cloud에서 실행합니다. 이 리뷰는 Voxta 웹사이트, 문서, 개인정보 처리방침, 이용 약관, 개발사의 릴리스 공지(버전 1.13.2, 2026년 11월 25일 공지)에 근거합니다.",
    "metaDescription": "Voxta 리뷰: 음성으로 대화하는 AI 캐릭터가 개발사에 따르면 파일 작업까지 합니다. 무료 Lite 플랜, 로컬 AI 선택지, 설정 단계와 하드웨어 요건.",
    "twitterDescription": "Voxta 리뷰: 음성으로 대화하는 AI 캐릭터가 개발사에 따르면 파일 작업까지 합니다. 무료 Lite 플랜, 로컬 AI 선택지, 설정 단계와 하드웨어 요건.",
    "audience": "음성으로 대화하는 AI 캐릭터 앱을 내 PC에서 쓰고 싶고, 무엇이 로컬에서 실행되는지, 비용은 얼마인지, 데이터와 콘텐츠에 대해 개발사 문서가 무엇이라 하는지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Voxta 리뷰",
    "targetKeywords": [
      "voxta 리뷰",
      "voxta ai 컴패니언",
      "voxta 로컬 ai",
      "voxta lite 무료",
      "voxta nvidia gpu",
      "voxta sillytavern 비교"
    ],
    "leadAnswerBlock": "**Voxta의 AI 캐릭터는 대화만 하지 않습니다. 개발사에 따르면 음성으로 대화하면서 작업 공간의 파일을 읽고 고치고, 웹을 검색하고, MCP 도구도 사용할 수 있습니다.** **Voxta(버전 1.13.2)는 Voxta LLC의 Windows·Linux용 앱입니다. 무료 Lite 플랜은 Voxta Cloud에서 실행되고, 로컬 AI에는 유료 플랜과 GPU가 필요하며 문서상 NVIDIA가 가장 수월합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Voxta를 내 PC에서만 완전히 실행할 수 있습니까?",
        "answer": "개발사에 따르면 유료 플랜에서는 가능합니다. Voxta Full에 로컬 AI가 포함되며, 문서는 완전 로컬 구성에 NVIDIA 그래픽카드가 필요하고 AMD는 별도 프로그램인 KoboldCpp를 거쳐야 한다고 덧붙입니다. 무료 Lite 플랜은 Voxta Cloud에서만 실행됩니다.",
        "bullets": [
          "눈에 띄는 점: 개발사에 따르면 음성으로 대화하는 캐릭터가 작업 공간의 파일을 읽고 고칠 수 있습니다.",
          "문서가 언급하는 로컬 실행 엔진: NVIDIA 카드용 ExLlamaV3와 llama.cpp.",
          "문서는 완전 로컬 구성의 무난한 출발점으로 비디오 메모리 12 GB를 꼽습니다.",
          "Windows 10 또는 11에서는 전체 데스크톱 앱을 쓸 수 있고, macOS·iOS 버전은 없습니다.",
          "유료 플랜은 월 $6부터이며, 무료 Lite 플랜은 매달 클라우드 크레딧 650개를 줍니다."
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
        "label": "Voxta를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Voxta란 무엇인가",
        "anchor": "what-is-voxta"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Voxta 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "기능",
        "anchor": "key-features"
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
        "label": "이런 분께 적합",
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
            "text": "Voxta는 음성·기억·도구를 갖춘 AI 캐릭터를 내 하드웨어 또는 Voxta Cloud에서 실행하는 Windows·Linux용 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 언어 모델, 목소리, 음성 인식 서비스를 고른 뒤 캐릭터와 대화합니다. 무료 플랜은 개발사의 클라우드를 쓰고, 유료 플랜은 로컬 모델을 추가합니다."
          }
        ],
        "items": [
          "버전 1.13.2는 2026년 11월 25일 Voxta의 Telegram 채널에 공지되었으며, 그 전에 1.13.1이 11월 20일, 1.12.0이 10월 14일에 나왔습니다.",
          "로컬 AI: 유료 플랜과 GPU(NVIDIA 권장)가 필요하며, 무료 Lite 플랜은 Voxta Cloud를 씁니다.",
          "플랫폼: Windows 10·11, Linux, 구독자용 Android 앱."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 Voxta 웹사이트, 문서, 개인정보 처리방침, 이용 약관, 릴리스 공지에 근거합니다. PromptQuorum은 Voxta를 설치·실행·측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Voxta를 설치하기 전에",
        "content": [
          "**Voxta의 무료 플랜은 AI를 내 PC에서 실행하지 않으며, 커뮤니티 허브에는 성인 등급 자료가 포함됩니다. 내려받기 전에 두 가지를 확인하십시오.**"
        ],
        "items": [
          "무료 플랜: 무료 Lite 플랜은 [Voxta Cloud](https://voxta.ai)에서만 실행되며, 로컬 AI는 유료 플랜에 포함된 Voxta Full의 기능입니다.",
          "알려진 제한: [하드웨어 가이드](https://doc.voxta.ai/docs/server/hardware)에 따르면 완전 로컬 구성에는 GPU가 필요하고, NVIDIA가 가장 순조로우며, 무난한 출발점은 비디오 메모리 12 GB이고, AMD는 KoboldCpp와 ROCm을 거쳐야만 가능합니다.",
          "주의: [Content Hub 규칙](https://doc.voxta.ai/docs/hub/ratings)은 커뮤니티 캐릭터를 노골적인 수준까지 등급으로 나누고 18세 이상 확인을 요구하며, 문서에는 짧은 샘플로 목소리를 복제할 수 있는 음성 서비스도 나오므로 사용 권한이 있는 목소리만 쓰십시오.",
          "[이용 약관](https://voxta.ai/terms)도 읽어 보십시오. 와이오밍주에서의 강제 중재를 정하고, 책임 한도를 $500와 최근 24개월 지출액 중 큰 쪽으로 제한합니다. 라이선스는 개인 용도이며, 기업 배포, 키오스크, 재판매에는 별도의 상업용 라이선스가 필요합니다.",
          "대안: [SillyTavern](/ko/local-llms/sillytavern-review), [Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review), [RisuAI](/ko/power-local-llm/risuai-review)."
        ]
      },
      "overview": {
        "id": "what-is-voxta",
        "title": "Voxta란 무엇인가",
        "content": [
          "**Voxta는 AI 캐릭터와 음성·텍스트로 대화하기 위한 AI 오케스트레이션 플랫폼입니다.** 문서에 따르면 캐릭터를 작성하고 언어 모델, 목소리, 음성 인식을 고르면 Voxta가 대화를 진행하며, 같은 캐릭터를 로컬 모델이나 Voxta Cloud에서 쓸 수 있습니다.",
          "[개인정보 처리방침](https://voxta.ai/privacy)에 따르면 개발사는 미국 와이오밍주 셰리든의 Voxta LLC입니다. 첫 화면은 캐릭터와 대화하기, 파일과 도구가 있는 작업 공간 맡기기, 이야기 즐기기의 세 가지 용도와 함께 Minecraft, Elite Dangerous, Cyberpunk 2077 등 게임 연동을 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Voxta는 로그인 후 Voxta 포털에서 내려받으며, Windows에서는 전체 앱을 쓸 수 있고 무료 Lite 버전은 카드 등록이 필요 없습니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "입수 방법": "[포털에서 다운로드](https://portal.voxta.ai/downloads/voxta-server): 데스크톱 앱 또는 무료 Lite"
          },
          {
            "항목": "Linux",
            "입수 방법": "데스크톱 앱(.deb 또는 .tar.gz) 또는 브라우저로 쓰는 서버"
          },
          {
            "항목": "Android",
            "입수 방법": "포털의 APK, 구독자 전용"
          },
          {
            "항목": "macOS·iOS",
            "입수 방법": "아직 제공되는 버전 없음"
          },
          {
            "항목": "웹사이트",
            "입수 방법": "[voxta.ai](https://voxta.ai)"
          },
          {
            "항목": "문서",
            "입수 방법": "[doc.voxta.ai](https://doc.voxta.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "입수 방법": "[voxta.ai/privacy](https://voxta.ai/privacy)"
          },
          {
            "항목": "이용 약관",
            "입수 방법": "[voxta.ai/terms](https://voxta.ai/terms)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "약관상 독점이며 SDK만 공개"
          }
        ],
        "note": "확인한 버전: 1.13.2. 2026년 11월 25일 Voxta의 [Telegram 채널](https://t.me/s/voxta_ai)에 공지된 것으로, 찾은 가장 최근 업데이트입니다. 로그인은 Google, Patreon, Discord로 하며, 문서에 따르면 첫 다운로드 때 Windows SmartScreen이 설치 파일에 경고를 띄울 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Voxta 설정 방법",
        "content": [
          "**Voxta의 설치 문서와 첫 대화 문서를 따른 단계입니다.**"
        ],
        "numberedItems": [
          "[portal.voxta.ai](https://portal.voxta.ai/downloads/voxta-server)에 로그인해 시스템에 맞는 에디션을 내려받습니다. Lite는 무료이고 전체 앱은 구독이 필요합니다.",
          "설치 파일을 실행합니다. 문서에 따르면 Windows SmartScreen이 경고할 수 있으며 ‘추가 정보’ 후 ‘실행’을 안내합니다. 포털에서 받은 파일에만 하십시오.",
          "Voxta를 실행해 성인임을 확인하고 약관에 동의한 뒤 비밀번호가 있는 프로필을 만듭니다. 암호화는 선택 사항입니다.",
          "설정 마법사에서 Use Voxta Cloud를 고르거나, Set up manually를 골라 텍스트·음성·받아쓰기용 로컬 모듈을 선택합니다.",
          "모듈 설치를 기다립니다. 로컬 언어 모델은 지금 또는 처음 쓸 때 내려받습니다.",
          "Chat의 Characters를 열어 캐릭터를 고르거나 만들고 Start Chat을 눌러 입력하거나 말합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**Voxta Cloud는 평범한 PC면 충분하지만, 완전 로컬 구성에는 NVIDIA 그래픽카드가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "클라우드 사용",
            "자료의 설명": "최근 약 5년 이내 PC, RAM 8 GB, GPU 불필요, 인터넷"
          },
          {
            "항목": "로컬 사용",
            "자료의 설명": "언어 모델용 GPU, NVIDIA가 가장 순조로움"
          },
          {
            "항목": "비디오 메모리",
            "자료의 설명": "8 GB 소형 모델 / 12 GB 무난 / 24 GB 30B 이상"
          },
          {
            "항목": "AMD 카드",
            "자료의 설명": "외부 KoboldCpp와 ROCm으로 가능"
          },
          {
            "항목": "운영체제",
            "자료의 설명": "Windows 10/11, Linux x64 또는 arm64, Android 8+"
          },
          {
            "항목": "계정",
            "자료의 설명": "Google, Patreon, Discord로 포털에 로그인"
          }
        ],
        "note": "비디오 메모리 구간은 문서의 대략적인 기준이며 양자화와 컨텍스트 길이에 따라 달라집니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "작업",
          "문서의 선택지",
          "실행 위치"
        ],
        "rows": [
          {
            "작업": "언어 모델",
            "문서의 선택지": "llama.cpp 또는 ExLlamaV3",
            "실행 위치": "NVIDIA GPU"
          },
          {
            "작업": "언어 모델",
            "문서의 선택지": "ROCm용 KoboldCpp",
            "실행 위치": "AMD GPU"
          },
          {
            "작업": "음성",
            "문서의 선택지": "Coqui XTTS 또는 Kokoro",
            "실행 위치": "내 PC"
          },
          {
            "작업": "받아쓰기",
            "문서의 선택지": "Vosk 또는 WhisperLive",
            "실행 위치": "내 PC"
          },
          {
            "작업": "위 세 가지",
            "문서의 선택지": "Voxta Cloud",
            "실행 위치": "개발사 서버"
          }
        ],
        "note": "로컬 모듈은 전체 앱에 속하며 Voxta Lite에는 없습니다."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "가격",
        "content": [
          "**Voxta Lite는 무료이며 클라우드 전용입니다. 다섯 가지 유료 플랜은 로컬 AI가 포함된 Voxta Full과 매달 크레딧을 더합니다.**"
        ],
        "columns": [
          "플랜",
          "가격(USD, 월)",
          "클라우드 크레딧"
        ],
        "rows": [
          {
            "플랜": "Lite",
            "가격(USD, 월)": "$0",
            "클라우드 크레딧": "매달 650, 시작 시 850"
          },
          {
            "플랜": "User",
            "가격(USD, 월)": "$6",
            "클라우드 크레딧": "매달 2,750"
          },
          {
            "플랜": "Companion",
            "가격(USD, 월)": "$12",
            "클라우드 크레딧": "매달 7,500"
          },
          {
            "플랜": "Ultimate",
            "가격(USD, 월)": "$24",
            "클라우드 크레딧": "매달 20,000"
          },
          {
            "플랜": "Elite",
            "가격(USD, 월)": "$48",
            "클라우드 크레딧": "매달 45,000"
          },
          {
            "플랜": "Supreme",
            "가격(USD, 월)": "$99",
            "클라우드 크레딧": "매달 110,000"
          }
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 2026년 12월 25일 voxta.ai 표기 기준입니다. 구독 크레딧은 최대 2개월 이월되고 무료 크레딧은 매달 초기화되며, 업데이트에는 유효한 구독이 필요하고 해지해도 내려받은 버전은 계속 쓸 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**다음 기능은 Voxta 웹사이트나 문서에 나와 있습니다.**"
        ],
        "items": [
          "**음성 채팅.** 첫 화면에 따르면 음성 입출력, 문장 도중 끼어들기, 대화를 넘나드는 장기 기억, 요청 시 이미지 이해를 지원합니다.",
          "**작업 모드.** 캐릭터가 작업 공간의 파일을 읽고 편집하고, Claude Code나 OpenAI Codex를 실행하고, 웹을 검색하고, MCP 도구를 호출할 수 있습니다.",
          "**이야기.** 시나리오, 장소, 스테이지 편집기로 음성과 생성 이미지를 곁들인 비주얼 노벨 방식의 플레이를 지원합니다.",
          "**모델과 목소리.** 로컬 실행 엔진 ExLlamaV3와 llama.cpp, AMD용 KoboldCpp, 클라우드 제공업체, ElevenLabs·Fish Audio 또는 로컬 엔진 등의 음성 서비스.",
          "**게임과 확장.** Minecraft, Elite Dangerous, Discord, Cyberpunk 2077 연동과 C# SDK, Python 모듈."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**음성 대화.** 캐릭터와 이야기하다가 말 중간에 끼어들어 흐름을 바꿉니다.",
          "**파일 작업.** 홈페이지에 따르면 캐릭터에게 작업 공간을 주고 문서를 읽고 고치게 할 수 있습니다.",
          "**이야기 플레이.** 장소와 인물이 있는 시나리오를 만들어 비주얼 노벨처럼 즐깁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**경로에 공백이 있는 폴더에 설치.** [문제 해결 페이지](https://doc.voxta.ai/docs/server/troubleshooting)에 따르면 그런 경로에서는 Voxta가 시작되지 않습니다.",
          "**비디오 메모리보다 큰 모델 선택.** 시스템 RAM으로 넘쳐 응답이 느려집니다. 더 작거나 더 압축된 모델을 고르십시오.",
          "**Data 폴더를 다른 PC로 복사.** 저장된 API 키는 원래 컴퓨터에 묶여 있어 다시 입력해야 합니다.",
          "**디스크 공간 부족.** 문서에 따르면 로컬 언어·음성 모델은 각각 수십 GB를 차지할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Voxta의 개인정보 처리방침은 소프트웨어가 로컬 우선이라고 밝힙니다. 기본적으로 음성 입력, 대화, AI 워크플로가 사용자 하드웨어에서 처리되며, 개발사는 로컬 상호작용을 전송하거나 감시하지 않는다고 합니다.** 첫 화면은 로컬 모델을 쓰면 대화가 기기 밖으로 나가지 않는다고 덧붙입니다.",
          "Voxta Cloud는 다릅니다. 방침에 따르면 서비스는 미국과 독일의 Microsoft Azure에서 실행되고, 로그인 식별자·사용 기록·결제 데이터를 저장하지만 프롬프트와 응답은 저장하지 않으며, Deepgram, ElevenLabs, Cartesia, UnrealSpeech, OpenRouter, RunPod 등의 처리 위탁업체를 나열합니다. 연결하는 외부 API에는 각자의 방침이 적용되고 서버 텔레메트리는 선택 사항입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 Voxta의 설명이며 감사 결과가 아닙니다. 방침은 2026년 9월 28일에 마지막으로 갱신되었습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합",
        "items": [
          "**NVIDIA 카드(비디오 메모리 약 12 GB)를 가진 Windows 사용자**로, 로컬 모델을 쓰는 음성 중심 캐릭터 앱을 원하고 월 구독을 받아들일 수 있는 분.",
          "**강력한 GPU가 없는 분**으로, 클라우드 백엔드와 크레딧 방식을 받아들이고 무료 Lite로 시작하려는 분.",
          "**직접 만지작거리기를 좋아하는 분**으로, 같은 캐릭터에 게임 연동, 스크립트, C# SDK를 결합하고 싶은 분."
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
            "앱": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL 3.0",
            "핵심 차이": "로어북을 갖춘 오픈소스 롤플레이 프런트엔드로 별도의 모델 백엔드가 필요"
          },
          {
            "앱": "[Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "Live2D 아바타가 있는 자체 호스팅 음성 컴패니언으로 각 구성 요소를 로컬 또는 클라우드로 선택"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "웹, Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL 3.0",
            "핵심 차이": "모델 백엔드에 연결하는 모바일 친화적 롤플레이 프런트엔드"
          }
        ],
        "note": "고르기 전에 각 앱의 페이지에서 최신 가격·라이선스·플랫폼을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "유료 플랜을 해지하면 내 버전은 어떻게 됩니까?",
            "a": "첫 화면에 따르면 내려받은 Voxta Full과 크레딧은 유지되지만, 새 버전과 매달 새 크레딧에는 유효한 구독이 필요합니다."
          },
          {
            "q": "Voxta는 Mac이나 iPhone에서 실행됩니까?",
            "a": "아니요. 첫 화면은 macOS와 iOS를 아직 제공되지 않는 것으로 표시합니다. Linux에서는 작동하지만 화면 캡처 같은 일부 Windows 전용 기능이 빠집니다."
          },
          {
            "q": "Voxta에서 내 언어 모델을 쓸 수 있습니까?",
            "a": "문서에 따르면 Voxta는 llama.cpp, ExLlamaV3 같은 로컬 실행 엔진과 OpenAI, Anthropic 같은 클라우드 제공업체를 모듈로 연결하며 캐릭터별로 바꿀 수 있습니다."
          },
          {
            "q": "도움은 어디서 받습니까?",
            "a": "Voxta는 [Discord 서버](https://discord.gg/voxta), Patreon 페이지, 문서, [info@voxta.ai](mailto:info@voxta.ai)를 연락처로 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Voxta는 자주 업데이트되고 연동이 풍부한 음성 중심 캐릭터 앱이며, 무료 플랜은 개발사의 클라우드를 쓰고 로컬 AI는 유료 플랜과 사실상 NVIDIA 그래픽카드가 필요하다는 구분을 분명히 밝힙니다. 반면 소프트웨어는 독점이고, 커뮤니티 허브에는 성인 등급 자료가 있으며, Mac·iPhone 버전이 없습니다. 자기 GPU에서 음성 캐릭터 채팅을 하려는 Windows 사용자나 개발사의 클라우드를 받아들이는 분께 맞으며, 오픈소스나 Mac용 도구가 필요하다면 위의 대안을 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Voxta 웹사이트](https://voxta.ai) — 제품 설명, 플랜, FAQ. 2026년 12월 25일 확인.",
          "[Voxta 개인정보 처리방침](https://voxta.ai/privacy) — 2026년 9월 28일 갱신. 회사, 데이터 처리, 처리 위탁업체.",
          "[Voxta 이용 약관](https://voxta.ai/terms) — 2026년 12월 15일 갱신. 라이선스, 결제, 중재.",
          "[Voxta 문서](https://doc.voxta.ai) — 설치, 하드웨어, FAQ 페이지와 Content Hub의 등급·안전 페이지.",
          "[Voxta Telegram 채널](https://t.me/s/voxta_ai) — 버전 1.12.0, 1.13.1, 1.13.2의 릴리스 공지.",
          "[Voxta 문서: 설치, 첫 대화, 문제 해결](https://doc.voxta.ai/docs/server/get-started/install) — 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[SillyTavern 리뷰](/ko/local-llms/sillytavern-review) — 캐릭터 채팅과 롤플레이를 위한 오픈소스 프런트엔드.",
          "[Open-LLM-VTuber 리뷰](/ko/power-local-llm/open-llm-vtuber-review) — Live2D 아바타가 있는 자체 호스팅 음성 컴패니언.",
          "[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 모바일 친화적 롤플레이 프런트엔드.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  }
}
