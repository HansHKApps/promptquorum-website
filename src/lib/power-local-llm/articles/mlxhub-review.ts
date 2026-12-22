// MLXHub Review: On-Device MLX Chat and LAN Server for iPhone and iPad
// Slug: mlxhub-review
// Companion to: locally-ai-review, private-mind-review, oscilla-review, pocketpal-ai-review, mlx-serve-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-en.webp',
    title: 'MLXHub Review: On-Device MLX Chat and LAN Server for iPhone and iPad',
    seoTitle: 'MLXHub Review: MLX Chat and LAN Server on iPhone',
    intro:
      'MLXHub is an iPhone and iPad app that runs open models on the device with Apple\'s MLX framework, can serve them to other apps on your network, and can split one large model across several of your own devices. This review covers what its App Store listing and official site document, what is unclear, and how it compares with other iOS local-AI apps.',
    metaDescription:
      'MLXHub review: iPhone and iPad app that runs MLX models on-device, serves them over your LAN and splits big models across devices. Prices, privacy, limits.',
    twitterDescription:
      'MLXHub review: a freemium iOS/iPadOS app that runs MLX models offline, serves them over your LAN, and splits big models across devices. Requirements, pricing, what Plus unlocks, privacy, limits, maker comments.',
    audience:
      'iPhone and iPad owners who want to run open models offline and, optionally, use the device as a local OpenAI-compatible endpoint — covers features, requirements, pricing, privacy, limits, and alternatives.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLXHub review',
    targetKeywords: [
      'mlxhub review',
      'mlxhub ios app',
      'mlx iphone llm app',
      'run llm on iphone offline',
      'openai compatible server iphone',
      'distributed inference iphone ipad',
      'mlx swift app',
      'local ai ipad app',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub is a closed-source, freemium iPhone and iPad app that runs open MLX models offline, can serve them over your Wi-Fi through an OpenAI- and Ollama-compatible API, and can spread one model across your own devices. This review covers version 2.4.1.**',
    quickAnswerTop: {
      en: {
        question: 'Is MLXHub worth installing for local AI on an iPhone or iPad?',
        answer:
          'Yes, if you have an iPhone or iPad on iOS 26 with an A14 or M1 chip or newer and want offline chat, optionally with a LAN endpoint or multi-device model splitting. RAM only decides which models fit. Skip it if you need open source, Android, or a free LAN server: the code is not public, and per the developer the server and mesh are paid Plus features. Per their listings, Locally AI and Private Mind are simpler on-device alternatives.',
        bullets: [
          'Free download with in-app purchases: Plus at $6.99 per month, $44.99 per year or $229.99 lifetime (US App Store, read 22 December 2026).',
          'Per the developer, chat is unlimited on the free tier, with up to two downloaded models; the server, tools, skills and mesh need Plus.',
          'Runs open text and vision models on-device through mlx-swift; models come from Hugging Face.',
          'Optional LAN server with OpenAI-style routes (/v1/chat/completions, /v1/embeddings, /v1/images/generations and more) and Ollama-style routes; it answers only while the app is open.',
          'Distributed inference splits one model across your own paired devices on the same network.',
          'Needs iOS or iPadOS 26.0 or later on an A14, M1 or newer chip; RAM decides which models fit.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get MLXHub', anchor: 'get-it' },
      { label: 'MLXHub at a Glance', anchor: 'at-a-glance' },
      { label: 'What MLXHub Is', anchor: 'what-is-mlxhub' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Features', anchor: 'features' },
      { label: 'LAN Server and Distributed Inference', anchor: 'lan-and-distributed' },
      { label: 'Device Requirements', anchor: 'requirements' },
      { label: 'Pricing and Privacy', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'MLXHub vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use MLXHub', anchor: 'who-should-use' },
      { label: 'Who Should Not Use MLXHub', anchor: 'who-should-not-use' },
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
            text: 'MLXHub, by developer Juan Colilla, who reviewed this page, is a freemium iPhone and iPad app that runs open models offline on Apple\'s MLX framework, serves them to your network, and can split a model across several of your devices.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a model runner that lives in your pocket: chat works with no internet once a model is downloaded, and the same device can act as a small private AI server for other apps at home.',
          },
        ],
        items: [
          'Reviewed version: 2.4.1, the latest release (22 December 2026) according to the [App Store listing](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); first released 14 July 2026.',
          'Price: free download; MLXHub Plus is listed at $6.99 per month, $44.99 per year and $229.99 lifetime (US storefront, 22 December 2026). The developer said on 19 October 2026 that chat is unlimited on the free tier with up to two downloaded models; check the in-app paywall.',
          'Platform: iOS and iPadOS 26.0 or later on an A14, M1 or newer chip; the developer says RAM only decides which models fit.',
          'Notable features: LAN server (OpenAI- and Ollama-compatible), multi-device model splitting, tools and skills, image generation, Hugging Face mirrors; per the official site, the server and mesh need Plus.',
          'Founder-reviewed: the developer supplied comments and corrections, shown under From the Maker.',
          'Openness: closed source; no public repository was found.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'Get MLXHub',
        content: [
          '**MLXHub is distributed through the Apple App Store.** The download is 116 MB and the app is a free download with in-app purchases.',
          'This review is a companion to PromptQuorum\'s [Local LLM Software Directory](/directory), which lists MLXHub alongside other mobile and desktop local AI tools.',
        ],
        columns: ['Channel', 'Get It'],
        rows: [
          {
            'Channel': 'Apple App Store',
            'Get It': '[MLXHub: Local AI & LLM Server on the App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'Channel': 'Official site',
            'Get It': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'Channel': 'Privacy policy',
            'Get It': '[MLXHub privacy policy](https://mlxhub.app/privacy)',
          },
        ],
        note: 'No public source repository was found. There is no Android build; the listing covers Apple platforms only.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub at a Glance',
        columns: ['Attribute', 'MLXHub'],
        rows: [
          { 'Attribute': 'Platform', 'MLXHub': 'iOS, iPadOS (26.0+)' },
          { 'Attribute': 'Price', 'MLXHub': 'Free, in-app purchases' },
          { 'Attribute': 'License', 'MLXHub': 'Closed source' },
          { 'Attribute': 'Works offline', 'MLXHub': 'Chat works offline once a model is downloaded' },
          { 'Attribute': 'In-app model downloads', 'MLXHub': 'Yes, from Hugging Face' },
          { 'Attribute': 'Image input', 'MLXHub': 'Yes, vision-language models' },
          { 'Attribute': 'Local API server', 'MLXHub': 'Yes, OpenAI-compatible on your LAN' },
          { 'Attribute': 'Voice input / output', 'MLXHub': 'Yes, Voice Mode and Voice Center' },
          { 'Attribute': 'Image generation', 'MLXHub': 'Yes, 512 px free, up to 1280 px with Plus' },
          { 'Attribute': 'Apple on-device model', 'MLXHub': 'Yes, on Apple Intelligence devices' },
        ],
        note: 'Attributes follow the mobile-chat comparison used in the Local LLM Software Directory. They come from the App Store listing and official site, which do not cover every feature. Model downloads, web search, the LAN server and the mesh need a network connection or other devices.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'What MLXHub Is',
        content: [
          '**MLXHub is an on-device model runner first and a chat client second.** The listing pitches "private offline chat & tools" and says it lets you "run supported larger models and serve chat and embeddings across your local network". The official site says it is built natively in Swift on mlx-swift, Apple\'s MLX framework for Apple silicon.',
          'It is published by Juan Colilla, with the copyright line "DreamFoundries EU". Do not confuse it with [mlxhub.ai](https://mlxhub.ai/), a separate app that describes itself as a free macOS download and names a different builder. The listing shows version 2.4.1 released on 22 December 2026 as the latest update (first release: 14 July 2026).',
          'This review draws on the App Store listing and the official site only. It does not include hands-on testing, so speed, stability and answer quality are not rated here.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setup is an App Store install, then a model download from Hugging Face.** The listing does not document the first-run flow, so the steps below follow what the listing and site state.',
        ],
        numberedItems: [
          {
            title: 'Check device and OS',
            whyItMatters: 'The listing requires iOS or iPadOS 26.0 or later, and the developer says any device with an A14 or M1 chip or newer works, with RAM deciding which models fit.',
          },
          {
            title: 'Install MLXHub',
            whyItMatters: 'Get it from the [App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); the download is 116 MB.',
          },
          {
            title: 'Download a model',
            whyItMatters: 'Pick an open model from the in-app Hugging Face catalog. The app indicates whether it fits, but Hugging Face metadata is sometimes inconsistent.',
          },
          {
            title: 'Chat, then optionally turn on the LAN server',
            whyItMatters: 'Once a model is downloaded, chat works with no connection. The LAN server is optional and lets other apps on your Wi-Fi use the loaded models.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**MLXHub\'s selling point is breadth around the model runner.** Everything below comes from the App Store listing and the official site.',
        ],
        items: [
          '**Models.** Downloads open text and vision-language models from Hugging Face; the listing names Qwen3.6 35B-A3B, Bonsai 2 27B and Gemma models. Text-only chats load vision components only when needed, to save memory.',
          '**Memory and skills.** A memory system keeps facts from conversations, and you can create reusable custom skills.',
          '**Native tools.** Predefined tools reach Apple frameworks such as Calendar, Reminders, Health, Photos and the music library; the listing gives no detail on what each tool can do.',
          '**Speed and fit.** KV caching speeds up multi-turn chats, and a RAM stress test benchmarks your device\'s memory headroom before you load a model.',
          '**Model switching and mirrors.** Switch between text and vision models mid-conversation, and use a community Hugging Face mirror when Hugging Face is blocked.',
          '**Large-model streaming.** The listing mentions NAND expert streaming for larger models such as Qwen3.6 35B-A3B, without further detail.',
          '**Languages.** The interface is available in English and 11 other languages; the App Store listing names Arabic, Chinese (Simplified and Traditional), French, German, Greek, Hindi, Japanese, Korean, Russian, Spanish and Turkish. Portuguese is not listed.',
          '**Images and voice.** The developer describes Voice Mode and Voice Center, image generation and Apple Neural Engine support, added in 2.3.0 (developer statement, not tested here). The official site FAQ says images are limited to 512 px on the free tier and go up to 1280 px with Plus.',
          '**Apple on-device model.** The listing says Apple\'s on-device model is also available on Apple Intelligence devices.',
          '**Web search.** An optional tool; the privacy policy says the query text goes to DuckDuckGo, or to 360 Search if you select it.',
          '**Optional benchmark.** The site describes a benchmark whose result can feed a public ranking stored in Apple CloudKit; read the privacy policy before publishing a result.',
          '**New in 2.4.1 (22 December 2026).** The App Store release notes list more compatible models (including more Gemma 4 versions and MiniCPM5 MoE), smoother streaming, clearer tool cards, download-error fixes and, for some of the largest models, running on devices where they do not fit entirely in memory. They also say the local server now supports tool calls. These are release-note statements; this review has not tested them.',
          '**New in 2.4.0 (7 December 2026).** The App Store version history describes using an external SSD to keep models that do not fit on the device, rotating or editing the server\'s API key, refined Tailscale support including remote meshes that share inference across devices, and several stability fixes. It also says MLXHub will no longer be available on the App Store in mainland China and that the app explains what this means for purchases. These are release-note statements; this review has not tested them.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'LAN Server and Distributed Inference',
        content: [
          '**The LAN server turns your device into a small OpenAI- and Ollama-compatible endpoint.** According to the official site (read 22 December 2026) it offers OpenAI-style routes (/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models) and Ollama-style routes (/api/chat, /api/generate, /api/embed, /api/tags), listens on port 8080 by default, announces itself through Bonjour and serves a web chat page to any browser on the same network. According to the privacy policy, an API key you generate in the app can optionally protect the server; only local-network connections are answered, and the server runs only while MLXHub is open in the foreground. The 2.4.1 release notes add tool-call support to the server.',
          '**Distributed inference pools several of your own devices.** One device hosts and the others join, each taking a slice of the model\'s layers, so a model that none of them fits alone can load. The site says the devices are paired and the traffic encrypted, and that nothing leaves the network. Throughput over Wi-Fi is not published, so expect it to be slower than a single device that fits the model.',
          '**Both the LAN server and mesh creation are paid features.** The developer says the advanced features need a Plus purchase, while anyone can use the app without paying, for example as a stand-in when a cloud assistant is down or on a plane.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Device Requirements',
        content: [
          '**MLXHub requires iOS or iPadOS 26.0 or later and a device with an A14 or M1 chip or newer.** RAM only decides which models you can run. The App Store listing also shows macOS 26.0 (Apple M1 or later) and visionOS 26.0 availability for the same app, without describing a separate desktop version.',
          'RAM is still the practical limit for model size. According to the official site FAQ, Apple enforces stricter app memory limits on iPhone than on iPad, so larger models fit more often on an iPad. The site warns that a model that does not fit can occasionally still be downloaded, and that the app tries to stop it loading before iOS shuts the app down, without a guarantee.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Pricing and Privacy',
        content: [
          '**MLXHub is a free download, with MLXHub Plus listed at $6.99 per month, $44.99 per year and $229.99 lifetime (US App Store, read 22 December 2026).** According to the official site FAQ, Plus adds the LAN server, hosting a model across devices, Skills, tools that change data and larger images (up to 1280 px; 512 px is free). On 19 October 2026 the developer also named more than two downloaded models, themes and icons and all future features, and said the free tier allows unlimited chat with up to two downloaded models; the current site does not repeat those points, so check the in-app paywall before relying on one. Models download free from Hugging Face, with no per-token fees.',
          'The LAN Server can also be bought on its own for $34.49; the developer said on 19 October 2026 that this amount is credited toward the lifetime purchase, and the listing shows a second lifetime price of $195.99 (against $229.99). Prices come from the US storefront; other storefronts show other amounts, and prices can change.',
          '**Privacy, according to the developer\'s policy dated 9 November 2026 (version 2.3.1):** inference runs on the device and no MLXHub account is required. Pseudonymous analytics and diagnostics are on by default at the Anonymous level; Settings offers Off, Anonymous and Extended, and Off stops analytics from being sent (purchase processing still contacts RevenueCat). They use a persistent random identifier, which is also used for purchase entitlements through RevenueCat, and the analytics provider PostHog (EU) infers an approximate location from the IP address. The policy says conversation content, prompts, answers, memories and tool inputs and results are never part of analytics, and that no advertising identifier is used. Optional features contact other services: Hugging Face and ModelScope for downloads, DuckDuckGo or 360 Search for web search, Apple services, and Kickstart Exchange, named for a banner shown only if no purchase has been made.',
          'The app is closed source and this review did not inspect network traffic, so the privacy claims are the developer\'s own. If you enable the LAN server, the data on it is as private as your Wi-Fi network.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Juan Colilla of DreamFoundries, the developer of MLXHub, reviewed this page and shared the following about why he built the app. It is presented as the developer\'s own words, lightly edited for readability, not as PromptQuorum\'s independent editorial assessment:',
          '"I am a tech enthusiast, and I love what AI brings to us. I am an open-weights AI supporter; I think it is a technology that cannot and should not be withheld from people, because it is a differentiating factor nowadays.',
          'I also love Apple devices, as I have been an iOS engineer since 2018. Even though there were apps that brought local inference to iPhones and iPads, I knew there could be much more for those devices. Apps with a fixed model catalog make you wait for an update before you can use a new model, and custom models like SuperGemma 4 Obliterated are out of the question. Other apps that allowed free access to Hugging Face used only GGUF, not taking advantage of Apple\'s MLX development.',
          'So that is why I built MLXHub: I want it to be the best app for running MLX models on Apple devices, taking full advantage of the hardware, able to use every compatible model (SwissAI Apertus 1.5 from Europe, IFM K2-Horizon from the United Arab Emirates, SuperGemma 4 uncensored) and even models you would never think would fit, like Qwen3.6 35B-A3B through NAND streaming.',
          'MLXHub represents freedom for me, and that is the philosophy I have in mind when I develop it. That is why most users can use it entirely for free; the limitations that exist are few and only for advanced users, like the server or tools that change things, so they support the time, resources and effort invested in the development.',
          'In the latest update, 2.3.0, MLXHub includes an entity that is the visual representation of the system, and a Voice Center, so your iPad can act as your home AI server while replying to your questions. Something similar to Apple Home, but more techie. I have also introduced Voice Mode, image generation, Apple Neural Engine support and benchmarking tools, for free. I want MLXHub to be the reliable assistant for everyone: it works offline, it is fast, it is beautiful, and it is the reference for how any iOS device works with local AI models."',
        ],
        note: '— Juan Colilla, developer (DreamFoundries), comments received on 19 October 2026 (version 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Offline MLX inference',
            'What it means in real use': 'Chat with open models with no connection, using Apple\'s own framework.',
            'Limitation / caveat': 'Needs iOS 26 and an A14 or M1 chip; RAM caps model size.',
          },
          {
            'Benefit': 'LAN server',
            'What it means in real use': 'Other apps and browsers on your Wi-Fi can use the loaded models.',
            'Limitation / caveat': 'Plus per the site; runs only while the app is open',
          },
          {
            'Benefit': 'Multi-device splitting',
            'What it means in real use': 'Load a model that no single device of yours can hold.',
            'Limitation / caveat': 'Paid (Plus); speed over Wi-Fi is undocumented; needs several devices.',
          },
          {
            'Benefit': 'Tools, memory and skills',
            'What it means in real use': 'Reach Calendar, Reminders and Health from a chat.',
            'Limitation / caveat': 'Tools that change things are Plus; the listing gives no per-tool detail.',
          },
          {
            'Benefit': 'Free to start',
            'What it means in real use': 'Unlimited free chat per the developer; no per-token fees.',
            'Limitation / caveat': 'Two models free (developer); Plus up to $229.99 lifetime',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub vs. Alternatives',
        columns: ['App', 'Platforms', 'Price and license', 'Model source', 'Key difference'],
        rows: [
          {
            'App': 'MLXHub',
            'Platforms': 'iOS, iPadOS',
            'Price and license': 'Freemium, closed source',
            'Model source': 'Hugging Face (MLX)',
            'Key difference': 'LAN server and multi-device model splitting; not open source',
          },
          {
            'App': '[Locally AI](/power-local-llm/locally-ai-review)',
            'Platforms': 'iOS, Mac',
            'Price and license': 'Free download, closed source',
            'Model source': 'In-app model catalog',
            'Key difference': 'Simpler per listing; LM Link preview per ifun.de',
          },
          {
            'App': '[Private Mind](/power-local-llm/private-mind-review)',
            'Platforms': 'iOS, Android',
            'Price and license': 'Free, MIT',
            'Model source': 'Hugging Face downloads',
            'Key difference': 'Open source and on Android too; no LAN server is listed',
          },
          {
            'App': '[Oscilla](/power-local-llm/oscilla-review)',
            'Platforms': 'iOS',
            'Price and license': 'Free, closed source',
            'Model source': '40+ in-app models',
            'Key difference': 'Larger fixed catalog; runtime not named',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iOS, Android',
            'Price and license': 'Free, MIT',
            'Model source': 'GGUF models',
            'Key difference': 'Open source, llama.cpp-based, cross-platform',
          },
        ],
        note: 'Platform, price, and feature details for third-party apps change frequently. Verify current specifics on each app\'s own listing before deciding. LM Link is described by ifun.de (June 2026) as a preview feature for reaching models on your computer; check Locally AI\'s listing for its current status. "Simpler" follows each app\'s own listing.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use MLXHub',
        items: [
          '**iPad and recent iPhone owners who want the largest models their device can hold.** MLX, streaming and device pooling all target that limit.',
          '**Tinkerers who want a pocket AI server.** The OpenAI-compatible LAN endpoint lets scripts and other apps on your network use the device.',
          '**People with several Apple devices.** Multi-device splitting is the feature that most alternatives do not list.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use MLXHub',
        items: [
          '**Anyone who needs open source.** The code is not public; [Private Mind](/power-local-llm/private-mind-review) and [PocketPal AI](/power-local-llm/pocketpal-ai-review) are open source.',
          '**Android users.** Only Apple platforms are listed; PocketPal AI and Private Mind both run on Android.',
          '**Devices below iOS 26 or older than an A14 or M1 chip.** The listing and the developer set those floors.',
          '**Anyone who wants the LAN server or the mesh for free.** According to the official site, the server and hosting a model across devices need Plus. The developer said on 19 October 2026 that the free tier is limited to two downloaded models; the in-app paywall shows the current limit.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MLXHub free?',
            a: 'It is a free download with in-app purchases: MLXHub Plus at $6.99 per month, $44.99 per year or $229.99 lifetime on the US App Store (read 22 December 2026). The developer said on 19 October 2026 that chat is unlimited on the free tier with up to two downloaded models.',
          },
          {
            q: 'What does MLXHub Plus unlock?',
            a: 'According to the official site: the LAN server, hosting a model across devices, Skills, tools that change data and larger images (up to 1280 px). The developer added on 19 October 2026: more than two downloaded models, themes and icons, and future features. The LAN Server is also sold separately for $34.49.',
          },
          {
            q: 'Which devices can run MLXHub?',
            a: 'Any iPhone or iPad on iOS or iPadOS 26.0 or later with an A14 or M1 chip or newer. RAM does not set a minimum; it decides which models fit.',
          },
          {
            q: 'Who makes MLXHub?',
            a: 'Juan Colilla, with the copyright line "DreamFoundries EU". The mlxhub.ai app is a different product; its own site describes it as a macOS app.',
          },
          {
            q: 'Does MLXHub send my chats anywhere?',
            a: 'The site says inference runs on the device. According to the privacy policy (9 November 2026), pseudonymous analytics and diagnostics are on by default and can be set to Off in Settings; the policy says conversation content is never part of them. Web search, if you use it, sends the query text to DuckDuckGo or 360 Search.',
          },
          {
            q: 'Does MLXHub work on Android?',
            a: 'No. The listing covers iPhone, iPad and, per the store, Apple M1 Macs and Apple Vision Pro compatibility only.',
          },
          {
            q: 'Which models can I run?',
            a: 'Open MLX-format text and vision models from Hugging Face. The listing names Qwen3.6 35B-A3B, Bonsai 2 27B and Gemma models.',
          },
          {
            q: 'Can I run MLX models on an iPhone with MLXHub?',
            a: 'Yes, on an iPhone or iPad with iOS or iPadOS 26.0 or later and an A14, M1 or newer chip; RAM decides which models fit. The developer says Qwen3.6 35B-A3B (about 20 GB) runs on an iPhone 17 Pro Max with 12 GB through expert streaming; that is a developer statement and was not tested here. As third-party data, a dev.to test (a single iPhone 17 Pro, iOS 26.4.2, median of three cold runs, 128-token chat) measured 61.2 tokens per second for Qwen 3.5 2B and 47.5 for Gemma 4 E2B on the MLX Swift runtime; it measures the runtime, not MLXHub itself.',
          },
          {
            q: 'Does the MLXHub server keep running in the background?',
            a: 'According to the official site it runs only while MLXHub is open in the foreground, so other apps can reach it only while the app is open. It answers local-network connections only; per the privacy policy, an API key generated in the app can optionally protect it.',
          },
          {
            q: 'Can MLXHub use Apple\'s on-device model?',
            a: 'According to the App Store listing, Apple\'s on-device model is also available on Apple Intelligence devices. Apple\'s own list shows which devices qualify; this review has not tested it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'MLXHub is a good fit on paper for someone with a recent iPad or iPhone who wants offline MLX chat plus the option to use the device as a local endpoint or to pool several devices for a bigger model.',
          'The caveats are transparency and maturity: the app is closed source, the listing does not detail Plus (the official site and the developer do), the speed of multi-device splitting is not published, analytics are on by default (Settings can turn them off), and the US listing showed 16 ratings with a 4.3 average on 22 December 2026, a small sample. The 2.3.0 additions are the developer\'s description and the 2.4.1 changes come from the release notes; neither has been tested here.',
          'If you want open source, start with [Private Mind](/power-local-llm/private-mind-review). If you want the LAN server or multi-device splitting, try MLXHub\'s free tier first; both are paid Plus features per the developer.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MLXHub: Local AI & LLM Server on the App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — version 2.4.1, release date, release notes, price, size, ratings and developer, read 22 December 2026.',
          '[MLXHub official site](https://mlxhub.app) — feature descriptions, LAN server routes, Plus details and FAQ, read 22 December 2026.',
          '[MLXHub privacy policy](https://mlxhub.app/privacy) — analytics, identifier, third parties and web search; dated 9 November 2026 (version 2.3.1).',
          'Developer comment and corrections from Juan Colilla (DreamFoundries), received 19 October 2026 — Plus features, device requirements, 2.3.0 pricing and the From the Maker text.',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — third-party runtime benchmark on a single device.',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — German report on LM Link in Locally AI, 5 June 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a freemium on-device app for iPhone, iPad and Mac.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.',
          '[Oscilla Review](/power-local-llm/oscilla-review) — an iOS app with a fixed catalog of on-device models.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — open-source on-device chat for iOS and Android.',
          '[mlx-serve Review](/power-local-llm/mlx-serve-review) — a native inference server for Apple silicon Macs.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
          '[Local AI on iPhone guide](/power-local-llm/local-ai-on-iphone-guide) — what is possible on an iPhone and which apps cover it.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-de.webp',
    title: 'MLXHub-Rezension: MLX-Chat auf dem Gerät und LAN-Server für iPhone und iPad',
    seoTitle: 'MLXHub-Rezension: MLX-Chat und LAN-Server auf dem iPhone',
    intro:
      'MLXHub ist eine iPhone- und iPad-App, die offene Modelle mit Apples MLX-Framework direkt auf dem Gerät ausführt, sie anderen Apps in Ihrem Netzwerk bereitstellen kann und ein großes Modell auf mehrere Ihrer eigenen Geräte verteilen kann. Diese Rezension beschreibt, was der App-Store-Eintrag und die offizielle Website dokumentieren, was unklar bleibt und wie MLXHub im Vergleich zu anderen lokalen KI-Apps für iOS abschneidet.',
    metaDescription:
      'MLXHub-Rezension: iPhone- und iPad-App, die MLX-Modelle lokal ausführt, per LAN-Server anbietet und Modelle auf Geräte verteilt. Preise, Datenschutz.',
    twitterDescription:
      'MLXHub-Rezension: eine Freemium-App für iOS/iPadOS, die MLX-Modelle offline ausführt, über Ihr LAN bereitstellt und große Modelle auf Geräte verteilt. Anforderungen, Preise, was Plus freischaltet, Datenschutz, Grenzen, Kommentare des Entwicklers.',
    audience:
      'iPhone- und iPad-Nutzer, die offene Modelle offline ausführen und das Gerät optional als lokalen OpenAI-kompatiblen Endpunkt nutzen möchten — behandelt Funktionen, Anforderungen, Preise, Datenschutz, Grenzen und Alternativen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLXHub Rezension',
    targetKeywords: [
      'mlxhub test',
      'mlxhub ios app',
      'mlx iphone llm app',
      'llm offline auf iphone ausführen',
      'openai kompatibler server iphone',
      'verteilte inferenz iphone ipad',
      'mlx swift app',
      'lokale ki app ipad',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub ist eine kostenlos ladbare iPhone- und iPad-App mit In-App-Käufen (Closed Source), die offene MLX-Modelle offline ausführt, sie über eine OpenAI- und Ollama-kompatible API im WLAN bereitstellen und ein Modell auf Ihre Geräte verteilen kann. Diese Rezension behandelt Version 2.4.1.**',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich MLXHub für lokale KI auf dem iPhone oder iPad?',
        answer:
          'Ja, wenn Sie ein iPhone oder iPad unter iOS 26 mit A14- oder M1-Chip oder neuer haben und Offline-Chat nutzen möchten, optional mit LAN-Endpunkt oder Modellaufteilung auf mehrere Geräte. Der RAM entscheidet nur darüber, welche Modelle passen. Verzichten Sie darauf, wenn Sie Open Source, Android oder einen kostenlosen LAN-Server brauchen: Der Code ist nicht öffentlich, und laut Entwickler sind Server und Mesh kostenpflichtige Plus-Funktionen. Laut ihren Einträgen sind Locally AI und Private Mind einfachere On-Device-Alternativen.',
        bullets: [
          'Kostenloser Download mit In-App-Käufen: Plus für 5,99 € pro Monat, 39,99 € pro Jahr oder 199,99 € einmalig (deutscher App Store, gelesen am 22. Dezember 2026).',
          'Laut Entwickler ist der Chat in der kostenlosen Stufe unbegrenzt, mit bis zu zwei heruntergeladenen Modellen; Server, Tools, Skills und Mesh erfordern Plus.',
          'Führt offene Text- und Vision-Modelle über mlx-swift auf dem Gerät aus; die Modelle stammen von Hugging Face.',
          'Optionaler LAN-Server mit OpenAI-Routen (/v1/chat/completions, /v1/embeddings, /v1/images/generations u. a.) und Ollama-Routen; er antwortet nur, solange die App geöffnet ist.',
          'Verteilte Inferenz teilt ein Modell auf Ihre eigenen gekoppelten Geräte im selben Netzwerk auf.',
          'Benötigt iOS oder iPadOS 26.0 oder neuer auf einem A14-, M1- oder neueren Chip; der RAM entscheidet, welche Modelle passen.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'MLXHub herunterladen', anchor: 'get-it' },
      { label: 'MLXHub im Überblick', anchor: 'at-a-glance' },
      { label: 'Was MLXHub ist', anchor: 'what-is-mlxhub' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'LAN-Server und verteilte Inferenz', anchor: 'lan-and-distributed' },
      { label: 'Geräteanforderungen', anchor: 'requirements' },
      { label: 'Preise und Datenschutz', anchor: 'privacy' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'MLXHub vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer MLXHub nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer MLXHub nicht nutzen sollte', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MLXHub des Entwicklers Juan Colilla, der diese Seite geprüft hat, ist eine Freemium-App für iPhone und iPad, die offene Modelle mit Apples MLX-Framework offline ausführt, sie Ihrem Netzwerk bereitstellt und ein Modell auf mehrere Ihrer Geräte verteilen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie es sich als Modell-Runner für die Hosentasche vor: Der Chat funktioniert ohne Internet, sobald ein Modell heruntergeladen ist, und dasselbe Gerät kann für andere Apps zu Hause als kleiner privater KI-Server dienen.',
          },
        ],
        items: [
          'Geprüfte Version: 2.4.1, laut [App-Store-Eintrag](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) zuletzt aktualisiert am 22. Dezember 2026; erste Veröffentlichung am 14. Juli 2026.',
          'Preis: kostenloser Download; MLXHub Plus kostet laut deutschem App Store 5,99 € pro Monat, 39,99 € pro Jahr und 199,99 € einmalig (Stand 22. Dezember 2026). Der Entwickler sagte am 19. Oktober 2026, der Chat sei in der kostenlosen Stufe mit bis zu zwei heruntergeladenen Modellen unbegrenzt; prüfen Sie die Paywall in der App.',
          'Plattform: iOS und iPadOS 26.0 oder neuer auf einem A14-, M1- oder neueren Chip; laut Entwickler entscheidet der RAM nur darüber, welche Modelle passen.',
          'Wichtige Funktionen: LAN-Server (OpenAI- und Ollama-kompatibel), Modellaufteilung über mehrere Geräte, Werkzeuge und Skills, Bildgenerierung, Hugging-Face-Spiegel; laut offizieller Website benötigen Server und Mesh Plus.',
          'Vom Entwickler geprüft: Der Entwickler hat Kommentare und Korrekturen geliefert, nachzulesen unter „Vom Entwickler".',
          'Offenheit: nicht quelloffen; es wurde kein öffentliches Repository gefunden.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'MLXHub herunterladen',
        content: [
          '**MLXHub wird über den Apple App Store vertrieben.** Der Download umfasst 116 MB, und die App lässt sich kostenlos laden, mit In-App-Käufen.',
          'Diese Rezension ist ein Begleitartikel zum [Verzeichnis lokaler LLM-Software](/de/directory) von PromptQuorum, das MLXHub neben anderen mobilen und Desktop-Tools für lokale KI listet.',
        ],
        columns: ['Kanal', 'Download'],
        rows: [
          {
            'Kanal': 'Apple App Store',
            'Download': '[MLXHub: Local AI & LLM Server im App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'Kanal': 'Offizielle Website',
            'Download': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'Kanal': 'Datenschutzerklärung',
            'Download': '[Datenschutzerklärung von MLXHub](https://mlxhub.app/privacy)',
          },
        ],
        note: 'Es wurde kein öffentliches Quellcode-Repository gefunden. Es gibt keine Android-Version; der Eintrag deckt nur Apple-Plattformen ab.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub im Überblick',
        columns: ['Merkmal', 'MLXHub'],
        rows: [
          { 'Merkmal': 'Plattform', 'MLXHub': 'iOS, iPadOS (26.0+)' },
          { 'Merkmal': 'Preis', 'MLXHub': 'Kostenlos, In-App-Käufe' },
          { 'Merkmal': 'Lizenz', 'MLXHub': 'Closed Source' },
          { 'Merkmal': 'Offline nutzbar', 'MLXHub': 'Chat offline, sobald ein Modell geladen ist' },
          { 'Merkmal': 'Modell-Downloads in der App', 'MLXHub': 'Ja, von Hugging Face' },
          { 'Merkmal': 'Bildeingabe', 'MLXHub': 'Ja, Vision-Language-Modelle' },
          { 'Merkmal': 'Lokaler API-Server', 'MLXHub': 'Ja, OpenAI-kompatibel im LAN' },
          { 'Merkmal': 'Spracheingabe / -ausgabe', 'MLXHub': 'Ja, Voice Mode und Voice Center' },
          { 'Merkmal': 'Bildgenerierung', 'MLXHub': 'Ja, 512 px gratis, bis 1280 px mit Plus' },
          { 'Merkmal': 'Apples On-Device-Modell', 'MLXHub': 'Ja, auf Geräten mit Apple Intelligence' },
        ],
        note: 'Die Merkmale folgen dem Vergleichsschema für mobile Chat-Apps im Verzeichnis lokaler LLM-Software. Sie stammen aus dem App-Store-Eintrag und der offiziellen Website, die nicht jede Funktion abdecken. Modell-Downloads, Websuche, LAN-Server und Mesh benötigen eine Netzwerkverbindung oder weitere Geräte.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'Was MLXHub ist',
        content: [
          '**MLXHub ist zuerst ein Modell-Runner auf dem Gerät und erst in zweiter Linie ein Chat-Client.** Der englischsprachige Eintrag wirbt mit „private offline chat & tools" und sagt, die App lasse Sie „run supported larger models and serve chat and embeddings across your local network" (Zitate aus dem englischen Eintrag). Laut offizieller Website ist sie nativ in Swift auf mlx-swift gebaut, Apples MLX-Framework für Apple silicon.',
          'Veröffentlicht wird sie von Juan Colilla, mit dem Copyright-Vermerk „DreamFoundries EU". Verwechseln Sie sie nicht mit [mlxhub.ai](https://mlxhub.ai/), einer separaten App, die sich selbst als kostenloser macOS-Download beschreibt und einen anderen Entwickler nennt. Der Eintrag zeigt Version 2.4.1 vom 22. Dezember 2026 als jüngstes Update (Erstveröffentlichung: 14. Juli 2026).',
          'Diese Rezension stützt sich ausschließlich auf den App-Store-Eintrag und die offizielle Website. Praktische Tests sind nicht enthalten, daher werden Geschwindigkeit, Stabilität und Antwortqualität hier nicht bewertet.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung besteht aus einer Installation über den App Store und anschließend einem Modell-Download von Hugging Face.** Der Eintrag dokumentiert den ersten Start nicht, daher folgen die Schritte unten dem, was Eintrag und Website angeben.',
        ],
        numberedItems: [
          {
            title: 'Gerät und Betriebssystem prüfen',
            whyItMatters: 'Der Eintrag setzt iOS oder iPadOS 26.0 oder neuer voraus, und laut Entwickler genügt jedes Gerät mit A14- oder M1-Chip oder neuer; der RAM entscheidet, welche Modelle passen.',
          },
          {
            title: 'MLXHub installieren',
            whyItMatters: 'Laden Sie die App im [App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) herunter; der Download umfasst 116 MB.',
          },
          {
            title: 'Ein Modell herunterladen',
            whyItMatters: 'Wählen Sie ein offenes Modell aus dem Hugging-Face-Katalog in der App. Die App zeigt an, ob es passt, doch die Metadaten von Hugging Face sind mitunter widersprüchlich.',
          },
          {
            title: 'Chatten, dann optional den LAN-Server einschalten',
            whyItMatters: 'Sobald ein Modell heruntergeladen ist, funktioniert der Chat ohne Verbindung. Der LAN-Server ist optional und lässt andere Apps in Ihrem WLAN die geladenen Modelle nutzen.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**MLXHubs Stärke ist die Breite rund um den Modell-Runner.** Alles Folgende stammt aus dem App-Store-Eintrag und der offiziellen Website.',
        ],
        items: [
          '**Modelle.** Lädt offene Text- und Vision-Language-Modelle von Hugging Face herunter; der Eintrag nennt Qwen3.6 35B-A3B, Bonsai 2 27B und Gemma-Modelle. Reine Text-Chats laden Vision-Komponenten nur bei Bedarf, um Speicher zu sparen.',
          '**Gedächtnis und Skills.** Ein Gedächtnissystem behält Fakten aus Unterhaltungen, und Sie können wiederverwendbare eigene Skills anlegen.',
          '**Native Tools.** Vordefinierte Tools greifen auf Apple-Frameworks wie Kalender, Erinnerungen, Health, Fotos und die Musikbibliothek zu; der Eintrag gibt keine Details dazu, was die einzelnen Tools können.',
          '**Tempo und Passform.** KV-Caching beschleunigt Chats über mehrere Runden, und ein RAM-Stresstest misst den Speicherspielraum Ihres Geräts, bevor Sie ein Modell laden.',
          '**Modellwechsel und Mirrors.** Wechseln Sie mitten im Gespräch zwischen Text- und Vision-Modellen und nutzen Sie einen Community-Mirror von Hugging Face, wenn Hugging Face blockiert ist.',
          '**Streaming großer Modelle.** Der Eintrag erwähnt NAND-Expert-Streaming für größere Modelle wie Qwen3.6 35B-A3B, ohne weitere Details.',
          '**Sprachen.** Die Oberfläche gibt es auf Englisch und in 11 weiteren Sprachen; der App-Store-Eintrag nennt Arabisch, Chinesisch (vereinfacht und traditionell), Französisch, Deutsch, Griechisch, Hindi, Japanisch, Koreanisch, Russisch, Spanisch und Türkisch. Portugiesisch ist nicht aufgeführt.',
          '**Bilder und Sprache.** Der Entwickler beschreibt Voice Mode und Voice Center, Bildgenerierung und Unterstützung der Apple Neural Engine, eingeführt mit 2.3.0 (Angabe des Entwicklers, hier nicht getestet). Laut FAQ der offiziellen Website sind Bilder in der kostenlosen Stufe auf 512 px begrenzt, mit Plus bis 1280 px.',
          '**Apples On-Device-Modell.** Auf Geräten mit Apple Intelligence lässt sich laut Eintrag auch Apples On-Device-Modell nutzen.',
          '**Websuche.** Ein optionales Werkzeug; laut Datenschutzerklärung geht der Suchtext an DuckDuckGo oder, wenn Sie es auswählen, an 360 Search.',
          '**Optionaler Benchmark.** Die Website beschreibt einen Benchmark, dessen Ergebnis in eine öffentliche Rangliste über Apple CloudKit eingehen kann; lesen Sie vor dem Veröffentlichen eines Ergebnisses die Datenschutzerklärung.',
          '**Neu in 2.4.1 (22. Dezember 2026).** Die Release Notes im App Store nennen mehr kompatible Modelle (darunter weitere Gemma-4-Versionen und MiniCPM5 MoE), flüssigeres Streaming, klarere Tool-Karten, Korrekturen bei Download-Fehlern und, für einige der größten Modelle, den Betrieb auf Geräten, in deren Speicher sie nicht vollständig passen. Außerdem unterstützt der lokale Server nun Tool-Aufrufe. Das sind Angaben aus den Release Notes; diese Rezension hat sie nicht getestet.',
          '**Neu in 2.4.0 (7. Dezember 2026).** Der Versionsverlauf im App Store nennt die Nutzung einer externen SSD für Modelle, die nicht auf das Gerät passen, das Rotieren oder Bearbeiten des API-Schlüssels des Servers, verfeinerte Tailscale-Unterstützung samt entfernten Meshes, die die Inferenz auf mehrere Geräte verteilen, sowie mehrere Stabilitätskorrekturen. Außerdem heißt es dort, MLXHub werde im App Store in Festlandchina nicht mehr verfügbar sein, und die App erkläre, was das für Käufe bedeutet. Das sind Angaben aus den Release Notes; diese Rezension hat sie nicht getestet.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'LAN-Server und verteilte Inferenz',
        content: [
          '**Der LAN-Server macht Ihr Gerät zu einem kleinen OpenAI- und Ollama-kompatiblen Endpunkt.** Laut offizieller Website (gelesen am 22. Dezember 2026) bietet er OpenAI-Routen (/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models) und Ollama-Routen (/api/chat, /api/generate, /api/embed, /api/tags), lauscht standardmäßig auf Port 8080, meldet sich per Bonjour und liefert jedem Browser im selben Netzwerk eine Web-Chat-Seite. Laut Datenschutzerklärung lässt sich der Server optional mit einem in der App erzeugten API-Schlüssel schützen; beantwortet werden nur Verbindungen aus dem lokalen Netzwerk, und der Server läuft nur, solange MLXHub im Vordergrund geöffnet ist. Die Release Notes von 2.4.1 nennen Unterstützung für Tool-Aufrufe im Server.',
          '**Verteilte Inferenz bündelt mehrere Ihrer eigenen Geräte.** Ein Gerät fungiert als Host, die anderen schließen sich an und übernehmen jeweils einen Teil der Modellschichten, sodass sich ein Modell laden lässt, das auf keines davon allein passt. Die Website nennt die Geräte gekoppelt und den Datenverkehr verschlüsselt und gibt an, dass nichts das Netzwerk verlässt. Der Durchsatz über WLAN ist nicht veröffentlicht; rechnen Sie daher damit, dass es langsamer ist als auf einem einzelnen Gerät, auf das das Modell passt.',
          '**LAN-Server und Mesh-Erstellung sind kostenpflichtige Funktionen.** Der Entwickler sagt, die erweiterten Funktionen erfordern einen Plus-Kauf, während sich die App ohne Zahlung nutzen lässt, etwa als Ersatz, wenn ein Cloud-Assistent ausfällt oder im Flugzeug.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Geräteanforderungen',
        content: [
          '**MLXHub setzt iOS oder iPadOS 26.0 oder neuer und ein Gerät mit A14- oder M1-Chip oder neuer voraus.** Der RAM entscheidet nur darüber, welche Modelle Sie ausführen können. Der App-Store-Eintrag zeigt für dieselbe App außerdem die Verfügbarkeit für macOS 26.0 (Apple M1 oder neuer) und visionOS 26.0, ohne eine eigene Desktop-Version zu beschreiben.',
          'Der RAM bleibt die praktische Grenze für die Modellgröße. Laut FAQ der offiziellen Website setzt Apple auf dem iPhone strengere Speichergrenzen für Apps durch als auf dem iPad, daher passen größere Modelle häufiger auf ein iPad. Die Website warnt, dass sich ein Modell, das nicht passt, mitunter dennoch herunterladen lässt, und dass die App versucht, das Laden zu verhindern, bevor iOS die App beendet, ohne dass dies garantiert ist.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preise und Datenschutz',
        content: [
          '**MLXHub lässt sich kostenlos laden; MLXHub Plus kostet laut deutschem App Store 5,99 € pro Monat, 39,99 € pro Jahr und 199,99 € einmalig (gelesen am 22. Dezember 2026).** Laut FAQ der offiziellen Website schaltet Plus den LAN-Server, das Hosten eines Modells über mehrere Geräte, Skills, Werkzeuge, die Daten verändern, und größere Bilder (bis 1280 px; 512 px sind kostenlos) frei. Der Entwickler nannte am 19. Oktober 2026 zusätzlich mehr als zwei heruntergeladene Modelle, Themes und Icons sowie alle künftigen Funktionen und sagte, die kostenlose Stufe erlaube unbegrenzten Chat mit bis zu zwei heruntergeladenen Modellen; die aktuelle Website wiederholt das nicht, prüfen Sie also die Paywall in der App, bevor Sie sich auf einen dieser Punkte verlassen. Modelle laden Sie kostenlos von Hugging Face, ohne Gebühren pro Token.',
          'Den LAN-Server gibt es auch einzeln für 29,99 €; der Entwickler sagte am 19. Oktober 2026, dieser Betrag werde auf den Lifetime-Kauf angerechnet, und der Eintrag zeigt einen zweiten Lifetime-Preis von 169,99 € (statt 199,99 €). Die Preise stammen aus dem deutschen App Store; andere Länder zeigen andere Beträge, und Preise können sich ändern.',
          '**Datenschutz laut Richtlinie des Entwicklers vom 9. November 2026 (Version 2.3.1):** Die Inferenz läuft auf dem Gerät, ein MLXHub-Konto ist nicht nötig. Pseudonyme Analyse- und Diagnosedaten sind standardmäßig auf der Stufe „Anonym“ eingeschaltet; in den Einstellungen gibt es Aus, Anonym und Erweitert, und „Aus“ stoppt das Senden von Analysedaten (der Kaufabgleich läuft weiter). Dabei kommt eine dauerhafte Zufallskennung zum Einsatz, die auch für die Kaufberechtigungen über RevenueCat dient, und der Analysedienst PostHog (EU) schätzt aus der IP-Adresse einen ungefähren Standort. Laut Richtlinie gehören Gesprächsinhalte, Prompts, Antworten, Erinnerungen sowie Ein- und Ausgaben von Werkzeugen nie zu den Analysedaten, und es wird keine Werbe-ID verwendet. Optionale Funktionen kontaktieren weitere Dienste: Hugging Face und ModelScope für Downloads, DuckDuckGo oder 360 Search für die Websuche, Apple-Dienste und Kickstart Exchange, genannt für ein Banner, das nur ohne bisherigen Kauf erscheint.',
          'Die App ist nicht quelloffen, und diese Rezension hat den Netzwerkverkehr nicht untersucht, die Datenschutzangaben stammen also vom Entwickler selbst. Wenn Sie den LAN-Server aktivieren, sind die Daten darauf nur so privat wie Ihr WLAN.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Juan Colilla von DreamFoundries, der Entwickler von MLXHub, hat diese Seite geprüft und Folgendes dazu geteilt, warum er die App gebaut hat. Es wird als Originalton des Entwicklers wiedergegeben, zur besseren Lesbarkeit leicht bearbeitet, und nicht als unabhängige redaktionelle Einschätzung von PromptQuorum:',
          '„Ich bin Technikbegeisterter und liebe, was KI uns bringt. Ich unterstütze KI mit offenen Gewichten; ich halte sie für eine Technologie, die den Menschen nicht vorenthalten werden kann und darf, weil sie heutzutage ein entscheidender Unterschiedsfaktor ist.',
          'Ich liebe außerdem Apple-Geräte, denn ich bin seit 2018 iOS-Entwickler. Obwohl es bereits Apps gab, die lokale Inferenz auf iPhones und iPads brachten, wusste ich, dass für diese Geräte viel mehr möglich ist. Apps mit festem Modellkatalog lassen Sie auf ein Update warten, bevor Sie ein neues Modell nutzen können, und eigene Modelle wie SuperGemma 4 Obliterated sind ausgeschlossen. Andere Apps, die freien Zugriff auf Hugging Face erlaubten, nutzten nur GGUF und machten sich Apples MLX-Entwicklung nicht zunutze.',
          'Deshalb habe ich MLXHub gebaut: Es soll die beste App zum Ausführen von MLX-Modellen auf Apple-Geräten sein, die Hardware voll ausnutzen, jedes kompatible Modell verwenden können (SwissAI Apertus 1.5 aus Europa, IFM K2-Horizon aus den Vereinigten Arabischen Emiraten, SuperGemma 4 uncensored) und sogar Modelle, von denen man nie denken würde, dass sie passen, wie Qwen3.6 35B-A3B per NAND-Streaming.',
          'MLXHub steht für mich für Freiheit, und das ist die Philosophie, die ich bei der Entwicklung im Kopf habe. Deshalb können die meisten Nutzer die App vollständig kostenlos verwenden; die wenigen Einschränkungen betreffen nur fortgeschrittene Nutzer, etwa den Server oder Tools, die etwas verändern, und sie tragen die in die Entwicklung investierte Zeit, Ressourcen und Mühe.',
          'Im neuesten Update, 2.3.0, enthält MLXHub eine Entität, die das System visuell darstellt, und ein Voice Center, sodass Ihr iPad als KI-Server für Ihr Zuhause dienen kann und dabei Ihre Fragen beantwortet. Ähnlich wie Apple Home, nur technischer. Außerdem habe ich Voice Mode, Bilderzeugung, Unterstützung der Apple Neural Engine und Benchmark-Tools eingeführt, kostenlos. Ich möchte, dass MLXHub der verlässliche Assistent für alle ist: Er funktioniert offline, ist schnell, ist schön und ist die Referenz dafür, wie jedes iOS-Gerät mit lokalen KI-Modellen arbeitet."',
        ],
        note: '— Juan Colilla, Entwickler (DreamFoundries), Kommentare erhalten am 19. Oktober 2026 (Version 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Bedeutung im Alltag', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'MLX-Inferenz offline',
            'Bedeutung im Alltag': 'Chat mit offenen Modellen ohne Verbindung, mit Apples eigenem Framework.',
            'Einschränkung / Hinweis': 'Braucht iOS 26 und einen A14- oder M1-Chip; der RAM begrenzt die Modellgröße.',
          },
          {
            'Vorteil': 'LAN-Server',
            'Bedeutung im Alltag': 'Andere Apps und Browser in Ihrem WLAN können die geladenen Modelle nutzen.',
            'Einschränkung / Hinweis': 'Plus laut Website; läuft nur bei geöffneter App',
          },
          {
            'Vorteil': 'Aufteilung auf mehrere Geräte',
            'Bedeutung im Alltag': 'Laden Sie ein Modell, das auf kein einzelnes Ihrer Geräte passt.',
            'Einschränkung / Hinweis': 'Kostenpflichtig (Plus); Tempo über WLAN nicht dokumentiert; mehrere Geräte nötig.',
          },
          {
            'Vorteil': 'Tools, Gedächtnis und Skills',
            'Bedeutung im Alltag': 'Aus dem Chat auf Kalender, Erinnerungen und Health zugreifen.',
            'Einschränkung / Hinweis': 'Tools, die etwas verändern, sind Plus; der Eintrag nennt keine Details je Tool.',
          },
          {
            'Vorteil': 'Kostenloser Einstieg',
            'Bedeutung im Alltag': 'Laut Entwickler unbegrenzter kostenloser Chat; keine Gebühren pro Token.',
            'Einschränkung / Hinweis': 'Zwei Modelle gratis (Entwickler); Plus bis 199,99 €',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub vs. Alternativen',
        columns: ['App', 'Plattformen', 'Preis und Lizenz', 'Modellquelle', 'Wichtigster Unterschied'],
        rows: [
          {
            'App': 'MLXHub',
            'Plattformen': 'iOS, iPadOS',
            'Preis und Lizenz': 'Freemium, Closed Source',
            'Modellquelle': 'Hugging Face (MLX)',
            'Wichtigster Unterschied': 'LAN-Server und Modellaufteilung auf mehrere Geräte; nicht quelloffen',
          },
          {
            'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
            'Plattformen': 'iOS, Mac',
            'Preis und Lizenz': 'Gratis laden, Closed Source',
            'Modellquelle': 'Modellkatalog in der App',
            'Wichtigster Unterschied': 'Einfacher laut Eintrag; LM Link: Vorschau (ifun.de)',
          },
          {
            'App': '[Private Mind](/de/power-local-llm/private-mind-review)',
            'Plattformen': 'iOS, Android',
            'Preis und Lizenz': 'Kostenlos, MIT',
            'Modellquelle': 'Hugging-Face-Downloads',
            'Wichtigster Unterschied': 'Quelloffen und auch für Android; kein LAN-Server gelistet',
          },
          {
            'App': '[Oscilla](/de/power-local-llm/oscilla-review)',
            'Plattformen': 'iOS',
            'Preis und Lizenz': 'Kostenlos, Closed Source',
            'Modellquelle': '40+ Modelle in der App',
            'Wichtigster Unterschied': 'Größerer fester Katalog; Laufzeit nicht genannt',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iOS, Android',
            'Preis und Lizenz': 'Kostenlos, MIT',
            'Modellquelle': 'GGUF-Modelle',
            'Wichtigster Unterschied': 'Quelloffen, auf llama.cpp basierend, plattformübergreifend',
          },
        ],
        note: 'Angaben zu Plattformen, Preisen und Funktionen von Apps Dritter ändern sich häufig. Prüfen Sie die aktuellen Details im jeweiligen App-Eintrag, bevor Sie sich entscheiden. LM Link wird von ifun.de (Juni 2026) als Vorschaufunktion für den Zugriff auf Modelle auf Ihrem Rechner beschrieben; den aktuellen Stand zeigt der Eintrag von Locally AI. „Einfacher“ folgt dem jeweiligen Eintrag der App.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer MLXHub nutzen sollte',
        items: [
          '**iPad- und aktuelle iPhone-Besitzer, die die größten Modelle ausführen wollen, die ihr Gerät fassen kann.** MLX, Streaming und Geräte-Pooling zielen genau auf diese Grenze.',
          '**Tüftler, die einen KI-Server für die Hosentasche wollen.** Der OpenAI-kompatible LAN-Endpunkt lässt Skripte und andere Apps in Ihrem Netzwerk das Gerät nutzen.',
          '**Menschen mit mehreren Apple-Geräten.** Die Aufteilung auf mehrere Geräte ist die Funktion, die die meisten Alternativen nicht listen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer MLXHub nicht nutzen sollte',
        items: [
          '**Alle, die Open Source brauchen.** Der Code ist nicht öffentlich; [Private Mind](/de/power-local-llm/private-mind-review) und [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) sind quelloffen.',
          '**Android-Nutzer.** Es sind nur Apple-Plattformen gelistet; PocketPal AI und Private Mind laufen beide unter Android.',
          '**Geräte mit iOS unter Version 26 oder älter als ein A14- oder M1-Chip.** Eintrag und Entwickler setzen diese Untergrenzen.',
          '**Wer den LAN-Server oder das Mesh gratis haben möchte.** Laut offizieller Website benötigen der Server und das Hosten eines Modells über mehrere Geräte Plus. Der Entwickler sagte am 19. Oktober 2026, die kostenlose Stufe sei auf zwei heruntergeladene Modelle begrenzt; die aktuelle Grenze zeigt die Paywall in der App.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist MLXHub kostenlos?',
            a: 'Der Download ist kostenlos, dazu kommen In-App-Käufe: MLXHub Plus für 5,99 € pro Monat, 39,99 € pro Jahr oder 199,99 € einmalig im deutschen App Store (gelesen am 22. Dezember 2026). Der Entwickler sagte am 19. Oktober 2026, der Chat sei in der kostenlosen Stufe mit bis zu zwei heruntergeladenen Modellen unbegrenzt.',
          },
          {
            q: 'Was schaltet MLXHub Plus frei?',
            a: 'Laut offizieller Website: den LAN-Server, das Hosten eines Modells über mehrere Geräte, Skills, Werkzeuge, die Daten verändern, und größere Bilder (bis 1280 px). Der Entwickler ergänzte am 19. Oktober 2026: mehr als zwei heruntergeladene Modelle, Themes und Icons sowie künftige Funktionen. Der LAN-Server wird auch einzeln für 29,99 € verkauft.',
          },
          {
            q: 'Welche Geräte können MLXHub ausführen?',
            a: 'Jedes iPhone oder iPad mit iOS oder iPadOS 26.0 oder neuer und einem A14- oder M1-Chip oder neuer. Der RAM legt keine Mindestgrenze fest; er entscheidet, welche Modelle passen.',
          },
          {
            q: 'Wer entwickelt MLXHub?',
            a: 'Juan Colilla, mit dem Copyright-Vermerk „DreamFoundries EU". Die App mlxhub.ai ist ein anderes Produkt; ihre eigene Website beschreibt sie als macOS-App.',
          },
          {
            q: 'Sendet MLXHub meine Chats irgendwohin?',
            a: 'Die Website sagt, die Inferenz laufe auf dem Gerät. Laut Datenschutzerklärung (9. November 2026) sind pseudonyme Analyse- und Diagnosedaten standardmäßig eingeschaltet und lassen sich in den Einstellungen auf „Aus“ stellen; Gesprächsinhalte gehören laut Erklärung nie dazu. Die Websuche sendet den Suchtext, falls Sie sie nutzen, an DuckDuckGo oder 360 Search.',
          },
          {
            q: 'Läuft MLXHub unter Android?',
            a: 'Nein. Der Eintrag deckt nur iPhone, iPad und laut Store die Kompatibilität mit Macs mit Apple M1 und Apple Vision Pro ab.',
          },
          {
            q: 'Welche Modelle kann ich ausführen?',
            a: 'Offene Text- und Vision-Modelle im MLX-Format von Hugging Face. Der Eintrag nennt Qwen3.6 35B-A3B, Bonsai 2 27B und Gemma-Modelle.',
          },
          {
            q: 'Kann ich mit MLXHub MLX-Modelle auf einem iPhone ausführen?',
            a: 'Ja, auf einem iPhone oder iPad mit iOS oder iPadOS 26.0 oder neuer und einem Chip ab A14 oder M1; der Arbeitsspeicher entscheidet, welche Modelle passen. Der Entwickler gibt an, dass Qwen3.6 35B-A3B (rund 20 GB) per Expert-Streaming auf einem iPhone 17 Pro Max mit 12 GB läuft; das ist eine Angabe des Entwicklers und wurde hier nicht getestet. Als Messwert Dritter: Ein Test auf dev.to (ein einzelnes iPhone 17 Pro, iOS 26.4.2, Median aus drei Kaltstarts, Chat mit 128 Tokens) ergab auf der Laufzeit MLX Swift 61,2 Tokens pro Sekunde für Qwen 3.5 2B und 47,5 für Gemma 4 E2B; er misst die Laufzeit, nicht MLXHub selbst.',
          },
          {
            q: 'Läuft der MLXHub-Server im Hintergrund weiter?',
            a: 'Laut offizieller Website läuft er nur, solange MLXHub im Vordergrund geöffnet ist; andere Apps erreichen ihn also nur bei geöffneter App. Er beantwortet nur Verbindungen aus dem lokalen Netzwerk; laut Datenschutzerklärung kann ein in der App erzeugter API-Schlüssel ihn optional schützen.',
          },
          {
            q: 'Kann MLXHub Apples On-Device-Modell nutzen?',
            a: 'Der App-Store-Eintrag sagt, dass sich auf Geräten mit Apple Intelligence auch Apples On-Device-Modell nutzen lässt. Welche Geräte das sind, zeigt Apples eigene Liste; diese Rezension hat es nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'MLXHub passt auf dem Papier gut zu jemandem mit einem aktuellen iPad oder iPhone, der Offline-MLX-Chat möchte, dazu die Option, das Gerät als lokalen Endpunkt zu nutzen oder mehrere Geräte für ein größeres Modell zu bündeln.',
          'Die Vorbehalte betreffen Transparenz und Reife: Die App ist Closed Source, der Store-Eintrag erläutert Plus nicht (die offizielle Website und der Entwickler tun es), die Geschwindigkeit der Aufteilung über mehrere Geräte ist nicht veröffentlicht, die Analyse ist standardmäßig eingeschaltet (in den Einstellungen abschaltbar), und der US-Eintrag zeigte am 22. Dezember 2026 16 Bewertungen mit einem Schnitt von 4,3, eine kleine Stichprobe. Die Ergänzungen von 2.3.0 sind die Beschreibung des Entwicklers, die Änderungen von 2.4.1 stammen aus den Release Notes; beides wurde hier nicht getestet.',
          'Wenn Sie Open Source wollen, beginnen Sie mit [Private Mind](/de/power-local-llm/private-mind-review). Wenn Sie den LAN-Server oder die Aufteilung auf mehrere Geräte möchten, probieren Sie zuerst die kostenlose Stufe von MLXHub aus; beides sind laut Entwickler kostenpflichtige Plus-Funktionen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MLXHub: Local AI & LLM Server im App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — Version 2.4.1, Veröffentlichungsdatum, Release Notes, Preis, Größe, Bewertungen und Entwickler, gelesen am 22. Dezember 2026.',
          '[Offizielle Website von MLXHub](https://mlxhub.app) — Funktionsbeschreibungen, LAN-Server-Routen, Plus-Details und FAQ, gelesen am 22. Dezember 2026.',
          '[Datenschutzerklärung von MLXHub](https://mlxhub.app/privacy) — Analyse, Kennung, Drittanbieter und Websuche; datiert auf den 9. November 2026 (Version 2.3.1).',
          'Kommentar und Korrekturen von Juan Colilla (DreamFoundries), erhalten am 19. Oktober 2026 — Plus-Funktionen, Geräteanforderungen, Preise in 2.3.0 und der Text „Vom Entwickler".',
          '[MLXHub im deutschen App Store](https://apps.apple.com/de/app/id6766485144) — Preise in Euro, gelesen am 22. Dezember 2026.',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — Laufzeit-Benchmark eines Dritten auf einem einzelnen Gerät (englisch).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — Bericht zu LM Link in Locally AI, 5. Juni 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine Freemium-On-Device-App für iPhone, iPad und Mac.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine quelloffene Offline-Chat-App für iPhone und Android.',
          '[Oscilla-Rezension](/de/power-local-llm/oscilla-review) — eine iOS-App mit festem Katalog von On-Device-Modellen.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — quelloffener On-Device-Chat für iOS und Android.',
          '[mlx-serve-Rezension](/de/power-local-llm/mlx-serve-review) — ein nativer Inferenzserver für Macs mit Apple silicon.',
          '[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — ein breiteres Verzeichnis lokaler LLM-Tools über alle Plattformen hinweg.',
          '[Leitfaden: Lokale KI auf dem iPhone](/de/power-local-llm/local-ai-on-iphone-guide) — was auf dem iPhone möglich ist und welche Apps es abdecken.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-fr.webp',
    title: 'Avis MLXHub: chat MLX sur l\'appareil et serveur LAN pour iPhone et iPad',
    seoTitle: 'Avis MLXHub : chat MLX et serveur LAN pour iPhone',
    intro:
      'MLXHub est une application iPhone et iPad qui exécute des modèles ouverts sur l\'appareil grâce au framework MLX d\'Apple, peut les servir à d\'autres applications de votre réseau et peut répartir un gros modèle sur plusieurs de vos propres appareils. Cet avis couvre ce que documentent sa fiche App Store et son site officiel, ce qui reste flou, et la comparaison de MLXHub avec d\'autres applications d\'IA locale pour iOS.',
    metaDescription:
      'Avis MLXHub : app iPhone et iPad qui exécute des modèles MLX en local, les sert sur votre réseau et répartit les gros modèles. Prix, vie privée, limites.',
    twitterDescription:
      'Avis MLXHub : une application iOS/iPadOS freemium qui exécute des modèles MLX hors ligne, les sert sur votre réseau local et répartit les gros modèles entre appareils. Configuration requise, tarifs, ce que débloque Plus, confidentialité, limites, commentaires du développeur.',
    audience:
      'Utilisateurs d\'iPhone et d\'iPad qui veulent exécuter des modèles ouverts hors ligne et, en option, utiliser l\'appareil comme point d\'accès local compatible OpenAI — couvre les fonctionnalités, la configuration requise, les tarifs, la confidentialité, les limites et les alternatives.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis MLXHub',
    targetKeywords: [
      'avis mlxhub',
      'application mlxhub ios',
      'application llm mlx iphone',
      'faire tourner un llm sur iphone hors ligne',
      'serveur compatible openai iphone',
      'inférence distribuée iphone ipad',
      'application mlx swift',
      'application ia locale ipad',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub est une application iPhone et iPad freemium à code fermé qui exécute des modèles MLX ouverts hors ligne, peut les servir sur votre Wi-Fi via une API compatible OpenAI et Ollama, et peut répartir un modèle sur vos appareils. Cet avis porte sur la version 2.4.1.**',
    quickAnswerTop: {
      fr: {
        question: 'MLXHub vaut-elle d\'être installée pour l\'IA locale sur iPhone ou iPad ?',
        answer:
          'Oui, si vous avez un iPhone ou un iPad sous iOS 26 avec une puce A14 ou M1 (ou plus récente) et que vous voulez un chat hors ligne, avec en option un point d\'accès LAN ou la répartition de modèle entre appareils. La RAM détermine seulement quels modèles tiennent. Passez votre chemin si vous avez besoin d\'open source, d\'Android ou d\'un serveur LAN gratuit : le code n\'est pas public et, selon le développeur, le serveur et le maillage (mesh) sont des fonctionnalités payantes de Plus. D\'après leurs fiches, Locally AI et Private Mind sont des alternatives plus simples sur l\'appareil.',
        bullets: [
          'Téléchargement gratuit avec achats intégrés : Plus à 5,99 € par mois, 39,99 € par an ou 199,99 € à vie (App Store français, lu le 22 décembre 2026).',
          'Selon le développeur, le chat est illimité dans la version gratuite, avec jusqu\'à deux modèles téléchargés ; le serveur, les outils, les compétences et le maillage (mesh) nécessitent Plus.',
          'Exécute des modèles de texte et de vision ouverts sur l\'appareil via mlx-swift ; les modèles viennent de Hugging Face.',
          'Serveur LAN optionnel avec des routes de type OpenAI (/v1/chat/completions, /v1/embeddings, /v1/images/generations, etc.) et de type Ollama ; il ne répond que tant que l\'application est ouverte.',
          'L\'inférence distribuée répartit un modèle entre vos propres appareils appairés sur le même réseau.',
          'Nécessite iOS ou iPadOS 26.0 ou ultérieur sur une puce A14, M1 ou plus récente ; la RAM détermine quels modèles tiennent.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir MLXHub', anchor: 'get-it' },
      { label: 'MLXHub en bref', anchor: 'at-a-glance' },
      { label: 'Ce qu\'est MLXHub', anchor: 'what-is-mlxhub' },
      { label: 'Comment commencer', anchor: 'how-to-get-started' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Serveur LAN et inférence distribuée', anchor: 'lan-and-distributed' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Tarifs et confidentialité', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'Compromis : avantages vs. limites', anchor: 'tradeoffs' },
      { label: 'MLXHub vs. alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser MLXHub', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser MLXHub', anchor: 'who-should-not-use' },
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
            text: 'MLXHub, du développeur Juan Colilla, qui a relu cette page, est une application iPhone et iPad freemium qui exécute des modèles ouverts hors ligne grâce au framework MLX d\'Apple, les sert à votre réseau et peut répartir un modèle sur plusieurs de vos appareils.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-la comme un exécuteur de modèles que vous gardez dans la poche : le chat fonctionne sans internet une fois un modèle téléchargé, et le même appareil peut servir de petit serveur d\'IA privé pour d\'autres applications à la maison.',
          },
        ],
        items: [
          'Version examinée : 2.4.1, dernière mise à jour le 22 décembre 2026 d\'après la [fiche App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) ; première sortie le 14 juillet 2026.',
          'Prix : téléchargement gratuit ; MLXHub Plus est listé à 5,99 € par mois, 39,99 € par an et 199,99 € à vie sur l\'App Store français (22 décembre 2026). Le développeur a indiqué le 19 octobre 2026 que le chat est illimité dans la version gratuite, avec jusqu\'à deux modèles téléchargés ; vérifiez le paywall dans l\'application.',
          'Plateforme : iOS et iPadOS 26.0 ou ultérieur sur une puce A14, M1 ou plus récente ; le développeur précise que la RAM détermine seulement quels modèles tiennent.',
          'Fonctions notables : serveur LAN (compatible OpenAI et Ollama), répartition d\'un modèle entre appareils, outils et skills, génération d\'images, miroirs Hugging Face ; selon le site officiel, le serveur et le mesh exigent Plus.',
          'Relu par le développeur : il a fourni commentaires et corrections, présentés sous « Le mot du développeur ».',
          'Ouverture : code source fermé ; aucun dépôt public n\'a été trouvé.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'Obtenir MLXHub',
        content: [
          '**MLXHub est distribuée par l\'Apple App Store.** Le téléchargement pèse 116 Mo et l\'application se télécharge gratuitement, avec des achats intégrés.',
          'Cet avis est un complément au [répertoire des logiciels LLM locaux](/fr/directory) de PromptQuorum, qui recense MLXHub aux côtés d\'autres outils d\'IA locale mobiles et de bureau.',
        ],
        columns: ['Canal', 'Obtenir'],
        rows: [
          {
            'Canal': 'Apple App Store',
            'Obtenir': '[MLXHub: Local AI & LLM Server sur l\'App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'Canal': 'Site officiel',
            'Obtenir': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'Canal': 'Politique de confidentialité',
            'Obtenir': '[Politique de confidentialité de MLXHub](https://mlxhub.app/privacy)',
          },
        ],
        note: 'Aucun dépôt de code source public n\'a été trouvé. Il n\'existe pas de version Android ; la fiche ne couvre que les plateformes Apple.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub en bref',
        columns: ['Attribut', 'MLXHub'],
        rows: [
          { 'Attribut': 'Plateforme', 'MLXHub': 'iOS, iPadOS (26.0+)' },
          { 'Attribut': 'Prix', 'MLXHub': 'Gratuit, achats intégrés' },
          { 'Attribut': 'Licence', 'MLXHub': 'Code source fermé' },
          { 'Attribut': 'Fonctionne hors ligne', 'MLXHub': 'Chat hors ligne une fois un modèle téléchargé' },
          { 'Attribut': 'Téléchargement de modèles', 'MLXHub': 'Oui, depuis Hugging Face' },
          { 'Attribut': 'Entrée d\'images', 'MLXHub': 'Oui, modèles vision-langage' },
          { 'Attribut': 'Serveur d\'API local', 'MLXHub': 'Oui, compatible OpenAI sur votre LAN' },
          { 'Attribut': 'Entrée / sortie vocale', 'MLXHub': 'Oui, mode vocal et Voice Center' },
          { 'Attribut': 'Génération d\'images', 'MLXHub': 'Oui, 512 px gratuit, 1280 px avec Plus' },
          { 'Attribut': 'Modèle Apple sur l\'appareil', 'MLXHub': 'Oui, sur les appareils Apple Intelligence' },
        ],
        note: 'Les attributs suivent la comparaison des applications de chat mobiles utilisée dans le répertoire des logiciels LLM locaux. Ils proviennent de la fiche App Store et du site officiel, qui ne couvrent pas toutes les fonctionnalités. Les téléchargements de modèles, la recherche web, le serveur LAN et le mesh exigent une connexion réseau ou d\'autres appareils.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'Ce qu\'est MLXHub',
        content: [
          '**MLXHub est d\'abord un exécuteur de modèles sur l\'appareil, et ensuite seulement un client de chat.** La fiche (citations traduites de l\'anglais) met en avant un « chat privé hors ligne et des outils » et dit qu\'elle permet d\'« exécuter des modèles plus gros pris en charge et de servir le chat et les embeddings sur votre réseau local ». Le site officiel indique qu\'elle est développée nativement en Swift sur mlx-swift, le framework MLX d\'Apple pour Apple silicon.',
          'Elle est publiée par Juan Colilla, avec la mention de copyright « DreamFoundries EU ». Ne la confondez pas avec [mlxhub.ai](https://mlxhub.ai/), une application distincte qui se présente comme un téléchargement macOS gratuit et nomme un autre développeur. La fiche indique la version 2.4.1 du 22 décembre 2026 comme dernière mise à jour (première sortie : 14 juillet 2026).',
          'Cet avis s\'appuie uniquement sur la fiche App Store et le site officiel. Il n\'inclut pas de tests pratiques ; la vitesse, la stabilité et la qualité des réponses ne sont donc pas évaluées ici.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment commencer',
        content: [
          '**La mise en route consiste à installer l\'application depuis l\'App Store, puis à télécharger un modèle depuis Hugging Face.** La fiche ne documente pas le premier lancement ; les étapes ci-dessous suivent donc ce qu\'indiquent la fiche et le site.',
        ],
        numberedItems: [
          {
            title: 'Vérifier l\'appareil et le système',
            whyItMatters: 'La fiche exige iOS ou iPadOS 26.0 ou ultérieur, et le développeur indique que tout appareil doté d\'une puce A14 ou M1 (ou plus récente) convient, la RAM déterminant quels modèles tiennent.',
          },
          {
            title: 'Installer MLXHub',
            whyItMatters: 'Obtenez-la sur l\'[App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) ; le téléchargement pèse 116 Mo.',
          },
          {
            title: 'Télécharger un modèle',
            whyItMatters: 'Choisissez un modèle ouvert dans le catalogue Hugging Face intégré. L\'application indique s\'il tient en mémoire, mais les métadonnées de Hugging Face sont parfois incohérentes.',
          },
          {
            title: 'Discuter, puis activer éventuellement le serveur LAN',
            whyItMatters: 'Une fois un modèle téléchargé, le chat fonctionne sans connexion. Le serveur LAN est facultatif et permet à d\'autres applications de votre Wi-Fi d\'utiliser les modèles chargés.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**L\'atout de MLXHub, c\'est l\'étendue de ce qui entoure l\'exécuteur de modèles.** Tout ce qui suit provient de la fiche App Store et du site officiel.',
        ],
        items: [
          '**Modèles.** Télécharge des modèles ouverts de texte et de vision-langage depuis Hugging Face ; la fiche cite Qwen3.6 35B-A3B, Bonsai 2 27B et des modèles Gemma. Les conversations texte seul ne chargent les composants de vision qu\'en cas de besoin, pour économiser la mémoire.',
          '**Mémoire et compétences.** Un système de mémoire conserve des faits issus des conversations, et vous pouvez créer des compétences personnalisées réutilisables.',
          '**Outils natifs.** Des outils prédéfinis accèdent aux frameworks Apple tels que Calendrier, Rappels, Santé, Photos et la médiathèque musicale ; la fiche ne détaille pas ce que fait chaque outil.',
          '**Vitesse et adéquation.** Le cache KV accélère les conversations à plusieurs tours, et un test de charge de la RAM évalue la marge mémoire de votre appareil avant de charger un modèle.',
          '**Changement de modèle et miroirs.** Passez d\'un modèle de texte à un modèle de vision en pleine conversation, et utilisez un miroir Hugging Face communautaire quand Hugging Face est bloqué.',
          '**Diffusion de gros modèles.** La fiche mentionne le streaming d\'experts depuis la NAND pour les modèles plus gros comme Qwen3.6 35B-A3B, sans plus de détails.',
          '**Langues.** L\'interface est disponible en anglais et dans 11 autres langues ; la fiche App Store cite l\'arabe, le chinois (simplifié et traditionnel), le français, l\'allemand, le grec, l\'hindi, le japonais, le coréen, le russe, l\'espagnol et le turc. Le portugais n\'y figure pas.',
          '**Images et voix.** Le développeur décrit un Mode vocal et un Centre vocal, la génération d\'images et la prise en charge de l\'Apple Neural Engine, ajoutés en 2.3.0 (déclaration du développeur, non testée ici). La FAQ du site officiel indique que les images sont limitées à 512 px dans la version gratuite et vont jusqu\'à 1280 px avec Plus.',
          '**Modèle Apple sur l\'appareil.** Sur les appareils avec Apple Intelligence, la fiche indique que vous pouvez aussi utiliser le modèle embarqué d\'Apple.',
          '**Recherche web.** Outil optionnel ; selon la politique de confidentialité, le texte de la requête part chez DuckDuckGo, ou chez 360 Search si vous le choisissez.',
          '**Benchmark optionnel.** Le site décrit un benchmark dont le résultat peut alimenter un classement public stocké dans Apple CloudKit ; lisez la politique de confidentialité avant de publier un résultat.',
          '**Nouveautés de la 2.4.1 (22 décembre 2026).** Les notes de version de l\'App Store citent davantage de modèles compatibles (dont d\'autres versions de Gemma 4 et MiniCPM5 MoE), un streaming plus fluide, des cartes d\'outils plus claires, des corrections d\'erreurs de téléchargement et, pour certains des plus gros modèles, un fonctionnement sur des appareils où ils ne tiennent pas entièrement en mémoire. Elles précisent aussi que le serveur local prend désormais en charge les appels d\'outils. Ce sont des déclarations des notes de version ; cet avis ne les a pas testées.',
          '**Nouveautés de la 2.4.0 (7 décembre 2026).** L\'historique des versions de l\'App Store décrit l\'usage d\'un SSD externe pour conserver les modèles qui ne tiennent pas sur l\'appareil, la rotation ou la modification de la clé API du serveur, une prise en charge de Tailscale affinée, avec des meshes distants qui répartissent l\'inférence entre appareils, et plusieurs correctifs de stabilité. Il indique aussi que MLXHub ne sera plus disponible sur l\'App Store en Chine continentale et que l\'application explique ce que cela signifie pour les achats. Ce sont des déclarations des notes de version ; cet avis ne les a pas testées.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'Serveur LAN et inférence distribuée',
        content: [
          '**Le serveur LAN transforme votre appareil en petit point d\'accès compatible OpenAI et Ollama.** Selon le site officiel (lu le 22 décembre 2026), il propose des routes de type OpenAI (/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models) et de type Ollama (/api/chat, /api/generate, /api/embed, /api/tags), écoute par défaut sur le port 8080, s\'annonce via Bonjour et sert une page de chat web à tout navigateur du même réseau. Selon la politique de confidentialité, une clé API générée dans l\'application peut protéger le serveur en option ; seules les connexions du réseau local reçoivent une réponse, et le serveur ne tourne que tant que MLXHub est ouverte au premier plan. Les notes de version de la 2.4.1 ajoutent la prise en charge des appels d\'outils sur le serveur.',
          '**L\'inférence distribuée met en commun plusieurs de vos propres appareils.** Un appareil héberge et les autres le rejoignent, chacun prenant une tranche des couches du modèle, de sorte qu\'un modèle qu\'aucun ne peut contenir seul peut se charger. Le site indique que les appareils sont appairés et le trafic chiffré, et que rien ne quitte le réseau. Le débit sur Wi-Fi n\'est pas publié ; attendez-vous donc à un fonctionnement plus lent que sur un seul appareil capable de contenir le modèle.',
          '**Le serveur LAN et la création d\'un maillage (mesh) sont des fonctionnalités payantes.** Le développeur indique que les fonctionnalités avancées nécessitent un achat Plus, tandis que tout le monde peut utiliser l\'application sans payer, par exemple en remplacement quand un assistant cloud est en panne ou en avion.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**MLXHub exige iOS ou iPadOS 26.0 ou ultérieur et un appareil doté d\'une puce A14 ou M1, ou plus récente.** La RAM détermine seulement quels modèles vous pouvez exécuter. La fiche App Store indique aussi une disponibilité pour macOS 26.0 (Apple M1 ou ultérieur) et visionOS 26.0 pour la même application, sans décrire de version de bureau distincte.',
          'La RAM reste la limite pratique pour la taille des modèles. D\'après la FAQ du site officiel, Apple impose des limites de mémoire par application plus strictes sur l\'iPhone que sur l\'iPad ; les modèles plus gros tiennent donc plus souvent sur un iPad. Le site prévient qu\'un modèle qui ne tient pas peut parfois être téléchargé quand même, et que l\'application tente d\'en empêcher le chargement avant qu\'iOS ne ferme l\'application, sans garantie.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Tarifs et confidentialité',
        content: [
          '**MLXHub se télécharge gratuitement, avec MLXHub Plus listé à 5,99 € par mois, 39,99 € par an et 199,99 € à vie (App Store français, lu le 22 décembre 2026).** D\'après la FAQ du site officiel, Plus ajoute le serveur LAN, l\'hébergement d\'un modèle sur plusieurs appareils, les Skills, les outils qui modifient des données et des images plus grandes (jusqu\'à 1280 px ; 512 px est gratuit). Le 19 octobre 2026, le développeur a aussi cité plus de deux modèles téléchargés, les thèmes et icônes et toutes les fonctions futures, et a dit que la version gratuite permet un chat illimité avec jusqu\'à deux modèles téléchargés ; le site actuel ne répète pas ces points, vérifiez donc le paywall dans l\'application avant de vous y fier. Les modèles se téléchargent gratuitement depuis Hugging Face, sans frais par token.',
          'Le serveur LAN peut aussi s\'acheter seul pour 29,99 € ; le développeur a indiqué le 19 octobre 2026 que ce montant est déduit de l\'achat à vie, et la fiche affiche un second prix à vie de 169,99 € (au lieu de 199,99 €). Les prix viennent de l\'App Store français ; les autres pays affichent d\'autres montants, et les prix peuvent changer.',
          '**Confidentialité, selon la politique du développeur datée du 9 novembre 2026 (version 2.3.1) :** l\'inférence tourne sur l\'appareil et aucun compte MLXHub n\'est requis. Des statistiques et diagnostics pseudonymisés sont activés par défaut au niveau Anonyme ; les Réglages proposent Désactivé, Anonyme et Étendu, et Désactivé arrête l\'envoi des statistiques (le traitement des achats contacte toujours RevenueCat). Un identifiant aléatoire persistant est utilisé, aussi pour les droits d\'achat via RevenueCat, et le service d\'analyse PostHog (UE) déduit une localisation approximative de l\'adresse IP. La politique indique que le contenu des conversations, les prompts, les réponses, les souvenirs et les entrées et résultats d\'outils ne font jamais partie des statistiques, et qu\'aucun identifiant publicitaire n\'est utilisé. Des fonctions optionnelles contactent d\'autres services : Hugging Face et ModelScope pour les téléchargements, DuckDuckGo ou 360 Search pour la recherche web, des services Apple, et Kickstart Exchange, cité pour une bannière affichée seulement si aucun achat n\'a été fait.',
          'L\'application est à code source fermé et cet avis n\'a pas inspecté le trafic réseau ; les affirmations de confidentialité sont donc celles du développeur. Si vous activez le serveur LAN, les données qui y transitent sont aussi privées que votre réseau Wi-Fi.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Juan Colilla, de DreamFoundries, développeur de MLXHub, a relu cette page et partage ce qui suit sur les raisons pour lesquelles il a créé l\'application. Il s\'agit des propres mots du développeur (citations traduites de l\'anglais, légèrement remaniées pour la lisibilité), et non de l\'évaluation éditoriale indépendante de PromptQuorum :',
          '« Je suis passionné de technologie et j\'adore ce que l\'IA nous apporte. Je soutiens l\'IA à poids ouverts ; je pense que c\'est une technologie qui ne peut pas et ne doit pas être refusée aux gens, car c\'est aujourd\'hui un facteur de différenciation.',
          'J\'aime aussi les appareils Apple, puisque je suis ingénieur iOS depuis 2018. Même s\'il existait des applications qui apportaient l\'inférence locale aux iPhone et aux iPad, je savais qu\'on pouvait faire bien plus pour ces appareils. Les applications à catalogue de modèles fixe vous obligent à attendre une mise à jour avant de pouvoir utiliser un nouveau modèle, et les modèles personnalisés comme SuperGemma 4 Obliterated sont hors de question. D\'autres applications, qui donnaient un accès libre à Hugging Face, n\'utilisaient que le format GGUF, sans tirer parti des développements MLX d\'Apple.',
          'C\'est pourquoi j\'ai créé MLXHub : je veux qu\'elle soit la meilleure application pour exécuter des modèles MLX sur les appareils Apple, en tirant pleinement parti du matériel, capable d\'utiliser tous les modèles compatibles (SwissAI Apertus 1.5 d\'Europe, IFM K2-Horizon des Émirats arabes unis, SuperGemma 4 non censuré) et même des modèles dont on n\'imaginerait jamais qu\'ils tiennent, comme Qwen3.6 35B-A3B grâce au streaming depuis la NAND.',
          'MLXHub représente la liberté pour moi, et c\'est la philosophie que j\'ai en tête quand je la développe. C\'est pourquoi la plupart des utilisateurs peuvent s\'en servir entièrement gratuitement ; les limitations qui existent sont peu nombreuses et ne concernent que les utilisateurs avancés, comme le serveur ou les outils qui modifient des choses, afin de soutenir le temps, les ressources et les efforts investis dans le développement.',
          'Dans la dernière mise à jour, la 2.3.0, MLXHub inclut une entité qui est la représentation visuelle du système, et un Voice Center, afin que votre iPad puisse faire office de serveur d\'IA domestique tout en répondant à vos questions. Quelque chose de comparable à Maison, mais plus technique. J\'ai aussi ajouté le mode vocal, la génération d\'images, la prise en charge de l\'Apple Neural Engine et des outils de benchmark, gratuitement. Je veux que MLXHub soit l\'assistant fiable de tout le monde : elle fonctionne hors ligne, elle est rapide, elle est belle, et elle est la référence pour le fonctionnement de tout appareil iOS avec des modèles d\'IA locaux. »',
        ],
        note: '— Juan Colilla, développeur (DreamFoundries), commentaires reçus le 19 octobre 2026 (version 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs. limites',
        columns: ['Avantage', 'Ce que cela signifie en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Inférence MLX hors ligne',
            'Ce que cela signifie en usage réel': 'Discutez avec des modèles ouverts sans connexion, avec le framework d\'Apple.',
            'Limite / réserve': 'Exige iOS 26 et une puce A14 ou M1 ; la RAM limite les modèles.',
          },
          {
            'Avantage': 'Serveur LAN',
            'Ce que cela signifie en usage réel': 'D\'autres applications et navigateurs de votre Wi-Fi peuvent utiliser les modèles chargés.',
            'Limite / réserve': 'Plus selon le site ; seulement app ouverte',
          },
          {
            'Avantage': 'Répartition entre appareils',
            'Ce que cela signifie en usage réel': 'Chargez un modèle qu\'aucun de vos appareils ne peut contenir seul.',
            'Limite / réserve': 'Payant (Plus) ; vitesse sur Wi-Fi non documentée ; plusieurs appareils requis.',
          },
          {
            'Avantage': 'Outils, mémoire et compétences',
            'Ce que cela signifie en usage réel': 'Accédez à Calendrier, Rappels et Santé depuis un chat.',
            'Limite / réserve': 'Les outils qui modifient sont Plus ; aucun détail par outil sur la fiche.',
          },
          {
            'Avantage': 'Gratuite pour commencer',
            'Ce que cela signifie en usage réel': 'Chat gratuit illimité selon le développeur ; pas de frais par token.',
            'Limite / réserve': 'Deux modèles gratuits (dév.) ; Plus jusqu\'à 199,99 €',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub vs. alternatives',
        columns: ['Application', 'Plateformes', 'Prix et licence', 'Source des modèles', 'Différence clé'],
        rows: [
          {
            'Application': 'MLXHub',
            'Plateformes': 'iOS, iPadOS',
            'Prix et licence': 'Freemium, code source fermé',
            'Source des modèles': 'Hugging Face (MLX)',
            'Différence clé': 'Serveur LAN et répartition de modèle entre appareils ; pas open source',
          },
          {
            'Application': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            'Plateformes': 'iOS, Mac',
            'Prix et licence': 'Gratuit, code fermé',
            'Source des modèles': 'Catalogue de modèles intégré',
            'Différence clé': 'Plus simple (fiche) ; LM Link : préversion (ifun.de)',
          },
          {
            'Application': '[Private Mind](/fr/power-local-llm/private-mind-review)',
            'Plateformes': 'iOS, Android',
            'Prix et licence': 'Gratuit, MIT',
            'Source des modèles': 'Téléchargements Hugging Face',
            'Différence clé': 'Open source et aussi sur Android ; aucun serveur LAN listé',
          },
          {
            'Application': '[Oscilla](/fr/power-local-llm/oscilla-review)',
            'Plateformes': 'iOS',
            'Prix et licence': 'Gratuit, code source fermé',
            'Source des modèles': '40+ modèles intégrés',
            'Différence clé': 'Catalogue fixe plus large ; moteur non nommé',
          },
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iOS, Android',
            'Prix et licence': 'Gratuit, MIT',
            'Source des modèles': 'Modèles GGUF',
            'Différence clé': 'Open source, basé sur llama.cpp, multiplateforme',
          },
        ],
        note: 'Les détails de plateforme, de prix et de fonctionnalités des applications tierces changent fréquemment. Vérifiez les spécificités actuelles sur la fiche de chaque application avant de décider. ifun.de (juin 2026) décrit LM Link comme une fonction en préversion pour accéder aux modèles de votre ordinateur ; la fiche de Locally AI indique son état actuel. « Plus simple » suit la fiche de chaque application.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser MLXHub',
        items: [
          '**Les propriétaires d\'iPad et d\'iPhone récents qui veulent les plus gros modèles que leur appareil peut contenir.** MLX, le streaming et la mise en commun d\'appareils visent tous cette limite.',
          '**Les bricoleurs qui veulent un serveur d\'IA de poche.** Le point d\'accès LAN compatible OpenAI permet à des scripts et à d\'autres applications de votre réseau d\'utiliser l\'appareil.',
          '**Les personnes qui possèdent plusieurs appareils Apple.** La répartition entre appareils est la fonctionnalité que la plupart des alternatives ne listent pas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser MLXHub',
        items: [
          '**Toute personne qui a besoin d\'open source.** Le code n\'est pas public ; [Private Mind](/fr/power-local-llm/private-mind-review) et [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) sont open source.',
          '**Les utilisateurs d\'Android.** Seules les plateformes Apple sont listées ; PocketPal AI et Private Mind fonctionnent tous deux sur Android.',
          '**Les appareils sous iOS 26 ou plus anciens qu\'une puce A14 ou M1.** La fiche et le développeur fixent ces seuils.',
          '**Quiconque veut le serveur LAN ou le mesh gratuitement.** Selon le site officiel, le serveur et l\'hébergement d\'un modèle sur plusieurs appareils exigent Plus. Le développeur a indiqué le 19 octobre 2026 que la version gratuite est limitée à deux modèles téléchargés ; le paywall de l\'application montre la limite actuelle.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MLXHub est-elle gratuite ?',
            a: 'Le téléchargement est gratuit, avec achats intégrés : MLXHub Plus à 5,99 € par mois, 39,99 € par an ou 199,99 € à vie sur l\'App Store français (lu le 22 décembre 2026). Le développeur a indiqué le 19 octobre 2026 que le chat est illimité dans la version gratuite, avec jusqu\'à deux modèles téléchargés.',
          },
          {
            q: 'Que débloque MLXHub Plus ?',
            a: 'D\'après le site officiel : le serveur LAN, l\'hébergement d\'un modèle sur plusieurs appareils, les Skills, les outils qui modifient des données et des images plus grandes (jusqu\'à 1280 px). Le développeur a ajouté le 19 octobre 2026 : plus de deux modèles téléchargés, thèmes et icônes, et fonctions futures. Le serveur LAN se vend aussi seul pour 29,99 €.',
          },
          {
            q: 'Sur quels appareils MLXHub fonctionne-t-elle ?',
            a: 'Sur tout iPhone ou iPad sous iOS ou iPadOS 26.0 ou ultérieur avec une puce A14 ou M1, ou plus récente. La RAM ne fixe pas de minimum ; elle détermine quels modèles tiennent.',
          },
          {
            q: 'Qui développe MLXHub ?',
            a: 'Juan Colilla, avec la mention de copyright « DreamFoundries EU ». L\\\'application mlxhub.ai est un produit différent ; son propre site la présente comme une application macOS.',
          },
          {
            q: 'MLXHub envoie-t-elle mes conversations quelque part ?',
            a: 'Le site dit que l\'inférence tourne sur l\'appareil. Selon la politique de confidentialité (9 novembre 2026), des statistiques et diagnostics pseudonymisés sont activés par défaut et peuvent être désactivés dans les Réglages ; la politique indique que le contenu des conversations n\'en fait jamais partie. La recherche web, si vous l\'utilisez, envoie le texte de la requête à DuckDuckGo ou 360 Search.',
          },
          {
            q: 'MLXHub fonctionne-t-elle sur Android ?',
            a: 'Non. La fiche ne couvre que l\'iPhone, l\'iPad et, selon le store, la compatibilité avec les Mac Apple M1 et l\'Apple Vision Pro.',
          },
          {
            q: 'Quels modèles puis-je exécuter ?',
            a: 'Des modèles ouverts de texte et de vision au format MLX depuis Hugging Face. La fiche cite Qwen3.6 35B-A3B, Bonsai 2 27B et des modèles Gemma.',
          },
          {
            q: 'Puis-je exécuter des modèles MLX sur un iPhone avec MLXHub ?',
            a: 'Oui, sur un iPhone ou un iPad sous iOS ou iPadOS 26.0 ou version ultérieure avec une puce A14, M1 ou plus récente ; la RAM décide des modèles qui tiennent. Le développeur indique que Qwen3.6 35B-A3B (environ 20 Go) tourne sur un iPhone 17 Pro Max de 12 Go grâce au streaming d\'experts ; c\'est une déclaration du développeur, non testée ici. Comme donnée tierce, un test sur dev.to (un seul iPhone 17 Pro, iOS 26.4.2, médiane de trois exécutions à froid, chat de 128 tokens) a mesuré 61,2 tokens par seconde pour Qwen 3.5 2B et 47,5 pour Gemma 4 E2B sur le runtime MLX Swift ; il mesure le runtime, pas MLXHub lui-même.',
          },
          {
            q: 'Le serveur de MLXHub reste-t-il actif en arrière-plan ?',
            a: 'Selon le site officiel, il ne tourne que tant que MLXHub est ouverte au premier plan ; d\'autres applications ne l\'atteignent donc que lorsque l\'application est ouverte. Il ne répond qu\'aux connexions du réseau local ; selon la politique de confidentialité, une clé API générée dans l\'application peut le protéger en option.',
          },
          {
            q: 'MLXHub peut-il utiliser le modèle embarqué d\'Apple ?',
            a: 'La fiche App Store indique que sur les appareils avec Apple Intelligence, vous pouvez aussi utiliser le modèle embarqué d\'Apple. La liste d\'Apple précise quels appareils sont concernés ; cet avis ne l\'a pas testé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Sur le papier, MLXHub convient bien à qui possède un iPad ou un iPhone récent et veut un chat MLX hors ligne, avec la possibilité d\'utiliser l\'appareil comme point d\'accès local ou de mettre plusieurs appareils en commun pour un modèle plus gros.',
          'Les réserves portent sur la transparence et la maturité : l\'application est à code fermé, la fiche ne détaille pas Plus (le site officiel et le développeur le font), la vitesse de la répartition entre appareils n\'est pas publiée, les statistiques sont activées par défaut (désactivables dans les Réglages), et la fiche américaine affichait 16 notes avec une moyenne de 4,3 le 22 décembre 2026, un petit échantillon. Les ajouts de la 2.3.0 sont la description du développeur et les changements de la 2.4.1 viennent des notes de version ; aucun n\'a été testé ici.',
          'Si vous voulez de l\'open source, commencez par [Private Mind](/fr/power-local-llm/private-mind-review). Si vous voulez le serveur LAN ou la répartition entre appareils, essayez d\'abord la version gratuite de MLXHub ; selon le développeur, les deux sont des fonctionnalités payantes de Plus.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MLXHub : Local AI & LLM Server sur l\'App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — version 2.4.1, date de sortie, notes de version, prix, taille, notes et développeur, lus le 22 décembre 2026.',
          '[Site officiel de MLXHub](https://mlxhub.app) — descriptions des fonctions, routes du serveur LAN, détails de Plus et FAQ, lus le 22 décembre 2026.',
          '[Politique de confidentialité de MLXHub](https://mlxhub.app/privacy) — statistiques, identifiant, tiers et recherche web ; datée du 9 novembre 2026 (version 2.3.1).',
          'Commentaire et corrections du développeur Juan Colilla (DreamFoundries), reçus le 19 octobre 2026 — fonctionnalités Plus, configuration requise, tarifs de la 2.3.0 et texte « Le mot du développeur ».',
          '[MLXHub sur l\'App Store français](https://apps.apple.com/fr/app/id6766485144) — prix en euros, lus le 22 décembre 2026.',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — benchmark de runtime d\'un tiers sur un seul appareil (en anglais).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — article en allemand sur LM Link dans Locally AI, 5 juin 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une application freemium sur l\'appareil pour iPhone, iPad et Mac.',
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une application de chat hors ligne open source pour iPhone et Android.',
          '[Avis Oscilla](/fr/power-local-llm/oscilla-review) — une application iOS avec un catalogue fixe de modèles sur l\'appareil.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — chat open source sur l\'appareil pour iOS et Android.',
          '[Avis mlx-serve](/fr/power-local-llm/mlx-serve-review) — un serveur d\'inférence natif pour Mac Apple silicon.',
          '[Le répertoire complet des logiciels LLM locaux](/fr/directory) — un répertoire plus large d\'outils LLM locaux multiplateformes.',
          '[Guide de l\'IA locale sur iPhone](/fr/power-local-llm/local-ai-on-iphone-guide) — ce qui est possible sur un iPhone et quelles applications le couvrent.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-ja.webp',
    title: 'MLXHubレビュー:iPhoneとiPad向けのオンデバイスMLXチャットとLANサーバー',
    seoTitle: 'MLXHubレビュー:iPhoneでMLXとLANサーバー',
    intro:
      'MLXHubは、AppleのMLXフレームワークでオープンモデルを端末上で実行し、ネットワーク上の他のアプリへ提供でき、1つの大きなモデルを手持ちの複数の端末に分割して読み込むこともできるiPhoneとiPad向けアプリです。本レビューでは、App Storeの掲載情報と公式サイトに記載されている内容、不明な点、そして他のiOS向けローカルAIアプリとの比較を扱います。',
    metaDescription:
      'MLXHubレビュー:iPhoneとiPadでMLXモデルをオンデバイス実行し、LANサーバーや複数端末での分割にも対応。料金・プライバシー・制限を解説。',
    twitterDescription:
      'MLXHubレビュー:MLXモデルをオフラインで実行し、LAN経由で提供し、大きなモデルを複数端末に分割できるフリーミアムのiOS/iPadOSアプリ。要件、料金、Plusで使える機能、プライバシー、制約、開発者コメントを解説。',
    audience:
      'オープンモデルをオフラインで動かしたい、さらに必要なら端末をローカルのOpenAI互換エンドポイントとして使いたいiPhoneとiPadのユーザー向け——機能、要件、料金、プライバシー、制約、代替アプリを扱う。',
    readTime: '8分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLXHubレビュー',
    targetKeywords: [
      'mlxhub レビュー',
      'mlxhub ios アプリ',
      'mlx iphone llm アプリ',
      'iphone オフライン llm 実行',
      'openai互換 サーバー iphone',
      'iphone ipad 分散推論',
      'mlx swift アプリ',
      'ipad ローカルai アプリ',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHubは、オープンなMLXモデルをオフラインで動かし、OpenAI・Ollama互換APIとしてWi-Fi内に提供でき、1つのモデルを手持ちの複数端末に分割もできる、クローズドソースの基本無料iPhone/iPadアプリです。本レビューはバージョン2.4.1が対象です。**',
    quickAnswerTop: {
      ja: {
        question: 'iPhoneやiPadでローカルAIを使うために、MLXHubをインストールする価値はありますか?',
        answer:
          'はい、iOS 26でA14またはM1以降のチップを搭載したiPhoneまたはiPadをお持ちで、オフラインチャットを使いたい人(必要ならLANエンドポイントや複数端末でのモデル分割も)におすすめです。RAMは、どのモデルが載るかを左右するだけです。オープンソースやAndroid版が必要な人、無料のLANサーバーを求める人は見送ってください。コードは公開されておらず、開発者によるとサーバーとメッシュは有料のPlus機能です。各アプリの掲載情報によると、Locally AIとPrivate Mindはより手軽なオンデバイスの代替アプリです。',
        bullets: [
          'ダウンロードは無料でアプリ内課金あり:日本のApp Store(2026年12月22日確認)ではPlusが月額¥800、年額¥5,000、買い切り¥25,000。',
          '開発者によると、無料版はダウンロードしたモデル2つまでチャットが無制限。サーバー、ツール、スキル、メッシュにはPlusが必要。',
          'mlx-swiftを通じてオープンなテキストモデルとビジョンモデルを端末上で実行。モデルはHugging Faceから取得。',
          '任意のLANサーバーは、OpenAI形式のルート(/v1/chat/completions、/v1/embeddings、/v1/images/generationsなど)とOllama形式のルートに対応し、アプリを開いている間だけ応答します。',
          '分散推論は、同じネットワーク上でペアリングした自分の端末に1つのモデルを分割する。',
          'A14、M1以降のチップを搭載したiOSまたはiPadOS 26.0以降が必要。どのモデルが載るかはRAM次第。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'MLXHubを入手する', anchor: 'get-it' },
      { label: 'MLXHubの概要', anchor: 'at-a-glance' },
      { label: 'MLXHubとは', anchor: 'what-is-mlxhub' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '機能', anchor: 'features' },
      { label: 'LANサーバーと分散推論', anchor: 'lan-and-distributed' },
      { label: '必要な端末要件', anchor: 'requirements' },
      { label: '料金とプライバシー', anchor: 'privacy' },
      { label: '開発者から', anchor: 'from-the-maker' },
      { label: 'トレードオフ:メリットと制約', anchor: 'tradeoffs' },
      { label: 'MLXHub 対 代替アプリ', anchor: 'vs-alternatives' },
      { label: 'MLXHubを使うべき人', anchor: 'who-should-use' },
      { label: 'MLXHubを使うべきでない人', anchor: 'who-should-not-use' },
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
            text: '本ページを確認した開発者Juan Colilla氏によるMLXHubは、AppleのMLXフレームワークでオープンモデルをオフライン実行し、ネットワークへ提供でき、1つのモデルを複数の端末に分割することもできる、フリーミアムのiPhoneとiPad向けアプリである。',
          },
          {
            type: 'plain-terms',
            text: 'ポケットに入るモデル実行環境と考えてください。モデルをダウンロードしたあとはインターネットなしでチャットでき、同じ端末が、自宅の他のアプリ向けの小さなプライベートAIサーバーにもなります。',
          },
        ],
        items: [
          'レビュー対象のバージョン:2.4.1。[App Storeの掲載情報](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)によると最終更新は2026年12月22日で、初回リリースは2026年7月14日。',
          '価格:ダウンロードは無料。MLXHub Plusは日本のApp Store(2026年12月22日時点)で月額¥800、年額¥5,000、買い切り¥25,000と記載されている。開発者は2026年10月19日に、無料版はダウンロードしたモデル2つまでチャットが無制限だと述べている。アプリ内のペイウォールで確認してください。',
          'プラットフォーム:A14、M1以降のチップを搭載したiOSとiPadOSの26.0以降。開発者によると、RAMはどのモデルが載るかを左右するだけ。',
          '主な機能:LANサーバー(OpenAI・Ollama互換)、複数端末でのモデル分割、ツールとスキル、画像生成、Hugging Faceミラー。公式サイトによると、サーバーとメッシュにはPlusが必要。',
          '開発者の確認済み:開発者がコメントと訂正を寄せた。内容は「開発者から」に掲載。',
          'オープン性:クローズドソース。公開リポジトリは見つからなかった。',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'MLXHubを入手する',
        content: [
          '**MLXHubはApple App Storeで配布されています。** ダウンロードサイズは116 MBで、アプリはダウンロード無料、アプリ内課金ありです。',
          '本レビューは、PromptQuorumの[ローカルLLMソフトウェアディレクトリ](/ja/directory)を補完するものです。このディレクトリはMLXHubを他のモバイルやデスクトップのローカルAIツールと並べて掲載しています。',
        ],
        columns: ['入手経路', '入手方法'],
        rows: [
          {
            '入手経路': 'Apple App Store',
            '入手方法': '[App StoreのMLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            '入手経路': '公式サイト',
            '入手方法': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            '入手経路': 'プライバシーポリシー',
            '入手方法': '[MLXHubのプライバシーポリシー](https://mlxhub.app/privacy)',
          },
        ],
        note: '公開されているソースリポジトリは見つかりませんでした。Android版はなく、掲載情報の対象はAppleのプラットフォームのみです。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHubの概要',
        columns: ['項目', 'MLXHub'],
        rows: [
          { '項目': 'プラットフォーム', 'MLXHub': 'iOS、iPadOS(26.0以降)' },
          { '項目': '価格', 'MLXHub': '無料、アプリ内課金あり' },
          { '項目': 'ライセンス', 'MLXHub': 'クローズドソース' },
          { '項目': 'オフライン動作', 'MLXHub': 'モデルのダウンロード後はチャットがオフラインで可能' },
          { '項目': 'アプリ内モデルダウンロード', 'MLXHub': '可、Hugging Faceから' },
          { '項目': '画像入力', 'MLXHub': '可、ビジョン言語モデル' },
          { '項目': 'ローカルAPIサーバー', 'MLXHub': '可、LAN上のOpenAI互換' },
          { '項目': '音声入力/出力', 'MLXHub': 'あり。Voice ModeとVoice Center' },
          { '項目': '画像生成', 'MLXHub': 'あり。512 pxは無料、Plusで最大1280 px' },
          { '項目': 'Appleのオンデバイスモデル', 'MLXHub': 'あり。Apple Intelligence対応端末' },
        ],
        note: '各項目は、ローカルLLMソフトウェアディレクトリで使われているモバイルチャットの比較基準に沿っています。内容はApp Storeの掲載情報と公式サイトに基づいており、すべての機能が網羅されているわけではありません。モデルのダウンロード、Web検索、LANサーバー、メッシュにはネットワーク接続や他の端末が必要です。',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'MLXHubとは',
        content: [
          '**MLXHubはモデル実行環境が第一で、チャットクライアントは第二の役割です。** 掲載情報(英語)は「private offline chat & tools」(プライベートなオフラインチャットとツール)をうたい、「run supported larger models and serve chat and embeddings across your local network」(対応する大きなモデルを実行し、ローカルネットワーク全体にチャットと埋め込みを提供する)ことができると説明しています。いずれも英語の掲載文の引用で、日本語訳は参考訳です。公式サイトによれば、Apple siliconのためのAppleのMLXフレームワークであるmlx-swiftの上に、Swiftでネイティブに構築されています。',
          '公開者はJuan Colilla氏で、著作権表示は「DreamFoundries EU」です。自らをmacOS向けの無料ダウンロードと説明し、別の制作者を挙げている別アプリ[mlxhub.ai](https://mlxhub.ai/)と混同しないでください。掲載情報には、最新のアップデートとして2026年12月22日公開のバージョン2.4.1が表示されています(初回リリース:2026年7月14日)。',
          '本レビューはApp Storeの掲載情報と公式サイトのみに基づいています。実機テストは含まれていないため、速度、安定性、回答品質は評価していません。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**セットアップは、App Storeからのインストールに続けて、Hugging Faceからのモデルのダウンロードという流れです。** 掲載情報には初回起動時の流れが記載されていないため、以下の手順は掲載情報とサイトに記載されている内容に沿っています。',
        ],
        numberedItems: [
          {
            title: '端末とOSを確認する',
            whyItMatters: '掲載情報ではiOSまたはiPadOS 26.0以降が必要です。開発者によると、A14またはM1以降のチップを搭載した端末なら動作し、どのモデルが載るかはRAM次第です。',
          },
          {
            title: 'MLXHubをインストールする',
            whyItMatters: '[App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)から入手します。ダウンロードサイズは116 MBです。',
          },
          {
            title: 'モデルをダウンロードする',
            whyItMatters: 'アプリ内のHugging Faceカタログからオープンモデルを選びます。アプリは端末に載るかどうかを示しますが、Hugging Faceのメタデータが一貫していないことがあります。',
          },
          {
            title: 'チャットを使い、必要ならLANサーバーをオンにする',
            whyItMatters: 'モデルをダウンロードしたあとは、接続なしでチャットできます。LANサーバーは任意で、同じWi-Fi上の他のアプリが読み込み済みのモデルを使えるようになります。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**MLXHubの売りは、モデル実行環境の周りの守備範囲の広さです。** 以下はすべて、App Storeの掲載情報と公式サイトに基づいています。',
        ],
        items: [
          '**モデル。** Hugging Faceからオープンなテキストモデルとビジョン言語モデルをダウンロードする。掲載情報にはQwen3.6 35B-A3B、Bonsai 2 27B、Gemmaのモデルが挙げられている。テキストのみのチャットでは、メモリ節約のため必要なときだけビジョン用のコンポーネントを読み込む。',
          '**メモリとスキル。** メモリ機能が会話から事実を保持し、再利用できるカスタムスキルを作成できる。',
          '**ネイティブツール。** あらかじめ定義されたツールが、カレンダー、リマインダー、ヘルスケア、写真、ミュージックライブラリなどのAppleのフレームワークにアクセスする。各ツールで何ができるかは、掲載情報に詳細がない。',
          '**速度と適合性。** KVキャッシュでマルチターンのチャットが高速になり、RAMストレステストで、モデルを読み込む前に端末のメモリの余裕をベンチマークできる。',
          '**モデルの切り替えとミラー。** 会話の途中でテキストモデルとビジョンモデルを切り替えられ、Hugging Faceがブロックされている場合はコミュニティのHugging Faceミラーを使える。',
          '**大きなモデルのストリーミング。** 掲載情報は、Qwen3.6 35B-A3Bのような大きなモデル向けのNANDエキスパートストリーミングに触れているが、詳細は記載していない。',
          '**言語。** インターフェースは英語と11の言語で利用できます。App Storeの掲載情報にはアラビア語、中国語(簡体字・繁体字)、フランス語、ドイツ語、ギリシャ語、ヒンディー語、日本語、韓国語、ロシア語、スペイン語、トルコ語が挙げられており、日本語も含まれます。ポルトガル語は載っていません。',
          '**画像と音声。** 開発者は、2.3.0で加わったVoice ModeとVoice Center、画像生成、Apple Neural Engineへの対応を説明しています(開発者の説明であり、本レビューでは未検証)。公式サイトのFAQによると、画像は無料版で512 pxまで、Plusで最大1280 pxです。',
          '**Appleのオンデバイスモデル。** 掲載情報によると、Apple Intelligence対応端末ではAppleのオンデバイスモデルも使えます。',
          '**Web検索。** 任意のツールです。プライバシーポリシーによると、検索文はDuckDuckGoに送られ、選択した場合は360 Searchに送られます。',
          '**任意のベンチマーク。** 公式サイトによると、ベンチマークの結果はApple CloudKitに保存される公開ランキングに反映される場合があります。結果を公開する前にプライバシーポリシーを確認してください。',
          '**2.4.1の新機能(2026年12月22日)。** App Storeのリリースノートには、対応モデルの追加(Gemma 4の各バージョンやMiniCPM5 MoEなど)、より滑らかなストリーミング、分かりやすいツールカード、ダウンロードエラーの修正、最大級のモデルの一部をメモリに収まりきらない端末でも動かせることが記載されています。ローカルサーバーがツール呼び出しに対応したとも書かれています。いずれもリリースノートの記述であり、本レビューでは検証していません。',
          '**2.4.0の新機能(2026年12月7日)。** App Storeのバージョン履歴には、端末に収まらないモデルを外付けSSDに保管できること、サーバーのAPIキーのローテーションや編集、複数端末で推論を分担するリモートメッシュを含むTailscale対応の改善、いくつかの安定性の修正が記載されています。また、MLXHubは中国本土のApp Storeでは提供されなくなり、購入への影響はアプリ内で説明されるとも書かれています。いずれもリリースノートの記述であり、本レビューでは検証していません。',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'LANサーバーと分散推論',
        content: [
          '**LANサーバーは、端末を小さなOpenAI・Ollama互換のエンドポイントにします。** 公式サイト(2026年12月22日確認)によると、OpenAI形式のルート(/v1/chat/completions、/v1/completions、/v1/embeddings、/v1/rerank、/v1/images/generations、/v1/models)とOllama形式のルート(/api/chat、/api/generate、/api/embed、/api/tags)に対応し、既定ではポート8080で待ち受け、Bonjourで自分を公開し、同じネットワーク上のブラウザにWebチャットページを提供します。プライバシーポリシーによると、アプリ内で生成したAPIキーでサーバーを任意に保護でき、応答するのはローカルネットワークからの接続のみ、サーバーはMLXHubがフォアグラウンドで開いている間だけ動作します。2.4.1のリリースノートでは、サーバーのツール呼び出し対応が加わったとされています。',
          '**分散推論は、自分の複数の端末をまとめます。** 1台がホストになり、他の端末が参加して、それぞれがモデルのレイヤーの一部を受け持つため、どの端末単体でも載らないモデルを読み込めます。サイトによれば、端末はペアリングされ、通信は暗号化され、ネットワークの外には何も出ません。Wi-Fi経由のスループットは公開されていないため、モデルが載る1台の端末より遅くなると考えてください。',
          '**LANサーバーとメッシュの作成は、どちらも有料機能です。** 開発者によると、高度な機能にはPlusの購入が必要ですが、課金しなくてもアプリは使えます。たとえば、クラウドのアシスタントが落ちているときの代替や、機内での利用です。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '必要な端末要件',
        content: [
          '**MLXHubには、iOSまたはiPadOS 26.0以降と、A14またはM1以降のチップを搭載した端末が必要です。** RAMはどのモデルを動かせるかを左右するだけです。App Storeの掲載情報には、同じアプリがmacOS 26.0(Apple M1以降)とvisionOS 26.0でも利用可能と表示されていますが、別のデスクトップ版についての説明はありません。',
          'モデルサイズの実質的な限界は、今もRAMです。公式サイトのFAQによると、Appleはアプリのメモリ上限をiPhoneの方がiPadより厳しく設定しているため、大きなモデルはiPadの方が載りやすくなります。サイトは、載らないモデルでもダウンロードできてしまうことがあり、iOSがアプリを終了させる前にアプリが読み込みを止めようとするが、保証はないと警告しています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '料金とプライバシー',
        content: [
          '**MLXHubはダウンロード無料で、MLXHub Plusは日本のApp Storeで月額¥800、年額¥5,000、買い切り¥25,000と記載されています(2026年12月22日確認)。** 公式サイトのFAQによると、PlusではLANサーバー、複数端末でのモデルのホスト、スキル、データを変更するツール、より大きな画像(最大1280 px、512 pxは無料)が使えます。開発者は2026年10月19日に、さらに3つ以上のモデルのダウンロード、テーマとアイコン、今後のすべての機能も挙げ、無料版ではダウンロードしたモデル2つまでチャットが無制限だと述べました。現在のサイトにはこれらの記載がないため、頼りにする前にアプリ内のペイウォールで確認してください。モデルはHugging Faceから無料でダウンロードでき、トークン単位の料金はありません。',
          'LANサーバーは単体でも¥3,780で購入できます。開発者は2026年10月19日に、この金額は買い切りに充当されると述べており、掲載情報には¥25,000とは別に¥21,000の買い切り価格も表示されています。価格は日本のApp Storeのもので、他の国のストアでは金額が異なり、価格は変更されることがあります。',
          '**プライバシー(開発者のポリシー、2026年11月9日付け、バージョン2.3.1):** 推論は端末上で行われ、MLXHubのアカウントは不要です。仮名化された分析・診断データは既定で「匿名」レベルでオンになっており、設定ではオフ・匿名・拡張から選べ、オフにすると分析データは送信されなくなります(購入処理ではRevenueCatへの通信が続きます)。永続的なランダム識別子が使われ、これはRevenueCat経由の購入権限にも使われます。分析サービスのPostHog(EU)はIPアドレスからおおよその位置を推定します。ポリシーによると、会話の内容、プロンプト、回答、メモリ、ツールの入力と結果は分析に含まれず、広告用識別子も使われません。任意の機能は他のサービスに接続します。ダウンロードにはHugging FaceとModelScope、Web検索にはDuckDuckGoまたは360 Search、Appleのサービス、そして購入履歴がない場合にだけ表示されるバナーのためにKickstart Exchangeが挙げられています。',
          'アプリはクローズドソースであり、本レビューではネットワーク通信を検査していないため、プライバシーに関する記述は開発者自身によるものです。LANサーバーを有効にした場合、そこを流れるデータのプライバシーはWi-Fiネットワークの安全性次第です。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者から',
        content: [
          'MLXHubの開発者であるDreamFoundriesのJuan Colilla氏は、本ページを確認し、このアプリをなぜ作ったのかについて次のように語りました。読みやすさのために軽く編集しており、PromptQuorumの独立した編集上の評価ではなく、開発者自身の言葉として掲載します。',
          '「私はテック好きで、AIがもたらすものが大好きです。オープンウェイトAIの支持者でもあります。これは人々から遠ざけることができず、また遠ざけるべきでもない技術だと考えています。今の時代、差を生む要素だからです。',
          '私はAppleのデバイスも好きで、2018年からiOSエンジニアをしています。iPhoneやiPadでローカル推論を行うアプリはすでにありましたが、これらのデバイスにはもっと多くの可能性があると分かっていました。モデルのカタログが固定されたアプリでは、新しいモデルを使うにはアップデートを待たなければならず、SuperGemma 4 Obliteratedのようなカスタムモデルは論外です。Hugging Faceへの自由なアクセスを認めている他のアプリは、GGUFしか使わず、AppleのMLXの進展を活かしていませんでした。',
          'だから私はMLXHubを作りました。Apple端末でMLXモデルを動かす最高のアプリにしたいのです。ハードウェアを存分に活かし、互換性のあるあらゆるモデル(欧州のSwissAI Apertus 1.5、アラブ首長国連邦のIFM K2-Horizon、SuperGemma 4 uncensored)を使え、さらにQwen3.6 35B-A3BをNANDストリーミングで動かすような、載るとは思えないモデルまで扱えるようにしたいと考えています。',
          '私にとってMLXHubは自由の象徴であり、開発するときもその理念を心に留めています。だからこそ、ほとんどのユーザーは完全に無料で使えます。制限があるとしても、サーバーや状態を変更するツールなど、上級者向けのごく一部だけです。開発に費やした時間、資源、労力を支えてもらうためです。',
          '最新のアップデートである2.3.0では、MLXHubにシステムを視覚的に表すエンティティとVoice Centerが加わり、iPadが家庭のAIサーバーとして、質問に答えながら動けるようになります。Apple Homeに似ていますが、もっとテック寄りです。Voice Mode、画像生成、Apple Neural Engineへの対応、ベンチマークツールも無料で導入しました。MLXHubを、すべての人にとって頼れるアシスタントにしたいのです。オフラインで動き、速く、美しく、あらゆるiOS端末がローカルAIモデルとどう連携するかの基準になるアプリです。」',
        ],
        note: '— Juan Colilla、開発者(DreamFoundries)、コメント受領日:2026年10月19日(バージョン2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットと制約',
        columns: ['メリット', '実際の利用での意味', '制約・注意点'],
        rows: [
          {
            'メリット': 'オフラインのMLX推論',
            '実際の利用での意味': '接続なしで、Apple自身のフレームワークを使ってオープンモデルとチャットできる。',
            '制約・注意点': 'iOS 26とA14かM1以降のチップが必要。RAMがモデルサイズを制限する。',
          },
          {
            'メリット': 'LANサーバー',
            '実際の利用での意味': '同じWi-Fi上の他のアプリやブラウザが、読み込み済みのモデルを使える。',
            '制約・注意点': 'サイトによればPlus。アプリを開いている間のみ',
          },
          {
            'メリット': '複数端末での分割',
            '実際の利用での意味': '自分のどの端末にも載らないモデルを読み込める。',
            '制約・注意点': '有料(Plus)。Wi-Fi経由の速度は記載がなく、複数の端末が必要。',
          },
          {
            'メリット': 'ツール、メモリ、スキル',
            '実際の利用での意味': 'チャットからカレンダー、リマインダー、ヘルスケアにアクセスできる。',
            '制約・注意点': '状態を変更するツールはPlus。ツール別の詳細は掲載情報にない。',
          },
          {
            'メリット': '無料で始められる',
            '実際の利用での意味': '開発者によると無料版のチャットは無制限。トークン単位の料金はなし。',
            '制約・注意点': '無料は2モデル(開発者)。Plusは買い切り最大¥25,000',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub 対 代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格とライセンス', 'モデルの接続元', '主な違い'],
        rows: [
          {
            'アプリ': 'MLXHub',
            'プラットフォーム': 'iOS、iPadOS',
            '価格とライセンス': 'フリーミアム、クローズドソース',
            'モデルの接続元': 'Hugging Face(MLX)',
            '主な違い': 'LANサーバーと複数端末でのモデル分割に対応。オープンソースではない',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            'プラットフォーム': 'iOS、Mac',
            '価格とライセンス': 'ダウンロード無料、クローズドソース',
            'モデルの接続元': 'アプリ内のモデルカタログ',
            '主な違い': 'より簡単(掲載情報)。LM Linkはプレビュー(ifun.de)',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            'プラットフォーム': 'iOS、Android',
            '価格とライセンス': '無料、MIT',
            'モデルの接続元': 'Hugging Faceからのダウンロード',
            '主な違い': 'オープンソースでAndroidにも対応。LANサーバーの記載なし',
          },
          {
            'アプリ': '[Oscilla](/ja/power-local-llm/oscilla-review)',
            'プラットフォーム': 'iOS',
            '価格とライセンス': '無料、クローズドソース',
            'モデルの接続元': 'アプリ内の40以上のモデル',
            '主な違い': 'より大きな固定カタログ。ランタイムは明記されていない',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '価格とライセンス': '無料、MIT',
            'モデルの接続元': 'GGUFモデル',
            '主な違い': 'オープンソースでllama.cppベース、クロスプラットフォーム',
          },
        ],
        note: 'サードパーティアプリのプラットフォーム、価格、機能の詳細は頻繁に変更されます。決定前に各アプリ自体の掲載情報で現在の詳細を確認してください。LM Linkについては、ifun.de(2026年6月)がパソコン上のモデルに接続するプレビュー機能と説明しています。現在の状況はLocally AIの掲載情報で確認してください。「より簡単」という比較は各アプリの掲載情報に基づきます。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'MLXHubを使うべき人',
        items: [
          '**端末が載せられる最大級のモデルを使いたいiPadや最近のiPhoneのユーザー。** MLX、ストリーミング、端末のプールはいずれもその限界を狙ったものです。',
          '**ポケットサイズのAIサーバーを試したい人。** OpenAI互換のLANエンドポイントにより、ネットワーク上のスクリプトや他のアプリが端末を利用できます。',
          '**複数のApple端末を持っている人。** 複数端末での分割は、多くの代替アプリが記載していない機能です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'MLXHubを使うべきでない人',
        items: [
          '**オープンソースが必須の人。** コードは公開されていません。[Private Mind](/ja/power-local-llm/private-mind-review)と[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)はオープンソースです。',
          '**Androidユーザー。** 記載されているのはAppleのプラットフォームだけです。PocketPal AIとPrivate MindはどちらもAndroidで動作します。',
          '**iOS 26未満、またはA14やM1より古いチップの端末。** 掲載情報と開発者がその下限を定めています。',
          '**LANサーバーやメッシュを無料で使いたい人。** 公式サイトによると、サーバーと複数端末でのモデルのホストにはPlusが必要です。開発者は2026年10月19日に、無料版はダウンロードできるモデルが2つまでだと述べました。現在の上限はアプリ内のペイウォールで確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MLXHubは無料ですか?',
            a: 'ダウンロードは無料で、アプリ内課金があります。日本のApp Store(2026年12月22日確認)では、MLXHub Plusは月額¥800、年額¥5,000、買い切り¥25,000です。開発者は2026年10月19日に、無料版はダウンロードしたモデル2つまでチャットが無制限だと述べました。',
          },
          {
            q: 'MLXHub Plusで何が使えるようになりますか?',
            a: '公式サイトによると、LANサーバー、複数端末でのモデルのホスト、スキル、データを変更するツール、より大きな画像(最大1280 px)です。開発者は2026年10月19日に、3つ以上のモデルのダウンロード、テーマとアイコン、今後の機能も追加で挙げました。LANサーバーは単体でも¥3,780で販売されています。',
          },
          {
            q: 'MLXHubはどの端末で動作しますか?',
            a: 'iOSまたはiPadOS 26.0以降で、A14またはM1以降のチップを搭載したiPhoneとiPadなら動作します。RAMに最低要件はなく、どのモデルが載るかを左右します。',
          },
          {
            q: 'MLXHubを開発しているのは誰ですか?',
            a: 'Juan Colilla氏で、著作権表示は「DreamFoundries EU」です。mlxhub.aiのアプリは別の製品で、そのサイトではmacOSアプリと説明されています。',
          },
          {
            q: 'MLXHubはチャットをどこかに送信しますか?',
            a: '公式サイトは、推論は端末上で行われるとしています。プライバシーポリシー(2026年11月9日)によると、仮名化された分析・診断データは既定でオンで、設定からオフにできます。会話の内容は含まれないと記載されています。Web検索を使う場合、検索文はDuckDuckGoまたは360 Searchに送られます。',
          },
          {
            q: 'MLXHubはAndroidで動作しますか?',
            a: 'いいえ。掲載情報が対象としているのは、iPhone、iPad、そしてストアの表示によればApple M1搭載MacとApple Vision Proでの互換性のみです。',
          },
          {
            q: 'どのモデルを実行できますか?',
            a: 'Hugging Faceにある、MLX形式のオープンなテキストモデルとビジョンモデルです。掲載情報にはQwen3.6 35B-A3B、Bonsai 2 27B、Gemmaのモデルが挙げられています。',
          },
          {
            q: 'MLXHubでiPhoneにMLXモデルを動かせますか?',
            a: 'はい。iOSまたはiPadOS 26.0以降で、A14、M1以降のチップを搭載したiPhoneやiPadで動作し、どのモデルが載るかはRAM次第です。開発者は、Qwen3.6 35B-A3B(約20 GB)がエキスパートのストリーミングによって12 GBのiPhone 17 Pro Maxで動くと述べていますが、これは開発者の説明で、本レビューでは検証していません。第三者のデータとして、dev.toのテスト(iPhone 17 Pro 1台、iOS 26.4.2、コールドスタート3回の中央値、128トークンのチャット)では、MLX Swiftランタイムで毎秒61.2トークン(Qwen 3.5 2B)と47.5トークン(Gemma 4 E2B)でした。これはランタイムの測定で、MLXHub自体の測定ではありません。',
          },
          {
            q: 'MLXHubのサーバーはバックグラウンドでも動き続けますか?',
            a: '公式サイトによると、MLXHubがフォアグラウンドで開いている間だけ動作します。そのため他のアプリから使えるのはアプリを開いている間だけです。応答するのはローカルネットワークからの接続のみで、プライバシーポリシーによると、アプリ内で生成したAPIキーで任意に保護できます。',
          },
          {
            q: 'MLXHubはAppleのオンデバイスモデルを使えますか?',
            a: 'App Storeの掲載情報によると、Apple Intelligence対応端末ではAppleのオンデバイスモデルも使えます。対象端末はAppleの公式リストで確認してください。本レビューでは検証していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '最近のiPadやiPhoneをお持ちで、オフラインのMLXチャットに加えて、端末をローカルのエンドポイントとして使う、あるいは複数の端末をまとめてより大きなモデルを動かすという選択肢がほしい人には、書面上はよく合っています。',
          '注意点は透明性と成熟度です。クローズドソースであること、掲載情報にPlusの詳細がないこと(公式サイトと開発者は説明しています)、複数端末での分割の速度が公表されていないこと、分析が既定でオンであること(設定でオフにできます)、そして米国の掲載情報には2026年12月22日時点で16件の評価(平均4.3)しかなく、サンプルが小さいことです。2.3.0の追加機能は開発者の説明、2.4.1の変更点はリリースノートの記述であり、いずれも本レビューでは検証していません。',
          'オープンソースを求めるなら、[Private Mind](/ja/power-local-llm/private-mind-review)から始めてください。LANサーバーや複数端末での分割を使いたいなら、まずMLXHubの無料版を試してください。開発者によると、どちらも有料のPlus機能です。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのMLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — バージョン2.4.1、公開日、リリースノート、価格、サイズ、評価、開発者(2026年12月22日確認)。',
          '[MLXHub公式サイト](https://mlxhub.app) — 機能の説明、LANサーバーのルート、Plusの詳細、FAQ(2026年12月22日確認)。',
          '[MLXHubのプライバシーポリシー](https://mlxhub.app/privacy) — 分析、識別子、第三者、Web検索。2026年11月9日付け(バージョン2.3.1)。',
          'DreamFoundriesのJuan Colilla氏からのコメントと訂正(2026年10月19日受領) — Plusの機能、端末要件、2.3.0の価格、「開発者から」の本文。',
          '[日本のApp StoreのMLXHub](https://apps.apple.com/jp/app/id6766485144) — 円建ての価格(2026年12月22日確認)。',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — 第三者による単一端末でのランタイムのベンチマーク(英語)。',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — Locally AIのLM Linkに関するドイツ語の記事、2026年6月5日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのフリーミアムのオンデバイスアプリ。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。',
          '[Oscillaレビュー](/ja/power-local-llm/oscilla-review) — オンデバイスモデルの固定カタログを備えたiOSアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けのオープンソースのオンデバイスチャット。',
          '[mlx-serveレビュー](/ja/power-local-llm/mlx-serve-review) — Apple silicon搭載Mac向けのネイティブ推論サーバー。',
          '[完全なローカルLLMソフトウェアディレクトリ](/ja/directory) — プラットフォームを横断するローカルLLMツールのより広範なディレクトリ。',
          '[iPhoneで使うローカルAIガイド](/ja/power-local-llm/local-ai-on-iphone-guide) — iPhoneで何ができるか、どのアプリが対応しているか。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-zh.webp',
    title: 'MLXHub评测：适用于iPhone和iPad的设备端MLX聊天与局域网服务器',
    seoTitle: 'MLXHub评测：iPhone设备端MLX聊天与局域网服务器',
    intro:
      'MLXHub是一款iPhone和iPad应用，利用苹果的MLX框架在设备上运行开源模型，可以向您网络中的其他应用提供服务，还能把一个大模型拆分到您自己的多台设备上运行。本评测介绍它的App Store页面和官方网站记载了什么、哪些地方不明确，以及它与其他iOS本地AI应用的对比。',
    metaDescription:
      'MLXHub评测：iPhone和iPad上的设备端MLX聊天应用，可提供局域网服务器并在多台设备间拆分大模型，附价格、隐私政策要点与使用限制。',
    twitterDescription:
      'MLXHub评测：免费增值的iOS/iPadOS应用，离线运行MLX模型，通过局域网提供服务，并可跨设备拆分大模型。设备要求、定价、Plus解锁内容、隐私、局限与开发者评论。',
    audience:
      '想在iPhone或iPad上离线运行开源模型，并可选择把设备用作本地OpenAI兼容端点的用户——涵盖功能、设备要求、定价、隐私、局限和替代方案。',
    readTime: '8分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLXHub评测',
    targetKeywords: [
      'mlxhub评测',
      'mlxhub iOS应用',
      'mlx iPhone大模型应用',
      'iPhone离线运行大模型',
      'iPhone OpenAI兼容服务器',
      'iPhone iPad分布式推理',
      'mlx swift应用',
      'iPad本地AI应用',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub是一款免费增值、闭源的iPhone和iPad应用，可离线运行开源MLX模型，能通过兼容OpenAI和Ollama的API在您的Wi-Fi上提供服务，还能把一个模型拆分到您自己的多台设备上。本评测针对2.4.1版本。**',
    quickAnswerTop: {
      zh: {
        question: '想在iPhone或iPad上使用本地AI，MLXHub值得安装吗？',
        answer:
          '如果您有运行iOS 26、搭载A14或M1及更新芯片的iPhone或iPad，并且想要离线聊天，还可选用局域网端点或多设备模型拆分，那么值得。内存只决定能装下哪些模型。如果您需要开源、Android版本，或免费的局域网服务器，则可以跳过：代码并未公开，且据开发者称，服务器和mesh是付费的Plus功能。据其页面介绍，Locally AI和Private Mind是更简单的设备端替代方案。',
        bullets: [
          '免费下载，含应用内购买：Plus为每月$6.99、每年$44.99，或$229.99买断（美国App Store，2026年12月22日查看）。',
          '据开发者称，免费版聊天不限次数，最多下载两个模型；服务器、工具、技能和mesh需要Plus。',
          '通过mlx-swift在设备上运行开源文本和视觉模型；模型来自Hugging Face。',
          '可选的局域网服务器提供OpenAI风格路由（/v1/chat/completions、/v1/embeddings、/v1/images/generations等）和Ollama风格路由，仅在应用打开时响应。',
          '分布式推理可把一个模型拆分到同一网络中您自己配对的设备上。',
          '需要搭载A14、M1或更新芯片的iOS或iPadOS 26.0或更高版本设备；内存决定能装下哪些模型。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '获取MLXHub', anchor: 'get-it' },
      { label: 'MLXHub概览', anchor: 'at-a-glance' },
      { label: 'MLXHub是什么', anchor: 'what-is-mlxhub' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '功能', anchor: 'features' },
      { label: '局域网服务器与分布式推理', anchor: 'lan-and-distributed' },
      { label: '设备要求', anchor: 'requirements' },
      { label: '定价与隐私', anchor: 'privacy' },
      { label: '开发者的话', anchor: 'from-the-maker' },
      { label: '权衡：优点与局限', anchor: 'tradeoffs' },
      { label: 'MLXHub与替代方案对比', anchor: 'vs-alternatives' },
      { label: '谁适合使用MLXHub', anchor: 'who-should-use' },
      { label: '谁不适合使用MLXHub', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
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
            text: 'MLXHub由开发者Juan Colilla打造（他审阅了本文），是一款免费增值的iPhone和iPad应用，基于苹果的MLX框架离线运行开源模型，可向您的网络提供服务，并能把一个模型拆分到您的多台设备上。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作装在口袋里的模型运行器：模型下载完成后，聊天无需联网；同一台设备还能充当小型私有AI服务器，供家中的其他应用使用。',
          },
        ],
        items: [
          '评测版本：2.4.1，据[App Store页面](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)最近更新于2026年12月22日；首次发布于2026年7月14日。',
          '价格：免费下载；MLXHub Plus在美国商店（2026年12月22日）列为每月$6.99、每年$44.99和$229.99买断。开发者于2026年10月19日称免费版聊天不限次数，最多下载两个模型；请在应用内付费墙核实。',
          '平台：搭载A14、M1或更新芯片的iOS和iPadOS 26.0或更高版本设备；开发者称内存只决定能装下哪些模型。',
          '主要功能：局域网服务器（兼容OpenAI和Ollama）、跨设备模型拆分、工具与技能、图像生成、Hugging Face镜像；据官方网站，服务器和mesh需要Plus。',
          '开发者已审阅：开发者提供了评论和更正，见“开发者的话”一节。',
          '开放性：闭源；没有找到公开的代码仓库。',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: '获取MLXHub',
        content: [
          '**MLXHub通过Apple App Store发布。** 下载大小为116 MB，应用免费下载，含应用内购买。',
          '本评测是PromptQuorum[本地LLM软件目录](/zh/directory)的配套文章，该目录将MLXHub与其他移动端和桌面端本地AI工具一并列出。',
        ],
        columns: ['渠道', '获取方式'],
        rows: [
          {
            '渠道': 'Apple App Store',
            '获取方式': '[App Store上的MLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            '渠道': '官方网站',
            '获取方式': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            '渠道': '隐私政策',
            '获取方式': '[MLXHub隐私政策](https://mlxhub.app/privacy)',
          },
        ],
        note: '没有找到公开的源代码仓库。没有Android版本；应用页面只涵盖Apple平台。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub概览',
        columns: ['属性', 'MLXHub'],
        rows: [
          { '属性': '平台', 'MLXHub': 'iOS、iPadOS（26.0+）' },
          { '属性': '价格', 'MLXHub': '免费，含应用内购买' },
          { '属性': '许可证', 'MLXHub': '闭源' },
          { '属性': '离线使用', 'MLXHub': '下载模型后聊天可离线使用' },
          { '属性': '应用内下载模型', 'MLXHub': '是，来自Hugging Face' },
          { '属性': '图像输入', 'MLXHub': '是，视觉语言模型' },
          { '属性': '本地API服务器', 'MLXHub': '是，局域网内兼容OpenAI' },
          { '属性': '语音输入/输出', 'MLXHub': '有，语音模式和语音中心' },
          { '属性': '图像生成', 'MLXHub': '支持，512 px免费，Plus最高1280 px' },
          { '属性': 'Apple设备端模型', 'MLXHub': '支持，限Apple Intelligence设备' },
        ],
        note: '各属性沿用本地LLM软件目录中使用的移动端聊天对比项。它们来自App Store页面和官方网站，而这些来源并未涵盖所有功能。模型下载、网页搜索、局域网服务器和mesh需要网络连接或其他设备。',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'MLXHub是什么',
        content: [
          '**MLXHub首先是设备端模型运行器，其次才是聊天客户端。** 应用页面的宣传语是英文原文“private offline chat & tools”（私密离线聊天与工具），并称可让您“run supported larger models and serve chat and embeddings across your local network”（运行受支持的较大模型，并在本地网络中提供聊天和嵌入服务）。以上两句均引自英文页面。官方网站称它以Swift原生构建，基于mlx-swift，即苹果面向Apple silicon的MLX框架。',
          '它由Juan Colilla发布，版权声明为“DreamFoundries EU”。请不要把它与[mlxhub.ai](https://mlxhub.ai/)混淆，后者自称是免费的macOS下载应用，并标注了另一位制作者。页面显示最新更新为2026年12月22日发布的2.4.1版本（首次发布：2026年7月14日）。',
          '本评测仅依据App Store页面和官方网站撰写，不包含实际测试，因此这里不对速度、稳定性和回答质量进行评价。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**设置过程就是先从App Store安装，再从Hugging Face下载模型。** 应用页面没有记载首次运行的流程，因此以下步骤依据页面和网站所述内容整理。',
        ],
        numberedItems: [
          {
            title: '确认设备和系统版本',
            whyItMatters: '应用页面要求iOS或iPadOS 26.0或更高版本，开发者称搭载A14或M1及更新芯片的设备均可使用，由内存决定能装下哪些模型。',
          },
          {
            title: '安装MLXHub',
            whyItMatters: '可从[App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)获取；下载大小为116 MB。',
          },
          {
            title: '下载模型',
            whyItMatters: '从应用内的Hugging Face目录中选择一个开源模型。应用会提示它是否装得下，但Hugging Face的元数据有时并不一致。',
          },
          {
            title: '开始聊天，再按需开启局域网服务器',
            whyItMatters: '模型下载完成后，聊天无需联网。局域网服务器是可选的，可让您Wi-Fi上的其他应用使用已加载的模型。',
          },
        ],
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**MLXHub的卖点是围绕模型运行器提供了广泛的配套功能。** 以下内容均来自App Store页面和官方网站。',
        ],
        items: [
          '**模型。** 从Hugging Face下载开源文本模型和视觉语言模型；页面点名了Qwen3.6 35B-A3B、Bonsai 2 27B和Gemma系列模型。纯文本聊天只在需要时才加载视觉组件，以节省内存。',
          '**记忆与技能。** 记忆系统会保存对话中的事实，您还可以创建可复用的自定义技能。',
          '**原生工具。** 预置工具可调用日历、提醒事项、健康、照片和音乐资料库等Apple框架；页面没有说明每个工具具体能做什么。',
          '**速度与适配。** KV缓存可加快多轮聊天，加载模型之前，内存压力测试会评估您设备的内存余量。',
          '**模型切换与镜像。** 可在对话中途在文本模型和视觉模型之间切换；当Hugging Face无法访问时，可使用社区提供的Hugging Face镜像。',
          '**大模型流式加载。** 页面提到了面向Qwen3.6 35B-A3B等较大模型的NAND专家流式加载，但没有给出更多细节。',
          '**语言。** 界面提供英语和另外11种语言；App Store页面列出阿拉伯语、中文（简体和繁体）、法语、德语、希腊语、印地语、日语、韩语、俄语、西班牙语和土耳其语，其中包含简体中文。未列出葡萄牙语。',
          '**图像与语音。** 开发者介绍了2.3.0加入的语音模式和语音中心、图像生成以及对Apple Neural Engine的支持（开发者的说法，本评测未测试）。官方网站FAQ称，免费版图像限制为512 px，Plus最高可达1280 px。',
          '**Apple设备端模型。** 页面称，在支持Apple Intelligence的设备上，也可以使用Apple的设备端模型。',
          '**网页搜索。** 可选工具；据隐私政策，查询文本会发送给DuckDuckGo，若您选择则发送给360 Search。',
          '**可选基准测试。** 官网介绍了一项基准测试，其结果可能进入存储在Apple CloudKit中的公开排名；发布结果前请阅读隐私政策。',
          '**2.4.1新增（2026年12月22日）。** App Store更新说明列出了更多兼容模型（包括更多Gemma 4版本和MiniCPM5 MoE）、更流畅的流式输出、更清晰的工具卡片、下载错误修复，以及让部分最大的模型在内存装不下的设备上也能运行。更新说明还称本地服务器现已支持工具调用。这些是更新说明中的表述，本评测未测试。',
          '**2.4.0新增（2026年12月7日）。** App Store版本历史提到：可用外接SSD存放设备装不下的模型，可轮换或编辑服务器的API密钥，改进了Tailscale支持（包括在多台设备间分担推理的远程mesh），以及若干稳定性修复。其中还称，MLXHub将不再在中国大陆App Store上架，应用内会说明这对购买意味着什么。这些是更新说明中的表述，本评测未测试。',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: '局域网服务器与分布式推理',
        content: [
          '**局域网服务器可把您的设备变成一个小型的OpenAI和Ollama兼容端点。** 据官方网站（2026年12月22日查看），它提供OpenAI风格路由（/v1/chat/completions、/v1/completions、/v1/embeddings、/v1/rerank、/v1/images/generations、/v1/models）和Ollama风格路由（/api/chat、/api/generate、/api/embed、/api/tags），默认监听8080端口，通过Bonjour自我公布，并向同一网络中的任何浏览器提供网页聊天页面。据隐私政策，可选用在应用内生成的API密钥保护服务器，且仅响应本地网络的连接，且服务器仅在MLXHub于前台打开时运行。2.4.1的更新说明称服务器新增了工具调用支持。',
          '**分布式推理可把您自己的多台设备组合在一起。** 一台设备作为主机，其他设备加入，各自承担模型的一部分层，因此单台设备都装不下的模型也能加载。网站称设备之间需要配对且流量经过加密，数据不会离开该网络。Wi-Fi下的吞吐量没有公布，因此请预期它会比一台能完整装下该模型的单设备更慢。',
          '**局域网服务器和mesh创建都是付费功能。** 开发者称高级功能需要购买Plus，而任何人都可以不付费使用该应用，例如在云端助手宕机时或在飞机上作为备用。',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '设备要求',
        content: [
          '**MLXHub需要iOS或iPadOS 26.0或更高版本，以及搭载A14或M1及更新芯片的设备。** 内存只决定您能运行哪些模型。App Store页面还显示同一应用提供macOS 26.0（Apple M1或更新芯片）和visionOS 26.0版本，但没有描述单独的桌面版。',
          '内存仍然是模型大小的实际上限。据官方网站FAQ，苹果对iPhone上应用的内存限制比iPad更严格，因此较大的模型在iPad上更常能装下。网站警告说，装不下的模型有时仍可能被下载下来，应用会在iOS强制关闭应用之前设法阻止其加载，但不作保证。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '定价与隐私',
        content: [
          '**MLXHub免费下载，MLXHub Plus在美国App Store列为每月$6.99、每年$44.99和$229.99买断（2026年12月22日查看）。** 据官方网站FAQ，Plus增加了局域网服务器、跨设备托管模型、技能、会修改数据的工具和更大的图像（最高1280 px；512 px免费）。开发者于2026年10月19日还提到超过两个的已下载模型、主题和图标以及未来的所有功能，并称免费版聊天不限次数，最多下载两个模型；当前网站没有重复这些说法，因此在依赖其中某一项之前，请先在应用内查看付费墙。模型从Hugging Face免费下载，无按token计费。',
          '局域网服务器也可单独购买，价格为$34.49；开发者于2026年10月19日称这笔金额会抵扣买断价，页面还显示了$195.99的第二个买断价格（对比$229.99）。价格来自美国商店，其他国家或地区的商店显示的金额不同，价格也可能变化。',
          '**隐私，依据开发者2026年11月9日的政策（版本2.3.1）：** 推理在设备上运行，无需MLXHub账号。假名化（带持久随机标识符）的分析与诊断数据默认以“匿名”级别开启；设置中有关闭、匿名和扩展三档，选择关闭则停止发送分析数据（购买处理仍会联系RevenueCat）。应用使用一个持久的随机标识符，同一标识符也用于通过RevenueCat管理购买权益，分析服务PostHog（欧盟）会根据IP地址推断大致位置。政策称对话内容、提示词、回答、记忆以及工具的输入和结果从不包含在分析中，也不使用广告标识符。可选功能会联系其他服务：下载使用Hugging Face和ModelScope，网页搜索使用DuckDuckGo或360 Search，另有Apple服务，以及仅在尚未购买时显示横幅的Kickstart Exchange。',
          '该应用是闭源的，本评测没有检查网络流量，因此隐私方面的说法来自开发者自己。如果您启用局域网服务器，其中数据的私密程度取决于您的Wi-Fi网络。',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '开发者的话',
        content: [
          'MLXHub的开发者、DreamFoundries的Juan Colilla审阅了本文，并分享了他打造这款应用的原因。以下内容是开发者本人的话，为便于阅读做了少量编辑，并非PromptQuorum的独立编辑评价：',
          '“我是一名技术爱好者，热爱AI带给我们的一切。我支持开放权重AI；我认为这项技术不能也不应该被人们拒之门外，因为在今天它是一个拉开差距的因素。',
          '我也热爱苹果设备，自2018年起我就是一名iOS工程师。虽然已有一些应用把本地推理带到了iPhone和iPad上，但我知道这些设备能做的远不止于此。模型目录固定的应用，要等到更新之后才能用上新模型，像SuperGemma 4 Obliterated这样的自定义模型更是想都别想。另一些允许免费访问Hugging Face的应用只支持GGUF，没有利用苹果MLX的开发成果。',
          '这就是我打造MLXHub的原因：我希望它成为在苹果设备上运行MLX模型的最佳应用，充分发挥硬件性能，能够使用所有兼容的模型（来自欧洲的SwissAI Apertus 1.5、来自阿联酋的IFM K2-Horizon、SuperGemma 4 uncensored），甚至是那些您想不到能装下的模型，比如通过NAND流式加载运行的Qwen3.6 35B-A3B。',
          'MLXHub对我来说代表着自由，这也是我开发它时心中的理念。因此，大多数用户可以完全免费使用它；现有的限制很少，只针对高级用户，比如服务器或会修改内容的工具，用来支撑开发所投入的时间、资源和精力。',
          '在最新的2.3.0更新中，MLXHub加入了一个代表系统的可视化形象和语音中心，让您的iPad在回答问题的同时，还能充当家庭AI服务器。有点像Apple Home，但更偏技术向。我还免费加入了语音模式、图像生成、Apple Neural Engine支持和基准测试工具。我希望MLXHub成为人人可靠的助手：它能离线工作，速度快，界面美观，是任何iOS设备使用本地AI模型的标杆。”',
        ],
        note: '— Juan Colilla，开发者（DreamFoundries），评论收到日期：2026年10月19日（版本2.3.0）',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡：优点与局限',
        columns: ['优点', '实际使用中的意义', '局限/注意事项'],
        rows: [
          {
            '优点': '离线MLX推理',
            '实际使用中的意义': '无需联网，借助苹果自家框架与开源模型聊天。',
            '局限/注意事项': '需要iOS 26和A14或M1芯片；内存决定模型大小上限。',
          },
          {
            '优点': '局域网服务器',
            '实际使用中的意义': 'Wi-Fi上的其他应用和浏览器可使用已加载的模型。',
            '局限/注意事项': '据官网为Plus；仅在应用打开时运行',
          },
          {
            '优点': '多设备拆分',
            '实际使用中的意义': '加载您任何单台设备都装不下的模型。',
            '局限/注意事项': '付费（Plus）；Wi-Fi下的速度没有记载；需要多台设备。',
          },
          {
            '优点': '工具、记忆和技能',
            '实际使用中的意义': '在聊天中调用日历、提醒事项和健康。',
            '局限/注意事项': '会修改内容的工具需Plus；页面没有逐个说明工具。',
          },
          {
            '优点': '可免费开始',
            '实际使用中的意义': '据开发者称聊天不限次数；没有按token计费。',
            '局限/注意事项': '免费2个模型（开发者）；Plus最高$229.99买断',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub与替代方案对比',
        columns: ['应用', '平台', '价格与许可证', '模型来源', '主要区别'],
        rows: [
          {
            '应用': 'MLXHub',
            '平台': 'iOS、iPadOS',
            '价格与许可证': '免费增值，闭源',
            '模型来源': 'Hugging Face（MLX）',
            '主要区别': '局域网服务器和多设备模型拆分；不是开源',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iOS、Mac',
            '价格与许可证': '免费下载，闭源',
            '模型来源': '应用内模型目录',
            '主要区别': '页面称更简单；LM Link为预览功能（ifun.de）',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS、Android',
            '价格与许可证': '免费，MIT',
            '模型来源': 'Hugging Face下载',
            '主要区别': '开源，也支持Android；未列出局域网服务器',
          },
          {
            '应用': '[Oscilla](/zh/power-local-llm/oscilla-review)',
            '平台': 'iOS',
            '价格与许可证': '免费，闭源',
            '模型来源': '40多个应用内模型',
            '主要区别': '固定目录更大；未说明所用运行时',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格与许可证': '免费，MIT',
            '模型来源': 'GGUF模型',
            '主要区别': '开源，基于llama.cpp，跨平台',
          },
        ],
        note: '第三方应用的平台、价格和功能细节经常变化。做决定前，请在各应用自己的页面上核实最新信息。关于LM Link，ifun.de（2026年6月）称其为用于连接您电脑上模型的预览功能；当前状态请以Locally AI的页面为准。“更简单”的比较依据各应用自己的页面。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用MLXHub',
        items: [
          '**希望运行设备所能容纳的最大模型的iPad和较新iPhone用户。** MLX、流式加载和设备组合针对的都是这一上限。',
          '**想要一台口袋AI服务器的折腾爱好者。** 兼容OpenAI的局域网端点可让您网络中的脚本和其他应用使用这台设备。',
          '**拥有多台Apple设备的用户。** 多设备拆分是大多数替代方案没有列出的功能。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不适合使用MLXHub',
        items: [
          '**需要开源的用户。** 代码并未公开；[Private Mind](/zh/power-local-llm/private-mind-review)和[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)都是开源的。',
          '**Android用户。** 只列出了Apple平台；PocketPal AI和Private Mind都支持Android。',
          '**系统低于iOS 26或芯片早于A14或M1的设备。** 应用页面和开发者设定了这些门槛。',
          '**想免费使用局域网服务器或mesh的人。** 据官方网站，服务器和跨设备托管模型需要Plus。开发者于2026年10月19日称免费版限于两个已下载的模型；当前上限请以应用内付费墙为准。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MLXHub免费吗？',
            a: '免费下载，含应用内购买：MLXHub Plus在美国App Store为每月$6.99、每年$44.99或$229.99买断（2026年12月22日查看）。开发者于2026年10月19日称免费版聊天不限次数，最多下载两个模型。',
          },
          {
            q: 'MLXHub Plus解锁了什么？',
            a: '据官方网站：局域网服务器、跨设备托管模型、技能、会修改数据的工具和更大的图像（最高1280 px）。开发者于2026年10月19日补充：超过两个的已下载模型、主题和图标以及未来的功能。局域网服务器也单独出售，价格为$34.49。',
          },
          {
            q: '哪些设备可以运行MLXHub？',
            a: '任何运行iOS或iPadOS 26.0或更高版本、搭载A14或M1及更新芯片的iPhone或iPad。内存没有最低要求，它只决定能装下哪些模型。',
          },
          {
            q: 'MLXHub是谁开发的？',
            a: 'Juan Colilla，版权声明为“DreamFoundries EU”。mlxhub.ai应用是另一款产品，其自家网站称其为macOS应用。',
          },
          {
            q: 'MLXHub会把我的聊天内容发送到别处吗？',
            a: '网站称推理在设备上运行。据隐私政策（2026年11月9日），假名化（带持久随机标识符）的分析和诊断数据默认开启，可在设置中关闭；政策称对话内容从不包含在内。若您使用网页搜索，查询文本会发送给DuckDuckGo或360 Search。',
          },
          {
            q: 'MLXHub能在Android上使用吗？',
            a: '不能。应用页面只涵盖iPhone、iPad，以及商店中标注的搭载Apple M1的Mac和Apple Vision Pro兼容性。',
          },
          {
            q: '我可以运行哪些模型？',
            a: '来自Hugging Face的开源MLX格式文本模型和视觉模型。页面点名了Qwen3.6 35B-A3B、Bonsai 2 27B和Gemma系列模型。',
          },
          {
            q: '我能用MLXHub在iPhone上运行MLX模型吗？',
            a: '可以，需要iOS或iPadOS 26.0或更高版本，以及A14、M1或更新的芯片；内存决定哪些模型装得下。开发者称Qwen3.6 35B-A3B（约20 GB）通过专家流式加载可在12 GB的iPhone 17 Pro Max上运行；这是开发者的说法，本评测未测试。作为第三方数据，dev.to上的一项测试（单台iPhone 17 Pro、iOS 26.4.2、三次冷启动取中位数、128 token的聊天）在MLX Swift运行时上测得Qwen 3.5 2B为每秒61.2个token，Gemma 4 E2B为47.5个；它测量的是运行时，而不是MLXHub本身。',
          },
          {
            q: 'MLXHub的服务器会在后台持续运行吗？',
            a: '据官方网站，它仅在MLXHub于前台打开时运行，因此其他应用只有在该应用打开时才能访问它。它只响应本地网络的连接；据隐私政策，可选用在应用内生成的API密钥保护它。',
          },
          {
            q: 'MLXHub能使用Apple的设备端模型吗？',
            a: 'App Store页面称，在支持Apple Intelligence的设备上也可以使用Apple的设备端模型。哪些设备符合条件请以Apple自己的列表为准；本评测未测试。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '从纸面上看，对于拥有较新iPad或iPhone、想要离线MLX聊天，并希望可以把设备用作本地端点，或组合多台设备来运行更大模型的用户，MLXHub很合适。',
          '需要注意的是透明度和成熟度：它是闭源的，应用页面没有详述Plus（官方网站和开发者有说明），跨设备拆分的速度没有公布，分析默认开启（可在设置中关闭），并且美国页面在2026年12月22日仅显示16个评分、平均4.3，样本很小。2.3.0的新增内容是开发者的描述，2.4.1的变化来自更新说明，本评测均未测试。',
          '如果您想要开源方案，请先从[Private Mind](/zh/power-local-llm/private-mind-review)开始。如果您想要局域网服务器或多设备拆分，可以先试用MLXHub的免费版；据开发者称，这两者都是付费的Plus功能。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store上的MLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — 版本2.4.1、发布日期、更新说明、价格、大小、评分和开发者，2026年12月22日查看。',
          '[MLXHub官方网站](https://mlxhub.app) — 功能说明、局域网服务器路由、Plus详情和FAQ，2026年12月22日查看。',
          '[MLXHub隐私政策](https://mlxhub.app/privacy) — 分析、标识符、第三方和网页搜索；日期为2026年11月9日（版本2.3.1）。',
          '开发者Juan Colilla（DreamFoundries）的评论与更正，2026年10月19日收到 — Plus功能、设备要求、2.3.0定价以及“开发者的话”文本。',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — 第三方在单台设备上的运行时基准测试（英文）。',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — 德语报道，介绍Locally AI中的LM Link，2026年6月5日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI评测](/zh/power-local-llm/locally-ai-review) — 适用于iPhone、iPad和Mac的免费增值设备端应用。',
          '[Private Mind评测](/zh/power-local-llm/private-mind-review) — 适用于iPhone和Android的开源离线聊天应用。',
          '[Oscilla评测](/zh/power-local-llm/oscilla-review) — 内置固定设备端模型目录的iOS应用。',
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 适用于iOS和Android的开源设备端聊天应用。',
          '[mlx-serve评测](/zh/power-local-llm/mlx-serve-review) — 适用于Apple silicon Mac的原生推理服务器。',
          '[完整本地LLM软件目录](/zh/directory) — 涵盖多平台本地LLM工具的更全面目录。',
          '[iPhone本地AI指南](/zh/power-local-llm/local-ai-on-iphone-guide) — iPhone上能做什么，哪些应用支持。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-es.webp',
    title: 'Reseña de MLXHub: chat MLX en el dispositivo y servidor LAN para iPhone y iPad',
    seoTitle: 'Reseña de MLXHub: chat MLX y servidor LAN en iPhone',
    intro:
      'MLXHub es una app para iPhone y iPad que ejecuta modelos abiertos en el propio dispositivo con el framework MLX de Apple, puede servirlos a otras apps de tu red y puede repartir un modelo grande entre varios de tus dispositivos. Esta reseña explica qué documentan su ficha de la App Store y su sitio oficial, qué queda poco claro y cómo se compara con otras apps de IA local para iOS.',
    metaDescription:
      'Reseña de MLXHub: app para iPhone y iPad que ejecuta modelos MLX en local, los sirve por tu red y reparte modelos grandes. Precios y privacidad.',
    twitterDescription:
      'Reseña de MLXHub: una app freemium de iOS/iPadOS que ejecuta modelos MLX sin conexión, los sirve por tu LAN y reparte modelos grandes entre dispositivos. Requisitos, precios, qué desbloquea Plus, privacidad, límites y comentarios del desarrollador.',
    audience:
      'Usuarios de iPhone y iPad que quieren ejecutar modelos abiertos sin conexión y, opcionalmente, usar el dispositivo como endpoint local compatible con OpenAI — cubre funciones, requisitos, precios, privacidad, límites y alternativas.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de MLXHub',
    targetKeywords: [
      'reseña mlxhub',
      'mlxhub app ios',
      'app mlx iphone llm',
      'ejecutar llm en iphone sin conexión',
      'servidor compatible con openai iphone',
      'inferencia distribuida iphone ipad',
      'app mlx swift',
      'app ia local ipad',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub es una app freemium y de código cerrado para iPhone y iPad que ejecuta modelos MLX abiertos sin conexión, puede servirlos en tu Wi-Fi con una API compatible con OpenAI y Ollama, y puede repartir un modelo entre tus dispositivos. Esta reseña cubre la versión 2.4.1.**',
    quickAnswerTop: {
      es: {
        question: '¿Vale la pena instalar MLXHub para IA local en un iPhone o iPad?',
        answer:
          'Sí, si tienes un iPhone o iPad con iOS 26 y un chip A14 o M1 o más reciente, y quieres chat sin conexión, opcionalmente con un endpoint LAN o reparto de modelos entre dispositivos. La RAM solo decide qué modelos caben. Descártala si necesitas código abierto, Android o un servidor LAN gratuito: el código no es público y, según el desarrollador, el servidor y el mesh son funciones de pago de Plus. Según sus fichas, Locally AI y Private Mind son alternativas más sencillas en el dispositivo.',
        bullets: [
          'Descarga gratuita con compras dentro de la app: Plus a 5,99 € al mes, 39,99 € al año o 199,99 € de por vida (App Store de España, leído el 22 de diciembre de 2026).',
          'Según el desarrollador, el chat es ilimitado en el nivel gratuito, con hasta dos modelos descargados; el servidor, las herramientas, las skills y el mesh requieren Plus.',
          'Ejecuta modelos abiertos de texto y visión en el dispositivo con mlx-swift; los modelos vienen de Hugging Face.',
          'Servidor LAN opcional con rutas al estilo OpenAI (/v1/chat/completions, /v1/embeddings, /v1/images/generations y más) y al estilo Ollama; solo responde mientras la app está abierta.',
          'La inferencia distribuida reparte un modelo entre tus propios dispositivos emparejados de la misma red.',
          'Requiere iOS o iPadOS 26.0 o posterior con un chip A14, M1 o más reciente; la RAM decide qué modelos caben.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Cómo conseguir MLXHub', anchor: 'get-it' },
      { label: 'MLXHub de un vistazo', anchor: 'at-a-glance' },
      { label: 'Qué es MLXHub', anchor: 'what-is-mlxhub' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Servidor LAN e inferencia distribuida', anchor: 'lan-and-distributed' },
      { label: 'Requisitos del dispositivo', anchor: 'requirements' },
      { label: 'Precios y privacidad', anchor: 'privacy' },
      { label: 'Del creador', anchor: 'from-the-maker' },
      { label: 'Compensaciones: ventajas frente a limitaciones', anchor: 'tradeoffs' },
      { label: 'MLXHub frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar MLXHub', anchor: 'who-should-use' },
      { label: 'Quién no debería usar MLXHub', anchor: 'who-should-not-use' },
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
            text: 'MLXHub, del desarrollador Juan Colilla, quien revisó esta página, es una app freemium para iPhone y iPad que ejecuta modelos abiertos sin conexión con el framework MLX de Apple, los sirve a tu red y puede repartir un modelo entre varios de tus dispositivos.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en ella como un ejecutor de modelos que llevas en el bolsillo: el chat funciona sin internet una vez descargado un modelo, y el mismo dispositivo puede actuar como un pequeño servidor de IA privado para otras apps de casa.',
          },
        ],
        items: [
          'Versión reseñada: 2.4.1, actualizada por última vez el 22 de diciembre de 2026 según la [ficha de la App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); primera publicación el 14 de julio de 2026.',
          'Precio: descarga gratuita; MLXHub Plus figura a 5,99 € al mes, 39,99 € al año y 199,99 € de por vida en el App Store de España (22 de diciembre de 2026). El desarrollador indicó el 19 de octubre de 2026 que el chat es ilimitado en el nivel gratuito, con hasta dos modelos descargados; revisa el muro de pago en la app.',
          'Plataforma: iOS y iPadOS 26.0 o posterior con un chip A14, M1 o más reciente; el desarrollador indica que la RAM solo decide qué modelos caben.',
          'Funciones destacadas: servidor LAN (compatible con OpenAI y Ollama), reparto de modelos entre dispositivos, herramientas y skills, generación de imágenes, espejos de Hugging Face; según el sitio oficial, el servidor y el mesh requieren Plus.',
          'Revisada por el creador: el desarrollador aportó comentarios y correcciones, que se recogen en la sección Del creador.',
          'Apertura: código cerrado; no se encontró ningún repositorio público.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'Cómo conseguir MLXHub',
        content: [
          '**MLXHub se distribuye a través de la App Store de Apple.** La descarga ocupa 116 MB y la app se descarga gratis con compras dentro de la app.',
          'Esta reseña complementa el [directorio de software LLM local](/es/directory) de PromptQuorum, que incluye MLXHub junto a otras herramientas de IA local móviles y de escritorio.',
        ],
        columns: ['Canal', 'Cómo conseguirla'],
        rows: [
          {
            'Canal': 'App Store de Apple',
            'Cómo conseguirla': '[MLXHub: Local AI & LLM Server en la App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'Canal': 'Sitio oficial',
            'Cómo conseguirla': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'Canal': 'Política de privacidad',
            'Cómo conseguirla': '[Política de privacidad de MLXHub](https://mlxhub.app/privacy)',
          },
        ],
        note: 'No se encontró ningún repositorio público de código fuente. No hay versión para Android; la ficha cubre solo plataformas de Apple.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub de un vistazo',
        columns: ['Atributo', 'MLXHub'],
        rows: [
          { 'Atributo': 'Plataforma', 'MLXHub': 'iOS, iPadOS (26.0+)' },
          { 'Atributo': 'Precio', 'MLXHub': 'Gratis, compras dentro de la app' },
          { 'Atributo': 'Licencia', 'MLXHub': 'Código cerrado' },
          { 'Atributo': 'Funciona sin conexión', 'MLXHub': 'Chat sin conexión tras descargar un modelo' },
          { 'Atributo': 'Descarga de modelos en la app', 'MLXHub': 'Sí, desde Hugging Face' },
          { 'Atributo': 'Entrada de imágenes', 'MLXHub': 'Sí, modelos de visión y lenguaje' },
          { 'Atributo': 'Servidor de API local', 'MLXHub': 'Sí, compatible con OpenAI en tu LAN' },
          { 'Atributo': 'Entrada / salida de voz', 'MLXHub': 'Sí, Modo de voz y Centro de voz' },
          { 'Atributo': 'Generación de imágenes', 'MLXHub': 'Sí, 512 px gratis, hasta 1280 px con Plus' },
          { 'Atributo': 'Modelo local de Apple', 'MLXHub': 'Sí, en dispositivos con Apple Intelligence' },
        ],
        note: 'Los atributos siguen la comparación de chats móviles usada en el directorio de software LLM local. Proceden de la ficha de la App Store y del sitio oficial, que no cubren todas las funciones. Las descargas de modelos, la búsqueda web, el servidor LAN y el mesh necesitan conexión de red u otros dispositivos.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'Qué es MLXHub',
        content: [
          '**MLXHub es primero un ejecutor de modelos en el dispositivo y, en segundo lugar, un cliente de chat.** La ficha lo presenta como «private offline chat & tools» (chat y herramientas privados sin conexión; cita de la ficha en inglés) y dice que permite «run supported larger models and serve chat and embeddings across your local network» (ejecutar modelos grandes compatibles y servir chat y embeddings por tu red local; cita de la ficha en inglés). El sitio oficial indica que está creada de forma nativa en Swift sobre mlx-swift, el framework MLX de Apple para Apple silicon.',
          'La publica Juan Colilla, con la línea de copyright «DreamFoundries EU». No la confundas con [mlxhub.ai](https://mlxhub.ai/), una app distinta que se describe a sí misma como una descarga gratuita para macOS y nombra a otro desarrollador. La ficha muestra la versión 2.4.1 del 22 de diciembre de 2026 como última actualización (primera publicación: 14 de julio de 2026).',
          'Esta reseña se basa únicamente en la ficha de la App Store y el sitio oficial. No incluye pruebas prácticas, por lo que aquí no se valoran la velocidad, la estabilidad ni la calidad de las respuestas.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración es una instalación desde la App Store y, después, la descarga de un modelo desde Hugging Face.** La ficha no documenta el flujo del primer arranque, así que los pasos siguientes se basan en lo que indican la ficha y el sitio.',
        ],
        numberedItems: [
          {
            title: 'Comprueba el dispositivo y el sistema operativo',
            whyItMatters: 'La ficha exige iOS o iPadOS 26.0 o posterior, y el desarrollador indica que sirve cualquier dispositivo con un chip A14, M1 o más reciente, y que la RAM decide qué modelos caben.',
          },
          {
            title: 'Instala MLXHub',
            whyItMatters: 'Consíguela en la [App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); la descarga ocupa 116 MB.',
          },
          {
            title: 'Descarga un modelo',
            whyItMatters: 'Elige un modelo abierto del catálogo de Hugging Face de la app. La app indica si cabe, pero los metadatos de Hugging Face a veces son incoherentes.',
          },
          {
            title: 'Chatea y, si quieres, activa el servidor LAN',
            whyItMatters: 'Una vez descargado un modelo, el chat funciona sin conexión. El servidor LAN es opcional y permite que otras apps de tu Wi-Fi usen los modelos cargados.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**El punto fuerte de MLXHub es todo lo que rodea al ejecutor de modelos.** Todo lo que sigue procede de la ficha de la App Store y del sitio oficial.',
        ],
        items: [
          '**Modelos.** Descarga modelos abiertos de texto y de visión y lenguaje desde Hugging Face; la ficha nombra Qwen3.6 35B-A3B, Bonsai 2 27B y modelos Gemma. Los chats solo de texto cargan los componentes de visión únicamente cuando hacen falta, para ahorrar memoria.',
          '**Memoria y skills.** Un sistema de memoria conserva datos de las conversaciones, y puedes crear skills personalizadas reutilizables.',
          '**Herramientas nativas.** Herramientas predefinidas acceden a frameworks de Apple como Calendario, Recordatorios, Salud, Fotos y la biblioteca de música; la ficha no da detalles de lo que puede hacer cada herramienta.',
          '**Velocidad y ajuste.** La caché KV acelera los chats de varios turnos, y una prueba de estrés de RAM mide el margen de memoria de tu dispositivo antes de cargar un modelo.',
          '**Cambio de modelo y espejos.** Cambia entre modelos de texto y de visión en plena conversación y usa un espejo comunitario de Hugging Face cuando Hugging Face esté bloqueado.',
          '**Streaming de modelos grandes.** La ficha menciona el streaming de expertos desde NAND para modelos grandes como Qwen3.6 35B-A3B, sin más detalle.',
          '**Idiomas.** La interfaz está disponible en inglés y otros 11 idiomas; la ficha de la App Store nombra árabe, chino (simplificado y tradicional), francés, alemán, griego, hindi, japonés, coreano, ruso, español y turco. El portugués no figura.',
          '**Imágenes y voz.** El desarrollador describe un Modo de voz y un Centro de voz, generación de imágenes y compatibilidad con el Apple Neural Engine, añadidos en la 2.3.0 (declaración del desarrollador, no probada aquí). Las preguntas frecuentes del sitio oficial indican que las imágenes se limitan a 512 px en el nivel gratuito y llegan a 1280 px con Plus.',
          '**Modelo local de Apple.** En dispositivos con Apple Intelligence, la ficha dice que también puedes usar el modelo en el dispositivo de Apple.',
          '**Búsqueda web.** Herramienta opcional; según la política de privacidad, el texto de la consulta va a DuckDuckGo, o a 360 Search si lo eliges.',
          '**Benchmark opcional.** El sitio describe un benchmark cuyo resultado puede alimentar una clasificación pública almacenada en Apple CloudKit; lee la política de privacidad antes de publicar un resultado.',
          '**Novedades de la 2.4.1 (22 de diciembre de 2026).** Las notas de la versión en la App Store citan más modelos compatibles (incluidas más versiones de Gemma 4 y MiniCPM5 MoE), un streaming más fluido, tarjetas de herramientas más claras, correcciones de errores de descarga y, para algunos de los modelos más grandes, funcionamiento en dispositivos donde no caben por completo en memoria. También dicen que el servidor local ahora admite llamadas a herramientas. Son afirmaciones de las notas de la versión; esta reseña no las ha probado.',
          '**Novedades de la 2.4.0 (7 de diciembre de 2026).** El historial de versiones de la App Store describe el uso de un SSD externo para guardar modelos que no caben en el dispositivo, la rotación o edición de la clave de API del servidor, un soporte de Tailscale más refinado, con meshes remotos que reparten la inferencia entre dispositivos, y varias correcciones de estabilidad. También dice que MLXHub dejará de estar disponible en la App Store de la China continental y que la app explica qué significa eso para las compras. Son afirmaciones de las notas de la versión; esta reseña no las ha probado.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'Servidor LAN e inferencia distribuida',
        content: [
          '**El servidor LAN convierte tu dispositivo en un pequeño endpoint compatible con OpenAI y Ollama.** Según el sitio oficial (leído el 22 de diciembre de 2026), ofrece rutas al estilo OpenAI (/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models) y al estilo Ollama (/api/chat, /api/generate, /api/embed, /api/tags), escucha por defecto en el puerto 8080, se anuncia mediante Bonjour y sirve una página de chat web a cualquier navegador de la misma red. Según la política de privacidad, el servidor puede protegerse opcionalmente con una clave de API generada en la app; solo se responde a conexiones de la red local y el servidor funciona únicamente mientras MLXHub está abierta en primer plano. Las notas de la 2.4.1 añaden compatibilidad con llamadas a herramientas en el servidor.',
          '**La inferencia distribuida combina varios de tus propios dispositivos.** Uno actúa de anfitrión y los demás se unen, cada uno con una parte de las capas del modelo, de modo que puede cargarse un modelo que ninguno admite por sí solo. El sitio indica que los dispositivos se emparejan y el tráfico va cifrado, y que nada sale de la red. No se publica el rendimiento por Wi-Fi, así que cabe esperar que sea más lento que un solo dispositivo al que el modelo le quepa.',
          '**Tanto el servidor LAN como la creación de un mesh son funciones de pago.** El desarrollador indica que las funciones avanzadas requieren una compra de Plus, mientras que cualquiera puede usar la app sin pagar, por ejemplo como respaldo cuando un asistente en la nube no funciona o en un avión.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos del dispositivo',
        content: [
          '**MLXHub requiere iOS o iPadOS 26.0 o posterior y un dispositivo con un chip A14 o M1, o más reciente.** La RAM solo decide qué modelos puedes ejecutar. La ficha de la App Store muestra además disponibilidad de la misma app para macOS 26.0 (Apple M1 o posterior) y visionOS 26.0, sin describir una versión de escritorio aparte.',
          'La RAM sigue siendo el límite práctico del tamaño del modelo. Según las preguntas frecuentes del sitio oficial, Apple impone límites de memoria más estrictos a las apps en iPhone que en iPad, así que los modelos grandes caben más a menudo en un iPad. El sitio advierte de que a veces puede descargarse un modelo que no cabe, y de que la app intenta impedir que se cargue antes de que iOS cierre la app, sin garantía.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Precios y privacidad',
        content: [
          '**MLXHub se descarga gratis, con MLXHub Plus a 5,99 € al mes, 39,99 € al año y 199,99 € de por vida (App Store de España, leído el 22 de diciembre de 2026).** Según las preguntas frecuentes del sitio oficial, Plus añade el servidor LAN, alojar un modelo entre dispositivos, Skills, herramientas que cambian datos e imágenes más grandes (hasta 1280 px; 512 px es gratis). El 19 de octubre de 2026 el desarrollador nombró además más de dos modelos descargados, temas e iconos y todas las funciones futuras, y dijo que el nivel gratuito permite chat ilimitado con hasta dos modelos descargados; el sitio actual no repite esos puntos, así que revisa el muro de pago en la app antes de contar con alguno. Los modelos se descargan gratis desde Hugging Face, sin tarifas por token.',
          'El servidor LAN también puede comprarse por separado por 29,99 €; el desarrollador dijo el 19 de octubre de 2026 que ese importe se descuenta de la compra de por vida, y la ficha muestra un segundo precio de por vida de 169,99 € (frente a 199,99 €). Los precios proceden del App Store de España; otras tiendas muestran otros importes, y los precios pueden cambiar.',
          '**Privacidad, según la política del desarrollador fechada el 9 de noviembre de 2026 (versión 2.3.1):** la inferencia se ejecuta en el dispositivo y no hace falta una cuenta de MLXHub. Las analíticas y diagnósticos seudónimos están activados por defecto en el nivel Anónimo; Ajustes ofrece Desactivado, Anónimo y Ampliado, y Desactivado detiene el envío de analíticas (el procesamiento de compras sigue contactando con RevenueCat). Se usa un identificador aleatorio persistente, que también sirve para los derechos de compra mediante RevenueCat, y el proveedor de analítica PostHog (UE) deduce una ubicación aproximada de la dirección IP. La política dice que el contenido de las conversaciones, los prompts, las respuestas, las memorias y las entradas y resultados de herramientas nunca forman parte de la analítica, y que no se usa identificador publicitario. Las funciones opcionales contactan con otros servicios: Hugging Face y ModelScope para descargas, DuckDuckGo o 360 Search para la búsqueda web, servicios de Apple y Kickstart Exchange, nombrado para un banner que solo aparece si no se ha hecho ninguna compra.',
          'La app es de código cerrado y esta reseña no inspeccionó el tráfico de red, así que las afirmaciones de privacidad son del propio desarrollador. Si activas el servidor LAN, los datos que pasan por él son tan privados como tu red Wi-Fi.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Del creador',
        content: [
          'Juan Colilla, de DreamFoundries, desarrollador de MLXHub, revisó esta página y compartió lo siguiente sobre por qué creó la app. Se presenta como palabras del propio desarrollador, ligeramente editadas para facilitar la lectura, y no como valoración editorial independiente de PromptQuorum:',
          '"Soy un entusiasta de la tecnología y me encanta lo que la IA nos aporta. Apoyo la IA de pesos abiertos; creo que es una tecnología que no se puede ni se debe negar a las personas, porque hoy en día es un factor diferenciador.',
          'También me encantan los dispositivos Apple, ya que soy ingeniero iOS desde 2018. Aunque ya existían apps que llevaban la inferencia local a iPhones y iPads, sabía que se podía hacer mucho más por esos dispositivos. Las apps con un catálogo fijo de modelos te obligan a esperar una actualización para usar un modelo nuevo, y modelos personalizados como SuperGemma 4 Obliterated quedan fuera de toda posibilidad. Otras apps que permitían el acceso libre a Hugging Face solo usaban GGUF y no aprovechaban el desarrollo de MLX de Apple.',
          'Por eso creé MLXHub: quiero que sea la mejor app para ejecutar modelos MLX en dispositivos Apple, que aproveche al máximo el hardware, que pueda usar todos los modelos compatibles (SwissAI Apertus 1.5 de Europa, IFM K2-Horizon de los Emiratos Árabes Unidos, SuperGemma 4 sin censura) e incluso modelos que jamás pensarías que cabrían, como Qwen3.6 35B-A3B mediante streaming desde NAND.',
          'MLXHub representa libertad para mí, y esa es la filosofía que tengo en mente cuando la desarrollo. Por eso la mayoría de los usuarios puede usarla totalmente gratis; las limitaciones que existen son pocas y solo para usuarios avanzados, como el servidor o las herramientas que cambian cosas, para respaldar el tiempo, los recursos y el esfuerzo invertidos en el desarrollo.',
          'En la última actualización, la 2.3.0, MLXHub incluye una entidad que es la representación visual del sistema y un Centro de voz, para que tu iPad pueda actuar como tu servidor de IA doméstico mientras responde a tus preguntas. Algo parecido a Apple Home, pero más tecnológico. También he incorporado, de forma gratuita, el Modo de voz, la generación de imágenes, la compatibilidad con el Apple Neural Engine y herramientas de benchmarking. Quiero que MLXHub sea el asistente fiable para todos: funciona sin conexión, es rápido, es bonito y es la referencia de cómo cualquier dispositivo iOS trabaja con modelos de IA locales."',
        ],
        note: '— Juan Colilla, desarrollador (DreamFoundries), comentarios recibidos el 19 de octubre de 2026 (versión 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compensaciones: ventajas frente a limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'Inferencia MLX sin conexión',
            'Qué significa en el uso real': 'Chatea con modelos abiertos sin conexión, con el framework propio de Apple.',
            'Limitación / advertencia': 'Requiere iOS 26 y un chip A14 o M1; la RAM limita el tamaño del modelo.',
          },
          {
            'Ventaja': 'Servidor LAN',
            'Qué significa en el uso real': 'Otras apps y navegadores de tu Wi-Fi pueden usar los modelos cargados.',
            'Limitación / advertencia': 'Plus según el sitio; solo con la app abierta',
          },
          {
            'Ventaja': 'Reparto entre dispositivos',
            'Qué significa en el uso real': 'Carga un modelo que ningún dispositivo tuyo puede alojar por sí solo.',
            'Limitación / advertencia': 'De pago (Plus); velocidad por Wi-Fi sin documentar; requiere varios dispositivos.',
          },
          {
            'Ventaja': 'Herramientas, memoria y skills',
            'Qué significa en el uso real': 'Accede a Calendario, Recordatorios y Salud desde un chat.',
            'Limitación / advertencia': 'Las que cambian algo son Plus; la ficha no detalla cada herramienta.',
          },
          {
            'Ventaja': 'Gratis para empezar',
            'Qué significa en el uso real': 'Chat gratis ilimitado según el desarrollador; sin tarifas por token.',
            'Limitación / advertencia': 'Dos modelos gratis (desarrollador); Plus hasta 199,99 €',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio y licencia', 'Origen de los modelos', 'Diferencia clave'],
        rows: [
          {
            'App': 'MLXHub',
            'Plataformas': 'iOS, iPadOS',
            'Precio y licencia': 'Freemium, código cerrado',
            'Origen de los modelos': 'Hugging Face (MLX)',
            'Diferencia clave': 'Servidor LAN y reparto entre dispositivos; código cerrado',
          },
          {
            'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
            'Plataformas': 'iOS, Mac',
            'Precio y licencia': 'Descarga gratuita, código cerrado',
            'Origen de los modelos': 'Catálogo de modelos en la app',
            'Diferencia clave': 'Más simple (ficha); LM Link: vista previa (ifun.de)',
          },
          {
            'App': '[Private Mind](/es/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Precio y licencia': 'Gratis, MIT',
            'Origen de los modelos': 'Descargas de Hugging Face',
            'Diferencia clave': 'Código abierto y también en Android; no figura servidor LAN',
          },
          {
            'App': '[Oscilla](/es/power-local-llm/oscilla-review)',
            'Plataformas': 'iOS',
            'Precio y licencia': 'Gratis, código cerrado',
            'Origen de los modelos': 'Más de 40 modelos en la app',
            'Diferencia clave': 'Catálogo fijo más amplio; no se nombra el motor',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Precio y licencia': 'Gratis, MIT',
            'Origen de los modelos': 'Modelos GGUF',
            'Diferencia clave': 'Código abierto, basada en llama.cpp, multiplataforma',
          },
        ],
        note: 'Los detalles de plataforma, precio y funciones de apps de terceros cambian con frecuencia. Verifica los detalles actuales en la ficha propia de cada app antes de decidir. ifun.de (junio de 2026) describe LM Link como una función en vista previa para acceder a modelos de tu equipo; la ficha de Locally AI indica su estado actual. «Más simple» sigue la ficha de cada app.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar MLXHub',
        items: [
          '**Propietarios de un iPad o de un iPhone reciente que quieren los modelos más grandes que su dispositivo pueda alojar.** MLX, el streaming y la combinación de dispositivos apuntan a ese límite.',
          '**Aficionados que quieren un servidor de IA de bolsillo.** El endpoint LAN compatible con OpenAI permite que scripts y otras apps de tu red usen el dispositivo.',
          '**Personas con varios dispositivos Apple.** El reparto entre dispositivos es la función que la mayoría de las alternativas no indica.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar MLXHub',
        items: [
          '**Cualquiera que necesite código abierto.** El código no es público; [Private Mind](/es/power-local-llm/private-mind-review) y [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) son de código abierto.',
          '**Usuarios de Android.** Solo figuran plataformas de Apple; PocketPal AI y Private Mind funcionan ambas en Android.',
          '**Dispositivos con una versión anterior a iOS 26 o con un chip anterior al A14 o M1.** La ficha y el desarrollador fijan esos mínimos.',
          '**Quien quiera el servidor LAN o el mesh gratis.** Según el sitio oficial, el servidor y alojar un modelo entre dispositivos requieren Plus. El desarrollador dijo el 19 de octubre de 2026 que el nivel gratuito se limita a dos modelos descargados; el muro de pago de la app muestra el límite actual.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis MLXHub?',
            a: 'Es una descarga gratuita con compras dentro de la app: MLXHub Plus a 5,99 € al mes, 39,99 € al año o 199,99 € de por vida en el App Store de España (leído el 22 de diciembre de 2026). El desarrollador indicó el 19 de octubre de 2026 que el chat es ilimitado en el nivel gratuito, con hasta dos modelos descargados.',
          },
          {
            q: '¿Qué desbloquea MLXHub Plus?',
            a: 'Según el sitio oficial: el servidor LAN, alojar un modelo entre dispositivos, Skills, herramientas que cambian datos e imágenes más grandes (hasta 1280 px). El desarrollador añadió el 19 de octubre de 2026: más de dos modelos descargados, temas e iconos y funciones futuras. El servidor LAN también se vende por separado por 29,99 €.',
          },
          {
            q: '¿Qué dispositivos pueden ejecutar MLXHub?',
            a: 'Cualquier iPhone o iPad con iOS o iPadOS 26.0 o posterior y un chip A14 o M1 o más reciente. La RAM no fija un mínimo; decide qué modelos caben.',
          },
          {
            q: '¿Quién desarrolla MLXHub?',
            a: 'Juan Colilla, con la línea de copyright «DreamFoundries EU». La app mlxhub.ai es un producto distinto; su propio sitio la describe como una app para macOS.',
          },
          {
            q: '¿Envía MLXHub mis chats a algún sitio?',
            a: 'El sitio dice que la inferencia se ejecuta en el dispositivo. Según la política de privacidad (9 de noviembre de 2026), las analíticas y diagnósticos seudónimos están activados por defecto y pueden ponerse en Desactivado en Ajustes; la política dice que el contenido de las conversaciones nunca forma parte de ellos. La búsqueda web, si la usas, envía el texto de la consulta a DuckDuckGo o a 360 Search.',
          },
          {
            q: '¿Funciona MLXHub en Android?',
            a: 'No. La ficha cubre solo iPhone, iPad y, según la tienda, compatibilidad con Mac con Apple M1 y Apple Vision Pro.',
          },
          {
            q: '¿Qué modelos puedo ejecutar?',
            a: 'Modelos abiertos de texto y visión en formato MLX desde Hugging Face. La ficha nombra Qwen3.6 35B-A3B, Bonsai 2 27B y modelos Gemma.',
          },
          {
            q: '¿Puedo ejecutar modelos MLX en un iPhone con MLXHub?',
            a: 'Sí, en un iPhone o iPad con iOS o iPadOS 26.0 o posterior y un chip A14, M1 o más reciente; la RAM decide qué modelos caben. El desarrollador dice que Qwen3.6 35B-A3B (unos 20 GB) funciona en un iPhone 17 Pro Max de 12 GB mediante streaming de expertos; es una declaración del desarrollador y no se probó aquí. Como dato de terceros, una prueba en dev.to (un solo iPhone 17 Pro, iOS 26.4.2, mediana de tres ejecuciones en frío, chat de 128 tokens) midió 61,2 tokens por segundo con Qwen 3.5 2B y 47,5 con Gemma 4 E2B en el runtime MLX Swift; mide el runtime, no MLXHub en sí.',
          },
          {
            q: '¿Sigue funcionando el servidor de MLXHub en segundo plano?',
            a: 'Según el sitio oficial, solo funciona mientras MLXHub está abierta en primer plano, así que otras apps solo llegan a él con la app abierta. Responde únicamente a conexiones de la red local; según la política de privacidad, puede protegerse opcionalmente con una clave de API generada en la app.',
          },
          {
            q: '¿Puede MLXHub usar el modelo en el dispositivo de Apple?',
            a: 'Según la ficha de la App Store, el modelo en el dispositivo de Apple también está disponible en los dispositivos con Apple Intelligence. La lista de Apple indica qué dispositivos cumplen los requisitos; esta reseña no lo ha probado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Sobre el papel, MLXHub encaja bien con quien tiene un iPad o un iPhone reciente y quiere chat MLX sin conexión, con la opción de usar el dispositivo como endpoint local o de combinar varios dispositivos para un modelo más grande.',
          'Las salvedades son la transparencia y la madurez: es de código cerrado, la ficha no detalla Plus (el sitio oficial y el desarrollador sí), la velocidad del reparto entre dispositivos no se publica, las analíticas vienen activadas por defecto (Ajustes permite desactivarlas) y la ficha de EE. UU. mostraba 16 valoraciones con una media de 4,3 el 22 de diciembre de 2026, una muestra pequeña. Las novedades de la 2.3.0 son la descripción del desarrollador y los cambios de la 2.4.1 proceden de las notas de la versión; ninguna se ha probado aquí.',
          'Si quieres código abierto, empieza con [Private Mind](/es/power-local-llm/private-mind-review). Si quieres el servidor LAN o el reparto entre dispositivos, prueba primero el nivel gratuito de MLXHub; según el desarrollador, ambas son funciones de pago de Plus.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[MLXHub: Local AI & LLM Server en la App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — versión 2.4.1, fecha de publicación, notas de la versión, precio, tamaño, valoraciones y desarrollador, leídos el 22 de diciembre de 2026.',
          '[Sitio oficial de MLXHub](https://mlxhub.app) — descripciones de funciones, rutas del servidor LAN, detalles de Plus y preguntas frecuentes, leídos el 22 de diciembre de 2026.',
          '[Política de privacidad de MLXHub](https://mlxhub.app/privacy) — analíticas, identificador, terceros y búsqueda web; fechada el 9 de noviembre de 2026 (versión 2.3.1).',
          'Comentario y correcciones del desarrollador Juan Colilla (DreamFoundries), recibidos el 19 de octubre de 2026 — funciones de Plus, requisitos del dispositivo, precios de la 2.3.0 y el texto de Del creador.',
          '[MLXHub en el App Store de España](https://apps.apple.com/es/app/id6766485144) — precios en euros, leídos el 22 de diciembre de 2026.',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — benchmark de runtime de terceros en un solo dispositivo (en inglés).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — artículo en alemán sobre LM Link en Locally AI, 5 de junio de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app freemium en el dispositivo para iPhone, iPad y Mac.',
          '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión de código abierto para iPhone y Android.',
          '[Reseña de Oscilla](/es/power-local-llm/oscilla-review) — una app de iOS con un catálogo fijo de modelos en el dispositivo.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — chat en el dispositivo de código abierto para iOS y Android.',
          '[Reseña de mlx-serve](/es/power-local-llm/mlx-serve-review) — un servidor de inferencia nativo para Macs con Apple silicon.',
          '[El directorio completo de software LLM local](/es/directory) — un directorio más amplio de herramientas LLM locales en todas las plataformas.',
          '[Guía de IA local en iPhone](/es/power-local-llm/local-ai-on-iphone-guide) — qué es posible en un iPhone y qué apps lo cubren.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-pt.webp',
    title: 'Análise do MLXHub: chat MLX no dispositivo e servidor LAN para iPhone e iPad',
    seoTitle: 'Análise do MLXHub: chat MLX e servidor LAN no iPhone',
    intro:
      'O MLXHub é um aplicativo para iPhone e iPad que executa modelos abertos no próprio aparelho com o framework MLX da Apple, pode servi-los a outros aplicativos da sua rede e pode dividir um modelo grande entre vários dos seus dispositivos. Esta análise cobre o que a ficha dele na App Store e o site oficial documentam, o que fica pouco claro e como ele se compara a outros aplicativos de IA local para iOS.',
    metaDescription:
      'Análise do MLXHub: app para iPhone e iPad que roda modelos MLX no aparelho, os serve na rede e divide modelos grandes. Preços e privacidade.',
    twitterDescription:
      'Análise do MLXHub: um app iOS/iPadOS freemium que roda modelos MLX offline, os serve pela sua LAN e divide modelos grandes entre dispositivos. Requisitos, preços, o que o Plus libera, privacidade, limites e comentários do desenvolvedor.',
    audience:
      'Donos de iPhone e iPad que querem rodar modelos abertos offline e, opcionalmente, usar o aparelho como endpoint local compatível com a OpenAI — aborda recursos, requisitos, preços, privacidade, limites e alternativas.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do MLXHub',
    targetKeywords: [
      'análise mlxhub',
      'mlxhub app ios',
      'app de llm mlx para iphone',
      'rodar llm no iphone offline',
      'servidor compatível com openai no iphone',
      'inferência distribuída iphone ipad',
      'app mlx swift',
      'app de ia local para ipad',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**O MLXHub é um app freemium e de código fechado para iPhone e iPad que roda modelos MLX abertos offline, pode servi-los no seu Wi-Fi com uma API compatível com OpenAI e Ollama e pode dividir um modelo entre os seus dispositivos. Esta análise cobre a versão 2.4.1.**',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena instalar o MLXHub para IA local em um iPhone ou iPad?',
        answer:
          'Sim, se você tem um iPhone ou iPad no iOS 26 com chip A14 ou M1 ou mais novo e quer chat offline, opcionalmente com um endpoint na LAN ou a divisão de modelos entre dispositivos. A RAM só define quais modelos cabem. Não vale a pena se você precisa de código aberto, de Android ou de um servidor LAN gratuito: o código não é público e, segundo o desenvolvedor, o servidor e a malha são recursos pagos do Plus. Segundo as fichas deles, o Locally AI e o Private Mind são alternativas mais simples no dispositivo.',
        bullets: [
          'Download gratuito com compras no aplicativo: Plus por R$ 24,90 por mês, R$ 149,90 por ano ou R$ 799,90 vitalício (App Store do Brasil, lida em 22 de dezembro de 2026).',
          'Segundo o desenvolvedor, o chat é ilimitado no plano gratuito, com até dois modelos baixados; servidor, ferramentas, skills e malha exigem o Plus.',
          'Executa modelos abertos de texto e visão no dispositivo via mlx-swift; os modelos vêm do Hugging Face.',
          'Servidor LAN opcional com rotas no estilo OpenAI (/v1/chat/completions, /v1/embeddings, /v1/images/generations e outras) e no estilo Ollama; só responde enquanto o app está aberto.',
          'A inferência distribuída divide um modelo entre os seus próprios dispositivos pareados, na mesma rede.',
          'Exige iOS ou iPadOS 26.0 ou posterior com chip A14, M1 ou mais novo; a RAM define quais modelos cabem.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Como obter o MLXHub', anchor: 'get-it' },
      { label: 'MLXHub em resumo', anchor: 'at-a-glance' },
      { label: 'O que é o MLXHub', anchor: 'what-is-mlxhub' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Servidor LAN e inferência distribuída', anchor: 'lan-and-distributed' },
      { label: 'Requisitos do aparelho', anchor: 'requirements' },
      { label: 'Preços e privacidade', anchor: 'privacy' },
      { label: 'Palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Prós e contras: benefícios vs. limitações', anchor: 'tradeoffs' },
      { label: 'MLXHub vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem deveria usar o MLXHub', anchor: 'who-should-use' },
      { label: 'Quem não deveria usar o MLXHub', anchor: 'who-should-not-use' },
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
            text: 'O MLXHub, do desenvolvedor Juan Colilla, que revisou esta página, é um aplicativo freemium para iPhone e iPad que executa modelos abertos offline no framework MLX da Apple, os serve à sua rede e pode dividir um modelo entre vários dos seus dispositivos.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como um executor de modelos no seu bolso: o chat funciona sem internet depois que um modelo é baixado, e o mesmo aparelho pode atuar como um pequeno servidor de IA privado para outros aplicativos em casa.',
          },
        ],
        items: [
          'Versão analisada: 2.4.1, atualizada pela última vez em 22 de dezembro de 2026 segundo a [ficha da App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); primeiro lançamento em 14 de julho de 2026.',
          'Preço: download gratuito; o MLXHub Plus é listado a R$ 24,90 por mês, R$ 149,90 por ano e R$ 799,90 vitalício na App Store do Brasil (22 de dezembro de 2026). O desenvolvedor disse em 19 de outubro de 2026 que o chat é ilimitado no plano gratuito, com até dois modelos baixados; confira a tela de assinatura no aplicativo.',
          'Plataforma: iOS e iPadOS 26.0 ou posterior com chip A14, M1 ou mais novo; o desenvolvedor diz que a RAM só define quais modelos cabem.',
          'Recursos de destaque: servidor LAN (compatível com OpenAI e Ollama), divisão de modelos entre dispositivos, ferramentas e skills, geração de imagens, espelhos do Hugging Face; segundo o site oficial, o servidor e a malha exigem o Plus.',
          'Revisado pelo desenvolvedor: ele enviou comentários e correções, apresentados em Palavra do desenvolvedor.',
          'Abertura: código fechado; não foi encontrado repositório público.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'Como obter o MLXHub',
        content: [
          '**O MLXHub é distribuído pela Apple App Store.** O download tem 116 MB e o aplicativo é gratuito para baixar, com compras no aplicativo.',
          'Esta análise complementa o [diretório de software de LLM local](/pt/directory) da PromptQuorum, que lista o MLXHub ao lado de outras ferramentas de IA local para celular e desktop.',
        ],
        columns: ['Canal', 'Como obter'],
        rows: [
          {
            'Canal': 'Apple App Store',
            'Como obter': '[MLXHub: Local AI & LLM Server na App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'Canal': 'Site oficial',
            'Como obter': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'Canal': 'Política de privacidade',
            'Como obter': '[Política de privacidade do MLXHub](https://mlxhub.app/privacy)',
          },
        ],
        note: 'Não foi encontrado repositório público de código-fonte. Não há versão para Android; a ficha cobre apenas plataformas Apple.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub em resumo',
        columns: ['Atributo', 'MLXHub'],
        rows: [
          { 'Atributo': 'Plataforma', 'MLXHub': 'iOS, iPadOS (26.0+)' },
          { 'Atributo': 'Preço', 'MLXHub': 'Gratuito, compras no app' },
          { 'Atributo': 'Licença', 'MLXHub': 'Código fechado' },
          { 'Atributo': 'Funciona offline', 'MLXHub': 'Chat offline após baixar um modelo' },
          { 'Atributo': 'Download de modelos no app', 'MLXHub': 'Sim, do Hugging Face' },
          { 'Atributo': 'Entrada de imagens', 'MLXHub': 'Sim, modelos de visão e linguagem' },
          { 'Atributo': 'Servidor de API local', 'MLXHub': 'Sim, compatível com a OpenAI na LAN' },
          { 'Atributo': 'Entrada / saída de voz', 'MLXHub': 'Sim, Voice Mode e Voice Center' },
          { 'Atributo': 'Geração de imagens', 'MLXHub': 'Sim, 512 px grátis, até 1280 px com Plus' },
          { 'Atributo': 'Modelo local da Apple', 'MLXHub': 'Sim, em aparelhos com Apple Intelligence' },
        ],
        note: 'Os atributos seguem a comparação de chat para celular usada no Diretório de Software de LLM Local. Eles vêm da ficha da App Store e do site oficial, que não cobrem todos os recursos. Downloads de modelos, busca na web, servidor LAN e malha precisam de conexão de rede ou de outros aparelhos.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'O que é o MLXHub',
        content: [
          '**O MLXHub é primeiro um executor de modelos no dispositivo e só depois um cliente de chat.** A ficha anuncia "private offline chat & tools" (chat e ferramentas privados e offline) e diz que ele permite "run supported larger models and serve chat and embeddings across your local network" (executar modelos maiores compatíveis e servir chat e embeddings pela sua rede local); ambas as frases são citações da ficha em inglês. O site oficial diz que ele é construído nativamente em Swift sobre o mlx-swift, o framework MLX da Apple para Apple silicon.',
          'Ele é publicado por Juan Colilla, com a linha de copyright "DreamFoundries EU". Não o confunda com o [mlxhub.ai](https://mlxhub.ai/), um aplicativo separado que se descreve como um download gratuito para macOS e cita outro desenvolvedor. A ficha mostra a versão 2.4.1 de 22 de dezembro de 2026 como a atualização mais recente (primeiro lançamento: 14 de julho de 2026).',
          'Esta análise se baseia apenas na ficha da App Store e no site oficial. Ela não inclui testes práticos, por isso velocidade, estabilidade e qualidade das respostas não são avaliadas aqui.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**A configuração é uma instalação pela App Store, seguida do download de um modelo do Hugging Face.** A ficha não documenta o fluxo da primeira execução, então os passos abaixo seguem o que a ficha e o site informam.',
        ],
        numberedItems: [
          {
            title: 'Verifique o aparelho e o sistema',
            whyItMatters: 'A ficha exige iOS ou iPadOS 26.0 ou posterior, e o desenvolvedor diz que qualquer aparelho com chip A14 ou M1 ou mais novo funciona, com a RAM definindo quais modelos cabem.',
          },
          {
            title: 'Instale o MLXHub',
            whyItMatters: 'Baixe-o na [App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144); o download tem 116 MB.',
          },
          {
            title: 'Baixe um modelo',
            whyItMatters: 'Escolha um modelo aberto no catálogo do Hugging Face dentro do aplicativo. O app indica se ele cabe, mas os metadados do Hugging Face às vezes são inconsistentes.',
          },
          {
            title: 'Converse e, se quiser, ative o servidor LAN',
            whyItMatters: 'Depois que um modelo é baixado, o chat funciona sem conexão. O servidor LAN é opcional e permite que outros aplicativos do seu Wi-Fi usem os modelos carregados.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O diferencial do MLXHub é a amplitude em torno do executor de modelos.** Tudo abaixo vem da ficha da App Store e do site oficial.',
        ],
        items: [
          '**Modelos.** Baixa modelos abertos de texto e de visão e linguagem do Hugging Face; a ficha cita o Qwen3.6 35B-A3B, o Bonsai 2 27B e modelos Gemma. Conversas só de texto carregam os componentes de visão apenas quando necessário, para economizar memória.',
          '**Memória e skills.** Um sistema de memória guarda fatos das conversas, e você pode criar skills personalizadas reutilizáveis.',
          '**Ferramentas nativas.** Ferramentas predefinidas acessam frameworks da Apple, como Calendário, Lembretes, Saúde, Fotos e a biblioteca de música; a ficha não detalha o que cada ferramenta pode fazer.',
          '**Velocidade e adequação.** O cache KV acelera conversas de vários turnos, e um teste de estresse de RAM mede a folga de memória do seu aparelho antes de carregar um modelo.',
          '**Troca de modelos e espelhos.** Alterne entre modelos de texto e de visão no meio da conversa e use um espelho comunitário do Hugging Face quando o Hugging Face estiver bloqueado.',
          '**Streaming de modelos grandes.** A ficha menciona streaming de especialistas via NAND para modelos maiores, como o Qwen3.6 35B-A3B, sem mais detalhes.',
          '**Idiomas.** A interface está disponível em inglês e em outros 11 idiomas; a ficha da App Store cita árabe, chinês (simplificado e tradicional), francês, alemão, grego, hindi, japonês, coreano, russo, espanhol e turco. O português não está listado.',
          '**Imagens e voz.** O desenvolvedor descreve um Voice Mode e uma Voice Center, geração de imagens e suporte ao Apple Neural Engine, adicionados na 2.3.0 (declaração do desenvolvedor, não testada aqui). As perguntas frequentes do site oficial dizem que as imagens ficam limitadas a 512 px no plano gratuito e chegam a 1280 px com o Plus.',
          '**Modelo local da Apple.** Em aparelhos com Apple Intelligence, a ficha diz que você também pode usar o modelo no dispositivo da Apple.',
          '**Busca na web.** Ferramenta opcional; segundo a política de privacidade, o texto da consulta vai para o DuckDuckGo, ou para o 360 Search se você o escolher.',
          '**Benchmark opcional.** O site descreve um benchmark cujo resultado pode alimentar um ranking público armazenado no Apple CloudKit; leia a política de privacidade antes de publicar um resultado.',
          '**Novidades da 2.4.1 (22 de dezembro de 2026).** As notas de versão da App Store citam mais modelos compatíveis (incluindo mais versões do Gemma 4 e o MiniCPM5 MoE), streaming mais fluido, cartões de ferramentas mais claros, correções de erros de download e, para alguns dos maiores modelos, execução em aparelhos onde eles não cabem inteiros na memória. Elas também dizem que o servidor local agora aceita chamadas de ferramentas. São declarações das notas de versão; esta análise não as testou.',
          '**Novidades da 2.4.0 (7 de dezembro de 2026).** O histórico de versões da App Store descreve o uso de um SSD externo para guardar modelos que não cabem no aparelho, a rotação ou edição da chave de API do servidor, um suporte refinado ao Tailscale, com malhas remotas que dividem a inferência entre dispositivos, e várias correções de estabilidade. Também diz que o MLXHub deixará de estar disponível na App Store da China continental e que o app explica o que isso significa para as compras. São declarações das notas de versão; esta análise não as testou.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'Servidor LAN e inferência distribuída',
        content: [
          '**O servidor LAN transforma o seu aparelho em um pequeno endpoint compatível com OpenAI e Ollama.** Segundo o site oficial (lido em 22 de dezembro de 2026), ele oferece rotas no estilo OpenAI (/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models) e no estilo Ollama (/api/chat, /api/generate, /api/embed, /api/tags), escuta por padrão na porta 8080, se anuncia via Bonjour e serve uma página de chat web para qualquer navegador na mesma rede. Segundo a política de privacidade, o servidor pode ser protegido opcionalmente por uma chave de API gerada no app; só conexões da rede local são respondidas e o servidor funciona apenas enquanto o MLXHub está aberto em primeiro plano. As notas da 2.4.1 acrescentam suporte a chamadas de ferramentas no servidor.',
          '**A inferência distribuída reúne vários dos seus próprios dispositivos.** Um aparelho hospeda e os outros se juntam, cada um assumindo uma parte das camadas do modelo, de modo que um modelo que nenhum deles comporta sozinho pode ser carregado. O site diz que os dispositivos são pareados e o tráfego é criptografado, e que nada sai da rede. A taxa de transferência pelo Wi-Fi não é publicada, então espere algo mais lento do que um único aparelho que comporte o modelo.',
          '**O servidor LAN e a criação de malha são recursos pagos.** O desenvolvedor diz que os recursos avançados exigem uma compra do Plus, enquanto qualquer pessoa pode usar o aplicativo sem pagar, por exemplo como substituto quando um assistente na nuvem está fora do ar ou num avião.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos do aparelho',
        content: [
          '**O MLXHub exige iOS ou iPadOS 26.0 ou posterior e um aparelho com chip A14 ou M1, ou mais novo.** A RAM só define quais modelos você consegue executar. A ficha da App Store também mostra disponibilidade para macOS 26.0 (Apple M1 ou posterior) e visionOS 26.0 para o mesmo aplicativo, sem descrever uma versão de desktop separada.',
          'A RAM ainda é o limite prático para o tamanho do modelo. Segundo as perguntas frequentes do site oficial, a Apple impõe limites de memória por aplicativo mais rígidos no iPhone do que no iPad, então modelos maiores cabem com mais frequência em um iPad. O site avisa que um modelo que não cabe pode, às vezes, ainda ser baixado, e que o app tenta impedir o carregamento antes que o iOS encerre o aplicativo, sem garantia.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preços e privacidade',
        content: [
          '**O MLXHub é gratuito para baixar, com o MLXHub Plus listado a R$ 24,90 por mês, R$ 149,90 por ano e R$ 799,90 vitalício (App Store do Brasil, lida em 22 de dezembro de 2026).** Segundo as perguntas frequentes do site oficial, o Plus adiciona o servidor LAN, a hospedagem de um modelo entre dispositivos, Skills, ferramentas que alteram dados e imagens maiores (até 1280 px; 512 px é grátis). Em 19 de outubro de 2026 o desenvolvedor também citou mais de dois modelos baixados, temas e ícones e todos os recursos futuros, e disse que o plano gratuito permite chat ilimitado com até dois modelos baixados; o site atual não repete esses pontos, então confira a tela de assinatura no aplicativo antes de contar com algum deles. Os modelos são baixados gratuitamente do Hugging Face, sem cobrança por token.',
          'O servidor LAN também pode ser comprado separadamente por R$ 119,90; o desenvolvedor disse em 19 de outubro de 2026 que esse valor é abatido da compra vitalícia, e a ficha mostra um segundo preço vitalício de R$ 679,90 (em vez de R$ 799,90). Os preços vêm da App Store do Brasil; outras lojas mostram outros valores, e os preços podem mudar.',
          '**Privacidade, segundo a política do desenvolvedor datada de 9 de novembro de 2026 (versão 2.3.1):** a inferência roda no aparelho e não é preciso ter conta no MLXHub. Análises e diagnósticos pseudônimos vêm ativados por padrão no nível Anônimo; Ajustes oferece Desligado, Anônimo e Estendido, e Desligado interrompe o envio de análises (o processamento de compras continua contatando o RevenueCat). Usa-se um identificador aleatório persistente, também usado para os direitos de compra via RevenueCat, e o provedor de análise PostHog (UE) deduz uma localização aproximada pelo endereço IP. A política diz que o conteúdo das conversas, os prompts, as respostas, as memórias e as entradas e resultados de ferramentas nunca fazem parte da análise, e que nenhum identificador de publicidade é usado. Recursos opcionais contatam outros serviços: Hugging Face e ModelScope para downloads, DuckDuckGo ou 360 Search para a busca na web, serviços da Apple e Kickstart Exchange, citado para um banner exibido apenas se nenhuma compra foi feita.',
          'O aplicativo é de código fechado e esta análise não inspecionou o tráfego de rede, então as afirmações de privacidade são do próprio desenvolvedor. Se você ativar o servidor LAN, os dados nele são tão privados quanto a sua rede Wi-Fi.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Palavra do desenvolvedor',
        content: [
          'Juan Colilla, da DreamFoundries, desenvolvedor do MLXHub, revisou esta página e compartilhou o texto a seguir sobre por que criou o aplicativo. Ele é apresentado como as palavras do próprio desenvolvedor, levemente editadas para facilitar a leitura, e não como avaliação editorial independente da PromptQuorum:',
          '"Sou um entusiasta de tecnologia e adoro o que a IA traz para nós. Sou defensor da IA de pesos abertos; acho que é uma tecnologia que não pode nem deve ser negada às pessoas, porque hoje ela é um fator de diferenciação.',
          'Também adoro dispositivos Apple, já que sou engenheiro iOS desde 2018. Mesmo existindo apps que levavam a inferência local para iPhones e iPads, eu sabia que esses aparelhos podiam oferecer muito mais. Apps com um catálogo fixo de modelos fazem você esperar uma atualização para usar um modelo novo, e modelos personalizados como o SuperGemma 4 Obliterated nem entram na conversa. Outros apps que davam acesso livre ao Hugging Face usavam apenas GGUF, sem aproveitar o desenvolvimento do MLX da Apple.',
          'Foi por isso que criei o MLXHub: quero que seja o melhor app para executar modelos MLX em dispositivos Apple, aproveitando todo o hardware, capaz de usar todos os modelos compatíveis (SwissAI Apertus 1.5, da Europa; IFM K2-Horizon, dos Emirados Árabes Unidos; SuperGemma 4 uncensored) e até modelos que você jamais imaginaria que coubessem, como o Qwen3.6 35B-A3B por meio de streaming via NAND.',
          'O MLXHub representa liberdade para mim, e essa é a filosofia que tenho em mente ao desenvolvê-lo. Por isso a maioria dos usuários pode usá-lo inteiramente de graça; as limitações que existem são poucas e voltadas a usuários avançados, como o servidor ou as ferramentas que alteram algo, para sustentar o tempo, os recursos e o esforço investidos no desenvolvimento.',
          'Na atualização mais recente, a 2.3.0, o MLXHub inclui uma entidade que é a representação visual do sistema e uma Voice Center, para que o seu iPad possa atuar como o servidor de IA da sua casa enquanto responde às suas perguntas. Algo parecido com o Apple Home, mas mais techie. Também introduzi o Voice Mode, a geração de imagens, o suporte ao Apple Neural Engine e ferramentas de benchmark, de graça. Quero que o MLXHub seja o assistente confiável para todos: funciona offline, é rápido, é bonito e é a referência de como qualquer dispositivo iOS trabalha com modelos de IA locais."',
        ],
        note: '— Juan Colilla, desenvolvedor (DreamFoundries), comentários recebidos em 19 de outubro de 2026 (versão 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras: benefícios vs. limitações',
        columns: ['Benefício', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Inferência MLX offline',
            'O que significa no uso real': 'Converse com modelos abertos sem conexão, usando o framework da própria Apple.',
            'Limitação / ressalva': 'Exige iOS 26 e chip A14 ou M1; a RAM limita o tamanho do modelo.',
          },
          {
            'Benefício': 'Servidor LAN',
            'O que significa no uso real': 'Outros aplicativos e navegadores do seu Wi-Fi podem usar os modelos carregados.',
            'Limitação / ressalva': 'Plus segundo o site; só com o app aberto',
          },
          {
            'Benefício': 'Divisão entre dispositivos',
            'O que significa no uso real': 'Carregue um modelo que nenhum dos seus aparelhos comporta sozinho.',
            'Limitação / ressalva': 'Pago (Plus); velocidade no Wi-Fi não documentada; exige vários aparelhos.',
          },
          {
            'Benefício': 'Ferramentas, memória e skills',
            'O que significa no uso real': 'Acesse Calendário, Lembretes e Saúde a partir de um chat.',
            'Limitação / ressalva': 'Ferramentas que alteram algo são Plus; a ficha não detalha cada uma.',
          },
          {
            'Benefício': 'Gratuito para começar',
            'O que significa no uso real': 'Chat gratuito ilimitado, segundo o desenvolvedor; sem cobrança por token.',
            'Limitação / ressalva': 'Dois modelos grátis (dev.); Plus até R$ 799,90',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub vs. alternativas',
        columns: ['Aplicativo', 'Plataformas', 'Preço e licença', 'Fonte de modelos', 'Diferença-chave'],
        rows: [
          {
            'Aplicativo': 'MLXHub',
            'Plataformas': 'iOS, iPadOS',
            'Preço e licença': 'Freemium, código fechado',
            'Fonte de modelos': 'Hugging Face (MLX)',
            'Diferença-chave': 'Servidor LAN e divisão de modelos entre dispositivos; não é de código aberto',
          },
          {
            'Aplicativo': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            'Plataformas': 'iOS, Mac',
            'Preço e licença': 'Download gratuito, código fechado',
            'Fonte de modelos': 'Catálogo de modelos no app',
            'Diferença-chave': 'Mais simples (ficha); LM Link: prévia (ifun.de)',
          },
          {
            'Aplicativo': '[Private Mind](/pt/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Preço e licença': 'Gratuito, MIT',
            'Fonte de modelos': 'Downloads do Hugging Face',
            'Diferença-chave': 'Código aberto e também no Android; nenhum servidor LAN é listado',
          },
          {
            'Aplicativo': '[Oscilla](/pt/power-local-llm/oscilla-review)',
            'Plataformas': 'iOS',
            'Preço e licença': 'Gratuito, código fechado',
            'Fonte de modelos': 'Mais de 40 modelos no app',
            'Diferença-chave': 'Catálogo fixo maior; ambiente de execução não citado',
          },
          {
            'Aplicativo': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Preço e licença': 'Gratuito, MIT',
            'Fonte de modelos': 'Modelos GGUF',
            'Diferença-chave': 'Código aberto, baseado em llama.cpp, multiplataforma',
          },
        ],
        note: 'Os detalhes de plataforma, preço e recursos de aplicativos de terceiros mudam com frequência. Verifique os detalhes atuais na ficha de cada aplicativo antes de decidir. O ifun.de (junho de 2026) descreve o LM Link como um recurso em prévia para acessar modelos do seu computador; a ficha do Locally AI mostra o estado atual. "Mais simples" segue a ficha de cada app.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o MLXHub',
        items: [
          '**Donos de iPad e de iPhones recentes que querem os maiores modelos que o aparelho comporta.** O MLX, o streaming e a reunião de dispositivos visam justamente esse limite.',
          '**Entusiastas que querem um servidor de IA de bolso.** O endpoint LAN compatível com a OpenAI permite que scripts e outros aplicativos da sua rede usem o aparelho.',
          '**Pessoas com vários dispositivos Apple.** A divisão entre dispositivos é o recurso que a maioria das alternativas não lista.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem não deveria usar o MLXHub',
        items: [
          '**Quem precisa de código aberto.** O código não é público; o [Private Mind](/pt/power-local-llm/private-mind-review) e o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) são de código aberto.',
          '**Usuários de Android.** Só plataformas Apple são listadas; o PocketPal AI e o Private Mind funcionam no Android.',
          '**Aparelhos abaixo do iOS 26 ou mais antigos que um chip A14 ou M1.** A ficha e o desenvolvedor definem esses mínimos.',
          '**Quem quer o servidor LAN ou a malha de graça.** Segundo o site oficial, o servidor e a hospedagem de um modelo entre dispositivos exigem o Plus. O desenvolvedor disse em 19 de outubro de 2026 que o plano gratuito é limitado a dois modelos baixados; a tela de assinatura do app mostra o limite atual.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MLXHub é gratuito?',
            a: 'O download é gratuito, com compras no aplicativo: o MLXHub Plus por R$ 24,90 por mês, R$ 149,90 por ano ou R$ 799,90 vitalício na App Store do Brasil (lida em 22 de dezembro de 2026). O desenvolvedor disse em 19 de outubro de 2026 que o chat é ilimitado no plano gratuito, com até dois modelos baixados.',
          },
          {
            q: 'O que o MLXHub Plus libera?',
            a: 'Segundo o site oficial: o servidor LAN, a hospedagem de um modelo entre dispositivos, Skills, ferramentas que alteram dados e imagens maiores (até 1280 px). O desenvolvedor acrescentou em 19 de outubro de 2026: mais de dois modelos baixados, temas e ícones e recursos futuros. O servidor LAN também é vendido separadamente por R$ 119,90.',
          },
          {
            q: 'Quais dispositivos executam o MLXHub?',
            a: 'Qualquer iPhone ou iPad com iOS ou iPadOS 26.0 ou posterior e chip A14 ou M1, ou mais novo. A RAM não define um mínimo; ela define quais modelos cabem.',
          },
          {
            q: 'Quem faz o MLXHub?',
            a: 'Juan Colilla, com a linha de copyright "DreamFoundries EU". O app mlxhub.ai é um produto diferente; o próprio site o descreve como um app para macOS.',
          },
          {
            q: 'O MLXHub envia as minhas conversas para algum lugar?',
            a: 'O site diz que a inferência roda no aparelho. Segundo a política de privacidade (9 de novembro de 2026), análises e diagnósticos pseudônimos vêm ativados por padrão e podem ser desligados em Ajustes; a política diz que o conteúdo das conversas nunca faz parte deles. A busca na web, se você a usar, envia o texto da consulta ao DuckDuckGo ou ao 360 Search.',
          },
          {
            q: 'O MLXHub funciona no Android?',
            a: 'Não. A ficha cobre apenas iPhone, iPad e, segundo a loja, a compatibilidade com Macs Apple M1 e Apple Vision Pro.',
          },
          {
            q: 'Quais modelos posso executar?',
            a: 'Modelos abertos de texto e visão no formato MLX, do Hugging Face. A ficha cita o Qwen3.6 35B-A3B, o Bonsai 2 27B e modelos Gemma.',
          },
          {
            q: 'Posso rodar modelos MLX em um iPhone com o MLXHub?',
            a: 'Sim, em um iPhone ou iPad com iOS ou iPadOS 26.0 ou posterior e chip A14, M1 ou mais novo; a RAM define quais modelos cabem. O desenvolvedor diz que o Qwen3.6 35B-A3B (cerca de 20 GB) roda em um iPhone 17 Pro Max de 12 GB por streaming de especialistas; é uma declaração do desenvolvedor e não foi testada aqui. Como dado de terceiros, um teste no dev.to (um único iPhone 17 Pro, iOS 26.4.2, mediana de três execuções a frio, chat de 128 tokens) mediu 61,2 tokens por segundo no Qwen 3.5 2B e 47,5 no Gemma 4 E2B no runtime MLX Swift; ele mede o runtime, não o MLXHub em si.',
          },
          {
            q: 'O servidor do MLXHub continua rodando em segundo plano?',
            a: 'Segundo o site oficial, ele só funciona enquanto o MLXHub está aberto em primeiro plano, então outros aplicativos só o alcançam com o app aberto. Ele responde apenas a conexões da rede local; segundo a política de privacidade, pode ser protegido opcionalmente por uma chave de API gerada no app.',
          },
          {
            q: 'O MLXHub pode usar o modelo no dispositivo da Apple?',
            a: 'A ficha da App Store diz que, em aparelhos com Apple Intelligence, você também pode usar o modelo no dispositivo da Apple. A lista da própria Apple mostra quais aparelhos são compatíveis; esta análise não testou isso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'No papel, o MLXHub é uma boa opção para quem tem um iPad ou iPhone recente e quer chat MLX offline, com a possibilidade de usar o aparelho como endpoint local ou de reunir vários dispositivos para um modelo maior.',
          'As ressalvas são a transparência e a maturidade: o código é fechado, a ficha não detalha o Plus (o site oficial e o desenvolvedor detalham), a velocidade da divisão entre dispositivos não é publicada, a análise vem ativada por padrão (Ajustes permite desligá-la) e a ficha dos EUA mostrava 16 avaliações com média de 4,3 em 22 de dezembro de 2026, uma amostra pequena. As novidades da 2.3.0 são a descrição do desenvolvedor e as mudanças da 2.4.1 vêm das notas de versão; nenhuma foi testada aqui.',
          'Se você quer código aberto, comece pelo [Private Mind](/pt/power-local-llm/private-mind-review). Se quer o servidor LAN ou a divisão entre dispositivos, experimente primeiro a versão gratuita do MLXHub; ambos são recursos pagos do Plus, segundo o desenvolvedor.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[MLXHub: Local AI & LLM Server na App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — versão 2.4.1, data de lançamento, notas de versão, preço, tamanho, avaliações e desenvolvedor, lidos em 22 de dezembro de 2026.',
          '[Site oficial do MLXHub](https://mlxhub.app) — descrições de recursos, rotas do servidor LAN, detalhes do Plus e perguntas frequentes, lidos em 22 de dezembro de 2026.',
          '[Política de privacidade do MLXHub](https://mlxhub.app/privacy) — análise, identificador, terceiros e busca na web; datada de 9 de novembro de 2026 (versão 2.3.1).',
          'Comentário e correções do desenvolvedor Juan Colilla (DreamFoundries), recebidos em 19 de outubro de 2026 — recursos do Plus, requisitos de aparelho, preços da 2.3.0 e o texto de Palavra do desenvolvedor.',
          '[MLXHub na App Store do Brasil](https://apps.apple.com/br/app/id6766485144) — preços em reais, lidos em 22 de dezembro de 2026.',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — benchmark de runtime de terceiros em um único aparelho (em inglês).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — reportagem em alemão sobre o LM Link no Locally AI, 5 de junho de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um aplicativo freemium no dispositivo para iPhone, iPad e Mac.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.',
          '[Análise do Oscilla](/pt/power-local-llm/oscilla-review) — um aplicativo iOS com um catálogo fixo de modelos no dispositivo.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — chat de código aberto no dispositivo para iOS e Android.',
          '[Análise do mlx-serve](/pt/power-local-llm/mlx-serve-review) — um servidor de inferência nativo para Macs com Apple silicon.',
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em várias plataformas.',
          '[Guia de IA local no iPhone](/pt/power-local-llm/local-ai-on-iphone-guide) — o que é possível em um iPhone e quais apps cobrem isso.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-ar.webp',
    title: 'مراجعة MLXHub: دردشة MLX على الجهاز وخادم شبكة محلية للآيفون والآيباد',
    seoTitle: 'مراجعة MLXHub: دردشة MLX وخادم LAN للآيفون',
    intro:
      'MLXHub تطبيق للآيفون والآيباد يشغّل نماذج مفتوحة على الجهاز نفسه عبر إطار MLX من Apple، ويمكنه تقديمها لتطبيقات أخرى على شبكتك، وتقسيم نموذج كبير واحد على عدة أجهزة تملكها. تتناول هذه المراجعة ما توثّقه صفحة التطبيق على App Store والموقع الرسمي، وما هو غير واضح، ومقارنته بتطبيقات الذكاء الاصطناعي المحلي الأخرى على iOS.',
    metaDescription:
      'مراجعة MLXHub: تطبيق للآيفون والآيباد يشغّل نماذج MLX على الجهاز، ويخدمها عبر شبكتك، ويقسّم النماذج الكبيرة على عدة أجهزة. الأسعار والخصوصية والقيود.',
    twitterDescription:
      'مراجعة MLXHub: تطبيق iOS/iPadOS مجاني مع مشتريات داخل التطبيق يشغّل نماذج MLX دون إنترنت، ويخدمها عبر شبكتك المحلية، ويقسّم النماذج الكبيرة على عدة أجهزة. المتطلبات والأسعار وما يفتحه Plus والخصوصية والقيود وتعليقات المطوّر.',
    audience:
      'مستخدمو آيفون وآيباد الذين يريدون تشغيل نماذج مفتوحة دون إنترنت، واستخدام الجهاز اختياريًا كنقطة وصول محلية متوافقة مع OpenAI — يغطي الميزات والمتطلبات والأسعار والخصوصية والقيود والبدائل.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MLXHub',
    targetKeywords: [
      'مراجعة mlxhub',
      'تطبيق mlxhub لنظام ios',
      'تطبيق mlx للآيفون نماذج لغوية',
      'تشغيل نموذج لغوي على الآيفون دون إنترنت',
      'خادم متوافق مع openai على الآيفون',
      'استدلال موزّع آيفون آيباد',
      'تطبيق mlx swift',
      'تطبيق ذكاء اصطناعي محلي للآيباد',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub تطبيق مغلق المصدر مجاني التنزيل مع مشتريات داخلية للآيفون والآيباد، يشغّل نماذج MLX مفتوحة دون إنترنت، ويمكنه خدمتها على شبكة Wi-Fi لديك عبر واجهة متوافقة مع OpenAI وOllama، وتقسيم نموذج واحد على أجهزتك. تغطي هذه المراجعة الإصدار 2.4.1.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق MLXHub التثبيت لتشغيل الذكاء الاصطناعي محليًا على الآيفون أو الآيباد؟',
        answer:
          'نعم، إذا كان لديك آيفون أو آيباد بنظام iOS 26 ومعالج A14 أو M1 أو أحدث، وتريد دردشة دون إنترنت، مع خيار نقطة وصول على الشبكة المحلية أو تقسيم النموذج على عدة أجهزة. الذاكرة العشوائية تحدد فقط أي النماذج يتسع. تجاوزه إذا كنت تحتاج إلى مصدر مفتوح أو أندرويد أو خادم شبكة محلية مجاني: الشيفرة غير متاحة، وبحسب المطوّر فإن الخادم والشبكة المتعددة الأجهزة (mesh) من ميزات Plus المدفوعة. وبحسب صفحتيهما، يظل Locally AI وPrivate Mind بديلين أبسط يعملان على الجهاز.',
        bullets: [
          'تنزيل مجاني مع مشتريات داخل التطبيق: Plus بسعر $6.99 شهريًا أو $44.99 سنويًا أو $229.99 مدى الحياة (متجر App Store الأمريكي، اطُّلع عليه في 22 ديسمبر 2026).',
          'بحسب المطوّر، الدردشة غير محدودة في الطبقة المجانية مع نموذجين منزَّلين على الأكثر؛ أما الخادم والأدوات والمهارات والشبكة المتعددة الأجهزة (mesh) فتتطلب Plus.',
          'يشغّل نماذج نصية ونماذج رؤية مفتوحة على الجهاز عبر mlx-swift؛ وتأتي النماذج من Hugging Face.',
          'خادم شبكة محلية اختياري بمسارات على نمط OpenAI (/v1/chat/completions و/v1/embeddings و/v1/images/generations وغيرها) ومسارات على نمط Ollama؛ ولا يستجيب إلا أثناء فتح التطبيق.',
          'يقسّم الاستدلال الموزّع نموذجًا واحدًا على أجهزتك المقترنة ضمن الشبكة نفسها.',
          'يتطلب iOS أو iPadOS بالإصدار 26.0 أو أحدث على معالج A14 أو M1 أو أحدث؛ والذاكرة العشوائية تحدد أي النماذج يتسع.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'كيفية الحصول على MLXHub', anchor: 'get-it' },
      { label: 'MLXHub في لمحة', anchor: 'at-a-glance' },
      { label: 'ما هو MLXHub', anchor: 'what-is-mlxhub' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'خادم الشبكة المحلية والاستدلال الموزّع', anchor: 'lan-and-distributed' },
      { label: 'متطلبات الجهاز', anchor: 'requirements' },
      { label: 'الأسعار والخصوصية', anchor: 'privacy' },
      { label: 'من المطوّر', anchor: 'from-the-maker' },
      { label: 'المفاضلات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'MLXHub مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم MLXHub', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم MLXHub', anchor: 'who-should-not-use' },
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
            text: 'MLXHub، من تطوير المطوّر Juan Colilla الذي راجع هذه الصفحة، تطبيق للآيفون والآيباد مجاني مع مشتريات داخل التطبيق، يشغّل نماذج مفتوحة دون إنترنت على إطار MLX من Apple، ويقدّمها لشبكتك، ويمكنه تقسيم نموذج على عدة أجهزة لديك.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله مشغّل نماذج في جيبك: تعمل الدردشة دون إنترنت بعد تنزيل النموذج، ويمكن للجهاز نفسه أن يؤدي دور خادم ذكاء اصطناعي خاص صغير لتطبيقات أخرى في المنزل.',
          },
        ],
        items: [
          'الإصدار المراجَع: 2.4.1، وآخر تحديث له في 22 ديسمبر 2026 بحسب [صفحة App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)؛ وأول إصدار له في 14 يوليو 2026.',
          'السعر: التنزيل مجاني؛ ويُدرج MLXHub Plus بسعر $6.99 شهريًا و$44.99 سنويًا و$229.99 مدى الحياة (المتجر الأمريكي، 22 ديسمبر 2026). وقال المطوّر في 19 أكتوبر 2026 إن الدردشة غير محدودة في الطبقة المجانية مع نموذجين منزَّلين على الأكثر؛ فتحقق من شاشة الدفع في التطبيق.',
          'المنصة: iOS وiPadOS بالإصدار 26.0 أو أحدث على معالج A14 أو M1 أو أحدث؛ ويقول المطوّر إن الذاكرة العشوائية تحدد فقط أي النماذج يتسع.',
          'أبرز الميزات: خادم الشبكة المحلية (متوافق مع OpenAI وOllama)، وتقسيم النموذج على عدة أجهزة، والأدوات والمهارات، وتوليد الصور، ومرايا Hugging Face؛ وبحسب الموقع الرسمي يتطلب الخادم والشبكة المتعددة الأجهزة (mesh) اشتراك Plus.',
          'راجعه المطوّر: قدّم المطوّر تعليقات وتصويبات، تظهر ضمن «من المطوّر».',
          'الانفتاح: مغلق المصدر؛ ولم يُعثر على مستودع علني.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'كيفية الحصول على MLXHub',
        content: [
          '**يُوزَّع MLXHub عبر متجر Apple App Store.** حجم التنزيل 116 MB، والتطبيق مجاني التنزيل مع مشتريات داخل التطبيق.',
          'تكمّل هذه المراجعة [دليل برمجيات LLM المحلية](/ar/directory) من PromptQuorum، الذي يدرج MLXHub إلى جانب أدوات ذكاء اصطناعي محلي أخرى للجوال وسطح المكتب.',
        ],
        columns: ['القناة', 'كيفية الحصول عليه'],
        rows: [
          {
            'القناة': 'Apple App Store',
            'كيفية الحصول عليه': '[MLXHub: Local AI & LLM Server على App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            'القناة': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            'القناة': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[سياسة خصوصية MLXHub](https://mlxhub.app/privacy)',
          },
        ],
        note: 'لم يُعثر على مستودع علني للشيفرة المصدرية. ولا يوجد إصدار لأندرويد؛ فالصفحة تغطي منصات Apple فقط.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub في لمحة',
        columns: ['الخاصية', 'MLXHub'],
        rows: [
          { 'الخاصية': 'المنصة', 'MLXHub': 'iOS وiPadOS (26.0+)' },
          { 'الخاصية': 'السعر', 'MLXHub': 'مجاني، مع مشتريات داخل التطبيق' },
          { 'الخاصية': 'الترخيص', 'MLXHub': 'مغلق المصدر' },
          { 'الخاصية': 'يعمل دون إنترنت', 'MLXHub': 'الدردشة دون إنترنت بعد تنزيل نموذج' },
          { 'الخاصية': 'تنزيل النماذج داخل التطبيق', 'MLXHub': 'نعم، من Hugging Face' },
          { 'الخاصية': 'إدخال الصور', 'MLXHub': 'نعم، نماذج الرؤية واللغة' },
          { 'الخاصية': 'خادم API محلي', 'MLXHub': 'نعم، متوافق مع OpenAI على شبكتك' },
          { 'الخاصية': 'إدخال/إخراج صوتي', 'MLXHub': 'نعم، Voice Mode وVoice Center' },
          { 'الخاصية': 'توليد الصور', 'MLXHub': 'نعم، 512 px مجانًا وحتى 1280 px مع Plus' },
          { 'الخاصية': 'نموذج Apple على الجهاز', 'MLXHub': 'نعم، على أجهزة Apple Intelligence' },
        ],
        note: 'تتبع الخصائص مقارنة تطبيقات الدردشة على الجوال المعتمدة في دليل برمجيات LLM المحلية. وهي مستمدة من صفحة App Store والموقع الرسمي، اللذين لا يغطيان كل ميزة. تتطلب تنزيلات النماذج والبحث على الويب وخادم الشبكة المحلية والشبكة المتعددة الأجهزة اتصال شبكة أو أجهزة أخرى.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'ما هو MLXHub',
        content: [
          '**MLXHub مشغّل نماذج على الجهاز أولًا وعميل دردشة ثانيًا.** تقدّمه الصفحة بعبارة "private offline chat & tools" (دردشة خاصة دون إنترنت وأدوات)، وتقول إنه يتيح لك "run supported larger models and serve chat and embeddings across your local network" (تشغيل النماذج الأكبر المدعومة وخدمة الدردشة والتضمينات عبر شبكتك المحلية)؛ والعبارتان مقتبستان من الصفحة الإنجليزية. ويذكر الموقع الرسمي أنه مبني أصليًا بلغة Swift على mlx-swift، وهو إطار MLX من Apple لمعالجات Apple silicon.',
          'ينشره Juan Colilla، وسطر حقوق النشر فيه "DreamFoundries EU" (اقتباس من الصفحة). لا تخلطه بـ [mlxhub.ai](https://mlxhub.ai/)، وهو تطبيق منفصل يصف نفسه بأنه تنزيل مجاني لنظام macOS ويذكر مطوّرًا مختلفًا. تعرض الصفحة الإصدار 2.4.1 الصادر في 22 ديسمبر 2026 بوصفه أحدث تحديث (أول إصدار: 14 يوليو 2026).',
          'تعتمد هذه المراجعة على صفحة App Store والموقع الرسمي وحدهما. ولا تتضمن اختبارًا عمليًا، لذا لا تُقيَّم هنا السرعة ولا الاستقرار ولا جودة الإجابات.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**الإعداد عبارة عن تثبيت من App Store ثم تنزيل نموذج من Hugging Face.** لا توثّق الصفحة تدفق التشغيل الأول، لذا تتبع الخطوات أدناه ما تذكره الصفحة والموقع.',
        ],
        numberedItems: [
          {
            title: 'تحقق من الجهاز ونظام التشغيل',
            whyItMatters: 'تشترط الصفحة iOS أو iPadOS بالإصدار 26.0 أو أحدث، ويقول المطوّر إن أي جهاز بمعالج A14 أو M1 أو أحدث يعمل، وإن الذاكرة العشوائية تحدد أي النماذج يتسع.',
          },
          {
            title: 'ثبّت MLXHub',
            whyItMatters: 'احصل عليه من [App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)؛ وحجم التنزيل 116 MB.',
          },
          {
            title: 'نزّل نموذجًا',
            whyItMatters: 'اختر نموذجًا مفتوحًا من كتالوج Hugging Face داخل التطبيق. يبيّن التطبيق ما إذا كان النموذج يتسع لجهازك، لكن بيانات Hugging Face الوصفية غير متسقة أحيانًا.',
          },
          {
            title: 'ادردش، ثم فعّل خادم الشبكة المحلية إن شئت',
            whyItMatters: 'بعد تنزيل النموذج تعمل الدردشة دون اتصال. وخادم الشبكة المحلية اختياري، ويتيح لتطبيقات أخرى على شبكة Wi-Fi لديك استخدام النماذج المحمّلة.',
          },
        ],
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**نقطة قوة MLXHub هي اتساع ما يحيط بمشغّل النماذج.** كل ما يلي مأخوذ من صفحة App Store والموقع الرسمي.',
        ],
        items: [
          '**النماذج.** ينزّل نماذج نصية ونماذج رؤية ولغة مفتوحة من Hugging Face؛ وتذكر الصفحة Qwen3.6 35B-A3B وBonsai 2 27B ونماذج Gemma. وفي المحادثات النصية فقط لا تُحمَّل مكونات الرؤية إلا عند الحاجة، لتوفير الذاكرة.',
          '**الذاكرة والمهارات.** يحتفظ نظام ذاكرة بمعلومات من المحادثات، ويمكنك إنشاء مهارات مخصصة قابلة لإعادة الاستخدام.',
          '**الأدوات الأصلية.** تصل أدوات معرّفة مسبقًا إلى إطارات Apple مثل التقويم والتذكيرات والصحة والصور ومكتبة الموسيقى؛ ولا تعطي الصفحة تفاصيل عمّا تستطيع كل أداة فعله.',
          '**السرعة والملاءمة.** يسرّع التخزين المؤقت KV المحادثات متعددة الأدوار، ويقيس اختبار ضغط للذاكرة العشوائية هامش ذاكرة جهازك قبل تحميل النموذج.',
          '**تبديل النماذج والمرايا.** بدّل بين النماذج النصية ونماذج الرؤية في منتصف المحادثة، واستخدم مرآة مجتمعية لـ Hugging Face عندما يكون Hugging Face محجوبًا.',
          '**بث النماذج الكبيرة.** تذكر الصفحة بث خبراء NAND للنماذج الأكبر مثل Qwen3.6 35B-A3B، دون مزيد من التفاصيل.',
          '**اللغات.** الواجهة متاحة بالإنجليزية و11 لغة أخرى؛ وتذكر صفحة App Store العربية والصينية (المبسطة والتقليدية) والفرنسية والألمانية واليونانية والهندية واليابانية والكورية والروسية والإسبانية والتركية. والبرتغالية غير مدرجة.',
          '**الصور والصوت.** يصف المطوّر Voice Mode وVoice Center وتوليد الصور ودعم Apple Neural Engine، التي أُضيفت في 2.3.0 (أقوال المطوّر ولم تُختبر هنا). وتقول الأسئلة الشائعة في الموقع الرسمي إن الصور محدودة بـ512 px في الطبقة المجانية وتصل إلى 1280 px مع Plus.',
          '**نموذج Apple على الجهاز.** تقول الصفحة إنه يمكنك على أجهزة Apple Intelligence استخدام نموذج Apple الذي يعمل على الجهاز أيضًا.',
          '**البحث على الويب.** أداة اختيارية؛ وبحسب سياسة الخصوصية يُرسل نص الاستعلام إلى DuckDuckGo، أو إلى 360 Search إذا اخترته.',
          '**اختبار أداء اختياري.** يصف الموقع اختبار أداء قد تدخل نتيجته في ترتيب علني مخزَّن في Apple CloudKit؛ اقرأ سياسة الخصوصية قبل نشر أي نتيجة.',
          '**الجديد في 2.4.1 (22 ديسمبر 2026).** تذكر ملاحظات الإصدار في App Store مزيدًا من النماذج المتوافقة (منها إصدارات إضافية من Gemma 4 وMiniCPM5 MoE)، وبثًا أكثر سلاسة، وبطاقات أدوات أوضح، وإصلاحات لأخطاء التنزيل، وتشغيل بعض أكبر النماذج على أجهزة لا تتسع ذاكرتها لها بالكامل. وتقول أيضًا إن الخادم المحلي صار يدعم استدعاء الأدوات. هذه عبارات من ملاحظات الإصدار؛ ولم تختبرها هذه المراجعة.',
          '**الجديد في 2.4.0 (7 ديسمبر 2026).** يذكر سجل إصدارات App Store إمكانية استخدام قرص SSD خارجي لحفظ النماذج التي لا تتسع على الجهاز، وتدوير مفتاح API الخاص بالخادم أو تعديله، ودعمًا محسّنًا لـ Tailscale يشمل شبكات mesh بعيدة تقسّم الاستدلال بين الأجهزة، إضافة إلى عدة إصلاحات للاستقرار. ويقول أيضًا إن MLXHub لن يظل متاحًا على App Store في البر الرئيسي للصين وإن التطبيق يشرح ما يعنيه ذلك للمشتريات. هذه عبارات من ملاحظات الإصدار؛ ولم تختبرها هذه المراجعة.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'خادم الشبكة المحلية والاستدلال الموزّع',
        content: [
          '**يحوّل خادم الشبكة المحلية جهازك إلى نقطة وصول صغيرة متوافقة مع OpenAI وOllama.** وبحسب الموقع الرسمي (اطُّلع عليه في 22 ديسمبر 2026) يقدّم مسارات على نمط OpenAI (/v1/chat/completions و/v1/completions و/v1/embeddings و/v1/rerank و/v1/images/generations و/v1/models) ومسارات على نمط Ollama (/api/chat و/api/generate و/api/embed و/api/tags)، ويستمع افتراضيًا على المنفذ 8080، ويعلن عن نفسه عبر Bonjour، ويقدّم صفحة دردشة ويب لأي متصفح على الشبكة نفسها. وبحسب سياسة الخصوصية يمكن حماية الخادم اختياريًا بمفتاح API تُنشئه داخل التطبيق، ولا يُستجاب إلا لاتصالات الشبكة المحلية، ولا يعمل الخادم إلا أثناء فتح MLXHub في المقدمة. وتضيف ملاحظات 2.4.1 دعم استدعاء الأدوات في الخادم.',
          '**يجمع الاستدلال الموزّع عدة أجهزة تملكها.** يستضيف أحد الأجهزة النموذج وتنضم الأجهزة الأخرى، ويتولى كل منها شريحة من طبقات النموذج، فيمكن تحميل نموذج لا يتسع له أي منها وحده. ويقول الموقع إن الأجهزة تُقرن وإن حركة البيانات مشفّرة وإن شيئًا لا يغادر الشبكة. ولم يُنشر معدل الإنتاجية عبر Wi-Fi، فتوقّع أن يكون أبطأ من جهاز واحد يتسع للنموذج.',
          '**خادم الشبكة المحلية وإنشاء الشبكة المتعددة الأجهزة (mesh) كلاهما من الميزات المدفوعة.** يقول المطوّر إن الميزات المتقدمة تتطلب شراء Plus، بينما يستطيع أي شخص استخدام التطبيق دون دفع، مثلًا بديلًا عندما يتعطل مساعد سحابي أو أثناء رحلة جوية.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'متطلبات الجهاز',
        content: [
          '**يتطلب MLXHub الإصدار 26.0 أو أحدث من iOS أو iPadOS، وجهازًا بمعالج A14 أو M1 أو أحدث.** الذاكرة العشوائية تحدد فقط أي النماذج يمكنك تشغيلها. وتُظهر صفحة App Store أيضًا توفر التطبيق نفسه على macOS 26.0 (معالج Apple M1 أو أحدث) وvisionOS 26.0، دون وصف إصدار منفصل لسطح المكتب.',
          'تظل الذاكرة العشوائية الحد العملي لحجم النموذج. بحسب الأسئلة الشائعة في الموقع الرسمي، تفرض Apple حدودًا أشد لذاكرة التطبيقات على الآيفون مما على الآيباد، لذا تتسع النماذج الأكبر على الآيباد في كثير من الأحيان. ويحذّر الموقع من أن نموذجًا لا يتسع قد يجري تنزيله أحيانًا مع ذلك، وأن التطبيق يحاول منع تحميله قبل أن يغلق iOS التطبيق، دون ضمان.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأسعار والخصوصية',
        content: [
          '**تنزيل MLXHub مجاني، ويُدرج MLXHub Plus بسعر $6.99 شهريًا و$44.99 سنويًا و$229.99 مدى الحياة (متجر App Store الأمريكي، اطُّلع عليه في 22 ديسمبر 2026).** وبحسب الأسئلة الشائعة في الموقع الرسمي، يضيف Plus خادم الشبكة المحلية واستضافة نموذج على عدة أجهزة والمهارات والأدوات التي تغيّر البيانات وصورًا أكبر (حتى 1280 px؛ و512 px مجانًا). وذكر المطوّر في 19 أكتوبر 2026 أيضًا أكثر من نموذجين منزَّلين والسمات والأيقونات وكل الميزات المستقبلية، وقال إن الطبقة المجانية تتيح دردشة غير محدودة مع نموذجين منزَّلين على الأكثر؛ ولا يكرر الموقع الحالي هذه النقاط، فتحقق من شاشة الدفع في التطبيق قبل الاعتماد على أي منها. تُنزَّل النماذج مجانًا من Hugging Face، دون رسوم لكل رمز (token).',
          'ويمكن أيضًا شراء خادم الشبكة المحلية منفصلًا بسعر $34.49؛ وقال المطوّر في 19 أكتوبر 2026 إن هذا المبلغ يُحتسب ضمن الشراء مدى الحياة، وتعرض الصفحة سعرًا ثانيًا مدى الحياة هو $195.99 (مقابل $229.99). الأسعار من المتجر الأمريكي؛ وتعرض المتاجر الأخرى مبالغ مختلفة، وقد تتغير الأسعار.',
          '**الخصوصية بحسب سياسة المطوّر المؤرخة في 9 نوفمبر 2026 (الإصدار 2.3.1):** يجري الاستدلال على الجهاز ولا يلزم حساب في MLXHub. تكون التحليلات والتشخيصات بمعرّف مستعار مفعّلة افتراضيًا بمستوى «مجهول»؛ وتتيح الإعدادات اختيار إيقاف أو مجهول أو موسّع، وخيار الإيقاف يوقف إرسال بيانات التحليلات (وتظل معالجة المشتريات تتصل بـ RevenueCat). ويُستخدم معرّف عشوائي دائم يُستخدم أيضًا لاستحقاقات الشراء عبر RevenueCat، وتستنتج خدمة التحليلات PostHog (في الاتحاد الأوروبي) موقعًا تقريبيًا من عنوان IP. وتقول السياسة إن محتوى المحادثات والأوامر والإجابات والذكريات ومدخلات الأدوات ونتائجها لا تدخل أبدًا في التحليلات، وإنه لا يُستخدم معرّف إعلاني. وتتصل الميزات الاختيارية بخدمات أخرى: Hugging Face وModelScope للتنزيل، وDuckDuckGo أو 360 Search للبحث على الويب، وخدمات Apple، وKickstart Exchange المذكورة للافتة تظهر فقط إذا لم يُجرَ أي شراء.',
          'التطبيق مغلق المصدر ولم تفحص هذه المراجعة حركة الشبكة، لذا فإن ادعاءات الخصوصية هي ادعاءات المطوّر نفسه. وإذا فعّلت خادم الشبكة المحلية فإن البيانات المارة عليه خاصة بقدر خصوصية شبكة Wi-Fi لديك.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من المطوّر',
        content: [
          'راجع Juan Colilla من DreamFoundries، مطوّر MLXHub، هذه الصفحة وشاركنا ما يلي عن سبب بنائه التطبيق. يُعرض النص بوصفه كلام المطوّر نفسه، بعد تحرير خفيف للقراءة، لا بوصفه تقييمًا تحريريًا مستقلًا من PromptQuorum:',
          '"أنا شغوف بالتقنية، وأحب ما يقدمه لنا الذكاء الاصطناعي. وأنا من مؤيدي الذكاء الاصطناعي مفتوح الأوزان؛ فأرى أنها تقنية لا يمكن ولا ينبغي حجبها عن الناس، لأنها اليوم عامل تمايز.',
          'كما أحب أجهزة Apple، فأنا مهندس iOS منذ عام 2018. ورغم وجود تطبيقات تجلب الاستدلال المحلي إلى الآيفون والآيباد، كنت أعلم أن بالإمكان تقديم الكثير مما هو أكثر لهذه الأجهزة. التطبيقات ذات كتالوج النماذج الثابت تجعلك تنتظر تحديثًا قبل أن تستخدم نموذجًا جديدًا، والنماذج المخصصة مثل SuperGemma 4 Obliterated خارج الحسبان. أما التطبيقات الأخرى التي أتاحت وصولًا حرًا إلى Hugging Face فاستخدمت GGUF فقط، دون الاستفادة من تطوير Apple لإطار MLX.',
          'لهذا بنيت MLXHub: أريده أن يكون أفضل تطبيق لتشغيل نماذج MLX على أجهزة Apple، يستفيد من العتاد بالكامل، ويستطيع استخدام كل نموذج متوافق (SwissAI Apertus 1.5 من أوروبا، وIFM K2-Horizon من الإمارات العربية المتحدة، وSuperGemma 4 غير المقيَّد)، وحتى نماذج لا يخطر ببالك أنها ستتسع، مثل Qwen3.6 35B-A3B عبر بث NAND.',
          'يمثّل MLXHub الحرية بالنسبة لي، وهذه هي الفلسفة التي أضعها في ذهني عند تطويره. ولهذا يستطيع معظم المستخدمين استخدامه مجانًا بالكامل؛ فالقيود الموجودة قليلة ولا تخص إلا المستخدمين المتقدمين، مثل الخادم أو الأدوات التي تغيّر الأشياء، حتى يدعموا الوقت والموارد والجهد المبذولة في التطوير.',
          'في التحديث الأخير 2.3.0، يتضمن MLXHub كيانًا هو التمثيل المرئي للنظام، ومركز Voice Center، بحيث يعمل الآيباد خادم ذكاء اصطناعي منزليًا يرد على أسئلتك. شيء يشبه Apple Home لكنه أكثر تقنية. كما أضفت Voice Mode وتوليد الصور ودعم Apple Neural Engine وأدوات قياس الأداء، مجانًا. أريد أن يكون MLXHub المساعد الموثوق للجميع: يعمل دون إنترنت، وهو سريع، وجميل، ومرجع لكيفية عمل أي جهاز iOS مع نماذج الذكاء الاصطناعي المحلية."',
        ],
        note: '— Juan Colilla، المطوّر (DreamFoundries)، التعليقات استُلمت في 19 أكتوبر 2026 (الإصدار 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا مقابل القيود',
        columns: ['الميزة', 'ما تعنيه في الاستخدام الفعلي', 'القيد / الملاحظة'],
        rows: [
          {
            'الميزة': 'استدلال MLX دون إنترنت',
            'ما تعنيه في الاستخدام الفعلي': 'ادردش مع نماذج مفتوحة دون اتصال، بإطار Apple نفسه.',
            'القيد / الملاحظة': 'يتطلب iOS 26 ومعالج A14 أو M1؛ والذاكرة تقيّد حجم النموذج.',
          },
          {
            'الميزة': 'خادم الشبكة المحلية',
            'ما تعنيه في الاستخدام الفعلي': 'تستخدم تطبيقات ومتصفحات على Wi-Fi النماذج المحمّلة.',
            'القيد / الملاحظة': 'Plus بحسب الموقع؛ ولا يعمل إلا والتطبيق مفتوح',
          },
          {
            'الميزة': 'تقسيم النموذج على عدة أجهزة',
            'ما تعنيه في الاستخدام الفعلي': 'حمّل نموذجًا لا يتسع له أي جهاز واحد من أجهزتك.',
            'القيد / الملاحظة': 'مدفوع (Plus)؛ السرعة عبر Wi-Fi غير موثّقة؛ ويلزم عدة أجهزة.',
          },
          {
            'الميزة': 'الأدوات والذاكرة والمهارات',
            'ما تعنيه في الاستخدام الفعلي': 'الوصول إلى التقويم والتذكيرات والصحة من الدردشة.',
            'القيد / الملاحظة': 'الأدوات التي تغيّر شيئًا ضمن Plus؛ ولا تفاصيل لكل أداة.',
          },
          {
            'الميزة': 'مجاني للبدء',
            'ما تعنيه في الاستخدام الفعلي': 'دردشة مجانية غير محدودة بحسب المطوّر؛ ودون رسوم لكل رمز.',
            'القيد / الملاحظة': 'نموذجان مجانًا (المطوّر)؛ وPlus حتى $229.99',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر والترخيص', 'مصدر النموذج', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': 'MLXHub',
            'المنصات': 'iOS، iPadOS',
            'السعر والترخيص': 'مجاني مع ميزات مدفوعة، مغلق المصدر',
            'مصدر النموذج': 'Hugging Face (MLX)',
            'الفرق الرئيسي': 'خادم شبكة محلية وتقسيم النموذج؛ ليس مفتوح المصدر',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iOS، ماك',
            'السعر والترخيص': 'تنزيل مجاني، مغلق المصدر',
            'مصدر النموذج': 'كتالوج نماذج داخل التطبيق',
            'الفرق الرئيسي': 'أبسط بحسب صفحته؛ LM Link معاينة (ifun.de)',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS، أندرويد',
            'السعر والترخيص': 'مجاني، MIT',
            'مصدر النموذج': 'تنزيلات من Hugging Face',
            'الفرق الرئيسي': 'مفتوح المصدر ويعمل على أندرويد أيضًا؛ ولا يُدرج خادم شبكة محلية',
          },
          {
            'التطبيق': '[Oscilla](/ar/power-local-llm/oscilla-review)',
            'المنصات': 'iOS',
            'السعر والترخيص': 'مجاني، مغلق المصدر',
            'مصدر النموذج': 'أكثر من 40 نموذجًا داخل التطبيق',
            'الفرق الرئيسي': 'كتالوج ثابت أكبر؛ ولا يُذكر محرك التشغيل',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS، أندرويد',
            'السعر والترخيص': 'مجاني، MIT',
            'مصدر النموذج': 'نماذج GGUF',
            'الفرق الرئيسي': 'مفتوح المصدر، قائم على llama.cpp، متعدد المنصات',
          },
        ],
        note: 'تتغير تفاصيل المنصة والسعر والميزات للتطبيقات الخارجية بشكل متكرر. تحقق من التفاصيل الحالية على صفحة كل تطبيق قبل اتخاذ القرار. يصف ifun.de (يونيو 2026) LM Link بأنه ميزة معاينة للوصول إلى نماذج حاسوبك؛ وتبيّن صفحة Locally AI حالته الحالية. وتستند مقارنة البساطة إلى صفحة كل تطبيق.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم MLXHub',
        items: [
          '**مالكو الآيباد والآيفون الحديث الذين يريدون أكبر النماذج التي يتسع لها جهازهم.** يستهدف MLX والبث وتجميع الأجهزة هذا الحد تحديدًا.',
          '**المهتمون بالتجريب الذين يريدون خادم ذكاء اصطناعي في الجيب.** تتيح نقطة الوصول المتوافقة مع OpenAI على الشبكة المحلية للنصوص البرمجية والتطبيقات الأخرى على شبكتك استخدام الجهاز.',
          '**من يملكون عدة أجهزة من Apple.** تقسيم النموذج على عدة أجهزة هو الميزة التي لا تدرجها معظم البدائل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم MLXHub',
        items: [
          '**كل من يحتاج إلى مصدر مفتوح.** الشيفرة غير متاحة للعموم؛ و[Private Mind](/ar/power-local-llm/private-mind-review) و[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) مفتوحا المصدر.',
          '**مستخدمو أندرويد.** تُدرج منصات Apple فقط؛ ويعمل PocketPal AI وPrivate Mind كلاهما على أندرويد.',
          '**الأجهزة التي تعمل بإصدار أقدم من iOS 26 أو بمعالج أقدم من A14 أو M1.** فهذان هما الحدان الأدنيان اللذان تضعهما الصفحة والمطوّر.',
          '**كل من يريد خادم الشبكة المحلية أو الشبكة المتعددة الأجهزة (mesh) مجانًا.** وبحسب الموقع الرسمي، يتطلب الخادم واستضافة نموذج على عدة أجهزة اشتراك Plus. وقال المطوّر في 19 أكتوبر 2026 إن الطبقة المجانية محدودة بنموذجين منزَّلين؛ وتبيّن شاشة الدفع في التطبيق الحد الحالي.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MLXHub مجاني؟',
            a: 'تنزيله مجاني مع مشتريات داخل التطبيق: MLXHub Plus بسعر $6.99 شهريًا أو $44.99 سنويًا أو $229.99 مدى الحياة في متجر App Store الأمريكي (اطُّلع عليه في 22 ديسمبر 2026). وقال المطوّر في 19 أكتوبر 2026 إن الدردشة غير محدودة في الطبقة المجانية مع نموذجين منزَّلين على الأكثر.',
          },
          {
            q: 'ما الذي يفتحه MLXHub Plus؟',
            a: 'بحسب الموقع الرسمي: خادم الشبكة المحلية، واستضافة نموذج على عدة أجهزة، والمهارات، والأدوات التي تغيّر البيانات، وصور أكبر (حتى 1280 px). وأضاف المطوّر في 19 أكتوبر 2026: أكثر من نموذجين منزَّلين، والسمات والأيقونات، والميزات المستقبلية. ويُباع خادم الشبكة المحلية أيضًا منفصلًا بسعر $34.49.',
          },
          {
            q: 'ما الأجهزة التي يمكنها تشغيل MLXHub؟',
            a: 'أي آيفون أو آيباد بنظام iOS أو iPadOS بالإصدار 26.0 أو أحدث ومعالج A14 أو M1 أو أحدث. لا توجد ذاكرة عشوائية دنيا؛ فهي تحدد أي النماذج يتسع.',
          },
          {
            q: 'من يطوّر MLXHub؟',
            a: 'Juan Colilla، وسطر حقوق النشر "DreamFoundries EU". أما تطبيق mlxhub.ai فمنتج مختلف، يصفه موقعه نفسه بأنه تطبيق لنظام macOS.',
          },
          {
            q: 'هل يرسل MLXHub محادثاتي إلى أي مكان؟',
            a: 'يقول الموقع إن الاستدلال يجري على الجهاز. وبحسب سياسة الخصوصية (9 نوفمبر 2026) تكون التحليلات والتشخيصات بمعرّف مستعار مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات؛ وتقول السياسة إن محتوى المحادثات لا يدخل فيها أبدًا. أما البحث على الويب، إن استخدمته، فيُرسل نص الاستعلام إلى DuckDuckGo أو 360 Search.',
          },
          {
            q: 'هل يعمل MLXHub على أندرويد؟',
            a: 'لا. تغطي الصفحة الآيفون والآيباد، وبحسب المتجر توافق أجهزة ماك بمعالج Apple M1 وApple Vision Pro فقط.',
          },
          {
            q: 'ما النماذج التي يمكنني تشغيلها؟',
            a: 'نماذج نصية ونماذج رؤية مفتوحة بصيغة MLX من Hugging Face. وتذكر الصفحة Qwen3.6 35B-A3B وBonsai 2 27B ونماذج Gemma.',
          },
          {
            q: 'هل أستطيع تشغيل نماذج MLX على آيفون عبر MLXHub؟',
            a: 'نعم، على آيفون أو آيباد بنظام iOS أو iPadOS بالإصدار 26.0 أو أحدث ومعالج A14 أو M1 أو أحدث؛ والذاكرة العشوائية تحدد أي النماذج يتسع. ويقول المطوّر إن Qwen3.6 35B-A3B (نحو 20 GB) يعمل على آيفون 17 Pro Max بذاكرة 12 GB عبر بث الخبراء؛ وهذا من أقوال المطوّر ولم يُختبر هنا. وكبيانات من طرف ثالث، قاس اختبار على dev.to (آيفون 17 Pro واحد، iOS 26.4.2، الوسيط من ثلاث تشغيلات باردة، دردشة من 128 رمزًا) على بيئة MLX Swift سرعة 61.2 رمزًا في الثانية لنموذج Qwen 3.5 2B و47.5 لنموذج Gemma 4 E2B؛ وهو يقيس بيئة التشغيل لا MLXHub نفسه.',
          },
          {
            q: 'هل يستمر خادم MLXHub في العمل في الخلفية؟',
            a: 'بحسب الموقع الرسمي لا يعمل إلا أثناء فتح MLXHub في المقدمة، فلا تصل إليه التطبيقات الأخرى إلا والتطبيق مفتوح. ولا يستجيب إلا لاتصالات الشبكة المحلية؛ وبحسب سياسة الخصوصية يمكن حمايته اختياريًا بمفتاح API يُنشأ داخل التطبيق.',
          },
          {
            q: 'هل يستطيع MLXHub استخدام نموذج Apple الذي يعمل على الجهاز؟',
            a: 'تقول صفحة App Store إنه يمكنك على أجهزة Apple Intelligence استخدام نموذج Apple الذي يعمل على الجهاز أيضًا. وتبيّن قائمة Apple نفسها الأجهزة المؤهلة؛ ولم تختبر هذه المراجعة ذلك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content: [
          'يبدو MLXHub مناسبًا على الورق لمن يملك آيبادًا أو آيفون حديثًا ويريد دردشة MLX دون إنترنت، مع خيار استخدام الجهاز كنقطة وصول محلية أو تجميع عدة أجهزة لتشغيل نموذج أكبر.',
          'التحفظان هما الشفافية والنضج: فالتطبيق مغلق المصدر، والصفحة لا تفصّل بنود Plus (يفصّلها الموقع الرسمي والمطوّر)، وسرعة التقسيم على عدة أجهزة غير منشورة، والتحليلات مفعّلة افتراضيًا (يمكن إيقافها من الإعدادات)، وأظهرت الصفحة الأمريكية في 22 ديسمبر 2026 16 تقييمًا بمتوسط 4.3، وهي عيّنة صغيرة. وإضافات 2.3.0 وصف من المطوّر، وتغييرات 2.4.1 مأخوذة من ملاحظات الإصدار؛ ولم يُختبر أي منهما هنا.',
          'إذا كنت تريد مصدرًا مفتوحًا فابدأ بـ[Private Mind](/ar/power-local-llm/private-mind-review). وإذا أردت خادم الشبكة المحلية أو تقسيم النموذج على عدة أجهزة، فجرّب الطبقة المجانية من MLXHub أولًا؛ فكلاهما من ميزات Plus المدفوعة بحسب المطوّر.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[MLXHub: Local AI & LLM Server على App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — الإصدار 2.4.1 وتاريخ الإصدار وملاحظات الإصدار والسعر والحجم والتقييمات والمطوّر، اطُّلع عليها في 22 ديسمبر 2026.',
          '[الموقع الرسمي لـ MLXHub](https://mlxhub.app) — وصف الميزات ومسارات خادم الشبكة المحلية وتفاصيل Plus والأسئلة الشائعة، اطُّلع عليها في 22 ديسمبر 2026.',
          '[سياسة خصوصية MLXHub](https://mlxhub.app/privacy) — التحليلات والمعرّف والأطراف الثالثة والبحث على الويب؛ مؤرخة في 9 نوفمبر 2026 (الإصدار 2.3.1).',
          'تعليق المطوّر Juan Colilla (DreamFoundries) وتصويباته، استُلمت في 19 أكتوبر 2026 — ميزات Plus ومتطلبات الجهاز وأسعار 2.3.0 ونص «من المطوّر».',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — اختبار أداء لبيئة التشغيل من طرف ثالث على جهاز واحد (بالإنجليزية).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — تقرير بالألمانية عن LM Link في Locally AI، 5 يونيو 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق يعمل على الجهاز لأجهزة آيفون وآيباد وماك، مجاني مع ميزات مدفوعة.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر يعمل دون إنترنت على آيفون وأندرويد.',
          '[مراجعة Oscilla](/ar/power-local-llm/oscilla-review) — تطبيق iOS بكتالوج ثابت من النماذج على الجهاز.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — دردشة مفتوحة المصدر على الجهاز لنظامي iOS وأندرويد.',
          '[مراجعة mlx-serve](/ar/power-local-llm/mlx-serve-review) — خادم استدلال أصلي لأجهزة ماك بمعالج Apple silicon.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — دليل أوسع لأدوات LLM المحلية عبر المنصات.',
          '[دليل الذكاء الاصطناعي المحلي على الآيفون](/ar/power-local-llm/local-ai-on-iphone-guide) — ما الممكن على الآيفون وأي التطبيقات تغطيه.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-05',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/mlxhub-review-hero-ko.webp',
    title: 'MLXHub 리뷰: 아이폰과 아이패드용 온디바이스 MLX 채팅 및 LAN 서버',
    seoTitle: 'MLXHub 리뷰: 아이폰용 온디바이스 MLX 채팅 및 LAN 서버',
    intro:
      'MLXHub는 Apple의 MLX 프레임워크로 오픈 모델을 기기에서 직접 실행하고, 같은 네트워크의 다른 앱에 모델을 제공하며, 큰 모델 하나를 사용자 소유의 여러 기기에 나눠 올릴 수도 있는 아이폰 및 아이패드 앱입니다. 이 리뷰는 App Store 목록과 공식 사이트에 문서화된 내용, 불분명한 부분, 그리고 다른 iOS 로컬 AI 앱과의 비교를 다룹니다.',
    metaDescription:
      'MLXHub 리뷰: 아이폰·아이패드에서 MLX 모델을 온디바이스로 실행하고 LAN 서버와 다중 기기 분할을 지원하는 앱. 가격·개인정보·한계.',
    twitterDescription:
      'MLXHub 리뷰: MLX 모델을 오프라인으로 실행하고, LAN으로 제공하며, 큰 모델을 여러 기기에 나누는 프리미엄 iOS/iPadOS 앱. 요구 사항, 가격, Plus가 열어 주는 기능, 개인정보 보호, 한계, 개발자 코멘트.',
    audience:
      '오픈 모델을 오프라인으로 실행하고, 필요하면 기기를 로컬 OpenAI 호환 엔드포인트로 쓰고 싶은 아이폰 및 아이패드 사용자 대상 — 기능, 요구 사항, 가격, 개인정보 보호, 한계, 대안을 다룹니다.',
    readTime: '8분 소요',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLXHub 리뷰',
    targetKeywords: [
      'mlxhub 리뷰',
      'mlxhub ios 앱',
      'mlx 아이폰 llm 앱',
      '아이폰 오프라인 llm 실행',
      '아이폰 openai 호환 서버',
      '아이폰 아이패드 분산 추론',
      'mlx swift 앱',
      '아이패드 로컬 ai 앱',
      'mlx hub',
      'mlx iphone',
    ],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple silicon', 'A14', 'A17 Pro', 'M1'],
    leadAnswerBlock:
      '**MLXHub는 오픈 MLX 모델을 오프라인으로 실행하고, OpenAI·Ollama 호환 API로 Wi-Fi에 제공하며, 모델 하나를 내 기기 여러 대에 나눌 수도 있는 비공개 소스 무료 다운로드 iPhone·iPad 앱입니다. 이 리뷰는 2.4.1 버전을 다룹니다.**',
    quickAnswerTop: {
      ko: {
        question: '아이폰이나 아이패드에서 로컬 AI를 쓰려면 MLXHub를 설치할 가치가 있나요?',
        answer:
          '네, A14 또는 M1 이상 칩을 탑재하고 iOS 26을 쓰는 아이폰이나 아이패드가 있고, 오프라인 채팅을 원하며 필요하면 LAN 엔드포인트나 다중 기기 모델 분할도 쓰고 싶다면 그렇습니다. RAM은 어떤 모델이 들어가는지만 결정합니다. 오픈소스, 안드로이드, 또는 무료 LAN 서버가 필요하다면 건너뛰세요. 코드가 공개되어 있지 않고, 개발자에 따르면 서버와 메시는 유료 Plus 기능입니다. 각 목록에 따르면 Locally AI와 Private Mind는 더 단순한 온디바이스 대안입니다.',
        bullets: [
          '앱 내 구매가 있는 무료 다운로드: 한국 App Store(2026년 12월 22일 확인)에서 Plus는 월 ₩7,700, 연 ₩49,000, 평생 ₩229,000.',
          '개발자에 따르면 무료 이용 범위에서는 내려받은 모델 최대 두 개로 채팅이 제한 없고, 서버, 도구, 스킬, 메시는 Plus가 필요함.',
          'mlx-swift를 통해 오픈 텍스트 및 비전 모델을 기기에서 실행하며, 모델은 Hugging Face에서 받음.',
          '선택 사항인 LAN 서버는 OpenAI 방식 경로(/v1/chat/completions, /v1/embeddings, /v1/images/generations 등)와 Ollama 방식 경로를 제공하며, 앱이 열려 있는 동안에만 응답함.',
          '분산 추론으로 같은 네트워크에 페어링한 내 기기들에 모델 하나를 나눠 올림.',
          'A14, M1 이상 칩에서 iOS 또는 iPadOS 26.0 이상 필요; 어떤 모델이 들어가는지는 RAM이 결정함.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'MLXHub 받기', anchor: 'get-it' },
      { label: 'MLXHub 한눈에 보기', anchor: 'at-a-glance' },
      { label: 'MLXHub란 무엇인가', anchor: 'what-is-mlxhub' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '기능', anchor: 'features' },
      { label: 'LAN 서버와 분산 추론', anchor: 'lan-and-distributed' },
      { label: '기기 요구 사항', anchor: 'requirements' },
      { label: '가격 및 개인정보 보호', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '장단점: 이점과 한계', anchor: 'tradeoffs' },
      { label: 'MLXHub 대 대안 앱', anchor: 'vs-alternatives' },
      { label: 'MLXHub를 사용해야 하는 사람', anchor: 'who-should-use' },
      { label: 'MLXHub를 사용하지 말아야 하는 사람', anchor: 'who-should-not-use' },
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
            text: '이 페이지를 검토한 개발자 Juan Colilla가 만든 MLXHub는 Apple의 MLX 프레임워크로 오픈 모델을 오프라인에서 실행하고, 네트워크에 모델을 제공하며, 모델 하나를 여러 기기에 나눌 수도 있는 프리미엄 방식의 아이폰 및 아이패드 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '주머니 속에 들어 있는 모델 실행기라고 생각하면 됩니다. 모델을 내려받고 나면 인터넷 없이 채팅이 되고, 같은 기기가 집 안의 다른 앱을 위한 작은 비공개 AI 서버 역할도 할 수 있습니다.',
          },
        ],
        items: [
          '검토한 버전: 2.4.1, [App Store 목록](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)에 따르면 마지막 업데이트는 2026년 12월 22일, 최초 출시는 2026년 7월 14일.',
          '가격: 내려받기는 무료이며, MLXHub Plus는 한국 App Store(2026년 12월 22일)에서 월 ₩7,700, 연 ₩49,000, 평생 ₩229,000로 표시되어 있음. 개발자는 2026년 10월 19일에 무료 이용 범위에서 내려받은 모델 최대 두 개로 채팅이 제한 없다고 밝혔으므로, 앱 안의 결제 화면에서 확인할 것.',
          '플랫폼: iOS 및 iPadOS 26.0 이상, A14, M1 이상 칩; 개발자에 따르면 RAM은 어떤 모델이 들어가는지만 결정함.',
          '주요 기능: LAN 서버(OpenAI·Ollama 호환), 여러 기기에 모델 분할, 도구와 스킬, 이미지 생성, Hugging Face 미러. 공식 사이트에 따르면 서버와 메시는 Plus가 필요함.',
          '개발자 검토: 개발자가 코멘트와 정정 사항을 보내왔으며, 개발자의 말 섹션에 실려 있음.',
          '개방성: 비공개 소스; 공개 저장소를 찾지 못함.',
        ],
      },
      getItMlxhub: {
        id: 'get-it',
        title: 'MLXHub 받기',
        content: [
          '**MLXHub는 Apple App Store로 배포됩니다.** 앱 용량은 116 MB이며 앱 내 구매가 있는 무료 앱입니다.',
          '이 리뷰는 MLXHub를 다른 모바일 및 데스크톱 로컬 AI 도구와 함께 소개하는 PromptQuorum의 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)와 짝을 이루는 콘텐츠입니다.',
        ],
        columns: ['경로', '받는 방법'],
        rows: [
          {
            '경로': 'Apple App Store',
            '받는 방법': '[App Store의 MLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)',
          },
          {
            '경로': '공식 사이트',
            '받는 방법': '[mlxhub.app](https://mlxhub.app)',
          },
          {
            '경로': '개인정보 처리방침',
            '받는 방법': '[MLXHub 개인정보 처리방침](https://mlxhub.app/privacy)',
          },
        ],
        note: '공개 소스 저장소는 찾지 못했습니다. 안드로이드 빌드는 없으며, 목록은 Apple 플랫폼만 다룹니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'MLXHub 한눈에 보기',
        columns: ['항목', 'MLXHub'],
        rows: [
          { '항목': '플랫폼', 'MLXHub': 'iOS, iPadOS(26.0 이상)' },
          { '항목': '가격', 'MLXHub': '무료, 앱 내 구매' },
          { '항목': '라이선스', 'MLXHub': '비공개 소스' },
          { '항목': '오프라인 사용', 'MLXHub': '모델 내려받은 후 채팅은 오프라인 가능' },
          { '항목': '앱 내 모델 다운로드', 'MLXHub': '예, Hugging Face에서' },
          { '항목': '이미지 입력', 'MLXHub': '예, 비전-언어 모델' },
          { '항목': '로컬 API 서버', 'MLXHub': '예, LAN에서 OpenAI 호환' },
          { '항목': '음성 입력/출력', 'MLXHub': '예, 음성 모드와 음성 센터' },
          { '항목': '이미지 생성', 'MLXHub': '예, 512px 무료, Plus는 최대 1280px' },
          { '항목': 'Apple 온디바이스 모델', 'MLXHub': '예, Apple Intelligence 기기에서' },
        ],
        note: '항목은 로컬 LLM 소프트웨어 디렉터리에서 사용하는 모바일 채팅 비교 기준을 따릅니다. App Store 목록과 공식 사이트를 근거로 하며, 두 곳이 모든 기능을 다루지는 않습니다. 모델 내려받기, 웹 검색, LAN 서버, 메시에는 네트워크 연결이나 다른 기기가 필요합니다.',
      },
      whatIsMlxhub: {
        id: 'what-is-mlxhub',
        title: 'MLXHub란 무엇인가',
        content: [
          '**MLXHub는 무엇보다 온디바이스 모델 실행기이고, 채팅 클라이언트는 그다음입니다.** 목록의 소개 문구는 "private offline chat & tools"이며, "run supported larger models and serve chat and embeddings across your local network"라고 설명합니다(둘 다 영어 목록의 원문 인용). 공식 사이트는 Apple silicon용 Apple의 MLX 프레임워크인 mlx-swift 위에서 Swift로 네이티브하게 만들었다고 밝힙니다.',
          '개발자 Juan Colilla가 배포하며 저작권 표기는 "DreamFoundries EU"입니다. 스스로 macOS용 무료 다운로드라고 소개하며 다른 제작자를 밝히는 별개의 앱 [mlxhub.ai](https://mlxhub.ai/)와 혼동하지 마세요. 목록에는 가장 최근 업데이트로 2026년 12월 22일에 나온 2.4.1 버전이 표시되어 있습니다(최초 출시: 2026년 7월 14일).',
          '이 리뷰는 App Store 목록과 공식 사이트에만 근거합니다. 직접 테스트한 내용은 포함하지 않으므로 속도, 안정성, 답변 품질은 평가하지 않았습니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**설정은 App Store 설치 후 Hugging Face에서 모델을 내려받는 것입니다.** 목록은 첫 실행 과정을 문서화하지 않으므로, 아래 단계는 목록과 사이트에 명시된 내용을 따릅니다.',
        ],
        numberedItems: [
          {
            title: '기기와 운영체제 확인하기',
            whyItMatters: '목록에서 iOS 또는 iPadOS 26.0 이상을 요구하며, 개발자는 A14 또는 M1 이상 칩을 탑재한 기기면 모두 작동하며 어떤 모델이 들어가는지는 RAM이 결정한다고 밝힙니다.',
          },
          {
            title: 'MLXHub 설치하기',
            whyItMatters: '[App Store](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144)에서 받으세요. 앱 용량은 116 MB입니다.',
          },
          {
            title: '모델 내려받기',
            whyItMatters: '앱 내 Hugging Face 카탈로그에서 오픈 모델을 고르세요. 앱이 기기에 맞는지 알려 주지만, Hugging Face 메타데이터가 일관되지 않을 때도 있습니다.',
          },
          {
            title: '채팅하고, 필요하면 LAN 서버 켜기',
            whyItMatters: '모델을 내려받고 나면 연결 없이도 채팅이 됩니다. LAN 서버는 선택 사항이며, 같은 Wi-Fi의 다른 앱이 불러온 모델을 쓸 수 있게 해 줍니다.',
          },
        ],
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**MLXHub의 강점은 모델 실행기를 둘러싼 폭넓은 기능입니다.** 아래 내용은 모두 App Store 목록과 공식 사이트에서 가져온 것입니다.',
        ],
        items: [
          '**모델.** Hugging Face에서 오픈 텍스트 모델과 비전-언어 모델을 내려받으며, 목록에는 Qwen3.6 35B-A3B, Bonsai 2 27B, Gemma 모델이 명시되어 있습니다. 텍스트 전용 채팅은 메모리를 아끼기 위해 필요할 때만 비전 구성 요소를 불러옵니다.',
          '**메모리와 스킬.** 메모리 시스템이 대화 속 정보를 기억하고, 재사용 가능한 사용자 지정 스킬을 만들 수 있습니다.',
          '**네이티브 도구.** 미리 정의된 도구가 캘린더, 미리 알림, 건강, 사진, 음악 라이브러리 같은 Apple 프레임워크에 접근하며, 각 도구가 무엇을 할 수 있는지는 목록에 나와 있지 않습니다.',
          '**속도와 적합성.** KV 캐싱이 여러 턴의 채팅 속도를 높이고, RAM 스트레스 테스트가 모델을 불러오기 전에 기기의 메모리 여유를 측정합니다.',
          '**모델 전환과 미러.** 대화 도중 텍스트 모델과 비전 모델을 전환할 수 있고, Hugging Face가 차단된 환경에서는 커뮤니티 Hugging Face 미러를 쓸 수 있습니다.',
          '**대형 모델 스트리밍.** 목록은 Qwen3.6 35B-A3B 같은 더 큰 모델을 위한 NAND 전문가 스트리밍을 언급하지만 자세한 설명은 없습니다.',
          '**언어.** 인터페이스는 영어와 다른 11개 언어로 제공됩니다. App Store 목록에는 아랍어, 중국어(간체·번체), 프랑스어, 독일어, 그리스어, 힌디어, 일본어, 한국어, 러시아어, 스페인어, 터키어가 적혀 있어 한국어도 포함됩니다. 포르투갈어는 나와 있지 않습니다.',
          '**이미지와 음성.** 개발자는 2.3.0에서 추가된 Voice Mode와 Voice Center, 이미지 생성, Apple Neural Engine 지원을 설명합니다(개발자의 설명이며 이 리뷰에서는 테스트하지 않았습니다). 공식 사이트 FAQ에 따르면 이미지는 무료에서 512px까지, Plus에서는 최대 1280px까지입니다.',
          '**Apple 온디바이스 모델.** 목록에 따르면 Apple Intelligence 기기에서는 Apple의 온디바이스 모델도 사용할 수 있습니다.',
          '**웹 검색.** 선택 사항인 도구입니다. 개인정보 처리방침에 따르면 검색어 텍스트는 DuckDuckGo로 전송되며, 선택하면 360 Search로 전송됩니다.',
          '**선택형 벤치마크.** 공식 사이트에 따르면 벤치마크 결과는 Apple CloudKit에 저장되는 공개 순위에 반영될 수 있습니다. 결과를 게시하기 전에 개인정보 처리방침을 읽어 보세요.',
          '**2.4.1 신규(2026년 12월 22일).** App Store 릴리스 노트에는 더 많은 호환 모델(Gemma 4 추가 버전과 MiniCPM5 MoE 포함), 더 부드러운 스트리밍, 더 알아보기 쉬운 도구 카드, 다운로드 오류 수정, 그리고 가장 큰 모델 일부를 메모리에 다 들어가지 않는 기기에서도 실행하는 기능이 적혀 있습니다. 로컬 서버가 이제 도구 호출을 지원한다고도 밝힙니다. 모두 릴리스 노트의 설명이며 이 리뷰에서는 테스트하지 않았습니다.',
          '**2.4.0 신규(2026년 12월 7일).** App Store 버전 기록에는 기기에 들어가지 않는 모델을 외장 SSD에 보관하는 기능, 서버 API 키의 교체·편집, 기기 간에 추론을 나누는 원격 메시를 포함한 Tailscale 지원 개선, 여러 안정성 수정이 적혀 있습니다. 또 MLXHub가 중국 본토 App Store에서는 더 이상 제공되지 않으며 구매에 어떤 영향이 있는지는 앱에서 안내한다고 밝힙니다. 모두 릴리스 노트의 설명이며 이 리뷰에서는 테스트하지 않았습니다.',
        ],
      },
      lanAndDistributed: {
        id: 'lan-and-distributed',
        title: 'LAN 서버와 분산 추론',
        content: [
          '**LAN 서버는 기기를 작은 OpenAI·Ollama 호환 엔드포인트로 바꿔 줍니다.** 공식 사이트(2026년 12월 22일 확인)에 따르면 OpenAI 방식 경로(/v1/chat/completions, /v1/completions, /v1/embeddings, /v1/rerank, /v1/images/generations, /v1/models)와 Ollama 방식 경로(/api/chat, /api/generate, /api/embed, /api/tags)를 제공하고, 기본적으로 8080 포트에서 대기하며, Bonjour로 자신을 알리고, 같은 네트워크의 모든 브라우저에 웹 채팅 페이지를 제공합니다. 개인정보 처리방침에 따르면 앱에서 생성한 API 키로 서버를 선택적으로 보호할 수 있고, 로컬 네트워크의 연결에만 응답하며, 서버는 MLXHub가 포그라운드에서 열려 있는 동안에만 실행됩니다. 2.4.1 릴리스 노트에는 서버의 도구 호출 지원이 추가되었다고 나와 있습니다.',
          '**분산 추론은 사용자 소유의 여러 기기를 묶습니다.** 한 기기가 호스트가 되고 나머지가 참여해 각각 모델 레이어의 일부를 맡으므로, 한 기기로는 올릴 수 없는 모델도 불러올 수 있습니다. 사이트는 기기가 페어링되고 통신이 암호화되며 네트워크 밖으로 아무것도 나가지 않는다고 밝힙니다. Wi-Fi에서의 처리 속도는 공개되어 있지 않으므로, 모델이 들어가는 기기 한 대보다는 느릴 것으로 예상하세요.',
          '**LAN 서버와 메시 생성은 모두 유료 기능입니다.** 개발자는 고급 기능에는 Plus 구매가 필요하지만, 클라우드 어시스턴트가 중단되었을 때의 대용품이나 비행기 안에서처럼 결제 없이도 누구나 앱을 쓸 수 있다고 밝힙니다.',
        ],
      },
      requirements: {
        id: 'requirements',
        title: '기기 요구 사항',
        content: [
          '**MLXHub에는 iOS 또는 iPadOS 26.0 이상과 A14 또는 M1 이상 칩을 탑재한 기기가 필요합니다.** RAM은 실행할 수 있는 모델만 결정합니다. App Store 목록에는 같은 앱이 macOS 26.0(Apple M1 이상)과 visionOS 26.0에서도 제공된다고 표시되지만, 별도의 데스크톱 버전은 설명되어 있지 않습니다.',
          '모델 크기의 실질적인 한계는 여전히 RAM입니다. 공식 사이트 FAQ에 따르면 Apple은 아이폰에 아이패드보다 더 엄격한 앱 메모리 제한을 적용하므로, 더 큰 모델은 아이패드에서 들어가는 경우가 더 많습니다. 사이트는 기기에 맞지 않는 모델도 간혹 내려받아질 수 있다고 경고하며, iOS가 앱을 종료하기 전에 앱이 모델 로드를 막으려 하지만 보장되지는 않는다고 밝힙니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '가격 및 개인정보 보호',
        content: [
          '**MLXHub는 내려받기가 무료이며, MLXHub Plus는 한국 App Store에서 월 ₩7,700, 연 ₩49,000, 평생 구매 ₩229,000로 표시되어 있습니다(2026년 12월 22일 확인).** 공식 사이트 FAQ에 따르면 Plus는 LAN 서버, 여러 기기에 걸친 모델 호스팅, 스킬, 데이터를 바꾸는 도구, 더 큰 이미지(최대 1280px, 512px는 무료)를 추가합니다. 개발자는 2026년 10월 19일에 내려받은 모델 두 개 초과, 테마와 아이콘, 앞으로의 모든 기능도 언급했고 무료 이용 범위에서는 내려받은 모델 최대 두 개로 채팅이 제한 없다고 밝혔습니다. 현재 사이트에는 이 내용이 반복되어 있지 않으므로, 어느 하나에 의존하기 전에 앱 안의 결제 화면을 확인하세요. 모델은 Hugging Face에서 무료로 내려받으며 토큰당 요금은 없습니다.',
          'LAN 서버는 ₩34,500에 단독으로도 구매할 수 있습니다. 개발자는 2026년 10월 19일에 이 금액이 평생 구매에 반영된다고 밝혔고, 목록에는 ₩229,000과 별도로 ₩194,000의 두 번째 평생 가격도 표시됩니다. 가격은 한국 App Store 기준이며 다른 국가의 스토어는 금액이 다르며 가격은 바뀔 수 있습니다.',
          '**개인정보: 2026년 11월 9일 날짜의 개발자 정책(버전 2.3.1) 기준.** 추론은 기기에서 실행되며 MLXHub 계정은 필요 없습니다. 가명 처리된 분석·진단 데이터는 기본적으로 ‘익명’ 수준으로 켜져 있고, 설정에서 끔·익명·확장 중에서 고를 수 있으며 ‘끔’은 분석 데이터 전송을 중단합니다(구매 처리는 계속 RevenueCat과 통신합니다). 지속적인 임의 식별자가 사용되며 이는 RevenueCat을 통한 구매 권한에도 쓰이고, 분석 서비스 PostHog(EU)는 IP 주소로 대략적인 위치를 추정합니다. 정책은 대화 내용, 프롬프트, 답변, 메모리, 도구의 입력과 결과가 분석에 포함되지 않으며 광고 식별자도 사용하지 않는다고 밝힙니다. 선택 기능은 다른 서비스와 통신합니다. 다운로드에는 Hugging Face와 ModelScope, 웹 검색에는 DuckDuckGo 또는 360 Search, Apple 서비스, 그리고 구매 이력이 없을 때만 표시되는 배너를 위한 Kickstart Exchange가 언급됩니다.',
          '앱은 비공개 소스이고 이 리뷰에서는 네트워크 트래픽을 검사하지 않았으므로, 개인정보 보호에 관한 내용은 개발자 본인의 설명입니다. LAN 서버를 켜면 그 위의 데이터는 Wi-Fi 네트워크만큼만 비공개입니다.',
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'DreamFoundries의 Juan Colilla는 MLXHub 개발자로, 이 페이지를 검토한 뒤 자신이 이 앱을 만든 이유를 다음과 같이 전했습니다. 가독성을 위해 가볍게 다듬었으며, PromptQuorum의 독립적인 편집 평가가 아니라 개발자 본인의 말로 소개합니다.',
          '"저는 기술 애호가이며, AI가 우리에게 가져다주는 것을 정말 좋아합니다. 저는 오픈 웨이트 AI를 지지합니다. 요즘 이 기술은 차별화 요소이기 때문에 사람들에게서 빼앗을 수도, 빼앗아서도 안 된다고 생각합니다.',
          '저는 Apple 기기도 아주 좋아합니다. 2018년부터 iOS 엔지니어로 일해 왔습니다. 아이폰과 아이패드에 로컬 추론을 가져온 앱들이 이미 있었지만, 이 기기들에는 훨씬 더 많은 가능성이 있다는 것을 알고 있었습니다. 모델 카탈로그가 고정된 앱은 새 모델을 쓰려면 업데이트를 기다려야 하고, SuperGemma 4 Obliterated 같은 커스텀 모델은 아예 불가능합니다. Hugging Face에 자유롭게 접근할 수 있게 한 다른 앱들은 GGUF만 사용해서 Apple의 MLX 개발 성과를 활용하지 못했습니다.',
          '그래서 MLXHub를 만들었습니다. Apple 기기에서 MLX 모델을 실행하는 최고의 앱이 되어, 하드웨어를 온전히 활용하고, 호환되는 모든 모델(유럽의 SwissAI Apertus 1.5, 아랍에미리트의 IFM K2-Horizon, SuperGemma 4 uncensored)을 쓸 수 있게 하고, NAND 스트리밍을 통한 Qwen3.6 35B-A3B처럼 들어갈 거라고는 생각지 못한 모델까지 실행하게 하는 것이 제 바람입니다.',
          'MLXHub는 저에게 자유를 상징하며, 개발할 때 늘 마음에 두는 철학이 바로 그것입니다. 그래서 대부분의 사용자는 앱을 전부 무료로 쓸 수 있습니다. 존재하는 제한은 서버나 무언가를 변경하는 도구처럼 고급 사용자를 위한 소수의 기능뿐이며, 개발에 들어간 시간과 자원, 노력을 뒷받침하기 위한 것입니다.',
          '최신 업데이트인 2.3.0에는 시스템을 시각적으로 나타내는 엔티티와 음성 센터가 들어 있어, 아이패드가 질문에 답하면서 집 안의 AI 서버 역할을 할 수 있습니다. Apple Home과 비슷하지만 좀 더 기술 지향적인 것입니다. 음성 모드, 이미지 생성, Apple Neural Engine 지원, 벤치마크 도구도 무료로 도입했습니다. MLXHub가 모두를 위한 믿을 수 있는 어시스턴트가 되기를 바랍니다. 오프라인에서 작동하고, 빠르고, 아름다우며, 모든 iOS 기기가 로컬 AI 모델과 어떻게 작동해야 하는지를 보여 주는 기준이 되기를 바랍니다."',
        ],
        note: '— Juan Colilla, 개발자(DreamFoundries), 의견 수신일 2026년 10월 19일(버전 2.3.0)',
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점과 한계',
        columns: ['이점', '실제 사용에서의 의미', '한계 / 유의 사항'],
        rows: [
          {
            '이점': '오프라인 MLX 추론',
            '실제 사용에서의 의미': 'Apple 자체 프레임워크로 연결 없이 오픈 모델과 대화할 수 있습니다.',
            '한계 / 유의 사항': 'iOS 26과 A14 또는 M1 이상 칩이 필요하며, RAM이 모델 크기를 제한합니다.',
          },
          {
            '이점': 'LAN 서버',
            '실제 사용에서의 의미': 'Wi-Fi의 다른 앱과 브라우저가 불러온 모델을 쓸 수 있습니다.',
            '한계 / 유의 사항': '사이트 기준 Plus. 앱이 열려 있는 동안만 동작',
          },
          {
            '이점': '다중 기기 분할',
            '실제 사용에서의 의미': '내 기기 중 어느 하나로도 담을 수 없는 모델을 불러올 수 있습니다.',
            '한계 / 유의 사항': '유료(Plus)이며, Wi-Fi에서의 속도는 문서화되어 있지 않고, 기기가 여러 대 필요합니다.',
          },
          {
            '이점': '도구, 메모리, 스킬',
            '실제 사용에서의 의미': '채팅에서 캘린더, 미리 알림, 건강 앱에 접근할 수 있습니다.',
            '한계 / 유의 사항': '무언가를 변경하는 도구는 Plus이며, 목록에는 도구별 설명이 없습니다.',
          },
          {
            '이점': '무료로 시작',
            '실제 사용에서의 의미': '개발자에 따르면 무료 채팅은 제한이 없으며, 토큰당 요금도 없습니다.',
            '한계 / 유의 사항': '무료는 모델 2개(개발자). Plus 평생 최대 ₩229,000',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'MLXHub 대 대안 앱',
        columns: ['앱', '플랫폼', '가격 및 라이선스', '모델 소스', '핵심 차이점'],
        rows: [
          {
            '앱': 'MLXHub',
            '플랫폼': 'iOS, iPadOS',
            '가격 및 라이선스': '프리미엄, 비공개 소스',
            '모델 소스': 'Hugging Face(MLX)',
            '핵심 차이점': 'LAN 서버와 다중 기기 모델 분할; 오픈소스 아님',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iOS, Mac',
            '가격 및 라이선스': '무료 다운로드, 비공개 소스',
            '모델 소스': '앱 내 모델 카탈로그',
            '핵심 차이점': '목록상 더 단순. LM Link는 미리보기(ifun.de)',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, 안드로이드',
            '가격 및 라이선스': '무료, MIT',
            '모델 소스': 'Hugging Face 다운로드',
            '핵심 차이점': '오픈소스이며 안드로이드에서도 쓸 수 있음; LAN 서버는 표시되어 있지 않음',
          },
          {
            '앱': '[Oscilla](/ko/power-local-llm/oscilla-review)',
            '플랫폼': 'iOS',
            '가격 및 라이선스': '무료, 비공개 소스',
            '모델 소스': '앱 내 모델 40개 이상',
            '핵심 차이점': '더 큰 고정 카탈로그; 런타임은 명시되어 있지 않음',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, 안드로이드',
            '가격 및 라이선스': '무료, MIT',
            '모델 소스': 'GGUF 모델',
            '핵심 차이점': '오픈소스, llama.cpp 기반, 크로스 플랫폼',
          },
        ],
        note: '타사 앱의 플랫폼, 가격, 기능 세부 사항은 자주 변경됩니다. 결정하기 전에 각 앱 자체의 목록에서 현재 세부 정보를 확인하세요. ifun.de(2026년 6월)는 LM Link를 내 컴퓨터의 모델에 접속하는 미리보기 기능으로 설명합니다. 현재 상태는 Locally AI 목록에서 확인하세요. 「더 단순함」이라는 비교는 각 앱의 목록을 따릅니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'MLXHub를 사용해야 하는 사람',
        items: [
          '**기기가 담을 수 있는 가장 큰 모델을 원하는 아이패드 및 최신 아이폰 사용자.** MLX, 스트리밍, 기기 묶기는 모두 그 한계를 겨냥한 기능입니다.',
          '**주머니 속 AI 서버를 원하는 실험가.** OpenAI 호환 LAN 엔드포인트로 스크립트와 네트워크의 다른 앱이 기기를 쓸 수 있습니다.',
          '**Apple 기기를 여러 대 가진 사용자.** 다중 기기 분할은 대부분의 대안 앱이 표시하지 않는 기능입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'MLXHub를 사용하지 말아야 하는 사람',
        items: [
          '**오픈소스가 필요한 사용자.** 코드가 공개되어 있지 않습니다. [Private Mind](/ko/power-local-llm/private-mind-review)와 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 오픈소스입니다.',
          '**안드로이드 사용자.** Apple 플랫폼만 표시되어 있으며, PocketPal AI와 Private Mind는 모두 안드로이드에서 실행됩니다.',
          '**iOS 26 미만이거나 A14, M1보다 오래된 칩을 탑재한 기기.** 목록과 개발자가 그 기준을 정해 두었습니다.',
          '**LAN 서버나 메시를 무료로 쓰고 싶은 사용자.** 공식 사이트에 따르면 서버와 여러 기기에 걸친 모델 호스팅은 Plus가 필요합니다. 개발자는 2026년 10월 19일에 무료 이용 범위가 내려받은 모델 두 개로 제한된다고 밝혔으며, 현재 한도는 앱 안의 결제 화면에서 확인할 수 있습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MLXHub는 무료인가요?',
            a: '앱 내 구매가 있는 무료 다운로드입니다. 한국 App Store(2026년 12월 22일 확인)에서 MLXHub Plus는 월 ₩7,700, 연 ₩49,000, 평생 ₩229,000입니다. 개발자는 2026년 10월 19일에 무료 이용 범위에서 내려받은 모델 최대 두 개로 채팅이 제한 없다고 밝혔습니다.',
          },
          {
            q: 'MLXHub Plus는 무엇을 열어 주나요?',
            a: '공식 사이트에 따르면 LAN 서버, 여러 기기에 걸친 모델 호스팅, 스킬, 데이터를 바꾸는 도구, 더 큰 이미지(최대 1280px)입니다. 개발자는 2026년 10월 19일에 내려받은 모델 두 개 초과, 테마와 아이콘, 앞으로의 기능을 추가로 언급했습니다. LAN 서버는 ₩34,500에 단독으로도 판매됩니다.',
          },
          {
            q: 'MLXHub는 어떤 기기에서 실행되나요?',
            a: 'A14 또는 M1 이상 칩을 탑재하고 iOS 또는 iPadOS 26.0 이상을 쓰는 모든 아이폰과 아이패드입니다. RAM은 최소 기준을 정하지 않으며, 어떤 모델이 들어가는지를 결정합니다.',
          },
          {
            q: 'MLXHub는 누가 만드나요?',
            a: 'Juan Colilla이며 저작권 표기는 "DreamFoundries EU"입니다. mlxhub.ai 앱은 별개의 제품이며, 해당 사이트는 이를 macOS 앱으로 소개합니다.',
          },
          {
            q: 'MLXHub는 내 채팅을 어딘가로 보내나요?',
            a: '사이트는 추론이 기기에서 실행된다고 밝힙니다. 개인정보 처리방침(2026년 11월 9일)에 따르면 가명 처리된 분석·진단 데이터는 기본적으로 켜져 있으며 설정에서 끌 수 있고, 대화 내용은 결코 포함되지 않는다고 합니다. 웹 검색을 쓰면 검색어 텍스트가 DuckDuckGo 또는 360 Search로 전송됩니다.',
          },
          {
            q: 'MLXHub는 안드로이드에서 작동하나요?',
            a: '아니요. 목록은 아이폰, 아이패드, 그리고 스토어 표시에 따른 Apple M1 Mac과 Apple Vision Pro 호환성만 다룹니다.',
          },
          {
            q: '어떤 모델을 실행할 수 있나요?',
            a: 'Hugging Face의 오픈 MLX 형식 텍스트 및 비전 모델입니다. 목록에는 Qwen3.6 35B-A3B, Bonsai 2 27B, Gemma 모델이 명시되어 있습니다.',
          },
          {
            q: 'MLXHub로 아이폰에서 MLX 모델을 실행할 수 있나요?',
            a: '네, iOS 또는 iPadOS 26.0 이상에 A14, M1 이상 칩이 있는 아이폰이나 아이패드에서 가능하며, 어떤 모델이 들어가는지는 RAM이 결정합니다. 개발자는 Qwen3.6 35B-A3B(약 20GB)가 전문가 스트리밍으로 12GB 아이폰 17 Pro Max에서 실행된다고 밝혔는데, 개발자의 설명이며 이 리뷰에서는 테스트하지 않았습니다. 제3자 데이터로, dev.to의 테스트(아이폰 17 Pro 한 대, iOS 26.4.2, 콜드 실행 세 번의 중앙값, 128토큰 채팅)는 MLX Swift 런타임에서 Qwen 3.5 2B가 초당 61.2토큰, Gemma 4 E2B가 47.5토큰이었습니다. 이는 런타임을 측정한 것이며 MLXHub 자체를 측정한 것은 아닙니다.',
          },
          {
            q: 'MLXHub 서버는 백그라운드에서도 계속 실행되나요?',
            a: '공식 사이트에 따르면 MLXHub가 포그라운드에서 열려 있는 동안에만 실행되므로, 다른 앱은 이 앱이 열려 있을 때만 접속할 수 있습니다. 로컬 네트워크의 연결에만 응답하며, 개인정보 처리방침에 따르면 앱에서 생성한 API 키로 선택적으로 보호할 수 있습니다.',
          },
          {
            q: 'MLXHub가 Apple의 온디바이스 모델을 쓸 수 있나요?',
            a: 'App Store 목록에 따르면 Apple Intelligence 기기에서는 Apple의 온디바이스 모델도 사용할 수 있습니다. 해당 기기는 Apple의 공식 목록에서 확인하세요. 이 리뷰에서는 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          'MLXHub는 최신 아이패드나 아이폰이 있고, 오프라인 MLX 채팅과 함께 기기를 로컬 엔드포인트로 쓰거나 여러 기기를 묶어 더 큰 모델을 올리는 선택지를 원하는 사람에게 문서상으로는 잘 맞습니다.',
          '유의할 점은 투명성과 성숙도입니다. 비공개 소스이고, 목록에는 Plus의 세부 내용이 없으며(공식 사이트와 개발자는 설명합니다), 여러 기기 분할의 속도는 공개되어 있지 않고, 분석이 기본적으로 켜져 있으며(설정에서 끌 수 있습니다), 미국 목록에는 2026년 12월 22일 기준 평점 16개(평균 4.3)만 있어 표본이 작습니다. 2.3.0의 추가 기능은 개발자의 설명이고 2.4.1의 변경점은 릴리스 노트의 내용이며, 둘 다 이 리뷰에서는 테스트하지 않았습니다.',
          '오픈소스를 원한다면 [Private Mind](/ko/power-local-llm/private-mind-review)부터 시작하세요. LAN 서버나 다중 기기 분할을 원한다면 MLXHub의 무료 이용 범위부터 먼저 써 보세요. 개발자에 따르면 둘 다 유료 Plus 기능입니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 MLXHub: Local AI & LLM Server](https://apps.apple.com/us/app/mlxhub-local-ai-llm-server/id6766485144) — 버전 2.4.1, 출시일, 릴리스 노트, 가격, 크기, 평점, 개발자(2026년 12월 22일 확인).',
          '[MLXHub 공식 사이트](https://mlxhub.app) — 기능 설명, LAN 서버 경로, Plus 세부 내용, FAQ(2026년 12월 22일 확인).',
          '[MLXHub 개인정보 처리방침](https://mlxhub.app/privacy) — 분석, 식별자, 제3자, 웹 검색. 2026년 11월 9일 날짜(버전 2.3.1).',
          '개발자 Juan Colilla(DreamFoundries)의 코멘트와 정정 사항, 2026년 10월 19일 수신 — Plus 기능, 기기 요구 사항, 2.3.0 가격, 개발자의 말 본문.',
          '[한국 App Store의 MLXHub](https://apps.apple.com/kr/app/id6766485144) — 원화 가격(2026년 12월 22일 확인).',
          '[dev.to: iPhone runtime comparison (MLX Swift, llama.cpp, LiteRT-LM, Core ML)](https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42) — 제3자가 단일 기기에서 측정한 런타임 벤치마크(영어).',
          '[ifun.de: LM Link in Locally AI](https://www.ifun.de/lm-studio-mit-iphone-app-lokale-ki-modelle-jetzt-auch-unterwegs-nutzen-281073/) — Locally AI의 LM Link를 다룬 독일어 기사, 2026년 6월 5일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — 아이폰, 아이패드, Mac용 프리미엄 온디바이스 앱.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — 아이폰과 안드로이드용 오픈소스 오프라인 채팅 앱.',
          '[Oscilla 리뷰](/ko/power-local-llm/oscilla-review) — 온디바이스 모델의 고정 카탈로그를 갖춘 iOS 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 안드로이드용 오픈소스 온디바이스 채팅.',
          '[mlx-serve 리뷰](/ko/power-local-llm/mlx-serve-review) — Apple silicon Mac용 네이티브 추론 서버.',
          '[완전한 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 플랫폼 전반의 로컬 LLM 도구에 대한 더 광범위한 디렉터리.',
          '[아이폰에서 쓰는 로컬 AI 가이드](/ko/power-local-llm/local-ai-on-iphone-guide) — 아이폰에서 무엇이 가능하고 어떤 앱이 지원하는지.',
        ],
      },
    },
  },
}
