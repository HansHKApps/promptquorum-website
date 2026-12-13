// Arbiter Local AI Chat Review: Private Offline AI for iPhone
// Slug: arbiter-local-ai-chat-review
// Companion to: loci-ai-review-offline-local-ai, best-local-llm-apps-iphone-2026

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-en.webp',
    title: 'Arbiter Local AI Chat Review: Private Offline AI for iPhone',
    seoTitle: 'Arbiter AI Review: Private Offline iPhone Chat',
    intro:
      'Arbiter, developed by Jordan Stone, is a privacy-first AI assistant for iPhone built around a single premise, per the developer: your conversations never leave your device. You can download and run lightweight open-source models (Gemma, Llama, DeepSeek, Qwen, Mistral) directly on your iPhone, or connect to more powerful models running on your own PC or Mac through tools like LM Studio, Ollama, or the separate "Arbiter for Mac" companion. According to the developer, there is no account and no data collection, and the app is designed so conversations, and any documents you upload for summarization, stay on the device you are using. The practical question for anyone comparing on-device chat apps is whether Arbiter delivers enough capability on iPhone-class hardware to be a genuine daily driver, or whether it is best used as the private front end to bigger models running elsewhere. Two qualifications apply in the current version, 0.3.0, released on 16 November 2026: Arbiter also runs on iPad and Mac, and optional web search, which is off by default, sends the search query to a server the developer runs.',
    metaDescription:
      'Arbiter review: is this privacy-first offline AI chat app worth it on iPhone? On-device models, document summaries, connecting to LM Studio/Ollama, hardware needs, and pricing.',
    twitterDescription:
      'Arbiter Local AI Chat review: run open models on iPhone, iPad or Mac, import GGUF and MLX files, or connect to LM Studio, Ollama or Arbiter for Mac. No account; web search is optional.',
    audience:
      'iPhone users deciding whether to use Arbiter for private, offline AI chat and document summarization — covers on-device model support, hardware requirements, connecting to desktop inference tools, and how it compares with other mobile local-AI apps.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliatePage: true,
    affiliateLinks: [
      { label: 'Get Arbiter on the App Store →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai review',
      'arbiter local ai chat',
      'arbiter ios app',
      'arbiter offline ai iphone',
      'arbiter vs private llm',
      'arbiter local llm iphone',
      'arbiter privacy ai app',
      'run local ai on iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiter is most compelling if you want a free, no-account chat app that keeps conversations and uploaded documents on your own devices, with the option to reach larger models on your own computer.** It runs on iPhone, iPad and Mac; for smooth on-device performance on iPhone the developer recommends an iPhone 13 Pro or later, or at least 6GB of RAM. The catalog covers 44 models according to the developer, including Gemma, Qwen, Llama, DeepSeek, Mistral, Granite and Phi, and version 0.3.0 adds Hugging Face search plus GGUF and MLX import. It can also connect over your local network to LM Studio, Ollama or Arbiter for Mac. The in-app purchases are optional tips. If you need Android or Windows, look at another app.',
    quickAnswerTop: {
      en: {
        question: 'Should I use Arbiter for private, offline AI on iPhone?',
        answer:
          'Use Arbiter if you want a free, no-account app for on-device AI chat and document summaries on iPhone, iPad or Mac, with the option to connect to bigger models on your own computer. Skip it if you need Android or Windows support, access to your home computer from outside your network, or the reasoning quality of the largest cloud models.',
        bullets: [
          'Free; no subscription. The in-app purchases are optional tips from $1.99 to $19.99 in the US App Store.',
          'No account. Chats and uploaded documents stay on your devices per the developer; optional web search sends the query to the developer\'s search server.',
          'Catalog of 44 models per the developer, plus Hugging Face search and GGUF or MLX import; connects to LM Studio, Ollama or Arbiter for Mac.',
          'Recommended iPhone hardware: iPhone 13 Pro or later, or at least 6GB of RAM; the App Store listing requires iOS 18.4 or later.',
          'Runs on iPhone, iPad and Mac. There is no Android or Windows version.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Arbiter Is', anchor: 'what-is-arbiter' },
      { label: 'How Local AI Works in Arbiter', anchor: 'how-local-ai-works' },
      { label: 'Features', anchor: 'features' },
      { label: 'Hardware Requirements and Pricing', anchor: 'hardware-and-pricing' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Arbiter vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Arbiter', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Arbiter', anchor: 'who-should-not-use' },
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
        items: [
          'Arbiter is a free iPhone app for on-device AI chat, developed by Jordan Stone, positioned as privacy-first: no accounts, no servers, no data collection. This is the developer\'s statement; optional web search is the exception.',
          'It runs open models locally, including Gemma, Llama, DeepSeek, Qwen and Mistral, and since version 0.3.0 you can import your own GGUF files and MLX folders.',
          'You can also connect to more powerful models running on your own PC or Mac through LM Studio, Ollama, or the separate "Arbiter for Mac" companion, instead of a third-party cloud API.',
          'You can upload documents to get summaries and key insights, processed on the device.',
          'Recommended hardware: iPhone 13 Pro or later, or any device with at least 6GB of RAM, for smooth performance.',
          'Pricing: free, no subscription; the in-app purchases are optional tips. Category: Productivity.',
          'Platforms: iPhone, iPad and Mac. No Android or Windows version.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'What Arbiter Is',
        content: [
          'Arbiter is a privacy-first offline AI assistant developed by Jordan Stone and listed on the App Store as "Arbiter - Local AI Chat", with a vendor site at [askarbiter.ai](https://www.askarbiter.ai/). The app is free, sits in the Productivity category, and its current version is 0.3.0, released on 16 November 2026. It runs on iPhone, iPad and Mac.',
          'The core design choice is that Arbiter does not require an account and does not rely on Arbiter\'s own servers to process your conversations: it either runs a model directly on your iPhone, or connects to a model running on hardware you control (your own PC or Mac). The developer\'s stated position is that conversations never leave the device — either your phone, or the desktop machine you connect it to. The exception is optional web search: when you switch it on, the query goes to search.askarbiter.ai, which the developer operates.',
          'Model support centers on lightweight open-source families: Gemma, Llama, DeepSeek, Qwen, and Mistral. These are the same model families used across most local-LLM apps and tools, which means the practical ceiling on quality is set by how large a model your iPhone (or connected desktop) can run, not by a proprietary Arbiter-only model. The developer lists 44 models, 24 in GGUF and 20 in MLX format, including vision and reasoning models.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter is a free iPhone app that runs open-source language models on-device or connects to more powerful models on your own PC or Mac, without an account. Optional web search uses a server run by the developer.',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiter lets you chat with AI on your iPhone the way you would with a cloud chatbot, except the conversation stays on your phone (or on a computer you own) instead of being sent to a company\'s servers.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'How Local AI Works in Arbiter',
        content: [
          'Arbiter offers two paths to AI chat, both designed to keep data off third-party servers:',
        ],
        items: [
          '**On-device models** — download a lightweight open-source model (Gemma, Llama, DeepSeek, Qwen, or Mistral) directly into the app and run inference on your iPhone. No internet connection is needed once a model is downloaded, and no third-party server sees your conversation. This applies with web search switched off.',
          '**Connect to a more powerful desktop model** — if on-device model quality is not enough for a task, Arbiter can connect to models running on your own PC or Mac through tools like LM Studio or Ollama, or through the separate "Arbiter for Mac" companion app. Inference happens on the desktop machine you control; the phone acts as the interface. This avoids the trade-off of either being limited to what a phone can run, or sending your prompts to a cloud API.',
          '**Document summaries** — you can upload documents on your device and have Arbiter generate summaries and pull out key insights, without uploading the file to a cloud service first.',
          '**Setting up a desktop connection** — put phone and computer on the same network. In LM Studio, enable "Serve on Local Network" in the server settings. Ollama listens only on the computer itself by default, so set the OLLAMA_HOST variable to 0.0.0.0. Then enter the computer\'s host and port in Arbiter. Opening either server to the network lets other devices on it reach it, so do this only on a network you trust and turn on authentication where available.',
          '**Arbiter for Mac as a server** — install an MLX model on the Mac, open Serve Model and start the server (default port 8080). The developer\'s documentation says the server has no built-in authentication, so use it only on a network you trust.',
        ],
        note: 'The App Store listing requires iOS 18.4 or later on iPhone and macOS 15 or later on Mac. Download sizes vary by model; check the size in the app before downloading.',
      },
      features: {
        id: 'features',
        title: 'Features',
        items: [
          '**Local model chat.** Download and run Gemma, Llama, DeepSeek, Qwen, or Mistral directly on your iPhone for fully offline chat once the model is downloaded.',
          '**Desktop connection for bigger models.** Connect to LM Studio or Ollama running on your own PC or Mac, or to the "Arbiter for Mac" companion, to reach more capable models than an iPhone can run on its own — while keeping inference on hardware you control.',
          '**Document summaries.** Upload a document on your device and get a summary and key insights back, processed on-device rather than through a cloud upload.',
          '**No accounts.** There is no sign-up, login, or account system — you open the app and start using it.',
          '**No data collection, per developer claims.** The developer states that conversations never leave the device, and that Arbiter does not run its own servers to process or store your chats. The app sends no usage analytics to the developer, per the privacy policy.',
          '**Your own models.** Search Hugging Face inside the app, or import supported GGUF files and MLX folders already on the device.',
          '**Images.** Ask vision models about photos, and create images on the device with Stable Diffusion.',
          '**More file types.** PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, code and text files can be attached.',
          '**Tools and extras.** Connect to MCP servers, turn on web search per message, use Apple\'s Foundation Model on supported devices, ask by Siri Shortcuts, and benchmark models on your own hardware.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'Hardware Requirements and Pricing',
        columns: ['Item', 'What Arbiter states', 'What it means in practice'],
        rows: [
          {
            'Item': 'Minimum recommended hardware',
            'What Arbiter states': 'iPhone 13 Pro or later, or any device with at least 6GB of RAM, for smooth performance.',
            'What it means in practice': 'Older or lower-RAM iPhones may run into memory problems or crashes, according to the App Store listing. In that case, use smaller models or the desktop-connection path.',
          },
          {
            'Item': 'Platform',
            'What Arbiter states': 'iPhone and iPad (iOS 18.4 or later) and Mac (macOS 15 or later), per the App Store listing.',
            'What it means in practice': 'There is no Android or Windows version. On a Mac, Arbiter can run models itself and can also serve them to your iPhone over the local network.',
          },
          {
            'Item': 'Pricing',
            'What Arbiter states': 'Free. In-app purchases are optional tips of $1.99, $4.99, $9.99 and $19.99 (US App Store). Category: Productivity.',
            'What it means in practice': 'You can use the app without paying, and there is no subscription. Prices differ by country store.',
          },
          {
            'Item': 'Storage for on-device models',
            'What Arbiter states': 'Not specified by the developer in detail.',
            'What it means in practice': 'Open-source models in the Gemma, Llama, DeepSeek, Qwen, and Mistral families typically range from roughly 1–5GB per model depending on parameter count and quantization. Budget iPhone storage accordingly if you plan to keep more than one model downloaded at a time.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Privacy by design',
            'What it means in real use': 'No account and no usage analytics; chats and files are stored on your device or go to the desktop you connect to, per the developer.',
            'Limitation / caveat': 'This review relies on the developer\'s claims rather than an independent audit. Optional web search sends your query to the developer\'s server, so leave it off for sensitive topics.',
          },
          {
            'Benefit': 'Works fully offline once a model is downloaded',
            'What it means in real use': 'On-device chat with Gemma, Llama, DeepSeek, Qwen, or Mistral does not require an internet connection after setup.',
            'Limitation / caveat': 'Initial app install and model download require internet. Connecting to LM Studio, Ollama, or Arbiter for Mac requires a network connection between your phone and the desktop machine.',
          },
          {
            'Benefit': 'No recurring cost required',
            'What it means in real use': 'Free download with no subscription; the in-app purchases are optional tips.',
            'Limitation / caveat': 'On-device inference uses your iPhone\'s battery and processing power; large models may run slowly on older or lower-RAM devices.',
          },
          {
            'Benefit': 'Bigger-model access without a cloud API',
            'What it means in real use': 'Connecting to LM Studio, Ollama, or Arbiter for Mac lets you use larger, more capable models than an iPhone can run on its own, while keeping inference on hardware you own.',
            'Limitation / caveat': 'Requires a PC or Mac with sufficient RAM/GPU and LM Studio, Ollama, or Arbiter for Mac already set up — this is not a zero-setup path for users without a compatible desktop.',
          },
          {
            'Benefit': 'Document summaries on-device',
            'What it means in real use': 'Get summaries and key insights from files without uploading them to a cloud service.',
            'Limitation / caveat': 'Summary quality depends on the model you choose and on how much text fits its context window.',
          },
          {
            'Benefit': 'Large model choice',
            'What it means in real use': 'A built-in catalog of 44 models per the developer, plus Hugging Face search and GGUF or MLX import.',
            'Limitation / caveat': 'Not every model fits in a phone\'s memory; very large files can fail to load.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter vs. Alternatives',
        columns: ['App', 'Best for', 'Setup level', 'Platform focus', 'Key limitation'],
        rows: [
          {
            'App': 'Arbiter',
            'Best for': 'Apple users who want on-device chat plus an option to reach bigger models on their own PC or Mac',
            'Setup level': 'Minimal for on-device chat; more setup to connect to LM Studio/Ollama/Arbiter for Mac',
            'Platform focus': 'iPhone, iPad and Mac',
            'Key limitation': 'No Android or Windows app; connecting to a computer works over the local network',
          },
          {
            'App': '[Loci](/power-local-llm/loci-ai-review-offline-local-ai)',
            'Best for': 'Low-friction cross-platform private chat',
            'Setup level': 'Minimal (download, chat)',
            'Platform focus': 'iPhone/iPad/Android/Mac/Windows (5 platforms)',
            'Key limitation': 'Curated ~10-model library; GGUF import not documented',
          },
          {
            'App': 'Private LLM',
            'Best for': 'Apple-only users wanting advanced model selection',
            'Setup level': 'Low-to-medium (one-time purchase, model downloads)',
            'Platform focus': 'iPhone/iPad/Mac (Apple only)',
            'Key limitation': 'Apple-only; requires learning quantization formats',
          },
          {
            'App': 'PocketPal AI',
            'Best for': 'Users wanting full GGUF import and model control',
            'Setup level': 'Medium (free, but requires sourcing model files)',
            'Platform focus': 'iPhone, iPad and Android',
            'Key limitation': 'Requires comfort with GGUF files and manual model selection',
          },
          {
            'App': '[Locally AI](/power-local-llm/locally-ai-review)',
            'Best for': 'LM Studio users who want to reach their computer from anywhere',
            'Setup level': 'Low (free app, plus LM Link set up in LM Studio)',
            'Platform focus': 'iPhone, iPad and Mac',
            'Key limitation': 'Remote use is built around LM Studio; no Android or Windows app',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Arbiter',
        items: [
          '**iPhone user who wants private chat without an account.** No sign-up step — open the app and start chatting with an on-device model.',
          '**User who occasionally needs a bigger model.** Connecting to LM Studio, Ollama, or Arbiter for Mac lets you tap a more powerful model on your own desktop when an on-device model is not enough, without sending prompts to a third-party cloud API.',
          '**Someone who wants document summaries without a cloud upload.** Upload a file on-device and get a summary and key insights back.',
          '**Budget-conscious user.** Free with optional in-app purchases — no forced subscription to try the app.',
          '**User with an iPhone 13 Pro or newer (or 6GB+ RAM device).** This is the hardware range the developer recommends for smooth on-device performance.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Arbiter',
        items: [
          '**Android or Windows users.** Arbiter runs on Apple devices only.',
          '**User expecting frontier cloud-level reasoning purely on-device.** On-device models in the Gemma, Llama, DeepSeek, Qwen, and Mistral families running on an iPhone face the same parameter-count ceiling as any other phone-based local-AI app; for the largest models you still need to connect to a desktop machine or use a cloud service.',
          '**User with an older iPhone below the recommended hardware tier.** Devices older than iPhone 13 Pro, or with less than 6GB of RAM, may see slower on-device performance.',
          '**User who wants to reach a home computer from anywhere.** Arbiter\'s desktop connection is described for the local network. LM Studio\'s own [Locally app with LM Link](https://lmstudio.ai/blog/locally-lm-link) is built for remote access.',
          '**User handling highly sensitive information who needs an independently audited privacy claim.** Arbiter\'s no-accounts, no-servers, no-data-collection positioning is the developer\'s stated design; review the current privacy policy on the App Store listing before relying on it for confidential work.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is Arbiter - Local AI Chat?',
            a: 'Arbiter is a privacy-first offline AI assistant for iPhone, developed by Jordan Stone. You can download and run lightweight open-source models (Gemma, Llama, DeepSeek, Qwen, Mistral) locally on your iPhone, or connect to more powerful models running on your own PC or Mac through LM Studio, Ollama, or the "Arbiter for Mac" companion.',
          },
          {
            q: 'Is Arbiter really private?',
            a: 'The developer says there are no accounts and no data collection, and that conversations stay on your device or the desktop you connect to. Optional web search is the exception to local processing: the query is sent to the developer\'s search server. This review relies on the developer\'s statements, not on an independent audit.',
          },
          {
            q: 'Does Arbiter work without an internet connection?',
            a: 'Yes, for on-device chat: once a model (Gemma, Llama, DeepSeek, Qwen, or Mistral) is downloaded to your iPhone, chat works without an internet connection. Downloading the app and the initial model requires internet, and connecting to LM Studio, Ollama, or Arbiter for Mac requires a network connection between your phone and the desktop machine.',
          },
          {
            q: 'What iPhone do I need to run Arbiter smoothly?',
            a: 'The developer recommends an iPhone 13 Pro or later, or a device with at least 6GB of RAM. The App Store listing requires iOS 18.4 or later and warns that older devices may have memory issues or crashes.',
          },
          {
            q: 'Which AI models does Arbiter support?',
            a: 'The developer lists 44 models, including Gemma, Qwen, Llama, DeepSeek, Mistral, Granite and Phi. Version 0.3.0 also adds Hugging Face search and import of your own GGUF files and MLX folders. Apple\'s Foundation Model is available on supported devices.',
          },
          {
            q: 'How does connecting to LM Studio or Ollama work?',
            a: 'Run LM Studio or Ollama on your computer, allow access from the local network (the "Serve on Local Network" option in LM Studio, or the OLLAMA_HOST variable for Ollama), and enter the computer\'s host and port in Arbiter. The model runs on the computer and the phone is the chat screen. Both devices need to be on the same network.',
          },
          {
            q: 'Does Arbiter cost money?',
            a: 'Arbiter is free to download and has no subscription. The in-app purchases are optional tips: $1.99, $4.99, $9.99 and $19.99 in the US App Store.',
          },
          {
            q: 'Can Arbiter summarize documents?',
            a: 'Yes. You can attach PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, code and text files and ask for a summary or key points. They are processed by the model you chat with, on the device or on your connected desktop.',
          },
          {
            q: 'Is there an Android or Windows version of Arbiter?',
            a: 'No. Arbiter runs on iPhone, iPad and Mac. The developer offers no Android or Windows version.',
          },
          {
            q: 'How does Arbiter compare to Loci or Private LLM?',
            a: 'Loci covers iPhone, iPad, Android, Mac and Windows with a curated model library. Private LLM is Apple-only, lists 140+ models and is a one-time purchase. Arbiter is Apple-only, free, imports GGUF and MLX files, and connects to LM Studio, Ollama or Arbiter for Mac on your network.',
          },
          {
            q: 'Does Arbiter\'s web search send data off the device?',
            a: 'Yes, when you turn it on. Web search is off by default and is switched on per message; the developer\'s documentation says only the search query, not the whole conversation, is sent to search.askarbiter.ai.',
          },
          {
            q: 'Are there user reviews of Arbiter?',
            a: 'The US App Store listing shows an average of 4.7 out of 5 from 18 ratings. That is a small sample, so treat it as an early signal. PromptQuorum has not tested the app.',
          },
          {
            q: 'Can I use Arbiter with my computer when I am away from home?',
            a: 'The developer describes the desktop connection for the local network only. For access from outside, LM Studio offers LM Link through its Locally app, which LM Studio describes as end-to-end encrypted.',
          },
          {
            q: 'Do data protection rules still matter when I use Arbiter?',
            a: 'Yes. Local processing reduces transfers to third parties, but it does not by itself make a use compliant with the GDPR, CCPA or other laws. Check the privacy policy, note that web search and model downloads use the network, and get legal advice for business use.',
          },
          {
            q: 'Is Arbiter suitable for business use?',
            a: 'It can suit simple internal tasks where data should stay on company devices. Before rollout, IT should check the privacy policy, the unauthenticated Mac server and internal rules; this review is based on the developer\'s public statements and is not a security audit.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Arbiter is worth installing if you use Apple devices and want free, no-account AI chat and document summaries that run locally, with a way to reach bigger models on your own computer through LM Studio, Ollama or Arbiter for Mac. Version 0.3.0 removes an earlier gap: you can now import your own GGUF and MLX models. The limits are clear: no Android or Windows version, a desktop connection meant for your local network, and a Mac server without built-in authentication. Privacy rests on the developer\'s statements, and optional web search does leave the device. If you need Android or Windows, look at Loci; for Apple users who want deep quantization control, Private LLM is the alternative to compare.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Arbiter - Local AI Chat on the App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — official listing, category, pricing, developer information.',
          '[Arbiter official site (askarbiter.ai)](https://www.askarbiter.ai/) — product overview and features.',
          '[Loci on the App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — for comparison, a cross-platform on-device AI app.',
          '[Private LLM official site](https://privatellm.app/en) — for comparison, an Apple-only local-LLM app with a larger model library.',
          '[Arbiter privacy policy](https://www.askarbiter.ai/privacy/) — data handling and web search.',
          '[Arbiter documentation](https://www.askarbiter.ai/documentation) — Mac server, local network connection and model catalog.',
          '[LM Studio: serve on local network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — desktop setup.',
          '[Ollama FAQ](https://docs.ollama.com/faq) — network binding with OLLAMA_HOST.',
          '[LM Studio: Locally and LM Link](https://lmstudio.ai/blog/locally-lm-link) — remote access alternative.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Loci AI Review: Private Offline AI on iPhone, Android, iPad and Mac](/power-local-llm/loci-ai-review-offline-local-ai) — a cross-platform on-device AI app to compare against Arbiter.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the iPhone app roundup, including PocketPal AI, Private LLM, and Apple Intelligence.',
          '[Best Mobile LLM Models in 2026: Phi-4 Mini vs Gemma 4 vs SmolLM](/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — model-layer companion covering the same model families Arbiter supports.',
          '[Run a Local LLM on Your Tablet: iPad and Android (2026)](/power-local-llm/run-ai-on-tablet-ipad-android) — device-focused guide for on-device and remote inference on tablets.',
          '[Local LLM Software Directory 2026](/directory) — comprehensive app and tool directory for all platforms.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Arbiter Local AI Chat Review (2026): Private Offline AI for iPhone',
      'description': 'Arbiter review: is this privacy-first offline AI chat app worth it on iPhone? On-device models, document summaries, connecting to LM Studio/Ollama, hardware needs, and pricing.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'en',
      'url': 'https://www.promptquorum.com/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter is a free iPhone app for private, on-device AI chat, developed by Jordan Stone. It runs open-source models (Gemma, Llama, DeepSeek, Qwen, Mistral) locally, or connects to bigger models on your own PC or Mac via LM Studio, Ollama, or Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'iPhone users deciding whether to use Arbiter for private, offline AI chat and document summarization' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'On-device AI' },
        { '@type': 'Thing', 'name': 'Local LLM apps' },
        { '@type': 'Thing', 'name': 'Mobile privacy' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-de.webp',
    title: 'Arbiter-Local-AI-Chat-Rezension: Private KI offline auf dem iPhone',
    seoTitle: 'Arbiter-AI-Rezension: Private Offline-KI fürs iPhone',
    intro:
      'Arbiter, entwickelt von Jordan Stone, ist ein auf Privatsphäre ausgerichteter KI-Assistent fürs iPhone, der nach Angaben des Entwicklers auf einem einzigen Grundsatz beruht: Ihre Unterhaltungen verlassen niemals Ihr Gerät. Sie können leichtgewichtige Open-Source-Modelle (Gemma, Llama, DeepSeek, Qwen, Mistral) direkt auf Ihr iPhone herunterladen und dort ausführen, oder sich mit leistungsstärkeren Modellen verbinden, die auf Ihrem eigenen PC oder Mac laufen – über Tools wie LM Studio, Ollama oder die separate Begleit-App „Arbiter for Mac". Laut Entwickler gibt es kein Konto und keine Datenerfassung, und die App ist so konzipiert, dass Unterhaltungen sowie hochgeladene Dokumente zur Zusammenfassung auf dem jeweils genutzten Gerät verbleiben. Die praktische Frage für alle, die On-Device-Chat-Apps vergleichen, lautet, ob Arbiter auf iPhone-Hardware genug Leistungsfähigkeit bietet, um ein echter täglicher Begleiter zu sein, oder ob es sich am besten als private Bedienoberfläche für größere Modelle eignet, die anderswo laufen. Für die aktuelle Version 0.3.0 vom 16. November 2026 gelten zwei Ergänzungen: Arbiter läuft auch auf iPad und Mac, und die optionale, standardmäßig ausgeschaltete Websuche sendet die Suchanfrage an einen Server des Entwicklers.',
    metaDescription:
      'Arbiter-Rezension: Lohnt sich diese auf Privatsphäre ausgerichtete Offline-KI-Chat-App fürs iPhone? On-Device-Modelle, Dokumentenzusammenfassungen, Verbindung zu LM Studio/Ollama, Hardware-Anforderungen und Preise.',
    twitterDescription:
      'Arbiter im Test-Überblick: offene Modelle auf iPhone, iPad oder Mac ausführen, GGUF und MLX importieren oder mit LM Studio, Ollama oder Arbiter for Mac verbinden. Ohne Konto; Websuche optional.',
    audience:
      'iPhone-Nutzer, die entscheiden möchten, ob Arbiter für private, offline nutzbaren KI-Chat und Dokumentenzusammenfassungen geeignet ist – mit Fokus auf On-Device-Modellunterstützung, Hardware-Anforderungen, Verbindung zu Desktop-Inferenz-Tools und Vergleich mit anderen mobilen Local-AI-Apps.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'Arbiter im App Store herunterladen →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai test',
      'arbiter local ai chat',
      'arbiter ios app',
      'arbiter offline ki iphone',
      'arbiter vs private llm',
      'arbiter lokales llm iphone',
      'arbiter privatsphäre ki app',
      'lokale ki auf dem iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiter überzeugt vor allem, wenn Sie eine kostenlose Chat-App ohne Konto suchen, die Unterhaltungen und Dokumente auf Ihren eigenen Geräten belässt und bei Bedarf größere Modelle auf Ihrem Computer nutzt.** Die App läuft auf iPhone, iPad und Mac; für flüssigen Betrieb auf dem iPhone empfiehlt der Entwickler ein iPhone 13 Pro oder neuer bzw. mindestens 6 GB RAM. Laut Entwickler umfasst der Katalog 44 Modelle, darunter Gemma, Llama, DeepSeek, Qwen, Mistral, Phi und Granite; Version 0.3.0 ergänzt die Suche auf Hugging Face sowie den Import von GGUF und MLX. Im lokalen Netzwerk verbindet sie sich außerdem mit LM Studio, Ollama oder Arbiter for Mac. Die In-App-Käufe sind freiwillige Trinkgelder. Wer Android oder Windows braucht, sollte eine andere App wählen.',
    quickAnswerTop: {
      de: {
        question: 'Sollte ich Arbiter für private, offline nutzbare KI auf dem iPhone verwenden?',
        answer:
          'Nutzen Sie Arbiter, wenn Sie eine kostenlose App ohne Konto für lokale KI-Chats und Dokumentenzusammenfassungen auf iPhone, iPad oder Mac suchen, mit der Option auf größere Modelle auf Ihrem Computer. Verzichten Sie darauf, wenn Sie Android oder Windows, den Zugriff auf Ihren Heimrechner von unterwegs oder die Reasoning-Qualität der größten Cloud-Modelle brauchen.',
        bullets: [
          'Kostenlos, ohne Abonnement. Die In-App-Käufe sind freiwillige Trinkgelder von 1,99 bis 19,99 US-Dollar (US-App-Store).',
          'Kein Konto. Laut Entwickler bleiben Chats und Dokumente auf Ihren Geräten; die optionale Websuche sendet die Anfrage an den Suchserver des Entwicklers.',
          'Laut Entwickler 44 Modelle im Katalog, dazu Hugging-Face-Suche und GGUF-/MLX-Import; Verbindung zu LM Studio, Ollama oder Arbiter for Mac.',
          'Empfohlene iPhone-Hardware: iPhone 13 Pro oder neuer bzw. mindestens 6 GB RAM; der App Store verlangt iOS 18.4 oder neuer.',
          'Läuft auf iPhone, iPad und Mac. Keine Android- oder Windows-Version.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was Arbiter ist', anchor: 'what-is-arbiter' },
      { label: 'Wie lokale KI in Arbiter funktioniert', anchor: 'how-local-ai-works' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Hardware-Anforderungen und Preise', anchor: 'hardware-and-pricing' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Arbiter im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen sich Arbiter eignet', anchor: 'who-should-use' },
      { label: 'Für wen sich Arbiter nicht eignet', anchor: 'who-should-not-use' },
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
        items: [
          'Arbiter ist eine kostenlose iPhone-App für On-Device-KI-Chat, entwickelt von Jordan Stone, positioniert als privatsphärefreundlich: keine Konten, keine Server, keine Datenerfassung. Das ist die Angabe des Entwicklers; die optionale Websuche bildet die Ausnahme.',
          'Die App führt offene Modelle lokal aus, etwa Gemma, Llama, DeepSeek, Qwen und Mistral; seit Version 0.3.0 lassen sich eigene GGUF-Dateien und MLX-Ordner importieren.',
          'Sie können sich außerdem mit leistungsstärkeren Modellen auf Ihrem eigenen PC oder Mac verbinden – über LM Studio, Ollama oder die separate Begleit-App „Arbiter for Mac" – statt über eine Cloud-API eines Drittanbieters.',
          'Sie können Dokumente hochladen, um Zusammenfassungen und zentrale Erkenntnisse zu erhalten, die auf dem Gerät verarbeitet werden.',
          'Empfohlene Hardware: iPhone 13 Pro oder neuer, oder jedes Gerät mit mindestens 6 GB RAM, für einen flüssigen Betrieb.',
          'Preis: kostenlos, ohne Abonnement; In-App-Käufe sind freiwillige Trinkgelder. Kategorie: Produktivität.',
          'Plattformen: iPhone, iPad und Mac. Keine Android- oder Windows-Version.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Was Arbiter ist',
        content: [
          'Arbiter ist ein auf Privatsphäre ausgerichteter Offline-KI-Assistent, entwickelt von Jordan Stone und im App Store als „Arbiter - Local AI Chat“ gelistet; die Anbieter-Website ist [askarbiter.ai](https://www.askarbiter.ai/). Die App ist kostenlos, steht in der Kategorie Produktivität und liegt aktuell in Version 0.3.0 vom 16. November 2026 vor. Sie läuft auf iPhone, iPad und Mac.',
          'Die zentrale Design-Entscheidung besteht darin, dass Arbiter kein Konto voraussetzt und nicht auf eigene Server zurückgreift, um Ihre Unterhaltungen zu verarbeiten: Die App führt entweder ein Modell direkt auf Ihrem iPhone aus, oder sie verbindet sich mit einem Modell, das auf Hardware läuft, die Sie selbst kontrollieren (Ihrem eigenen PC oder Mac). Die vom Entwickler angegebene Position lautet, dass Unterhaltungen niemals das Gerät verlassen – weder Ihr Telefon noch den Desktop-Rechner, mit dem Sie sich verbinden. Ausnahme ist die optionale Websuche: Ist sie eingeschaltet, geht die Anfrage an search.askarbiter.ai, das der Entwickler selbst betreibt.',
          'Die Modellunterstützung konzentriert sich auf leichtgewichtige Open-Source-Familien: Gemma, Llama, DeepSeek, Qwen und Mistral. Dies sind dieselben Modellfamilien, die in den meisten Local-LLM-Apps und -Tools zum Einsatz kommen, was bedeutet, dass die praktische Qualitätsobergrenze davon abhängt, wie groß ein Modell ist, das Ihr iPhone (oder der verbundene Desktop-Rechner) ausführen kann – nicht von einem proprietären, ausschließlich für Arbiter bestimmten Modell. Der Entwickler führt 44 Modelle auf, 24 im GGUF- und 20 im MLX-Format, darunter Vision- und Reasoning-Modelle.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter ist eine kostenlose iPhone-App, die Open-Source-Sprachmodelle auf dem Gerät ausführt oder sich mit leistungsstärkeren Modellen auf Ihrem eigenen PC oder Mac verbindet, ohne Konto. Die optionale Websuche nutzt einen Server des Entwicklers.',
          },
          {
            type: 'plain-terms',
            text:
              'Mit Arbiter chatten Sie auf Ihrem iPhone mit KI, so wie mit einem Cloud-Chatbot – nur dass die Unterhaltung auf Ihrem Telefon (oder einem Computer, den Sie selbst besitzen) verbleibt, statt an die Server eines Unternehmens gesendet zu werden.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Wie lokale KI in Arbiter funktioniert',
        content: [
          'Arbiter bietet zwei Wege zum KI-Chat, die beide darauf ausgelegt sind, Daten von Servern Dritter fernzuhalten:',
        ],
        items: [
          '**On-Device-Modelle** — Laden Sie ein leichtgewichtiges Open-Source-Modell (Gemma, Llama, DeepSeek, Qwen oder Mistral) direkt in die App und führen Sie die Inferenz auf Ihrem iPhone aus. Sobald ein Modell heruntergeladen ist, ist keine Internetverbindung mehr nötig, und kein Server eines Drittanbieters sieht Ihre Unterhaltung. Das gilt bei ausgeschalteter Websuche.',
          '**Verbindung zu einem leistungsstärkeren Desktop-Modell** — Reicht die Qualität eines On-Device-Modells für eine Aufgabe nicht aus, kann sich Arbiter über Tools wie LM Studio oder Ollama, oder über die separate Begleit-App „Arbiter for Mac", mit Modellen verbinden, die auf Ihrem eigenen PC oder Mac laufen. Die Inferenz findet auf dem von Ihnen kontrollierten Desktop-Rechner statt; das Telefon dient als Bedienoberfläche. So entfällt der Kompromiss, entweder auf das beschränkt zu sein, was ein Telefon leisten kann, oder Ihre Prompts an eine Cloud-API zu senden.',
          '**Dokumentenzusammenfassungen** — Sie können Dokumente auf Ihrem Gerät hochladen und sich von Arbiter Zusammenfassungen sowie zentrale Erkenntnisse erstellen lassen, ohne die Datei zuvor an einen Cloud-Dienst zu übermitteln.',
          '**Desktop-Verbindung einrichten** — Telefon und Computer müssen im selben Netzwerk sein. In LM Studio aktivieren Sie in den Servereinstellungen „Serve on Local Network“. Ollama lauscht standardmäßig nur auf dem Computer selbst; setzen Sie daher die Variable OLLAMA_HOST auf 0.0.0.0. Danach tragen Sie Host und Port des Computers in Arbiter ein. Wer einen dieser Server für das Netzwerk öffnet, macht ihn für andere Geräte darin erreichbar; tun Sie das nur in einem vertrauenswürdigen Netzwerk und aktivieren Sie, wo möglich, die Authentifizierung.',
          '**Arbiter for Mac als Server** — Installieren Sie ein MLX-Modell auf dem Mac, öffnen Sie Serve Model und starten Sie den Server (Standardport 8080). Laut Dokumentation des Entwicklers hat der Server keine eingebaute Authentifizierung; nutzen Sie ihn nur in einem vertrauenswürdigen Netzwerk.',
        ],
        note: 'Der App-Store-Eintrag verlangt iOS 18.4 oder neuer auf dem iPhone und macOS 15 oder neuer auf dem Mac. Die Downloadgröße hängt vom Modell ab; prüfen Sie sie vor dem Laden in der App.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        items: [
          '**Lokaler Modell-Chat.** Laden Sie Gemma, Llama, DeepSeek, Qwen oder Mistral herunter und führen Sie sie direkt auf Ihrem iPhone aus, für vollständig offline nutzbaren Chat, sobald das Modell heruntergeladen ist.',
          '**Desktop-Verbindung für größere Modelle.** Verbinden Sie sich mit LM Studio oder Ollama auf Ihrem eigenen PC oder Mac, oder mit der Begleit-App „Arbiter for Mac", um leistungsfähigere Modelle zu erreichen, als ein iPhone allein ausführen kann – während die Inferenz auf Hardware bleibt, die Sie kontrollieren.',
          '**Dokumentenzusammenfassungen.** Laden Sie ein Dokument auf Ihrem Gerät hoch und erhalten Sie eine Zusammenfassung sowie zentrale Erkenntnisse zurück, verarbeitet auf dem Gerät statt über einen Cloud-Upload.',
          '**Keine Konten.** Es gibt keine Registrierung, keinen Login und kein Kontosystem – Sie öffnen die App und können sofort loslegen.',
          '**Keine Datenerfassung, laut Angaben des Entwicklers.** Der Entwickler gibt an, dass Unterhaltungen niemals das Gerät verlassen und dass Arbiter keine eigenen Server betreibt, um Ihre Chats zu verarbeiten oder zu speichern. Laut Datenschutzerklärung sendet die App keine Nutzungsanalysen an den Entwickler.',
          '**Eigene Modelle.** Hugging Face in der App durchsuchen oder unterstützte GGUF-Dateien und MLX-Ordner vom Gerät importieren.',
          '**Bilder.** Vision-Modelle zu Fotos befragen und mit Stable Diffusion Bilder auf dem Gerät erzeugen.',
          '**Mehr Dateiformate.** PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, Code- und Textdateien lassen sich anhängen.',
          '**Werkzeuge und Extras.** MCP-Server verbinden, Websuche je Nachricht einschalten, das Apple Foundation Model auf unterstützten Geräten nutzen, per Siri-Kurzbefehl fragen und Modelle auf eigener Hardware benchmarken.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'Hardware-Anforderungen und Preise',
        columns: ['Punkt', 'Was Arbiter angibt', 'Was das in der Praxis bedeutet'],
        rows: [
          {
            'Punkt': 'Empfohlene Mindest-Hardware',
            'Was Arbiter angibt': 'iPhone 13 Pro oder neuer, oder jedes Gerät mit mindestens 6 GB RAM, für einen flüssigen Betrieb.',
            'Was das in der Praxis bedeutet': 'Auf älteren iPhones oder Geräten mit wenig RAM kann es laut App-Store-Eintrag zu Speicherproblemen oder Abstürzen kommen. Dann helfen kleinere Modelle oder die Desktop-Verbindung.',
          },
          {
            'Punkt': 'Plattform',
            'Was Arbiter angibt': 'iPhone und iPad (iOS 18.4 oder neuer) sowie Mac (macOS 15 oder neuer), laut App-Store-Eintrag.',
            'Was das in der Praxis bedeutet': 'Keine Android- oder Windows-Version. Auf dem Mac führt Arbiter Modelle selbst aus und kann sie im lokalen Netzwerk an Ihr iPhone ausliefern.',
          },
          {
            'Punkt': 'Preise',
            'Was Arbiter angibt': 'Kostenlos. In-App-Käufe sind freiwillige Trinkgelder von 1,99, 4,99, 9,99 und 19,99 US-Dollar (US-App-Store). Kategorie: Produktivität.',
            'Was das in der Praxis bedeutet': 'Die App ist ohne Zahlung nutzbar, ein Abonnement gibt es nicht. Die Preise unterscheiden sich je nach Länder-Store.',
          },
          {
            'Punkt': 'Speicherplatz für On-Device-Modelle',
            'Was Arbiter angibt': 'Vom Entwickler nicht im Detail angegeben.',
            'Was das in der Praxis bedeutet': 'Open-Source-Modelle der Familien Gemma, Llama, DeepSeek, Qwen und Mistral liegen je nach Parameteranzahl und Quantisierung typischerweise bei etwa 1–5 GB pro Modell. Planen Sie den iPhone-Speicherplatz entsprechend ein, wenn Sie mehr als ein Modell gleichzeitig heruntergeladen halten möchten.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Vorbehalt'],
        rows: [
          {
            'Vorteil': 'Privatsphäre by Design',
            'Was das in der Praxis bedeutet': 'Kein Konto und keine Nutzungsanalysen; Chats und Dateien bleiben laut Entwickler auf Ihrem Gerät oder gehen an den verbundenen Desktop.',
            'Einschränkung / Vorbehalt': 'Diese Rezension stützt sich auf Angaben des Entwicklers, nicht auf eine unabhängige Prüfung. Die optionale Websuche sendet Ihre Anfrage an den Server des Entwicklers; lassen Sie sie bei sensiblen Themen aus.',
          },
          {
            'Vorteil': 'Funktioniert vollständig offline, sobald ein Modell heruntergeladen ist',
            'Was das in der Praxis bedeutet': 'On-Device-Chat mit Gemma, Llama, DeepSeek, Qwen oder Mistral benötigt nach der Einrichtung keine Internetverbindung.',
            'Einschränkung / Vorbehalt': 'Die anfängliche App-Installation und der Modell-Download erfordern eine Internetverbindung. Die Verbindung zu LM Studio, Ollama oder Arbiter for Mac benötigt eine Netzwerkverbindung zwischen Ihrem Telefon und dem Desktop-Rechner.',
          },
          {
            'Vorteil': 'Keine laufenden Kosten erforderlich',
            'Was das in der Praxis bedeutet': 'Kostenloser Download ohne Abonnement; die In-App-Käufe sind freiwillige Trinkgelder.',
            'Einschränkung / Vorbehalt': 'On-Device-Inferenz beansprucht Akku und Rechenleistung Ihres iPhones; größere Modelle können auf älteren oder RAM-schwächeren Geräten langsamer laufen.',
          },
          {
            'Vorteil': 'Zugriff auf größere Modelle ohne Cloud-API',
            'Was das in der Praxis bedeutet': 'Die Verbindung zu LM Studio, Ollama oder Arbiter for Mac ermöglicht die Nutzung größerer, leistungsfähigerer Modelle, als ein iPhone allein ausführen kann, während die Inferenz auf Hardware bleibt, die Ihnen gehört.',
            'Einschränkung / Vorbehalt': 'Erfordert einen PC oder Mac mit ausreichend RAM/GPU sowie bereits eingerichtetem LM Studio, Ollama oder Arbiter for Mac – dies ist kein Weg ohne jeglichen Einrichtungsaufwand für Nutzer ohne kompatiblen Desktop-Rechner.',
          },
          {
            'Vorteil': 'Dokumentenzusammenfassungen auf dem Gerät',
            'Was das in der Praxis bedeutet': 'Erhalten Sie Zusammenfassungen und zentrale Erkenntnisse aus Dateien, ohne diese an einen Cloud-Dienst hochzuladen.',
            'Einschränkung / Vorbehalt': 'Die Qualität der Zusammenfassung hängt vom gewählten Modell und davon ab, wie viel Text in sein Kontextfenster passt.',
          },
          {
            'Vorteil': 'Große Modellauswahl',
            'Was das in der Praxis bedeutet': 'Laut Entwickler ein Katalog mit 44 Modellen, dazu Hugging-Face-Suche und GGUF-/MLX-Import.',
            'Einschränkung / Vorbehalt': 'Nicht jedes Modell passt in den Arbeitsspeicher eines Telefons; sehr große Dateien laden möglicherweise nicht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter im Vergleich zu Alternativen',
        columns: ['App', 'Am besten für', 'Setup-Aufwand', 'Plattformfokus', 'Wichtigste Einschränkung'],
        rows: [
          {
            'App': 'Arbiter',
            'Am besten für': 'Apple-Nutzer, die lokalen Chat plus die Option auf größere Modelle über den eigenen PC oder Mac möchten',
            'Setup-Aufwand': 'Minimal für On-Device-Chat; mehr Aufwand für die Verbindung zu LM Studio/Ollama/Arbiter for Mac',
            'Plattformfokus': 'iPhone, iPad und Mac',
            'Wichtigste Einschränkung': 'Keine Android- oder Windows-App; die Computerverbindung läuft über das lokale Netzwerk',
          },
          {
            'App': '[Loci](/de/power-local-llm/loci-ai-review-offline-local-ai)',
            'Am besten für': 'Reibungsarmer, plattformübergreifender privater Chat',
            'Setup-Aufwand': 'Minimal (herunterladen, chatten)',
            'Plattformfokus': 'iPhone/iPad/Android/Mac/Windows (5 Plattformen)',
            'Wichtigste Einschränkung': 'Kuratierte Bibliothek mit ~10 Modellen; GGUF-Import nicht dokumentiert',
          },
          {
            'App': 'Private LLM',
            'Am besten für': 'Nur-Apple-Nutzer, die eine erweiterte Modellauswahl möchten',
            'Setup-Aufwand': 'Niedrig bis mittel (Einmalkauf, Modell-Downloads)',
            'Plattformfokus': 'iPhone/iPad/Mac (nur Apple)',
            'Wichtigste Einschränkung': 'Nur Apple; erfordert das Erlernen von Quantisierungsformaten',
          },
          {
            'App': 'PocketPal AI',
            'Am besten für': 'Nutzer, die vollen GGUF-Import und Modellkontrolle möchten',
            'Setup-Aufwand': 'Mittel (kostenlos, erfordert aber das Beschaffen von Modelldateien)',
            'Plattformfokus': 'iPhone, iPad und Android',
            'Wichtigste Einschränkung': 'Erfordert Vertrautheit mit GGUF-Dateien und manueller Modellauswahl',
          },
          {
            'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
            'Am besten für': 'LM-Studio-Nutzer, die ihren Computer von überall erreichen wollen',
            'Setup-Aufwand': 'Niedrig (kostenlose App, dazu LM Link in LM Studio einrichten)',
            'Plattformfokus': 'iPhone, iPad und Mac',
            'Wichtigste Einschränkung': 'Fernzugriff ist auf LM Studio ausgelegt; keine Android- oder Windows-App',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Arbiter eignet',
        items: [
          '**iPhone-Nutzer, die privaten Chat ohne Konto möchten.** Kein Anmeldeschritt – Sie öffnen die App und chatten sofort mit einem On-Device-Modell.',
          '**Nutzer, die gelegentlich ein größeres Modell benötigen.** Die Verbindung zu LM Studio, Ollama oder Arbiter for Mac ermöglicht den Zugriff auf ein leistungsstärkeres Modell auf Ihrem eigenen Desktop-Rechner, wenn ein On-Device-Modell nicht ausreicht – ohne Prompts an eine Cloud-API eines Drittanbieters zu senden.',
          '**Wer Dokumentenzusammenfassungen ohne Cloud-Upload möchte.** Laden Sie eine Datei auf dem Gerät hoch und erhalten Sie eine Zusammenfassung sowie zentrale Erkenntnisse zurück.',
          '**Budgetbewusste Nutzer.** Kostenlos mit optionalen In-App-Käufen – kein erzwungenes Abonnement, um die App auszuprobieren.',
          '**Nutzer mit einem iPhone 13 Pro oder neuer (oder einem Gerät mit 6 GB+ RAM).** Dies ist die Hardware-Spanne, die der Entwickler für einen flüssigen On-Device-Betrieb empfiehlt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen sich Arbiter nicht eignet',
        items: [
          '**Android- oder Windows-Nutzer.** Arbiter läuft nur auf Apple-Geräten.',
          '**Wer rein On-Device Reasoning auf Cloud-Spitzenniveau erwartet.** On-Device-Modelle der Familien Gemma, Llama, DeepSeek, Qwen und Mistral stoßen auf einem iPhone an dieselbe durch die Parameteranzahl bedingte Obergrenze wie in jeder anderen telefonbasierten Local-AI-App; für die größten Modelle müssen Sie sich weiterhin mit einem Desktop-Rechner verbinden oder einen Cloud-Dienst nutzen.',
          '**Nutzer mit einem älteren iPhone unterhalb der empfohlenen Hardware-Stufe.** Geräte, die älter sind als das iPhone 13 Pro oder weniger als 6 GB RAM haben, könnten eine langsamere On-Device-Leistung erleben.',
          '**Wer den Heimrechner von überall erreichen will.** Die Desktop-Verbindung von Arbiter ist für das lokale Netzwerk beschrieben. Die [Locally-App mit LM Link](https://lmstudio.ai/blog/locally-lm-link) von LM Studio ist für den Fernzugriff gebaut.',
          '**Nutzer, die hochsensible Informationen verarbeiten und eine unabhängig geprüfte Datenschutzzusage benötigen.** Die Positionierung von Arbiter ohne Konten, ohne Server und ohne Datenerfassung beruht auf der vom Entwickler angegebenen Konzeption; prüfen Sie die aktuelle Datenschutzerklärung im App-Store-Eintrag, bevor Sie sich für vertrauliche Arbeit darauf verlassen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist Arbiter - Local AI Chat?',
            a: 'Arbiter ist ein auf Privatsphäre ausgerichteter Offline-KI-Assistent fürs iPhone, entwickelt von Jordan Stone. Sie können leichtgewichtige Open-Source-Modelle (Gemma, Llama, DeepSeek, Qwen, Mistral) lokal auf Ihrem iPhone herunterladen und ausführen, oder sich mit leistungsstärkeren Modellen auf Ihrem eigenen PC oder Mac verbinden – über LM Studio, Ollama oder die Begleit-App „Arbiter for Mac".',
          },
          {
            q: 'Ist Arbiter wirklich privat?',
            a: 'Laut Entwickler gibt es keine Konten und keine Datenerfassung, und Unterhaltungen bleiben auf Ihrem Gerät oder dem verbundenen Desktop. Die optionale Websuche bildet eine Ausnahme von der lokalen Verarbeitung: Die Anfrage geht an den Suchserver des Entwicklers. Diese Rezension stützt sich auf Angaben des Entwicklers, nicht auf eine unabhängige Prüfung.',
          },
          {
            q: 'Funktioniert Arbiter ohne Internetverbindung?',
            a: 'Ja, für On-Device-Chat: Sobald ein Modell (Gemma, Llama, DeepSeek, Qwen oder Mistral) auf Ihr iPhone heruntergeladen wurde, funktioniert der Chat ohne Internetverbindung. Der Download der App und des ersten Modells erfordert eine Internetverbindung, und die Verbindung zu LM Studio, Ollama oder Arbiter for Mac benötigt eine Netzwerkverbindung zwischen Ihrem Telefon und dem Desktop-Rechner.',
          },
          {
            q: 'Welches iPhone benötige ich für einen flüssigen Betrieb von Arbiter?',
            a: 'Der Entwickler empfiehlt ein iPhone 13 Pro oder neuer bzw. ein Gerät mit mindestens 6 GB RAM. Der App-Store-Eintrag verlangt iOS 18.4 oder neuer und warnt, dass es auf älteren Geräten zu Speicherproblemen oder Abstürzen kommen kann.',
          },
          {
            q: 'Welche KI-Modelle unterstützt Arbiter?',
            a: 'Der Entwickler führt 44 Modelle auf, darunter Gemma, Llama, DeepSeek, Qwen, Mistral, Phi und Granite. Version 0.3.0 ergänzt die Suche auf Hugging Face und den Import eigener GGUF-Dateien und MLX-Ordner. Auf unterstützten Geräten steht auch das Apple Foundation Model bereit.',
          },
          {
            q: 'Wie funktioniert die Verbindung zu LM Studio oder Ollama?',
            a: 'Starten Sie LM Studio oder Ollama auf Ihrem Computer, erlauben Sie den Zugriff aus dem lokalen Netzwerk (in LM Studio die Option „Serve on Local Network“, bei Ollama die Variable OLLAMA_HOST) und tragen Sie Host und Port in Arbiter ein. Das Modell läuft auf dem Computer, das Telefon ist der Chatbildschirm. Beide Geräte müssen im selben Netzwerk sein.',
          },
          {
            q: 'Kostet Arbiter Geld?',
            a: 'Der Download ist kostenlos, ein Abonnement gibt es nicht. Die In-App-Käufe sind freiwillige Trinkgelder: 1,99, 4,99, 9,99 und 19,99 US-Dollar im US-App-Store.',
          },
          {
            q: 'Kann Arbiter Dokumente zusammenfassen?',
            a: 'Ja. Sie können PDF-, DOCX-, RTF-, HTML-, Markdown-, CSV-, JSON-, Code- und Textdateien anhängen und eine Zusammenfassung oder Kernpunkte anfordern. Verarbeitet werden sie von dem Modell, mit dem Sie chatten, auf dem Gerät oder auf dem verbundenen Desktop.',
          },
          {
            q: 'Gibt es eine Android- oder Windows-Version von Arbiter?',
            a: 'Nein. Arbiter läuft auf iPhone, iPad und Mac. Der Entwickler bietet keine Android- oder Windows-Version an.',
          },
          {
            q: 'Wie schneidet Arbiter im Vergleich zu Loci oder Private LLM ab?',
            a: 'Loci deckt iPhone, iPad, Android, Mac und Windows mit einer kuratierten Modellbibliothek ab. Private LLM ist nur für Apple, nennt 140+ Modelle und ist ein Einmalkauf. Arbiter ist nur für Apple, kostenlos, importiert GGUF- und MLX-Dateien und verbindet sich im Netzwerk mit LM Studio, Ollama oder Arbiter for Mac.',
          },
          {
            q: 'Muss ich bei der Verwendung von Arbiter die DSGVO beachten?',
            a: 'Ja, die DSGVO bleibt relevant. Die lokale Verarbeitung vermeidet laut Entwickler Übertragungen der Chats an den Anbieter, macht eine Nutzung aber nicht automatisch rechtskonform; Websuche und Modelldownloads nutzen das Netz. Prüfen Sie die Datenschutzerklärung und holen Sie bei geschäftlicher Nutzung rechtlichen Rat ein.',
          },
          {
            q: 'Ist Arbiter für den deutschen Mittelstand geeignet?',
            a: 'Für einfache interne Aufgaben, bei denen Daten auf Firmengeräten bleiben sollen, kann die App interessant sein. Vor dem Einsatz sollte die IT die Datenschutzerklärung, den Mac-Server ohne Authentifizierung, Anforderungen wie den BSI IT-Grundschutz und interne Richtlinien prüfen; diese Rezension beruht auf öffentlichen Herstellerangaben und ist keine Sicherheitsprüfung.',
          },
          {
            q: 'Sendet die Websuche von Arbiter Daten vom Gerät weg?',
            a: 'Ja, wenn Sie sie einschalten. Die Websuche ist standardmäßig aus und wird je Nachricht aktiviert; laut Dokumentation geht nur die Suchanfrage, nicht die ganze Unterhaltung, an search.askarbiter.ai.',
          },
          {
            q: 'Gibt es Nutzerbewertungen zu Arbiter?',
            a: 'Der US-App-Store zeigt durchschnittlich 4,7 von 5 bei 18 Bewertungen. Das ist eine kleine Stichprobe und nur ein erster Hinweis. PromptQuorum hat die App nicht getestet.',
          },
          {
            q: 'Kann ich Arbiter unterwegs mit meinem Computer nutzen?',
            a: 'Der Entwickler beschreibt die Desktop-Verbindung nur für das lokale Netzwerk. Für den Zugriff von außen bietet LM Studio LM Link über die App Locally an, laut LM Studio Ende-zu-Ende-verschlüsselt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Arbiter lohnt sich, wenn Sie Apple-Geräte nutzen und kostenlose lokale KI-Chats und Dokumentenzusammenfassungen ohne Konto möchten, mit Zugang zu größeren Modellen auf Ihrem Computer über LM Studio, Ollama oder Arbiter for Mac. Version 0.3.0 schließt eine Lücke: Eigene GGUF- und MLX-Modelle lassen sich jetzt importieren. Die Grenzen sind klar: keine Android- oder Windows-Version, eine für das lokale Netzwerk gedachte Desktop-Verbindung und ein Mac-Server ohne eingebaute Authentifizierung. Der Datenschutz beruht auf Angaben des Entwicklers, und die optionale Websuche verlässt das Gerät. Für Android oder Windows lohnt ein Blick auf Loci; wer auf Apple-Geräten tiefe Kontrolle über die Quantisierung will, vergleicht mit Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Arbiter - Local AI Chat im App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — offizieller Eintrag, Kategorie, Preise, Entwicklerangaben.',
          '[Offizielle Arbiter-Website (askarbiter.ai)](https://www.askarbiter.ai/) — Produktübersicht und Funktionen.',
          '[Loci im App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — zum Vergleich, eine plattformübergreifende On-Device-KI-App.',
          '[Offizielle Website von Private LLM](https://privatellm.app/en) — zum Vergleich, eine nur für Apple verfügbare Local-LLM-App mit größerer Modellbibliothek.',
          '[Datenschutzerklärung von Arbiter](https://www.askarbiter.ai/privacy/) — Datenverarbeitung und Websuche (Englisch).',
          '[Arbiter-Dokumentation](https://www.askarbiter.ai/documentation) — Mac-Server, lokales Netzwerk und Modellkatalog (Englisch).',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — Einrichtung am Computer (Englisch).',
          '[Ollama-FAQ](https://docs.ollama.com/faq) — Netzwerkzugriff mit OLLAMA_HOST (Englisch).',
          '[LM Studio: Locally und LM Link](https://lmstudio.ai/blog/locally-lm-link) — Alternative für den Fernzugriff (Englisch).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Loci-AI-Rezension: Private Offline-KI auf iPhone, Android, iPad und Mac](/de/power-local-llm/loci-ai-review-offline-local-ai) — eine plattformübergreifende On-Device-KI-App zum Vergleich mit Arbiter.',
          '[Die besten Local-LLM-Apps fürs iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der iPhone-App-Überblick, inklusive PocketPal AI, Private LLM und Apple Intelligence.',
          '[Die besten mobilen LLM-Modelle 2026: Phi-4 Mini vs Gemma 4 vs SmolLM](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — der modellseitige Begleitartikel zu denselben Modellfamilien, die Arbiter unterstützt.',
          '[Ein lokales LLM auf Ihrem Tablet ausführen: iPad und Android (2026)](/de/power-local-llm/run-ai-on-tablet-ipad-android) — geräteorientierter Leitfaden für On-Device- und Remote-Inferenz auf Tablets.',
          '[Local LLM Software-Verzeichnis 2026](/de/directory) — umfassendes App- und Tool-Verzeichnis für alle Plattformen.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Arbiter-Local-AI-Chat-Rezension (2026): Private KI offline auf dem iPhone',
      'description': 'Arbiter-Rezension: Lohnt sich diese auf Privatsphäre ausgerichtete Offline-KI-Chat-App fürs iPhone? On-Device-Modelle, Dokumentenzusammenfassungen, Verbindung zu LM Studio/Ollama, Hardware-Anforderungen und Preise.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'de',
      'url': 'https://www.promptquorum.com/de/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter ist eine kostenlose iPhone-App für privaten, On-Device-KI-Chat, entwickelt von Jordan Stone. Die App führt Open-Source-Modelle (Gemma, Llama, DeepSeek, Qwen, Mistral) lokal aus oder verbindet sich mit größeren Modellen auf Ihrem eigenen PC oder Mac über LM Studio, Ollama oder Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'iPhone-Nutzer, die entscheiden möchten, ob Arbiter für private, offline nutzbaren KI-Chat und Dokumentenzusammenfassungen geeignet ist' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'KI auf dem Gerät' },
        { '@type': 'Thing', 'name': 'Lokale LLM-Apps' },
        { '@type': 'Thing', 'name': 'Mobile Privatsphäre' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/de/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-fr.webp',
    title: 'Avis Arbiter Local AI Chat: IA hors ligne privée pour iPhone',
    seoTitle: 'Avis Arbiter AI: chat IA privé sur iPhone',
    intro:
      'Développée par Jordan Stone, Arbiter est un assistant IA pour iPhone conçu autour d\'un principe simple, selon l\'éditeur : vos conversations ne quittent jamais votre appareil. Vous pouvez télécharger et exécuter des modèles open source légers (Gemma, Llama, DeepSeek, Qwen, Mistral) directement sur votre iPhone, ou vous connecter à des modèles plus puissants exécutés sur votre propre PC ou Mac via des outils comme LM Studio, Ollama, ou l\'application compagnon distincte « Arbiter for Mac ». Selon le développeur, il n\'y a ni compte ni collecte de données, et l\'application est conçue pour que vos conversations, ainsi que tout document que vous téléversez pour un résumé, restent sur l\'appareil que vous utilisez. La question pratique pour qui compare les applications de chat sur l\'appareil est de savoir si Arbiter offre assez de capacités sur du matériel de type iPhone pour devenir un véritable outil quotidien, ou s\'il est surtout utile comme interface privée vers des modèles plus puissants exécutés ailleurs. Deux précisions valent pour la version actuelle, 0.3.0, publiée le 16 novembre 2026 : Arbiter fonctionne aussi sur iPad et Mac, et la recherche web facultative, désactivée par défaut, envoie la requête à un serveur géré par le développeur.',
    metaDescription:
      'Avis Arbiter : cette appli de chat IA hors ligne et privée vaut-elle le coup sur iPhone ? Modèles sur l\'appareil, résumés de documents, LM Studio/Ollama, matériel requis et tarifs.',
    twitterDescription:
      'Avis sur Arbiter : modèles ouverts sur iPhone, iPad ou Mac, import GGUF et MLX, ou connexion à LM Studio, Ollama ou Arbiter for Mac. Sans compte ; recherche web facultative.',
    audience:
      'Utilisateurs d\'iPhone qui hésitent à utiliser Arbiter pour un chat IA privé et hors ligne, ainsi que pour le résumé de documents — couvre la prise en charge des modèles sur l\'appareil, la configuration matérielle requise, la connexion à des outils d\'inférence sur ordinateur, et la comparaison avec d\'autres applications d\'IA locale mobiles.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'Obtenir Arbiter sur l\'App Store →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'avis arbiter ai',
      'arbiter local ai chat avis',
      'application arbiter ios',
      'arbiter ia hors ligne iphone',
      'arbiter vs private llm',
      'arbiter llm local iphone',
      'arbiter application ia privée',
      'utiliser ia locale sur iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiter est surtout intéressant si vous voulez une application de chat gratuite et sans compte, qui garde conversations et documents sur vos propres appareils et peut utiliser de plus gros modèles sur votre ordinateur.** Elle fonctionne sur iPhone, iPad et Mac ; pour de bonnes performances sur iPhone, le développeur recommande un iPhone 13 Pro ou plus récent, ou au moins 6 Go de RAM. Selon le développeur, le catalogue compte 44 modèles, dont Gemma, Llama, DeepSeek, Qwen, Mistral, Phi et Granite, et la version 0.3.0 ajoute la recherche Hugging Face ainsi que l\'import GGUF et MLX. L\'application se connecte aussi, sur votre réseau local, à LM Studio, Ollama ou Arbiter for Mac. Les achats intégrés sont des pourboires facultatifs. Si vous avez besoin d\'Android ou de Windows, choisissez une autre application.',
    quickAnswerTop: {
      fr: {
        question: 'Dois-je utiliser Arbiter pour une IA privée et hors ligne sur iPhone ?',
        answer:
          'Utilisez Arbiter si vous voulez une application gratuite et sans compte pour le chat IA local et les résumés de documents sur iPhone, iPad ou Mac, avec la possibilité de joindre de plus gros modèles sur votre ordinateur. Passez votre chemin si vous avez besoin d\'Android ou de Windows, d\'un accès à votre ordinateur hors de votre réseau, ou du raisonnement des plus grands modèles cloud.',
        bullets: [
          'Gratuite, sans abonnement. Les achats intégrés sont des pourboires facultatifs de 1,99 à 19,99 $ US (App Store américain).',
          'Aucun compte. Selon le développeur, chats et documents restent sur vos appareils ; la recherche web facultative envoie la requête à son serveur de recherche.',
          '44 modèles au catalogue selon le développeur, plus la recherche Hugging Face et l\'import GGUF ou MLX ; connexion à LM Studio, Ollama ou Arbiter for Mac.',
          'Matériel iPhone recommandé : iPhone 13 Pro ou plus récent, ou au moins 6 Go de RAM ; l\'App Store exige iOS 18.4 ou ultérieur.',
          'Fonctionne sur iPhone, iPad et Mac. Pas de version Android ni Windows.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce qu\'Arbiter', anchor: 'what-is-arbiter' },
      { label: 'Comment fonctionne l\'IA locale dans Arbiter', anchor: 'how-local-ai-works' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Configuration requise et tarifs', anchor: 'hardware-and-pricing' },
      { label: 'Avantages et limites', anchor: 'tradeoffs' },
      { label: 'Arbiter face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Pour qui Arbiter est fait', anchor: 'who-should-use' },
      { label: 'Pour qui Arbiter n\'est pas fait', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Pour aller plus loin', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        items: [
          'Arbiter est une application iPhone gratuite pour le chat IA sur l\'appareil, développée par Jordan Stone, positionnée comme axée sur la confidentialité : sans compte, sans serveur, sans collecte de données. Il s\'agit d\'une déclaration du développeur ; la recherche web facultative fait exception.',
          'Elle exécute localement des modèles ouverts, dont Gemma, Llama, DeepSeek, Qwen et Mistral, et depuis la version 0.3.0 vous pouvez importer vos fichiers GGUF et dossiers MLX.',
          'Vous pouvez aussi vous connecter à des modèles plus puissants exécutés sur votre propre PC ou Mac via LM Studio, Ollama, ou le compagnon distinct « Arbiter for Mac », plutôt qu\'une API cloud tierce.',
          'Vous pouvez téléverser des documents pour obtenir des résumés et les points clés, traités sur l\'appareil.',
          'Matériel recommandé : iPhone 13 Pro ou plus récent, ou tout appareil avec au moins 6 Go de RAM, pour des performances fluides.',
          'Tarif : gratuite, sans abonnement ; les achats intégrés sont des pourboires facultatifs. Catégorie : Productivité.',
          'Plateformes : iPhone, iPad et Mac. Pas de version Android ni Windows.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Qu\'est-ce qu\'Arbiter',
        content: [
          'Arbiter est un assistant IA hors ligne axé sur la confidentialité, développé par Jordan Stone et référencé sur l\'App Store sous le nom « Arbiter - Local AI Chat », avec un site éditeur sur [askarbiter.ai](https://www.askarbiter.ai/). L\'application est gratuite, classée dans Productivité, et sa version actuelle est la 0.3.0, publiée le 16 novembre 2026. Elle fonctionne sur iPhone, iPad et Mac.',
          'Le choix de conception central est qu\'Arbiter ne nécessite pas de compte et ne s\'appuie pas sur ses propres serveurs pour traiter vos conversations : elle exécute soit un modèle directement sur votre iPhone, soit se connecte à un modèle exécuté sur du matériel que vous contrôlez (votre propre PC ou Mac). Selon l\'éditeur, les conversations ne quittent jamais l\'appareil — que ce soit votre téléphone ou l\'ordinateur auquel vous vous connectez. L\'exception est la recherche web facultative : une fois activée, la requête est envoyée à search.askarbiter.ai, exploité par le développeur.',
          'La prise en charge des modèles repose sur des familles open source légères : Gemma, Llama, DeepSeek, Qwen et Mistral. Ce sont les mêmes familles de modèles utilisées par la plupart des applications et outils d\'IA locale, ce qui signifie que le plafond de qualité pratique dépend de la taille de modèle que votre iPhone (ou l\'ordinateur connecté) peut exécuter, et non d\'un modèle propriétaire exclusif à Arbiter. Le développeur recense 44 modèles, 24 au format GGUF et 20 au format MLX, dont des modèles de vision et de raisonnement.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter est une application iPhone gratuite qui exécute des modèles de langage open source sur l\'appareil ou se connecte à des modèles plus puissants sur votre propre PC ou Mac, sans compte. La recherche web facultative utilise un serveur géré par le développeur.',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiter permet de discuter avec une IA sur votre iPhone comme avec un chatbot cloud, sauf que la conversation reste sur votre téléphone (ou sur un ordinateur qui vous appartient) au lieu d\'être envoyée aux serveurs d\'une entreprise.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Comment fonctionne l\'IA locale dans Arbiter',
        content: [
          'Arbiter propose deux façons de dialoguer avec l\'IA, toutes deux conçues pour garder les données hors des serveurs tiers :',
        ],
        items: [
          '**Modèles sur l\'appareil** — téléchargez un modèle open source léger (Gemma, Llama, DeepSeek, Qwen ou Mistral) directement dans l\'application et exécutez l\'inférence sur votre iPhone. Aucune connexion internet n\'est nécessaire une fois le modèle téléchargé, et aucun serveur tiers ne voit votre conversation. Cela vaut lorsque la recherche web est désactivée.',
          '**Connexion à un modèle plus puissant sur ordinateur** — si la qualité des modèles embarqués ne suffit pas pour une tâche, Arbiter peut se connecter à des modèles exécutés sur votre propre PC ou Mac via des outils comme LM Studio ou Ollama, ou via l\'application compagnon distincte « Arbiter for Mac ». L\'inférence a lieu sur l\'ordinateur que vous contrôlez ; le téléphone sert d\'interface. Cela évite de devoir choisir entre les limites d\'un téléphone et l\'envoi de vos prompts à une API cloud.',
          '**Résumés de documents** — vous pouvez téléverser des documents sur votre appareil et demander à Arbiter d\'en générer des résumés et d\'en extraire les points clés, sans envoyer le fichier vers un service cloud au préalable.',
          '**Configurer la connexion à l\'ordinateur** — téléphone et ordinateur doivent être sur le même réseau. Dans LM Studio, activez « Serve on Local Network » dans les réglages du serveur. Ollama n\'écoute par défaut que sur l\'ordinateur lui-même : réglez la variable OLLAMA_HOST sur 0.0.0.0. Saisissez ensuite l\'hôte et le port de l\'ordinateur dans Arbiter. Ouvrir l\'un de ces serveurs au réseau le rend accessible aux autres appareils : faites-le uniquement sur un réseau de confiance et activez l\'authentification lorsqu\'elle existe.',
          '**Arbiter for Mac comme serveur** — installez un modèle MLX sur le Mac, ouvrez Serve Model et démarrez le serveur (port 8080 par défaut). La documentation du développeur indique que le serveur n\'a pas d\'authentification intégrée : utilisez-le seulement sur un réseau de confiance.',
        ],
        note: 'La fiche App Store exige iOS 18.4 ou ultérieur sur iPhone et macOS 15 ou ultérieur sur Mac. La taille de téléchargement dépend du modèle ; vérifiez-la dans l\'application avant de le télécharger.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        items: [
          '**Chat avec modèle local.** Téléchargez et exécutez Gemma, Llama, DeepSeek, Qwen ou Mistral directement sur votre iPhone pour un chat entièrement hors ligne une fois le modèle téléchargé.',
          '**Connexion à un ordinateur pour des modèles plus puissants.** Connectez-vous à LM Studio ou Ollama sur votre propre PC ou Mac, ou au compagnon « Arbiter for Mac », pour accéder à des modèles plus capables que ce qu\'un iPhone peut exécuter seul — tout en gardant l\'inférence sur du matériel que vous contrôlez.',
          '**Résumés de documents.** Téléversez un document sur votre appareil et obtenez un résumé ainsi que les points clés, traités sur l\'appareil plutôt que via un envoi vers le cloud.',
          '**Sans compte.** Aucune inscription, connexion ou système de compte — vous ouvrez l\'application et vous commencez à l\'utiliser.',
          '**Sans collecte de données, selon l\'éditeur.** L\'éditeur déclare que les conversations ne quittent jamais l\'appareil, et qu\'Arbiter n\'exploite pas ses propres serveurs pour traiter ou stocker vos échanges. Selon la politique de confidentialité, l\'application n\'envoie aucune statistique d\'usage au développeur.',
          '**Vos propres modèles.** Cherchez sur Hugging Face depuis l\'application, ou importez des fichiers GGUF et des dossiers MLX compatibles déjà présents sur l\'appareil.',
          '**Images.** Interrogez des modèles de vision sur des photos et créez des images sur l\'appareil avec Stable Diffusion.',
          '**Plus de formats.** Vous pouvez joindre des fichiers PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de code et de texte.',
          '**Outils et extras.** Connectez des serveurs MCP, activez la recherche web message par message, utilisez l\'Apple Foundation Model sur les appareils compatibles, interrogez l\'application via Raccourcis Siri et mesurez les modèles sur votre matériel.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'Configuration requise et tarifs',
        columns: ['Élément', 'Ce qu\'indique Arbiter', 'Ce que cela signifie en pratique'],
        rows: [
          {
            'Élément': 'Matériel minimum recommandé',
            'Ce qu\'indique Arbiter': 'iPhone 13 Pro ou plus récent, ou tout appareil avec au moins 6 Go de RAM, pour des performances fluides.',
            'Ce que cela signifie en pratique': 'Selon la fiche App Store, les iPhone anciens ou pauvres en RAM peuvent rencontrer des problèmes de mémoire ou des plantages. Choisissez alors un modèle plus petit ou la connexion à l\'ordinateur.',
          },
          {
            'Élément': 'Plateforme',
            'Ce qu\'indique Arbiter': 'iPhone et iPad (iOS 18.4 ou ultérieur) et Mac (macOS 15 ou ultérieur), selon la fiche App Store.',
            'Ce que cela signifie en pratique': 'Pas de version Android ni Windows. Sur Mac, Arbiter exécute lui-même des modèles et peut les servir à votre iPhone sur le réseau local.',
          },
          {
            'Élément': 'Tarifs',
            'Ce qu\'indique Arbiter': 'Gratuite. Les achats intégrés sont des pourboires facultatifs de 1,99, 4,99, 9,99 et 19,99 $ US (App Store américain). Catégorie : Productivité.',
            'Ce que cela signifie en pratique': 'L\'application s\'utilise sans payer et sans abonnement. Les prix varient selon la boutique du pays.',
          },
          {
            'Élément': 'Stockage pour les modèles sur l\'appareil',
            'Ce qu\'indique Arbiter': 'Non précisé en détail par l\'éditeur.',
            'Ce que cela signifie en pratique': 'Les modèles open source des familles Gemma, Llama, DeepSeek, Qwen et Mistral pèsent généralement entre 1 et 5 Go environ selon le nombre de paramètres et la quantification. Prévoyez le stockage de votre iPhone en conséquence si vous comptez garder plusieurs modèles téléchargés en même temps.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Avantages et limites',
        columns: ['Avantage', 'Ce que cela donne en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Confidentialité par conception',
            'Ce que cela donne en usage réel': 'Ni compte ni statistiques d\'usage ; selon le développeur, chats et fichiers restent sur votre appareil ou vont vers l\'ordinateur auquel vous vous connectez.',
            'Limite / réserve': 'Cet avis repose sur les déclarations du développeur et non sur un audit indépendant. La recherche web facultative envoie votre requête à son serveur : laissez-la désactivée pour les sujets sensibles.',
          },
          {
            'Avantage': 'Fonctionne entièrement hors ligne une fois un modèle téléchargé',
            'Ce que cela donne en usage réel': 'Le chat sur l\'appareil avec Gemma, Llama, DeepSeek, Qwen ou Mistral ne nécessite pas de connexion internet après la configuration initiale.',
            'Limite / réserve': 'L\'installation initiale de l\'application et le téléchargement du modèle nécessitent internet. La connexion à LM Studio, Ollama ou Arbiter for Mac nécessite une connexion réseau entre votre téléphone et l\'ordinateur.',
          },
          {
            'Avantage': 'Aucun coût récurrent obligatoire',
            'Ce que cela donne en usage réel': 'Téléchargement gratuit sans abonnement ; les achats intégrés sont des pourboires facultatifs.',
            'Limite / réserve': 'L\'inférence sur l\'appareil sollicite la batterie et la puissance de calcul de votre iPhone ; les modèles volumineux peuvent tourner lentement sur des appareils plus anciens ou avec peu de RAM.',
          },
          {
            'Avantage': 'Accès à des modèles plus puissants sans API cloud',
            'Ce que cela donne en usage réel': 'La connexion à LM Studio, Ollama ou Arbiter for Mac permet d\'utiliser des modèles plus grands et plus capables que ce qu\'un iPhone peut exécuter seul, tout en gardant l\'inférence sur du matériel qui vous appartient.',
            'Limite / réserve': 'Nécessite un PC ou un Mac disposant de suffisamment de RAM/GPU, avec LM Studio, Ollama ou Arbiter for Mac déjà configuré — ce n\'est pas une solution sans configuration pour qui ne possède pas d\'ordinateur compatible.',
          },
          {
            'Avantage': 'Résumés de documents sur l\'appareil',
            'Ce que cela donne en usage réel': 'Obtenez des résumés et les points clés de vos fichiers sans les téléverser vers un service cloud.',
            'Limite / réserve': 'La qualité du résumé dépend du modèle choisi et de la quantité de texte que sa fenêtre de contexte accepte.',
          },
          {
            'Avantage': 'Large choix de modèles',
            'Ce que cela donne en usage réel': 'Un catalogue de 44 modèles selon le développeur, plus la recherche Hugging Face et l\'import GGUF ou MLX.',
            'Limite / réserve': 'Tous les modèles ne tiennent pas dans la mémoire d\'un téléphone ; les très gros fichiers peuvent ne pas se charger.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter face aux alternatives',
        columns: ['Application', 'Idéale pour', 'Niveau de configuration', 'Plateformes ciblées', 'Limite principale'],
        rows: [
          {
            'Application': 'Arbiter',
            'Idéale pour': 'Utilisateurs Apple voulant un chat local et la possibilité de joindre de plus gros modèles sur leur PC ou Mac',
            'Niveau de configuration': 'Minimal pour le chat sur l\'appareil ; plus de configuration pour se connecter à LM Studio/Ollama/Arbiter for Mac',
            'Plateformes ciblées': 'iPhone, iPad et Mac',
            'Limite principale': 'Pas d\'application Android ni Windows ; la connexion à un ordinateur passe par le réseau local',
          },
          {
            'Application': '[Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai)',
            'Idéale pour': 'Chat privé multiplateforme à faible friction',
            'Niveau de configuration': 'Minimal (téléchargement, chat)',
            'Plateformes ciblées': 'iPhone/iPad/Android/Mac/Windows (5 plateformes)',
            'Limite principale': 'Bibliothèque d\'environ 10 modèles ; import GGUF non documenté',
          },
          {
            'Application': 'Private LLM',
            'Idéale pour': 'Utilisateurs Apple uniquement, souhaitant un large choix de modèles',
            'Niveau de configuration': 'Faible à moyen (achat unique, téléchargement des modèles)',
            'Plateformes ciblées': 'iPhone/iPad/Mac (Apple uniquement)',
            'Limite principale': 'Réservée à Apple ; nécessite de comprendre les formats de quantification',
          },
          {
            'Application': 'PocketPal AI',
            'Idéale pour': 'Utilisateurs voulant l\'import GGUF complet et le contrôle des modèles',
            'Niveau de configuration': 'Moyen (gratuit, mais nécessite de trouver soi-même les fichiers de modèles)',
            'Plateformes ciblées': 'iPhone, iPad et Android',
            'Limite principale': 'Nécessite d\'être à l\'aise avec les fichiers GGUF et la sélection manuelle des modèles',
          },
          {
            'Application': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            'Idéale pour': 'Utilisateurs de LM Studio voulant joindre leur ordinateur de partout',
            'Niveau de configuration': 'Faible (application gratuite, plus LM Link à configurer dans LM Studio)',
            'Plateformes ciblées': 'iPhone, iPad et Mac',
            'Limite principale': 'L\'accès à distance est conçu pour LM Studio ; pas d\'application Android ni Windows',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui Arbiter est fait',
        items: [
          '**Utilisateur iPhone qui veut un chat privé sans compte.** Aucune inscription — ouvrez l\'application et discutez immédiatement avec un modèle embarqué.',
          '**Utilisateur qui a occasionnellement besoin d\'un modèle plus puissant.** Se connecter à LM Studio, Ollama ou Arbiter for Mac permet d\'exploiter un modèle plus puissant sur votre propre ordinateur quand un modèle embarqué ne suffit pas, sans envoyer vos prompts à une API cloud tierce.',
          '**Personne qui veut des résumés de documents sans envoi vers le cloud.** Téléversez un fichier sur l\'appareil et récupérez un résumé ainsi que les points clés.',
          '**Utilisateur soucieux de son budget.** Gratuite avec achats intégrés facultatifs — aucun abonnement imposé pour essayer l\'application.',
          '**Utilisateur possédant un iPhone 13 Pro ou plus récent (ou un appareil avec 6 Go de RAM ou plus).** C\'est la plage matérielle recommandée par l\'éditeur pour des performances fluides sur l\'appareil.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pour qui Arbiter n\'est pas fait',
        items: [
          '**Utilisateurs d\'Android ou de Windows.** Arbiter fonctionne uniquement sur les appareils Apple.',
          '**Utilisateur attendant un raisonnement de niveau cloud de pointe purement sur l\'appareil.** Les modèles embarqués des familles Gemma, Llama, DeepSeek, Qwen et Mistral exécutés sur un iPhone font face au même plafond lié au nombre de paramètres que toute autre application d\'IA locale mobile ; pour les modèles les plus grands, il faut toujours se connecter à un ordinateur ou utiliser un service cloud.',
          '**Utilisateur avec un iPhone plus ancien que le niveau matériel recommandé.** Les appareils antérieurs à l\'iPhone 13 Pro, ou disposant de moins de 6 Go de RAM, peuvent voir des performances embarquées plus lentes.',
          '**Vous voulez joindre votre ordinateur de partout.** La connexion d\'Arbiter est décrite pour le réseau local. L\'[application Locally avec LM Link](https://lmstudio.ai/blog/locally-lm-link), de LM Studio, est conçue pour l\'accès à distance.',
          '**Utilisateur traitant des informations hautement sensibles ayant besoin d\'une garantie de confidentialité auditée de façon indépendante.** Le positionnement sans compte, sans serveur et sans collecte de données d\'Arbiter est la conception déclarée par l\'éditeur ; consultez la politique de confidentialité actuelle sur la fiche App Store avant de vous y fier pour un usage confidentiel.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Qu\'est-ce qu\'Arbiter - Local AI Chat ?',
            a: 'Arbiter est un assistant IA hors ligne axé sur la confidentialité pour iPhone, développé par Jordan Stone. Vous pouvez télécharger et exécuter des modèles open source légers (Gemma, Llama, DeepSeek, Qwen, Mistral) localement sur votre iPhone, ou vous connecter à des modèles plus puissants exécutés sur votre propre PC ou Mac via LM Studio, Ollama, ou le compagnon « Arbiter for Mac ».',
          },
          {
            q: 'Arbiter est-elle vraiment privée ?',
            a: 'Selon le développeur, il n\'y a ni compte ni collecte de données, et les conversations restent sur votre appareil ou sur l\'ordinateur connecté. La recherche web facultative fait exception au traitement local : la requête est envoyée au serveur de recherche du développeur. Cet avis repose sur ses déclarations, pas sur un audit indépendant.',
          },
          {
            q: 'Arbiter fonctionne-t-elle sans connexion internet ?',
            a: 'Oui, pour le chat sur l\'appareil : une fois un modèle (Gemma, Llama, DeepSeek, Qwen ou Mistral) téléchargé sur votre iPhone, le chat fonctionne sans connexion internet. Le téléchargement de l\'application et du modèle initial nécessite internet, et la connexion à LM Studio, Ollama ou Arbiter for Mac nécessite une connexion réseau entre votre téléphone et l\'ordinateur.',
          },
          {
            q: 'Quel iPhone me faut-il pour faire fonctionner Arbiter correctement ?',
            a: 'Le développeur recommande un iPhone 13 Pro ou plus récent, ou un appareil avec au moins 6 Go de RAM. La fiche App Store exige iOS 18.4 ou ultérieur et avertit que les appareils anciens peuvent rencontrer des problèmes de mémoire ou des plantages.',
          },
          {
            q: 'Quels modèles d\'IA Arbiter prend-elle en charge ?',
            a: 'Le développeur recense 44 modèles, dont Gemma, Llama, DeepSeek, Qwen, Mistral, Phi et Granite. La version 0.3.0 ajoute la recherche Hugging Face et l\'import de vos fichiers GGUF et dossiers MLX. L\'Apple Foundation Model est disponible sur les appareils compatibles.',
          },
          {
            q: 'Comment fonctionne la connexion à LM Studio ou Ollama ?',
            a: 'Lancez LM Studio ou Ollama sur votre ordinateur, autorisez l\'accès depuis le réseau local (option « Serve on Local Network » dans LM Studio, variable OLLAMA_HOST pour Ollama), puis saisissez l\'hôte et le port dans Arbiter. Le modèle s\'exécute sur l\'ordinateur et le téléphone sert d\'écran de chat. Les deux appareils doivent être sur le même réseau.',
          },
          {
            q: 'Arbiter est-elle payante ?',
            a: 'Le téléchargement est gratuit, sans abonnement. Les achats intégrés sont des pourboires facultatifs : 1,99, 4,99, 9,99 et 19,99 $ US sur l\'App Store américain.',
          },
          {
            q: 'Arbiter peut-elle résumer des documents ?',
            a: 'Oui. Vous pouvez joindre des fichiers PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de code et de texte et demander un résumé ou les points clés. Ils sont traités par le modèle avec lequel vous discutez, sur l\'appareil ou sur l\'ordinateur connecté.',
          },
          {
            q: 'Existe-t-il une version Android ou Windows d\'Arbiter ?',
            a: 'Non. Arbiter fonctionne sur iPhone, iPad et Mac. Le développeur ne propose ni version Android ni version Windows.',
          },
          {
            q: 'Comment Arbiter se compare-t-elle à Loci ou Private LLM ?',
            a: 'Loci couvre iPhone, iPad, Android, Mac et Windows avec une bibliothèque de modèles sélectionnés. Private LLM est réservé à Apple, annonce plus de 140 modèles et s\'achète une fois. Arbiter est réservé à Apple, gratuit, importe des fichiers GGUF et MLX et se connecte sur votre réseau à LM Studio, Ollama ou Arbiter for Mac.',
          },
          {
            q: 'La recherche web d\'Arbiter envoie-t-elle des données hors de l\'appareil ?',
            a: 'Oui, lorsque vous l\'activez. Elle est désactivée par défaut et s\'active message par message ; selon la documentation, seule la requête, et non toute la conversation, est envoyée à search.askarbiter.ai.',
          },
          {
            q: 'Existe-t-il des avis d\'utilisateurs sur Arbiter ?',
            a: 'L\'App Store américain affiche une moyenne de 4,7 sur 5 pour 18 notes. L\'échantillon est petit : ce n\'est qu\'un premier indice. PromptQuorum n\'a pas testé l\'application.',
          },
          {
            q: 'Puis-je utiliser Arbiter avec mon ordinateur hors de chez moi ?',
            a: 'Le développeur ne décrit la connexion à l\'ordinateur que pour le réseau local. Pour un accès extérieur, LM Studio propose LM Link via son application Locally, chiffré de bout en bout selon LM Studio.',
          },
          {
            q: 'Le RGPD s\'applique-t-il encore quand j\'utilise Arbiter ?',
            a: 'Oui. Le traitement local limite les transferts vers des tiers, mais ne rend pas à lui seul un usage conforme au RGPD ; la recherche web et le téléchargement de modèles passent par le réseau. Consultez la politique de confidentialité, les recommandations de la CNIL et, pour un usage professionnel, un juriste.',
          },
          {
            q: 'Arbiter convient-il à un usage en entreprise ?',
            a: 'Il peut convenir à des tâches internes simples où les données doivent rester sur les appareils de l\'entreprise. Avant tout déploiement, le service informatique doit vérifier la politique de confidentialité, le serveur Mac sans authentification et les règles internes ; cet avis repose sur les déclarations du développeur et n\'est pas un audit de sécurité.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Arbiter mérite l\'installation si vous utilisez des appareils Apple et voulez un chat IA local et des résumés de documents gratuits, sans compte, avec accès à de plus gros modèles sur votre ordinateur via LM Studio, Ollama ou Arbiter for Mac. La version 0.3.0 comble un manque : vous pouvez désormais importer vos modèles GGUF et MLX. Les limites sont nettes : pas de version Android ni Windows, une connexion pensée pour le réseau local et un serveur Mac sans authentification intégrée. La confidentialité repose sur les déclarations du développeur, et la recherche web facultative quitte l\'appareil. Pour Android ou Windows, regardez Loci ; sur Apple, pour un contrôle poussé de la quantification, comparez avec Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Arbiter - Local AI Chat sur l\'App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — fiche officielle, catégorie, tarifs, informations sur l\'éditeur.',
          '[Site officiel d\'Arbiter (askarbiter.ai)](https://www.askarbiter.ai/) — présentation du produit et des fonctionnalités.',
          '[Loci sur l\'App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — à titre de comparaison, une application d\'IA sur l\'appareil multiplateforme.',
          '[Site officiel de Private LLM](https://privatellm.app/en) — à titre de comparaison, une application d\'IA locale réservée à Apple avec une bibliothèque de modèles plus large.',
          '[Politique de confidentialité d\'Arbiter](https://www.askarbiter.ai/privacy/) — traitement des données et recherche web (en anglais).',
          '[Documentation d\'Arbiter](https://www.askarbiter.ai/documentation) — serveur Mac, réseau local et catalogue (en anglais).',
          '[LM Studio : servir sur le réseau local](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — configuration de l\'ordinateur (en anglais).',
          '[FAQ Ollama](https://docs.ollama.com/faq) — accès réseau avec OLLAMA_HOST (en anglais).',
          '[LM Studio : Locally et LM Link](https://lmstudio.ai/blog/locally-lm-link) — alternative d\'accès à distance (en anglais).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Avis Loci : IA privée hors ligne sur iPhone, Android, iPad et Mac](/fr/power-local-llm/loci-ai-review-offline-local-ai) — une application d\'IA sur l\'appareil multiplateforme à comparer avec Arbiter.',
          '[Meilleures applications LLM locales pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le comparatif d\'applications iPhone, avec PocketPal AI, Private LLM et Apple Intelligence.',
          '[Meilleurs modèles LLM mobiles en 2026 : Phi-4 Mini vs Gemma 4 vs SmolLM](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — le guide des modèles complémentaire, couvrant les mêmes familles de modèles qu\'Arbiter prend en charge.',
          '[Exécuter un LLM local sur votre tablette : iPad et Android (2026)](/fr/power-local-llm/run-ai-on-tablet-ipad-android) — guide centré sur les appareils pour l\'inférence sur l\'appareil et à distance sur tablette.',
          '[Répertoire des logiciels LLM locaux 2026](/fr/directory) — répertoire complet d\'applications et d\'outils pour toutes les plateformes.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Avis Arbiter Local AI Chat (2026) : IA hors ligne privée pour iPhone',
      'description': 'Avis Arbiter : cette appli de chat IA hors ligne et privée vaut-elle le coup sur iPhone ? Modèles sur l\'appareil, résumés de documents, LM Studio/Ollama, matériel requis et tarifs.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'fr',
      'url': 'https://www.promptquorum.com/fr/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter est une application iPhone gratuite pour un chat IA privé sur l\'appareil, développée par Jordan Stone. Elle exécute des modèles open source (Gemma, Llama, DeepSeek, Qwen, Mistral) localement, ou se connecte à des modèles plus puissants sur votre propre PC ou Mac via LM Studio, Ollama, ou Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'Utilisateurs d\'iPhone qui hésitent à utiliser Arbiter pour un chat IA privé et hors ligne, ainsi que pour le résumé de documents' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'IA sur l\'appareil' },
        { '@type': 'Thing', 'name': 'Applications LLM locales' },
        { '@type': 'Thing', 'name': 'Confidentialité mobile' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/fr/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-es.webp',
    title: 'Reseña de Arbiter Local AI Chat: IA privada sin conexión para iPhone',
    seoTitle: 'Reseña Arbiter IA: Chat Privado Offline iPhone',
    intro:
      'Arbiter, desarrollada por Jordan Stone, es un asistente de IA centrado en la privacidad para iPhone construido sobre una premisa simple, según el desarrollador: tus conversaciones nunca salen de tu dispositivo. Puedes descargar y ejecutar modelos ligeros de código abierto (Gemma, Llama, DeepSeek, Qwen, Mistral) directamente en tu iPhone, o conectarte a modelos más potentes que corren en tu propia PC o Mac mediante herramientas como LM Studio, Ollama, o la app complementaria independiente "Arbiter for Mac". Según el desarrollador, no hay cuentas ni recolección de datos, y la app está diseñada para que las conversaciones, y cualquier documento que subas para resumir, permanezcan en el dispositivo que estés usando. La pregunta práctica para quien compara apps de chat en el dispositivo es si Arbiter ofrece suficiente capacidad en hardware de nivel iPhone para ser una herramienta diaria genuina, o si conviene usarla como front-end privado para modelos más grandes que corren en otro lugar. Hay dos precisiones para la versión actual, 0.3.0, publicada el 16 de noviembre de 2026: Arbiter también funciona en iPad y Mac, y la búsqueda web opcional, desactivada por defecto, envía la consulta a un servidor del desarrollador.',
    metaDescription:
      'Reseña de Arbiter: ¿vale la pena esta app de chat IA offline centrada en la privacidad en iPhone? Modelos en el dispositivo, resúmenes de documentos, conexión con LM Studio/Ollama, requisitos de hardware y precio.',
    twitterDescription:
      'Análisis de Arbiter: modelos abiertos en iPhone, iPad o Mac, importación GGUF y MLX, o conexión con LM Studio, Ollama o Arbiter for Mac. Sin cuenta; búsqueda web opcional.',
    audience:
      'Usuarios de iPhone que deciden si usar Arbiter para chat de IA privado y offline, y resúmenes de documentos — cubre el soporte de modelos en el dispositivo, requisitos de hardware, conexión con herramientas de inferencia de escritorio, y cómo se compara con otras apps de IA local móvil.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'Consigue Arbiter en la App Store →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'reseña arbiter ai',
      'arbiter local ai chat',
      'arbiter app ios',
      'arbiter ia offline iphone',
      'arbiter vs private llm',
      'arbiter llm local iphone',
      'arbiter app ia privacidad',
      'ejecutar ia local en iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiter resulta más interesante si quieres una app de chat gratuita y sin cuenta que guarde conversaciones y documentos en tus propios dispositivos y pueda usar modelos más grandes en tu ordenador.** Funciona en iPhone, iPad y Mac; para un buen rendimiento en iPhone, el desarrollador recomienda un iPhone 13 Pro o posterior, o al menos 6 GB de RAM. Según el desarrollador, el catálogo tiene 44 modelos, entre ellos Gemma, Llama, DeepSeek, Qwen, Mistral, Phi y Granite, y la versión 0.3.0 añade la búsqueda en Hugging Face y la importación de GGUF y MLX. También se conecta en tu red local con LM Studio, Ollama o Arbiter for Mac. Las compras dentro de la app son propinas opcionales. Si necesitas Android o Windows, busca otra app.',
    quickAnswerTop: {
      es: {
        question: '¿Debería usar Arbiter para IA privada y offline en iPhone?',
        answer:
          'Usa Arbiter si quieres una app gratuita y sin cuenta para chat con IA local y resúmenes de documentos en iPhone, iPad o Mac, con la opción de conectar con modelos más grandes en tu ordenador. Descártala si necesitas Android o Windows, acceder a tu ordenador fuera de tu red o el razonamiento de los mayores modelos en la nube.',
        bullets: [
          'Gratis y sin suscripción. Las compras dentro de la app son propinas opcionales de 1,99 a 19,99 US$ (App Store de EE. UU.).',
          'Sin cuenta. Según el desarrollador, chats y documentos se quedan en tus dispositivos; la búsqueda web opcional envía la consulta a su servidor de búsqueda.',
          'Catálogo de 44 modelos según el desarrollador, más búsqueda en Hugging Face e importación GGUF o MLX; conecta con LM Studio, Ollama o Arbiter for Mac.',
          'Hardware de iPhone recomendado: iPhone 13 Pro o posterior, o al menos 6 GB de RAM; la App Store exige iOS 18.4 o posterior.',
          'Funciona en iPhone, iPad y Mac. No hay versión para Android ni Windows.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es Arbiter', anchor: 'what-is-arbiter' },
      { label: 'Cómo funciona la IA local en Arbiter', anchor: 'how-local-ai-works' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Requisitos de hardware y precio', anchor: 'hardware-and-pricing' },
      { label: 'Ventajas y desventajas', anchor: 'tradeoffs' },
      { label: 'Arbiter frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar Arbiter', anchor: 'who-should-use' },
      { label: 'Quién no debería usar Arbiter', anchor: 'who-should-not-use' },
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
        items: [
          'Arbiter es una app gratuita para iPhone de chat de IA en el dispositivo, desarrollada por Jordan Stone, posicionada como centrada en la privacidad: sin cuentas, sin servidores, sin recolección de datos. Es lo que declara el desarrollador; la búsqueda web opcional es la excepción.',
          'Ejecuta en local modelos abiertos como Gemma, Llama, DeepSeek, Qwen y Mistral, y desde la versión 0.3.0 puedes importar tus archivos GGUF y carpetas MLX.',
          'También puedes conectarte a modelos más potentes que corren en tu propia PC o Mac mediante LM Studio, Ollama, o la app complementaria independiente "Arbiter for Mac", en lugar de una API en la nube de terceros.',
          'Puedes subir documentos para obtener resúmenes y puntos clave, procesados en el dispositivo.',
          'Hardware recomendado: iPhone 13 Pro o posterior, o cualquier dispositivo con al menos 6GB de RAM, para un rendimiento fluido.',
          'Precio: gratis, sin suscripción; las compras dentro de la app son propinas opcionales. Categoría: Productividad.',
          'Plataformas: iPhone, iPad y Mac. Sin versión para Android ni Windows.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Qué es Arbiter',
        content: [
          'Arbiter es un asistente de IA sin conexión centrado en la privacidad, desarrollado por Jordan Stone y publicado en la App Store como «Arbiter - Local AI Chat», con sitio web en [askarbiter.ai](https://www.askarbiter.ai/). La app es gratuita, está en la categoría Productividad y su versión actual es la 0.3.0, publicada el 16 de noviembre de 2026. Funciona en iPhone, iPad y Mac.',
          'La decisión de diseño central es que Arbiter no requiere una cuenta y no depende de servidores propios de Arbiter para procesar tus conversaciones: o bien ejecuta un modelo directamente en tu iPhone, o se conecta a un modelo que corre en hardware que tú controlas (tu propia PC o Mac). La postura declarada por el desarrollador es que las conversaciones nunca salen del dispositivo, ya sea tu teléfono o el equipo de escritorio al que te conectes. La excepción es la búsqueda web opcional: si la activas, la consulta va a search.askarbiter.ai, que gestiona el desarrollador.',
          'El soporte de modelos se centra en familias ligeras de código abierto: Gemma, Llama, DeepSeek, Qwen y Mistral. Son las mismas familias de modelos usadas en la mayoría de apps y herramientas de LLM local, lo que significa que el techo práctico de calidad lo marca el tamaño de modelo que tu iPhone (o el equipo de escritorio conectado) puede ejecutar, no un modelo propietario exclusivo de Arbiter. El desarrollador enumera 44 modelos, 24 en formato GGUF y 20 en MLX, incluidos modelos de visión y de razonamiento.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter es una app gratuita para iPhone que ejecuta modelos de lenguaje de código abierto en el dispositivo o se conecta a modelos más potentes en tu propia PC o Mac, sin cuenta. La búsqueda web opcional usa un servidor del desarrollador.',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiter te permite chatear con IA en tu iPhone igual que con un chatbot en la nube, salvo que la conversación se queda en tu teléfono (o en un equipo que tú posees) en lugar de enviarse a los servidores de una empresa.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Cómo funciona la IA local en Arbiter',
        content: [
          'Arbiter ofrece dos caminos para el chat de IA, ambos diseñados para mantener los datos fuera de servidores de terceros:',
        ],
        items: [
          '**Modelos en el dispositivo** — descarga un modelo ligero de código abierto (Gemma, Llama, DeepSeek, Qwen o Mistral) directamente en la app y ejecuta la inferencia en tu iPhone. No se necesita conexión a internet una vez descargado el modelo, y ningún servidor de terceros ve tu conversación. Esto se aplica con la búsqueda web desactivada.',
          '**Conectarse a un modelo de escritorio más potente** — si la calidad del modelo en el dispositivo no basta para una tarea, Arbiter puede conectarse a modelos que corren en tu propia PC o Mac mediante herramientas como LM Studio u Ollama, o mediante la app complementaria independiente "Arbiter for Mac". La inferencia ocurre en el equipo de escritorio que tú controlas; el teléfono actúa como interfaz. Esto evita la disyuntiva entre limitarte a lo que un teléfono puede ejecutar o enviar tus prompts a una API en la nube.',
          '**Resúmenes de documentos** — puedes subir documentos en tu dispositivo y hacer que Arbiter genere resúmenes y extraiga puntos clave, sin subir primero el archivo a un servicio en la nube.',
          '**Configurar la conexión con el ordenador** — el teléfono y el ordenador deben estar en la misma red. En LM Studio, activa «Serve on Local Network» en los ajustes del servidor. Ollama solo escucha en el propio ordenador por defecto, así que asigna 0.0.0.0 a la variable OLLAMA_HOST. Después introduce el host y el puerto del ordenador en Arbiter. Abrir cualquiera de estos servidores a la red permite que otros equipos accedan a él: hazlo solo en una red de confianza y activa la autenticación cuando exista.',
          '**Arbiter for Mac como servidor** — instala un modelo MLX en el Mac, abre Serve Model e inicia el servidor (puerto 8080 por defecto). La documentación del desarrollador indica que el servidor no tiene autenticación integrada: úsalo solo en una red de confianza.',
        ],
        note: 'La ficha de la App Store exige iOS 18.4 o posterior en iPhone y macOS 15 o posterior en Mac. El tamaño de descarga depende del modelo; compruébalo en la app antes de descargarlo.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        items: [
          '**Chat con modelo local.** Descarga y ejecuta Gemma, Llama, DeepSeek, Qwen o Mistral directamente en tu iPhone para chat completamente offline una vez descargado el modelo.',
          '**Conexión con equipo de escritorio para modelos más grandes.** Conéctate a LM Studio u Ollama que corran en tu propia PC o Mac, o a la app complementaria "Arbiter for Mac", para acceder a modelos más capaces de los que un iPhone puede ejecutar por sí solo, manteniendo la inferencia en hardware que tú controlas.',
          '**Resúmenes de documentos.** Sube un documento en tu dispositivo y obtén un resumen y puntos clave, procesados en el dispositivo en lugar de mediante una subida a la nube.',
          '**Sin cuentas.** No hay registro, inicio de sesión ni sistema de cuentas: abres la app y empiezas a usarla.',
          '**Sin recolección de datos, según las afirmaciones del desarrollador.** El desarrollador declara que las conversaciones nunca salen del dispositivo, y que Arbiter no opera servidores propios para procesar o almacenar tus chats. Según la política de privacidad, la app no envía analíticas de uso al desarrollador.',
          '**Tus propios modelos.** Busca en Hugging Face desde la app o importa archivos GGUF y carpetas MLX compatibles que ya estén en el dispositivo.',
          '**Imágenes.** Pregunta a modelos de visión sobre fotos y genera imágenes en el dispositivo con Stable Diffusion.',
          '**Más formatos.** Puedes adjuntar archivos PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de código y de texto.',
          '**Herramientas y extras.** Conecta servidores MCP, activa la búsqueda web en cada mensaje, usa Apple Foundation Model en dispositivos compatibles, pregunta con Atajos de Siri y compara modelos en tu propio hardware.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'Requisitos de hardware y precio',
        columns: ['Aspecto', 'Lo que declara Arbiter', 'Qué significa en la práctica'],
        rows: [
          {
            'Aspecto': 'Hardware mínimo recomendado',
            'Lo que declara Arbiter': 'iPhone 13 Pro o posterior, o cualquier dispositivo con al menos 6GB de RAM, para un rendimiento fluido.',
            'Qué significa en la práctica': 'Según la ficha de la App Store, los iPhone antiguos o con poca RAM pueden sufrir problemas de memoria o cierres. En ese caso, usa modelos más pequeños o la conexión con el ordenador.',
          },
          {
            'Aspecto': 'Plataforma',
            'Lo que declara Arbiter': 'iPhone y iPad (iOS 18.4 o posterior) y Mac (macOS 15 o posterior), según la ficha de la App Store.',
            'Qué significa en la práctica': 'No hay versión para Android ni Windows. En Mac, Arbiter ejecuta modelos por sí mismo y puede servirlos a tu iPhone por la red local.',
          },
          {
            'Aspecto': 'Precio',
            'Lo que declara Arbiter': 'Gratis. Las compras dentro de la app son propinas opcionales de 1,99, 4,99, 9,99 y 19,99 US$ (App Store de EE. UU.). Categoría: Productividad.',
            'Qué significa en la práctica': 'Puedes usar la app sin pagar y no hay suscripción. Los precios varían según la tienda de cada país.',
          },
          {
            'Aspecto': 'Almacenamiento para modelos en el dispositivo',
            'Lo que declara Arbiter': 'No especificado en detalle por el desarrollador.',
            'Qué significa en la práctica': 'Los modelos de código abierto de las familias Gemma, Llama, DeepSeek, Qwen y Mistral suelen ocupar entre 1 y 5GB por modelo, según el número de parámetros y la cuantización. Calcula el almacenamiento del iPhone en consecuencia si planeas mantener más de un modelo descargado a la vez.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y desventajas',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'Privacidad por diseño',
            'Qué significa en el uso real': 'Sin cuenta ni analíticas de uso; según el desarrollador, chats y archivos se quedan en tu dispositivo o van al ordenador al que te conectas.',
            'Limitación / advertencia': 'Este análisis se basa en lo que declara el desarrollador, no en una auditoría independiente. La búsqueda web opcional envía tu consulta a su servidor: déjala desactivada en temas sensibles.',
          },
          {
            'Ventaja': 'Funciona completamente offline una vez descargado un modelo',
            'Qué significa en el uso real': 'El chat en el dispositivo con Gemma, Llama, DeepSeek, Qwen o Mistral no requiere conexión a internet tras la configuración inicial.',
            'Limitación / advertencia': 'La instalación inicial de la app y la descarga del modelo requieren internet. Conectarte a LM Studio, Ollama o Arbiter for Mac requiere una conexión de red entre tu teléfono y el equipo de escritorio.',
          },
          {
            'Ventaja': 'No requiere costo recurrente',
            'Qué significa en el uso real': 'Descarga gratuita sin suscripción; las compras dentro de la app son propinas opcionales.',
            'Limitación / advertencia': 'La inferencia en el dispositivo consume batería y capacidad de procesamiento de tu iPhone; los modelos grandes pueden correr lentamente en dispositivos más antiguos o con menos RAM.',
          },
          {
            'Ventaja': 'Acceso a modelos más grandes sin una API en la nube',
            'Qué significa en el uso real': 'Conectarte a LM Studio, Ollama o Arbiter for Mac te permite usar modelos más grandes y capaces de los que un iPhone puede ejecutar por sí solo, manteniendo la inferencia en hardware de tu propiedad.',
            'Limitación / advertencia': 'Requiere una PC o Mac con RAM/GPU suficiente y LM Studio, Ollama o Arbiter for Mac ya configurados; no es un camino de configuración cero para quienes no tienen un equipo de escritorio compatible.',
          },
          {
            'Ventaja': 'Resúmenes de documentos en el dispositivo',
            'Qué significa en el uso real': 'Obtén resúmenes y puntos clave de archivos sin subirlos a un servicio en la nube.',
            'Limitación / advertencia': 'La calidad del resumen depende del modelo elegido y de cuánto texto cabe en su ventana de contexto.',
          },
          {
            'Ventaja': 'Amplia elección de modelos',
            'Qué significa en el uso real': 'Un catálogo de 44 modelos según el desarrollador, más búsqueda en Hugging Face e importación GGUF o MLX.',
            'Limitación / advertencia': 'No todos los modelos caben en la memoria de un teléfono; los archivos muy grandes pueden no cargarse.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter frente a alternativas',
        columns: ['App', 'Ideal para', 'Nivel de configuración', 'Enfoque de plataforma', 'Limitación clave'],
        rows: [
          {
            'App': 'Arbiter',
            'Ideal para': 'Usuarios de Apple que quieren chat local y la opción de usar modelos más grandes en su PC o Mac',
            'Nivel de configuración': 'Mínimo para chat en el dispositivo; más configuración para conectarse a LM Studio/Ollama/Arbiter for Mac',
            'Enfoque de plataforma': 'iPhone, iPad y Mac',
            'Limitación clave': 'Sin app para Android ni Windows; la conexión con un ordenador funciona en la red local',
          },
          {
            'App': '[Loci](/es/power-local-llm/loci-ai-review-offline-local-ai)',
            'Ideal para': 'Chat privado multiplataforma de baja fricción',
            'Nivel de configuración': 'Mínimo (descargar, chatear)',
            'Enfoque de plataforma': 'iPhone/iPad/Android/Mac/Windows (5 plataformas)',
            'Limitación clave': 'Biblioteca de unos 10 modelos; importación GGUF no documentada',
          },
          {
            'App': 'Private LLM',
            'Ideal para': 'Usuarios solo de Apple que quieren selección avanzada de modelos',
            'Nivel de configuración': 'Bajo a medio (compra única, descargas de modelos)',
            'Enfoque de plataforma': 'iPhone/iPad/Mac (solo Apple)',
            'Limitación clave': 'Solo Apple; requiere aprender formatos de cuantización',
          },
          {
            'App': 'PocketPal AI',
            'Ideal para': 'Usuarios que quieren importación completa de GGUF y control del modelo',
            'Nivel de configuración': 'Medio (gratis, pero requiere buscar los archivos de modelo)',
            'Enfoque de plataforma': 'iPhone, iPad y Android',
            'Limitación clave': 'Requiere familiaridad con archivos GGUF y selección manual de modelos',
          },
          {
            'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
            'Ideal para': 'Usuarios de LM Studio que quieren llegar a su ordenador desde cualquier lugar',
            'Nivel de configuración': 'Bajo (app gratuita, más LM Link configurado en LM Studio)',
            'Enfoque de plataforma': 'iPhone, iPad y Mac',
            'Limitación clave': 'El acceso remoto está pensado para LM Studio; sin app para Android ni Windows',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar Arbiter',
        items: [
          '**Usuario de iPhone que quiere chat privado sin cuenta.** Sin paso de registro: abres la app y empiezas a chatear con un modelo en el dispositivo.',
          '**Usuario que ocasionalmente necesita un modelo más grande.** Conectarte a LM Studio, Ollama o Arbiter for Mac te permite aprovechar un modelo más potente en tu propio equipo de escritorio cuando un modelo en el dispositivo no basta, sin enviar prompts a una API en la nube de terceros.',
          '**Alguien que quiere resúmenes de documentos sin subirlos a la nube.** Sube un archivo en el dispositivo y obtén un resumen y puntos clave.',
          '**Usuario con presupuesto ajustado.** Gratuita con compras opcionales dentro de la app: no hay suscripción obligatoria para probar la app.',
          '**Usuario con un iPhone 13 Pro o más reciente (o dispositivo con 6GB+ de RAM).** Este es el rango de hardware que recomienda el desarrollador para un rendimiento fluido en el dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar Arbiter',
        items: [
          '**Usuarios de Android o Windows.** Arbiter solo funciona en dispositivos Apple.',
          '**Usuario que espera razonamiento de nivel frontera en la nube puramente en el dispositivo.** Los modelos en el dispositivo de las familias Gemma, Llama, DeepSeek, Qwen y Mistral que corren en un iPhone enfrentan el mismo techo de número de parámetros que cualquier otra app de IA local en teléfono; para los modelos más grandes aún necesitas conectarte a un equipo de escritorio o usar un servicio en la nube.',
          '**Usuario con un iPhone más antiguo, por debajo del nivel de hardware recomendado.** Los dispositivos anteriores al iPhone 13 Pro, o con menos de 6GB de RAM, pueden experimentar un rendimiento en el dispositivo más lento.',
          '**Quien quiera llegar a su ordenador desde cualquier lugar.** La conexión de Arbiter está descrita para la red local. La [app Locally con LM Link](https://lmstudio.ai/blog/locally-lm-link), de LM Studio, está hecha para el acceso remoto.',
          '**Usuario que maneja información muy sensible y necesita una afirmación de privacidad auditada de forma independiente.** El posicionamiento de Arbiter sin cuentas, sin servidores y sin recolección de datos es el diseño declarado por el desarrollador; revisa la política de privacidad vigente en la ficha de la App Store antes de confiar en ella para trabajo confidencial.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es Arbiter - Local AI Chat?',
            a: 'Arbiter es un asistente de IA offline centrado en la privacidad para iPhone, desarrollado por Jordan Stone. Puedes descargar y ejecutar modelos ligeros de código abierto (Gemma, Llama, DeepSeek, Qwen, Mistral) localmente en tu iPhone, o conectarte a modelos más potentes que corren en tu propia PC o Mac mediante LM Studio, Ollama, o la app complementaria "Arbiter for Mac".',
          },
          {
            q: '¿Arbiter es realmente privada?',
            a: 'Según el desarrollador, no hay cuentas ni recopilación de datos, y las conversaciones se quedan en tu dispositivo o en el ordenador conectado. La búsqueda web opcional es la excepción al procesamiento local: la consulta se envía al servidor de búsqueda del desarrollador. Este análisis se basa en sus declaraciones, no en una auditoría independiente.',
          },
          {
            q: '¿Arbiter funciona sin conexión a internet?',
            a: 'Sí, para el chat en el dispositivo: una vez que un modelo (Gemma, Llama, DeepSeek, Qwen o Mistral) está descargado en tu iPhone, el chat funciona sin conexión a internet. Descargar la app y el modelo inicial requiere internet, y conectarte a LM Studio, Ollama o Arbiter for Mac requiere una conexión de red entre tu teléfono y el equipo de escritorio.',
          },
          {
            q: '¿Qué iPhone necesito para que Arbiter funcione sin problemas?',
            a: 'El desarrollador recomienda un iPhone 13 Pro o posterior, o un dispositivo con al menos 6 GB de RAM. La ficha de la App Store exige iOS 18.4 o posterior y advierte de que los dispositivos antiguos pueden sufrir problemas de memoria o cierres.',
          },
          {
            q: '¿Qué modelos de IA soporta Arbiter?',
            a: 'El desarrollador enumera 44 modelos, entre ellos Gemma, Llama, DeepSeek, Qwen, Mistral, Phi y Granite. La versión 0.3.0 añade la búsqueda en Hugging Face y la importación de tus archivos GGUF y carpetas MLX. Apple Foundation Model está disponible en dispositivos compatibles.',
          },
          {
            q: '¿Cómo funciona la conexión con LM Studio u Ollama?',
            a: 'Ejecuta LM Studio u Ollama en tu ordenador, permite el acceso desde la red local (opción «Serve on Local Network» en LM Studio o variable OLLAMA_HOST en Ollama) e introduce el host y el puerto en Arbiter. El modelo corre en el ordenador y el teléfono hace de pantalla de chat. Ambos deben estar en la misma red.',
          },
          {
            q: '¿Arbiter cuesta dinero?',
            a: 'La descarga es gratuita y no hay suscripción. Las compras dentro de la app son propinas opcionales: 1,99, 4,99, 9,99 y 19,99 US$ en la App Store de EE. UU.',
          },
          {
            q: '¿Arbiter puede resumir documentos?',
            a: 'Sí. Puedes adjuntar archivos PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de código y de texto y pedir un resumen o los puntos clave. Los procesa el modelo con el que conversas, en el dispositivo o en el ordenador conectado.',
          },
          {
            q: '¿Existe una versión para Android o Windows de Arbiter?',
            a: 'No. Arbiter funciona en iPhone, iPad y Mac. El desarrollador no ofrece versión para Android ni Windows.',
          },
          {
            q: '¿Cómo se compara Arbiter con Loci o Private LLM?',
            a: 'Loci cubre iPhone, iPad, Android, Mac y Windows con una biblioteca de modelos seleccionados. Private LLM es solo para Apple, anuncia más de 140 modelos y es de compra única. Arbiter es solo para Apple, gratuito, importa archivos GGUF y MLX y se conecta en tu red con LM Studio, Ollama o Arbiter for Mac.',
          },
          {
            q: '¿La búsqueda web de Arbiter envía datos fuera del dispositivo?',
            a: 'Sí, cuando la activas. Está desactivada por defecto y se activa mensaje a mensaje; según la documentación, solo la consulta, no toda la conversación, se envía a search.askarbiter.ai.',
          },
          {
            q: '¿Hay opiniones de usuarios sobre Arbiter?',
            a: 'La App Store de EE. UU. muestra una media de 4,7 sobre 5 con 18 valoraciones. Es una muestra pequeña, así que tómala como una señal inicial. PromptQuorum no ha probado la app.',
          },
          {
            q: '¿Puedo usar Arbiter con mi ordenador fuera de casa?',
            a: 'El desarrollador describe la conexión con el ordenador solo para la red local. Para acceder desde fuera, LM Studio ofrece LM Link en su app Locally, con cifrado de extremo a extremo según LM Studio.',
          },
          {
            q: '¿Sigue aplicándose el RGPD si uso Arbiter?',
            a: 'Sí. El procesamiento local reduce las transferencias a terceros, pero por sí solo no hace que un uso cumpla el RGPD; la búsqueda web y la descarga de modelos usan la red. Revisa la política de privacidad y, para uso profesional, busca asesoramiento legal.',
          },
          {
            q: '¿Sirve Arbiter para uso empresarial?',
            a: 'Puede servir para tareas internas sencillas en las que los datos deban quedarse en equipos de la empresa. Antes de implantarla, el área de TI debe revisar la política de privacidad, el servidor de Mac sin autenticación y las normas internas; este análisis se basa en declaraciones del desarrollador y no es una auditoría de seguridad.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Arbiter merece la instalación si usas dispositivos Apple y quieres chat con IA local y resúmenes de documentos gratis y sin cuenta, con acceso a modelos más grandes en tu ordenador mediante LM Studio, Ollama o Arbiter for Mac. La versión 0.3.0 cubre una carencia: ya puedes importar tus modelos GGUF y MLX. Los límites son claros: sin versión para Android ni Windows, una conexión pensada para la red local y un servidor de Mac sin autenticación integrada. La privacidad descansa en lo que declara el desarrollador, y la búsqueda web opcional sale del dispositivo. Para Android o Windows, mira Loci; en Apple, si quieres control a fondo de la cuantización, compara con Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Arbiter - Local AI Chat en la App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — ficha oficial, categoría, precio, información del desarrollador.',
          '[Sitio oficial de Arbiter (askarbiter.ai)](https://www.askarbiter.ai/) — resumen del producto y funciones.',
          '[Loci en la App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — para comparar, una app de IA en el dispositivo multiplataforma.',
          '[Sitio oficial de Private LLM](https://privatellm.app/en) — para comparar, una app de LLM local solo para Apple con una biblioteca de modelos más grande.',
          '[Política de privacidad de Arbiter](https://www.askarbiter.ai/privacy/) — tratamiento de datos y búsqueda web (en inglés).',
          '[Documentación de Arbiter](https://www.askarbiter.ai/documentation) — servidor de Mac, red local y catálogo (en inglés).',
          '[LM Studio: servir en la red local](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — configuración del ordenador (en inglés).',
          '[FAQ de Ollama](https://docs.ollama.com/faq) — acceso de red con OLLAMA_HOST (en inglés).',
          '[LM Studio: Locally y LM Link](https://lmstudio.ai/blog/locally-lm-link) — alternativa de acceso remoto (en inglés).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Loci AI: IA privada offline en iPhone, Android, iPad y Mac](/es/power-local-llm/loci-ai-review-offline-local-ai) — una app de IA en el dispositivo multiplataforma para comparar con Arbiter.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen de apps para iPhone, incluyendo PocketPal AI, Private LLM y Apple Intelligence.',
          '[Los mejores modelos LLM móviles en 2026: Phi-4 Mini vs Gemma 4 vs SmolLM](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — guía complementaria a nivel de modelo que cubre las mismas familias de modelos que soporta Arbiter.',
          '[Ejecuta un LLM local en tu tablet: iPad y Android (2026)](/es/power-local-llm/run-ai-on-tablet-ipad-android) — guía centrada en dispositivos para inferencia en el dispositivo y remota en tablets.',
          '[Directorio de software de LLM local 2026](/es/directory) — directorio completo de apps y herramientas para todas las plataformas.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Reseña de Arbiter Local AI Chat (2026): IA privada sin conexión para iPhone',
      'description': 'Reseña de Arbiter: ¿vale la pena esta app de chat IA offline centrada en la privacidad en iPhone? Modelos en el dispositivo, resúmenes de documentos, conexión con LM Studio/Ollama, requisitos de hardware y precio.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'es',
      'url': 'https://www.promptquorum.com/es/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter es una app gratuita para iPhone de chat de IA privado en el dispositivo, desarrollada por Jordan Stone. Ejecuta modelos de código abierto (Gemma, Llama, DeepSeek, Qwen, Mistral) localmente, o se conecta a modelos más grandes en tu propia PC o Mac mediante LM Studio, Ollama, o Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'Usuarios de iPhone que deciden si usar Arbiter para chat de IA privado y offline, y resúmenes de documentos' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'IA en el dispositivo' },
        { '@type': 'Thing', 'name': 'Apps de LLM local' },
        { '@type': 'Thing', 'name': 'Privacidad móvil' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/es/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-pt.webp',
    title: 'Análise do Arbiter Local AI Chat: IA Offline Privada para iPhone',
    seoTitle: 'Arbiter AI: Análise do Chat Offline Privado no iPhone',
    intro:
      'O Arbiter, desenvolvido por Jordan Stone, é um assistente de IA voltado para privacidade no iPhone, construído em torno de uma única premissa, segundo o desenvolvedor: suas conversas nunca saem do seu dispositivo. Você pode baixar e rodar modelos leves de código aberto (Gemma, Llama, DeepSeek, Qwen, Mistral) diretamente no seu iPhone, ou se conectar a modelos mais potentes rodando no seu próprio PC ou Mac por meio de ferramentas como LM Studio, Ollama, ou o aplicativo complementar separado "Arbiter for Mac". Segundo o desenvolvedor, não há contas nem coleta de dados, e o app foi projetado para que as conversas, e qualquer documento enviado para resumo, permaneçam no dispositivo que você está usando. A pergunta prática para quem está comparando apps de chat no dispositivo é se o Arbiter entrega recursos suficientes em hardware de iPhone para ser um app do dia a dia de verdade, ou se ele é melhor usado como a interface privada para modelos maiores rodando em outro lugar. Há duas ressalvas para a versão atual, 0.3.0, lançada em 16 de novembro de 2026: o Arbiter também funciona no iPad e no Mac, e a busca na web opcional, desativada por padrão, envia a consulta a um servidor do desenvolvedor.',
    metaDescription:
      'Análise do Arbiter: vale a pena esse app de chat de IA offline focado em privacidade no iPhone? Modelos no dispositivo, resumos de documentos, conexão com LM Studio/Ollama, requisitos de hardware e preços.',
    twitterDescription:
      'Análise do Arbiter: modelos abertos no iPhone, iPad ou Mac, importação GGUF e MLX ou conexão com LM Studio, Ollama ou Arbiter for Mac. Sem conta; busca na web opcional.',
    audience:
      'Usuários de iPhone que estão decidindo se devem usar o Arbiter para chat de IA privado e offline e resumo de documentos — cobre suporte a modelos no dispositivo, requisitos de hardware, conexão com ferramentas de inferência para desktop e como ele se compara a outros apps móveis de IA local.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'Baixe o Arbiter na App Store →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'análise arbiter ai',
      'arbiter local ai chat',
      'aplicativo arbiter ios',
      'arbiter ia offline iphone',
      'arbiter vs private llm',
      'arbiter llm local iphone',
      'arbiter app privacidade ia',
      'rodar ia local no iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**O Arbiter faz mais sentido se você quer um app de chat gratuito e sem conta, que mantém conversas e documentos nos seus próprios dispositivos e pode usar modelos maiores no seu computador.** Ele funciona no iPhone, iPad e Mac; para bom desempenho no iPhone, o desenvolvedor recomenda um iPhone 13 Pro ou mais novo, ou pelo menos 6 GB de RAM. Segundo o desenvolvedor, o catálogo tem 44 modelos, entre eles Gemma, Llama, DeepSeek, Qwen, Mistral, Phi e Granite, e a versão 0.3.0 adiciona busca no Hugging Face e importação de GGUF e MLX. Ele também se conecta, na sua rede local, ao LM Studio, Ollama ou Arbiter for Mac. As compras no app são gorjetas opcionais. Se você precisa de Android ou Windows, procure outro app.',
    quickAnswerTop: {
      pt: {
        question: 'Devo usar o Arbiter para IA privada e offline no iPhone?',
        answer:
          'Use o Arbiter se você quer um app gratuito e sem conta para chat com IA local e resumos de documentos no iPhone, iPad ou Mac, com a opção de usar modelos maiores no seu computador. Evite-o se você precisa de Android ou Windows, de acesso ao computador fora da sua rede ou do raciocínio dos maiores modelos em nuvem.',
        bullets: [
          'Grátis, sem assinatura. As compras no app são gorjetas opcionais de US$ 1,99 a US$ 19,99 (App Store dos EUA).',
          'Sem conta. Segundo o desenvolvedor, chats e documentos ficam nos seus dispositivos; a busca na web opcional envia a consulta ao servidor de busca dele.',
          'Catálogo de 44 modelos segundo o desenvolvedor, mais busca no Hugging Face e importação GGUF ou MLX; conecta-se ao LM Studio, Ollama ou Arbiter for Mac.',
          'Hardware de iPhone recomendado: iPhone 13 Pro ou mais novo, ou pelo menos 6 GB de RAM; a App Store exige iOS 18.4 ou posterior.',
          'Funciona no iPhone, iPad e Mac. Não há versão para Android nem Windows.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta Rápida', anchor: 'quick-answer' },
      { label: 'O Que É o Arbiter', anchor: 'what-is-arbiter' },
      { label: 'Como a IA Local Funciona no Arbiter', anchor: 'how-local-ai-works' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Requisitos de Hardware e Preços', anchor: 'hardware-and-pricing' },
      { label: 'Prós e Contras: Benefícios vs. Limitações', anchor: 'tradeoffs' },
      { label: 'Arbiter vs. Alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem Deveria Usar o Arbiter', anchor: 'who-should-use' },
      { label: 'Quem Não Deveria Usar o Arbiter', anchor: 'who-should-not-use' },
      { label: 'Perguntas Frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura Relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O Arbiter é um app gratuito para iPhone de chat de IA no dispositivo, desenvolvido por Jordan Stone, posicionado como focado em privacidade: sem contas, sem servidores, sem coleta de dados. É o que o desenvolvedor declara; a busca na web opcional é a exceção.',
          'Ele executa localmente modelos abertos como Gemma, Llama, DeepSeek, Qwen e Mistral, e desde a versão 0.3.0 você pode importar arquivos GGUF e pastas MLX próprios.',
          'Você também pode se conectar a modelos mais potentes rodando no seu próprio PC ou Mac por meio do LM Studio, Ollama, ou do complemento separado "Arbiter for Mac", em vez de uma API em nuvem de terceiros.',
          'Você pode enviar documentos para obter resumos e principais insights, processados no dispositivo.',
          'Hardware recomendado: iPhone 13 Pro ou mais recente, ou qualquer dispositivo com pelo menos 6GB de RAM, para desempenho fluido.',
          'Preço: grátis, sem assinatura; as compras no app são gorjetas opcionais. Categoria: Produtividade.',
          'Plataformas: iPhone, iPad e Mac. Sem versão para Android ou Windows.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'O Que É o Arbiter',
        content: [
          'O Arbiter é um assistente de IA offline com foco em privacidade, desenvolvido por Jordan Stone e publicado na App Store como "Arbiter - Local AI Chat", com site em [askarbiter.ai](https://www.askarbiter.ai/). O app é gratuito, está na categoria Produtividade e a versão atual é a 0.3.0, lançada em 16 de novembro de 2026. Funciona no iPhone, iPad e Mac.',
          'A escolha central de design é que o Arbiter não exige uma conta e não depende de servidores próprios do Arbiter para processar suas conversas: ele roda um modelo diretamente no seu iPhone, ou se conecta a um modelo rodando em hardware que você controla (seu próprio PC ou Mac). A posição declarada pelo desenvolvedor é que as conversas nunca saem do dispositivo — seja o seu telefone, seja o computador desktop ao qual você o conecta. A exceção é a busca na web opcional: quando ativada, a consulta vai para search.askarbiter.ai, operado pelo desenvolvedor.',
          'O suporte a modelos se concentra em famílias leves de código aberto: Gemma, Llama, DeepSeek, Qwen e Mistral. Essas são as mesmas famílias de modelos usadas na maioria dos apps e ferramentas de LLM local, o que significa que o teto prático de qualidade é definido pelo tamanho do modelo que o seu iPhone (ou desktop conectado) consegue rodar, não por um modelo proprietário exclusivo do Arbiter. O desenvolvedor lista 44 modelos, 24 em GGUF e 20 em MLX, incluindo modelos de visão e de raciocínio.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'O Arbiter é um app gratuito para iPhone que roda modelos de linguagem de código aberto no dispositivo ou se conecta a modelos mais potentes no seu próprio PC ou Mac, sem conta. A busca na web opcional usa um servidor do desenvolvedor.',
          },
          {
            type: 'plain-terms',
            text:
              'O Arbiter permite conversar com IA no seu iPhone da mesma forma que você faria com um chatbot em nuvem, exceto que a conversa fica no seu telefone (ou em um computador seu) em vez de ser enviada para os servidores de uma empresa.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Como a IA Local Funciona no Arbiter',
        content: [
          'O Arbiter oferece dois caminhos para o chat de IA, ambos projetados para manter os dados fora de servidores de terceiros:',
        ],
        items: [
          '**Modelos no dispositivo** — baixe um modelo leve de código aberto (Gemma, Llama, DeepSeek, Qwen ou Mistral) diretamente no app e rode a inferência no seu iPhone. Nenhuma conexão com a internet é necessária depois que um modelo é baixado, e nenhum servidor de terceiros vê sua conversa. Isso vale com a busca na web desativada.',
          '**Conectar-se a um modelo de desktop mais potente** — se a qualidade do modelo no dispositivo não for suficiente para uma tarefa, o Arbiter pode se conectar a modelos rodando no seu próprio PC ou Mac por meio de ferramentas como LM Studio ou Ollama, ou por meio do complemento separado "Arbiter for Mac". A inferência acontece na máquina desktop que você controla; o telefone atua como interface. Isso evita o dilema de ficar limitado ao que um telefone consegue rodar ou enviar seus prompts para uma API em nuvem.',
          '**Resumos de documentos** — você pode enviar documentos no seu dispositivo e fazer o Arbiter gerar resumos e extrair os principais insights, sem enviar o arquivo primeiro para um serviço em nuvem.',
          '**Configurar a conexão com o computador** — celular e computador precisam estar na mesma rede. No LM Studio, ative "Serve on Local Network" nas configurações do servidor. Por padrão, o Ollama só atende no próprio computador; por isso, defina a variável OLLAMA_HOST como 0.0.0.0. Depois, informe o host e a porta do computador no Arbiter. Abrir qualquer um desses servidores para a rede permite que outros aparelhos o acessem: faça isso só em uma rede confiável e ative a autenticação quando houver.',
          '**Arbiter for Mac como servidor** — instale um modelo MLX no Mac, abra Serve Model e inicie o servidor (porta padrão 8080). A documentação do desenvolvedor informa que o servidor não tem autenticação embutida: use-o apenas em uma rede confiável.',
        ],
        note: 'A página da App Store exige iOS 18.4 ou posterior no iPhone e macOS 15 ou posterior no Mac. O tamanho do download varia por modelo; confira no app antes de baixar.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        items: [
          '**Chat com modelo local.** Baixe e rode Gemma, Llama, DeepSeek, Qwen ou Mistral diretamente no seu iPhone para chat totalmente offline depois que o modelo for baixado.',
          '**Conexão com desktop para modelos maiores.** Conecte-se ao LM Studio ou Ollama rodando no seu próprio PC ou Mac, ou ao complemento "Arbiter for Mac", para acessar modelos mais capazes do que um iPhone consegue rodar sozinho — mantendo a inferência em hardware que você controla.',
          '**Resumos de documentos.** Envie um documento no seu dispositivo e receba um resumo e os principais insights, processados no dispositivo em vez de por meio de upload em nuvem.',
          '**Sem contas.** Não há cadastro, login ou sistema de contas — você abre o app e começa a usar.',
          '**Sem coleta de dados, segundo as afirmações do desenvolvedor.** O desenvolvedor afirma que as conversas nunca saem do dispositivo, e que o Arbiter não roda servidores próprios para processar ou armazenar seus chats. Segundo a política de privacidade, o app não envia análises de uso ao desenvolvedor.',
          '**Seus próprios modelos.** Pesquise no Hugging Face dentro do app ou importe arquivos GGUF e pastas MLX compatíveis que já estejam no dispositivo.',
          '**Imagens.** Pergunte sobre fotos a modelos de visão e gere imagens no dispositivo com Stable Diffusion.',
          '**Mais formatos.** Dá para anexar arquivos PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de código e de texto.',
          '**Ferramentas e extras.** Conecte servidores MCP, ative a busca na web por mensagem, use o Apple Foundation Model em dispositivos compatíveis, pergunte via Atalhos da Siri e teste modelos no seu próprio hardware.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'Requisitos de Hardware e Preços',
        columns: ['Item', 'O que o Arbiter afirma', 'O que isso significa na prática'],
        rows: [
          {
            'Item': 'Hardware mínimo recomendado',
            'O que o Arbiter afirma': 'iPhone 13 Pro ou mais recente, ou qualquer dispositivo com pelo menos 6GB de RAM, para desempenho fluido.',
            'O que isso significa na prática': 'Segundo a página da App Store, iPhones antigos ou com pouca RAM podem ter problemas de memória ou travamentos. Nesse caso, use modelos menores ou a conexão com o computador.',
          },
          {
            'Item': 'Plataforma',
            'O que o Arbiter afirma': 'iPhone e iPad (iOS 18.4 ou posterior) e Mac (macOS 15 ou posterior), segundo a App Store.',
            'O que isso significa na prática': 'Não há versão para Android nem Windows. No Mac, o Arbiter executa modelos sozinho e também pode servi-los ao iPhone pela rede local.',
          },
          {
            'Item': 'Preços',
            'O que o Arbiter afirma': 'Grátis. As compras no app são gorjetas opcionais de US$ 1,99, US$ 4,99, US$ 9,99 e US$ 19,99 (App Store dos EUA). Categoria: Produtividade.',
            'O que isso significa na prática': 'Você usa o app sem pagar e não há assinatura. Os preços variam conforme a loja de cada país.',
          },
          {
            'Item': 'Armazenamento para modelos no dispositivo',
            'O que o Arbiter afirma': 'Não especificado em detalhe pelo desenvolvedor.',
            'O que isso significa na prática': 'Modelos de código aberto das famílias Gemma, Llama, DeepSeek, Qwen e Mistral normalmente variam de aproximadamente 1–5GB por modelo, dependendo da contagem de parâmetros e da quantização. Planeje o armazenamento do iPhone de acordo, caso pretenda manter mais de um modelo baixado ao mesmo tempo.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e Contras: Benefícios vs. Limitações',
        columns: ['Benefício', 'O que isso significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Privacidade por design',
            'O que isso significa no uso real': 'Sem conta e sem análises de uso; segundo o desenvolvedor, chats e arquivos ficam no dispositivo ou vão para o computador ao qual você se conecta.',
            'Limitação / ressalva': 'Esta análise se baseia nas declarações do desenvolvedor, não em auditoria independente. A busca na web opcional envia sua consulta ao servidor dele: deixe-a desligada em temas sensíveis.',
          },
          {
            'Benefício': 'Funciona totalmente offline depois que um modelo é baixado',
            'O que isso significa no uso real': 'O chat no dispositivo com Gemma, Llama, DeepSeek, Qwen ou Mistral não exige conexão com a internet após a configuração inicial.',
            'Limitação / ressalva': 'A instalação inicial do app e o download do modelo exigem internet. Conectar-se ao LM Studio, Ollama ou Arbiter for Mac exige uma conexão de rede entre o seu telefone e a máquina desktop.',
          },
          {
            'Benefício': 'Nenhum custo recorrente exigido',
            'O que isso significa no uso real': 'Download gratuito sem assinatura; as compras no app são gorjetas opcionais.',
            'Limitação / ressalva': 'A inferência no dispositivo consome a bateria e o poder de processamento do seu iPhone; modelos grandes podem rodar lentamente em dispositivos mais antigos ou com menos RAM.',
          },
          {
            'Benefício': 'Acesso a modelos maiores sem uma API em nuvem',
            'O que isso significa no uso real': 'Conectar-se ao LM Studio, Ollama ou Arbiter for Mac permite usar modelos maiores e mais capazes do que um iPhone consegue rodar sozinho, mantendo a inferência em hardware que você possui.',
            'Limitação / ressalva': 'Exige um PC ou Mac com RAM/GPU suficientes e o LM Studio, Ollama ou Arbiter for Mac já configurados — não é um caminho de configuração zero para usuários sem um desktop compatível.',
          },
          {
            'Benefício': 'Resumos de documentos no dispositivo',
            'O que isso significa no uso real': 'Obtenha resumos e principais insights de arquivos sem enviá-los para um serviço em nuvem.',
            'Limitação / ressalva': 'A qualidade do resumo depende do modelo escolhido e de quanto texto cabe na janela de contexto.',
          },
          {
            'Benefício': 'Ampla escolha de modelos',
            'O que isso significa no uso real': 'Um catálogo de 44 modelos segundo o desenvolvedor, mais busca no Hugging Face e importação GGUF ou MLX.',
            'Limitação / ressalva': 'Nem todo modelo cabe na memória de um celular; arquivos muito grandes podem não carregar.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter vs. Alternativas',
        columns: ['App', 'Melhor para', 'Nível de configuração', 'Foco de plataforma', 'Limitação principal'],
        rows: [
          {
            'App': 'Arbiter',
            'Melhor para': 'Usuários Apple que querem chat local e a opção de usar modelos maiores no próprio PC ou Mac',
            'Nível de configuração': 'Mínimo para chat no dispositivo; mais configuração para conectar ao LM Studio/Ollama/Arbiter for Mac',
            'Foco de plataforma': 'iPhone, iPad e Mac',
            'Limitação principal': 'Sem app para Android ou Windows; a conexão com um computador funciona na rede local',
          },
          {
            'App': '[Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai)',
            'Melhor para': 'Chat privado multiplataforma de baixa fricção',
            'Nível de configuração': 'Mínimo (baixar, conversar)',
            'Foco de plataforma': 'iPhone/iPad/Android/Mac/Windows (5 plataformas)',
            'Limitação principal': 'Biblioteca de cerca de 10 modelos; importação GGUF não documentada',
          },
          {
            'App': 'Private LLM',
            'Melhor para': 'Usuários exclusivos da Apple que querem seleção avançada de modelos',
            'Nível de configuração': 'Baixo a médio (compra única, downloads de modelos)',
            'Foco de plataforma': 'iPhone/iPad/Mac (somente Apple)',
            'Limitação principal': 'Somente Apple; exige aprender formatos de quantização',
          },
          {
            'App': 'PocketPal AI',
            'Melhor para': 'Usuários que querem importação completa de GGUF e controle de modelos',
            'Nível de configuração': 'Médio (gratuito, mas exige buscar os arquivos de modelo)',
            'Foco de plataforma': 'iPhone, iPad e Android',
            'Limitação principal': 'Exige familiaridade com arquivos GGUF e seleção manual de modelos',
          },
          {
            'App': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            'Melhor para': 'Usuários do LM Studio que querem acessar o computador de qualquer lugar',
            'Nível de configuração': 'Baixo (app grátis, mais o LM Link configurado no LM Studio)',
            'Foco de plataforma': 'iPhone, iPad e Mac',
            'Limitação principal': 'O acesso remoto foi feito para o LM Studio; sem app para Android ou Windows',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem Deveria Usar o Arbiter',
        items: [
          '**Usuário de iPhone que quer chat privado sem conta.** Sem etapa de cadastro — abra o app e comece a conversar com um modelo no dispositivo.',
          '**Usuário que ocasionalmente precisa de um modelo maior.** Conectar-se ao LM Studio, Ollama ou Arbiter for Mac permite acessar um modelo mais potente no próprio desktop quando um modelo no dispositivo não é suficiente, sem enviar prompts para uma API em nuvem de terceiros.',
          '**Alguém que quer resumos de documentos sem upload em nuvem.** Envie um arquivo no dispositivo e receba um resumo e principais insights de volta.',
          '**Usuário consciente do orçamento.** Gratuito com compras opcionais dentro do app — nenhuma assinatura forçada para experimentar o app.',
          '**Usuário com um iPhone 13 Pro ou mais recente (ou dispositivo com 6GB+ de RAM).** Essa é a faixa de hardware recomendada pelo desenvolvedor para desempenho fluido no dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem Não Deveria Usar o Arbiter',
        items: [
          '**Usuários de Android ou Windows.** O Arbiter só funciona em dispositivos Apple.',
          '**Usuário que espera raciocínio de nível de nuvem de ponta puramente no dispositivo.** Os modelos no dispositivo das famílias Gemma, Llama, DeepSeek, Qwen e Mistral rodando em um iPhone enfrentam o mesmo teto de contagem de parâmetros de qualquer outro app de IA local baseado em telefone; para os modelos maiores, ainda é necessário se conectar a uma máquina desktop ou usar um serviço em nuvem.',
          '**Usuário com um iPhone mais antigo, abaixo do nível de hardware recomendado.** Dispositivos anteriores ao iPhone 13 Pro, ou com menos de 6GB de RAM, podem apresentar desempenho mais lento no dispositivo.',
          '**Quem quer acessar o computador de casa de qualquer lugar.** A conexão do Arbiter é descrita para a rede local. O [app Locally com LM Link](https://lmstudio.ai/blog/locally-lm-link), do LM Studio, foi feito para acesso remoto.',
          '**Usuário que lida com informações altamente sensíveis e precisa de uma afirmação de privacidade auditada de forma independente.** O posicionamento do Arbiter sem contas, sem servidores e sem coleta de dados é o design declarado pelo desenvolvedor; revise a política de privacidade atual na listagem da App Store antes de contar com isso para trabalhos confidenciais.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é o Arbiter - Local AI Chat?',
            a: 'O Arbiter é um assistente de IA offline focado em privacidade para iPhone, desenvolvido por Jordan Stone. Você pode baixar e rodar modelos leves de código aberto (Gemma, Llama, DeepSeek, Qwen, Mistral) localmente no seu iPhone, ou se conectar a modelos mais potentes rodando no seu próprio PC ou Mac por meio do LM Studio, Ollama, ou do complemento "Arbiter for Mac".',
          },
          {
            q: 'O Arbiter é realmente privado?',
            a: 'Segundo o desenvolvedor, não há contas nem coleta de dados, e as conversas ficam no dispositivo ou no computador conectado. A busca na web opcional é a exceção ao processamento local: a consulta vai para o servidor de busca do desenvolvedor. Esta análise se baseia nas declarações dele, não em auditoria independente.',
          },
          {
            q: 'O Arbiter funciona sem conexão com a internet?',
            a: 'Sim, para chat no dispositivo: depois que um modelo (Gemma, Llama, DeepSeek, Qwen ou Mistral) é baixado no seu iPhone, o chat funciona sem conexão com a internet. Baixar o app e o modelo inicial exige internet, e conectar-se ao LM Studio, Ollama ou Arbiter for Mac exige uma conexão de rede entre o seu telefone e a máquina desktop.',
          },
          {
            q: 'De qual iPhone eu preciso para rodar o Arbiter sem travar?',
            a: 'O desenvolvedor recomenda um iPhone 13 Pro ou mais novo, ou um dispositivo com pelo menos 6 GB de RAM. A App Store exige iOS 18.4 ou posterior e avisa que aparelhos antigos podem ter problemas de memória ou travamentos.',
          },
          {
            q: 'Quais modelos de IA o Arbiter suporta?',
            a: 'O desenvolvedor lista 44 modelos, entre eles Gemma, Llama, DeepSeek, Qwen, Mistral, Phi e Granite. A versão 0.3.0 adiciona busca no Hugging Face e importação de arquivos GGUF e pastas MLX próprios. O Apple Foundation Model está disponível em dispositivos compatíveis.',
          },
          {
            q: 'Como funciona a conexão com o LM Studio ou o Ollama?',
            a: 'Rode o LM Studio ou o Ollama no computador, libere o acesso pela rede local (opção "Serve on Local Network" no LM Studio ou variável OLLAMA_HOST no Ollama) e informe host e porta no Arbiter. O modelo roda no computador e o celular é a tela de chat. Os dois precisam estar na mesma rede.',
          },
          {
            q: 'O Arbiter custa dinheiro?',
            a: 'O download é gratuito e não há assinatura. As compras no app são gorjetas opcionais: US$ 1,99, US$ 4,99, US$ 9,99 e US$ 19,99 na App Store dos EUA.',
          },
          {
            q: 'O Arbiter consegue resumir documentos?',
            a: 'Sim. Você pode anexar arquivos PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, de código e de texto e pedir um resumo ou os pontos principais. Eles são processados pelo modelo da conversa, no dispositivo ou no computador conectado.',
          },
          {
            q: 'Existe uma versão do Arbiter para Android ou Windows?',
            a: 'Não. O Arbiter funciona no iPhone, iPad e Mac. O desenvolvedor não oferece versão para Android nem Windows.',
          },
          {
            q: 'Como o Arbiter se compara ao Loci ou ao Private LLM?',
            a: 'O Loci cobre iPhone, iPad, Android, Mac e Windows com uma biblioteca de modelos selecionados. O Private LLM é só para Apple, anuncia mais de 140 modelos e é de compra única. O Arbiter é só para Apple, gratuito, importa arquivos GGUF e MLX e se conecta na sua rede ao LM Studio, Ollama ou Arbiter for Mac.',
          },
          {
            q: 'A busca na web do Arbiter envia dados para fora do dispositivo?',
            a: 'Sim, quando você a ativa. Ela vem desligada e é ligada por mensagem; segundo a documentação, só a consulta, não a conversa inteira, vai para search.askarbiter.ai.',
          },
          {
            q: 'Há avaliações de usuários sobre o Arbiter?',
            a: 'A App Store dos EUA mostra média de 4,7 de 5 com 18 avaliações. É uma amostra pequena, portanto é só um primeiro sinal. A PromptQuorum não testou o app.',
          },
          {
            q: 'Posso usar o Arbiter com meu computador fora de casa?',
            a: 'O desenvolvedor descreve a conexão com o computador apenas para a rede local. Para acesso externo, o LM Studio oferece o LM Link no app Locally, com criptografia de ponta a ponta segundo o LM Studio.',
          },
          {
            q: 'A LGPD ainda se aplica quando uso o Arbiter?',
            a: 'Sim. O processamento local reduz o envio de dados a terceiros, mas por si só não torna um uso adequado à LGPD; a busca na web e o download de modelos usam a rede. Leia a política de privacidade e, em uso profissional, busque orientação jurídica.',
          },
          {
            q: 'O Arbiter serve para uso em empresas?',
            a: 'Pode servir para tarefas internas simples em que os dados devam ficar em aparelhos da empresa. Antes de adotar, a TI deve avaliar a política de privacidade, o servidor do Mac sem autenticação e as regras internas; esta análise se baseia em declarações do desenvolvedor e não é uma auditoria de segurança.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'Vale instalar o Arbiter se você usa aparelhos Apple e quer chat com IA local e resumos de documentos grátis, sem conta, com acesso a modelos maiores no computador pelo LM Studio, Ollama ou Arbiter for Mac. A versão 0.3.0 preenche uma lacuna: agora dá para importar modelos GGUF e MLX próprios. Os limites são claros: sem versão para Android ou Windows, conexão pensada para a rede local e servidor do Mac sem autenticação embutida. A privacidade depende das declarações do desenvolvedor, e a busca na web opcional sai do dispositivo. Para Android ou Windows, veja o Loci; na Apple, para controle detalhado da quantização, compare com o Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Arbiter - Local AI Chat na App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — listagem oficial, categoria, preços, informações do desenvolvedor.',
          '[Site oficial do Arbiter (askarbiter.ai)](https://www.askarbiter.ai/) — visão geral do produto e recursos.',
          '[Loci na App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — para comparação, um app de IA no dispositivo multiplataforma.',
          '[Site oficial do Private LLM](https://privatellm.app/en) — para comparação, um app de LLM local exclusivo da Apple com uma biblioteca de modelos maior.',
          '[Política de privacidade do Arbiter](https://www.askarbiter.ai/privacy/) — tratamento de dados e busca na web (em inglês).',
          '[Documentação do Arbiter](https://www.askarbiter.ai/documentation) — servidor no Mac, rede local e catálogo (em inglês).',
          '[LM Studio: servir na rede local](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — configuração do computador (em inglês).',
          '[FAQ do Ollama](https://docs.ollama.com/faq) — acesso de rede com OLLAMA_HOST (em inglês).',
          '[LM Studio: Locally e LM Link](https://lmstudio.ai/blog/locally-lm-link) — alternativa de acesso remoto (em inglês).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[Análise do Loci AI: IA Offline Privada no iPhone, Android, iPad e Mac](/pt/power-local-llm/loci-ai-review-offline-local-ai) — um app de IA no dispositivo multiplataforma para comparar com o Arbiter.',
          '[Melhores Apps de LLM Local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o comparativo de apps para iPhone, incluindo PocketPal AI, Private LLM e Apple Intelligence.',
          '[Melhores Modelos de LLM Móveis em 2026: Phi-4 Mini vs Gemma 4 vs SmolLM](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — conteúdo complementar sobre a camada de modelos, cobrindo as mesmas famílias de modelos suportadas pelo Arbiter.',
          '[Rode um LLM Local no Seu Tablet: iPad e Android (2026)](/pt/power-local-llm/run-ai-on-tablet-ipad-android) — guia focado em dispositivos para inferência local e remota em tablets.',
          '[Diretório de Software de LLM Local 2026](/pt/directory) — diretório completo de apps e ferramentas para todas as plataformas.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Análise do Arbiter Local AI Chat (2026): IA Offline Privada para iPhone',
      'description': 'Análise do Arbiter: vale a pena esse app de chat de IA offline focado em privacidade no iPhone? Modelos no dispositivo, resumos de documentos, conexão com LM Studio/Ollama, requisitos de hardware e preços.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'pt-BR',
      'url': 'https://www.promptquorum.com/pt/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'O Arbiter é um app gratuito para iPhone de chat de IA privado e no dispositivo, desenvolvido por Jordan Stone. Ele roda modelos de código aberto (Gemma, Llama, DeepSeek, Qwen, Mistral) localmente, ou se conecta a modelos maiores no seu próprio PC ou Mac via LM Studio, Ollama, ou Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'Usuários de iPhone que estão decidindo se devem usar o Arbiter para chat de IA privado e offline e resumo de documentos' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'IA no dispositivo' },
        { '@type': 'Thing', 'name': 'Apps de LLM local' },
        { '@type': 'Thing', 'name': 'Privacidade móvel' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/pt/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-ja.webp',
    title: 'Arbiter Local AI Chatレビュー:iPhone向けプライベートオフラインAI',
    seoTitle: 'Arbiterレビュー:iPhone向けプライベートオフラインAIチャット',
    intro:
      'Arbiterは、Jordan Stone氏が開発したiPhone向けのプライバシー重視AIアシスタントです。開発者によれば、基本方針はシンプルです。会話データは端末の外に出ません。軽量なオープンソースモデル(Gemma、Llama、DeepSeek、Qwen、Mistral)をダウンロードしてiPhone上で直接実行できます。あるいは、LM StudioやOllama、または別アプリの「Arbiter for Mac」を通じて、自分のPCやMac上で動くより強力なモデルに接続することも可能です。開発者によると、アカウント登録は不要で、データ収集もありません。会話内容や要約用にアップロードしたドキュメントは、使用している端末上にとどまるよう設計されています。オンデバイスチャットアプリを比較する際の実用的な論点は、Arbiterがスマートフォンのハードウェアだけで日常使いに十分な性能を発揮できるか、それとも他の場所で動く大規模モデルへのプライベートな入口として使うのが最適か、という点です。現行バージョン0.3.0（2026年11月16日公開）については2点の補足があります。ArbiterはiPadとMacでも動作します。また、初期状態でオフの任意機能であるWeb検索を使うと、検索語が開発者の運営するサーバーに送られます。',
    metaDescription:
      'Arbiterレビュー:プライバシー重視のオフラインAIチャットアプリはiPhoneで使う価値があるか?オンデバイスモデル、文書要約、LM Studio/Ollama連携、必要なハードウェア、料金を解説。',
    twitterDescription:
      'Arbiterレビュー：iPhone・iPad・Macでオープンモデルを実行し、GGUFやMLXを取り込めます。LM Studio、Ollama、Arbiter for Macにも接続。アカウント不要、Web検索は任意です。',
    audience:
      'Arbiterをプライベートなオフラインチャットや文書要約に使うか検討しているiPhoneユーザー向け。オンデバイスモデル対応、必要なハードウェア、デスクトップ推論ツールとの連携、他のモバイルローカルAIアプリとの比較を解説します。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'App StoreでArbiterを入手 →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai review',
      'arbiter local ai chat',
      'arbiter ios app',
      'arbiter offline ai iphone',
      'arbiter vs private llm',
      'arbiter local llm iphone',
      'arbiter privacy ai app',
      'run local ai on iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiterは、アカウント不要の無料チャットアプリで会話や文書を自分の端末に置き、必要なら自分のパソコン上の大きなモデルも使いたい人に向いています。** iPhone、iPad、Macで動作し、iPhoneで快適に使うには、開発者はiPhone 13 Pro以降、またはRAM 6GB以上を推奨しています。開発者によるとカタログは44モデルで、Gemma、Llama、DeepSeek、Qwen、Mistral、Phi、Graniteなどを含みます。バージョン0.3.0ではHugging Face検索とGGUF・MLXの取り込みが加わりました。ローカルネットワーク内でLM Studio、Ollama、Arbiter for Macにも接続できます。アプリ内課金は任意のチップです。AndroidやWindowsが必要な場合は別のアプリを選んでください。',
    quickAnswerTop: {
      ja: {
        question: 'iPhoneでプライベートかつオフラインのAIを使うならArbiterを使うべきですか?',
        answer:
          'iPhone、iPad、Macで、アカウント不要の無料アプリを使ってローカルAIチャットや文書要約をし、必要に応じて自分のパソコン上の大きなモデルにもつなぎたいならArbiterが候補です。AndroidやWindowsが必要な人、外出先から自宅のパソコンに接続したい人、大規模クラウドモデル並みの推論を求める人には向きません。',
        bullets: [
          '無料でサブスクリプションなし。アプリ内課金は任意のチップで、米国App Storeでは1.99〜19.99米ドルです。',
          'アカウント不要。開発者によると会話と文書は端末内に保存されます。任意のWeb検索は検索語を開発者の検索サーバーに送ります。',
          '開発者によるとカタログは44モデル。Hugging Face検索とGGUF・MLXの取り込みに対応し、LM Studio、Ollama、Arbiter for Macに接続できます。',
          '推奨iPhone：iPhone 13 Pro以降、またはRAM 6GB以上。App StoreではiOS 18.4以降が必要です。',
          'iPhone、iPad、Macで動作。Android版とWindows版はありません。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Arbiterとは', anchor: 'what-is-arbiter' },
      { label: 'ArbiterでのローカルAIの仕組み', anchor: 'how-local-ai-works' },
      { label: '機能', anchor: 'features' },
      { label: 'ハードウェア要件と価格', anchor: 'hardware-and-pricing' },
      { label: 'トレードオフ:メリットとデメリット', anchor: 'tradeoffs' },
      { label: 'Arbiter vs. 代替アプリ', anchor: 'vs-alternatives' },
      { label: 'Arbiterを使うべき人', anchor: 'who-should-use' },
      { label: 'Arbiterを使うべきでない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        items: [
          'ArbiterはJordan Stone氏が開発した無料のiPhoneアプリで、オンデバイスAIチャットに特化し、プライバシー重視(アカウント不要、サーバーなし、データ収集なし)を掲げている。これは開発者の説明で、任意のWeb検索は例外です。',
          'Gemma、Llama、DeepSeek、Qwen、Mistralなどのオープンモデルを端末上で実行でき、バージョン0.3.0からは手持ちのGGUFファイルやMLXフォルダーを取り込めます。',
          'LM Studio、Ollama、または別アプリの「Arbiter for Mac」を通じて、第三者のクラウドAPIの代わりに、自分のPCやMac上で動くより強力なモデルにも接続できる。',
          '文書をアップロードして要約や重要なポイントを取得でき、処理はデバイス上で行われる。',
          '推奨ハードウェア:快適な動作のためにiPhone 13 Pro以降、またはRAM6GB以上のデバイス。',
          '料金：無料、サブスクリプションなし。アプリ内課金は任意のチップです。カテゴリ：仕事効率化。',
          '対応プラットフォーム：iPhone、iPad、Mac。Android版とWindows版はありません。',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Arbiterとは',
        content: [
          'ArbiterはJordan Stoneが開発した、プライバシー重視のオフラインAIアシスタントです。App Storeでは「Arbiter - Local AI Chat」として掲載され、公式サイトは[askarbiter.ai](https://www.askarbiter.ai/)です。無料で、カテゴリは仕事効率化、現行バージョンは2026年11月16日公開の0.3.0です。iPhone、iPad、Macで動作します。',
          'Arbiterの設計における核となる方針は、アカウント登録を必要とせず、会話の処理にArbiter自身のサーバーを使わないという点です。モデルはiPhone上で直接実行するか、自分が管理するハードウェア(自分のPCやMac)上で動くモデルに接続するかのいずれかです。開発者の見解では、会話はデバイスの外に出ません。それはiPhoneであっても、接続先のデスクトップマシンであっても同様です。例外は任意のWeb検索です。オンにすると、検索語は開発者が運営するsearch.askarbiter.aiに送られます。',
          '対応モデルは軽量なオープンソース系ファミリーが中心です:Gemma、Llama、DeepSeek、Qwen、Mistral。これらはほとんどのローカルLLMアプリやツールで使われているのと同じモデルファミリーであるため、品質の実質的な上限は、Arbiter独自のプロプライエタリモデルではなく、iPhone(または接続先のデスクトップ)がどれだけ大きなモデルを実行できるかによって決まります。開発者は44モデル（GGUF 24、MLX 20）を掲載しており、画像認識モデルや推論モデルも含まれます。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiterは、オープンソースの言語モデルをオンデバイスで実行するか、自分のPCやMac上のより強力なモデルに接続できる無料のiPhoneアプリで、アカウントは不要です。任意のWeb検索は開発者が運営するサーバーを使います。',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiterは、クラウドチャットボットと同じ感覚でiPhone上でAIとチャットできますが、会話は企業のサーバーに送信されるのではなく、あなたのiPhone(または所有するコンピューター)内にとどまります。',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'ArbiterでのローカルAIの仕組み',
        content: [
          'Arbiterには、いずれもデータを第三者のサーバーから遠ざけるよう設計された、2つのAIチャットの利用方法があります。',
        ],
        items: [
          '**オンデバイスモデル** — 軽量なオープンソースモデル(Gemma、Llama、DeepSeek、Qwen、Mistral)をアプリに直接ダウンロードし、iPhone上で推論を実行します。モデルをダウンロードすれば、以降はインターネット接続不要で、会話内容は第三者のサーバーに送られません。これはWeb検索をオフにしている場合です。',
          '**より強力なデスクトップモデルへの接続** — オンデバイスモデルの品質がタスクに対して不十分な場合、ArbiterはLM StudioやOllamaなどのツールを通じて、自分のPCやMac上で動くモデルに接続できます。または別アプリの「Arbiter for Mac」経由でも接続可能です。推論は自分が管理するデスクトップマシン上で行われ、iPhoneはインターフェースとして機能します。これにより、スマートフォンで実行できる範囲に限定されるか、プロンプトをクラウドAPIに送信するかという二者択一を避けられます。',
          '**文書の要約** — デバイス上で文書をアップロードし、Arbiterに要約と重要なポイントの抽出を生成させることができます。ファイルを先にクラウドサービスにアップロードする必要はありません。',
          '**パソコンとの接続設定** — スマートフォンとパソコンを同じネットワークに置きます。LM Studioではサーバー設定の「Serve on Local Network」を有効にします。Ollamaは初期状態ではそのパソコン内からしか接続できないため、環境変数OLLAMA_HOSTを0.0.0.0に設定します。そのうえでArbiterにパソコンのホストとポートを入力します。どちらのサーバーもネットワークに公開すると他の端末から接続できるため、信頼できるネットワークでのみ行い、可能なら認証を有効にしてください。',
          '**Arbiter for Macをサーバーにする** — MacにMLXモデルを入れ、Serve Modelを開いてサーバーを起動します（初期ポートは8080）。開発者のドキュメントによると、このサーバーには認証機能がないため、信頼できるネットワークでのみ使ってください。',
        ],
        note: 'App Storeの掲載情報では、iPhoneはiOS 18.4以降、MacはmacOS 15以降が必要です。ダウンロード容量はモデルによって異なるため、取得前にアプリで確認してください。',
      },
      features: {
        id: 'features',
        title: '機能',
        items: [
          '**ローカルモデルでのチャット。** Gemma、Llama、DeepSeek、Qwen、Mistralをダウンロードし、iPhone上で直接実行することで、モデルのダウンロード後は完全にオフラインでチャットできます。',
          '**より大きなモデルへのデスクトップ接続。** 自分のPCやMac上で動くLM StudioやOllama、または「Arbiter for Mac」に接続することで、iPhone単体では実行できないより高性能なモデルに、自分が管理するハードウェア上で推論を保ったまま到達できます。',
          '**文書の要約。** デバイス上で文書をアップロードすると、クラウドへのアップロードを経由せずに、オンデバイスで処理された要約と重要なポイントが得られます。',
          '**アカウント不要。** サインアップやログイン、アカウントシステムは一切なく、アプリを開けばすぐに使い始められます。',
          '**データ収集なし(開発者の説明による)。** 開発者は、会話がデバイスの外に出ることはなく、Arbiterはチャットの処理や保存のために自社サーバーを運用していないと説明しています。プライバシーポリシーによると、アプリは利用状況の分析データを開発者に送りません。',
          '**手持ちのモデル。** アプリ内でHugging Faceを検索するか、端末にある対応GGUFファイルやMLXフォルダーを取り込めます。',
          '**画像。** 画像認識モデルに写真について質問でき、Stable Diffusionで端末上の画像生成もできます。',
          '**対応ファイルの拡大。** PDF、DOCX、RTF、HTML、Markdown、CSV、JSON、コード、テキストを添付できます。',
          '**ツールと追加機能。** MCPサーバーへの接続、メッセージごとのWeb検索、対応端末でのApple Foundation Modelの利用、Siriショートカットからの質問、手元の機器でのモデル計測に対応します。',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'ハードウェア要件と価格',
        columns: ['項目', 'Arbiterの記載内容', '実際の意味'],
        rows: [
          {
            '項目': '推奨最小ハードウェア',
            'Arbiterの記載内容': '快適な動作のためには、iPhone 13 Pro以降、または6GB以上のRAMを搭載したデバイスを推奨。',
            '実際の意味': 'App Storeの説明では、古いiPhoneやRAMの少ない機種はメモリ不足やクラッシュが起こることがあります。その場合は小さいモデルか、パソコン接続を使ってください。',
          },
          {
            '項目': 'プラットフォーム',
            'Arbiterの記載内容': 'App Storeの掲載情報では、iPhoneとiPad（iOS 18.4以降）、Mac（macOS 15以降）。',
            '実際の意味': 'Android版とWindows版はありません。MacではArbiter自体がモデルを実行でき、ローカルネットワーク経由でiPhoneに提供することもできます。',
          },
          {
            '項目': '価格',
            'Arbiterの記載内容': '無料。アプリ内課金は任意のチップで、1.99、4.99、9.99、19.99米ドル（米国App Store）。カテゴリ：仕事効率化。',
            '実際の意味': '支払わずに利用でき、サブスクリプションはありません。価格は国ごとのストアで異なります。',
          },
          {
            '項目': 'オンデバイスモデル用のストレージ',
            'Arbiterの記載内容': '開発者による詳細な記載なし。',
            '実際の意味': 'Gemma、Llama、DeepSeek、Qwen、Mistralファミリーのオープンソースモデルは、パラメータ数や量子化の程度に応じて、1モデルあたりおおむね1~5GB程度です。同時に複数のモデルを保持しておく予定がある場合は、それを見込んでiPhoneのストレージを確保してください。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットとデメリット',
        columns: ['メリット', '実際の使用における意味', '制限事項・注意点'],
        rows: [
          {
            'メリット': '設計段階からのプライバシー配慮',
            '実際の使用における意味': 'アカウントも利用状況の分析もなく、開発者によると会話とファイルは端末内か接続先のパソコンにとどまります。',
            '制限事項・注意点': '本レビューは第三者監査ではなく開発者の説明に基づきます。任意のWeb検索は検索語を開発者のサーバーに送るため、機密性の高い話題ではオフにしてください。',
          },
          {
            'メリット': 'モデルのダウンロード後は完全にオフラインで動作',
            '実際の使用における意味': 'Gemma、Llama、DeepSeek、Qwen、Mistralによるオンデバイスチャットは、セットアップ後はインターネット接続を必要としません。',
            '制限事項・注意点': 'アプリの初回インストールとモデルのダウンロードにはインターネットが必要です。LM Studio、Ollama、Arbiter for Macへの接続には、iPhoneとデスクトップマシン間のネットワーク接続が必要です。',
          },
          {
            'メリット': '継続的な費用が不要',
            '実際の使用における意味': 'ダウンロード無料でサブスクリプションなし。アプリ内課金は任意のチップです。',
            '制限事項・注意点': 'オンデバイス推論はiPhoneのバッテリーと処理能力を消費します。古い機種やRAMの少ないデバイスでは、大きなモデルの動作が遅くなる場合があります。',
          },
          {
            'メリット': 'クラウドAPIなしでより大きなモデルにアクセス',
            '実際の使用における意味': 'LM Studio、Ollama、Arbiter for Macへの接続により、iPhone単体では実行できないより大規模で高性能なモデルを、自分が所有するハードウェア上で推論を保ったまま利用できます。',
            '制限事項・注意点': '十分なRAM/GPUを備えたPCまたはMac、そしてすでにセットアップ済みのLM Studio、Ollama、Arbiter for Macが必要です。互換性のあるデスクトップを持たないユーザーにとって、ゼロからのセットアップで完結する方法ではありません。',
          },
          {
            'メリット': 'オンデバイスでの文書要約',
            '実際の使用における意味': 'ファイルをクラウドサービスにアップロードすることなく、要約と重要なポイントを得られます。',
            '制限事項・注意点': '要約の品質は、選ぶモデルと、そのコンテキストに収まる文章量によって変わります。',
          },
          {
            'メリット': '豊富なモデル選択',
            '実際の使用における意味': '開発者によると44モデルのカタログに加え、Hugging Face検索とGGUF・MLXの取り込みに対応します。',
            '制限事項・注意点': 'すべてのモデルがスマートフォンのメモリに収まるわけではなく、非常に大きいファイルは読み込めないことがあります。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter vs. 代替アプリ',
        columns: ['アプリ', '最適な用途', 'セットアップの手間', 'プラットフォームの重点', '主な制限'],
        rows: [
          {
            'アプリ': 'Arbiter',
            '最適な用途': 'ローカルチャットに加え、自分のPCやMacの大きなモデルも使いたいAppleユーザー',
            'セットアップの手間': 'オンデバイスチャットは最小限。LM Studio/Ollama/Arbiter for Macへの接続にはより多くのセットアップが必要',
            'プラットフォームの重点': 'iPhone、iPad、Mac',
            '主な制限': 'Android版とWindows版はなく、パソコン接続はローカルネットワーク内',
          },
          {
            'アプリ': '[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)',
            '最適な用途': '手間の少ないクロスプラットフォームのプライベートチャット',
            'セットアップの手間': '最小限(ダウンロードしてチャットするだけ)',
            'プラットフォームの重点': 'iPhone/iPad/Android/Mac/Windows(5プラットフォーム)',
            '主な制限': '約10モデルの厳選ライブラリ。GGUF取り込みは記載なし',
          },
          {
            'アプリ': 'Private LLM',
            '最適な用途': '高度なモデル選択を求めるApple専用ユーザー',
            'セットアップの手間': '低~中程度(買い切り購入、モデルダウンロード)',
            'プラットフォームの重点': 'iPhone/iPad/Mac(Apple限定)',
            '主な制限': 'Apple専用。量子化フォーマットの理解が必要',
          },
          {
            'アプリ': 'PocketPal AI',
            '最適な用途': 'GGUFの完全なインポートとモデル制御を求めるユーザー',
            'セットアップの手間': '中程度(無料だが、モデルファイルの入手が必要)',
            'プラットフォームの重点': 'iPhone、iPad、Android',
            '主な制限': 'GGUFファイルの扱いとモデルの手動選択に慣れが必要',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '最適な用途': 'どこからでも自分のパソコンに接続したいLM Studioユーザー',
            'セットアップの手間': '低い（無料アプリ。LM StudioでLM Linkを設定）',
            'プラットフォームの重点': 'iPhone、iPad、Mac',
            '主な制限': '遠隔利用はLM Studio向け。Android版とWindows版はなし',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Arbiterを使うべき人',
        items: [
          '**アカウントなしでプライベートにチャットしたいiPhoneユーザー。** サインアップ不要で、アプリを開けばすぐにオンデバイスモデルとのチャットを始められます。',
          '**たまにより大きなモデルが必要になるユーザー。** LM Studio、Ollama、Arbiter for Macへの接続により、オンデバイスモデルでは物足りないときに、自分のデスクトップ上のより強力なモデルを、第三者のクラウドAPIにプロンプトを送信せずに利用できます。',
          '**クラウドアップロードなしで文書要約をしたい人。** デバイス上でファイルをアップロードし、要約と重要なポイントを得られます。',
          '**コストを抑えたいユーザー。** 無料でアプリ内課金はオプション。試すのに強制的なサブスクリプションはありません。',
          '**iPhone 13 Pro以降(またはRAM6GB以上のデバイス)を持つユーザー。** 開発者が快適なオンデバイス動作のために推奨しているハードウェア範囲です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Arbiterを使うべきでない人',
        items: [
          '**AndroidやWindowsのユーザー。** ArbiterはApple製デバイスでのみ動作します。',
          '**純粋なオンデバイス処理でフロンティア級のクラウド並み推論性能を期待するユーザー。** iPhone上で動作するGemma、Llama、DeepSeek、Qwen、Mistralファミリーのオンデバイスモデルは、他のスマートフォン向けローカルAIアプリと同様のパラメータ数の上限に直面します。最大級のモデルを使うには、デスクトップマシンへの接続かクラウドサービスの利用が依然として必要です。',
          '**推奨ハードウェア水準に満たない古いiPhoneを使っているユーザー。** iPhone 13 Proより古い機種や、RAMが6GB未満のデバイスでは、オンデバイス動作が遅くなる場合があります。',
          '**外出先から自宅のパソコンに接続したい人。** Arbiterのパソコン接続はローカルネットワーク向けとして説明されています。LM Studioの[LocallyアプリとLM Link](https://lmstudio.ai/blog/locally-lm-link)は遠隔接続向けです。',
          '**独立監査済みのプライバシー保証を必要とする、非常に機密性の高い情報を扱うユーザー。** Arbiterのアカウント不要・サーバーレス・データ収集なしという方針は、開発者が表明している設計です。機密性の高い作業に利用する前に、App Store掲載の最新のプライバシーポリシーを確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Arbiter - Local AI Chatとは何ですか?',
            a: 'Arbiterは、Jordan Stone氏が開発したiPhone向けのプライバシー重視オフラインAIアシスタントです。軽量なオープンソースモデル(Gemma、Llama、DeepSeek、Qwen、Mistral)をiPhone上でダウンロードして実行するか、LM Studio、Ollama、または「Arbiter for Mac」コンパニオンを通じて、自分のPCやMac上で動くより強力なモデルに接続できます。',
          },
          {
            q: 'Arbiterは本当にプライベートですか?',
            a: '開発者によると、アカウントもデータ収集もなく、会話は端末か接続先のパソコンにとどまります。ローカル処理の例外が任意のWeb検索で、検索語は開発者の検索サーバーに送られます。本レビューは第三者監査ではなく開発者の説明に基づきます。',
          },
          {
            q: 'Arbiterはインターネット接続なしで動作しますか?',
            a: 'オンデバイスチャットについては、はい。モデル(Gemma、Llama、DeepSeek、Qwen、Mistralのいずれか)をiPhoneにダウンロードすれば、それ以降はインターネット接続なしでチャットが機能します。アプリと初回モデルのダウンロードにはインターネットが必要で、LM Studio、Ollama、Arbiter for Macへの接続には、iPhoneとデスクトップマシン間のネットワーク接続が必要です。',
          },
          {
            q: 'Arbiterを快適に動かすにはどのiPhoneが必要ですか?',
            a: '開発者はiPhone 13 Pro以降、またはRAM 6GB以上の端末を推奨しています。App StoreではiOS 18.4以降が必要で、古い端末はメモリ不足やクラッシュが起こる可能性があると注意しています。',
          },
          {
            q: 'ArbiterはどのようなAIモデルに対応していますか?',
            a: '開発者はGemma、Llama、DeepSeek、Qwen、Mistral、Phi、Graniteなど44モデルを掲載しています。バージョン0.3.0ではHugging Face検索と、手持ちのGGUFファイル・MLXフォルダーの取り込みも加わりました。対応端末ではApple Foundation Modelも使えます。',
          },
          {
            q: 'LM StudioやOllamaへの接続はどのように機能しますか?',
            a: 'パソコンでLM StudioかOllamaを起動し、ローカルネットワークからの接続を許可します（LM Studioは「Serve on Local Network」、Ollamaは環境変数OLLAMA_HOST）。次にArbiterにホストとポートを入力します。モデルはパソコンで動き、スマートフォンはチャット画面になります。両方が同じネットワークにある必要があります。',
          },
          {
            q: 'Arbiterの利用に料金はかかりますか?',
            a: 'ダウンロードは無料で、サブスクリプションはありません。アプリ内課金は任意のチップで、米国App Storeでは1.99、4.99、9.99、19.99米ドルです。',
          },
          {
            q: 'Arbiterで文書を要約できますか?',
            a: 'はい。PDF、DOCX、RTF、HTML、Markdown、CSV、JSON、コード、テキストを添付して要約や要点を求められます。処理するのはチャット中のモデルで、端末上または接続先のパソコン上で行われます。',
          },
          {
            q: 'ArbiterにAndroid版やWindows版はありますか?',
            a: 'ありません。ArbiterはiPhone、iPad、Macで動作し、開発者はAndroid版やWindows版を提供していません。',
          },
          {
            q: 'ArbiterはLociやPrivate LLMと比べてどうですか?',
            a: 'Lociは厳選モデルでiPhone、iPad、Android、Mac、Windowsに対応します。Private LLMはApple専用で140以上のモデルを掲げる買い切りアプリです。ArbiterはApple専用の無料アプリで、GGUFとMLXを取り込め、同じネットワーク内のLM Studio、Ollama、Arbiter for Macに接続します。',
          },
          {
            q: 'ArbiterのWeb検索は端末の外にデータを送りますか？',
            a: 'はい、オンにした場合は送ります。初期状態はオフで、メッセージごとに有効にします。ドキュメントによると、会話全体ではなく検索語だけがsearch.askarbiter.aiに送られます。',
          },
          {
            q: 'Arbiterの利用者評価はありますか？',
            a: '米国App Storeでは18件の評価で平均4.7（5点満点）と表示されています。件数が少ないため、初期の目安として見てください。PromptQuorumはこのアプリをテストしていません。',
          },
          {
            q: '外出先でArbiterから自分のパソコンを使えますか？',
            a: '開発者はパソコン接続をローカルネットワーク向けとしてのみ説明しています。外部からの接続には、LM StudioがLocallyアプリでLM Linkを提供しており、LM Studioによるとエンドツーエンド暗号化されます。',
          },
          {
            q: 'Arbiterを使う場合も個人情報保護法への配慮は必要ですか？',
            a: '必要です。ローカル処理は第三者への送信を減らしますが、それだけで個人情報保護法への適合が保証されるわけではありません。Web検索やモデルのダウンロードはネットワークを使います。プライバシーポリシーを確認し、業務利用では専門家に相談してください。',
          },
          {
            q: 'Arbiterは業務利用に向いていますか？',
            a: 'データを社内端末にとどめたい簡単な社内作業には選択肢になります。導入前に、情報システム部門はプライバシーポリシー、認証のないMacサーバー、社内規程を確認してください。本レビューは開発者の公開情報に基づくもので、セキュリティ監査ではありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Apple製デバイスを使い、アカウント不要の無料ローカルAIチャットと文書要約を求め、LM Studio、Ollama、Arbiter for Macで自分のパソコンの大きなモデルも使いたいなら、Arbiterは導入する価値があります。バージョン0.3.0で、手持ちのGGUF・MLXモデルを取り込めるようになりました。限界も明確です。Android版とWindows版がなく、パソコン接続はローカルネットワーク向けで、Macサーバーには認証がありません。プライバシーは開発者の説明に依拠し、任意のWeb検索は端末の外に出ます。AndroidやWindowsならLoci、Appleで量子化を細かく調整したいならPrivate LLMと比較してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのArbiter - Local AI Chat](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — 公式掲載ページ。カテゴリー、価格、開発者情報を掲載。',
          '[Arbiter公式サイト(askarbiter.ai)](https://www.askarbiter.ai/) — 製品概要と機能紹介。',
          '[App StoreのLoci](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — 比較対象として、クロスプラットフォーム対応のオンデバイスAIアプリ。',
          '[Private LLM公式サイト](https://privatellm.app/en) — 比較対象として、より大きなモデルライブラリを持つApple専用のローカルLLMアプリ。',
          '[Arbiterのプライバシーポリシー](https://www.askarbiter.ai/privacy/) — データの扱いとWeb検索（英語）。',
          '[Arbiterのドキュメント](https://www.askarbiter.ai/documentation) — Macサーバー、ローカル接続、モデルカタログ（英語）。',
          '[LM Studio：ローカルネットワークでの公開](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — パソコン側の設定（英語）。',
          '[Ollama FAQ](https://docs.ollama.com/faq) — OLLAMA_HOSTによるネットワーク接続（英語）。',
          '[LM Studio：LocallyとLM Link](https://lmstudio.ai/blog/locally-lm-link) — 遠隔接続の代替手段（英語）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Lociレビュー:iPhone、Android、iPad、Macで使えるプライベートオフラインAI](/ja/power-local-llm/loci-ai-review-offline-local-ai) — Arbiterと比較するためのクロスプラットフォーム対応オンデバイスAIアプリ。',
          '[2026年版iPhone向けローカルLLMアプリ総まとめ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — PocketPal AI、Private LLM、Apple Intelligenceを含むiPhoneアプリ総合ガイド。',
          '[2026年版モバイルLLMモデル比較:Phi-4 Mini vs Gemma 4 vs SmolLM](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Arbiterが対応するのと同じモデルファミリーを扱う、モデルレイヤーの関連記事。',
          '[タブレットでローカルLLMを実行する方法:iPadとAndroid(2026年版)](/ja/power-local-llm/run-ai-on-tablet-ipad-android) — タブレットにおけるオンデバイス・リモート推論に焦点を当てたデバイス別ガイド。',
          '[2026年版ローカルLLMソフトウェアディレクトリ](/ja/directory) — 全プラットフォームを網羅した総合アプリ・ツールディレクトリ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Arbiter Local AI Chatレビュー(2026年):iPhone向けプライベートオフラインAI',
      'description': 'Arbiterレビュー:プライバシー重視のオフラインAIチャットアプリはiPhoneで使う価値があるか?オンデバイスモデル、文書要約、LM Studio/Ollama連携、必要なハードウェア、料金を解説。',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'ja',
      'url': 'https://www.promptquorum.com/ja/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiterは、Jordan Stone氏が開発した、プライベートなオンデバイスAIチャットのための無料iPhoneアプリです。オープンソースモデル(Gemma、Llama、DeepSeek、Qwen、Mistral)をローカルで実行するか、LM Studio、Ollama、Arbiter for Mac経由で自分のPCやMac上のより大きなモデルに接続します。',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'Arbiterをプライベートなオフラインチャットと文書要約に使うか検討しているiPhoneユーザー' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'オンデバイスAI' },
        { '@type': 'Thing', 'name': 'ローカルLLMアプリ' },
        { '@type': 'Thing', 'name': 'モバイルプライバシー' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ja/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-zh.webp',
    title: 'Arbiter Local AI Chat 评测：iPhone 隐私离线 AI 应用',
    seoTitle: 'Arbiter AI 评测：iPhone 隐私离线聊天应用',
    intro:
      'Arbiter 由 Jordan Stone 开发，是一款专注隐私的 iPhone AI 助手，核心理念很简单：根据开发者的说法，你的对话内容不会离开你的设备。你可以在 iPhone 上下载并运行轻量级开源模型（Gemma、Llama、DeepSeek、Qwen、Mistral），也可以通过 LM Studio、Ollama 或独立的"Arbiter for Mac"配套应用，连接运行在你自己电脑或 Mac 上的更强大模型。开发者称应用没有账号系统，也不收集数据——设计上，你的对话以及上传用于摘要的文档都保留在你正在使用的设备上。对于正在比较设备端聊天应用的人来说，实际要问的问题是：Arbiter 在 iPhone 级别的硬件上能力是否足够作为日常主力应用，还是更适合作为连接更大模型的隐私前端。对于 2026 年 11 月 16 日发布的当前版本 0.3.0，有两点需要说明：Arbiter 也可在 iPad 和 Mac 上运行；可选的网页搜索默认关闭，开启后会把搜索词发送到开发者运营的服务器。',
    metaDescription:
      'Arbiter 评测：这款注重隐私的离线 AI 聊天应用在 iPhone 上是否值得使用？涵盖设备端模型、文档摘要、连接 LM Studio/Ollama、硬件要求与价格。',
    twitterDescription:
      'Arbiter 评测：在 iPhone、iPad 或 Mac 上运行开源模型，可导入 GGUF 和 MLX，或连接 LM Studio、Ollama、Arbiter for Mac。无需账号，网页搜索可选。',
    audience:
      '正在考虑是否使用 Arbiter 进行私密离线 AI 聊天和文档摘要的 iPhone 用户——涵盖设备端模型支持、硬件要求、连接桌面推理工具的方式，以及与其他移动端本地 AI 应用的对比。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: '前往 App Store 获取 Arbiter →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai 评测',
      'arbiter 本地 ai 聊天',
      'arbiter ios 应用',
      'arbiter 离线 ai iphone',
      'arbiter 对比 private llm',
      'arbiter 本地大模型 iphone',
      'arbiter 隐私 ai 应用',
      'iphone 本地运行 ai arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**如果你想要一款免费、无需账号的聊天应用，让对话和文档留在自己的设备上，并可在需要时调用自己电脑上的更大模型，Arbiter 最值得考虑。** 它支持 iPhone、iPad 和 Mac；若要在 iPhone 上流畅运行，开发者建议使用 iPhone 13 Pro 或更新机型，或至少 6GB 内存。开发者称其目录包含 44 个模型，包括 Gemma、Llama、DeepSeek、Qwen、Mistral、Phi 和 Granite；0.3.0 版本新增 Hugging Face 搜索以及 GGUF、MLX 导入。它还能在本地网络中连接 LM Studio、Ollama 或 Arbiter for Mac。应用内购买是可选打赏。需要 Android 或 Windows 的用户应选择其他应用。',
    quickAnswerTop: {
      zh: {
        question: '在 iPhone 上进行私密离线 AI 对话，应该用 Arbiter 吗？',
        answer:
          '如果你想在 iPhone、iPad 或 Mac 上用一款免费、无需账号的应用进行本地 AI 聊天和文档摘要，并能连接自己电脑上的更大模型，可以选择 Arbiter。如果你需要 Android 或 Windows、在家庭网络之外访问电脑，或需要最大型云端模型的推理能力，则不适合。',
        bullets: [
          '免费，无订阅。应用内购买是可选打赏，美国区 App Store 为 1.99 至 19.99 美元。',
          '无需账号。开发者称聊天和文档保存在你的设备上；可选的网页搜索会把搜索词发送到开发者的搜索服务器。',
          '开发者称目录中有 44 个模型，并支持 Hugging Face 搜索和 GGUF、MLX 导入；可连接 LM Studio、Ollama 或 Arbiter for Mac。',
          '推荐 iPhone 硬件：iPhone 13 Pro 或更新机型，或至少 6GB 内存；App Store 要求 iOS 18.4 或更高版本。',
          '支持 iPhone、iPad 和 Mac，没有 Android 或 Windows 版本。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'Arbiter 是什么', anchor: 'what-is-arbiter' },
      { label: 'Arbiter 中本地 AI 的工作原理', anchor: 'how-local-ai-works' },
      { label: '功能特点', anchor: 'features' },
      { label: '硬件要求与价格', anchor: 'hardware-and-pricing' },
      { label: '优缺点对比', anchor: 'tradeoffs' },
      { label: 'Arbiter 与其他应用对比', anchor: 'vs-alternatives' },
      { label: '适合谁使用 Arbiter', anchor: 'who-should-use' },
      { label: '不适合谁使用 Arbiter', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '参考来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        items: [
          'Arbiter 是一款免费的 iPhone 设备端 AI 聊天应用，由 Jordan Stone 开发，定位为隐私优先：无账号、无服务器、不收集数据。这是开发者的说明；可选的网页搜索是例外。',
          '可在本地运行 Gemma、Llama、DeepSeek、Qwen、Mistral 等开源模型，从 0.3.0 版本起还能导入自己的 GGUF 文件和 MLX 文件夹。',
          '你还可以通过 LM Studio、Ollama，或独立的"Arbiter for Mac"配套应用，连接运行在自己电脑或 Mac 上的更强大模型，而不是使用第三方云端 API。',
          '可以上传文档以获取摘要和关键信息提取，处理过程在设备上完成。',
          '推荐硬件：iPhone 13 Pro 或更新机型，或任何配备至少 6GB 内存的设备，以获得流畅表现。',
          '价格：免费，无订阅；应用内购买是可选打赏。类别：效率。',
          '平台：iPhone、iPad 和 Mac。没有 Android 或 Windows 版本。',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Arbiter 是什么',
        content: [
          'Arbiter 是一款注重隐私的离线 AI 助手，由 Jordan Stone 开发，在 App Store 上名为“Arbiter - Local AI Chat”，官网为 [askarbiter.ai](https://www.askarbiter.ai/)。应用免费，属于效率类别，当前版本为 2026 年 11 月 16 日发布的 0.3.0，支持 iPhone、iPad 和 Mac。',
          '其核心设计理念是：Arbiter 既不要求账号，也不依赖 Arbiter 自己的服务器来处理你的对话——它要么直接在你的 iPhone 上运行模型，要么连接运行在你自己控制的硬件（你的电脑或 Mac）上的模型。开发者的表述是：对话内容不会离开设备——无论是你的手机，还是你连接的那台电脑。例外是可选的网页搜索：开启后，搜索词会发送到由开发者运营的 search.askarbiter.ai。',
          '模型支持以轻量级开源系列为核心：Gemma、Llama、DeepSeek、Qwen 和 Mistral。这些模型系列在大多数本地大模型应用和工具中都有使用，这意味着实际的能力上限取决于你的 iPhone（或所连接的电脑）能运行多大的模型，而不是取决于某个 Arbiter 专有模型。开发者列出 44 个模型，其中 24 个为 GGUF 格式、20 个为 MLX 格式，包括视觉模型和推理模型。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter 是一款免费的 iPhone 应用，可在设备端运行开源语言模型，或连接你自己电脑/Mac 上更强大的模型，无需账号。可选的网页搜索使用开发者运营的服务器。',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiter 让你像使用云端聊天机器人一样在 iPhone 上与 AI 对话，不同的是对话内容留在你的手机（或你自己的电脑）上，而不会被发送到某家公司的服务器。',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Arbiter 中本地 AI 的工作原理',
        content: [
          'Arbiter 提供两种 AI 聊天路径，都旨在让数据不经过第三方服务器：',
        ],
        items: [
          '**设备端模型** —— 直接在应用内下载一个轻量级开源模型（Gemma、Llama、DeepSeek、Qwen 或 Mistral），在你的 iPhone 上进行推理。模型下载完成后无需联网即可使用，也没有第三方服务器能看到你的对话。以上适用于关闭网页搜索时。',
          '**连接更强大的桌面端模型** —— 如果设备端模型能力不足以完成某项任务，Arbiter 可以通过 LM Studio 或 Ollama 等工具，连接运行在你自己电脑或 Mac 上的模型，也可以通过独立的"Arbiter for Mac"配套应用连接。推理过程发生在你自己控制的电脑上，手机只作为交互界面。这样就避免了要么只能使用手机能运行的模型，要么必须把提示词发送给云端 API 的取舍。',
          '**文档摘要** —— 你可以在设备上上传文档，让 Arbiter 生成摘要并提取关键信息，而无需先把文件上传到云服务。',
          '**设置电脑连接** — 手机和电脑需处于同一网络。在 LM Studio 的服务器设置中启用“Serve on Local Network”。Ollama 默认只接受本机访问，需把环境变量 OLLAMA_HOST 设为 0.0.0.0。然后在 Arbiter 中填写电脑的主机地址和端口。向网络开放任一服务器后，同一网络中的其他设备也能访问，因此只应在可信网络中这样做，并在可用时开启身份验证。',
          '**用 Arbiter for Mac 作服务器** — 在 Mac 上安装一个 MLX 模型，打开 Serve Model 并启动服务器（默认端口 8080）。开发者文档说明该服务器没有内置身份验证，因此只应在可信网络中使用。',
        ],
        note: 'App Store 页面要求 iPhone 使用 iOS 18.4 或更高版本，Mac 使用 macOS 15 或更高版本。下载大小因模型而异，下载前请在应用内查看。',
      },
      features: {
        id: 'features',
        title: '功能特点',
        items: [
          '**本地模型聊天。** 在 iPhone 上下载并运行 Gemma、Llama、DeepSeek、Qwen 或 Mistral，模型下载完成后即可完全离线聊天。',
          '**连接桌面端获取更强模型。** 连接运行在你自己电脑或 Mac 上的 LM Studio 或 Ollama，或连接"Arbiter for Mac"配套应用，即可使用比 iPhone 单机运行更强大的模型，同时推理仍在你自己控制的硬件上进行。',
          '**文档摘要。** 在设备上上传文档，获取摘要和关键信息，处理过程在设备端完成，而非通过云端上传。',
          '**无需账号。** 没有注册、登录或账号系统——打开应用即可直接使用。',
          '**不收集数据（据开发者说明）。** 开发者表示，对话内容不会离开设备，Arbiter 也不运营自己的服务器来处理或存储你的聊天记录。隐私政策称，应用不会向开发者发送使用分析数据。',
          '**自带模型。** 在应用内搜索 Hugging Face，或导入设备上已有的兼容 GGUF 文件和 MLX 文件夹。',
          '**图像。** 可让视觉模型识别照片，并用 Stable Diffusion 在设备上生成图片。',
          '**更多文件类型。** 可附加 PDF、DOCX、RTF、HTML、Markdown、CSV、JSON、代码和文本文件。',
          '**工具与附加功能。** 连接 MCP 服务器、按消息开启网页搜索、在支持的设备上使用 Apple Foundation Model、通过 Siri 快捷指令提问，并在自己的硬件上测试模型性能。',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: '硬件要求与价格',
        columns: ['项目', 'Arbiter 官方说明', '实际使用意义'],
        rows: [
          {
            '项目': '最低推荐硬件',
            'Arbiter 官方说明': 'iPhone 13 Pro 或更新机型，或任何配备至少 6GB 内存的设备，以获得流畅表现。',
            '实际使用意义': 'App Store 页面提示，较旧或内存较小的 iPhone 可能出现内存问题或闪退。此时可改用更小的模型或连接电脑。',
          },
          {
            '项目': '平台',
            'Arbiter 官方说明': '据 App Store 页面：iPhone 和 iPad（iOS 18.4 或更高）以及 Mac（macOS 15 或更高）。',
            '实际使用意义': '没有 Android 或 Windows 版本。在 Mac 上，Arbiter 可自行运行模型，也可通过本地网络提供给 iPhone 使用。',
          },
          {
            '项目': '价格',
            'Arbiter 官方说明': '免费。应用内购买是可选打赏：1.99、4.99、9.99 和 19.99 美元（美国区 App Store）。类别：效率。',
            '实际使用意义': '无需付费即可使用，也没有订阅。各国商店价格不同。',
          },
          {
            '项目': '设备端模型所需存储空间',
            'Arbiter 官方说明': '开发者未详细说明。',
            '实际使用意义': 'Gemma、Llama、DeepSeek、Qwen 和 Mistral 系列的开源模型，体积通常在每个模型约 1–5GB 之间，具体取决于参数量和量化方式。如果计划同时保留多个已下载模型，请为 iPhone 存储空间预留相应余量。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '优缺点对比',
        columns: ['优势', '实际使用体验', '局限性/注意事项'],
        rows: [
          {
            '优势': '设计上注重隐私',
            '实际使用体验': '无需账号，也无使用分析；开发者称聊天和文件保留在设备上，或发送到你所连接的电脑。',
            '局限性/注意事项': '本评测依据开发者的说明，而非独立审计。可选的网页搜索会把搜索词发送到开发者服务器，涉及敏感话题时请保持关闭。',
          },
          {
            '优势': '模型下载后可完全离线使用',
            '实际使用体验': '设备端聊天使用 Gemma、Llama、DeepSeek、Qwen 或 Mistral，设置完成后无需联网即可运行。',
            '局限性/注意事项': '首次安装应用及下载模型需要联网。连接 LM Studio、Ollama 或 Arbiter for Mac，则需要手机与电脑之间的网络连接。',
          },
          {
            '优势': '无需持续付费',
            '实际使用体验': '免费下载，无订阅；应用内购买是可选打赏。',
            '局限性/注意事项': '设备端推理会消耗 iPhone 的电量和处理能力；在较旧或内存较小的设备上，较大的模型可能运行较慢。',
          },
          {
            '优势': '无需云端 API 即可使用更强模型',
            '实际使用体验': '连接 LM Studio、Ollama 或 Arbiter for Mac，可以使用比 iPhone 单机更大、更强的模型，同时推理仍在你自己拥有的硬件上进行。',
            '局限性/注意事项': '需要一台内存/显卡足够、并已提前配置好 LM Studio、Ollama 或 Arbiter for Mac 的电脑或 Mac——对于没有合适电脑的用户来说，这并非零配置的方案。',
          },
          {
            '优势': '设备端文档摘要',
            '实际使用体验': '无需将文件上传到云服务，即可获取文档的摘要和关键信息。',
            '局限性/注意事项': '摘要质量取决于所选模型，以及其上下文窗口能容纳多少文本。',
          },
          {
            '优势': '模型选择丰富',
            '实际使用体验': '开发者称目录含 44 个模型，并支持 Hugging Face 搜索和 GGUF、MLX 导入。',
            '局限性/注意事项': '并非所有模型都能放进手机内存，超大文件可能无法加载。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter 与其他应用对比',
        columns: ['应用', '适合场景', '设置难度', '平台侧重', '主要局限'],
        rows: [
          {
            '应用': 'Arbiter',
            '适合场景': '想要本地聊天、并可调用自己 PC 或 Mac 上更大模型的苹果用户',
            '设置难度': '设备端聊天几乎无需设置；连接 LM Studio/Ollama/Arbiter for Mac 需要更多配置',
            '平台侧重': 'iPhone、iPad 和 Mac',
            '主要局限': '没有 Android 或 Windows 应用；与电脑的连接走本地网络',
          },
          {
            '应用': '[Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai)',
            '适合场景': '低门槛、跨平台的私密聊天',
            '设置难度': '极简（下载即可聊天）',
            '平台侧重': 'iPhone/iPad/Android/Mac/Windows（5 个平台）',
            '主要局限': '约 10 个模型的精选库；未见 GGUF 导入说明',
          },
          {
            '应用': 'Private LLM',
            '适合场景': '希望获得高级模型选择的苹果生态用户',
            '设置难度': '中等偏低（一次性购买，需下载模型）',
            '平台侧重': 'iPhone/iPad/Mac（仅限苹果设备）',
            '主要局限': '仅限苹果设备；需要了解量化格式',
          },
          {
            '应用': 'PocketPal AI',
            '适合场景': '希望完全掌控 GGUF 导入和模型选择的用户',
            '设置难度': '中等（免费，但需要自行获取模型文件）',
            '平台侧重': 'iPhone、iPad 和 Android',
            '主要局限': '需要熟悉 GGUF 文件并手动选择模型',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '适合场景': '想在任何地方访问自己电脑的 LM Studio 用户',
            '设置难度': '低（应用免费，另需在 LM Studio 中设置 LM Link）',
            '平台侧重': 'iPhone、iPad 和 Mac',
            '主要局限': '远程访问围绕 LM Studio 设计；没有 Android 或 Windows 应用',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用 Arbiter',
        items: [
          '**希望无需账号进行私密聊天的 iPhone 用户。** 无需注册步骤——打开应用即可与设备端模型开始对话。',
          '**偶尔需要更强模型的用户。** 连接 LM Studio、Ollama 或 Arbiter for Mac，可以在设备端模型能力不够时，调用自己电脑上更强大的模型，而无需把提示词发送给第三方云端 API。',
          '**希望在不上传云端的情况下获取文档摘要的用户。** 在设备上上传文件，即可获得摘要和关键信息。',
          '**注重预算的用户。** 免费，附带可选的应用内购买——无需强制订阅即可试用。',
          '**拥有 iPhone 13 Pro 或更新机型（或 6GB 以上内存设备）的用户。** 这是开发者推荐的、能获得流畅设备端表现的硬件范围。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合谁使用 Arbiter',
        items: [
          '**Android 或 Windows 用户。** Arbiter 只能在苹果设备上运行。',
          '**期望纯设备端就能获得云端级前沿推理能力的用户。** 在 iPhone 上运行的 Gemma、Llama、DeepSeek、Qwen 和 Mistral 系列设备端模型，与其他任何手机端本地 AI 应用一样，都受到参数量的上限限制；要使用最大的模型，仍需连接电脑或使用云服务。',
          '**使用低于推荐硬件档位的旧款 iPhone 用户。** 早于 iPhone 13 Pro，或内存低于 6GB 的设备，在设备端可能表现较慢。',
          '**想在任何地方访问家中电脑的用户。** Arbiter 的电脑连接是针对本地网络说明的。LM Studio 的 [Locally 应用搭配 LM Link](https://lmstudio.ai/blog/locally-lm-link) 专为远程访问设计。',
          '**处理高度敏感信息、需要经过独立审计的隐私承诺的用户。** Arbiter 的无账号、无服务器、不收集数据定位，是开发者自述的设计——在用于机密工作之前，请查看 App Store 页面上当前的隐私政策。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Arbiter - Local AI Chat 是什么？',
            a: 'Arbiter 是一款由 Jordan Stone 开发、专注隐私的 iPhone 离线 AI 助手。你可以在 iPhone 上下载并本地运行轻量级开源模型（Gemma、Llama、DeepSeek、Qwen、Mistral），也可以通过 LM Studio、Ollama 或"Arbiter for Mac"配套应用，连接运行在自己电脑或 Mac 上的更强大模型。',
          },
          {
            q: 'Arbiter 真的私密吗？',
            a: '开发者称没有账号、不收集数据，对话保留在你的设备或所连接的电脑上。可选的网页搜索是本地处理的例外：搜索词会发送到开发者的搜索服务器。本评测依据开发者说明，而非独立审计。',
          },
          {
            q: 'Arbiter 在没有网络连接的情况下能用吗？',
            a: '设备端聊天可以：模型（Gemma、Llama、DeepSeek、Qwen 或 Mistral）下载到 iPhone 后，聊天无需联网即可使用。下载应用和首次下载模型需要联网，连接 LM Studio、Ollama 或 Arbiter for Mac 则需要手机与电脑之间的网络连接。',
          },
          {
            q: '要流畅运行 Arbiter，需要什么样的 iPhone？',
            a: '开发者建议使用 iPhone 13 Pro 或更新机型，或至少 6GB 内存的设备。App Store 要求 iOS 18.4 或更高版本，并提示旧设备可能出现内存问题或闪退。',
          },
          {
            q: 'Arbiter 支持哪些 AI 模型？',
            a: '开发者列出 44 个模型，包括 Gemma、Llama、DeepSeek、Qwen、Mistral、Phi 和 Granite。0.3.0 版本还新增 Hugging Face 搜索，以及导入自己的 GGUF 文件和 MLX 文件夹。支持的设备上还可使用 Apple Foundation Model。',
          },
          {
            q: '连接 LM Studio 或 Ollama 是如何工作的？',
            a: '在电脑上运行 LM Studio 或 Ollama，允许本地网络访问（LM Studio 启用“Serve on Local Network”，Ollama 设置 OLLAMA_HOST 变量），再在 Arbiter 中填写主机和端口。模型在电脑上运行，手机只是聊天界面。两台设备需在同一网络。',
          },
          {
            q: 'Arbiter 收费吗？',
            a: '下载免费，没有订阅。应用内购买是可选打赏：美国区 App Store 为 1.99、4.99、9.99 和 19.99 美元。',
          },
          {
            q: 'Arbiter 能总结文档吗？',
            a: '可以。你可以附加 PDF、DOCX、RTF、HTML、Markdown、CSV、JSON、代码和文本文件，让它总结或提取要点。由当前对话的模型处理，在设备上或所连接的电脑上完成。',
          },
          {
            q: 'Arbiter 有 Android 或 Windows 版本吗？',
            a: '没有。Arbiter 支持 iPhone、iPad 和 Mac，开发者未提供 Android 或 Windows 版本。',
          },
          {
            q: 'Arbiter 与 Loci 或 Private LLM 相比如何？',
            a: 'Loci 覆盖 iPhone、iPad、Android、Mac 和 Windows，提供精选模型库。Private LLM 仅限苹果平台，称有 140 多个模型，一次性买断。Arbiter 仅限苹果平台、免费，可导入 GGUF 和 MLX，并在本地网络中连接 LM Studio、Ollama 或 Arbiter for Mac。',
          },
          {
            q: 'Arbiter 的网页搜索会把数据发到设备之外吗？',
            a: '开启后会。网页搜索默认关闭，需按消息开启；开发者文档称只有搜索词（而非整段对话）会发送到 search.askarbiter.ai。',
          },
          {
            q: 'Arbiter 有用户评价吗？',
            a: '美国区 App Store 显示 18 个评分，平均 4.7 分（满分 5 分）。样本很小，只能作为早期参考。PromptQuorum 未测试过该应用。',
          },
          {
            q: '出门在外能用 Arbiter 连接自己的电脑吗？',
            a: '开发者只说明了本地网络下的电脑连接。如需外部访问，LM Studio 在其 Locally 应用中提供 LM Link，LM Studio 称其为端到端加密。',
          },
          {
            q: '使用 Arbiter 还需要考虑个人信息保护法规吗？',
            a: '需要。本地处理减少了向第三方传输数据，但并不意味着自动符合《个人信息保护法》等规定；网页搜索和模型下载仍会联网。请阅读隐私政策，商业用途应咨询法律专业人士。',
          },
          {
            q: 'Arbiter 适合企业使用吗？',
            a: '对于数据应留在公司设备上的简单内部任务，可以考虑。部署前，IT 部门应检查隐私政策、无身份验证的 Mac 服务器以及内部制度；本评测依据开发者公开说明，并非安全审计。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '如果你使用苹果设备，想要免费、无需账号的本地 AI 聊天和文档摘要，并通过 LM Studio、Ollama 或 Arbiter for Mac 调用自己电脑上的更大模型，Arbiter 值得安装。0.3.0 版本补上了一个缺口：现在可以导入自己的 GGUF 和 MLX 模型。局限也很明确：没有 Android 或 Windows 版本，电脑连接面向本地网络，Mac 服务器没有内置身份验证。隐私保障依赖开发者的说明，可选的网页搜索会离开设备。需要 Android 或 Windows 可看 Loci；苹果用户若想深入控制量化，可对比 Private LLM。',
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Arbiter - Local AI Chat（App Store 官方页面）](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) —— 官方页面，分类、价格、开发者信息。',
          '[Arbiter 官方网站（askarbiter.ai）](https://www.askarbiter.ai/) —— 产品概述与功能介绍。',
          '[Loci（App Store 页面）](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) —— 作为对比，一款跨平台设备端 AI 应用。',
          '[Private LLM 官方网站](https://privatellm.app/en) —— 作为对比，一款仅限苹果设备、模型库更大的本地大模型应用。',
          '[Arbiter 隐私政策](https://www.askarbiter.ai/privacy/) — 数据处理与网页搜索（英文）。',
          '[Arbiter 文档](https://www.askarbiter.ai/documentation) — Mac 服务器、本地网络与模型目录（英文）。',
          '[LM Studio：在本地网络提供服务](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — 电脑端设置（英文）。',
          '[Ollama 常见问题](https://docs.ollama.com/faq) — 用 OLLAMA_HOST 开放网络访问（英文）。',
          '[LM Studio：Locally 与 LM Link](https://lmstudio.ai/blog/locally-lm-link) — 远程访问替代方案（英文）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Loci AI 评测：iPhone、Android、iPad 和 Mac 上的私密离线 AI](/zh/power-local-llm/loci-ai-review-offline-local-ai) —— 一款可与 Arbiter 对比的跨平台设备端 AI 应用。',
          '[2026 年 iPhone 最佳本地大模型应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) —— iPhone 应用综合盘点，包括 PocketPal AI、Private LLM 和 Apple Intelligence。',
          '[2026 年最佳移动端 LLM 模型：Phi-4 Mini 对比 Gemma 4 对比 SmolLM](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm) —— 模型层面的配套文章，涵盖 Arbiter 支持的相同模型系列。',
          '[在平板上运行本地大模型：iPad 与 Android（2026）](/zh/power-local-llm/run-ai-on-tablet-ipad-android) —— 聚焦设备端与远程推理的平板指南。',
          '[2026 年本地大模型软件目录](/zh/directory) —— 覆盖所有平台的综合应用与工具目录。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Arbiter Local AI Chat 评测（2026）：iPhone 隐私离线 AI 应用',
      'description': 'Arbiter 评测：这款注重隐私的离线 AI 聊天应用在 iPhone 上是否值得使用？涵盖设备端模型、文档摘要、连接 LM Studio/Ollama、硬件要求与价格。',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'zh',
      'url': 'https://www.promptquorum.com/zh/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter 是一款免费的 iPhone 设备端私密 AI 聊天应用，由 Jordan Stone 开发。它可以本地运行开源模型（Gemma、Llama、DeepSeek、Qwen、Mistral），也可以通过 LM Studio、Ollama 或 Arbiter for Mac 连接自己电脑或 Mac 上的更强模型。',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': '正在考虑是否使用 Arbiter 进行私密离线 AI 聊天和文档摘要的 iPhone 用户' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': '设备端 AI' },
        { '@type': 'Thing', 'name': '本地大模型应用' },
        { '@type': 'Thing', 'name': '移动端隐私' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/zh/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-ar.webp',
    title: 'مراجعة Arbiter Local AI Chat: ذكاء اصطناعي خاص وغير متصل بالإنترنت لآيفون',
    seoTitle: 'مراجعة Arbiter: دردشة AI خاصة وغير متصلة لآيفون',
    intro:
      'تطبيق Arbiter، الذي طوّره Jordan Stone، هو مساعد ذكاء اصطناعي يضع الخصوصية أولاً لآيفون، ويقوم على فكرة واحدة بحسب المطوّر: محادثاتك لا تغادر جهازك أبداً. يمكنك تنزيل وتشغيل نماذج مفتوحة المصدر خفيفة الوزن (Gemma وLlama وDeepSeek وQwen وMistral) مباشرة على آيفون، أو الاتصال بنماذج أقوى تعمل على جهاز الكمبيوتر أو Mac الخاص بك عبر أدوات مثل LM Studio أو Ollama أو تطبيق "Arbiter for Mac" المرافق المنفصل. وفق المطوّر لا توجد حسابات ولا جمع بيانات، والتطبيق مصمم بحيث تبقى المحادثات، وأي مستندات ترفعها للتلخيص، على الجهاز الذي تستخدمه. السؤال العملي لأي شخص يقارن تطبيقات الدردشة على الجهاز هو ما إذا كان Arbiter يقدّم قدرات كافية على أجهزة بمستوى آيفون ليكون خياراً يومياً حقيقياً، أم أن أفضل استخدام له هو كواجهة خاصة لنماذج أكبر تعمل في مكان آخر. وهناك توضيحان بشأن الإصدار الحالي 0.3.0 الصادر في 16 نوفمبر 2026: يعمل Arbiter أيضًا على iPad وMac، والبحث في الويب اختياري ومعطّل افتراضيًا ويرسل عبارة البحث إلى خادم يشغّله المطوّر.',
    metaDescription:
      'مراجعة Arbiter: هل يستحق تطبيق الدردشة بالذكاء الاصطناعي غير المتصل هذا الذي يضع الخصوصية أولاً استخدامه على آيفون؟ نماذج على الجهاز، تلخيص المستندات، الاتصال بـLM Studio/Ollama، متطلبات الجهاز، والتسعير.',
    twitterDescription:
      'مراجعة Arbiter: نماذج مفتوحة على iPhone أو iPad أو Mac، واستيراد GGUF وMLX، أو الاتصال بـ LM Studio أو Ollama أو Arbiter for Mac. دون حساب، والبحث في الويب اختياري.',
    audience:
      'مستخدمو آيفون الذين يقررون ما إذا كانوا سيستخدمون Arbiter لدردشة ذكاء اصطناعي خاصة وغير متصلة وتلخيص المستندات — يغطي دعم النماذج على الجهاز، متطلبات الجهاز، الاتصال بأدوات الاستدلال على سطح المكتب، ومقارنته بتطبيقات الذكاء الاصطناعي المحلي الأخرى للجوال.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'احصل على Arbiter من App Store ←', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai review',
      'arbiter local ai chat',
      'arbiter ios app',
      'arbiter offline ai iphone',
      'arbiter vs private llm',
      'arbiter local llm iphone',
      'arbiter privacy ai app',
      'run local ai on iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**يكون Arbiter خيارًا مقنعًا إذا أردت تطبيق دردشة مجانيًا بلا حساب يُبقي محادثاتك ومستنداتك على أجهزتك، مع إمكانية استخدام نماذج أكبر على حاسوبك.** يعمل على iPhone وiPad وMac، وللأداء السلس على iPhone يوصي المطوّر بجهاز iPhone 13 Pro أو أحدث، أو بذاكرة RAM لا تقل عن 6 جيجابايت. ووفق المطوّر يضم الدليل 44 نموذجًا منها Gemma وLlama وDeepSeek وQwen وMistral وPhi وGranite، ويضيف الإصدار 0.3.0 البحث في Hugging Face واستيراد ملفات GGUF وMLX. كما يتصل عبر شبكتك المحلية بـ LM Studio أو Ollama أو Arbiter for Mac. عمليات الشراء داخل التطبيق إكراميات اختيارية. إذا كنت تحتاج إلى Android أو Windows فاختر تطبيقًا آخر.',
    quickAnswerTop: {
      ar: {
        question: 'هل يجب أن أستخدم Arbiter للذكاء الاصطناعي الخاص وغير المتصل على آيفون؟',
        answer:
          'استخدم Arbiter إذا أردت تطبيقًا مجانيًا بلا حساب لدردشة ذكاء اصطناعي محلية وتلخيص المستندات على iPhone أو iPad أو Mac، مع خيار الاتصال بنماذج أكبر على حاسوبك. تجنّبه إذا احتجت إلى Android أو Windows، أو الوصول إلى حاسوبك من خارج شبكتك، أو قدرة الاستدلال لدى أكبر النماذج السحابية.',
        bullets: [
          'مجاني بلا اشتراك. عمليات الشراء داخل التطبيق إكراميات اختيارية من 1.99 إلى 19.99 دولارًا أمريكيًا (متجر App Store الأمريكي).',
          'بلا حساب. وفق المطوّر تبقى المحادثات والمستندات على أجهزتك، أما البحث الاختياري في الويب فيرسل العبارة إلى خادم البحث التابع له.',
          'دليل يضم 44 نموذجًا وفق المطوّر، مع البحث في Hugging Face واستيراد GGUF أو MLX، والاتصال بـ LM Studio أو Ollama أو Arbiter for Mac.',
          'العتاد الموصى به لـ iPhone: ‏iPhone 13 Pro أو أحدث، أو ذاكرة لا تقل عن 6 جيجابايت؛ ويشترط App Store نظام iOS 18.4 أو أحدث.',
          'يعمل على iPhone وiPad وMac. لا يوجد إصدار لـ Android أو Windows.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو Arbiter', anchor: 'what-is-arbiter' },
      { label: 'كيف يعمل الذكاء الاصطناعي المحلي في Arbiter', anchor: 'how-local-ai-works' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'متطلبات الجهاز والتسعير', anchor: 'hardware-and-pricing' },
      { label: 'المفاضلات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'Arbiter مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم Arbiter', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم Arbiter', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'الملخص السريع',
        isTldr: true,
        items: [
          'Arbiter تطبيق مجاني لآيفون للدردشة بالذكاء الاصطناعي على الجهاز، طوّره Jordan Stone، ويُوضع في إطار الخصوصية أولاً: لا حسابات، لا خوادم، لا جمع بيانات. هذا ما يصرّح به المطوّر، والبحث الاختياري في الويب هو الاستثناء.',
          'يشغّل محليًا نماذج مفتوحة منها Gemma وLlama وDeepSeek وQwen وMistral، ومنذ الإصدار 0.3.0 يمكنك استيراد ملفات GGUF ومجلدات MLX الخاصة بك.',
          'يمكنك أيضاً الاتصال بنماذج أقوى تعمل على جهاز الكمبيوتر أو Mac الخاص بك عبر LM Studio أو Ollama أو تطبيق "Arbiter for Mac" المرافق المنفصل، بدلاً من واجهة برمجة تطبيقات سحابية من طرف ثالث.',
          'يمكنك رفع مستندات للحصول على ملخصات ورؤى رئيسية، تتم معالجتها على الجهاز.',
          'الجهاز الموصى به: آيفون 13 Pro أو أحدث، أو أي جهاز بذاكرة وصول عشوائي لا تقل عن 6 جيجابايت، لأداء سلس.',
          'السعر: مجاني بلا اشتراك، وعمليات الشراء داخل التطبيق إكراميات اختيارية. الفئة: الإنتاجية.',
          'المنصات: iPhone وiPad وMac. لا يوجد إصدار لـ Android أو Windows.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'ما هو Arbiter',
        content: [
          'Arbiter مساعد ذكاء اصطناعي يعمل دون إنترنت ويركّز على الخصوصية، طوّره Jordan Stone، وهو مدرج في App Store باسم "Arbiter - Local AI Chat" وله موقع على [askarbiter.ai](https://www.askarbiter.ai/). التطبيق مجاني ضمن فئة الإنتاجية، وإصداره الحالي 0.3.0 الصادر في 16 نوفمبر 2026، ويعمل على iPhone وiPad وMac.',
          'الخيار التصميمي الأساسي هو أن Arbiter لا يتطلب حساباً ولا يعتمد على خوادم Arbiter الخاصة لمعالجة محادثاتك: فهو إما يشغّل نموذجاً مباشرة على آيفون، أو يتصل بنموذج يعمل على جهاز تتحكم فيه أنت (جهاز الكمبيوتر أو Mac الخاص بك). موقف المطوّر المعلن هو أن المحادثات لا تغادر الجهاز أبداً — سواء كان هاتفك أو جهاز سطح المكتب الذي تتصل به. الاستثناء هو البحث الاختياري في الويب: عند تفعيله تُرسل عبارة البحث إلى search.askarbiter.ai الذي يشغّله المطوّر.',
          'يتمحور دعم النماذج حول عائلات مفتوحة المصدر خفيفة الوزن: Gemma وLlama وDeepSeek وQwen وMistral. وهذه هي نفس عائلات النماذج المستخدمة في معظم تطبيقات وأدوات LLM المحلية، ما يعني أن السقف العملي للجودة تحدده قدرة آيفون (أو جهاز سطح المكتب المتصل) على تشغيل نموذج كبير، وليس نموذجاً حصرياً خاصاً بـArbiter. يذكر المطوّر 44 نموذجًا، منها 24 بصيغة GGUF و20 بصيغة MLX، بينها نماذج رؤية ونماذج استدلال.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter تطبيق مجاني لآيفون يشغّل نماذج لغوية مفتوحة المصدر على الجهاز أو يتصل بنماذج أقوى على جهاز الكمبيوتر أو Mac الخاص بك، دون حساب. يستخدم البحث الاختياري في الويب خادمًا يشغّله المطوّر.',
          },
          {
            type: 'plain-terms',
            text:
              'يتيح لك Arbiter الدردشة مع الذكاء الاصطناعي على آيفون بنفس طريقة روبوت الدردشة السحابي، إلا أن المحادثة تبقى على هاتفك (أو على جهاز كمبيوتر تملكه) بدلاً من إرسالها إلى خوادم شركة ما.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'كيف يعمل الذكاء الاصطناعي المحلي في Arbiter',
        content: [
          'يقدّم Arbiter مسارين للدردشة بالذكاء الاصطناعي، صُمم كلاهما لإبقاء البيانات بعيداً عن خوادم أطراف ثالثة:',
        ],
        items: [
          '**النماذج على الجهاز** — نزّل نموذجاً مفتوح المصدر خفيف الوزن (Gemma أو Llama أو DeepSeek أو Qwen أو Mistral) مباشرة داخل التطبيق وشغّل الاستدلال على آيفون. لا حاجة لاتصال بالإنترنت بعد تنزيل النموذج، ولا يرى أي خادم طرف ثالث محادثتك. ينطبق ذلك عند إيقاف البحث في الويب.',
          '**الاتصال بنموذج أقوى على سطح المكتب** — إذا لم تكن جودة النموذج على الجهاز كافية لمهمة ما، يمكن لـArbiter الاتصال بنماذج تعمل على جهاز الكمبيوتر أو Mac الخاص بك عبر أدوات مثل LM Studio أو Ollama، أو عبر تطبيق "Arbiter for Mac" المرافق المنفصل. يحدث الاستدلال على جهاز سطح المكتب الذي تتحكم فيه؛ ويعمل الهاتف كواجهة. وهذا يتجنب المفاضلة بين الاقتصار على ما يمكن للهاتف تشغيله أو إرسال طلباتك إلى واجهة برمجة تطبيقات سحابية.',
          '**تلخيص المستندات** — يمكنك رفع مستندات على جهازك وجعل Arbiter يولّد ملخصات ويستخرج رؤى رئيسية، دون رفع الملف إلى خدمة سحابية أولاً.',
          '**إعداد الاتصال بالحاسوب** — يجب أن يكون الهاتف والحاسوب على الشبكة نفسها. في LM Studio فعّل خيار "Serve on Local Network" في إعدادات الخادم. أما Ollama فلا يستقبل افتراضيًا إلا من الحاسوب نفسه، لذا اضبط المتغير OLLAMA_HOST على 0.0.0.0. ثم أدخل عنوان المضيف والمنفذ في Arbiter. فتح أيٍّ من الخادمين على الشبكة يتيح لأجهزة أخرى فيها الوصول إليه، فافعل ذلك على شبكة موثوقة فقط وفعّل المصادقة إن توفرت.',
          '**Arbiter for Mac بوصفه خادمًا** — ثبّت نموذج MLX على جهاز Mac وافتح Serve Model وشغّل الخادم (المنفذ الافتراضي 8080). تذكر وثائق المطوّر أن الخادم بلا مصادقة مدمجة، فاستخدمه فقط على شبكة تثق بها.',
        ],
        note: 'تشترط صفحة App Store نظام iOS 18.4 أو أحدث على iPhone وmacOS 15 أو أحدث على Mac. يختلف حجم التنزيل بحسب النموذج، فتحقق منه داخل التطبيق قبل التنزيل.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        items: [
          '**دردشة بنموذج محلي.** نزّل وشغّل Gemma أو Llama أو DeepSeek أو Qwen أو Mistral مباشرة على آيفون لدردشة غير متصلة بالكامل بعد تنزيل النموذج.',
          '**الاتصال بسطح المكتب لنماذج أكبر.** اتصل بـLM Studio أو Ollama يعملان على جهاز الكمبيوتر أو Mac الخاص بك، أو بتطبيق "Arbiter for Mac" المرافق، للوصول إلى نماذج أقدر مما يستطيع آيفون وحده تشغيله — مع إبقاء الاستدلال على جهاز تتحكم فيه.',
          '**تلخيص المستندات.** ارفع مستنداً على جهازك واحصل على ملخص ورؤى رئيسية، تتم معالجتها على الجهاز بدلاً من رفع سحابي.',
          '**بلا حسابات.** لا يوجد تسجيل، أو تسجيل دخول، أو نظام حسابات — تفتح التطبيق وتبدأ استخدامه.',
          '**لا جمع بيانات، بحسب تصريحات المطوّر.** يصرّح المطوّر بأن المحادثات لا تغادر الجهاز أبداً، وأن Arbiter لا يشغّل خوادمه الخاصة لمعالجة أو تخزين محادثاتك. ووفق سياسة الخصوصية لا يرسل التطبيق بيانات تحليل الاستخدام إلى المطوّر.',
          '**نماذجك الخاصة.** ابحث في Hugging Face من داخل التطبيق أو استورد ملفات GGUF ومجلدات MLX المدعومة الموجودة على الجهاز.',
          '**الصور.** اسأل نماذج الرؤية عن الصور، وأنشئ صورًا على الجهاز باستخدام Stable Diffusion.',
          '**صيغ ملفات أكثر.** يمكن إرفاق ملفات PDF وDOCX وRTF وHTML وMarkdown وCSV وJSON والشيفرة والنصوص.',
          '**أدوات وإضافات.** الاتصال بخوادم MCP، وتفعيل البحث في الويب لكل رسالة، واستخدام Apple Foundation Model على الأجهزة المدعومة، والسؤال عبر اختصارات Siri، واختبار أداء النماذج على عتادك.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: 'متطلبات الجهاز والتسعير',
        columns: ['العنصر', 'ما يذكره Arbiter', 'ما يعنيه ذلك عملياً'],
        rows: [
          {
            'العنصر': 'الحد الأدنى الموصى به للجهاز',
            'ما يذكره Arbiter': 'آيفون 13 Pro أو أحدث، أو أي جهاز بذاكرة وصول عشوائي لا تقل عن 6 جيجابايت، لأداء سلس.',
            'ما يعنيه ذلك عملياً': 'وفق صفحة App Store قد تواجه هواتف iPhone الأقدم أو ذات الذاكرة القليلة مشكلات في الذاكرة أو انهيارات. عندها استخدم نماذج أصغر أو الاتصال بالحاسوب.',
          },
          {
            'العنصر': 'المنصة',
            'ما يذكره Arbiter': 'iPhone وiPad ‏(iOS 18.4 أو أحدث) وMac ‏(macOS 15 أو أحدث) وفق صفحة App Store.',
            'ما يعنيه ذلك عملياً': 'لا يوجد إصدار لـ Android أو Windows. على Mac يشغّل Arbiter النماذج بنفسه ويمكنه تقديمها لهاتفك عبر الشبكة المحلية.',
          },
          {
            'العنصر': 'التسعير',
            'ما يذكره Arbiter': 'مجاني. عمليات الشراء داخل التطبيق إكراميات اختيارية بقيمة 1.99 و4.99 و9.99 و19.99 دولارًا أمريكيًا (متجر App Store الأمريكي). الفئة: الإنتاجية.',
            'ما يعنيه ذلك عملياً': 'يمكنك استخدام التطبيق دون دفع ولا يوجد اشتراك. تختلف الأسعار بحسب متجر كل بلد.',
          },
          {
            'العنصر': 'مساحة التخزين للنماذج على الجهاز',
            'ما يذكره Arbiter': 'لا يحددها المطوّر بالتفصيل.',
            'ما يعنيه ذلك عملياً': 'تتراوح النماذج مفتوحة المصدر في عائلات Gemma وLlama وDeepSeek وQwen وMistral عادةً بين نحو 1 و5 جيجابايت لكل نموذج حسب عدد المعاملات ومستوى التكميم. خصص مساحة تخزين آيفون وفقاً لذلك إذا كنت تخطط للاحتفاظ بأكثر من نموذج واحد منزّل في الوقت نفسه.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا مقابل القيود',
        columns: ['الميزة', 'ما تعنيه في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'الخصوصية بالتصميم',
            'ما تعنيه في الاستخدام الفعلي': 'لا حساب ولا تحليلات استخدام؛ ووفق المطوّر تبقى المحادثات والملفات على جهازك أو تنتقل إلى الحاسوب الذي تتصل به.',
            'القيد / التحفظ': 'تعتمد هذه المراجعة على تصريحات المطوّر لا على تدقيق مستقل. البحث الاختياري في الويب يرسل عبارتك إلى خادمه، فأبقِه معطّلًا في المواضيع الحساسة.',
          },
          {
            'الميزة': 'يعمل بلا اتصال بالكامل بعد تنزيل نموذج',
            'ما تعنيه في الاستخدام الفعلي': 'الدردشة على الجهاز باستخدام Gemma أو Llama أو DeepSeek أو Qwen أو Mistral لا تتطلب اتصالاً بالإنترنت بعد الإعداد.',
            'القيد / التحفظ': 'يتطلب تثبيت التطبيق الأولي وتنزيل النموذج اتصالاً بالإنترنت. يتطلب الاتصال بـLM Studio أو Ollama أو Arbiter for Mac اتصال شبكة بين هاتفك وجهاز سطح المكتب.',
          },
          {
            'الميزة': 'لا تكلفة متكررة إلزامية',
            'ما تعنيه في الاستخدام الفعلي': 'تنزيل مجاني بلا اشتراك، وعمليات الشراء داخل التطبيق إكراميات اختيارية.',
            'القيد / التحفظ': 'يستهلك الاستدلال على الجهاز بطارية آيفون وقدرته المعالجة؛ قد تعمل النماذج الكبيرة ببطء على الأجهزة الأقدم أو الأقل ذاكرة.',
          },
          {
            'الميزة': 'الوصول إلى نماذج أكبر دون واجهة برمجة تطبيقات سحابية',
            'ما تعنيه في الاستخدام الفعلي': 'الاتصال بـLM Studio أو Ollama أو Arbiter for Mac يتيح لك استخدام نماذج أكبر وأقدر مما يستطيع آيفون وحده تشغيله، مع إبقاء الاستدلال على جهاز تملكه.',
            'القيد / التحفظ': 'يتطلب جهاز كمبيوتر أو Mac بذاكرة وصول عشوائي/معالج رسوميات كافيين، وأن يكون LM Studio أو Ollama أو Arbiter for Mac مُعدّاً مسبقاً — هذا ليس مساراً بلا إعداد للمستخدمين بلا جهاز سطح مكتب متوافق.',
          },
          {
            'الميزة': 'تلخيص المستندات على الجهاز',
            'ما تعنيه في الاستخدام الفعلي': 'احصل على ملخصات ورؤى رئيسية من الملفات دون رفعها إلى خدمة سحابية.',
            'القيد / التحفظ': 'تعتمد جودة التلخيص على النموذج المختار وعلى مقدار النص الذي تتسع له نافذة سياقه.',
          },
          {
            'الميزة': 'خيارات نماذج واسعة',
            'ما تعنيه في الاستخدام الفعلي': 'دليل يضم 44 نموذجًا وفق المطوّر، مع البحث في Hugging Face واستيراد GGUF أو MLX.',
            'القيد / التحفظ': 'لا تتسع ذاكرة الهاتف لكل النماذج، وقد لا تُحمَّل الملفات الكبيرة جدًا.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter مقابل البدائل',
        columns: ['التطبيق', 'الأنسب لـ', 'مستوى الإعداد', 'تركيز المنصة', 'القيد الرئيسي'],
        rows: [
          {
            'التطبيق': 'Arbiter',
            'الأنسب لـ': 'مستخدمو Apple الراغبون في دردشة محلية مع خيار استخدام نماذج أكبر على حاسوبهم',
            'مستوى الإعداد': 'بسيط للدردشة على الجهاز؛ إعداد أكبر للاتصال بـLM Studio/Ollama/Arbiter for Mac',
            'تركيز المنصة': 'iPhone وiPad وMac',
            'القيد الرئيسي': 'لا تطبيق لـ Android أو Windows، والاتصال بالحاسوب يتم عبر الشبكة المحلية',
          },
          {
            'التطبيق': '[Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai)',
            'الأنسب لـ': 'دردشة خاصة منخفضة الاحتكاك عبر منصات متعددة',
            'مستوى الإعداد': 'بسيط جداً (تنزيل ثم دردشة)',
            'تركيز المنصة': 'آيفون/آيباد/أندرويد/Mac/Windows (5 منصات)',
            'القيد الرئيسي': 'مكتبة منتقاة من نحو 10 نماذج، واستيراد GGUF غير موثّق',
          },
          {
            'التطبيق': 'Private LLM',
            'الأنسب لـ': 'مستخدمو Apple فقط الراغبين في اختيار نماذج متقدم',
            'مستوى الإعداد': 'منخفض إلى متوسط (شراء لمرة واحدة، تنزيل النماذج)',
            'تركيز المنصة': 'آيفون/آيباد/Mac (Apple فقط)',
            'القيد الرئيسي': 'حصري لـApple؛ يتطلب تعلّم صيغ التكميم',
          },
          {
            'التطبيق': 'PocketPal AI',
            'الأنسب لـ': 'المستخدمين الراغبين في استيراد GGUF الكامل والتحكم بالنموذج',
            'مستوى الإعداد': 'متوسط (مجاني، لكن يتطلب توفير ملفات النماذج بنفسك)',
            'تركيز المنصة': 'iPhone وiPad وAndroid',
            'القيد الرئيسي': 'يتطلب إلماماً بملفات GGUF واختياراً يدوياً للنماذج',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'الأنسب لـ': 'مستخدمو LM Studio الراغبون في الوصول إلى حاسوبهم من أي مكان',
            'مستوى الإعداد': 'منخفض (تطبيق مجاني مع إعداد LM Link في LM Studio)',
            'تركيز المنصة': 'iPhone وiPad وMac',
            'القيد الرئيسي': 'الوصول البعيد مصمم لـ LM Studio، ولا تطبيق لـ Android أو Windows',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم Arbiter',
        items: [
          '**مستخدم آيفون يريد دردشة خاصة بلا حساب.** لا خطوة تسجيل — تفتح التطبيق وتبدأ الدردشة مع نموذج على الجهاز.',
          '**مستخدم يحتاج أحياناً إلى نموذج أكبر.** الاتصال بـLM Studio أو Ollama أو Arbiter for Mac يتيح لك الوصول إلى نموذج أقوى على جهاز سطح المكتب الخاص بك عندما لا يكون النموذج على الجهاز كافياً، دون إرسال الطلبات إلى واجهة برمجة تطبيقات سحابية من طرف ثالث.',
          '**من يريد تلخيص مستندات دون رفع سحابي.** ارفع ملفاً على جهازك واحصل على ملخص ورؤى رئيسية.',
          '**مستخدم مهتم بالميزانية.** مجاني مع مشتريات اختيارية داخل التطبيق — لا اشتراك إلزامي لتجربة التطبيق.',
          '**مستخدم بآيفون 13 Pro أو أحدث (أو جهاز بذاكرة 6 جيجابايت أو أكثر).** هذا هو نطاق الجهاز الذي يوصي به المطوّر للحصول على أداء سلس على الجهاز.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم Arbiter',
        items: [
          '**مستخدمو Android أو Windows.** يعمل Arbiter على أجهزة Apple فقط.',
          '**مستخدم يتوقع جودة استدلال سحابية متقدمة (frontier) بالكامل على الجهاز.** تواجه النماذج على الجهاز في عائلات Gemma وLlama وDeepSeek وQwen وMistral العاملة على آيفون نفس سقف عدد المعاملات الذي يواجهه أي تطبيق ذكاء اصطناعي محلي آخر على الهاتف؛ فبالنسبة لأكبر النماذج ما زلت بحاجة للاتصال بجهاز سطح مكتب أو استخدام خدمة سحابية.',
          '**مستخدم بآيفون أقدم من الفئة الموصى بها.** قد تشهد الأجهزة الأقدم من آيفون 13 Pro، أو بذاكرة أقل من 6 جيجابايت، أداءً أبطأ على الجهاز.',
          '**من يريد الوصول إلى حاسوب المنزل من أي مكان.** يوصف اتصال Arbiter بالحاسوب للشبكة المحلية. أما [تطبيق Locally مع LM Link](https://lmstudio.ai/blog/locally-lm-link) من LM Studio فمصمم للوصول البعيد.',
          '**مستخدم يتعامل مع معلومات شديدة الحساسية ويحتاج إلى ادعاء خصوصية مدقَّق بشكل مستقل.** موقف Arbiter المتعلق بعدم وجود حسابات أو خوادم أو جمع بيانات هو التصميم المعلن من المطوّر؛ راجع سياسة الخصوصية الحالية على قائمة App Store قبل الاعتماد عليها في عمل سري.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو Arbiter - Local AI Chat؟',
            a: 'Arbiter مساعد ذكاء اصطناعي غير متصل بالإنترنت يضع الخصوصية أولاً لآيفون، طوّره Jordan Stone. يمكنك تنزيل وتشغيل نماذج مفتوحة المصدر خفيفة الوزن (Gemma وLlama وDeepSeek وQwen وMistral) محلياً على آيفون، أو الاتصال بنماذج أقوى تعمل على جهاز الكمبيوتر أو Mac الخاص بك عبر LM Studio أو Ollama أو تطبيق "Arbiter for Mac" المرافق.',
          },
          {
            q: 'هل Arbiter خاص فعلاً؟',
            a: 'وفق المطوّر لا توجد حسابات ولا جمع للبيانات، وتبقى المحادثات على جهازك أو الحاسوب المتصل. البحث الاختياري في الويب استثناء من المعالجة المحلية، إذ تُرسل العبارة إلى خادم بحث المطوّر. تعتمد هذه المراجعة على تصريحاته لا على تدقيق مستقل.',
          },
          {
            q: 'هل يعمل Arbiter دون اتصال بالإنترنت؟',
            a: 'نعم، بالنسبة للدردشة على الجهاز: بمجرد تنزيل نموذج (Gemma أو Llama أو DeepSeek أو Qwen أو Mistral) على آيفون، تعمل الدردشة دون اتصال بالإنترنت. يتطلب تنزيل التطبيق والنموذج الأولي اتصالاً بالإنترنت، ويتطلب الاتصال بـLM Studio أو Ollama أو Arbiter for Mac اتصال شبكة بين هاتفك وجهاز سطح المكتب.',
          },
          {
            q: 'ما هو آيفون الذي أحتاجه لتشغيل Arbiter بسلاسة؟',
            a: 'يوصي المطوّر بجهاز iPhone 13 Pro أو أحدث، أو بذاكرة لا تقل عن 6 جيجابايت. وتشترط صفحة App Store نظام iOS 18.4 أو أحدث وتنبّه إلى احتمال مشكلات في الذاكرة أو انهيارات على الأجهزة الأقدم.',
          },
          {
            q: 'ما هي نماذج الذكاء الاصطناعي التي يدعمها Arbiter؟',
            a: 'يذكر المطوّر 44 نموذجًا منها Gemma وLlama وDeepSeek وQwen وMistral وPhi وGranite. ويضيف الإصدار 0.3.0 البحث في Hugging Face واستيراد ملفات GGUF ومجلدات MLX. كما يتوفر Apple Foundation Model على الأجهزة المدعومة.',
          },
          {
            q: 'كيف يعمل الاتصال بـLM Studio أو Ollama؟',
            a: 'شغّل LM Studio أو Ollama على حاسوبك، واسمح بالوصول من الشبكة المحلية (خيار "Serve on Local Network" في LM Studio أو المتغير OLLAMA_HOST في Ollama)، ثم أدخل المضيف والمنفذ في Arbiter. يعمل النموذج على الحاسوب ويكون الهاتف شاشة الدردشة. يجب أن يكون الجهازان على الشبكة نفسها.',
          },
          {
            q: 'هل يكلّف Arbiter مالاً؟',
            a: 'التنزيل مجاني ولا يوجد اشتراك. عمليات الشراء داخل التطبيق إكراميات اختيارية: 1.99 و4.99 و9.99 و19.99 دولارًا أمريكيًا في متجر App Store الأمريكي.',
          },
          {
            q: 'هل يمكن لـArbiter تلخيص المستندات؟',
            a: 'نعم. يمكنك إرفاق ملفات PDF وDOCX وRTF وHTML وMarkdown وCSV وJSON والشيفرة والنصوص وطلب ملخص أو أهم النقاط. يعالجها النموذج الذي تحادثه، على الجهاز أو على الحاسوب المتصل.',
          },
          {
            q: 'هل يوجد إصدار من Arbiter لنظام Android أو Windows؟',
            a: 'لا. يعمل Arbiter على iPhone وiPad وMac، ولا يقدّم المطوّر إصدارًا لـ Android أو Windows.',
          },
          {
            q: 'كيف يقارَن Arbiter بـLoci أو Private LLM؟',
            a: 'يغطي Loci أجهزة iPhone وiPad وAndroid وMac وWindows بمكتبة نماذج منتقاة. أما Private LLM فخاص بـ Apple ويعلن أكثر من 140 نموذجًا ويُشترى مرة واحدة. وArbiter خاص بـ Apple ومجاني ويستورد ملفات GGUF وMLX ويتصل عبر شبكتك بـ LM Studio أو Ollama أو Arbiter for Mac.',
          },
          {
            q: 'هل يرسل البحث في الويب في Arbiter بيانات خارج الجهاز؟',
            a: 'نعم عند تفعيله. البحث معطّل افتراضيًا ويُفعَّل لكل رسالة، وتذكر الوثائق أن عبارة البحث وحدها، لا المحادثة كلها، تُرسل إلى search.askarbiter.ai.',
          },
          {
            q: 'هل توجد تقييمات من المستخدمين لتطبيق Arbiter؟',
            a: 'يعرض متجر App Store الأمريكي متوسط 4.7 من 5 من 18 تقييمًا. العينة صغيرة، فاعتبرها مؤشرًا أوليًا فقط. لم تختبر PromptQuorum التطبيق.',
          },
          {
            q: 'هل يمكنني استخدام Arbiter مع حاسوبي وأنا خارج المنزل؟',
            a: 'يصف المطوّر الاتصال بالحاسوب للشبكة المحلية فقط. وللوصول من الخارج يقدّم LM Studio خدمة LM Link عبر تطبيق Locally، وهي مشفّرة من طرف إلى طرف وفق LM Studio.',
          },
          {
            q: 'هل تبقى قوانين حماية البيانات سارية عند استخدام Arbiter؟',
            a: 'نعم. تقلّل المعالجة المحلية من نقل البيانات إلى أطراف ثالثة لكنها لا تجعل الاستخدام متوافقًا بذاتها مع قوانين مثل نظام حماية البيانات الشخصية في السعودية؛ فالبحث في الويب وتنزيل النماذج يستخدمان الشبكة. راجع سياسة الخصوصية واستشر مختصًا قانونيًا للاستخدام التجاري.',
          },
          {
            q: 'هل يصلح Arbiter للاستخدام في الشركات؟',
            a: 'قد يصلح لمهام داخلية بسيطة ينبغي فيها بقاء البيانات على أجهزة الشركة. قبل اعتماده ينبغي لقسم تقنية المعلومات مراجعة سياسة الخصوصية وخادم Mac غير المزوّد بمصادقة والسياسات الداخلية؛ هذه المراجعة مبنية على تصريحات المطوّر وليست تدقيقًا أمنيًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content:
          'يستحق Arbiter التثبيت إذا كنت تستخدم أجهزة Apple وتريد دردشة ذكاء اصطناعي محلية وتلخيص مستندات مجانًا وبلا حساب، مع الوصول إلى نماذج أكبر على حاسوبك عبر LM Studio أو Ollama أو Arbiter for Mac. ويسدّ الإصدار 0.3.0 ثغرة: صار بإمكانك استيراد نماذج GGUF وMLX الخاصة بك. والقيود واضحة: لا إصدار لـ Android أو Windows، واتصال الحاسوب مخصص للشبكة المحلية، وخادم Mac بلا مصادقة مدمجة. تستند الخصوصية إلى تصريحات المطوّر، والبحث الاختياري في الويب يغادر الجهاز. لأنظمة Android أو Windows انظر Loci، ولمن يريد تحكمًا دقيقًا في التكميم على Apple فالمقارنة مع Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Arbiter - Local AI Chat على App Store](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — القائمة الرسمية، الفئة، التسعير، معلومات المطوّر.',
          '[موقع Arbiter الرسمي (askarbiter.ai)](https://www.askarbiter.ai/) — نظرة عامة على المنتج وميزاته.',
          '[Loci على App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — للمقارنة، تطبيق ذكاء اصطناعي على الجهاز عبر منصات متعددة.',
          '[موقع Private LLM الرسمي](https://privatellm.app/en) — للمقارنة، تطبيق LLM محلي حصري لـApple بمكتبة نماذج أكبر.',
          '[سياسة خصوصية Arbiter](https://www.askarbiter.ai/privacy/) — معالجة البيانات والبحث في الويب (بالإنجليزية).',
          '[وثائق Arbiter](https://www.askarbiter.ai/documentation) — خادم Mac والشبكة المحلية ودليل النماذج (بالإنجليزية).',
          '[LM Studio: التقديم على الشبكة المحلية](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — إعداد الحاسوب (بالإنجليزية).',
          '[الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq) — الوصول الشبكي عبر OLLAMA_HOST (بالإنجليزية).',
          '[LM Studio: ‏Locally وLM Link](https://lmstudio.ai/blog/locally-lm-link) — بديل للوصول البعيد (بالإنجليزية).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Loci AI: ذكاء اصطناعي خاص وغير متصل على آيفون وأندرويد وآيباد وMac](/ar/power-local-llm/loci-ai-review-offline-local-ai) — تطبيق ذكاء اصطناعي على الجهاز عبر منصات متعددة للمقارنة مع Arbiter.',
          '[أفضل تطبيقات LLM المحلية لآيفون في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — دليل شامل لتطبيقات آيفون، يتضمن PocketPal AI وPrivate LLM وApple Intelligence.',
          '[أفضل نماذج LLM للجوال في 2026: Phi-4 Mini مقابل Gemma 4 مقابل SmolLM](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — دليل مكمّل على مستوى النماذج يغطي نفس عائلات النماذج التي يدعمها Arbiter.',
          '[تشغيل LLM محلي على جهازك اللوحي: iPad وأندرويد (2026)](/ar/power-local-llm/run-ai-on-tablet-ipad-android) — دليل مركّز على الأجهزة للاستدلال على الجهاز وعن بُعد على الأجهزة اللوحية.',
          '[دليل برمجيات LLM المحلية 2026](/ar/directory) — دليل شامل للتطبيقات والأدوات لجميع المنصات.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'مراجعة Arbiter Local AI Chat (2026): ذكاء اصطناعي خاص وغير متصل بالإنترنت لآيفون',
      'description': 'مراجعة Arbiter: هل يستحق تطبيق الدردشة بالذكاء الاصطناعي غير المتصل هذا الذي يضع الخصوصية أولاً استخدامه على آيفون؟ نماذج على الجهاز، تلخيص المستندات، الاتصال بـLM Studio/Ollama، متطلبات الجهاز، والتسعير.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'ar',
      'url': 'https://www.promptquorum.com/ar/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter تطبيق مجاني لآيفون للدردشة الخاصة بالذكاء الاصطناعي على الجهاز، طوّره Jordan Stone. يشغّل نماذج مفتوحة المصدر (Gemma وLlama وDeepSeek وQwen وMistral) محلياً، أو يتصل بنماذج أكبر على جهاز الكمبيوتر أو Mac الخاص بك عبر LM Studio أو Ollama أو Arbiter for Mac.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': 'مستخدمو آيفون الذين يقررون ما إذا كانوا سيستخدمون Arbiter لدردشة ذكاء اصطناعي خاصة وغير متصلة وتلخيص المستندات' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': 'الذكاء الاصطناعي على الجهاز' },
        { '@type': 'Thing', 'name': 'تطبيقات LLM المحلية' },
        { '@type': 'Thing', 'name': 'خصوصية الجوال' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ar/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/arbiter-local-ai-chat-review-hero-ko.webp',
    title: 'Arbiter Local AI Chat 리뷰: 아이폰용 프라이빗 오프라인 AI',
    seoTitle: 'Arbiter AI 리뷰: 프라이빗 오프라인 아이폰 채팅',
    intro:
      'Jordan Stone이 개발한 Arbiter는 하나의 원칙을 중심으로 만들어진 프라이버시 우선 아이폰 AI 어시스턴트입니다. 개발자에 따르면, 대화 내용이 기기 밖으로 나가지 않는다는 것입니다. 경량 오픈소스 모델(Gemma, Llama, DeepSeek, Qwen, Mistral)을 아이폰에 직접 다운로드하여 실행하거나, LM Studio, Ollama, 또는 별도의 "Arbiter for Mac" 컴패니언 앱을 통해 본인 소유의 PC나 Mac에서 실행되는 더 강력한 모델에 연결할 수 있습니다. 개발자에 따르면 계정과 데이터 수집이 없으며, 이 앱은 대화 내용과 요약을 위해 업로드한 문서가 사용 중인 기기에만 남도록 설계되었습니다. 온디바이스 채팅 앱을 비교하는 사용자에게 실질적인 질문은, Arbiter가 아이폰급 하드웨어에서 진정한 일상용 도구로 쓸 만한 성능을 제공하는지, 아니면 다른 곳에서 실행되는 더 큰 모델을 위한 프라이빗 프런트엔드로 쓰는 것이 최선인지입니다. 2026년 11월 16일에 출시된 현재 버전 0.3.0에는 두 가지 보충 설명이 필요합니다. Arbiter는 iPad와 Mac에서도 실행되며, 기본적으로 꺼져 있는 선택 기능인 웹 검색을 켜면 검색어가 개발자가 운영하는 서버로 전송됩니다.',
    metaDescription:
      'Arbiter 리뷰: 이 프라이버시 우선 오프라인 AI 채팅 앱은 아이폰에서 쓸 만할까요? 온디바이스 모델, 문서 요약, LM Studio/Ollama 연동, 하드웨어 요구사항과 가격을 다룹니다.',
    twitterDescription:
      'Arbiter 리뷰: iPhone, iPad, Mac에서 오픈 모델을 실행하고 GGUF·MLX를 가져오거나 LM Studio, Ollama, Arbiter for Mac에 연결합니다. 계정 불필요, 웹 검색은 선택.',
    audience:
      '프라이빗 오프라인 AI 채팅과 문서 요약을 위해 Arbiter를 사용할지 결정하려는 아이폰 사용자 — 온디바이스 모델 지원, 하드웨어 요구사항, 데스크톱 추론 도구 연동, 다른 모바일 로컬 AI 앱과의 비교를 다룹니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: true,
    affiliateLinks: [
      { label: 'App Store에서 Arbiter 받기 →', url: 'https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532', productName: 'Arbiter - Local AI Chat', productCategory: 'software' },
    ],
    primaryTerm: 'Arbiter local AI chat review',
    targetKeywords: [
      'arbiter ai review',
      'arbiter local ai chat',
      'arbiter ios app',
      'arbiter offline ai iphone',
      'arbiter vs private llm',
      'arbiter local llm iphone',
      'arbiter privacy ai app',
      'run local ai on iphone arbiter',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'DeepSeek', 'Qwen', 'Mistral', 'Phi', 'Granite'],
    current_hardware_mentioned: ['iPhone 13 Pro', 'iPhone'],
    leadAnswerBlock:
      '**Arbiter는 계정 없이 무료로 쓰는 채팅 앱으로 대화와 문서를 내 기기에 두고, 필요하면 내 컴퓨터의 더 큰 모델까지 쓰고 싶은 사람에게 가장 잘 맞습니다.** iPhone, iPad, Mac에서 실행되며, iPhone에서 원활하게 쓰려면 개발자는 iPhone 13 Pro 이상 또는 RAM 6GB 이상을 권장합니다. 개발자에 따르면 카탈로그에는 Gemma, Llama, DeepSeek, Qwen, Mistral, Phi, Granite를 포함해 44개 모델이 있고, 버전 0.3.0에서 Hugging Face 검색과 GGUF·MLX 가져오기가 추가되었습니다. 로컬 네트워크에서 LM Studio, Ollama, Arbiter for Mac에도 연결됩니다. 인앱 구매는 선택 사항인 후원금입니다. Android나 Windows가 필요하면 다른 앱을 선택하세요.',
    quickAnswerTop: {
      ko: {
        question: '아이폰에서 프라이빗한 오프라인 AI를 위해 Arbiter를 써야 할까요?',
        answer:
          'iPhone, iPad, Mac에서 계정 없이 무료로 로컬 AI 채팅과 문서 요약을 하고, 내 컴퓨터의 더 큰 모델에도 연결하고 싶다면 Arbiter를 선택하세요. Android나 Windows가 필요하거나, 네트워크 밖에서 집 컴퓨터에 접속하거나, 대형 클라우드 모델 수준의 추론이 필요하다면 맞지 않습니다.',
        bullets: [
          '무료이며 구독이 없습니다. 인앱 구매는 선택 후원금으로, 미국 App Store 기준 1.99~19.99달러입니다.',
          '계정이 필요 없습니다. 개발자에 따르면 대화와 문서는 기기에 남으며, 선택 기능인 웹 검색은 검색어를 개발자의 검색 서버로 보냅니다.',
          '개발자 기준 카탈로그 44개 모델, Hugging Face 검색과 GGUF·MLX 가져오기 지원. LM Studio, Ollama, Arbiter for Mac에 연결됩니다.',
          '권장 iPhone 사양: iPhone 13 Pro 이상 또는 RAM 6GB 이상. App Store 기준 iOS 18.4 이상이 필요합니다.',
          'iPhone, iPad, Mac에서 실행됩니다. Android·Windows 버전은 없습니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Arbiter란 무엇인가', anchor: 'what-is-arbiter' },
      { label: 'Arbiter에서 로컬 AI가 작동하는 방식', anchor: 'how-local-ai-works' },
      { label: '기능', anchor: 'features' },
      { label: '하드웨어 요구사항과 가격', anchor: 'hardware-and-pricing' },
      { label: '트레이드오프: 장점 대 한계', anchor: 'tradeoffs' },
      { label: 'Arbiter 대 대안 앱', anchor: 'vs-alternatives' },
      { label: 'Arbiter를 사용해야 할 사람', anchor: 'who-should-use' },
      { label: 'Arbiter를 사용하지 말아야 할 사람', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 콘텐츠', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        items: [
          'Arbiter는 Jordan Stone이 개발한, 온디바이스 AI 채팅을 위한 무료 아이폰 앱으로, 계정도 서버도 데이터 수집도 없는 프라이버시 우선 앱으로 자리매김하고 있습니다. 이는 개발자의 설명이며, 선택 기능인 웹 검색은 예외입니다.',
          'Gemma, Llama, DeepSeek, Qwen, Mistral 같은 오픈 모델을 기기에서 실행하며, 버전 0.3.0부터 직접 보유한 GGUF 파일과 MLX 폴더를 가져올 수 있습니다.',
          '제3자 클라우드 API 대신, LM Studio, Ollama, 또는 별도의 "Arbiter for Mac" 컴패니언을 통해 본인 소유의 PC나 Mac에서 실행되는 더 강력한 모델에도 연결할 수 있습니다.',
          '문서를 업로드하면 요약과 핵심 인사이트를 얻을 수 있으며, 처리 과정은 기기 내에서 이루어집니다.',
          '권장 하드웨어: 원활한 성능을 위해 iPhone 13 Pro 이상, 또는 RAM 6GB 이상의 모든 기기.',
          '가격: 무료, 구독 없음. 인앱 구매는 선택 후원금입니다. 카테고리: 생산성.',
          '플랫폼: iPhone, iPad, Mac. Android·Windows 버전은 없습니다.',
        ],
      },
      whatIsArbiter: {
        id: 'what-is-arbiter',
        title: 'Arbiter란 무엇인가',
        content: [
          'Arbiter는 Jordan Stone이 개발한 개인정보 보호 중심의 오프라인 AI 어시스턴트로, App Store에 "Arbiter - Local AI Chat"으로 등록되어 있으며 공식 사이트는 [askarbiter.ai](https://www.askarbiter.ai/)입니다. 무료 앱이고 생산성 카테고리이며, 현재 버전은 2026년 11월 16일에 출시된 0.3.0입니다. iPhone, iPad, Mac에서 실행됩니다.',
          '핵심 설계는 Arbiter가 계정을 요구하지 않고, 대화를 처리하기 위해 Arbiter 자체 서버에 의존하지 않는다는 점입니다: 아이폰에서 직접 모델을 실행하거나, 사용자가 통제하는 하드웨어(본인 소유의 PC나 Mac)에서 실행 중인 모델에 연결합니다. 개발자의 입장은 대화가 기기, 즉 사용자의 휴대폰이나 연결한 데스크톱 기기 밖으로 절대 나가지 않는다는 것입니다. 예외는 선택 기능인 웹 검색입니다. 켜면 검색어가 개발자가 운영하는 search.askarbiter.ai로 전송됩니다.',
          '모델 지원은 경량 오픈소스 계열, 즉 Gemma, Llama, DeepSeek, Qwen, Mistral을 중심으로 합니다. 이들은 대부분의 로컬 LLM 앱과 도구에서 사용되는 것과 동일한 모델 계열이며, 이는 실질적인 품질 상한선이 Arbiter만의 독점 모델이 아니라 아이폰(또는 연결된 데스크톱)이 실행할 수 있는 모델 크기에 의해 결정된다는 것을 의미합니다. 개발자는 GGUF 24개, MLX 20개 등 44개 모델을 안내하며 비전 모델과 추론 모델도 포함됩니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Arbiter는 계정 없이, 오픈소스 언어 모델을 온디바이스로 실행하거나 본인 소유의 PC나 Mac에 있는 더 강력한 모델에 연결하는 무료 아이폰 앱입니다. 선택 기능인 웹 검색은 개발자가 운영하는 서버를 사용합니다.',
          },
          {
            type: 'plain-terms',
            text:
              'Arbiter는 클라우드 챗봇과 같은 방식으로 아이폰에서 AI와 대화할 수 있게 해 주지만, 대화가 회사 서버로 전송되는 대신 휴대폰(또는 사용자가 소유한 컴퓨터)에만 남습니다.',
          },
        ],
      },
      howLocalAiWorks: {
        id: 'how-local-ai-works',
        title: 'Arbiter에서 로컬 AI가 작동하는 방식',
        content: [
          'Arbiter는 데이터가 제3자 서버 밖으로 나가지 않도록 설계된 두 가지 AI 채팅 경로를 제공합니다:',
        ],
        items: [
          '**온디바이스 모델** — 경량 오픈소스 모델(Gemma, Llama, DeepSeek, Qwen, Mistral)을 앱에 직접 다운로드하여 아이폰에서 추론을 실행합니다. 모델을 다운로드한 후에는 인터넷 연결이 필요하지 않으며, 어떤 제3자 서버도 대화를 볼 수 없습니다. 이는 웹 검색을 끈 상태에 해당합니다.',
          '**더 강력한 데스크톱 모델에 연결** — 특정 작업에 온디바이스 모델 품질이 충분하지 않다면, Arbiter는 LM Studio나 Ollama 같은 도구, 또는 별도의 "Arbiter for Mac" 컴패니언 앱을 통해 본인 소유의 PC나 Mac에서 실행되는 모델에 연결할 수 있습니다. 추론은 사용자가 통제하는 데스크톱 기기에서 이루어지며, 휴대폰은 인터페이스 역할을 합니다. 이를 통해 휴대폰이 실행할 수 있는 범위로 제한되거나 프롬프트를 클라우드 API로 전송해야 하는 트레이드오프를 피할 수 있습니다.',
          '**문서 요약** — 기기에서 문서를 업로드하면 Arbiter가 요약을 생성하고 핵심 인사이트를 추출해 주며, 파일을 먼저 클라우드 서비스에 업로드할 필요가 없습니다.',
          '**컴퓨터 연결 설정** — 휴대전화와 컴퓨터가 같은 네트워크에 있어야 합니다. LM Studio에서는 서버 설정의 "Serve on Local Network"를 켭니다. Ollama는 기본적으로 해당 컴퓨터 안에서만 접속을 받으므로 환경 변수 OLLAMA_HOST를 0.0.0.0으로 설정합니다. 그런 다음 Arbiter에 컴퓨터의 호스트와 포트를 입력합니다. 두 서버 중 어느 것이든 네트워크에 열면 같은 네트워크의 다른 기기도 접속할 수 있으므로, 신뢰할 수 있는 네트워크에서만 사용하고 가능하면 인증을 켜세요.',
          '**Arbiter for Mac을 서버로 사용** — Mac에 MLX 모델을 설치하고 Serve Model을 열어 서버를 시작합니다(기본 포트 8080). 개발자 문서에 따르면 이 서버에는 자체 인증 기능이 없으므로 신뢰할 수 있는 네트워크에서만 사용하세요.',
        ],
        note: 'App Store 정보상 iPhone은 iOS 18.4 이상, Mac은 macOS 15 이상이 필요합니다. 다운로드 용량은 모델마다 다르므로 받기 전에 앱에서 확인하세요.',
      },
      features: {
        id: 'features',
        title: '기능',
        items: [
          '**로컬 모델 채팅.** Gemma, Llama, DeepSeek, Qwen, Mistral을 아이폰에 다운로드하여 실행하면, 다운로드 후에는 완전히 오프라인으로 채팅할 수 있습니다.',
          '**더 큰 모델을 위한 데스크톱 연결.** 본인 소유의 PC나 Mac에서 실행되는 LM Studio나 Ollama, 또는 "Arbiter for Mac" 컴패니언에 연결하면, 아이폰 단독으로는 실행할 수 없는 더 강력한 모델을 사용할 수 있으며, 추론은 사용자가 통제하는 하드웨어에서 유지됩니다.',
          '**문서 요약.** 기기에서 문서를 업로드하면 요약과 핵심 인사이트를 받을 수 있으며, 클라우드 업로드가 아니라 온디바이스에서 처리됩니다.',
          '**계정 불필요.** 가입, 로그인, 계정 시스템이 없습니다 — 앱을 열고 바로 사용하면 됩니다.',
          '**데이터 미수집(개발자 주장 기준).** 개발자는 대화가 기기 밖으로 나가지 않으며, Arbiter가 대화를 처리하거나 저장하기 위한 자체 서버를 운영하지 않는다고 밝히고 있습니다. 개인정보 처리방침에 따르면 앱은 사용 분석 데이터를 개발자에게 보내지 않습니다.',
          '**직접 가져오는 모델.** 앱에서 Hugging Face를 검색하거나 기기에 있는 지원 GGUF 파일과 MLX 폴더를 가져옵니다.',
          '**이미지.** 비전 모델에 사진에 대해 묻고, Stable Diffusion으로 기기에서 이미지를 만듭니다.',
          '**더 많은 파일 형식.** PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, 코드, 텍스트 파일을 첨부할 수 있습니다.',
          '**도구와 추가 기능.** MCP 서버 연결, 메시지별 웹 검색, 지원 기기의 Apple Foundation Model 사용, Siri 단축어 질문, 내 하드웨어에서의 모델 벤치마크를 지원합니다.',
        ],
      },
      hardwareAndPricing: {
        id: 'hardware-and-pricing',
        itemHeadings: true,
        title: '하드웨어 요구사항과 가격',
        columns: ['항목', 'Arbiter의 공식 설명', '실제 사용 시 의미'],
        rows: [
          {
            '항목': '최소 권장 하드웨어',
            'Arbiter의 공식 설명': '원활한 성능을 위해 iPhone 13 Pro 이상, 또는 RAM 6GB 이상의 모든 기기.',
            '실제 사용 시 의미': 'App Store 설명에 따르면 오래된 iPhone이나 RAM이 적은 기기는 메모리 문제나 앱 종료가 생길 수 있습니다. 이때는 더 작은 모델이나 컴퓨터 연결을 이용하세요.',
          },
          {
            '항목': '플랫폼',
            'Arbiter의 공식 설명': 'App Store 정보 기준 iPhone·iPad(iOS 18.4 이상)와 Mac(macOS 15 이상).',
            '실제 사용 시 의미': 'Android·Windows 버전은 없습니다. Mac에서는 Arbiter가 직접 모델을 실행하고 로컬 네트워크를 통해 iPhone에 제공할 수도 있습니다.',
          },
          {
            '항목': '가격',
            'Arbiter의 공식 설명': '무료. 인앱 구매는 선택 후원금으로 1.99, 4.99, 9.99, 19.99달러입니다(미국 App Store). 카테고리: 생산성.',
            '실제 사용 시 의미': '결제 없이 쓸 수 있고 구독이 없습니다. 가격은 국가별 스토어에 따라 다릅니다.',
          },
          {
            '항목': '온디바이스 모델용 저장 공간',
            'Arbiter의 공식 설명': '개발자가 세부적으로 명시하지 않음.',
            '실제 사용 시 의미': 'Gemma, Llama, DeepSeek, Qwen, Mistral 계열의 오픈소스 모델은 매개변수 수와 양자화에 따라 모델당 대략 1~5GB 범위입니다. 한 번에 하나 이상의 모델을 다운로드해 둘 계획이라면 아이폰 저장 공간을 그에 맞게 확보하세요.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '트레이드오프: 장점 대 한계',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 유의사항'],
        rows: [
          {
            '장점': '설계 단계부터의 프라이버시',
            '실제 사용에서의 의미': '계정과 사용 분석이 없으며, 개발자에 따르면 대화와 파일은 기기에 남거나 연결한 컴퓨터로만 갑니다.',
            '한계 / 유의사항': '이 리뷰는 독립 감사가 아니라 개발자의 설명에 근거합니다. 선택 기능인 웹 검색은 검색어를 개발자 서버로 보내므로 민감한 주제에서는 꺼 두세요.',
          },
          {
            '장점': '모델 다운로드 후 완전한 오프라인 작동',
            '실제 사용에서의 의미': 'Gemma, Llama, DeepSeek, Qwen, Mistral을 사용한 온디바이스 채팅은 설정 후 인터넷 연결이 필요하지 않습니다.',
            '한계 / 유의사항': '앱 최초 설치와 모델 다운로드에는 인터넷이 필요합니다. LM Studio, Ollama, Arbiter for Mac에 연결하려면 휴대폰과 데스크톱 기기 간의 네트워크 연결이 필요합니다.',
          },
          {
            '장점': '반복 결제가 필수가 아님',
            '실제 사용에서의 의미': '무료 다운로드, 구독 없음. 인앱 구매는 선택 후원금입니다.',
            '한계 / 유의사항': '온디바이스 추론은 아이폰의 배터리와 처리 성능을 사용하며, 오래되었거나 RAM이 적은 기기에서는 큰 모델이 느리게 실행될 수 있습니다.',
          },
          {
            '장점': '클라우드 API 없이 더 큰 모델에 접근',
            '실제 사용에서의 의미': 'LM Studio, Ollama, Arbiter for Mac에 연결하면 아이폰 단독으로는 실행할 수 없는 더 크고 강력한 모델을 사용하면서, 추론은 사용자 소유 하드웨어에서 유지할 수 있습니다.',
            '한계 / 유의사항': '충분한 RAM/GPU를 갖춘 PC나 Mac, 그리고 이미 설정된 LM Studio, Ollama, Arbiter for Mac이 필요합니다 — 호환되는 데스크톱이 없는 사용자에게는 무설정 경로가 아닙니다.',
          },
          {
            '장점': '온디바이스 문서 요약',
            '실제 사용에서의 의미': '파일을 클라우드 서비스에 업로드하지 않고도 요약과 핵심 인사이트를 얻을 수 있습니다.',
            '한계 / 유의사항': '요약 품질은 선택한 모델과 컨텍스트 창에 들어가는 텍스트 양에 따라 달라집니다.',
          },
          {
            '장점': '폭넓은 모델 선택',
            '실제 사용에서의 의미': '개발자 기준 44개 모델 카탈로그에 더해 Hugging Face 검색과 GGUF·MLX 가져오기를 지원합니다.',
            '한계 / 유의사항': '모든 모델이 휴대전화 메모리에 들어가지는 않으며, 매우 큰 파일은 불러오지 못할 수 있습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Arbiter 대 대안 앱',
        columns: ['앱', '적합한 대상', '설정 난이도', '플랫폼 초점', '주요 한계'],
        rows: [
          {
            '앱': 'Arbiter',
            '적합한 대상': '로컬 채팅과 함께 내 PC·Mac의 더 큰 모델도 쓰고 싶은 Apple 사용자',
            '설정 난이도': '온디바이스 채팅은 최소 설정; LM Studio/Ollama/Arbiter for Mac 연결에는 추가 설정 필요',
            '플랫폼 초점': 'iPhone, iPad, Mac',
            '주요 한계': 'Android·Windows 앱 없음. 컴퓨터 연결은 로컬 네트워크에서 작동',
          },
          {
            '앱': '[Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)',
            '적합한 대상': '저마찰의 크로스 플랫폼 프라이빗 채팅',
            '설정 난이도': '최소(다운로드 후 바로 채팅)',
            '플랫폼 초점': '아이폰/아이패드/Android/Mac/Windows(5개 플랫폼)',
            '주요 한계': '약 10개 모델의 엄선 라이브러리, GGUF 가져오기 안내 없음',
          },
          {
            '앱': 'Private LLM',
            '적합한 대상': '고급 모델 선택을 원하는 Apple 전용 사용자',
            '설정 난이도': '낮음~중간(1회 구매, 모델 다운로드)',
            '플랫폼 초점': '아이폰/아이패드/Mac(Apple 전용)',
            '주요 한계': 'Apple 전용; 양자화 형식 학습 필요',
          },
          {
            '앱': 'PocketPal AI',
            '적합한 대상': '완전한 GGUF 가져오기와 모델 제어를 원하는 사용자',
            '설정 난이도': '중간(무료이지만 모델 파일을 직접 확보해야 함)',
            '플랫폼 초점': 'iPhone, iPad, Android',
            '주요 한계': 'GGUF 파일과 수동 모델 선택에 익숙해야 함',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '적합한 대상': '어디서나 내 컴퓨터에 접속하려는 LM Studio 사용자',
            '설정 난이도': '낮음(무료 앱, LM Studio에서 LM Link 설정)',
            '플랫폼 초점': 'iPhone, iPad, Mac',
            '주요 한계': '원격 사용은 LM Studio 중심이며 Android·Windows 앱 없음',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Arbiter를 사용해야 할 사람',
        items: [
          '**계정 없이 프라이빗 채팅을 원하는 아이폰 사용자.** 가입 절차 없이 앱을 열고 온디바이스 모델과 바로 채팅을 시작할 수 있습니다.',
          '**가끔 더 큰 모델이 필요한 사용자.** LM Studio, Ollama, Arbiter for Mac에 연결하면, 온디바이스 모델로 충분하지 않을 때 프롬프트를 제3자 클라우드 API로 보내지 않고도 본인 소유 데스크톱의 더 강력한 모델을 활용할 수 있습니다.',
          '**클라우드 업로드 없이 문서 요약을 원하는 사람.** 기기에서 파일을 업로드하면 요약과 핵심 인사이트를 받을 수 있습니다.',
          '**비용에 민감한 사용자.** 무료이며 선택적 인앱 구매만 있어, 강제 구독 없이 앱을 체험할 수 있습니다.',
          '**iPhone 13 Pro 이상(또는 RAM 6GB 이상 기기)을 사용하는 사용자.** 개발자가 원활한 온디바이스 성능을 위해 권장하는 하드웨어 범위입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Arbiter를 사용하지 말아야 할 사람',
        items: [
          '**Android 또는 Windows 사용자.** Arbiter는 Apple 기기에서만 실행됩니다.',
          '**순수하게 온디바이스에서 최상급 클라우드 수준의 추론을 기대하는 사용자.** 아이폰에서 실행되는 Gemma, Llama, DeepSeek, Qwen, Mistral 계열의 온디바이스 모델은 다른 휴대폰 기반 로컬 AI 앱과 동일한 매개변수 수 상한선에 부딪히며, 가장 큰 모델을 사용하려면 여전히 데스크톱 기기에 연결하거나 클라우드 서비스를 이용해야 합니다.',
          '**권장 하드웨어 등급보다 오래된 아이폰을 사용하는 사용자.** iPhone 13 Pro보다 오래되었거나 RAM이 6GB 미만인 기기는 온디바이스 성능이 느려질 수 있습니다.',
          '**어디서나 집 컴퓨터에 접속하려는 사용자.** Arbiter의 컴퓨터 연결은 로컬 네트워크용으로 안내됩니다. LM Studio의 [Locally 앱과 LM Link](https://lmstudio.ai/blog/locally-lm-link)는 원격 접속용으로 만들어졌습니다.',
          '**독립적으로 감사된 프라이버시 보장이 필요한 매우 민감한 정보를 다루는 사용자.** Arbiter의 무계정, 무서버, 무데이터 수집이라는 포지셔닝은 개발자가 밝힌 설계 방침이므로, 기밀 업무에 활용하기 전에 App Store 등록 정보의 현재 개인정보처리방침을 확인하세요.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Arbiter - Local AI Chat이란 무엇인가요?',
            a: 'Arbiter는 Jordan Stone이 개발한 프라이버시 우선 오프라인 아이폰 AI 어시스턴트입니다. 경량 오픈소스 모델(Gemma, Llama, DeepSeek, Qwen, Mistral)을 아이폰에 다운로드하여 로컬로 실행하거나, LM Studio, Ollama, 또는 "Arbiter for Mac" 컴패니언을 통해 본인 소유의 PC나 Mac에서 실행되는 더 강력한 모델에 연결할 수 있습니다.',
          },
          {
            q: 'Arbiter는 정말로 프라이빗한가요?',
            a: '개발자에 따르면 계정과 데이터 수집이 없고 대화는 기기나 연결한 컴퓨터에 남습니다. 로컬 처리의 예외는 선택 기능인 웹 검색으로, 검색어가 개발자의 검색 서버로 전송됩니다. 이 리뷰는 독립 감사가 아니라 개발자의 설명에 근거합니다.',
          },
          {
            q: 'Arbiter는 인터넷 연결 없이 작동하나요?',
            a: '온디바이스 채팅의 경우 그렇습니다: 모델(Gemma, Llama, DeepSeek, Qwen, Mistral)이 아이폰에 다운로드되면, 채팅은 인터넷 연결 없이 작동합니다. 앱과 초기 모델을 다운로드하려면 인터넷이 필요하며, LM Studio, Ollama, Arbiter for Mac에 연결하려면 휴대폰과 데스크톱 기기 간의 네트워크 연결이 필요합니다.',
          },
          {
            q: 'Arbiter를 원활하게 실행하려면 어떤 아이폰이 필요한가요?',
            a: '개발자는 iPhone 13 Pro 이상 또는 RAM 6GB 이상 기기를 권장합니다. App Store 기준 iOS 18.4 이상이 필요하며, 오래된 기기는 메모리 문제나 앱 종료가 생길 수 있다고 안내합니다.',
          },
          {
            q: 'Arbiter는 어떤 AI 모델을 지원하나요?',
            a: '개발자는 Gemma, Llama, DeepSeek, Qwen, Mistral, Phi, Granite 등 44개 모델을 안내합니다. 버전 0.3.0에서 Hugging Face 검색과 직접 보유한 GGUF 파일·MLX 폴더 가져오기가 추가되었습니다. 지원 기기에서는 Apple Foundation Model도 쓸 수 있습니다.',
          },
          {
            q: 'LM Studio나 Ollama에 연결하는 방식은 어떻게 작동하나요?',
            a: '컴퓨터에서 LM Studio나 Ollama를 실행하고 로컬 네트워크 접속을 허용한 뒤(LM Studio는 "Serve on Local Network", Ollama는 OLLAMA_HOST 변수) Arbiter에 호스트와 포트를 입력합니다. 모델은 컴퓨터에서 실행되고 휴대전화는 채팅 화면이 됩니다. 두 기기는 같은 네트워크에 있어야 합니다.',
          },
          {
            q: 'Arbiter는 유료인가요?',
            a: '다운로드는 무료이며 구독이 없습니다. 인앱 구매는 선택 후원금으로, 미국 App Store 기준 1.99, 4.99, 9.99, 19.99달러입니다.',
          },
          {
            q: 'Arbiter로 문서를 요약할 수 있나요?',
            a: '네. PDF, DOCX, RTF, HTML, Markdown, CSV, JSON, 코드, 텍스트 파일을 첨부해 요약이나 핵심 내용을 요청할 수 있습니다. 대화 중인 모델이 기기 또는 연결한 컴퓨터에서 처리합니다.',
          },
          {
            q: 'Arbiter의 Android나 Windows 버전이 있나요?',
            a: '아니요. Arbiter는 iPhone, iPad, Mac에서 실행되며 개발자는 Android·Windows 버전을 제공하지 않습니다.',
          },
          {
            q: 'Arbiter는 Loci나 Private LLM과 비교해 어떤가요?',
            a: 'Loci는 엄선된 모델로 iPhone, iPad, Android, Mac, Windows를 지원합니다. Private LLM은 Apple 전용이며 140개 이상의 모델을 내세우는 1회 구매 앱입니다. Arbiter는 Apple 전용 무료 앱으로 GGUF·MLX를 가져오고 네트워크에서 LM Studio, Ollama, Arbiter for Mac에 연결합니다.',
          },
          {
            q: 'Arbiter의 웹 검색은 데이터를 기기 밖으로 보내나요?',
            a: '켜면 보냅니다. 웹 검색은 기본적으로 꺼져 있고 메시지별로 켜며, 문서에 따르면 전체 대화가 아닌 검색어만 search.askarbiter.ai로 전송됩니다.',
          },
          {
            q: 'Arbiter에 대한 사용자 평가가 있나요?',
            a: '미국 App Store에는 18건의 평가로 평균 5점 만점에 4.7점이 표시됩니다. 표본이 작으므로 초기 참고 자료로만 보세요. PromptQuorum은 이 앱을 테스트하지 않았습니다.',
          },
          {
            q: '외출 중에도 Arbiter로 내 컴퓨터를 쓸 수 있나요?',
            a: '개발자는 컴퓨터 연결을 로컬 네트워크용으로만 설명합니다. 외부에서 접속하려면 LM Studio가 Locally 앱에서 LM Link를 제공하며, LM Studio에 따르면 종단 간 암호화됩니다.',
          },
          {
            q: 'Arbiter를 써도 개인정보 보호법을 고려해야 하나요?',
            a: '네. 로컬 처리는 제3자 전송을 줄이지만 그것만으로 개인정보 보호법 준수가 보장되지는 않으며, 웹 검색과 모델 다운로드는 네트워크를 사용합니다. 개인정보 처리방침을 확인하고 업무용이라면 법률 자문을 받으세요.',
          },
          {
            q: 'Arbiter를 업무용으로 써도 되나요?',
            a: '데이터를 회사 기기에 두어야 하는 간단한 내부 작업에는 고려할 수 있습니다. 도입 전에 IT 부서는 개인정보 처리방침, 인증이 없는 Mac 서버, 내부 규정을 검토해야 합니다. 이 리뷰는 개발자의 공개 설명에 근거하며 보안 감사가 아닙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Apple 기기를 쓰면서 계정 없는 무료 로컬 AI 채팅과 문서 요약을 원하고, LM Studio, Ollama, Arbiter for Mac으로 내 컴퓨터의 더 큰 모델까지 쓰려는 사용자에게 Arbiter는 설치할 만합니다. 버전 0.3.0에서 직접 보유한 GGUF·MLX 모델을 가져올 수 있게 되었습니다. 한계도 분명합니다. Android·Windows 버전이 없고, 컴퓨터 연결은 로컬 네트워크용이며, Mac 서버에는 자체 인증이 없습니다. 개인정보 보호는 개발자의 설명에 의존하고, 선택 기능인 웹 검색은 기기 밖으로 나갑니다. Android나 Windows라면 Loci를, Apple에서 양자화를 세밀하게 다루려면 Private LLM을 비교해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Arbiter - Local AI Chat](https://apps.apple.com/us/app/arbiter-local-ai-chat/id6747954532) — 공식 등록 정보, 카테고리, 가격, 개발자 정보.',
          '[Arbiter 공식 사이트 (askarbiter.ai)](https://www.askarbiter.ai/) — 제품 개요와 기능.',
          '[App Store의 Loci](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) — 비교 참고용, 크로스 플랫폼 온디바이스 AI 앱.',
          '[Private LLM 공식 사이트](https://privatellm.app/en) — 비교 참고용, 더 큰 모델 라이브러리를 갖춘 Apple 전용 로컬 LLM 앱.',
          '[Arbiter 개인정보 처리방침](https://www.askarbiter.ai/privacy/) — 데이터 처리와 웹 검색(영어).',
          '[Arbiter 문서](https://www.askarbiter.ai/documentation) — Mac 서버, 로컬 네트워크, 모델 카탈로그(영어).',
          '[LM Studio: 로컬 네트워크에서 제공하기](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — 컴퓨터 설정(영어).',
          '[Ollama FAQ](https://docs.ollama.com/faq) — OLLAMA_HOST로 네트워크 접속 허용(영어).',
          '[LM Studio: Locally와 LM Link](https://lmstudio.ai/blog/locally-lm-link) — 원격 접속 대안(영어).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 콘텐츠',
        items: [
          '[Loci AI 리뷰: 아이폰, Android, 아이패드, Mac용 프라이빗 오프라인 AI](/ko/power-local-llm/loci-ai-review-offline-local-ai) — Arbiter와 비교할 크로스 플랫폼 온디바이스 AI 앱.',
          '[2026년 아이폰용 베스트 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — PocketPal AI, Private LLM, Apple Intelligence를 포함한 아이폰 앱 총정리.',
          '[2026년 베스트 모바일 LLM 모델: Phi-4 Mini 대 Gemma 4 대 SmolLM](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm) — Arbiter가 지원하는 것과 동일한 모델 계열을 다루는 모델 계층 보완 자료.',
          '[태블릿에서 로컬 LLM 실행하기: 아이패드와 Android (2026)](/ko/power-local-llm/run-ai-on-tablet-ipad-android) — 태블릿의 온디바이스 및 원격 추론을 다루는 기기 중심 가이드.',
          '[2026년 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 모든 플랫폼을 아우르는 종합 앱 및 도구 디렉터리.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Arbiter Local AI Chat 리뷰 (2026): 아이폰용 프라이빗 오프라인 AI',
      'description': 'Arbiter 리뷰: 이 프라이버시 우선 오프라인 AI 채팅 앱은 아이폰에서 쓸 만할까요? 온디바이스 모델, 문서 요약, LM Studio/Ollama 연동, 하드웨어 요구사항과 가격을 다룹니다.',
      'datePublished': '2026-09-04',
      'dateModified': '2026-12-13',
      'author': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'inLanguage': 'ko',
      'url': 'https://www.promptquorum.com/ko/power-local-llm/arbiter-local-ai-chat-review',
      'articleBody': 'Arbiter는 Jordan Stone이 개발한, 프라이빗 온디바이스 AI 채팅을 위한 무료 아이폰 앱입니다. 오픈소스 모델(Gemma, Llama, DeepSeek, Qwen, Mistral)을 로컬로 실행하거나, LM Studio, Ollama, Arbiter for Mac을 통해 본인 소유의 PC나 Mac에 있는 더 큰 모델에 연결합니다.',
      'speakable': { '@type': 'SpeakableSpecification', 'cssSelector': ['.article-intro', '.key-takeaways'] },
      'educationalLevel': 'Beginner',
      'proficiencyLevel': 'Beginner',
      'audience': { '@type': 'Audience', 'audienceType': '프라이빗 오프라인 AI 채팅과 문서 요약을 위해 Arbiter를 사용할지 결정하려는 아이폰 사용자' },
      'about': [
        { '@type': 'Thing', 'name': 'Arbiter - Local AI Chat' },
        { '@type': 'Thing', 'name': '온디바이스 AI' },
        { '@type': 'Thing', 'name': '로컬 LLM 앱' },
        { '@type': 'Thing', 'name': '모바일 프라이버시' },
      ],
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ko/power-local-llm/arbiter-local-ai-chat-review',
      },
    },
  },
}
