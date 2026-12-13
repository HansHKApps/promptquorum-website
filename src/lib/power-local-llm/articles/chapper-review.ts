// Chapper Review: AI & LM Studio Client for iPhone, iPad, and Mac
// Slug: chapper-review
// Companion to: pocketpal-ai-review, private-llm-review, backyard-ai-review-local-roleplay-2026,
// sillytavern-vs-agnai-vs-risuai-roleplay, best-local-llm-apps-iphone-2026

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-en.webp',
    title: 'Chapper Review: AI & LM Studio Client for iPhone, iPad, and Mac',
    seoTitle: 'Chapper Review: LM Studio Client for iPhone & Mac',
    intro:
      'Chapper, made by [Prevolut Ltd](https://prevolut.uk/products/chapper/), is an iPhone and iPad app for chatting with local and self-hosted AI models; it also runs on Apple Silicon Macs and Apple Vision Pro as the iPad app. It is free to download with a 20-conversation limit. [Chapper Pro is a $9.99 one-time purchase](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679), and running a model directly on the device instead of connecting to a server is a separate $4.99 in-app purchase, per the US App Store listing. Chapper is built mainly as a client for [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), llama.cpp server, and OpenAI-compatible endpoints, with on-device MLX models and Apple Foundation Models as a second mode. This review covers the pricing, the small early rating base (3.3 out of 5 from 11 ratings on the US App Store), and how Chapper compares with on-device apps such as [PocketPal AI](/power-local-llm/pocketpal-ai-review) and [Private LLM](/power-local-llm/private-llm-review).',
    metaDescription:
      'Chapper review 2026: free with a 20-chat limit, $9.99 Pro one-time purchase, $4.99 on-device inference add-on. iPhone/iPad/Mac LM Studio and Ollama client — pricing, privacy, and alternatives.',
    twitterDescription:
      'Chapper review 2026: an iPhone/iPad/Mac app for chatting with LM Studio, Ollama, and OpenAI-compatible endpoints, with on-device inference sold as a separate add-on. Pricing, privacy, and how it compares to PocketPal AI and Private LLM.',
    audience:
      'iPhone, iPad, and Mac users who run LM Studio or Ollama on a computer and want a native mobile client, or who are deciding between Chapper\'s split free/Pro/on-device pricing and fully on-device apps like PocketPal AI or Private LLM.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'iPad (iPadOS 17+)', 'Apple Silicon Mac (M1 or later)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Warning: no dated app update since August 6, 2026 (version 1.3.1 on the App Store), so Chapper may be unmaintained. Check before relying on it. The developer lists version 1.4.0 without a release date.** **Chapper is a free-to-try iPhone and iPad app by [Prevolut Ltd](https://prevolut.uk/products/chapper/), built mainly as a client for LM Studio, Ollama, llama.cpp server, and OpenAI-compatible endpoints; Chapper Pro costs $9.99 once, and on-device model inference is a separate $4.99 purchase.** The free tier caps you at 20 conversations. The developer\'s site describes version 1.4.0, which adds an agent mode and a Chapper Pro Suite bundle of both purchases. Readers who want to run a model on their phone for free and without a server should compare it with [PocketPal AI](/power-local-llm/pocketpal-ai-review). PromptQuorum has not tested Chapper.',
    quickAnswerTop: {
      en: {
        question: 'Is Chapper the same as running an AI model fully on your iPhone?',
        answer:
          'Not by default. Chapper is mainly a client that connects your iPhone or iPad to LM Studio, Ollama, llama.cpp server, or an OpenAI-compatible endpoint on another machine. On-device inference is a separate $4.99 in-app purchase. The app itself is free with a 20-conversation cap, and Chapper Pro costs $9.99 once.',
        bullets: [
          'Free tier caps conversations at 20; Chapper Pro is a $9.99 one-time purchase.',
          'On-device inference is a separate $4.99 purchase; it is not included in Pro.',
          'Core backends: LM Studio, Ollama, llama.cpp server, and OpenAI-compatible APIs.',
          'iPhone and iPad app that also runs on Apple Silicon Macs and Vision Pro; no Android or Windows app.',
          'Developer states no account and no data collection; iCloud sync is opt-in.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Chapper Is', anchor: 'what-is-chapper' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Pricing: Free Tier, Pro, and the On-Device Add-On', anchor: 'pricing' },
      { label: 'Supported Backends and Models', anchor: 'models-and-backends' },
      { label: 'Platforms: iPhone, iPad, Mac, and Vision Pro', anchor: 'platforms' },
      { label: 'Privacy: What Chapper Does and Does Not Collect', anchor: 'privacy' },
      { label: 'Company and Version History', anchor: 'history' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Chapper vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Chapper', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Chapper', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper is a free-with-limits, $9.99-Pro iPhone/iPad/Mac app by Prevolut Ltd built primarily as a client for LM Studio, Ollama, llama.cpp server, and OpenAI-compatible endpoints, with true on-device model inference sold as a separate $4.99 add-on.',
          },
          {
            type: 'plain-terms',
            text: 'Think of Chapper first as a remote-control app for AI models running on your Mac or PC (through LM Studio or Ollama), and second as an on-device chat app if you pay extra to unlock local inference — it is not a single-purchase, fully on-device app the way some competitors are.',
          },
        ],
        items: [
          'Price: free with a 20-conversation cap; [Chapper Pro is $9.99](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) one-time; on-device local inference is a separate $4.99 in-app purchase, per the current App Store listing.',
          'Platforms: iPhone (iOS 17+), iPad (iPadOS 17+), and the iPad app on Apple Silicon Macs (macOS 14+) and Apple Vision Pro (visionOS 1.0+). No Android or Windows app.',
          'Developer: [Prevolut Ltd](https://prevolut.uk/products/chapper/), a UK-registered company (Companies House No. 17058766) — unrelated to the Revolut banking app despite the similar name.',
          'Backends: works natively with LM Studio, Ollama, llama.cpp server, and any OpenAI-compatible API; on-device support uses Apple\'s MLX framework and Apple Foundation Models where available.',
          'Features: agent mode (version 1.4.0), MCP tools, a sandboxed "C.A.S.H." shell tool, personas, structured JSON output, chat export as plain text, PDF, web page, Markdown or data files (JSON, CSV, XML), text-to-speech, and a raw API request lab.',
          'Privacy: the developer states that no account is needed and that it collects no data; chats stay on the device or go to the server you configure, and iCloud sync is opt-in.',
          'Ratings are thin: 3.3 out of 5 stars from 11 ratings on the US App Store, too small a sample for strong conclusions.',
          'Latest dated app update: version 1.3.1 of August 6, 2026 (App Store). The developer lists version 1.4.0 without a release date. The first release was March 31, 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'What Chapper Is',
        content: [
          '**Chapper is a native Apple app, listed on the App Store as "Chapper: AI & LM Studio Client," built to connect iPhone, iPad, and Mac to AI models — either running on-device or on a server you control.** Its core identity, reflected in its own App Store name, is as a client for [LM Studio](https://lmstudio.ai/): you run a model on a Mac or PC using LM Studio, Ollama, or a llama.cpp server, and Chapper gives you a native mobile interface to chat with it from your phone or tablet.',
          'It is developed by [Prevolut Ltd](https://prevolut.uk/products/chapper/), a company registered in England and Wales (Companies House number 17058766). The name is similar to the Revolut banking app, but the two are unrelated companies.',
          'On-device inference — running a model directly on the phone or Mac with no server involved — is also supported, using Apple\'s MLX framework and, where available, Apple\'s own Foundation Models. However, per the current App Store in-app purchase list, that capability is sold as a separate "On Device Local Inference" purchase rather than bundled into the base app or the Pro tier automatically. Readers who want an app that is on-device by default, with no separate unlock, should weigh that against fully local apps like [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private LLM](/power-local-llm/private-llm-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Getting started with Chapper differs depending on whether you plan to connect to a server or run a model on-device.** No account creation is required either way.',
        ],
        numberedItems: [
          {
            title: 'Download the app',
            whyItMatters: 'Get [Chapper from the Apple App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) for free. The free tier lets you try the app with a 20-conversation limit before deciding whether to buy Pro.',
          },
          {
            title: 'Decide: server-based or on-device',
            whyItMatters: 'If you already run [LM Studio](https://lmstudio.ai/) or [Ollama](https://ollama.com/) on a Mac or PC, connect Chapper to that server\'s address for the fastest path to a working chat. If you want the model running directly on your phone with no separate computer, you need the additional $4.99 "On Device Local Inference" in-app purchase.',
          },
          {
            title: 'Connect a backend or pick a model',
            whyItMatters: 'For server mode, load a model in LM Studio, start its local server, and switch on [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Then enter the computer\'s network address and port (1234 by default) in Chapper. Ollama, llama.cpp server, and OpenAI-compatible endpoints connect the same way. For on-device mode, pick Apple\'s Foundation Model or download an MLX model.',
          },
          {
            title: 'Decide on Pro',
            whyItMatters: 'The 20-conversation cap is enough to judge the fit. [Chapper Pro ($9.99, one-time)](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) removes the cap and adds MCP tools in chat, C.A.S.H., live vision, long-term memory, all export formats, advanced sampling, structured output, and iCloud sync, per the developer. It does not include on-device models.',
          },
          {
            title: 'Optional: enable iCloud sync',
            whyItMatters: 'iCloud sync is opt-in. Per the privacy policy, it stores conversations in the private iCloud database of your own Apple Account, and Prevolut has no access to it.',
          },
        ],
        note: 'Prices, the split between Pro and the on-device purchase, and supported models can change between updates. Confirm current details in the app or on [chapper.app](https://chapper.app/) before buying.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing: Free Tier, Pro, and the On-Device Add-On',
        itemHeadings: true,
        content: [
          '**Chapper has two main one-time purchases on top of a free app.** Chapper Pro covers work with your own servers, and Local On-Device Inference covers models on the device. The developer also offers a Chapper Pro Suite that bundles both. Prices come from the [US App Store listing](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679); other storefronts charge in local currency.',
        ],
        columns: ['Tier', 'Price', 'What it unlocks'],
        rows: [
          {
            'Tier': 'Free',
            'Price': '$0',
            'What it unlocks': 'Core chat features, capped at 20 conversations',
          },
          {
            'Tier': 'Chapper Pro',
            'Price': '$9.99 (one-time)',
            'What it unlocks': 'No chat limit, MCP tools and C.A.S.H. shell, live vision, memory, usage stats, iCloud, every export format',
          },
          {
            'Tier': 'On Device Local Inference',
            'Price': '$4.99 (one-time, separate from Pro)',
            'What it unlocks': 'Apple Foundation Models and downloadable MLX models on the device; not part of Pro',
          },
          {
            'Tier': 'Chapper Pro Suite',
            'Price': 'Shown in the app',
            'What it unlocks': 'Pro and Local On-Device Inference in one purchase',
          },
          {
            'Tier': '"Tea" tips',
            'Price': '$0.99–$44.99',
            'What it unlocks': 'Optional one-time tips to the developer; no functional unlock',
          },
        ],
        note: 'Prevolut describes the purchases as one-time, with no subscription. The developer says the Suite costs less than both purchases bought separately in many regions; its price was not listed among the in-app purchases on the US App Store page. Prices can change, so check the [App Store listing](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'Supported Backends and Models',
        content: [
          '**Chapper\'s primary integration surface is remote backends, not a curated on-device model library.** Per the developer\'s own site, it "works natively with LM Studio, Ollama, llama.cpp server, and any OpenAI-compatible API" — you can point Chapper at any endpoint speaking that protocol, including a self-hosted server on your own network.',
          'With the on-device purchase, Chapper can use **Apple Foundation Models**, if the device supports Apple Intelligence, or **MLX** models you download. The developer names Gemma, Qwen, Llama, Mistral, and GLM among the families whose tool calling is supported; models download from Hugging Face and work offline afterwards. No fixed model catalog is published, unlike the curated library of 140+ models in Private LLM.',
          'Because model quality and speed for the server-based path depend entirely on what you run in LM Studio or Ollama on your own machine, Chapper itself does not set the ceiling on model capability the way a fully on-device app does — it is a transport and interface layer, with your own hardware doing the actual inference.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Platforms: iPhone, iPad, Mac, and Vision Pro',
        itemHeadings: true,
        columns: ['Platform', 'What to expect', 'Important note'],
        rows: [
          {
            'Platform': 'iPhone',
            'What to expect': 'Requires iOS 17.0 or later, per the App Store listing.',
            'Important note': 'Server-based chat (LM Studio/Ollama) needs a network path to that server; on-device chat needs the separate $4.99 add-on.',
          },
          {
            'Platform': 'iPad',
            'What to expect': 'Requires iPadOS 17.0 or later; same app and feature set as iPhone.',
            'Important note': 'Version 1.4.0 adds a side-by-side layout for chat list and conversation on iPad, per the developer.',
          },
          {
            'Platform': 'Mac',
            'What to expect': 'Runs as the iPad app; needs macOS 14.0 or later and an Apple M1 chip or newer.',
            'Important note': 'The App Store marks it "Designed for iPad. Not verified for macOS."',
          },
          {
            'Platform': 'Apple Vision Pro',
            'What to expect': 'Runs as the iPad app; visionOS 1.0 or later.',
            'Important note': 'This review did not independently test the Vision Pro experience; treat it as App Store-listed compatibility, not a hands-on verified feature.',
          },
          {
            'Platform': 'Android, Windows, Linux',
            'What to expect': 'No official app on Google Play, the Microsoft Store, or any Linux package repository.',
            'Important note': 'For a similar client on Android, look at [RikkaHub](https://github.com/rikkahub/rikkahub) or [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy: What Chapper Does and Does Not Collect',
        content: [
          '**Prevolut Ltd states that Chapper needs no account and collects no data.** Its privacy policy says conversations stay on the device or go to the server you configure, and iCloud sync is opt-in. Some features, such as web search and model downloads, do contact outside services.',
        ],
        items: [
          '**No account required.** You can download and use Chapper, including making in-app purchases through Apple\'s standard purchase flow, without creating a Chapper-specific profile.',
          '**No third-party tracking, per the developer\'s App Store description.** This review relies on that stated claim rather than an independent audit of the closed-source app\'s network traffic.',
          '**iCloud sync is opt-in.** Per the developer, synced conversations go to the private iCloud database of your own Apple Account, not to Prevolut.',
          '**Server connections send data to whatever endpoint you configure.** If you connect Chapper to a third-party or cloud-hosted OpenAI-compatible API instead of your own local LM Studio/Ollama server, your prompts go to that endpoint under that endpoint\'s own privacy terms — this is a property of the client/server model in general, not specific to Chapper.',
          '**Some features reach the internet.** Web search sends queries to the provider you select (DuckDuckGo, Brave Search, or Google), and model downloads come from Hugging Face, per the privacy policy.',
          '**Privacy policy and terms are published** at [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) and [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — read these directly for the current, complete legal terms rather than relying solely on marketing copy.',
        ],
      },
      history: {
        id: 'history',
        title: 'Company and Version History',
        content: [
          '**Chapper is developed by [Prevolut Ltd](https://prevolut.uk/products/chapper/), registered in England and Wales under company number 17058766.** The app first appeared on the App Store on March 31, 2026.',
        ],
        items: [
          '**Version 1.2.0.** Added the C.A.S.H. shell workflow, JSON Lab, vision support, and file uploads.',
          '**Version 1.3.0 (May 20).** Added on-device local models and Apple Foundation Models support; version 1.3.1 followed on August 6, 2026.',
          '**Version 1.4.0.** An agent mode that can call tools over as many as 20 rounds, tool calling for on-device models, responses that finish in the background on iOS 26, and the Pro Suite, per the developer.',
        ],
        note: 'Dates up to 1.3.1 come from the App Store version history. The developer has not published a release date for 1.4.0, and the App Store listing still showed 1.3.1 when this review was updated.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Free tier to try before buying',
            'What it means in real use': 'You can test the interface and a server connection before spending anything.',
            'Limitation / caveat': 'Capped at 20 conversations, and on-device inference is not available at all on the free tier.',
          },
          {
            'Benefit': 'Broad backend compatibility',
            'What it means in real use': 'Works with LM Studio, Ollama, llama.cpp server, and any OpenAI-compatible endpoint — flexible for anyone already running a local server.',
            'Limitation / caveat': 'Model quality and speed depend entirely on the server you connect to, not on the app itself.',
          },
          {
            'Benefit': 'Feature-dense Pro tier',
            'What it means in real use': 'MCP tools, personas, long-term memory, structured JSON output, and several export formats cover advanced use cases.',
            'Limitation / caveat': 'Pro is a $9.99 purchase, and on-device models are a separate $4.99 purchase.',
          },
          {
            'Benefit': 'No account required',
            'What it means in real use': 'Install and start chatting without signing up for anything.',
            'Limitation / caveat': 'Because the app is closed-source, the "no third-party tracking" claim rests on the developer\'s own statement rather than independent code review.',
          },
          {
            'Benefit': 'Native, polished Apple app',
            'What it means in real use': 'Runs on iPhone and iPad, and as the iPad app on Apple Silicon Macs and Vision Pro.',
            'Limitation / caveat': 'Apple-only — no Android or Windows version, unlike some server-client competitors.',
          },
          {
            'Benefit': 'Split pricing is flexible',
            'What it means in real use': 'Users who only need the server-client feature can skip the $4.99 on-device add-on entirely.',
            'Limitation / caveat': 'Free, Pro, on-device and Pro Suite are harder to compare than one flat price; Pro does not include on-device.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper vs. Alternatives',
        columns: ['App', 'Platforms', 'Price', 'Model access', 'Key difference'],
        rows: [
          {
            'App': 'Chapper',
            'Platforms': 'iPhone/iPad (also Mac, Vision Pro)',
            'Price': 'Free (20 chats) / $9.99 Pro / $4.99 on-device',
            'Model access': 'LM Studio, Ollama, llama.cpp, OpenAI-compatible; MLX on device (paid)',
            'Key difference': 'Mainly a server client; on-device is a separate purchase',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iPhone/iPad/Android',
            'Price': 'Free, open source; optional Plus purchase',
            'Model access': 'Any GGUF file, on device',
            'Key difference': 'On-device from the start, no server needed',
          },
          {
            'App': '[Locally](/power-local-llm/locally-ai-review)',
            'Platforms': 'iPhone/iPad/Mac',
            'Price': 'Free',
            'Model access': 'MLX models on device; LM Studio on your computer via LM Link',
            'Key difference': 'LM Studio\'s own app; LM Link needs an LM Studio account',
          },
          {
            'App': '[Private LLM](/power-local-llm/private-llm-review)',
            'Platforms': 'iPhone/iPad/Mac',
            'Price': '$4.99 one-time',
            'Model access': '140+ curated on-device models',
            'Key difference': 'One flat price, on device only',
          },
          {
            'App': '[Backyard AI (shut down)](/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'Platforms': 'Shut down',
            'Price': 'Not available',
            'Model access': 'Not available',
            'Key difference': 'Was a roleplay chat app; the review explains the shutdown',
          },
          {
            'App': '[SillyTavern vs. Agnai vs. RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'Platforms': 'Self-hosted web front ends',
            'Price': 'Free, open source',
            'Model access': 'Local or cloud backends, character cards',
            'Key difference': 'Roleplay ecosystem, not a native mobile app',
          },
          {
            'App': '[LLM Farm](/power-local-llm/llm-farm-review)',
            'Platforms': 'iOS/macOS',
            'Price': 'Free, open source',
            'Model access': 'GGUF via llama.cpp, on device',
            'Key difference': 'Not on the App Store or TestFlight; no update since January 30, 2026',
          },
          {
            'App': '[Layla](/power-local-llm/layla-review)',
            'Platforms': 'iOS/Android',
            'Price': '$19.99 plus in-app purchases',
            'Model access': 'GGUF on device; roleplay focus, 100+ voices',
            'Key difference': 'Cross-platform companion app; costs more than Chapper',
          },
          {
            'App': '[Maid](/power-local-llm/maid-review)',
            'Platforms': 'Android',
            'Price': 'Free, open source (MIT)',
            'Model access': 'GGUF on device; Ollama, OpenAI, Anthropic and others remotely',
            'Key difference': 'Local plus remote, Android only since version 3.0.0',
          },
          {
            'App': '[RikkaHub](/power-local-llm/rikkahub-review)',
            'Platforms': 'Android',
            'Price': 'Free, open source',
            'Model access': 'Cloud provider APIs or your own Ollama/LM Studio server',
            'Key difference': 'Android client for the server-connection job; no on-device models',
          },
          {
            'App': '[AnythingLLM Mobile](/power-local-llm/anythingllm-mobile-review)',
            'Platforms': 'Android (no App Store release)',
            'Price': 'Free, open source',
            'Model access': 'GGUF on device, or a self-hosted AnythingLLM instance',
            'Key difference': 'Pairs with AnythingLLM workspaces, not a general client',
          },
        ],
        note: 'Platforms, prices, and features of other apps change often; check each listing before deciding. PromptQuorum has not tested Chapper side by side with these apps.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Chapper',
        items: [
          '**Readers who already run LM Studio or Ollama on a Mac or PC.** Chapper\'s core value is a mobile front end for a server you already have running, which is its main design purpose.',
          '**Apple users who want one app for server-based and on-device chat.** This needs both purchases (or the Pro Suite), and covers more workflows than a single-purpose app.',
          '**Power users who want MCP tools, personas, and structured JSON output.** The Pro tier has a long feature list, useful for readers who want to script or automate around their local AI setup.',
          '**Readers comfortable with a young app.** With 11 ratings on the US App Store and a first release in March 2026, the public track record is short.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Chapper',
        items: [
          '**Readers who want one purchase and on-device chat with no server.** Chapper sells on-device inference separately from Pro and is built mainly around servers. [PocketPal AI](/power-local-llm/pocketpal-ai-review) (free) or [Private LLM](/power-local-llm/private-llm-review) ($4.99 flat) fit that need more directly.',
          '**Android, Windows, or Linux users.** Chapper has no official app on any of these platforms — consider [RikkaHub](https://github.com/rikkahub/rikkahub), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid), or [AnythingLLM Mobile](https://anythingllm.com/mobile) instead.',
          '**Readers who want a large, named, curated on-device model catalog.** Neither the App Store listing nor the developer\'s site publishes a fixed model list comparable to Private LLM\'s 140+ curated models; on-device selection depends on Apple\'s MLX/Foundation Models ecosystem instead.',
          '**Readers who want a long public track record.** Chapper has been on the App Store since March 2026 with 11 ratings; Private LLM has been there since 2023.',
          "**Readers who specifically want roleplay or character-card features.** Chapper is a general-purpose chat/API client, not a character-chat app — the tools compared in [SillyTavern vs. Agnai vs. RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) are built specifically for that use case.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much does Chapper cost?',
            a: 'Chapper is free to download with a 20-conversation limit. [Chapper Pro is a $9.99 one-time purchase](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) and Local On-Device Inference is a separate $4.99 one-time purchase, per the US App Store listing. The developer also offers a Pro Suite with both; its price is shown in the app.',
          },
          {
            q: 'Does Chapper run AI models entirely on my iPhone?',
            a: 'Only with the separate $4.99 Local On-Device Inference purchase, which uses MLX models and, on supported devices, Apple Foundation Models. Otherwise Chapper connects to LM Studio, Ollama, llama.cpp server, or an OpenAI-compatible endpoint running elsewhere.',
          },
          {
            q: 'Who develops Chapper?',
            a: 'Chapper is developed by [Prevolut Ltd](https://prevolut.uk/products/chapper/), a company registered in England and Wales (Companies House number 17058766). It is unrelated to the Revolut banking app despite the similar name.',
          },
          {
            q: 'Is Chapper available on Android or Windows?',
            a: 'No. Chapper is built for iPhone (iOS 17+), iPad (iPadOS 17+), Mac (macOS 14+, Apple Silicon), and Apple Vision Pro only. There is no official Android, Windows, or Linux version.',
          },
          {
            q: 'What backends does Chapper support?',
            a: 'Per the developer\'s own site, Chapper "works natively with LM Studio, Ollama, llama.cpp server, and any OpenAI-compatible API." You can also point it at a self-hosted server on your own network.',
          },
          {
            q: 'Does Chapper require an account?',
            a: 'No. The developer states no account is required, and Chapper is used without any sign-up — including for in-app purchases, which go through Apple\'s standard purchase flow.',
          },
          {
            q: 'Does Chapper collect my data?',
            a: 'Prevolut\'s privacy policy states that Chapper collects no personal data and includes no analytics SDK, and the App Store label reads "Data Not Collected". Chats go only to the server you configure, or stay on the device. Web search and model downloads do contact outside services. This review has not audited the app\'s network traffic.',
          },
          {
            q: 'How does Chapper compare to PocketPal AI?',
            a: '[PocketPal AI](/power-local-llm/pocketpal-ai-review) is free, open source, and runs models on the device with no server. Chapper is mainly a client for LM Studio, Ollama, and OpenAI-compatible servers; its on-device mode is a separate $4.99 purchase. Choose PocketPal AI for free on-device chat, and Chapper if you already run a local server.',
          },
          {
            q: 'Is Chapper well-reviewed?',
            a: 'On the US App Store, Chapper has 3.3 out of 5 stars from 11 ratings. That is a very small sample and not a strong signal either way.',
          },
          {
            q: 'What is the "C.A.S.H." feature in Chapper?',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) is a sandboxed shell environment in which you or a model can run commands on the device. It arrived in version 1.2.0 and is part of Chapper Pro. PromptQuorum has not tested its capabilities or security boundaries.',
          },
          {
            q: 'How do I connect Chapper to LM Studio?',
            a: 'In LM Studio, load a model, start the local server, and switch on [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). In Chapper, enter the computer\'s network address and port (1234 by default) while both devices are on the same network. LM Studio advises enabling authentication when the server is reachable from other devices.',
          },
          {
            q: 'How is Chapper different from LM Studio\'s own Locally app?',
            a: '[Locally](/power-local-llm/locally-ai-review) is LM Studio\'s free app; its [LM Link](https://lmstudio.ai/blog/locally-lm-link) feature connects an iPhone or iPad to LM Studio on your computer, end-to-end encrypted per LM Studio, and needs an LM Studio account. Chapper needs no account and also connects to Ollama, llama.cpp, and other OpenAI-compatible servers.',
          },
          {
            q: 'Why can web search in Chapper be slow on a remote server?',
            a: 'In-app search runs on the phone, so each result is sent back to the home computer, which processes the prompt again; one App Store reviewer reported long waits over mobile data. The developer replied that version 1.4.0 reduces the round trips and suggested running the tools on the PC through LM Studio\'s MCP integrations.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Chapper is a feature-rich option for readers who already run LM Studio or Ollama and want an Apple client for it: MCP tools, agent mode, personas, structured output, and several export formats. The main friction is the price structure. The free tier stops at 20 conversations, Pro costs $9.99, and on-device models cost a separate $4.99, while [PocketPal AI](/power-local-llm/pocketpal-ai-review) is free and [Private LLM](/power-local-llm/private-llm-review) is a flat $4.99. The public track record is short, with a first release in March 2026 and 11 App Store ratings. If you already have a local server, try the free tier first; if you want on-device chat with one purchase or none, start with PocketPal AI or Private LLM. No dated app update has appeared since August 6, 2026, so check that the app is still maintained before paying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Chapper on the App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) — price, in-app purchases, platform compatibility, ratings, and version notes.',
          '[Chapper official site](https://chapper.app/) — feature list, backend compatibility, and privacy claims.',
          '[Prevolut Ltd — Chapper product page](https://prevolut.uk/products/chapper/) — pricing model, free-tier limits, and company details.',
          '[Chapper privacy policy](https://prevolut.uk/products/chapper/privacy) and [terms of service](https://prevolut.uk/products/chapper/terms) — legal terms in full.',
          '[LM Studio documentation: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) and [LM Link announcement](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source, on-device-by-default alternative.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a $4.99 flat-price, fully on-device Apple app with 140+ curated models.',
          "[Backyard AI Review (shut down)](/power-local-llm/backyard-ai-review-local-roleplay-2026) — service shut down; the review explains what happened.",
          '[SillyTavern vs. Agnai vs. RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — a comparison of self-hosted roleplay front ends.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the full iPhone app roundup for context on where Chapper fits.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-de.webp',
    title: 'Chapper-Rezension: KI- und LM-Studio-Client für iPhone, iPad und Mac',
    seoTitle: 'Chapper-Rezension: LM-Studio-Client für iPhone & Mac',
    intro:
      'Chapper von [Prevolut Ltd](https://prevolut.uk/products/chapper/) ist eine App für iPhone und iPad zum Chatten mit lokalen und selbst gehosteten KI-Modellen; als iPad-App läuft sie auch auf Macs mit Apple Silicon und auf der Apple Vision Pro. Der Download ist kostenlos mit einem Limit von 20 Unterhaltungen. [Chapper Pro kostet einmalig 10,99 €](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679), und ein Modell direkt auf dem Gerät statt auf einem Server auszuführen ist laut App Store ein separater In-App-Kauf für 5,99 €. Chapper ist vor allem ein Client für [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), llama.cpp-Server und OpenAI-kompatible Endpunkte, mit MLX-Modellen und Apple Foundation Models auf dem Gerät als zweitem Modus. Diese Rezension behandelt die Preise, die noch kleine Bewertungsbasis (3,3 von 5 bei 11 Bewertungen im US App Store) und den Vergleich mit On-Device-Apps wie [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) und [Private LLM](/de/power-local-llm/private-llm-review).',
    metaDescription:
      'Chapper-Rezension 2026: kostenlos mit 20-Chat-Limit, 10,99 € Pro-Einmalkauf, 5,99 € On-Device-Zusatzkauf. LM-Studio- und Ollama-Client für iPhone/iPad/Mac — Preise, Datenschutz und Alternativen.',
    twitterDescription:
      'Chapper-Rezension 2026: eine iPhone/iPad/Mac-App zum Chatten mit LM Studio, Ollama und OpenAI-kompatiblen Endpunkten, On-Device-Inferenz als separater Zusatzkauf. Preise, Datenschutz und Vergleich mit PocketPal AI und Private LLM.',
    audience:
      'iPhone-, iPad- und Mac-Nutzer, die LM Studio oder Ollama auf einem Computer betreiben und einen nativen mobilen Client suchen, oder die zwischen Chappers gestaffeltem Preismodell (kostenlos/Pro/On-Device) und vollständig On-Device-Apps wie PocketPal AI oder Private LLM entscheiden.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'iPad (iPadOS 17+)', 'Apple-Silicon-Mac (M1 oder neuer)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Warnung: Seit dem 6. August 2026 (Version 1.3.1 im App Store) gibt es kein datiertes App-Update, Chapper wird also möglicherweise nicht mehr gepflegt. Prüfen Sie das, bevor Sie sich darauf verlassen. Der Entwickler nennt Version 1.4.0 ohne Erscheinungsdatum.** **Chapper ist eine kostenlos testbare App für iPhone und iPad von [Prevolut Ltd](https://prevolut.uk/products/chapper/), vor allem ein Client für LM Studio, Ollama, llama.cpp-Server und OpenAI-kompatible Endpunkte; Chapper Pro kostet einmalig 10,99 €, die Modellausführung auf dem Gerät ist ein separater Kauf für 5,99 €.** Die kostenlose Stufe endet bei 20 Unterhaltungen. Die Website des Entwicklers beschreibt Version 1.4.0 mit einem Agentenmodus und dem Paket Chapper Pro Suite, das beide Käufe bündelt. Wer ein Modell kostenlos und ohne Server auf dem Smartphone ausführen will, sollte [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) vergleichen. PromptQuorum hat Chapper nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Ist Chapper dasselbe wie ein KI-Modell vollständig auf dem iPhone auszuführen?',
        answer:
          'Standardmäßig nicht. Chapper ist vor allem ein Client, der Ihr iPhone oder iPad mit LM Studio, Ollama, einem llama.cpp-Server oder einem OpenAI-kompatiblen Endpunkt auf einem anderen Rechner verbindet. Die Ausführung auf dem Gerät ist ein separater In-App-Kauf für 5,99 €. Die App ist kostenlos mit 20 Unterhaltungen, Chapper Pro kostet einmalig 10,99 €.',
        bullets: [
          'Kostenlos bis 20 Unterhaltungen; Chapper Pro kostet einmalig 10,99 €.',
          'On-Device-Inferenz ist ein separater Kauf für 5,99 € und nicht in Pro enthalten.',
          'Backends: LM Studio, Ollama, llama.cpp-Server und OpenAI-kompatible APIs.',
          'iPhone- und iPad-App, auch auf Apple-Silicon-Macs und Vision Pro; keine Android- oder Windows-App.',
          'Laut Entwickler kein Konto und keine Datenerhebung; iCloud-Sync ist optional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was Chapper ist', anchor: 'what-is-chapper' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Preise: Kostenlose Stufe, Pro und der On-Device-Zusatzkauf', anchor: 'pricing' },
      { label: 'Unterstützte Backends und Modelle', anchor: 'models-and-backends' },
      { label: 'Plattformen: iPhone, iPad, Mac und Vision Pro', anchor: 'platforms' },
      { label: 'Datenschutz: Was Chapper sammelt und was nicht', anchor: 'privacy' },
      { label: 'Unternehmen und Versionsgeschichte', anchor: 'history' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Chapper im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen sich Chapper eignet', anchor: 'who-should-use' },
      { label: 'Für wen sich Chapper nicht eignet', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper ist eine kostenlos testbare App mit 10,99-€-Pro-Stufe für iPhone/iPad/Mac von Prevolut Ltd, primär als Client für LM Studio, Ollama, llama.cpp-Server und OpenAI-kompatible Endpunkte konzipiert, mit echter On-Device-Modellausführung als separatem Zusatzkauf für 5,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Verstehen Sie Chapper zunächst als Fernbedienungs-App für KI-Modelle, die auf Ihrem Mac oder PC laufen (über LM Studio oder Ollama), und erst in zweiter Linie als On-Device-Chat-App, wenn Sie zusätzlich für die lokale Ausführung bezahlen — es ist keine App mit einem einzigen Kauf, die durchgängig On-Device läuft, wie manche Konkurrenten.',
          },
        ],
        items: [
          'Preis: kostenlos mit 20-Unterhaltungen-Limit; [Chapper Pro kostet 10,99 €](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679) als Einmalkauf; On-Device-Inferenz ist laut aktuellem App-Store-Eintrag ein separater In-App-Kauf für 5,99 €.',
          'Plattformen: iPhone (iOS 17+), iPad (iPadOS 17+) und die iPad-App auf Macs mit Apple Silicon (macOS 14+) sowie Apple Vision Pro (visionOS 1.0+). Keine Android- oder Windows-App.',
          'Entwickler: [Prevolut Ltd](https://prevolut.uk/products/chapper/), ein in Großbritannien registriertes Unternehmen (Companies House Nr. 17058766) — nicht verwandt mit der Banking-App Revolut trotz des ähnlichen Namens.',
          'Backends: funktioniert nativ mit LM Studio, Ollama, llama.cpp-Server und jeder OpenAI-kompatiblen API; On-Device-Unterstützung nutzt Apples MLX-Framework und, wo verfügbar, Apple Foundation Models.',
          'Funktionen: Agentenmodus (Version 1.4.0), MCP-Tools, die Sandbox-Shell „C.A.S.H.", Personas, strukturierte JSON-Ausgabe, Export als TXT, PDF, HTML, Markdown, JSON, CSV und XML, Sprachausgabe und ein Labor für rohe API-Anfragen.',
          'Datenschutz: Laut Entwickler ist kein Konto nötig und es werden keine Daten erhoben; Chats bleiben auf dem Gerät oder gehen an den von Ihnen konfigurierten Server, iCloud-Sync ist optional.',
          'Wenige Bewertungen: 3,3 von 5 Sternen bei 11 Bewertungen im US App Store, eine zu kleine Stichprobe für belastbare Schlüsse.',
          'Letztes datiertes App-Update: Version 1.3.1 vom 6. August 2026 (App Store). Der Entwickler nennt Version 1.4.0 ohne Erscheinungsdatum. Die erste Version erschien am 31. März 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Was Chapper ist',
        content: [
          '**Chapper ist eine native Apple-App, im App Store als „Chapper: AI & LM Studio Client" gelistet, die iPhone, iPad und Mac mit KI-Modellen verbindet — entweder On-Device oder auf einem Server, den Sie selbst kontrollieren.** Ihre Kernidentität, die sich im eigenen App-Store-Namen widerspiegelt, ist die eines Clients für [LM Studio](https://lmstudio.ai/): Sie betreiben ein Modell auf einem Mac oder PC mit LM Studio, Ollama oder einem llama.cpp-Server, und Chapper liefert eine native mobile Oberfläche, um vom Smartphone oder Tablet aus damit zu chatten.',
          'Entwickelt wird die App von [Prevolut Ltd](https://prevolut.uk/products/chapper/), einem in England und Wales registrierten Unternehmen (Companies-House-Nummer 17058766). Der Name ähnelt der Banking-App Revolut, doch beide sind unabhängige Unternehmen.',
          'On-Device-Inferenz — ein Modell direkt auf dem Smartphone oder Mac ohne Server auszuführen — wird ebenfalls unterstützt, über Apples MLX-Framework und, wo verfügbar, Apples eigene Foundation Models. Laut aktueller In-App-Kaufliste im App Store wird diese Fähigkeit jedoch als separater Kauf „On Device Local Inference" verkauft, statt automatisch in der Basis-App oder der Pro-Stufe enthalten zu sein. Leser, die eine App wünschen, die standardmäßig On-Device läuft, ohne separate Freischaltung, sollten dies gegen vollständig lokale Apps wie [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private LLM](/de/power-local-llm/private-llm-review) abwägen.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Der Einstieg in Chapper unterscheidet sich je nachdem, ob Sie sich mit einem Server verbinden oder ein Modell On-Device ausführen möchten.** In beiden Fällen ist keine Kontoerstellung erforderlich.',
        ],
        numberedItems: [
          {
            title: 'App herunterladen',
            whyItMatters: 'Laden Sie [Chapper kostenlos aus dem Apple App Store](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679). Die kostenlose Stufe erlaubt es, die App mit einem Limit von 20 Unterhaltungen zu testen, bevor Sie sich für Pro entscheiden.',
          },
          {
            title: 'Entscheiden: server-basiert oder On-Device',
            whyItMatters: 'Wenn Sie bereits [LM Studio](https://lmstudio.ai/) oder [Ollama](https://ollama.com/) auf einem Mac oder PC betreiben, verbinden Sie Chapper mit der Adresse dieses Servers für den schnellsten Weg zu einem funktionierenden Chat. Wenn das Modell direkt auf Ihrem Smartphone laufen soll, ohne separaten Computer, benötigen Sie den zusätzlichen In-App-Kauf „On Device Local Inference" für 5,99 €.',
          },
          {
            title: 'Backend verbinden oder Modell wählen',
            whyItMatters: 'Für den Server-Modus laden Sie in LM Studio ein Modell, starten den lokalen Server und aktivieren [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Dann tragen Sie in Chapper die Netzwerkadresse des Rechners und den Port ein (Standard 1234). Ollama, llama.cpp-Server und OpenAI-kompatible Endpunkte werden genauso verbunden. Für den On-Device-Modus wählen Sie Apples Foundation Model oder laden ein MLX-Modell herunter.',
          },
          {
            title: 'Über Pro entscheiden',
            whyItMatters: 'Das Limit von 20 Unterhaltungen reicht, um die Passung zu beurteilen. [Chapper Pro (10,99 €, einmalig)](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679) hebt das Limit auf und ergänzt laut Entwickler MCP-Tools im Chat, C.A.S.H., Live-Vision, Langzeitgedächtnis, alle Exportformate, erweitertes Sampling, strukturierte Ausgabe und iCloud-Sync. On-Device-Modelle sind nicht enthalten.',
          },
          {
            title: 'Optional: iCloud-Sync aktivieren',
            whyItMatters: 'iCloud-Sync ist optional. Laut Datenschutzerklärung werden Unterhaltungen in der privaten iCloud-Datenbank Ihres eigenen Apple Accounts gespeichert; Prevolut hat darauf keinen Zugriff.',
          },
        ],
        note: 'Preise, die Aufteilung zwischen Pro und dem On-Device-Kauf sowie unterstützte Modelle können sich mit Updates ändern. Prüfen Sie den aktuellen Stand vor dem Kauf in der App oder auf [chapper.app](https://chapper.app/).',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise: Kostenlose Stufe, Pro und der On-Device-Zusatzkauf',
        itemHeadings: true,
        content: [
          '**Chapper bietet zur kostenlosen App zwei wesentliche Einmalkäufe.** Chapper Pro deckt die Arbeit mit eigenen Servern ab, Local On-Device Inference die Modelle auf dem Gerät. Der Entwickler bietet außerdem die Chapper Pro Suite, die beides bündelt. Die Preise stammen aus dem [App-Store-Eintrag](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679) für Deutschland; andere Länder zahlen in Landeswährung.',
        ],
        columns: ['Stufe', 'Preis', 'Was freigeschaltet wird'],
        rows: [
          {
            'Stufe': 'Kostenlos',
            'Preis': '0 €',
            'Was freigeschaltet wird': 'Kern-Chat-Funktionen, begrenzt auf 20 Unterhaltungen',
          },
          {
            'Stufe': 'Chapper Pro',
            'Preis': '10,99 € (einmalig)',
            'Was freigeschaltet wird': 'Unbegrenzte Chats, MCP-Tools, C.A.S.H., Live-Vision, Gedächtnis, Analytics, iCloud-Sync, alle Exporte',
          },
          {
            'Stufe': 'On Device Local Inference',
            'Preis': '5,99 € (einmalig, separat von Pro)',
            'Was freigeschaltet wird': 'Apple Foundation Models und herunterladbare MLX-Modelle auf dem Gerät; nicht Teil von Pro',
          },
          {
            'Stufe': 'Chapper Pro Suite',
            'Preis': 'In der App angezeigt',
            'Was freigeschaltet wird': 'Pro und Local On-Device Inference in einem Kauf',
          },
          {
            'Stufe': '„Tea"-Trinkgelder',
            'Preis': '0,99–49,99 €',
            'Was freigeschaltet wird': 'Optionale einmalige Trinkgelder an den Entwickler; keine funktionale Freischaltung',
          },
        ],
        note: 'Prevolut beschreibt die Käufe als einmalig, ohne Abo. Laut Entwickler ist die Suite in vielen Regionen günstiger als beide Einzelkäufe; ihr Preis stand nicht in der Liste der In-App-Käufe im App Store. Preise können sich ändern, prüfen Sie daher den [App-Store-Eintrag](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'Unterstützte Backends und Modelle',
        content: [
          '**Chappers primäre Integrationsfläche sind Remote-Backends, keine kuratierte On-Device-Modellbibliothek.** Laut eigener Website des Entwicklers „funktioniert es nativ mit LM Studio, Ollama, llama.cpp-Server und jeder OpenAI-kompatiblen API" — Sie können Chapper auf jeden Endpunkt richten, der dieses Protokoll spricht, einschließlich eines selbst gehosteten Servers in Ihrem eigenen Netzwerk.',
          'Mit dem On-Device-Kauf führt Chapper **Apple Foundation Models** auf unterstützten Apple-Intelligence-Geräten und herunterladbare **MLX**-Modelle aus. Der Entwickler nennt Gemma, Qwen, Llama, Mistral und GLM unter den Familien mit unterstütztem Tool Calling; die Modelle kommen von Hugging Face und laufen danach offline. Eine feste Modellliste wird nicht veröffentlicht, anders als die kuratierte Bibliothek mit 140+ Modellen bei Private LLM.',
          'Da Modellqualität und -geschwindigkeit im server-basierten Pfad vollständig davon abhängen, was Sie in LM Studio oder Ollama auf Ihrem eigenen Gerät betreiben, setzt Chapper selbst nicht die Obergrenze der Modellfähigkeiten, wie es eine vollständig On-Device-App tun würde — es ist eine Transport- und Oberflächenschicht, wobei Ihre eigene Hardware die eigentliche Inferenz übernimmt.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plattformen: iPhone, iPad, Mac und Vision Pro',
        itemHeadings: true,
        columns: ['Plattform', 'Was Sie erwartet', 'Wichtiger Hinweis'],
        rows: [
          {
            'Plattform': 'iPhone',
            'Was Sie erwartet': 'Erfordert laut App-Store-Eintrag iOS 17.0 oder neuer.',
            'Wichtiger Hinweis': 'Server-basierter Chat (LM Studio/Ollama) benötigt eine Netzwerkverbindung zu diesem Server; On-Device-Chat benötigt den separaten Zusatzkauf für 5,99 €.',
          },
          {
            'Plattform': 'iPad',
            'Was Sie erwartet': 'Erfordert iPadOS 17.0 oder neuer; gleiche App und gleicher Funktionsumfang wie iPhone.',
            'Wichtiger Hinweis': 'Version 1.4.0 zeigt laut Entwickler auf dem iPad Chatliste und Unterhaltung nebeneinander.',
          },
          {
            'Plattform': 'Mac',
            'Was Sie erwartet': 'Läuft als iPad-App; benötigt macOS 14.0 oder neuer und einen Apple-M1-Chip oder neuer.',
            'Wichtiger Hinweis': 'Der App Store vermerkt: „Für iPad entwickelt. Nicht für macOS verifiziert."',
          },
          {
            'Plattform': 'Apple Vision Pro',
            'Was Sie erwartet': 'Läuft als iPad-App; visionOS 1.0 oder neuer.',
            'Wichtiger Hinweis': 'Diese Rezension hat die Vision-Pro-Erfahrung nicht eigenständig geprüft; betrachten Sie dies als im App Store gelistete Kompatibilität, nicht als praktisch verifizierte Funktion.',
          },
          {
            'Plattform': 'Android, Windows, Linux',
            'Was Sie erwartet': 'Keine offizielle App bei Google Play, im Microsoft Store oder in einem Linux-Paket-Repository.',
            'Wichtiger Hinweis': 'Einen ähnlichen Client für Android bieten [RikkaHub](https://github.com/rikkahub/rikkahub) oder [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz: Was Chapper sammelt und was nicht',
        content: [
          '**Laut Prevolut Ltd braucht Chapper kein Konto und erhebt keine Daten.** Nach der Datenschutzerklärung bleiben Unterhaltungen auf dem Gerät oder gehen an den von Ihnen konfigurierten Server; iCloud-Sync ist optional. Einige Funktionen wie Websuche und Modell-Downloads kontaktieren externe Dienste.',
        ],
        items: [
          '**Kein Konto erforderlich.** Sie können Chapper herunterladen und nutzen, einschließlich In-App-Käufen über Apples Standard-Kaufablauf, ohne ein Chapper-spezifisches Profil zu erstellen.',
          '**Kein Tracking durch Dritte, laut der App-Store-Beschreibung des Entwicklers.** Diese Rezension stützt sich auf diese Angabe, nicht auf eine unabhängige Prüfung des Netzwerkverkehrs der Closed-Source-App.',
          '**iCloud-Sync ist optional.** Laut Entwickler landen synchronisierte Unterhaltungen in der privaten iCloud-Datenbank Ihres Apple Accounts, nicht bei Prevolut.',
          '**Server-Verbindungen senden Daten an den von Ihnen konfigurierten Endpunkt.** Verbinden Sie Chapper mit einer Drittanbieter- oder cloud-gehosteten OpenAI-kompatiblen API statt Ihrem eigenen lokalen LM-Studio-/Ollama-Server, gehen Ihre Prompts an diesen Endpunkt gemäß dessen eigenen Datenschutzbedingungen — dies ist eine allgemeine Eigenschaft des Client-Server-Modells, nicht spezifisch für Chapper.',
          '**Einige Funktionen nutzen das Internet.** Die Websuche sendet Anfragen an den gewählten Anbieter (DuckDuckGo, Brave Search oder Google), Modelle werden laut Datenschutzerklärung von Hugging Face geladen.',
          '**Datenschutzrichtlinie und Nutzungsbedingungen sind veröffentlicht** unter [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) und [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — lesen Sie diese direkt für die aktuellen, vollständigen rechtlichen Bedingungen, statt sich allein auf Marketingtexte zu verlassen.',
        ],
      },
      history: {
        id: 'history',
        title: 'Unternehmen und Versionsgeschichte',
        content: [
          '**Chapper wird von [Prevolut Ltd](https://prevolut.uk/products/chapper/) entwickelt, registriert in England und Wales unter der Nummer 17058766.** Die App erschien am 31. März 2026 im App Store.',
        ],
        items: [
          '**Version 1.2.0.** Brachte den Shell-Workflow C.A.S.H., JSON Lab, Bildverarbeitung und Datei-Uploads.',
          '**Version 1.3.0 (20. Mai).** Brachte lokale On-Device-Modelle und Apple Foundation Models; Version 1.3.1 folgte am 6. August 2026.',
          '**Version 1.4.0.** Agentenmodus mit bis zu 20 Tool-Runden pro Antwort, natives Tool Calling auf dem Gerät, Antworten im Hintergrund unter iOS 26 und die Pro Suite, laut Entwickler.',
        ],
        note: 'Die Daten bis 1.3.1 stammen aus der Versionsgeschichte im App Store. Ein Erscheinungsdatum für 1.4.0 hat der Entwickler nicht veröffentlicht; der App-Store-Eintrag zeigte bei Aktualisierung dieser Rezension noch 1.3.1.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das im echten Einsatz bedeutet', 'Einschränkung / Vorbehalt'],
        rows: [
          {
            'Vorteil': 'Kostenlose Stufe zum Testen',
            'Was das im echten Einsatz bedeutet': 'Sie können die Oberfläche und eine Server-Verbindung testen, bevor Sie Geld ausgeben.',
            'Einschränkung / Vorbehalt': 'Begrenzt auf 20 Unterhaltungen, und On-Device-Inferenz ist in der kostenlosen Stufe überhaupt nicht verfügbar.',
          },
          {
            'Vorteil': 'Breite Backend-Kompatibilität',
            'Was das im echten Einsatz bedeutet': 'Funktioniert mit LM Studio, Ollama, llama.cpp-Server und jedem OpenAI-kompatiblen Endpunkt — flexibel für alle, die bereits einen lokalen Server betreiben.',
            'Einschränkung / Vorbehalt': 'Modellqualität und -geschwindigkeit hängen vollständig vom verbundenen Server ab, nicht von der App selbst.',
          },
          {
            'Vorteil': 'Funktionsreiche Pro-Stufe',
            'Was das im echten Einsatz bedeutet': 'MCP-Tools, Personas, Langzeitgedächtnis, strukturierte JSON-Ausgabe und mehrere Exportformate decken fortgeschrittene Anwendungsfälle ab.',
            'Einschränkung / Vorbehalt': 'Pro kostet 10,99 €, On-Device-Modelle sind ein separater Kauf für 5,99 €.',
          },
          {
            'Vorteil': 'Kein Konto erforderlich',
            'Was das im echten Einsatz bedeutet': 'Installieren und sofort chatten, ohne sich für irgendetwas anzumelden.',
            'Einschränkung / Vorbehalt': 'Da die App Closed Source ist, beruht die Aussage „kein Tracking durch Dritte" auf der eigenen Angabe des Entwicklers, nicht auf unabhängiger Code-Prüfung.',
          },
          {
            'Vorteil': 'Native, ausgereifte Apple-App',
            'Was das im echten Einsatz bedeutet': 'Läuft auf iPhone und iPad sowie als iPad-App auf Apple-Silicon-Macs und Vision Pro.',
            'Einschränkung / Vorbehalt': 'Nur für Apple — keine Android- oder Windows-Version, anders als manche Server-Client-Konkurrenten.',
          },
          {
            'Vorteil': 'Gestaffelte Preise sind flexibel',
            'Was das im echten Einsatz bedeutet': 'Nutzer, die nur die Server-Client-Funktion benötigen, können den On-Device-Zusatzkauf für 5,99 € vollständig überspringen.',
            'Einschränkung / Vorbehalt': 'Kostenlos, Pro, On-Device und Suite sind schwerer zu vergleichen als ein Festpreis; Pro enthält kein On-Device.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper im Vergleich zu Alternativen',
        columns: ['App', 'Plattformen', 'Preis', 'Modellzugriff', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': 'Chapper',
            'Plattformen': 'iPhone/iPad (auch Mac, Vision Pro)',
            'Preis': 'Gratis (20 Chats) / 10,99 € Pro / 5,99 € On-Device',
            'Modellzugriff': 'LM Studio, Ollama, llama.cpp, OpenAI-kompatibel; MLX auf dem Gerät (kostenpflichtig)',
            'Wesentlicher Unterschied': 'Vor allem Server-Client; On-Device ist ein separater Kauf',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iPhone/iPad/Android',
            'Preis': 'Kostenlos, Open Source; optionaler Plus-Kauf',
            'Modellzugriff': 'Jede GGUF-Datei, auf dem Gerät',
            'Wesentlicher Unterschied': 'Von Anfang an On-Device, kein Server nötig',
          },
          {
            'App': '[Locally](/de/power-local-llm/locally-ai-review)',
            'Plattformen': 'iPhone/iPad/Mac',
            'Preis': 'Kostenlos',
            'Modellzugriff': 'MLX-Modelle auf dem Gerät; LM Studio am Rechner über LM Link',
            'Wesentlicher Unterschied': 'App von LM Studio selbst; LM Link braucht ein LM-Studio-Konto',
          },
          {
            'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Plattformen': 'iPhone/iPad/Mac',
            'Preis': '5,99 € einmalig',
            'Modellzugriff': '140+ kuratierte On-Device-Modelle',
            'Wesentlicher Unterschied': 'Ein Festpreis, nur auf dem Gerät',
          },
          {
            'App': '[Backyard AI (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'Plattformen': 'Eingestellt',
            'Preis': 'Nicht verfügbar',
            'Modellzugriff': 'Nicht verfügbar',
            'Wesentlicher Unterschied': 'War eine Rollenspiel-Chat-App; die Rezension erklärt das Ende',
          },
          {
            'App': '[SillyTavern vs. Agnai vs. RisuAI](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'Plattformen': 'Selbst gehostete Web-Frontends',
            'Preis': 'Kostenlos, Open Source',
            'Modellzugriff': 'Lokale oder Cloud-Backends, Charakterkarten',
            'Wesentlicher Unterschied': 'Rollenspiel-Ökosystem statt nativer App',
          },
          {
            'App': '[LLM Farm](/de/power-local-llm/llm-farm-review)',
            'Plattformen': 'iOS/macOS',
            'Preis': 'Kostenlos, Open Source',
            'Modellzugriff': 'GGUF über llama.cpp, auf dem Gerät',
            'Wesentlicher Unterschied': 'Nicht im App Store oder TestFlight; kein Update seit 30. Januar 2026',
          },
          {
            'App': '[Layla](/de/power-local-llm/layla-review)',
            'Plattformen': 'iOS/Android',
            'Preis': '22,99 € plus In-App-Käufe',
            'Modellzugriff': 'GGUF auf dem Gerät; Rollenspiel, 100+ Stimmen',
            'Wesentlicher Unterschied': 'Plattformübergreifende Companion-App; teurer als Chapper',
          },
          {
            'App': '[Maid](/de/power-local-llm/maid-review)',
            'Plattformen': 'Android',
            'Preis': 'Kostenlos, Open Source (MIT)',
            'Modellzugriff': 'GGUF auf dem Gerät; remote Ollama, OpenAI, Anthropic u. a.',
            'Wesentlicher Unterschied': 'Lokal und remote, seit Version 3.0.0 nur Android',
          },
          {
            'App': '[RikkaHub](/de/power-local-llm/rikkahub-review)',
            'Plattformen': 'Android',
            'Preis': 'Kostenlos, Open Source',
            'Modellzugriff': 'Cloud-APIs oder eigener Ollama-/LM-Studio-Server',
            'Wesentlicher Unterschied': 'Android-Client für die Serververbindung; keine On-Device-Modelle',
          },
          {
            'App': '[AnythingLLM Mobile](/de/power-local-llm/anythingllm-mobile-review)',
            'Plattformen': 'Android (nicht im App Store)',
            'Preis': 'Kostenlos, Open Source',
            'Modellzugriff': 'GGUF auf dem Gerät oder eigene AnythingLLM-Instanz',
            'Wesentlicher Unterschied': 'Für AnythingLLM-Workspaces, kein allgemeiner Client',
          },
        ],
        note: 'Plattformen, Preise und Funktionen anderer Apps ändern sich oft; prüfen Sie den jeweiligen Eintrag. PromptQuorum hat Chapper nicht im direkten Vergleich mit diesen Apps getestet.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Chapper eignet',
        items: [
          '**Leser, die bereits LM Studio oder Ollama auf einem Mac oder PC betreiben.** Chappers Kernwert ist eine mobile Oberfläche für einen bereits laufenden Server; dafür ist die App vor allem ausgelegt.',
          '**Apple-Nutzer, die eine App für Server- und On-Device-Chat wollen.** Dafür sind beide Käufe (oder die Pro Suite) nötig; abgedeckt werden mehr Abläufe als mit einer Einzweck-App.',
          '**Power-User, die MCP-Tools, Personas und strukturierte JSON-Ausgabe wünschen.** Die Pro-Stufe hat eine lange Funktionsliste, nützlich für Leser, die ihr lokales KI-Setup skripten oder automatisieren möchten.',
          '**Leser, die mit einer jungen App leben können.** Mit 11 Bewertungen im US App Store und dem Start im März 2026 ist die öffentliche Historie kurz.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen sich Chapper nicht eignet',
        items: [
          '**Leser, die mit einem Kauf On-Device ohne Server chatten wollen.** Chapper verkauft die On-Device-Inferenz getrennt von Pro und ist vor allem auf Server ausgelegt. [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) (kostenlos) oder [Private LLM](/de/power-local-llm/private-llm-review) (5,99 € einmalig) passen direkter.',
          '**Android-, Windows- oder Linux-Nutzer.** Chapper hat auf keiner dieser Plattformen eine offizielle App — erwägen Sie stattdessen [RikkaHub](https://github.com/rikkahub/rikkahub), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) oder [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          '**Leser, die einen großen, benannten, kuratierten On-Device-Modellkatalog wünschen.** Weder der App-Store-Eintrag noch die Website des Entwicklers veröffentlichen eine feste Modellliste vergleichbar mit Private LLMs 140+ kuratierten Modellen; die On-Device-Auswahl hängt stattdessen von Apples MLX/Foundation-Models-Ökosystem ab.',
          '**Leser, die eine lange öffentliche Historie erwarten.** Chapper ist seit März 2026 im App Store und hat 11 Bewertungen; Private LLM ist seit 2023 dort.',
          "**Leser, die gezielt Rollenspiel- oder Character-Card-Funktionen wollen.** Chapper ist ein universeller Chat-/API-Client, keine Charakter-Chat-App — die in [SillyTavern vs. Agnai vs. RisuAI](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) verglichenen Tools sind genau dafür gebaut.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel kostet Chapper?',
            a: 'Chapper ist kostenlos mit einem Limit von 20 Unterhaltungen. [Chapper Pro kostet einmalig 10,99 €](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679), Local On-Device Inference ist ein separater Einmalkauf für 5,99 €, laut App Store in Deutschland. Zudem gibt es eine Pro Suite mit beidem; ihr Preis wird in der App angezeigt.',
          },
          {
            q: 'Führt Chapper KI-Modelle vollständig auf meinem iPhone aus?',
            a: 'Nur mit dem separaten Kauf Local On-Device Inference für 5,99 €, der MLX-Modelle und auf unterstützten Geräten Apple Foundation Models nutzt. Sonst verbindet sich Chapper mit LM Studio, Ollama, einem llama.cpp-Server oder einem anderswo laufenden OpenAI-kompatiblen Endpunkt.',
          },
          {
            q: 'Wer entwickelt Chapper?',
            a: 'Chapper wird von [Prevolut Ltd](https://prevolut.uk/products/chapper/) entwickelt, einem in England und Wales registrierten Unternehmen (Companies-House-Nummer 17058766). Es ist trotz des ähnlichen Namens nicht mit der Banking-App Revolut verwandt.',
          },
          {
            q: 'Ist Chapper für Android oder Windows verfügbar?',
            a: 'Nein. Chapper ist ausschließlich für iPhone (iOS 17+), iPad (iPadOS 17+), Mac (macOS 14+, Apple Silicon) und Apple Vision Pro gebaut. Es gibt keine offizielle Android-, Windows- oder Linux-Version.',
          },
          {
            q: 'Welche Backends unterstützt Chapper?',
            a: 'Laut eigener Website des Entwicklers „funktioniert Chapper nativ mit LM Studio, Ollama, llama.cpp-Server und jeder OpenAI-kompatiblen API". Sie können es auch auf einen selbst gehosteten Server in Ihrem eigenen Netzwerk richten.',
          },
          {
            q: 'Benötigt Chapper ein Konto?',
            a: 'Nein. Der Entwickler gibt an, dass kein Konto erforderlich ist, und Chapper wird ohne jegliche Anmeldung genutzt — auch für In-App-Käufe, die über Apples Standard-Kaufablauf laufen.',
          },
          {
            q: 'Sammelt Chapper meine Daten?',
            a: 'Laut Datenschutzerklärung von Prevolut erhebt Chapper keine personenbezogenen Daten und enthält kein Analytics-SDK; das Label im App Store lautet „Keine Daten erfasst". Chats gehen nur an den konfigurierten Server oder bleiben auf dem Gerät. Websuche und Modell-Downloads kontaktieren externe Dienste. Diese Rezension hat den Netzwerkverkehr der App nicht geprüft.',
          },
          {
            q: 'Wie schneidet Chapper im Vergleich zu PocketPal AI ab?',
            a: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review) ist kostenlos, quelloffen und führt Modelle ohne Server auf dem Gerät aus. Chapper ist vor allem ein Client für LM Studio, Ollama und OpenAI-kompatible Server; der On-Device-Modus kostet separat 5,99 €. Wählen Sie PocketPal AI für kostenlosen On-Device-Chat und Chapper, wenn Sie bereits einen lokalen Server betreiben.',
          },
          {
            q: 'Ist Chapper gut bewertet?',
            a: 'Im US App Store hat Chapper 3,3 von 5 Sternen bei 11 Bewertungen. Das ist eine sehr kleine Stichprobe und kein starkes Signal in die eine oder andere Richtung.',
          },
          {
            q: 'Was ist die Funktion „C.A.S.H." in Chapper?',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) ist eine abgeschottete Shell-Umgebung, in der Sie oder ein Modell Befehle auf dem Gerät ausführen können. Sie kam mit Version 1.2.0 und gehört zu Chapper Pro. PromptQuorum hat Funktionsumfang und Sicherheitsgrenzen nicht getestet.',
          },
          {
            q: 'Wie verbinde ich Chapper mit LM Studio?',
            a: 'Laden Sie in LM Studio ein Modell, starten Sie den lokalen Server und aktivieren Sie [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Tragen Sie in Chapper die Netzwerkadresse des Rechners und den Port (Standard 1234) ein, während beide Geräte im selben Netz sind. LM Studio rät, die Authentifizierung zu aktivieren, wenn der Server für andere Geräte erreichbar ist.',
          },
          {
            q: 'Worin unterscheidet sich Chapper von Locally, der App von LM Studio?',
            a: '[Locally](/de/power-local-llm/locally-ai-review) ist die kostenlose App von LM Studio; [LM Link](https://lmstudio.ai/blog/locally-lm-link) verbindet iPhone oder iPad mit LM Studio auf Ihrem Rechner, laut LM Studio Ende-zu-Ende-verschlüsselt, und setzt ein LM-Studio-Konto voraus. Chapper braucht kein Konto und verbindet sich auch mit Ollama, llama.cpp und anderen OpenAI-kompatiblen Servern.',
          },
          {
            q: 'Warum kann die Websuche in Chapper bei entferntem Server langsam sein?',
            a: 'Die Suche in der App läuft auf dem Smartphone, jedes Ergebnis geht zurück an den Rechner zu Hause, der den Prompt erneut verarbeitet; ein Rezensent im App Store berichtete von langen Wartezeiten im Mobilfunknetz. Der Entwickler antwortete, Version 1.4.0 verringere die Zahl der Runden, und riet, die Tools über die MCP-Integrationen von LM Studio auf dem PC laufen zu lassen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Chapper ist eine funktionsreiche Wahl für Leser, die bereits LM Studio oder Ollama betreiben und einen Apple-Client dafür suchen: MCP-Tools, Agentenmodus, Personas, strukturierte Ausgabe und mehrere Exportformate. Die größte Hürde ist die Preisstruktur. Die kostenlose Stufe endet bei 20 Unterhaltungen, Pro kostet 10,99 € und On-Device-Modelle separat 5,99 €, während [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) kostenlos ist und [Private LLM](/de/power-local-llm/private-llm-review) einmalig 5,99 € kostet. Die öffentliche Historie ist kurz: erste Version im März 2026 und 11 Bewertungen im App Store. Wer schon einen lokalen Server hat, testet zuerst die kostenlose Stufe; wer On-Device-Chat mit höchstens einem Kauf will, beginnt mit PocketPal AI oder Private LLM. Seit dem 6. August 2026 ist kein datiertes App-Update erschienen; prüfen Sie vor dem Bezahlen, ob die App noch gepflegt wird.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Chapper im App Store](https://apps.apple.com/de/app/chapper-ai-lm-studio-client/id6760984679) — Preis, In-App-Käufe, Plattformkompatibilität, Bewertungen und Versionshinweise.',
          '[Offizielle Chapper-Website](https://chapper.app/) — Funktionsliste, Backend-Kompatibilität und Datenschutzangaben.',
          '[Prevolut Ltd — Chapper-Produktseite](https://prevolut.uk/products/chapper/) — Preismodell, Limits der kostenlosen Stufe und Unternehmensdetails.',
          '[Chapper-Datenschutzrichtlinie](https://prevolut.uk/products/chapper/privacy) und [Nutzungsbedingungen](https://prevolut.uk/products/chapper/terms) — vollständige rechtliche Bedingungen.',
          '[LM-Studio-Dokumentation: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) und [Ankündigung von LM Link](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, quelloffene, standardmäßig On-Device-Alternative.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine 5,99-€-Festpreis-App, vollständig On-Device mit 140+ kuratierten Modellen.',
          "[Backyard-AI-Rezension (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay-2026) — Dienst eingestellt; die Rezension erklärt, was passiert ist.",
          '[SillyTavern vs. Agnai vs. RisuAI](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — ein Vergleich selbst gehosteter Rollenspiel-Frontends.',
          '[Die besten Local-LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der vollständige iPhone-App-Überblick zur Einordnung von Chapper.',
          '[Das vollständige Local-LLM-Software-Verzeichnis](/de/directory) — ein breiteres Verzeichnis von Local-LLM-Tools über alle Plattformen hinweg.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-es.webp',
    title: 'Chapper: Análisis: Cliente de IA y LM Studio para iPhone, iPad y Mac',
    seoTitle: 'Chapper: Cliente de LM Studio para iPhone y Mac',
    intro:
      'Chapper, de [Prevolut Ltd](https://prevolut.uk/products/chapper/), es una app para iPhone y iPad que permite chatear con modelos de IA locales y autoalojados; como app de iPad también funciona en Mac con Apple Silicon y en Apple Vision Pro. Se descarga gratis con un límite de 20 conversaciones. [Chapper Pro cuesta 10,99 € en un pago único](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679), y ejecutar un modelo en el propio dispositivo en lugar de conectarse a un servidor es otra compra dentro de la app de 5,99 €, según el App Store. Chapper es ante todo un cliente para [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), servidor llama.cpp y endpoints compatibles con OpenAI, con modelos MLX y Apple Foundation Models en el dispositivo como segundo modo. Esta reseña trata los precios, la todavía pequeña base de valoraciones (3,3 de 5 con 11 valoraciones en el App Store de EE. UU.) y la comparación con apps como [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) y [Private LLM](/es/power-local-llm/private-llm-review).',
    metaDescription:
      'Chapper 2026: gratis con límite de 20 chats, 10,99 € Pro de pago único, 5,99 € complemento de inferencia local. Cliente de LM Studio y Ollama para iPhone/iPad/Mac — precios, privacidad y alternativas.',
    twitterDescription:
      'Chapper 2026: una app para iPhone/iPad/Mac para chatear con LM Studio, Ollama y endpoints compatibles con OpenAI, con inferencia en el dispositivo como complemento aparte. Precios, privacidad y comparación con PocketPal AI y Private LLM.',
    audience:
      'Usuarios de iPhone, iPad y Mac que ya ejecutan LM Studio u Ollama en un ordenador y quieren un cliente móvil nativo, o que están decidiendo entre el modelo de precios escalonado de Chapper (gratis/Pro/en el dispositivo) y apps totalmente en el dispositivo como PocketPal AI o Private LLM.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'iPad (iPadOS 17+)', 'Mac con Apple Silicon (M1 o posterior)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Aviso: no hay ninguna actualización fechada de la app desde el 6 de agosto de 2026 (versión 1.3.1 en el App Store), así que Chapper podría estar sin mantenimiento. Compruébalo antes de depender de ella. El desarrollador indica la versión 1.4.0 sin fecha de lanzamiento.** **Chapper es una app para iPhone y iPad que puedes probar gratis, de [Prevolut Ltd](https://prevolut.uk/products/chapper/), pensada sobre todo como cliente de LM Studio, Ollama, servidor llama.cpp y endpoints compatibles con OpenAI; Chapper Pro cuesta 10,99 € una sola vez y la inferencia en el dispositivo es una compra aparte de 5,99 €.** El nivel gratuito se limita a 20 conversaciones. La web del desarrollador describe la versión 1.4.0, con un modo agente y el paquete Chapper Pro Suite que reúne ambas compras. Si quieres ejecutar un modelo en el teléfono gratis y sin servidor, compara con [PocketPal AI](/es/power-local-llm/pocketpal-ai-review). PromptQuorum no ha probado Chapper.',
    quickAnswerTop: {
      es: {
        question: '¿Chapper es lo mismo que ejecutar un modelo de IA totalmente en el iPhone?',
        answer:
          'De forma predeterminada, no. Chapper es sobre todo un cliente que conecta tu iPhone o iPad con LM Studio, Ollama, un servidor llama.cpp o un endpoint compatible con OpenAI en otro equipo. La inferencia en el dispositivo es una compra aparte de 5,99 €. La app es gratuita con 20 conversaciones y Chapper Pro cuesta 10,99 € una sola vez.',
        bullets: [
          'Gratis hasta 20 conversaciones; Chapper Pro es un pago único de 10,99 €.',
          'La inferencia en el dispositivo es una compra aparte de 5,99 € que Pro no incluye.',
          'Backends: LM Studio, Ollama, servidor llama.cpp y APIs compatibles con OpenAI.',
          'App de iPhone y iPad, también en Mac con Apple Silicon y Vision Pro; sin app para Android ni Windows.',
          'El desarrollador afirma que no hay cuenta ni recogida de datos; iCloud es opcional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es Chapper', anchor: 'what-is-chapper' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Precios: nivel gratuito, Pro y el complemento en el dispositivo', anchor: 'pricing' },
      { label: 'Backends y modelos compatibles', anchor: 'models-and-backends' },
      { label: 'Plataformas: iPhone, iPad, Mac y Vision Pro', anchor: 'platforms' },
      { label: 'Privacidad: qué recopila Chapper y qué no', anchor: 'privacy' },
      { label: 'Historia de la empresa y versiones', anchor: 'history' },
      { label: 'Ventajas y limitaciones', anchor: 'tradeoffs' },
      { label: 'Chapper frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'A quién le conviene Chapper', anchor: 'who-should-use' },
      { label: 'A quién no le conviene Chapper', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper es una app gratuita con nivel de prueba y Pro por 10,99 € para iPhone/iPad/Mac de Prevolut Ltd, diseñada principalmente como cliente para LM Studio, Ollama, servidor llama.cpp y endpoints compatibles con OpenAI, con inferencia real en el dispositivo como complemento aparte por 5,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa primero en Chapper como una app de control remoto para modelos de IA que se ejecutan en tu Mac o PC (mediante LM Studio u Ollama), y en segundo lugar como una app de chat en el dispositivo si pagas extra para desbloquear la inferencia local — no es una app de una sola compra que funcione en el dispositivo de principio a fin como algunas competidoras.',
          },
        ],
        items: [
          'Precio: gratis con límite de 20 conversaciones; [Chapper Pro cuesta 10,99 €](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679) de pago único; la inferencia local en el dispositivo es una compra aparte dentro de la app por 5,99 €, según el listado actual de la App Store.',
          'Plataformas: iPhone (iOS 17+), iPad (iPadOS 17+) y la app de iPad en Mac con Apple Silicon (macOS 14+) y Apple Vision Pro (visionOS 1.0+). Sin app para Android ni Windows.',
          'Desarrollador: [Prevolut Ltd](https://prevolut.uk/products/chapper/), una empresa registrada en el Reino Unido (Companies House n.º 17058766) — sin relación con la app bancaria Revolut pese al nombre similar.',
          'Backends: funciona de forma nativa con LM Studio, Ollama, servidor llama.cpp y cualquier API compatible con OpenAI; el soporte en el dispositivo usa el framework MLX de Apple y, cuando está disponible, Apple Foundation Models.',
          'Funciones: modo agente (versión 1.4.0), herramientas MCP, el shell aislado «C.A.S.H.», personas, salida JSON estructurada, exportación a TXT, PDF, HTML, Markdown, JSON, CSV y XML, texto a voz y un laboratorio de peticiones API.',
          'Privacidad: según el desarrollador no hace falta cuenta y no se recogen datos; los chats se quedan en el dispositivo o van al servidor que configures, y la sincronización con iCloud es opcional.',
          'Pocas valoraciones: 3,3 de 5 estrellas con 11 valoraciones en el App Store de EE. UU., una muestra demasiado pequeña para sacar conclusiones firmes.',
          'Última actualización fechada de la app: versión 1.3.1 del 6 de agosto de 2026 (App Store). El desarrollador indica la versión 1.4.0 sin fecha de lanzamiento. La primera versión salió el 31 de marzo de 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Qué es Chapper',
        content: [
          '**Chapper es una app nativa de Apple, listada en la App Store como "Chapper: AI & LM Studio Client", diseñada para conectar iPhone, iPad y Mac con modelos de IA — ya sea en el dispositivo o en un servidor que tú controlas.** Su identidad principal, reflejada en su propio nombre en la App Store, es la de un cliente para [LM Studio](https://lmstudio.ai/): ejecutas un modelo en un Mac o PC con LM Studio, Ollama o un servidor llama.cpp, y Chapper ofrece una interfaz móvil nativa para chatear con él desde tu teléfono o tablet.',
          'La desarrolla [Prevolut Ltd](https://prevolut.uk/products/chapper/), una empresa registrada en Inglaterra y Gales (número 17058766 de Companies House). El nombre se parece al de la app bancaria Revolut, pero son empresas sin relación.',
          'La inferencia en el dispositivo — ejecutar un modelo directamente en el teléfono o Mac sin servidor involucrado — también es compatible, usando el framework MLX de Apple y, cuando está disponible, los propios Apple Foundation Models. Sin embargo, según la lista actual de compras dentro de la app en la App Store, esa capacidad se vende como una compra aparte de "On Device Local Inference" en lugar de venir incluida automáticamente en la app base o en el nivel Pro. Los lectores que quieran una app que funcione en el dispositivo por defecto, sin desbloqueo aparte, deberían sopesar esto frente a apps totalmente locales como [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private LLM](/es/power-local-llm/private-llm-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Empezar con Chapper difiere según si piensas conectarte a un servidor o ejecutar un modelo en el dispositivo.** En ningún caso se requiere crear una cuenta.',
        ],
        numberedItems: [
          {
            title: 'Descarga la app',
            whyItMatters: 'Consigue [Chapper gratis en la App Store de Apple](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679). El nivel gratuito permite probar la app con un límite de 20 conversaciones antes de decidir si comprar Pro.',
          },
          {
            title: 'Decide: basado en servidor o en el dispositivo',
            whyItMatters: 'Si ya usas [LM Studio](https://lmstudio.ai/) u [Ollama](https://ollama.com/) en un Mac o PC, conecta Chapper a la dirección de ese servidor para el camino más rápido a un chat funcional. Si quieres que el modelo se ejecute directamente en tu teléfono sin un ordenador aparte, necesitas la compra adicional dentro de la app de "On Device Local Inference" por 5,99 €.',
          },
          {
            title: 'Conecta un backend o elige un modelo',
            whyItMatters: 'Para el modo servidor, carga un modelo en LM Studio, inicia su servidor local y activa [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Después introduce en Chapper la dirección de red del equipo y el puerto (1234 por defecto). Ollama, llama.cpp y los endpoints compatibles con OpenAI se conectan igual. Para el modo en el dispositivo, elige el Foundation Model de Apple o descarga un modelo MLX.',
          },
          {
            title: 'Decide sobre Pro',
            whyItMatters: 'El límite de 20 conversaciones basta para saber si te encaja. [Chapper Pro (10,99 €, pago único)](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679) quita el límite y añade, según el desarrollador, herramientas MCP en el chat, C.A.S.H., visión en directo, memoria a largo plazo, todos los formatos de exportación, muestreo avanzado, salida estructurada y sincronización con iCloud. No incluye modelos en el dispositivo.',
          },
          {
            title: 'Opcional: activa la sincronización con iCloud',
            whyItMatters: 'La sincronización con iCloud es opcional. Según la política de privacidad, guarda las conversaciones en la base de datos privada de iCloud de tu propia cuenta de Apple, y Prevolut no tiene acceso.',
          },
        ],
        note: 'Los precios, el reparto entre Pro y la compra de inferencia en el dispositivo y los modelos admitidos pueden cambiar con las actualizaciones. Confirma los datos en la app o en [chapper.app](https://chapper.app/) antes de comprar.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios: nivel gratuito, Pro y el complemento en el dispositivo',
        itemHeadings: true,
        content: [
          '**Chapper ofrece dos compras principales de pago único sobre una app gratuita.** Chapper Pro cubre el trabajo con tus propios servidores y Local On-Device Inference los modelos en el dispositivo. El desarrollador ofrece además Chapper Pro Suite, que reúne ambas. Los precios son los del [App Store](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679) en España; otros países pagan en su moneda.',
        ],
        columns: ['Nivel', 'Precio', 'Qué desbloquea'],
        rows: [
          {
            'Nivel': 'Gratis',
            'Precio': '0 €',
            'Qué desbloquea': 'Funciones de chat básicas, limitadas a 20 conversaciones',
          },
          {
            'Nivel': 'Chapper Pro',
            'Precio': '10,99 € (pago único)',
            'Qué desbloquea': 'Chats ilimitados, MCP, C.A.S.H., visión en directo, memoria, analíticas, iCloud y todas las exportaciones',
          },
          {
            'Nivel': 'On Device Local Inference',
            'Precio': '5,99 € (pago único, aparte de Pro)',
            'Qué desbloquea': 'Apple Foundation Models y modelos MLX descargables en el dispositivo; no forma parte de Pro',
          },
          {
            'Nivel': 'Chapper Pro Suite',
            'Precio': 'Se muestra en la app',
            'Qué desbloquea': 'Pro y Local On-Device Inference en una sola compra',
          },
          {
            'Nivel': 'Propinas "Tea"',
            'Precio': '0,99–49,99 €',
            'Qué desbloquea': 'Propinas únicas opcionales al desarrollador; sin desbloqueo funcional',
          },
        ],
        note: 'Prevolut describe las compras como pagos únicos, sin suscripción. Según el desarrollador, la Suite cuesta menos que ambas compras por separado en muchas regiones; su precio no aparecía entre las compras dentro de la app en el App Store. Los precios pueden cambiar: consulta el [App Store](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'Backends y modelos compatibles',
        content: [
          '**La principal superficie de integración de Chapper son los backends remotos, no una biblioteca curada de modelos en el dispositivo.** Según el propio sitio del desarrollador, "funciona de forma nativa con LM Studio, Ollama, servidor llama.cpp y cualquier API compatible con OpenAI" — puedes apuntar Chapper a cualquier endpoint que hable ese protocolo, incluido un servidor autoalojado en tu propia red.',
          'Con la compra de inferencia en el dispositivo, Chapper ejecuta **Apple Foundation Models** en equipos compatibles con Apple Intelligence y modelos **MLX** descargables. El desarrollador cita Gemma, Qwen, Llama, Mistral y GLM entre las familias con llamada a herramientas; los modelos se bajan de Hugging Face y luego funcionan sin conexión. No publica un catálogo fijo, a diferencia de la biblioteca de más de 140 modelos de Private LLM.',
          'Como la calidad y la velocidad del modelo en la vía basada en servidor dependen por completo de lo que ejecutes en LM Studio u Ollama en tu propia máquina, Chapper en sí no marca el techo de la capacidad del modelo como lo haría una app totalmente en el dispositivo — es una capa de transporte e interfaz, mientras tu propio hardware realiza la inferencia real.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plataformas: iPhone, iPad, Mac y Vision Pro',
        itemHeadings: true,
        columns: ['Plataforma', 'Qué esperar', 'Nota importante'],
        rows: [
          {
            'Plataforma': 'iPhone',
            'Qué esperar': 'Requiere iOS 17.0 o posterior, según el listado de la App Store.',
            'Nota importante': 'El chat basado en servidor (LM Studio/Ollama) necesita una ruta de red hasta ese servidor; el chat en el dispositivo necesita el complemento aparte de 5,99 €.',
          },
          {
            'Plataforma': 'iPad',
            'Qué esperar': 'Requiere iPadOS 17.0 o posterior; misma app y funciones que en iPhone.',
            'Nota importante': 'Según el desarrollador, la versión 1.4.0 muestra en iPad la lista de chats y la conversación lado a lado.',
          },
          {
            'Plataforma': 'Mac',
            'Qué esperar': 'Funciona como app de iPad; requiere macOS 14.0 o posterior y un chip Apple M1 o superior.',
            'Nota importante': 'El App Store indica: «Diseñada para iPad. No verificada para macOS».',
          },
          {
            'Plataforma': 'Apple Vision Pro',
            'Qué esperar': 'Funciona como app de iPad; visionOS 1.0 o posterior.',
            'Nota importante': 'Este análisis no probó de forma independiente la experiencia en Vision Pro; considérela como compatibilidad listada en la App Store, no como una función verificada en la práctica.',
          },
          {
            'Plataforma': 'Android, Windows, Linux',
            'Qué esperar': 'No hay app oficial en Google Play, la Microsoft Store ni ningún repositorio de paquetes de Linux.',
            'Nota importante': 'Para un cliente similar en Android, mira [RikkaHub](https://github.com/rikkahub/rikkahub) o [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad: qué recopila Chapper y qué no',
        content: [
          '**Según Prevolut Ltd, Chapper no necesita cuenta ni recoge datos.** Su política de privacidad indica que las conversaciones se quedan en el dispositivo o van al servidor que configures, y que iCloud es opcional. Algunas funciones, como la búsqueda web y las descargas de modelos, sí contactan servicios externos.',
        ],
        items: [
          '**No se requiere cuenta.** Puedes descargar y usar Chapper, incluidas las compras dentro de la app a través del flujo de compra estándar de Apple, sin crear un perfil específico de Chapper.',
          '**Sin rastreo de terceros, según la descripción del desarrollador en el App Store.** Esta reseña se basa en esa afirmación, no en una auditoría independiente del tráfico de red de la app de código cerrado.',
          '**La sincronización con iCloud es opcional.** Según el desarrollador, las conversaciones sincronizadas van a la base de datos privada de iCloud de tu cuenta de Apple, no a Prevolut.',
          '**Las conexiones a servidor envían datos al endpoint que configures.** Si conectas Chapper a una API compatible con OpenAI de terceros o alojada en la nube en lugar de tu propio servidor local LM Studio/Ollama, tus prompts van a ese endpoint bajo sus propios términos de privacidad — esto es una propiedad general del modelo cliente/servidor, no específica de Chapper.',
          '**Algunas funciones usan internet.** La búsqueda web envía consultas al proveedor que elijas (DuckDuckGo, Brave Search o Google) y los modelos se descargan de Hugging Face, según la política de privacidad.',
          '**La política de privacidad y los términos están publicados** en [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) y [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — léalos directamente para conocer los términos legales actuales y completos, en lugar de depender solo del texto de marketing.',
        ],
      },
      history: {
        id: 'history',
        title: 'Historia de la empresa y versiones',
        content: [
          '**Chapper lo desarrolla [Prevolut Ltd](https://prevolut.uk/products/chapper/), registrada en Inglaterra y Gales con el número 17058766.** La app apareció en el App Store el 31 de marzo de 2026.',
        ],
        items: [
          '**Versión 1.2.0.** Añadió el flujo de shell C.A.S.H., JSON Lab, visión y subida de archivos.',
          '**Versión 1.3.0 (20 de mayo).** Añadió modelos en el dispositivo y Apple Foundation Models; la 1.3.1 llegó el 6 de agosto de 2026.',
          '**Versión 1.4.0.** Modo agente con hasta 20 rondas de herramientas por respuesta, llamada a herramientas en el dispositivo, respuestas en segundo plano en iOS 26 y la Pro Suite, según el desarrollador.',
        ],
        note: 'Las fechas hasta la 1.3.1 proceden del historial de versiones del App Store. El desarrollador no ha publicado la fecha de lanzamiento de la 1.4.0; el App Store aún mostraba la 1.3.1 al actualizar esta reseña.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y limitaciones',
        columns: ['Ventaja', 'Qué significa en uso real', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'Nivel gratuito para probar',
            'Qué significa en uso real': 'Puedes probar la interfaz y una conexión a servidor antes de gastar dinero.',
            'Limitación / advertencia': 'Limitado a 20 conversaciones, y la inferencia en el dispositivo no está disponible en absoluto en el nivel gratuito.',
          },
          {
            'Ventaja': 'Amplia compatibilidad de backends',
            'Qué significa en uso real': 'Funciona con LM Studio, Ollama, servidor llama.cpp y cualquier endpoint compatible con OpenAI — flexible para quien ya tenga un servidor local.',
            'Limitación / advertencia': 'La calidad y velocidad del modelo dependen por completo del servidor al que te conectes, no de la app en sí.',
          },
          {
            'Ventaja': 'Nivel Pro rico en funciones',
            'Qué significa en uso real': 'Herramientas MCP, personas, memoria a largo plazo, salida JSON estructurada y varios formatos de exportación cubren usos avanzados.',
            'Limitación / advertencia': 'Pro cuesta 10,99 € y los modelos en el dispositivo son una compra aparte de 5,99 €.',
          },
          {
            'Ventaja': 'No requiere cuenta',
            'Qué significa en uso real': 'Instala y empieza a chatear sin registrarte en nada.',
            'Limitación / advertencia': 'Al ser una app de código cerrado, la afirmación de "sin rastreo de terceros" descansa en la declaración del propio desarrollador, no en una revisión de código independiente.',
          },
          {
            'Ventaja': 'App nativa de Apple, pulida',
            'Qué significa en uso real': 'Funciona en iPhone y iPad, y como app de iPad en Mac con Apple Silicon y Vision Pro.',
            'Limitación / advertencia': 'Solo para Apple — sin versión de Android o Windows, a diferencia de algunas competidoras de tipo servidor-cliente.',
          },
          {
            'Ventaja': 'Precios escalonados y flexibles',
            'Qué significa en uso real': 'Los usuarios que solo necesitan la función de cliente-servidor pueden saltarse por completo el complemento en el dispositivo de 5,99 €.',
            'Limitación / advertencia': 'Gratis, Pro, dispositivo y Suite se comparan peor que un precio único; Pro no incluye el modo en el dispositivo.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio', 'Acceso a modelos', 'Diferencia clave'],
        rows: [
          {
            'App': 'Chapper',
            'Plataformas': 'iPhone/iPad (también Mac, Vision Pro)',
            'Precio': 'Gratis (20 chats) / Pro 10,99 € / dispositivo 5,99 €',
            'Acceso a modelos': 'LM Studio, Ollama, llama.cpp, compatible OpenAI; MLX en el dispositivo (de pago)',
            'Diferencia clave': 'Sobre todo cliente de servidor; el modo local es otra compra',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone/iPad/Android',
            'Precio': 'Gratis, código abierto; compra Plus opcional',
            'Acceso a modelos': 'Cualquier archivo GGUF, en el dispositivo',
            'Diferencia clave': 'En el dispositivo desde el inicio, sin servidor',
          },
          {
            'App': '[Locally](/es/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Precio': 'Gratis',
            'Acceso a modelos': 'Modelos MLX en el dispositivo; LM Studio de tu equipo con LM Link',
            'Diferencia clave': 'App del propio LM Studio; LM Link exige cuenta de LM Studio',
          },
          {
            'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Precio': '5,99 € pago único',
            'Acceso a modelos': 'Más de 140 modelos seleccionados en el dispositivo',
            'Diferencia clave': 'Un precio fijo, solo en el dispositivo',
          },
          {
            'App': '[Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'Plataformas': 'Cerrado',
            'Precio': 'No disponible',
            'Acceso a modelos': 'No disponible',
            'Diferencia clave': 'Era una app de rol; la reseña explica el cierre',
          },
          {
            'App': '[SillyTavern vs. Agnai vs. RisuAI](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'Plataformas': 'Interfaces web autoalojadas',
            'Precio': 'Gratis, código abierto',
            'Acceso a modelos': 'Backends locales o en la nube, fichas de personaje',
            'Diferencia clave': 'Ecosistema de rol, no una app móvil nativa',
          },
          {
            'App': '[LLM Farm](/es/power-local-llm/llm-farm-review)',
            'Plataformas': 'iOS/macOS',
            'Precio': 'Gratis, código abierto',
            'Acceso a modelos': 'GGUF vía llama.cpp, en el dispositivo',
            'Diferencia clave': 'No está en App Store ni TestFlight; sin actualizar desde el 30 de enero de 2026',
          },
          {
            'App': '[Layla](/es/power-local-llm/layla-review)',
            'Plataformas': 'iOS/Android',
            'Precio': '22,99 € más compras en la app',
            'Acceso a modelos': 'GGUF en el dispositivo; rol, más de 100 voces',
            'Diferencia clave': 'App de compañía multiplataforma; cuesta más que Chapper',
          },
          {
            'App': '[Maid](/es/power-local-llm/maid-review)',
            'Plataformas': 'Android',
            'Precio': 'Gratis, código abierto (MIT)',
            'Acceso a modelos': 'GGUF en el dispositivo; remoto Ollama, OpenAI, Anthropic y otros',
            'Diferencia clave': 'Local y remoto, solo Android desde la versión 3.0.0',
          },
          {
            'App': '[RikkaHub](/es/power-local-llm/rikkahub-review)',
            'Plataformas': 'Android',
            'Precio': 'Gratis, código abierto',
            'Acceso a modelos': 'APIs en la nube o tu servidor Ollama/LM Studio',
            'Diferencia clave': 'Cliente Android para conectar a servidores; sin modelos locales',
          },
          {
            'App': '[AnythingLLM Mobile](/es/power-local-llm/anythingllm-mobile-review)',
            'Plataformas': 'Android (no está en App Store)',
            'Precio': 'Gratis, código abierto',
            'Acceso a modelos': 'GGUF en el dispositivo o tu instancia AnythingLLM',
            'Diferencia clave': 'Para espacios de AnythingLLM, no es un cliente general',
          },
        ],
        note: 'Las plataformas, precios y funciones de otras apps cambian a menudo; revisa cada ficha antes de decidir. PromptQuorum no ha probado Chapper frente a estas apps.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene Chapper',
        items: [
          '**Quienes ya usan LM Studio u Ollama en un Mac o PC.** El valor central de Chapper es una interfaz móvil para un servidor que ya tienes en marcha; para eso está pensada sobre todo.',
          '**Usuarios de Apple que quieren una app para chat con servidor y en el dispositivo.** Requiere ambas compras (o la Pro Suite) y cubre más flujos que una app de un solo propósito.',
          '**Usuarios avanzados que quieren herramientas MCP, personas y salida JSON estructurada.** El nivel Pro tiene una larga lista de funciones, útil para automatizar tu configuración de IA local.',
          '**Quienes aceptan una app joven.** Con 11 valoraciones en el App Store de EE. UU. y primera versión en marzo de 2026, el historial público es corto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'A quién no le conviene Chapper',
        items: [
          '**Quienes quieren una sola compra y chat en el dispositivo sin servidor.** Chapper vende la inferencia local aparte de Pro y está pensada sobre todo para servidores. [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) (gratis) o [Private LLM](/es/power-local-llm/private-llm-review) (5,99 € de pago único) encajan mejor.',
          '**Usuarios de Android, Windows o Linux.** Chapper no tiene app oficial en ninguna de estas plataformas — considera [RikkaHub](https://github.com/rikkahub/rikkahub), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) o [AnythingLLM Mobile](https://anythingllm.com/mobile) en su lugar.',
          '**Lectores que quieren un catálogo grande, nombrado y curado de modelos en el dispositivo.** Ni el listado de la App Store ni el sitio del desarrollador publican una lista fija de modelos comparable a los más de 140 modelos curados de Private LLM; la selección en el dispositivo depende en cambio del ecosistema MLX/Foundation Models de Apple.',
          '**Quienes buscan un largo historial público.** Chapper está en el App Store desde marzo de 2026 con 11 valoraciones; Private LLM lo está desde 2023.',
          "**Lectores que quieren específicamente funciones de roleplay o tarjetas de personaje.** Chapper es un cliente de chat/API de uso general, no una app de chat de personajes: las herramientas comparadas en [SillyTavern vs. Agnai vs. RisuAI](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) están hechas justo para ese uso.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto cuesta Chapper?',
            a: 'Chapper se descarga gratis con un límite de 20 conversaciones. [Chapper Pro es un pago único de 10,99 €](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679) y Local On-Device Inference es otro pago único de 5,99 €, según el App Store en España. También hay una Pro Suite con ambos; su precio se muestra en la app.',
          },
          {
            q: '¿Chapper ejecuta modelos de IA por completo en mi iPhone?',
            a: 'Solo con la compra aparte Local On-Device Inference de 5,99 €, que usa modelos MLX y, en equipos compatibles, Apple Foundation Models. Si no, Chapper se conecta a LM Studio, Ollama, un servidor llama.cpp o un endpoint compatible con OpenAI que se ejecuta en otro lugar.',
          },
          {
            q: '¿Quién desarrolla Chapper?',
            a: 'Chapper es desarrollada por [Prevolut Ltd](https://prevolut.uk/products/chapper/), una empresa registrada en Inglaterra y Gales (número de Companies House 17058766). No tiene relación con la app bancaria Revolut pese al nombre similar.',
          },
          {
            q: '¿Está Chapper disponible en Android o Windows?',
            a: 'No. Chapper está desarrollada exclusivamente para iPhone (iOS 17+), iPad (iPadOS 17+), Mac (macOS 14+, Apple Silicon) y Apple Vision Pro. No existe versión oficial para Android, Windows o Linux.',
          },
          {
            q: '¿Qué backends admite Chapper?',
            a: 'Según el propio sitio del desarrollador, Chapper "funciona de forma nativa con LM Studio, Ollama, servidor llama.cpp y cualquier API compatible con OpenAI". También puedes apuntarla a un servidor autoalojado en tu propia red.',
          },
          {
            q: '¿Chapper requiere una cuenta?',
            a: 'No. El desarrollador afirma que no se requiere cuenta, y Chapper se usa sin ningún tipo de registro — incluidas las compras dentro de la app, que pasan por el flujo de compra estándar de Apple.',
          },
          {
            q: '¿Chapper recopila mis datos?',
            a: 'La política de privacidad de Prevolut indica que Chapper no recoge datos personales ni incluye SDK de analítica, y la etiqueta del App Store dice «Datos no recopilados». Los chats van solo al servidor que configures o se quedan en el dispositivo. La búsqueda web y las descargas de modelos sí contactan servicios externos. Esta reseña no ha auditado el tráfico de red de la app.',
          },
          {
            q: '¿Cómo se compara Chapper con PocketPal AI?',
            a: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review) es gratis, de código abierto y ejecuta modelos en el dispositivo sin servidor. Chapper es sobre todo un cliente para LM Studio, Ollama y servidores compatibles con OpenAI; su modo local es una compra aparte de 5,99 €. Elige PocketPal AI para chat local gratuito y Chapper si ya tienes un servidor local.',
          },
          {
            q: '¿Chapper tiene buenas reseñas?',
            a: 'En el App Store de EE. UU., Chapper tiene 3,3 de 5 estrellas con 11 valoraciones. Es una muestra muy pequeña y no es una señal fuerte en ningún sentido.',
          },
          {
            q: '¿Qué es la función "C.A.S.H." en Chapper?',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) es un entorno de shell aislado en el que tú o un modelo podéis ejecutar comandos en el dispositivo. Llegó con la versión 1.2.0 y forma parte de Chapper Pro. PromptQuorum no ha probado sus capacidades ni sus límites de seguridad.',
          },
          {
            q: '¿Cómo conecto Chapper a LM Studio?',
            a: 'En LM Studio, carga un modelo, inicia el servidor local y activa [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). En Chapper, introduce la dirección de red del equipo y el puerto (1234 por defecto) con ambos dispositivos en la misma red. LM Studio aconseja activar la autenticación cuando el servidor es accesible desde otros dispositivos.',
          },
          {
            q: '¿En qué se diferencia Chapper de Locally, la app de LM Studio?',
            a: '[Locally](/es/power-local-llm/locally-ai-review) es la app gratuita de LM Studio; su función [LM Link](https://lmstudio.ai/blog/locally-lm-link) conecta un iPhone o iPad con LM Studio en tu equipo, con cifrado de extremo a extremo según LM Studio, y requiere una cuenta de LM Studio. Chapper no pide cuenta y también se conecta a Ollama, llama.cpp y otros servidores compatibles con OpenAI.',
          },
          {
            q: '¿Por qué la búsqueda web de Chapper puede ser lenta con un servidor remoto?',
            a: 'La búsqueda de la app se ejecuta en el teléfono, así que cada resultado vuelve al equipo de casa, que procesa de nuevo el prompt; un usuario del App Store describió largas esperas con datos móviles. El desarrollador respondió que la versión 1.4.0 reduce esas idas y vueltas y sugirió ejecutar las herramientas en el PC con las integraciones MCP de LM Studio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Chapper es una opción con muchas funciones para quien ya usa LM Studio u Ollama y quiere un cliente en Apple: herramientas MCP, modo agente, personas, salida estructurada y varios formatos de exportación. El principal obstáculo es la estructura de precios. El nivel gratuito se detiene en 20 conversaciones, Pro cuesta 10,99 € y los modelos en el dispositivo 5,99 € aparte, mientras que [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) es gratis y [Private LLM](/es/power-local-llm/private-llm-review) cuesta 5,99 € una sola vez. El historial público es corto: primera versión en marzo de 2026 y 11 valoraciones. Si ya tienes un servidor local, prueba primero el nivel gratuito; si quieres chat en el dispositivo con una compra como mucho, empieza por PocketPal AI o Private LLM. No ha aparecido ninguna actualización fechada desde el 6 de agosto de 2026: comprueba que la app siga mantenida antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Chapper en la App Store](https://apps.apple.com/es/app/chapper-ai-lm-studio-client/id6760984679) — precio, compras dentro de la app, compatibilidad de plataformas, valoraciones y notas de versión.',
          '[Sitio oficial de Chapper](https://chapper.app/) — lista de funciones, compatibilidad de backends y afirmaciones de privacidad.',
          '[Prevolut Ltd — página de producto de Chapper](https://prevolut.uk/products/chapper/) — modelo de precios, límites del nivel gratuito y datos de la empresa.',
          '[Política de privacidad](https://prevolut.uk/products/chapper/privacy) y [términos de servicio](https://prevolut.uk/products/chapper/terms) de Chapper — términos legales completos.',
          '[Documentación de LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) y [anuncio de LM Link](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una alternativa gratuita, de código abierto y en el dispositivo por defecto.',
          '[Análisis de Private LLM](/es/power-local-llm/private-llm-review) — una app de Apple con precio fijo de 5,99 €, totalmente en el dispositivo, con más de 140 modelos curados.',
          "[Análisis de Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay-2026) — servicio cerrado; el análisis explica lo que pasó.",
          '[SillyTavern vs. Agnai vs. RisuAI](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — una comparación de interfaces de roleplay autoalojadas.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen completo de apps para iPhone que da contexto sobre dónde encaja Chapper.',
          '[El directorio completo de software de LLM local](/es/directory) — un directorio más amplio de herramientas de LLM local en todas las plataformas.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-fr.webp',
    title: 'Avis Chapper: client IA et LM Studio pour iPhone, iPad et Mac',
    seoTitle: 'Avis Chapper: client LM Studio pour iPhone et Mac',
    intro:
      'Chapper, éditée par [Prevolut Ltd](https://prevolut.uk/products/chapper/), est une application iPhone et iPad pour discuter avec des modèles d’IA locaux ou auto-hébergés ; en version iPad, elle fonctionne aussi sur les Mac Apple Silicon et l’Apple Vision Pro. Elle est gratuite avec une limite de 20 conversations. [Chapper Pro coûte 10,99 € en une fois](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679), et l’exécution d’un modèle sur l’appareil plutôt que sur un serveur est un autre achat intégré à 5,99 €, selon l’App Store. Chapper est avant tout un client pour [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), un serveur llama.cpp et les points de terminaison compatibles OpenAI, avec les modèles MLX et Apple Foundation Models sur l’appareil en second mode. Cet avis porte sur les tarifs, les notes encore peu nombreuses (3,3 sur 5 pour 11 notes sur l’App Store américain) et la comparaison avec [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) et [Private LLM](/fr/power-local-llm/private-llm-review).',
    metaDescription:
      'Avis Chapper 2026 : gratuit avec limite de 20 conversations, Pro à 10,99 € en achat unique, module d\'inférence locale à 5,99 €. Client LM Studio et Ollama pour iPhone/iPad/Mac — prix, confidentialité et alternatives.',
    twitterDescription:
      'Avis Chapper 2026 : une application iPhone/iPad/Mac pour discuter avec LM Studio, Ollama et des points de terminaison compatibles OpenAI, avec l\'inférence locale vendue en module séparé. Prix, confidentialité et comparaison avec PocketPal AI et Private LLM.',
    audience:
      'Utilisateurs iPhone, iPad et Mac qui font déjà tourner LM Studio ou Ollama sur un ordinateur et veulent un client mobile natif, ou qui hésitent entre le modèle tarifaire à paliers de Chapper (gratuit/Pro/local) et des applications entièrement locales comme PocketPal AI ou Private LLM.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'iPad (iPadOS 17+)', 'Mac Apple Silicon (M1 ou ultérieur)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Attention : aucune mise à jour datée de l’application depuis le 6 août 2026 (version 1.3.1 sur l’App Store), Chapper n’est donc peut-être plus maintenue. Vérifiez avant de compter dessus. L’éditeur indique la version 1.4.0 sans date de sortie.** **Chapper est une application iPhone et iPad à essayer gratuitement, éditée par [Prevolut Ltd](https://prevolut.uk/products/chapper/) et conçue surtout comme client de LM Studio, Ollama, llama.cpp et des points de terminaison compatibles OpenAI ; Chapper Pro coûte 10,99 € en une fois et l’inférence sur l’appareil est un achat séparé à 5,99 €.** L’offre gratuite s’arrête à 20 conversations. Le site de l’éditeur décrit la version 1.4.0, avec un mode agent et le pack Chapper Pro Suite qui réunit les deux achats. Pour exécuter un modèle sur votre téléphone gratuitement et sans serveur, comparez avec [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review). PromptQuorum n’a pas testé Chapper.',
    quickAnswerTop: {
      fr: {
        question: 'Chapper revient-elle à faire tourner un modèle d\'IA entièrement sur son iPhone ?',
        answer:
          'Pas par défaut. Chapper est surtout un client qui relie votre iPhone ou iPad à LM Studio, Ollama, un serveur llama.cpp ou un point de terminaison compatible OpenAI sur une autre machine. L’inférence sur l’appareil est un achat séparé à 5,99 €. L’application est gratuite jusqu’à 20 conversations et Chapper Pro coûte 10,99 € une fois.',
        bullets: [
          'Gratuit jusqu’à 20 conversations ; Chapper Pro est un achat unique à 10,99 €.',
          'L’inférence sur l’appareil est un achat séparé à 5,99 €, non compris dans Pro.',
          'Backends : LM Studio, Ollama, serveur llama.cpp et API compatibles OpenAI.',
          'App iPhone et iPad, aussi sur Mac Apple Silicon et Vision Pro ; pas d’app Android ni Windows.',
          'Selon l’éditeur, aucun compte ni collecte de données ; iCloud est facultatif.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que Chapper', anchor: 'what-is-chapper' },
      { label: 'Prise en main', anchor: 'how-to-get-started' },
      { label: 'Tarifs : palier gratuit, Pro et le module local', anchor: 'pricing' },
      { label: 'Backends et modèles pris en charge', anchor: 'models-and-backends' },
      { label: 'Plateformes : iPhone, iPad, Mac et Vision Pro', anchor: 'platforms' },
      { label: 'Confidentialité : ce que Chapper collecte ou non', anchor: 'privacy' },
      { label: 'Historique de l\'entreprise et des versions', anchor: 'history' },
      { label: 'Avantages et limites', anchor: 'tradeoffs' },
      { label: 'Chapper face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Pour qui Chapper est adaptée', anchor: 'who-should-use' },
      { label: 'Pour qui Chapper n\'est pas adaptée', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'En bref',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper est une application gratuite avec palier Pro à 10,99 € pour iPhone/iPad/Mac, éditée par Prevolut Ltd, conçue avant tout comme client pour LM Studio, Ollama, un serveur llama.cpp et des points de terminaison compatibles OpenAI, l\'inférence réellement locale étant un module séparé à 5,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez d\'abord Chapper comme une télécommande pour des modèles d\'IA qui tournent sur votre Mac ou PC (via LM Studio ou Ollama), et seulement ensuite comme une application de chat locale si vous payez en plus pour débloquer l\'inférence sur l\'appareil — ce n\'est pas une application à achat unique entièrement locale comme certaines concurrentes.',
          },
        ],
        items: [
          'Prix : gratuit avec limite de 20 conversations ; [Chapper Pro coûte 10,99 €](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679) en achat unique ; l\'inférence locale sur l\'appareil est un achat intégré séparé à 5,99 €, selon la fiche App Store actuelle.',
          'Plateformes : iPhone (iOS 17+), iPad (iPadOS 17+) et l’app iPad sur Mac Apple Silicon (macOS 14+) et Apple Vision Pro (visionOS 1.0+). Pas d’app Android ni Windows.',
          'Éditeur : [Prevolut Ltd](https://prevolut.uk/products/chapper/), société immatriculée au Royaume-Uni (Companies House n° 17058766) — sans lien avec l\'application bancaire Revolut malgré la ressemblance du nom.',
          'Backends : fonctionne nativement avec LM Studio, Ollama, un serveur llama.cpp et toute API compatible OpenAI ; la prise en charge locale utilise le framework MLX d\'Apple et, lorsque disponible, Apple Foundation Models.',
          'Fonctions : mode agent (version 1.4.0), outils MCP, shell isolé « C.A.S.H. », personas, sortie JSON structurée, export en TXT, PDF, HTML, Markdown, JSON, CSV et XML, synthèse vocale et laboratoire de requêtes API.',
          'Confidentialité : selon l’éditeur, aucun compte n’est requis et aucune donnée n’est collectée ; les discussions restent sur l’appareil ou vont au serveur que vous configurez, et la synchronisation iCloud est facultative.',
          'Peu de notes : 3,3 sur 5 pour 11 notes sur l’App Store américain, un échantillon trop petit pour en tirer des conclusions fermes.',
          'Dernière mise à jour datée de l’application : version 1.3.1 du 6 août 2026 (App Store). L’éditeur indique la version 1.4.0 sans date de sortie. La première version date du 31 mars 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Qu\'est-ce que Chapper',
        content: [
          '**Chapper est une application native Apple, référencée sur l\'App Store sous le nom « Chapper: AI & LM Studio Client », conçue pour connecter iPhone, iPad et Mac à des modèles d\'IA — qu\'ils tournent localement ou sur un serveur que vous contrôlez.** Son identité principale, reflétée par son propre nom sur l\'App Store, est celle d\'un client pour [LM Studio](https://lmstudio.ai/) : vous exécutez un modèle sur un Mac ou un PC avec LM Studio, Ollama ou un serveur llama.cpp, et Chapper fournit une interface mobile native pour discuter avec lui depuis votre téléphone ou votre tablette.',
          'Elle est développée par [Prevolut Ltd](https://prevolut.uk/products/chapper/), société immatriculée en Angleterre et au pays de Galles (numéro 17058766 au Companies House). Le nom ressemble à celui de l’app bancaire Revolut, mais les deux entreprises n’ont aucun lien.',
          'L\'inférence locale — exécuter un modèle directement sur le téléphone ou le Mac sans serveur — est également prise en charge, via le framework MLX d\'Apple et, lorsque disponible, les Apple Foundation Models. Cependant, selon la liste actuelle des achats intégrés sur l\'App Store, cette capacité est vendue comme un achat séparé « On Device Local Inference » plutôt qu\'incluse automatiquement dans l\'application de base ou le palier Pro. Les lecteurs souhaitant une application locale par défaut, sans déblocage séparé, devraient comparer avec des applications entièrement locales comme [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private LLM](/fr/power-local-llm/private-llm-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Prise en main',
        content: [
          '**La prise en main de Chapper diffère selon que vous prévoyez de vous connecter à un serveur ou de faire tourner un modèle localement.** Aucune création de compte n\'est requise dans un cas comme dans l\'autre.',
        ],
        numberedItems: [
          {
            title: 'Télécharger l\'application',
            whyItMatters: 'Récupérez [Chapper gratuitement sur l\'App Store](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679). Le palier gratuit permet de tester l\'application avec une limite de 20 conversations avant de décider d\'acheter Pro.',
          },
          {
            title: 'Choisir : via serveur ou en local',
            whyItMatters: 'Si vous utilisez déjà [LM Studio](https://lmstudio.ai/) ou [Ollama](https://ollama.com/) sur un Mac ou un PC, connectez Chapper à l\'adresse de ce serveur pour la voie la plus rapide vers un chat fonctionnel. Pour faire tourner le modèle directement sur votre téléphone sans ordinateur séparé, il faut l\'achat intégré supplémentaire « On Device Local Inference » à 5,99 €.',
          },
          {
            title: 'Connecter un backend ou choisir un modèle',
            whyItMatters: 'En mode serveur, chargez un modèle dans LM Studio, démarrez le serveur local et activez [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Saisissez ensuite dans Chapper l’adresse réseau de l’ordinateur et le port (1234 par défaut). Ollama, llama.cpp et les points de terminaison compatibles OpenAI se connectent de la même façon. En mode sur l’appareil, choisissez le Foundation Model d’Apple ou téléchargez un modèle MLX.',
          },
          {
            title: 'Se décider sur Pro',
            whyItMatters: 'La limite de 20 conversations suffit pour juger si l’app vous convient. [Chapper Pro (10,99 €, achat unique)](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679) supprime la limite et ajoute, selon l’éditeur, les outils MCP dans le chat, C.A.S.H., la vision en direct, la mémoire à long terme, tous les formats d’export, l’échantillonnage avancé, la sortie structurée et la synchronisation iCloud. Les modèles sur l’appareil ne sont pas inclus.',
          },
          {
            title: 'Facultatif : activer la synchronisation iCloud',
            whyItMatters: 'La synchronisation iCloud est facultative. Selon la politique de confidentialité, elle enregistre les conversations dans la base iCloud privée de votre compte Apple, à laquelle Prevolut n’a pas accès.',
          },
        ],
        note: 'Les prix, la répartition entre Pro et l’achat d’inférence sur l’appareil et les modèles pris en charge peuvent changer au fil des mises à jour. Vérifiez dans l’app ou sur [chapper.app](https://chapper.app/) avant d’acheter.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs : palier gratuit, Pro et le module local',
        itemHeadings: true,
        content: [
          '**Chapper propose deux principaux achats uniques en plus de l’app gratuite.** Chapper Pro couvre le travail avec vos serveurs, Local On-Device Inference les modèles sur l’appareil. L’éditeur propose aussi Chapper Pro Suite, qui réunit les deux. Les prix viennent de l’[App Store](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679) français ; les autres pays paient dans leur monnaie.',
        ],
        columns: ['Palier', 'Prix', 'Ce qui est débloqué'],
        rows: [
          {
            'Palier': 'Gratuit',
            'Prix': '0 €',
            'Ce qui est débloqué': 'Fonctions de chat de base, limitées à 20 conversations',
          },
          {
            'Palier': 'Chapper Pro',
            'Prix': '10,99 € (achat unique)',
            'Ce qui est débloqué': 'Discussions illimitées, MCP, C.A.S.H., vision, mémoire, statistiques, iCloud et tous les exports',
          },
          {
            'Palier': 'On Device Local Inference',
            'Prix': '5,99 € (achat unique, séparé de Pro)',
            'Ce qui est débloqué': 'Apple Foundation Models et modèles MLX téléchargeables sur l’appareil ; hors Pro',
          },
          {
            'Palier': 'Chapper Pro Suite',
            'Prix': 'Affiché dans l’app',
            'Ce qui est débloqué': 'Pro et Local On-Device Inference en un seul achat',
          },
          {
            'Palier': 'Pourboires « Tea »',
            'Prix': '0,99–49,99 €',
            'Ce qui est débloqué': 'Pourboires uniques et facultatifs pour l\'éditeur ; aucun déblocage fonctionnel',
          },
        ],
        note: 'Prevolut présente les achats comme uniques, sans abonnement. Selon l’éditeur, la Suite coûte moins que les deux achats séparés dans de nombreuses régions ; son prix ne figurait pas parmi les achats intégrés sur l’App Store. Les prix peuvent changer : consultez l’[App Store](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'Backends et modèles pris en charge',
        content: [
          '**La principale surface d\'intégration de Chapper concerne les backends distants, et non une bibliothèque locale de modèles sélectionnés.** Selon le site de l\'éditeur, l\'application « fonctionne nativement avec LM Studio, Ollama, un serveur llama.cpp et toute API compatible OpenAI » — vous pouvez pointer Chapper vers n\'importe quel point de terminaison parlant ce protocole, y compris un serveur auto-hébergé sur votre propre réseau.',
          'Avec l’achat sur l’appareil, Chapper exécute **Apple Foundation Models** sur les appareils compatibles Apple Intelligence et des modèles **MLX** téléchargeables. L’éditeur cite Gemma, Qwen, Llama, Mistral et GLM parmi les familles prenant en charge l’appel d’outils ; les modèles viennent de Hugging Face puis fonctionnent hors ligne. Aucun catalogue fixe n’est publié, contrairement à la bibliothèque de plus de 140 modèles de Private LLM.',
          'La qualité et la vitesse des modèles dans le mode via serveur dépendant entièrement de ce que vous exécutez dans LM Studio ou Ollama sur votre propre machine, Chapper elle-même ne fixe pas le plafond de capacité du modèle comme le ferait une application entièrement locale — elle constitue une couche de transport et d\'interface, votre propre matériel effectuant l\'inférence réelle.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plateformes : iPhone, iPad, Mac et Vision Pro',
        itemHeadings: true,
        columns: ['Plateforme', 'À quoi s\'attendre', 'Remarque importante'],
        rows: [
          {
            'Plateforme': 'iPhone',
            'À quoi s\'attendre': 'Nécessite iOS 17.0 ou ultérieur, selon la fiche App Store.',
            'Remarque importante': 'Le chat via serveur (LM Studio/Ollama) nécessite un accès réseau à ce serveur ; le chat local nécessite le module séparé à 5,99 €.',
          },
          {
            'Plateforme': 'iPad',
            'À quoi s\'attendre': 'Nécessite iPadOS 17.0 ou ultérieur ; même application et mêmes fonctionnalités que sur iPhone.',
            'Remarque importante': 'Selon l’éditeur, la version 1.4.0 affiche côte à côte la liste et la conversation sur iPad.',
          },
          {
            'Plateforme': 'Mac',
            'À quoi s\'attendre': 'Fonctionne comme app iPad ; macOS 14.0 ou ultérieur et puce Apple M1 ou plus récente.',
            'Remarque importante': 'L’App Store indique : « Conçue pour iPad. Non vérifiée pour macOS. »',
          },
          {
            'Plateforme': 'Apple Vision Pro',
            'À quoi s\'attendre': 'Fonctionne comme app iPad ; visionOS 1.0 ou ultérieur.',
            'Remarque importante': 'Cet avis n\'a pas testé indépendamment l\'expérience sur Vision Pro ; considérez cela comme une compatibilité indiquée sur l\'App Store, pas comme une fonctionnalité vérifiée en pratique.',
          },
          {
            'Plateforme': 'Android, Windows, Linux',
            'À quoi s\'attendre': 'Aucune application officielle sur Google Play, le Microsoft Store ou un dépôt de paquets Linux.',
            'Remarque importante': 'Pour un client similaire sur Android, voyez [RikkaHub](https://github.com/rikkahub/rikkahub) ou [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité : ce que Chapper collecte ou non',
        content: [
          '**Selon Prevolut Ltd, Chapper ne demande aucun compte et ne collecte aucune donnée.** D’après sa politique de confidentialité, les conversations restent sur l’appareil ou vont au serveur que vous configurez, et iCloud est facultatif. Certaines fonctions, comme la recherche web et le téléchargement de modèles, contactent des services externes.',
        ],
        items: [
          '**Aucun compte requis.** Vous pouvez télécharger et utiliser Chapper, y compris effectuer des achats intégrés via le circuit d\'achat standard d\'Apple, sans créer de profil spécifique à Chapper.',
          '**Aucun pistage par des tiers, selon la description de l’éditeur sur l’App Store.** Cet avis s’appuie sur cette affirmation, sans audit indépendant du trafic réseau de cette app au code fermé.',
          '**La synchronisation iCloud est facultative.** Selon l’éditeur, les conversations synchronisées vont dans la base iCloud privée de votre compte Apple, pas chez Prevolut.',
          '**Les connexions serveur envoient des données au point de terminaison que vous configurez.** Si vous connectez Chapper à une API tierce ou hébergée dans le cloud compatible OpenAI plutôt qu\'à votre propre serveur local LM Studio/Ollama, vos prompts partent vers ce point de terminaison selon ses propres conditions de confidentialité — c\'est une propriété générale du modèle client/serveur, pas spécifique à Chapper.',
          '**Certaines fonctions passent par internet.** La recherche web envoie les requêtes au fournisseur choisi (DuckDuckGo, Brave Search ou Google) et les modèles sont téléchargés depuis Hugging Face, selon la politique de confidentialité.',
          '**La politique de confidentialité et les conditions sont publiées** sur [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) et [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — lisez-les directement pour connaître les conditions légales actuelles et complètes plutôt que de vous fier uniquement aux textes marketing.',
        ],
      },
      history: {
        id: 'history',
        title: 'Historique de l\'entreprise et des versions',
        content: [
          '**Chapper est développée par [Prevolut Ltd](https://prevolut.uk/products/chapper/), immatriculée en Angleterre et au pays de Galles sous le numéro 17058766.** L’application est apparue sur l’App Store le 31 mars 2026.',
        ],
        items: [
          '**Version 1.2.0.** Ajout du shell C.A.S.H., de JSON Lab, de la vision et de l’envoi de fichiers.',
          '**Version 1.3.0 (20 mai).** Ajout des modèles sur l’appareil et d’Apple Foundation Models ; la 1.3.1 a suivi le 6 août 2026.',
          '**Version 1.4.0.** Mode agent avec jusqu’à 20 tours d’outils par réponse, appel d’outils sur l’appareil, réponses en arrière-plan sous iOS 26 et Pro Suite, selon l’éditeur.',
        ],
        note: 'Les dates jusqu’à la 1.3.1 viennent de l’historique des versions de l’App Store. L’éditeur n’a pas publié la date de sortie de la 1.4.0 ; l’App Store affichait encore la 1.3.1 lors de la mise à jour de cet avis.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Avantages et limites',
        columns: ['Avantage', 'Ce que cela signifie en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Palier gratuit pour essayer',
            'Ce que cela signifie en usage réel': 'Vous pouvez tester l\'interface et une connexion serveur avant de dépenser quoi que ce soit.',
            'Limite / réserve': 'Limité à 20 conversations, et l\'inférence locale n\'est pas du tout disponible sur le palier gratuit.',
          },
          {
            'Avantage': 'Large compatibilité des backends',
            'Ce que cela signifie en usage réel': 'Fonctionne avec LM Studio, Ollama, un serveur llama.cpp et tout point de terminaison compatible OpenAI — flexible pour qui fait déjà tourner un serveur local.',
            'Limite / réserve': 'La qualité et la vitesse du modèle dépendent entièrement du serveur auquel vous vous connectez, pas de l\'application elle-même.',
          },
          {
            'Avantage': 'Palier Pro dense en fonctionnalités',
            'Ce que cela signifie en usage réel': 'Outils MCP, personas, mémoire à long terme, sortie JSON structurée et plusieurs formats d’export couvrent des usages avancés.',
            'Limite / réserve': 'Pro coûte 10,99 € et les modèles sur l’appareil sont un achat séparé à 5,99 €.',
          },
          {
            'Avantage': 'Aucun compte requis',
            'Ce que cela signifie en usage réel': 'Installez et commencez à discuter sans vous inscrire à quoi que ce soit.',
            'Limite / réserve': 'L\'application étant à code fermé, l\'affirmation « aucun suivi tiers » repose sur la déclaration de l\'éditeur, pas sur un audit de code indépendant.',
          },
          {
            'Avantage': 'Application Apple native et soignée',
            'Ce que cela signifie en usage réel': 'Fonctionne sur iPhone et iPad, et en app iPad sur Mac Apple Silicon et Vision Pro.',
            'Limite / réserve': 'Réservée à Apple — pas de version Android ou Windows, contrairement à certains concurrents de type client-serveur.',
          },
          {
            'Avantage': 'Tarification étagée flexible',
            'Ce que cela signifie en usage réel': 'Les utilisateurs n\'ayant besoin que de la fonction client-serveur peuvent entièrement ignorer le module local à 5,99 €.',
            'Limite / réserve': 'Gratuit, Pro, sur l’appareil et Suite se comparent moins bien qu’un prix unique ; Pro n’inclut pas le local.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper face aux alternatives',
        columns: ['Appli', 'Plateformes', 'Prix', 'Accès aux modèles', 'Différence clé'],
        rows: [
          {
            'Appli': 'Chapper',
            'Plateformes': 'iPhone/iPad (aussi Mac, Vision Pro)',
            'Prix': 'Gratuit (20 chats) / Pro 10,99 € / local 5,99 €',
            'Accès aux modèles': 'LM Studio, Ollama, llama.cpp, compatible OpenAI ; MLX sur l’appareil (payant)',
            'Différence clé': 'Surtout un client de serveur ; le local est un autre achat',
          },
          {
            'Appli': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iPhone/iPad/Android',
            'Prix': 'Gratuit, open source ; achat Plus facultatif',
            'Accès aux modèles': 'Tout fichier GGUF, sur l’appareil',
            'Différence clé': 'Sur l’appareil dès le départ, sans serveur',
          },
          {
            'Appli': '[Locally](/fr/power-local-llm/locally-ai-review)',
            'Plateformes': 'iPhone/iPad/Mac',
            'Prix': 'Gratuit',
            'Accès aux modèles': 'Modèles MLX sur l’appareil ; LM Studio du PC via LM Link',
            'Différence clé': 'App de LM Studio ; LM Link exige un compte LM Studio',
          },
          {
            'Appli': '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Plateformes': 'iPhone/iPad/Mac',
            'Prix': '5,99 € achat unique',
            'Accès aux modèles': 'Plus de 140 modèles sélectionnés sur l’appareil',
            'Différence clé': 'Un prix fixe, uniquement sur l’appareil',
          },
          {
            'Appli': '[Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'Plateformes': 'Fermé',
            'Prix': 'Non disponible',
            'Accès aux modèles': 'Non disponible',
            'Différence clé': 'C’était une app de jeu de rôle ; l’avis explique la fermeture',
          },
          {
            'Appli': '[SillyTavern vs. Agnai vs. RisuAI](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'Plateformes': 'Interfaces web auto-hébergées',
            'Prix': 'Gratuit, open source',
            'Accès aux modèles': 'Backends locaux ou cloud, fiches de personnage',
            'Différence clé': 'Écosystème de jeu de rôle, pas une app mobile native',
          },
          {
            'Appli': '[LLM Farm](/fr/power-local-llm/llm-farm-review)',
            'Plateformes': 'iOS/macOS',
            'Prix': 'Gratuit, open source',
            'Accès aux modèles': 'GGUF via llama.cpp, sur l’appareil',
            'Différence clé': 'Absente de l’App Store et TestFlight ; aucune mise à jour depuis le 30 janvier 2026',
          },
          {
            'Appli': '[Layla](/fr/power-local-llm/layla-review)',
            'Plateformes': 'iOS/Android',
            'Prix': '22,99 € plus achats intégrés',
            'Accès aux modèles': 'GGUF sur l’appareil ; jeu de rôle, plus de 100 voix',
            'Différence clé': 'App compagnon multiplateforme ; plus chère que Chapper',
          },
          {
            'Appli': '[Maid](/fr/power-local-llm/maid-review)',
            'Plateformes': 'Android',
            'Prix': 'Gratuit, open source (MIT)',
            'Accès aux modèles': 'GGUF sur l’appareil ; à distance Ollama, OpenAI, Anthropic, etc.',
            'Différence clé': 'Local et distant, Android uniquement depuis la version 3.0.0',
          },
          {
            'Appli': '[RikkaHub](/fr/power-local-llm/rikkahub-review)',
            'Plateformes': 'Android',
            'Prix': 'Gratuit, open source',
            'Accès aux modèles': 'API cloud ou votre serveur Ollama/LM Studio',
            'Différence clé': 'Client Android pour serveurs ; pas de modèles sur l’appareil',
          },
          {
            'Appli': '[AnythingLLM Mobile](/fr/power-local-llm/anythingllm-mobile-review)',
            'Plateformes': 'Android (absente de l’App Store)',
            'Prix': 'Gratuit, open source',
            'Accès aux modèles': 'GGUF sur l’appareil ou votre instance AnythingLLM',
            'Différence clé': 'Pour les espaces AnythingLLM, pas un client généraliste',
          },
        ],
        note: 'Plateformes, prix et fonctions des autres apps changent souvent ; vérifiez chaque fiche. PromptQuorum n’a pas testé Chapper face à ces apps.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui Chapper est adaptée',
        items: [
          '**Ceux qui utilisent déjà LM Studio ou Ollama sur un Mac ou un PC.** L’intérêt principal de Chapper est une interface mobile pour un serveur déjà en marche ; l’app est surtout conçue pour cela.',
          '**Les utilisateurs Apple qui veulent une seule app pour le serveur et le local.** Il faut les deux achats (ou la Pro Suite) ; elle couvre plus d’usages qu’une app spécialisée.',
          '**Les utilisateurs avancés qui veulent outils MCP, personas et sortie JSON structurée.** L’offre Pro a une longue liste de fonctions, utile pour automatiser votre installation d’IA locale.',
          '**Ceux qui acceptent une app jeune.** Avec 11 notes sur l’App Store américain et une première version en mars 2026, le recul public est faible.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pour qui Chapper n\'est pas adaptée',
        items: [
          '**Ceux qui veulent un seul achat et un chat sur l’appareil sans serveur.** Chapper vend l’inférence locale séparément de Pro et vise surtout les serveurs. [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) (gratuite) ou [Private LLM](/fr/power-local-llm/private-llm-review) (5,99 € en une fois) conviennent mieux.',
          '**Les utilisateurs Android, Windows ou Linux.** Chapper n\'a d\'application officielle sur aucune de ces plateformes — envisagez plutôt [RikkaHub](https://github.com/rikkahub/rikkahub), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) ou [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          '**Les lecteurs qui veulent un large catalogue de modèles locaux nommés et sélectionnés.** Ni la fiche App Store ni le site de l\'éditeur ne publient de liste fixe de modèles comparable aux plus de 140 modèles sélectionnés de Private LLM ; la sélection locale dépend plutôt de l\'écosystème MLX/Foundation Models d\'Apple.',
          '**Ceux qui attendent un long historique public.** Chapper est sur l’App Store depuis mars 2026 avec 11 notes ; Private LLM y est depuis 2023.',
          "**Lecteurs qui veulent précisément le jeu de rôle ou les cartes de personnage.** Chapper est un client de chat/API généraliste, pas une application de chat de personnages — les outils comparés dans [SillyTavern vs. Agnai vs. RisuAI](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) sont conçus pour cet usage.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien coûte Chapper ?',
            a: 'Chapper est gratuite avec une limite de 20 conversations. [Chapper Pro est un achat unique à 10,99 €](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679) et Local On-Device Inference un autre achat unique à 5,99 €, selon l’App Store français. Une Pro Suite réunit les deux ; son prix s’affiche dans l’app.',
          },
          {
            q: 'Chapper fait-elle tourner les modèles d\'IA entièrement sur mon iPhone ?',
            a: 'Uniquement avec l’achat séparé Local On-Device Inference à 5,99 €, qui utilise des modèles MLX et, sur les appareils compatibles, Apple Foundation Models. Sinon Chapper se connecte à LM Studio, Ollama, un serveur llama.cpp ou un point de terminaison compatible OpenAI exécuté ailleurs.',
          },
          {
            q: 'Qui développe Chapper ?',
            a: 'Chapper est développée par [Prevolut Ltd](https://prevolut.uk/products/chapper/), une société immatriculée en Angleterre et au pays de Galles (numéro Companies House 17058766). Elle n\'a aucun lien avec l\'application bancaire Revolut malgré la ressemblance du nom.',
          },
          {
            q: 'Chapper est-elle disponible sur Android ou Windows ?',
            a: 'Non. Chapper est conçue exclusivement pour iPhone (iOS 17+), iPad (iPadOS 17+), Mac (macOS 14+, Apple Silicon) et Apple Vision Pro. Il n\'existe aucune version officielle Android, Windows ou Linux.',
          },
          {
            q: 'Quels backends Chapper prend-elle en charge ?',
            a: 'Selon le site de l\'éditeur, Chapper « fonctionne nativement avec LM Studio, Ollama, un serveur llama.cpp et toute API compatible OpenAI ». Vous pouvez aussi la connecter à un serveur auto-hébergé sur votre propre réseau.',
          },
          {
            q: 'Chapper nécessite-t-elle un compte ?',
            a: 'Non. L\'éditeur affirme qu\'aucun compte n\'est requis, et Chapper s\'utilise sans aucune inscription — y compris pour les achats intégrés, qui passent par le circuit d\'achat standard d\'Apple.',
          },
          {
            q: 'Chapper collecte-t-elle mes données ?',
            a: 'La politique de confidentialité de Prevolut indique que Chapper ne collecte aucune donnée personnelle et n’intègre aucun SDK de statistiques, et l’étiquette de l’App Store mentionne « Données non collectées ». Les discussions vont au serveur configuré ou restent sur l’appareil. La recherche web et les téléchargements de modèles contactent des services externes. Cet avis n’a pas audité le trafic réseau de l’app.',
          },
          {
            q: 'Comment Chapper se compare-t-elle à PocketPal AI ?',
            a: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) est gratuite, open source et exécute les modèles sur l’appareil sans serveur. Chapper est surtout un client pour LM Studio, Ollama et les serveurs compatibles OpenAI ; son mode local est un achat séparé à 5,99 €. Choisissez PocketPal AI pour un chat local gratuit, Chapper si vous avez déjà un serveur local.',
          },
          {
            q: 'Chapper est-elle bien notée ?',
            a: 'Sur l’App Store américain, Chapper obtient 3,3 sur 5 pour 11 notes. L’échantillon est très petit et ne constitue un signal fort dans aucun sens.',
          },
          {
            q: 'Qu\'est-ce que la fonctionnalité « C.A.S.H. » dans Chapper ?',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) est un environnement shell isolé dans lequel vous ou un modèle pouvez exécuter des commandes sur l’appareil. Arrivé avec la version 1.2.0, il fait partie de Chapper Pro. PromptQuorum n’a testé ni ses capacités ni ses limites de sécurité.',
          },
          {
            q: 'Comment connecter Chapper à LM Studio ?',
            a: 'Dans LM Studio, chargez un modèle, démarrez le serveur local et activez [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Dans Chapper, saisissez l’adresse réseau de l’ordinateur et le port (1234 par défaut), les deux appareils étant sur le même réseau. LM Studio conseille d’activer l’authentification quand le serveur est accessible à d’autres appareils.',
          },
          {
            q: 'Quelle différence entre Chapper et Locally, l’app de LM Studio ?',
            a: '[Locally](/fr/power-local-llm/locally-ai-review) est l’app gratuite de LM Studio ; sa fonction [LM Link](https://lmstudio.ai/blog/locally-lm-link) relie un iPhone ou un iPad à LM Studio sur votre ordinateur, avec un chiffrement de bout en bout selon LM Studio, et demande un compte LM Studio. Chapper ne demande aucun compte et se connecte aussi à Ollama, llama.cpp et d’autres serveurs compatibles OpenAI.',
          },
          {
            q: 'Pourquoi la recherche web de Chapper peut-elle être lente avec un serveur distant ?',
            a: 'La recherche s’exécute sur le téléphone, chaque résultat repart donc vers l’ordinateur, qui retraite le prompt ; un utilisateur de l’App Store a signalé de longues attentes en réseau mobile. L’éditeur a répondu que la version 1.4.0 réduit ces allers-retours et suggère d’exécuter les outils sur le PC via les intégrations MCP de LM Studio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Chapper est un choix riche en fonctions si vous utilisez déjà LM Studio ou Ollama et voulez un client Apple : outils MCP, mode agent, personas, sortie structurée et plusieurs formats d’export. Le principal frein est la grille tarifaire. L’offre gratuite s’arrête à 20 conversations, Pro coûte 10,99 € et les modèles sur l’appareil 5,99 € en plus, alors que [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) est gratuite et [Private LLM](/fr/power-local-llm/private-llm-review) coûte 5,99 € une fois. Le recul est faible : première version en mars 2026 et 11 notes. Avec un serveur local, essayez d’abord l’offre gratuite ; pour un chat sur l’appareil avec un achat au plus, commencez par PocketPal AI ou Private LLM. Aucune mise à jour datée n’est parue depuis le 6 août 2026 : vérifiez que l’application est toujours maintenue avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Chapper sur l\'App Store](https://apps.apple.com/fr/app/chapper-ai-lm-studio-client/id6760984679) — prix, achats intégrés, compatibilité des plateformes, notes et notes de version.',
          '[Site officiel de Chapper](https://chapper.app/) — liste des fonctionnalités, compatibilité des backends et déclarations de confidentialité.',
          '[Prevolut Ltd — page produit Chapper](https://prevolut.uk/products/chapper/) — modèle tarifaire, limites du palier gratuit et détails de l\'entreprise.',
          '[Politique de confidentialité](https://prevolut.uk/products/chapper/privacy) et [conditions d\'utilisation](https://prevolut.uk/products/chapper/terms) de Chapper — conditions légales complètes.',
          '[Documentation LM Studio : Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) et [annonce de LM Link](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une alternative gratuite, open source et locale par défaut.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application Apple à prix fixe de 5,99 €, entièrement locale, avec plus de 140 modèles sélectionnés.',
          "[Avis Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay-2026) — service fermé ; le test explique ce qui s’est passé.",
          '[SillyTavern vs. Agnai vs. RisuAI](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — une comparaison d\'interfaces de roleplay auto-hébergées.',
          '[Les meilleures applications LLM local pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le comparatif complet des applications iPhone pour situer Chapper.',
          '[L\'annuaire complet des logiciels LLM locaux](/fr/directory) — un annuaire plus large d\'outils LLM local sur toutes les plateformes.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-ja.webp',
    title: 'Chapperレビュー:iPhone・iPad・Mac向けAI & LM Studioクライアント',
    seoTitle: 'Chapperレビュー:iPhone・Mac向けLM Studioクライアント',
    intro:
      '[Prevolut Ltd](https://prevolut.uk/products/chapper/)のChapperは、ローカルやセルフホストのAIモデルとチャットするためのiPhone・iPadアプリです。iPad版アプリとしてAppleシリコン搭載MacやApple Vision Proでも動きます。ダウンロードは無料で、会話は20件までです。App Storeによると、[Chapper Proは¥1,500の買い切り](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)で、サーバーに接続せず端末上でモデルを動かす機能は¥800の別の課金です。主な用途は[LM Studio](https://lmstudio.ai/)、[Ollama](https://ollama.com/)、llama.cppサーバー、OpenAI互換エンドポイントのクライアントで、端末上のMLXモデルとApple Foundation Modelsが第二のモードです。このレビューでは価格、まだ少ない評価(米国App Storeで11件、5点中3.3)、そして[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Private LLM](/ja/power-local-llm/private-llm-review)との違いを扱います。',
    metaDescription:
      'Chapperレビュー2026:無料(20チャット制限)、Pro買い切り¥1,500、オンデバイス推論追加課金¥800。iPhone/iPad/Mac向けLM Studio・Ollamaクライアント — 価格、プライバシー、代替アプリを解説。',
    twitterDescription:
      'Chapperレビュー2026:LM Studio、Ollama、OpenAI互換エンドポイントとチャットできるiPhone/iPad/Macアプリ。オンデバイス推論は別売り。価格、プライバシー、PocketPal AI・Private LLMとの比較。',
    audience:
      'Mac・PCでLM StudioやOllamaを既に運用しており、ネイティブなモバイルクライアントを求めるiPhone・iPad・Macユーザー、またはChapperの段階的価格(無料/Pro/オンデバイス)とPocketPal AIやPrivate LLMのような完全オンデバイスアプリの間で迷っている読者。',
    readTime: '9分で読了',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone(iOS 17以降)', 'iPad(iPadOS 17以降)', 'Apple Silicon Mac(M1以降)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**警告：2026年8月6日（App Storeのバージョン1.3.1）以降、日付のあるアプリ更新がないため、Chapperは保守されていない可能性があります。利用を前提にする前に確認してください。開発元はバージョン1.4.0を公開日なしで記載しています。** **Chapperは[Prevolut Ltd](https://prevolut.uk/products/chapper/)の無料で試せるiPhone・iPadアプリで、主にLM Studio、Ollama、llama.cpp、OpenAI互換エンドポイントのクライアントです。Chapper Proは¥1,500の買い切り、端末上の推論は¥800の別購入です。** 無料版は会話20件までです。開発元のサイトはバージョン1.4.0を紹介しており、エージェントモードと、両方の購入をまとめたChapper Pro Suiteが加わっています。サーバーなしで無料でスマートフォン上のモデルを使いたい場合は[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)と比較してください。PromptQuorumはChapperをテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'ChapperはiPhone上でAIモデルを完全に実行することと同じですか?',
        answer:
          '標準ではできません。Chapperは主に、iPhoneやiPadを別のマシンのLM Studio、Ollama、llama.cppサーバー、OpenAI互換エンドポイントに接続するクライアントです。端末上の推論は¥800の別の課金です。アプリは会話20件まで無料で、Chapper Proは¥1,500の買い切りです。',
        bullets: [
          '無料版は会話20件まで。Chapper Proは¥1,500の買い切りです。',
          '端末上の推論は¥800の別購入で、Proには含まれません。',
          '対応バックエンド：LM Studio、Ollama、llama.cpp、OpenAI互換API。',
          'iPhone・iPad向けで、AppleシリコンMacとVision Proでも動作。AndroidとWindows版はありません。',
          '開発元はアカウント不要でデータを収集しないと説明。iCloud同期は任意です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Chapperとは', anchor: 'what-is-chapper' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '価格:無料プラン、Pro、オンデバイス追加課金', anchor: 'pricing' },
      { label: '対応バックエンドとモデル', anchor: 'models-and-backends' },
      { label: '対応プラットフォーム:iPhone・iPad・Mac・Vision Pro', anchor: 'platforms' },
      { label: 'プライバシー:Chapperが収集するものとしないもの', anchor: 'privacy' },
      { label: '開発企業とバージョン履歴', anchor: 'history' },
      { label: 'トレードオフ:メリットと制限', anchor: 'tradeoffs' },
      { label: 'Chapperと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'Chapperをおすすめする人', anchor: 'who-should-use' },
      { label: 'Chapperをおすすめしない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '要点まとめ',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ChapperはPrevolut Ltdが開発する、無料お試し可能・Pro¥1,500のiPhone/iPad/Macアプリで、主にLM Studio、Ollama、llama.cppサーバー、OpenAI互換エンドポイント向けクライアントとして設計されており、真のオンデバイスモデル実行は別売り¥800の追加課金として提供される。',
          },
          {
            type: 'plain-terms',
            text: 'まずChapperを、Mac・PC上で動くAIモデル(LM StudioやOllama経由)のリモコンアプリと考え、追加料金を払ってローカル推論を解除した場合に限りオンデバイスチャットアプリになる、と理解してください。一部の競合アプリのように単一の購入で最初から完全にオンデバイスというわけではありません。',
          },
        ],
        items: [
          '価格:無料(会話数20件まで)。[Chapper Proは買い切り¥1,500](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)。現在のApp Store掲載情報によれば、オンデバイスのローカル推論は別売りアプリ内課金¥800。',
          '対応環境：iPhone（iOS 17以降）、iPad（iPadOS 17以降）、Appleシリコン搭載Mac（macOS 14以降）とApple Vision Pro（visionOS 1.0以降）ではiPadアプリとして動作。AndroidとWindows版はありません。',
          '開発元:[Prevolut Ltd](https://prevolut.uk/products/chapper/)。英国登録企業(Companies House登録番号17058766) — 名称は似ているが銀行アプリRevolutとは無関係。',
          'バックエンド:LM Studio、Ollama、llama.cppサーバー、あらゆるOpenAI互換APIとネイティブに連携。オンデバイスサポートはApple製MLXフレームワークと、利用可能な場合はApple Foundation Modelsを使用。',
          '機能：エージェントモード（1.4.0）、MCPツール、サンドボックスシェル「C.A.S.H.」、ペルソナ、構造化JSON出力、TXT・PDF・HTML・Markdown・JSON・CSV・XMLへの書き出し、読み上げ、APIリクエスト検証ラボ。',
          'プライバシー：開発元はアカウント不要でデータを収集しないと説明しています。チャットは端末内か設定したサーバーにのみ送られ、iCloud同期は任意です。',
          '評価は少数です。米国App Storeで11件、5点中3.3で、強い結論を出すには母数が足りません。',
          '日付のある最新のアプリ更新：2026年8月6日のバージョン1.3.1（App Store）。開発元はバージョン1.4.0を公開日なしで記載しています。初版の公開は2026年3月31日です。',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Chapperとは',
        content: [
          '**ChapperはApp Storeで「Chapper: AI & LM Studio Client」として掲載されているApple純正アプリで、iPhone・iPad・MacをAIモデルに接続します — オンデバイス、または自分で管理するサーバーのいずれかに。** App Store上の名称にも表れている通り、その中核的な位置づけは[LM Studio](https://lmstudio.ai/)向けクライアントです。MacやPC上でLM Studio、Ollama、llama.cppサーバーを使ってモデルを実行し、Chapperがスマートフォンやタブレットからチャットするためのネイティブなモバイルインターフェースを提供します。',
          '開発元は[Prevolut Ltd](https://prevolut.uk/products/chapper/)で、イングランドおよびウェールズの登記会社（Companies House番号17058766）です。名称は銀行アプリのRevolutに似ていますが、無関係の別会社です。',
          'オンデバイス推論 — サーバーを介さずスマートフォンやMac上で直接モデルを実行すること — もサポートされており、Apple製MLXフレームワークと、利用可能な場合はApple自身のFoundation Modelsを使用します。ただし現在のApp Store内アプリ内課金リストによれば、この機能は基本アプリやProプランに自動的に含まれるのではなく、「On Device Local Inference」という別売りとして販売されています。追加のアンロックなしに標準でオンデバイス動作するアプリを求める読者は、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Private LLM](/ja/power-local-llm/private-llm-review)のような完全ローカルアプリと比較検討すべきです。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**Chapperの始め方は、サーバーに接続する予定か、オンデバイスでモデルを実行する予定かによって異なります。** いずれの場合もアカウント作成は不要です。',
        ],
        numberedItems: [
          {
            title: 'アプリをダウンロード',
            whyItMatters: '[Apple App Storeから無料でChapperを入手](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)します。無料プランでは会話数20件までアプリを試すことができ、Pro購入の判断材料になります。',
          },
          {
            title: 'サーバー方式かオンデバイスかを決める',
            whyItMatters: '既にMacやPCで[LM Studio](https://lmstudio.ai/)や[Ollama](https://ollama.com/)を運用している場合は、そのサーバーのアドレスにChapperを接続するのが最も早くチャットを動かす方法です。別のコンピューターなしでスマートフォン上に直接モデルを実行させたい場合は、追加のアプリ内課金「On Device Local Inference」(¥800)が必要です。',
          },
          {
            title: 'バックエンドを接続するかモデルを選ぶ',
            whyItMatters: 'サーバーモードでは、LM Studioでモデルを読み込んでローカルサーバーを起動し、[Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)をオンにします。次にChapperにパソコンのネットワークアドレスとポート（既定は1234）を入力します。Ollama、llama.cpp、OpenAI互換エンドポイントも同様です。端末上のモードではAppleのFoundation Modelを選ぶか、MLXモデルをダウンロードします。',
          },
          {
            title: 'Proにするか判断する',
            whyItMatters: '会話20件あれば合うかどうかは判断できます。開発元によると、[Chapper Pro（¥1,500、買い切り）](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)は上限をなくし、チャット内MCPツール、C.A.S.H.、ライブビジョン、長期記憶、全書き出し形式、詳細なサンプリング設定、構造化出力、iCloud同期を追加します。端末上のモデルは含まれません。',
          },
          {
            title: '任意:iCloud同期を有効にする',
            whyItMatters: 'iCloud同期は任意です。プライバシーポリシーによると、会話はご自身のApple AccountのプライベートなiCloudデータベースに保存され、Prevolutはアクセスできません。',
          },
        ],
        note: '価格、Proと端末上推論の課金の範囲、対応モデルは更新で変わることがあります。購入前にアプリか[chapper.app](https://chapper.app/)で確認してください。',
      },
      pricing: {
        id: 'pricing',
        title: '価格:無料プラン、Pro、オンデバイス追加課金',
        itemHeadings: true,
        content: [
          '**Chapperは無料アプリに加え、主に2つの買い切りがあります。** Chapper Proは自分のサーバーを使う用途、Local On-Device Inferenceは端末上のモデル向けです。両方をまとめたChapper Pro Suiteもあります。価格は日本の[App Store](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)の表示で、他の国では現地通貨になります。',
        ],
        columns: ['プラン', '価格', 'アンロックされる内容'],
        rows: [
          {
            'プラン': '無料',
            '価格': '¥0',
            'アンロックされる内容': '基本的なチャット機能、会話数20件まで',
          },
          {
            'プラン': 'Chapper Pro',
            '価格': '¥1,500(買い切り)',
            'アンロックされる内容': '会話無制限、MCP、C.A.S.H.、ライブビジョン、記憶、分析、iCloud同期、全書き出し形式',
          },
          {
            'プラン': 'On Device Local Inference',
            '価格': '¥800(買い切り、Proとは別)',
            'アンロックされる内容': '端末上のApple Foundation ModelsとMLXモデル。Proには含まれない',
          },
          {
            'プラン': 'Chapper Pro Suite',
            '価格': 'アプリ内に表示',
            'アンロックされる内容': 'ProとLocal On-Device Inferenceをまとめて購入',
          },
          {
            'プラン': '「Tea」チップ',
            '価格': '¥150〜¥7,000',
            'アンロックされる内容': '開発者への任意の一回限りのチップ。機能的なアンロックはなし',
          },
        ],
        note: 'Prevolutはいずれも買い切りで定期課金はないとしています。開発元によると多くの地域でSuiteは個別購入の合計より安くなります。Suiteの価格はApp Storeのアプリ内課金一覧にはありませんでした。価格は変わることがあるため[App Store](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)で確認してください。',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: '対応バックエンドとモデル',
        content: [
          '**Chapperの主な統合対象はリモートバックエンドであり、厳選されたオンデバイスモデルライブラリではありません。** 開発者自身のサイトによると、「LM Studio、Ollama、llama.cppサーバー、あらゆるOpenAI互換APIとネイティブに連携する」とされており、自分のネットワーク上にセルフホストしたサーバーを含め、そのプロトコルを話すあらゆるエンドポイントにChapperを向けることができます。',
          '端末上推論を購入すると、Apple Intelligence対応機の**Apple Foundation Models**と、ダウンロード式の**MLX**モデルを実行できます。開発元はGemma、Qwen、Llama、Mistral、GLMなどでツール呼び出しに対応するとしています。モデルはHugging Faceから取得し、以後はオフラインで動きます。140以上のモデルを揃えるPrivate LLMと違い、固定のモデル一覧は公開されていません。',
          'サーバー経由の方式では、モデルの品質と速度は完全に自分のマシン上でLM StudioやOllamaで何を動かすかに依存するため、完全オンデバイスアプリのようにChapper自体がモデル能力の上限を決めるわけではありません — Chapperは輸送層・インターフェース層であり、実際の推論は自分のハードウェアが担います。',
        ],
      },
      platforms: {
        id: 'platforms',
        title: '対応プラットフォーム:iPhone・iPad・Mac・Vision Pro',
        itemHeadings: true,
        columns: ['プラットフォーム', '想定される内容', '重要な注意点'],
        rows: [
          {
            'プラットフォーム': 'iPhone',
            '想定される内容': 'App Store掲載情報によればiOS 17.0以降が必要。',
            '重要な注意点': 'サーバー経由のチャット(LM Studio/Ollama)にはそのサーバーへのネットワーク経路が必要。オンデバイスチャットには別売り¥800の追加課金が必要。',
          },
          {
            'プラットフォーム': 'iPad',
            '想定される内容': 'iPadOS 17.0以降が必要。iPhoneと同じアプリ・機能セット。',
            '重要な注意点': '開発元によると、1.4.0ではiPadで会話一覧と会話が左右に並びます。',
          },
          {
            'プラットフォーム': 'Mac',
            '想定される内容': 'iPadアプリとして動作。macOS 14.0以降とApple M1以降のチップが必要です。',
            '重要な注意点': 'App Storeには「iPad用に設計。macOSでは未検証」と表示されています。',
          },
          {
            'プラットフォーム': 'Apple Vision Pro',
            '想定される内容': 'iPadアプリとして動作。visionOS 1.0以降。',
            '重要な注意点': '本レビューではVision Pro上での体験を独自に検証していない。実際に確認された機能ではなく、App Store掲載上の互換性として扱うこと。',
          },
          {
            'プラットフォーム': 'Android、Windows、Linux',
            '想定される内容': 'Google Play、Microsoft Store、Linuxパッケージリポジトリのいずれにも公式アプリなし。',
            '重要な注意点': 'Androidで似たクライアントを探すなら[RikkaHub](https://github.com/rikkahub/rikkahub)か[AnythingLLM Mobile](https://anythingllm.com/mobile)を検討してください。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー:Chapperが収集するものとしないもの',
        content: [
          '**Prevolut Ltdは、Chapperはアカウント不要でデータを収集しないと説明しています。** プライバシーポリシーによると、会話は端末内か設定したサーバーにのみ送られ、iCloud同期は任意です。ウェブ検索やモデル取得など一部の機能は外部サービスに接続します。',
        ],
        items: [
          '**アカウント不要。** Apple標準の購入フローを通じたアプリ内課金を含め、Chapper固有のプロフィールを作成することなくダウンロード・利用できる。',
          '**開発元のApp Store説明文によると、第三者トラッキングはありません。** このレビューはその説明に基づくもので、クローズドソースのアプリの通信を独自に監査したものではありません。',
          '**iCloud同期は任意です。** 開発元によると、同期した会話はご自身のApple Accountのプライベートなストレージに入り、Prevolutには送られません。',
          '**サーバー接続は設定したエンドポイントにデータを送信する。** ChapperをローカルのLM Studio/Ollamaサーバーではなく、サードパーティやクラウドホスト型のOpenAI互換APIに接続した場合、プロンプトはそのエンドポイント自身のプライバシー規約のもとで送信される — これはChapper特有の性質ではなく、クライアント/サーバーモデル一般の性質である。',
          '**インターネットを使う機能もあります。** プライバシーポリシーによると、ウェブ検索は選んだ検索サービス（DuckDuckGo、Brave Search、Google）に問い合わせを送り、モデルはHugging Faceから取得します。',
          '**プライバシーポリシーと利用規約は公開されている** — [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy)および[prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms)を直接お読みください。マーケティング資料のみに頼らず、現行の完全な法的条件を確認することをおすすめします。',
        ],
      },
      history: {
        id: 'history',
        title: '開発企業とバージョン履歴',
        content: [
          '**Chapperはイングランドおよびウェールズで登録番号17058766の[Prevolut Ltd](https://prevolut.uk/products/chapper/)が開発しています。** App Storeでの公開は2026年3月31日です。',
        ],
        items: [
          '**バージョン1.2.0。** C.A.S.H.シェル、JSON Lab、画像認識、ファイルアップロードを追加。',
          '**バージョン1.3.0（5月20日）。** 端末上モデルとApple Foundation Modelsに対応。1.3.1は2026年8月6日に公開。',
          '**バージョン1.4.0。** 開発元によると、1回答あたり最大20回のツール実行を行うエージェントモード、端末上のツール呼び出し、iOS 26でのバックグラウンド応答、Pro Suiteが加わりました。',
        ],
        note: '1.3.1までの日付はApp Storeのバージョン履歴によります。開発元は1.4.0の公開日を公表しておらず、このレビューの更新時点でApp Storeは1.3.1を表示していました。',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットと制限',
        columns: ['メリット', '実際の利用での意味', '制限・注意点'],
        rows: [
          {
            'メリット': '購入前に試せる無料プラン',
            '実際の利用での意味': '費用をかける前にインターフェースとサーバー接続をテストできる。',
            '制限・注意点': '会話数20件までに制限され、無料プランではオンデバイス推論はまったく利用できない。',
          },
          {
            'メリット': '幅広いバックエンド互換性',
            '実際の利用での意味': 'LM Studio、Ollama、llama.cppサーバー、あらゆるOpenAI互換エンドポイントと連携し、既にローカルサーバーを運用している人には柔軟。',
            '制限・注意点': 'モデルの品質と速度は、接続先のサーバーに完全に依存し、アプリ自体には依存しない。',
          },
          {
            'メリット': '機能が充実したProプラン',
            '実際の利用での意味': 'MCPツール、ペルソナ、長期記憶、構造化JSON出力、複数の書き出し形式で高度な用途に対応します。',
            '制限・注意点': 'Proは¥1,500、端末上のモデルは¥800の別購入です。',
          },
          {
            'メリット': 'アカウント不要',
            '実際の利用での意味': '何にも登録することなくインストールしてすぐにチャットを始められる。',
            '制限・注意点': 'アプリがクローズドソースであるため、「サードパーティ追跡なし」という主張は独立したコードレビューではなく開発者自身の表明に基づいている。',
          },
          {
            'メリット': 'ネイティブで洗練されたApple製アプリ',
            '実際の利用での意味': 'iPhoneとiPadで動き、AppleシリコンMacとVision ProではiPadアプリとして動作します。',
            '制限・注意点': 'Apple専用 — 一部のサーバークライアント系競合と異なりAndroidやWindows版はない。',
          },
          {
            'メリット': '柔軟な段階的価格設定',
            '実際の利用での意味': 'サーバークライアント機能のみが必要なユーザーは、¥800のオンデバイス追加課金を完全にスキップできる。',
            '制限・注意点': '無料・Pro・端末上・Suiteは単一価格より比較しにくく、Proに端末上機能は含まれません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapperと代替アプリの比較',
        columns: ['アプリ', '対応プラットフォーム', '価格', 'モデルアクセス', '主な違い'],
        rows: [
          {
            'アプリ': 'Chapper',
            '対応プラットフォーム': 'iPhone/iPad（Mac、Vision Proも）',
            '価格': '無料（20件）/ Pro ¥1,500 / 端末上 ¥800',
            'モデルアクセス': 'LM Studio、Ollama、llama.cpp、OpenAI互換。端末上はMLX（有料）',
            '主な違い': '主にサーバー用クライアント。端末上は別購入',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応プラットフォーム': 'iPhone/iPad/Android',
            '価格': '無料・オープンソース。任意のPlus課金あり',
            'モデルアクセス': '任意のGGUFファイルを端末上で実行',
            '主な違い': '最初から端末上で動き、サーバー不要',
          },
          {
            'アプリ': '[Locally](/ja/power-local-llm/locally-ai-review)',
            '対応プラットフォーム': 'iPhone/iPad/Mac',
            '価格': '無料',
            'モデルアクセス': '端末上のMLXモデル。LM Link経由でPCのLM Studio',
            '主な違い': 'LM Studio公式アプリ。LM LinkはLM Studioアカウントが必要',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応プラットフォーム': 'iPhone/iPad/Mac',
            '価格': '¥800の買い切り',
            'モデルアクセス': '厳選された140以上の端末上モデル',
            '主な違い': '単一価格で端末上のみ',
          },
          {
            'アプリ': '[Backyard AI（終了）](/ja/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            '対応プラットフォーム': '終了',
            '価格': '利用不可',
            'モデルアクセス': '利用不可',
            '主な違い': 'ロールプレイ向けアプリでした。経緯はレビュー参照',
          },
          {
            'アプリ': '[SillyTavern vs. Agnai vs. RisuAI](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            '対応プラットフォーム': 'セルフホストのWebフロントエンド',
            '価格': '無料・オープンソース',
            'モデルアクセス': 'ローカルやクラウドのバックエンド、キャラクターカード',
            '主な違い': 'ロールプレイ向けで、ネイティブアプリではない',
          },
          {
            'アプリ': '[LLM Farm](/ja/power-local-llm/llm-farm-review)',
            '対応プラットフォーム': 'iOS/macOS',
            '価格': '無料・オープンソース',
            'モデルアクセス': 'llama.cppでGGUFを端末上実行',
            '主な違い': 'App StoreとTestFlightになく、2026年1月30日以降更新なし',
          },
          {
            'アプリ': '[Layla](/ja/power-local-llm/layla-review)',
            '対応プラットフォーム': 'iOS/Android',
            '価格': '¥3,000とアプリ内課金',
            'モデルアクセス': '端末上GGUF。ロールプレイ、100以上の音声',
            '主な違い': 'マルチプラットフォームのコンパニオン。Chapperより高価',
          },
          {
            'アプリ': '[Maid](/ja/power-local-llm/maid-review)',
            '対応プラットフォーム': 'Android',
            '価格': '無料・オープンソース（MIT）',
            'モデルアクセス': '端末上GGUF。Ollama、OpenAI、Anthropicなどにも接続',
            '主な違い': 'ローカルと遠隔の両対応。3.0.0以降はAndroidのみ',
          },
          {
            'アプリ': '[RikkaHub](/ja/power-local-llm/rikkahub-review)',
            '対応プラットフォーム': 'Android',
            '価格': '無料・オープンソース',
            'モデルアクセス': 'クラウドAPIか自分のOllama/LM Studioサーバー',
            '主な違い': 'サーバー接続用のAndroidクライアント。端末上モデルなし',
          },
          {
            'アプリ': '[AnythingLLM Mobile](/ja/power-local-llm/anythingllm-mobile-review)',
            '対応プラットフォーム': 'Android（App Store版なし）',
            '価格': '無料・オープンソース',
            'モデルアクセス': '端末上GGUFか自前のAnythingLLM',
            '主な違い': 'AnythingLLMのワークスペース向けで汎用ではない',
          },
        ],
        note: '他のアプリの対応環境・価格・機能はよく変わるため、各ページで確認してください。PromptQuorumはChapperをこれらと並べてテストしていません。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Chapperをおすすめする人',
        items: [
          '**MacやPCですでにLM StudioやOllamaを使っている方。** Chapperの中心的な価値は、稼働中のサーバー向けのモバイル画面であり、主にそのために設計されています。',
          '**サーバー型と端末上の両方を1つのアプリで使いたいAppleユーザー。** 両方の購入（またはPro Suite）が必要で、単機能アプリより多くの使い方に対応します。',
          '**MCPツール、ペルソナ、構造化JSON出力を使いたい上級者。** Proには多くの機能があり、ローカルAI環境を自動化したい方に役立ちます。',
          '**新しいアプリでもかまわない方。** 米国App Storeの評価は11件、初版は2026年3月で、公開実績はまだ短いです。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Chapperをおすすめしない人',
        items: [
          '**購入1回でサーバーなしの端末上チャットをしたい方。** Chapperは端末上推論をProと別売りにし、サーバー接続が中心です。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)（無料）か[Private LLM](/ja/power-local-llm/private-llm-review)（¥800の買い切り）が合います。',
          '**Android・Windows・Linuxユーザー。** Chapperにはこれらのプラットフォーム向けの公式アプリはありません — 代わりに[RikkaHub](https://github.com/rikkahub/rikkahub)、[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)、[AnythingLLM Mobile](https://anythingllm.com/mobile)を検討してください。',
          '**大規模で名前の付いた厳選オンデバイスモデルカタログを求める読者。** App Store掲載情報も開発者のサイトも、Private LLMの140以上の厳選モデルに匹敵する固定モデルリストを公開していません。オンデバイスの選択肢は代わりにApple自身のMLX/Foundation Modelsエコシステムに依存します。',
          '**長い公開実績を求める方。** Chapperは2026年3月からApp Storeにあり評価は11件、Private LLMは2023年からあります。',
          "**ロールプレイやキャラクターカード機能を特に求める読者。** Chapperは汎用のチャット/APIクライアントで、キャラクターチャットアプリではありません。その用途には[SillyTavern vs. Agnai vs. RisuAI](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)で比較しているツールが向いています。",
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Chapperの料金はいくらですか?',
            a: 'Chapperは無料で会話は20件までです。日本のApp Storeでは[Chapper Proが¥1,500の買い切り](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679)、Local On-Device Inferenceは¥800の別の買い切りです。両方を含むPro Suiteもあり、価格はアプリ内に表示されます。',
          },
          {
            q: 'ChapperはAIモデルを私のiPhone上で完全に実行しますか?',
            a: '¥800のLocal On-Device Inferenceを別途購入した場合のみです。MLXモデルと、対応機ではApple Foundation Modelsを使います。それ以外は、別の場所で動くLM Studio、Ollama、llama.cppサーバー、OpenAI互換エンドポイントに接続します。',
          },
          {
            q: 'Chapperの開発元はどこですか?',
            a: 'Chapperは[Prevolut Ltd](https://prevolut.uk/products/chapper/)によって開発されており、イングランド・ウェールズに登録された企業です(Companies House登録番号17058766)。名称は似ていますが銀行アプリRevolutとは無関係です。',
          },
          {
            q: 'ChapperはAndroidやWindowsで利用できますか?',
            a: 'いいえ。Chapperはもっぱらお使いのiPhone(iOS 17以降)、iPad(iPadOS 17以降)、Mac(macOS 14以降、Apple Silicon)、Apple Vision Pro向けに構築されています。公式のAndroid、Windows、Linux版はありません。',
          },
          {
            q: 'Chapperはどのバックエンドに対応していますか?',
            a: '開発者自身のサイトによれば、Chapperは「LM Studio、Ollama、llama.cppサーバー、あらゆるOpenAI互換APIとネイティブに連携する」とされています。自分のネットワーク上のセルフホストサーバーに向けることもできます。',
          },
          {
            q: 'Chapperにはアカウントが必要ですか?',
            a: 'いいえ。開発者はアカウントが不要であると表明しており、Chapperは登録なしで利用できます — Apple標準の購入フローを通じたアプリ内課金も含みます。',
          },
          {
            q: 'Chapperは私のデータを収集しますか?',
            a: 'Prevolutのプライバシーポリシーは、Chapperが個人データを収集せず分析SDKも含まないと述べ、App Storeのラベルは「データの収集なし」です。チャットは設定したサーバーにのみ送られるか端末内に残ります。ウェブ検索とモデル取得は外部サービスに接続します。このレビューは通信内容を監査していません。',
          },
          {
            q: 'ChapperはPocketPal AIと比べてどうですか?',
            a: '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)は無料のオープンソースで、サーバーなしで端末上でモデルを動かします。Chapperは主にLM Studio、Ollama、OpenAI互換サーバーのクライアントで、端末上モードは¥800の別購入です。無料の端末上チャットならPocketPal AI、ローカルサーバーがあるならChapperが向いています。',
          },
          {
            q: 'Chapperの評価は良いですか?',
            a: '米国App StoreではChapperは11件の評価で5点中3.3です。とても少ないため、良し悪しどちらの根拠にも弱いです。',
          },
          {
            q: 'Chapperの「C.A.S.H.」機能とは何ですか?',
            a: 'C.A.S.H.（Chapper Adaptive Shell Host）は、自分やモデルが端末上でコマンドを実行できるサンドボックス型のシェル環境です。1.2.0で登場し、Chapper Proの機能です。PromptQuorumは機能や安全性の境界をテストしていません。',
          },
          {
            q: 'ChapperをLM Studioに接続するには？',
            a: 'LM Studioでモデルを読み込んでローカルサーバーを起動し、[Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)をオンにします。両方の端末を同じネットワークに置き、Chapperにパソコンのアドレスとポート（既定は1234）を入力します。他の端末から接続できる場合、LM Studioは認証の有効化を勧めています。',
          },
          {
            q: 'ChapperとLM Studio公式のLocallyはどう違いますか？',
            a: '[Locally](/ja/power-local-llm/locally-ai-review)はLM Studioの無料アプリです。[LM Link](https://lmstudio.ai/blog/locally-lm-link)でiPhoneやiPadをパソコンのLM Studioに接続し、LM Studioによればエンドツーエンドで暗号化されますが、LM Studioアカウントが必要です。Chapperはアカウント不要で、Ollama、llama.cppなどOpenAI互換サーバーにも接続できます。',
          },
          {
            q: '離れたサーバーでChapperのウェブ検索が遅いのはなぜですか？',
            a: 'アプリ内検索はスマートフォンで実行されるため、結果のたびに自宅のパソコンへ戻り、プロンプトを再処理します。App Storeのレビューではモバイル回線で長く待つとの報告がありました。開発元は、1.4.0で往復が減ると回答し、LM StudioのMCP連携でPC側でツールを実行する方法を勧めています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Chapperは、すでにLM StudioやOllamaを使いAppleのクライアントが欲しい人には機能豊富な選択肢です。MCPツール、エージェントモード、ペルソナ、構造化出力、複数の書き出し形式があります。大きな難点は料金体系です。無料版は会話20件まで、Proは¥1,500、端末上モデルは別に¥800かかります。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)は無料、[Private LLM](/ja/power-local-llm/private-llm-review)は¥800の買い切りです。公開実績も短く、初版は2026年3月、評価は11件です。ローカルサーバーがあるならまず無料版を試し、購入1回以内で端末上チャットをしたいならPocketPal AIかPrivate LLMから始めてください。2026年8月6日以降、日付のあるアプリ更新は出ていないため、支払う前に保守が続いているか確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App Store上のChapper](https://apps.apple.com/jp/app/chapper-ai-lm-studio-client/id6760984679) — 価格、アプリ内課金、プラットフォーム互換性、評価、バージョン情報。',
          '[Chapper公式サイト](https://chapper.app/) — 機能一覧、バックエンド互換性、プライバシーに関する表明。',
          '[Prevolut Ltd — Chapper製品ページ](https://prevolut.uk/products/chapper/) — 価格モデル、無料プランの制限、企業詳細。',
          '[Chapperプライバシーポリシー](https://prevolut.uk/products/chapper/privacy)および[利用規約](https://prevolut.uk/products/chapper/terms) — 完全な法的条件。',
          '[LM Studioドキュメント：Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)と[LM Linkの発表](https://lmstudio.ai/blog/locally-lm-link)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 無料でオープンソース、標準でオンデバイスの代替アプリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — 定額¥800で完全オンデバイス、140以上の厳選モデルを備えたAppleアプリ。',
          "[Backyard AIレビュー (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay-2026) — サービスは終了しました。レビューで経緯を説明しています.",
          '[SillyTavern vs. Agnai vs. RisuAI](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — セルフホストのロールプレイ用フロントエンドの比較。',
          '[2026年版iPhone向けおすすめローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — Chapperの位置づけを把握するための、iPhoneアプリの総まとめ。',
          '[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — 全プラットフォームにわたるローカルLLMツールのより広いディレクトリ。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-pt.webp',
    title: 'Chapper: Análise: Cliente de IA e LM Studio para iPhone, iPad e Mac',
    seoTitle: 'Chapper: Cliente LM Studio para iPhone e Mac',
    intro:
      'O Chapper, da [Prevolut Ltd](https://prevolut.uk/products/chapper/), é um app para iPhone e iPad para conversar com modelos de IA locais e auto-hospedados; como app de iPad, ele também roda em Macs com Apple Silicon e no Apple Vision Pro. O download é grátis com limite de 20 conversas. [O Chapper Pro custa R$ 59,90 em compra única](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679), e rodar um modelo no próprio aparelho em vez de conectar a um servidor é outra compra no app de R$ 29,90, segundo a App Store. O Chapper é principalmente um cliente para [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), servidor llama.cpp e endpoints compatíveis com OpenAI, com modelos MLX e Apple Foundation Models no aparelho como segundo modo. Esta análise trata dos preços, da ainda pequena base de avaliações (3,3 de 5 com 11 avaliações na App Store dos EUA) e da comparação com apps como [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) e [Private LLM](/pt/power-local-llm/private-llm-review).',
    metaDescription:
      'Chapper 2026: grátis com limite de 20 conversas, Pro por R$ 59,90 (compra única), complemento de inferência local por R$ 29,90. Cliente LM Studio e Ollama para iPhone/iPad/Mac — preços, privacidade e alternativas.',
    twitterDescription:
      'Chapper 2026: um app para iPhone/iPad/Mac para conversar com LM Studio, Ollama e endpoints compatíveis com OpenAI, com inferência no dispositivo vendida separadamente. Preços, privacidade e comparação com PocketPal AI e Private LLM.',
    audience:
      'Usuários de iPhone, iPad e Mac que já executam LM Studio ou Ollama em um computador e querem um cliente móvel nativo, ou que estão decidindo entre o modelo de preços em camadas do Chapper (grátis/Pro/no dispositivo) e apps totalmente locais como PocketPal AI ou Private LLM.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'iPad (iPadOS 17+)', 'Mac com Apple Silicon (M1 ou posterior)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Atenção: não há atualização datada do app desde 6 de agosto de 2026 (versão 1.3.1 na App Store), então o Chapper pode estar sem manutenção. Verifique antes de depender dele. O desenvolvedor lista a versão 1.4.0 sem data de lançamento.** **O Chapper é um app para iPhone e iPad que você pode testar de graça, da [Prevolut Ltd](https://prevolut.uk/products/chapper/), feito principalmente como cliente de LM Studio, Ollama, servidor llama.cpp e endpoints compatíveis com OpenAI; o Chapper Pro custa R$ 59,90 uma única vez e a inferência no aparelho é uma compra separada de R$ 29,90.** A camada gratuita para em 20 conversas. O site do desenvolvedor descreve a versão 1.4.0, com um modo agente e o pacote Chapper Pro Suite, que junta as duas compras. Se você quer rodar um modelo no celular de graça e sem servidor, compare com o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review). A PromptQuorum não testou o Chapper.',
    quickAnswerTop: {
      pt: {
        question: 'O Chapper é o mesmo que executar um modelo de IA totalmente no iPhone?',
        answer:
          'Por padrão, não. O Chapper é principalmente um cliente que conecta seu iPhone ou iPad ao LM Studio, Ollama, um servidor llama.cpp ou um endpoint compatível com OpenAI em outra máquina. A inferência no aparelho é uma compra separada de R$ 29,90. O app é grátis com 20 conversas e o Chapper Pro custa R$ 59,90 uma única vez.',
        bullets: [
          'Grátis até 20 conversas; o Chapper Pro é uma compra única de R$ 59,90.',
          'Inferência no aparelho é uma compra separada de R$ 29,90, fora do Pro.',
          'Backends: LM Studio, Ollama, servidor llama.cpp e APIs compatíveis com OpenAI.',
          'App de iPhone e iPad, também em Macs com Apple Silicon e Vision Pro; sem app para Android ou Windows.',
          'O desenvolvedor afirma não exigir conta nem coletar dados; o iCloud é opcional.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Chapper', anchor: 'what-is-chapper' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'Preços: camada gratuita, Pro e o complemento no dispositivo', anchor: 'pricing' },
      { label: 'Backends e modelos suportados', anchor: 'models-and-backends' },
      { label: 'Plataformas: iPhone, iPad, Mac e Vision Pro', anchor: 'platforms' },
      { label: 'Privacidade: o que o Chapper coleta e o que não coleta', anchor: 'privacy' },
      { label: 'Empresa e histórico de versões', anchor: 'history' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'Chapper vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quem o Chapper é indicado', anchor: 'who-should-use' },
      { label: 'Para quem o Chapper não é indicado', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Chapper é um app gratuito com camada de teste e Pro por R$ 59,90 para iPhone/iPad/Mac da Prevolut Ltd, projetado principalmente como cliente para LM Studio, Ollama, servidor llama.cpp e endpoints compatíveis com OpenAI, com inferência realmente no dispositivo como complemento separado por R$ 29,90.',
          },
          {
            type: 'plain-terms',
            text: 'Pense primeiro no Chapper como um app de controle remoto para modelos de IA que rodam no seu Mac ou PC (via LM Studio ou Ollama), e só depois como um app de chat no dispositivo, caso pague a mais para desbloquear a inferência local — não é um app de compra única totalmente local do início ao fim, como algumas concorrentes.',
          },
        ],
        items: [
          'Preço: grátis com limite de 20 conversas; [o Chapper Pro custa R$ 59,90](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679) em compra única; a inferência local no dispositivo é uma compra separada dentro do app por R$ 29,90, segundo a listagem atual da App Store.',
          'Plataformas: iPhone (iOS 17+), iPad (iPadOS 17+) e o app de iPad em Macs com Apple Silicon (macOS 14+) e no Apple Vision Pro (visionOS 1.0+). Sem app para Android ou Windows.',
          'Desenvolvedor: [Prevolut Ltd](https://prevolut.uk/products/chapper/), empresa registrada no Reino Unido (Companies House n.º 17058766) — sem relação com o app bancário Revolut, apesar do nome parecido.',
          'Backends: funciona nativamente com LM Studio, Ollama, servidor llama.cpp e qualquer API compatível com OpenAI; o suporte no dispositivo usa o framework MLX da Apple e, quando disponível, o Apple Foundation Models.',
          'Recursos: modo agente (versão 1.4.0), ferramentas MCP, o shell isolado "C.A.S.H.", personas, saída JSON estruturada, exportação em TXT, PDF, HTML, Markdown, JSON, CSV e XML, leitura em voz alta e um laboratório de requisições de API.',
          'Privacidade: segundo o desenvolvedor, não é preciso conta e nenhum dado é coletado; as conversas ficam no aparelho ou vão para o servidor que você configurar, e a sincronização com o iCloud é opcional.',
          'Poucas avaliações: 3,3 de 5 estrelas com 11 avaliações na App Store dos EUA, amostra pequena demais para conclusões firmes.',
          'Última atualização datada do app: versão 1.3.1, de 6 de agosto de 2026 (App Store). O desenvolvedor lista a versão 1.4.0 sem data de lançamento. A primeira versão saiu em 31 de março de 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'O que é o Chapper',
        content: [
          '**O Chapper é um app nativo da Apple, listado na App Store como "Chapper: AI & LM Studio Client", criado para conectar iPhone, iPad e Mac a modelos de IA — seja no dispositivo, seja em um servidor que você controla.** Sua identidade principal, refletida no próprio nome na App Store, é a de um cliente para o [LM Studio](https://lmstudio.ai/): você executa um modelo em um Mac ou PC usando LM Studio, Ollama ou um servidor llama.cpp, e o Chapper fornece uma interface móvel nativa para conversar com ele pelo celular ou tablet.',
          'Ele é desenvolvido pela [Prevolut Ltd](https://prevolut.uk/products/chapper/), registrada na Inglaterra e no País de Gales (número 17058766 na Companies House). O nome lembra o do app bancário Revolut, mas são empresas sem relação.',
          'A inferência no dispositivo — executar um modelo diretamente no celular ou Mac sem servidor envolvido — também é suportada, usando o framework MLX da Apple e, quando disponível, os próprios Apple Foundation Models. No entanto, segundo a lista atual de compras dentro do app na App Store, esse recurso é vendido como uma compra separada chamada "On Device Local Inference", em vez de vir incluído automaticamente no app base ou na camada Pro. Leitores que queiram um app que funcione no dispositivo por padrão, sem desbloqueio separado, devem comparar isso com apps totalmente locais como [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Private LLM](/pt/power-local-llm/private-llm-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Começar a usar o Chapper difere dependendo de você planejar se conectar a um servidor ou executar um modelo no dispositivo.** Em nenhum dos casos é preciso criar conta.',
        ],
        numberedItems: [
          {
            title: 'Baixe o app',
            whyItMatters: 'Baixe o [Chapper gratuitamente na App Store da Apple](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679). A camada gratuita permite testar o app com limite de 20 conversas antes de decidir comprar o Pro.',
          },
          {
            title: 'Decida: baseado em servidor ou no dispositivo',
            whyItMatters: 'Se você já usa [LM Studio](https://lmstudio.ai/) ou [Ollama](https://ollama.com/) em um Mac ou PC, conecte o Chapper ao endereço desse servidor para o caminho mais rápido até um chat funcionando. Se quiser que o modelo rode diretamente no seu celular sem um computador separado, precisará da compra adicional dentro do app "On Device Local Inference" por R$ 29,90.',
          },
          {
            title: 'Conecte um backend ou escolha um modelo',
            whyItMatters: 'No modo servidor, carregue um modelo no LM Studio, inicie o servidor local e ative [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). Depois informe no Chapper o endereço de rede do computador e a porta (1234 por padrão). Ollama, llama.cpp e endpoints compatíveis com OpenAI se conectam do mesmo jeito. No modo no aparelho, escolha o Foundation Model da Apple ou baixe um modelo MLX.',
          },
          {
            title: 'Decida sobre o Pro',
            whyItMatters: 'O limite de 20 conversas basta para saber se o app serve. O [Chapper Pro (R$ 59,90, compra única)](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679) remove o limite e acrescenta, segundo o desenvolvedor, ferramentas MCP no chat, C.A.S.H., visão ao vivo, memória de longo prazo, todos os formatos de exportação, amostragem avançada, saída estruturada e sincronização com o iCloud. Não inclui modelos no aparelho.',
          },
          {
            title: 'Opcional: ative a sincronização com iCloud',
            whyItMatters: 'A sincronização com o iCloud é opcional. Segundo a política de privacidade, as conversas ficam no banco de dados privado do iCloud da sua própria conta Apple, ao qual a Prevolut não tem acesso.',
          },
        ],
        note: 'Preços, a divisão entre o Pro e a compra de inferência no aparelho e os modelos aceitos podem mudar entre atualizações. Confirme no app ou em [chapper.app](https://chapper.app/) antes de comprar.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços: camada gratuita, Pro e o complemento no dispositivo',
        itemHeadings: true,
        content: [
          '**O Chapper tem duas compras únicas principais além do app grátis.** O Chapper Pro cobre o uso com seus servidores, e o Local On-Device Inference cobre os modelos no aparelho. O desenvolvedor também oferece o Chapper Pro Suite, que junta os dois. Os preços são da [App Store](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679) do Brasil; outros países pagam na própria moeda.',
        ],
        columns: ['Camada', 'Preço', 'O que desbloqueia'],
        rows: [
          {
            'Camada': 'Gratuita',
            'Preço': 'R$ 0',
            'O que desbloqueia': 'Recursos básicos de chat, limitados a 20 conversas',
          },
          {
            'Camada': 'Chapper Pro',
            'Preço': 'R$ 59,90 (compra única)',
            'O que desbloqueia': 'Chats ilimitados, MCP, C.A.S.H., visão ao vivo, memória, estatísticas, iCloud e todas as exportações',
          },
          {
            'Camada': 'On Device Local Inference',
            'Preço': 'R$ 29,90 (compra única, separada do Pro)',
            'O que desbloqueia': 'Apple Foundation Models e modelos MLX baixáveis no aparelho; não faz parte do Pro',
          },
          {
            'Camada': 'Chapper Pro Suite',
            'Preço': 'Mostrado no app',
            'O que desbloqueia': 'Pro e Local On-Device Inference em uma só compra',
          },
          {
            'Camada': 'Gorjetas "Tea"',
            'Preço': 'R$ 6,90–299,90',
            'O que desbloqueia': 'Gorjetas únicas e opcionais para o desenvolvedor; nenhum desbloqueio funcional',
          },
        ],
        note: 'A Prevolut descreve as compras como únicas, sem assinatura. Segundo o desenvolvedor, a Suite custa menos que as duas compras separadas em muitas regiões; o preço dela não aparecia entre as compras no app na App Store. Os preços podem mudar: confira a [App Store](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'Backends e modelos suportados',
        content: [
          '**A principal superfície de integração do Chapper são backends remotos, não uma biblioteca curada de modelos no dispositivo.** Segundo o próprio site do desenvolvedor, ele "funciona nativamente com LM Studio, Ollama, servidor llama.cpp e qualquer API compatível com OpenAI" — você pode apontar o Chapper para qualquer endpoint que fale esse protocolo, incluindo um servidor auto-hospedado na sua própria rede.',
          'Com a compra de inferência no aparelho, o Chapper roda **Apple Foundation Models** em aparelhos compatíveis com Apple Intelligence e modelos **MLX** para download. O desenvolvedor cita Gemma, Qwen, Llama, Mistral e GLM entre as famílias com chamada de ferramentas; os modelos vêm do Hugging Face e depois funcionam offline. Não há catálogo fixo publicado, diferente da biblioteca com mais de 140 modelos do Private LLM.',
          'Como a qualidade e a velocidade do modelo no caminho baseado em servidor dependem inteiramente do que você executa no LM Studio ou Ollama na sua própria máquina, o Chapper em si não define o teto de capacidade do modelo como faria um app totalmente local — ele é uma camada de transporte e interface, com seu próprio hardware realizando a inferência de fato.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plataformas: iPhone, iPad, Mac e Vision Pro',
        itemHeadings: true,
        columns: ['Plataforma', 'O que esperar', 'Nota importante'],
        rows: [
          {
            'Plataforma': 'iPhone',
            'O que esperar': 'Exige iOS 17.0 ou posterior, segundo a listagem da App Store.',
            'Nota importante': 'O chat baseado em servidor (LM Studio/Ollama) precisa de um caminho de rede até esse servidor; o chat no dispositivo precisa do complemento separado de R$ 29,90.',
          },
          {
            'Plataforma': 'iPad',
            'O que esperar': 'Exige iPadOS 17.0 ou posterior; mesmo app e mesmo conjunto de recursos do iPhone.',
            'Nota importante': 'Segundo o desenvolvedor, a versão 1.4.0 mostra lista de chats e conversa lado a lado no iPad.',
          },
          {
            'Plataforma': 'Mac',
            'O que esperar': 'Roda como app de iPad; requer macOS 14.0 ou posterior e chip Apple M1 ou mais novo.',
            'Nota importante': 'A App Store informa: "Projetado para iPad. Não verificado para macOS."',
          },
          {
            'Plataforma': 'Apple Vision Pro',
            'O que esperar': 'Roda como app de iPad; visionOS 1.0 ou posterior.',
            'Nota importante': 'Esta análise não testou de forma independente a experiência no Vision Pro; trate isso como compatibilidade listada na App Store, não como recurso verificado na prática.',
          },
          {
            'Plataforma': 'Android, Windows, Linux',
            'O que esperar': 'Nenhum app oficial no Google Play, na Microsoft Store ou em qualquer repositório de pacotes Linux.',
            'Nota importante': 'Para um cliente parecido no Android, veja o [RikkaHub](https://github.com/rikkahub/rikkahub) ou o [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade: o que o Chapper coleta e o que não coleta',
        content: [
          '**Segundo a Prevolut Ltd, o Chapper não exige conta nem coleta dados.** A política de privacidade diz que as conversas ficam no aparelho ou vão para o servidor que você configurar, e que o iCloud é opcional. Alguns recursos, como busca na web e download de modelos, acessam serviços externos.',
        ],
        items: [
          '**Nenhuma conta necessária.** Você pode baixar e usar o Chapper, incluindo fazer compras dentro do app pelo fluxo de compra padrão da Apple, sem criar um perfil específico do Chapper.',
          '**Sem rastreamento de terceiros, segundo a descrição do desenvolvedor na App Store.** Esta análise se baseia nessa afirmação, não em auditoria independente do tráfego de rede do app de código fechado.',
          '**A sincronização com o iCloud é opcional.** Segundo o desenvolvedor, as conversas sincronizadas vão para o banco privado do iCloud da sua conta Apple, não para a Prevolut.',
          '**Conexões com servidor enviam dados para o endpoint que você configurar.** Se você conectar o Chapper a uma API de terceiros ou hospedada na nuvem compatível com OpenAI em vez do seu próprio servidor local LM Studio/Ollama, seus prompts vão para esse endpoint sob os termos de privacidade dele — isso é uma propriedade geral do modelo cliente/servidor, não específica do Chapper.',
          '**Alguns recursos usam a internet.** A busca na web envia consultas ao provedor escolhido (DuckDuckGo, Brave Search ou Google), e os modelos são baixados do Hugging Face, segundo a política de privacidade.',
          '**A política de privacidade e os termos estão publicados** em [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) e [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — leia-os diretamente para conhecer os termos legais completos e atuais, em vez de confiar apenas no texto de marketing.',
        ],
      },
      history: {
        id: 'history',
        title: 'Empresa e histórico de versões',
        content: [
          '**O Chapper é desenvolvido pela [Prevolut Ltd](https://prevolut.uk/products/chapper/), registrada na Inglaterra e no País de Gales sob o número 17058766.** O app apareceu na App Store em 31 de março de 2026.',
        ],
        items: [
          '**Versão 1.2.0.** Trouxe o shell C.A.S.H., o JSON Lab, visão e envio de arquivos.',
          '**Versão 1.3.0 (20 de maio).** Trouxe modelos no aparelho e Apple Foundation Models; a 1.3.1 veio em 6 de agosto de 2026.',
          '**Versão 1.4.0.** Modo agente com até 20 rodadas de ferramentas por resposta, chamada de ferramentas no aparelho, respostas em segundo plano no iOS 26 e a Pro Suite, segundo o desenvolvedor.',
        ],
        note: 'As datas até a 1.3.1 vêm do histórico de versões da App Store. O desenvolvedor não publicou a data de lançamento da 1.4.0; a App Store ainda mostrava a 1.3.1 quando esta análise foi atualizada.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Vantagem', 'O que isso significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Vantagem': 'Camada gratuita para testar',
            'O que isso significa no uso real': 'Você pode testar a interface e uma conexão com servidor antes de gastar qualquer valor.',
            'Limitação / ressalva': 'Limitada a 20 conversas, e a inferência no dispositivo não está disponível de forma alguma na camada gratuita.',
          },
          {
            'Vantagem': 'Ampla compatibilidade de backends',
            'O que isso significa no uso real': 'Funciona com LM Studio, Ollama, servidor llama.cpp e qualquer endpoint compatível com OpenAI — flexível para quem já roda um servidor local.',
            'Limitação / ressalva': 'A qualidade e a velocidade do modelo dependem inteiramente do servidor ao qual você se conecta, não do app em si.',
          },
          {
            'Vantagem': 'Camada Pro rica em recursos',
            'O que isso significa no uso real': 'Ferramentas MCP, personas, memória de longo prazo, saída JSON estruturada e vários formatos de exportação atendem usos avançados.',
            'Limitação / ressalva': 'O Pro custa R$ 59,90 e os modelos no aparelho são uma compra separada de R$ 29,90.',
          },
          {
            'Vantagem': 'Nenhuma conta necessária',
            'O que isso significa no uso real': 'Instale e comece a conversar sem se cadastrar em nada.',
            'Limitação / ressalva': 'Como o app é de código fechado, a afirmação de "nenhum rastreamento de terceiros" repousa na declaração do próprio desenvolvedor, não em revisão de código independente.',
          },
          {
            'Vantagem': 'App nativo e refinado da Apple',
            'O que isso significa no uso real': 'Roda no iPhone e no iPad, e como app de iPad em Macs com Apple Silicon e no Vision Pro.',
            'Limitação / ressalva': 'Exclusivo da Apple — sem versão para Android ou Windows, ao contrário de algumas concorrentes do tipo servidor-cliente.',
          },
          {
            'Vantagem': 'Preços em camadas e flexíveis',
            'O que isso significa no uso real': 'Usuários que só precisam da função de cliente-servidor podem pular completamente o complemento no dispositivo de R$ 29,90.',
            'Limitação / ressalva': 'Grátis, Pro, no aparelho e Suite são mais difíceis de comparar que um preço único; o Pro não inclui o modo local.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper vs. alternativas',
        columns: ['App', 'Plataformas', 'Preço', 'Acesso a modelos', 'Diferença principal'],
        rows: [
          {
            'App': 'Chapper',
            'Plataformas': 'iPhone/iPad (também Mac, Vision Pro)',
            'Preço': 'Grátis (20 chats) / Pro R$ 59,90 / local R$ 29,90',
            'Acesso a modelos': 'LM Studio, Ollama, llama.cpp, compatível OpenAI; MLX no aparelho (pago)',
            'Diferença principal': 'Sobretudo cliente de servidor; o modo local é outra compra',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone/iPad/Android',
            'Preço': 'Grátis, código aberto; compra Plus opcional',
            'Acesso a modelos': 'Qualquer arquivo GGUF, no aparelho',
            'Diferença principal': 'No aparelho desde o início, sem servidor',
          },
          {
            'App': '[Locally](/pt/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Preço': 'Grátis',
            'Acesso a modelos': 'Modelos MLX no aparelho; LM Studio do computador via LM Link',
            'Diferença principal': 'App do próprio LM Studio; LM Link exige conta LM Studio',
          },
          {
            'App': '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Preço': 'R$ 29,90 compra única',
            'Acesso a modelos': 'Mais de 140 modelos selecionados no aparelho',
            'Diferença principal': 'Um preço fixo, só no aparelho',
          },
          {
            'App': '[Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'Plataformas': 'Encerrado',
            'Preço': 'Indisponível',
            'Acesso a modelos': 'Indisponível',
            'Diferença principal': 'Era um app de roleplay; a análise explica o encerramento',
          },
          {
            'App': '[SillyTavern vs. Agnai vs. RisuAI](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'Plataformas': 'Interfaces web auto-hospedadas',
            'Preço': 'Grátis, código aberto',
            'Acesso a modelos': 'Backends locais ou na nuvem, fichas de personagem',
            'Diferença principal': 'Ecossistema de roleplay, não um app móvel nativo',
          },
          {
            'App': '[LLM Farm](/pt/power-local-llm/llm-farm-review)',
            'Plataformas': 'iOS/macOS',
            'Preço': 'Grátis, código aberto',
            'Acesso a modelos': 'GGUF via llama.cpp, no aparelho',
            'Diferença principal': 'Fora da App Store e do TestFlight; sem atualização desde 30 de janeiro de 2026',
          },
          {
            'App': '[Layla](/pt/power-local-llm/layla-review)',
            'Plataformas': 'iOS/Android',
            'Preço': 'R$ 129,90 mais compras no app',
            'Acesso a modelos': 'GGUF no aparelho; roleplay, mais de 100 vozes',
            'Diferença principal': 'App de companhia multiplataforma; custa mais que o Chapper',
          },
          {
            'App': '[Maid](/pt/power-local-llm/maid-review)',
            'Plataformas': 'Android',
            'Preço': 'Grátis, código aberto (MIT)',
            'Acesso a modelos': 'GGUF no aparelho; remoto Ollama, OpenAI, Anthropic e outros',
            'Diferença principal': 'Local e remoto, só Android desde a versão 3.0.0',
          },
          {
            'App': '[RikkaHub](/pt/power-local-llm/rikkahub-review)',
            'Plataformas': 'Android',
            'Preço': 'Grátis, código aberto',
            'Acesso a modelos': 'APIs na nuvem ou seu servidor Ollama/LM Studio',
            'Diferença principal': 'Cliente Android para servidores; sem modelos no aparelho',
          },
          {
            'App': '[AnythingLLM Mobile](/pt/power-local-llm/anythingllm-mobile-review)',
            'Plataformas': 'Android (fora da App Store)',
            'Preço': 'Grátis, código aberto',
            'Acesso a modelos': 'GGUF no aparelho ou sua instância AnythingLLM',
            'Diferença principal': 'Para espaços AnythingLLM, não é um cliente geral',
          },
        ],
        note: 'Plataformas, preços e recursos de outros apps mudam com frequência; confira cada página antes de decidir. A PromptQuorum não testou o Chapper lado a lado com esses apps.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o Chapper é indicado',
        items: [
          '**Quem já usa LM Studio ou Ollama em um Mac ou PC.** O principal valor do Chapper é uma interface móvel para um servidor que você já tem rodando; é para isso que ele foi feito.',
          '**Usuários Apple que querem um só app para chat com servidor e no aparelho.** Exige as duas compras (ou a Pro Suite) e cobre mais fluxos que um app de função única.',
          '**Usuários avançados que querem ferramentas MCP, personas e saída JSON estruturada.** O Pro tem uma longa lista de recursos, útil para automatizar sua configuração de IA local.',
          '**Quem aceita um app jovem.** Com 11 avaliações na App Store dos EUA e primeira versão em março de 2026, o histórico público é curto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o Chapper não é indicado',
        items: [
          '**Quem quer uma única compra e chat no aparelho sem servidor.** O Chapper vende a inferência local separada do Pro e é voltado a servidores. O [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) (grátis) ou o [Private LLM](/pt/power-local-llm/private-llm-review) (R$ 29,90 uma vez) atendem melhor.',
          '**Usuários de Android, Windows ou Linux.** O Chapper não tem app oficial em nenhuma dessas plataformas — considere o [RikkaHub](https://github.com/rikkahub/rikkahub), o [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) ou o [AnythingLLM Mobile](https://anythingllm.com/mobile) em vez disso.',
          '**Leitores que querem um catálogo grande, nomeado e curado de modelos no dispositivo.** Nem a listagem da App Store nem o site do desenvolvedor publicam uma lista fixa de modelos comparável aos mais de 140 modelos curados do Private LLM; a seleção no dispositivo depende, em vez disso, do ecossistema MLX/Foundation Models da Apple.',
          '**Quem espera um longo histórico público.** O Chapper está na App Store desde março de 2026 com 11 avaliações; o Private LLM está lá desde 2023.',
          "**Leitores que querem especificamente roleplay ou cartões de personagem.** O Chapper é um cliente de chat/API de uso geral, não um app de chat de personagens — as ferramentas comparadas em [SillyTavern vs. Agnai vs. RisuAI](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) foram feitas para esse uso.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto custa o Chapper?',
            a: 'O Chapper é grátis com limite de 20 conversas. O [Chapper Pro é uma compra única de R$ 59,90](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679) e o Local On-Device Inference é outra compra única de R$ 29,90, segundo a App Store do Brasil. Há também a Pro Suite com os dois; o preço aparece no app.',
          },
          {
            q: 'O Chapper executa modelos de IA totalmente no meu iPhone?',
            a: 'Só com a compra separada Local On-Device Inference de R$ 29,90, que usa modelos MLX e, em aparelhos compatíveis, Apple Foundation Models. Caso contrário, o Chapper se conecta ao LM Studio, Ollama, um servidor llama.cpp ou um endpoint compatível com OpenAI rodando em outro lugar.',
          },
          {
            q: 'Quem desenvolve o Chapper?',
            a: 'O Chapper é desenvolvido pela [Prevolut Ltd](https://prevolut.uk/products/chapper/), empresa registrada na Inglaterra e no País de Gales (número Companies House 17058766). Não tem relação com o app bancário Revolut, apesar do nome parecido.',
          },
          {
            q: 'O Chapper está disponível para Android ou Windows?',
            a: 'Não. O Chapper é feito exclusivamente para iPhone (iOS 17+), iPad (iPadOS 17+), Mac (macOS 14+, Apple Silicon) e Apple Vision Pro. Não existe versão oficial para Android, Windows ou Linux.',
          },
          {
            q: 'Quais backends o Chapper suporta?',
            a: 'Segundo o próprio site do desenvolvedor, o Chapper "funciona nativamente com LM Studio, Ollama, servidor llama.cpp e qualquer API compatível com OpenAI". Você também pode apontá-lo para um servidor auto-hospedado na sua própria rede.',
          },
          {
            q: 'O Chapper exige conta?',
            a: 'Não. O desenvolvedor afirma que nenhuma conta é necessária, e o Chapper é usado sem qualquer cadastro — incluindo compras dentro do app, que passam pelo fluxo de compra padrão da Apple.',
          },
          {
            q: 'O Chapper coleta meus dados?',
            a: 'A política de privacidade da Prevolut diz que o Chapper não coleta dados pessoais nem inclui SDK de análise, e o rótulo da App Store informa "Dados não coletados". As conversas vão só para o servidor configurado ou ficam no aparelho. Busca na web e download de modelos acessam serviços externos. Esta análise não auditou o tráfego de rede do app.',
          },
          {
            q: 'Como o Chapper se compara ao PocketPal AI?',
            a: 'O [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) é grátis, de código aberto e roda modelos no aparelho sem servidor. O Chapper é principalmente um cliente para LM Studio, Ollama e servidores compatíveis com OpenAI; o modo local é uma compra separada de R$ 29,90. Escolha o PocketPal AI para chat local grátis e o Chapper se você já tem um servidor local.',
          },
          {
            q: 'O Chapper é bem avaliado?',
            a: 'Na App Store dos EUA, o Chapper tem 3,3 de 5 estrelas com 11 avaliações. É uma amostra muito pequena e não é um sinal forte em nenhum sentido.',
          },
          {
            q: 'O que é o recurso "C.A.S.H." no Chapper?',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) é um ambiente de shell isolado em que você ou um modelo executam comandos no aparelho. Chegou na versão 1.2.0 e faz parte do Chapper Pro. A PromptQuorum não testou suas capacidades nem seus limites de segurança.',
          },
          {
            q: 'Como conecto o Chapper ao LM Studio?',
            a: 'No LM Studio, carregue um modelo, inicie o servidor local e ative [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). No Chapper, informe o endereço de rede do computador e a porta (1234 por padrão), com os dois aparelhos na mesma rede. O LM Studio recomenda ativar a autenticação quando o servidor fica acessível a outros aparelhos.',
          },
          {
            q: 'Qual a diferença entre o Chapper e o Locally, app do próprio LM Studio?',
            a: 'O [Locally](/pt/power-local-llm/locally-ai-review) é o app grátis do LM Studio; o recurso [LM Link](https://lmstudio.ai/blog/locally-lm-link) conecta um iPhone ou iPad ao LM Studio no seu computador, com criptografia de ponta a ponta segundo o LM Studio, e exige conta LM Studio. O Chapper não pede conta e também se conecta a Ollama, llama.cpp e outros servidores compatíveis com OpenAI.',
          },
          {
            q: 'Por que a busca na web do Chapper pode ser lenta com servidor remoto?',
            a: 'A busca roda no celular, então cada resultado volta ao computador de casa, que processa o prompt de novo; um usuário da App Store relatou longas esperas na rede móvel. O desenvolvedor respondeu que a versão 1.4.0 reduz essas idas e voltas e sugeriu rodar as ferramentas no PC pelas integrações MCP do LM Studio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Chapper é uma opção cheia de recursos para quem já usa LM Studio ou Ollama e quer um cliente na Apple: ferramentas MCP, modo agente, personas, saída estruturada e vários formatos de exportação. O principal atrito é a estrutura de preços. A camada grátis para em 20 conversas, o Pro custa R$ 59,90 e os modelos no aparelho mais R$ 29,90, enquanto o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) é grátis e o [Private LLM](/pt/power-local-llm/private-llm-review) custa R$ 29,90 uma vez. O histórico público é curto: primeira versão em março de 2026 e 11 avaliações. Se você já tem um servidor local, teste a camada grátis primeiro; se quer chat no aparelho com no máximo uma compra, comece pelo PocketPal AI ou Private LLM. Não saiu nenhuma atualização datada desde 6 de agosto de 2026: verifique se o app ainda é mantido antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Chapper na App Store](https://apps.apple.com/br/app/chapper-ai-lm-studio-client/id6760984679) — preço, compras dentro do app, compatibilidade de plataformas, avaliações e notas de versão.',
          '[Site oficial do Chapper](https://chapper.app/) — lista de recursos, compatibilidade de backends e declarações de privacidade.',
          '[Prevolut Ltd — página do produto Chapper](https://prevolut.uk/products/chapper/) — modelo de preços, limites da camada gratuita e detalhes da empresa.',
          '[Política de privacidade](https://prevolut.uk/products/chapper/privacy) e [termos de serviço](https://prevolut.uk/products/chapper/terms) do Chapper — termos legais completos.',
          '[Documentação do LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) e [anúncio do LM Link](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — uma alternativa gratuita, de código aberto e no dispositivo por padrão.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app da Apple com preço fixo de R$ 29,90, totalmente no dispositivo, com mais de 140 modelos curados.',
          "[Análise do Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay-2026) — serviço encerrado; a análise explica o que aconteceu.",
          '[SillyTavern vs. Agnai vs. RisuAI](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — uma comparação de interfaces de roleplay auto-hospedadas.',
          '[Os melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama completo de apps para iPhone para entender onde o Chapper se encaixa.',
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em todas as plataformas.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-ar.webp',
    title: 'مراجعة Chapper: عميل الذكاء الاصطناعي وLM Studio لأجهزة آيفون وآيباد وماك',
    seoTitle: 'مراجعة Chapper: عميل LM Studio لآيفون وماك',
    intro:
      'تطبيق Chapper من [Prevolut Ltd](https://prevolut.uk/products/chapper/) هو تطبيق لآيفون وآيباد للمحادثة مع نماذج AI محلية أو مستضافة ذاتيًا، ويعمل أيضًا بصفته تطبيق آيباد على أجهزة Mac بمعالجات Apple وعلى Apple Vision Pro. التنزيل مجاني بحد 20 محادثة. [سعر Chapper Pro هو 9.99 دولارًا لمرة واحدة](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)، أما تشغيل النموذج على الجهاز نفسه بدل الاتصال بخادم فهو شراء آخر داخل التطبيق بسعر 4.99 دولارًا حسب App Store الأمريكي. التطبيق في الأساس عميل لـ[LM Studio](https://lmstudio.ai/) و[Ollama](https://ollama.com/) وخادم llama.cpp والنقاط المتوافقة مع OpenAI، مع نماذج MLX وApple Foundation Models على الجهاز كوضع ثانٍ. تتناول هذه المراجعة الأسعار، وقاعدة التقييمات الصغيرة (3.3 من 5 من 11 تقييمًا في App Store الأمريكي)، ومقارنته بتطبيقات مثل [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) و[Private LLM](/ar/power-local-llm/private-llm-review).',
    metaDescription:
      'مراجعة Chapper 2026: مجاني بحد 20 محادثة، نسخة Pro بسعر 9.99 دولارًا لمرة واحدة، إضافة استدلال محلي بسعر 4.99 دولارًا. عميل LM Studio وOllama لآيفون/آيباد/ماك — الأسعار والخصوصية والبدائل.',
    twitterDescription:
      'مراجعة Chapper 2026: تطبيق لآيفون/آيباد/ماك للمحادثة مع LM Studio وOllama ونقاط نهاية متوافقة مع OpenAI، مع بيع الاستدلال على الجهاز كإضافة منفصلة. الأسعار والخصوصية والمقارنة مع PocketPal AI وPrivate LLM.',
    audience:
      'مستخدمو آيفون وآيباد وماك الذين يشغّلون بالفعل LM Studio أو Ollama على حاسوب ويريدون عميلاً محمولاً أصليًا، أو من يقررون بين نموذج تسعير Chapper المتدرج (مجاني/Pro/على الجهاز) وتطبيقات تعمل بالكامل على الجهاز مثل PocketPal AI أو Private LLM.',
    readTime: '9 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['آيفون (iOS 17 فأعلى)', 'آيباد (iPadOS 17 فأعلى)', 'جهاز Mac بمعالج Apple Silicon (M1 أو أحدث)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**تحذير: لا يوجد تحديث مؤرَّخ للتطبيق منذ 6 أغسطس 2026 (الإصدار 1.3.1 في App Store)، لذا قد يكون Chapper غير مصان. تحقق من ذلك قبل الاعتماد عليه. يذكر المطور الإصدار 1.4.0 دون تاريخ إصدار.** **تطبيق Chapper من [Prevolut Ltd](https://prevolut.uk/products/chapper/) لآيفون وآيباد يمكن تجربته مجانًا، وهو في الأساس عميل لـLM Studio وOllama وخادم llama.cpp والنقاط المتوافقة مع OpenAI؛ سعر Chapper Pro هو 9.99 دولارًا لمرة واحدة، والاستدلال على الجهاز شراء منفصل بسعر 4.99 دولارًا.** تقف الفئة المجانية عند 20 محادثة. يصف موقع المطور الإصدار 1.4.0 الذي يضيف وضع الوكيل وحزمة Chapper Pro Suite التي تجمع الشراءين. إن أردت تشغيل نموذج على هاتفك مجانًا ودون خادم فقارنه بـ[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review). لم تختبر PromptQuorum تطبيق Chapper.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعني استخدام Chapper تشغيل نموذج ذكاء اصطناعي بالكامل على آيفون؟',
        answer:
          'ليس افتراضيًا. Chapper في الأساس عميل يصل آيفون أو آيباد بـLM Studio أو Ollama أو خادم llama.cpp أو نقطة متوافقة مع OpenAI على جهاز آخر. الاستدلال على الجهاز شراء منفصل داخل التطبيق بسعر 4.99 دولارًا. التطبيق مجاني حتى 20 محادثة، وChapper Pro بسعر 9.99 دولارًا لمرة واحدة.',
        bullets: [
          'مجاني حتى 20 محادثة؛ Chapper Pro بسعر 9.99 دولارًا لمرة واحدة.',
          'الاستدلال على الجهاز شراء منفصل بـ4.99 دولارًا وليس ضمن Pro.',
          'الخلفيات: LM Studio وOllama وllama.cpp وواجهات متوافقة مع OpenAI.',
          'لآيفون وآيباد، ويعمل على Mac وVision Pro؛ لا توجد نسخة لأندرويد أو ويندوز.',
          'يقول المطور إنه لا يلزم حساب ولا تُجمع بيانات؛ مزامنة iCloud اختيارية.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو تطبيق Chapper', anchor: 'what-is-chapper' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'الأسعار: المستوى المجاني وPro وإضافة الجهاز', anchor: 'pricing' },
      { label: 'الخدمات الخلفية والنماذج المدعومة', anchor: 'models-and-backends' },
      { label: 'المنصات: آيفون وآيباد وماك وVision Pro', anchor: 'platforms' },
      { label: 'الخصوصية: ما يجمعه Chapper وما لا يجمعه', anchor: 'privacy' },
      { label: 'الشركة وتاريخ الإصدارات', anchor: 'history' },
      { label: 'المقايضات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'Chapper مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'لمن يناسب Chapper', anchor: 'who-should-use' },
      { label: 'لمن لا يناسب Chapper', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'ملخص سريع',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'تطبيق Chapper هو تطبيق مجاني للتجربة مع مستوى Pro بسعر 9.99 دولارًا لأجهزة آيفون/آيباد/ماك من تطوير Prevolut Ltd، مصمم في الأساس كعميل لخدمات LM Studio وOllama وخادم llama.cpp ونقاط النهاية المتوافقة مع OpenAI، مع بيع الاستدلال الحقيقي على الجهاز كإضافة منفصلة بسعر 4.99 دولارًا.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل Chapper أولاً كتطبيق تحكم عن بُعد لنماذج ذكاء اصطناعي تعمل على جهاز Mac أو الكمبيوتر الخاص بك (عبر LM Studio أو Ollama)، وثانيًا فقط كتطبيق محادثة على الجهاز إذا دفعت رسومًا إضافية لفتح الاستدلال المحلي — فهو ليس تطبيقًا بشراء واحد يعمل بالكامل على الجهاز من البداية للنهاية كما هو حال بعض المنافسين.',
          },
        ],
        items: [
          'السعر: مجاني بحد أقصى 20 محادثة؛ [نسخة Chapper Pro بسعر 9.99 دولارًا](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) لمرة واحدة؛ الاستدلال المحلي على الجهاز عملية شراء منفصلة داخل التطبيق بسعر 4.99 دولارًا، وفق قائمة App Store الحالية.',
          'المنصات: آيفون (iOS 17+)، وآيباد (iPadOS 17+)، وتطبيق آيباد على أجهزة Mac بمعالجات Apple (macOS 14+) وApple Vision Pro (visionOS 1.0+). لا توجد نسخة لأندرويد أو ويندوز.',
          'المطور: [Prevolut Ltd](https://prevolut.uk/products/chapper/)، شركة مسجلة في المملكة المتحدة (رقم Companies House 17058766) — لا علاقة لها بتطبيق Revolut المصرفي رغم تشابه الاسم.',
          'الخدمات الخلفية: يعمل بشكل أصلي مع LM Studio وOllama وخادم llama.cpp وأي واجهة برمجة متوافقة مع OpenAI؛ يستخدم الدعم على الجهاز إطار عمل MLX من Apple، وعند توفرها، نماذج Apple Foundation Models.',
          'الميزات: وضع الوكيل (الإصدار 1.4.0)، وأدوات MCP، وبيئة الأوامر المعزولة «C.A.S.H.»، والشخصيات، ومخرجات JSON منظمة، والتصدير إلى TXT وPDF وHTML وMarkdown وJSON وCSV وXML، وتحويل النص إلى كلام، ومختبر لطلبات API.',
          'الخصوصية: يقول المطور إنه لا يلزم حساب ولا تُجمع بيانات؛ تبقى المحادثات على الجهاز أو تذهب إلى الخادم الذي تضبطه، ومزامنة iCloud اختيارية.',
          'التقييمات قليلة: 3.3 من 5 من 11 تقييمًا في App Store الأمريكي، وهي عينة أصغر من أن تسمح باستنتاجات قوية.',
          'أحدث تحديث مؤرَّخ للتطبيق: الإصدار 1.3.1 بتاريخ 6 أغسطس 2026 (App Store). يذكر المطور الإصدار 1.4.0 دون تاريخ إصدار. صدر الإصدار الأول في 31 مارس 2026.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'ما هو تطبيق Chapper',
        content: [
          '**تطبيق Chapper هو تطبيق أصلي من Apple، مُدرج على App Store باسم "Chapper: AI & LM Studio Client"، مصمم لربط آيفون وآيباد وماك بنماذج الذكاء الاصطناعي — سواء كانت تعمل على الجهاز أو على خادم تتحكم فيه بنفسك.** هويته الأساسية، المنعكسة في اسمه على App Store، هي هوية عميل لخدمة [LM Studio](https://lmstudio.ai/): تشغّل نموذجًا على جهاز Mac أو كمبيوتر باستخدام LM Studio أو Ollama أو خادم llama.cpp، ويوفر Chapper واجهة محمولة أصلية للمحادثة معه من هاتفك أو جهازك اللوحي.',
          'تطوّره شركة [Prevolut Ltd](https://prevolut.uk/products/chapper/) المسجلة في إنجلترا وويلز (رقم Companies House هو 17058766). الاسم يشبه تطبيق Revolut المصرفي، لكن الشركتين لا علاقة بينهما.',
          'يُدعم أيضًا الاستدلال على الجهاز — تشغيل النموذج مباشرة على الهاتف أو الماك دون تدخل خادم — باستخدام إطار عمل MLX من Apple، وعند توفرها، نماذج Apple Foundation Models الخاصة بشركة Apple نفسها. مع ذلك، ووفق قائمة عمليات الشراء داخل التطبيق الحالية على App Store، تُباع هذه الميزة كعملية شراء منفصلة باسم "On Device Local Inference" بدلاً من تضمينها تلقائيًا في التطبيق الأساسي أو مستوى Pro. على القراء الراغبين في تطبيق يعمل على الجهاز افتراضيًا دون فتح منفصل، موازنة ذلك مع تطبيقات محلية بالكامل مثل [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**تختلف طريقة البدء باستخدام Chapper حسب ما إذا كنت تخطط للاتصال بخادم أو تشغيل نموذج على الجهاز.** لا يتطلب أي من الخيارين إنشاء حساب.',
        ],
        numberedItems: [
          {
            title: 'تنزيل التطبيق',
            whyItMatters: 'احصل على [Chapper مجانًا من App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679). يتيح لك المستوى المجاني تجربة التطبيق بحد أقصى 20 محادثة قبل أن تقرر شراء نسخة Pro.',
          },
          {
            title: 'قرر: عبر خادم أو على الجهاز',
            whyItMatters: 'إذا كنت تشغّل بالفعل [LM Studio](https://lmstudio.ai/) أو [Ollama](https://ollama.com/) على جهاز Mac أو كمبيوتر، اربط Chapper بعنوان ذلك الخادم للحصول على أسرع طريق لمحادثة تعمل. أما إذا أردت تشغيل النموذج مباشرة على هاتفك دون حاسوب منفصل، فستحتاج إلى عملية الشراء الإضافية داخل التطبيق "On Device Local Inference" بسعر 4.99 دولارًا.',
          },
          {
            title: 'ربط خدمة خلفية أو اختيار نموذج',
            whyItMatters: 'في وضع الخادم، حمّل نموذجًا في LM Studio وشغّل الخادم المحلي وفعّل [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). ثم أدخل في Chapper عنوان الحاسوب على الشبكة والمنفذ (1234 افتراضيًا). تتصل Ollama وllama.cpp والنقاط المتوافقة مع OpenAI بالطريقة نفسها. في وضع الجهاز، اختر Foundation Model من Apple أو نزّل نموذج MLX.',
          },
          {
            title: 'قرر بشأن نسخة Pro',
            whyItMatters: 'حد 20 محادثة يكفي للحكم على ملاءمة التطبيق. يزيل [Chapper Pro (9.99 دولارًا لمرة واحدة)](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) الحد، ويضيف حسب المطور أدوات MCP داخل المحادثة وC.A.S.H. والرؤية المباشرة والذاكرة طويلة المدى وكل صيغ التصدير والتحكم المتقدم في العينات والمخرجات المنظمة ومزامنة iCloud. لا يشمل النماذج على الجهاز.',
          },
          {
            title: 'اختياري: تفعيل مزامنة iCloud',
            whyItMatters: 'مزامنة iCloud اختيارية. تقول سياسة الخصوصية إن المحادثات تُحفظ في قاعدة iCloud الخاصة بحساب Apple الخاص بك، ولا تصل إليها Prevolut.',
          },
        ],
        note: 'قد تتغير الأسعار وتقسيم الميزات بين Pro وشراء الاستدلال على الجهاز والنماذج المدعومة مع التحديثات. تحقق من التفاصيل في التطبيق أو على [chapper.app](https://chapper.app/) قبل الشراء.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار: المستوى المجاني وPro وإضافة الجهاز',
        itemHeadings: true,
        content: [
          '**في Chapper عمليتا شراء رئيسيتان لمرة واحدة فوق التطبيق المجاني.** يغطي Chapper Pro العمل مع خوادمك، ويغطي Local On-Device Inference النماذج على الجهاز. ويقدّم المطور أيضًا Chapper Pro Suite التي تجمعهما. الأسعار من [App Store الأمريكي](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)، وتُحتسب في المتاجر الأخرى بالعملة المحلية.',
        ],
        columns: ['المستوى', 'السعر', 'ما يتم فتحه'],
        rows: [
          {
            'المستوى': 'مجاني',
            'السعر': '0 دولار',
            'ما يتم فتحه': 'ميزات محادثة أساسية، بحد أقصى 20 محادثة',
          },
          {
            'المستوى': 'Chapper Pro',
            'السعر': '9.99 دولارًا (لمرة واحدة)',
            'ما يتم فتحه': 'محادثات بلا حد، MCP، C.A.S.H.، رؤية مباشرة، ذاكرة، تحليلات، iCloud، كل صيغ التصدير',
          },
          {
            'المستوى': 'On Device Local Inference',
            'السعر': '4.99 دولارًا (لمرة واحدة، منفصل عن Pro)',
            'ما يتم فتحه': 'Apple Foundation Models ونماذج MLX القابلة للتنزيل على الجهاز؛ ليست ضمن Pro',
          },
          {
            'المستوى': 'Chapper Pro Suite',
            'السعر': 'يظهر داخل التطبيق',
            'ما يتم فتحه': 'Pro وLocal On-Device Inference في شراء واحد',
          },
          {
            'المستوى': 'إكراميات "Tea"',
            'السعر': '0.99–44.99 دولارًا',
            'ما يتم فتحه': 'إكراميات اختيارية لمرة واحدة للمطور؛ دون أي فتح وظيفي',
          },
        ],
        note: 'تصف Prevolut عمليات الشراء بأنها لمرة واحدة دون اشتراك. ويقول المطور إن الحزمة أرخص من الشراءين منفصلين في مناطق كثيرة؛ ولم يظهر سعرها ضمن المشتريات داخل التطبيق في App Store الأمريكي. قد تتغير الأسعار، فراجع [App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679).',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: 'الخدمات الخلفية والنماذج المدعومة',
        content: [
          '**سطح التكامل الأساسي لتطبيق Chapper هو الخدمات الخلفية عن بُعد، وليس مكتبة نماذج منسقة على الجهاز.** وفق موقع المطور نفسه، "يعمل بشكل أصلي مع LM Studio وOllama وخادم llama.cpp وأي واجهة برمجة متوافقة مع OpenAI" — يمكنك توجيه Chapper إلى أي نقطة نهاية تتحدث ذلك البروتوكول، بما في ذلك خادم مستضاف ذاتيًا على شبكتك الخاصة.',
          'مع شراء الاستدلال على الجهاز يشغّل Chapper **Apple Foundation Models** على أجهزة Apple Intelligence المدعومة ونماذج **MLX** قابلة للتنزيل. يذكر المطور Gemma وQwen وLlama وMistral وGLM ضمن العائلات التي تدعم استدعاء الأدوات؛ تُنزّل النماذج من Hugging Face ثم تعمل دون اتصال. لا توجد قائمة نماذج ثابتة منشورة، بخلاف مكتبة Private LLM التي تضم أكثر من 140 نموذجًا.',
          'وبما أن جودة النموذج وسرعته في المسار المعتمد على الخادم تعتمدان كليًا على ما تشغّله في LM Studio أو Ollama على جهازك الخاص، فإن Chapper نفسه لا يحدد سقف قدرة النموذج كما يفعل تطبيق يعمل بالكامل على الجهاز — فهو طبقة نقل وواجهة، بينما يقوم عتادك الخاص بعملية الاستدلال الفعلية.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'المنصات: آيفون وآيباد وماك وVision Pro',
        itemHeadings: true,
        columns: ['المنصة', 'ما يمكن توقعه', 'ملاحظة مهمة'],
        rows: [
          {
            'المنصة': 'آيفون',
            'ما يمكن توقعه': 'يتطلب iOS 17.0 أو أحدث، وفق قائمة App Store.',
            'ملاحظة مهمة': 'تتطلب المحادثة عبر الخادم (LM Studio/Ollama) مسار شبكة إلى ذلك الخادم؛ وتتطلب المحادثة على الجهاز إضافة منفصلة بسعر 4.99 دولارًا.',
          },
          {
            'المنصة': 'آيباد',
            'ما يمكن توقعه': 'يتطلب iPadOS 17.0 أو أحدث؛ نفس التطبيق ونفس مجموعة الميزات كما في آيفون.',
            'ملاحظة مهمة': 'حسب المطور، يعرض الإصدار 1.4.0 قائمة المحادثات والمحادثة جنبًا إلى جنب على آيباد.',
          },
          {
            'المنصة': 'ماك',
            'ما يمكن توقعه': 'يعمل بصفته تطبيق آيباد؛ يتطلب macOS 14.0 أو أحدث وشريحة Apple M1 أو أحدث.',
            'ملاحظة مهمة': 'يذكر App Store: «مصمم لـiPad. لم يُتحقق منه على macOS».',
          },
          {
            'المنصة': 'Apple Vision Pro',
            'ما يمكن توقعه': 'يعمل بصفته تطبيق آيباد؛ visionOS 1.0 أو أحدث.',
            'ملاحظة مهمة': 'لم تختبر هذه المراجعة تجربة Vision Pro بشكل مستقل؛ اعتبر ذلك توافقًا مُدرجًا على App Store، وليس ميزة تم التحقق منها عمليًا.',
          },
          {
            'المنصة': 'أندرويد وويندوز ولينكس',
            'ما يمكن توقعه': 'لا يوجد تطبيق رسمي على Google Play أو Microsoft Store أو أي مستودع حزم لينكس.',
            'ملاحظة مهمة': 'للحصول على عميل مشابه على أندرويد انظر [RikkaHub](https://github.com/rikkahub/rikkahub) أو [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية: ما يجمعه Chapper وما لا يجمعه',
        content: [
          '**تقول Prevolut Ltd إن Chapper لا يحتاج إلى حساب ولا يجمع بيانات.** تنص سياسة الخصوصية على أن المحادثات تبقى على الجهاز أو تذهب إلى الخادم الذي تضبطه، وأن مزامنة iCloud اختيارية. بعض الميزات، مثل البحث في الويب وتنزيل النماذج، تتصل بخدمات خارجية.',
        ],
        items: [
          '**لا حاجة لحساب.** يمكنك تنزيل واستخدام Chapper، بما في ذلك إجراء عمليات شراء داخل التطبيق عبر عملية الشراء القياسية من Apple، دون إنشاء ملف تعريف خاص بـ Chapper.',
          '**لا تتبع من أطراف ثالثة، حسب وصف المطور في App Store.** تعتمد هذه المراجعة على هذا التصريح، لا على تدقيق مستقل لحركة شبكة التطبيق مغلق المصدر.',
          '**مزامنة iCloud اختيارية.** يقول المطور إن المحادثات المتزامنة تذهب إلى قاعدة iCloud الخاصة بحساب Apple الخاص بك، لا إلى Prevolut.',
          '**اتصالات الخادم ترسل البيانات إلى نقطة النهاية التي تحددها.** إذا وصلت Chapper بواجهة برمجة تطبيقات خارجية أو مستضافة سحابيًا ومتوافقة مع OpenAI بدلاً من خادمك المحلي الخاص LM Studio/Ollama، فستذهب مطالباتك إلى تلك النقطة وفق شروط الخصوصية الخاصة بها — وهذه خاصية عامة لنموذج العميل/الخادم، وليست خاصة بـ Chapper.',
          '**بعض الميزات تتصل بالإنترنت.** يرسل البحث في الويب الاستعلامات إلى المزوّد الذي تختاره (DuckDuckGo أو Brave Search أو Google)، وتُنزّل النماذج من Hugging Face حسب سياسة الخصوصية.',
          '**سياسة الخصوصية والشروط منشورة** على [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy) و[prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms) — اقرأها مباشرة لمعرفة الشروط القانونية الكاملة والحالية بدلاً من الاعتماد فقط على نصوص التسويق.',
        ],
      },
      history: {
        id: 'history',
        title: 'الشركة وتاريخ الإصدارات',
        content: [
          '**تطوّر Chapper شركة [Prevolut Ltd](https://prevolut.uk/products/chapper/) المسجلة في إنجلترا وويلز برقم 17058766.** ظهر التطبيق في App Store في 31 مارس 2026.',
        ],
        items: [
          '**الإصدار 1.2.0.** أضاف سير عمل الأوامر C.A.S.H. ومختبر JSON ودعم الرؤية ورفع الملفات.',
          '**الإصدار 1.3.0 (20 مايو).** أضاف النماذج المحلية على الجهاز ودعم Apple Foundation Models؛ ثم صدر 1.3.1 في 6 أغسطس 2026.',
          '**الإصدار 1.4.0.** حسب المطور: وضع وكيل بما يصل إلى 20 جولة أدوات لكل إجابة، واستدعاء أدوات على الجهاز، وإكمال الردود في الخلفية على iOS 26، وحزمة Pro Suite.',
        ],
        note: 'التواريخ حتى 1.3.1 من سجل الإصدارات في App Store. لم ينشر المطور تاريخ إصدار 1.4.0، وكانت صفحة App Store لا تزال تعرض 1.3.1 عند تحديث هذه المراجعة.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا مقابل القيود',
        columns: ['الميزة', 'ماذا تعني في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'مستوى مجاني للتجربة',
            'ماذا تعني في الاستخدام الفعلي': 'يمكنك اختبار الواجهة والاتصال بخادم قبل إنفاق أي مبلغ.',
            'القيد / التحفظ': 'محدود بـ 20 محادثة، والاستدلال على الجهاز غير متاح إطلاقًا في المستوى المجاني.',
          },
          {
            'الميزة': 'توافق واسع مع الخدمات الخلفية',
            'ماذا تعني في الاستخدام الفعلي': 'يعمل مع LM Studio وOllama وخادم llama.cpp وأي نقطة نهاية متوافقة مع OpenAI — مرن لمن يشغّل بالفعل خادمًا محليًا.',
            'القيد / التحفظ': 'تعتمد جودة النموذج وسرعته كليًا على الخادم الذي تتصل به، وليس على التطبيق نفسه.',
          },
          {
            'الميزة': 'مستوى Pro غني بالميزات',
            'ماذا تعني في الاستخدام الفعلي': 'تغطي أدوات MCP والشخصيات والذاكرة طويلة المدى ومخرجات JSON المنظمة وعدة صيغ تصدير استخدامات متقدمة.',
            'القيد / التحفظ': 'سعر Pro هو 9.99 دولارًا، والنماذج على الجهاز شراء منفصل بـ4.99 دولارًا.',
          },
          {
            'الميزة': 'لا حاجة لحساب',
            'ماذا تعني في الاستخدام الفعلي': 'ثبّت التطبيق وابدأ المحادثة دون التسجيل في أي شيء.',
            'القيد / التحفظ': 'بما أن التطبيق مغلق المصدر، فإن ادعاء "لا تتبع من طرف ثالث" يستند إلى تصريح المطور نفسه وليس إلى مراجعة كود مستقلة.',
          },
          {
            'الميزة': 'تطبيق Apple أصلي ومتقن',
            'ماذا تعني في الاستخدام الفعلي': 'يعمل على آيفون وآيباد، وبصفته تطبيق آيباد على Mac وVision Pro.',
            'القيد / التحفظ': 'حصري لأجهزة Apple — لا توجد نسخة أندرويد أو ويندوز، خلافًا لبعض المنافسين من نوع عميل-خادم.',
          },
          {
            'الميزة': 'تسعير متدرج ومرن',
            'ماذا تعني في الاستخدام الفعلي': 'يمكن للمستخدمين المحتاجين فقط لميزة العميل-الخادم تجاهل إضافة الجهاز البالغة 4.99 دولارًا تمامًا.',
            'القيد / التحفظ': 'مقارنة المجاني وPro والجهاز والحزمة أصعب من سعر واحد؛ وPro لا يشمل وضع الجهاز.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر', 'الوصول إلى النماذج', 'الفرق الجوهري'],
        rows: [
          {
            'التطبيق': 'Chapper',
            'المنصات': 'آيفون/آيباد (وأيضًا Mac وVision Pro)',
            'السعر': 'مجاني (20 محادثة) / Pro 9.99$ / على الجهاز 4.99$',
            'الوصول إلى النماذج': 'LM Studio وOllama وllama.cpp ومتوافق OpenAI؛ MLX على الجهاز (مدفوع)',
            'الفرق الجوهري': 'عميل خوادم في الأساس؛ وضع الجهاز شراء منفصل',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'آيفون/آيباد/أندرويد',
            'السعر': 'مجاني ومفتوح المصدر؛ شراء Plus اختياري',
            'الوصول إلى النماذج': 'أي ملف GGUF على الجهاز',
            'الفرق الجوهري': 'على الجهاز منذ البداية دون خادم',
          },
          {
            'التطبيق': '[Locally](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'آيفون/آيباد/Mac',
            'السعر': 'مجاني',
            'الوصول إلى النماذج': 'نماذج MLX على الجهاز؛ وLM Studio في الحاسوب عبر LM Link',
            'الفرق الجوهري': 'تطبيق LM Studio نفسه؛ LM Link يتطلب حساب LM Studio',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'آيفون/آيباد/Mac',
            'السعر': '4.99$ لمرة واحدة',
            'الوصول إلى النماذج': 'أكثر من 140 نموذجًا منتقى على الجهاز',
            'الفرق الجوهري': 'سعر ثابت واحد، على الجهاز فقط',
          },
          {
            'التطبيق': '[Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            'المنصات': 'متوقف',
            'السعر': 'غير متاح',
            'الوصول إلى النماذج': 'غير متاح',
            'الفرق الجوهري': 'كان تطبيق لعب أدوار؛ تشرح المراجعة الإغلاق',
          },
          {
            'التطبيق': '[SillyTavern vs. Agnai vs. RisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            'المنصات': 'واجهات ويب مستضافة ذاتيًا',
            'السعر': 'مجاني ومفتوح المصدر',
            'الوصول إلى النماذج': 'خلفيات محلية أو سحابية وبطاقات شخصيات',
            'الفرق الجوهري': 'منظومة لعب أدوار وليست تطبيقًا أصليًا للهاتف',
          },
          {
            'التطبيق': '[LLM Farm](/ar/power-local-llm/llm-farm-review)',
            'المنصات': 'iOS/macOS',
            'السعر': 'مجاني ومفتوح المصدر',
            'الوصول إلى النماذج': 'GGUF عبر llama.cpp على الجهاز',
            'الفرق الجوهري': 'غير موجود في App Store أو TestFlight؛ بلا تحديث منذ 30 يناير 2026',
          },
          {
            'التطبيق': '[Layla](/ar/power-local-llm/layla-review)',
            'المنصات': 'iOS/أندرويد',
            'السعر': '19.99$ ومشتريات داخل التطبيق',
            'الوصول إلى النماذج': 'GGUF على الجهاز؛ لعب أدوار وأكثر من 100 صوت',
            'الفرق الجوهري': 'تطبيق رفيق متعدد المنصات؛ أغلى من Chapper',
          },
          {
            'التطبيق': '[Maid](/ar/power-local-llm/maid-review)',
            'المنصات': 'أندرويد',
            'السعر': 'مجاني ومفتوح المصدر (MIT)',
            'الوصول إلى النماذج': 'GGUF على الجهاز؛ وعن بُعد Ollama وOpenAI وAnthropic وغيرها',
            'الفرق الجوهري': 'محلي وبعيد، أندرويد فقط منذ الإصدار 3.0.0',
          },
          {
            'التطبيق': '[RikkaHub](/ar/power-local-llm/rikkahub-review)',
            'المنصات': 'أندرويد',
            'السعر': 'مجاني ومفتوح المصدر',
            'الوصول إلى النماذج': 'واجهات سحابية أو خادم Ollama/LM Studio الخاص بك',
            'الفرق الجوهري': 'عميل أندرويد للخوادم؛ بلا نماذج على الجهاز',
          },
          {
            'التطبيق': '[AnythingLLM Mobile](/ar/power-local-llm/anythingllm-mobile-review)',
            'المنصات': 'أندرويد (ليس في App Store)',
            'السعر': 'مجاني ومفتوح المصدر',
            'الوصول إلى النماذج': 'GGUF على الجهاز أو نسخة AnythingLLM الخاصة بك',
            'الفرق الجوهري': 'لمساحات AnythingLLM وليس عميلًا عامًا',
          },
        ],
        note: 'تتغير منصات التطبيقات الأخرى وأسعارها وميزاتها كثيرًا؛ راجع صفحة كل منها. لم تختبر PromptQuorum تطبيق Chapper جنبًا إلى جنب معها.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب Chapper',
        items: [
          '**من يشغّل LM Studio أو Ollama على Mac أو حاسوب.** القيمة الأساسية لتطبيق Chapper هي واجهة للهاتف لخادم يعمل لديك بالفعل، وهذا هو غرضه الأساسي.',
          '**مستخدمو Apple الذين يريدون تطبيقًا واحدًا لمحادثة الخادم والجهاز.** يتطلب ذلك الشراءين (أو Pro Suite)، ويغطي استخدامات أكثر من تطبيق أحادي الغرض.',
          '**المستخدمون المتقدمون الذين يريدون أدوات MCP والشخصيات ومخرجات JSON المنظمة.** لفئة Pro قائمة ميزات طويلة تفيد من يريد أتمتة إعداد الذكاء الاصطناعي المحلي.',
          '**من يقبلون تطبيقًا حديثًا.** مع 11 تقييمًا في App Store الأمريكي وإصدار أول في مارس 2026، فالسجل العلني قصير.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب Chapper',
        items: [
          '**من يريد شراءً واحدًا ومحادثة على الجهاز دون خادم.** يبيع Chapper الاستدلال على الجهاز منفصلًا عن Pro ويركز على الخوادم. [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) (مجاني) أو [Private LLM](/ar/power-local-llm/private-llm-review) (4.99 دولارًا مرة واحدة) أنسب.',
          '**مستخدمو أندرويد أو ويندوز أو لينكس.** لا يملك Chapper تطبيقًا رسميًا على أي من هذه المنصات — فكر بدلًا من ذلك في [RikkaHub](https://github.com/rikkahub/rikkahub) أو [Maid](https://github.com/Mobile-Artificial-Intelligence/maid) أو [AnythingLLM Mobile](https://anythingllm.com/mobile).',
          '**القراء الراغبون في كتالوج كبير ومسمّى ومنسق من النماذج على الجهاز.** لا تنشر قائمة App Store ولا موقع المطور قائمة ثابتة للنماذج تضاهي أكثر من 140 نموذجًا منسقًا في Private LLM؛ يعتمد الاختيار على الجهاز بدلاً من ذلك على منظومة MLX/Foundation Models الخاصة بـ Apple.',
          '**من يريد سجلًا علنيًا طويلًا.** Chapper موجود في App Store منذ مارس 2026 بـ11 تقييمًا؛ وPrivate LLM منذ 2023.',
          "**القراء الذين يريدون تحديدًا ميزات لعب الأدوار أو بطاقات الشخصيات.** Chapper عميل دردشة/API عام وليس تطبيق دردشة شخصيات — فالأدوات المقارَنة في [SillyTavern vs. Agnai vs. RisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) مصممة لهذا الاستخدام.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم يكلف تطبيق Chapper؟',
            a: 'Chapper مجاني بحد 20 محادثة. حسب App Store الأمريكي، [Chapper Pro شراء لمرة واحدة بسعر 9.99 دولارًا](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) وLocal On-Device Inference شراء آخر لمرة واحدة بسعر 4.99 دولارًا. ويقدّم المطور Pro Suite التي تضمهما، ويظهر سعرها داخل التطبيق.',
          },
          {
            q: 'هل يشغّل Chapper نماذج الذكاء الاصطناعي بالكامل على هاتفي آيفون؟',
            a: 'فقط مع الشراء المنفصل Local On-Device Inference بسعر 4.99 دولارًا، الذي يستخدم نماذج MLX، وApple Foundation Models على الأجهزة المدعومة. وإلا فيتصل Chapper بـLM Studio أو Ollama أو خادم llama.cpp أو نقطة متوافقة مع OpenAI تعمل في مكان آخر.',
          },
          {
            q: 'من يطوّر تطبيق Chapper؟',
            a: 'يطوّر تطبيق Chapper شركة [Prevolut Ltd](https://prevolut.uk/products/chapper/)، وهي شركة مسجلة في إنجلترا وويلز (رقم Companies House 17058766). لا علاقة لها بتطبيق Revolut المصرفي رغم تشابه الاسم.',
          },
          {
            q: 'هل تطبيق Chapper متاح على أندرويد أو ويندوز؟',
            a: 'لا. تطبيق Chapper مصمم حصريًا لآيفون (iOS 17 فأعلى) وآيباد (iPadOS 17 فأعلى) وماك (macOS 14 فأعلى، Apple Silicon) وApple Vision Pro. لا توجد نسخة رسمية لأندرويد أو ويندوز أو لينكس.',
          },
          {
            q: 'ما الخدمات الخلفية التي يدعمها Chapper؟',
            a: 'وفق موقع المطور نفسه، "يعمل Chapper بشكل أصلي مع LM Studio وOllama وخادم llama.cpp وأي واجهة برمجة متوافقة مع OpenAI". يمكنك أيضًا توجيهه إلى خادم مستضاف ذاتيًا على شبكتك الخاصة.',
          },
          {
            q: 'هل يتطلب Chapper حسابًا؟',
            a: 'لا. يؤكد المطور عدم الحاجة لحساب، ويُستخدم Chapper دون أي تسجيل — بما في ذلك عمليات الشراء داخل التطبيق، التي تمر عبر عملية الشراء القياسية من Apple.',
          },
          {
            q: 'هل يجمع Chapper بياناتي؟',
            a: 'تنص سياسة خصوصية Prevolut على أن Chapper لا يجمع بيانات شخصية ولا يتضمن SDK للتحليلات، وتعرض بطاقة App Store «لم يتم جمع البيانات». تذهب المحادثات إلى الخادم الذي تضبطه فقط أو تبقى على الجهاز. أما البحث في الويب وتنزيل النماذج فيتصلان بخدمات خارجية. لم تدقق هذه المراجعة حركة شبكة التطبيق.',
          },
          {
            q: 'كيف يقارَن Chapper بـ PocketPal AI؟',
            a: '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) مجاني ومفتوح المصدر ويشغّل النماذج على الجهاز دون خادم. Chapper في الأساس عميل لـLM Studio وOllama والخوادم المتوافقة مع OpenAI، ووضع الجهاز شراء منفصل بـ4.99 دولارًا. اختر PocketPal AI للمحادثة المجانية على الجهاز، وChapper إن كان لديك خادم محلي.',
          },
          {
            q: 'هل تقييمات Chapper جيدة؟',
            a: 'في App Store الأمريكي لدى Chapper 3.3 من 5 من 11 تقييمًا. العينة صغيرة جدًا ولا تعد إشارة قوية في أي اتجاه.',
          },
          {
            q: 'ما ميزة "C.A.S.H." في Chapper؟',
            a: 'C.A.S.H. (Chapper Adaptive Shell Host) بيئة أوامر معزولة تنفّذ فيها أنت أو النموذج أوامر على الجهاز. ظهرت في الإصدار 1.2.0 وهي جزء من Chapper Pro. لم تختبر PromptQuorum قدراتها أو حدودها الأمنية.',
          },
          {
            q: 'كيف أصل Chapper بـLM Studio؟',
            a: 'في LM Studio حمّل نموذجًا وشغّل الخادم المحلي وفعّل [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network). ثم أدخل في Chapper عنوان الحاسوب والمنفذ (1234 افتراضيًا) مع وجود الجهازين على الشبكة نفسها. تنصح LM Studio بتفعيل المصادقة إذا كان الخادم متاحًا لأجهزة أخرى.',
          },
          {
            q: 'ما الفرق بين Chapper وتطبيق Locally من LM Studio؟',
            a: '[Locally](/ar/power-local-llm/locally-ai-review) تطبيق LM Studio المجاني؛ تصل ميزة [LM Link](https://lmstudio.ai/blog/locally-lm-link) آيفون أو آيباد بـLM Studio على حاسوبك، بتشفير من طرف إلى طرف حسب LM Studio، وتتطلب حساب LM Studio. لا يحتاج Chapper إلى حساب ويتصل أيضًا بـOllama وllama.cpp وخوادم أخرى متوافقة مع OpenAI.',
          },
          {
            q: 'لماذا قد يكون البحث في الويب بطيئًا في Chapper مع خادم بعيد؟',
            a: 'يجري البحث على الهاتف، فيعود كل نتيجة إلى حاسوب المنزل الذي يعالج الطلب من جديد؛ أفاد أحد مقيّمي App Store بانتظار طويل عبر بيانات الهاتف. وردّ المطور بأن الإصدار 1.4.0 يقلل هذه الجولات، ونصح بتشغيل الأدوات على الحاسوب عبر تكاملات MCP في LM Studio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content:
          'Chapper خيار غني بالميزات لمن يستخدم LM Studio أو Ollama ويريد عميلًا على أجهزة Apple: أدوات MCP ووضع الوكيل والشخصيات والمخرجات المنظمة وعدة صيغ تصدير. العقبة الرئيسية هي بنية الأسعار: تقف الفئة المجانية عند 20 محادثة، وPro بسعر 9.99 دولارًا، والنماذج على الجهاز بـ4.99 دولارًا إضافية، بينما [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) مجاني و[Private LLM](/ar/power-local-llm/private-llm-review) بسعر 4.99 دولارًا لمرة واحدة. والسجل العلني قصير: إصدار أول في مارس 2026 و11 تقييمًا. إن كان لديك خادم محلي فجرّب الفئة المجانية أولًا؛ وإن أردت محادثة على الجهاز بشراء واحد على الأكثر فابدأ بـPocketPal AI أو Private LLM. لم يظهر أي تحديث مؤرَّخ للتطبيق منذ 6 أغسطس 2026، لذا تأكد من استمرار صيانته قبل الدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Chapper على App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) — السعر وعمليات الشراء داخل التطبيق وتوافق المنصات والتقييمات وملاحظات الإصدار.',
          '[موقع Chapper الرسمي](https://chapper.app/) — قائمة الميزات وتوافق الخدمات الخلفية وتصريحات الخصوصية.',
          '[Prevolut Ltd — صفحة منتج Chapper](https://prevolut.uk/products/chapper/) — نموذج التسعير وحدود المستوى المجاني وتفاصيل الشركة.',
          '[سياسة خصوصية Chapper](https://prevolut.uk/products/chapper/privacy) و[شروط الخدمة](https://prevolut.uk/products/chapper/terms) — الشروط القانونية الكاملة.',
          '[توثيق LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) و[إعلان LM Link](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — بديل مجاني ومفتوح المصدر وعلى الجهاز افتراضيًا.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق Apple بسعر ثابت 4.99 دولارًا، يعمل بالكامل على الجهاز، مع أكثر من 140 نموذجًا منسقًا.',
          "[مراجعة Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay-2026) — توقفت الخدمة؛ وتشرح المراجعة ما حدث.",
          '[SillyTavern vs. Agnai vs. RisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — مقارنة بين واجهات لعب الأدوار المستضافة ذاتيًا.',
          '[أفضل تطبيقات LLM المحلية لآيفون في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الاستعراض الكامل لتطبيقات آيفون لمعرفة موقع Chapper بينها.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — دليل أوسع لأدوات LLM المحلية عبر جميع المنصات.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-zh.webp',
    title: 'Chapper评测:适用于iPhone、iPad和Mac的AI与LM Studio客户端',
    seoTitle: 'Chapper评测:iPhone和Mac的LM Studio客户端',
    intro:
      'Chapper由[Prevolut Ltd](https://prevolut.uk/products/chapper/)开发，是一款用于与本地及自托管AI模型对话的iPhone和iPad应用；它还能以iPad应用形式在Apple芯片Mac和Apple Vision Pro上运行。下载免费，对话上限为20个。[Chapper Pro为9.99美元一次性购买](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)，而在设备上直接运行模型（不连接服务器）是另一项4.99美元的应用内购买，以美国区App Store为准。Chapper主要是[LM Studio](https://lmstudio.ai/)、[Ollama](https://ollama.com/)、llama.cpp服务器和OpenAI兼容端点的客户端，设备端MLX模型和Apple Foundation Models是第二种模式。本评测介绍价格、仍然很少的评分（美国区App Store 11条评分，3.3/5），以及它与[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Private LLM](/zh/power-local-llm/private-llm-review)等应用的区别。',
    metaDescription:
      'Chapper评测2026:免费(限20次对话)、Pro一次性购买9.99美元、设备端推理附加购买4.99美元。适用于iPhone/iPad/Mac的LM Studio和Ollama客户端——价格、隐私和替代方案。',
    twitterDescription:
      'Chapper评测2026:一款用于iPhone/iPad/Mac的应用,可与LM Studio、Ollama及OpenAI兼容端点对话,设备端推理作为单独附加项目出售。价格、隐私,以及与PocketPal AI和Private LLM的比较。',
    audience:
      '已经在电脑上运行LM Studio或Ollama、希望获得原生移动客户端的iPhone、iPad和Mac用户,或正在Chapper的分层定价模式(免费/Pro/设备端)与PocketPal AI、Private LLM等完全设备端应用之间做选择的读者。',
    readTime: '9分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone(iOS 17及以上)', 'iPad(iPadOS 17及以上)', 'Apple Silicon Mac(M1或更新)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**警告：自2026年8月6日（App Store上的1.3.1版本）以来没有标注日期的应用更新，Chapper可能已无人维护。依赖它之前请先确认。开发者列出了1.4.0版本，但未给出发布日期。** **Chapper是[Prevolut Ltd](https://prevolut.uk/products/chapper/)开发的一款可免费试用的iPhone和iPad应用，主要是LM Studio、Ollama、llama.cpp服务器和OpenAI兼容端点的客户端；Chapper Pro一次性9.99美元，设备端推理需另购，4.99美元。** 免费版限20个对话。开发者网站介绍了1.4.0版本，新增智能体模式，以及捆绑两项购买的Chapper Pro Suite。想在手机上免费、无需服务器运行模型，可对比[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。PromptQuorum未测试过Chapper。',
    quickAnswerTop: {
      zh: {
        question: '使用Chapper是否等同于在iPhone上完全运行AI模型?',
        answer:
          '默认不是。Chapper主要是一个客户端，让iPhone或iPad连接另一台机器上的LM Studio、Ollama、llama.cpp服务器或OpenAI兼容端点。设备端推理是单独的4.99美元应用内购买。应用本身免费（限20个对话），Chapper Pro为一次性9.99美元。',
        bullets: [
          '免费版限20个对话；Chapper Pro一次性9.99美元。',
          '设备端推理需单独购买（4.99美元），不包含在Pro内。',
          '后端：LM Studio、Ollama、llama.cpp服务器、OpenAI兼容API。',
          'iPhone和iPad应用，也可在Apple芯片Mac和Vision Pro上运行；无Android和Windows版。',
          '开发者称无需账户、不收集数据；iCloud同步为可选。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'Chapper是什么', anchor: 'what-is-chapper' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '价格:免费版、Pro与设备端附加购买', anchor: 'pricing' },
      { label: '支持的后端与模型', anchor: 'models-and-backends' },
      { label: '平台:iPhone、iPad、Mac与Vision Pro', anchor: 'platforms' },
      { label: '隐私:Chapper收集和不收集的内容', anchor: 'privacy' },
      { label: '公司与版本历史', anchor: 'history' },
      { label: '利弊权衡', anchor: 'tradeoffs' },
      { label: 'Chapper与替代方案对比', anchor: 'vs-alternatives' },
      { label: '哪些人适合使用Chapper', anchor: 'who-should-use' },
      { label: '哪些人不适合使用Chapper', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '要点速览',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper是由Prevolut Ltd开发的iPhone/iPad/Mac应用,可免费试用,Pro版9.99美元,主要设计为LM Studio、Ollama、llama.cpp服务器和OpenAI兼容端点的客户端,而真正的设备端模型推理则作为单独的4.99美元附加项目出售。',
          },
          {
            type: 'plain-terms',
            text: '首先把Chapper理解为一款遥控应用,用于操控运行在您Mac或PC上的AI模型(通过LM Studio或Ollama);其次,只有在您额外付费解锁本地推理后,它才成为一款设备端聊天应用——它并不像一些竞品那样,一次购买即从头到尾完全在设备端运行。',
          },
        ],
        items: [
          '价格:免费,限20次对话;[Chapper Pro一次性购买9.99美元](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679);根据当前App Store信息,设备端本地推理是单独的应用内购买项目,售价4.99美元。',
          '平台：iPhone（iOS 17+）、iPad（iPadOS 17+）；在Apple芯片Mac（macOS 14+）和Apple Vision Pro（visionOS 1.0+）上以iPad应用运行。无Android或Windows版。',
          '开发商:[Prevolut Ltd](https://prevolut.uk/products/chapper/),一家英国注册公司(Companies House注册号17058766)——尽管名称相似,但与银行应用Revolut无关。',
          '后端:原生支持LM Studio、Ollama、llama.cpp服务器和任何OpenAI兼容API;设备端支持使用Apple的MLX框架,以及在可用情况下的Apple Foundation Models。',
          '功能：智能体模式（1.4.0版）、MCP工具、沙盒Shell“C.A.S.H.”、人设、结构化JSON输出、导出为TXT、PDF、HTML、Markdown、JSON、CSV、XML、语音朗读和API请求调试工具。',
          '隐私：开发者称无需账户、不收集数据；对话留在设备上或发往您配置的服务器，iCloud同步为可选。',
          '评分很少：美国区App Store共11条评分，3.3/5，样本太小，难以下定论。',
          '最近一次有日期的应用更新：2026年8月6日的1.3.1版本（App Store）。开发者列出了1.4.0版本，但未给出发布日期。首个版本于2026年3月31日发布。',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Chapper是什么',
        content: [
          '**Chapper是一款Apple原生应用,在App Store上以"Chapper: AI & LM Studio Client"名称上架,旨在将iPhone、iPad和Mac连接到AI模型——无论是设备端运行,还是运行在您自己控制的服务器上。** 其核心定位,也体现在其App Store名称中,是[LM Studio](https://lmstudio.ai/)的客户端:您在Mac或PC上使用LM Studio、Ollama或llama.cpp服务器运行模型,Chapper则提供原生移动界面,让您可以在手机或平板上与其对话。',
          '开发者为[Prevolut Ltd](https://prevolut.uk/products/chapper/)，在英格兰和威尔士注册（Companies House编号17058766）。名称与银行应用Revolut相似，但两家公司并无关联。',
          '设备端推理——即无需服务器、直接在手机或Mac上运行模型——也受支持,使用Apple的MLX框架,以及在可用情况下Apple自身的Foundation Models。然而,根据当前App Store应用内购买列表,该功能是作为单独的"On Device Local Inference"购买项目出售的,而非自动包含在基础应用或Pro套餐中。希望获得默认设备端运行、无需单独解锁的应用的读者,应将其与[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)或[Private LLM](/zh/power-local-llm/private-llm-review)等完全本地化的应用进行权衡比较。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**开始使用Chapper的方式因您是打算连接服务器还是在设备端运行模型而有所不同。** 无论哪种情况都不需要创建账户。',
        ],
        numberedItems: [
          {
            title: '下载应用',
            whyItMatters: '从[Apple App Store免费获取Chapper](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)。免费版允许您在限20次对话的范围内试用应用,然后再决定是否购买Pro。',
          },
          {
            title: '决定:基于服务器还是设备端',
            whyItMatters: '如果您已经在Mac或PC上运行[LM Studio](https://lmstudio.ai/)或[Ollama](https://ollama.com/),将Chapper连接到该服务器的地址是最快获得可用聊天的方式。如果您希望模型直接在手机上运行、无需另一台电脑,则需要额外购买"On Device Local Inference"应用内项目,售价4.99美元。',
          },
          {
            title: '连接后端或选择模型',
            whyItMatters: '服务器模式：在LM Studio中加载模型、启动本地服务器，并开启[Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)。然后在Chapper中填写电脑的网络地址和端口（默认1234）。Ollama、llama.cpp服务器和OpenAI兼容端点的连接方式相同。设备端模式可选择Apple的Foundation Model，或下载MLX模型。',
          },
          {
            title: '决定是否购买Pro',
            whyItMatters: '20个对话足以判断是否适合。据开发者介绍，[Chapper Pro（9.99美元，一次性）](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)取消上限，并增加对话内MCP工具、C.A.S.H.、实时视觉、长期记忆、全部导出格式、高级采样控制、结构化输出和iCloud同步。不包含设备端模型。',
          },
          {
            title: '可选:启用iCloud同步',
            whyItMatters: 'iCloud同步为可选。隐私政策称，对话保存在您本人Apple账户的私有iCloud数据库中，Prevolut无法访问。',
          },
        ],
        note: '价格、Pro与设备端推理购买的划分以及支持的模型可能随版本更新而变化。购买前请在应用内或[chapper.app](https://chapper.app/)核实。',
      },
      pricing: {
        id: 'pricing',
        title: '价格:免费版、Pro与设备端附加购买',
        itemHeadings: true,
        content: [
          '**在免费应用之外，Chapper有两项主要的一次性购买。** Chapper Pro面向连接自有服务器的用法，Local On-Device Inference面向设备端模型。开发者还提供捆绑两者的Chapper Pro Suite。价格取自美国区[App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)，其他地区按当地货币收费。',
        ],
        columns: ['等级', '价格', '解锁内容'],
        rows: [
          {
            '等级': '免费',
            '价格': '0美元',
            '解锁内容': '核心聊天功能,限20次对话',
          },
          {
            '等级': 'Chapper Pro',
            '价格': '9.99美元(一次性)',
            '解锁内容': '无限对话、MCP、C.A.S.H.、实时视觉、记忆、统计、iCloud同步、全部导出格式',
          },
          {
            '等级': 'On Device Local Inference',
            '价格': '4.99美元(一次性,与Pro分开)',
            '解锁内容': '设备端Apple Foundation Models和可下载MLX模型；不含在Pro内',
          },
          {
            '等级': 'Chapper Pro Suite',
            '价格': '应用内显示',
            '解锁内容': '一次购买Pro和设备端推理',
          },
          {
            '等级': '"Tea"打赏',
            '价格': '0.99–44.99美元',
            '解锁内容': '给开发者的可选一次性打赏;不解锁任何功能',
          },
        ],
        note: 'Prevolut称各项均为一次性购买，无订阅。开发者称在许多地区Suite比分别购买更便宜；美国区App Store的应用内购买列表未列出其价格。价格可能变化，请查看[App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)。',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: '支持的后端与模型',
        content: [
          '**Chapper的主要集成对象是远程后端,而非经过精心策划的设备端模型库。** 根据开发者官网介绍,它"原生支持LM Studio、Ollama、llama.cpp服务器和任何OpenAI兼容API"——您可以将Chapper指向任何使用该协议的端点,包括您自己网络上的自托管服务器。',
          '购买设备端推理后，Chapper可在支持Apple Intelligence的设备上运行**Apple Foundation Models**和可下载的**MLX**模型。开发者称Gemma、Qwen、Llama、Mistral、GLM等系列支持工具调用；模型从Hugging Face下载，之后可离线使用。与收录140多个模型的Private LLM不同，它没有公布固定的模型目录。',
          '由于基于服务器路径的模型质量和速度完全取决于您在自己设备上的LM Studio或Ollama中运行的内容,Chapper本身并不像完全设备端应用那样设定模型能力的上限——它是一层传输与界面层,实际推理由您自己的硬件完成。',
        ],
      },
      platforms: {
        id: 'platforms',
        title: '平台:iPhone、iPad、Mac与Vision Pro',
        itemHeadings: true,
        columns: ['平台', '预期表现', '重要说明'],
        rows: [
          {
            '平台': 'iPhone',
            '预期表现': '根据App Store信息,需要iOS 17.0或更高版本。',
            '重要说明': '基于服务器的聊天(LM Studio/Ollama)需要到该服务器的网络路径;设备端聊天需要单独的4.99美元附加购买。',
          },
          {
            '平台': 'iPad',
            '预期表现': '需要iPadOS 17.0或更高版本;应用和功能集与iPhone相同。',
            '重要说明': '据开发者介绍，1.4.0版本在iPad上并排显示对话列表和对话。',
          },
          {
            '平台': 'Mac',
            '预期表现': '以iPad应用运行；需macOS 14.0及以上和Apple M1或更新芯片。',
            '重要说明': 'App Store标注“为iPad设计，未针对macOS验证”。',
          },
          {
            '平台': 'Apple Vision Pro',
            '预期表现': '以iPad应用运行；visionOS 1.0及以上。',
            '重要说明': '本评测未对Vision Pro体验进行独立测试;请将其视为App Store上列出的兼容性,而非经过实际验证的功能。',
          },
          {
            '平台': 'Android、Windows、Linux',
            '预期表现': 'Google Play、Microsoft Store或任何Linux软件仓库均无官方应用。',
            '重要说明': 'Android上的类似客户端可看[RikkaHub](https://github.com/rikkahub/rikkahub)或[AnythingLLM Mobile](https://anythingllm.com/mobile)。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私:Chapper收集和不收集的内容',
        content: [
          '**Prevolut Ltd称Chapper无需账户、不收集数据。** 其隐私政策称，对话留在设备上或发往您配置的服务器，iCloud同步为可选。网页搜索和模型下载等部分功能会联系外部服务。',
        ],
        items: [
          '**无需账户。** 您可以下载并使用Chapper,包括通过Apple标准购买流程进行应用内购买,而无需创建Chapper专属的个人资料。',
          '**据开发者的App Store描述，没有第三方跟踪。** 本评测依据该说法，未对这款闭源应用的网络流量做独立审计。',
          '**iCloud同步为可选。** 开发者称同步的对话进入您本人Apple账户的私有iCloud数据库，不经过Prevolut。',
          '**服务器连接会将数据发送到您配置的任何端点。** 如果您将Chapper连接到第三方或云托管的OpenAI兼容API,而非您自己的本地LM Studio/Ollama服务器,那么您的提示词将根据该端点自身的隐私条款发送到该端点——这是客户端/服务器模式的普遍属性,并非Chapper所特有。',
          '**部分功能会联网。** 隐私政策称，网页搜索会把查询发给您选择的服务商（DuckDuckGo、Brave Search或Google），模型从Hugging Face下载。',
          '**隐私政策和条款已公开发布**,详见[prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy)和[prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms)——请直接阅读以了解当前完整的法律条款,而不要仅依赖营销文案。',
        ],
      },
      history: {
        id: 'history',
        title: '公司与版本历史',
        content: [
          '**Chapper由[Prevolut Ltd](https://prevolut.uk/products/chapper/)开发，该公司在英格兰和威尔士注册，编号17058766。** 应用于2026年3月31日上架App Store。',
        ],
        items: [
          '**1.2.0版本。** 新增C.A.S.H. Shell工作流、JSON Lab、视觉和文件上传。',
          '**1.3.0版本（5月20日）。** 新增设备端本地模型和Apple Foundation Models支持；1.3.1于2026年8月6日发布。',
          '**1.4.0版本。** 据开发者介绍，新增每次回答最多20轮工具调用的智能体模式、设备端原生工具调用、iOS 26后台生成回复以及Pro Suite。',
        ],
        note: '1.3.1及之前的日期来自App Store版本记录。开发者未公布1.4.0的发布日期，本评测更新时App Store仍显示1.3.1。',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '利弊权衡',
        columns: ['优点', '实际使用中的意义', '限制/注意事项'],
        rows: [
          {
            '优点': '可先试用的免费版',
            '实际使用中的意义': '您可以在花钱之前测试界面和服务器连接。',
            '限制/注意事项': '限20次对话,且设备端推理在免费版中完全不可用。',
          },
          {
            '优点': '广泛的后端兼容性',
            '实际使用中的意义': '可与LM Studio、Ollama、llama.cpp服务器及任何OpenAI兼容端点配合使用——对已经运行本地服务器的用户来说非常灵活。',
            '限制/注意事项': '模型质量和速度完全取决于您连接的服务器,而非应用本身。',
          },
          {
            '优点': '功能密集的Pro版',
            '实际使用中的意义': 'MCP工具、人设、长期记忆、结构化JSON输出和多种导出格式可覆盖进阶用法。',
            '限制/注意事项': 'Pro为9.99美元，设备端模型需另付4.99美元。',
          },
          {
            '优点': '无需账户',
            '实际使用中的意义': '安装后即可开始聊天,无需注册任何东西。',
            '限制/注意事项': '由于该应用是闭源的,"无第三方追踪"的说法依据的是开发者自身声明,而非独立的代码审查。',
          },
          {
            '优点': '原生、精致的Apple应用',
            '实际使用中的意义': '可在iPhone和iPad上运行，在Apple芯片Mac和Vision Pro上以iPad应用运行。',
            '限制/注意事项': '仅限Apple设备——与一些服务器-客户端类竞品不同,没有Android或Windows版本。',
          },
          {
            '优点': '灵活的分层定价',
            '实际使用中的意义': '只需要服务器-客户端功能的用户可以完全跳过4.99美元的设备端附加购买。',
            '限制/注意事项': '免费、Pro、设备端和Suite比单一价格更难比较；Pro不含设备端模型。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper与替代方案对比',
        columns: ['应用', '平台', '价格', '模型访问方式', '关键区别'],
        rows: [
          {
            '应用': 'Chapper',
            '平台': 'iPhone/iPad（也支持Mac、Vision Pro）',
            '价格': '免费（20个对话）/ Pro 9.99美元 / 设备端4.99美元',
            '模型访问方式': 'LM Studio、Ollama、llama.cpp、OpenAI兼容；设备端MLX（付费）',
            '关键区别': '主要是服务器客户端；设备端需另购',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone/iPad/Android',
            '价格': '免费开源；可选Plus购买',
            '模型访问方式': '任意GGUF文件，设备端运行',
            '关键区别': '天生设备端运行，无需服务器',
          },
          {
            '应用': '[Locally](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone/iPad/Mac',
            '价格': '免费',
            '模型访问方式': '设备端MLX模型；经LM Link连接电脑上的LM Studio',
            '关键区别': 'LM Studio官方应用；LM Link需LM Studio账户',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone/iPad/Mac',
            '价格': '4.99美元一次性',
            '模型访问方式': '140多个精选设备端模型',
            '关键区别': '单一价格，仅设备端',
          },
          {
            '应用': '[Backyard AI（已停运）](/zh/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            '平台': '已停运',
            '价格': '不可用',
            '模型访问方式': '不可用',
            '关键区别': '曾是角色扮演应用；评测说明停运经过',
          },
          {
            '应用': '[SillyTavern vs. Agnai vs. RisuAI](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            '平台': '自托管网页前端',
            '价格': '免费开源',
            '模型访问方式': '本地或云端后端，角色卡',
            '关键区别': '面向角色扮演，不是原生移动应用',
          },
          {
            '应用': '[LLM Farm](/zh/power-local-llm/llm-farm-review)',
            '平台': 'iOS/macOS',
            '价格': '免费开源',
            '模型访问方式': '经llama.cpp在设备端运行GGUF',
            '关键区别': '不在App Store和TestFlight；自2026年1月30日起无更新',
          },
          {
            '应用': '[Layla](/zh/power-local-llm/layla-review)',
            '平台': 'iOS/Android',
            '价格': '19.99美元另有应用内购买',
            '模型访问方式': '设备端GGUF；角色扮演，100多种语音',
            '关键区别': '跨平台陪伴应用；价格高于Chapper',
          },
          {
            '应用': '[Maid](/zh/power-local-llm/maid-review)',
            '平台': 'Android',
            '价格': '免费开源（MIT）',
            '模型访问方式': '设备端GGUF；远程连接Ollama、OpenAI、Anthropic等',
            '关键区别': '本地加远程，3.0.0起仅Android',
          },
          {
            '应用': '[RikkaHub](/zh/power-local-llm/rikkahub-review)',
            '平台': 'Android',
            '价格': '免费开源',
            '模型访问方式': '云端API或自有Ollama/LM Studio服务器',
            '关键区别': '连接服务器的Android客户端；无设备端模型',
          },
          {
            '应用': '[AnythingLLM Mobile](/zh/power-local-llm/anythingllm-mobile-review)',
            '平台': 'Android（无App Store版）',
            '价格': '免费开源',
            '模型访问方式': '设备端GGUF或自托管AnythingLLM',
            '关键区别': '面向AnythingLLM工作区，非通用客户端',
          },
        ],
        note: '其他应用的平台、价格和功能常有变化，请以各自页面为准。PromptQuorum未将Chapper与这些应用并排测试。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '哪些人适合使用Chapper',
        items: [
          '**已在Mac或PC上运行LM Studio或Ollama的读者。** Chapper的核心价值是为您已运行的服务器提供移动端界面，这也是它的主要设计用途。',
          '**想用一款应用同时做服务器对话和设备端对话的Apple用户。** 需购买两项（或Pro Suite），覆盖的用法多于单一功能应用。',
          '**需要MCP工具、人设和结构化JSON输出的进阶用户。** Pro版功能较多，适合想为本地AI环境做自动化的读者。',
          '**能接受新应用的读者。** 美国区App Store仅11条评分，首版于2026年3月发布，公开记录很短。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '哪些人不适合使用Chapper',
        items: [
          '**想一次购买、无需服务器即可设备端聊天的读者。** Chapper把设备端推理与Pro分开销售，主要面向服务器。[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)（免费）或[Private LLM](/zh/power-local-llm/private-llm-review)（4.99美元一次性）更合适。',
          '**Android、Windows或Linux用户。** Chapper在这些平台上均无官方应用——请考虑改用[RikkaHub](https://github.com/rikkahub/rikkahub)、[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)或[AnythingLLM Mobile](https://anythingllm.com/mobile)。',
          '**希望获得大型、明确命名且精心策划的设备端模型目录的读者。** App Store信息和开发者官网均未公布可与Private LLM 140多个精选模型相媲美的固定模型列表;设备端的选择范围反而更依赖于Apple自身的MLX/Foundation Models生态系统。',
          '**看重长期公开记录的读者。** Chapper自2026年3月上架，11条评分；Private LLM自2023年起就在App Store。',
          "**特别需要角色扮演或角色卡功能的读者。** Chapper 是通用的聊天/API 客户端，不是角色聊天应用——[SillyTavern vs. Agnai vs. RisuAI](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) 中对比的工具专为此用途打造。",
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Chapper的价格是多少?',
            a: 'Chapper免费下载，限20个对话。以美国区App Store为准，[Chapper Pro为9.99美元一次性购买](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)，Local On-Device Inference为另一项4.99美元一次性购买。开发者还提供包含两者的Pro Suite，价格在应用内显示。',
          },
          {
            q: 'Chapper能在我的iPhone上完全运行AI模型吗?',
            a: '只有另购4.99美元的Local On-Device Inference时才行，它使用MLX模型，在支持的设备上还可用Apple Foundation Models。否则Chapper连接别处运行的LM Studio、Ollama、llama.cpp服务器或OpenAI兼容端点。',
          },
          {
            q: 'Chapper是谁开发的?',
            a: 'Chapper由[Prevolut Ltd](https://prevolut.uk/products/chapper/)开发,这是一家在英格兰和威尔士注册的公司(Companies House注册号17058766)。尽管名称相似,但它与银行应用Revolut无关。',
          },
          {
            q: 'Chapper支持Android或Windows吗?',
            a: '不支持。Chapper专为iPhone(iOS 17及以上)、iPad(iPadOS 17及以上)、Mac(macOS 14及以上,Apple Silicon)和Apple Vision Pro打造。没有官方的Android、Windows或Linux版本。',
          },
          {
            q: 'Chapper支持哪些后端?',
            a: '根据开发者官网介绍,Chapper"原生支持LM Studio、Ollama、llama.cpp服务器和任何OpenAI兼容API"。您也可以将其指向您自己网络上的自托管服务器。',
          },
          {
            q: 'Chapper需要账户吗?',
            a: '不需要。开发者声明无需账户,使用Chapper无需任何注册——包括应用内购买,这些购买通过Apple的标准购买流程完成。',
          },
          {
            q: 'Chapper会收集我的数据吗?',
            a: 'Prevolut隐私政策称Chapper不收集个人数据，也不含分析SDK，App Store标签为“未收集数据”。对话只发往您配置的服务器或留在设备上。网页搜索和模型下载会联系外部服务。本评测未审计应用的网络流量。',
          },
          {
            q: 'Chapper与PocketPal AI相比如何?',
            a: '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)免费开源，无需服务器即可在设备上运行模型。Chapper主要是LM Studio、Ollama和OpenAI兼容服务器的客户端，设备端模式需另付4.99美元。想要免费的设备端聊天选PocketPal AI，已有本地服务器选Chapper。',
          },
          {
            q: 'Chapper的评价好吗?',
            a: '在美国区App Store，Chapper有11条评分，3.3/5。样本很小，无论好坏都不是有力依据。',
          },
          {
            q: 'Chapper中的"C.A.S.H."功能是什么?',
            a: 'C.A.S.H.（Chapper Adaptive Shell Host）是一个沙盒Shell环境，您或模型可在设备上执行命令。它随1.2.0版本推出，属于Chapper Pro功能。PromptQuorum未测试其能力和安全边界。',
          },
          {
            q: '如何让Chapper连接LM Studio？',
            a: '在LM Studio中加载模型、启动本地服务器，并开启[Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)。让两台设备处于同一网络，在Chapper中填写电脑的网络地址和端口（默认1234）。若服务器可被其他设备访问，LM Studio建议启用身份验证。',
          },
          {
            q: 'Chapper与LM Studio官方应用Locally有何不同？',
            a: '[Locally](/zh/power-local-llm/locally-ai-review)是LM Studio的免费应用；其[LM Link](https://lmstudio.ai/blog/locally-lm-link)功能把iPhone或iPad连到电脑上的LM Studio，LM Studio称为端到端加密，但需要LM Studio账户。Chapper无需账户，也能连接Ollama、llama.cpp等OpenAI兼容服务器。',
          },
          {
            q: '使用远程服务器时，Chapper的网页搜索为何会慢？',
            a: '应用内搜索在手机上执行，每个结果都要发回家中电脑重新处理提示词；一位App Store用户称移动网络下等待很久。开发者回复称1.4.0减少了往返次数，并建议通过LM Studio的MCP集成在电脑上运行工具。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '对已在用LM Studio或Ollama、想要Apple客户端的读者，Chapper功能丰富：MCP工具、智能体模式、人设、结构化输出和多种导出格式。主要阻力是价格结构：免费版限20个对话，Pro为9.99美元，设备端模型再加4.99美元，而[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)免费，[Private LLM](/zh/power-local-llm/private-llm-review)一次性4.99美元。公开记录也短：2026年3月首发，11条评分。已有本地服务器的读者可先试免费版；想最多购买一次就做设备端聊天的读者，可从PocketPal AI或Private LLM开始。自2026年8月6日以来没有出现标注日期的应用更新，付费前请确认应用仍在维护。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[App Store上的Chapper](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)——价格、应用内购买、平台兼容性、评价和版本说明。',
          '[Chapper官方网站](https://chapper.app/)——功能列表、后端兼容性和隐私声明。',
          '[Prevolut Ltd——Chapper产品页面](https://prevolut.uk/products/chapper/)——定价模式、免费版限制和公司详情。',
          '[Chapper隐私政策](https://prevolut.uk/products/chapper/privacy)和[服务条款](https://prevolut.uk/products/chapper/terms)——完整的法律条款。',
          '[LM Studio文档：Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)和[LM Link发布公告](https://lmstudio.ai/blog/locally-lm-link)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review)——一款免费、开源、默认设备端运行的替代方案。',
          '[Private LLM评测](/zh/power-local-llm/private-llm-review)——一款固定价4.99美元、完全设备端运行、拥有140多个精选模型的Apple应用。',
          "[Backyard AI评测 (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay-2026) — 服务已终止；评测说明了事情经过.",
          '[SillyTavern vs. Agnai vs. RisuAI](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)——自托管角色扮演前端的比较。',
          '[2026年iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026)——完整的iPhone应用汇总,帮助了解Chapper的定位。',
          '[完整的本地LLM软件目录](/zh/directory)——涵盖所有平台的更广泛本地LLM工具目录。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chapper-review-hero-ko.webp',
    title: 'Chapper 리뷰: iPhone·iPad·Mac용 AI & LM Studio 클라이언트',
    seoTitle: 'Chapper 리뷰: iPhone·Mac용 LM Studio 클라이언트',
    intro:
      '[Prevolut Ltd](https://prevolut.uk/products/chapper/)의 Chapper는 로컬 및 자체 호스팅 AI 모델과 대화하는 iPhone·iPad 앱입니다. iPad 앱 형태로 Apple Silicon Mac과 Apple Vision Pro에서도 실행됩니다. 다운로드는 무료이며 대화는 20개까지입니다. 미국 App Store 기준으로 [Chapper Pro는 9.99달러 일회성 구매](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)이고, 서버에 연결하지 않고 기기에서 모델을 실행하는 기능은 4.99달러의 별도 인앱 구매입니다. 주된 용도는 [LM Studio](https://lmstudio.ai/), [Ollama](https://ollama.com/), llama.cpp 서버, OpenAI 호환 엔드포인트의 클라이언트이며, 기기 내 MLX 모델과 Apple Foundation Models는 두 번째 모드입니다. 이 리뷰는 가격, 아직 적은 평점(미국 App Store 11건, 5점 만점에 3.3), 그리고 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review)과의 차이를 다룹니다.',
    metaDescription:
      'Chapper 리뷰 2026: 무료(20회 대화 제한), Pro 일회 결제 9.99달러, 온디바이스 추론 추가 결제 4.99달러. iPhone/iPad/Mac용 LM Studio·Ollama 클라이언트 — 가격, 개인정보 보호, 대안 앱을 정리했습니다.',
    twitterDescription:
      'Chapper 리뷰 2026: LM Studio, Ollama, OpenAI 호환 엔드포인트와 대화할 수 있는 iPhone/iPad/Mac 앱으로, 온디바이스 추론은 별도로 판매됩니다. 가격, 개인정보 보호, PocketPal AI·Private LLM과의 비교.',
    audience:
      'Mac이나 PC에서 이미 LM Studio나 Ollama를 운영하며 네이티브 모바일 클라이언트를 원하는 iPhone·iPad·Mac 사용자, 또는 Chapper의 단계별 가격 모델(무료/Pro/온디바이스)과 PocketPal AI·Private LLM 같은 완전 온디바이스 앱 사이에서 고민하는 독자.',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Chapper review',
    targetKeywords: [
      'chapper review',
      'chapper app iphone',
      'chapper ai lm studio client',
      'chapper pro price',
      'chapper on device inference',
      'lm studio client iphone',
      'ollama client iphone ipad',
      'chapper vs pocketpal ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Mistral', 'Apple Foundation Models'],
    current_hardware_mentioned: ['iPhone(iOS 17 이상)', 'iPad(iPadOS 17 이상)', 'Apple Silicon Mac(M1 이상)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**경고: 2026년 8월 6일(App Store의 1.3.1 버전) 이후 날짜가 표기된 앱 업데이트가 없으므로 Chapper는 유지보수가 중단되었을 수 있습니다. 의존하기 전에 확인하세요. 개발사는 1.4.0 버전을 출시일 없이 표기하고 있습니다.** **Chapper는 [Prevolut Ltd](https://prevolut.uk/products/chapper/)가 만든 무료 체험이 가능한 iPhone·iPad 앱으로, 주로 LM Studio, Ollama, llama.cpp 서버, OpenAI 호환 엔드포인트의 클라이언트입니다. Chapper Pro는 9.99달러 일회성 구매이며 기기 내 추론은 4.99달러 별도 구매입니다.** 무료 등급은 대화 20개까지입니다. 개발사 웹사이트는 에이전트 모드와 두 구매를 묶은 Chapper Pro Suite가 추가된 1.4.0 버전을 소개합니다. 서버 없이 휴대폰에서 무료로 모델을 실행하려면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)와 비교해 보십시오. PromptQuorum은 Chapper를 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Chapper를 사용하는 것이 iPhone에서 AI 모델을 완전히 실행하는 것과 같은가요?',
        answer:
          '기본적으로는 아닙니다. Chapper는 주로 iPhone이나 iPad를 다른 컴퓨터의 LM Studio, Ollama, llama.cpp 서버, OpenAI 호환 엔드포인트에 연결하는 클라이언트입니다. 기기 내 추론은 4.99달러의 별도 인앱 구매입니다. 앱은 대화 20개까지 무료이며 Chapper Pro는 9.99달러 일회성 구매입니다.',
        bullets: [
          '무료 등급은 대화 20개까지이며 Chapper Pro는 9.99달러 일회성 구매입니다.',
          '기기 내 추론은 4.99달러 별도 구매이며 Pro에 포함되지 않습니다.',
          '백엔드: LM Studio, Ollama, llama.cpp 서버, OpenAI 호환 API.',
          'iPhone·iPad 앱이며 Apple Silicon Mac과 Vision Pro에서도 실행됩니다. Android·Windows 버전은 없습니다.',
          '개발사는 계정과 데이터 수집이 없다고 밝힙니다. iCloud 동기화는 선택 사항입니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Chapper란 무엇인가', anchor: 'what-is-chapper' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '가격: 무료 등급, Pro, 온디바이스 추가 구입', anchor: 'pricing' },
      { label: '지원 백엔드와 모델', anchor: 'models-and-backends' },
      { label: '플랫폼: iPhone, iPad, Mac, Vision Pro', anchor: 'platforms' },
      { label: '개인정보 보호: Chapper가 수집하는 것과 하지 않는 것', anchor: 'privacy' },
      { label: '개발사와 버전 히스토리', anchor: 'history' },
      { label: '장단점 비교', anchor: 'tradeoffs' },
      { label: 'Chapper와 대안 비교', anchor: 'vs-alternatives' },
      { label: 'Chapper를 추천하는 사용자', anchor: 'who-should-use' },
      { label: 'Chapper를 추천하지 않는 사용자', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chapper는 Prevolut Ltd가 개발한 무료 체험 가능·Pro 9.99달러의 iPhone/iPad/Mac용 앱으로, 주로 LM Studio, Ollama, llama.cpp 서버, OpenAI 호환 엔드포인트를 위한 클라이언트로 설계되었으며, 진정한 온디바이스 모델 실행은 별도의 4.99달러 추가 구입 항목으로 제공된다.',
          },
          {
            type: 'plain-terms',
            text: 'Chapper를 먼저 Mac이나 PC에서 실행되는 AI 모델(LM Studio나 Ollama를 통해)을 위한 리모컨 앱으로 이해하고, 추가 요금을 내고 로컬 추론을 잠금 해제한 경우에만 두 번째로 온디바이스 채팅 앱이 된다고 생각하세요 — 일부 경쟁 앱처럼 한 번의 구매로 처음부터 끝까지 완전히 온디바이스로 동작하는 앱은 아닙니다.',
          },
        ],
        items: [
          '가격: 무료(대화 20회 제한); [Chapper Pro는 일회 결제 9.99달러](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679); 현재 App Store 정보에 따르면 온디바이스 로컬 추론은 별도의 앱 내 구입 항목으로 4.99달러.',
          '플랫폼: iPhone(iOS 17 이상), iPad(iPadOS 17 이상), Apple Silicon Mac(macOS 14 이상)과 Apple Vision Pro(visionOS 1.0 이상)에서는 iPad 앱으로 실행됩니다. Android·Windows 버전은 없습니다.',
          '개발사: [Prevolut Ltd](https://prevolut.uk/products/chapper/). 영국에 등록된 회사(Companies House 등록번호 17058766) — 이름이 비슷하지만 은행 앱 Revolut과는 무관.',
          '백엔드: LM Studio, Ollama, llama.cpp 서버, 모든 OpenAI 호환 API와 네이티브로 연동. 온디바이스 지원은 Apple의 MLX 프레임워크와, 가능한 경우 Apple Foundation Models를 사용.',
          '기능: 에이전트 모드(1.4.0), MCP 도구, 샌드박스 셸 "C.A.S.H.", 페르소나, 구조화된 JSON 출력, TXT·PDF·HTML·Markdown·JSON·CSV·XML 내보내기, 음성 읽기, API 요청 실험실.',
          '개인정보: 개발사는 계정이 필요 없고 데이터를 수집하지 않는다고 밝힙니다. 대화는 기기에 남거나 설정한 서버로만 전송되며 iCloud 동기화는 선택 사항입니다.',
          '평점은 적습니다. 미국 App Store 11건, 5점 만점에 3.3으로 확실한 결론을 내리기에는 표본이 작습니다.',
          '날짜가 확인되는 최신 앱 업데이트: 2026년 8월 6일의 1.3.1 버전(App Store). 개발사는 1.4.0 버전을 출시일 없이 표기하고 있습니다. 첫 버전은 2026년 3월 31일에 출시되었습니다.',
        ],
      },
      whatIsChapper: {
        id: 'what-is-chapper',
        title: 'Chapper란 무엇인가',
        content: [
          '**Chapper는 App Store에 "Chapper: AI & LM Studio Client"로 등록된 Apple 네이티브 앱으로, iPhone, iPad, Mac을 AI 모델에 연결하도록 설계되었습니다 — 온디바이스이든, 직접 관리하는 서버이든 상관없습니다.** App Store 이름 자체에도 반영되어 있듯, 핵심 정체성은 [LM Studio](https://lmstudio.ai/)용 클라이언트입니다. Mac이나 PC에서 LM Studio, Ollama, 또는 llama.cpp 서버로 모델을 실행하면, Chapper는 휴대폰이나 태블릿에서 대화할 수 있는 네이티브 모바일 인터페이스를 제공합니다.',
          '개발사는 잉글랜드 및 웨일스에 등록된 [Prevolut Ltd](https://prevolut.uk/products/chapper/)(Companies House 번호 17058766)입니다. 이름이 은행 앱 Revolut과 비슷하지만 두 회사는 관련이 없습니다.',
          '온디바이스 추론 — 서버 없이 휴대폰이나 Mac에서 직접 모델을 실행하는 것 — 또한 지원되며, Apple의 MLX 프레임워크와, 가능한 경우 Apple 자체의 Foundation Models를 사용합니다. 그러나 현재 App Store 내 구입 항목 목록에 따르면, 이 기능은 기본 앱이나 Pro 등급에 자동으로 포함되는 것이 아니라 "On Device Local Inference"라는 별도 구입 항목으로 판매됩니다. 별도의 잠금 해제 없이 기본적으로 온디바이스로 동작하는 앱을 원하는 독자는 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Private LLM](/ko/power-local-llm/private-llm-review)과 같은 완전 로컬 앱과 비교해 보아야 합니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**Chapper를 시작하는 방법은 서버에 연결할 계획인지, 아니면 온디바이스로 모델을 실행할 계획인지에 따라 달라집니다.** 어느 경우든 계정 생성은 필요하지 않습니다.',
        ],
        numberedItems: [
          {
            title: '앱 다운로드',
            whyItMatters: '[Apple App Store에서 Chapper를 무료로 받으세요](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679). 무료 등급을 이용하면 대화 20회 제한 안에서 Pro 구매 여부를 결정하기 전에 앱을 사용해 볼 수 있습니다.',
          },
          {
            title: '서버 기반인지 온디바이스인지 결정',
            whyItMatters: 'Mac이나 PC에서 이미 [LM Studio](https://lmstudio.ai/)나 [Ollama](https://ollama.com/)를 실행 중이라면, 해당 서버 주소로 Chapper를 연결하는 것이 작동하는 채팅을 가장 빨리 얻는 방법입니다. 별도의 컴퓨터 없이 휴대폰에서 직접 모델을 실행하고 싶다면 추가 앱 내 구입 항목인 "On Device Local Inference"(4.99달러)가 필요합니다.',
          },
          {
            title: '백엔드 연결 또는 모델 선택',
            whyItMatters: '서버 모드에서는 LM Studio에서 모델을 불러오고 로컬 서버를 시작한 뒤 [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)를 켭니다. 그다음 Chapper에 컴퓨터의 네트워크 주소와 포트(기본 1234)를 입력합니다. Ollama, llama.cpp 서버, OpenAI 호환 엔드포인트도 같은 방식입니다. 기기 내 모드는 Apple의 Foundation Model을 고르거나 MLX 모델을 내려받습니다.',
          },
          {
            title: 'Pro 여부 결정',
            whyItMatters: '대화 20개면 앱이 맞는지 판단하기에 충분합니다. 개발사에 따르면 [Chapper Pro(9.99달러, 일회성)](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)는 제한을 없애고 대화 내 MCP 도구, C.A.S.H., 실시간 비전, 장기 기억, 모든 내보내기 형식, 고급 샘플링, 구조화 출력, iCloud 동기화를 추가합니다. 기기 내 모델은 포함되지 않습니다.',
          },
          {
            title: '선택 사항: iCloud 동기화 활성화',
            whyItMatters: 'iCloud 동기화는 선택 사항입니다. 개인정보 처리방침에 따르면 대화는 본인 Apple 계정의 비공개 iCloud 데이터베이스에 저장되며 Prevolut는 접근할 수 없습니다.',
          },
        ],
        note: '가격, Pro와 기기 내 추론 구매의 구분, 지원 모델은 업데이트에 따라 바뀔 수 있습니다. 구매 전에 앱이나 [chapper.app](https://chapper.app/)에서 확인하십시오.',
      },
      pricing: {
        id: 'pricing',
        title: '가격: 무료 등급, Pro, 온디바이스 추가 구입',
        itemHeadings: true,
        content: [
          '**Chapper는 무료 앱에 더해 주요 일회성 구매가 두 가지 있습니다.** Chapper Pro는 직접 운영하는 서버 사용을, Local On-Device Inference는 기기 내 모델을 담당합니다. 개발사는 둘을 묶은 Chapper Pro Suite도 제공합니다. 가격은 미국 [App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) 기준이며 다른 국가는 현지 통화로 청구됩니다.',
        ],
        columns: ['등급', '가격', '잠금 해제되는 내용'],
        rows: [
          {
            '등급': '무료',
            '가격': '0달러',
            '잠금 해제되는 내용': '기본 채팅 기능, 대화 20회로 제한',
          },
          {
            '등급': 'Chapper Pro',
            '가격': '9.99달러(일회 결제)',
            '잠금 해제되는 내용': '대화 무제한, MCP, C.A.S.H., 실시간 비전, 기억, 분석, iCloud 동기화, 모든 내보내기',
          },
          {
            '등급': 'On Device Local Inference',
            '가격': '4.99달러(일회 결제, Pro와 별도)',
            '잠금 해제되는 내용': '기기 내 Apple Foundation Models와 다운로드형 MLX 모델, Pro에는 미포함',
          },
          {
            '등급': 'Chapper Pro Suite',
            '가격': '앱 내 표시',
            '잠금 해제되는 내용': 'Pro와 기기 내 추론을 한 번에 구매',
          },
          {
            '등급': '"Tea" 팁',
            '가격': '0.99–44.99달러',
            '잠금 해제되는 내용': '개발사에 대한 선택적 일회성 팁; 기능적 잠금 해제 없음',
          },
        ],
        note: 'Prevolut는 구매가 구독이 아닌 일회성이라고 설명합니다. 개발사에 따르면 많은 지역에서 Suite가 따로 사는 것보다 저렴하며, 가격은 미국 App Store 인앱 구매 목록에 없었습니다. 가격은 바뀔 수 있으니 [App Store](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679)에서 확인하십시오.',
      },
      modelsAndBackends: {
        id: 'models-and-backends',
        title: '지원 백엔드와 모델',
        content: [
          '**Chapper의 주된 연동 대상은 원격 백엔드이며, 엄선된 온디바이스 모델 라이브러리가 아닙니다.** 개발사 자체 웹사이트에 따르면 "LM Studio, Ollama, llama.cpp 서버, 모든 OpenAI 호환 API와 네이티브로 작동"하며, 자체 네트워크의 자체 호스팅 서버를 포함해 해당 프로토콜을 사용하는 모든 엔드포인트로 Chapper를 지정할 수 있습니다.',
          '기기 내 추론을 구매하면 지원되는 Apple Intelligence 기기에서 **Apple Foundation Models**와 다운로드형 **MLX** 모델을 실행합니다. 개발사는 Gemma, Qwen, Llama, Mistral, GLM 계열에서 도구 호출을 지원한다고 밝힙니다. 모델은 Hugging Face에서 내려받고 이후 오프라인으로 작동합니다. 140개 이상의 모델을 제공하는 Private LLM과 달리 고정된 모델 목록은 공개되지 않았습니다.',
          '서버 기반 경로에서는 모델의 품질과 속도가 전적으로 자신의 기기에서 LM Studio나 Ollama로 무엇을 실행하는지에 달려 있으므로, 완전 온디바이스 앱과 달리 Chapper 자체가 모델 성능의 상한선을 정하지는 않습니다 — Chapper는 전송 및 인터페이스 계층이며, 실제 추론은 사용자 자신의 하드웨어가 수행합니다.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: '플랫폼: iPhone, iPad, Mac, Vision Pro',
        itemHeadings: true,
        columns: ['플랫폼', '예상되는 내용', '중요 참고 사항'],
        rows: [
          {
            '플랫폼': 'iPhone',
            '예상되는 내용': 'App Store 정보에 따르면 iOS 17.0 이상 필요.',
            '중요 참고 사항': '서버 기반 채팅(LM Studio/Ollama)은 해당 서버로의 네트워크 경로가 필요하며, 온디바이스 채팅은 별도의 4.99달러 추가 구입이 필요합니다.',
          },
          {
            '플랫폼': 'iPad',
            '예상되는 내용': 'iPadOS 17.0 이상 필요; iPhone과 동일한 앱과 기능 세트.',
            '중요 참고 사항': '개발사에 따르면 1.4.0은 iPad에서 대화 목록과 대화를 나란히 보여 줍니다.',
          },
          {
            '플랫폼': 'Mac',
            '예상되는 내용': 'iPad 앱으로 실행되며 macOS 14.0 이상과 Apple M1 이상 칩이 필요합니다.',
            '중요 참고 사항': 'App Store에는 "iPad용으로 설계됨. macOS에서 확인되지 않음"으로 표시됩니다.',
          },
          {
            '플랫폼': 'Apple Vision Pro',
            '예상되는 내용': 'iPad 앱으로 실행되며 visionOS 1.0 이상입니다.',
            '중요 참고 사항': '이 리뷰는 Vision Pro 경험을 독립적으로 테스트하지 않았습니다. 실제로 검증된 기능이 아니라 App Store에 등재된 호환성으로 간주하세요.',
          },
          {
            '플랫폼': 'Android, Windows, Linux',
            '예상되는 내용': 'Google Play, Microsoft Store, 어떤 Linux 패키지 저장소에도 공식 앱이 없습니다.',
            '중요 참고 사항': 'Android에서 비슷한 클라이언트를 찾는다면 [RikkaHub](https://github.com/rikkahub/rikkahub)나 [AnythingLLM Mobile](https://anythingllm.com/mobile)을 살펴보십시오.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호: Chapper가 수집하는 것과 하지 않는 것',
        content: [
          '**Prevolut Ltd는 Chapper가 계정이 필요 없고 데이터를 수집하지 않는다고 밝힙니다.** 개인정보 처리방침에 따르면 대화는 기기에 남거나 설정한 서버로만 전송되며 iCloud 동기화는 선택 사항입니다. 웹 검색과 모델 다운로드 같은 일부 기능은 외부 서비스에 접속합니다.',
        ],
        items: [
          '**계정 불필요.** Apple 표준 구매 절차를 통한 앱 내 구입을 포함해, Chapper 전용 프로필을 만들지 않고도 다운로드하고 사용할 수 있습니다.',
          '**개발사의 App Store 설명에 따르면 제3자 추적은 없습니다.** 이 리뷰는 그 설명에 근거하며 비공개 소스 앱의 네트워크 트래픽을 독자적으로 감사하지 않았습니다.',
          '**iCloud 동기화는 선택 사항입니다.** 개발사에 따르면 동기화된 대화는 Prevolut가 아니라 본인 Apple 계정의 비공개 iCloud 데이터베이스에 저장됩니다.',
          '**서버 연결은 사용자가 설정한 엔드포인트로 데이터를 전송합니다.** 자신의 로컬 LM Studio/Ollama 서버 대신 타사 또는 클라우드 호스팅 OpenAI 호환 API에 Chapper를 연결하면, 프롬프트는 해당 엔드포인트 자체의 개인정보 보호 약관에 따라 전송됩니다 — 이는 Chapper 고유의 특성이 아니라 클라이언트/서버 모델 전반의 일반적인 속성입니다.',
          '**일부 기능은 인터넷을 사용합니다.** 개인정보 처리방침에 따르면 웹 검색은 선택한 제공업체(DuckDuckGo, Brave Search, Google)로 질의를 보내고 모델은 Hugging Face에서 내려받습니다.',
          '**개인정보 보호정책과 이용약관이 공개되어 있습니다.** [prevolut.uk/products/chapper/privacy](https://prevolut.uk/products/chapper/privacy)와 [prevolut.uk/products/chapper/terms](https://prevolut.uk/products/chapper/terms)를 직접 읽어 마케팅 문구에만 의존하지 말고 현재의 완전한 법적 조건을 확인하세요.',
        ],
      },
      history: {
        id: 'history',
        title: '개발사와 버전 히스토리',
        content: [
          '**Chapper는 잉글랜드 및 웨일스에 17058766번으로 등록된 [Prevolut Ltd](https://prevolut.uk/products/chapper/)가 개발합니다.** 앱은 2026년 3월 31일 App Store에 출시되었습니다.',
        ],
        items: [
          '**1.2.0 버전.** C.A.S.H. 셸 워크플로, JSON Lab, 비전, 파일 업로드가 추가되었습니다.',
          '**1.3.0 버전(5월 20일).** 기기 내 로컬 모델과 Apple Foundation Models 지원이 추가되었고 1.3.1은 2026년 8월 6일에 나왔습니다.',
          '**1.4.0 버전.** 개발사에 따르면 답변당 최대 20회 도구 실행을 하는 에이전트 모드, 기기 내 도구 호출, iOS 26 백그라운드 응답, Pro Suite가 추가되었습니다.',
        ],
        note: '1.3.1까지의 날짜는 App Store 버전 기록 기준입니다. 개발사는 1.4.0 출시일을 공개하지 않았고 이 리뷰를 갱신할 때 App Store에는 1.3.1이 표시되었습니다.',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점 비교',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 유의점'],
        rows: [
          {
            '장점': '체험 가능한 무료 등급',
            '실제 사용에서의 의미': '비용을 지불하기 전에 인터페이스와 서버 연결을 테스트할 수 있습니다.',
            '한계 / 유의점': '대화 20회로 제한되며, 무료 등급에서는 온디바이스 추론을 전혀 사용할 수 없습니다.',
          },
          {
            '장점': '폭넓은 백엔드 호환성',
            '실제 사용에서의 의미': 'LM Studio, Ollama, llama.cpp 서버, 모든 OpenAI 호환 엔드포인트와 함께 작동 — 이미 로컬 서버를 운영 중인 사용자에게 유연함.',
            '한계 / 유의점': '모델의 품질과 속도는 앱 자체가 아니라 전적으로 연결하는 서버에 달려 있습니다.',
          },
          {
            '장점': '기능이 풍부한 Pro 등급',
            '실제 사용에서의 의미': 'MCP 도구, 페르소나, 장기 기억, 구조화 JSON 출력, 여러 내보내기 형식이 고급 용도를 다룹니다.',
            '한계 / 유의점': 'Pro는 9.99달러이며 기기 내 모델은 4.99달러 별도 구매입니다.',
          },
          {
            '장점': '계정 불필요',
            '실제 사용에서의 의미': '아무것도 등록하지 않고 설치 후 바로 대화를 시작할 수 있습니다.',
            '한계 / 유의점': '앱이 폐쇄 소스이므로 "제3자 추적 없음"이라는 주장은 독립적인 코드 검토가 아니라 개발사 자체의 진술에 근거합니다.',
          },
          {
            '장점': '네이티브이고 정교한 Apple 앱',
            '실제 사용에서의 의미': 'iPhone과 iPad에서 실행되며 Apple Silicon Mac과 Vision Pro에서는 iPad 앱으로 실행됩니다.',
            '한계 / 유의점': 'Apple 전용 — 일부 서버-클라이언트형 경쟁 앱과 달리 Android나 Windows 버전은 없습니다.',
          },
          {
            '장점': '유연한 단계별 가격',
            '실제 사용에서의 의미': '서버-클라이언트 기능만 필요한 사용자는 4.99달러의 온디바이스 추가 구입을 완전히 건너뛸 수 있습니다.',
            '한계 / 유의점': '무료, Pro, 기기 내, Suite는 단일 가격보다 비교하기 어렵고 Pro에는 기기 내 기능이 없습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Chapper와 대안 비교',
        columns: ['앱', '플랫폼', '가격', '모델 접근 방식', '핵심 차이점'],
        rows: [
          {
            '앱': 'Chapper',
            '플랫폼': 'iPhone/iPad(Mac, Vision Pro 포함)',
            '가격': '무료(20개) / Pro 9.99달러 / 기기 내 4.99달러',
            '모델 접근 방식': 'LM Studio, Ollama, llama.cpp, OpenAI 호환, 기기 내 MLX(유료)',
            '핵심 차이점': '주로 서버 클라이언트, 기기 내는 별도 구매',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone/iPad/Android',
            '가격': '무료 오픈 소스, Plus 선택 구매',
            '모델 접근 방식': '모든 GGUF 파일을 기기에서 실행',
            '핵심 차이점': '처음부터 기기 내 실행, 서버 불필요',
          },
          {
            '앱': '[Locally](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone/iPad/Mac',
            '가격': '무료',
            '모델 접근 방식': '기기 내 MLX 모델, LM Link로 컴퓨터의 LM Studio',
            '핵심 차이점': 'LM Studio 공식 앱, LM Link는 LM Studio 계정 필요',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone/iPad/Mac',
            '가격': '4.99달러 일회성',
            '모델 접근 방식': '140개 이상의 엄선된 기기 내 모델',
            '핵심 차이점': '단일 가격, 기기 내 전용',
          },
          {
            '앱': '[Backyard AI(서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay-2026)',
            '플랫폼': '종료',
            '가격': '이용 불가',
            '모델 접근 방식': '이용 불가',
            '핵심 차이점': '롤플레이 채팅 앱이었으며 리뷰에서 종료 경위 설명',
          },
          {
            '앱': '[SillyTavern vs. Agnai vs. RisuAI](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)',
            '플랫폼': '자체 호스팅 웹 프런트엔드',
            '가격': '무료 오픈 소스',
            '모델 접근 방식': '로컬·클라우드 백엔드, 캐릭터 카드',
            '핵심 차이점': '롤플레이 생태계이며 네이티브 모바일 앱이 아님',
          },
          {
            '앱': '[LLM Farm](/ko/power-local-llm/llm-farm-review)',
            '플랫폼': 'iOS/macOS',
            '가격': '무료 오픈 소스',
            '모델 접근 방식': 'llama.cpp로 GGUF를 기기에서 실행',
            '핵심 차이점': 'App Store와 TestFlight에 없음, 2026년 1월 30일 이후 업데이트 없음',
          },
          {
            '앱': '[Layla](/ko/power-local-llm/layla-review)',
            '플랫폼': 'iOS/Android',
            '가격': '19.99달러와 인앱 구매',
            '모델 접근 방식': '기기 내 GGUF, 롤플레이, 100개 이상 음성',
            '핵심 차이점': '크로스 플랫폼 동반자 앱, Chapper보다 비쌈',
          },
          {
            '앱': '[Maid](/ko/power-local-llm/maid-review)',
            '플랫폼': 'Android',
            '가격': '무료 오픈 소스(MIT)',
            '모델 접근 방식': '기기 내 GGUF, 원격 Ollama·OpenAI·Anthropic 등',
            '핵심 차이점': '로컬과 원격, 3.0.0부터 Android 전용',
          },
          {
            '앱': '[RikkaHub](/ko/power-local-llm/rikkahub-review)',
            '플랫폼': 'Android',
            '가격': '무료 오픈 소스',
            '모델 접근 방식': '클라우드 API 또는 본인의 Ollama/LM Studio 서버',
            '핵심 차이점': '서버 연결용 Android 클라이언트, 기기 내 모델 없음',
          },
          {
            '앱': '[AnythingLLM Mobile](/ko/power-local-llm/anythingllm-mobile-review)',
            '플랫폼': 'Android(App Store 미출시)',
            '가격': '무료 오픈 소스',
            '모델 접근 방식': '기기 내 GGUF 또는 자체 AnythingLLM',
            '핵심 차이점': 'AnythingLLM 작업 공간용이며 범용 클라이언트 아님',
          },
        ],
        note: '다른 앱의 플랫폼, 가격, 기능은 자주 바뀌므로 각 페이지를 확인하십시오. PromptQuorum은 Chapper를 이 앱들과 나란히 테스트하지 않았습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Chapper를 추천하는 사용자',
        items: [
          '**Mac이나 PC에서 이미 LM Studio나 Ollama를 실행하는 분.** Chapper의 핵심 가치는 실행 중인 서버를 위한 모바일 화면이며 주로 그 용도로 설계되었습니다.',
          '**서버 채팅과 기기 내 채팅을 한 앱에서 쓰려는 Apple 사용자.** 두 구매(또는 Pro Suite)가 필요하며 단일 목적 앱보다 넓은 용도를 다룹니다.',
          '**MCP 도구, 페르소나, 구조화 JSON 출력을 원하는 고급 사용자.** Pro에는 기능이 많아 로컬 AI 환경을 자동화하려는 분에게 유용합니다.',
          '**신생 앱도 괜찮은 분.** 미국 App Store 평점 11건, 첫 버전 2026년 3월로 공개 이력이 짧습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Chapper를 추천하지 않는 사용자',
        items: [
          '**한 번 구매로 서버 없이 기기 내 채팅을 원하는 분.** Chapper는 기기 내 추론을 Pro와 따로 판매하며 서버 중심입니다. [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)(무료)나 [Private LLM](/ko/power-local-llm/private-llm-review)(4.99달러 일회성)이 더 맞습니다.',
          '**Android, Windows, Linux 사용자.** Chapper는 이들 플랫폼 어디에도 공식 앱이 없습니다 — 대신 [RikkaHub](https://github.com/rikkahub/rikkahub), [Maid](https://github.com/Mobile-Artificial-Intelligence/maid), [AnythingLLM Mobile](https://anythingllm.com/mobile)을 고려하세요.',
          '**대규모이고 이름이 명시된, 엄선된 온디바이스 모델 카탈로그를 원하는 독자.** App Store 정보나 개발사 웹사이트 모두 Private LLM의 140개 이상 엄선된 모델에 필적하는 고정된 모델 목록을 공개하지 않습니다. 온디바이스 선택 범위는 대신 Apple 자체의 MLX/Foundation Models 생태계에 의존합니다.',
          '**긴 공개 이력을 원하는 분.** Chapper는 2026년 3월부터 App Store에 있고 평점 11건이며, Private LLM은 2023년부터 있습니다.',
          "**롤플레이나 캐릭터 카드 기능이 꼭 필요한 독자.** Chapper는 범용 채팅/API 클라이언트이며 캐릭터 채팅 앱이 아닙니다. 그 용도에는 [SillyTavern vs. Agnai vs. RisuAI](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay)에서 비교한 도구가 맞습니다.",
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Chapper의 가격은 얼마인가요?',
            a: 'Chapper는 대화 20개까지 무료입니다. 미국 App Store 기준으로 [Chapper Pro는 9.99달러 일회성 구매](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679), Local On-Device Inference는 4.99달러의 별도 일회성 구매입니다. 둘을 포함한 Pro Suite도 있으며 가격은 앱에 표시됩니다.',
          },
          {
            q: 'Chapper는 제 iPhone에서 AI 모델을 완전히 실행하나요?',
            a: '4.99달러의 Local On-Device Inference를 따로 구매해야 가능합니다. MLX 모델과, 지원 기기에서는 Apple Foundation Models를 사용합니다. 그렇지 않으면 다른 곳에서 실행되는 LM Studio, Ollama, llama.cpp 서버, OpenAI 호환 엔드포인트에 연결합니다.',
          },
          {
            q: 'Chapper는 누가 개발하나요?',
            a: 'Chapper는 잉글랜드 및 웨일스에 등록된 회사인 [Prevolut Ltd](https://prevolut.uk/products/chapper/)(Companies House 등록번호 17058766)가 개발합니다. 이름은 비슷하지만 은행 앱 Revolut과는 무관합니다.',
          },
          {
            q: 'Chapper는 Android나 Windows에서 사용할 수 있나요?',
            a: '아니요. Chapper는 오로지 iPhone(iOS 17 이상), iPad(iPadOS 17 이상), Mac(macOS 14 이상, Apple Silicon), Apple Vision Pro만을 위해 만들어졌습니다. 공식 Android, Windows, Linux 버전은 없습니다.',
          },
          {
            q: 'Chapper는 어떤 백엔드를 지원하나요?',
            a: '개발사 자체 웹사이트에 따르면 Chapper는 "LM Studio, Ollama, llama.cpp 서버, 모든 OpenAI 호환 API와 네이티브로 작동"합니다. 자체 네트워크의 자체 호스팅 서버로도 지정할 수 있습니다.',
          },
          {
            q: 'Chapper는 계정이 필요한가요?',
            a: '아니요. 개발사는 계정이 필요 없다고 밝히고 있으며, Chapper는 Apple 표준 구매 절차를 거치는 앱 내 구입을 포함해 어떠한 등록 없이도 사용할 수 있습니다.',
          },
          {
            q: 'Chapper는 제 데이터를 수집하나요?',
            a: 'Prevolut 개인정보 처리방침은 Chapper가 개인 데이터를 수집하지 않고 분석 SDK도 없다고 명시하며, App Store 라벨은 "데이터를 수집하지 않음"입니다. 대화는 설정한 서버로만 가거나 기기에 남습니다. 웹 검색과 모델 다운로드는 외부 서비스에 접속합니다. 이 리뷰는 앱의 네트워크 트래픽을 감사하지 않았습니다.',
          },
          {
            q: 'Chapper는 PocketPal AI와 비교하면 어떤가요?',
            a: '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 무료 오픈 소스이며 서버 없이 기기에서 모델을 실행합니다. Chapper는 주로 LM Studio, Ollama, OpenAI 호환 서버의 클라이언트이고 기기 내 모드는 4.99달러 별도 구매입니다. 무료 기기 내 채팅은 PocketPal AI, 로컬 서버가 있으면 Chapper를 선택하십시오.',
          },
          {
            q: 'Chapper는 평가가 좋은가요?',
            a: '미국 App Store에서 Chapper는 평점 11건에 5점 만점 3.3입니다. 표본이 매우 작아 어느 쪽으로도 강한 근거가 아닙니다.',
          },
          {
            q: 'Chapper의 "C.A.S.H." 기능은 무엇인가요?',
            a: 'C.A.S.H.(Chapper Adaptive Shell Host)는 사용자나 모델이 기기에서 명령을 실행할 수 있는 샌드박스 셸 환경입니다. 1.2.0 버전에서 도입되었고 Chapper Pro 기능입니다. PromptQuorum은 그 기능과 보안 경계를 테스트하지 않았습니다.',
          },
          {
            q: 'Chapper를 LM Studio에 어떻게 연결합니까?',
            a: 'LM Studio에서 모델을 불러와 로컬 서버를 시작하고 [Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)를 켭니다. 두 기기를 같은 네트워크에 두고 Chapper에 컴퓨터 주소와 포트(기본 1234)를 입력합니다. 다른 기기에서 접속할 수 있다면 LM Studio는 인증 활성화를 권장합니다.',
          },
          {
            q: 'Chapper와 LM Studio의 Locally 앱은 무엇이 다릅니까?',
            a: '[Locally](/ko/power-local-llm/locally-ai-review)는 LM Studio의 무료 앱입니다. [LM Link](https://lmstudio.ai/blog/locally-lm-link)로 iPhone이나 iPad를 컴퓨터의 LM Studio에 연결하며, LM Studio는 종단 간 암호화라고 설명하고 LM Studio 계정이 필요합니다. Chapper는 계정이 필요 없고 Ollama, llama.cpp 등 OpenAI 호환 서버에도 연결합니다.',
          },
          {
            q: '원격 서버를 쓸 때 Chapper의 웹 검색이 느린 이유는 무엇입니까?',
            a: '앱 내 검색은 휴대폰에서 실행되므로 결과마다 집 컴퓨터로 돌아가 프롬프트를 다시 처리합니다. App Store의 한 평가자는 모바일 데이터에서 대기 시간이 길다고 했습니다. 개발사는 1.4.0에서 왕복이 줄었다고 답하며 LM Studio의 MCP 통합으로 PC에서 도구를 실행하는 방법을 권했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content:
          'Chapper는 이미 LM Studio나 Ollama를 쓰며 Apple 클라이언트를 원하는 분에게 기능이 많은 선택지입니다. MCP 도구, 에이전트 모드, 페르소나, 구조화 출력, 여러 내보내기 형식을 갖췄습니다. 가장 큰 걸림돌은 가격 구조입니다. 무료 등급은 대화 20개까지이고 Pro는 9.99달러, 기기 내 모델은 4.99달러가 추가되는 반면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 무료이고 [Private LLM](/ko/power-local-llm/private-llm-review)은 4.99달러 일회성입니다. 공개 이력도 짧아 첫 버전이 2026년 3월, 평점이 11건입니다. 로컬 서버가 있다면 무료 등급부터 써 보고, 최대 한 번의 구매로 기기 내 채팅을 원한다면 PocketPal AI나 Private LLM부터 시작하십시오. 2026년 8월 6일 이후 날짜가 표기된 앱 업데이트가 나오지 않았으므로 결제 전에 유지보수 여부를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Chapper](https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679) — 가격, 앱 내 구입, 플랫폼 호환성, 평가, 버전 정보.',
          '[Chapper 공식 웹사이트](https://chapper.app/) — 기능 목록, 백엔드 호환성, 개인정보 보호 관련 진술.',
          '[Prevolut Ltd — Chapper 제품 페이지](https://prevolut.uk/products/chapper/) — 가격 모델, 무료 등급 제한, 회사 정보.',
          '[Chapper 개인정보 보호정책](https://prevolut.uk/products/chapper/privacy)과 [이용약관](https://prevolut.uk/products/chapper/terms) — 전체 법적 조건.',
          '[LM Studio 문서: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network)와 [LM Link 발표](https://lmstudio.ai/blog/locally-lm-link).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 무료, 오픈소스이며 기본적으로 온디바이스인 대안 앱.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 고정가 4.99달러로 완전 온디바이스 실행이 가능하며 140개 이상의 엄선된 모델을 갖춘 Apple 앱.',
          "[Backyard AI 리뷰 (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay-2026) — 서비스가 종료되었습니다. 리뷰에서 경위를 설명합니다.",
          '[SillyTavern vs. Agnai vs. RisuAI](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 자체 호스팅 롤플레이 프론트엔드 비교.',
          '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — Chapper의 위치를 파악하기 위한 iPhone 앱 전체 정리.',
          '[로컬 LLM 소프트웨어 완전 디렉터리](/ko/directory) — 모든 플랫폼에 걸친 더 폭넓은 로컬 LLM 도구 디렉터리.',
        ],
      },
    },
  },
}
