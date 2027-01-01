// Raycast Review: a Mac and Windows launcher whose AI features can use Ollama models on your own machine on the Pro plan, next to cloud models (hybrid)
// Slug: raycast-review
// Companion to: everywhere-review, boltai-review, ollama-review
// Sources: the maker's own pages, all read 2026-12-24: manual.raycast.com (/ai, /ai/local-models, /ai/raycast-ai-privacy-security, /ai/custom-providers, /ai/ai-credits, /ai/model-context-protocol, /ai/dictation),
// raycast.com (home, /pricing, /changelog/macos, /windows, /ios, /privacy, /terms-of-service), iTunes lookup for the App Store listing id6503428327, GitHub API for raycast/extensions (licence only). NOT hands-on tested: PromptQuorum did not install or run the app.
// Official website: raycast.com (English only; no localized versions probed). Stale-project warning is OFF (macOS 2.18 dated 2026-12-18).
// Prices: USD as printed on the maker's pricing page, read 2026-12-24 (Free $0, Pro $10/month or $96/year, Plus $20/$192, Max $50/$480); every maker statement is attributed in all 9 locales.
// Scope: the AI features and which of them use Ollama models on the user's machine (Pro); the classic launcher features are outside the review.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-en.webp",
    "title": "Raycast Review: Offline Ollama Models in a Mac and Windows Launcher",
    "seoTitle": "Raycast Review: Offline Ollama AI on Mac and Windows",
    "intro": "Raycast is a launcher for Mac and Windows whose AI features, according to its maker, can run Ollama models on your own machine without an internet connection. This review covers setup, hardware, everyday use and what still goes to the cloud, based on the maker's own pages.",
    "metaDescription": "Raycast review: per its maker, Pro runs Ollama models offline in Quick AI, AI Chat and AI Commands. Setup, price, data flow and alternatives.",
    "twitterDescription": "Raycast review: per its maker, Ollama models run offline from the launcher on Mac and Windows (Pro), with no AI credits used. Setup, price, limits.",
    "audience": "Mac users who already work in Raycast or are considering it, and want to know before paying which AI features can use models from Ollama on their own machine, what still goes to the cloud and what the plans cost.",
    "readTime": "9 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Raycast review",
    "targetKeywords": [
      "raycast review",
      "raycast ai local models",
      "raycast ollama",
      "raycast ai chat mac",
      "raycast pro price",
      "raycast ai privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**According to its maker, Raycast lets you use Ollama models offline from a Mac and Windows launcher: on the Pro plan they work in Quick AI, AI Chat and AI Commands and use no AI credits.** The maker says your prompts go to Ollama on your machine; if Memory is turned on, recent chats are also processed by a Raycast-hosted model. Version 2.18 (18 December 2026) is closed source; Raycast AI models, dictation and some server-side tools use the cloud.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Raycast AI use models that run on my own machine?",
        "answer": "According to the maker, yes, as a Pro feature on Mac and Windows: models installed through Ollama work in Quick AI, AI Chat and AI Commands, work without an internet connection and use no AI credits. The Raycast AI models themselves, dictation and some tools run in the cloud.",
        "bullets": [
          "The maker says you need the Ollama app and a Pro plan; Raycast starts the Ollama server when you use such a model.",
          "The maker says the Extension AI API and Emoji Search still use Raycast AI, and tools such as image generation use a Raycast AI model, need internet and count against credits.",
          "Dictation is processed by ElevenLabs under zero data retention, per the maker.",
          "What a provider does with data you send to a cloud model is for you to check; this is not legal advice."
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
        "label": "Get Raycast",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Raycast Does",
        "anchor": "what-is-raycast"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up Ollama Models in Raycast",
        "anchor": "setup"
      },
      {
        "label": "Which AI Features Use Ollama Models",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Where Your Data Goes",
        "anchor": "privacy"
      },
      {
        "label": "Plans and Prices",
        "anchor": "pricing"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits to Check Before You Subscribe",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast is a launcher for Mac and Windows whose AI features can, according to its maker, use models installed through Ollama on your own machine as well as cloud models."
          },
          {
            "type": "plain-terms",
            "text": "Local Models is a Pro feature that works in Quick AI, AI Chat and AI Commands; the maker says those conversations stay on your machine, while Raycast AI models, dictation and some tools use the cloud. Memory, if turned on, is an exception: a Raycast-hosted model processes recent chats."
          }
        ],
        "items": [
          "Hybrid: Ollama models run on your machine and cloud models run at providers, according to the maker; Local Models needs the Pro plan.",
          "Maintenance: version 2.18, released 18 December 2026 per the maker's release notes, so no stale-project warning applies.",
          "Licence: the app is closed source; the maker publishes extensions in an open repository that GitHub lists as MIT-licensed.",
          "Cost: the maker lists Pro at $10 a month or $96 a year; the Free plan has no AI, and conversations with Ollama models use no AI credits, per the maker.",
          "Cloud parts: the maker says dictation, the Extension AI API, Emoji Search and tools such as image generation still use Raycast AI or ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or audited Raycast. Statements about privacy, retention and what stays on your machine are the maker's own. Chats, files and screen content you send to a cloud model reach that provider; what it does with them is yours to check (not legal advice)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Raycast",
        "content": [
          "**Raycast is a download from the maker's website for Mac, with a Windows app and an iPhone app; the app is closed source.** For local models you also install the Ollama app, according to the maker's manual."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[raycast.com](https://www.raycast.com)"
          },
          {
            "Item": "Release notes (Mac)",
            "Link": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "Item": "Windows",
            "Link": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "Item": "iPhone (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "Item": "Ollama download",
            "Link": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "Item": "Local Models manual page",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "Item": "AI privacy and security",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "Version reviewed: 2.18, dated 18 December 2026 in the maker's Mac release notes, the latest entry at the time of checking. The Windows page lists v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Raycast"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Raycast": "2.18 (Mac)"
          },
          {
            "Attribute": "Last updated",
            "Raycast": "Release notes entry of 18 December 2026"
          },
          {
            "Attribute": "Licence",
            "Raycast": "Closed source (app)"
          },
          {
            "Attribute": "Platforms",
            "Raycast": "Mac, Windows 10+, iPhone (maker's pages)"
          },
          {
            "Attribute": "Processing",
            "Raycast": "Hybrid, per the maker (see Where Your Data Goes)"
          },
          {
            "Attribute": "Models on your machine",
            "Raycast": "Via Ollama, Pro plan (maker's manual)"
          },
          {
            "Attribute": "Price",
            "Raycast": "Free without AI; Pro $10/month (maker's page)"
          },
          {
            "Attribute": "Maker",
            "Raycast": "Raycast Technologies Ltd. (UK, per terms)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "What Raycast Does",
        "content": [
          "**According to its maker, Raycast is a launcher that bundles productivity tools and extensions, and its AI features include Quick AI, AI Chat, AI Commands, AI Extensions, Dictation and Screen Awareness.** The maker's manual lists these among 18 AI features and marks the AI section as Pro exclusive.",
          "This review covers the AI features and which of them can use models from your own machine. The classic launcher features, such as clipboard history, snippets and window management, are outside its scope.",
          "Besides Raycast AI models, the maker's manual describes three other ways to connect models: your own API key for Anthropic, Google, OpenAI or OpenRouter, an OpenAI-compatible provider you configure, and your Claude or ChatGPT subscription. Each is a Pro feature or a connection to an outside provider, per the manual."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**Local Models needs a Raycast Pro plan and the Ollama app, according to the maker's manual.** It lists Local Models for Mac and Windows."
        ],
        "columns": [
          "Item",
          "Per the maker"
        ],
        "rows": [
          {
            "Item": "Mac",
            "Per the maker": "macOS Tahoe, Apple Silicon (home page)"
          },
          {
            "Item": "Windows",
            "Per the maker": "Windows 10 21H2+ and Windows 11"
          },
          {
            "Item": "iPhone",
            "Per the maker": "App Store app, iOS 18 or later"
          },
          {
            "Item": "Local models",
            "Per the maker": "Pro plan plus the Ollama app"
          },
          {
            "Item": "Hardware for models",
            "Per the maker": "Depends on model size; no minimum stated"
          }
        ],
        "note": "The maker's manual lists Local Models for Mac and Windows. It states no minimum hardware: performance depends on your hardware and the model size, and the manual says `qwen3.8:latest` runs well on most modern laptops. Raycast shows no speed or intelligence scores for local models."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Ollama Models in Raycast",
        "content": [
          "**The order follows the maker's Local Models page; Local Models needs a Raycast Pro plan on Mac or Windows.**"
        ],
        "numberedItems": [
          "Download Raycast from raycast.com and activate a Pro plan.",
          "Install the Ollama app, or click Install Ollama app under Settings, AI, Models & Providers, Local Models.",
          "Type a model name into Install Ollama Model, for example `qwen3.8:latest`, and click Install.",
          "If you pulled a model with `ollama pull`, click Sync Models when it does not appear on its own.",
          "Pick the model under Local in the model picker. The maker says Raycast starts the Ollama server for you.",
          "Optional: to use Ollama on another machine, set the Ollama Host field; that server must already be running."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Which AI Features Use Ollama Models",
        "content": [
          "**According to the maker's Local Models page, models installed through Ollama work in Quick AI, AI Chat and AI Commands; vision models take image attachments, tool-use models work with AI Extensions and thinking models show their reasoning.** The page describes Local Models as a Raycast Pro feature."
        ],
        "columns": [
          "Feature",
          "With Ollama models, per the maker"
        ],
        "rows": [
          {
            "Feature": "Quick AI",
            "With Ollama models, per the maker": "Works with local models"
          },
          {
            "Feature": "AI Chat",
            "With Ollama models, per the maker": "Works with local models"
          },
          {
            "Feature": "AI Commands",
            "With Ollama models, per the maker": "Works with local models"
          },
          {
            "Feature": "AI Extensions",
            "With Ollama models, per the maker": "Tool-use models only"
          },
          {
            "Feature": "Extension AI API",
            "With Ollama models, per the maker": "Still uses Raycast AI"
          },
          {
            "Feature": "Emoji Search",
            "With Ollama models, per the maker": "Still uses Raycast AI"
          },
          {
            "Feature": "Image generation tools",
            "With Ollama models, per the maker": "Server-side Raycast AI model; needs internet"
          }
        ],
        "items": [
          "**Remote Ollama.** The maker says an Ollama Host field points to another server, which must already be running and reachable.",
          "**Credits.** The maker says conversations with local models do not use AI credits; server-side tools such as image generation still use a Raycast AI model and count against credits.",
          "**Other tools.** The maker documents Custom Providers (OpenAI-compatible endpoints, requests sent from your device to the endpoint) and an MCP client with Stdio servers that run locally; both are Pro features.",
          "**LM Studio and other servers.** The maker says any local server with an OpenAI-compatible API can be added through Custom Providers, with the models described in a config file; it also says images sent to Custom Providers are still uploaded to Raycast's servers."
        ],
        "note": "Whether Ollama itself is local AI is a separate question covered in the [Ollama review](/power-local-llm/ollama-review)."
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**Per the maker, you pick a local model from the model picker like any other model, then use it in three places.**"
        ],
        "items": [
          "**Quick AI.** Type a question in Root Search and press Tab to get the answer in the same window; follow-up questions continue the conversation.",
          "**AI Commands.** Select text in any app, open Raycast and run a command such as Improve Writing, or your own prompt such as `Summarize {selection} into three bullet points`.",
          "**AI Chat.** A chat window with saved history; vision models accept images and tool-use models work with AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting Quick Fix to use your local model.** The maker says Quick Fix always runs on Raycast AI and spends AI credits, even if AI Commands use a local model.",
          "**Model missing from the picker.** Click Sync Models, and run `ollama list` to confirm that Ollama sees it.",
          "**Ollama reported as not installed.** The maker suggests starting the Ollama app once and clicking Sync Models, or setting the Ollama Host field.",
          "**Slow answers or out-of-memory errors.** Switch to a smaller model or a smaller variant; the maker says Raycast caps the context sent to local models at 64k tokens.",
          "**Looking for LM Studio in Local Models.** That section is for Ollama; other OpenAI-compatible servers are added through Custom Providers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Data Goes",
        "content": [
          "**According to the maker, requests to a local model go from Raycast to an Ollama server on your machine, or to a remote Ollama host you set, and your prompts and responses are not sent to Raycast or to any third party; everything else depends on which model or feature you use.**"
        ],
        "items": [
          "Raycast AI models come from providers such as OpenAI, Anthropic, Google Gemini and Mistral AI, according to the maker's privacy page, which says all models provided by Raycast AI are under zero data retention, with listed exceptions for some providers and models (30-day retention) and that your data is not used to train models.",
          "With your own API key, the maker says Anthropic, Google and OpenAI requests are processed through Raycast's servers, while OpenRouter requests and Custom Providers go directly from your device to the provider.",
          "Dictation audio is transcribed by ElevenLabs under zero data retention, per the maker; transcriptions are saved on your device.",
          "The maker says images are uploaded to its servers by default; with Cloud Sync off or chat history not synced, images sent to local models stay on your device.",
          "If Memory is turned on, the maker says recent chats from any model are periodically processed by a Raycast-hosted model, and Memory can be switched off in Settings.",
          "The maker says Raycast stores your chat history, encrypted when Cloud Sync is on, and that it keeps basic metadata such as completion token counts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Your responsibility: Raycast can connect cloud models to files, screen content and extensions you allow. The maker's privacy policy says Raycast Technologies Ltd. processes prompts and uploaded files to provide AI features. Check how each provider you choose handles your data, and think about other people's data in what you send. This is not legal advice."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Plans and Prices",
        "content": [
          "**According to the maker's pricing page, Free costs $0 and has no AI, and AI features, including Local Models, need a paid Pro plan at $10 a month or $96 a year.** Prices were read on 24 December 2026 and are shown in US dollars; the page names no currency code or tax detail."
        ],
        "columns": [
          "Plan",
          "Price (USD)",
          "Includes"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Price (USD)": "$0",
            "Includes": "Core launcher features; no AI"
          },
          {
            "Plan": "Pro",
            "Price (USD)": "$10/month or $96/year",
            "Includes": "Raycast AI, 500 AI credits a month"
          },
          {
            "Plan": "Plus",
            "Price (USD)": "$20/month or $192/year",
            "Includes": "3,000 credits, top-tier models"
          },
          {
            "Plan": "Max",
            "Price (USD)": "$50/month or $480/year",
            "Includes": "7,500 credits, top-tier models"
          },
          {
            "Plan": "Ollama models",
            "Price (USD)": "Priced separately",
            "Includes": "Pro needed; no credits used"
          }
        ],
        "note": "The maker also lists team plans and an Enterprise plan; those are not covered here. The maker says it offers no Pro plan without AI, and dictation has a one-time allowance of 2,000 free words, with unlimited use on Pro. Confirm the current prices on the pricing page before buying."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac users who already work in Raycast** and want Quick AI, AI Chat or AI Commands to use models from Ollama on their own machine, per the maker.",
          "**People who mix cloud and Ollama models** and want one model picker, with the data flow depending on the model chosen.",
          "**People who connect extensions or MCP servers to an AI chat**, according to the maker's AI Extensions and MCP pages."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits to Check Before You Subscribe",
        "items": [
          "**Cost.** Local Models needs a Pro subscription, so it does not suit people who want local AI without any subscription.",
          "**Platforms.** The manual lists Local Models for Mac and Windows, not for iPhone.",
          "**Cloud parts.** Per the maker, Quick Fix, dictation, Emoji Search, the Extension AI API and image generation do not run on your Ollama model.",
          "**Code.** The app is closed source, so its code cannot be inspected."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast vs. Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Raycast",
            "Platforms": "Mac, Windows, iPhone",
            "Price / license": "Free; Pro $10/month / closed",
            "Key difference": "Launcher; Ollama models on Pro, cloud models and tools"
          },
          {
            "App": "[Everywhere](/power-local-llm/everywhere-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source assistant that reads your active window on demand"
          },
          {
            "App": "[BoltAI](/power-local-llm/boltai-review)",
            "Platforms": "macOS",
            "Price / license": "Freemium / closed",
            "Key difference": "Native Mac AI client with Ollama support"
          },
          {
            "App": "[Jarvis](/power-local-llm/jarvis-mac-review)",
            "Platforms": "macOS",
            "Price / license": "Free / open source",
            "Key difference": "Offline-first voice assistant for macOS"
          }
        ],
        "note": "Raycast is a launcher first and an AI client second, so these are neighbours rather than drop-in replacements. Confirm each app's current price, license and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Raycast run AI models on my machine?",
            "a": "According to the maker, it can: on the Pro plan, models installed through Ollama work in Quick AI, AI Chat and AI Commands, and Raycast starts the Ollama server when you use one. Raycast AI models, dictation and some tools run in the cloud."
          },
          {
            "q": "Do local models in Raycast work on Windows?",
            "a": "Yes, according to the maker's manual, which lists Local Models for Mac and Windows as a Pro feature. It does not list iPhone for it."
          },
          {
            "q": "Do conversations with Ollama models leave my machine?",
            "a": "The maker says requests go to an Ollama server on your machine, or to a remote Ollama host you configure, and that prompts and responses are not sent to Raycast or any third party. It lists exceptions: images are uploaded by default unless Cloud Sync is off, Memory uses a Raycast-hosted model, and some tools use Raycast AI."
          },
          {
            "q": "Does Raycast need a subscription for local models?",
            "a": "Yes, according to the maker's manual, which calls Local Models a Raycast Pro feature. The pricing page lists Pro at $10 a month or $96 a year and says there is no Pro plan without AI."
          },
          {
            "q": "Do local models use up AI credits?",
            "a": "The maker says no: credits apply only to inference provided by Raycast AI, and chat usage totals are hidden for local models because they use no credits. Server-side tools such as image generation still use a Raycast AI model and count against credits."
          },
          {
            "q": "Is dictation processed on my device?",
            "a": "No, according to the maker: audio is transcribed by ElevenLabs under zero data retention, and transcriptions are stored on your device. It gives a one-time allowance of 2,000 free words and unlimited use on Pro."
          },
          {
            "q": "Does Raycast support MCP?",
            "a": "The maker says yes: Raycast can connect MCP servers, including locally run Stdio servers, and on Mac and Windows it can act as an MCP server that listens only on your computer. Both are Pro features per the manual."
          },
          {
            "q": "Is Raycast local AI?",
            "a": "Raycast is not an AI model. According to the maker, the AI features can use Ollama models on your machine on the Pro plan, while Raycast AI models and some tools use the cloud. That is why PromptQuorum labels it hybrid."
          },
          {
            "q": "Is Raycast open source?",
            "a": "The app is closed source. The maker publishes its extensions in an open repository, which GitHub lists under the MIT licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Raycast suits Mac users who already work in the launcher and want its AI chat and AI commands to use models from Ollama on their own machine, which, according to the maker, stay on that machine and use no credits. Memory, if turned on, is an exception: a Raycast-hosted model processes recent chats.",
          "Points to weigh: Local Models needs a Pro subscription, the app is closed source, and dictation, Quick Fix and some tools use the cloud."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — supported features, setup, credits and limits.",
          "[AI overview](https://manual.raycast.com/ai) — the list of AI features.",
          "[AI privacy and security](https://manual.raycast.com/ai/raycast-ai-privacy-security) — providers, retention, local models, Memory, dictation.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol) and [Dictation](https://manual.raycast.com/ai/dictation) — the maker's manual pages.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat) and [AI Commands](https://manual.raycast.com/ai/ai-commands) — how each feature is used, including Quick Fix.",
          "[Local Models, text version](https://manual.raycast.com/ai/local-models.md) — platforms, FAQ and troubleshooting.",
          "[Pricing](https://www.raycast.com/pricing) — plans and prices.",
          "[Mac release notes](https://www.raycast.com/changelog/macos) — version 2.18 of 18 December 2026.",
          "[Windows](https://www.raycast.com/windows) and [iPhone](https://www.raycast.com/ios) pages — platforms and versions.",
          "[Privacy policy](https://www.raycast.com/privacy) and [terms of service](https://www.raycast.com/terms-of-service) — operator, processing of AI inputs, governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime Raycast uses for local models.",
          "[Everywhere Review](/power-local-llm/everywhere-review) — an open-source desktop assistant with Ollama support.",
          "[BoltAI Review](/power-local-llm/boltai-review) — a native Mac AI client.",
          "[Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp)",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Raycast Review: Offline Ollama Models in a Mac and Windows Launcher",
      "description": "Raycast review: per its maker, Pro runs Ollama models offline in Quick AI, AI Chat and AI Commands. Setup, price, data flow and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/raycast-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac users evaluating a launcher with AI chat and Ollama model support"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Raycast"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "macOS"
        },
        {
          "@type": "Thing",
          "name": "Personal AI assistants"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/raycast-review"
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
          "name": "Raycast Review",
          "item": "https://www.promptquorum.com/power-local-llm/raycast-review"
        }
      ]
    },
    "originalSource": "https://www.raycast.com/",
    "nugget": {
      "angle": "Offline Ollama models in a launcher",
      "fact": "According to the maker, Raycast uses Ollama models in Quick AI, AI Chat and AI Commands without an internet connection and without AI credits (Pro plan, Mac and Windows).",
      "sourceUrl": "https://manual.raycast.com/ai/local-models",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-de.webp",
    "title": "Raycast-Rezension: Ollama-Modelle offline im Launcher für Mac und Windows",
    "seoTitle": "Raycast-Rezension: Ollama offline auf Mac und Windows",
    "intro": "Raycast ist ein Launcher für Mac und Windows, dessen KI-Funktionen laut Hersteller Ollama-Modelle ohne Internetverbindung auf Ihrem eigenen Rechner nutzen können. Diese Rezension zeigt Einrichtung, Hardware, Anwendung im Alltag und was weiter in die Cloud geht, auf Basis der Herstellerseiten.",
    "metaDescription": "Raycast-Rezension: Laut Hersteller laufen mit Pro Ollama-Modelle offline in Quick AI und AI Chat. Einrichtung, Preis, Datenfluss, Alternativen.",
    "twitterDescription": "Raycast-Rezension: Laut Hersteller laufen Ollama-Modelle offline direkt aus dem Launcher (Pro), ohne KI-Credits. Einrichtung, Preis und Grenzen.",
    "audience": "Mac-Nutzerinnen und -Nutzer, die bereits mit Raycast arbeiten oder es erwägen und vor dem Kauf wissen möchten, welche KI-Funktionen Modelle aus Ollama auf dem eigenen Rechner nutzen können, was weiter in die Cloud geht und was die Tarife kosten.",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Raycast Rezension",
    "targetKeywords": [
      "raycast rezension",
      "raycast ai lokale modelle",
      "raycast ollama",
      "raycast ki chat mac",
      "raycast pro preis",
      "raycast ai datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**Laut Hersteller nutzen Sie mit Raycast Ollama-Modelle offline direkt aus einem Launcher für Mac und Windows: Im Pro-Tarif funktionieren sie in Quick AI, AI Chat und AI Commands und verbrauchen keine KI-Credits.** Laut Hersteller gehen Ihre Prompts an Ollama auf Ihrem Rechner; ist Memory eingeschaltet, verarbeitet zusätzlich ein bei Raycast gehostetes Modell aktuelle Chats. Version 2.18 (18. Dezember 2026) hat geschlossenen Quellcode; Raycast-AI-Modelle, Diktat und einige serverseitige Tools nutzen die Cloud.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Raycast AI Modelle nutzen, die auf meinem eigenen Rechner laufen?",
        "answer": "Laut Hersteller ja, als Pro-Funktion für Mac und Windows: Über Ollama installierte Modelle funktionieren in Quick AI, AI Chat und AI Commands, laufen ohne Internetverbindung und verbrauchen keine KI-Credits. Die Raycast-AI-Modelle selbst, das Diktat und einige Tools laufen in der Cloud.",
        "bullets": [
          "Der Hersteller sagt, Sie brauchen die Ollama-App und einen Pro-Tarif; Raycast startet den Ollama-Server, wenn Sie ein solches Modell nutzen.",
          "Der Hersteller sagt, die Extension-AI-API und die Emoji-Suche nutzen weiterhin Raycast AI, und Tools wie die Bilderzeugung nutzen ein Raycast-AI-Modell, brauchen Internet und zählen gegen die Credits.",
          "Das Diktat wird laut Hersteller von ElevenLabs ohne Datenspeicherung (Zero Data Retention) verarbeitet.",
          "Was ein Anbieter mit Daten macht, die Sie an ein Cloud-Modell senden, müssen Sie selbst prüfen; das ist keine Rechtsberatung."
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
        "label": "Raycast beziehen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Raycast macht",
        "anchor": "what-is-raycast"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "So richten Sie Ollama-Modelle in Raycast ein",
        "anchor": "setup"
      },
      {
        "label": "Welche KI-Funktionen Ollama-Modelle nutzen",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Wohin Ihre Daten gehen",
        "anchor": "privacy"
      },
      {
        "label": "Tarife und Preise",
        "anchor": "pricing"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen, die Sie vor dem Abo prüfen sollten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast ist ein Launcher für Mac und Windows, dessen KI-Funktionen laut Hersteller sowohl über Ollama auf Ihrem eigenen Rechner installierte Modelle als auch Cloud-Modelle nutzen können."
          },
          {
            "type": "plain-terms",
            "text": "Local Models ist eine Pro-Funktion für Quick AI, AI Chat und AI Commands; der Hersteller sagt, diese Gespräche blieben auf Ihrem Rechner, während Raycast-AI-Modelle, Diktat und einige Tools die Cloud nutzen. Ausnahme ist Memory: Ist es eingeschaltet, verarbeitet ein bei Raycast gehostetes Modell aktuelle Chats."
          }
        ],
        "items": [
          "Hybrid: Ollama-Modelle laufen laut Hersteller auf Ihrem Rechner, Cloud-Modelle bei den Anbietern; Local Models braucht den Pro-Tarif.",
          "Pflege: Version 2.18, laut Release Notes des Herstellers am 18. Dezember 2026 erschienen, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: Die App hat geschlossenen Quellcode; der Hersteller veröffentlicht Erweiterungen in einem offenen Repository, das GitHub als MIT-lizenziert ausweist.",
          "Kosten: Der Hersteller nennt Pro mit 10 $ im Monat oder 96 $ im Jahr; der Free-Tarif hat keine KI, und Gespräche mit Ollama-Modellen verbrauchen laut Hersteller keine KI-Credits.",
          "Cloud-Teile: Laut Hersteller nutzen Diktat, die Extension-AI-API, die Emoji-Suche und Tools wie die Bilderzeugung weiterhin Raycast AI oder ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Raycast weder installiert noch getestet oder geprüft. Aussagen zu Datenschutz, Speicherung und dazu, was auf Ihrem Rechner bleibt, stammen vom Hersteller. Chats, Dateien und Bildschirminhalte, die Sie an ein Cloud-Modell senden, erreichen dessen Anbieter; was dieser damit tut, müssen Sie selbst prüfen (keine Rechtsberatung)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Raycast beziehen",
        "content": [
          "**Raycast ist ein Download von der Website des Herstellers für den Mac, mit einer Windows-App und einer iPhone-App; die App hat geschlossenen Quellcode.** Für lokale Modelle installieren Sie laut Handbuch des Herstellers zusätzlich die Ollama-App."
        ],
        "columns": [
          "Element",
          "Link"
        ],
        "rows": [
          {
            "Element": "Website",
            "Link": "[raycast.com](https://www.raycast.com)"
          },
          {
            "Element": "Release Notes (Mac)",
            "Link": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "Element": "Windows",
            "Link": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "Element": "iPhone (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "Element": "Tarife und Preise",
            "Link": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "Element": "Ollama herunterladen",
            "Link": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "Element": "Handbuchseite Local Models",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "Element": "KI-Datenschutz und Sicherheit",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "Element": "Datenschutzerklärung",
            "Link": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "Geprüfte Version: 2.18, in den Mac-Release-Notes des Herstellers auf den 18. Dezember 2026 datiert, der neueste Eintrag zum Zeitpunkt der Prüfung. Die Windows-Seite nennt v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Raycast"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Raycast": "2.18 (Mac)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Raycast": "18. Dezember 2026 (Release Notes)"
          },
          {
            "Merkmal": "Lizenz",
            "Raycast": "Geschlossener Quellcode (App)"
          },
          {
            "Merkmal": "Plattformen",
            "Raycast": "Mac, Windows 10+, iPhone (Herstellerseiten)"
          },
          {
            "Merkmal": "Verarbeitung",
            "Raycast": "Hybrid laut Hersteller (siehe Wohin Ihre Daten gehen)"
          },
          {
            "Merkmal": "Modelle auf Ihrem Rechner",
            "Raycast": "Über Ollama, Pro-Tarif (Handbuch)"
          },
          {
            "Merkmal": "Preis",
            "Raycast": "Free ohne KI; Pro 10 $/Monat (Herstellerseite)"
          },
          {
            "Merkmal": "Hersteller",
            "Raycast": "Raycast Technologies Ltd. (UK, laut Nutzungsbedingungen)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Was Raycast macht",
        "content": [
          "**Laut Hersteller ist Raycast ein Launcher, der Produktivitätswerkzeuge und Erweiterungen bündelt; zu den KI-Funktionen gehören Quick AI, AI Chat, AI Commands, AI Extensions, Dictation und Screen Awareness.** Das Handbuch des Herstellers listet diese unter 18 KI-Funktionen und kennzeichnet den KI-Bereich als Pro-exklusiv.",
          "Diese Rezension behandelt die KI-Funktionen und welche davon Modelle von Ihrem eigenen Rechner nutzen können. Die klassischen Launcher-Funktionen wie Zwischenablage-Verlauf, Snippets und Fensterverwaltung liegen außerhalb des Umfangs.",
          "Neben den Raycast-AI-Modellen beschreibt das Handbuch drei weitere Wege, Modelle anzubinden: Ihren eigenen API-Schlüssel für Anthropic, Google, OpenAI oder OpenRouter, einen von Ihnen konfigurierten OpenAI-kompatiblen Anbieter und Ihr Claude- oder ChatGPT-Abonnement. Laut Handbuch ist jeder davon eine Pro-Funktion oder eine Verbindung zu einem externen Anbieter."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**Local Models braucht laut Handbuch des Herstellers einen Raycast-Pro-Tarif und die Ollama-App.** Es führt Local Models für Mac und Windows."
        ],
        "columns": [
          "Element",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Element": "Mac",
            "Laut Hersteller": "macOS Tahoe, Apple Silicon (Startseite)"
          },
          {
            "Element": "Windows",
            "Laut Hersteller": "Windows 10 21H2+ und Windows 11"
          },
          {
            "Element": "iPhone",
            "Laut Hersteller": "App-Store-App, iOS 18 oder neuer"
          },
          {
            "Element": "Lokale Modelle",
            "Laut Hersteller": "Pro-Tarif plus Ollama-App"
          },
          {
            "Element": "Hardware für Modelle",
            "Laut Hersteller": "Hängt von der Modellgröße ab; kein Minimum genannt"
          }
        ],
        "note": "Das Handbuch führt Local Models für Mac und Windows. Eine Mindesthardware nennt es nicht: Die Leistung hängt von Hardware und Modellgröße ab, und laut Handbuch läuft `qwen3.8:latest` auf den meisten modernen Laptops gut. Für lokale Modelle zeigt Raycast keine Geschwindigkeits- oder Intelligenzwerte."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Ollama-Modelle in Raycast ein",
        "content": [
          "**Die Reihenfolge folgt der Seite des Herstellers zu Local Models; dafür brauchen Sie einen Raycast-Pro-Tarif unter Mac oder Windows.**"
        ],
        "numberedItems": [
          "Laden Sie Raycast von raycast.com und aktivieren Sie einen Pro-Tarif.",
          "Installieren Sie die Ollama-App oder klicken Sie unter Settings, AI, Models & Providers, Local Models auf Install Ollama app.",
          "Geben Sie unter Install Ollama Model einen Modellnamen ein, etwa `qwen3.8:latest`, und klicken Sie auf Install.",
          "Wenn ein mit `ollama pull` geladenes Modell nicht von selbst erscheint, klicken Sie auf Sync Models.",
          "Wählen Sie das Modell in der Modellauswahl unter Local. Laut Hersteller startet Raycast den Ollama-Server für Sie.",
          "Optional: Für Ollama auf einem anderen Rechner setzen Sie das Feld Ollama Host; dieser Server muss bereits laufen."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Welche KI-Funktionen Ollama-Modelle nutzen",
        "content": [
          "**Laut der Seite des Herstellers zu Local Models funktionieren über Ollama installierte Modelle in Quick AI, AI Chat und AI Commands; Vision-Modelle nehmen Bildanhänge an, Modelle mit Werkzeugnutzung arbeiten mit AI Extensions und Denkmodelle zeigen ihre Überlegungen.** Die Seite beschreibt Local Models als Raycast-Pro-Funktion."
        ],
        "columns": [
          "Funktion",
          "Mit Ollama-Modellen laut Hersteller"
        ],
        "rows": [
          {
            "Funktion": "Quick AI",
            "Mit Ollama-Modellen laut Hersteller": "Funktioniert mit lokalen Modellen"
          },
          {
            "Funktion": "AI Chat",
            "Mit Ollama-Modellen laut Hersteller": "Funktioniert mit lokalen Modellen"
          },
          {
            "Funktion": "AI Commands",
            "Mit Ollama-Modellen laut Hersteller": "Funktioniert mit lokalen Modellen"
          },
          {
            "Funktion": "AI Extensions",
            "Mit Ollama-Modellen laut Hersteller": "Nur Modelle mit Werkzeugnutzung"
          },
          {
            "Funktion": "Extension-AI-API",
            "Mit Ollama-Modellen laut Hersteller": "Nutzt weiterhin Raycast AI"
          },
          {
            "Funktion": "Emoji-Suche",
            "Mit Ollama-Modellen laut Hersteller": "Nutzt weiterhin Raycast AI"
          },
          {
            "Funktion": "Tools zur Bilderzeugung",
            "Mit Ollama-Modellen laut Hersteller": "Serverseitiges Raycast-AI-Modell; braucht Internet"
          }
        ],
        "items": [
          "**Entferntes Ollama.** Der Hersteller sagt, ein Feld Ollama Host verweise auf einen anderen Server, der bereits laufen und erreichbar sein muss.",
          "**Credits.** Der Hersteller sagt, Gespräche mit lokalen Modellen verbrauchten keine KI-Credits; serverseitige Tools wie die Bilderzeugung nutzen weiterhin ein Raycast-AI-Modell und zählen gegen die Credits.",
          "**Weitere Werkzeuge.** Der Hersteller dokumentiert Custom Providers (OpenAI-kompatible Endpunkte, Anfragen gehen von Ihrem Gerät direkt an den Endpunkt) und einen MCP-Client mit Stdio-Servern, die lokal laufen; beides sind Pro-Funktionen.",
          "**LM Studio und andere Server.** Laut Hersteller lässt sich jeder lokale Server mit OpenAI-kompatibler API über Custom Providers einbinden, mit in einer Konfigurationsdatei beschriebenen Modellen; Bilder an Custom Providers werden laut Hersteller weiterhin auf Raycast-Server hochgeladen."
        ],
        "note": "Ob Ollama selbst lokale KI ist, ist eine eigene Frage, die die [Ollama-Rezension](/de/power-local-llm/ollama-review) behandelt."
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Laut Hersteller wählen Sie ein lokales Modell wie jedes andere in der Modellauswahl und nutzen es an drei Stellen.**"
        ],
        "items": [
          "**Quick AI.** Frage in die Root Search tippen und Tab drücken; die Antwort erscheint im selben Fenster, Rückfragen führen das Gespräch fort.",
          "**AI Commands.** Text in einer beliebigen App markieren, Raycast öffnen und einen Befehl wie Improve Writing starten, oder einen eigenen Prompt wie `Summarize {selection} into three bullet points`.",
          "**AI Chat.** Ein Chatfenster mit gespeichertem Verlauf; Vision-Modelle nehmen Bilder an, Modelle mit Werkzeugnutzung arbeiten mit AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Erwarten, dass Quick Fix das lokale Modell nutzt.** Laut Hersteller läuft Quick Fix immer über Raycast AI und verbraucht KI-Credits, auch wenn AI Commands ein lokales Modell nutzen.",
          "**Modell fehlt in der Auswahl.** Klicken Sie auf Sync Models und prüfen Sie mit `ollama list`, ob Ollama es sieht.",
          "**Ollama gilt als nicht installiert.** Der Hersteller rät, die Ollama-App einmal zu starten und Sync Models zu klicken oder das Feld Ollama Host zu setzen.",
          "**Langsame Antworten oder Speichermangel.** Wechseln Sie zu einem kleineren Modell oder einer kleineren Variante; laut Hersteller begrenzt Raycast den Kontext für lokale Modelle auf 64k Tokens.",
          "**LM Studio unter Local Models suchen.** Dieser Bereich ist für Ollama; andere OpenAI-kompatible Server binden Sie über Custom Providers ein."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Wohin Ihre Daten gehen",
        "content": [
          "**Laut Hersteller gehen Anfragen an ein lokales Modell von Raycast an einen Ollama-Server auf Ihrem Rechner oder an einen von Ihnen gesetzten entfernten Ollama-Host, und Ihre Prompts und Antworten werden weder an Raycast noch an Dritte gesendet; alles andere hängt vom gewählten Modell oder der Funktion ab.**"
        ],
        "items": [
          "Raycast-AI-Modelle stammen laut Datenschutzseite des Herstellers von Anbietern wie OpenAI, Anthropic, Google Gemini und Mistral AI; die Seite sagt, alle von Raycast AI bereitgestellten Modelle stünden unter Zero Data Retention, mit aufgeführten Ausnahmen für einzelne Anbieter und Modelle (30 Tage Speicherung), und Ihre Daten würden nicht zum Training von Modellen verwendet.",
          "Mit eigenem API-Schlüssel werden laut Hersteller Anfragen an Anthropic, Google und OpenAI über die Server von Raycast verarbeitet, während Anfragen an OpenRouter und Custom Providers direkt von Ihrem Gerät zum Anbieter gehen.",
          "Diktat-Audio wird laut Hersteller von ElevenLabs ohne Datenspeicherung transkribiert; die Transkriptionen werden auf Ihrem Gerät gespeichert.",
          "Der Hersteller sagt, Bilder würden standardmäßig auf seine Server hochgeladen; bei ausgeschaltetem Cloud Sync oder nicht synchronisiertem Chatverlauf bleiben Bilder, die an lokale Modelle gehen, auf Ihrem Gerät.",
          "Ist Memory eingeschaltet, werden laut Hersteller aktuelle Chats aus jedem Modell regelmäßig von einem bei Raycast gehosteten Modell verarbeitet; Memory lässt sich in den Einstellungen ausschalten.",
          "Der Hersteller sagt, Raycast speichere Ihren Chatverlauf, verschlüsselt bei aktivem Cloud Sync, und behalte grundlegende Metadaten wie die Zahl der erzeugten Tokens."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ihre Verantwortung: Raycast kann Cloud-Modelle mit Dateien, Bildschirminhalten und Erweiterungen verbinden, die Sie zulassen. Laut Datenschutzerklärung des Herstellers verarbeitet Raycast Technologies Ltd. Prompts und hochgeladene Dateien, um KI-Funktionen bereitzustellen. Prüfen Sie, wie jeder gewählte Anbieter Ihre Daten behandelt, und bedenken Sie die Daten anderer Personen in dem, was Sie senden. Das ist keine Rechtsberatung."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarife und Preise",
        "content": [
          "**Laut Preisseite des Herstellers kostet Free 0 $ und hat keine KI; KI-Funktionen, auch Local Models, brauchen einen kostenpflichtigen Pro-Tarif für 10 $ im Monat oder 96 $ im Jahr.** Die Preise wurden am 24. Dezember 2026 gelesen und sind in US-Dollar angegeben; die Seite nennt keinen Währungscode und keine Steuerangaben."
        ],
        "columns": [
          "Tarif",
          "Preis (USD)",
          "Enthält"
        ],
        "rows": [
          {
            "Tarif": "Free",
            "Preis (USD)": "0 $",
            "Enthält": "Grundfunktionen des Launchers; keine KI"
          },
          {
            "Tarif": "Pro",
            "Preis (USD)": "10 $/Monat oder 96 $/Jahr",
            "Enthält": "Raycast AI, 500 KI-Credits im Monat"
          },
          {
            "Tarif": "Plus",
            "Preis (USD)": "20 $/Monat oder 192 $/Jahr",
            "Enthält": "3.000 Credits, Spitzenmodelle"
          },
          {
            "Tarif": "Max",
            "Preis (USD)": "50 $/Monat oder 480 $/Jahr",
            "Enthält": "7.500 Credits, Spitzenmodelle"
          },
          {
            "Tarif": "Ollama-Modelle",
            "Preis (USD)": "Separat bepreist",
            "Enthält": "Pro nötig; keine Credits verbraucht"
          }
        ],
        "note": "Der Hersteller nennt außerdem Team-Tarife und einen Enterprise-Tarif; sie sind hier nicht abgedeckt. Der Hersteller sagt, es gebe keinen Pro-Tarif ohne KI, und das Diktat habe ein einmaliges Kontingent von 2.000 Gratis-Wörtern, mit unbegrenzter Nutzung in Pro. Prüfen Sie die aktuellen Preise auf der Preisseite, bevor Sie kaufen."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Mac-Nutzerinnen und -Nutzer, die bereits in Raycast arbeiten** und möchten, dass Quick AI, AI Chat oder AI Commands laut Hersteller Modelle aus Ollama auf dem eigenen Rechner nutzen.",
          "**Menschen, die Cloud- und Ollama-Modelle mischen** und eine gemeinsame Modellauswahl wünschen, wobei der Datenfluss vom gewählten Modell abhängt.",
          "**Menschen, die Erweiterungen oder MCP-Server mit einem KI-Chat verbinden**, laut den Seiten des Herstellers zu AI Extensions und MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen, die Sie vor dem Abo prüfen sollten",
        "items": [
          "**Kosten.** Local Models braucht ein Pro-Abonnement und eignet sich daher nicht für Menschen, die lokale KI ganz ohne Abonnement möchten.",
          "**Plattformen.** Das Handbuch führt Local Models für Mac und Windows, nicht für das iPhone.",
          "**Cloud-Teile.** Laut Hersteller laufen Quick Fix, Diktat, Emoji-Suche, Extension-AI-API und Bilderzeugung nicht auf Ihrem Ollama-Modell.",
          "**Code.** Die App hat geschlossenen Quellcode, ihr Code lässt sich nicht einsehen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast im Vergleich mit Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Raycast",
            "Plattformen": "Mac, Windows, iPhone",
            "Preis / Lizenz": "Free; Pro 10 $/Monat / geschlossen",
            "Wichtigster Unterschied": "Launcher; Ollama-Modelle in Pro, Cloud-Modelle und Tools"
          },
          {
            "App": "[Everywhere](/de/power-local-llm/everywhere-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Gratis / AGPL-3.0",
            "Wichtigster Unterschied": "Quelloffener Assistent, der auf Abruf Ihr aktives Fenster liest"
          },
          {
            "App": "[BoltAI](/de/power-local-llm/boltai-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Freemium / geschlossen",
            "Wichtigster Unterschied": "Nativer Mac-KI-Client mit Ollama-Unterstützung"
          },
          {
            "App": "[Jarvis](/de/power-local-llm/jarvis-mac-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Gratis / Open Source",
            "Wichtigster Unterschied": "Offline-orientierter Sprachassistent für macOS"
          }
        ],
        "note": "Raycast ist zuerst ein Launcher und erst dann ein KI-Client; die Apps sind daher Nachbarn, keine direkten Ersatzlösungen. Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Führt Raycast KI-Modelle auf meinem Rechner aus?",
            "a": "Laut Hersteller kann es das: Im Pro-Tarif funktionieren über Ollama installierte Modelle in Quick AI, AI Chat und AI Commands, und Raycast startet den Ollama-Server, wenn Sie eines nutzen. Raycast-AI-Modelle, Diktat und einige Tools laufen in der Cloud."
          },
          {
            "q": "Funktionieren lokale Modelle in Raycast unter Windows?",
            "a": "Ja, laut Handbuch des Herstellers, das Local Models als Pro-Funktion für Mac und Windows führt. Das iPhone ist dafür nicht genannt."
          },
          {
            "q": "Verlassen Gespräche mit Ollama-Modellen meinen Rechner?",
            "a": "Der Hersteller sagt, Anfragen gingen an einen Ollama-Server auf Ihrem Rechner oder an einen von Ihnen konfigurierten entfernten Ollama-Host, und Prompts und Antworten würden weder an Raycast noch an Dritte gesendet. Er nennt Ausnahmen: Bilder werden standardmäßig hochgeladen, sofern Cloud Sync nicht aus ist, Memory nutzt ein bei Raycast gehostetes Modell, und einige Tools nutzen Raycast AI."
          },
          {
            "q": "Braucht Raycast für lokale Modelle ein Abonnement?",
            "a": "Ja, laut Handbuch des Herstellers, das Local Models eine Raycast-Pro-Funktion nennt. Die Preisseite führt Pro mit 10 $ im Monat oder 96 $ im Jahr und sagt, es gebe keinen Pro-Tarif ohne KI."
          },
          {
            "q": "Verbrauchen lokale Modelle KI-Credits?",
            "a": "Der Hersteller sagt nein: Credits gelten nur für Inferenz, die Raycast AI bereitstellt, und die Nutzungssummen im Chat werden für lokale Modelle ausgeblendet, weil sie keine Credits verbrauchen. Serverseitige Tools wie die Bilderzeugung nutzen weiterhin ein Raycast-AI-Modell und zählen gegen die Credits."
          },
          {
            "q": "Wird das Diktat auf meinem Gerät verarbeitet?",
            "a": "Nein, laut Hersteller: Das Audio wird von ElevenLabs ohne Datenspeicherung transkribiert, und die Transkriptionen werden auf Ihrem Gerät gespeichert. Es gibt ein einmaliges Kontingent von 2.000 Gratis-Wörtern und unbegrenzte Nutzung in Pro."
          },
          {
            "q": "Unterstützt Raycast MCP?",
            "a": "Der Hersteller sagt ja: Raycast kann MCP-Server anbinden, auch lokal laufende Stdio-Server, und unter Mac und Windows als MCP-Server arbeiten, der nur auf Ihrem Computer lauscht. Beides sind laut Handbuch Pro-Funktionen."
          },
          {
            "q": "Ist Raycast lokale KI?",
            "a": "Raycast ist kein KI-Modell. Laut Hersteller können die KI-Funktionen im Pro-Tarif Ollama-Modelle auf Ihrem Rechner nutzen, während Raycast-AI-Modelle und einige Tools die Cloud nutzen. Deshalb ordnet PromptQuorum es als hybrid ein."
          },
          {
            "q": "Ist Raycast Open Source?",
            "a": "Die App hat geschlossenen Quellcode. Der Hersteller veröffentlicht seine Erweiterungen in einem offenen Repository, das GitHub unter der MIT-Lizenz führt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Raycast eignet sich für Mac-Nutzerinnen und -Nutzer, die bereits im Launcher arbeiten und möchten, dass KI-Chat und KI-Befehle Modelle aus Ollama auf dem eigenen Rechner nutzen, die laut Hersteller auf diesem Rechner bleiben und keine Credits verbrauchen. Ausnahme ist Memory: Ist es eingeschaltet, verarbeitet ein bei Raycast gehostetes Modell aktuelle Chats.",
          "Abzuwägen: Local Models braucht ein Pro-Abonnement, die App hat geschlossenen Quellcode, und Diktat, Quick Fix und einige Tools nutzen die Cloud."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — unterstützte Funktionen, Einrichtung, Credits und Grenzen.",
          "[KI-Überblick](https://manual.raycast.com/ai) — die Liste der KI-Funktionen.",
          "[KI-Datenschutz und Sicherheit](https://manual.raycast.com/ai/raycast-ai-privacy-security) — Anbieter, Speicherung, lokale Modelle, Memory, Diktat.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol) und [Dictation](https://manual.raycast.com/ai/dictation) — Handbuchseiten des Herstellers.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat) und [AI Commands](https://manual.raycast.com/ai/ai-commands) — Bedienung der Funktionen, einschließlich Quick Fix.",
          "[Local Models, Textfassung](https://manual.raycast.com/ai/local-models.md) — Plattformen, FAQ und Fehlerbehebung.",
          "[Preise](https://www.raycast.com/pricing) — Tarife und Preise.",
          "[Mac-Release-Notes](https://www.raycast.com/changelog/macos) — Version 2.18 vom 18. Dezember 2026.",
          "Seiten zu [Windows](https://www.raycast.com/windows) und [iPhone](https://www.raycast.com/ios) — Plattformen und Versionen.",
          "[Datenschutzerklärung](https://www.raycast.com/privacy) und [Nutzungsbedingungen](https://www.raycast.com/terms-of-service) — Betreiber, Verarbeitung von KI-Eingaben, anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, die Raycast für lokale Modelle nutzt.",
          "[Everywhere-Rezension](/de/power-local-llm/everywhere-review) — ein quelloffener Desktop-Assistent mit Ollama-Unterstützung.",
          "[BoltAI-Rezension](/de/power-local-llm/boltai-review) — ein nativer Mac-KI-Client.",
          "[Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp)",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-es.webp",
    "title": "Reseña de Raycast: modelos de Ollama sin conexión en un lanzador para Mac y Windows",
    "seoTitle": "Reseña de Raycast: Ollama sin conexión en Mac y Windows",
    "intro": "Raycast es un lanzador para Mac y Windows cuyas funciones de IA, según el fabricante, pueden usar modelos de Ollama en tu propio equipo sin conexión a internet. Esta reseña cubre la configuración, el hardware, el uso diario y lo que sigue yendo a la nube, a partir de las páginas del fabricante.",
    "metaDescription": "Reseña de Raycast: según el fabricante, Pro usa modelos de Ollama sin conexión en Quick AI y AI Chat. Configuración, precio y datos.",
    "twitterDescription": "Reseña de Raycast: según el fabricante, los modelos de Ollama funcionan sin conexión desde el lanzador (Pro), sin créditos de IA. Precio y límites.",
    "audience": "Usuarios de Mac que ya trabajan con Raycast o lo están valorando y quieren saber, antes de pagar, qué funciones de IA pueden usar modelos de Ollama en su propio equipo, qué sigue yendo a la nube y cuánto cuestan los planes.",
    "readTime": "9 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Raycast",
    "targetKeywords": [
      "reseña raycast",
      "raycast ai modelos locales",
      "raycast ollama",
      "raycast chat ia mac",
      "raycast pro precio",
      "raycast ai privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**Según el fabricante, Raycast permite usar modelos de Ollama sin conexión desde un lanzador para Mac y Windows: en el plan Pro funcionan en Quick AI, AI Chat y AI Commands y no consumen créditos de IA.** Según el fabricante, tus prompts van a Ollama en tu equipo; si Memory está activada, un modelo alojado por Raycast procesa además los chats recientes. La versión 2.18 (18 de diciembre de 2026) es de código cerrado; los modelos de Raycast AI, el dictado y algunas herramientas del servidor usan la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Raycast AI usar modelos que se ejecutan en mi propio equipo?",
        "answer": "Según el fabricante, sí, como función Pro en Mac y Windows: los modelos instalados con Ollama funcionan en Quick AI, AI Chat y AI Commands, sin conexión a internet y sin consumir créditos de IA. Los propios modelos de Raycast AI, el dictado y algunas herramientas se ejecutan en la nube.",
        "bullets": [
          "El fabricante dice que necesitas la app de Ollama y un plan Pro; Raycast inicia el servidor de Ollama cuando usas uno de esos modelos.",
          "El fabricante dice que la Extension AI API y la búsqueda de emojis siguen usando Raycast AI, y que herramientas como la generación de imágenes usan un modelo de Raycast AI, requieren internet y cuentan contra los créditos.",
          "Según el fabricante, el dictado lo procesa ElevenLabs con retención cero de datos.",
          "Lo que haga un proveedor con los datos que envías a un modelo en la nube lo debes comprobar tú; esto no es asesoramiento legal."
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
        "label": "Cómo conseguir Raycast",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Raycast",
        "anchor": "what-is-raycast"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Cómo configurar modelos de Ollama en Raycast",
        "anchor": "setup"
      },
      {
        "label": "Qué funciones de IA usan modelos de Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Adónde van tus datos",
        "anchor": "privacy"
      },
      {
        "label": "Planes y precios",
        "anchor": "pricing"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites que conviene revisar antes de suscribirte",
        "anchor": "who-should-not-use"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast es un lanzador para Mac y Windows cuyas funciones de IA pueden, según su fabricante, usar modelos instalados con Ollama en tu propio equipo además de modelos en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Local Models es una función Pro para Quick AI, AI Chat y AI Commands; el fabricante dice que esas conversaciones se quedan en tu equipo, mientras que los modelos de Raycast AI, el dictado y algunas herramientas usan la nube. La excepción es Memory: si está activada, un modelo alojado por Raycast procesa los chats recientes."
          }
        ],
        "items": [
          "Híbrido: los modelos de Ollama se ejecutan en tu equipo y los modelos en la nube en los proveedores, según el fabricante; Local Models requiere el plan Pro.",
          "Mantenimiento: versión 2.18, publicada el 18 de diciembre de 2026 según las notas de versión del fabricante, así que no hay aviso de proyecto abandonado.",
          "Licencia: la app es de código cerrado; el fabricante publica extensiones en un repositorio abierto que GitHub indica con licencia MIT.",
          "Coste: el fabricante lista Pro a 10 $ al mes o 96 $ al año; el plan Free no incluye IA, y las conversaciones con modelos de Ollama no consumen créditos de IA, según el fabricante.",
          "Partes en la nube: el fabricante dice que el dictado, la Extension AI API, la búsqueda de emojis y herramientas como la generación de imágenes siguen usando Raycast AI o ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni auditado Raycast. Las afirmaciones sobre privacidad, retención y lo que se queda en tu equipo son del propio fabricante. Los chats, archivos y contenido de pantalla que envíes a un modelo en la nube llegan a su proveedor; lo que haga con ellos lo debes comprobar tú (no es asesoramiento legal)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguir Raycast",
        "content": [
          "**Raycast se descarga desde la web del fabricante para Mac, con una app para Windows y otra para iPhone; la app es de código cerrado.** Para los modelos locales instalas además la app de Ollama, según el manual del fabricante."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[raycast.com](https://www.raycast.com)"
          },
          {
            "Elemento": "Notas de versión (Mac)",
            "Enlace": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "Elemento": "iPhone (App Store)",
            "Enlace": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "Elemento": "Descargar Ollama",
            "Enlace": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "Elemento": "Página del manual sobre Local Models",
            "Enlace": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "Elemento": "Privacidad y seguridad de la IA",
            "Enlace": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "Versión revisada: 2.18, con fecha 18 de diciembre de 2026 en las notas de versión de Mac del fabricante, la entrada más reciente al comprobarlo. La página de Windows indica v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Raycast"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Raycast": "2.18 (Mac)"
          },
          {
            "Atributo": "Última actualización",
            "Raycast": "18 de diciembre de 2026 (notas de versión)"
          },
          {
            "Atributo": "Licencia",
            "Raycast": "Código cerrado (app)"
          },
          {
            "Atributo": "Plataformas",
            "Raycast": "Mac, Windows 10+, iPhone (páginas del fabricante)"
          },
          {
            "Atributo": "Procesamiento",
            "Raycast": "Híbrido, según el fabricante (ver Adónde van tus datos)"
          },
          {
            "Atributo": "Modelos en tu equipo",
            "Raycast": "Con Ollama, plan Pro (manual del fabricante)"
          },
          {
            "Atributo": "Precio",
            "Raycast": "Free sin IA; Pro 10 $/mes (página del fabricante)"
          },
          {
            "Atributo": "Fabricante",
            "Raycast": "Raycast Technologies Ltd. (Reino Unido, según los términos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Qué hace Raycast",
        "content": [
          "**Según su fabricante, Raycast es un lanzador que reúne herramientas de productividad y extensiones, y sus funciones de IA incluyen Quick AI, AI Chat, AI Commands, AI Extensions, Dictation y Screen Awareness.** El manual del fabricante las lista entre 18 funciones de IA y marca la sección de IA como exclusiva de Pro.",
          "Esta reseña cubre las funciones de IA y cuáles de ellas pueden usar modelos de tu propio equipo. Las funciones clásicas del lanzador, como el historial del portapapeles, los snippets y la gestión de ventanas, quedan fuera de su alcance.",
          "Además de los modelos de Raycast AI, el manual del fabricante describe tres formas más de conectar modelos: tu propia clave de API de Anthropic, Google, OpenAI u OpenRouter, un proveedor compatible con OpenAI que configures y tu suscripción a Claude o ChatGPT. Según el manual, cada una es una función Pro o una conexión con un proveedor externo."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**Local Models requiere un plan Raycast Pro y la app de Ollama, según el manual del fabricante.** El manual la indica para Mac y Windows."
        ],
        "columns": [
          "Elemento",
          "Según el fabricante"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Según el fabricante": "macOS Tahoe, Apple Silicon (página de inicio)"
          },
          {
            "Elemento": "Windows",
            "Según el fabricante": "Windows 10 21H2+ y Windows 11"
          },
          {
            "Elemento": "iPhone",
            "Según el fabricante": "App del App Store, iOS 18 o posterior"
          },
          {
            "Elemento": "Modelos locales",
            "Según el fabricante": "Plan Pro más la app de Ollama"
          },
          {
            "Elemento": "Hardware para modelos",
            "Según el fabricante": "Depende del tamaño del modelo; sin mínimo indicado"
          }
        ],
        "note": "El manual indica Local Models para Mac y Windows. No fija un hardware mínimo: el rendimiento depende de tu equipo y del tamaño del modelo, y según el manual `qwen3.8:latest` va bien en la mayoría de los portátiles modernos. Raycast no muestra puntuaciones de velocidad ni de inteligencia para los modelos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar modelos de Ollama en Raycast",
        "content": [
          "**El orden sigue la página Local Models del fabricante; necesitas un plan Raycast Pro en Mac o Windows.**"
        ],
        "numberedItems": [
          "Descarga Raycast desde raycast.com y activa un plan Pro.",
          "Instala la app de Ollama, o pulsa Install Ollama app en Settings, AI, Models & Providers, Local Models.",
          "Escribe el nombre de un modelo en Install Ollama Model, por ejemplo `qwen3.8:latest`, y pulsa Install.",
          "Si un modelo bajado con `ollama pull` no aparece solo, pulsa Sync Models.",
          "Elige el modelo en la sección Local del selector. Según el fabricante, Raycast inicia el servidor de Ollama por ti.",
          "Opcional: para usar Ollama en otro equipo, rellena el campo Ollama Host; ese servidor ya debe estar en marcha."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Qué funciones de IA usan modelos de Ollama",
        "content": [
          "**Según la página de Local Models del fabricante, los modelos instalados con Ollama funcionan en Quick AI, AI Chat y AI Commands; los modelos de visión aceptan imágenes adjuntas, los modelos con uso de herramientas funcionan con AI Extensions y los modelos de razonamiento muestran su razonamiento.** La página describe Local Models como una función de Raycast Pro."
        ],
        "columns": [
          "Función",
          "Con modelos de Ollama, según el fabricante"
        ],
        "rows": [
          {
            "Función": "Quick AI",
            "Con modelos de Ollama, según el fabricante": "Funciona con modelos locales"
          },
          {
            "Función": "AI Chat",
            "Con modelos de Ollama, según el fabricante": "Funciona con modelos locales"
          },
          {
            "Función": "AI Commands",
            "Con modelos de Ollama, según el fabricante": "Funciona con modelos locales"
          },
          {
            "Función": "AI Extensions",
            "Con modelos de Ollama, según el fabricante": "Solo modelos con uso de herramientas"
          },
          {
            "Función": "Extension AI API",
            "Con modelos de Ollama, según el fabricante": "Sigue usando Raycast AI"
          },
          {
            "Función": "Búsqueda de emojis",
            "Con modelos de Ollama, según el fabricante": "Sigue usando Raycast AI"
          },
          {
            "Función": "Herramientas de imágenes",
            "Con modelos de Ollama, según el fabricante": "Modelo de Raycast AI en servidor; requiere internet"
          }
        ],
        "items": [
          "**Ollama remoto.** El fabricante dice que un campo Ollama Host apunta a otro servidor, que ya debe estar en marcha y accesible.",
          "**Créditos.** El fabricante dice que las conversaciones con modelos locales no consumen créditos de IA; las herramientas del servidor, como la generación de imágenes, siguen usando un modelo de Raycast AI y cuentan contra los créditos.",
          "**Otras herramientas.** El fabricante documenta Custom Providers (endpoints compatibles con OpenAI, con solicitudes enviadas desde tu dispositivo al endpoint) y un cliente MCP con servidores Stdio que se ejecutan en local; ambos son funciones Pro.",
          "**LM Studio y otros servidores.** Según el fabricante, cualquier servidor local con API compatible con OpenAI puede añadirse en Custom Providers, describiendo los modelos en un archivo de configuración; también indica que las imágenes enviadas a Custom Providers se siguen subiendo a los servidores de Raycast."
        ],
        "note": "Si Ollama es IA local es otra cuestión, que trata la [reseña de Ollama](/es/power-local-llm/ollama-review)."
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**Según el fabricante, eliges un modelo local en el selector como cualquier otro y lo usas en tres sitios.**"
        ],
        "items": [
          "**Quick AI.** Escribe una pregunta en Root Search y pulsa Tab: la respuesta aparece en la misma ventana y puedes seguir preguntando.",
          "**AI Commands.** Selecciona texto en cualquier app, abre Raycast y ejecuta un comando como Improve Writing, o tu propio prompt, por ejemplo `Summarize {selection} into three bullet points`.",
          "**AI Chat.** Una ventana de chat con historial; los modelos con visión aceptan imágenes y los que usan herramientas funcionan con AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Esperar que Quick Fix use tu modelo local.** Según el fabricante, Quick Fix siempre usa Raycast AI y gasta créditos, aunque AI Commands use un modelo local.",
          "**El modelo no aparece en el selector.** Pulsa Sync Models y comprueba con `ollama list` que Ollama lo ve.",
          "**Ollama figura como no instalado.** El fabricante sugiere abrir la app de Ollama una vez y pulsar Sync Models, o rellenar Ollama Host.",
          "**Respuestas lentas o falta de memoria.** Cambia a un modelo o variante más pequeños; el fabricante indica que Raycast limita a 64k tokens el contexto de los modelos locales.",
          "**Buscar LM Studio en Local Models.** Esa sección es para Ollama; otros servidores compatibles con OpenAI se añaden en Custom Providers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Adónde van tus datos",
        "content": [
          "**Según el fabricante, las solicitudes a un modelo local van de Raycast a un servidor de Ollama en tu equipo, o a un host de Ollama remoto que configures, y tus prompts y respuestas no se envían a Raycast ni a terceros; todo lo demás depende del modelo o la función que uses.**"
        ],
        "items": [
          "Los modelos de Raycast AI proceden de proveedores como OpenAI, Anthropic, Google Gemini y Mistral AI, según la página de privacidad del fabricante, que dice que todos los modelos que ofrece Raycast AI tienen retención cero de datos, con excepciones indicadas para algunos proveedores y modelos (retención de 30 días), y que tus datos no se usan para entrenar modelos.",
          "Con tu propia clave de API, el fabricante dice que las solicitudes a Anthropic, Google y OpenAI se procesan a través de los servidores de Raycast, mientras que las solicitudes a OpenRouter y a Custom Providers van directamente desde tu dispositivo al proveedor.",
          "Según el fabricante, el audio del dictado lo transcribe ElevenLabs con retención cero de datos; las transcripciones se guardan en tu dispositivo.",
          "El fabricante dice que las imágenes se suben por defecto a sus servidores; con Cloud Sync desactivado o el historial de chat sin sincronizar, las imágenes enviadas a modelos locales se quedan en tu dispositivo.",
          "Si Memory está activada, el fabricante dice que los chats recientes de cualquier modelo los procesa periódicamente un modelo alojado por Raycast, y que Memory se puede desactivar en Ajustes.",
          "El fabricante dice que Raycast guarda tu historial de chat, cifrado cuando Cloud Sync está activo, y que conserva metadatos básicos como el número de tokens generados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tu responsabilidad: Raycast puede conectar modelos en la nube con archivos, contenido de pantalla y extensiones que permitas. Según la política de privacidad del fabricante, Raycast Technologies Ltd. procesa prompts y archivos subidos para ofrecer las funciones de IA. Comprueba cómo trata cada proveedor que elijas tus datos y ten en cuenta los datos de otras personas en lo que envíes. Esto no es asesoramiento legal."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Planes y precios",
        "content": [
          "**Según la página de precios del fabricante, Free cuesta 0 $ y no incluye IA, y las funciones de IA, incluida Local Models, requieren un plan Pro de pago a 10 $ al mes o 96 $ al año.** Los precios se leyeron el 24 de diciembre de 2026 y figuran en dólares estadounidenses; la página no indica código de moneda ni detalle de impuestos."
        ],
        "columns": [
          "Plan",
          "Precio (USD)",
          "Incluye"
        ],
        "rows": [
          {
            "Plan": "Free",
            "Precio (USD)": "0 $",
            "Incluye": "Funciones básicas del lanzador; sin IA"
          },
          {
            "Plan": "Pro",
            "Precio (USD)": "10 $/mes o 96 $/año",
            "Incluye": "Raycast AI, 500 créditos de IA al mes"
          },
          {
            "Plan": "Plus",
            "Precio (USD)": "20 $/mes o 192 $/año",
            "Incluye": "3.000 créditos, modelos de gama alta"
          },
          {
            "Plan": "Max",
            "Precio (USD)": "50 $/mes o 480 $/año",
            "Incluye": "7.500 créditos, modelos de gama alta"
          },
          {
            "Plan": "Modelos de Ollama",
            "Precio (USD)": "Se pagan aparte",
            "Incluye": "Requiere Pro; sin consumo de créditos"
          }
        ],
        "note": "El fabricante también lista planes de equipo y un plan Enterprise; no se tratan aquí. El fabricante dice que no ofrece un plan Pro sin IA, y que el dictado tiene una cuota única de 2.000 palabras gratis, con uso ilimitado en Pro. Confirma los precios actuales en la página de precios antes de comprar."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac que ya trabajan en Raycast** y quieren que Quick AI, AI Chat o AI Commands usen modelos de Ollama en su propio equipo, según el fabricante.",
          "**Personas que combinan modelos en la nube y de Ollama** y quieren un único selector de modelos, con un flujo de datos que depende del modelo elegido.",
          "**Personas que conectan extensiones o servidores MCP a un chat de IA**, según las páginas del fabricante sobre AI Extensions y MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites que conviene revisar antes de suscribirte",
        "items": [
          "**Coste.** Local Models requiere una suscripción Pro, así que no encaja con quien quiere IA local sin ninguna suscripción.",
          "**Plataformas.** El manual indica Local Models para Mac y Windows, no para iPhone.",
          "**Partes en la nube.** Según el fabricante, Quick Fix, el dictado, Emoji Search, la Extension AI API y la generación de imágenes no usan tu modelo de Ollama.",
          "**Código.** La app es de código cerrado, así que su código no se puede inspeccionar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast frente a las alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "Raycast",
            "Plataformas": "Mac, Windows, iPhone",
            "Precio / licencia": "Free; Pro 10 $/mes / cerrada",
            "Diferencia clave": "Lanzador; modelos de Ollama en Pro, modelos en la nube y herramientas"
          },
          {
            "App": "[Everywhere](/es/power-local-llm/everywhere-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Asistente de código abierto que lee tu ventana activa a petición"
          },
          {
            "App": "[BoltAI](/es/power-local-llm/boltai-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Freemium / cerrada",
            "Diferencia clave": "Cliente de IA nativo para Mac con soporte de Ollama"
          },
          {
            "App": "[Jarvis](/es/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / código abierto",
            "Diferencia clave": "Asistente de voz para macOS pensado para funcionar sin conexión"
          }
        ],
        "note": "Raycast es primero un lanzador y después un cliente de IA, así que estas apps son vecinas, no sustitutos directos. Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Raycast ejecuta modelos de IA en mi equipo?",
            "a": "Según el fabricante, puede: en el plan Pro, los modelos instalados con Ollama funcionan en Quick AI, AI Chat y AI Commands, y Raycast inicia el servidor de Ollama cuando usas uno. Los modelos de Raycast AI, el dictado y algunas herramientas se ejecutan en la nube."
          },
          {
            "q": "¿Los modelos locales de Raycast funcionan en Windows?",
            "a": "Sí, según el manual del fabricante, que presenta Local Models como función Pro para Mac y Windows. El iPhone no figura."
          },
          {
            "q": "¿Las conversaciones con modelos de Ollama salen de mi equipo?",
            "a": "El fabricante dice que las solicitudes van a un servidor de Ollama en tu equipo, o a un host de Ollama remoto que configures, y que los prompts y las respuestas no se envían a Raycast ni a terceros. Indica excepciones: las imágenes se suben por defecto salvo que Cloud Sync esté desactivado, Memory usa un modelo alojado por Raycast y algunas herramientas usan Raycast AI."
          },
          {
            "q": "¿Raycast necesita una suscripción para los modelos locales?",
            "a": "Sí, según el manual del fabricante, que llama a Local Models una función de Raycast Pro. La página de precios lista Pro a 10 $ al mes o 96 $ al año y dice que no hay un plan Pro sin IA."
          },
          {
            "q": "¿Los modelos locales gastan créditos de IA?",
            "a": "El fabricante dice que no: los créditos solo se aplican a la inferencia que ofrece Raycast AI, y los totales de uso del chat se ocultan para los modelos locales porque no consumen créditos. Las herramientas del servidor, como la generación de imágenes, siguen usando un modelo de Raycast AI y cuentan contra los créditos."
          },
          {
            "q": "¿El dictado se procesa en mi dispositivo?",
            "a": "No, según el fabricante: el audio lo transcribe ElevenLabs con retención cero de datos, y las transcripciones se guardan en tu dispositivo. Hay una cuota única de 2.000 palabras gratis y uso ilimitado en Pro."
          },
          {
            "q": "¿Raycast es compatible con MCP?",
            "a": "El fabricante dice que sí: Raycast puede conectar servidores MCP, incluidos servidores Stdio que se ejecutan en local, y en Mac y Windows puede actuar como servidor MCP que escucha solo en tu ordenador. Según el manual, ambas son funciones Pro."
          },
          {
            "q": "¿Raycast es IA local?",
            "a": "Raycast no es un modelo de IA. Según el fabricante, las funciones de IA pueden usar modelos de Ollama en tu equipo con el plan Pro, mientras que los modelos de Raycast AI y algunas herramientas usan la nube. Por eso PromptQuorum lo clasifica como híbrido."
          },
          {
            "q": "¿Raycast es de código abierto?",
            "a": "La app es de código cerrado. El fabricante publica sus extensiones en un repositorio abierto que GitHub indica con licencia MIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Raycast encaja con usuarios de Mac que ya trabajan en el lanzador y quieren que su chat de IA y sus comandos de IA usen modelos de Ollama en su propio equipo, que según el fabricante se quedan en ese equipo y no consumen créditos. La excepción es Memory: si está activada, un modelo alojado por Raycast procesa los chats recientes.",
          "A tener en cuenta: Local Models requiere una suscripción Pro, la app es de código cerrado y el dictado, Quick Fix y algunas herramientas usan la nube."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — funciones compatibles, configuración, créditos y límites.",
          "[Resumen de la IA](https://manual.raycast.com/ai) — la lista de funciones de IA.",
          "[Privacidad y seguridad de la IA](https://manual.raycast.com/ai/raycast-ai-privacy-security) — proveedores, retención, modelos locales, Memory, dictado.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol) y [Dictation](https://manual.raycast.com/ai/dictation) — páginas del manual del fabricante.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat) y [AI Commands](https://manual.raycast.com/ai/ai-commands) — uso de cada función, incluido Quick Fix.",
          "[Local Models, versión de texto](https://manual.raycast.com/ai/local-models.md) — plataformas, preguntas frecuentes y solución de problemas.",
          "[Precios](https://www.raycast.com/pricing) — planes y precios.",
          "[Notas de versión de Mac](https://www.raycast.com/changelog/macos) — versión 2.18 del 18 de diciembre de 2026.",
          "Páginas de [Windows](https://www.raycast.com/windows) y de [iPhone](https://www.raycast.com/ios) — plataformas y versiones.",
          "[Política de privacidad](https://www.raycast.com/privacy) y [términos del servicio](https://www.raycast.com/terms-of-service) — operador, tratamiento de las entradas de IA, ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno que Raycast usa para los modelos locales.",
          "[Reseña de Everywhere](/es/power-local-llm/everywhere-review) — un asistente de escritorio de código abierto con soporte de Ollama.",
          "[Reseña de BoltAI](/es/power-local-llm/boltai-review) — un cliente de IA nativo para Mac.",
          "[Agentes de IA locales con MCP](/es/power-local-llm/local-ai-agents-with-mcp)",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-fr.webp",
    "title": "Avis sur Raycast : des modèles Ollama hors ligne dans un lanceur Mac et Windows",
    "seoTitle": "Avis sur Raycast : Ollama hors ligne sur Mac et Windows",
    "intro": "Raycast est un lanceur pour Mac et Windows dont les fonctions IA peuvent, selon l’éditeur, utiliser des modèles Ollama sur votre machine sans connexion Internet. Cet avis présente l’installation, le matériel, les usages courants et ce qui part encore dans le cloud, d’après les pages de l’éditeur.",
    "metaDescription": "Avis sur Raycast : selon l’éditeur, l’offre Pro lance des modèles Ollama hors ligne dans Quick AI et AI Chat. Installation, prix, données.",
    "twitterDescription": "Avis sur Raycast : selon l’éditeur, des modèles Ollama tournent hors ligne depuis le lanceur (Pro), sans crédits IA. Installation, prix et limites.",
    "audience": "Utilisateurs de Mac qui travaillent déjà avec Raycast ou y songent et veulent savoir, avant de payer, quelles fonctions d’IA peuvent utiliser des modèles Ollama sur leur propre machine, ce qui part encore dans le cloud et ce que coûtent les offres.",
    "readTime": "9 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Raycast",
    "targetKeywords": [
      "test raycast",
      "raycast ai modèles locaux",
      "raycast ollama",
      "raycast chat ia mac",
      "raycast pro prix",
      "raycast ai confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**Selon l’éditeur, Raycast permet d’utiliser des modèles Ollama hors ligne depuis un lanceur pour Mac et Windows : avec l’offre Pro, ils fonctionnent dans Quick AI, AI Chat et AI Commands sans consommer de crédits IA.** Selon l’éditeur, vos prompts vont à Ollama sur votre machine ; si Memory est activée, un modèle hébergé par Raycast traite aussi les discussions récentes. La version 2.18 (18 décembre 2026) est à code fermé ; les modèles de Raycast AI, la dictée et certains outils côté serveur utilisent le cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Raycast AI peut-il utiliser des modèles qui tournent sur ma propre machine ?",
        "answer": "Selon l’éditeur, oui, comme fonction Pro sur Mac et Windows : les modèles installés via Ollama fonctionnent dans Quick AI, AI Chat et AI Commands, sans connexion Internet et sans crédits IA. Les modèles de Raycast AI eux-mêmes, la dictée et certains outils tournent dans le cloud.",
        "bullets": [
          "L’éditeur indique qu’il faut l’appli Ollama et une offre Pro ; Raycast démarre le serveur Ollama quand vous utilisez un tel modèle.",
          "L’éditeur indique que l’Extension AI API et la recherche d’emojis utilisent toujours Raycast AI, et que des outils comme la génération d’images utilisent un modèle Raycast AI, exigent internet et comptent dans les crédits.",
          "Selon l’éditeur, la dictée est traitée par ElevenLabs sans conservation des données (zero data retention).",
          "Ce qu’un fournisseur fait des données envoyées à un modèle cloud, c’est à vous de le vérifier ; ceci n’est pas un avis juridique."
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
        "label": "Obtenir Raycast",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Raycast",
        "anchor": "what-is-raycast"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Configurer des modèles Ollama dans Raycast",
        "anchor": "setup"
      },
      {
        "label": "Quelles fonctions d’IA utilisent des modèles Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Où vont vos données",
        "anchor": "privacy"
      },
      {
        "label": "Offres et prix",
        "anchor": "pricing"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites à vérifier avant de vous abonner",
        "anchor": "who-should-not-use"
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast est un lanceur pour Mac et Windows dont les fonctions d’IA peuvent, selon son éditeur, utiliser des modèles installés via Ollama sur votre propre machine ainsi que des modèles cloud."
          },
          {
            "type": "plain-terms",
            "text": "Local Models est une fonction Pro pour Quick AI, AI Chat et AI Commands ; l’éditeur indique que ces conversations restent sur votre machine, tandis que les modèles de Raycast AI, la dictée et certains outils passent par le cloud. Exception : si Memory est activée, un modèle hébergé par Raycast traite les discussions récentes."
          }
        ],
        "items": [
          "Hybride : les modèles Ollama tournent sur votre machine et les modèles cloud chez les fournisseurs, selon l’éditeur ; Local Models exige l’offre Pro.",
          "Maintenance : version 2.18, publiée le 18 décembre 2026 d’après les notes de version de l’éditeur, donc aucun avertissement de projet abandonné.",
          "Licence : l’appli est à code fermé ; l’éditeur publie ses extensions dans un dépôt ouvert que GitHub indique sous licence MIT.",
          "Coût : l’éditeur affiche Pro à 10 $ par mois ou 96 $ par an ; l’offre Free n’inclut pas d’IA, et les conversations avec des modèles Ollama ne consomment pas de crédits d’IA, selon l’éditeur.",
          "Parties cloud : l’éditeur indique que la dictée, l’Extension AI API, la recherche d’emojis et des outils comme la génération d’images utilisent toujours Raycast AI ou ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni audité Raycast. Les affirmations sur la confidentialité, la conservation et ce qui reste sur votre machine sont celles de l’éditeur. Les discussions, fichiers et contenus d’écran que vous envoyez à un modèle cloud parviennent à son fournisseur ; ce qu’il en fait, c’est à vous de le vérifier (pas un avis juridique)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Raycast",
        "content": [
          "**Raycast se télécharge sur le site de l’éditeur pour Mac, avec une appli Windows et une appli iPhone ; l’appli est à code fermé.** Pour les modèles locaux, vous installez en plus l’appli Ollama, selon le manuel de l’éditeur."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[raycast.com](https://www.raycast.com)"
          },
          {
            "Élément": "Notes de version (Mac)",
            "Lien": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "Élément": "Windows",
            "Lien": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "Élément": "iPhone (App Store)",
            "Lien": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "Élément": "Télécharger Ollama",
            "Lien": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "Élément": "Page du manuel sur Local Models",
            "Lien": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "Élément": "Confidentialité et sécurité de l’IA",
            "Lien": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "Version examinée : 2.18, datée du 18 décembre 2026 dans les notes de version Mac de l’éditeur, la dernière entrée au moment de la vérification. La page Windows indique v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Raycast"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Raycast": "2.18 (Mac)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Raycast": "18 décembre 2026 (notes de version)"
          },
          {
            "Critère": "Licence",
            "Raycast": "Code fermé (appli)"
          },
          {
            "Critère": "Plateformes",
            "Raycast": "Mac, Windows 10+, iPhone (pages de l’éditeur)"
          },
          {
            "Critère": "Traitement",
            "Raycast": "Hybride selon l’éditeur (voir Où vont vos données)"
          },
          {
            "Critère": "Modèles sur votre machine",
            "Raycast": "Via Ollama, offre Pro (manuel de l’éditeur)"
          },
          {
            "Critère": "Prix",
            "Raycast": "Free sans IA ; Pro 10 $/mois (page de l’éditeur)"
          },
          {
            "Critère": "Éditeur",
            "Raycast": "Raycast Technologies Ltd. (Royaume-Uni, selon les conditions)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Ce que fait Raycast",
        "content": [
          "**Selon son éditeur, Raycast est un lanceur qui regroupe des outils de productivité et des extensions, et ses fonctions d’IA comprennent Quick AI, AI Chat, AI Commands, AI Extensions, Dictation et Screen Awareness.** Le manuel de l’éditeur les liste parmi 18 fonctions d’IA et marque la section IA comme réservée à Pro.",
          "Cet avis couvre les fonctions d’IA et celles qui peuvent utiliser des modèles de votre propre machine. Les fonctions classiques du lanceur, comme l’historique du presse-papiers, les snippets et la gestion des fenêtres, sont hors périmètre.",
          "Outre les modèles de Raycast AI, le manuel de l’éditeur décrit trois autres façons de connecter des modèles : votre propre clé d’API Anthropic, Google, OpenAI ou OpenRouter, un fournisseur compatible OpenAI que vous configurez, et votre abonnement Claude ou ChatGPT. Selon le manuel, chacune est une fonction Pro ou une connexion à un fournisseur externe."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**Local Models exige une offre Raycast Pro et l’appli Ollama, selon le manuel de l’éditeur.** Il indique Local Models pour Mac et Windows."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Selon l’éditeur": "macOS Tahoe, Apple Silicon (page d’accueil)"
          },
          {
            "Élément": "Windows",
            "Selon l’éditeur": "Windows 10 21H2+ et Windows 11"
          },
          {
            "Élément": "iPhone",
            "Selon l’éditeur": "Appli App Store, iOS 18 ou plus récent"
          },
          {
            "Élément": "Modèles locaux",
            "Selon l’éditeur": "Offre Pro plus l’appli Ollama"
          },
          {
            "Élément": "Matériel pour les modèles",
            "Selon l’éditeur": "Dépend de la taille du modèle ; aucun minimum indiqué"
          }
        ],
        "note": "Le manuel indique Local Models pour Mac et Windows. Il ne fixe aucun matériel minimal : les performances dépendent de votre machine et de la taille du modèle, et selon le manuel `qwen3.8:latest` tourne bien sur la plupart des portables récents. Raycast n’affiche pas de score de vitesse ni d’intelligence pour les modèles locaux."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer des modèles Ollama dans Raycast",
        "content": [
          "**L’ordre suit la page Local Models de l’éditeur ; il faut une offre Raycast Pro sur Mac ou Windows.**"
        ],
        "numberedItems": [
          "Téléchargez Raycast sur raycast.com et activez une offre Pro.",
          "Installez l’appli Ollama, ou cliquez sur Install Ollama app dans Settings, AI, Models & Providers, Local Models.",
          "Saisissez un nom de modèle dans Install Ollama Model, par exemple `qwen3.8:latest`, puis cliquez sur Install.",
          "Si un modèle récupéré avec `ollama pull` n’apparaît pas de lui-même, cliquez sur Sync Models.",
          "Choisissez le modèle sous Local dans le sélecteur. Selon l’éditeur, Raycast démarre le serveur Ollama pour vous.",
          "Facultatif : pour utiliser Ollama sur une autre machine, renseignez le champ Ollama Host ; ce serveur doit déjà tourner."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quelles fonctions d’IA utilisent des modèles Ollama",
        "content": [
          "**Selon la page Local Models de l’éditeur, les modèles installés via Ollama fonctionnent dans Quick AI, AI Chat et AI Commands ; les modèles de vision acceptent des images en pièce jointe, les modèles à usage d’outils fonctionnent avec AI Extensions et les modèles de raisonnement montrent leur raisonnement.** La page décrit Local Models comme une fonction de Raycast Pro."
        ],
        "columns": [
          "Fonction",
          "Avec des modèles Ollama, selon l’éditeur"
        ],
        "rows": [
          {
            "Fonction": "Quick AI",
            "Avec des modèles Ollama, selon l’éditeur": "Fonctionne avec des modèles locaux"
          },
          {
            "Fonction": "AI Chat",
            "Avec des modèles Ollama, selon l’éditeur": "Fonctionne avec des modèles locaux"
          },
          {
            "Fonction": "AI Commands",
            "Avec des modèles Ollama, selon l’éditeur": "Fonctionne avec des modèles locaux"
          },
          {
            "Fonction": "AI Extensions",
            "Avec des modèles Ollama, selon l’éditeur": "Modèles à usage d’outils uniquement"
          },
          {
            "Fonction": "Extension AI API",
            "Avec des modèles Ollama, selon l’éditeur": "Utilise toujours Raycast AI"
          },
          {
            "Fonction": "Recherche d’emojis",
            "Avec des modèles Ollama, selon l’éditeur": "Utilise toujours Raycast AI"
          },
          {
            "Fonction": "Outils d’images",
            "Avec des modèles Ollama, selon l’éditeur": "Modèle Raycast AI côté serveur ; exige internet"
          }
        ],
        "items": [
          "**Ollama distant.** L’éditeur indique qu’un champ Ollama Host pointe vers un autre serveur, qui doit déjà tourner et être joignable.",
          "**Crédits.** L’éditeur indique que les conversations avec des modèles locaux ne consomment pas de crédits d’IA ; les outils côté serveur, comme la génération d’images, utilisent toujours un modèle Raycast AI et comptent dans les crédits.",
          "**Autres outils.** L’éditeur documente Custom Providers (points d’accès compatibles OpenAI, requêtes envoyées de votre appareil vers le point d’accès) et un client MCP avec des serveurs Stdio exécutés localement ; ce sont deux fonctions Pro.",
          "**LM Studio et autres serveurs.** Selon l’éditeur, tout serveur local avec une API compatible OpenAI peut être ajouté via Custom Providers, les modèles étant décrits dans un fichier de configuration ; les images envoyées aux Custom Providers restent, selon lui, téléversées sur les serveurs de Raycast."
        ],
        "note": "La question de savoir si Ollama est lui-même de l’IA locale est distincte et traitée dans l’[avis sur Ollama](/fr/power-local-llm/ollama-review)."
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Selon l’éditeur, on choisit un modèle local dans le sélecteur comme tout autre modèle, puis on l’utilise à trois endroits.**"
        ],
        "items": [
          "**Quick AI.** Tapez une question dans la Root Search et appuyez sur Tab : la réponse s’affiche dans la même fenêtre, et vos relances poursuivent la conversation.",
          "**AI Commands.** Sélectionnez du texte dans une appli, ouvrez Raycast et lancez une commande comme Improve Writing, ou votre prompt, par exemple `Summarize {selection} into three bullet points`.",
          "**AI Chat.** Une fenêtre de discussion avec historique ; les modèles de vision acceptent des images et ceux qui gèrent les outils fonctionnent avec AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire que Quick Fix utilise le modèle local.** Selon l’éditeur, Quick Fix passe toujours par Raycast AI et consomme des crédits, même si AI Commands utilise un modèle local.",
          "**Modèle absent du sélecteur.** Cliquez sur Sync Models et vérifiez avec `ollama list` qu’Ollama le voit.",
          "**Ollama signalé comme non installé.** L’éditeur conseille de lancer l’appli Ollama une fois puis de cliquer sur Sync Models, ou de renseigner Ollama Host.",
          "**Réponses lentes ou mémoire saturée.** Passez à un modèle ou à une variante plus petits ; l’éditeur indique que Raycast limite le contexte des modèles locaux à 64k tokens.",
          "**Chercher LM Studio dans Local Models.** Cette section concerne Ollama ; les autres serveurs compatibles OpenAI s’ajoutent via Custom Providers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Où vont vos données",
        "content": [
          "**Selon l’éditeur, les requêtes vers un modèle local vont de Raycast à un serveur Ollama sur votre machine, ou à un hôte Ollama distant que vous configurez, et vos prompts et réponses ne sont envoyés ni à Raycast ni à un tiers ; tout le reste dépend du modèle ou de la fonction utilisés.**"
        ],
        "items": [
          "Les modèles de Raycast AI viennent de fournisseurs tels qu’OpenAI, Anthropic, Google Gemini et Mistral AI, selon la page de confidentialité de l’éditeur, qui indique que tous les modèles fournis par Raycast AI sont sous zero data retention, avec des exceptions listées pour certains fournisseurs et modèles (conservation de 30 jours), et que vos données ne servent pas à entraîner des modèles.",
          "Avec votre propre clé d’API, l’éditeur indique que les requêtes vers Anthropic, Google et OpenAI sont traitées par les serveurs de Raycast, tandis que celles vers OpenRouter et Custom Providers vont directement de votre appareil au fournisseur.",
          "Selon l’éditeur, l’audio de la dictée est transcrit par ElevenLabs sans conservation des données ; les transcriptions sont enregistrées sur votre appareil.",
          "L’éditeur indique que les images sont envoyées par défaut sur ses serveurs ; avec Cloud Sync désactivé ou l’historique de chat non synchronisé, les images envoyées à des modèles locaux restent sur votre appareil.",
          "Si Memory est activée, l’éditeur indique que les discussions récentes de n’importe quel modèle sont traitées périodiquement par un modèle hébergé par Raycast, et que Memory se désactive dans les réglages.",
          "L’éditeur indique que Raycast conserve votre historique de chat, chiffré quand Cloud Sync est activé, et garde des métadonnées de base comme le nombre de jetons générés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Votre responsabilité : Raycast peut relier des modèles cloud aux fichiers, contenus d’écran et extensions que vous autorisez. Selon la politique de confidentialité de l’éditeur, Raycast Technologies Ltd. traite les prompts et fichiers envoyés pour fournir les fonctions d’IA. Vérifiez comment chaque fournisseur choisi traite vos données, et pensez aux données d’autres personnes dans ce que vous envoyez. Ceci n’est pas un avis juridique."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Offres et prix",
        "content": [
          "**Selon la page de tarifs de l’éditeur, Free coûte 0 $ et n’inclut pas d’IA, et les fonctions d’IA, Local Models compris, exigent une offre Pro payante à 10 $ par mois ou 96 $ par an.** Les prix ont été lus le 24 décembre 2026 et sont indiqués en dollars américains ; la page ne précise ni code de devise ni détail fiscal."
        ],
        "columns": [
          "Offre",
          "Prix (USD)",
          "Comprend"
        ],
        "rows": [
          {
            "Offre": "Free",
            "Prix (USD)": "0 $",
            "Comprend": "Fonctions de base du lanceur ; pas d’IA"
          },
          {
            "Offre": "Pro",
            "Prix (USD)": "10 $/mois ou 96 $/an",
            "Comprend": "Raycast AI, 500 crédits d’IA par mois"
          },
          {
            "Offre": "Plus",
            "Prix (USD)": "20 $/mois ou 192 $/an",
            "Comprend": "3 000 crédits, modèles haut de gamme"
          },
          {
            "Offre": "Max",
            "Prix (USD)": "50 $/mois ou 480 $/an",
            "Comprend": "7 500 crédits, modèles haut de gamme"
          },
          {
            "Offre": "Modèles Ollama",
            "Prix (USD)": "Facturés à part",
            "Comprend": "Pro requis ; aucun crédit consommé"
          }
        ],
        "note": "L’éditeur liste aussi des offres d’équipe et une offre Enterprise ; elles ne sont pas couvertes ici. L’éditeur indique qu’il ne propose pas d’offre Pro sans IA, et que la dictée dispose d’un forfait unique de 2 000 mots gratuits, avec usage illimité en Pro. Confirmez les prix actuels sur la page de tarifs avant d’acheter."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les utilisateurs de Mac qui travaillent déjà dans Raycast** et veulent que Quick AI, AI Chat ou AI Commands utilisent des modèles Ollama sur leur propre machine, selon l’éditeur.",
          "**Les personnes qui mélangent modèles cloud et modèles Ollama** et veulent un seul sélecteur de modèles, le flux de données dépendant du modèle choisi.",
          "**Les personnes qui relient des extensions ou des serveurs MCP à un chat IA**, d’après les pages de l’éditeur sur AI Extensions et MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites à vérifier avant de vous abonner",
        "items": [
          "**Coût.** Local Models exige un abonnement Pro ; il ne convient donc pas à qui veut de l’IA locale sans aucun abonnement.",
          "**Plateformes.** Le manuel indique Local Models pour Mac et Windows, pas pour iPhone.",
          "**Parties cloud.** Selon l’éditeur, Quick Fix, la dictée, Emoji Search, l’Extension AI API et la génération d’images ne passent pas par votre modèle Ollama.",
          "**Code.** L’appli est à code fermé : son code ne peut pas être inspecté."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast face aux alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "Raycast",
            "Plateformes": "Mac, Windows, iPhone",
            "Prix / licence": "Free ; Pro 10 $/mois / fermée",
            "Différence clé": "Lanceur ; modèles Ollama en Pro, modèles cloud et outils"
          },
          {
            "Appli": "[Everywhere](/fr/power-local-llm/everywhere-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Assistant open source qui lit votre fenêtre active à la demande"
          },
          {
            "Appli": "[BoltAI](/fr/power-local-llm/boltai-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Freemium / fermée",
            "Différence clé": "Client IA natif pour Mac avec prise en charge d’Ollama"
          },
          {
            "Appli": "[Jarvis](/fr/power-local-llm/jarvis-mac-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / open source",
            "Différence clé": "Assistant vocal pour macOS conçu pour fonctionner hors ligne"
          }
        ],
        "note": "Raycast est d’abord un lanceur, puis un client IA ; ces applis sont donc des voisines, pas des remplaçantes directes. Confirmez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Raycast exécute-t-il des modèles d’IA sur ma machine ?",
            "a": "Selon l’éditeur, il le peut : avec l’offre Pro, les modèles installés via Ollama fonctionnent dans Quick AI, AI Chat et AI Commands, et Raycast démarre le serveur Ollama quand vous en utilisez un. Les modèles de Raycast AI, la dictée et certains outils tournent dans le cloud."
          },
          {
            "q": "Les modèles locaux de Raycast fonctionnent-ils sous Windows ?",
            "a": "Oui, selon le manuel de l’éditeur, qui présente Local Models comme une fonction Pro pour Mac et Windows. L’iPhone n’y figure pas."
          },
          {
            "q": "Les conversations avec des modèles Ollama quittent-elles ma machine ?",
            "a": "L’éditeur indique que les requêtes vont à un serveur Ollama sur votre machine, ou à un hôte Ollama distant que vous configurez, et que les prompts et réponses ne sont envoyés ni à Raycast ni à un tiers. Il cite des exceptions : les images sont envoyées par défaut sauf si Cloud Sync est désactivé, Memory utilise un modèle hébergé par Raycast, et certains outils utilisent Raycast AI."
          },
          {
            "q": "Raycast exige-t-il un abonnement pour les modèles locaux ?",
            "a": "Oui, selon le manuel de l’éditeur, qui qualifie Local Models de fonction Raycast Pro. La page de tarifs affiche Pro à 10 $ par mois ou 96 $ par an et indique qu’il n’existe pas d’offre Pro sans IA."
          },
          {
            "q": "Les modèles locaux consomment-ils des crédits d’IA ?",
            "a": "L’éditeur répond non : les crédits ne s’appliquent qu’à l’inférence fournie par Raycast AI, et les totaux d’utilisation du chat sont masqués pour les modèles locaux, car ils ne consomment pas de crédits. Les outils côté serveur, comme la génération d’images, utilisent toujours un modèle Raycast AI et comptent dans les crédits."
          },
          {
            "q": "La dictée est-elle traitée sur mon appareil ?",
            "a": "Non, selon l’éditeur : l’audio est transcrit par ElevenLabs sans conservation des données, et les transcriptions sont enregistrées sur votre appareil. Un forfait unique de 2 000 mots gratuits existe, avec usage illimité en Pro."
          },
          {
            "q": "Raycast prend-il en charge MCP ?",
            "a": "L’éditeur répond oui : Raycast peut connecter des serveurs MCP, y compris des serveurs Stdio exécutés localement, et sur Mac et Windows il peut servir de serveur MCP qui n’écoute que sur votre ordinateur. Selon le manuel, ce sont deux fonctions Pro."
          },
          {
            "q": "Raycast est-il de l’IA locale ?",
            "a": "Raycast n’est pas un modèle d’IA. Selon l’éditeur, les fonctions d’IA peuvent utiliser des modèles Ollama sur votre machine avec l’offre Pro, tandis que les modèles de Raycast AI et certains outils passent par le cloud. C’est pourquoi PromptQuorum le classe comme hybride."
          },
          {
            "q": "Raycast est-il open source ?",
            "a": "L’appli est à code fermé. L’éditeur publie ses extensions dans un dépôt ouvert que GitHub indique sous licence MIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Raycast convient aux utilisateurs de Mac qui travaillent déjà dans le lanceur et veulent que son chat IA et ses commandes IA utilisent des modèles Ollama sur leur propre machine, qui, selon l’éditeur, restent sur cette machine et ne consomment pas de crédits. Exception : si Memory est activée, un modèle hébergé par Raycast traite les discussions récentes.",
          "À peser : Local Models exige un abonnement Pro, l’appli est à code fermé, et la dictée, Quick Fix et certains outils utilisent le cloud."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — fonctions prises en charge, installation, crédits et limites.",
          "[Aperçu de l’IA](https://manual.raycast.com/ai) — la liste des fonctions d’IA.",
          "[Confidentialité et sécurité de l’IA](https://manual.raycast.com/ai/raycast-ai-privacy-security) — fournisseurs, conservation, modèles locaux, Memory, dictée.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol) et [Dictation](https://manual.raycast.com/ai/dictation) — pages du manuel de l’éditeur.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat) et [AI Commands](https://manual.raycast.com/ai/ai-commands) — utilisation de chaque fonction, dont Quick Fix.",
          "[Local Models, version texte](https://manual.raycast.com/ai/local-models.md) — plateformes, FAQ et dépannage.",
          "[Tarifs](https://www.raycast.com/pricing) — offres et prix.",
          "[Notes de version Mac](https://www.raycast.com/changelog/macos) — version 2.18 du 18 décembre 2026.",
          "Pages [Windows](https://www.raycast.com/windows) et [iPhone](https://www.raycast.com/ios) — plateformes et versions.",
          "[Politique de confidentialité](https://www.raycast.com/privacy) et [conditions d’utilisation](https://www.raycast.com/terms-of-service) — exploitant, traitement des entrées d’IA, droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — l’environnement que Raycast utilise pour les modèles locaux.",
          "[Avis sur Everywhere](/fr/power-local-llm/everywhere-review) — un assistant de bureau open source avec prise en charge d’Ollama.",
          "[Avis sur BoltAI](/fr/power-local-llm/boltai-review) — un client IA natif pour Mac.",
          "[Agents d’IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp)",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-ja.webp",
    "title": "Raycastレビュー：MacとWindowsのランチャーでOllamaモデルをオフライン利用",
    "seoTitle": "Raycastレビュー：オフラインOllama対応",
    "intro": "RaycastはMacとWindows向けのランチャーで、提供元によると、AI機能でOllamaのモデルをインターネット接続なしに自分のマシン上で使えます。本レビューでは、提供元の公開ページをもとに、設定方法、ハードウェア、日常の使い方、クラウドに送られる部分を解説します。",
    "metaDescription": "Raycastレビュー：提供元によると、ProプランではOllamaモデルをQuick AIやAI Chatでオフライン利用できます。設定、価格、データの流れ。",
    "twitterDescription": "Raycastレビュー：提供元によると、ランチャーから直接Ollamaモデルをオフラインで使え（Pro）、AIクレジットは消費しません。設定、価格、制限点。",
    "audience": "すでにRaycastを使っている、または検討中のMacユーザーで、購入前に、どのAI機能が自分のマシン上のOllamaモデルを使えるか、何がクラウドに送られるか、プランの料金はいくらかを知りたい方。",
    "readTime": "9分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Raycast レビュー",
    "targetKeywords": [
      "raycast レビュー",
      "raycast ai ローカルモデル",
      "raycast ollama",
      "raycast ai チャット mac",
      "raycast pro 料金",
      "raycast ai プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**提供元によると、RaycastではMacとWindowsのランチャーからOllamaのモデルをオフラインで使えます。ProプランでQuick AI、AI Chat、AI Commandsに対応し、AIクレジットを消費しません。** 提供元によると、プロンプトは自分のマシン上のOllamaに送られます。Memoryがオンの場合は、Raycastがホストするモデルも最近のチャットを処理します。バージョン2.18（2026年12月18日）はクローズドソースで、Raycast AIのモデル、音声入力、一部のサーバー側ツールはクラウドを使います。",
    "quickAnswerTop": {
      "ja": {
        "question": "Raycast AIは自分のマシンで動くモデルを使えますか？",
        "answer": "提供元によると、可能です。MacとWindowsのPro機能として、Ollama経由でインストールしたモデルがQuick AI、AI Chat、AI Commandsで動作し、インターネット接続なしで使え、AIクレジットも消費しません。Raycast AIのモデル自体、音声入力、一部のツールはクラウドで動きます。",
        "bullets": [
          "提供元によると、Ollamaアプリとプロプランが必要で、そのようなモデルを使うときにRaycastがOllamaサーバーを起動します。",
          "提供元によると、Extension AI APIと絵文字検索は引き続きRaycast AIを使い、画像生成などのツールはRaycast AIのモデルを使うためインターネットが必要で、クレジットに計上されます。",
          "提供元によると、音声入力はElevenLabsがゼロデータ保持で処理します。",
          "クラウドモデルに送ったデータをプロバイダーがどう扱うかはご自身で確認してください。これは法的助言ではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Raycastの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Raycastでできること",
        "anchor": "what-is-raycast"
      },
      {
        "label": "必要なもの",
        "anchor": "requirements"
      },
      {
        "label": "RaycastでOllamaモデルを設定する手順",
        "anchor": "setup"
      },
      {
        "label": "Ollamaモデルを使えるAI機能",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの行き先",
        "anchor": "privacy"
      },
      {
        "label": "プランと価格",
        "anchor": "pricing"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "契約前に確認したい制限",
        "anchor": "who-should-not-use"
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RaycastはMacとWindows向けのランチャーで、提供元によると、AI機能は自分のマシンにOllama経由でインストールしたモデルとクラウドモデルの両方を使えます。"
          },
          {
            "type": "plain-terms",
            "text": "Local ModelsはQuick AI、AI Chat、AI Commands向けのPro機能で、提供元はこれらの会話がマシン上にとどまると述べています。一方、Raycast AIのモデル、音声入力、一部のツールはクラウドを使います。ただしMemoryがオンの場合は、Raycastがホストするモデルが最近のチャットを処理します。"
          }
        ],
        "items": [
          "ハイブリッド：提供元によると、Ollamaモデルは自分のマシンで、クラウドモデルはプロバイダー側で動きます。Local ModelsにはProプランが必要です。",
          "メンテナンス：バージョン2.18は提供元のリリースノートで2026年12月18日公開のため、更新停止の警告は出ていません。",
          "ライセンス：アプリはクローズドソースです。提供元は拡張機能をオープンなリポジトリで公開しており、GitHubはMITライセンスと表示しています。",
          "費用：提供元はProを月10ドルまたは年96ドルと記載しています。FreeプランにはAIが含まれず、提供元によるとOllamaモデルとの会話はAIクレジットを消費しません。",
          "クラウド部分：提供元によると、音声入力、Extension AI API、絵文字検索、画像生成などのツールは引き続きRaycast AIまたはElevenLabsを使います。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはRaycastをインストール、テスト、監査していません。プライバシー、データ保持、マシン上にとどまる範囲に関する記述は提供元のものです。クラウドモデルに送るチャット、ファイル、画面の内容はそのプロバイダーに届きます。その扱いはご自身で確認してください（法的助言ではありません）。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Raycastの入手",
        "content": [
          "**Raycastは提供元のサイトからMac向けにダウンロードでき、Windowsアプリ、iPhoneアプリもあります。アプリはクローズドソースです。** ローカルモデルを使うには、提供元のマニュアルによるとOllamaアプリも別途インストールします。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[raycast.com](https://www.raycast.com)"
          },
          {
            "項目": "リリースノート（Mac）",
            "リンク": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "項目": "Windows",
            "リンク": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "項目": "iPhone（App Store）",
            "リンク": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "項目": "プランと価格",
            "リンク": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "項目": "Ollamaのダウンロード",
            "リンク": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "項目": "Local Modelsのマニュアルページ",
            "リンク": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "項目": "AIのプライバシーとセキュリティ",
            "リンク": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "確認したバージョン：2.18。提供元のMacリリースノートで2026年12月18日付、確認時点の最新エントリです。Windowsのページにはv2.18.1.0と記載されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Raycast"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Raycast": "2.18（Mac）"
          },
          {
            "項目": "最終更新",
            "Raycast": "2026年12月18日（リリースノート）"
          },
          {
            "項目": "ライセンス",
            "Raycast": "クローズドソース（アプリ）"
          },
          {
            "項目": "対応プラットフォーム",
            "Raycast": "Mac、Windows 10以降、iPhone（提供元のページ）"
          },
          {
            "項目": "処理方式",
            "Raycast": "提供元によるとハイブリッド（データの行き先を参照）"
          },
          {
            "項目": "自分のマシン上のモデル",
            "Raycast": "Ollama経由、Proプラン（提供元のマニュアル）"
          },
          {
            "項目": "価格",
            "Raycast": "FreeはAIなし、Pro月10ドル（提供元のページ）"
          },
          {
            "項目": "提供元",
            "Raycast": "Raycast Technologies Ltd.（英国、利用規約による）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Raycastでできること",
        "content": [
          "**提供元によると、Raycastは生産性ツールと拡張機能をまとめたランチャーで、AI機能にはQuick AI、AI Chat、AI Commands、AI Extensions、Dictation、Screen Awarenessがあります。** 提供元のマニュアルはこれらを18のAI機能の中に挙げ、AIセクションをPro専用と表示しています。",
          "このレビューはAI機能と、そのうち自分のマシン上のモデルを使えるものを扱います。クリップボード履歴、スニペット、ウィンドウ管理といった従来のランチャー機能は対象外です。",
          "Raycast AIのモデルのほかに、提供元のマニュアルはモデルを接続する方法を3つ挙げています。Anthropic、Google、OpenAI、OpenRouterの自分のAPIキー、設定したOpenAI互換プロバイダー、ClaudeまたはChatGPTのサブスクリプションです。マニュアルによると、いずれもPro機能か外部プロバイダーへの接続です。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要なもの",
        "content": [
          "**提供元のマニュアルによると、Local ModelsにはRaycast ProプランとOllamaアプリが必要です。**マニュアルはMacとWindows対応としています。"
        ],
        "columns": [
          "項目",
          "提供元による記載"
        ],
        "rows": [
          {
            "項目": "Mac",
            "提供元による記載": "macOS Tahoe、Apple Silicon（トップページ）"
          },
          {
            "項目": "Windows",
            "提供元による記載": "Windows 10 21H2以降とWindows 11"
          },
          {
            "項目": "iPhone",
            "提供元による記載": "App Storeアプリ、iOS 18以降"
          },
          {
            "項目": "ローカルモデル",
            "提供元による記載": "ProプランとOllamaアプリ"
          },
          {
            "項目": "モデル用ハードウェア",
            "提供元による記載": "モデルサイズ次第、最小要件の記載なし"
          }
        ],
        "note": "マニュアルはLocal ModelsをMacとWindows対応としています。最低ハードウェアの指定はありません。性能はハードウェアとモデルサイズに左右され、マニュアルは`qwen3.8:latest`が最近の多くのノートPCでよく動くとしています。ローカルモデルには速度や知能のスコアは表示されません。"
      },
      "setup": {
        "id": "setup",
        "title": "RaycastでOllamaモデルを設定する手順",
        "content": [
          "**順序は提供元のLocal Modelsページに沿っています。MacまたはWindowsのRaycast Proプランが必要です。**"
        ],
        "numberedItems": [
          "raycast.comからRaycastをダウンロードし、Proプランを有効にします。",
          "Ollamaアプリをインストールするか、Settings、AI、Models & Providers、Local ModelsでInstall Ollama appをクリックします。",
          "Install Ollama Modelにモデル名（例：`qwen3.8:latest`）を入力し、Installをクリックします。",
          "`ollama pull`で取得したモデルが自動で表示されない場合は、Sync Modelsをクリックします。",
          "モデル選択のLocal欄でモデルを選びます。提供元によると、OllamaサーバーはRaycastが起動します。",
          "任意：別のマシンのOllamaを使う場合はOllama Host欄を設定します。そのサーバーは起動済みである必要があります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Ollamaモデルを使えるAI機能",
        "content": [
          "**提供元のLocal Modelsページによると、Ollama経由でインストールしたモデルはQuick AI、AI Chat、AI Commandsで動作します。ビジョンモデルは画像添付を受け付け、ツール利用モデルはAI Extensionsと連携し、思考モデルは推論過程を表示します。** ページはLocal ModelsをRaycast Proの機能と説明しています。"
        ],
        "columns": [
          "機能",
          "Ollamaモデル利用時（提供元による）"
        ],
        "rows": [
          {
            "機能": "Quick AI",
            "Ollamaモデル利用時（提供元による）": "ローカルモデルで動作"
          },
          {
            "機能": "AI Chat",
            "Ollamaモデル利用時（提供元による）": "ローカルモデルで動作"
          },
          {
            "機能": "AI Commands",
            "Ollamaモデル利用時（提供元による）": "ローカルモデルで動作"
          },
          {
            "機能": "AI Extensions",
            "Ollamaモデル利用時（提供元による）": "ツール利用モデルのみ"
          },
          {
            "機能": "Extension AI API",
            "Ollamaモデル利用時（提供元による）": "引き続きRaycast AIを使用"
          },
          {
            "機能": "絵文字検索",
            "Ollamaモデル利用時（提供元による）": "引き続きRaycast AIを使用"
          },
          {
            "機能": "画像生成ツール",
            "Ollamaモデル利用時（提供元による）": "サーバー側のRaycast AIモデル、要ネット接続"
          }
        ],
        "items": [
          "**リモートのOllama。** 提供元によると、Ollama Hostフィールドで別のサーバーを指定できますが、そのサーバーはすでに起動していて到達可能である必要があります。",
          "**クレジット。** 提供元によると、ローカルモデルとの会話はAIクレジットを消費しません。画像生成などのサーバー側ツールは引き続きRaycast AIのモデルを使い、クレジットに計上されます。",
          "**その他のツール。** 提供元はCustom Providers（OpenAI互換エンドポイント、リクエストは端末からエンドポイントへ直接送信）と、ローカルで動くStdioサーバーに対応するMCPクライアントを記載しています。どちらもPro機能です。",
          "**LM Studioなどのサーバー。** 提供元によると、OpenAI互換APIを持つローカルサーバーはCustom Providersで追加でき、モデルは設定ファイルに記述します。Custom Providersに送った画像は引き続きRaycastのサーバーにアップロードされるとも説明しています。"
        ],
        "note": "Ollama自体がローカルAIかどうかは別の問題で、[Ollamaレビュー](/ja/power-local-llm/ollama-review)で扱っています。"
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**提供元によると、ローカルモデルは他のモデルと同じようにモデル選択から選び、次の3か所で使います。**"
        ],
        "items": [
          "**Quick AI。** Root Searchに質問を入力してTabを押すと、同じウィンドウに回答が表示され、続けて質問できます。",
          "**AI Commands。** 任意のアプリでテキストを選択し、RaycastでImprove Writingなどのコマンドや、`Summarize {selection} into three bullet points`のような自作プロンプトを実行します。",
          "**AI Chat。** 履歴が残るチャット画面です。ビジョン対応モデルは画像を受け付け、ツール対応モデルはAI Extensionsと連携します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**Quick Fixがローカルモデルを使うと考える。** 提供元によると、AI Commandsがローカルモデルでも、Quick Fixは常にRaycast AIで実行されAIクレジットを消費します。",
          "**モデルが選択欄に出ない。** Sync Modelsをクリックし、`ollama list`でOllamaが認識しているか確認します。",
          "**Ollamaが未インストールと表示される。** 提供元は、Ollamaアプリを一度起動してSync Modelsをクリックするか、Ollama Host欄を設定するよう案内しています。",
          "**応答が遅い、メモリ不足になる。** 小さいモデルや小さいバリアントに切り替えます。提供元によると、ローカルモデルに送るコンテキストは64kトークンが上限です。",
          "**Local ModelsでLM Studioを探す。** この欄はOllama向けです。他のOpenAI互換サーバーはCustom Providersで追加します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの行き先",
        "content": [
          "**提供元によると、ローカルモデルへのリクエストはRaycastから自分のマシン上のOllamaサーバー（または設定したリモートのOllamaホスト）に送られ、プロンプトと応答はRaycastにも第三者にも送信されません。それ以外はどのモデルや機能を使うかで変わります。**"
        ],
        "items": [
          "提供元のプライバシーページによると、Raycast AIのモデルはOpenAI、Anthropic、Google Gemini、Mistral AIなどのプロバイダーのもので、Raycast AIが提供するすべてのモデルはゼロデータ保持（一部のプロバイダーとモデルは30日保持という例外が記載されています）、データはモデルの学習に使われないとしています。",
          "提供元によると、自分のAPIキーを使う場合、Anthropic、Google、OpenAIへのリクエストはRaycastのサーバー経由で処理され、OpenRouterとCustom Providersへのリクエストは端末からプロバイダーへ直接送られます。",
          "提供元によると、音声入力の音声はElevenLabsがゼロデータ保持で文字起こしし、文字起こし結果は端末に保存されます。",
          "提供元によると、画像はデフォルトでサーバーにアップロードされますが、Cloud Syncをオフにするかチャット履歴を同期しない場合、ローカルモデルに送る画像は端末にとどまります。",
          "提供元によると、Memoryをオンにすると、どのモデルの最近のチャットも定期的にRaycastがホストするモデルで処理され、Memoryは設定でオフにできます。",
          "提供元によると、Raycastはチャット履歴を保存し（Cloud Sync有効時は暗号化）、生成トークン数などの基本的なメタデータを保持します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ご自身の責任：Raycastは、許可したファイル、画面の内容、拡張機能にクラウドモデルを接続できます。提供元のプライバシーポリシーによると、Raycast Technologies Ltd.はAI機能を提供するためにプロンプトとアップロードされたファイルを処理します。選んだ各プロバイダーのデータの扱いを確認し、送る内容に含まれる他人のデータにも配慮してください。これは法的助言ではありません。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "プランと価格",
        "content": [
          "**提供元の料金ページによると、Freeは0ドルでAIは含まれず、Local Modelsを含むAI機能には月10ドルまたは年96ドルの有料Proプランが必要です。** 価格は2026年12月24日に確認した米ドル表記で、ページに通貨コードや税の記載はありません。"
        ],
        "columns": [
          "プラン",
          "価格（USD）",
          "内容"
        ],
        "rows": [
          {
            "プラン": "Free",
            "価格（USD）": "0ドル",
            "内容": "ランチャーの基本機能、AIなし"
          },
          {
            "プラン": "Pro",
            "価格（USD）": "月10ドルまたは年96ドル",
            "内容": "Raycast AI、月500 AIクレジット"
          },
          {
            "プラン": "Plus",
            "価格（USD）": "月20ドルまたは年192ドル",
            "内容": "3,000クレジット、最上位モデル"
          },
          {
            "プラン": "Max",
            "価格（USD）": "月50ドルまたは年480ドル",
            "内容": "7,500クレジット、最上位モデル"
          },
          {
            "プラン": "Ollamaモデル",
            "価格（USD）": "別途",
            "内容": "Pro必須、クレジット消費なし"
          }
        ],
        "note": "提供元はチームプランとEnterpriseプランも記載していますが、ここでは扱いません。提供元によると、AIなしのProプランはなく、音声入力には一度限り2,000語の無料枠があり、Proでは無制限です。購入前に料金ページで最新価格を確認してください。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**すでにRaycastを使っているMacユーザー**で、提供元によるとQuick AI、AI Chat、AI Commandsに自分のマシン上のOllamaモデルを使わせたい人。",
          "**クラウドモデルとOllamaモデルを使い分けたい人**で、モデル選択を一つにまとめたい人。データの流れは選んだモデル次第です。",
          "**拡張機能やMCPサーバーをAIチャットにつなぎたい人**。提供元のAI ExtensionsとMCPのページによります。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "契約前に確認したい制限",
        "items": [
          "**費用。** Local ModelsにはProサブスクリプションが必要なので、サブスクなしでローカルAIを使いたい人には向きません。",
          "**対応環境。** マニュアルはLocal ModelsをMacとWindows対応としており、iPhoneは挙げていません。",
          "**クラウド部分。** 提供元によると、Quick Fix、音声入力、Emoji Search、Extension AI API、画像生成はOllamaモデルでは動きません。",
          "**コード。** アプリはクローズドソースのため、コードは確認できません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycastと代替アプリの比較",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Raycast",
            "プラットフォーム": "Mac、Windows、iPhone",
            "価格 / ライセンス": "Free、Pro月10ドル / クローズド",
            "主な違い": "ランチャー。ProでOllamaモデル、クラウドモデルとツール"
          },
          {
            "アプリ": "[Everywhere](/ja/power-local-llm/everywhere-review)",
            "プラットフォーム": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "呼び出し時にアクティブなウィンドウを読むオープンソースのアシスタント"
          },
          {
            "アプリ": "[BoltAI](/ja/power-local-llm/boltai-review)",
            "プラットフォーム": "macOS",
            "価格 / ライセンス": "フリーミアム / クローズド",
            "主な違い": "Ollama対応のネイティブMac AIクライアント"
          },
          {
            "アプリ": "[Jarvis](/ja/power-local-llm/jarvis-mac-review)",
            "プラットフォーム": "macOS",
            "価格 / ライセンス": "無料 / オープンソース",
            "主な違い": "オフライン重視のmacOS向け音声アシスタント"
          }
        ],
        "note": "Raycastはまずランチャーで、AIクライアントは二次的な位置づけのため、これらは近い存在であり、そのまま置き換えられるわけではありません。各アプリの最新の価格、ライセンス、対応プラットフォームはそれぞれの公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Raycastは自分のマシンでAIモデルを動かしますか？",
            "a": "提供元によると、Proプランではその使い方ができます。Ollama経由でインストールしたモデルがQuick AI、AI Chat、AI Commandsで動作し、使うときにRaycastがOllamaサーバーを起動します。Raycast AIのモデル、音声入力、一部のツールはクラウドで動きます。"
          },
          {
            "q": "RaycastのローカルモデルはWindowsで使えますか？",
            "a": "はい。提供元のマニュアルは、Local ModelsをMacとWindows向けのPro機能としています。iPhoneは挙げられていません。"
          },
          {
            "q": "Ollamaモデルとの会話はマシンの外に出ますか？",
            "a": "提供元によると、リクエストは自分のマシン上のOllamaサーバー（または設定したリモートのOllamaホスト）に送られ、プロンプトと応答はRaycastにも第三者にも送信されません。例外として、Cloud Syncをオフにしない限り画像はデフォルトでアップロードされ、MemoryはRaycastがホストするモデルを使い、一部のツールはRaycast AIを使います。"
          },
          {
            "q": "ローカルモデルにはサブスクリプションが必要ですか？",
            "a": "提供元のマニュアルによると必要です。マニュアルはLocal ModelsをRaycast Proの機能としています。料金ページはProを月10ドルまたは年96ドルと記載し、AIなしのProプランはないと述べています。"
          },
          {
            "q": "ローカルモデルはAIクレジットを消費しますか？",
            "a": "提供元によると消費しません。クレジットはRaycast AIが提供する推論にのみ適用され、ローカルモデルはクレジットを使わないため、チャットの使用量合計は表示されません。画像生成などのサーバー側ツールは引き続きRaycast AIのモデルを使い、クレジットに計上されます。"
          },
          {
            "q": "音声入力は端末内で処理されますか？",
            "a": "提供元によるといいえ。音声はElevenLabsがゼロデータ保持で文字起こしし、文字起こし結果は端末に保存されます。一度限り2,000語の無料枠があり、Proでは無制限です。"
          },
          {
            "q": "RaycastはMCPに対応していますか？",
            "a": "提供元によると対応しています。Raycastはローカルで動くStdioサーバーを含むMCPサーバーを接続でき、MacとWindowsではお使いのコンピューターだけで待ち受けるMCPサーバーとしても動作します。マニュアルによると、どちらもPro機能です。"
          },
          {
            "q": "RaycastはローカルAIですか？",
            "a": "RaycastはAIモデルではありません。提供元によると、ProプランではAI機能が自分のマシン上のOllamaモデルを使えますが、Raycast AIのモデルと一部のツールはクラウドを使います。そのためPromptQuorumはハイブリッドに分類しています。"
          },
          {
            "q": "Raycastはオープンソースですか？",
            "a": "アプリはクローズドソースです。提供元は拡張機能をオープンなリポジトリで公開しており、GitHubはMITライセンスと表示しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Raycastは、すでにこのランチャーで作業していて、AIチャットとAIコマンドに自分のマシン上のOllamaモデルを使わせたいMacユーザーに向いています。提供元によると、そのモデルとの会話はマシン上にとどまり、クレジットも消費しません。ただしMemoryがオンの場合は、Raycastがホストするモデルが最近のチャットを処理します。",
          "検討点：Local ModelsにはProサブスクリプションが必要で、アプリはクローズドソースです。音声入力、Quick Fix、一部のツールはクラウドを使います。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — 対応機能、セットアップ、クレジット、制限。",
          "[AIの概要](https://manual.raycast.com/ai) — AI機能の一覧。",
          "[AIのプライバシーとセキュリティ](https://manual.raycast.com/ai/raycast-ai-privacy-security) — プロバイダー、データ保持、ローカルモデル、Memory、音声入力。",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers)、[AI Credits](https://manual.raycast.com/ai/ai-credits)、[MCP](https://manual.raycast.com/ai/model-context-protocol)、[Dictation](https://manual.raycast.com/ai/dictation) — 提供元のマニュアルページ。",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai)、[AI Chat](https://manual.raycast.com/ai/ai-chat)、[AI Commands](https://manual.raycast.com/ai/ai-commands) — 各機能の使い方（Quick Fixを含む）。",
          "[Local Models テキスト版](https://manual.raycast.com/ai/local-models.md) — 対応環境、FAQ、トラブルシューティング。",
          "[料金](https://www.raycast.com/pricing) — プランと価格。",
          "[Macリリースノート](https://www.raycast.com/changelog/macos) — 2026年12月18日のバージョン2.18。",
          "[Windows](https://www.raycast.com/windows)と[iPhone](https://www.raycast.com/ios)のページ — 対応プラットフォームとバージョン。",
          "[プライバシーポリシー](https://www.raycast.com/privacy)と[利用規約](https://www.raycast.com/terms-of-service) — 運営者、AI入力の処理、準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Raycastがローカルモデルに使う実行環境。",
          "[Everywhereレビュー](/ja/power-local-llm/everywhere-review) — Ollama対応のオープンソースのデスクトップアシスタント。",
          "[BoltAIレビュー](/ja/power-local-llm/boltai-review) — ネイティブのMac AIクライアント。",
          "[MCPで使うローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp)",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-pt.webp",
    "title": "Análise do Raycast: modelos do Ollama offline em um lançador para Mac e Windows",
    "seoTitle": "Análise do Raycast: Ollama offline no Mac e no Windows",
    "intro": "O Raycast é um lançador para Mac e Windows cujos recursos de IA, segundo o fabricante, podem usar modelos do Ollama no seu próprio computador sem conexão com a internet. Esta análise cobre configuração, hardware, uso no dia a dia e o que ainda vai para a nuvem, com base nas páginas do fabricante.",
    "metaDescription": "Análise do Raycast: segundo o fabricante, o Pro usa modelos do Ollama offline no Quick AI e no AI Chat. Configuração, preço e dados.",
    "twitterDescription": "Análise do Raycast: segundo o fabricante, modelos do Ollama rodam offline direto do lançador (Pro), sem gastar créditos de IA. Preço e limites.",
    "audience": "Usuários de Mac que já trabalham com o Raycast ou estão avaliando e querem saber, antes de pagar, quais recursos de IA podem usar modelos do Ollama no próprio computador, o que ainda vai para a nuvem e quanto custam os planos.",
    "readTime": "9 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Raycast",
    "targetKeywords": [
      "análise raycast",
      "raycast ai modelos locais",
      "raycast ollama",
      "raycast chat ia mac",
      "raycast pro preço",
      "raycast ai privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**Segundo o fabricante, o Raycast permite usar modelos do Ollama offline a partir de um lançador para Mac e Windows: no plano Pro eles funcionam em Quick AI, AI Chat e AI Commands e não gastam créditos de IA.** Segundo o fabricante, seus prompts vão para o Ollama no seu computador; se o Memory estiver ativado, um modelo hospedado pelo Raycast também processa os chats recentes. A versão 2.18 (18 de dezembro de 2026) é de código fechado; os modelos do Raycast AI, o ditado e algumas ferramentas no servidor usam a nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Raycast AI pode usar modelos que rodam no meu próprio computador?",
        "answer": "Segundo o fabricante, sim, como recurso Pro no Mac e no Windows: modelos instalados pelo Ollama funcionam em Quick AI, AI Chat e AI Commands, sem conexão com a internet e sem gastar créditos de IA. Os próprios modelos do Raycast AI, o ditado e algumas ferramentas rodam na nuvem.",
        "bullets": [
          "O fabricante diz que você precisa do app Ollama e de um plano Pro; o Raycast inicia o servidor do Ollama quando você usa um desses modelos.",
          "O fabricante diz que a Extension AI API e a busca de emojis continuam usando o Raycast AI, e que ferramentas como a geração de imagens usam um modelo do Raycast AI, exigem internet e contam nos créditos.",
          "Segundo o fabricante, o ditado é processado pela ElevenLabs com retenção zero de dados.",
          "O que um provedor faz com os dados que você envia a um modelo na nuvem é você quem deve verificar; isto não é aconselhamento jurídico."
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
        "label": "Como obter o Raycast",
        "anchor": "get-it"
      },
      {
        "label": "Resumo rápido",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Raycast faz",
        "anchor": "what-is-raycast"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Como configurar modelos do Ollama no Raycast",
        "anchor": "setup"
      },
      {
        "label": "Quais recursos de IA usam modelos do Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para onde vão seus dados",
        "anchor": "privacy"
      },
      {
        "label": "Planos e preços",
        "anchor": "pricing"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites para conferir antes de assinar",
        "anchor": "who-should-not-use"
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
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Raycast é um lançador para Mac e Windows cujos recursos de IA podem, segundo o fabricante, usar modelos instalados pelo Ollama no seu próprio computador, além de modelos na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Local Models é um recurso Pro para Quick AI, AI Chat e AI Commands; o fabricante diz que essas conversas ficam no seu computador, enquanto os modelos do Raycast AI, o ditado e algumas ferramentas usam a nuvem. A exceção é o Memory: se estiver ativado, um modelo hospedado pelo Raycast processa os chats recentes."
          }
        ],
        "items": [
          "Híbrido: os modelos do Ollama rodam no seu computador e os modelos na nuvem nos provedores, segundo o fabricante; Local Models exige o plano Pro.",
          "Manutenção: versão 2.18, lançada em 18 de dezembro de 2026 segundo as notas de versão do fabricante, portanto não há aviso de projeto parado.",
          "Licença: o app é de código fechado; o fabricante publica extensões em um repositório aberto que o GitHub indica como licenciado sob MIT.",
          "Custo: o fabricante lista o Pro a US$ 10 por mês ou US$ 96 por ano; o plano Free não tem IA, e conversas com modelos do Ollama não consomem créditos de IA, segundo o fabricante.",
          "Partes na nuvem: o fabricante diz que o ditado, a Extension AI API, a busca de emojis e ferramentas como a geração de imagens continuam usando o Raycast AI ou a ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem auditou o Raycast. As afirmações sobre privacidade, retenção e o que fica no seu computador são do próprio fabricante. Chats, arquivos e conteúdo de tela que você envia a um modelo na nuvem chegam ao provedor dele; o que ele faz com isso é você quem deve verificar (não é aconselhamento jurídico)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Raycast",
        "content": [
          "**O Raycast é baixado no site do fabricante para Mac, com um app para Windows e outro para iPhone; o app é de código fechado.** Para modelos locais, você instala também o app Ollama, segundo o manual do fabricante."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[raycast.com](https://www.raycast.com)"
          },
          {
            "Item": "Notas de versão (Mac)",
            "Link": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "Item": "Windows",
            "Link": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "Item": "iPhone (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "Item": "Baixar o Ollama",
            "Link": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "Item": "Página do manual sobre Local Models",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "Item": "Privacidade e segurança da IA",
            "Link": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "Versão analisada: 2.18, datada de 18 de dezembro de 2026 nas notas de versão do Mac do fabricante, a entrada mais recente no momento da verificação. A página do Windows indica v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo rápido",
        "columns": [
          "Atributo",
          "Raycast"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Raycast": "2.18 (Mac)"
          },
          {
            "Atributo": "Última atualização",
            "Raycast": "18 de dezembro de 2026 (notas de versão)"
          },
          {
            "Atributo": "Licença",
            "Raycast": "Código fechado (app)"
          },
          {
            "Atributo": "Plataformas",
            "Raycast": "Mac, Windows 10+, iPhone (páginas do fabricante)"
          },
          {
            "Atributo": "Processamento",
            "Raycast": "Híbrido, segundo o fabricante (veja Para onde vão seus dados)"
          },
          {
            "Atributo": "Modelos no seu computador",
            "Raycast": "Via Ollama, plano Pro (manual do fabricante)"
          },
          {
            "Atributo": "Preço",
            "Raycast": "Free sem IA; Pro US$ 10/mês (página do fabricante)"
          },
          {
            "Atributo": "Fabricante",
            "Raycast": "Raycast Technologies Ltd. (Reino Unido, segundo os termos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "O que o Raycast faz",
        "content": [
          "**Segundo o fabricante, o Raycast é um lançador que reúne ferramentas de produtividade e extensões, e seus recursos de IA incluem Quick AI, AI Chat, AI Commands, AI Extensions, Dictation e Screen Awareness.** O manual do fabricante os lista entre 18 recursos de IA e marca a seção de IA como exclusiva do Pro.",
          "Esta análise cobre os recursos de IA e quais deles podem usar modelos do seu próprio computador. Os recursos clássicos do lançador, como histórico da área de transferência, snippets e gerenciamento de janelas, ficam fora do escopo.",
          "Além dos modelos do Raycast AI, o manual do fabricante descreve três outras formas de conectar modelos: sua própria chave de API da Anthropic, Google, OpenAI ou OpenRouter, um provedor compatível com a OpenAI que você configura e sua assinatura do Claude ou do ChatGPT. Segundo o manual, cada uma é um recurso Pro ou uma conexão com um provedor externo."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**Local Models exige um plano Raycast Pro e o app Ollama, segundo o manual do fabricante.** O manual o indica para Mac e Windows."
        ],
        "columns": [
          "Item",
          "Segundo o fabricante"
        ],
        "rows": [
          {
            "Item": "Mac",
            "Segundo o fabricante": "macOS Tahoe, Apple Silicon (página inicial)"
          },
          {
            "Item": "Windows",
            "Segundo o fabricante": "Windows 10 21H2+ e Windows 11"
          },
          {
            "Item": "iPhone",
            "Segundo o fabricante": "App da App Store, iOS 18 ou posterior"
          },
          {
            "Item": "Modelos locais",
            "Segundo o fabricante": "Plano Pro mais o app Ollama"
          },
          {
            "Item": "Hardware para modelos",
            "Segundo o fabricante": "Depende do tamanho do modelo; sem mínimo indicado"
          }
        ],
        "note": "O manual indica Local Models para Mac e Windows. Não há hardware mínimo declarado: o desempenho depende do computador e do tamanho do modelo, e o manual diz que o `qwen3.8:latest` roda bem na maioria dos notebooks modernos. O Raycast não mostra notas de velocidade nem de inteligência para modelos locais."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar modelos do Ollama no Raycast",
        "content": [
          "**A ordem segue a página Local Models do fabricante; é preciso um plano Raycast Pro no Mac ou no Windows.**"
        ],
        "numberedItems": [
          "Baixe o Raycast em raycast.com e ative um plano Pro.",
          "Instale o app do Ollama, ou clique em Install Ollama app em Settings, AI, Models & Providers, Local Models.",
          "Digite o nome de um modelo em Install Ollama Model, por exemplo `qwen3.8:latest`, e clique em Install.",
          "Se um modelo baixado com `ollama pull` não aparecer sozinho, clique em Sync Models.",
          "Escolha o modelo na seção Local do seletor. Segundo o fabricante, o Raycast inicia o servidor do Ollama para você.",
          "Opcional: para usar o Ollama em outra máquina, preencha o campo Ollama Host; esse servidor já deve estar em execução."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quais recursos de IA usam modelos do Ollama",
        "content": [
          "**Segundo a página de Local Models do fabricante, modelos instalados pelo Ollama funcionam em Quick AI, AI Chat e AI Commands; modelos de visão aceitam imagens anexadas, modelos com uso de ferramentas funcionam com AI Extensions e modelos de raciocínio mostram seu raciocínio.** A página descreve Local Models como um recurso do Raycast Pro."
        ],
        "columns": [
          "Recurso",
          "Com modelos do Ollama, segundo o fabricante"
        ],
        "rows": [
          {
            "Recurso": "Quick AI",
            "Com modelos do Ollama, segundo o fabricante": "Funciona com modelos locais"
          },
          {
            "Recurso": "AI Chat",
            "Com modelos do Ollama, segundo o fabricante": "Funciona com modelos locais"
          },
          {
            "Recurso": "AI Commands",
            "Com modelos do Ollama, segundo o fabricante": "Funciona com modelos locais"
          },
          {
            "Recurso": "AI Extensions",
            "Com modelos do Ollama, segundo o fabricante": "Só modelos com uso de ferramentas"
          },
          {
            "Recurso": "Extension AI API",
            "Com modelos do Ollama, segundo o fabricante": "Continua usando o Raycast AI"
          },
          {
            "Recurso": "Busca de emojis",
            "Com modelos do Ollama, segundo o fabricante": "Continua usando o Raycast AI"
          },
          {
            "Recurso": "Ferramentas de imagem",
            "Com modelos do Ollama, segundo o fabricante": "Modelo do Raycast AI no servidor; exige internet"
          }
        ],
        "items": [
          "**Ollama remoto.** O fabricante diz que um campo Ollama Host aponta para outro servidor, que já precisa estar rodando e acessível.",
          "**Créditos.** O fabricante diz que conversas com modelos locais não consomem créditos de IA; ferramentas no servidor, como a geração de imagens, continuam usando um modelo do Raycast AI e contam nos créditos.",
          "**Outras ferramentas.** O fabricante documenta Custom Providers (endpoints compatíveis com a OpenAI, com requisições enviadas do seu dispositivo ao endpoint) e um cliente MCP com servidores Stdio executados localmente; ambos são recursos Pro.",
          "**LM Studio e outros servidores.** Segundo o fabricante, qualquer servidor local com API compatível com OpenAI pode ser adicionado em Custom Providers, com os modelos descritos em um arquivo de configuração; ele também informa que imagens enviadas a Custom Providers continuam sendo enviadas aos servidores do Raycast."
        ],
        "note": "Se o próprio Ollama é IA local é outra questão, tratada na [análise do Ollama](/pt/power-local-llm/ollama-review)."
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**Segundo o fabricante, você escolhe um modelo local no seletor como qualquer outro e o usa em três lugares.**"
        ],
        "items": [
          "**Quick AI.** Digite uma pergunta na Root Search e pressione Tab: a resposta aparece na mesma janela e você pode continuar a conversa.",
          "**AI Commands.** Selecione um texto em qualquer app, abra o Raycast e execute um comando como Improve Writing, ou o seu próprio prompt, por exemplo `Summarize {selection} into three bullet points`.",
          "**AI Chat.** Uma janela de chat com histórico; modelos com visão aceitam imagens e modelos com uso de ferramentas funcionam com AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar que o Quick Fix use o modelo local.** Segundo o fabricante, o Quick Fix sempre usa o Raycast AI e gasta créditos, mesmo que os AI Commands usem um modelo local.",
          "**Modelo ausente no seletor.** Clique em Sync Models e confira com `ollama list` se o Ollama o enxerga.",
          "**Ollama aparece como não instalado.** O fabricante sugere abrir o app do Ollama uma vez e clicar em Sync Models, ou preencher o Ollama Host.",
          "**Respostas lentas ou falta de memória.** Troque por um modelo ou variante menor; o fabricante informa que o Raycast limita o contexto de modelos locais a 64k tokens.",
          "**Procurar o LM Studio em Local Models.** Essa seção é para o Ollama; outros servidores compatíveis com OpenAI são adicionados em Custom Providers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Para onde vão seus dados",
        "content": [
          "**Segundo o fabricante, as requisições a um modelo local vão do Raycast a um servidor Ollama no seu computador, ou a um host Ollama remoto que você definir, e seus prompts e respostas não são enviados ao Raycast nem a terceiros; todo o resto depende do modelo ou do recurso usado.**"
        ],
        "items": [
          "Os modelos do Raycast AI vêm de provedores como OpenAI, Anthropic, Google Gemini e Mistral AI, segundo a página de privacidade do fabricante, que diz que todos os modelos fornecidos pelo Raycast AI têm retenção zero de dados, com exceções listadas para alguns provedores e modelos (retenção de 30 dias), e que seus dados não são usados para treinar modelos.",
          "Com sua própria chave de API, o fabricante diz que as requisições à Anthropic, Google e OpenAI são processadas pelos servidores do Raycast, enquanto as requisições ao OpenRouter e a Custom Providers vão direto do seu dispositivo ao provedor.",
          "Segundo o fabricante, o áudio do ditado é transcrito pela ElevenLabs com retenção zero de dados; as transcrições ficam salvas no seu dispositivo.",
          "O fabricante diz que as imagens são enviadas por padrão aos seus servidores; com o Cloud Sync desligado ou o histórico de chat sem sincronizar, as imagens enviadas a modelos locais ficam no seu dispositivo.",
          "Se o Memory estiver ativado, o fabricante diz que chats recentes de qualquer modelo são processados periodicamente por um modelo hospedado pelo Raycast, e que o Memory pode ser desativado nas configurações.",
          "O fabricante diz que o Raycast guarda seu histórico de chat, criptografado quando o Cloud Sync está ativo, e mantém metadados básicos, como o número de tokens gerados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sua responsabilidade: o Raycast pode conectar modelos na nuvem a arquivos, conteúdo de tela e extensões que você permitir. Segundo a política de privacidade do fabricante, a Raycast Technologies Ltd. processa prompts e arquivos enviados para oferecer os recursos de IA. Verifique como cada provedor escolhido trata seus dados e pense nos dados de outras pessoas no que você enviar. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Planos e preços",
        "content": [
          "**Segundo a página de preços do fabricante, o Free custa US$ 0 e não tem IA, e os recursos de IA, incluindo Local Models, exigem um plano Pro pago a US$ 10 por mês ou US$ 96 por ano.** Os preços foram lidos em 24 de dezembro de 2026 e estão em dólares americanos; a página não indica código de moeda nem detalhes de impostos."
        ],
        "columns": [
          "Plano",
          "Preço (USD)",
          "Inclui"
        ],
        "rows": [
          {
            "Plano": "Free",
            "Preço (USD)": "US$ 0",
            "Inclui": "Recursos básicos do lançador; sem IA"
          },
          {
            "Plano": "Pro",
            "Preço (USD)": "US$ 10/mês ou US$ 96/ano",
            "Inclui": "Raycast AI, 500 créditos de IA por mês"
          },
          {
            "Plano": "Plus",
            "Preço (USD)": "US$ 20/mês ou US$ 192/ano",
            "Inclui": "3.000 créditos, modelos de ponta"
          },
          {
            "Plano": "Max",
            "Preço (USD)": "US$ 50/mês ou US$ 480/ano",
            "Inclui": "7.500 créditos, modelos de ponta"
          },
          {
            "Plano": "Modelos do Ollama",
            "Preço (USD)": "Cobrados à parte",
            "Inclui": "Exige Pro; sem consumo de créditos"
          }
        ],
        "note": "O fabricante também lista planos de equipe e um plano Enterprise; eles não são tratados aqui. O fabricante diz que não oferece plano Pro sem IA, e que o ditado tem uma cota única de 2.000 palavras grátis, com uso ilimitado no Pro. Confirme os preços atuais na página de preços antes de comprar."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Mac que já trabalham no Raycast** e querem que Quick AI, AI Chat ou AI Commands usem modelos do Ollama no próprio computador, segundo o fabricante.",
          "**Pessoas que misturam modelos na nuvem e do Ollama** e querem um seletor de modelos único, com o fluxo de dados dependendo do modelo escolhido.",
          "**Pessoas que conectam extensões ou servidores MCP a um chat de IA**, segundo as páginas do fabricante sobre AI Extensions e MCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites para conferir antes de assinar",
        "items": [
          "**Custo.** Local Models exige uma assinatura Pro, então não serve a quem quer IA local sem nenhuma assinatura.",
          "**Plataformas.** O manual indica Local Models para Mac e Windows, não para iPhone.",
          "**Partes na nuvem.** Segundo o fabricante, Quick Fix, ditado, Emoji Search, Extension AI API e geração de imagens não rodam no seu modelo do Ollama.",
          "**Código.** O app é de código fechado, então o código não pode ser inspecionado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "Raycast",
            "Plataformas": "Mac, Windows, iPhone",
            "Preço / licença": "Free; Pro US$ 10/mês / fechada",
            "Diferença principal": "Lançador; modelos do Ollama no Pro, modelos na nuvem e ferramentas"
          },
          {
            "App": "[Everywhere](/pt/power-local-llm/everywhere-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Assistente de código aberto que lê sua janela ativa sob demanda"
          },
          {
            "App": "[BoltAI](/pt/power-local-llm/boltai-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Freemium / fechada",
            "Diferença principal": "Cliente de IA nativo para Mac com suporte ao Ollama"
          },
          {
            "App": "[Jarvis](/pt/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / código aberto",
            "Diferença principal": "Assistente de voz para macOS pensado para funcionar offline"
          }
        ],
        "note": "O Raycast é primeiro um lançador e depois um cliente de IA, então esses apps são vizinhos, não substitutos diretos. Confirme o preço, a licença e as plataformas atuais de cada app na própria página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Raycast executa modelos de IA no meu computador?",
            "a": "Segundo o fabricante, pode: no plano Pro, modelos instalados pelo Ollama funcionam em Quick AI, AI Chat e AI Commands, e o Raycast inicia o servidor do Ollama quando você usa um. Os modelos do Raycast AI, o ditado e algumas ferramentas rodam na nuvem."
          },
          {
            "q": "Os modelos locais do Raycast funcionam no Windows?",
            "a": "Sim, segundo o manual do fabricante, que apresenta Local Models como recurso Pro para Mac e Windows. O iPhone não aparece."
          },
          {
            "q": "As conversas com modelos do Ollama saem do meu computador?",
            "a": "O fabricante diz que as requisições vão a um servidor Ollama no seu computador, ou a um host Ollama remoto que você configurar, e que prompts e respostas não são enviados ao Raycast nem a terceiros. Ele cita exceções: imagens são enviadas por padrão, a menos que o Cloud Sync esteja desligado, o Memory usa um modelo hospedado pelo Raycast e algumas ferramentas usam o Raycast AI."
          },
          {
            "q": "O Raycast exige assinatura para modelos locais?",
            "a": "Sim, segundo o manual do fabricante, que chama Local Models de recurso do Raycast Pro. A página de preços lista o Pro a US$ 10 por mês ou US$ 96 por ano e diz que não existe plano Pro sem IA."
          },
          {
            "q": "Modelos locais gastam créditos de IA?",
            "a": "O fabricante diz que não: os créditos valem apenas para inferência fornecida pelo Raycast AI, e os totais de uso do chat ficam ocultos para modelos locais porque eles não consomem créditos. Ferramentas no servidor, como a geração de imagens, continuam usando um modelo do Raycast AI e contam nos créditos."
          },
          {
            "q": "O ditado é processado no meu dispositivo?",
            "a": "Não, segundo o fabricante: o áudio é transcrito pela ElevenLabs com retenção zero de dados, e as transcrições ficam salvas no seu dispositivo. Há uma cota única de 2.000 palavras grátis e uso ilimitado no Pro."
          },
          {
            "q": "O Raycast oferece suporte a MCP?",
            "a": "O fabricante diz que sim: o Raycast pode conectar servidores MCP, inclusive servidores Stdio executados localmente, e no Mac e no Windows pode atuar como servidor MCP que escuta apenas no seu computador. Segundo o manual, ambos são recursos Pro."
          },
          {
            "q": "O Raycast é IA local?",
            "a": "O Raycast não é um modelo de IA. Segundo o fabricante, os recursos de IA podem usar modelos do Ollama no seu computador com o plano Pro, enquanto os modelos do Raycast AI e algumas ferramentas usam a nuvem. Por isso a PromptQuorum o classifica como híbrido."
          },
          {
            "q": "O Raycast é de código aberto?",
            "a": "O app é de código fechado. O fabricante publica suas extensões em um repositório aberto que o GitHub indica sob licença MIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Raycast serve a usuários de Mac que já trabalham no lançador e querem que o chat de IA e os comandos de IA usem modelos do Ollama no próprio computador, que, segundo o fabricante, ficam nesse computador e não consomem créditos. A exceção é o Memory: se estiver ativado, um modelo hospedado pelo Raycast processa os chats recentes.",
          "A pesar: Local Models exige assinatura Pro, o app é de código fechado, e o ditado, o Quick Fix e algumas ferramentas usam a nuvem."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — recursos compatíveis, configuração, créditos e limites.",
          "[Visão geral da IA](https://manual.raycast.com/ai) — a lista de recursos de IA.",
          "[Privacidade e segurança da IA](https://manual.raycast.com/ai/raycast-ai-privacy-security) — provedores, retenção, modelos locais, Memory, ditado.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol) e [Dictation](https://manual.raycast.com/ai/dictation) — páginas do manual do fabricante.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat) e [AI Commands](https://manual.raycast.com/ai/ai-commands) — como cada recurso é usado, incluindo o Quick Fix.",
          "[Local Models, versão em texto](https://manual.raycast.com/ai/local-models.md) — plataformas, perguntas frequentes e solução de problemas.",
          "[Preços](https://www.raycast.com/pricing) — planos e preços.",
          "[Notas de versão do Mac](https://www.raycast.com/changelog/macos) — versão 2.18 de 18 de dezembro de 2026.",
          "Páginas do [Windows](https://www.raycast.com/windows) e do [iPhone](https://www.raycast.com/ios) — plataformas e versões.",
          "[Política de privacidade](https://www.raycast.com/privacy) e [termos de serviço](https://www.raycast.com/terms-of-service) — operador, tratamento das entradas de IA, lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente que o Raycast usa para modelos locais.",
          "[Análise do Everywhere](/pt/power-local-llm/everywhere-review) — um assistente de desktop de código aberto com suporte ao Ollama.",
          "[Análise do BoltAI](/pt/power-local-llm/boltai-review) — um cliente de IA nativo para Mac.",
          "[Agentes de IA locais com MCP](/pt/power-local-llm/local-ai-agents-with-mcp)",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-ar.webp",
    "title": "مراجعة Raycast: نماذج Ollama دون إنترنت داخل مشغّل لأنظمة Mac وWindows",
    "seoTitle": "مراجعة Raycast: ‏Ollama دون إنترنت على Mac وWindows",
    "intro": "Raycast مشغّل تطبيقات لأنظمة Mac وWindows، وبحسب الشركة المطوّرة تستطيع ميزاته الذكية استخدام نماذج Ollama على جهازك دون اتصال بالإنترنت. تتناول هذه المراجعة الإعداد والعتاد والاستخدام اليومي وما يذهب إلى السحابة، استنادًا إلى صفحات الشركة.",
    "metaDescription": "مراجعة Raycast: بحسب الشركة تشغّل خطة Pro نماذج Ollama دون إنترنت في Quick AI وAI Chat. الإعداد والسعر وتدفق البيانات.",
    "twitterDescription": "مراجعة Raycast: بحسب الشركة تعمل نماذج Ollama دون إنترنت من المشغّل مباشرة (Pro) دون استهلاك أرصدة. الإعداد والسعر والحدود.",
    "audience": "مستخدمو Mac الذين يعملون مع Raycast أو يفكرون به ويريدون أن يعرفوا قبل الدفع أي ميزات ذكاء اصطناعي تستطيع استخدام نماذج Ollama على جهازهم، وما الذي يظل يذهب إلى السحابة، وكم تكلّف الخطط.",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Raycast",
    "targetKeywords": [
      "مراجعة raycast",
      "raycast ai نماذج محلية",
      "raycast ollama",
      "raycast دردشة ذكاء اصطناعي mac",
      "سعر raycast pro",
      "raycast ai الخصوصية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**بحسب الشركة المطوّرة، يتيح Raycast استخدام نماذج Ollama دون اتصال من مشغّل لأنظمة Mac وWindows: ففي خطة Pro تعمل في Quick AI وAI Chat وAI Commands ولا تستهلك أرصدة الذكاء الاصطناعي.** وتقول الشركة إن مطالباتك تُرسل إلى Ollama على جهازك؛ وإذا فُعّلت Memory فإن نموذجًا تستضيفه Raycast يعالج أيضًا المحادثات الأخيرة. الإصدار 2.18 (18 ديسمبر 2026) مغلق المصدر؛ أما نماذج Raycast AI والإملاء وبعض الأدوات على الخادم فتستخدم السحابة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Raycast AI استخدام نماذج تعمل على جهازي؟",
        "answer": "بحسب الشركة المطوّرة، نعم، كميزة في خطة Pro على Mac وWindows: تعمل النماذج المثبّتة عبر Ollama في Quick AI وAI Chat وAI Commands دون اتصال بالإنترنت ودون استهلاك أرصدة الذكاء الاصطناعي. أما نماذج Raycast AI نفسها والإملاء وبعض الأدوات فتعمل في السحابة.",
        "bullets": [
          "تقول الشركة إنك تحتاج إلى تطبيق Ollama وخطة Pro، وإن Raycast يشغّل خادم Ollama عندما تستخدم نموذجًا من هذا النوع.",
          "تقول الشركة إن Extension AI API والبحث عن الرموز التعبيرية يواصلان استخدام Raycast AI، وإن أدوات مثل توليد الصور تستخدم نموذج Raycast AI وتحتاج إلى الإنترنت وتُحتسب من الأرصدة.",
          "بحسب الشركة، يعالج ElevenLabs الإملاء بسياسة عدم الاحتفاظ بالبيانات (zero data retention).",
          "ما يفعله المزوّد بالبيانات التي ترسلها إلى نموذج سحابي عليك التحقق منه؛ وهذا ليس استشارة قانونية."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Raycast",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Raycast",
        "anchor": "what-is-raycast"
      },
      {
        "label": "ما تحتاج إليه",
        "anchor": "requirements"
      },
      {
        "label": "كيفية إعداد نماذج Ollama في Raycast",
        "anchor": "setup"
      },
      {
        "label": "أي ميزات ذكاء اصطناعي تستخدم نماذج Ollama",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "إلى أين تذهب بياناتك",
        "anchor": "privacy"
      },
      {
        "label": "الخطط والأسعار",
        "anchor": "pricing"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "حدود يحسن التحقق منها قبل الاشتراك",
        "anchor": "who-should-not-use"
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
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast مشغّل تطبيقات لأنظمة Mac وWindows، وبحسب الشركة المطوّرة تستطيع ميزاته الذكية استخدام نماذج مثبّتة عبر Ollama على جهازك وكذلك نماذج سحابية."
          },
          {
            "type": "plain-terms",
            "text": "Local Models ميزة في خطة Pro تعمل في Quick AI وAI Chat وAI Commands؛ وتقول الشركة إن هذه المحادثات تبقى على جهازك، بينما تستخدم نماذج Raycast AI والإملاء وبعض الأدوات السحابة. ويُستثنى من ذلك Memory: فعند تفعيلها يعالج نموذج تستضيفه Raycast المحادثات الأخيرة."
          }
        ],
        "items": [
          "هجين: تعمل نماذج Ollama على جهازك وتعمل النماذج السحابية لدى المزوّدين، بحسب الشركة؛ وتتطلب Local Models خطة Pro.",
          "الصيانة: الإصدار 2.18 صدر في 18 ديسمبر 2026 بحسب ملاحظات الإصدار لدى الشركة، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: التطبيق مغلق المصدر؛ وتنشر الشركة الإضافات في مستودع مفتوح يعرضه GitHub برخصة MIT.",
          "التكلفة: تدرج الشركة خطة Pro بسعر 10 دولارات شهريًا أو 96 دولارًا سنويًا؛ ولا تتضمن الخطة Free ذكاءً اصطناعيًا، والمحادثات مع نماذج Ollama لا تستهلك أرصدة الذكاء الاصطناعي بحسب الشركة.",
          "الأجزاء السحابية: تقول الشركة إن الإملاء وExtension AI API والبحث عن الرموز التعبيرية وأدوات مثل توليد الصور تواصل استخدام Raycast AI أو ElevenLabs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Raycast ولم تختبره ولم تدقّقه. العبارات المتعلقة بالخصوصية والاحتفاظ بالبيانات وما يبقى على جهازك هي من الشركة نفسها. المحادثات والملفات ومحتوى الشاشة التي ترسلها إلى نموذج سحابي تصل إلى مزوّده؛ وما يفعله بها عليك التحقق منه (ليست استشارة قانونية)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Raycast",
        "content": [
          "**يُنزَّل Raycast من موقع الشركة لنظام Mac، وله تطبيق لنظام Windows وتطبيق لـ iPhone؛ والتطبيق مغلق المصدر.** وللنماذج المحلية تثبّت أيضًا تطبيق Ollama بحسب دليل الشركة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[raycast.com](https://www.raycast.com)"
          },
          {
            "العنصر": "ملاحظات الإصدار (Mac)",
            "الرابط": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "العنصر": "iPhone (App Store)",
            "الرابط": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "العنصر": "الخطط والأسعار",
            "الرابط": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "العنصر": "تنزيل Ollama",
            "الرابط": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "العنصر": "صفحة الدليل عن Local Models",
            "الرابط": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "العنصر": "خصوصية الذكاء الاصطناعي وأمانه",
            "الرابط": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "الإصدار الذي روجع: 2.18، المؤرّخ 18 ديسمبر 2026 في ملاحظات إصدار Mac لدى الشركة، وهو أحدث بند وقت التحقق. وتذكر صفحة Windows الإصدار v2.18.1.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Raycast"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Raycast": "2.18 (Mac)"
          },
          {
            "السمة": "آخر تحديث",
            "Raycast": "18 ديسمبر 2026 (ملاحظات الإصدار)"
          },
          {
            "السمة": "الترخيص",
            "Raycast": "مغلق المصدر (التطبيق)"
          },
          {
            "السمة": "المنصات",
            "Raycast": "Mac وWindows 10+ وiPhone (صفحات الشركة)"
          },
          {
            "السمة": "المعالجة",
            "Raycast": "هجين بحسب الشركة (انظر إلى أين تذهب بياناتك)"
          },
          {
            "السمة": "نماذج على جهازك",
            "Raycast": "عبر Ollama، خطة Pro (دليل الشركة)"
          },
          {
            "السمة": "السعر",
            "Raycast": "Free بلا ذكاء اصطناعي؛ Pro بـ 10 دولارات شهريًا (صفحة الشركة)"
          },
          {
            "السمة": "الشركة",
            "Raycast": "Raycast Technologies Ltd. (المملكة المتحدة، بحسب الشروط)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "ماذا يفعل Raycast",
        "content": [
          "**بحسب الشركة المطوّرة، Raycast مشغّل تطبيقات يجمع أدوات إنتاجية وإضافات، وتشمل ميزاته الذكية Quick AI وAI Chat وAI Commands وAI Extensions وDictation وScreen Awareness.** ويدرجها دليل الشركة ضمن 18 ميزة ذكاء اصطناعي ويصف قسم الذكاء الاصطناعي بأنه حصري لخطة Pro.",
          "تغطي هذه المراجعة ميزات الذكاء الاصطناعي وأيٌّ منها يستطيع استخدام نماذج على جهازك. أما ميزات المشغّل التقليدية، مثل سجل الحافظة والمقتطفات وإدارة النوافذ، فخارج نطاقها.",
          "إلى جانب نماذج Raycast AI، يصف دليل الشركة ثلاث طرق أخرى لربط النماذج: مفتاح API الخاص بك من Anthropic أو Google أو OpenAI أو OpenRouter، ومزوّد متوافق مع OpenAI تضبطه بنفسك، واشتراكك في Claude أو ChatGPT. وبحسب الدليل، كلٌّ منها ميزة في Pro أو اتصال بمزوّد خارجي."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاج إليه",
        "content": [
          "**تتطلب Local Models خطة Raycast Pro وتطبيق Ollama بحسب دليل الشركة.** ويذكر الدليل أنها متاحة على Mac وWindows."
        ],
        "columns": [
          "العنصر",
          "بحسب الشركة"
        ],
        "rows": [
          {
            "العنصر": "Mac",
            "بحسب الشركة": "macOS Tahoe، Apple Silicon (الصفحة الرئيسية)"
          },
          {
            "العنصر": "Windows",
            "بحسب الشركة": "Windows 10 21H2+ وWindows 11"
          },
          {
            "العنصر": "iPhone",
            "بحسب الشركة": "تطبيق App Store، iOS 18 أو أحدث"
          },
          {
            "العنصر": "النماذج المحلية",
            "بحسب الشركة": "خطة Pro مع تطبيق Ollama"
          },
          {
            "العنصر": "العتاد للنماذج",
            "بحسب الشركة": "يعتمد على حجم النموذج؛ لا حد أدنى مذكور"
          }
        ],
        "note": "يذكر الدليل أن Local Models متاحة على Mac وWindows. ولا يحدد عتادًا أدنى: يعتمد الأداء على عتادك وحجم النموذج، ويقول الدليل إن `qwen3.8:latest` يعمل جيدًا على معظم الحواسيب المحمولة الحديثة. ولا يعرض Raycast درجات سرعة أو ذكاء للنماذج المحلية."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد نماذج Ollama في Raycast",
        "content": [
          "**يتبع الترتيب صفحة Local Models لدى الشركة؛ وتحتاج إلى خطة Raycast Pro على Mac أو Windows.**"
        ],
        "numberedItems": [
          "نزّل Raycast من raycast.com وفعّل خطة Pro.",
          "ثبّت تطبيق Ollama، أو انقر Install Ollama app ضمن Settings ثم AI ثم Models & Providers ثم Local Models.",
          "اكتب اسم نموذج في Install Ollama Model، مثل `qwen3.8:latest`، ثم انقر Install.",
          "إذا لم يظهر تلقائيًا نموذج نزّلته عبر `ollama pull`، فانقر Sync Models.",
          "اختر النموذج من قسم Local في منتقي النماذج. وبحسب الشركة يشغّل Raycast خادم Ollama نيابةً عنك.",
          "اختياري: لاستخدام Ollama على جهاز آخر، املأ حقل Ollama Host؛ ويجب أن يكون ذلك الخادم قيد التشغيل."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "أي ميزات ذكاء اصطناعي تستخدم نماذج Ollama",
        "content": [
          "**بحسب صفحة Local Models لدى الشركة، تعمل النماذج المثبّتة عبر Ollama في Quick AI وAI Chat وAI Commands؛ وتقبل نماذج الرؤية الصور المرفقة، وتعمل نماذج استخدام الأدوات مع AI Extensions، وتعرض نماذج التفكير استدلالها.** وتصف الصفحة Local Models بأنها ميزة في Raycast Pro."
        ],
        "columns": [
          "الميزة",
          "مع نماذج Ollama بحسب الشركة"
        ],
        "rows": [
          {
            "الميزة": "Quick AI",
            "مع نماذج Ollama بحسب الشركة": "تعمل مع النماذج المحلية"
          },
          {
            "الميزة": "AI Chat",
            "مع نماذج Ollama بحسب الشركة": "تعمل مع النماذج المحلية"
          },
          {
            "الميزة": "AI Commands",
            "مع نماذج Ollama بحسب الشركة": "تعمل مع النماذج المحلية"
          },
          {
            "الميزة": "AI Extensions",
            "مع نماذج Ollama بحسب الشركة": "نماذج استخدام الأدوات فقط"
          },
          {
            "الميزة": "Extension AI API",
            "مع نماذج Ollama بحسب الشركة": "ما تزال تستخدم Raycast AI"
          },
          {
            "الميزة": "البحث عن الرموز التعبيرية",
            "مع نماذج Ollama بحسب الشركة": "ما يزال يستخدم Raycast AI"
          },
          {
            "الميزة": "أدوات توليد الصور",
            "مع نماذج Ollama بحسب الشركة": "نموذج Raycast AI على الخادم؛ يحتاج إلى الإنترنت"
          }
        ],
        "items": [
          "**Ollama عن بُعد.** تقول الشركة إن حقل Ollama Host يشير إلى خادم آخر، ويجب أن يكون قيد التشغيل ويمكن الوصول إليه مسبقًا.",
          "**الأرصدة.** تقول الشركة إن المحادثات مع النماذج المحلية لا تستهلك أرصدة الذكاء الاصطناعي؛ أما الأدوات على الخادم مثل توليد الصور فتواصل استخدام نموذج Raycast AI وتُحتسب من الأرصدة.",
          "**أدوات أخرى.** توثّق الشركة Custom Providers (نقاط نهاية متوافقة مع OpenAI، وتُرسل الطلبات من جهازك إلى نقطة النهاية) وعميل MCP مع خوادم Stdio تعمل محليًا؛ وكلاهما من ميزات Pro.",
          "**LM Studio وخوادم أخرى.** بحسب الشركة يمكن إضافة أي خادم محلي بواجهة متوافقة مع OpenAI عبر Custom Providers، مع وصف النماذج في ملف إعدادات؛ وتذكر أيضًا أن الصور المرسلة إلى Custom Providers تظل تُرفع إلى خوادم Raycast."
        ],
        "note": "أما كون Ollama نفسه ذكاءً اصطناعيًا محليًا فمسألة منفصلة تتناولها [مراجعة Ollama](/ar/power-local-llm/ollama-review)."
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "content": [
          "**بحسب الشركة، تختار النموذج المحلي من منتقي النماذج كأي نموذج آخر ثم تستخدمه في ثلاثة مواضع.**"
        ],
        "items": [
          "**Quick AI.** اكتب سؤالًا في Root Search واضغط Tab، فتظهر الإجابة في النافذة نفسها ويمكنك متابعة المحادثة.",
          "**AI Commands.** حدّد نصًا في أي تطبيق وافتح Raycast وشغّل أمرًا مثل Improve Writing، أو مطالبتك الخاصة مثل `Summarize {selection} into three bullet points`.",
          "**AI Chat.** نافذة دردشة تحفظ السجل؛ وتقبل نماذج الرؤية الصور، وتعمل النماذج الداعمة للأدوات مع AI Extensions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقّع أن يستخدم Quick Fix نموذجك المحلي.** بحسب الشركة يعمل Quick Fix دائمًا على Raycast AI ويستهلك الأرصدة، حتى لو استخدمت AI Commands نموذجًا محليًا.",
          "**النموذج غير ظاهر في المنتقي.** انقر Sync Models وتأكد عبر `ollama list` من أن Ollama يراه.",
          "**ظهور Ollama على أنه غير مثبّت.** تقترح الشركة تشغيل تطبيق Ollama مرة واحدة ثم النقر على Sync Models، أو ملء حقل Ollama Host.",
          "**بطء الردود أو نفاد الذاكرة.** انتقل إلى نموذج أو نسخة أصغر؛ وتذكر الشركة أن Raycast يقصر السياق المرسل إلى النماذج المحلية على 64k رمز.",
          "**البحث عن LM Studio ضمن Local Models.** هذا القسم مخصص لـ Ollama؛ وتُضاف الخوادم الأخرى المتوافقة مع OpenAI عبر Custom Providers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "إلى أين تذهب بياناتك",
        "content": [
          "**بحسب الشركة المطوّرة، تنتقل الطلبات إلى نموذج محلي من Raycast إلى خادم Ollama على جهازك أو إلى مضيف Ollama بعيد تحدده، ولا تُرسل مطالباتك وردودك إلى Raycast ولا إلى أي طرف ثالث؛ أما ما عدا ذلك فيعتمد على النموذج أو الميزة المستخدمة.**"
        ],
        "items": [
          "بحسب صفحة الخصوصية لدى الشركة، تأتي نماذج Raycast AI من مزوّدين مثل OpenAI وAnthropic وGoogle Gemini وMistral AI، وتقول الصفحة إن جميع النماذج التي يقدمها Raycast AI تخضع لعدم الاحتفاظ بالبيانات، مع استثناءات مدرجة لبعض المزوّدين والنماذج (احتفاظ لمدة 30 يومًا)، وإن بياناتك لا تُستخدم لتدريب النماذج.",
          "عند استخدام مفتاح API الخاص بك، تقول الشركة إن الطلبات إلى Anthropic وGoogle وOpenAI تُعالَج عبر خوادم Raycast، بينما تذهب الطلبات إلى OpenRouter وCustom Providers مباشرة من جهازك إلى المزوّد.",
          "بحسب الشركة، يحوّل ElevenLabs صوت الإملاء إلى نص بسياسة عدم الاحتفاظ بالبيانات؛ وتُحفظ النصوص على جهازك.",
          "تقول الشركة إن الصور تُرفع افتراضيًا إلى خوادمها؛ وعند إيقاف Cloud Sync أو عدم مزامنة سجل الدردشة تبقى الصور المرسلة إلى النماذج المحلية على جهازك.",
          "إذا فُعّلت Memory، تقول الشركة إن نموذجًا تستضيفه Raycast يعالج دوريًا المحادثات الأخيرة من أي نموذج، ويمكن إيقاف Memory من الإعدادات.",
          "تقول الشركة إن Raycast يخزّن سجل دردشتك، مشفّرًا عند تفعيل Cloud Sync، ويحتفظ ببيانات وصفية أساسية مثل عدد الرموز المولَّدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مسؤوليتك: يستطيع Raycast ربط نماذج سحابية بالملفات ومحتوى الشاشة والإضافات التي تسمح بها. وبحسب سياسة الخصوصية لدى الشركة، تعالج Raycast Technologies Ltd. المطالبات والملفات المرفوعة لتقديم ميزات الذكاء الاصطناعي. تحقق من طريقة تعامل كل مزوّد تختاره مع بياناتك، وفكّر في بيانات الآخرين ضمن ما ترسله. وهذه ليست استشارة قانونية."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "الخطط والأسعار",
        "content": [
          "**بحسب صفحة الأسعار لدى الشركة، تكلّف الخطة Free صفرًا ولا تتضمن ذكاءً اصطناعيًا، وتتطلب ميزات الذكاء الاصطناعي، ومنها Local Models، خطة Pro مدفوعة بسعر 10 دولارات شهريًا أو 96 دولارًا سنويًا.** قُرئت الأسعار في 24 ديسمبر 2026 وهي بالدولار الأمريكي؛ ولا تذكر الصفحة رمز عملة ولا تفاصيل ضرائب."
        ],
        "columns": [
          "الخطة",
          "السعر (USD)",
          "تتضمن"
        ],
        "rows": [
          {
            "الخطة": "Free",
            "السعر (USD)": "0 دولار",
            "تتضمن": "ميزات المشغّل الأساسية؛ بلا ذكاء اصطناعي"
          },
          {
            "الخطة": "Pro",
            "السعر (USD)": "10 دولارات شهريًا أو 96 سنويًا",
            "تتضمن": "Raycast AI و500 رصيد ذكاء اصطناعي شهريًا"
          },
          {
            "الخطة": "Plus",
            "السعر (USD)": "20 دولارًا شهريًا أو 192 سنويًا",
            "تتضمن": "3,000 رصيد ونماذج من الفئة العليا"
          },
          {
            "الخطة": "Max",
            "السعر (USD)": "50 دولارًا شهريًا أو 480 سنويًا",
            "تتضمن": "7,500 رصيد ونماذج من الفئة العليا"
          },
          {
            "الخطة": "نماذج Ollama",
            "السعر (USD)": "تُحتسب منفصلة",
            "تتضمن": "تتطلب Pro؛ بلا استهلاك أرصدة"
          }
        ],
        "note": "تدرج الشركة أيضًا خطط الفرق وخطة Enterprise؛ ولا تغطيها هذه المراجعة. وتقول الشركة إنها لا تقدم خطة Pro بلا ذكاء اصطناعي، وإن للإملاء حصة لمرة واحدة قدرها 2,000 كلمة مجانية مع استخدام غير محدود في Pro. تأكد من الأسعار الحالية في صفحة الأسعار قبل الشراء."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac الذين يعملون بالفعل في Raycast** ويريدون أن تستخدم Quick AI وAI Chat وAI Commands نماذج Ollama على جهازهم، بحسب الشركة.",
          "**من يجمعون بين النماذج السحابية ونماذج Ollama** ويريدون محدّد نماذج واحدًا، مع تدفق بيانات يعتمد على النموذج المختار.",
          "**من يربطون الإضافات أو خوادم MCP بدردشة الذكاء الاصطناعي**، بحسب صفحات الشركة عن AI Extensions وMCP."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "حدود يحسن التحقق منها قبل الاشتراك",
        "items": [
          "**التكلفة.** تتطلب Local Models اشتراك Pro، فلا تناسب من يريد ذكاءً اصطناعيًا محليًا بلا أي اشتراك.",
          "**المنصات.** يذكر الدليل Local Models لنظامي Mac وWindows، ولا يذكر iPhone.",
          "**الأجزاء السحابية.** بحسب الشركة، لا يعمل Quick Fix والإملاء وEmoji Search وExtension AI API وتوليد الصور على نموذج Ollama لديك.",
          "**الشيفرة.** التطبيق مغلق المصدر، فلا يمكن فحص شيفرته."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast مقابل البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Raycast",
            "المنصات": "Mac وWindows وiPhone",
            "السعر / الترخيص": "Free؛ Pro بـ 10 دولارات شهريًا / مغلق",
            "الفرق الرئيسي": "مشغّل؛ نماذج Ollama في Pro ونماذج سحابية وأدوات"
          },
          {
            "التطبيق": "[Everywhere](/ar/power-local-llm/everywhere-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "مساعد مفتوح المصدر يقرأ نافذتك النشطة عند الطلب"
          },
          {
            "التطبيق": "[BoltAI](/ar/power-local-llm/boltai-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "Freemium / مغلق",
            "الفرق الرئيسي": "عميل ذكاء اصطناعي أصلي لـ Mac يدعم Ollama"
          },
          {
            "التطبيق": "[Jarvis](/ar/power-local-llm/jarvis-mac-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / مفتوح المصدر",
            "الفرق الرئيسي": "مساعد صوتي لنظام macOS يعمل دون اتصال أولًا"
          }
        ],
        "note": "Raycast مشغّل تطبيقات أولًا وعميل ذكاء اصطناعي ثانيًا، لذا فهذه التطبيقات جيران وليست بدائل مباشرة. تأكد من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل Raycast نماذج ذكاء اصطناعي على جهازي؟",
            "a": "بحسب الشركة المطوّرة، يستطيع ذلك: ففي خطة Pro تعمل النماذج المثبّتة عبر Ollama في Quick AI وAI Chat وAI Commands، ويشغّل Raycast خادم Ollama عندما تستخدم أحدها. أما نماذج Raycast AI والإملاء وبعض الأدوات فتعمل في السحابة."
          },
          {
            "q": "هل تعمل النماذج المحلية في Raycast على Windows؟",
            "a": "نعم، بحسب دليل الشركة الذي يصف Local Models بأنها ميزة Pro لنظامي Mac وWindows. ولا يذكر iPhone."
          },
          {
            "q": "هل تغادر المحادثات مع نماذج Ollama جهازي؟",
            "a": "تقول الشركة إن الطلبات تذهب إلى خادم Ollama على جهازك أو إلى مضيف Ollama بعيد تضبطه، وإن المطالبات والردود لا تُرسل إلى Raycast ولا إلى أي طرف ثالث. وتذكر استثناءات: تُرفع الصور افتراضيًا ما لم يكن Cloud Sync متوقفًا، وتستخدم Memory نموذجًا تستضيفه Raycast، وتستخدم بعض الأدوات Raycast AI."
          },
          {
            "q": "هل يحتاج Raycast إلى اشتراك للنماذج المحلية؟",
            "a": "نعم، بحسب دليل الشركة الذي يصف Local Models بأنها ميزة في Raycast Pro. وتدرج صفحة الأسعار Pro بـ 10 دولارات شهريًا أو 96 دولارًا سنويًا وتقول إنه لا توجد خطة Pro بلا ذكاء اصطناعي."
          },
          {
            "q": "هل تستهلك النماذج المحلية أرصدة الذكاء الاصطناعي؟",
            "a": "تقول الشركة لا: فالأرصدة تنطبق فقط على الاستدلال الذي يقدمه Raycast AI، وتُخفى إجماليات استخدام الدردشة للنماذج المحلية لأنها لا تستهلك أرصدة. أما الأدوات على الخادم مثل توليد الصور فتواصل استخدام نموذج Raycast AI وتُحتسب من الأرصدة."
          },
          {
            "q": "هل يُعالَج الإملاء على جهازي؟",
            "a": "لا، بحسب الشركة: يحوّل ElevenLabs الصوت إلى نص بسياسة عدم الاحتفاظ بالبيانات، وتُحفظ النصوص على جهازك. وهناك حصة لمرة واحدة قدرها 2,000 كلمة مجانية واستخدام غير محدود في Pro."
          },
          {
            "q": "هل يدعم Raycast بروتوكول MCP؟",
            "a": "تقول الشركة نعم: يستطيع Raycast ربط خوادم MCP، ومنها خوادم Stdio التي تعمل محليًا، ويمكنه على Mac وWindows أن يعمل كخادم MCP يستمع على حاسوبك فقط. وبحسب الدليل كلاهما من ميزات Pro."
          },
          {
            "q": "هل Raycast ذكاء اصطناعي محلي؟",
            "a": "Raycast ليس نموذج ذكاء اصطناعي. وبحسب الشركة تستطيع ميزاته الذكية في خطة Pro استخدام نماذج Ollama على جهازك، بينما تستخدم نماذج Raycast AI وبعض الأدوات السحابة. ولهذا تصنّفه PromptQuorum هجينًا."
          },
          {
            "q": "هل Raycast مفتوح المصدر؟",
            "a": "التطبيق مغلق المصدر. وتنشر الشركة إضافاتها في مستودع مفتوح يعرضه GitHub برخصة MIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Raycast مستخدمي Mac الذين يعملون بالفعل في المشغّل ويريدون أن تستخدم دردشته الذكية وأوامره الذكية نماذج Ollama على جهازهم، والتي تبقى بحسب الشركة على ذلك الجهاز ولا تستهلك أرصدة. ويُستثنى من ذلك Memory: فعند تفعيلها يعالج نموذج تستضيفه Raycast المحادثات الأخيرة.",
          "أمور تستحق الموازنة: تتطلب Local Models اشتراك Pro، والتطبيق مغلق المصدر، ويستخدم الإملاء وQuick Fix وبعض الأدوات السحابة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — الميزات المدعومة والإعداد والأرصدة والحدود.",
          "[نظرة عامة على الذكاء الاصطناعي](https://manual.raycast.com/ai) — قائمة ميزات الذكاء الاصطناعي.",
          "[خصوصية الذكاء الاصطناعي وأمانه](https://manual.raycast.com/ai/raycast-ai-privacy-security) — المزوّدون والاحتفاظ بالبيانات والنماذج المحلية وMemory والإملاء.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers) و[AI Credits](https://manual.raycast.com/ai/ai-credits) و[MCP](https://manual.raycast.com/ai/model-context-protocol) و[Dictation](https://manual.raycast.com/ai/dictation) — صفحات دليل الشركة.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai) و[AI Chat](https://manual.raycast.com/ai/ai-chat) و[AI Commands](https://manual.raycast.com/ai/ai-commands) — طريقة استخدام كل ميزة، ومنها Quick Fix.",
          "[Local Models، النسخة النصية](https://manual.raycast.com/ai/local-models.md) — المنصات والأسئلة الشائعة واستكشاف الأخطاء.",
          "[الأسعار](https://www.raycast.com/pricing) — الخطط والأسعار.",
          "[ملاحظات إصدار Mac](https://www.raycast.com/changelog/macos) — الإصدار 2.18 بتاريخ 18 ديسمبر 2026.",
          "صفحتا [Windows](https://www.raycast.com/windows) و[iPhone](https://www.raycast.com/ios) — المنصات والإصدارات.",
          "[سياسة الخصوصية](https://www.raycast.com/privacy) و[شروط الخدمة](https://www.raycast.com/terms-of-service) — الجهة المشغّلة ومعالجة مدخلات الذكاء الاصطناعي والقانون الواجب التطبيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي يستخدمها Raycast للنماذج المحلية.",
          "[مراجعة Everywhere](/ar/power-local-llm/everywhere-review) — مساعد مكتبي مفتوح المصدر يدعم Ollama.",
          "[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — عميل ذكاء اصطناعي أصلي لنظام Mac.",
          "[وكلاء الذكاء الاصطناعي المحلي مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-zh.webp",
    "title": "Raycast 评测：在 Mac 和 Windows 启动器里离线使用 Ollama 模型",
    "seoTitle": "Raycast 评测：启动器里离线用 Ollama",
    "intro": "Raycast 是适用于 Mac 和 Windows 的启动器。据开发者介绍，它的 AI 功能可以在不联网的情况下使用你设备上的 Ollama 模型。本评测依据开发者的公开页面，介绍设置步骤、硬件、日常用法以及哪些内容仍会上云。",
    "metaDescription": "Raycast 评测：据开发者介绍，Pro 方案可在 Quick AI、AI Chat 和 AI Commands 中离线使用 Ollama 模型。含设置、价格、数据流向与替代工具。",
    "twitterDescription": "Raycast 评测：据开发者介绍，Pro 方案可直接从启动器离线运行 Ollama 模型，且不消耗 AI 额度。设置、价格与限制。",
    "audience": "已经在使用或正在考虑 Raycast 的 Mac 用户，想在付费前了解哪些 AI 功能可以使用自己设备上的 Ollama 模型、哪些仍会走云端，以及各方案的价格。",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Raycast 评测",
    "targetKeywords": [
      "raycast 评测",
      "raycast ai 本地模型",
      "raycast ollama",
      "raycast ai 聊天 mac",
      "raycast pro 价格",
      "raycast ai 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**据开发者介绍，Raycast 让你在 Mac 和 Windows 启动器里离线使用 Ollama 模型：在 Pro 方案中，它们可用于 Quick AI、AI Chat 和 AI Commands，且不消耗 AI 额度。** 开发者称你的提示词发往本机的 Ollama；如果开启 Memory，Raycast 托管的模型也会处理近期聊天。2.18 版（2026 年 12 月 18 日）为闭源；Raycast AI 模型、听写和部分服务器端工具使用云端。",
    "quickAnswerTop": {
      "zh": {
        "question": "Raycast AI 能使用运行在我自己设备上的模型吗？",
        "answer": "据开发者介绍可以，这是 Mac 和 Windows 上的 Pro 功能：通过 Ollama 安装的模型可用于 Quick AI、AI Chat 和 AI Commands，无需联网，也不消耗 AI 额度。Raycast AI 自身的模型、听写和部分工具运行在云端。",
        "bullets": [
          "开发者称需要安装 Ollama 应用并订阅 Pro；你使用这类模型时，Raycast 会启动 Ollama 服务器。",
          "开发者称 Extension AI API 和表情搜索仍使用 Raycast AI，图像生成等工具使用 Raycast AI 模型，需要联网并计入额度。",
          "据开发者介绍，听写由 ElevenLabs 在零数据保留下处理。",
          "服务商如何处理你发送给云端模型的数据，需要你自行核实；这不是法律意见。"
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
        "label": "获取 Raycast",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Raycast 能做什么",
        "anchor": "what-is-raycast"
      },
      {
        "label": "使用要求",
        "anchor": "requirements"
      },
      {
        "label": "如何在 Raycast 中设置 Ollama 模型",
        "anchor": "setup"
      },
      {
        "label": "哪些 AI 功能使用 Ollama 模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据去向",
        "anchor": "privacy"
      },
      {
        "label": "方案与价格",
        "anchor": "pricing"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "订阅前应确认的限制",
        "anchor": "who-should-not-use"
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast 是适用于 Mac 和 Windows 的启动器，据开发者介绍，其 AI 功能既可使用通过 Ollama 安装在你自己设备上的模型，也可使用云端模型。"
          },
          {
            "type": "plain-terms",
            "text": "Local Models 是面向 Quick AI、AI Chat 和 AI Commands 的 Pro 功能；开发者称这些对话留在你的设备上，而 Raycast AI 的模型、听写和部分工具使用云端。例外是 Memory：开启后，Raycast 托管的模型会处理近期聊天。"
          }
        ],
        "items": [
          "混合：据开发者介绍，Ollama 模型运行在你的设备上，云端模型运行在服务商处；Local Models 需要 Pro 方案。",
          "维护：版本 2.18，据开发者的发布说明于 2026 年 12 月 18 日发布，因此没有停更警告。",
          "许可证：应用本身闭源；开发者把扩展发布在公开仓库，GitHub 显示该仓库为 MIT 许可证。",
          "费用：开发者列出 Pro 每月 $10 或每年 $96；Free 方案不含 AI，据开发者介绍，与 Ollama 模型的对话不消耗 AI 额度。",
          "云端部分：据开发者介绍，听写、Extension AI API、表情搜索以及图像生成等工具仍使用 Raycast AI 或 ElevenLabs。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、测试或审计 Raycast。关于隐私、数据保留和哪些内容留在你设备上的说法均来自开发者。你发送给云端模型的聊天、文件和屏幕内容会到达其服务商；对方如何处理需要你自行核实（非法律意见）。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Raycast",
        "content": [
          "**Raycast 可从开发者网站下载 Mac 版，另有 Windows 应用和 iPhone 应用；应用本身闭源。** 据开发者手册，使用本地模型还需另行安装 Ollama 应用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[raycast.com](https://www.raycast.com)"
          },
          {
            "项目": "发布说明（Mac）",
            "链接": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "项目": "Windows",
            "链接": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "项目": "iPhone（App Store）",
            "链接": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "项目": "方案与价格",
            "链接": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "项目": "下载 Ollama",
            "链接": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "项目": "Local Models 手册页",
            "链接": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "项目": "AI 隐私与安全",
            "链接": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "项目": "隐私政策",
            "链接": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "评测版本：2.18，开发者 Mac 发布说明中标注为 2026 年 12 月 18 日，是核查时的最新条目。Windows 页面列出 v2.18.1.0。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "Raycast"
        ],
        "rows": [
          {
            "项目": "版本",
            "Raycast": "2.18（Mac）"
          },
          {
            "项目": "最近更新",
            "Raycast": "2026 年 12 月 18 日（发布说明）"
          },
          {
            "项目": "许可证",
            "Raycast": "闭源（应用）"
          },
          {
            "项目": "平台",
            "Raycast": "Mac、Windows 10+、iPhone（开发者页面）"
          },
          {
            "项目": "处理方式",
            "Raycast": "据开发者介绍为混合（见数据去向）"
          },
          {
            "项目": "设备上的模型",
            "Raycast": "通过 Ollama，Pro 方案（开发者手册）"
          },
          {
            "项目": "价格",
            "Raycast": "Free 不含 AI；Pro 每月 $10（开发者页面）"
          },
          {
            "项目": "开发者",
            "Raycast": "Raycast Technologies Ltd.（英国，据服务条款）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Raycast 能做什么",
        "content": [
          "**据开发者介绍，Raycast 是整合生产力工具和扩展的启动器，其 AI 功能包括 Quick AI、AI Chat、AI Commands、AI Extensions、Dictation 和 Screen Awareness。** 开发者手册把它们列在 18 项 AI 功能中，并将 AI 部分标为 Pro 专属。",
          "本评测涵盖 AI 功能，以及其中哪些可以使用你自己设备上的模型。剪贴板历史、文本片段和窗口管理等传统启动器功能不在范围内。",
          "除 Raycast AI 的模型外，开发者手册还介绍了三种接入模型的方式：你自己的 Anthropic、Google、OpenAI 或 OpenRouter API 密钥、你配置的 OpenAI 兼容服务商，以及你的 Claude 或 ChatGPT 订阅。据手册，每一种都是 Pro 功能或对外部服务商的连接。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "使用要求",
        "content": [
          "**据开发者手册，Local Models 需要 Raycast Pro 方案和 Ollama 应用。**手册列明它适用于 Mac 和 Windows。"
        ],
        "columns": [
          "项目",
          "据开发者介绍"
        ],
        "rows": [
          {
            "项目": "Mac",
            "据开发者介绍": "macOS Tahoe，Apple Silicon（首页）"
          },
          {
            "项目": "Windows",
            "据开发者介绍": "Windows 10 21H2+ 和 Windows 11"
          },
          {
            "项目": "iPhone",
            "据开发者介绍": "App Store 应用，iOS 18 或更高"
          },
          {
            "项目": "本地模型",
            "据开发者介绍": "Pro 方案加 Ollama 应用"
          },
          {
            "项目": "模型所需硬件",
            "据开发者介绍": "取决于模型大小；未给出最低要求"
          }
        ],
        "note": "手册列明 Local Models 适用于 Mac 和 Windows。手册未规定最低硬件：性能取决于硬件和模型大小，手册称 `qwen3.8:latest` 在多数新款笔记本上运行良好。本地模型不显示速度或智能评分。"
      },
      "setup": {
        "id": "setup",
        "title": "如何在 Raycast 中设置 Ollama 模型",
        "content": [
          "**步骤顺序依据开发者的 Local Models 页面；需要在 Mac 或 Windows 上订阅 Raycast Pro。**"
        ],
        "numberedItems": [
          "从 raycast.com 下载 Raycast 并启用 Pro 方案。",
          "安装 Ollama 应用，或在 Settings、AI、Models & Providers、Local Models 中点击 Install Ollama app。",
          "在 Install Ollama Model 中输入模型名称，例如 `qwen3.8:latest`，然后点击 Install。",
          "如果用 `ollama pull` 下载的模型没有自动出现，请点击 Sync Models。",
          "在模型选择器的 Local 分组中选择模型。据开发者介绍，Raycast 会替你启动 Ollama 服务器。",
          "可选：要使用另一台设备上的 Ollama，请填写 Ollama Host 字段；该服务器须已在运行。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "哪些 AI 功能使用 Ollama 模型",
        "content": [
          "**据开发者的 Local Models 页面，通过 Ollama 安装的模型可用于 Quick AI、AI Chat 和 AI Commands；视觉模型接受图片附件，支持工具调用的模型可配合 AI Extensions，思考模型会显示推理过程。** 该页面把 Local Models 描述为 Raycast Pro 功能。"
        ],
        "columns": [
          "功能",
          "使用 Ollama 模型时（据开发者）"
        ],
        "rows": [
          {
            "功能": "Quick AI",
            "使用 Ollama 模型时（据开发者）": "可用本地模型"
          },
          {
            "功能": "AI Chat",
            "使用 Ollama 模型时（据开发者）": "可用本地模型"
          },
          {
            "功能": "AI Commands",
            "使用 Ollama 模型时（据开发者）": "可用本地模型"
          },
          {
            "功能": "AI Extensions",
            "使用 Ollama 模型时（据开发者）": "仅限支持工具调用的模型"
          },
          {
            "功能": "Extension AI API",
            "使用 Ollama 模型时（据开发者）": "仍使用 Raycast AI"
          },
          {
            "功能": "表情搜索",
            "使用 Ollama 模型时（据开发者）": "仍使用 Raycast AI"
          },
          {
            "功能": "图像生成工具",
            "使用 Ollama 模型时（据开发者）": "服务器端 Raycast AI 模型；需联网"
          }
        ],
        "items": [
          "**远程 Ollama。** 开发者称，Ollama Host 字段可指向另一台服务器，该服务器必须已在运行且可访问。",
          "**额度。** 开发者称，与本地模型的对话不消耗 AI 额度；图像生成等服务器端工具仍使用 Raycast AI 模型并计入额度。",
          "**其他工具。** 开发者记载了 Custom Providers（OpenAI 兼容端点，请求从你的设备直接发往该端点）以及支持在本地运行 Stdio 服务器的 MCP 客户端；两者都是 Pro 功能。",
          "**LM Studio 等其他服务器。** 据开发者介绍，任何提供 OpenAI 兼容 API 的本地服务器都可通过 Custom Providers 添加，模型在配置文件中描述；开发者还称，发给 Custom Providers 的图片仍会上传到 Raycast 服务器。"
        ],
        "note": "Ollama 本身是否属于本地 AI 是另一个问题，见 [Ollama 评测](/zh/power-local-llm/ollama-review)。"
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**据开发者介绍，本地模型和其他模型一样在模型选择器中选取，可在三处使用。**"
        ],
        "items": [
          "**Quick AI。** 在 Root Search 中输入问题并按 Tab，答案显示在同一窗口，还可继续追问。",
          "**AI Commands。** 在任意应用中选中文字，打开 Raycast 运行 Improve Writing 等命令，或自定义提示词，例如 `Summarize {selection} into three bullet points`。",
          "**AI Chat。** 带历史记录的聊天窗口；视觉模型可接收图片，支持工具调用的模型可配合 AI Extensions。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为 Quick Fix 会用本地模型。** 据开发者介绍，即使 AI Commands 使用本地模型，Quick Fix 也始终运行在 Raycast AI 上并消耗额度。",
          "**选择器里看不到模型。** 点击 Sync Models，并用 `ollama list` 确认 Ollama 能识别它。",
          "**提示未安装 Ollama。** 开发者建议先启动一次 Ollama 应用并点击 Sync Models，或填写 Ollama Host 字段。",
          "**回复缓慢或内存不足。** 换用更小的模型或版本；据开发者介绍，Raycast 把发给本地模型的上下文限制在 64k token。",
          "**在 Local Models 里找 LM Studio。** 该部分用于 Ollama；其他兼容 OpenAI 的服务器需通过 Custom Providers 添加。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据去向",
        "content": [
          "**据开发者介绍，发往本地模型的请求从 Raycast 发到你设备上的 Ollama 服务器，或你设置的远程 Ollama 主机，你的提示词和回复不会发送给 Raycast 或任何第三方；其余情况取决于你使用的模型或功能。**"
        ],
        "items": [
          "据开发者隐私页面，Raycast AI 的模型来自 OpenAI、Anthropic、Google Gemini、Mistral AI 等服务商；页面称 Raycast AI 提供的所有模型均为零数据保留，并列出个别服务商和模型的例外（保留 30 天），且你的数据不会用于训练模型。",
          "据开发者介绍，使用自己的 API 密钥时，发往 Anthropic、Google 和 OpenAI 的请求经 Raycast 的服务器处理，而发往 OpenRouter 和 Custom Providers 的请求从你的设备直接发给服务商。",
          "据开发者介绍，听写音频由 ElevenLabs 在零数据保留下转写，转写结果保存在你的设备上。",
          "开发者称图片默认上传到其服务器；关闭 Cloud Sync 或不同步聊天记录时，发送给本地模型的图片留在你的设备上。",
          "开发者称，开启 Memory 后，任何模型的近期聊天都会定期由 Raycast 托管的模型处理，Memory 可在设置中关闭。",
          "开发者称，Raycast 会保存你的聊天记录（开启 Cloud Sync 时加密），并保留生成的令牌数等基本元数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "你的责任：Raycast 可以把云端模型连接到你允许的文件、屏幕内容和扩展。据开发者的隐私政策，Raycast Technologies Ltd. 会处理提示词和上传的文件以提供 AI 功能。请核实你所选每个服务商如何处理你的数据，并考虑你发送内容中涉及的他人数据。这不是法律意见。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "方案与价格",
        "content": [
          "**据开发者的价格页面，Free 为 $0 且不含 AI，包括 Local Models 在内的 AI 功能需要每月 $10 或每年 $96 的付费 Pro 方案。** 价格于 2026 年 12 月 24 日读取，以美元显示；页面没有给出货币代码或税费细节。"
        ],
        "columns": [
          "方案",
          "价格（USD）",
          "包含"
        ],
        "rows": [
          {
            "方案": "Free",
            "价格（USD）": "$0",
            "包含": "基础启动器功能；无 AI"
          },
          {
            "方案": "Pro",
            "价格（USD）": "每月 $10 或每年 $96",
            "包含": "Raycast AI，每月 500 AI 额度"
          },
          {
            "方案": "Plus",
            "价格（USD）": "每月 $20 或每年 $192",
            "包含": "3,000 额度，顶级模型"
          },
          {
            "方案": "Max",
            "价格（USD）": "每月 $50 或每年 $480",
            "包含": "7,500 额度，顶级模型"
          },
          {
            "方案": "Ollama 模型",
            "价格（USD）": "另行计费",
            "包含": "需要 Pro；不消耗额度"
          }
        ],
        "note": "开发者还列出团队方案和 Enterprise 方案，此处不涉及。开发者称不提供不含 AI 的 Pro 方案，听写有一次性 2,000 词免费额度，Pro 不限量。购买前请在价格页面确认当前价格。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**已经在使用 Raycast 的 Mac 用户**，希望据开发者介绍让 Quick AI、AI Chat 或 AI Commands 使用自己设备上的 Ollama 模型。",
          "**混用云端模型和 Ollama 模型的人**，想要统一的模型选择器，数据流向取决于所选模型。",
          "**想把扩展或 MCP 服务器接入 AI 聊天的人**，依据开发者关于 AI Extensions 和 MCP 的页面。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "订阅前应确认的限制",
        "items": [
          "**费用。** Local Models 需要 Pro 订阅，不适合想在完全不订阅的情况下使用本地 AI 的人。",
          "**平台。** 手册列出 Local Models 适用于 Mac 和 Windows，未列出 iPhone。",
          "**云端部分。** 据开发者介绍，Quick Fix、听写、Emoji Search、Extension AI API 和图像生成不会使用你的 Ollama 模型。",
          "**代码。** 应用闭源，无法查看其代码。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast 与替代方案对比",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Raycast",
            "平台": "Mac、Windows、iPhone",
            "价格 / 许可证": "Free；Pro 每月 $10 / 闭源",
            "主要区别": "启动器；Pro 可用 Ollama 模型，另有云端模型和工具"
          },
          {
            "应用": "[Everywhere](/zh/power-local-llm/everywhere-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "开源助手，唤出时读取当前窗口"
          },
          {
            "应用": "[BoltAI](/zh/power-local-llm/boltai-review)",
            "平台": "macOS",
            "价格 / 许可证": "Freemium / 闭源",
            "主要区别": "支持 Ollama 的原生 Mac AI 客户端"
          },
          {
            "应用": "[Jarvis](/zh/power-local-llm/jarvis-mac-review)",
            "平台": "macOS",
            "价格 / 许可证": "免费 / 开源",
            "主要区别": "以离线优先为设计的 macOS 语音助手"
          }
        ],
        "note": "Raycast 首先是启动器，其次才是 AI 客户端，所以这些应用是相邻产品，而非直接替代。请在各应用自己的页面确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Raycast 会在我的设备上运行 AI 模型吗？",
            "a": "据开发者介绍可以：在 Pro 方案中，通过 Ollama 安装的模型可用于 Quick AI、AI Chat 和 AI Commands，你使用时 Raycast 会启动 Ollama 服务器。Raycast AI 的模型、听写和部分工具运行在云端。"
          },
          {
            "q": "Raycast 的本地模型能在 Windows 上使用吗？",
            "a": "可以。开发者手册把 Local Models 列为适用于 Mac 和 Windows 的 Pro 功能，未列出 iPhone。"
          },
          {
            "q": "与 Ollama 模型的对话会离开我的设备吗？",
            "a": "开发者称请求发往你设备上的 Ollama 服务器，或你配置的远程 Ollama 主机，提示词和回复不会发送给 Raycast 或任何第三方。它列出的例外包括：除非关闭 Cloud Sync，图片默认上传；Memory 使用 Raycast 托管的模型；部分工具使用 Raycast AI。"
          },
          {
            "q": "使用本地模型需要订阅 Raycast 吗？",
            "a": "需要，据开发者手册，它把 Local Models 称为 Raycast Pro 功能。价格页面列出 Pro 每月 $10 或每年 $96，并称没有不含 AI 的 Pro 方案。"
          },
          {
            "q": "本地模型会消耗 AI 额度吗？",
            "a": "开发者称不会：额度只适用于 Raycast AI 提供的推理，本地模型不消耗额度，因此聊天用量合计对它们隐藏。图像生成等服务器端工具仍使用 Raycast AI 模型并计入额度。"
          },
          {
            "q": "听写是在我的设备上处理的吗？",
            "a": "据开发者介绍不是：音频由 ElevenLabs 在零数据保留下转写，转写结果保存在你的设备上。有一次性 2,000 词免费额度，Pro 不限量。"
          },
          {
            "q": "Raycast 支持 MCP 吗？",
            "a": "开发者称支持：Raycast 可以连接 MCP 服务器，包括在本地运行的 Stdio 服务器，并且在 Mac 和 Windows 上可作为只在你电脑上监听的 MCP 服务器。据手册，两者都是 Pro 功能。"
          },
          {
            "q": "Raycast 是本地 AI 吗？",
            "a": "Raycast 不是 AI 模型。据开发者介绍，在 Pro 方案中其 AI 功能可以使用你设备上的 Ollama 模型，而 Raycast AI 的模型和部分工具使用云端。因此 PromptQuorum 将其归为混合。"
          },
          {
            "q": "Raycast 是开源的吗？",
            "a": "应用本身闭源。开发者把扩展发布在公开仓库，GitHub 显示为 MIT 许可证。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Raycast 适合已经在使用这个启动器、并希望其 AI 聊天和 AI 命令使用自己设备上 Ollama 模型的 Mac 用户；据开发者介绍，这些对话留在该设备上，也不消耗额度。例外是 Memory：开启后，Raycast 托管的模型会处理近期聊天。",
          "需要权衡：Local Models 需要 Pro 订阅，应用闭源，听写、Quick Fix 和部分工具使用云端。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — 支持的功能、设置、额度和限制。",
          "[AI 概览](https://manual.raycast.com/ai) — AI 功能列表。",
          "[AI 隐私与安全](https://manual.raycast.com/ai/raycast-ai-privacy-security) — 服务商、数据保留、本地模型、Memory、听写。",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers)、[AI Credits](https://manual.raycast.com/ai/ai-credits)、[MCP](https://manual.raycast.com/ai/model-context-protocol) 和 [Dictation](https://manual.raycast.com/ai/dictation) — 开发者手册页面。",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai)、[AI Chat](https://manual.raycast.com/ai/ai-chat) 和 [AI Commands](https://manual.raycast.com/ai/ai-commands) — 各功能的用法，含 Quick Fix。",
          "[Local Models 文本版](https://manual.raycast.com/ai/local-models.md) — 平台、常见问题与故障排查。",
          "[价格](https://www.raycast.com/pricing) — 方案与价格。",
          "[Mac 发布说明](https://www.raycast.com/changelog/macos) — 2026 年 12 月 18 日的 2.18 版。",
          "[Windows](https://www.raycast.com/windows) 和 [iPhone](https://www.raycast.com/ios) 页面 — 平台与版本。",
          "[隐私政策](https://www.raycast.com/privacy) 和 [服务条款](https://www.raycast.com/terms-of-service) — 运营方、AI 输入的处理、适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Raycast 用于本地模型的运行环境。",
          "[Everywhere 评测](/zh/power-local-llm/everywhere-review) — 支持 Ollama 的开源桌面助手。",
          "[BoltAI 评测](/zh/power-local-llm/boltai-review) — 原生 Mac AI 客户端。",
          "[使用 MCP 的本地 AI 智能体](/zh/power-local-llm/local-ai-agents-with-mcp)",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/raycast-review-hero-ko.webp",
    "title": "Raycast 리뷰: Mac·Windows 런처에서 오프라인으로 쓰는 Ollama 모델",
    "seoTitle": "Raycast 리뷰: Mac·Windows에서 오프라인 Ollama",
    "intro": "Raycast는 Mac과 Windows용 런처입니다. 개발사에 따르면 AI 기능에서 인터넷 연결 없이 내 기기의 Ollama 모델을 사용할 수 있습니다. 이 리뷰는 개발사의 공개 페이지를 바탕으로 설정, 하드웨어, 일상 사용법, 클라우드로 가는 부분을 설명합니다.",
    "metaDescription": "Raycast 리뷰: 개발사에 따르면 Pro 요금제는 Quick AI와 AI Chat에서 Ollama 모델을 오프라인으로 실행합니다. 설정, 가격, 데이터 흐름.",
    "twitterDescription": "Raycast 리뷰: 개발사에 따르면 런처에서 바로 Ollama 모델을 오프라인으로 실행하며(Pro) AI 크레딧을 쓰지 않습니다. 설정, 가격, 제한.",
    "audience": "이미 Raycast를 쓰고 있거나 검토 중인 Mac 사용자로, 결제 전에 어떤 AI 기능이 내 기기의 Ollama 모델을 쓸 수 있는지, 무엇이 여전히 클라우드로 가는지, 요금제 가격이 얼마인지 알고 싶은 분.",
    "readTime": "9분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Raycast 리뷰",
    "targetKeywords": [
      "raycast 리뷰",
      "raycast ai 로컬 모델",
      "raycast ollama",
      "raycast ai 채팅 mac",
      "raycast pro 가격",
      "raycast ai 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac"
    ],
    "leadAnswerBlock": "**개발사에 따르면 Raycast는 Mac과 Windows 런처에서 Ollama 모델을 오프라인으로 사용할 수 있게 해줍니다. Pro 요금제에서 Quick AI, AI Chat, AI Commands에 쓸 수 있으며 AI 크레딧을 소모하지 않습니다.** 개발사에 따르면 프롬프트는 내 기기의 Ollama로 전송되며, Memory를 켜면 Raycast가 호스팅하는 모델도 최근 채팅을 처리합니다. 2.18 버전(2026년 12월 18일)은 비공개 소스이며, Raycast AI 모델, 받아쓰기, 일부 서버 도구는 클라우드를 사용합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Raycast AI는 내 기기에서 실행되는 모델을 쓸 수 있습니까?",
        "answer": "개발사에 따르면 가능합니다. Mac과 Windows의 Pro 기능으로, Ollama로 설치한 모델이 Quick AI, AI Chat, AI Commands에서 작동하며 인터넷 연결 없이 쓸 수 있고 AI 크레딧도 소모하지 않습니다. Raycast AI 모델 자체, 받아쓰기, 일부 도구는 클라우드에서 실행됩니다.",
        "bullets": [
          "개발사는 Ollama 앱과 Pro 요금제가 필요하며, 이런 모델을 쓸 때 Raycast가 Ollama 서버를 시작한다고 밝힙니다.",
          "개발사는 Extension AI API와 이모지 검색이 계속 Raycast AI를 사용하고, 이미지 생성 같은 도구는 Raycast AI 모델을 사용하며 인터넷이 필요하고 크레딧에 포함된다고 밝힙니다.",
          "개발사에 따르면 받아쓰기는 ElevenLabs가 데이터 무보관(zero data retention) 조건으로 처리합니다.",
          "클라우드 모델에 보낸 데이터를 제공업체가 어떻게 다루는지는 직접 확인해야 합니다. 이는 법률 자문이 아닙니다."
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
        "label": "Raycast 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Raycast가 하는 일",
        "anchor": "what-is-raycast"
      },
      {
        "label": "필요한 것",
        "anchor": "requirements"
      },
      {
        "label": "Raycast에서 Ollama 모델 설정하기",
        "anchor": "setup"
      },
      {
        "label": "Ollama 모델을 쓰는 AI 기능",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터가 가는 곳",
        "anchor": "privacy"
      },
      {
        "label": "요금제와 가격",
        "anchor": "pricing"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "구독 전에 확인할 제한 사항",
        "anchor": "who-should-not-use"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Raycast는 Mac과 Windows용 런처이며, 개발사에 따르면 AI 기능은 Ollama로 내 기기에 설치한 모델과 클라우드 모델을 모두 사용할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Local Models는 Quick AI, AI Chat, AI Commands용 Pro 기능이며, 개발사는 이런 대화가 내 기기에 남는다고 밝힙니다. Raycast AI 모델, 받아쓰기, 일부 도구는 클라우드를 사용합니다. 다만 Memory를 켜면 Raycast가 호스팅하는 모델이 최근 채팅을 처리합니다."
          }
        ],
        "items": [
          "하이브리드: 개발사에 따르면 Ollama 모델은 내 기기에서, 클라우드 모델은 제공업체에서 실행됩니다. Local Models에는 Pro 요금제가 필요합니다.",
          "유지 관리: 버전 2.18은 개발사 릴리스 노트에 따르면 2026년 12월 18일에 출시되었으므로 업데이트 중단 경고는 없습니다.",
          "라이선스: 앱은 비공개 소스입니다. 개발사는 확장 기능을 공개 저장소에 올리며 GitHub는 이를 MIT 라이선스로 표시합니다.",
          "비용: 개발사는 Pro를 월 10달러 또는 연 96달러로 표기합니다. Free 요금제에는 AI가 없으며, 개발사에 따르면 Ollama 모델과의 대화는 AI 크레딧을 쓰지 않습니다.",
          "클라우드 부분: 개발사에 따르면 받아쓰기, Extension AI API, 이모지 검색, 이미지 생성 같은 도구는 계속 Raycast AI 또는 ElevenLabs를 사용합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Raycast를 설치, 테스트, 감사하지 않았습니다. 개인정보, 데이터 보관, 기기에 남는 범위에 관한 설명은 개발사의 것입니다. 클라우드 모델에 보내는 채팅, 파일, 화면 내용은 해당 제공업체에 전달되며, 그 처리 방식은 직접 확인해야 합니다(법률 자문이 아닙니다)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Raycast 받기",
        "content": [
          "**Raycast는 개발사 웹사이트에서 Mac용으로 내려받을 수 있고, Windows 앱과 iPhone 앱도 있습니다. 앱은 비공개 소스입니다.** 로컬 모델을 쓰려면 개발사 매뉴얼에 따라 Ollama 앱도 따로 설치합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[raycast.com](https://www.raycast.com)"
          },
          {
            "항목": "릴리스 노트(Mac)",
            "링크": "[raycast.com/changelog/macos](https://www.raycast.com/changelog/macos)"
          },
          {
            "항목": "Windows",
            "링크": "[raycast.com/windows](https://www.raycast.com/windows)"
          },
          {
            "항목": "iPhone(App Store)",
            "링크": "[App Store](https://apps.apple.com/app/id6503428327)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[raycast.com/pricing](https://www.raycast.com/pricing)"
          },
          {
            "항목": "Ollama 내려받기",
            "링크": "[ollama.com/download](https://ollama.com/download)"
          },
          {
            "항목": "Local Models 매뉴얼 페이지",
            "링크": "[manual.raycast.com](https://manual.raycast.com/ai/local-models)"
          },
          {
            "항목": "AI 개인정보 및 보안",
            "링크": "[manual.raycast.com](https://manual.raycast.com/ai/raycast-ai-privacy-security)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[raycast.com/privacy](https://www.raycast.com/privacy)"
          }
        ],
        "note": "확인한 버전: 2.18. 개발사의 Mac 릴리스 노트에 2026년 12월 18일로 표기된, 확인 시점의 최신 항목입니다. Windows 페이지에는 v2.18.1.0이 표시됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Raycast"
        ],
        "rows": [
          {
            "항목": "버전",
            "Raycast": "2.18(Mac)"
          },
          {
            "항목": "마지막 업데이트",
            "Raycast": "2026년 12월 18일(릴리스 노트)"
          },
          {
            "항목": "라이선스",
            "Raycast": "비공개 소스(앱)"
          },
          {
            "항목": "플랫폼",
            "Raycast": "Mac, Windows 10 이상, iPhone(개발사 페이지)"
          },
          {
            "항목": "처리 방식",
            "Raycast": "개발사에 따르면 하이브리드(데이터가 가는 곳 참조)"
          },
          {
            "항목": "내 기기의 모델",
            "Raycast": "Ollama 경유, Pro 요금제(개발사 매뉴얼)"
          },
          {
            "항목": "가격",
            "Raycast": "Free는 AI 없음, Pro 월 10달러(개발사 페이지)"
          },
          {
            "항목": "개발사",
            "Raycast": "Raycast Technologies Ltd.(영국, 약관 기준)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-raycast",
        "title": "Raycast가 하는 일",
        "content": [
          "**개발사에 따르면 Raycast는 생산성 도구와 확장 기능을 한데 모은 런처이며, AI 기능에는 Quick AI, AI Chat, AI Commands, AI Extensions, Dictation, Screen Awareness가 있습니다.** 개발사 매뉴얼은 이를 18개 AI 기능 중에 나열하고 AI 섹션을 Pro 전용으로 표시합니다.",
          "이 리뷰는 AI 기능과, 그중 내 기기의 모델을 쓸 수 있는 기능을 다룹니다. 클립보드 기록, 스니펫, 창 관리 같은 기존 런처 기능은 범위에 포함하지 않습니다.",
          "Raycast AI 모델 외에도 개발사 매뉴얼은 모델을 연결하는 세 가지 방법을 설명합니다. Anthropic, Google, OpenAI, OpenRouter의 내 API 키, 직접 설정하는 OpenAI 호환 제공업체, Claude 또는 ChatGPT 구독입니다. 매뉴얼에 따르면 각각 Pro 기능이거나 외부 제공업체와의 연결입니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 것",
        "content": [
          "**개발사 매뉴얼에 따르면 Local Models에는 Raycast Pro 요금제와 Ollama 앱이 필요합니다.** 매뉴얼은 Mac과 Windows용으로 안내합니다."
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "Mac",
            "개발사 설명": "macOS Tahoe, Apple Silicon(홈페이지)"
          },
          {
            "항목": "Windows",
            "개발사 설명": "Windows 10 21H2 이상 및 Windows 11"
          },
          {
            "항목": "iPhone",
            "개발사 설명": "App Store 앱, iOS 18 이상"
          },
          {
            "항목": "로컬 모델",
            "개발사 설명": "Pro 요금제와 Ollama 앱"
          },
          {
            "항목": "모델용 하드웨어",
            "개발사 설명": "모델 크기에 따라 다름, 최소 사양 미표기"
          }
        ],
        "note": "매뉴얼은 Local Models를 Mac과 Windows용으로 안내합니다. 최소 하드웨어는 명시하지 않습니다. 성능은 하드웨어와 모델 크기에 달려 있으며, 매뉴얼은 `qwen3.8:latest`가 대부분의 최신 노트북에서 잘 실행된다고 설명합니다. 로컬 모델에는 속도나 지능 점수가 표시되지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Raycast에서 Ollama 모델 설정하기",
        "content": [
          "**순서는 개발사의 Local Models 페이지를 따릅니다. Mac 또는 Windows에서 Raycast Pro 요금제가 필요합니다.**"
        ],
        "numberedItems": [
          "raycast.com에서 Raycast를 내려받고 Pro 요금제를 활성화합니다.",
          "Ollama 앱을 설치하거나 Settings, AI, Models & Providers, Local Models에서 Install Ollama app을 클릭합니다.",
          "Install Ollama Model에 모델 이름(예: `qwen3.8:latest`)을 입력하고 Install을 클릭합니다.",
          "`ollama pull`로 받은 모델이 자동으로 보이지 않으면 Sync Models를 클릭합니다.",
          "모델 선택기의 Local 항목에서 모델을 고릅니다. 개발사에 따르면 Ollama 서버는 Raycast가 시작합니다.",
          "선택: 다른 기기의 Ollama를 쓰려면 Ollama Host 필드를 설정합니다. 해당 서버는 이미 실행 중이어야 합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Ollama 모델을 쓰는 AI 기능",
        "content": [
          "**개발사의 Local Models 페이지에 따르면 Ollama로 설치한 모델은 Quick AI, AI Chat, AI Commands에서 작동하며, 비전 모델은 이미지 첨부를 받고, 도구 사용 모델은 AI Extensions와 함께 작동하고, 추론 모델은 추론 과정을 보여 줍니다.** 이 페이지는 Local Models를 Raycast Pro 기능으로 설명합니다."
        ],
        "columns": [
          "기능",
          "Ollama 모델 사용 시(개발사 설명)"
        ],
        "rows": [
          {
            "기능": "Quick AI",
            "Ollama 모델 사용 시(개발사 설명)": "로컬 모델로 작동"
          },
          {
            "기능": "AI Chat",
            "Ollama 모델 사용 시(개발사 설명)": "로컬 모델로 작동"
          },
          {
            "기능": "AI Commands",
            "Ollama 모델 사용 시(개발사 설명)": "로컬 모델로 작동"
          },
          {
            "기능": "AI Extensions",
            "Ollama 모델 사용 시(개발사 설명)": "도구 사용 모델만 가능"
          },
          {
            "기능": "Extension AI API",
            "Ollama 모델 사용 시(개발사 설명)": "계속 Raycast AI 사용"
          },
          {
            "기능": "이모지 검색",
            "Ollama 모델 사용 시(개발사 설명)": "계속 Raycast AI 사용"
          },
          {
            "기능": "이미지 생성 도구",
            "Ollama 모델 사용 시(개발사 설명)": "서버 측 Raycast AI 모델, 인터넷 필요"
          }
        ],
        "items": [
          "**원격 Ollama.** 개발사는 Ollama Host 필드로 다른 서버를 지정할 수 있으며, 그 서버는 이미 실행 중이고 접근 가능해야 한다고 밝힙니다.",
          "**크레딧.** 개발사는 로컬 모델과의 대화는 AI 크레딧을 쓰지 않으며, 이미지 생성 같은 서버 측 도구는 계속 Raycast AI 모델을 사용하고 크레딧에 포함된다고 밝힙니다.",
          "**기타 도구.** 개발사는 Custom Providers(OpenAI 호환 엔드포인트, 요청은 내 기기에서 엔드포인트로 직접 전송)와 로컬에서 실행되는 Stdio 서버를 지원하는 MCP 클라이언트를 문서화하며, 둘 다 Pro 기능입니다.",
          "**LM Studio 등 다른 서버.** 개발사에 따르면 OpenAI 호환 API를 가진 로컬 서버는 Custom Providers로 추가할 수 있고 모델은 설정 파일에 기술합니다. Custom Providers로 보낸 이미지는 여전히 Raycast 서버에 업로드된다고도 설명합니다."
        ],
        "note": "Ollama 자체가 로컬 AI인지는 별개의 문제이며 [Ollama 리뷰](/ko/power-local-llm/ollama-review)에서 다룹니다."
      },
      "usage": {
        "id": "usage",
        "title": "사용 예시",
        "content": [
          "**개발사에 따르면 로컬 모델은 다른 모델처럼 모델 선택기에서 고른 뒤 세 곳에서 사용합니다.**"
        ],
        "items": [
          "**Quick AI.** Root Search에 질문을 입력하고 Tab을 누르면 같은 창에 답이 나오고 이어서 질문할 수 있습니다.",
          "**AI Commands.** 아무 앱에서 텍스트를 선택하고 Raycast에서 Improve Writing 같은 명령이나 `Summarize {selection} into three bullet points` 같은 직접 만든 프롬프트를 실행합니다.",
          "**AI Chat.** 기록이 남는 채팅 창입니다. 비전 모델은 이미지를 받고, 도구 사용 모델은 AI Extensions와 함께 작동합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Quick Fix가 로컬 모델을 쓴다고 생각하기.** 개발사에 따르면 AI Commands가 로컬 모델을 써도 Quick Fix는 항상 Raycast AI에서 실행되며 크레딧을 씁니다.",
          "**선택기에 모델이 없음.** Sync Models를 클릭하고 `ollama list`로 Ollama가 인식하는지 확인합니다.",
          "**Ollama가 설치되지 않은 것으로 표시됨.** 개발사는 Ollama 앱을 한 번 실행한 뒤 Sync Models를 클릭하거나 Ollama Host 필드를 설정하라고 안내합니다.",
          "**응답이 느리거나 메모리가 부족함.** 더 작은 모델이나 변형으로 바꿉니다. 개발사에 따르면 Raycast는 로컬 모델에 보내는 컨텍스트를 64k 토큰으로 제한합니다.",
          "**Local Models에서 LM Studio 찾기.** 이 항목은 Ollama용이며, 다른 OpenAI 호환 서버는 Custom Providers로 추가합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터가 가는 곳",
        "content": [
          "**개발사에 따르면 로컬 모델로 가는 요청은 Raycast에서 내 기기의 Ollama 서버 또는 내가 설정한 원격 Ollama 호스트로 가며, 프롬프트와 응답은 Raycast나 제3자에게 전송되지 않습니다. 그 밖의 경우는 사용하는 모델이나 기능에 따라 달라집니다.**"
        ],
        "items": [
          "개발사 개인정보 페이지에 따르면 Raycast AI 모델은 OpenAI, Anthropic, Google Gemini, Mistral AI 등의 제공업체에서 오며, Raycast AI가 제공하는 모든 모델은 데이터 무보관이고(일부 제공업체와 모델은 30일 보관이라는 예외가 표기됨), 데이터는 모델 학습에 사용되지 않는다고 합니다.",
          "개발사는 내 API 키를 쓰는 경우 Anthropic, Google, OpenAI 요청은 Raycast 서버를 거쳐 처리되고, OpenRouter와 Custom Providers 요청은 내 기기에서 제공업체로 직접 간다고 밝힙니다.",
          "개발사에 따르면 받아쓰기 음성은 ElevenLabs가 데이터 무보관 조건으로 텍스트로 변환하며, 변환 결과는 내 기기에 저장됩니다.",
          "개발사는 이미지가 기본적으로 자체 서버에 업로드되며, Cloud Sync를 끄거나 채팅 기록을 동기화하지 않으면 로컬 모델로 보내는 이미지는 내 기기에 남는다고 밝힙니다.",
          "개발사는 Memory를 켜면 어떤 모델이든 최근 채팅이 Raycast가 호스팅하는 모델로 주기적으로 처리되며, Memory는 설정에서 끌 수 있다고 밝힙니다.",
          "개발사는 Raycast가 채팅 기록을 저장하고(Cloud Sync를 켜면 암호화), 생성 토큰 수 같은 기본 메타데이터를 보관한다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사용자의 책임: Raycast는 허용한 파일, 화면 내용, 확장 기능에 클라우드 모델을 연결할 수 있습니다. 개발사의 개인정보 처리방침에 따르면 Raycast Technologies Ltd.는 AI 기능을 제공하기 위해 프롬프트와 업로드된 파일을 처리합니다. 선택한 각 제공업체가 데이터를 어떻게 다루는지 확인하고, 보내는 내용에 포함된 다른 사람의 데이터도 고려하십시오. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "요금제와 가격",
        "content": [
          "**개발사의 가격 페이지에 따르면 Free는 0달러이며 AI가 없고, Local Models를 포함한 AI 기능에는 월 10달러 또는 연 96달러의 유료 Pro 요금제가 필요합니다.** 가격은 2026년 12월 24일에 확인했으며 미국 달러로 표시됩니다. 페이지에는 통화 코드나 세금 정보가 없습니다."
        ],
        "columns": [
          "요금제",
          "가격(USD)",
          "포함 내용"
        ],
        "rows": [
          {
            "요금제": "Free",
            "가격(USD)": "0달러",
            "포함 내용": "런처 기본 기능, AI 없음"
          },
          {
            "요금제": "Pro",
            "가격(USD)": "월 10달러 또는 연 96달러",
            "포함 내용": "Raycast AI, 월 500 AI 크레딧"
          },
          {
            "요금제": "Plus",
            "가격(USD)": "월 20달러 또는 연 192달러",
            "포함 내용": "3,000 크레딧, 최상위 모델"
          },
          {
            "요금제": "Max",
            "가격(USD)": "월 50달러 또는 연 480달러",
            "포함 내용": "7,500 크레딧, 최상위 모델"
          },
          {
            "요금제": "Ollama 모델",
            "가격(USD)": "별도",
            "포함 내용": "Pro 필요, 크레딧 소모 없음"
          }
        ],
        "note": "개발사는 팀 요금제와 Enterprise 요금제도 표기하지만 여기서는 다루지 않습니다. 개발사는 AI 없는 Pro 요금제는 없으며, 받아쓰기에는 1회성 2,000단어 무료 한도가 있고 Pro에서는 무제한이라고 밝힙니다. 구매 전에 가격 페이지에서 최신 가격을 확인하십시오."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**이미 Raycast에서 작업하는 Mac 사용자**로, 개발사에 따르면 Quick AI, AI Chat, AI Commands가 내 기기의 Ollama 모델을 쓰기를 원하는 분.",
          "**클라우드 모델과 Ollama 모델을 섞어 쓰는 분**으로, 하나의 모델 선택기를 원하는 분. 데이터 흐름은 선택한 모델에 따라 달라집니다.",
          "**확장 기능이나 MCP 서버를 AI 채팅에 연결하려는 분**. 개발사의 AI Extensions 및 MCP 페이지를 따릅니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "구독 전에 확인할 제한 사항",
        "items": [
          "**비용.** Local Models에는 Pro 구독이 필요하므로 구독 없이 로컬 AI를 쓰려는 분에게는 맞지 않습니다.",
          "**플랫폼.** 매뉴얼은 Local Models를 Mac과 Windows용으로 안내하며 iPhone은 언급하지 않습니다.",
          "**클라우드 부분.** 개발사에 따르면 Quick Fix, 받아쓰기, Emoji Search, Extension AI API, 이미지 생성은 내 Ollama 모델로 실행되지 않습니다.",
          "**코드.** 앱이 비공개 소스이므로 코드를 살펴볼 수 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Raycast와 대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Raycast",
            "플랫폼": "Mac, Windows, iPhone",
            "가격 / 라이선스": "Free, Pro 월 10달러 / 비공개",
            "주요 차이": "런처, Pro에서 Ollama 모델, 클라우드 모델과 도구"
          },
          {
            "앱": "[Everywhere](/ko/power-local-llm/everywhere-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "호출하면 활성 창을 읽는 오픈소스 어시스턴트"
          },
          {
            "앱": "[BoltAI](/ko/power-local-llm/boltai-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "주요 차이": "Ollama를 지원하는 네이티브 Mac AI 클라이언트"
          },
          {
            "앱": "[Jarvis](/ko/power-local-llm/jarvis-mac-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / 오픈소스",
            "주요 차이": "오프라인 우선 macOS 음성 어시스턴트"
          }
        ],
        "note": "Raycast는 런처가 먼저이고 AI 클라이언트는 그다음이므로, 이 앱들은 인접한 제품일 뿐 그대로 대체할 수 있는 것은 아닙니다. 각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Raycast는 내 기기에서 AI 모델을 실행합니까?",
            "a": "개발사에 따르면 실행할 수 있습니다. Pro 요금제에서 Ollama로 설치한 모델이 Quick AI, AI Chat, AI Commands에서 작동하며, 사용할 때 Raycast가 Ollama 서버를 시작합니다. Raycast AI 모델, 받아쓰기, 일부 도구는 클라우드에서 실행됩니다."
          },
          {
            "q": "Raycast의 로컬 모델은 Windows에서도 작동하나요?",
            "a": "네. 개발사 매뉴얼은 Local Models를 Mac과 Windows용 Pro 기능으로 안내합니다. iPhone은 나와 있지 않습니다."
          },
          {
            "q": "Ollama 모델과의 대화가 내 기기 밖으로 나갑니까?",
            "a": "개발사는 요청이 내 기기의 Ollama 서버 또는 내가 설정한 원격 Ollama 호스트로 가며, 프롬프트와 응답은 Raycast나 제3자에게 전송되지 않는다고 밝힙니다. 예외로는 Cloud Sync를 끄지 않는 한 이미지가 기본적으로 업로드되고, Memory는 Raycast가 호스팅하는 모델을 사용하며, 일부 도구는 Raycast AI를 사용한다는 점을 듭니다."
          },
          {
            "q": "로컬 모델에 구독이 필요합니까?",
            "a": "개발사 매뉴얼에 따르면 필요합니다. 매뉴얼은 Local Models를 Raycast Pro 기능이라고 합니다. 가격 페이지는 Pro를 월 10달러 또는 연 96달러로 표기하고 AI 없는 Pro 요금제는 없다고 설명합니다."
          },
          {
            "q": "로컬 모델은 AI 크레딧을 소모합니까?",
            "a": "개발사는 소모하지 않는다고 밝힙니다. 크레딧은 Raycast AI가 제공하는 추론에만 적용되며, 로컬 모델은 크레딧을 쓰지 않으므로 채팅 사용량 합계가 숨겨집니다. 이미지 생성 같은 서버 측 도구는 계속 Raycast AI 모델을 사용하고 크레딧에 포함됩니다."
          },
          {
            "q": "받아쓰기는 내 기기에서 처리됩니까?",
            "a": "개발사에 따르면 아닙니다. 음성은 ElevenLabs가 데이터 무보관 조건으로 텍스트로 변환하고, 변환 결과는 내 기기에 저장됩니다. 1회성 2,000단어 무료 한도가 있고 Pro에서는 무제한입니다."
          },
          {
            "q": "Raycast는 MCP를 지원합니까?",
            "a": "개발사는 지원한다고 밝힙니다. Raycast는 로컬에서 실행되는 Stdio 서버를 포함해 MCP 서버를 연결할 수 있고, Mac과 Windows에서는 내 컴퓨터에서만 수신하는 MCP 서버로도 작동할 수 있습니다. 매뉴얼에 따르면 둘 다 Pro 기능입니다."
          },
          {
            "q": "Raycast는 로컬 AI입니까?",
            "a": "Raycast는 AI 모델이 아닙니다. 개발사에 따르면 Pro 요금제에서 AI 기능이 내 기기의 Ollama 모델을 쓸 수 있고, Raycast AI 모델과 일부 도구는 클라우드를 사용합니다. 그래서 PromptQuorum은 하이브리드로 분류합니다."
          },
          {
            "q": "Raycast는 오픈소스입니까?",
            "a": "앱은 비공개 소스입니다. 개발사는 확장 기능을 공개 저장소에 올리며 GitHub는 이를 MIT 라이선스로 표시합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Raycast는 이미 이 런처에서 작업하며 AI 채팅과 AI 명령이 내 기기의 Ollama 모델을 쓰기를 원하는 Mac 사용자에게 맞습니다. 개발사에 따르면 그 모델과의 대화는 해당 기기에 남고 크레딧도 쓰지 않습니다. 다만 Memory를 켜면 Raycast가 호스팅하는 모델이 최근 채팅을 처리합니다.",
          "고려할 점: Local Models에는 Pro 구독이 필요하고, 앱은 비공개 소스이며, 받아쓰기, Quick Fix, 일부 도구는 클라우드를 사용합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Local Models](https://manual.raycast.com/ai/local-models) — 지원 기능, 설정, 크레딧, 제한.",
          "[AI 개요](https://manual.raycast.com/ai) — AI 기능 목록.",
          "[AI 개인정보 및 보안](https://manual.raycast.com/ai/raycast-ai-privacy-security) — 제공업체, 데이터 보관, 로컬 모델, Memory, 받아쓰기.",
          "[Custom Providers](https://manual.raycast.com/ai/custom-providers), [AI Credits](https://manual.raycast.com/ai/ai-credits), [MCP](https://manual.raycast.com/ai/model-context-protocol), [Dictation](https://manual.raycast.com/ai/dictation) — 개발사 매뉴얼 페이지.",
          "[Quick AI](https://manual.raycast.com/ai/quick-ai), [AI Chat](https://manual.raycast.com/ai/ai-chat), [AI Commands](https://manual.raycast.com/ai/ai-commands) — 각 기능 사용법(Quick Fix 포함).",
          "[Local Models 텍스트판](https://manual.raycast.com/ai/local-models.md) — 플랫폼, FAQ, 문제 해결.",
          "[가격](https://www.raycast.com/pricing) — 요금제와 가격.",
          "[Mac 릴리스 노트](https://www.raycast.com/changelog/macos) — 2026년 12월 18일의 2.18 버전.",
          "[Windows](https://www.raycast.com/windows) 및 [iPhone](https://www.raycast.com/ios) 페이지 — 플랫폼과 버전.",
          "[개인정보 처리방침](https://www.raycast.com/privacy)과 [서비스 약관](https://www.raycast.com/terms-of-service) — 운영 주체, AI 입력 처리, 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Raycast가 로컬 모델에 사용하는 실행 환경.",
          "[Everywhere 리뷰](/ko/power-local-llm/everywhere-review) — Ollama를 지원하는 오픈소스 데스크톱 어시스턴트.",
          "[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — 네이티브 Mac AI 클라이언트.",
          "[MCP로 쓰는 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
