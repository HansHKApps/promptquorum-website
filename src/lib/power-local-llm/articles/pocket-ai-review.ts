// Pocket AI - No Internet Review: Offline On-Device AI Chat for iPhone
// Slug: pocket-ai-review
// Companion to: private-llm-review, pocketpal-ai-review, best-local-llm-apps-iphone-2026,
// loci-ai-review-offline-local-ai, locally-ai-review, enclave-ai-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-en.webp',
    title: 'Pocket AI Review: Offline On-Device AI Chat for iPhone',
    seoTitle: 'Pocket AI Review: Offline AI Chat for iPhone',
    intro:
      'Unlike many local-model iPhone apps that ship only as a sideload, a TestFlight beta, or a build-it-yourself GitHub project, Pocket AI is distributed directly through the [Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). This review covers what the app does, what it costs, and what hardware it needs.',
    metaDescription:
      'Pocket AI - No Internet review: offline iPhone AI chat via llama.cpp. Free tier with 15 messages a day, one-time Pro unlock, 39 models, privacy details.',
    twitterDescription:
      'Pocket AI - No Internet review: offline AI chat on iPhone via llama.cpp with Metal. Free tier with daily limits, one-time US$9.99 Pro unlock, no subscription.',
    audience:
      'iPhone users considering a free, offline, on-device AI chat app — covers pricing, the Pro unlock, supported model families, hardware requirements, and how it compares to other single-app local-AI reviews on this site.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet is an iPhone app that runs open-weight AI models on the device via [llama.cpp](https://github.com/ggml-org/llama.cpp) with Metal acceleration, with no account and no cloud AI server.** Free use is capped at 15 messages daily with two models on the phone; Pro costs US$9.99 once in the US store, without a subscription. The App Store listing names 39 models, including Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi and DeepSeek distills. Compare it with the [Private LLM review](/power-local-llm/private-llm-review) or the [PocketPal AI review](/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get Pocket AI', anchor: 'get-it' },
      { label: 'What Pocket AI Is', anchor: 'what-is-pocket-ai' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Pricing: Free App, One-Time Pro Unlock', anchor: 'pricing' },
      { label: 'Supported Models', anchor: 'models' },
      { label: 'Requirements: Why iPhone 12 or Newer', anchor: 'requirements' },
      { label: 'Privacy and Offline Operation', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Pocket AI vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Pocket AI', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Pocket AI', anchor: 'who-should-not-use' },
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
            text: 'Pocket AI - No Internet is an iPhone app by Faisal Ali Siddiqui that runs open-weight AI models on the device via llama.cpp with Metal acceleration, with a free tier limited to 15 messages a day and a one-time Pro unlock for US$9.99 in the US store.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a free chat app that downloads an AI model onto your iPhone once, so afterward it works in airplane mode with no account, no server, and no internet connection needed to actually chat.',
          },
        ],
        items: [
          'Price: free to [download](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) with 15 messages a day and 2 downloaded models; Pro is a one-time US$9.99 (US store, December 2026).',
          'Developer: Faisal Ali Siddiqui, the seller named on the App Store.',
          'Engine: [llama.cpp](https://github.com/ggml-org/llama.cpp) with Metal acceleration, running entirely on-device.',
          'Models: 39 open models according to the App Store listing, including Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi and DeepSeek distills.',
          'Offline: works in airplane mode once a model is downloaded; no account and no server round-trip for chat.',
          'Requirement: the developer names iPhone 12 or newer; the App Store listing requires iOS 17.0 or later.',
          'Open source status: unclear. The developer told PromptQuorum it is closed-source; its [licenses page](https://mypocketai.app/licenses) calls it open source.',
          'Latest version: 3.3.6 on the [Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), released December 10, 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Get Pocket AI',
        content: [
          '**Pocket AI - No Internet is available directly from the Apple App Store** — no sideloading, no TestFlight beta, and no building it from source required.',
          'Pocket AI also appears in PromptQuorum\'s [Local LLM Software Directory](/directory), which indexes local-AI tools across platforms.',
        ],
        columns: ['Platform', 'Get It'],
        rows: [
          {
            'Platform': 'iPhone (iOS)',
            'Get It': '[Pocket AI - No Internet on the App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'The app itself is free to download; see the Pricing section below for what the optional Pro unlock costs.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'What Pocket AI Is',
        content: [
          '**Pocket AI - No Internet downloads open-weight language models and runs them directly on the iPhone, with no cloud model answering.** Once a model is downloaded, generating a response needs no internet connection — inference runs locally through llama.cpp, accelerated by Apple\'s Metal graphics framework.',
          'According to the developer, the motivation was that other local-model iPhone apps typically asked for an account, a subscription, or a server round trip before letting someone chat — Pocket AI is built to need none of those.',
          'This review relies on the developer\'s own description of the app\'s architecture and model catalogue, and on the public App Store listing, rather than an independent code audit — the developer says the app is closed-source (see the Privacy section below).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setting up Pocket AI takes a few steps and no account creation.** The whole process, from App Store download to a first offline response, takes a few minutes plus however long the chosen model takes to download.',
        ],
        numberedItems: [
          {
            title: 'Download the app',
            whyItMatters: 'Get [Pocket AI - No Internet from the Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). The app itself is free — there is no purchase required to start.',
          },
          {
            title: 'Pick a model from the catalogue',
            whyItMatters: 'Choose a model from the in-app catalogue. The free tier keeps two models downloaded at a time; the developer advises lighter models on iPhone 12 and 13.',
          },
          {
            title: 'Download the model',
            whyItMatters: 'This step requires an internet connection. Download size depends on the model chosen; every step after this one does not need a network connection.',
          },
          {
            title: 'Chat entirely offline',
            whyItMatters: 'Once the model is downloaded, turn on airplane mode to verify the offline claim yourself. Chat runs through llama.cpp with Metal acceleration, entirely on the device.',
          },
          {
            title: 'Optional: unlock Pro',
            whyItMatters: 'Skip this if 15 messages a day and two models are enough. A one-time purchase removes both limits and adds voice input, Daily Brief and all personas and tools.',
          },
        ],
        note: 'Exact download sizes and the current model list can change between App Store updates — confirm the current specifics in the app\'s own model catalogue before committing to a large download on a limited data plan.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing: Free App, One-Time Pro Unlock',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet is free to download, with daily limits.** Pro costs US$9.99 once, for lifetime access, in the US App Store (9,99 € in Germany and France, ¥1,500 in Japan), with no subscription. Prices are for December 2026 and differ by storefront.',
        ],
        columns: ['What you pay', 'What it covers', 'What it does not include'],
        rows: [
          {
            'What you pay': 'Free',
            'What it covers': '15 messages a day, 2 downloaded models, 3 personas, 3 tools, chat offline after download',
            'What it does not include': 'Voice input, Daily Brief, the full marketplace and all 39 models',
          },
          {
            'What you pay': 'US$9.99 (one-time)',
            'What it covers': 'Unlimited messages and models, all personas and tools, voice input, Daily Brief, marketplace',
            'What it does not include': 'Any recurring cost: it is a single purchase',
          },
        ],
        note: 'App Store prices can change without notice and may differ by region. Confirm the current price on the [App Store listing](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) before purchasing.',
      },
      models: {
        id: 'models',
        title: 'Supported Models',
        content: [
          '**The App Store listing names 39 open models, including Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi and DeepSeek distills.** The developer\'s website gives download sizes of roughly 460 MB to 2.7 GB with Q4_K_M quantization. The count has grown: in September 2026 the developer gave PromptQuorum a figure of 28.',
          'Models run through [llama.cpp](https://github.com/ggml-org/llama.cpp), an open-source inference engine, with Apple\'s Metal framework for GPU acceleration. The developer\'s website publishes its own speed figures; PromptQuorum has not tested them, so try a model on your own iPhone first.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements: Why iPhone 12 or Newer',
        content: [
          '**The developer names iPhone 12 or newer, and the App Store listing requires iOS 17.0 or later.** According to the developer, the floor exists because inference is memory-bound. The listing also covers iPadOS 17.0 or later, Apple Vision and Macs with an M1 chip or later (marked as not verified for macOS). The app\'s interface languages are English and French, and it is not listed in the mainland China App Store.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Offline Operation',
        content: [
          '**Pocket AI needs no account, and the developer states that prompts, replies, chats and voice audio are processed and stored on the device.** Per the [privacy policy](https://mypocketai.app/privacy), they are not sent to a cloud AI server. The network is used for model and voice-pack downloads, purchases, analytics, crash reports and feedback you send.',
          'The voice input in Pro uses Whisper on the device, per the developer, so dictation is transcribed locally instead of by a transcription server.',
        ],
        items: [
          '**No account required.** The app can be used without creating a profile or signing in.',
          '**Offline after download.** Once a model is downloaded, chat works in airplane mode.',
          '**Analytics are on by default.** Content-free usage events go to PostHog and Google Analytics, and crash reports to Firebase. You can switch this off under Privacy settings.',
          '**App Store privacy label.** The developer lists purchases, identifiers, usage data and diagnostics as data linked to you.',
          '**Source code.** The developer told PromptQuorum the app is closed-source, so these privacy statements have not been checked by a code audit.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'PromptQuorum asked Faisal, the developer behind Pocket AI, to describe the app. The text below is the developer\'s own words from early September 2026, lightly reformatted, not PromptQuorum\'s assessment. Some figures have since changed: the App Store now names 39 models and a US$9.99 Pro price, and the free tier has daily limits.',
          '"Pocket AI exists because of one small frustration. Every good local-model app on iPhone asked me for something first: an account, a subscription, or a server round trip. I wanted none of those.',
          'The app runs open-weight models directly on the iPhone through llama.cpp with Metal acceleration. Qwen, Gemma, Llama, Mistral, Phi and DeepSeek are all in the catalogue, 28 models today. There is no account and no server. Once a model is downloaded the app works in airplane mode: on a plane, in a tunnel, or on a phone that has never been signed in to anything. Voice input uses Whisper, on device, so dictation never leaves the phone either.',
          'Pricing follows the same idea. The app is free and the Pro unlock is $4.99 once. No subscription. I would rather sell a thing than rent it.',
          'What it is not: it is not open source, and it is not for old hardware. An iPhone 12 or newer is a real requirement, because model inference is memory-bound and there is no honest way around that.',
          'It is a small app with one promise. Your conversation stays on your phone. That is the whole product."',
        ],
        note: '— Faisal, developer',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Free tier',
            'What it means in real use': 'Try offline chat at no cost and without an account.',
            'Limitation / caveat': '15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          },
          {
            'Benefit': 'One-time Pro unlock',
            'What it means in real use': 'Pay US$9.99 once; no subscription to cancel.',
            'Limitation / caveat': 'Needed for unlimited use, voice input and Daily Brief.',
          },
          {
            'Benefit': 'Broad model catalogue',
            'What it means in real use': '39 models without hunting for files yourself.',
            'Limitation / caveat': 'The developer picks the list; PromptQuorum has not tested speed or quality.',
          },
          {
            'Benefit': 'No account, fully offline after download',
            'What it means in real use': 'Chat works in airplane mode with nothing to sign up for.',
            'Limitation / caveat': 'Privacy claims rest on the developer and the privacy policy, not on a code audit.',
          },
          {
            'Benefit': 'llama.cpp with Metal acceleration',
            'What it means in real use': 'Uses a widely adopted open-source inference engine rather than a proprietary in-house one.',
            'Limitation / caveat': 'Actual speed depends on the specific model and iPhone model; this review has not published independent benchmark numbers.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI vs. Alternatives',
        columns: ['App', 'Platforms', 'Price', 'Model flexibility', 'Key difference'],
        rows: [
          {
            'App': 'Pocket AI - No Internet',
            'Platforms': 'iPhone, iPad, Vision; Mac unverified',
            'Price': 'Free with daily limits; US$9.99 once for Pro',
            'Model flexibility': '39-model catalogue, per the App Store listing',
            'Key difference': 'Daily limits when free; open-source status unclear; on the App Store since March 2026',
          },
          {
            'App': '[Private LLM](/power-local-llm/private-llm-review)',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Price': '$4.99 one-time purchase',
            'Model flexibility': '140+ curated models; OmniQuant/GPTQ quantization',
            'Key difference': 'Paid from the start, but with a much larger curated library and three years of App Store history',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iPhone, iPad and Android',
            'Price': 'Free, open source',
            'Model flexibility': 'Any GGUF file the user sources from Hugging Face or elsewhere',
            'Key difference': 'Free and open source, so you can inspect its code; requires more manual model management',
          },
          {
            'App': '[Locally AI](/power-local-llm/locally-ai-review)',
            'Platforms': 'iPhone/iPad/Mac',
            'Price': 'Free',
            'Model flexibility': 'Built on Apple MLX; access to Apple\'s on-device foundation model',
            'Key difference': 'Free alternative built specifically on Apple\'s MLX framework instead of llama.cpp',
          },
        ],
        note: 'Platform, price, and feature details for third-party apps change frequently — verify current specifics on each app\'s own listing before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Pocket AI',
        items: [
          '**iPhone owners who want to try offline AI chat without an account.** The free tier covers light use of up to 15 messages a day.',
          '**Readers who want to avoid a subscription.** Pro is a single purchase with no recurring charge.',
          '**Users who want on-device voice input.** Pro adds Whisper-based dictation that the developer states runs locally.',
          '**Readers comparing iPhone local-AI apps.** Pocket AI is a free starting point next to a paid app like Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Pocket AI',
        items: [
          '**Android, Windows or Linux users.** Pocket AI is an Apple app; PromptQuorum found no Google Play listing from this developer.',
          '**Owners of an iPhone 11 or older.** The app requires an iPhone 12 or newer, per the developer, because inference is memory-bound.',
          '**Readers who need an established track record before trusting an app.** Pocket AI is newer to the App Store than alternatives like Private LLM — readers who weight review volume and track record heavily should factor that in.',
          '**Readers who want to audit the app\'s source code themselves.** Pocket AI is closed-source, per the developer. An open-source alternative like [PocketPal AI](/power-local-llm/pocketpal-ai-review) allows independent code review.',
          '**Teams or organizations wanting a shared, centrally managed deployment.** Pocket AI is a single-user, single-device consumer app with no admin console or team billing.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Pocket AI - No Internet free?',
            a: 'Partly. The download is free and needs no account, but the free tier allows 15 messages a day, two downloaded models, three personas and three tools.',
          },
          {
            q: 'What does Pocket AI Pro cost?',
            a: 'US$9.99 once in the US App Store (9,99 € in Germany and France, ¥1,500 in Japan), with no subscription. Prices are for December 2026.',
          },
          {
            q: 'What does the Pro unlock include?',
            a: 'Unlimited daily messages, all 39 models, every persona and tool, on-device voice input, Daily Brief and the full instruction marketplace.',
          },
          {
            q: 'Does Pocket AI work without wifi?',
            a: 'Yes, once a model is downloaded. Chat then works in airplane mode. You need a connection to download models or voice packs and to buy Pro.',
          },
          {
            q: 'Where does Pocket AI store data?',
            a: 'According to the developer, chats, prompts, voice audio and Daily Brief data stay in private app storage on your device. Content-free analytics and crash reports are sent by default and can be switched off.',
          },
          {
            q: 'Who is behind Pocket AI?',
            a: 'The App Store names Faisal Ali Siddiqui as the developer and seller.',
          },
          {
            q: 'Which models does Pocket AI support?',
            a: 'The App Store listing names 39, including Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi and DeepSeek distills, run through [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: 'Which devices does Pocket AI run on?',
            a: 'The developer names iPhone 12 or newer. The listing requires iOS or iPadOS 17.0, and also covers Apple Vision and M1 or later Macs, marked as not verified for macOS.',
          },
          {
            q: 'Is Pocket AI - No Internet open source?',
            a: 'Unclear. The developer told PromptQuorum it is closed-source, while the licenses and terms pages on mypocketai.app call it open source. We found no repository link for the app.',
          },
          {
            q: 'Is Pocket AI available in German or other languages?',
            a: 'The App Store lists English and French as app languages. Whether a model answers well in another language depends on the model; PromptQuorum has not tested this.',
          },
          {
            q: 'What do users say about Pocket AI?',
            a: 'There is little to go on: at version 3.3.6 the US App Store shows 2.8 out of 5 from five ratings, and the German store 5.0 from one. PromptQuorum has not tested the app.',
          },
          {
            q: 'Is this the Pocket AI voice recorder?',
            a: 'No. The Pocket recorder from [heypocket.com](https://heypocket.com/) is a separate hardware product that uses cloud processing. Other apps also use the name Pocket AI, so check the developer name before you download.',
          },
          {
            q: 'How does Pocket AI compare to Private LLM or PocketPal AI?',
            a: 'Pocket AI is free with daily limits and a one-time Pro unlock. [Private LLM](/power-local-llm/private-llm-review) is a US$4.99 one-time purchase with more than 140 models. [PocketPal AI](/power-local-llm/pocketpal-ai-review) is free and open source and also runs on Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Pocket AI - No Internet delivers on a straightforward promise: a free iPhone app that runs open-weight models entirely on-device via llama.cpp, with no account and no server round trip, distributed through the Apple App Store rather than a sideload or beta build.',
          'The catalogue of 39 open models and offline chat after download are the main reasons to try it. The free tier is limited to 15 messages a day, so regular users should expect to pay the one-time Pro price.',
          'Two points call for caution: privacy claims rest on the developer and its privacy policy rather than a code audit, and the developer\'s statements about open source do not match each other. The app has also been on the App Store only since March 2026 and has few ratings.',
          'Readers who want a free, on-device chat app with a plausible privacy story and no subscription should try it; readers who weight an established App Store track record and independently auditable source code more heavily should start with [PocketPal AI](/power-local-llm/pocketpal-ai-review) or budget for [Private LLM](/power-local-llm/private-llm-review) instead.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pocket AI - No Internet on the App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): price, limits, models, version and requirements.',
          '[Pocket AI official site](https://mypocketai.app/): features, model sizes and device guidance.',
          '[Pocket AI privacy policy](https://mypocketai.app/privacy): data handling and analytics.',
          '[Pocket AI licenses page](https://mypocketai.app/licenses): components and licence statements.',
          'Direct correspondence with Faisal, the developer, provided to PromptQuorum before September 8, 2026: the maker statement and the closed-source status.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid, more established Apple-only alternative with a much larger model library.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — the free, open-source alternative with manual GGUF import.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the full iPhone app roundup.',
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a free Apple MLX-based alternative.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-de.webp',
    title: 'Pocket-AI-Rezension: Offline-KI-Chat auf dem Gerät für iPhone',
    seoTitle: 'Pocket-AI-Rezension: Offline-KI-Chat fürs iPhone',
    intro:
      'Anders als viele lokale KI-Apps fürs iPhone, die nur als Sideload, TestFlight-Beta oder selbst gebautes GitHub-Projekt erscheinen, wird Pocket AI direkt über den [Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) vertrieben. Diese Rezension behandelt, was die App leistet, was sie kostet und welche Hardware sie benötigt.',
    metaDescription:
      'Pocket AI Erfahrungen und Test-Überblick: Offline-KI-Chat fürs iPhone, gratis mit 15 Nachrichten pro Tag, Pro als Einmalkauf, 39 Modelle, Datenschutz.',
    twitterDescription:
      'Pocket AI - No Internet: Offline-KI-Chat fürs iPhone über llama.cpp mit Metal. Gratisstufe mit Tageslimit, Pro einmalig 9,99 €, kein Abo.',
    audience:
      'iPhone-Nutzer, die eine kostenlose, offline funktionierende, lokale KI-Chat-App in Betracht ziehen — behandelt Preise, den Pro-Kauf, unterstützte Modellfamilien, Hardware-Anforderungen und den Vergleich mit anderen Einzel-App-Tests auf dieser Seite.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai erfahrungen',
      'pocket ai test',
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet ist eine iPhone-App, die Open-Weight-KI-Modelle über [llama.cpp](https://github.com/ggml-org/llama.cpp) mit Metal-Beschleunigung direkt auf dem Gerät ausführt, ohne Konto und ohne Cloud-KI-Server.** Die Gratisstufe erlaubt 15 Nachrichten pro Tag und zwei geladene Modelle; Pro ist ein Einmalkauf für 9,99 € ohne Abo. Der App Store nennt 39 Modelle, darunter Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi und DeepSeek-Destillate. Vergleichen Sie auch die [Private-LLM-Rezension](/de/power-local-llm/private-llm-review) oder die [PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich der Download von Pocket AI - No Internet?',
        answer:
          'Ja, wenn Sie Offline-KI-Chat auf dem iPhone ohne Konto ausprobieren möchten. Die Gratisstufe ist begrenzt: 15 Nachrichten pro Tag und zwei geladene Modelle. Pro kostet einmalig 9,99 € und hebt diese Grenzen auf. Weniger geeignet, wenn Sie Android oder prüfbaren Quellcode brauchen; PromptQuorum hat die App nicht getestet.',
        bullets: [
          'Kostenlos herunterzuladen; kein Konto und kein Login.',
          'Gratisstufe: 3 Personas, 3 Tools, 2 geladene Modelle, 15 Nachrichten pro Tag.',
          'Pro: einmalig 9,99 € für unbegrenzte Nachrichten und Modelle, Spracheingabe und Daily Brief.',
          'Der Chat funktioniert im Flugmodus, sobald ein Modell geladen ist.',
          'Der Entwickler nennt iPhone 12 oder neuer; laut Store ist iOS 17.0 nötig.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Pocket AI holen', anchor: 'get-it' },
      { label: 'Was Pocket AI ist', anchor: 'what-is-pocket-ai' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Preise: Kostenlose App, einmaliger Pro-Kauf', anchor: 'pricing' },
      { label: 'Unterstützte Modelle', anchor: 'models' },
      { label: 'Anforderungen: Warum iPhone 12 oder neuer', anchor: 'requirements' },
      { label: 'Datenschutz und Offline-Betrieb', anchor: 'privacy' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Kompromisse: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Pocket AI vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer Pocket AI nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer Pocket AI nicht nutzen sollte', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Lektüre', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internet ist eine iPhone-App von Faisal Ali Siddiqui, die Open-Weight-KI-Modelle über llama.cpp mit Metal auf dem Gerät ausführt, mit einer Gratisstufe von 15 Nachrichten pro Tag und einem Pro-Einmalkauf für 9,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich als kostenlose Chat-App vor, die einmalig ein KI-Modell auf Ihr iPhone lädt, sodass sie danach im Flugmodus funktioniert — ohne Konto, ohne Server und ohne Internetverbindung, um tatsächlich zu chatten.',
          },
        ],
        items: [
          'Preis: kostenlos zum [Herunterladen](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) mit 15 Nachrichten pro Tag und 2 geladenen Modellen; Pro einmalig 9,99 € (Stand Dezember 2026).',
          'Entwickler: Faisal Ali Siddiqui, im App Store als Anbieter genannt.',
          'Engine: [llama.cpp](https://github.com/ggml-org/llama.cpp) mit Metal-Beschleunigung, vollständig auf dem Gerät ausgeführt.',
          'Modelle: laut App Store 39 offene Modelle, darunter Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi und DeepSeek-Destillate.',
          'Offline: funktioniert im Flugmodus, sobald ein Modell heruntergeladen ist; kein Konto und keine Serverkommunikation beim Chatten.',
          'Anforderung: Der Entwickler nennt iPhone 12 oder neuer; der App Store verlangt iOS 17.0 oder neuer.',
          'Open Source: unklar. Der Entwickler nannte die App PromptQuorum gegenüber quellcodegeschlossen; seine [Lizenzseite](https://mypocketai.app/licenses) nennt sie Open Source.',
          'Aktuelle Version: 3.3.6 im [Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), veröffentlicht am 10. Dezember 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Pocket AI holen',
        content: [
          '**Pocket AI - No Internet ist direkt im Apple App Store erhältlich** — kein Sideloading, keine TestFlight-Beta und kein Selbstbauen aus dem Quellcode nötig.',
          'Pocket AI steht auch in PromptQuorums [Verzeichnis lokaler LLM-Software](/de/directory), das lokale KI-Tools über Plattformen hinweg erfasst.',
        ],
        columns: ['Plattform', 'Holen'],
        rows: [
          {
            'Plattform': 'iPhone (iOS)',
            'Holen': '[Pocket AI - No Internet im App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'Die App selbst ist kostenlos herunterzuladen; was der optionale Pro-Kauf kostet, steht im Abschnitt „Preise“ unten.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Was Pocket AI ist',
        content: [
          '**Pocket AI - No Internet ist eine iPhone-App, die Open-Weight-Sprachmodelle herunterlädt und direkt auf dem Gerät ausführt, ohne Cloud-Modell, das antwortet.** Sobald ein Modell heruntergeladen ist, benötigt die App keine Internetverbindung, um eine Antwort zu generieren — die Inferenz läuft lokal über llama.cpp, beschleunigt durch Apples Metal-Grafik-Framework.',
          'Laut Entwickler war die Motivation, dass andere lokale iPhone-KI-Apps typischerweise zuerst ein Konto, ein Abonnement oder eine Serverkommunikation verlangten, bevor man chatten konnte — Pocket AI ist so gebaut, dass keines davon nötig ist.',
          'Diese Rezension stützt sich auf die eigene Beschreibung der App-Architektur und Modellbibliothek durch den Entwickler sowie auf den öffentlichen App-Store-Eintrag, nicht auf eine unabhängige Code-Prüfung — laut Entwickler ist die App quellcodegeschlossen (siehe Abschnitt Datenschutz unten).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung von Pocket AI dauert wenige Schritte und erfordert keine Kontoerstellung.** Der gesamte Vorgang, vom App-Store-Download bis zur ersten Offline-Antwort, dauert wenige Minuten plus die Zeit, die das gewählte Modell zum Herunterladen benötigt.',
        ],
        numberedItems: [
          {
            title: 'App herunterladen',
            whyItMatters: 'Laden Sie [Pocket AI - No Internet aus dem Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). Die App selbst ist kostenlos — kein Kauf nötig, um zu starten.',
          },
          {
            title: 'Ein Modell aus der Bibliothek wählen',
            whyItMatters: 'Wählen Sie ein Modell aus der Bibliothek in der App. In der Gratisstufe bleiben zwei Modelle geladen; für iPhone 12 und 13 rät der Entwickler zu kleineren Modellen.',
          },
          {
            title: 'Das Modell herunterladen',
            whyItMatters: 'Dieser Schritt erfordert eine Internetverbindung. Die Downloadgröße hängt vom gewählten Modell ab; alle folgenden Schritte benötigen keine Netzwerkverbindung.',
          },
          {
            title: 'Vollständig offline chatten',
            whyItMatters: 'Sobald das Modell heruntergeladen ist, aktivieren Sie den Flugmodus, um die Offline-Behauptung selbst zu überprüfen. Der Chat läuft über llama.cpp mit Metal-Beschleunigung vollständig auf dem Gerät.',
          },
          {
            title: 'Optional: Pro freischalten',
            whyItMatters: 'Überspringen Sie das, wenn 15 Nachrichten pro Tag und zwei Modelle reichen. Ein Einmalkauf hebt beide Grenzen auf und bringt Spracheingabe, Daily Brief und alle Personas und Tools.',
          },
        ],
        note: 'Genaue Downloadgrößen und die aktuelle Modellliste können sich zwischen App-Store-Updates ändern — prüfen Sie die aktuellen Angaben in der Modellbibliothek der App, bevor Sie sich bei einem begrenzten Datentarif auf einen großen Download festlegen.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise: Kostenlose App, einmaliger Pro-Kauf',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet ist kostenlos herunterzuladen, mit Tageslimits.** Pro ist ein einmaliger Kauf auf Lebenszeit für 9,99 € (USA 9,99 US$), ohne Abo. Preisstand Dezember 2026; er kann je nach Store abweichen.',
        ],
        columns: ['Was Sie zahlen', 'Was es abdeckt', 'Was nicht enthalten ist'],
        rows: [
          {
            'Was Sie zahlen': 'Kostenlos',
            'Was es abdeckt': '3 Personas, 3 Tools, 2 geladene Modelle, 15 Nachrichten pro Tag, Offline-Chat nach dem Download',
            'Was nicht enthalten ist': 'Spracheingabe, Daily Brief, voller Marktplatz und alle 39 Modelle',
          },
          {
            'Was Sie zahlen': '9,99 € (einmalig)',
            'Was es abdeckt': 'Unbegrenzte Nachrichten und Modelle, alle Personas und Tools, Spracheingabe, Daily Brief, Marktplatz',
            'Was nicht enthalten ist': 'Laufende Kosten: Es ist ein Einmalkauf',
          },
        ],
        note: 'App-Store-Preise können sich ohne Vorankündigung ändern und je nach Region variieren. Prüfen Sie den aktuellen Preis im [App-Store-Eintrag](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), bevor Sie kaufen.',
      },
      models: {
        id: 'models',
        title: 'Unterstützte Modelle',
        content: [
          '**Der App Store nennt 39 offene Modelle, darunter Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi und DeepSeek-Destillate.** Laut Website des Entwicklers sind die Downloads etwa 460 MB bis 2,7 GB groß (Q4_K_M-Quantisierung). Die Zahl ist gewachsen: Im September 2026 nannte der Entwickler PromptQuorum 28.',
          'Die Modelle laufen über [llama.cpp](https://github.com/ggml-org/llama.cpp), eine Open-Source-Inferenz-Engine, mit Apples Metal-Framework für die GPU-Beschleunigung. Die Website des Entwicklers veröffentlicht eigene Geschwindigkeitswerte; PromptQuorum hat sie nicht getestet, probieren Sie ein Modell also zuerst auf Ihrem iPhone aus.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen: Warum iPhone 12 oder neuer',
        content: [
          '**Der Entwickler nennt iPhone 12 oder neuer, und der App Store verlangt iOS 17.0 oder neuer.** Laut Entwickler gibt es diese Grenze, weil Inferenz speicherlimitiert ist. Der Eintrag deckt außerdem iPadOS 17.0 oder neuer, Apple Vision und Macs ab M1 ab (als nicht für macOS überprüft markiert). Die App-Sprachen sind Englisch und Französisch, und im App Store für Festlandchina ist sie nicht gelistet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Offline-Betrieb',
        content: [
          '**Pocket AI braucht kein Konto, und laut Entwickler werden Prompts, Antworten, Chats und Sprachaufnahmen auf dem Gerät verarbeitet und gespeichert.** Nach der [Datenschutzerklärung](https://mypocketai.app/privacy) gehen sie nicht an einen Cloud-KI-Server. Das Netz wird für Modell- und Sprachpaket-Downloads, Käufe, Analysen, Absturzberichte und von Ihnen gesendetes Feedback genutzt.',
          'Die Spracheingabe in Pro nutzt laut Entwickler Whisper auf dem Gerät; Diktate werden also lokal statt auf einem Transkriptionsserver umgewandelt.',
        ],
        items: [
          '**Kein Konto erforderlich.** Die App lässt sich ohne Profil oder Anmeldung nutzen.',
          '**Offline nach dem Download.** Sobald ein Modell geladen ist, funktioniert der Chat im Flugmodus.',
          '**Analysen sind standardmäßig an.** Inhaltsfreie Nutzungsereignisse gehen an PostHog und Google Analytics, Absturzberichte an Firebase. Das lässt sich in den Datenschutzeinstellungen abschalten.',
          '**Datenschutzangaben im App Store.** Der Entwickler nennt Käufe, Kennungen, Nutzungs- und Diagnosedaten als mit Ihnen verknüpfte Daten.',
          '**Quellcode.** Der Entwickler nannte die App PromptQuorum gegenüber quellcodegeschlossen; diese Datenschutzangaben sind daher nicht per Code-Prüfung bestätigt.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'PromptQuorum bat Faisal, den Entwickler von Pocket AI, die App zu beschreiben. Der folgende Text sind seine eigenen Worte von Anfang September 2026, leicht umformatiert und keine Bewertung von PromptQuorum. Einige Angaben haben sich geändert: Der App Store nennt jetzt 39 Modelle und 9,99 € für Pro, und die Gratisstufe hat Tageslimits.',
          '„Pocket AI existiert wegen einer kleinen Frustration. Jede gute lokale KI-App auf dem iPhone verlangte zuerst etwas von mir: ein Konto, ein Abonnement oder eine Serverkommunikation. Ich wollte nichts davon.',
          'Die App führt Open-Weight-Modelle direkt auf dem iPhone über llama.cpp mit Metal-Beschleunigung aus. Qwen, Gemma, Llama, Mistral, Phi und DeepSeek sind alle in der Bibliothek, heute 28 Modelle. Es gibt kein Konto und keinen Server. Sobald ein Modell heruntergeladen ist, funktioniert die App im Flugmodus: im Flugzeug, im Tunnel oder auf einem Telefon, das sich nie bei irgendetwas angemeldet hat. Die Spracheingabe nutzt Whisper, auf dem Gerät, sodass auch das Diktat das Telefon nie verlässt.',
          'Die Preisgestaltung folgt derselben Idee. Die App ist kostenlos, und der Pro-Kauf kostet einmalig 4,99 $. Kein Abonnement. Ich verkaufe lieber etwas, als es zu vermieten.',
          'Was sie nicht ist: Sie ist nicht Open Source, und sie ist nicht für alte Hardware gedacht. Ein iPhone 12 oder neuer ist eine echte Anforderung, weil Modell-Inferenz speicherlimitiert ist und es dafür keinen ehrlichen Weg drumherum gibt.',
          'Es ist eine kleine App mit einem Versprechen. Ihr Gespräch bleibt auf Ihrem Telefon. Das ist das ganze Produkt."',
        ],
        note: '— Faisal, Entwickler',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Kompromisse: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'Gratisstufe',
            'Was das in der Praxis bedeutet': 'Offline-Chat ohne Kosten und ohne Konto ausprobieren.',
            'Einschränkung / Hinweis': '3 Personas, 3 Tools, 2 geladene Modelle und 15 Nachrichten täglich.',
          },
          {
            'Vorteil': 'Pro als Einmalkauf',
            'Was das in der Praxis bedeutet': 'Einmal 9,99 € zahlen; kein Abo zu kündigen.',
            'Einschränkung / Hinweis': 'Nötig für unbegrenzte Nutzung, Spracheingabe und Daily Brief.',
          },
          {
            'Vorteil': 'Breite Modellbibliothek',
            'Was das in der Praxis bedeutet': '39 Modelle, ohne selbst Dateien suchen zu müssen.',
            'Einschränkung / Hinweis': 'Der Entwickler wählt aus; PromptQuorum hat Tempo und Qualität nicht getestet.',
          },
          {
            'Vorteil': 'Kein Konto, vollständig offline nach dem Download',
            'Was das in der Praxis bedeutet': 'Der Chat funktioniert im Flugmodus, ohne dass eine Anmeldung nötig ist.',
            'Einschränkung / Hinweis': 'Datenschutzangaben stützen sich auf Entwickler und Datenschutzerklärung, nicht auf eine Code-Prüfung.',
          },
          {
            'Vorteil': 'llama.cpp mit Metal-Beschleunigung',
            'Was das in der Praxis bedeutet': 'Nutzt eine weit verbreitete Open-Source-Inferenz-Engine statt einer proprietären Eigenentwicklung.',
            'Einschränkung / Hinweis': 'Die tatsächliche Geschwindigkeit hängt vom konkreten Modell und iPhone-Modell ab; diese Rezension veröffentlicht keine unabhängigen Benchmark-Zahlen.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI vs. Alternativen',
        columns: ['App', 'Plattformen', 'Preis', 'Modellflexibilität', 'Hauptunterschied'],
        rows: [
          {
            'App': 'Pocket AI - No Internet',
            'Plattformen': 'iPhone, iPad, Vision; Mac ungeprüft',
            'Preis': 'Gratis mit Tageslimits; Pro einmalig 9,99 €',
            'Modellflexibilität': '39 Modelle laut App Store',
            'Hauptunterschied': 'Tageslimits in der Gratisstufe; Open-Source-Status unklar; seit März 2026 im App Store',
          },
          {
            'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Preis': '4,99 $ Einmalkauf',
            'Modellflexibilität': '140+ kuratierte Modelle; OmniQuant/GPTQ-Quantisierung',
            'Hauptunterschied': 'Von Anfang an kostenpflichtig, aber mit deutlich größerer kuratierter Bibliothek und drei Jahren App-Store-Geschichte',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iPhone, iPad und Android',
            'Preis': 'Kostenlos, Open Source',
            'Modellflexibilität': 'Jede GGUF-Datei, die der Nutzer z. B. von Hugging Face bezieht',
            'Hauptunterschied': 'Kostenlos und Open Source, der Code ist einsehbar; erfordert mehr manuelle Modellverwaltung',
          },
          {
            'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
            'Plattformen': 'iPhone/iPad/Mac',
            'Preis': 'Kostenlos',
            'Modellflexibilität': 'Basiert auf Apple MLX; Zugriff auf Apples On-Device-Foundation-Modell',
            'Hauptunterschied': 'Kostenlose Alternative, speziell auf Apples MLX-Framework statt llama.cpp aufgebaut',
          },
        ],
        note: 'Plattform-, Preis- und Funktionsangaben zu Drittanbieter-Apps ändern sich häufig — prüfen Sie vor einer Entscheidung die aktuellen Angaben im jeweiligen App-Eintrag.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer Pocket AI nutzen sollte',
        items: [
          '**iPhone-Besitzer, die Offline-KI-Chat ohne Konto ausprobieren möchten.** Die Gratisstufe reicht für leichte Nutzung bis 15 Nachrichten pro Tag.',
          '**Leser, die ein Abo vermeiden möchten.** Pro ist ein Einmalkauf ohne wiederkehrende Kosten.',
          '**Nutzer, die Spracheingabe auf dem Gerät möchten.** Pro bringt Whisper-Diktat, das laut Entwickler lokal läuft.',
          '**Leser, die lokale iPhone-KI-Apps vergleichen.** Pocket AI ist ein kostenloser Einstieg neben einer Bezahl-App wie Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer Pocket AI nicht nutzen sollte',
        items: [
          '**Android-, Windows- oder Linux-Nutzer.** Pocket AI ist eine Apple-App; PromptQuorum hat keinen Google-Play-Eintrag dieses Entwicklers gefunden.',
          '**Besitzer eines iPhone 11 oder älter.** Die App benötigt laut Entwickler ein iPhone 12 oder neuer, weil Inferenz speicherlimitiert ist.',
          '**Leser, die vor dem Vertrauen in eine App eine etablierte Erfolgsbilanz benötigen.** Pocket AI ist neuer im App Store als Alternativen wie Private LLM — Leser, die viel Wert auf Bewertungsmenge und Erfolgsbilanz legen, sollten das berücksichtigen.',
          '**Leser, die den Quellcode der App selbst prüfen möchten.** Pocket AI ist laut Entwickler quellcodegeschlossen. Eine Open-Source-Alternative wie [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) ermöglicht unabhängige Code-Prüfung.',
          '**Teams oder Organisationen, die eine gemeinsam verwaltete Bereitstellung wünschen.** Pocket AI ist eine Einzelnutzer-, Einzelgerät-Verbraucher-App ohne Admin-Konsole oder Team-Abrechnung.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Pocket AI - No Internet kostenlos?',
            a: 'Teilweise. Der Download ist kostenlos und ohne Konto, die Gratisstufe erlaubt aber 15 Nachrichten pro Tag, zwei geladene Modelle, drei Personas und drei Tools.',
          },
          {
            q: 'Was kostet Pocket AI Pro?',
            a: 'Einmalig 9,99 € im deutschen App Store (9,99 US$ in den USA), ohne Abo. Preisstand Dezember 2026.',
          },
          {
            q: 'Was ist im Pro-Kauf enthalten?',
            a: 'Unbegrenzte Nachrichten pro Tag, alle 39 Modelle, alle Personas und Tools, Spracheingabe auf dem Gerät, Daily Brief und der vollständige Anweisungs-Marktplatz.',
          },
          {
            q: 'Funktioniert Pocket AI ohne WLAN?',
            a: 'Ja, sobald ein Modell geladen ist. Dann läuft der Chat auch im Flugmodus. Eine Verbindung brauchen Sie für Modell- und Sprachpaket-Downloads und den Pro-Kauf.',
          },
          {
            q: 'Wo speichert Pocket AI meine Daten?',
            a: 'Laut Entwickler bleiben Chats, Prompts, Audio und Daily-Brief-Daten im privaten App-Speicher auf Ihrem Gerät. Inhaltsfreie Analysen und Absturzberichte werden standardmäßig gesendet und lassen sich abschalten.',
          },
          {
            q: 'Wer steckt hinter Pocket AI?',
            a: 'Der App Store nennt Faisal Ali Siddiqui als Entwickler und Anbieter.',
          },
          {
            q: 'Welche Modelle unterstützt Pocket AI?',
            a: 'Der App Store nennt 39, darunter Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi und DeepSeek-Destillate, ausgeführt über [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: 'Auf welchen Geräten läuft Pocket AI?',
            a: 'Der Entwickler nennt iPhone 12 oder neuer. Der Store verlangt iOS oder iPadOS 17.0 und deckt auch Apple Vision und Macs ab M1 ab (nicht für macOS überprüft).',
          },
          {
            q: 'Ist Pocket AI - No Internet Open Source?',
            a: 'Unklar. Der Entwickler nannte die App PromptQuorum gegenüber quellcodegeschlossen, die Lizenz- und Nutzungsseiten auf mypocketai.app nennen sie Open Source. Einen Repository-Link zur App haben wir nicht gefunden.',
          },
          {
            q: 'Gibt es Pocket AI auf Deutsch?',
            a: 'Als App-Sprachen nennt der App Store Englisch und Französisch. Ob ein Modell gut auf Deutsch antwortet, hängt vom Modell ab; PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Welche Erfahrungen und Bewertungen gibt es zu Pocket AI?',
            a: 'Bisher nur wenige: Zur Version 3.3.6 zeigt der US-Store 2,8 von 5 aus fünf Bewertungen, der deutsche 5,0 aus einer. PromptQuorum hat die App nicht getestet.',
          },
          {
            q: 'Ist das der Pocket-AI-Sprachrekorder?',
            a: 'Nein. Der Pocket-Rekorder von [heypocket.com](https://heypocket.com/) ist ein eigenes Hardware-Produkt mit Cloud-Verarbeitung. Auch andere Apps heißen Pocket AI; prüfen Sie vor dem Laden den Entwicklernamen.',
          },
          {
            q: 'Wie schneidet Pocket AI im Vergleich zu Private LLM oder PocketPal AI ab?',
            a: 'Pocket AI ist gratis mit Tageslimits und Pro-Einmalkauf. [Private LLM](/de/power-local-llm/private-llm-review) ist ein Einmalkauf für 4,99 US$ mit über 140 Modellen. [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) ist kostenlos, Open Source und läuft auch auf Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Pocket AI - No Internet hält ein einfaches Versprechen: eine kostenlose iPhone-App, die Open-Weight-Modelle vollständig auf dem Gerät über llama.cpp ausführt, ohne Konto und ohne Serverkommunikation, vertrieben über den Apple App Store statt als Sideload oder Beta-Build.',
          'Die Bibliothek mit 39 offenen Modellen und der Offline-Chat nach dem Download sprechen für einen Versuch. Die Gratisstufe ist auf 15 Nachrichten pro Tag begrenzt; wer regelmäßig chattet, sollte den Pro-Einmalpreis einplanen.',
          'Zwei Punkte mahnen zur Vorsicht: Die Datenschutzangaben stützen sich auf Entwickler und Datenschutzerklärung statt auf eine Code-Prüfung, und die Aussagen zu Open Source widersprechen sich. Zudem ist die App erst seit März 2026 im App Store und hat wenige Bewertungen.',
          'Leser, die eine kostenlose Chat-App ohne Abonnement mit plausibler Datenschutz-Story auf dem Gerät möchten, sollten sie ausprobieren; Leser, denen eine etablierte App-Store-Erfolgsbilanz und unabhängig prüfbarer Quellcode wichtiger sind, sollten stattdessen mit [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) beginnen oder für [Private LLM](/de/power-local-llm/private-llm-review) budgetieren.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Pocket AI - No Internet im App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): Preis, Grenzen, Modelle, Version und Anforderungen.',
          '[Offizielle Pocket-AI-Website](https://mypocketai.app/): Funktionen, Modellgrößen und Gerätehinweise.',
          '[Datenschutzerklärung von Pocket AI](https://mypocketai.app/privacy): Datenverarbeitung und Analysen.',
          '[Lizenzseite von Pocket AI](https://mypocketai.app/licenses): Komponenten und Lizenzangaben.',
          'Direkte Korrespondenz mit Faisal, dem Entwickler, PromptQuorum vor dem 8. September 2026 mitgeteilt: Entwickler-Statement und Angabe zum geschlossenen Quellcode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige, etabliertere reine Apple-Alternative mit deutlich größerer Modellbibliothek.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — die kostenlose Open-Source-Alternative mit manuellem GGUF-Import.',
          '[Die besten lokalen LLM-Apps fürs iPhone](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die vollständige iPhone-App-Übersicht.',
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose Apple-MLX-basierte Alternative.',
          '[Das vollständige lokale LLM-Software-Verzeichnis](/de/directory) — ein umfassenderes Verzeichnis lokaler LLM-Tools über Plattformen hinweg.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-fr.webp',
    title: 'Avis Pocket AI: chat IA hors ligne sur l\'appareil pour iPhone',
    seoTitle: 'Avis Pocket AI: chat IA hors ligne sur iPhone',
    intro:
      'Contrairement à de nombreuses applications d\'IA locale pour iPhone qui ne sont proposées qu\'en sideload, en bêta TestFlight ou en projet GitHub à compiler soi-même, Pocket AI est distribuée directement via l\'[App Store d\'Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). Cet avis couvre ce que fait l\'application, son coût et la configuration matérielle qu\'elle nécessite.',
    metaDescription:
      'Pocket AI avis et présentation : chat IA hors ligne sur iPhone, gratuit avec 15 messages par jour, Pro en achat unique, 39 modèles, confidentialité.',
    twitterDescription:
      'Pocket AI - No Internet : chat IA hors ligne sur iPhone via llama.cpp avec Metal. Offre gratuite limitée par jour, Pro 9,99 € une fois, sans abonnement.',
    audience:
      'Utilisateurs d\'iPhone envisageant une application de chat IA locale, gratuite et hors ligne — couvre les prix, le déblocage Pro, les familles de modèles prises en charge, la configuration matérielle requise et la comparaison avec d\'autres avis d\'applications uniques sur ce site.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai avis',
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet est une application iPhone qui exécute des modèles d\'IA à poids ouverts sur l\'appareil via [llama.cpp](https://github.com/ggml-org/llama.cpp) avec l\'accélération Metal, sans compte ni serveur d\'IA dans le cloud.** L\'offre gratuite permet 15 messages par jour et deux modèles téléchargés ; Pro est un achat unique à 9,99 € sans abonnement. L\'App Store annonce 39 modèles, dont Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi et des distillations DeepSeek. Comparez avec l\'[avis sur Private LLM](/fr/power-local-llm/private-llm-review) ou l\'[avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Pocket AI - No Internet vaut-elle le téléchargement ?',
        answer:
          'Oui, si vous voulez essayer un chat IA hors ligne sur iPhone sans compte. L\'offre gratuite est limitée à 15 messages par jour et deux modèles téléchargés. Pro coûte 9,99 € une fois et lève ces limites. Passez votre chemin s\'il vous faut Android ou un code source auditable ; PromptQuorum n\'a pas testé l\'application.',
        bullets: [
          'Téléchargement gratuit ; aucun compte ni connexion.',
          'Offre gratuite : 15 messages par jour, 2 modèles, 3 personas, 3 outils.',
          'Pro : 9,99 € une fois pour messages et modèles illimités, saisie vocale et Daily Brief.',
          'Le chat fonctionne en mode avion une fois un modèle téléchargé.',
          'Le développeur indique iPhone 12 ou plus récent ; la fiche exige iOS 17.0.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir Pocket AI', anchor: 'get-it' },
      { label: 'Ce qu\'est Pocket AI', anchor: 'what-is-pocket-ai' },
      { label: 'Comment commencer', anchor: 'how-to-get-started' },
      { label: 'Tarifs : application gratuite, déblocage Pro unique', anchor: 'pricing' },
      { label: 'Modèles pris en charge', anchor: 'models' },
      { label: 'Configuration requise : pourquoi iPhone 12 ou plus récent', anchor: 'requirements' },
      { label: 'Confidentialité et fonctionnement hors ligne', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'Compromis : avantages vs. limites', anchor: 'tradeoffs' },
      { label: 'Pocket AI vs. alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser Pocket AI', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser Pocket AI', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internet est une application iPhone de Faisal Ali Siddiqui qui exécute des modèles à poids ouverts sur l\'appareil via llama.cpp avec Metal, avec une offre gratuite de 15 messages par jour et un déblocage Pro unique à 9,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-la comme une application de chat gratuite qui télécharge un modèle d\'IA une fois sur votre iPhone, de sorte qu\'elle fonctionne ensuite en mode avion, sans compte, sans serveur et sans connexion internet nécessaire pour discuter réellement.',
          },
        ],
        items: [
          'Prix : [téléchargement](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) gratuit avec 15 messages par jour et 2 modèles ; Pro à 9,99 € une fois (décembre 2026).',
          'Développeur : Faisal Ali Siddiqui, vendeur indiqué sur l\'App Store.',
          'Moteur : [llama.cpp](https://github.com/ggml-org/llama.cpp) avec accélération Metal, exécuté entièrement sur l\'appareil.',
          'Modèles : 39 modèles ouverts selon l\'App Store, dont Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi et des distillations DeepSeek.',
          'Hors ligne : fonctionne en mode avion une fois un modèle téléchargé ; aucun compte ni aller-retour serveur pour le chat.',
          'Configuration : le développeur indique iPhone 12 ou plus récent ; l\'App Store exige iOS 17.0 ou ultérieur.',
          'Open source : statut incertain. Le développeur a indiqué à PromptQuorum un code fermé ; sa [page des licences](https://mypocketai.app/licenses) parle d\'open source.',
          'Dernière version : 3.3.6 sur l\'[Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), publiée le 10 décembre 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Obtenir Pocket AI',
        content: [
          '**Pocket AI - No Internet est disponible directement sur l\'App Store d\'Apple** — aucun sideloading, aucune bêta TestFlight, et aucune compilation depuis les sources requise.',
          'Pocket AI figure aussi dans le [répertoire des logiciels LLM locaux](/fr/directory) de PromptQuorum, qui recense les outils d\'IA locale sur plusieurs plateformes.',
        ],
        columns: ['Plateforme', 'Obtenir'],
        rows: [
          {
            'Plateforme': 'iPhone (iOS)',
            'Obtenir': '[Pocket AI - No Internet sur l\'App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'L\'application elle-même est gratuite à télécharger ; voir la section Tarifs ci-dessous pour le coût du déblocage Pro optionnel.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Ce qu\'est Pocket AI',
        content: [
          '**Pocket AI - No Internet est une application iPhone qui télécharge des modèles de langage à poids ouverts et les exécute directement sur l\'appareil, sans modèle cloud qui répond.** Une fois un modèle téléchargé, l\'application n\'a pas besoin de connexion internet pour générer une réponse — l\'inférence s\'exécute localement via llama.cpp, accéléré par le framework graphique Metal d\'Apple.',
          'Selon le développeur, la motivation était que les autres applications d\'IA locale pour iPhone demandaient généralement un compte, un abonnement ou un aller-retour serveur avant de permettre de discuter — Pocket AI est conçue pour n\'avoir besoin d\'aucun de ces éléments.',
          'Cet avis s\'appuie sur la propre description du développeur concernant l\'architecture et le catalogue de modèles de l\'application, ainsi que sur la fiche App Store publique, plutôt que sur un audit de code indépendant — selon le développeur, l\'application est à code source fermé (voir la section Confidentialité ci-dessous).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment commencer',
        content: [
          '**Configurer Pocket AI prend quelques étapes et ne nécessite aucune création de compte.** L\'ensemble du processus, du téléchargement sur l\'App Store à la première réponse hors ligne, prend quelques minutes, plus le temps de téléchargement du modèle choisi.',
        ],
        numberedItems: [
          {
            title: 'Télécharger l\'application',
            whyItMatters: 'Obtenez [Pocket AI - No Internet sur l\'App Store d\'Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). L\'application elle-même est gratuite — aucun achat requis pour commencer.',
          },
          {
            title: 'Choisir un modèle dans le catalogue',
            whyItMatters: 'Choisissez un modèle dans le catalogue de l\'application. L\'offre gratuite garde deux modèles téléchargés ; le développeur conseille des modèles légers sur iPhone 12 et 13.',
          },
          {
            title: 'Télécharger le modèle',
            whyItMatters: 'Cette étape nécessite une connexion internet. La taille du téléchargement dépend du modèle choisi ; aucune étape suivante ne nécessite de connexion réseau.',
          },
          {
            title: 'Discuter entièrement hors ligne',
            whyItMatters: 'Une fois le modèle téléchargé, activez le mode avion pour vérifier vous-même l\'affirmation de fonctionnement hors ligne. Le chat s\'exécute via llama.cpp avec accélération Metal, entièrement sur l\'appareil.',
          },
          {
            title: 'Facultatif : débloquer Pro',
            whyItMatters: 'Inutile si 15 messages par jour et deux modèles suffisent. Un achat unique lève ces deux limites et ajoute la saisie vocale, Daily Brief et tous les personas et outils.',
          },
        ],
        note: 'Les tailles de téléchargement exactes et la liste actuelle des modèles peuvent changer entre les mises à jour de l\'App Store — vérifiez les détails actuels dans le catalogue de modèles de l\'application avant de vous engager dans un téléchargement volumineux avec un forfait de données limité.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs : application gratuite, déblocage Pro unique',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet se télécharge gratuitement, avec des limites quotidiennes.** Pro est un achat unique à vie à 9,99 € (9,99 $ aux États-Unis), sans abonnement. Prix de décembre 2026, variable selon la boutique.',
        ],
        columns: ['Ce que vous payez', 'Ce que cela couvre', 'Ce qui n\'est pas inclus'],
        rows: [
          {
            'Ce que vous payez': 'Gratuit',
            'Ce que cela couvre': '15 messages par jour, 2 modèles téléchargés, 3 personas, 3 outils, chat hors ligne après téléchargement',
            'Ce qui n\'est pas inclus': 'Saisie vocale, Daily Brief, place de marché complète et les 39 modèles',
          },
          {
            'Ce que vous payez': '9,99 € (une fois)',
            'Ce que cela couvre': 'Messages et modèles illimités, tous les personas et outils, saisie vocale, Daily Brief, place de marché',
            'Ce qui n\'est pas inclus': 'Aucun coût récurrent : achat unique',
          },
        ],
        note: 'Les prix de l\'App Store peuvent changer sans préavis et varier selon la région. Vérifiez le prix actuel sur la [fiche App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) avant d\'acheter.',
      },
      models: {
        id: 'models',
        title: 'Modèles pris en charge',
        content: [
          '**L\'App Store annonce 39 modèles ouverts, dont Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi et des distillations DeepSeek.** Le site du développeur indique des téléchargements d\'environ 460 Mo à 2,7 Go en quantification Q4_K_M. Le nombre a augmenté : en septembre 2026, le développeur en annonçait 28 à PromptQuorum.',
          'Les modèles tournent avec [llama.cpp](https://github.com/ggml-org/llama.cpp), un moteur d\'inférence open source, et le framework Metal d\'Apple pour l\'accélération GPU. Le site du développeur publie ses propres chiffres de vitesse ; PromptQuorum ne les a pas testés, essayez donc un modèle sur votre iPhone.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise : pourquoi iPhone 12 ou plus récent',
        content: [
          '**Le développeur indique iPhone 12 ou plus récent, et l\'App Store exige iOS 17.0 ou ultérieur.** Selon le développeur, ce seuil vient du fait que l\'inférence est limitée par la mémoire. La fiche couvre aussi iPadOS 17.0, Apple Vision et les Mac M1 ou ultérieurs (non vérifiée pour macOS). L\'interface est en anglais et en français, et l\'application n\'est pas référencée dans l\'App Store de Chine continentale.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et fonctionnement hors ligne',
        content: [
          '**Pocket AI ne demande aucun compte, et le développeur indique que les requêtes, réponses, discussions et enregistrements vocaux sont traités et conservés sur l\'appareil.** Selon la [politique de confidentialité](https://mypocketai.app/privacy), ils ne sont pas envoyés à un serveur d\'IA dans le cloud. Le réseau sert aux téléchargements, aux achats, aux statistiques, aux rapports de plantage et aux retours que vous envoyez.',
          'La saisie vocale de Pro utilise Whisper sur l\'appareil, selon le développeur : la dictée est transcrite localement et non par un serveur.',
        ],
        items: [
          '**Aucun compte requis.** L\'application s\'utilise sans profil ni connexion.',
          '**Hors ligne après téléchargement.** Une fois un modèle téléchargé, le chat fonctionne en mode avion.',
          '**Statistiques activées par défaut.** Des événements sans contenu vont à PostHog et Google Analytics, les plantages à Firebase. Désactivable dans les réglages de confidentialité.',
          '**Étiquette de confidentialité de l\'App Store.** Le développeur déclare achats, identifiants, données d\'usage et diagnostics comme données liées à vous.',
          '**Code source.** Le développeur a indiqué à PromptQuorum un code fermé ; ces affirmations n\'ont donc pas été vérifiées par un audit du code.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'PromptQuorum a demandé à Faisal, développeur de Pocket AI, de décrire son application. Le texte ci-dessous reprend ses propres mots, datant du début septembre 2026, légèrement remis en forme ; ce n\'est pas l\'avis de PromptQuorum. Certains chiffres ont changé : l\'App Store annonce désormais 39 modèles et Pro à 9,99 €, et l\'offre gratuite a des limites quotidiennes.',
          '« Pocket AI existe à cause d\'une petite frustration. Chaque bonne application de modèle local sur iPhone me demandait d\'abord quelque chose : un compte, un abonnement ou un aller-retour serveur. Je n\'en voulais aucun.',
          'L\'application exécute des modèles à poids ouverts directement sur l\'iPhone via llama.cpp avec accélération Metal. Qwen, Gemma, Llama, Mistral, Phi et DeepSeek sont tous dans le catalogue, 28 modèles aujourd\'hui. Il n\'y a ni compte ni serveur. Une fois un modèle téléchargé, l\'application fonctionne en mode avion : dans un avion, dans un tunnel, ou sur un téléphone qui ne s\'est jamais connecté à quoi que ce soit. La saisie vocale utilise Whisper, sur l\'appareil, donc la dictée ne quitte jamais non plus le téléphone.',
          'La tarification suit la même logique. L\'application est gratuite et le déblocage Pro coûte 4,99 $ une seule fois. Pas d\'abonnement. Je préfère vendre une chose que la louer.',
          'Ce qu\'elle n\'est pas : elle n\'est pas open source, et elle n\'est pas faite pour du matériel ancien. Un iPhone 12 ou plus récent est une exigence réelle, parce que l\'inférence des modèles est limitée par la mémoire et qu\'il n\'y a aucun moyen honnête de contourner cela.',
          'C\'est une petite application avec une seule promesse. Votre conversation reste sur votre téléphone. C\'est tout le produit. »',
        ],
        note: '— Faisal, développeur',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs. limites',
        columns: ['Avantage', 'Ce que cela signifie en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Offre gratuite',
            'Ce que cela signifie en usage réel': 'Essayer le chat hors ligne sans payer ni créer de compte.',
            'Limite / réserve': '15 messages par jour, 2 modèles téléchargés, 3 personas et 3 outils.',
          },
          {
            'Avantage': 'Pro en achat unique',
            'Ce que cela signifie en usage réel': 'Payer 9,99 € une fois ; aucun abonnement à résilier.',
            'Limite / réserve': 'Nécessaire pour l\'usage illimité, la voix et Daily Brief.',
          },
          {
            'Avantage': 'Catalogue de modèles large',
            'Ce que cela signifie en usage réel': '39 modèles sans chercher les fichiers soi-même.',
            'Limite / réserve': 'Liste choisie par le développeur ; vitesse et qualité non testées par PromptQuorum.',
          },
          {
            'Avantage': 'Aucun compte, entièrement hors ligne après téléchargement',
            'Ce que cela signifie en usage réel': 'Le chat fonctionne en mode avion sans rien à créer comme compte.',
            'Limite / réserve': 'La confidentialité repose sur le développeur et sa politique, pas sur un audit du code.',
          },
          {
            'Avantage': 'llama.cpp avec accélération Metal',
            'Ce que cela signifie en usage réel': 'Utilise un moteur d\'inférence open source largement adopté plutôt qu\'un moteur propriétaire maison.',
            'Limite / réserve': 'La vitesse réelle dépend du modèle spécifique et du modèle d\'iPhone ; cet avis ne publie pas de chiffres de benchmark indépendants.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI vs. alternatives',
        columns: ['Application', 'Plateformes', 'Prix', 'Flexibilité des modèles', 'Différence clé'],
        rows: [
          {
            'Application': 'Pocket AI - No Internet',
            'Plateformes': 'iPhone, iPad, Vision ; Mac non vérifié',
            'Prix': 'Gratuit avec limites ; Pro 9,99 € une fois',
            'Flexibilité des modèles': '39 modèles selon l\'App Store',
            'Différence clé': 'Limites en gratuit ; statut open source incertain ; sur l\'App Store depuis mars 2026',
          },
          {
            'Application': '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Prix': 'Achat unique à 4,99 $',
            'Flexibilité des modèles': '140+ modèles sélectionnés ; quantification OmniQuant/GPTQ',
            'Différence clé': 'Payante dès le départ, mais avec une bibliothèque bien plus large et trois ans d\'historique sur l\'App Store',
          },
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iPhone, iPad et Android',
            'Prix': 'Gratuit, open source',
            'Flexibilité des modèles': 'N\'importe quel fichier GGUF que l\'utilisateur récupère sur Hugging Face ou ailleurs',
            'Différence clé': 'Gratuite et open source, son code est consultable ; nécessite plus de gestion manuelle des modèles',
          },
          {
            'Application': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            'Plateformes': 'iPhone/iPad/Mac',
            'Prix': 'Gratuit',
            'Flexibilité des modèles': 'Construit sur Apple MLX ; accès au modèle de fondation sur l\'appareil d\'Apple',
            'Différence clé': 'Alternative gratuite construite spécifiquement sur le framework MLX d\'Apple plutôt que llama.cpp',
          },
        ],
        note: 'Les détails de plateforme, de prix et de fonctionnalités des applications tierces changent fréquemment — vérifiez les spécificités actuelles sur la fiche de chaque application avant de décider.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser Pocket AI',
        items: [
          '**Les propriétaires d\'iPhone qui veulent essayer un chat IA hors ligne sans compte.** L\'offre gratuite couvre un usage léger jusqu\'à 15 messages par jour.',
          '**Les lecteurs qui veulent éviter un abonnement.** Pro est un achat unique sans frais récurrents.',
          '**Les utilisateurs qui veulent la saisie vocale sur l\'appareil.** Pro ajoute une dictée Whisper que le développeur dit locale.',
          '**Les lecteurs qui comparent les applications d\'IA locale pour iPhone.** Pocket AI est un point de départ gratuit face à une application payante comme Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser Pocket AI',
        items: [
          '**Les utilisateurs d\'Android, Windows ou Linux.** Pocket AI est une application Apple ; PromptQuorum n\'a trouvé aucune fiche Google Play de ce développeur.',
          '**Les propriétaires d\'un iPhone 11 ou plus ancien.** L\'application nécessite un iPhone 12 ou plus récent, selon le développeur, parce que l\'inférence est limitée par la mémoire.',
          '**Les lecteurs qui ont besoin d\'un historique établi avant de faire confiance à une application.** Pocket AI est plus récente sur l\'App Store que des alternatives comme Private LLM — les lecteurs qui accordent beaucoup de poids au volume d\'avis et à l\'historique devraient en tenir compte.',
          '**Les lecteurs qui veulent auditer eux-mêmes le code source de l\'application.** Pocket AI est à code source fermé, selon le développeur. Une alternative open source comme [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) permet un examen de code indépendant.',
          '**Les équipes ou organisations souhaitant un déploiement partagé et géré de manière centralisée.** Pocket AI est une application grand public mono-utilisateur, mono-appareil, sans console d\'administration ni facturation d\'équipe.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Pocket AI - No Internet est-il gratuit ?',
            a: 'En partie. Le téléchargement est gratuit et sans compte, mais l\'offre gratuite permet 15 messages par jour, deux modèles, trois personas et trois outils.',
          },
          {
            q: 'Quel est le prix de Pocket AI Pro ?',
            a: '9,99 € une seule fois dans l\'App Store français (9,99 $ aux États-Unis), sans abonnement. Prix de décembre 2026.',
          },
          {
            q: 'Que comprend le déblocage Pro ?',
            a: 'Messages quotidiens illimités, les 39 modèles, tous les personas et outils, la saisie vocale sur l\'appareil, Daily Brief et la place de marché complète d\'instructions.',
          },
          {
            q: 'Pocket AI fonctionne-t-il sans Wi-Fi ?',
            a: 'Oui, une fois un modèle téléchargé. Le chat marche alors en mode avion. Une connexion reste nécessaire pour télécharger des modèles ou des voix et pour acheter Pro.',
          },
          {
            q: 'Où Pocket AI stocke-t-il les données ?',
            a: 'Selon le développeur, discussions, requêtes, audio et données Daily Brief restent dans le stockage privé de l\'application. Des statistiques sans contenu et les plantages sont envoyés par défaut et peuvent être désactivés.',
          },
          {
            q: 'Qui est derrière Pocket AI ?',
            a: 'L\'App Store désigne Faisal Ali Siddiqui comme développeur et vendeur.',
          },
          {
            q: 'Quels modèles Pocket AI prend-il en charge ?',
            a: 'L\'App Store en annonce 39, dont Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi et des distillations DeepSeek, exécutés par [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: 'Sur quels appareils fonctionne Pocket AI ?',
            a: 'Le développeur indique iPhone 12 ou plus récent. La fiche exige iOS ou iPadOS 17.0 et couvre aussi Apple Vision et les Mac M1 ou ultérieurs (non vérifiés pour macOS).',
          },
          {
            q: 'Pocket AI - No Internet est-il open source ?',
            a: 'Ce n\'est pas clair. Le développeur a indiqué à PromptQuorum un code fermé, alors que les pages de licences et de conditions de mypocketai.app parlent d\'open source. Nous n\'avons trouvé aucun lien vers un dépôt.',
          },
          {
            q: 'Pocket AI existe-t-il en français ?',
            a: 'Oui : l\'App Store indique l\'anglais et le français comme langues de l\'application. La qualité des réponses en français dépend du modèle ; PromptQuorum ne l\'a pas testée.',
          },
          {
            q: 'Quels avis sur Pocket AI ?',
            a: 'Ils sont rares : pour la version 3.3.6, la boutique américaine affiche 2,8 sur 5 avec cinq notes, et la boutique allemande 5,0 avec une seule. PromptQuorum n\'a pas testé l\'application.',
          },
          {
            q: 'Est-ce l\'enregistreur vocal Pocket AI ?',
            a: 'Non. L\'enregistreur Pocket de [heypocket.com](https://heypocket.com/) est un produit matériel distinct avec traitement dans le cloud. D\'autres applications s\'appellent aussi Pocket AI : vérifiez le nom du développeur avant de télécharger.',
          },
          {
            q: 'Comment Pocket AI se compare-t-il à Private LLM ou PocketPal AI ?',
            a: 'Pocket AI est gratuit avec des limites et un déblocage Pro unique. [Private LLM](/fr/power-local-llm/private-llm-review) est un achat unique à 4,99 $ avec plus de 140 modèles. [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) est gratuit, open source et disponible aussi sur Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Pocket AI - No Internet tient une promesse simple : une application iPhone gratuite qui exécute des modèles à poids ouverts entièrement sur l\'appareil via llama.cpp, sans compte ni aller-retour serveur, distribuée via l\'App Store d\'Apple plutôt qu\'en sideload ou en version bêta.',
          'Le catalogue de 39 modèles ouverts et le chat hors ligne après téléchargement justifient un essai. L\'offre gratuite est limitée à 15 messages par jour : un usage régulier implique de payer Pro, une seule fois.',
          'Deux points appellent à la prudence : la confidentialité repose sur le développeur et sa politique plutôt que sur un audit du code, et les affirmations sur l\'open source se contredisent. L\'application n\'est en outre sur l\'App Store que depuis mars 2026 et compte peu de notes.',
          'Les lecteurs qui veulent une application de chat gratuite, sans abonnement, avec une histoire de confidentialité sur l\'appareil plausible devraient l\'essayer ; les lecteurs qui accordent plus de poids à un historique App Store établi et à un code source auditable de manière indépendante devraient plutôt commencer par [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou prévoir un budget pour [Private LLM](/fr/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pocket AI - No Internet sur l\'App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) : prix, limites, modèles, version et configuration.',
          '[Site officiel de Pocket AI](https://mypocketai.app/) : fonctions, tailles des modèles et conseils d\'appareils.',
          '[Politique de confidentialité de Pocket AI](https://mypocketai.app/privacy) : traitement des données et statistiques.',
          '[Page des licences de Pocket AI](https://mypocketai.app/licenses) : composants et mentions de licence.',
          'Correspondance directe avec Faisal, le développeur, transmise à PromptQuorum avant le 8 septembre 2026 : déclaration du créateur et statut de code fermé.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une alternative payante et plus établie, exclusivement Apple, avec une bibliothèque de modèles bien plus large.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — l\'alternative gratuite et open source avec import manuel de GGUF.',
          '[Meilleures applications LLM locales pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama complet des applications iPhone.',
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une alternative gratuite basée sur Apple MLX.',
          '[Le répertoire complet des logiciels LLM locaux](/fr/directory) — un répertoire plus large d\'outils LLM locaux multiplateformes.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-ja.webp',
    title: 'Pocket AIレビュー:iPhone向けオフラインオンデバイスAIチャット',
    seoTitle: 'Pocket AIレビュー:iPhoneのオフラインAIチャット',
    intro:
      '多くのiPhone向けローカルAIアプリがサイドロードやTestFlightベータ版、自分でビルドするGitHubプロジェクトとしてしか提供されないのに対し、Pocket AIは[Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)を通じて直接配布されています。本レビューでは、アプリの機能、料金、必要なハードウェアについて扱います。',
    metaDescription:
      'Pocket AI - No Internetのレビュー。iPhoneで使うオフラインAIチャット。無料版は1日15件まで、Proは買い切り、39モデル、プライバシーを解説。',
    twitterDescription:
      'Pocket AI - No Internet：llama.cppとMetalでiPhone上で動くオフラインAIチャット。無料版には1日の上限あり、Proは1,500円の買い切りでサブスクなし。',
    audience:
      '無料でオフラインのオンデバイスAIチャットアプリを検討しているiPhoneユーザー向け——料金、Pro解除、対応モデルファミリー、ハードウェア要件、本サイトの他の単体アプリレビューとの比較を扱う。',
    readTime: '8分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internetは、[llama.cpp](https://github.com/ggml-org/llama.cpp)とMetalによる高速化でオープンウェイトのAIモデルを端末上で動かすiPhoneアプリで、アカウントもクラウドのAIサーバーも使いません。** 無料版は1日15件のメッセージと2モデルのダウンロードまで。Proは1,500円の買い切りで、サブスクリプションはありません。App Storeの説明では39モデル（Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi、DeepSeek蒸留版など）です。[Private LLMのレビュー](/ja/power-local-llm/private-llm-review)や[PocketPal AIのレビュー](/ja/power-local-llm/pocketpal-ai-review)もあわせてご覧ください。',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Pocket AI - No Internetはダウンロードする価値がありますか?',
        answer:
          'アカウントなしでiPhoneのオフラインAIチャットを試したいなら、おすすめできます。ただし無料版は1日15件、ダウンロードは2モデルまでです。Proは1,500円の買い切りで上限がなくなります。Androidや監査できるソースコードが必要な方には向きません。PromptQuorumはこのアプリをテストしていません。',
        bullets: [
          'ダウンロードは無料で、アカウントもサインインも不要です。',
          '無料版は1日15件、2モデル、ペルソナ3種、ツール3種までです。',
          'Pro（1,500円・買い切り）でメッセージとモデルが無制限になり、音声入力とDaily Briefが使えます。',
          'モデルをダウンロードすれば機内モードでもチャットできます。',
          '開発者はiPhone 12以降を挙げ、ストアはiOS 17.0以降が必要としています。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Pocket AIを入手する', anchor: 'get-it' },
      { label: 'Pocket AIとは', anchor: 'what-is-pocket-ai' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '料金:無料アプリと1回限りのPro解除', anchor: 'pricing' },
      { label: '対応モデル', anchor: 'models' },
      { label: '必要要件:なぜiPhone 12以降が必要か', anchor: 'requirements' },
      { label: 'プライバシーとオフライン動作', anchor: 'privacy' },
      { label: '開発者から', anchor: 'from-the-maker' },
      { label: 'トレードオフ:メリットと制約', anchor: 'tradeoffs' },
      { label: 'Pocket AI 対 代替アプリ', anchor: 'vs-alternatives' },
      { label: 'Pocket AIを使うべき人', anchor: 'who-should-use' },
      { label: 'Pocket AIを使うべきでない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internetは、Faisal Ali Siddiqui氏によるiPhoneアプリで、llama.cppとMetalでオープンウェイトモデルを端末上で実行します。無料版は1日15件まで、Proは1,500円の買い切りです。',
          },
          {
            type: 'plain-terms',
            text: 'クラウドチャットボットに登録する代わりに、一度だけAIモデルをiPhoneにダウンロードして買い切りで使う無料のチャットアプリと考えてください——モデルは自分のiPhone上で動くため、入力した内容が端末の外に出ることはありません。',
          },
        ],
        items: [
          '価格：[ダウンロード](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)は無料で、1日15件・2モデルまで。Proは1,500円の買い切り（2026年12月時点）。',
          '開発者：App Storeの販売元として記載されているFaisal Ali Siddiqui氏。',
          'エンジン:[llama.cpp](https://github.com/ggml-org/llama.cpp)とMetalアクセラレーションを使用し、完全に端末上で動作。',
          'モデル：App Storeによると39のオープンモデル（Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi、DeepSeek蒸留版など）。',
          'オフライン:モデルをダウンロードすれば機内モードでも動作。チャットにアカウントやサーバー通信は不要。',
          '要件：開発者はiPhone 12以降を挙げ、App StoreはiOS 17.0以降が必要としています。',
          'オープンソースかどうかは不明確です。開発者はPromptQuorumにクローズドと説明しましたが、[ライセンスページ](https://mypocketai.app/licenses)ではオープンソースとしています。',
          '最新版：[Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)のバージョン3.3.6（2026年12月10日公開）。',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Pocket AIを入手する',
        content: [
          '**Pocket AI - No InternetはApple App Storeから直接入手できます**——サイドロード、TestFlightベータ版、ソースからのビルドは一切不要です。',
          'Pocket AIは、複数プラットフォームのローカルAIツールをまとめたPromptQuorumの[ローカルLLMソフトウェア一覧](/ja/directory)にも掲載されています。',
        ],
        columns: ['プラットフォーム', '入手方法'],
        rows: [
          {
            'プラットフォーム': 'iPhone(iOS)',
            '入手方法': '[App StoreのPocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'アプリ自体のダウンロードは無料です。任意のPro解除の料金については下記の料金セクションを参照してください。',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Pocket AIとは',
        content: [
          '**Pocket AI - No Internetは、オープンウェイトの言語モデルをダウンロードし、クラウドのモデルを使わず端末上で直接実行するiPhoneアプリです。** モデルをダウンロードすれば、応答を生成するのにインターネット接続は不要です——推論はllama.cppを通じてローカルで実行され、AppleのMetalグラフィックスフレームワークによって高速化されます。',
          '開発者によれば、他のiPhone向けローカルモデルアプリの多くはチャットを始める前にアカウント、サブスクリプション、サーバー通信のいずれかを要求していたため、Pocket AIはそれらを一切必要としないよう設計されたとのことです。',
          '本レビューは、アプリのアーキテクチャやモデルカタログについての開発者自身の説明、および公開されているApp Storeの掲載情報に依拠しており、独立したコード監査によるものではありません——開発者によればアプリはクローズドソースです(下記のプライバシーの項目を参照)。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**Pocket AIのセットアップはいくつかの手順で完了し、アカウント作成は不要です。** App Storeでのダウンロードから最初のオフライン応答まで、選択したモデルのダウンロード時間を除けば数分程度です。',
        ],
        numberedItems: [
          {
            title: 'アプリをダウンロードする',
            whyItMatters: '[Apple App StoreからPocket AI - No Internetを入手](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)します。アプリ自体は無料で、始めるための購入は不要です。',
          },
          {
            title: 'カタログからモデルを選ぶ',
            whyItMatters: 'アプリ内のカタログからモデルを選びます。無料版でダウンロードしておけるのは2モデルまでです。開発者はiPhone 12・13には軽いモデルを勧めています。',
          },
          {
            title: 'モデルをダウンロードする',
            whyItMatters: 'この手順にはインターネット接続が必要です。ダウンロードサイズは選択したモデルによって異なり、これ以降の手順にはネットワーク接続は不要です。',
          },
          {
            title: '完全オフラインでチャットする',
            whyItMatters: 'モデルをダウンロードしたら、機内モードをオンにしてオフラインであるという主張を自分で確認してください。チャットはllama.cppとMetalアクセラレーションによって完全に端末上で実行されます。',
          },
          {
            title: '任意：Proを解除する',
            whyItMatters: '1日15件・2モデルで足りるなら不要です。買い切りで両方の上限がなくなり、音声入力、Daily Brief、すべてのペルソナとツールが使えます。',
          },
        ],
        note: '正確なダウンロードサイズや現在のモデルリストはApp Storeの更新のたびに変わる可能性があります——データ量に制限のあるプランで大きなダウンロードを行う前に、アプリ自体のモデルカタログで最新情報を確認してください。',
      },
      pricing: {
        id: 'pricing',
        title: '料金:無料アプリと1回限りのPro解除',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internetは無料でダウンロードできますが、1日の上限があります。** Proは1,500円の買い切り（米国では9.99米ドル）で、サブスクリプションはありません。2026年12月時点の価格で、ストアにより異なります。',
        ],
        columns: ['支払う内容', 'カバーされる範囲', '含まれないもの'],
        rows: [
          {
            '支払う内容': '無料',
            'カバーされる範囲': '1日15件、2モデル、ペルソナ3種、ツール3種、ダウンロード後はオフラインでチャット',
            '含まれないもの': '音声入力、Daily Brief、マーケット全体、39モデルすべて',
          },
          {
            '支払う内容': '1,500円（買い切り）',
            'カバーされる範囲': 'メッセージとモデル無制限、全ペルソナとツール、音声入力、Daily Brief、マーケット',
            '含まれないもの': '継続課金はありません（1回の購入です）',
          },
        ],
        note: 'App Storeの価格は予告なく変更される場合があり、地域によって異なる場合があります。購入前に[App Storeの掲載情報](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)で現在の価格を確認してください。',
      },
      models: {
        id: 'models',
        title: '対応モデル',
        content: [
          '**App Storeは39のオープンモデル（Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi、DeepSeek蒸留版など）を挙げています。** 開発者のサイトによると、ダウンロードサイズはQ4_K_M量子化で約460MB～2.7GBです。数は増えており、2026年9月に開発者がPromptQuorumに伝えた数は28でした。',
          'モデルはオープンソースの推論エンジン[llama.cpp](https://github.com/ggml-org/llama.cpp)で動作し、GPU高速化にはAppleのMetalを使います。開発者サイトには独自の速度データがありますが、PromptQuorumは検証していないため、まずご自身のiPhoneでお試しください。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '必要要件:なぜiPhone 12以降が必要か',
        content: [
          '**開発者はiPhone 12以降を挙げ、App StoreはiOS 17.0以降が必要としています。** 開発者によると、この下限は推論がメモリに制約されるためです。ストアの対応にはiPadOS 17.0以降、Apple Vision、M1以降のMac（macOSでの動作は未確認の表示）も含まれます。アプリの表示言語は英語とフランス語で、中国本土のApp Storeには掲載されていません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとオフライン動作',
        content: [
          '**Pocket AIはアカウント不要で、開発者によるとプロンプト、返答、チャット、音声は端末上で処理・保存されます。** [プライバシーポリシー](https://mypocketai.app/privacy)では、クラウドのAIサーバーには送られないとされています。通信はモデルや音声パックの取得、購入、利用状況の分析、クラッシュ報告、送信したフィードバックに使われます。',
          '開発者によるとProの音声入力は端末上のWhisperを使うため、書き起こしはサーバーではなく端末内で行われます。',
        ],
        items: [
          '**アカウント不要。** プロフィール作成やサインインなしで使えます。',
          '**ダウンロード後はオフライン。** モデルがあれば機内モードでもチャットできます。',
          '**分析は初期状態でオン。** 内容を含まないイベントがPostHogとGoogle Analyticsに、クラッシュ報告がFirebaseに送られます。プライバシー設定でオフにできます。',
          '**App Storeのプライバシー表示。** 開発者は購入、識別子、利用状況、診断のデータを、ユーザーに紐づくデータとして申告しています。',
          '**ソースコード。** 開発者はPromptQuorumにクローズドソースと説明したため、これらの記載はコード監査で確認されていません。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者から',
        content: [
          'PromptQuorumは開発者のFaisal氏にアプリの説明を依頼しました。以下は2026年9月初めの開発者自身の言葉を読みやすく整えたもので、PromptQuorumの評価ではありません。その後変わった点があり、App Storeの現在の表記は39モデル、Proは1,500円で、無料版には1日の上限があります。',
          '「Pocket AIが存在するのは、ある小さな不満のためです。iPhone向けの優れたローカルモデルアプリはどれも、最初に何かを求めてきました。アカウント、サブスクリプション、あるいはサーバーとのやり取りです。私はそのいずれも望みませんでした。',
          'このアプリは、llama.cppとMetalアクセラレーションによってオープンウェイトモデルをiPhone上で直接実行します。Qwen、Gemma、Llama、Mistral、Phi、DeepSeekがすべてカタログに含まれており、今日時点で28モデルです。アカウントもサーバーもありません。モデルをダウンロードすれば、アプリは機内モードで動作します——飛行機の中、トンネルの中、あるいは何にもサインインしたことのない端末でも。音声入力にはオンデバイスのWhisperを使っているので、口述筆記も端末の外に出ることはありません。',
          '価格設定も同じ考え方に従っています。アプリは無料で、Pro解除は1回限り4.99ドルです。サブスクリプションはありません。私は物を貸すよりも売る方を選びます。',
          'このアプリでないもの:オープンソースではなく、古いハードウェア向けでもありません。モデルの推論はメモリに制約されるため、それを回避する誠実な方法はなく、iPhone 12以降というのは実際の要件です。',
          'これは一つの約束を持つ小さなアプリです。あなたの会話はあなたの端末にとどまる。それが製品のすべてです」',
        ],
        note: '——Faisal氏、開発者',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットと制約',
        columns: ['メリット', '実際の利用での意味', '制約・注意点'],
        rows: [
          {
            'メリット': '無料版',
            '実際の利用での意味': '費用もアカウントもなしでオフラインチャットを試せます。',
            '制約・注意点': '1日15件、2モデル、ペルソナ3種、ツール3種まで。',
          },
          {
            'メリット': 'Proは買い切り',
            '実際の利用での意味': '1,500円を一度払うだけで、解約の手間がありません。',
            '制約・注意点': '無制限利用、音声入力、Daily Briefには必要です。',
          },
          {
            'メリット': '幅広いモデル',
            '実際の利用での意味': 'ファイルを自分で探さず39モデルを使えます。',
            '制約・注意点': '選定は開発者。速度と品質はPromptQuorum未検証。',
          },
          {
            'メリット': 'アカウント不要、ダウンロード後は完全オフライン',
            '実際の利用での意味': '登録の必要なく、機内モードでもチャットが機能する。',
            '制約・注意点': 'プライバシーの根拠は開発者とポリシーで、コード監査ではありません。',
          },
          {
            'メリット': 'Metalアクセラレーションを備えたllama.cpp',
            '実際の利用での意味': '独自の自社製エンジンではなく、広く採用されているオープンソースの推論エンジンを使用している。',
            '制約・注意点': '実際の速度は特定のモデルとiPhoneの機種に依存する。本レビューは独立したベンチマーク数値を公開していない。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI 対 代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格', 'モデルの柔軟性', '主な違い'],
        rows: [
          {
            'アプリ': 'Pocket AI - No Internet',
            'プラットフォーム': 'iPhone、iPad、Vision。Macは未確認',
            '価格': '無料（上限あり）、Proは1,500円の買い切り',
            'モデルの柔軟性': 'App Storeによると39モデル',
            '主な違い': '無料版に上限。オープンソースか不明確。App Storeでの公開は2026年3月から',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            'プラットフォーム': 'iPhone/iPad/Mac(Appleのみ)',
            '価格': '4.99ドルの1回限り購入',
            'モデルの柔軟性': '140以上の厳選モデル。OmniQuant/GPTQ量子化',
            '主な違い': '最初から有料だが、はるかに大きな厳選ライブラリと3年間のApp Store実績を持つ',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iPhone、iPad、Android',
            '価格': '無料、オープンソース',
            'モデルの柔軟性': 'Hugging Faceなどからユーザーが入手した任意のGGUFファイル',
            '主な違い': '無料かつオープンソースで、コードを確認できる。より手動でのモデル管理が必要',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            'プラットフォーム': 'iPhone/iPad/Mac',
            '価格': '無料',
            'モデルの柔軟性': 'Apple MLX上に構築。Appleのオンデバイス基盤モデルへのアクセス',
            '主な違い': 'llama.cppではなくAppleのMLXフレームワーク上に特化して構築された無料の代替アプリ',
          },
        ],
        note: 'サードパーティアプリのプラットフォーム、価格、機能の詳細は頻繁に変更されます——決定前に各アプリ自体の掲載情報で現在の詳細を確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pocket AIを使うべき人',
        items: [
          '**アカウントなしでオフラインAIチャットを試したいiPhoneユーザー。** 無料版は1日15件までの軽い利用に向きます。',
          '**サブスクリプションを避けたい方。** Proは買い切りで継続課金がありません。',
          '**端末上の音声入力が欲しい方。** ProのWhisper音声入力は、開発者によると端末内で動作します。',
          '**iPhoneのローカルAIアプリを比較中の方。** Private LLMのような有料アプリと並べて試せる無料の選択肢です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pocket AIを使うべきでない人',
        items: [
          '**Android、Windows、Linuxのユーザー。** Pocket AIはApple向けアプリで、PromptQuorumはこの開発者のGoogle Play掲載を確認できませんでした。',
          '**iPhone 11以前を所有するユーザー。** 開発者によれば、推論がメモリに制約されるため、アプリにはiPhone 12以降が必要です。',
          '**アプリを信頼する前に確立された実績を必要とする読者。** Pocket AIはPrivate LLMのような代替アプリよりApp Storeでの歴史が浅いです——レビュー件数や実績を重視する読者はこれを考慮すべきです。',
          '**アプリのソースコードを自分で監査したい読者。** 開発者によればPocket AIはクローズドソースです。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)のようなオープンソースの代替アプリなら独立したコードレビューが可能です。',
          '**共有され一元管理された展開を望むチームや組織。** Pocket AIは管理コンソールやチーム課金機能を持たない、単一ユーザー・単一端末向けの一般消費者向けアプリです。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Pocket AI - No Internetは無料ですか？',
            a: '一部無料です。ダウンロードは無料でアカウントも不要ですが、無料版は1日15件、2モデル、ペルソナ3種、ツール3種までです。',
          },
          {
            q: 'Pocket AI Proはいくらですか？',
            a: '日本のApp Storeでは1,500円の買い切り（米国は9.99米ドル）で、サブスクリプションはありません。2026年12月時点の価格です。',
          },
          {
            q: 'Proには何が含まれますか？',
            a: '1日のメッセージ無制限、39モデルすべて、全ペルソナとツール、端末上の音声入力、Daily Brief、指示テンプレートのマーケット全体です。',
          },
          {
            q: 'Pocket AIはWi-Fiなしで使えますか？',
            a: 'はい。モデルをダウンロードすれば機内モードでもチャットできます。モデルや音声の取得とProの購入には通信が必要です。',
          },
          {
            q: 'Pocket AIはデータをどこに保存しますか？',
            a: '開発者によると、チャット、プロンプト、音声、Daily Briefのデータは端末内のアプリ専用領域に残ります。内容を含まない分析とクラッシュ報告は初期状態で送信され、オフにできます。',
          },
          {
            q: 'Pocket AIの開発者は誰ですか？',
            a: 'App Storeには開発元・販売元としてFaisal Ali Siddiqui氏が記載されています。',
          },
          {
            q: 'Pocket AIはどのモデルに対応していますか？',
            a: 'App Storeは39モデル（Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi、DeepSeek蒸留版など）を挙げており、[llama.cpp](https://github.com/ggml-org/llama.cpp)で実行します。',
          },
          {
            q: 'どの端末で使えますか？',
            a: '開発者はiPhone 12以降を挙げています。ストアはiOS・iPadOS 17.0以降が必要で、Apple VisionやM1以降のMac（macOSは未確認）も対象です。',
          },
          {
            q: 'Pocket AI - No Internetはオープンソースですか？',
            a: 'はっきりしません。開発者はPromptQuorumにクローズドソースと説明しましたが、mypocketai.appのライセンスと利用規約はオープンソースとしています。アプリのリポジトリへのリンクは確認できませんでした。',
          },
          {
            q: 'Pocket AIは日本語に対応していますか？',
            a: 'App Storeのアプリ対応言語は英語とフランス語です。モデルが日本語でうまく答えるかはモデル次第で、PromptQuorumは検証していません。',
          },
          {
            q: 'Pocket AIの評判はどうですか？',
            a: '情報はまだ少なく、バージョン3.3.6の時点で米国ストアは5件の評価で2.8（5点満点）、ドイツは1件で5.0です。PromptQuorumはテストしていません。',
          },
          {
            q: 'ボイスレコーダーのPocket AIとは違いますか？',
            a: '違います。[heypocket.com](https://heypocket.com/)のPocketレコーダーはクラウドで処理する別のハードウェア製品です。同名の別アプリもあるため、開発者名を確認してください。',
          },
          {
            q: 'Private LLMやPocketPal AIと比べるとどうですか？',
            a: 'Pocket AIは上限付きの無料版と買い切りのProです。[Private LLM](/ja/power-local-llm/private-llm-review)は4.99米ドルの買い切りで140以上のモデル、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)は無料のオープンソースでAndroidにも対応します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          'Pocket AI - No Internetは、シンプルな約束を果たしています。アカウントもサーバー通信もなく、llama.cpp経由でオープンウェイトモデルを完全に端末上で実行する無料のiPhoneアプリであり、サイドロードやベータ版ではなくApple App Storeを通じて配布されています。',
          '39のオープンモデルと、ダウンロード後のオフラインチャットは試す理由になります。無料版は1日15件までなので、日常的に使うならProの買い切り費用を見込んでください。',
          '注意点は2つです。プライバシーの根拠はコード監査ではなく開発者とポリシーであること、オープンソースに関する説明が食い違っていることです。また、App Storeでの公開は2026年3月からで、評価はまだ少数です。',
          'オンデバイスのもっともらしいプライバシーの仕組みを備えた、無料でサブスクリプションのないチャットアプリを求める読者は試してみるべきです。確立されたApp Store実績と独立して監査可能なソースコードをより重視する読者は、代わりに[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)から始めるか、[Private LLM](/ja/power-local-llm/private-llm-review)の予算を検討すべきです。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのPocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)：価格、上限、モデル、バージョン、要件。',
          '[Pocket AI公式サイト](https://mypocketai.app/)：機能、モデルサイズ、端末の目安。',
          '[Pocket AIプライバシーポリシー](https://mypocketai.app/privacy)：データの扱いと分析。',
          '[Pocket AIライセンスページ](https://mypocketai.app/licenses)：構成要素とライセンス表記。',
          '開発者Faisal氏との直接のやり取り（2026年9月8日以前にPromptQuorumへ提供）：開発者コメントとクローズドソースの説明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — はるかに大規模なモデルライブラリを持つ、有料でより確立されたApple専用の代替アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 手動でGGUFをインポートする無料のオープンソース代替アプリ。',
          '[2026年版 iPhone向けベストローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhoneアプリの完全な比較一覧。',
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — Apple MLXベースの無料の代替アプリ。',
          '[完全なローカルLLMソフトウェアディレクトリ](/ja/directory) — プラットフォームを横断するローカルLLMツールのより広範なディレクトリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-zh.webp',
    title: 'Pocket AI评测:适用于iPhone的离线设备端AI聊天应用',
    seoTitle: 'Pocket AI评测:iPhone离线AI聊天应用',
    intro:
      '与许多仅以旁加载、TestFlight测试版或自行编译GitHub项目形式提供的iPhone本地AI应用不同,Pocket AI直接通过[苹果App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)分发。本评测将介绍该应用的功能、价格以及硬件要求。',
    metaDescription:
      'Pocket AI - No Internet评测：iPhone离线AI聊天。免费版每天15条消息，Pro一次性买断，39个模型，附价格、设备要求与隐私说明。',
    twitterDescription:
      'Pocket AI - No Internet：通过llama.cpp和Metal在iPhone上离线运行AI聊天。免费版有每日上限，Pro一次买断9.99美元，无订阅。',
    audience:
      '正在考虑使用免费、离线、设备端AI聊天应用的iPhone用户——涵盖价格、Pro解锁、支持的模型系列、硬件要求,以及与本站其他单一应用评测的对比。',
    readTime: '8分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai 评价',
      'pocket ai 价格',
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet是一款iPhone应用，通过[llama.cpp](https://github.com/ggml-org/llama.cpp)和Metal加速在设备上运行开放权重AI模型，无需账户，也不使用云端AI服务器。** 免费版每天15条消息、可下载2个模型；Pro为美区一次性购买9.99美元，无订阅。App Store列出39个模型，包括Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi和DeepSeek蒸馏版。可对比[Private LLM评测](/zh/power-local-llm/private-llm-review)和[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review)。',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Pocket AI - No Internet值得下载吗?',
        answer:
          '如果想在iPhone上不注册账户体验离线AI聊天，值得试用。但免费版有限制：每天15条消息、下载2个模型。Pro一次性9.99美元，解除限制。需要Android或可审计源代码的用户不适合。PromptQuorum未测试过该应用。',
        bullets: [
          '免费下载，无需账户或登录。',
          '免费版：每天15条消息、2个模型、3个角色、3个工具。',
          'Pro：一次性9.99美元，消息和模型不限量，含语音输入和Daily Brief。',
          '下载模型后可在飞行模式下聊天。',
          '开发者称需iPhone 12或更新机型；商店要求iOS 17.0以上。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '获取Pocket AI', anchor: 'get-it' },
      { label: 'Pocket AI是什么', anchor: 'what-is-pocket-ai' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '价格:免费应用与一次性Pro解锁', anchor: 'pricing' },
      { label: '支持的模型', anchor: 'models' },
      { label: '硬件要求:为何需要iPhone 12或更新机型', anchor: 'requirements' },
      { label: '隐私与离线运行', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '权衡:优点与局限', anchor: 'tradeoffs' },
      { label: 'Pocket AI与其他替代方案对比', anchor: 'vs-alternatives' },
      { label: '谁适合使用Pocket AI', anchor: 'who-should-use' },
      { label: '谁不适合使用Pocket AI', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '总结', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internet是Faisal Ali Siddiqui开发的iPhone应用，用llama.cpp和Metal在设备上运行开放权重模型；免费版每天15条消息，Pro一次性9.99美元。',
          },
          {
            type: 'plain-terms',
            text: '可以把它想象成一款免费的聊天应用,只需一次性将AI模型下载到您的iPhone上,之后即可在飞行模式下使用——无需账户、无需服务器,也无需联网即可真正进行聊天。',
          },
        ],
        items: [
          '价格：免费[下载](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)，每天15条消息、2个模型；Pro一次性9.99美元（美区，2026年12月；台湾区NT$320）。',
          '开发者：Faisal Ali Siddiqui（App Store所列销售方）。',
          '引擎:[llama.cpp](https://github.com/ggml-org/llama.cpp)配合Metal加速,完全在设备端运行。',
          '模型：App Store称有39个开放模型，包括Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi和DeepSeek蒸馏版。',
          '离线:模型下载完成后可在飞行模式下运行;聊天无需账户或与服务器通信。',
          '要求：开发者称需iPhone 12或更新机型；App Store要求iOS 17.0以上。',
          '是否开源尚不明确：开发者告诉PromptQuorum是闭源，但其[许可页面](https://mypocketai.app/licenses)称为开源。',
          '最新版本：[Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)上的3.3.6，2026年12月10日发布。',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: '获取Pocket AI',
        content: [
          '**Pocket AI - No Internet可直接从苹果App Store获取**——无需旁加载、TestFlight测试版,也无需自行从源代码编译。',
          'Pocket AI也收录于PromptQuorum的[本地LLM软件目录](/zh/directory)，该目录汇总多个平台的本地AI工具。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'iPhone(iOS)',
            '获取方式': '[App Store上的Pocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: '应用本身可免费下载;可选Pro解锁的费用详见下方价格部分。',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Pocket AI是什么',
        content: [
          '**Pocket AI - No Internet是一款iPhone应用,可下载开放权重语言模型并直接在设备上运行,回答不经云端模型。** 模型下载完成后,应用无需联网即可生成回复——推理通过llama.cpp在本地运行,并由苹果的Metal图形框架提供加速。',
          '据开发者介绍,其开发动机是:其他iPhone本地模型应用通常在让用户聊天之前要求提供账户、订阅或与服务器通信——Pocket AI的设计理念是不需要这些条件中的任何一个。',
          '本评测依据开发者对应用架构和模型库的自述,以及公开的App Store页面信息,而非独立的代码审计——据开发者介绍,该应用为闭源(见下方隐私部分)。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**设置Pocket AI只需几个步骤,无需创建账户。** 从App Store下载到获得第一条离线回复的整个过程,通常只需几分钟,再加上所选模型的下载时间。',
        ],
        numberedItems: [
          {
            title: '下载应用',
            whyItMatters: '从[苹果App Store获取Pocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)。应用本身免费——开始使用无需任何购买。',
          },
          {
            title: '从模型库中选择模型',
            whyItMatters: '在应用内模型库中选择模型。免费版可保留2个已下载模型；开发者建议iPhone 12和13使用较轻量的模型。',
          },
          {
            title: '下载模型',
            whyItMatters: '此步骤需要联网。下载大小取决于所选模型;此步骤之后的所有步骤均无需联网。',
          },
          {
            title: '完全离线聊天',
            whyItMatters: '模型下载完成后,打开飞行模式即可亲自验证离线使用的说法。聊天完全通过llama.cpp配合Metal加速在设备上运行。',
          },
          {
            title: '可选：解锁Pro',
            whyItMatters: '如果每天15条消息和2个模型够用，可跳过。一次性购买解除这两项限制，并增加语音输入、Daily Brief以及全部角色和工具。',
          },
        ],
        note: '确切的下载大小和当前模型列表可能会在App Store更新之间发生变化——在流量有限的套餐下进行大型下载前,请在应用自身的模型库中确认最新信息。',
      },
      pricing: {
        id: 'pricing',
        title: '价格:免费应用与一次性Pro解锁',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet可免费下载，但有每日上限。** Pro是一次性终身购买，美区9.99美元（台湾区NT$320），无订阅。价格为2026年12月数据，各地区商店可能不同。',
        ],
        columns: ['您支付的费用', '涵盖的内容', '不包含的内容'],
        rows: [
          {
            '您支付的费用': '免费',
            '涵盖的内容': '每天15条消息、2个模型、3个角色、3个工具，下载后离线聊天',
            '不包含的内容': '语音输入、Daily Brief、完整市场和全部39个模型',
          },
          {
            '您支付的费用': '9.99美元（一次性）',
            '涵盖的内容': '消息和模型不限量，全部角色和工具、语音输入、Daily Brief、市场',
            '不包含的内容': '无任何持续费用，仅一次购买',
          },
        ],
        note: 'App Store价格可能会在不另行通知的情况下变化,且因地区而异。购买前请在[App Store页面](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)确认当前价格。',
      },
      models: {
        id: 'models',
        title: '支持的模型',
        content: [
          '**App Store列出39个开放模型，包括Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi和DeepSeek蒸馏版。** 开发者网站称采用Q4_K_M量化，下载大小约460 MB至2.7 GB。数量有所增加：2026年9月开发者向PromptQuorum给出的数字是28。',
          '模型通过开源推理引擎[llama.cpp](https://github.com/ggml-org/llama.cpp)运行，并借助苹果Metal进行GPU加速。开发者网站公布了自测速度数据，PromptQuorum未验证，请先在自己的iPhone上试用。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '硬件要求:为何需要iPhone 12或更新机型',
        content: [
          '**开发者称需iPhone 12或更新机型，App Store要求iOS 17.0以上。** 开发者表示，设此下限是因为推理受内存限制。商店还列出iPadOS 17.0以上、Apple Vision和M1及以上芯片的Mac（标注未针对macOS验证）。应用界面语言为英语和法语，中国大陆区App Store未上架。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与离线运行',
        content: [
          '**Pocket AI无需账户，开发者称提示词、回复、聊天记录和语音均在设备上处理和保存。** 根据[隐私政策](https://mypocketai.app/privacy)，这些内容不会发送到云端AI服务器。网络用于下载模型和语音包、购买、使用分析、崩溃报告以及你主动发送的反馈。',
          '开发者称Pro的语音输入使用设备端Whisper，因此转写在本地完成，而非经由转写服务器。',
        ],
        items: [
          '**无需账户。** 无需创建个人资料或登录即可使用。',
          '**下载后离线。** 模型下载后，飞行模式下也能聊天。',
          '**分析默认开启。** 不含内容的使用事件发送给PostHog和Google Analytics，崩溃报告发送给Firebase，可在隐私设置中关闭。',
          '**App Store隐私标签。** 开发者将购买记录、标识符、使用数据和诊断数据列为与你关联的数据。',
          '**源代码。** 开发者告诉PromptQuorum该应用闭源，因此上述说法未经代码审计验证。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'PromptQuorum请开发者Faisal介绍这款应用。以下是他在2026年9月初的原话，仅做排版整理，并非PromptQuorum的评价。部分数字已变化：App Store现列出39个模型、Pro售价9.99美元，免费版设有每日上限。',
          '"Pocket AI的诞生源于一个小小的不满。iPhone上每一款优秀的本地模型应用,都会先向我索取点什么:账户、订阅,或是与服务器的往返通信。我一个都不想要。',
          '这款应用通过llama.cpp配合Metal加速,直接在iPhone上运行开放权重模型。Qwen、Gemma、Llama、Mistral、Phi和DeepSeek都在模型库中,如今共有28个模型。没有账户,也没有服务器。模型下载完成后,应用可在飞行模式下使用:无论是在飞机上、隧道里,还是在一台从未登录过任何账户的手机上。语音输入使用设备端的Whisper,因此听写内容同样不会离开手机。',
          '定价遵循同样的理念。应用免费,Pro解锁一次性收费4.99美元。没有订阅。我宁愿卖出一件东西,也不愿出租它。',
          '它不是什么:它不是开源的,也不适用于旧硬件。iPhone 12或更新机型是真实的要求,因为模型推理受内存限制,而这一点没有诚实的绕过方法。',
          '这是一款只承诺一件事的小应用。您的对话留在您的手机上。这就是产品的全部。"',
        ],
        note: '——Faisal,开发者',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡:优点与局限',
        columns: ['优点', '实际使用中的意义', '局限/注意事项'],
        rows: [
          {
            '优点': '免费版',
            '实际使用中的意义': '不花钱、不注册即可试用离线聊天。',
            '局限/注意事项': '每天15条消息、2个模型、3个角色和3个工具。',
          },
          {
            '优点': 'Pro一次买断',
            '实际使用中的意义': '一次支付9.99美元，没有订阅需要取消。',
            '局限/注意事项': '不限量使用、语音和Daily Brief需购买。',
          },
          {
            '优点': '模型库较广',
            '实际使用中的意义': '39个模型，无需自己找文件。',
            '局限/注意事项': '清单由开发者选定；速度和质量PromptQuorum未测试。',
          },
          {
            '优点': '无需账户,下载后完全离线',
            '实际使用中的意义': '无需注册任何内容,聊天即可在飞行模式下运行。',
            '局限/注意事项': '隐私说法依据开发者及其政策，而非代码审计。',
          },
          {
            '优点': '配备Metal加速的llama.cpp',
            '实际使用中的意义': '使用广泛采用的开源推理引擎,而非专有的自研引擎。',
            '局限/注意事项': '实际速度取决于具体模型和iPhone机型;本评测未公布独立的基准测试数据。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI与其他替代方案对比',
        columns: ['应用', '平台', '价格', '模型灵活性', '主要区别'],
        rows: [
          {
            '应用': 'Pocket AI - No Internet',
            '平台': 'iPhone、iPad、Vision；Mac未验证',
            '价格': '免费有上限；Pro一次9.99美元',
            '模型灵活性': 'App Store称39个模型',
            '主要区别': '免费版有限制；是否开源不明；2026年3月起上架App Store',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone/iPad/Mac(仅限苹果设备)',
            '价格': '4.99美元一次性购买',
            '模型灵活性': '140多个精选模型;OmniQuant/GPTQ量化',
            '主要区别': '从一开始就收费,但拥有更大的精选库和三年App Store历史',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、iPad和Android',
            '价格': '免费,开源',
            '模型灵活性': '用户从Hugging Face等渠道获取的任意GGUF文件',
            '主要区别': '免费且开源,代码可查看;需要更多手动模型管理',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone/iPad/Mac',
            '价格': '免费',
            '模型灵活性': '基于Apple MLX构建;可访问苹果的设备端基础模型',
            '主要区别': '专门基于苹果MLX框架(而非llama.cpp)构建的免费替代方案',
          },
        ],
        note: '第三方应用的平台、价格和功能细节经常变化——决定前请在各应用自身的页面上核实当前信息。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用Pocket AI',
        items: [
          '**想不注册账户体验离线AI聊天的iPhone用户。** 免费版适合每天不超过15条的轻度使用。',
          '**希望避开订阅的读者。** Pro为一次性购买，无持续扣费。',
          '**需要设备端语音输入的用户。** Pro提供基于Whisper的听写，开发者称在本地运行。',
          '**正在比较iPhone本地AI应用的读者。** 相对Private LLM这类付费应用，Pocket AI是一个免费的起点。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不适合使用Pocket AI',
        items: [
          '**Android、Windows或Linux用户。** Pocket AI是苹果平台应用；PromptQuorum未找到该开发者的Google Play页面。',
          '**拥有iPhone 11或更旧机型的用户。** 据开发者介绍,由于推理受内存限制,该应用需要iPhone 12或更新机型。',
          '**在信任一款应用之前需要看到成熟记录的读者。** Pocket AI在App Store上的历史比Private LLM等替代方案更短——非常看重评论数量和历史记录的读者应考虑这一点。',
          '**希望自行审计应用源代码的读者。** 据开发者介绍,Pocket AI为闭源。像[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)这样的开源替代方案允许独立代码审查。',
          '**希望共享和集中管理部署的团队或组织。** Pocket AI是一款面向单一用户、单一设备的消费级应用,没有管理控制台或团队计费功能。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Pocket AI - No Internet免费吗？',
            a: '部分免费。下载免费且无需账户，但免费版每天限15条消息、2个模型、3个角色和3个工具。',
          },
          {
            q: 'Pocket AI Pro价格是多少？',
            a: '美区App Store一次性9.99美元（台湾区NT$320），无订阅。价格为2026年12月数据。',
          },
          {
            q: 'Pro解锁包含什么？',
            a: '每日消息不限量、全部39个模型、所有角色和工具、设备端语音输入、Daily Brief以及完整的指令市场。',
          },
          {
            q: 'Pocket AI没有Wi-Fi能用吗？',
            a: '可以，前提是已下载模型。之后在飞行模式下也能聊天。下载模型或语音、购买Pro时需要联网。',
          },
          {
            q: 'Pocket AI把数据存在哪里？',
            a: '开发者称聊天、提示词、语音和Daily Brief数据保存在设备上的应用私有存储中。不含内容的分析和崩溃报告默认发送，可关闭。',
          },
          {
            q: 'Pocket AI是谁开发的？',
            a: 'App Store所列的开发者和销售方是Faisal Ali Siddiqui。',
          },
          {
            q: 'Pocket AI支持哪些模型？',
            a: 'App Store列出39个，包括Qwen、Llama、Gemma、SmolLM、Ministral、Granite、Phi和DeepSeek蒸馏版，通过[llama.cpp](https://github.com/ggml-org/llama.cpp)运行。',
          },
          {
            q: 'Pocket AI支持哪些设备？',
            a: '开发者称需iPhone 12或更新机型。商店要求iOS或iPadOS 17.0以上，也列出Apple Vision和M1及以上的Mac（macOS未验证）。',
          },
          {
            q: 'Pocket AI - No Internet开源吗？',
            a: '不明确。开发者告诉PromptQuorum是闭源，而mypocketai.app的许可和条款页面称其开源。我们未找到应用的代码仓库链接。',
          },
          {
            q: 'Pocket AI支持中文吗？',
            a: 'App Store列出的应用语言是英语和法语。模型用中文回答的质量取决于模型，PromptQuorum未测试。',
          },
          {
            q: 'Pocket AI评价如何？',
            a: '样本很少：版本3.3.6时，美区商店5个评分，平均2.8（满分5）；德区1个评分，5.0。PromptQuorum未测试过该应用。',
          },
          {
            q: '这是Pocket AI录音设备吗？',
            a: '不是。[heypocket.com](https://heypocket.com/)的Pocket录音器是另一款使用云端处理的硬件产品。也有其他应用叫Pocket AI，下载前请核对开发者名称。',
          },
          {
            q: 'Pocket AI与Private LLM、PocketPal AI相比如何？',
            a: 'Pocket AI是有限制的免费版加一次性Pro。[Private LLM](/zh/power-local-llm/private-llm-review)为4.99美元买断，模型超过140个。[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)免费开源，也支持Android。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '总结',
        content: [
          'Pocket AI - No Internet兑现了一个简单的承诺:一款免费iPhone应用,通过llama.cpp完全在设备端运行开放权重模型,无需账户,不与服务器通信,通过苹果App Store分发,而非旁加载或测试版。',
          '39个开放模型和下载后的离线聊天是值得尝试的理由。免费版每天限15条消息，经常使用的话应计入Pro的一次性费用。',
          '有两点需要谨慎：隐私说法依据开发者及其政策而非代码审计；关于是否开源的说法互相矛盾。此外，应用2026年3月才在App Store上架，评分很少。',
          '希望获得免费、无订阅、具有合理设备端隐私保障的聊天应用的读者可以一试;更看重成熟的App Store记录和可独立审计源代码的读者,则应改为从[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)入手,或为[Private LLM](/zh/power-local-llm/private-llm-review)预留预算。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store上的Pocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)：价格、限制、模型、版本和要求。',
          '[Pocket AI官方网站](https://mypocketai.app/)：功能、模型大小和设备建议。',
          '[Pocket AI隐私政策](https://mypocketai.app/privacy)：数据处理和分析。',
          '[Pocket AI许可页面](https://mypocketai.app/licenses)：组件和许可说明。',
          '与开发者Faisal的直接往来（2026年9月8日前提供给PromptQuorum）：开发者自述及闭源说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private LLM评测](/zh/power-local-llm/private-llm-review) — 一款付费、更成熟的纯苹果替代方案,拥有更大的模型库。',
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 免费开源的替代方案,需要手动导入GGUF。',
          '[2026年iPhone最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 完整的iPhone应用汇总。',
          '[Locally AI评测](/zh/power-local-llm/locally-ai-review) — 基于Apple MLX的免费替代方案。',
          '[完整的本地LLM软件目录](/zh/directory) — 跨平台本地LLM工具的更广泛目录。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-es.webp',
    title: 'Reseña de Pocket AI: chat de IA offline en el dispositivo para iPhone',
    seoTitle: 'Reseña Pocket AI: chat de IA offline en iPhone',
    intro:
      'A diferencia de muchas apps de IA local para iPhone que solo se distribuyen como sideload, beta de TestFlight o proyecto de GitHub para compilar uno mismo, Pocket AI se distribuye directamente a través de la [App Store de Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). Esta reseña cubre qué hace la app, cuánto cuesta y qué hardware necesita.',
    metaDescription:
      'Pocket AI: opiniones y análisis. Chat de IA sin conexión en iPhone, gratis con 15 mensajes al día, Pro de pago único, 39 modelos y privacidad.',
    twitterDescription:
      'Pocket AI - No Internet: chat de IA sin conexión en iPhone con llama.cpp y Metal. Plan gratis con límite diario y Pro de 9,99 US$ una vez, sin suscripción.',
    audience:
      'Usuarios de iPhone que evalúan una app de chat de IA local, gratuita y offline — cubre precios, el desbloqueo Pro, familias de modelos compatibles, requisitos de hardware y comparación con otras reseñas de apps individuales en este sitio.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet es una app para iPhone que ejecuta modelos de IA de pesos abiertos en el dispositivo mediante [llama.cpp](https://github.com/ggml-org/llama.cpp) con aceleración Metal, sin cuenta ni servidor de IA en la nube.** El plan gratuito permite 15 mensajes al día y dos modelos descargados; Pro es un pago único de 9,99 US$ en la tienda de EE. UU., sin suscripción. La App Store menciona 39 modelos, entre ellos Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi y destilados de DeepSeek. Compárala con el [análisis de Private LLM](/es/power-local-llm/private-llm-review) o el de [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena descargar Pocket AI - No Internet?',
        answer:
          'Sí, si quieres probar un chat de IA sin conexión en iPhone sin crear una cuenta. El plan gratuito tiene límites: 15 mensajes al día y dos modelos descargados. Pro cuesta 9,99 US$ una vez y los elimina. No te conviene si necesitas Android o código auditable; PromptQuorum no ha probado la app.',
        bullets: [
          'Descarga gratuita; sin cuenta ni inicio de sesión.',
          'Plan gratuito: 15 mensajes al día, 2 modelos, 3 personas y 3 herramientas.',
          'Pro: 9,99 US$ una vez para mensajes y modelos ilimitados, voz y Daily Brief.',
          'El chat funciona en modo avión con un modelo descargado.',
          'El desarrollador indica iPhone 12 o posterior; la ficha exige iOS 17.0.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Cómo conseguir Pocket AI', anchor: 'get-it' },
      { label: 'Qué es Pocket AI', anchor: 'what-is-pocket-ai' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Precios: app gratuita, desbloqueo Pro único', anchor: 'pricing' },
      { label: 'Modelos compatibles', anchor: 'models' },
      { label: 'Requisitos: por qué se necesita iPhone 12 o más reciente', anchor: 'requirements' },
      { label: 'Privacidad y funcionamiento offline', anchor: 'privacy' },
      { label: 'La voz del creador', anchor: 'from-the-maker' },
      { label: 'Compensaciones: ventajas frente a limitaciones', anchor: 'tradeoffs' },
      { label: 'Pocket AI frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar Pocket AI', anchor: 'who-should-use' },
      { label: 'Quién no debería usar Pocket AI', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internet es una app para iPhone de Faisal Ali Siddiqui que ejecuta modelos de pesos abiertos en el dispositivo con llama.cpp y Metal, con un plan gratuito de 15 mensajes al día y un desbloqueo Pro único de 9,99 US$.',
          },
          {
            type: 'plain-terms',
            text: 'Piense en ella como una app de chat gratuita que descarga un modelo de IA una vez en su iPhone, de modo que después funciona en modo avión, sin cuenta, sin servidor y sin necesidad de conexión a internet para chatear de verdad.',
          },
        ],
        items: [
          'Precio: [descarga](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) gratuita con 15 mensajes al día y 2 modelos; Pro por 9,99 US$ una vez (tienda de EE. UU., diciembre de 2026).',
          'Desarrollador: Faisal Ali Siddiqui, el vendedor que figura en la App Store.',
          'Motor: [llama.cpp](https://github.com/ggml-org/llama.cpp) con aceleración Metal, ejecutado completamente en el dispositivo.',
          'Modelos: 39 modelos abiertos según la App Store, entre ellos Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi y destilados de DeepSeek.',
          'Offline: funciona en modo avión una vez descargado un modelo; sin cuenta ni comunicación con servidor para chatear.',
          'Requisito: el desarrollador indica iPhone 12 o posterior; la App Store exige iOS 17.0 o superior.',
          'Código abierto: no está claro. El desarrollador dijo a PromptQuorum que es cerrado; su [página de licencias](https://mypocketai.app/licenses) lo llama de código abierto.',
          'Última versión: 3.3.6 en la [App Store de Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), publicada el 10 de diciembre de 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Cómo conseguir Pocket AI',
        content: [
          '**Pocket AI - No Internet está disponible directamente en la App Store de Apple** — no requiere sideloading, ni beta de TestFlight, ni compilarla desde el código fuente.',
          'Pocket AI figura además en el [directorio de software LLM local](/es/directory) de PromptQuorum, que recoge herramientas de IA local de varias plataformas.',
        ],
        columns: ['Plataforma', 'Cómo conseguirla'],
        rows: [
          {
            'Plataforma': 'iPhone (iOS)',
            'Cómo conseguirla': '[Pocket AI - No Internet en la App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'La app en sí es gratuita para descargar; vea la sección de Precios más abajo para conocer el costo del desbloqueo Pro opcional.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Qué es Pocket AI',
        content: [
          '**Pocket AI - No Internet es una app para iPhone que descarga modelos de lenguaje de pesos abiertos y los ejecuta directamente en el dispositivo, sin un modelo en la nube que responda.** Una vez descargado un modelo, la app no necesita conexión a internet para generar una respuesta — la inferencia se ejecuta localmente mediante llama.cpp, acelerado por el framework gráfico Metal de Apple.',
          'Según el desarrollador, la motivación fue que otras apps de modelos locales para iPhone normalmente pedían una cuenta, una suscripción o comunicación con un servidor antes de permitir chatear — Pocket AI está diseñada para no necesitar nada de eso.',
          'Esta reseña se basa en la propia descripción del desarrollador sobre la arquitectura y el catálogo de modelos de la app, y en la ficha pública de la App Store, no en una auditoría de código independiente — según el desarrollador, la app es de código cerrado (vea la sección de Privacidad más abajo).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Configurar Pocket AI toma unos pocos pasos y no requiere crear una cuenta.** Todo el proceso, desde la descarga en la App Store hasta la primera respuesta offline, suele tardar unos minutos más el tiempo que tarde en descargarse el modelo elegido.',
        ],
        numberedItems: [
          {
            title: 'Descargar la app',
            whyItMatters: 'Obtenga [Pocket AI - No Internet en la App Store de Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). La app en sí es gratuita — no se requiere ninguna compra para empezar.',
          },
          {
            title: 'Elegir un modelo del catálogo',
            whyItMatters: 'Elige un modelo del catálogo de la app. El plan gratuito mantiene dos modelos descargados; para iPhone 12 y 13 el desarrollador aconseja modelos ligeros.',
          },
          {
            title: 'Descargar el modelo',
            whyItMatters: 'Este paso requiere conexión a internet. El tamaño de la descarga depende del modelo elegido; ningún paso posterior necesita conexión de red.',
          },
          {
            title: 'Chatear completamente offline',
            whyItMatters: 'Una vez descargado el modelo, active el modo avión para verificar usted mismo la afirmación de funcionamiento offline. El chat se ejecuta mediante llama.cpp con aceleración Metal, completamente en el dispositivo.',
          },
          {
            title: 'Opcional: desbloquear Pro',
            whyItMatters: 'Sáltalo si te bastan 15 mensajes al día y dos modelos. Un pago único elimina ambos límites y añade voz, Daily Brief y todas las personas y herramientas.',
          },
        ],
        note: 'Los tamaños de descarga exactos y la lista de modelos actual pueden cambiar entre actualizaciones de la App Store — confirme los detalles actuales en el catálogo de modelos propio de la app antes de comprometerse a una descarga grande con un plan de datos limitado.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios: app gratuita, desbloqueo Pro único',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet se descarga gratis, con límites diarios.** Pro es un pago único de por vida de 9,99 US$ en la App Store de EE. UU., sin suscripción. Precio de diciembre de 2026; en tu país puede ser distinto.',
        ],
        columns: ['Lo que paga', 'Lo que cubre', 'Lo que no incluye'],
        rows: [
          {
            'Lo que paga': 'Gratis',
            'Lo que cubre': '15 mensajes al día, 2 modelos descargados, 3 personas, 3 herramientas y chat sin conexión',
            'Lo que no incluye': 'Voz, Daily Brief, el mercado completo y los 39 modelos',
          },
          {
            'Lo que paga': '9,99 US$ (una vez)',
            'Lo que cubre': 'Mensajes y modelos ilimitados, todas las personas y herramientas, voz, Daily Brief y mercado',
            'Lo que no incluye': 'Ningún coste recurrente: es un pago único',
          },
        ],
        note: 'Los precios de la App Store pueden cambiar sin previo aviso y variar según la región. Confirme el precio actual en la [ficha de la App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) antes de comprar.',
      },
      models: {
        id: 'models',
        title: 'Modelos compatibles',
        content: [
          '**La App Store menciona 39 modelos abiertos, entre ellos Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi y destilados de DeepSeek.** La web del desarrollador indica descargas de unos 460 MB a 2,7 GB con cuantización Q4_K_M. La cifra ha crecido: en septiembre de 2026 el desarrollador dijo 28 a PromptQuorum.',
          'Los modelos se ejecutan con [llama.cpp](https://github.com/ggml-org/llama.cpp), un motor de inferencia de código abierto, y Metal de Apple para la aceleración por GPU. La web del desarrollador publica sus propias cifras de velocidad; PromptQuorum no las ha probado, así que prueba un modelo en tu iPhone.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos: por qué se necesita iPhone 12 o más reciente',
        content: [
          '**El desarrollador indica iPhone 12 o posterior, y la App Store exige iOS 17.0 o superior.** Según el desarrollador, el mínimo existe porque la inferencia está limitada por la memoria. La ficha incluye también iPadOS 17.0, Apple Vision y Mac con chip M1 o posterior (no verificada para macOS). Los idiomas de la app son inglés y francés, y no aparece en la App Store de China continental.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y funcionamiento offline',
        content: [
          '**Pocket AI no exige cuenta, y el desarrollador afirma que las consultas, respuestas, chats y audio de voz se procesan y guardan en el dispositivo.** Según la [política de privacidad](https://mypocketai.app/privacy), no se envían a un servidor de IA en la nube. La red se usa para descargas, compras, analítica, informes de fallos y los comentarios que envíes.',
          'La entrada de voz de Pro usa Whisper en el dispositivo, según el desarrollador, así que el dictado se transcribe localmente y no en un servidor.',
        ],
        items: [
          '**Sin cuenta.** La app se usa sin crear un perfil ni iniciar sesión.',
          '**Sin conexión tras la descarga.** Con un modelo descargado, el chat funciona en modo avión.',
          '**La analítica viene activada.** Eventos sin contenido van a PostHog y Google Analytics, y los fallos a Firebase. Se puede desactivar en los ajustes de privacidad.',
          '**Etiqueta de privacidad de la App Store.** El desarrollador declara compras, identificadores, datos de uso y diagnósticos como datos vinculados a ti.',
          '**Código fuente.** El desarrollador dijo a PromptQuorum que es cerrado, así que estas afirmaciones no se han verificado con una auditoría del código.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La voz del creador',
        content: [
          'PromptQuorum pidió a Faisal, desarrollador de Pocket AI, que describiera la app. El texto siguiente son sus propias palabras de principios de septiembre de 2026, ligeramente reformateadas; no es la valoración de PromptQuorum. Algunas cifras han cambiado: la App Store menciona ahora 39 modelos y Pro a 9,99 US$, y el plan gratuito tiene límites diarios.',
          '"Pocket AI existe por una pequeña frustración. Cada buena app de modelo local en iPhone me pedía primero algo: una cuenta, una suscripción o comunicación con un servidor. No quería nada de eso.',
          'La app ejecuta modelos de pesos abiertos directamente en el iPhone mediante llama.cpp con aceleración Metal. Qwen, Gemma, Llama, Mistral, Phi y DeepSeek están todos en el catálogo, hoy son 28 modelos. No hay cuenta ni servidor. Una vez descargado un modelo, la app funciona en modo avión: en un avión, en un túnel, o en un teléfono que nunca ha iniciado sesión en nada. La entrada de voz usa Whisper, en el dispositivo, así que el dictado tampoco sale nunca del teléfono.',
          'Los precios siguen la misma idea. La app es gratuita y el desbloqueo Pro cuesta 4,99 $ una sola vez. Sin suscripción. Prefiero vender algo antes que alquilarlo.',
          'Lo que no es: no es de código abierto, y no está pensada para hardware antiguo. Un iPhone 12 o más reciente es un requisito real, porque la inferencia de modelos está limitada por la memoria y no hay una forma honesta de evitarlo.',
          'Es una app pequeña con una sola promesa. Su conversación se queda en su teléfono. Ese es todo el producto."',
        ],
        note: '— Faisal, desarrollador',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compensaciones: ventajas frente a limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'Plan gratuito',
            'Qué significa en el uso real': 'Probar el chat sin conexión sin pagar ni crear cuenta.',
            'Limitación / advertencia': '15 mensajes al día, 2 modelos descargados, 3 personas y 3 herramientas.',
          },
          {
            'Ventaja': 'Pro de pago único',
            'Qué significa en el uso real': 'Pagas 9,99 US$ una vez; no hay suscripción que cancelar.',
            'Limitación / advertencia': 'Necesario para uso ilimitado, voz y Daily Brief.',
          },
          {
            'Ventaja': 'Catálogo amplio',
            'Qué significa en el uso real': '39 modelos sin buscar archivos por tu cuenta.',
            'Limitación / advertencia': 'Lo elige el desarrollador; PromptQuorum no ha probado velocidad ni calidad.',
          },
          {
            'Ventaja': 'Sin cuenta, completamente offline tras la descarga',
            'Qué significa en el uso real': 'El chat funciona en modo avión sin nada que registrar.',
            'Limitación / advertencia': 'La privacidad se basa en el desarrollador y su política, no en una auditoría del código.',
          },
          {
            'Ventaja': 'llama.cpp con aceleración Metal',
            'Qué significa en el uso real': 'Utiliza un motor de inferencia de código abierto ampliamente adoptado en lugar de uno propietario desarrollado internamente.',
            'Limitación / advertencia': 'La velocidad real depende del modelo específico y del modelo de iPhone; esta reseña no publica cifras de referencia independientes.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio', 'Flexibilidad de modelos', 'Diferencia clave'],
        rows: [
          {
            'App': 'Pocket AI - No Internet',
            'Plataformas': 'iPhone, iPad, Vision; Mac sin verificar',
            'Precio': 'Gratis con límites; Pro 9,99 US$ una vez',
            'Flexibilidad de modelos': '39 modelos según la App Store',
            'Diferencia clave': 'Límites en el plan gratis; estado de código abierto incierto; en la App Store desde marzo de 2026',
          },
          {
            'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Precio': 'Compra única de 4,99 $',
            'Flexibilidad de modelos': '140+ modelos curados; cuantización OmniQuant/GPTQ',
            'Diferencia clave': 'De pago desde el principio, pero con una biblioteca curada mucho más grande y tres años de historial en la App Store',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad y Android',
            'Precio': 'Gratis, código abierto',
            'Flexibilidad de modelos': 'Cualquier archivo GGUF que el usuario consiga de Hugging Face u otras fuentes',
            'Diferencia clave': 'Gratis y de código abierto, con código que puede revisar; requiere más gestión manual de modelos',
          },
          {
            'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Precio': 'Gratis',
            'Flexibilidad de modelos': 'Construida sobre Apple MLX; acceso al modelo de fundación en el dispositivo de Apple',
            'Diferencia clave': 'Alternativa gratuita construida específicamente sobre el framework MLX de Apple en lugar de llama.cpp',
          },
        ],
        note: 'Los detalles de plataforma, precio y funciones de apps de terceros cambian con frecuencia — verifique los detalles actuales en la ficha propia de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar Pocket AI',
        items: [
          '**Usuarios de iPhone que quieren probar un chat de IA sin conexión y sin cuenta.** El plan gratuito cubre un uso ligero de hasta 15 mensajes al día.',
          '**Lectores que quieren evitar una suscripción.** Pro es un pago único sin cargos recurrentes.',
          '**Usuarios que quieren dictado en el dispositivo.** Pro añade voz con Whisper que, según el desarrollador, se ejecuta localmente.',
          '**Lectores que comparan apps de IA local para iPhone.** Pocket AI es un punto de partida gratuito frente a una app de pago como Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar Pocket AI',
        items: [
          '**Usuarios de Android, Windows o Linux.** Pocket AI es una app de Apple; PromptQuorum no ha encontrado ninguna ficha de este desarrollador en Google Play.',
          '**Propietarios de un iPhone 11 o anterior.** La app requiere un iPhone 12 o más reciente, según el desarrollador, porque la inferencia está limitada por la memoria.',
          '**Lectores que necesitan un historial establecido antes de confiar en una app.** Pocket AI es más nueva en la App Store que alternativas como Private LLM — los lectores que valoran mucho el volumen de reseñas y el historial deberían tenerlo en cuenta.',
          '**Lectores que quieren auditar ellos mismos el código fuente de la app.** Pocket AI es de código cerrado, según el desarrollador. Una alternativa de código abierto como [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) permite una revisión de código independiente.',
          '**Equipos u organizaciones que quieren una implementación compartida y gestionada de forma centralizada.** Pocket AI es una app de consumo para un solo usuario y un solo dispositivo, sin consola de administración ni facturación de equipo.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Pocket AI - No Internet?',
            a: 'En parte. La descarga es gratuita y sin cuenta, pero el plan gratuito permite 15 mensajes al día, dos modelos, tres personas y tres herramientas.',
          },
          {
            q: '¿Cuánto cuesta Pocket AI Pro?',
            a: '9,99 US$ una sola vez en la App Store de EE. UU., sin suscripción. Precio de diciembre de 2026; puede variar según el país.',
          },
          {
            q: '¿Qué incluye el desbloqueo Pro?',
            a: 'Mensajes diarios ilimitados, los 39 modelos, todas las personas y herramientas, voz en el dispositivo, Daily Brief y el mercado completo de instrucciones.',
          },
          {
            q: '¿Funciona Pocket AI sin wifi?',
            a: 'Sí, una vez descargado un modelo. El chat funciona entonces en modo avión. Necesitas conexión para descargar modelos o voces y para comprar Pro.',
          },
          {
            q: '¿Dónde guarda Pocket AI los datos?',
            a: 'Según el desarrollador, chats, consultas, audio y datos de Daily Brief quedan en el almacenamiento privado de la app. La analítica sin contenido y los fallos se envían por defecto y pueden desactivarse.',
          },
          {
            q: '¿Quién está detrás de Pocket AI?',
            a: 'La App Store indica a Faisal Ali Siddiqui como desarrollador y vendedor.',
          },
          {
            q: '¿Qué modelos admite Pocket AI?',
            a: 'La App Store menciona 39, entre ellos Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi y destilados de DeepSeek, ejecutados con [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: '¿En qué dispositivos funciona Pocket AI?',
            a: 'El desarrollador indica iPhone 12 o posterior. La ficha exige iOS o iPadOS 17.0 e incluye Apple Vision y Mac con M1 o posterior (no verificada para macOS).',
          },
          {
            q: '¿Es Pocket AI - No Internet de código abierto?',
            a: 'No está claro. El desarrollador dijo a PromptQuorum que es cerrado, pero las páginas de licencias y términos de mypocketai.app lo llaman de código abierto. No encontramos enlace a un repositorio.',
          },
          {
            q: '¿Está Pocket AI en español?',
            a: 'La App Store indica inglés y francés como idiomas de la app. Que un modelo responda bien en español depende del modelo; PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Qué opiniones hay sobre Pocket AI?',
            a: 'Hay pocas: con la versión 3.3.6, la tienda de EE. UU. muestra 2,8 de 5 con cinco valoraciones y la alemana 5,0 con una. PromptQuorum no ha probado la app.',
          },
          {
            q: '¿Es la grabadora de voz Pocket AI?',
            a: 'No. La grabadora Pocket de [heypocket.com](https://heypocket.com/) es un producto físico aparte con procesamiento en la nube. Otras apps también se llaman Pocket AI: comprueba el nombre del desarrollador antes de descargar.',
          },
          {
            q: '¿Cómo se compara Pocket AI con Private LLM o PocketPal AI?',
            a: 'Pocket AI es gratis con límites y un desbloqueo Pro único. [Private LLM](/es/power-local-llm/private-llm-review) es un pago único de 4,99 US$ con más de 140 modelos. [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) es gratis, de código abierto y también está en Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Pocket AI - No Internet cumple una promesa sencilla: una app gratuita para iPhone que ejecuta modelos de pesos abiertos completamente en el dispositivo mediante llama.cpp, sin cuenta ni comunicación con servidor, distribuida a través de la App Store de Apple en lugar de un sideload o una beta.',
          'El catálogo de 39 modelos abiertos y el chat sin conexión tras la descarga justifican probarla. El plan gratuito se limita a 15 mensajes al día, así que quien la use a menudo tendrá que pagar Pro una vez.',
          'Dos puntos piden cautela: la privacidad se basa en el desarrollador y su política y no en una auditoría del código, y lo que se afirma sobre el código abierto se contradice. Además, la app está en la App Store solo desde marzo de 2026 y tiene pocas valoraciones.',
          'Los lectores que quieran una app de chat gratuita, sin suscripción, con una historia de privacidad en el dispositivo plausible deberían probarla; los lectores que valoren más un historial establecido en la App Store y un código fuente auditable de forma independiente deberían empezar en su lugar con [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o presupuestar [Private LLM](/es/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Pocket AI - No Internet en la App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): precio, límites, modelos, versión y requisitos.',
          '[Sitio oficial de Pocket AI](https://mypocketai.app/): funciones, tamaños de modelos y guía de dispositivos.',
          '[Política de privacidad de Pocket AI](https://mypocketai.app/privacy): tratamiento de datos y analítica.',
          '[Página de licencias de Pocket AI](https://mypocketai.app/licenses): componentes y declaraciones de licencia.',
          'Correspondencia directa con Faisal, el desarrollador, facilitada a PromptQuorum antes del 8 de septiembre de 2026: declaración del creador y estado de código cerrado.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una alternativa de pago y más establecida, exclusiva de Apple, con una biblioteca de modelos mucho más grande.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — la alternativa gratuita y de código abierto con importación manual de GGUF.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen completo de apps para iPhone.',
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una alternativa gratuita basada en Apple MLX.',
          '[El directorio completo de software LLM local](/es/directory) — un directorio más amplio de herramientas LLM locales en todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-pt.webp',
    title: 'Análise do Pocket AI: chat de IA offline no dispositivo para iPhone',
    seoTitle: 'Análise Pocket AI: chat de IA offline no iPhone',
    intro:
      'Diferente de muitos aplicativos de IA local para iPhone que só são distribuídos como sideload, beta do TestFlight ou projeto do GitHub para compilar você mesmo, o Pocket AI é distribuído diretamente pela [App Store da Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). Esta análise aborda o que o aplicativo faz, quanto custa e qual hardware exige.',
    metaDescription:
      'Pocket AI: análise e opiniões. Chat de IA offline no iPhone, grátis com 15 mensagens por dia, Pro em compra única, 39 modelos e privacidade.',
    twitterDescription:
      'Pocket AI - No Internet: chat de IA offline no iPhone com llama.cpp e Metal. Plano grátis com limite diário e Pro por US$ 9,99 uma vez, sem assinatura.',
    audience:
      'Usuários de iPhone que estão avaliando um aplicativo de chat de IA local, gratuito e offline — aborda preços, o desbloqueio Pro, famílias de modelos suportadas, requisitos de hardware e comparação com outras análises de aplicativos individuais neste site.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**O Pocket AI - No Internet é um app para iPhone que executa modelos de IA de pesos abertos no dispositivo via [llama.cpp](https://github.com/ggml-org/llama.cpp) com aceleração Metal, sem conta e sem servidor de IA na nuvem.** O plano gratuito permite 15 mensagens por dia e dois modelos baixados; o Pro é uma compra única de US$ 9,99 na loja dos EUA, sem assinatura. A App Store cita 39 modelos, entre eles Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi e destilados do DeepSeek. Compare com a [análise do Private LLM](/pt/power-local-llm/private-llm-review) ou a do [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'Vale a pena baixar o Pocket AI - No Internet?',
        answer:
          'Sim, se você quer experimentar um chat de IA offline no iPhone sem criar conta. O plano gratuito tem limites: 15 mensagens por dia e dois modelos baixados. O Pro custa US$ 9,99 uma vez e remove esses limites. Não é indicado se você precisa de Android ou de código auditável; o PromptQuorum não testou o app.',
        bullets: [
          'Download grátis; sem conta nem login.',
          'Plano gratuito: 15 mensagens por dia, 2 modelos, 3 personas e 3 ferramentas.',
          'Pro: US$ 9,99 uma vez para mensagens e modelos ilimitados, voz e Daily Brief.',
          'O chat funciona no modo avião com um modelo baixado.',
          'O desenvolvedor indica iPhone 12 ou mais recente; a ficha exige iOS 17.0.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Como obter o Pocket AI', anchor: 'get-it' },
      { label: 'O que é o Pocket AI', anchor: 'what-is-pocket-ai' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'Preços: aplicativo gratuito, desbloqueio Pro único', anchor: 'pricing' },
      { label: 'Modelos suportados', anchor: 'models' },
      { label: 'Requisitos: por que é preciso iPhone 12 ou mais recente', anchor: 'requirements' },
      { label: 'Privacidade e funcionamento offline', anchor: 'privacy' },
      { label: 'A palavra do criador', anchor: 'from-the-maker' },
      { label: 'Prós e contras: benefícios vs. limitações', anchor: 'tradeoffs' },
      { label: 'Pocket AI vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem deveria usar o Pocket AI', anchor: 'who-should-use' },
      { label: 'Quem não deveria usar o Pocket AI', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Pocket AI - No Internet é um app para iPhone de Faisal Ali Siddiqui que executa modelos de pesos abertos no dispositivo com llama.cpp e Metal, com plano gratuito de 15 mensagens por dia e desbloqueio Pro único de US$ 9,99.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como um aplicativo de chat gratuito que baixa um modelo de IA uma vez para o seu iPhone, de modo que depois funcione no modo avião — sem conta, sem servidor e sem necessidade de conexão com a internet para realmente conversar.',
          },
        ],
        items: [
          'Preço: [download](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) grátis com 15 mensagens por dia e 2 modelos; Pro por US$ 9,99 uma vez (loja dos EUA, dezembro de 2026).',
          'Desenvolvedor: Faisal Ali Siddiqui, o vendedor indicado na App Store.',
          'Motor: [llama.cpp](https://github.com/ggml-org/llama.cpp) com aceleração Metal, executado totalmente no dispositivo.',
          'Modelos: 39 modelos abertos segundo a App Store, entre eles Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi e destilados do DeepSeek.',
          'Offline: funciona no modo avião depois que um modelo é baixado; sem conta ou comunicação com servidor para conversar.',
          'Requisito: o desenvolvedor indica iPhone 12 ou mais recente; a App Store exige iOS 17.0 ou superior.',
          'Código aberto: não está claro. O desenvolvedor disse ao PromptQuorum que é fechado; a [página de licenças](https://mypocketai.app/licenses) dele diz código aberto.',
          'Versão mais recente: 3.3.6 na [App Store da Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702), lançada em 10 de dezembro de 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Como obter o Pocket AI',
        content: [
          '**O Pocket AI - No Internet está disponível diretamente na App Store da Apple** — sem sideloading, sem beta do TestFlight, e sem precisar compilar a partir do código-fonte.',
          'O Pocket AI também aparece no [diretório de software de LLM local](/pt/directory) do PromptQuorum, que reúne ferramentas de IA local de várias plataformas.',
        ],
        columns: ['Plataforma', 'Como obter'],
        rows: [
          {
            'Plataforma': 'iPhone (iOS)',
            'Como obter': '[Pocket AI - No Internet na App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'O aplicativo em si é gratuito para baixar; veja a seção Preços abaixo para o custo do desbloqueio Pro opcional.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'O que é o Pocket AI',
        content: [
          '**O Pocket AI - No Internet é um aplicativo para iPhone que baixa modelos de linguagem de pesos abertos e os executa diretamente no dispositivo, sem um modelo na nuvem respondendo.** Depois que um modelo é baixado, o aplicativo não precisa de conexão com a internet para gerar uma resposta — a inferência é executada localmente por meio do llama.cpp, acelerado pelo framework gráfico Metal da Apple.',
          'Segundo o desenvolvedor, a motivação foi que outros aplicativos de modelos locais para iPhone geralmente exigiam uma conta, uma assinatura ou comunicação com servidor antes de permitir conversar — o Pocket AI foi projetado para não precisar de nada disso.',
          'Esta análise se baseia na própria descrição do desenvolvedor sobre a arquitetura e o catálogo de modelos do aplicativo, e na ficha pública da App Store, e não em uma auditoria de código independente — segundo o desenvolvedor, o aplicativo é de código fechado (veja a seção Privacidade abaixo).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Configurar o Pocket AI leva alguns passos e não exige criação de conta.** Todo o processo, desde o download na App Store até a primeira resposta offline, geralmente leva alguns minutos, mais o tempo que o modelo escolhido levar para baixar.',
        ],
        numberedItems: [
          {
            title: 'Baixar o aplicativo',
            whyItMatters: 'Obtenha o [Pocket AI - No Internet na App Store da Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). O aplicativo em si é gratuito — nenhuma compra é necessária para começar.',
          },
          {
            title: 'Escolher um modelo do catálogo',
            whyItMatters: 'Escolha um modelo no catálogo do app. O plano gratuito mantém dois modelos baixados; para iPhone 12 e 13 o desenvolvedor recomenda modelos leves.',
          },
          {
            title: 'Baixar o modelo',
            whyItMatters: 'Esta etapa exige conexão com a internet. O tamanho do download depende do modelo escolhido; nenhuma etapa posterior precisa de conexão de rede.',
          },
          {
            title: 'Conversar totalmente offline',
            whyItMatters: 'Depois que o modelo é baixado, ative o modo avião para verificar você mesmo a alegação de funcionamento offline. O chat é executado via llama.cpp com aceleração Metal, totalmente no dispositivo.',
          },
          {
            title: 'Opcional: desbloquear o Pro',
            whyItMatters: 'Pule se 15 mensagens por dia e dois modelos bastam. Uma compra única remove os dois limites e adiciona voz, Daily Brief e todas as personas e ferramentas.',
          },
        ],
        note: 'Os tamanhos exatos de download e a lista atual de modelos podem mudar entre atualizações da App Store — confirme os detalhes atuais no próprio catálogo de modelos do aplicativo antes de se comprometer com um download grande em um plano de dados limitado.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços: aplicativo gratuito, desbloqueio Pro único',
        itemHeadings: true,
        content: [
          '**O Pocket AI - No Internet pode ser baixado de graça, com limites diários.** O Pro é uma compra vitalícia única de US$ 9,99 na App Store dos EUA, sem assinatura. Preço de dezembro de 2026; no seu país pode ser diferente.',
        ],
        columns: ['O que você paga', 'O que cobre', 'O que não inclui'],
        rows: [
          {
            'O que você paga': 'Grátis',
            'O que cobre': '15 mensagens por dia, 2 modelos baixados, 3 personas, 3 ferramentas e chat offline',
            'O que não inclui': 'Voz, Daily Brief, o mercado completo e os 39 modelos',
          },
          {
            'O que você paga': 'US$ 9,99 (uma vez)',
            'O que cobre': 'Mensagens e modelos ilimitados, todas as personas e ferramentas, voz, Daily Brief e mercado',
            'O que não inclui': 'Nenhum custo recorrente: é uma compra única',
          },
        ],
        note: 'Os preços da App Store podem mudar sem aviso prévio e variar de acordo com a região. Confirme o preço atual na [ficha da App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) antes de comprar.',
      },
      models: {
        id: 'models',
        title: 'Modelos suportados',
        content: [
          '**A App Store cita 39 modelos abertos, entre eles Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi e destilados do DeepSeek.** O site do desenvolvedor informa downloads de cerca de 460 MB a 2,7 GB com quantização Q4_K_M. O número cresceu: em setembro de 2026 o desenvolvedor informou 28 ao PromptQuorum.',
          'Os modelos rodam com [llama.cpp](https://github.com/ggml-org/llama.cpp), um motor de inferência de código aberto, e com o Metal da Apple para aceleração por GPU. O site do desenvolvedor publica números próprios de velocidade; o PromptQuorum não os testou, então experimente um modelo no seu iPhone.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos: por que é preciso iPhone 12 ou mais recente',
        content: [
          '**O desenvolvedor indica iPhone 12 ou mais recente, e a App Store exige iOS 17.0 ou superior.** Segundo o desenvolvedor, o mínimo existe porque a inferência é limitada pela memória. A ficha inclui também iPadOS 17.0, Apple Vision e Macs com chip M1 ou posterior (não verificada para macOS). Os idiomas do app são inglês e francês, e ele não aparece na App Store da China continental.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e funcionamento offline',
        content: [
          '**O Pocket AI não exige conta, e o desenvolvedor afirma que prompts, respostas, conversas e áudio de voz são processados e guardados no dispositivo.** Segundo a [política de privacidade](https://mypocketai.app/privacy), eles não são enviados a um servidor de IA na nuvem. A rede é usada para downloads, compras, estatísticas, relatórios de falhas e o feedback que você enviar.',
          'A entrada de voz do Pro usa o Whisper no dispositivo, segundo o desenvolvedor, então o ditado é transcrito localmente e não em um servidor.',
        ],
        items: [
          '**Sem conta.** O app pode ser usado sem criar perfil nem fazer login.',
          '**Offline após o download.** Com um modelo baixado, o chat funciona no modo avião.',
          '**Estatísticas vêm ativadas.** Eventos sem conteúdo vão para o PostHog e o Google Analytics, e falhas para o Firebase. Dá para desligar nos ajustes de privacidade.',
          '**Rótulo de privacidade da App Store.** O desenvolvedor declara compras, identificadores, dados de uso e diagnósticos como dados vinculados a você.',
          '**Código-fonte.** O desenvolvedor disse ao PromptQuorum que é fechado, então essas afirmações não foram verificadas por auditoria de código.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do criador',
        content: [
          'O PromptQuorum pediu a Faisal, desenvolvedor do Pocket AI, que descrevesse o app. O texto abaixo traz as palavras dele, do início de setembro de 2026, levemente reformatadas; não é a avaliação do PromptQuorum. Alguns números mudaram: a App Store agora cita 39 modelos e o Pro a US$ 9,99, e o plano gratuito tem limites diários.',
          '"O Pocket AI existe por causa de uma pequena frustração. Todo bom aplicativo de modelo local no iPhone me pedia algo antes de tudo: uma conta, uma assinatura ou comunicação com um servidor. Eu não queria nada disso.',
          'O aplicativo executa modelos de pesos abertos diretamente no iPhone por meio do llama.cpp com aceleração Metal. Qwen, Gemma, Llama, Mistral, Phi e DeepSeek estão todos no catálogo, hoje são 28 modelos. Não há conta nem servidor. Depois que um modelo é baixado, o aplicativo funciona no modo avião: em um avião, em um túnel, ou em um telefone que nunca fez login em nada. A entrada de voz usa o Whisper, no dispositivo, então o ditado também nunca sai do telefone.',
          'O preço segue a mesma ideia. O aplicativo é gratuito e o desbloqueio Pro custa US$ 4,99 uma única vez. Sem assinatura. Prefiro vender uma coisa a alugá-la.',
          'O que ele não é: não é de código aberto, e não é para hardware antigo. Um iPhone 12 ou mais recente é uma exigência real, porque a inferência de modelos é limitada pela memória e não há como contornar isso de forma honesta.',
          'É um aplicativo pequeno com uma única promessa. Sua conversa fica no seu telefone. Esse é todo o produto."',
        ],
        note: '— Faisal, desenvolvedor',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras: benefícios vs. limitações',
        columns: ['Benefício', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Plano gratuito',
            'O que significa no uso real': 'Experimentar o chat offline sem pagar nem criar conta.',
            'Limitação / ressalva': '15 mensagens por dia, 2 modelos baixados, 3 personas e 3 ferramentas.',
          },
          {
            'Benefício': 'Pro em compra única',
            'O que significa no uso real': 'Pague US$ 9,99 uma vez; não há assinatura para cancelar.',
            'Limitação / ressalva': 'Necessário para uso ilimitado, voz e Daily Brief.',
          },
          {
            'Benefício': 'Catálogo amplo',
            'O que significa no uso real': '39 modelos sem procurar arquivos por conta própria.',
            'Limitação / ressalva': 'A lista é do desenvolvedor; o PromptQuorum não testou velocidade nem qualidade.',
          },
          {
            'Benefício': 'Sem conta, totalmente offline após o download',
            'O que significa no uso real': 'O chat funciona no modo avião sem nada para se inscrever.',
            'Limitação / ressalva': 'A privacidade se apoia no desenvolvedor e na política dele, não em auditoria de código.',
          },
          {
            'Benefício': 'llama.cpp com aceleração Metal',
            'O que significa no uso real': 'Usa um motor de inferência de código aberto amplamente adotado, em vez de um motor proprietário desenvolvido internamente.',
            'Limitação / ressalva': 'A velocidade real depende do modelo específico e do modelo de iPhone; esta análise não publica números de benchmark independentes.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI vs. alternativas',
        columns: ['Aplicativo', 'Plataformas', 'Preço', 'Flexibilidade de modelos', 'Diferença-chave'],
        rows: [
          {
            'Aplicativo': 'Pocket AI - No Internet',
            'Plataformas': 'iPhone, iPad, Vision; Mac não verificado',
            'Preço': 'Grátis com limites; Pro US$ 9,99 uma vez',
            'Flexibilidade de modelos': '39 modelos segundo a App Store',
            'Diferença-chave': 'Limites no plano grátis; status de código aberto incerto; na App Store desde março de 2026',
          },
          {
            'Aplicativo': '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (apenas Apple)',
            'Preço': 'Compra única de US$ 4,99',
            'Flexibilidade de modelos': '140+ modelos selecionados; quantização OmniQuant/GPTQ',
            'Diferença-chave': 'Pago desde o início, mas com uma biblioteca selecionada muito maior e três anos de histórico na App Store',
          },
          {
            'Aplicativo': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad e Android',
            'Preço': 'Gratuito, código aberto',
            'Flexibilidade de modelos': 'Qualquer arquivo GGUF que o usuário obtenha do Hugging Face ou de outro lugar',
            'Diferença-chave': 'Gratuito e de código aberto, com código que pode ser inspecionado; exige mais gerenciamento manual de modelos',
          },
          {
            'Aplicativo': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Preço': 'Gratuito',
            'Flexibilidade de modelos': 'Construído sobre o Apple MLX; acesso ao modelo de fundação no dispositivo da Apple',
            'Diferença-chave': 'Alternativa gratuita construída especificamente sobre o framework MLX da Apple em vez de llama.cpp',
          },
        ],
        note: 'Os detalhes de plataforma, preço e recursos de aplicativos de terceiros mudam com frequência — verifique os detalhes atuais na ficha de cada aplicativo antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o Pocket AI',
        items: [
          '**Donos de iPhone que querem experimentar um chat de IA offline sem conta.** O plano gratuito cobre uso leve de até 15 mensagens por dia.',
          '**Leitores que querem evitar assinatura.** O Pro é uma compra única sem cobranças recorrentes.',
          '**Usuários que querem ditado no dispositivo.** O Pro adiciona voz com Whisper que, segundo o desenvolvedor, roda localmente.',
          '**Leitores que comparam apps de IA local para iPhone.** O Pocket AI é um ponto de partida grátis diante de um app pago como o Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem não deveria usar o Pocket AI',
        items: [
          '**Usuários de Android, Windows ou Linux.** O Pocket AI é um app da Apple; o PromptQuorum não encontrou ficha deste desenvolvedor no Google Play.',
          '**Proprietários de um iPhone 11 ou modelo anterior.** O aplicativo exige um iPhone 12 ou mais recente, segundo o desenvolvedor, porque a inferência é limitada pela memória.',
          '**Leitores que precisam de um histórico estabelecido antes de confiar em um aplicativo.** O Pocket AI é mais novo na App Store do que alternativas como o Private LLM — leitores que valorizam muito o volume de avaliações e o histórico devem levar isso em conta.',
          '**Leitores que querem auditar o código-fonte do aplicativo por conta própria.** O Pocket AI é de código fechado, segundo o desenvolvedor. Uma alternativa de código aberto como o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) permite uma revisão de código independente.',
          '**Equipes ou organizações que desejam uma implantação compartilhada e gerenciada centralmente.** O Pocket AI é um aplicativo de consumo para um único usuário e um único dispositivo, sem console de administração ou faturamento de equipe.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Pocket AI - No Internet é grátis?',
            a: 'Em parte. O download é grátis e sem conta, mas o plano gratuito permite 15 mensagens por dia, dois modelos, três personas e três ferramentas.',
          },
          {
            q: 'Quanto custa o Pocket AI Pro?',
            a: 'US$ 9,99 uma única vez na App Store dos EUA, sem assinatura. Preço de dezembro de 2026; pode variar conforme o país.',
          },
          {
            q: 'O que o desbloqueio Pro inclui?',
            a: 'Mensagens diárias ilimitadas, os 39 modelos, todas as personas e ferramentas, voz no dispositivo, Daily Brief e o mercado completo de instruções.',
          },
          {
            q: 'O Pocket AI funciona sem wifi?',
            a: 'Sim, depois de baixar um modelo. O chat funciona então no modo avião. A conexão é necessária para baixar modelos ou vozes e para comprar o Pro.',
          },
          {
            q: 'Onde o Pocket AI armazena os dados?',
            a: 'Segundo o desenvolvedor, conversas, prompts, áudio e dados do Daily Brief ficam no armazenamento privado do app. Estatísticas sem conteúdo e falhas são enviadas por padrão e podem ser desativadas.',
          },
          {
            q: 'Quem está por trás do Pocket AI?',
            a: 'A App Store indica Faisal Ali Siddiqui como desenvolvedor e vendedor.',
          },
          {
            q: 'Quais modelos o Pocket AI suporta?',
            a: 'A App Store cita 39, entre eles Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi e destilados do DeepSeek, executados com [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: 'Em quais aparelhos o Pocket AI roda?',
            a: 'O desenvolvedor indica iPhone 12 ou mais recente. A ficha exige iOS ou iPadOS 17.0 e inclui Apple Vision e Macs com M1 ou posterior (não verificada para macOS).',
          },
          {
            q: 'O Pocket AI - No Internet é de código aberto?',
            a: 'Não está claro. O desenvolvedor disse ao PromptQuorum que é fechado, mas as páginas de licenças e termos de mypocketai.app dizem código aberto. Não encontramos link para um repositório.',
          },
          {
            q: 'O Pocket AI está em português?',
            a: 'A App Store indica inglês e francês como idiomas do app. Se um modelo responde bem em português depende do modelo; o PromptQuorum não testou isso.',
          },
          {
            q: 'Quais são as opiniões sobre o Pocket AI?',
            a: 'São poucas: na versão 3.3.6, a loja dos EUA mostra 2,8 de 5 com cinco avaliações e a alemã 5,0 com uma. O PromptQuorum não testou o app.',
          },
          {
            q: 'É o gravador de voz Pocket AI?',
            a: 'Não. O gravador Pocket de [heypocket.com](https://heypocket.com/) é um produto físico separado, com processamento na nuvem. Outros apps também se chamam Pocket AI: confira o nome do desenvolvedor antes de baixar.',
          },
          {
            q: 'Como o Pocket AI se compara ao Private LLM ou ao PocketPal AI?',
            a: 'O Pocket AI é grátis com limites e um desbloqueio Pro único. O [Private LLM](/pt/power-local-llm/private-llm-review) é uma compra única de US$ 4,99 com mais de 140 modelos. O [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) é grátis, de código aberto e também está no Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Pocket AI - No Internet cumpre uma promessa simples: um aplicativo gratuito para iPhone que executa modelos de pesos abertos totalmente no dispositivo via llama.cpp, sem conta e sem comunicação com servidor, distribuído pela App Store da Apple em vez de sideload ou versão beta.',
          'O catálogo de 39 modelos abertos e o chat offline após o download justificam um teste. O plano gratuito se limita a 15 mensagens por dia, então quem usa com frequência terá de pagar o Pro uma vez.',
          'Dois pontos pedem cautela: a privacidade se apoia no desenvolvedor e na política dele, não em auditoria de código, e o que se diz sobre código aberto se contradiz. Além disso, o app está na App Store só desde março de 2026 e tem poucas avaliações.',
          'Leitores que querem um aplicativo de chat gratuito, sem assinatura, com uma história de privacidade plausível no dispositivo deveriam experimentá-lo; leitores que valorizam mais um histórico estabelecido na App Store e um código-fonte auditável de forma independente deveriam começar com o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou reservar orçamento para o [Private LLM](/pt/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Pocket AI - No Internet na App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): preço, limites, modelos, versão e requisitos.',
          '[Site oficial do Pocket AI](https://mypocketai.app/): recursos, tamanhos de modelos e orientação sobre aparelhos.',
          '[Política de privacidade do Pocket AI](https://mypocketai.app/privacy): tratamento de dados e estatísticas.',
          '[Página de licenças do Pocket AI](https://mypocketai.app/licenses): componentes e declarações de licença.',
          'Correspondência direta com Faisal, o desenvolvedor, fornecida ao PromptQuorum antes de 8 de setembro de 2026: declaração do criador e status de código fechado.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — uma alternativa paga e mais estabelecida, exclusiva da Apple, com uma biblioteca de modelos muito maior.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — a alternativa gratuita e de código aberto com importação manual de GGUF.',
          '[Os melhores aplicativos de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama completo de aplicativos para iPhone.',
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — uma alternativa gratuita baseada no Apple MLX.',
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em todas as plataformas.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-ar.webp',
    title: 'مراجعة Pocket AI: محادثة ذكاء اصطناعي على الجهاز دون إنترنت لآيفون',
    seoTitle: 'مراجعة Pocket AI: دردشة ذكاء اصطناعي بدون إنترنت للآيفون',
    intro:
      'وعلى عكس العديد من تطبيقات الذكاء الاصطناعي المحلية لآيفون التي لا تُوزَّع إلا كتثبيت جانبي أو نسخة تجريبية عبر TestFlight أو مشروع GitHub يبنيه المستخدم بنفسه، يُوزَّع Pocket AI مباشرة عبر [متجر تطبيقات آبل](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). تتناول هذه المراجعة ما يفعله التطبيق، وتكلفته، والأجهزة المطلوبة.',
    metaDescription:
      'مراجعة Pocket AI - No Internet: دردشة ذكاء اصطناعي على آيفون دون إنترنت، 15 رسالة يوميًا مجانًا، وPro بشراء لمرة واحدة، و39 نموذجًا والخصوصية.',
    twitterDescription:
      'Pocket AI - No Internet: دردشة على آيفون دون إنترنت عبر llama.cpp وMetal. خطة مجانية بحد يومي، وPro بسعر 39.99 ر.س لمرة واحدة دون اشتراك.',
    audience:
      'مستخدمو آيفون الذين يفكرون في تطبيق دردشة ذكاء اصطناعي محلي مجاني ويعمل دون إنترنت — يغطي الأسعار، وفتح Pro، وعائلات النماذج المدعومة، ومتطلبات الأجهزة، والمقارنة مع مراجعات تطبيقات فردية أخرى على هذا الموقع.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**‏Pocket AI - No Internet تطبيق آيفون يشغّل نماذج ذكاء اصطناعي مفتوحة الأوزان على الجهاز عبر [llama.cpp](https://github.com/ggml-org/llama.cpp) مع تسريع Metal، دون حساب ودون خادم ذكاء اصطناعي سحابي.** تتيح الخطة المجانية 15 رسالة يوميًا ونموذجين منزّلين؛ وPro شراء لمرة واحدة بسعر 39.99 ر.س دون اشتراك. يذكر App Store 39 نموذجًا منها Qwen وLlama وGemma وSmolLM وMinistral وGranite وPhi ونسخ DeepSeek المقطّرة. قارنه بـ[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) أو [مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق تطبيق Pocket AI - No Internet التنزيل؟',
        answer:
          'نعم إذا أردت تجربة دردشة ذكاء اصطناعي دون إنترنت على آيفون ودون حساب. لكن الخطة المجانية محدودة: 15 رسالة يوميًا ونموذجان منزّلان. يزيل Pro هذه الحدود بسعر 39.99 ر.س لمرة واحدة. لا يناسبك إن كنت تحتاج أندرويد أو شيفرة مصدرية قابلة للتدقيق؛ لم يختبر PromptQuorum التطبيق.',
        bullets: [
          'التنزيل مجاني دون حساب أو تسجيل دخول.',
          'الخطة المجانية: 15 رسالة يوميًا ونموذجان و3 شخصيات و3 أدوات.',
          'Pro: ‏39.99 ر.س لمرة واحدة لرسائل ونماذج غير محدودة وإدخال صوتي وDaily Brief.',
          'تعمل الدردشة في وضع الطيران بعد تنزيل نموذج.',
          'يذكر المطوّر آيفون 12 أو أحدث؛ ويشترط المتجر iOS 17.0.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'كيفية الحصول على Pocket AI', anchor: 'get-it' },
      { label: 'ما هو Pocket AI', anchor: 'what-is-pocket-ai' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'الأسعار: تطبيق مجاني وفتح Pro لمرة واحدة', anchor: 'pricing' },
      { label: 'النماذج المدعومة', anchor: 'models' },
      { label: 'المتطلبات: لماذا يلزم آيفون 12 أو أحدث', anchor: 'requirements' },
      { label: 'الخصوصية والعمل دون إنترنت', anchor: 'privacy' },
      { label: 'من صانع التطبيق', anchor: 'from-the-maker' },
      { label: 'المفاضلات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'Pocket AI مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم Pocket AI', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم Pocket AI', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'الخلاصة',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '‏Pocket AI - No Internet تطبيق آيفون من Faisal Ali Siddiqui يشغّل نماذج مفتوحة الأوزان على الجهاز عبر llama.cpp وMetal، مع خطة مجانية بـ15 رسالة يوميًا وفتح Pro لمرة واحدة بسعر 39.99 ر.س.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله تطبيق دردشة مجاني يقوم بتنزيل نموذج ذكاء اصطناعي مرة واحدة على آيفونك، بحيث يعمل بعدها في وضع الطيران — دون حساب، ودون خادم، ودون الحاجة إلى اتصال بالإنترنت للدردشة فعليًا.',
          },
        ],
        items: [
          'السعر: [التنزيل](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) مجاني مع 15 رسالة يوميًا ونموذجين؛ وPro بسعر 39.99 ر.س لمرة واحدة (ديسمبر 2026).',
          'المطوّر: Faisal Ali Siddiqui، البائع المذكور في App Store.',
          'المحرك: [llama.cpp](https://github.com/ggml-org/llama.cpp) مع تسريع Metal، يعمل بالكامل على الجهاز.',
          'النماذج: 39 نموذجًا مفتوحًا وفق App Store، منها Qwen وLlama وGemma وSmolLM وMinistral وGranite وPhi ونسخ DeepSeek المقطّرة.',
          'العمل دون إنترنت: يعمل في وضع الطيران بمجرد تنزيل نموذج؛ دون حساب أو اتصال بخادم للدردشة.',
          'المتطلبات: يذكر المطوّر آيفون 12 أو أحدث؛ ويشترط App Store نظام iOS 17.0 أو أحدث.',
          'المصدر المفتوح: الوضع غير واضح. أبلغ المطوّر PromptQuorum أنه مغلق المصدر، بينما تصفه [صفحة التراخيص](https://mypocketai.app/licenses) بأنه مفتوح المصدر.',
          'أحدث إصدار: 3.3.6 في [App Store من Apple](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)، صدر في 10 ديسمبر 2026.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'كيفية الحصول على Pocket AI',
        content: [
          '**يتوفر Pocket AI - No Internet مباشرة من متجر تطبيقات آبل** — دون تثبيت جانبي، ودون نسخة تجريبية عبر TestFlight، ودون الحاجة إلى بنائه من الشيفرة المصدرية.',
          'يظهر Pocket AI أيضًا في [دليل برمجيات LLM المحلية](/ar/directory) من PromptQuorum الذي يجمع أدوات الذكاء الاصطناعي المحلي عبر المنصات.',
        ],
        columns: ['المنصة', 'كيفية الحصول عليه'],
        rows: [
          {
            'المنصة': 'آيفون (iOS)',
            'كيفية الحصول عليه': '[Pocket AI - No Internet على متجر التطبيقات](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: 'التطبيق نفسه مجاني للتنزيل؛ راجع قسم الأسعار أدناه لمعرفة تكلفة فتح Pro الاختياري.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'ما هو Pocket AI',
        content: [
          '**Pocket AI - No Internet هو تطبيق آيفون يقوم بتنزيل نماذج لغوية مفتوحة الأوزان وتشغيلها مباشرة على الجهاز، دون نموذج سحابي يتولى الرد.** بمجرد تنزيل نموذج، لا يحتاج التطبيق إلى اتصال بالإنترنت لتوليد رد — يتم الاستدلال محليًا عبر llama.cpp، مسرَّع بإطار عمل Metal الرسومي من آبل.',
          'وفق المطوّر، كان الدافع أن تطبيقات النماذج المحلية الأخرى لآيفون كانت عادةً تطلب حسابًا أو اشتراكًا أو اتصالًا بخادم قبل السماح بالدردشة — بينما صُمّم Pocket AI ليستغني عن كل ذلك.',
          'تعتمد هذه المراجعة على وصف المطوّر الخاص لبنية التطبيق وكتالوج النماذج، وعلى صفحة متجر التطبيقات العامة، وليس على تدقيق مستقل للشيفرة — فالتطبيق مغلق المصدر وفق المطوّر (راجع قسم الخصوصية أدناه).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**يستغرق إعداد Pocket AI خطوات قليلة ولا يتطلب إنشاء حساب.** تستغرق العملية بأكملها، من التنزيل من متجر التطبيقات إلى أول رد دون إنترنت، عادةً بضع دقائق بالإضافة إلى الوقت اللازم لتنزيل النموذج المختار.',
        ],
        numberedItems: [
          {
            title: 'تنزيل التطبيق',
            whyItMatters: 'احصل على [Pocket AI - No Internet من متجر تطبيقات آبل](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). التطبيق نفسه مجاني — لا حاجة لأي عملية شراء للبدء.',
          },
          {
            title: 'اختيار نموذج من الكتالوج',
            whyItMatters: 'اختر نموذجًا من كتالوج التطبيق. تحتفظ الخطة المجانية بنموذجين منزّلين؛ وينصح المطوّر بالنماذج الخفيفة على آيفون 12 و13.',
          },
          {
            title: 'تنزيل النموذج',
            whyItMatters: 'تتطلب هذه الخطوة اتصالًا بالإنترنت. يعتمد حجم التنزيل على النموذج المختار؛ ولا تحتاج أي خطوة بعد ذلك إلى اتصال بالشبكة.',
          },
          {
            title: 'الدردشة دون إنترنت بالكامل',
            whyItMatters: 'بمجرد تنزيل النموذج، فعّل وضع الطيران للتحقق بنفسك من ادعاء العمل دون إنترنت. تعمل الدردشة عبر llama.cpp مع تسريع Metal، بالكامل على الجهاز.',
          },
          {
            title: 'اختياري: فتح Pro',
            whyItMatters: 'تجاوز هذه الخطوة إن كانت 15 رسالة يوميًا ونموذجان تكفيك. يزيل الشراء لمرة واحدة الحدّين ويضيف الإدخال الصوتي وDaily Brief وكل الشخصيات والأدوات.',
          },
        ],
        note: 'قد تتغير أحجام التنزيل الدقيقة وقائمة النماذج الحالية بين تحديثات متجر التطبيقات — تحقق من التفاصيل الحالية في كتالوج نماذج التطبيق نفسه قبل الالتزام بتنزيل كبير على باقة بيانات محدودة.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار: تطبيق مجاني وفتح Pro لمرة واحدة',
        itemHeadings: true,
        content: [
          '**‏Pocket AI - No Internet مجاني التنزيل لكن بحدود يومية.** Pro شراء لمرة واحدة مدى الحياة بسعر 39.99 ر.س (9.99 دولار في المتجر الأمريكي) دون اشتراك. الأسعار لشهر ديسمبر 2026 وتختلف بحسب المتجر.',
        ],
        columns: ['ما تدفعه', 'ما يغطيه', 'ما لا يشمله'],
        rows: [
          {
            'ما تدفعه': 'مجاني',
            'ما يغطيه': '15 رسالة يوميًا ونموذجان و3 شخصيات و3 أدوات ودردشة دون إنترنت بعد التنزيل',
            'ما لا يشمله': 'الإدخال الصوتي وDaily Brief والسوق الكامل وجميع النماذج الـ39',
          },
          {
            'ما تدفعه': '39.99 ر.س (لمرة واحدة)',
            'ما يغطيه': 'رسائل ونماذج غير محدودة وكل الشخصيات والأدوات والصوت وDaily Brief والسوق',
            'ما لا يشمله': 'لا توجد تكلفة متكررة: شراء واحد',
          },
        ],
        note: 'قد تتغير أسعار متجر التطبيقات دون إشعار مسبق وقد تختلف حسب المنطقة. تحقق من السعر الحالي على [صفحة متجر التطبيقات](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702) قبل الشراء.',
      },
      models: {
        id: 'models',
        title: 'النماذج المدعومة',
        content: [
          '**يذكر App Store 39 نموذجًا مفتوحًا منها Qwen وLlama وGemma وSmolLM وMinistral وGranite وPhi ونسخ DeepSeek المقطّرة.** يذكر موقع المطوّر أحجام تنزيل بين نحو 460 ميغابايت و2.7 غيغابايت بتكميم Q4_K_M. وقد زاد العدد: أبلغ المطوّر PromptQuorum في سبتمبر 2026 بأنه 28.',
          'تعمل النماذج عبر [llama.cpp](https://github.com/ggml-org/llama.cpp)، وهو محرك استدلال مفتوح المصدر، مع Metal من Apple لتسريع المعالج الرسومي. ينشر موقع المطوّر أرقام سرعة خاصة به لم يختبرها PromptQuorum، لذا جرّب نموذجًا على جهازك أولًا.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات: لماذا يلزم آيفون 12 أو أحدث',
        content: [
          '**يذكر المطوّر آيفون 12 أو أحدث، ويشترط App Store نظام iOS 17.0 أو أحدث.** ووفق المطوّر يعود هذا الحد إلى أن الاستدلال مقيّد بالذاكرة. تشمل صفحة المتجر أيضًا iPadOS 17.0 وApple Vision وأجهزة Mac بشريحة M1 أو أحدث (موسومة بأنها غير متحقق منها على macOS). لغتا واجهة التطبيق الإنجليزية والفرنسية، وهو غير مدرج في App Store للبر الرئيسي الصيني.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والعمل دون إنترنت',
        content: [
          '**لا يحتاج Pocket AI إلى حساب، ويذكر المطوّر أن الطلبات والردود والمحادثات والصوت تُعالج وتُحفظ على الجهاز.** ووفق [سياسة الخصوصية](https://mypocketai.app/privacy) لا تُرسل إلى خادم ذكاء اصطناعي سحابي. تُستخدم الشبكة لتنزيل النماذج وحزم الصوت والشراء والتحليلات وتقارير الأعطال والملاحظات التي ترسلها.',
          'يستخدم الإدخال الصوتي في Pro نموذج Whisper على الجهاز وفق المطوّر، فيُفرَّغ الإملاء محليًا بدل خادم تفريغ.',
        ],
        items: [
          '**لا حاجة إلى حساب.** يمكن استخدام التطبيق دون إنشاء ملف أو تسجيل دخول.',
          '**يعمل دون إنترنت بعد التنزيل.** بعد تنزيل نموذج تعمل الدردشة في وضع الطيران.',
          '**التحليلات مفعّلة افتراضيًا.** تُرسل أحداث استخدام دون محتوى إلى PostHog وGoogle Analytics وتقارير الأعطال إلى Firebase، ويمكن إيقافها من إعدادات الخصوصية.',
          '**بطاقة الخصوصية في App Store.** يصرّح المطوّر بأن المشتريات والمعرّفات وبيانات الاستخدام والتشخيص بيانات مرتبطة بك.',
          '**الشيفرة المصدرية.** أبلغ المطوّر PromptQuorum أن التطبيق مغلق المصدر، لذا لم يُتحقق من هذه الأقوال بتدقيق للشيفرة.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من صانع التطبيق',
        content: [
          'طلب PromptQuorum من Faisal، مطوّر Pocket AI، وصف التطبيق. النص التالي كلماته من مطلع سبتمبر 2026 بتنسيق طفيف، وليس تقييم PromptQuorum. تغيّرت بعض الأرقام منذئذ: يذكر App Store الآن 39 نموذجًا وسعر Pro هو 39.99 ر.س، وللخطة المجانية حدود يومية.',
          '«يوجد Pocket AI بسبب إحباط صغير. كل تطبيق نموذج محلي جيد على آيفون كان يطلب مني شيئًا أولًا: حسابًا، أو اشتراكًا، أو اتصالًا بخادم. لم أرد أيًا من ذلك.',
          'يشغّل التطبيق نماذج مفتوحة الأوزان مباشرة على آيفون عبر llama.cpp مع تسريع Metal. تتضمن Qwen وGemma وLlama وMistral وPhi وDeepSeek كلها في الكتالوج، وهي 28 نموذجًا اليوم. لا يوجد حساب ولا خادم. بمجرد تنزيل نموذج، يعمل التطبيق في وضع الطيران: في طائرة، أو في نفق، أو على هاتف لم يسجّل الدخول إلى أي شيء قط. يستخدم الإدخال الصوتي Whisper، على الجهاز، لذا لا يغادر الإملاء الهاتف أيضًا.',
          'يتبع التسعير الفكرة نفسها. التطبيق مجاني وفتح Pro يكلف 4.99 دولار لمرة واحدة. دون اشتراك. أفضّل بيع شيء على تأجيره.',
          'ما لا يكونه: ليس مفتوح المصدر، وليس مخصصًا للأجهزة القديمة. آيفون 12 أو أحدث متطلب حقيقي، لأن استدلال النماذج محدود بحجم الذاكرة ولا توجد طريقة صادقة للالتفاف حول ذلك.',
          'إنه تطبيق صغير بوعد واحد. تبقى محادثتك على هاتفك. هذا هو المنتج بأكمله».',
        ],
        note: '— فيصل، مطوّر',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا مقابل القيود',
        columns: ['الميزة', 'ما تعنيه في الاستخدام الفعلي', 'القيد / الملاحظة'],
        rows: [
          {
            'الميزة': 'الخطة المجانية',
            'ما تعنيه في الاستخدام الفعلي': 'تجربة الدردشة دون إنترنت بلا تكلفة ولا حساب.',
            'القيد / الملاحظة': '15 رسالة يوميًا ونموذجان و3 شخصيات و3 أدوات.',
          },
          {
            'الميزة': 'فتح Pro لمرة واحدة',
            'ما تعنيه في الاستخدام الفعلي': 'تدفع 39.99 ر.س مرة واحدة دون اشتراك تلغيه.',
            'القيد / الملاحظة': 'مطلوب للاستخدام غير المحدود والصوت وDaily Brief.',
          },
          {
            'الميزة': 'كتالوج نماذج واسع',
            'ما تعنيه في الاستخدام الفعلي': '39 نموذجًا دون البحث عن الملفات بنفسك.',
            'القيد / الملاحظة': 'القائمة من اختيار المطوّر؛ لم يختبر PromptQuorum السرعة أو الجودة.',
          },
          {
            'الميزة': 'دون حساب، ودون إنترنت بالكامل بعد التنزيل',
            'ما تعنيه في الاستخدام الفعلي': 'تعمل الدردشة في وضع الطيران دون الحاجة لتسجيل أي شيء.',
            'القيد / الملاحظة': 'أقوال الخصوصية تستند إلى المطوّر وسياسته لا إلى تدقيق للشيفرة.',
          },
          {
            'الميزة': 'llama.cpp مع تسريع Metal',
            'ما تعنيه في الاستخدام الفعلي': 'يستخدم محرك استدلال مفتوح المصدر منتشرًا على نطاق واسع بدلًا من محرك مملوك مطوَّر داخليًا.',
            'القيد / الملاحظة': 'تعتمد السرعة الفعلية على النموذج المحدد وطراز آيفون؛ ولم تنشر هذه المراجعة أرقام قياس أداء مستقلة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر', 'مرونة النماذج', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': 'Pocket AI - No Internet',
            'المنصات': 'آيفون وآيباد وVision؛ Mac غير متحقق',
            'السعر': 'مجاني بحدود يومية؛ Pro بـ39.99 ر.س مرة',
            'مرونة النماذج': '39 نموذجًا وفق App Store',
            'الفرق الرئيسي': 'حدود في المجاني؛ وضع المصدر المفتوح غير واضح؛ في App Store منذ مارس 2026',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'آيفون/آيباد/ماك (آبل فقط)',
            'السعر': 'شراء لمرة واحدة بقيمة 4.99 دولار',
            'مرونة النماذج': 'أكثر من 140 نموذجًا منتقًى؛ ضغط OmniQuant/GPTQ',
            'الفرق الرئيسي': 'مدفوع منذ البداية، لكن بمكتبة منتقاة أكبر بكثير وثلاث سنوات من السجل على متجر التطبيقات',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'آيفون وآيباد وأندرويد',
            'السعر': 'مجاني، مفتوح المصدر',
            'مرونة النماذج': 'أي ملف GGUF يحصل عليه المستخدم من Hugging Face أو غيره',
            'الفرق الرئيسي': 'مجاني ومفتوح المصدر، ويمكنك فحص شيفرته؛ يتطلب إدارة نماذج يدوية أكبر',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'آيفون/آيباد/ماك',
            'السعر': 'مجاني',
            'مرونة النماذج': 'مبني على Apple MLX؛ وصول إلى نموذج آبل التأسيسي على الجهاز',
            'الفرق الرئيسي': 'بديل مجاني مبني خصيصًا على إطار عمل MLX من آبل بدلًا من llama.cpp',
          },
        ],
        note: 'تتغير تفاصيل المنصة والسعر والميزات للتطبيقات الخارجية بشكل متكرر — تحقق من التفاصيل الحالية على صفحة كل تطبيق قبل اتخاذ القرار.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم Pocket AI',
        items: [
          '**مالكو آيفون الراغبون في تجربة دردشة دون إنترنت ودون حساب.** تكفي الخطة المجانية لاستخدام خفيف حتى 15 رسالة يوميًا.',
          '**من يريد تجنب الاشتراك.** Pro شراء واحد دون رسوم متكررة.',
          '**من يريد إدخالًا صوتيًا على الجهاز.** يضيف Pro إملاءً بنموذج Whisper يقول المطوّر إنه يعمل محليًا.',
          '**من يقارن تطبيقات الذكاء الاصطناعي المحلي على آيفون.** Pocket AI نقطة بداية مجانية مقابل تطبيق مدفوع مثل Private LLM.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم Pocket AI',
        items: [
          '**مستخدمو أندرويد أو ويندوز أو لينكس.** Pocket AI تطبيق لأجهزة Apple؛ ولم يجد PromptQuorum صفحة لهذا المطوّر في Google Play.',
          '**مالكو آيفون 11 أو أقدم.** يتطلب التطبيق آيفون 12 أو أحدث، وفق المطوّر، لأن الاستدلال محدود بحجم الذاكرة.',
          '**القراء الذين يحتاجون إلى سجل راسخ قبل الثقة بتطبيق ما.** Pocket AI أحدث على متجر التطبيقات من بدائل مثل Private LLM — يجب على القراء الذين يعطون وزنًا كبيرًا لحجم المراجعات وللسجل التاريخي أخذ ذلك في الاعتبار.',
          '**القراء الذين يريدون تدقيق شيفرة المصدر بأنفسهم.** Pocket AI مغلق المصدر، وفق المطوّر. يتيح بديل مفتوح المصدر مثل [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) مراجعة شيفرة مستقلة.',
          '**الفرق أو المؤسسات التي تريد نشرًا مشتركًا يُدار مركزيًا.** Pocket AI تطبيق استهلاكي لمستخدم واحد وجهاز واحد دون لوحة تحكم إدارية أو فوترة للفرق.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Pocket AI - No Internet مجاني؟',
            a: 'جزئيًا. التنزيل مجاني دون حساب، لكن الخطة المجانية تسمح بـ15 رسالة يوميًا ونموذجين و3 شخصيات و3 أدوات.',
          },
          {
            q: 'كم سعر Pocket AI Pro؟',
            a: '39.99 ر.س لمرة واحدة في App Store السعودي (9.99 دولار في الأمريكي) دون اشتراك. الأسعار لشهر ديسمبر 2026.',
          },
          {
            q: 'ماذا يتضمن فتح Pro؟',
            a: 'رسائل يومية غير محدودة والنماذج الـ39 وكل الشخصيات والأدوات والإدخال الصوتي على الجهاز وDaily Brief وسوق التعليمات الكامل.',
          },
          {
            q: 'هل يعمل Pocket AI دون واي فاي؟',
            a: 'نعم بعد تنزيل نموذج، فتعمل الدردشة حتى في وضع الطيران. تحتاج إلى اتصال لتنزيل النماذج أو الأصوات ولشراء Pro.',
          },
          {
            q: 'أين يخزّن Pocket AI البيانات؟',
            a: 'وفق المطوّر تبقى المحادثات والطلبات والصوت وبيانات Daily Brief في تخزين التطبيق الخاص على جهازك. تُرسل التحليلات دون محتوى وتقارير الأعطال افتراضيًا ويمكن إيقافها.',
          },
          {
            q: 'من يقف وراء Pocket AI؟',
            a: 'يذكر App Store أن Faisal Ali Siddiqui هو المطوّر والبائع.',
          },
          {
            q: 'ما النماذج التي يدعمها Pocket AI؟',
            a: 'يذكر App Store 39 نموذجًا منها Qwen وLlama وGemma وSmolLM وMinistral وGranite وPhi ونسخ DeepSeek المقطّرة، تعمل عبر [llama.cpp](https://github.com/ggml-org/llama.cpp).',
          },
          {
            q: 'على أي الأجهزة يعمل Pocket AI؟',
            a: 'يذكر المطوّر آيفون 12 أو أحدث. يشترط المتجر iOS أو iPadOS 17.0 ويشمل Apple Vision وأجهزة Mac بشريحة M1 أو أحدث (غير متحقق منها على macOS).',
          },
          {
            q: 'هل Pocket AI - No Internet مفتوح المصدر؟',
            a: 'الأمر غير واضح. أبلغ المطوّر PromptQuorum أنه مغلق المصدر، بينما تصفه صفحتا التراخيص والشروط على mypocketai.app بأنه مفتوح المصدر. لم نجد رابطًا لمستودع التطبيق.',
          },
          {
            q: 'هل يدعم Pocket AI العربية؟',
            a: 'يذكر App Store الإنجليزية والفرنسية لغتين للتطبيق. جودة رد النموذج بالعربية تعتمد على النموذج؛ لم يختبر PromptQuorum ذلك.',
          },
          {
            q: 'ما آراء المستخدمين في Pocket AI؟',
            a: 'المعلومات قليلة: في الإصدار 3.3.6 يعرض المتجر الأمريكي 2.8 من 5 من خمسة تقييمات، والألماني 5.0 من تقييم واحد. لم يختبر PromptQuorum التطبيق.',
          },
          {
            q: 'هل هو مسجّل الصوت Pocket AI؟',
            a: 'لا. مسجّل Pocket من [heypocket.com](https://heypocket.com/) منتج عتادي منفصل يعالج البيانات في السحابة. توجد تطبيقات أخرى باسم Pocket AI، فتحقق من اسم المطوّر قبل التنزيل.',
          },
          {
            q: 'كيف يقارَن Pocket AI بـ Private LLM أو PocketPal AI؟',
            a: 'Pocket AI مجاني بحدود مع فتح Pro لمرة واحدة. [Private LLM](/ar/power-local-llm/private-llm-review) شراء لمرة واحدة بـ4.99 دولار ويضم أكثر من 140 نموذجًا. [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) مجاني ومفتوح المصدر ويعمل على أندرويد أيضًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content: [
          'يفي Pocket AI - No Internet بوعد بسيط: تطبيق آيفون مجاني يشغّل نماذج مفتوحة الأوزان بالكامل على الجهاز عبر llama.cpp، دون حساب ودون اتصال بخادم، مُوزَّع عبر متجر تطبيقات آبل بدلًا من تثبيت جانبي أو نسخة تجريبية.',
          'كتالوج النماذج المفتوحة الـ39 والدردشة دون إنترنت بعد التنزيل سببان لتجربته. لكن الخطة المجانية محدودة بـ15 رسالة يوميًا، فالاستخدام المنتظم يعني دفع Pro مرة واحدة.',
          'هناك أمران يستدعيان الحذر: أقوال الخصوصية تستند إلى المطوّر وسياسته لا إلى تدقيق للشيفرة، وما يُقال عن المصدر المفتوح متناقض. كما أن التطبيق في App Store منذ مارس 2026 فقط وتقييماته قليلة.',
          'القراء الذين يريدون تطبيق دردشة مجانيًا دون اشتراك مع قصة خصوصية معقولة على الجهاز ينبغي عليهم تجربته؛ أما القراء الذين يعطون وزنًا أكبر لسجل راسخ على متجر التطبيقات وشيفرة مصدر قابلة للتدقيق المستقل فينبغي عليهم البدء بدلًا من ذلك بـ[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو تخصيص ميزانية لـ[Private LLM](/ar/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Pocket AI - No Internet في App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): السعر والحدود والنماذج والإصدار والمتطلبات.',
          '[الموقع الرسمي لـ Pocket AI](https://mypocketai.app/): الميزات وأحجام النماذج وإرشادات الأجهزة.',
          '[سياسة خصوصية Pocket AI](https://mypocketai.app/privacy): التعامل مع البيانات والتحليلات.',
          '[صفحة تراخيص Pocket AI](https://mypocketai.app/licenses): المكوّنات وبيانات الترخيص.',
          'مراسلات مباشرة مع المطوّر Faisal قُدِّمت إلى PromptQuorum قبل 8 سبتمبر 2026: تصريح المطوّر ووصف التطبيق بأنه مغلق المصدر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — بديل مدفوع وأكثر رسوخًا وحصري لآبل بمكتبة نماذج أكبر بكثير.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — البديل المجاني ومفتوح المصدر مع استيراد GGUF يدوي.',
          '[أفضل تطبيقات LLM المحلية لآيفون في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الاستعراض الكامل لتطبيقات آيفون.',
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — بديل مجاني قائم على Apple MLX.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — دليل أوسع لأدوات LLM المحلية عبر المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-11',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-11',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/pocket-ai-review-hero-ko.webp',
    title: 'Pocket AI 리뷰: 아이폰용 오프라인 온디바이스 AI 채팅',
    seoTitle: 'Pocket AI 리뷰: 아이폰 오프라인 AI 채팅',
    intro:
      '사이드로드, TestFlight 베타, 또는 직접 빌드해야 하는 GitHub 프로젝트로만 제공되는 다른 많은 아이폰용 로컬 AI 앱과 달리, Pocket AI는 [애플 앱스토어](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)를 통해 직접 배포됩니다. 이 리뷰에서는 앱이 무엇을 하는지, 비용은 얼마인지, 어떤 하드웨어가 필요한지 다룹니다.',
    metaDescription:
      'Pocket AI - No Internet 리뷰: 아이폰 오프라인 AI 채팅. 무료판은 하루 15개 메시지, Pro는 1회 구매, 39개 모델, 가격과 개인정보 처리를 정리했습니다.',
    twitterDescription:
      'Pocket AI - No Internet: llama.cpp와 Metal로 아이폰에서 오프라인 AI 채팅. 무료판은 하루 한도가 있고 Pro는 17,000원 1회 구매, 구독 없음.',
    audience:
      '무료 오프라인 온디바이스 AI 채팅 앱을 고려하는 아이폰 사용자 대상 — 가격, Pro 잠금 해제, 지원되는 모델 계열, 하드웨어 요구 사항, 그리고 이 사이트의 다른 단일 앱 리뷰와의 비교를 다룹니다.',
    readTime: '8분 소요',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pocket AI review',
    targetKeywords: [
      'pocket ai review',
      'pocket ai no internet',
      'pocket ai iphone app',
      'offline ai chat app iphone',
      'dataweal pocket ai',
      'on-device llama.cpp iphone app',
      'free local ai app iphone',
      'pocket ai pro unlock price',
    ],
    current_models_mentioned: ['Qwen', 'Gemma', 'Llama', 'Mistral', 'Phi', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone 12'],
    leadAnswerBlock:
      '**Pocket AI - No Internet는 [llama.cpp](https://github.com/ggml-org/llama.cpp)와 Metal 가속으로 오픈 웨이트 AI 모델을 기기에서 실행하는 아이폰 앱으로, 계정도 클라우드 AI 서버도 필요 없습니다.** 무료판은 하루 15개 메시지와 모델 2개 다운로드까지이며, Pro는 17,000원 1회 구매로 구독이 없습니다. App Store에는 Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi 및 DeepSeek 증류판 등 39개 모델이 안내되어 있습니다. [Private LLM 리뷰](/ko/power-local-llm/private-llm-review)와 [PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review)도 비교해 보세요.',
    quickAnswerTop: {
      en: {
        question: 'Is Pocket AI - No Internet worth downloading?',
        answer:
          'Yes, if you want to try offline AI chat on an iPhone without an account. Expect limits on the free tier: 15 messages a day and two downloaded models. Pro costs US$9.99 once and removes those limits. Skip it if you need Android or a source code you can audit; PromptQuorum has not tested the app.',
        bullets: [
          'Free to download; no account or sign-in.',
          'Free tier: 15 messages a day, 2 downloaded models, 3 personas and 3 tools.',
          'Pro: US$9.99 once (US store) for unlimited messages and models, voice input and Daily Brief.',
          'Chat works in airplane mode once a model is downloaded.',
          'The developer names iPhone 12 or newer; the listing requires iOS 17.0 or later.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Pocket AI - No Internet는 다운로드할 가치가 있나요?',
        answer:
          '계정 없이 아이폰에서 오프라인 AI 채팅을 써 보고 싶다면 권할 만합니다. 다만 무료판은 하루 15개 메시지, 모델 2개까지입니다. Pro는 17,000원 1회 구매로 한도가 사라집니다. Android나 감사 가능한 소스 코드가 필요하면 맞지 않습니다. PromptQuorum은 이 앱을 테스트하지 않았습니다.',
        bullets: [
          '다운로드는 무료이며 계정과 로그인이 필요 없습니다.',
          '무료판: 하루 15개 메시지, 모델 2개, 페르소나 3개, 도구 3개.',
          'Pro: 17,000원 1회 구매로 메시지와 모델 무제한, 음성 입력, Daily Brief.',
          '모델을 내려받으면 비행기 모드에서도 채팅됩니다.',
          '개발자는 아이폰 12 이상을 안내하며 스토어는 iOS 17.0 이상이 필요합니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Pocket AI 받기', anchor: 'get-it' },
      { label: 'Pocket AI란 무엇인가', anchor: 'what-is-pocket-ai' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '가격: 무료 앱과 일회성 Pro 잠금 해제', anchor: 'pricing' },
      { label: '지원되는 모델', anchor: 'models' },
      { label: '요구 사항: 왜 아이폰 12 이상이 필요한가', anchor: 'requirements' },
      { label: '개인정보 보호 및 오프라인 작동', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '장단점: 이점과 한계', anchor: 'tradeoffs' },
      { label: 'Pocket AI 대 대안 앱', anchor: 'vs-alternatives' },
      { label: 'Pocket AI를 사용해야 하는 사람', anchor: 'who-should-use' },
      { label: 'Pocket AI를 사용하지 말아야 하는 사람', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pocket AI - No Internet는 Faisal Ali Siddiqui가 만든 아이폰 앱으로 llama.cpp와 Metal로 오픈 웨이트 모델을 기기에서 실행하며, 무료판은 하루 15개 메시지, Pro는 17,000원 1회 구매입니다.',
          },
          {
            type: 'plain-terms',
            text: '클라우드 챗봇에 가입하는 대신, 한 번만 AI 모델을 아이폰에 다운로드해 사용하는 무료 채팅 앱이라고 생각하면 됩니다 — 모델이 자신의 아이폰에서 실행되므로 입력한 내용이 기기 밖으로 나가지 않습니다.',
          },
        ],
        items: [
          '가격: [다운로드](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)는 무료이며 하루 15개 메시지, 모델 2개까지. Pro는 17,000원 1회 구매(2026년 12월 기준).',
          '개발자: App Store에 판매자로 표시된 Faisal Ali Siddiqui.',
          '엔진: [llama.cpp](https://github.com/ggml-org/llama.cpp)와 Metal 가속, 완전히 기기에서 실행.',
          '모델: App Store 기준 39개 오픈 모델(Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi 및 DeepSeek 증류판 등).',
          '오프라인: 모델을 다운로드하면 비행기 모드에서 작동; 채팅에 계정이나 서버 통신 불필요.',
          '요구 사항: 개발자는 아이폰 12 이상을 안내하며, App Store는 iOS 17.0 이상이 필요합니다.',
          '오픈 소스 여부는 불분명합니다. 개발자는 PromptQuorum에 비공개 소스라고 했지만 [라이선스 페이지](https://mypocketai.app/licenses)는 오픈 소스라고 합니다.',
          '최신 버전: [Apple App Store](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)의 3.3.6, 2026년 12월 10일 출시.',
        ],
      },
      getItPocketAI: {
        id: 'get-it',
        title: 'Pocket AI 받기',
        content: [
          '**Pocket AI - No Internet는 애플 앱스토어에서 직접 받을 수 있습니다** — 사이드로딩, TestFlight 베타, 소스에서 직접 빌드할 필요가 전혀 없습니다.',
          'Pocket AI는 여러 플랫폼의 로컬 AI 도구를 모은 PromptQuorum의 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에도 올라 있습니다.',
        ],
        columns: ['플랫폼', '받는 방법'],
        rows: [
          {
            '플랫폼': '아이폰(iOS)',
            '받는 방법': '[앱스토어의 Pocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)',
          },
        ],
        note: '앱 자체는 무료로 다운로드할 수 있습니다. 선택 사항인 Pro 잠금 해제의 비용은 아래 가격 섹션을 참고하세요.',
      },
      whatIsPocketAI: {
        id: 'what-is-pocket-ai',
        title: 'Pocket AI란 무엇인가',
        content: [
          '**Pocket AI - No Internet는 오픈 웨이트 언어 모델을 다운로드하여 클라우드 모델 없이 기기에서 직접 실행하는 아이폰 앱입니다.** 모델을 다운로드하면 응답을 생성하는 데 인터넷 연결이 필요 없습니다 — 추론은 llama.cpp를 통해 로컬에서 실행되며, 애플의 Metal 그래픽 프레임워크로 가속됩니다.',
          '개발자에 따르면, 다른 아이폰용 로컬 모델 앱들은 대개 채팅을 시작하기 전에 계정, 구독, 또는 서버 통신 중 하나를 요구했기 때문에 이 앱을 만들게 되었다고 합니다 — Pocket AI는 이 중 어느 것도 필요로 하지 않도록 설계되었습니다.',
          '이 리뷰는 앱의 아키텍처와 모델 카탈로그에 대한 개발자 자신의 설명, 그리고 공개된 앱스토어 목록 정보에 근거하며, 독립적인 코드 감사에 근거하지 않습니다 — 개발자에 따르면 이 앱은 비공개 소스입니다(아래 개인정보 보호 섹션 참조).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**Pocket AI 설정에는 몇 단계만 필요하며 계정 생성이 필요 없습니다.** 앱스토어 다운로드부터 첫 오프라인 응답까지 전체 과정은 선택한 모델의 다운로드 시간을 제외하면 보통 몇 분 정도 걸립니다.',
        ],
        numberedItems: [
          {
            title: '앱 다운로드하기',
            whyItMatters: '[애플 앱스토어에서 Pocket AI - No Internet를 받으세요](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702). 앱 자체는 무료이며 — 시작하는 데 구매가 필요 없습니다.',
          },
          {
            title: '카탈로그에서 모델 선택하기',
            whyItMatters: '앱 내 카탈로그에서 모델을 고릅니다. 무료판은 내려받은 모델 2개까지 유지하며, 개발자는 아이폰 12·13에는 가벼운 모델을 권합니다.',
          },
          {
            title: '모델 다운로드하기',
            whyItMatters: '이 단계에는 인터넷 연결이 필요합니다. 다운로드 크기는 선택한 모델에 따라 다르며, 이후의 모든 단계는 네트워크 연결이 필요 없습니다.',
          },
          {
            title: '완전히 오프라인으로 채팅하기',
            whyItMatters: '모델을 다운로드한 후, 비행기 모드를 켜서 오프라인 작동을 직접 확인해 보세요. 채팅은 llama.cpp와 Metal 가속을 통해 완전히 기기에서 실행됩니다.',
          },
          {
            title: '선택 사항: Pro 잠금 해제',
            whyItMatters: '하루 15개 메시지와 모델 2개로 충분하면 건너뛰세요. 1회 구매로 두 한도가 사라지고 음성 입력, Daily Brief, 모든 페르소나와 도구가 추가됩니다.',
          },
        ],
        note: '정확한 다운로드 크기와 현재 모델 목록은 앱스토어 업데이트 사이에 변경될 수 있습니다 — 데이터 요금제가 제한적인 경우 대용량 다운로드를 하기 전에 앱 자체의 모델 카탈로그에서 최신 정보를 확인하세요.',
      },
      pricing: {
        id: 'pricing',
        title: '가격: 무료 앱과 일회성 Pro 잠금 해제',
        itemHeadings: true,
        content: [
          '**Pocket AI - No Internet는 무료로 내려받지만 하루 한도가 있습니다.** Pro는 17,000원(미국 9.99달러) 1회 평생 구매이며 구독이 없습니다. 2026년 12월 기준 가격이며 스토어마다 다를 수 있습니다.',
        ],
        columns: ['지불하는 금액', '포함되는 내용', '포함되지 않는 내용'],
        rows: [
          {
            '지불하는 금액': '무료',
            '포함되는 내용': '하루 15개 메시지, 모델 2개, 페르소나 3개, 도구 3개, 다운로드 후 오프라인 채팅',
            '포함되지 않는 내용': '음성 입력, Daily Brief, 전체 마켓, 39개 모델 전부',
          },
          {
            '지불하는 금액': '17,000원 (1회)',
            '포함되는 내용': '메시지·모델 무제한, 모든 페르소나와 도구, 음성 입력, Daily Brief, 마켓',
            '포함되지 않는 내용': '반복 비용 없음: 1회 구매',
          },
        ],
        note: '앱스토어 가격은 사전 통지 없이 변경될 수 있으며 지역에 따라 다를 수 있습니다. 구매 전 [앱스토어 목록](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702)에서 현재 가격을 확인하세요.',
      },
      models: {
        id: 'models',
        title: '지원되는 모델',
        content: [
          '**App Store에는 Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi 및 DeepSeek 증류판 등 39개 오픈 모델이 안내되어 있습니다.** 개발자 웹사이트에 따르면 Q4_K_M 양자화 기준 다운로드 크기는 약 460MB~2.7GB입니다. 수는 늘었습니다. 2026년 9월 개발자가 PromptQuorum에 알려 준 수는 28개였습니다.',
          '모델은 오픈 소스 추론 엔진 [llama.cpp](https://github.com/ggml-org/llama.cpp)와 GPU 가속을 위한 애플 Metal로 실행됩니다. 개발자 웹사이트에는 자체 속도 수치가 있지만 PromptQuorum은 검증하지 않았으니 먼저 본인 아이폰에서 써 보세요.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항: 왜 아이폰 12 이상이 필요한가',
        content: [
          '**개발자는 아이폰 12 이상을 안내하며, App Store는 iOS 17.0 이상이 필요합니다.** 개발자에 따르면 추론이 메모리 제약을 받기 때문에 이 하한이 있습니다. 스토어에는 iPadOS 17.0 이상, Apple Vision, M1 이상 Mac(macOS 미검증 표시)도 포함됩니다. 앱 언어는 영어와 프랑스어이며, 중국 본토 App Store에는 등록되어 있지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호 및 오프라인 작동',
        content: [
          '**Pocket AI는 계정이 필요 없고, 개발자는 프롬프트, 답변, 대화, 음성이 기기에서 처리·저장된다고 밝힙니다.** [개인정보 처리방침](https://mypocketai.app/privacy)에 따르면 클라우드 AI 서버로 보내지 않습니다. 네트워크는 모델·음성 팩 다운로드, 구매, 사용 분석, 오류 보고, 직접 보내는 피드백에 사용됩니다.',
          '개발자에 따르면 Pro의 음성 입력은 기기의 Whisper를 사용하므로 받아쓰기는 서버가 아닌 기기에서 처리됩니다.',
        ],
        items: [
          '**계정 불필요.** 프로필 생성이나 로그인 없이 사용할 수 있습니다.',
          '**다운로드 후 오프라인.** 모델을 내려받으면 비행기 모드에서도 채팅됩니다.',
          '**분석은 기본으로 켜져 있습니다.** 내용이 없는 사용 이벤트는 PostHog와 Google Analytics로, 오류 보고는 Firebase로 전송되며 개인정보 설정에서 끌 수 있습니다.',
          '**App Store 개인정보 라벨.** 개발자는 구매, 식별자, 사용 데이터, 진단 데이터를 사용자에게 연결되는 데이터로 신고했습니다.',
          '**소스 코드.** 개발자가 PromptQuorum에 비공개 소스라고 밝혔으므로 위 설명은 코드 감사로 확인되지 않았습니다.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'PromptQuorum은 Pocket AI 개발자 Faisal에게 앱 설명을 요청했습니다. 아래는 2026년 9월 초 개발자 본인의 말을 가볍게 다듬은 것으로, PromptQuorum의 평가가 아닙니다. 이후 일부 수치가 바뀌었습니다. 현재 App Store는 39개 모델과 Pro 17,000원을 안내하며, 무료판에는 하루 한도가 있습니다.',
          '"Pocket AI는 작은 불만에서 시작되었습니다. 아이폰에서 좋은 로컬 모델 앱들은 모두 먼저 무언가를 요구했습니다: 계정, 구독, 또는 서버 왕복 통신. 저는 그 어느 것도 원하지 않았습니다.',
          '이 앱은 llama.cpp와 Metal 가속을 통해 오픈 웨이트 모델을 아이폰에서 직접 실행합니다. Qwen, Gemma, Llama, Mistral, Phi, DeepSeek이 모두 카탈로그에 있으며, 오늘날 기준으로 28개 모델입니다. 계정도 서버도 없습니다. 모델을 다운로드하면 앱은 비행기 안, 터널 안, 또는 무엇에도 로그인한 적 없는 휴대전화 등 비행기 모드에서도 작동합니다. 음성 입력은 기기에서 실행되는 Whisper를 사용하므로 받아쓰기 역시 휴대전화를 벗어나지 않습니다.',
          '가격 정책도 같은 생각을 따릅니다. 앱은 무료이고 Pro 잠금 해제는 한 번에 4.99달러입니다. 구독은 없습니다. 저는 무언가를 빌려주기보다는 파는 쪽을 선호합니다.',
          '이 앱이 아닌 것: 오픈소스가 아니며, 오래된 하드웨어를 위한 것도 아닙니다. 아이폰 12 이상은 실제 요구 사항인데, 모델 추론이 메모리에 제약을 받기 때문이며 이를 우회할 정직한 방법은 없습니다.',
          '이것은 하나의 약속을 지닌 작은 앱입니다. 당신의 대화는 당신의 휴대전화에 남습니다. 그것이 이 제품의 전부입니다."',
        ],
        note: '— Faisal, 개발자',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점과 한계',
        columns: ['이점', '실제 사용에서의 의미', '한계 / 유의 사항'],
        rows: [
          {
            '이점': '무료판',
            '실제 사용에서의 의미': '비용과 계정 없이 오프라인 채팅을 써 봅니다.',
            '한계 / 유의 사항': '하루 15개 메시지, 모델 2개, 페르소나 3개, 도구 3개.',
          },
          {
            '이점': 'Pro 1회 구매',
            '실제 사용에서의 의미': '17,000원을 한 번 내며 해지할 구독이 없습니다.',
            '한계 / 유의 사항': '무제한 사용, 음성, Daily Brief에 필요합니다.',
          },
          {
            '이점': '넓은 모델 카탈로그',
            '실제 사용에서의 의미': '파일을 직접 찾지 않고 39개 모델을 씁니다.',
            '한계 / 유의 사항': '목록은 개발자가 정하며 속도와 품질은 PromptQuorum 미검증.',
          },
          {
            '이점': '계정 불필요, 다운로드 후 완전히 오프라인',
            '실제 사용에서의 의미': '가입할 필요 없이 비행기 모드에서도 채팅이 작동합니다.',
            '한계 / 유의 사항': '개인정보 설명은 개발자와 방침에 근거하며 코드 감사가 아닙니다.',
          },
          {
            '이점': 'Metal 가속을 갖춘 llama.cpp',
            '실제 사용에서의 의미': '자체 개발한 독점 엔진이 아니라 널리 채택된 오픈소스 추론 엔진을 사용합니다.',
            '한계 / 유의 사항': '실제 속도는 특정 모델과 아이폰 기종에 따라 달라지며, 이 리뷰는 독립적인 벤치마크 수치를 발표하지 않습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Pocket AI 대 대안 앱',
        columns: ['앱', '플랫폼', '가격', '모델 유연성', '핵심 차이점'],
        rows: [
          {
            '앱': 'Pocket AI - No Internet',
            '플랫폼': '아이폰, 아이패드, Vision; Mac 미검증',
            '가격': '무료(하루 한도); Pro 17,000원 1회',
            '모델 유연성': 'App Store 기준 39개 모델',
            '핵심 차이점': '무료판 한도; 오픈 소스 여부 불분명; 2026년 3월부터 App Store 등록',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': '아이폰/아이패드/맥(애플 전용)',
            '가격': '4.99달러 일회성 구매',
            '모델 유연성': '140개 이상의 큐레이션 모델; OmniQuant/GPTQ 양자화',
            '핵심 차이점': '처음부터 유료지만 훨씬 더 큰 큐레이션 라이브러리와 3년의 앱스토어 실적을 보유',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': '아이폰, 아이패드, Android',
            '가격': '무료, 오픈소스',
            '모델 유연성': '사용자가 Hugging Face 등에서 가져온 모든 GGUF 파일',
            '핵심 차이점': '무료 오픈소스라 코드를 확인할 수 있으며, 더 많은 수동 모델 관리가 필요',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': '아이폰/아이패드/맥',
            '가격': '무료',
            '모델 유연성': 'Apple MLX 기반; 애플의 온디바이스 파운데이션 모델에 접근 가능',
            '핵심 차이점': 'llama.cpp가 아닌 애플의 MLX 프레임워크 위에 특별히 구축된 무료 대안',
          },
        ],
        note: '타사 앱의 플랫폼, 가격, 기능 세부 사항은 자주 변경됩니다 — 결정하기 전에 각 앱 자체의 목록에서 현재 세부 정보를 확인하세요.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pocket AI를 사용해야 하는 사람',
        items: [
          '**계정 없이 오프라인 AI 채팅을 써 보려는 아이폰 사용자.** 무료판은 하루 15개 이하의 가벼운 사용에 맞습니다.',
          '**구독을 피하려는 사용자.** Pro는 반복 결제 없는 1회 구매입니다.',
          '**기기 내 음성 입력이 필요한 사용자.** Pro의 Whisper 받아쓰기는 개발자에 따르면 로컬에서 실행됩니다.',
          '**아이폰 로컬 AI 앱을 비교하는 사용자.** Private LLM 같은 유료 앱 옆에 두고 비교할 수 있는 무료 출발점입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pocket AI를 사용하지 말아야 하는 사람',
        items: [
          '**Android, Windows, Linux 사용자.** Pocket AI는 애플용 앱이며, PromptQuorum은 이 개발자의 Google Play 등록을 찾지 못했습니다.',
          '**아이폰 11 이하를 소유한 사용자.** 개발자에 따르면 추론이 메모리에 제약을 받기 때문에 앱에는 아이폰 12 이상이 필요합니다.',
          '**앱을 신뢰하기 전에 확립된 실적을 필요로 하는 독자.** Pocket AI는 Private LLM 같은 대안보다 앱스토어에서의 역사가 짧습니다 — 리뷰 수와 실적을 중요하게 여기는 독자는 이를 고려해야 합니다.',
          '**앱의 소스 코드를 직접 감사하고 싶은 독자.** 개발자에 따르면 Pocket AI는 비공개 소스입니다. [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review) 같은 오픈소스 대안은 독립적인 코드 검토를 가능하게 합니다.',
          '**공유되고 중앙에서 관리되는 배포를 원하는 팀이나 조직.** Pocket AI는 관리 콘솔이나 팀 결제 기능이 없는 단일 사용자, 단일 기기용 소비자 앱입니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Pocket AI - No Internet는 무료인가요?',
            a: '일부 무료입니다. 다운로드는 무료이고 계정이 필요 없지만 무료판은 하루 15개 메시지, 모델 2개, 페르소나 3개, 도구 3개까지입니다.',
          },
          {
            q: 'Pocket AI Pro 가격은 얼마인가요?',
            a: '한국 App Store에서 17,000원 1회 구매(미국 9.99달러)이며 구독이 없습니다. 2026년 12월 기준입니다.',
          },
          {
            q: 'Pro에는 무엇이 포함되나요?',
            a: '하루 메시지 무제한, 39개 모델 전부, 모든 페르소나와 도구, 기기 내 음성 입력, Daily Brief, 전체 지시문 마켓입니다.',
          },
          {
            q: 'Pocket AI는 Wi-Fi 없이 작동하나요?',
            a: '네, 모델을 내려받은 뒤에는 비행기 모드에서도 채팅됩니다. 모델·음성 다운로드와 Pro 구매에는 연결이 필요합니다.',
          },
          {
            q: 'Pocket AI는 데이터를 어디에 저장하나요?',
            a: '개발자에 따르면 대화, 프롬프트, 음성, Daily Brief 데이터는 기기의 앱 전용 저장소에 남습니다. 내용 없는 분석과 오류 보고는 기본 전송되며 끌 수 있습니다.',
          },
          {
            q: 'Pocket AI는 누가 만들었나요?',
            a: 'App Store는 Faisal Ali Siddiqui를 개발자이자 판매자로 표시합니다.',
          },
          {
            q: 'Pocket AI는 어떤 모델을 지원하나요?',
            a: 'App Store 기준 Qwen, Llama, Gemma, SmolLM, Ministral, Granite, Phi 및 DeepSeek 증류판 등 39개이며 [llama.cpp](https://github.com/ggml-org/llama.cpp)로 실행됩니다.',
          },
          {
            q: '어떤 기기에서 실행되나요?',
            a: '개발자는 아이폰 12 이상을 안내합니다. 스토어는 iOS·iPadOS 17.0 이상이 필요하며 Apple Vision과 M1 이상 Mac(macOS 미검증)도 포함합니다.',
          },
          {
            q: 'Pocket AI - No Internet는 오픈 소스인가요?',
            a: '불분명합니다. 개발자는 PromptQuorum에 비공개 소스라고 했지만 mypocketai.app의 라이선스·약관 페이지는 오픈 소스라고 합니다. 앱 저장소 링크는 찾지 못했습니다.',
          },
          {
            q: 'Pocket AI는 한국어를 지원하나요?',
            a: 'App Store의 앱 언어는 영어와 프랑스어입니다. 모델이 한국어로 잘 답하는지는 모델에 따라 다르며 PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Pocket AI 사용 후기는 어떤가요?',
            a: '아직 적습니다. 버전 3.3.6 기준 미국 스토어는 평가 5건에 5점 만점 2.8, 독일은 1건에 5.0입니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Pocket AI 음성 녹음기와 같은 제품인가요?',
            a: '아닙니다. [heypocket.com](https://heypocket.com/)의 Pocket 녹음기는 클라우드 처리를 쓰는 별도의 하드웨어입니다. 같은 이름의 다른 앱도 있으니 개발자명을 확인하세요.',
          },
          {
            q: 'Private LLM이나 PocketPal AI와 비교하면 어떤가요?',
            a: 'Pocket AI는 한도 있는 무료판과 1회 Pro 구매입니다. [Private LLM](/ko/power-local-llm/private-llm-review)은 4.99달러 1회 구매로 140개 이상 모델, [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 무료 오픈 소스이며 Android도 지원합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          'Pocket AI - No Internet는 간단한 약속을 지킵니다. 계정도 서버 통신도 없이 llama.cpp를 통해 오픈 웨이트 모델을 완전히 기기에서 실행하는 무료 아이폰 앱이며, 사이드로드나 베타 버전이 아니라 애플 앱스토어를 통해 배포됩니다.',
          '39개 오픈 모델과 다운로드 후 오프라인 채팅은 써 볼 이유가 됩니다. 무료판은 하루 15개로 제한되니 자주 쓴다면 Pro 1회 비용을 감안하세요.',
          '주의할 점은 두 가지입니다. 개인정보 설명은 코드 감사가 아니라 개발자와 방침에 근거하고, 오픈 소스 여부에 대한 설명이 서로 어긋납니다. 또한 2026년 3월에야 App Store에 올라 평가가 적습니다.',
          '무료이고 구독이 없으며 그럴듯한 온디바이스 개인정보 보호 방식을 갖춘 채팅 앱을 원하는 독자는 시도해 볼 만합니다. 확립된 앱스토어 실적과 독립적으로 감사 가능한 소스 코드를 더 중요하게 여기는 독자는 대신 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)로 시작하거나 [Private LLM](/ko/power-local-llm/private-llm-review)을 위한 예산을 책정해야 합니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Pocket AI - No Internet](https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702): 가격, 한도, 모델, 버전, 요구 사항.',
          '[Pocket AI 공식 사이트](https://mypocketai.app/): 기능, 모델 크기, 기기 안내.',
          '[Pocket AI 개인정보 처리방침](https://mypocketai.app/privacy): 데이터 처리와 분석.',
          '[Pocket AI 라이선스 페이지](https://mypocketai.app/licenses): 구성 요소와 라이선스 표기.',
          '개발자 Faisal과의 직접 서신(2026년 9월 8일 이전 PromptQuorum에 제공): 개발자 설명과 비공개 소스 안내.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 훨씬 더 큰 모델 라이브러리를 갖춘 유료이며 더 확립된 애플 전용 대안.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 수동 GGUF 가져오기가 필요한 무료 오픈소스 대안.',
          '[2026년 아이폰용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — 전체 아이폰 앱 종합 정리.',
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — Apple MLX 기반의 무료 대안.',
          '[완전한 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 플랫폼 전반의 로컬 LLM 도구에 대한 더 광범위한 디렉터리.',
        ],
      },
    },
  },
}
