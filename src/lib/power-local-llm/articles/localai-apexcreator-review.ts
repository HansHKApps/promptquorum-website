// LocalAI (ApexCreator) Review: Offline AI Chat, Document RAG, and Vision for Android
// Slug: localai-apexcreator-review
// Companion to: toolneuron-review, layla-review, rikkahub-review, maid-review, pocketpal-ai-review,
// best-local-llm-apps-android-2026, local-llm-software-directory
// Not to be confused with the separately reviewed `localai` project (mudler/LocalAI, the
// OpenAI-compatible local inference server) — unrelated project, same name.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-en.webp',
    title: 'LocalAI Review: ApexCreator\'s Offline Android AI Chat App',
    seoTitle: 'LocalAI (ApexCreator) Review: Offline Android AI Chat',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp), by developer [Apex Creators](https://www.apexcreators.co.in/), is a free Android app that runs GGUF language models on the phone via llama.cpp, with an optional paid upgrade called Supporter. Per its Google Play listing, it adds document chat over PDF, Word, Excel, CSV, and text files, photo analysis with an on-device vision model, and a set of built-in tools. Unlike [ToolNeuron](/power-local-llm/toolneuron-review), this app is closed-source, with no public source repository found. Claims below come from the store listing, privacy policy, and developer website; PromptQuorum has not tested the app.',
    metaDescription:
      'LocalAI (ApexCreator) review 2026: free Android app for offline AI chat, PDF/document RAG, and vision models via llama.cpp, with an optional premium tier. Closed source — what the listing claims and what this review could not verify.',
    twitterDescription:
      'LocalAI (ApexCreator) review: a free Android app running GGUF models on the phone via llama.cpp, with document chat, photo analysis, and optional cloud keys, per its Play Store listing. Closed source.',
    audience:
      'Android users considering a free, on-device AI chat app with document and vision features, who want a clear-eyed read on what is confirmed versus what only the app\'s own store listing claims.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM is a free Android app by Apex Creators that runs GGUF language models on the phone via llama.cpp, with an optional paid upgrade called Supporter.** Per its Google Play listing, it adds document chat over PDF, Word, Excel, CSV, and text files, on-device vision and photo OCR, and built-in tools such as a translator and a web summarizer. The app is closed-source, and no public source repository was found. Readers who want an open-source alternative should read the [ToolNeuron review](/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get LocalAI', anchor: 'get-it' },
      { label: 'What LocalAI Is', anchor: 'what-is-localai' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Features: Document Chat, Vision, and Studio Tools', anchor: 'features' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'Privacy and Open-Source Status', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'LocalAI vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use LocalAI', anchor: 'who-should-use' },
      { label: 'Who Should Not Use LocalAI', anchor: 'who-should-not-use' },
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
            text: 'LocalAI: Offline AI Chat LLM is a free, closed-source Android app by Apex Creators that runs GGUF models on the phone via llama.cpp, with document chat and photo analysis per its Google Play listing and an optional paid upgrade.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a free Android chat app that can also read your PDFs and look at your photos on your phone. The developer publishes a privacy policy but not the code, so you have to take its privacy and feature statements largely on trust.',
          },
        ],
        items: [
          'Price: free to [download](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp); in-app purchases from $1.09 to $104.99 per item on the US Google Play listing.',
          'Developer: Apex Creators, operated by Abhinav Kumar in Bihar, India (support: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'Engine: [llama.cpp](https://github.com/ggml-org/llama.cpp) for GGUF models, running on the phone.',
          'Features beyond chat: document chat over PDF, Word, Excel, CSV, and text files; on-device vision and photo OCR; voice dictation and read-aloud; built-in Studio tools.',
          'Open source status: closed source; no public source repository was found for the app.',
          'Google Play rating: 3.1 out of 5 from 262 reviews, with 50,000+ downloads.',
          'Version 26.12.3, last updated on [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) on December 12, 2026. This review found the app under this name on Google Play only.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the app\'s Google Play listing, its privacy policy, and the developer\'s website. PromptQuorum has not tested the app or audited its code; because the source is not published, no code audit was possible.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM is listed on Google Play; this review found no other download channel for it.**',
          'This review is a companion to PromptQuorum\'s [Local LLM Software Directory](/directory), which indexes local-AI tools across platforms, including this app\'s own entry.',
        ],
        columns: ['Channel', 'Get It'],
        rows: [
          {
            'Channel': 'Google Play',
            'Get It': '[LocalAI: Offline AI Chat LLM on Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'The app is free to download. Google Play lists in-app purchases from $1.09 to $104.99 per item (US) and does not say which price belongs to which item.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'What LocalAI Is',
        content: [
          '**LocalAI: Offline AI Chat LLM is an Android app that runs GGUF-format language models on the phone through llama.cpp.** Beyond plain chat, its Google Play listing describes document chat, photo analysis, voice dictation, and built-in tools for tasks such as summarizing web pages and translating text.',
          'The developer is [Apex Creators](https://www.apexcreators.co.in/), a team based in India; the [privacy policy](https://weareapexcreators.github.io/policies/llm-pp.txt) names Abhinav Kumar as the operator. The policy states that there are no ads, no tracking, and no account. No public source repository was found for the app, which is a meaningful difference from open-source alternatives like [ToolNeuron](/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setting up LocalAI takes a few steps.** How long it takes depends mostly on the size of the model you download.',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Get [LocalAI: Offline AI Chat LLM from Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). The app itself is free to install.',
          },
          {
            title: 'Download a GGUF model',
            whyItMatters: 'Browse Hugging Face inside the app or import a GGUF file from storage. Downloading needs an internet connection; the listing says interrupted downloads resume.',
          },
          {
            title: 'Chat, or add a document for RAG',
            whyItMatters: 'Attach a PDF, Word, Excel, CSV, or text file and ask questions about it. The listing says files are read and searched on the phone.',
          },
          {
            title: 'Optional: use a vision-capable model',
            whyItMatters: 'Snap or import a photo to describe a scene or extract text with an on-device vision model. Solving a photographed equation needs Supporter.',
          },
          {
            title: 'Optional: upgrade to Supporter',
            whyItMatters: 'Supporter unlocks five Studio tools, hands-free voice mode, cloud API keys, and extra themes. Core chat and local models stay free.',
          },
        ],
        note: 'PromptQuorum has not tested model compatibility or download sizes. Check the listing before a large download or a purchase.',
      },
      features: {
        id: 'features',
        title: 'Features: Document Chat, Vision, and Studio Tools',
        content: [
          '**Per its Google Play listing, LocalAI runs GGUF models through [llama.cpp](https://github.com/ggml-org/llama.cpp) and adds several features beyond plain chat.** Document chat covers PDF, Word, Excel, CSV, and text files, which the listing says are read and searched on the phone. An on-device vision model handles photo description and text extraction.',
          'Four Studio tools are free: a document assistant, a web summarizer, a local translator, and an artifacts playground for HTML, SVG, and code. Supporter adds step-by-step math, a camera math solver, a diagram editor, a food scanner, and offline device actions. The listing also names 22 themes and 39 languages.',
          'PromptQuorum has not tested these features; they are the app\'s own stated capabilities, not measured results.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**LocalAI is free to download and use for chat with local models; the paid upgrade is called Supporter.** The US Google Play listing shows in-app purchases from $1.09 to $104.99 per item. The developer\'s privacy policy refers to an optional subscription or in-app item, and prices can differ by region.',
        ],
        note: 'Check which item and billing period you are buying on the [Google Play listing](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) before you pay.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Open-Source Status',
        content: [
          '**LocalAI is closed-source, and its developer publishes a [privacy policy](https://weareapexcreators.github.io/policies/llm-pp.txt) with an effective date of August 13, 2026.** The policy says local chats and attached files are processed on the phone and chats are stored in an encrypted local database. Because the code is not published, these statements cannot be checked against it.',
          'This is a meaningful difference from an app like [ToolNeuron](/power-local-llm/toolneuron-review), whose code is published. Readers who weigh independent verifiability heavily should factor that in before installing.',
        ],
        items: [
          '**Data safety section.** On Google Play the developer declares that no data is collected or shared with third parties.',
          '**Network use.** The policy names model downloads from Hugging Face, in-app purchases through the app store, font resources, and optional cloud providers.',
          '**Cloud keys change the picture.** If you add your own API key, your messages go from the phone to that provider under its privacy policy.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Free base app with a broad feature set',
            'What it means in real use': 'Chat, document RAG, and vision model support cost nothing to try.',
            'Limitation / caveat': 'PromptQuorum has not tested how well each feature performs.',
          },
          {
            'Benefit': 'Document and vision features beyond plain chat',
            'What it means in real use': 'Fewer separate apps needed for PDF/Office chat or image analysis.',
            'Limitation / caveat': 'Feature depth and reliability rest on the listing\'s own description, not independent testing.',
          },
          {
            'Benefit': 'Optional cloud models with your own key',
            'What it means in real use': 'Supporter adds keys for OpenAI, Anthropic, or OpenRouter, or a self-hosted Ollama server.',
            'Limitation / caveat': 'Messages sent to a cloud provider leave the phone.',
          },
          {
            'Benefit': 'Optional premium tier, not a hard paywall',
            'What it means in real use': 'Core features are usable for free before deciding whether to pay.',
            'Limitation / caveat': 'The listing does not say which in-app price belongs to which item.',
          },
        ],
        note: 'Closed source, with no public repository found: unlike ToolNeuron, the claims above cannot be checked against published code.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI vs. Alternatives',
        columns: ['App', 'Platforms', 'Price', 'Open source', 'Key difference'],
        rows: [
          {
            'App': 'LocalAI (ApexCreator)',
            'Platforms': 'Android only',
            'Price': 'Free; in-app items $1.09–$104.99',
            'Open source': 'No — closed source, no public repository found',
            'Key difference': 'Document chat, vision, and optional cloud keys, per the listing; source not published',
          },
          {
            'App': '[ToolNeuron](/power-local-llm/toolneuron-review)',
            'Platforms': 'Android only',
            'Price': 'Free, open source (MIT)',
            'Open source': 'Yes — public GitHub repository',
            'Key difference': 'Similar breadth of features (RAG, voice, plugins), fully auditable source code',
          },
          {
            'App': '[Layla](/power-local-llm/layla-review)',
            'Platforms': 'Android and iOS',
            'Price': '$19.99 one-time purchase, plus in-app tiers',
            'Open source': 'No — closed source',
            'Key difference': 'Persona and roleplay focus, with an optional opt-in cloud mode',
          },
          {
            'App': '[RikkaHub](/power-local-llm/rikkahub-review)',
            'Platforms': 'Android only',
            'Price': 'Free, open source',
            'Open source': 'Yes',
            'Key difference': 'Another free, open-source Android option for direct comparison',
          },
        ],
        note: 'Platform, price, and feature details for third-party apps change frequently — verify current specifics on each app\'s own listing before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use LocalAI',
        items: [
          '**Android users who want a free app with document and vision features bundled in.** PDF/Office chat and vision model support go beyond plain text chat, per the listing.',
          '**Readers who don\'t weight source-code transparency heavily.** If verifying the code yourself is not a priority, the closed-source status may not matter to your use case.',
          '**Readers already comparing several Android local-AI apps.** It is a useful free data point next to open-source options like ToolNeuron and RikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use LocalAI',
        items: [
          '**iPhone, desktop, or web users.** LocalAI is listed for Android on Google Play. The same developer lists a separately named iPhone app, [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262), which PromptQuorum has not tested or compared.',
          '**Readers who want to audit the app\'s source code themselves.** This review found no public repository; an open-source alternative like [ToolNeuron](/power-local-llm/toolneuron-review) allows independent code review.',
          '**Readers who expect GPU acceleration.** The listing says the app uses the CPU by default and that GPU Vulkan is disabled on Android.',
          '**Readers who weight app-store ratings heavily.** Google Play shows 3.1 out of 5 from 262 reviews.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LocalAI (ApexCreator) free?',
            a: 'The base app is free to download and use, including chat with local models. Google Play lists in-app purchases from $1.09 to $104.99 per item (US) for the optional upgrade.',
          },
          {
            q: 'Who makes LocalAI: Offline AI Chat LLM?',
            a: 'Apex Creators, a team based in India. The privacy policy names Abhinav Kumar as the operator. The [developer website](https://www.apexcreators.co.in/) is apexcreators.co.in, and the support address is [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: 'What can LocalAI do beyond chat?',
            a: 'Per its Google Play listing: document chat over PDF, Word, Excel, CSV, and text files; on-device vision and photo OCR; voice dictation and read-aloud; and built-in Studio tools. PromptQuorum has not tested these features.',
          },
          {
            q: 'Is LocalAI open source?',
            a: 'No public source repository was found for the app, so it is treated as closed source here. The developer\'s GitHub account shows a privacy-policy repository, not the app code.',
          },
          {
            q: 'Does LocalAI work offline?',
            a: 'Per its listing, yes: chat, documents, and vision run offline once a model is downloaded. Model downloads and optional cloud features need an internet connection.',
          },
          {
            q: 'How does LocalAI compare to ToolNeuron?',
            a: '[ToolNeuron](/power-local-llm/toolneuron-review) is free and open source, with a public GitHub repository. LocalAI (ApexCreator) offers document chat and vision per its listing, adds paid extras, and does not publish its source. Choose based on whether auditable code matters to you.',
          },
          {
            q: 'What phone do you need for LocalAI?',
            a: 'The listing gives no minimum. It says phones with 8 GB of RAM or more and a modern Snapdragon or Dimensity chip generate text faster, and that the app checks RAM before loading a model. It uses the CPU by default.',
          },
          {
            q: 'Which models can LocalAI run?',
            a: 'Per the listing, quantized GGUF models from Hugging Face or imported from storage, including the LLaMA, Qwen, Gemma, Phi, Mistral, and DeepSeek families. Larger models need more RAM, so start with a small one.',
          },
          {
            q: 'Does LocalAI send data to the cloud?',
            a: 'According to the developer\'s privacy policy, local chats, files, and voice are processed on the phone. Data leaves the phone when you download models, buy in the app, or use an optional cloud provider or Ollama server. PromptQuorum has not tested this.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'LocalAI: Offline AI Chat LLM, per its Google Play listing, puts a broad feature set into a free Android app: chat with local models via llama.cpp, document chat over common office formats, photo analysis, and built-in tools.',
          'The caution is that the code is not published. The developer has a website and a privacy policy, but neither lets you verify what the app does, and the Google Play rating is 3.1 out of 5.',
          'Readers who want to try a free, feature-rich Android local AI app and don\'t weigh source-code transparency heavily can reasonably try it; readers who want published source should start with [ToolNeuron](/power-local-llm/toolneuron-review) or [RikkaHub](/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LocalAI: Offline AI Chat LLM on Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): features, in-app price range, rating, version, and data safety section.',
          '[LocalAI privacy policy](https://weareapexcreators.github.io/policies/llm-pp.txt): operator, on-device processing, network use, and cloud keys.',
          '[Apex Creators website](https://www.apexcreators.co.in/) and [terms of service](https://www.apexcreators.co.in/terms): developer location and governing law (India).',
          '[Apex Creators on GitHub](https://github.com/weareapexcreators): public repositories of the developer account.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ToolNeuron Review](/power-local-llm/toolneuron-review) — a similarly broad, free, open-source Android alternative with a public GitHub repository.',
          '[Layla Review](/power-local-llm/layla-review) — a paid, cross-platform on-device companion app with an optional cloud mode.',
          '[RikkaHub Review](/power-local-llm/rikkahub-review) — another free, open-source Android local-AI chat app.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source local AI app for iOS and Android.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-de.webp',
    title: 'LocalAI-Rezension: ApexCreators Offline-KI-Chat-App für Android',
    seoTitle: 'LocalAI-Rezension (ApexCreator): Offline-KI-Chat für Android',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) von [Apex Creators](https://www.apexcreators.co.in/) ist eine kostenlose Android-App, die GGUF-Sprachmodelle über llama.cpp auf dem Smartphone ausführt, mit einem optionalen kostenpflichtigen Upgrade namens Supporter. Laut Google-Play-Eintrag bietet sie zusätzlich Chat mit PDF-, Word-, Excel-, CSV- und Textdateien, Fotoanalyse mit einem lokalen Vision-Modell und eine Reihe integrierter Werkzeuge. Anders als [ToolNeuron](/de/power-local-llm/toolneuron-review) ist die App Closed Source; ein öffentliches Quellcode-Repository wurde nicht gefunden. Die Angaben unten stammen aus Store-Eintrag, Datenschutzerklärung und Entwickler-Website; PromptQuorum hat die App nicht getestet.',
    metaDescription:
      'LocalAI-Rezension (ApexCreator) 2026: kostenlose Android-App für offline KI-Chat, PDF-/Dokumenten-RAG und Vision-Modelle über llama.cpp, mit optionaler Premium-Stufe. Quellcodegeschlossen — was der Eintrag behauptet und was diese Rezension nicht verifizieren konnte.',
    twitterDescription:
      'LocalAI-Rezension (ApexCreator): kostenlose Android-App, die GGUF-Modelle über llama.cpp auf dem Smartphone ausführt, mit Dokumenten-Chat, Fotoanalyse und optionalen Cloud-Schlüsseln laut Play-Store-Eintrag. Closed Source.',
    audience:
      'Android-Nutzer, die eine kostenlose, on-device laufende KI-Chat-App mit Dokumenten- und Vision-Funktionen in Betracht ziehen und eine unverblümte Einschätzung darüber wollen, was bestätigt ist und was nur der eigene Store-Eintrag der App behauptet.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM ist eine kostenlose Android-App von Apex Creators, die GGUF-Sprachmodelle über llama.cpp auf dem Smartphone ausführt, mit einem optionalen Upgrade namens Supporter.** Laut Google-Play-Eintrag bietet sie zusätzlich Chat mit PDF-, Word-, Excel-, CSV- und Textdateien, lokale Bildanalyse mit Foto-OCR und integrierte Werkzeuge wie Übersetzer und Web-Zusammenfassung. Die App ist Closed Source, ein öffentliches Repository wurde nicht gefunden. Wer eine quelloffene Alternative sucht, liest die [ToolNeuron-Rezension](/de/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich die Installation von LocalAI (ApexCreator)?',
        answer:
          'Das hängt davon ab, wie wichtig Ihnen offener Quellcode ist. Chat und lokale Modelle sind kostenlos, laut Eintrag kommen Dokumenten-Chat und Fotoanalyse hinzu. Der Entwickler veröffentlicht eine Datenschutzerklärung, aber nicht den Code, sodass sich die Erklärung nicht daran prüfen lässt. Wer veröffentlichten Quellcode möchte, probiert zuerst ToolNeuron.',
        bullets: [
          'Kostenlos herunterladbar und nutzbar; Google Play nennt In-App-Käufe von 1,09 € bis 109,99 € pro Artikel (Deutschland).',
          'Führt GGUF-Sprachmodelle über llama.cpp auf dem Smartphone aus; laut Eintrag funktionieren Chat, Dokumente und Vision nach dem Modell-Download offline.',
          'Supporter ergänzt fünf Studio-Werkzeuge, einen freihändigen Sprachmodus, weitere Themes und eigene API-Schlüssel für Cloud-Modelle.',
          'Closed Source: Anders als bei ToolNeuron wurde kein öffentliches Quellcode-Repository gefunden.',
          'Google Play zeigt 3,1 von 5 bei 262 Rezensionen und über 50.000 Downloads; letztes Update der App am 12. Dezember 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'LocalAI holen', anchor: 'get-it' },
      { label: 'Was LocalAI ist', anchor: 'what-is-localai' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Funktionen: Dokumenten-Chat, Vision und Studio-Werkzeuge', anchor: 'features' },
      { label: 'Preise', anchor: 'pricing' },
      { label: 'Datenschutz und Open-Source-Status', anchor: 'privacy' },
      { label: 'Kompromisse: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'LocalAI vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer LocalAI nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer LocalAI nicht nutzen sollte', anchor: 'who-should-not-use' },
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
            text: 'LocalAI: Offline AI Chat LLM ist eine kostenlose Closed-Source-App für Android von Apex Creators, die GGUF-Modelle über llama.cpp auf dem Smartphone ausführt, laut Google-Play-Eintrag mit Dokumenten-Chat und Fotoanalyse sowie einem optionalen Upgrade.',
          },
          {
            type: 'plain-terms',
            text: 'Eine kostenlose Android-Chat-App, die auf dem Smartphone auch PDFs liest und Fotos auswertet. Der Entwickler veröffentlicht eine Datenschutzerklärung, aber nicht den Code, sodass Sie den Angaben zu Datenschutz und Funktionen weitgehend vertrauen müssen.',
          },
        ],
        items: [
          'Preis: kostenlos zum [Herunterladen](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp); In-App-Käufe von 1,09 € bis 109,99 € pro Artikel im deutschen Google-Play-Eintrag.',
          'Entwickler: Apex Creators, betrieben von Abhinav Kumar in Bihar, Indien (Support: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'Engine: [llama.cpp](https://github.com/ggml-org/llama.cpp) für GGUF-Modelle, auf dem Smartphone ausgeführt.',
          'Funktionen über Chat hinaus: Chat mit PDF-, Word-, Excel-, CSV- und Textdateien; lokale Bildanalyse und Foto-OCR; Diktat und Vorlesen; integrierte Studio-Werkzeuge.',
          'Open-Source-Status: Closed Source; kein öffentliches Quellcode-Repository gefunden.',
          'Google-Play-Bewertung: 3,1 von 5 bei 262 Rezensionen, über 50.000 Downloads.',
          'Version 26.12.3, zuletzt am 12. Dezember 2026 auf [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) aktualisiert. Unter diesem Namen wurde die App nur bei Google Play gefunden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf den Google-Play-Eintrag, die Datenschutzerklärung und die Website des Entwicklers. PromptQuorum hat die App weder getestet noch ihren Code geprüft; da der Quellcode nicht veröffentlicht ist, war keine Code-Prüfung möglich.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'LocalAI holen',
        content: [
          '**LocalAI: Offline AI Chat LLM ist bei Google Play gelistet; für diese Rezension wurde kein anderer Download-Weg gefunden.**',
          'Diese Rezension ist eine Ergänzung zu PromptQuorums [Verzeichnis lokaler LLM-Software](/de/directory), das lokale KI-Tools über Plattformen hinweg auflistet, einschließlich des eigenen Eintrags dieser App.',
        ],
        columns: ['Kanal', 'Holen'],
        rows: [
          {
            'Kanal': 'Google Play',
            'Holen': '[LocalAI: Offline AI Chat LLM bei Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'Die App ist kostenlos herunterladbar. Google Play nennt In-App-Käufe von 1,09 € bis 109,99 € pro Artikel (Deutschland), ohne Preise einzelnen Artikeln zuzuordnen.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'Was LocalAI ist',
        content: [
          '**LocalAI: Offline AI Chat LLM ist eine Android-App, die Sprachmodelle im GGUF-Format über llama.cpp auf dem Smartphone ausführt.** Über den Chat hinaus beschreibt der Google-Play-Eintrag Dokumenten-Chat, Fotoanalyse, Diktat und integrierte Werkzeuge, etwa zum Zusammenfassen von Webseiten und zum Übersetzen.',
          'Entwickler ist [Apex Creators](https://www.apexcreators.co.in/), ein Team mit Sitz in Indien; die [Datenschutzerklärung](https://weareapexcreators.github.io/policies/llm-pp.txt) nennt Abhinav Kumar als Betreiber. Laut Erklärung gibt es keine Werbung, kein Tracking und kein Konto. Ein öffentliches Quellcode-Repository wurde nicht gefunden, ein wichtiger Unterschied zu quelloffenen Alternativen wie [ToolNeuron](/de/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung von LocalAI braucht nur wenige Schritte.** Wie lange sie dauert, hängt vor allem von der Größe des Modell-Downloads ab.',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Holen Sie [LocalAI: Offline AI Chat LLM bei Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). Die App selbst ist kostenlos installierbar.',
          },
          {
            title: 'Ein GGUF-Modell herunterladen',
            whyItMatters: 'Durchsuchen Sie Hugging Face in der App oder importieren Sie eine GGUF-Datei aus dem Speicher. Der Download braucht Internet; laut Eintrag werden unterbrochene Downloads fortgesetzt.',
          },
          {
            title: 'Chatten oder ein Dokument für RAG hinzufügen',
            whyItMatters: 'Fügen Sie eine PDF-, Word-, Excel-, CSV- oder Textdatei an und stellen Sie Fragen dazu. Laut Eintrag werden die Dateien auf dem Smartphone gelesen und durchsucht.',
          },
          {
            title: 'Optional: ein vision-fähiges Modell nutzen',
            whyItMatters: 'Fotografieren oder importieren Sie ein Bild, um es beschreiben oder Text auslesen zu lassen, mit einem lokalen Vision-Modell. Das Lösen fotografierter Gleichungen erfordert Supporter.',
          },
          {
            title: 'Optional: auf Supporter upgraden',
            whyItMatters: 'Supporter schaltet fünf Studio-Werkzeuge, den freihändigen Sprachmodus, Cloud-API-Schlüssel und weitere Themes frei. Chat und lokale Modelle bleiben kostenlos.',
          },
        ],
        note: 'PromptQuorum hat Modellkompatibilität und Downloadgrößen nicht getestet. Prüfen Sie den Eintrag vor einem großen Download oder Kauf.',
      },
      features: {
        id: 'features',
        title: 'Funktionen: Dokumenten-Chat, Vision und Studio-Werkzeuge',
        content: [
          '**Laut Google-Play-Eintrag führt LocalAI GGUF-Modelle über [llama.cpp](https://github.com/ggml-org/llama.cpp) aus und bietet mehr als reinen Chat.** Der Dokumenten-Chat umfasst PDF-, Word-, Excel-, CSV- und Textdateien, die laut Eintrag auf dem Smartphone gelesen und durchsucht werden. Ein lokales Vision-Modell beschreibt Fotos und liest Text aus.',
          'Vier Studio-Werkzeuge sind kostenlos: Dokumenten-Assistent, Web-Zusammenfassung, lokaler Übersetzer und ein Artifacts-Spielplatz für HTML, SVG und Code. Supporter ergänzt Mathematik Schritt für Schritt, einen Kamera-Mathelöser, einen Diagramm-Editor, einen Lebensmittel-Scanner und Offline-Geräteaktionen. Der Eintrag nennt außerdem 22 Themes und 39 Sprachen.',
          'PromptQuorum hat diese Funktionen nicht getestet; es sind die eigenen Angaben der App, keine Messergebnisse.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preise',
        content: [
          '**LocalAI ist für den Chat mit lokalen Modellen kostenlos; das kostenpflichtige Upgrade heißt Supporter.** Der deutsche Google-Play-Eintrag zeigt In-App-Käufe von 1,09 € bis 109,99 € pro Artikel. Die Datenschutzerklärung spricht von einem optionalen Abonnement oder In-App-Artikel.',
        ],
        note: 'Prüfen Sie im [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) vor dem Bezahlen, welchen Artikel und Abrechnungszeitraum Sie kaufen.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Open-Source-Status',
        content: [
          '**LocalAI ist Closed Source, und der Entwickler veröffentlicht eine [Datenschutzerklärung](https://weareapexcreators.github.io/policies/llm-pp.txt) mit Gültigkeit ab dem 13. August 2026.** Laut Erklärung werden lokale Chats und angehängte Dateien auf dem Smartphone verarbeitet und Chats in einer verschlüsselten lokalen Datenbank gespeichert. Da der Code nicht veröffentlicht ist, lässt sich das nicht daran prüfen.',
          'Das unterscheidet die App deutlich von [ToolNeuron](/de/power-local-llm/toolneuron-review), dessen Code veröffentlicht ist. Wem unabhängige Überprüfbarkeit wichtig ist, sollte das vor der Installation berücksichtigen.',
        ],
        items: [
          '**Datensicherheit.** Bei Google Play erklärt der Entwickler, dass keine Daten erhoben oder an Dritte weitergegeben werden.',
          '**Netzwerknutzung.** Die Erklärung nennt Modell-Downloads von Hugging Face, In-App-Käufe über den App-Store, Schriftressourcen und optionale Cloud-Anbieter.',
          '**Cloud-Schlüssel ändern das Bild.** Mit eigenem API-Schlüssel gehen Ihre Nachrichten vom Smartphone an diesen Anbieter, nach dessen Datenschutzregeln.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Kompromisse: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'Kostenlose Basis-App mit breitem Funktionsspektrum',
            'Was das in der Praxis bedeutet': 'Chat, Dokumenten-RAG und Unterstützung für Vision-Modelle kosten nichts zum Ausprobieren.',
            'Einschränkung / Hinweis': 'PromptQuorum hat nicht getestet, wie gut die einzelnen Funktionen arbeiten.',
          },
          {
            'Vorteil': 'Dokumenten- und Vision-Funktionen über den Chat hinaus',
            'Was das in der Praxis bedeutet': 'Weniger separate Apps nötig für PDF-/Office-Chat oder Bildanalyse.',
            'Einschränkung / Hinweis': 'Funktionstiefe und Zuverlässigkeit beruhen auf der eigenen Beschreibung des Eintrags, nicht auf unabhängigen Tests.',
          },
          {
            'Vorteil': 'Optionale Cloud-Modelle mit eigenem Schlüssel',
            'Was das in der Praxis bedeutet': 'Supporter erlaubt Schlüssel für OpenAI, Anthropic oder OpenRouter oder einen eigenen Ollama-Server.',
            'Einschränkung / Hinweis': 'An Cloud-Anbieter gesendete Nachrichten verlassen das Smartphone.',
          },
          {
            'Vorteil': 'Optionale Premium-Stufe, keine harte Paywall',
            'Was das in der Praxis bedeutet': 'Kernfunktionen sind kostenlos nutzbar, bevor man sich für eine Zahlung entscheidet.',
            'Einschränkung / Hinweis': 'Der Eintrag ordnet die In-App-Preise keinen einzelnen Artikeln zu.',
          },
        ],
        note: 'Closed Source ohne gefundenes öffentliches Repository: Anders als bei ToolNeuron lassen sich die Angaben oben nicht am Code prüfen.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI vs. Alternativen',
        columns: ['App', 'Plattformen', 'Preis', 'Quelloffen', 'Hauptunterschied'],
        rows: [
          {
            'App': 'LocalAI (ApexCreator)',
            'Plattformen': 'Nur Android',
            'Preis': 'Gratis; In-App-Artikel 1,09 €–109,99 €',
            'Quelloffen': 'Nein — quellcodegeschlossen, kein öffentliches Repository gefunden',
            'Hauptunterschied': 'Dokumenten-Chat, Vision und optionale Cloud-Schlüssel laut Eintrag; Quellcode nicht veröffentlicht',
          },
          {
            'App': '[ToolNeuron](/de/power-local-llm/toolneuron-review)',
            'Plattformen': 'Nur Android',
            'Preis': 'Kostenlos, quelloffen (MIT)',
            'Quelloffen': 'Ja — öffentliches GitHub-Repository',
            'Hauptunterschied': 'Ähnlich breites Funktionsspektrum (RAG, Sprache, Plugins), vollständig prüfbarer Quellcode',
          },
          {
            'App': '[Layla](/de/power-local-llm/layla-review)',
            'Plattformen': 'Android und iOS',
            'Preis': '19,99 $ Einmalkauf, plus In-App-Stufen',
            'Quelloffen': 'Nein — quellcodegeschlossen',
            'Hauptunterschied': 'Persona- und Rollenspiel-Fokus, mit optionalem Opt-in-Cloud-Modus',
          },
          {
            'App': '[RikkaHub](/de/power-local-llm/rikkahub-review)',
            'Plattformen': 'Nur Android',
            'Preis': 'Kostenlos, quelloffen',
            'Quelloffen': 'Ja',
            'Hauptunterschied': 'Eine weitere kostenlose, quelloffene Android-Option zum direkten Vergleich',
          },
        ],
        note: 'Plattform-, Preis- und Funktionsangaben zu Drittanbieter-Apps ändern sich häufig — prüfen Sie vor einer Entscheidung die aktuellen Angaben im jeweiligen App-Eintrag.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer LocalAI nutzen sollte',
        items: [
          '**Android-Nutzer, die eine kostenlose App mit integrierten Dokumenten- und Vision-Funktionen möchten.** PDF-/Office-Chat und Unterstützung für Vision-Modelle gehen laut Eintrag über reinen Text-Chat hinaus.',
          '**Leser, die Quellcode-Transparenz nicht stark gewichten.** Wenn das eigenständige Prüfen des Codes keine Priorität ist, spielt der quellcodegeschlossene Status für Ihren Anwendungsfall möglicherweise keine Rolle.',
          '**Leser, die bereits mehrere lokale KI-Apps für Android vergleichen.** Sie ist ein nützlicher kostenloser Vergleichspunkt neben quelloffenen Optionen wie ToolNeuron und RikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer LocalAI nicht nutzen sollte',
        items: [
          '**iPhone-, Desktop- oder Web-Nutzer.** LocalAI ist bei Google Play für Android gelistet. Derselbe Entwickler führt eine anders benannte iPhone-App, [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262), die PromptQuorum weder getestet noch verglichen hat.',
          '**Leser, die den Quellcode der App selbst prüfen möchten.** Diese Rezension fand kein öffentliches Repository; eine quelloffene Alternative wie [ToolNeuron](/de/power-local-llm/toolneuron-review) erlaubt eine unabhängige Code-Prüfung.',
          '**Wer GPU-Beschleunigung erwartet.** Laut Eintrag nutzt die App standardmäßig die CPU, und GPU-Vulkan ist unter Android deaktiviert.',
          '**Wer App-Store-Bewertungen stark gewichtet.** Google Play zeigt 3,1 von 5 bei 262 Rezensionen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist LocalAI (ApexCreator) kostenlos?',
            a: 'Die Basis-App ist samt Chat mit lokalen Modellen kostenlos. Für das optionale Upgrade nennt Google Play In-App-Käufe von 1,09 € bis 109,99 € pro Artikel (Deutschland).',
          },
          {
            q: 'Wer macht LocalAI: Offline AI Chat LLM?',
            a: 'Apex Creators, ein Team mit Sitz in Indien. Die Datenschutzerklärung nennt Abhinav Kumar als Betreiber. Die [Entwickler-Website](https://www.apexcreators.co.in/) ist apexcreators.co.in, die Support-Adresse [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: 'Was kann LocalAI über den Chat hinaus?',
            a: 'Laut Google-Play-Eintrag: Chat mit PDF-, Word-, Excel-, CSV- und Textdateien, lokale Bildanalyse und Foto-OCR, Diktat und Vorlesen sowie integrierte Studio-Werkzeuge. PromptQuorum hat diese Funktionen nicht getestet.',
          },
          {
            q: 'Ist LocalAI quelloffen?',
            a: 'Es wurde kein öffentliches Quellcode-Repository gefunden, daher gilt die App hier als Closed Source. Das GitHub-Konto des Entwicklers zeigt ein Repository für Datenschutzerklärungen, nicht den App-Code.',
          },
          {
            q: 'Funktioniert LocalAI offline?',
            a: 'Laut Eintrag ja: Chat, Dokumente und Vision laufen nach dem Modell-Download offline. Downloads und optionale Cloud-Funktionen brauchen Internet.',
          },
          {
            q: 'Wie schneidet LocalAI im Vergleich zu ToolNeuron ab?',
            a: '[ToolNeuron](/de/power-local-llm/toolneuron-review) ist kostenlos und quelloffen, mit öffentlichem GitHub-Repository. LocalAI (ApexCreator) bietet laut Eintrag Dokumenten-Chat und Vision sowie kostenpflichtige Extras, veröffentlicht aber keinen Quellcode. Entscheidend ist, ob Ihnen prüfbarer Code wichtig ist.',
          },
          {
            q: 'Welches Smartphone braucht LocalAI?',
            a: 'Der Eintrag nennt kein Minimum. Geräte mit 8 GB RAM oder mehr und aktuellem Snapdragon- oder Dimensity-Chip erzeugen laut Eintrag schneller Text, und die App prüft vor dem Laden eines Modells den RAM. Standardmäßig rechnet sie auf der CPU.',
          },
          {
            q: 'Welche Modelle führt LocalAI aus?',
            a: 'Laut Eintrag quantisierte GGUF-Modelle von Hugging Face oder aus dem Speicher, darunter die Familien LLaMA, Qwen, Gemma, Phi, Mistral und DeepSeek. Größere Modelle brauchen mehr RAM, beginnen Sie daher mit einem kleinen.',
          },
          {
            q: 'Sendet LocalAI Daten in die Cloud?',
            a: 'Laut Datenschutzerklärung des Entwicklers werden lokale Chats, Dateien und Sprache auf dem Smartphone verarbeitet. Daten verlassen es beim Modell-Download, bei In-App-Käufen oder wenn Sie einen Cloud-Anbieter oder Ollama-Server nutzen. PromptQuorum hat das nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'LocalAI: Offline AI Chat LLM bringt laut Google-Play-Eintrag viele Funktionen in eine kostenlose Android-App: Chat mit lokalen Modellen über llama.cpp, Dokumenten-Chat für gängige Office-Formate, Fotoanalyse und integrierte Werkzeuge.',
          'Vorsicht ist angebracht, weil der Code nicht veröffentlicht ist. Website und Datenschutzerklärung erlauben nicht, das Verhalten der App zu überprüfen, und die Google-Play-Bewertung liegt bei 3,1 von 5.',
          'Wer eine kostenlose, funktionsreiche Android-App für lokale KI ausprobieren möchte und offenen Quellcode nicht stark gewichtet, kann das vertretbar tun; wer veröffentlichten Code will, beginnt mit [ToolNeuron](/de/power-local-llm/toolneuron-review) oder [RikkaHub](/de/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LocalAI: Offline AI Chat LLM bei Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): Funktionen, In-App-Preisspanne, Bewertung, Version und Datensicherheit.',
          '[Datenschutzerklärung von LocalAI](https://weareapexcreators.github.io/policies/llm-pp.txt): Betreiber, Verarbeitung auf dem Gerät, Netzwerknutzung und Cloud-Schlüssel.',
          '[Website von Apex Creators](https://www.apexcreators.co.in/) und [Nutzungsbedingungen](https://www.apexcreators.co.in/terms): Sitz des Entwicklers und anwendbares Recht (Indien).',
          '[Apex Creators auf GitHub](https://github.com/weareapexcreators): öffentliche Repositorys des Entwicklerkontos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[ToolNeuron-Rezension](/de/power-local-llm/toolneuron-review) — eine ähnlich breite, kostenlose, quelloffene Android-Alternative mit einem öffentlichen GitHub-Repository.',
          '[Layla-Rezension](/de/power-local-llm/layla-review) — eine kostenpflichtige, plattformübergreifende On-Device-Begleit-App mit optionalem Cloud-Modus.',
          '[RikkaHub-Rezension](/de/power-local-llm/rikkahub-review) — eine weitere kostenlose, quelloffene Android-Chat-App für lokale KI.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, quelloffene App für lokale KI auf iOS und Android.',
          '[Das vollständige lokale LLM-Software-Verzeichnis](/de/directory) — ein umfassenderes Verzeichnis lokaler LLM-Tools über Plattformen hinweg.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-fr.webp',
    title: 'LocalAI en test: l\'application de chat IA hors ligne d\'ApexCreator pour Android',
    seoTitle: 'LocalAI (ApexCreator) en test: chat IA hors ligne pour Android',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp), de [Apex Creators](https://www.apexcreators.co.in/), est une application Android gratuite qui exécute des modèles GGUF sur le téléphone via llama.cpp, avec une option payante nommée Supporter. Selon sa fiche Google Play, elle ajoute le chat avec des fichiers PDF, Word, Excel, CSV et texte, l\'analyse de photos par un modèle de vision local et plusieurs outils intégrés. Contrairement à [ToolNeuron](/fr/power-local-llm/toolneuron-review), son code est fermé et aucun dépôt public n\'a été trouvé. Les informations ci-dessous viennent de la fiche, de la politique de confidentialité et du site du développeur ; PromptQuorum n\'a pas testé l\'application.',
    metaDescription:
      'LocalAI (ApexCreator) en test 2026 : application Android gratuite pour le chat IA hors ligne, le RAG PDF/documentaire et les modèles de vision via llama.cpp, avec un niveau premium optionnel. Code fermé — ce que la fiche affirme et ce que ce test n\'a pas pu vérifier.',
    twitterDescription:
      'Avis LocalAI (ApexCreator) : application Android gratuite exécutant des modèles GGUF sur le téléphone via llama.cpp, avec chat sur documents, analyse de photos et clés cloud facultatives selon sa fiche Play Store. Code fermé.',
    audience:
      'Les utilisateurs Android envisageant une application de chat IA gratuite fonctionnant sur l\'appareil avec des fonctions documentaires et de vision, qui veulent une lecture lucide de ce qui est confirmé par rapport à ce que seule la fiche du store de l\'application affirme.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM est une application Android gratuite d\'Apex Creators qui exécute des modèles GGUF sur le téléphone via llama.cpp, avec une option payante nommée Supporter.** Selon sa fiche Google Play, elle ajoute le chat avec des fichiers PDF, Word, Excel, CSV et texte, la vision et l\'OCR en local, et des outils comme un traducteur et un résumé de pages web. Le code est fermé et aucun dépôt public n\'a été trouvé. Pour une solution open source, lisez l\'[avis sur ToolNeuron](/fr/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Vaut-il la peine d\'installer LocalAI (ApexCreator) ?',
        answer:
          'Cela dépend de l\'importance que vous accordez au code ouvert. Le chat et les modèles locaux sont gratuits, et la fiche ajoute le chat sur documents et l\'analyse de photos. Le développeur publie une politique de confidentialité, mais pas le code : elle ne peut donc pas être vérifiée. Si vous voulez un code publié, essayez d\'abord ToolNeuron.',
        bullets: [
          'Gratuite au téléchargement ; Google Play indique des achats intégrés de 1,09 € à 109,99 € par article (France).',
          'Exécute des modèles GGUF sur le téléphone via llama.cpp ; selon la fiche, chat, documents et vision fonctionnent hors ligne après le téléchargement d\'un modèle.',
          'Supporter ajoute cinq outils Studio, un mode vocal mains libres, des thèmes et vos propres clés API pour les modèles cloud.',
          'Code fermé : contrairement à ToolNeuron, aucun dépôt de code source public n\'a été trouvé.',
          'Google Play affiche 3,1 sur 5 pour 262 avis et plus de 50 000 téléchargements ; dernière mise à jour le 12 décembre 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir LocalAI', anchor: 'get-it' },
      { label: 'Ce qu\'est LocalAI', anchor: 'what-is-localai' },
      { label: 'Comment démarrer', anchor: 'how-to-get-started' },
      { label: 'Fonctions : chat sur documents, vision et outils Studio', anchor: 'features' },
      { label: 'Tarifs', anchor: 'pricing' },
      { label: 'Confidentialité et statut open source', anchor: 'privacy' },
      { label: 'Compromis : avantages vs limites', anchor: 'tradeoffs' },
      { label: 'LocalAI vs alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser LocalAI', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser LocalAI', anchor: 'who-should-not-use' },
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
            text: 'LocalAI: Offline AI Chat LLM est une application Android gratuite et propriétaire d\'Apex Creators qui exécute des modèles GGUF sur le téléphone via llama.cpp, avec chat sur documents et analyse de photos selon sa fiche Google Play, et une option payante.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est une application de chat Android gratuite qui lit aussi vos PDF et analyse vos photos sur le téléphone. Le développeur publie une politique de confidentialité, pas le code : ses affirmations reposent largement sur la confiance.',
          },
        ],
        items: [
          'Prix : [téléchargement](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) gratuit ; achats intégrés de 1,09 € à 109,99 € par article sur la fiche Google Play française.',
          'Développeur : Apex Creators, exploité par Abhinav Kumar dans l\'État du Bihar, en Inde (assistance : [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'Moteur : [llama.cpp](https://github.com/ggml-org/llama.cpp) pour les modèles GGUF, exécutés sur le téléphone.',
          'Au-delà du chat : fichiers PDF, Word, Excel, CSV et texte ; vision et OCR en local ; dictée et lecture à voix haute ; outils Studio intégrés.',
          'Code : fermé ; aucun dépôt source public trouvé.',
          'Note Google Play : 3,1 sur 5 pour 262 avis, plus de 50 000 téléchargements.',
          'Version 26.12.3, mise à jour sur [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) le 12 décembre 2026. Sous ce nom, l\'application n\'a été trouvée que sur Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur la fiche Google Play, la politique de confidentialité et le site du développeur. PromptQuorum n\'a ni testé l\'application ni audité son code ; le source n\'étant pas publié, aucun audit n\'était possible.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM est proposée sur Google Play ; aucun autre canal de téléchargement n\'a été trouvé.**',
          'Ce test complète le [répertoire de logiciels LLM locaux](/fr/directory) de PromptQuorum, qui recense les outils d\'IA locale sur toutes les plateformes, y compris la fiche de cette application.',
        ],
        columns: ['Canal', 'Obtenir'],
        rows: [
          {
            'Canal': 'Google Play',
            'Obtenir': '[LocalAI: Offline AI Chat LLM sur Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'L\'application est gratuite au téléchargement. Google Play indique des achats intégrés de 1,09 € à 109,99 € par article (France), sans préciser quel prix correspond à quel article.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'Ce qu\'est LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM est une application Android qui exécute des modèles au format GGUF sur le téléphone via llama.cpp.** Au-delà du chat, sa fiche décrit le chat sur documents, l\'analyse de photos, la dictée et des outils pour résumer des pages web ou traduire.',
          'Le développeur est [Apex Creators](https://www.apexcreators.co.in/), une équipe basée en Inde ; la [politique de confidentialité](https://weareapexcreators.github.io/policies/llm-pp.txt) désigne Abhinav Kumar comme exploitant. Elle indique l\'absence de publicité, de suivi et de compte. Aucun dépôt source public n\'a été trouvé, une différence importante avec des solutions open source comme [ToolNeuron](/fr/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment démarrer',
        content: [
          '**L\'installation de LocalAI se fait en quelques étapes.** La durée dépend surtout de la taille du modèle téléchargé.',
        ],
        numberedItems: [
          {
            title: 'Installer l\'application',
            whyItMatters: 'Obtenez [LocalAI: Offline AI Chat LLM sur Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). L\'application elle-même est gratuite à installer.',
          },
          {
            title: 'Télécharger un modèle GGUF',
            whyItMatters: 'Parcourez Hugging Face dans l\'application ou importez un fichier GGUF. Le téléchargement nécessite Internet ; selon la fiche, il reprend après interruption.',
          },
          {
            title: 'Discuter, ou ajouter un document pour le RAG',
            whyItMatters: 'Joignez un fichier PDF, Word, Excel, CSV ou texte et posez vos questions. Selon la fiche, les fichiers sont lus et explorés sur le téléphone.',
          },
          {
            title: 'Optionnel : utiliser un modèle capable de vision',
            whyItMatters: 'Photographiez ou importez une image pour la décrire ou en extraire le texte avec un modèle de vision local. La résolution d\'équations photographiées nécessite Supporter.',
          },
          {
            title: 'Facultatif : passer à Supporter',
            whyItMatters: 'Supporter débloque cinq outils Studio, le mode vocal mains libres, les clés API cloud et des thèmes. Le chat et les modèles locaux restent gratuits.',
          },
        ],
        note: 'PromptQuorum n\'a pas testé la compatibilité des modèles ni les tailles de téléchargement. Vérifiez la fiche avant un gros téléchargement ou un achat.',
      },
      features: {
        id: 'features',
        title: 'Fonctions : chat sur documents, vision et outils Studio',
        content: [
          '**Selon sa fiche Google Play, LocalAI exécute des modèles GGUF via [llama.cpp](https://github.com/ggml-org/llama.cpp) et va au-delà du simple chat.** Le chat sur documents couvre les fichiers PDF, Word, Excel, CSV et texte, lus et explorés sur le téléphone. Un modèle de vision local décrit les photos et en extrait le texte.',
          'Quatre outils Studio sont gratuits : assistant documentaire, résumé web, traducteur local et bac à sable HTML, SVG et code. Supporter ajoute les maths pas à pas, un solveur par photo, un éditeur de diagrammes, un scanner alimentaire et des actions hors ligne sur l\'appareil. La fiche annonce aussi 22 thèmes et 39 langues.',
          'PromptQuorum n\'a pas testé ces fonctions ; il s\'agit des capacités annoncées par l\'application, non de mesures.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs',
        content: [
          '**LocalAI est gratuite pour discuter avec des modèles locaux ; l\'option payante s\'appelle Supporter.** La fiche Google Play française indique des achats intégrés de 1,09 € à 109,99 € par article. La politique de confidentialité parle d\'un abonnement ou d\'un article intégré facultatif.',
        ],
        note: 'Vérifiez sur la [fiche Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) l\'article et la période de facturation avant de payer.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et statut open source',
        content: [
          '**LocalAI est propriétaire, et son développeur publie une [politique de confidentialité](https://weareapexcreators.github.io/policies/llm-pp.txt) applicable depuis le 13 août 2026.** Elle indique que les conversations locales et les fichiers joints sont traités sur le téléphone et que les conversations sont stockées dans une base locale chiffrée. Le code n\'étant pas publié, cela ne peut pas être vérifié.',
          'C\'est une différence importante avec [ToolNeuron](/fr/power-local-llm/toolneuron-review), dont le code est publié. Si la vérifiabilité vous importe, tenez-en compte avant d\'installer.',
        ],
        items: [
          '**Sécurité des données.** Sur Google Play, le développeur déclare ne collecter ni partager aucune donnée avec des tiers.',
          '**Usage du réseau.** La politique cite les modèles téléchargés depuis Hugging Face, les achats via la boutique, des polices et des fournisseurs cloud facultatifs.',
          '**Les clés cloud changent la donne.** Avec votre propre clé API, vos messages partent du téléphone vers ce fournisseur, selon sa politique.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs limites',
        columns: ['Avantage', 'Ce que cela signifie en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Application de base gratuite avec un large ensemble de fonctions',
            'Ce que cela signifie en usage réel': 'Le chat, le RAG documentaire et la prise en charge de modèles de vision ne coûtent rien à essayer.',
            'Limite / réserve': 'PromptQuorum n\'a pas testé les performances de chaque fonction.',
          },
          {
            'Avantage': 'Documents et vision en plus du chat',
            'Ce que cela signifie en usage réel': 'Moins d\'applications distinctes nécessaires pour le chat PDF/bureautique ou l\'analyse d\'images.',
            'Limite / réserve': 'La profondeur et la fiabilité des fonctions reposent sur la propre description de la fiche, pas sur des tests indépendants.',
          },
          {
            'Avantage': 'Modèles cloud facultatifs avec votre clé',
            'Ce que cela signifie en usage réel': 'Supporter accepte les clés OpenAI, Anthropic ou OpenRouter, ou un serveur Ollama auto-hébergé.',
            'Limite / réserve': 'Les messages envoyés à un fournisseur cloud quittent le téléphone.',
          },
          {
            'Avantage': 'Niveau premium optionnel, pas un mur payant strict',
            'Ce que cela signifie en usage réel': 'Les fonctions principales sont utilisables gratuitement avant de décider de payer.',
            'Limite / réserve': 'La fiche n\'indique pas quel prix correspond à quel article.',
          },
        ],
        note: 'Code fermé, aucun dépôt public trouvé : contrairement à ToolNeuron, ces affirmations ne peuvent pas être vérifiées dans le code.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI vs alternatives',
        columns: ['Application', 'Plateformes', 'Prix', 'Open source', 'Différence clé'],
        rows: [
          {
            'Application': 'LocalAI (ApexCreator)',
            'Plateformes': 'Android uniquement',
            'Prix': 'Gratuit ; achats intégrés 1,09 € à 109,99 €',
            'Open source': 'Non — code fermé, aucun dépôt public trouvé',
            'Différence clé': 'Chat sur documents, vision et clés cloud selon la fiche ; code non publié',
          },
          {
            'Application': '[ToolNeuron](/fr/power-local-llm/toolneuron-review)',
            'Plateformes': 'Android uniquement',
            'Prix': 'Gratuite, open source (MIT)',
            'Open source': 'Oui — dépôt GitHub public',
            'Différence clé': 'Ensemble de fonctions d\'une ampleur similaire (RAG, voix, plugins), code source entièrement vérifiable',
          },
          {
            'Application': '[Layla](/fr/power-local-llm/layla-review)',
            'Plateformes': 'Android et iOS',
            'Prix': 'Achat unique de 19,99 $, plus des niveaux intégrés',
            'Open source': 'Non — code fermé',
            'Différence clé': 'Orientée persona et jeu de rôle, avec un mode cloud optionnel',
          },
          {
            'Application': '[RikkaHub](/fr/power-local-llm/rikkahub-review)',
            'Plateformes': 'Android uniquement',
            'Prix': 'Gratuite, open source',
            'Open source': 'Oui',
            'Différence clé': 'Une autre option Android gratuite et open source pour une comparaison directe',
          },
        ],
        note: 'Les détails de plateforme, de prix et de fonctions des applications tierces changent fréquemment — vérifiez les spécificités actuelles sur la fiche de chaque application avant de décider.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser LocalAI',
        items: [
          '**Les utilisateurs Android qui veulent une application gratuite avec des fonctions documentaires et de vision intégrées.** Le chat PDF/bureautique et la prise en charge de modèles de vision vont, selon la fiche, au-delà du simple chat textuel.',
          '**Les lecteurs qui n\'accordent pas une grande importance à la transparence du code source.** Si vérifier le code vous-même n\'est pas une priorité, le statut de code fermé pourrait ne pas compter pour votre usage.',
          '**Les lecteurs qui comparent déjà plusieurs applications d\'IA locale pour Android.** C\'est un point de comparaison gratuit utile à côté d\'options open source comme ToolNeuron et RikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser LocalAI',
        items: [
          '**Utilisateurs d\'iPhone, d\'ordinateur ou du web.** LocalAI est proposée pour Android sur Google Play. Le même développeur publie une application iPhone au nom différent, [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262), que PromptQuorum n\'a ni testée ni comparée.',
          '**Les lecteurs qui veulent auditer eux-mêmes le code source de l\'application.** Ce test n\'a trouvé aucun dépôt public ; une alternative open source comme [ToolNeuron](/fr/power-local-llm/toolneuron-review) permet un examen de code indépendant.',
          '**Ceux qui attendent une accélération GPU.** Selon la fiche, l\'application utilise le processeur par défaut et le GPU Vulkan est désactivé sous Android.',
          '**Ceux qui accordent beaucoup de poids aux notes.** Google Play affiche 3,1 sur 5 pour 262 avis.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LocalAI (ApexCreator) est-elle gratuite ?',
            a: 'L\'application de base, chat avec modèles locaux compris, est gratuite. Pour l\'option payante, Google Play indique des achats intégrés de 1,09 € à 109,99 € par article (France).',
          },
          {
            q: 'Qui fabrique LocalAI: Offline AI Chat LLM ?',
            a: 'Apex Creators, une équipe basée en Inde. La politique de confidentialité désigne Abhinav Kumar comme exploitant. Le [site du développeur](https://www.apexcreators.co.in/) est apexcreators.co.in et l\'adresse d\'assistance [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: 'Que peut faire LocalAI au-delà du chat ?',
            a: 'Selon la fiche Google Play : chat avec des fichiers PDF, Word, Excel, CSV et texte, vision et OCR en local, dictée et lecture vocale, outils Studio intégrés. PromptQuorum n\'a pas testé ces fonctions.',
          },
          {
            q: 'LocalAI est-elle open source ?',
            a: 'Aucun dépôt source public n\'a été trouvé ; l\'application est donc considérée ici comme propriétaire. Le compte GitHub du développeur contient un dépôt de politiques de confidentialité, pas le code de l\'application.',
          },
          {
            q: 'LocalAI fonctionne-t-elle hors ligne ?',
            a: 'Selon la fiche, oui : chat, documents et vision fonctionnent hors ligne après le téléchargement d\'un modèle. Les téléchargements et fonctions cloud nécessitent Internet.',
          },
          {
            q: 'Comment LocalAI se compare-t-elle à ToolNeuron ?',
            a: '[ToolNeuron](/fr/power-local-llm/toolneuron-review) est gratuit et open source, avec un dépôt GitHub public. LocalAI (ApexCreator) propose selon sa fiche documents et vision, plus des options payantes, sans publier son code. Tout dépend de l\'importance d\'un code vérifiable pour vous.',
          },
          {
            q: 'Quel téléphone faut-il pour LocalAI ?',
            a: 'La fiche ne donne pas de minimum. Elle indique que les téléphones avec 8 Go de RAM ou plus et une puce Snapdragon ou Dimensity récente génèrent le texte plus vite, et que l\'application vérifie la RAM avant de charger un modèle. Elle utilise le processeur par défaut.',
          },
          {
            q: 'Quels modèles LocalAI exécute-t-elle ?',
            a: 'Selon la fiche, des modèles GGUF quantifiés issus de Hugging Face ou importés, dont les familles LLaMA, Qwen, Gemma, Phi, Mistral et DeepSeek. Les grands modèles demandent plus de RAM : commencez petit.',
          },
          {
            q: 'LocalAI envoie-t-elle des données dans le cloud ?',
            a: 'Selon la politique du développeur, les conversations locales, les fichiers et la voix sont traités sur le téléphone. Des données en sortent lors des téléchargements, des achats intégrés ou si vous utilisez un fournisseur cloud ou un serveur Ollama. PromptQuorum ne l\'a pas testé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'LocalAI: Offline AI Chat LLM réunit, selon sa fiche, de nombreuses fonctions dans une application Android gratuite : chat avec modèles locaux via llama.cpp, documents bureautiques courants, analyse de photos et outils intégrés.',
          'La réserve tient au code non publié. Le site et la politique de confidentialité ne permettent pas de vérifier le comportement de l\'application, et sa note Google Play est de 3,1 sur 5.',
          'Si vous voulez essayer une application Android d\'IA locale gratuite et riche sans exiger un code ouvert, c\'est raisonnable ; sinon, commencez par [ToolNeuron](/fr/power-local-llm/toolneuron-review) ou [RikkaHub](/fr/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LocalAI: Offline AI Chat LLM sur Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) : fonctions, fourchette des achats intégrés, note, version et sécurité des données.',
          '[Politique de confidentialité de LocalAI](https://weareapexcreators.github.io/policies/llm-pp.txt) : exploitant, traitement local, usage du réseau et clés cloud.',
          '[Site d\'Apex Creators](https://www.apexcreators.co.in/) et [conditions d\'utilisation](https://www.apexcreators.co.in/terms) : localisation du développeur et droit applicable (Inde).',
          '[Apex Creators sur GitHub](https://github.com/weareapexcreators) : dépôts publics du compte développeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de ToolNeuron](/fr/power-local-llm/toolneuron-review) — une alternative Android tout aussi large, gratuite et open source, avec un dépôt GitHub public.',
          '[Test de Layla](/fr/power-local-llm/layla-review) — une application compagne payante et multiplateforme sur l\'appareil, avec un mode cloud optionnel.',
          '[Test de RikkaHub](/fr/power-local-llm/rikkahub-review) — une autre application de chat IA locale gratuite et open source pour Android.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — application d\'IA locale gratuite et open source pour iOS et Android.',
          '[Le répertoire complet des logiciels LLM locaux](/fr/directory) — un répertoire plus large d\'outils LLM locaux sur toutes les plateformes.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-es.webp',
    title: 'LocalAI a prueba: la app de chat de IA sin conexión de ApexCreator para Android',
    seoTitle: 'LocalAI (ApexCreator) a prueba: chat de IA sin conexión en Android',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp), de [Apex Creators](https://www.apexcreators.co.in/), es una app Android gratuita que ejecuta modelos GGUF en el teléfono con llama.cpp, con una mejora de pago opcional llamada Supporter. Según su ficha de Google Play, añade chat con archivos PDF, Word, Excel, CSV y de texto, análisis de fotos con un modelo de visión local y varias herramientas integradas. A diferencia de [ToolNeuron](/es/power-local-llm/toolneuron-review), es de código cerrado y no se encontró un repositorio público. Los datos siguientes proceden de la ficha, la política de privacidad y la web del desarrollador; PromptQuorum no ha probado la app.',
    metaDescription:
      'LocalAI (ApexCreator) a prueba 2026: app gratuita para Android de chat de IA sin conexión, RAG de documentos/PDF y modelos de visión mediante llama.cpp, con un nivel premium opcional. Código cerrado — lo que afirma la ficha y lo que esta reseña no pudo verificar.',
    twitterDescription:
      'Reseña de LocalAI (ApexCreator): app Android gratuita que ejecuta modelos GGUF en el teléfono con llama.cpp, con chat de documentos, análisis de fotos y claves de nube opcionales según su ficha. Código cerrado.',
    audience:
      'Usuarios de Android que consideran una app gratuita de chat de IA en el dispositivo con funciones de documentos y visión, y que quieren una lectura clara de lo que está confirmado frente a lo que solo afirma la propia ficha de la app en la tienda.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM es una app Android gratuita de Apex Creators que ejecuta modelos GGUF en el teléfono con llama.cpp, con una mejora opcional llamada Supporter.** Según su ficha de Google Play, añade chat con archivos PDF, Word, Excel, CSV y de texto, visión y OCR en el dispositivo y herramientas como un traductor y un resumidor de páginas web. Es de código cerrado y no se encontró un repositorio público. Si buscas código abierto, lee la [reseña de ToolNeuron](/es/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Merece la pena instalar LocalAI (ApexCreator)?',
        answer:
          'Depende de cuánto te importe el código abierto. El chat y los modelos locales son gratis, y la ficha añade chat de documentos y análisis de fotos. El desarrollador publica una política de privacidad, pero no el código, así que no se puede contrastar. Si quieres código publicado, prueba antes ToolNeuron.',
        bullets: [
          'Descarga y uso gratis; Google Play indica compras integradas de 1,09 € a 109,99 € por artículo (España).',
          'Ejecuta modelos GGUF en el teléfono con llama.cpp; según la ficha, chat, documentos y visión funcionan sin conexión tras descargar un modelo.',
          'Supporter añade cinco herramientas Studio, modo de voz manos libres, más temas y tus propias claves API para modelos en la nube.',
          'Código cerrado: a diferencia de ToolNeuron, no se encontró un repositorio público de código fuente.',
          'Google Play muestra 3,1 sobre 5 con 262 reseñas y más de 50.000 descargas; última actualización el 12 de diciembre de 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Consigue LocalAI', anchor: 'get-it' },
      { label: 'Qué es LocalAI', anchor: 'what-is-localai' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Funciones: chat de documentos, visión y herramientas Studio', anchor: 'features' },
      { label: 'Precios', anchor: 'pricing' },
      { label: 'Privacidad y estado de código abierto', anchor: 'privacy' },
      { label: 'Ventajas frente a limitaciones', anchor: 'tradeoffs' },
      { label: 'LocalAI frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar LocalAI', anchor: 'who-should-use' },
      { label: 'Quién no debería usar LocalAI', anchor: 'who-should-not-use' },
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
            text: 'LocalAI: Offline AI Chat LLM es una app Android gratuita y de código cerrado de Apex Creators que ejecuta modelos GGUF en el teléfono con llama.cpp, con chat de documentos y análisis de fotos según su ficha y una mejora de pago opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Es una app de chat gratuita para Android que también lee tus PDF y analiza tus fotos en el teléfono. El desarrollador publica una política de privacidad pero no el código, así que sus afirmaciones se basan en gran parte en la confianza.',
          },
        ],
        items: [
          'Precio: [descarga](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) gratuita; compras integradas de 1,09 € a 109,99 € por artículo en la ficha de Google Play de España.',
          'Desarrollador: Apex Creators, gestionado por Abhinav Kumar en Bihar, India (soporte: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'Motor: [llama.cpp](https://github.com/ggml-org/llama.cpp) para modelos GGUF, ejecutados en el teléfono.',
          'Además del chat: archivos PDF, Word, Excel, CSV y de texto; visión y OCR en el dispositivo; dictado y lectura en voz alta; herramientas Studio.',
          'Código: cerrado; no se encontró un repositorio público.',
          'Valoración en Google Play: 3,1 sobre 5 con 262 reseñas y más de 50.000 descargas.',
          'Versión 26.12.3, actualizada en [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) el 12 de diciembre de 2026. Con este nombre, la app solo se encontró en Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en la ficha de Google Play, la política de privacidad y la web del desarrollador. PromptQuorum no ha probado la app ni auditado su código; al no estar publicado, no era posible auditarlo.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Consigue LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM figura en Google Play; no se encontró otra vía de descarga.**',
          'Esta reseña complementa el [Directorio de software LLM local](/es/directory) de PromptQuorum, que indexa herramientas de IA local en distintas plataformas, incluida la propia ficha de esta app.',
        ],
        columns: ['Canal', 'Cómo conseguirla'],
        rows: [
          {
            'Canal': 'Google Play',
            'Cómo conseguirla': '[LocalAI: Offline AI Chat LLM en Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'La app se descarga gratis. Google Play indica compras integradas de 1,09 € a 109,99 € por artículo (España), sin decir qué precio corresponde a cada artículo.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'Qué es LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM es una app Android que ejecuta modelos en formato GGUF en el teléfono con llama.cpp.** Además del chat, su ficha describe chat de documentos, análisis de fotos, dictado y herramientas para resumir páginas web o traducir.',
          'El desarrollador es [Apex Creators](https://www.apexcreators.co.in/), un equipo con sede en India; la [política de privacidad](https://weareapexcreators.github.io/policies/llm-pp.txt) nombra a Abhinav Kumar como responsable. Indica que no hay anuncios, rastreo ni cuenta. No se encontró un repositorio público, una diferencia importante frente a alternativas abiertas como [ToolNeuron](/es/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Configurar LocalAI requiere pocos pasos.** El tiempo depende sobre todo del tamaño del modelo que descargues.',
        ],
        numberedItems: [
          {
            title: 'Instalar la app',
            whyItMatters: 'Consiga [LocalAI: Offline AI Chat LLM en Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). La app en sí es gratuita de instalar.',
          },
          {
            title: 'Descargar un modelo GGUF',
            whyItMatters: 'Explora Hugging Face dentro de la app o importa un archivo GGUF. La descarga necesita internet; según la ficha, las interrumpidas se reanudan.',
          },
          {
            title: 'Chatear o añadir un documento para RAG',
            whyItMatters: 'Adjunta un archivo PDF, Word, Excel, CSV o de texto y haz preguntas. Según la ficha, los archivos se leen y se buscan en el teléfono.',
          },
          {
            title: 'Opcional: usar un modelo con capacidades de visión',
            whyItMatters: 'Haz o importa una foto para describirla o extraer texto con un modelo de visión local. Resolver ecuaciones fotografiadas requiere Supporter.',
          },
          {
            title: 'Opcional: pasar a Supporter',
            whyItMatters: 'Supporter desbloquea cinco herramientas Studio, el modo de voz manos libres, las claves API de nube y más temas. El chat y los modelos locales siguen gratis.',
          },
        ],
        note: 'PromptQuorum no ha probado la compatibilidad de modelos ni los tamaños de descarga. Revisa la ficha antes de una descarga grande o una compra.',
      },
      features: {
        id: 'features',
        title: 'Funciones: chat de documentos, visión y herramientas Studio',
        content: [
          '**Según su ficha de Google Play, LocalAI ejecuta modelos GGUF con [llama.cpp](https://github.com/ggml-org/llama.cpp) y va más allá del chat.** El chat de documentos cubre archivos PDF, Word, Excel, CSV y de texto, que se leen y se buscan en el teléfono. Un modelo de visión local describe fotos y extrae texto.',
          'Cuatro herramientas Studio son gratis: asistente de documentos, resumidor web, traductor local y un espacio de pruebas para HTML, SVG y código. Supporter añade matemáticas paso a paso, resolución por cámara, editor de diagramas, escáner de alimentos y acciones sin conexión. La ficha cita además 22 temas y 39 idiomas.',
          'PromptQuorum no ha probado estas funciones; son las capacidades que declara la app, no resultados medidos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precios',
        content: [
          '**LocalAI es gratis para chatear con modelos locales; la mejora de pago se llama Supporter.** La ficha de Google Play de España muestra compras integradas de 1,09 € a 109,99 € por artículo. La política de privacidad habla de una suscripción o un artículo opcional.',
        ],
        note: 'Comprueba en la [ficha de Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) qué artículo y periodo de facturación compras antes de pagar.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y estado de código abierto',
        content: [
          '**LocalAI es de código cerrado y su desarrollador publica una [política de privacidad](https://weareapexcreators.github.io/policies/llm-pp.txt) con vigencia desde el 13 de agosto de 2026.** Según ella, las conversaciones locales y los archivos se procesan en el teléfono y las conversaciones se guardan en una base local cifrada. Como el código no está publicado, no puede contrastarse.',
          'Es una diferencia importante respecto a [ToolNeuron](/es/power-local-llm/toolneuron-review), cuyo código está publicado. Si valoras la verificación independiente, tenlo en cuenta antes de instalar.',
        ],
        items: [
          '**Seguridad de los datos.** En Google Play el desarrollador declara que no recopila datos ni los comparte con terceros.',
          '**Uso de la red.** La política menciona descargas de modelos desde Hugging Face, compras en la tienda, fuentes tipográficas y proveedores de nube opcionales.',
          '**Las claves de nube cambian la situación.** Con tu propia clave API, tus mensajes van del teléfono a ese proveedor, bajo su política.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas frente a limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / advertencia'],
        rows: [
          {
            'Ventaja': 'App base gratuita con un amplio conjunto de funciones',
            'Qué significa en el uso real': 'Probar el chat, el RAG de documentos y la compatibilidad con modelos de visión no cuesta nada.',
            'Limitación / advertencia': 'PromptQuorum no ha probado el rendimiento de cada función.',
          },
          {
            'Ventaja': 'Documentos y visión además del chat',
            'Qué significa en el uso real': 'Se necesitan menos apps distintas para el chat con PDF/Office o el análisis de imágenes.',
            'Limitación / advertencia': 'La profundidad y fiabilidad de las funciones descansan en la propia descripción de la ficha, no en pruebas independientes.',
          },
          {
            'Ventaja': 'Modelos en la nube opcionales con tu clave',
            'Qué significa en el uso real': 'Supporter admite claves de OpenAI, Anthropic u OpenRouter, o un servidor Ollama propio.',
            'Limitación / advertencia': 'Los mensajes enviados a un proveedor de nube salen del teléfono.',
          },
          {
            'Ventaja': 'Nivel premium opcional, sin muro de pago obligatorio',
            'Qué significa en el uso real': 'Las funciones principales se pueden usar gratis antes de decidir si pagar.',
            'Limitación / advertencia': 'La ficha no indica qué precio corresponde a cada artículo.',
          },
        ],
        note: 'Código cerrado, sin repositorio público encontrado: a diferencia de ToolNeuron, estas afirmaciones no pueden comprobarse en el código.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio', 'Código abierto', 'Diferencia clave'],
        rows: [
          {
            'App': 'LocalAI (ApexCreator)',
            'Plataformas': 'Solo Android',
            'Precio': 'Gratis; compras 1,09 € a 109,99 €',
            'Código abierto': 'No — código cerrado, sin repositorio público encontrado',
            'Diferencia clave': 'Chat de documentos, visión y claves de nube según la ficha; código no publicado',
          },
          {
            'App': '[ToolNeuron](/es/power-local-llm/toolneuron-review)',
            'Plataformas': 'Solo Android',
            'Precio': 'Gratuita, código abierto (MIT)',
            'Código abierto': 'Sí — repositorio público en GitHub',
            'Diferencia clave': 'Amplitud de funciones similar (RAG, voz, plugins), código fuente totalmente auditable',
          },
          {
            'App': '[Layla](/es/power-local-llm/layla-review)',
            'Plataformas': 'Android e iOS',
            'Precio': 'Compra única de 19,99 $, más niveles dentro de la app',
            'Código abierto': 'No — código cerrado',
            'Diferencia clave': 'Enfoque en personajes y rol, con un modo en la nube opcional de suscripción voluntaria',
          },
          {
            'App': '[RikkaHub](/es/power-local-llm/rikkahub-review)',
            'Plataformas': 'Solo Android',
            'Precio': 'Gratuita, código abierto',
            'Código abierto': 'Sí',
            'Diferencia clave': 'Otra opción gratuita y de código abierto para Android como comparación directa',
          },
        ],
        note: 'Los detalles de plataforma, precio y funciones de apps de terceros cambian con frecuencia — verifique los datos actuales en la ficha propia de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar LocalAI',
        items: [
          '**Usuarios de Android que quieran una app gratuita con funciones de documentos y visión integradas.** Según la ficha, el chat con PDF/Office y la compatibilidad con modelos de visión van más allá del chat de texto simple.',
          '**Lectores que no dan mucho peso a la transparencia del código fuente.** Si verificar el código usted mismo no es una prioridad, el estado de código cerrado quizá no importe para su caso de uso.',
          '**Lectores que ya están comparando varias apps de IA local para Android.** Es un dato de referencia gratuito útil junto a opciones de código abierto como ToolNeuron y RikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar LocalAI',
        items: [
          '**Usuarios de iPhone, ordenador o web.** LocalAI figura en Google Play para Android. El mismo desarrollador publica una app de iPhone con otro nombre, [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262), que PromptQuorum no ha probado ni comparado.',
          '**Lectores que quieran auditar el código fuente de la app ellos mismos.** Esta reseña no encontró ningún repositorio público; una alternativa de código abierto como [ToolNeuron](/es/power-local-llm/toolneuron-review) permite una revisión de código independiente.',
          '**Quienes esperan aceleración por GPU.** Según la ficha, la app usa la CPU por defecto y la GPU Vulkan está desactivada en Android.',
          '**Quienes dan mucho peso a las valoraciones.** Google Play muestra 3,1 sobre 5 con 262 reseñas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratuita LocalAI (ApexCreator)?',
            a: 'La app básica, incluido el chat con modelos locales, es gratis. Para la mejora opcional, Google Play indica compras integradas de 1,09 € a 109,99 € por artículo (España).',
          },
          {
            q: '¿Quién hace LocalAI: Offline AI Chat LLM?',
            a: 'Apex Creators, un equipo con sede en India. La política de privacidad nombra a Abhinav Kumar como responsable. La [web del desarrollador](https://www.apexcreators.co.in/) es apexcreators.co.in y el soporte es [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: '¿Qué puede hacer LocalAI más allá del chat?',
            a: 'Según la ficha de Google Play: chat con archivos PDF, Word, Excel, CSV y de texto, visión y OCR locales, dictado y lectura en voz alta y herramientas Studio. PromptQuorum no ha probado estas funciones.',
          },
          {
            q: '¿Es LocalAI de código abierto?',
            a: 'No se encontró un repositorio público de código, por lo que aquí se considera de código cerrado. La cuenta de GitHub del desarrollador contiene un repositorio de políticas de privacidad, no el código de la app.',
          },
          {
            q: '¿Funciona LocalAI sin conexión?',
            a: 'Según la ficha, sí: chat, documentos y visión funcionan sin conexión tras descargar un modelo. Las descargas y las funciones de nube necesitan internet.',
          },
          {
            q: '¿Cómo se compara LocalAI con ToolNeuron?',
            a: '[ToolNeuron](/es/power-local-llm/toolneuron-review) es gratis y de código abierto, con repositorio público en GitHub. LocalAI (ApexCreator) ofrece según su ficha documentos y visión, además de extras de pago, sin publicar el código. Depende de cuánto te importe un código auditable.',
          },
          {
            q: '¿Qué teléfono necesitas para LocalAI?',
            a: 'La ficha no fija un mínimo. Indica que los teléfonos con 8 GB de RAM o más y un chip Snapdragon o Dimensity reciente generan texto más rápido, y que la app comprueba la RAM antes de cargar un modelo. Usa la CPU por defecto.',
          },
          {
            q: '¿Qué modelos puede ejecutar LocalAI?',
            a: 'Según la ficha, modelos GGUF cuantizados de Hugging Face o importados, incluidas las familias LLaMA, Qwen, Gemma, Phi, Mistral y DeepSeek. Los modelos grandes necesitan más RAM; empieza por uno pequeño.',
          },
          {
            q: '¿LocalAI envía datos a la nube?',
            a: 'Según la política del desarrollador, las conversaciones locales, los archivos y la voz se procesan en el teléfono. Salen datos al descargar modelos, al comprar en la app o si usas un proveedor de nube o un servidor Ollama. PromptQuorum no lo ha probado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'LocalAI: Offline AI Chat LLM reúne, según su ficha, muchas funciones en una app Android gratuita: chat con modelos locales mediante llama.cpp, documentos ofimáticos habituales, análisis de fotos y herramientas integradas.',
          'La cautela se debe a que el código no está publicado. La web y la política de privacidad no permiten verificar lo que hace la app, y su valoración en Google Play es de 3,1 sobre 5.',
          'Si quieres probar una app de IA local gratuita y completa para Android sin exigir código abierto, es razonable; si quieres código publicado, empieza por [ToolNeuron](/es/power-local-llm/toolneuron-review) o [RikkaHub](/es/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[LocalAI: Offline AI Chat LLM en Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): funciones, rango de compras integradas, valoración, versión y seguridad de datos.',
          '[Política de privacidad de LocalAI](https://weareapexcreators.github.io/policies/llm-pp.txt): responsable, procesamiento local, uso de red y claves de nube.',
          '[Web de Apex Creators](https://www.apexcreators.co.in/) y [términos del servicio](https://www.apexcreators.co.in/terms): ubicación del desarrollador y ley aplicable (India).',
          '[Apex Creators en GitHub](https://github.com/weareapexcreators): repositorios públicos de la cuenta del desarrollador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de ToolNeuron](/es/power-local-llm/toolneuron-review) — una alternativa para Android igualmente amplia, gratuita y de código abierto, con un repositorio público en GitHub.',
          '[Reseña de Layla](/es/power-local-llm/layla-review) — una app de acompañamiento en el dispositivo de pago y multiplataforma con un modo en la nube opcional.',
          '[Reseña de RikkaHub](/es/power-local-llm/rikkahub-review) — otra app de chat de IA local para Android gratuita y de código abierto.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — app de IA local gratuita y de código abierto para iOS y Android.',
          '[El directorio completo de software LLM local](/es/directory) — un directorio más amplio de herramientas de LLM local en distintas plataformas.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-pt.webp',
    title: 'LocalAI em Análise: App de Chat com IA Offline da ApexCreator para Android',
    seoTitle: 'LocalAI (ApexCreator) em Análise: Chat com IA Offline no Android',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp), da [Apex Creators](https://www.apexcreators.co.in/), é um app Android gratuito que executa modelos GGUF no celular com llama.cpp, com um upgrade pago opcional chamado Supporter. Segundo a ficha no Google Play, ele acrescenta chat com arquivos PDF, Word, Excel, CSV e de texto, análise de fotos com um modelo de visão local e várias ferramentas integradas. Diferente do [ToolNeuron](/pt/power-local-llm/toolneuron-review), tem código fechado e nenhum repositório público foi encontrado. As informações abaixo vêm da ficha, da política de privacidade e do site do desenvolvedor; a PromptQuorum não testou o app.',
    metaDescription:
      'LocalAI (ApexCreator) em análise 2026: app Android gratuito para chat com IA offline, RAG de PDF/documentos e modelos de visão via llama.cpp, com nível premium opcional. Código fechado — o que a página afirma e o que esta análise não conseguiu verificar.',
    twitterDescription:
      'Análise do LocalAI (ApexCreator): app Android gratuito que executa modelos GGUF no celular com llama.cpp, com chat de documentos, análise de fotos e chaves de nuvem opcionais, segundo a ficha. Código fechado.',
    audience:
      'Usuários de Android que consideram um app gratuito de chat com IA no dispositivo com recursos de documentos e visão, e que querem uma leitura clara sobre o que está confirmado versus o que apenas a própria página do app na loja afirma.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM é um app Android gratuito da Apex Creators que executa modelos GGUF no celular com llama.cpp, com um upgrade opcional chamado Supporter.** Segundo a ficha no Google Play, ele acrescenta chat com arquivos PDF, Word, Excel, CSV e de texto, visão e OCR no aparelho e ferramentas como tradutor e resumo de páginas web. O código é fechado e nenhum repositório público foi encontrado. Para uma opção de código aberto, leia a [análise do ToolNeuron](/pt/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'Vale a pena instalar o LocalAI (ApexCreator)?',
        answer:
          'Depende de quanto o código aberto importa para você. O chat e os modelos locais são gratuitos, e a ficha acrescenta chat de documentos e análise de fotos. O desenvolvedor publica uma política de privacidade, mas não o código, então ela não pode ser conferida. Se quiser código publicado, teste antes o ToolNeuron.',
        bullets: [
          'Grátis para baixar e usar; o Google Play lista compras no app de R$ 5,49 a R$ 539,99 por item (Brasil).',
          'Executa modelos GGUF no celular com llama.cpp; segundo a ficha, chat, documentos e visão funcionam offline depois de baixar um modelo.',
          'O Supporter adiciona cinco ferramentas Studio, modo de voz sem usar as mãos, mais temas e suas próprias chaves de API para modelos na nuvem.',
          'Código fechado: diferente do ToolNeuron, nenhum repositório público de código-fonte foi encontrado.',
          'O Google Play mostra 3,1 de 5 com 262 avaliações e mais de 50 mil downloads; última atualização em 12 de dezembro de 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta Rápida', anchor: 'quick-answer' },
      { label: 'Obter o LocalAI', anchor: 'get-it' },
      { label: 'O Que é o LocalAI', anchor: 'what-is-localai' },
      { label: 'Como Começar', anchor: 'how-to-get-started' },
      { label: 'Recursos: chat com documentos, visão e ferramentas Studio', anchor: 'features' },
      { label: 'Preços', anchor: 'pricing' },
      { label: 'Privacidade e Status de Código Aberto', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefícios vs. Limitações', anchor: 'tradeoffs' },
      { label: 'LocalAI vs. Alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem Deve Usar o LocalAI', anchor: 'who-should-use' },
      { label: 'Quem Não Deve Usar o LocalAI', anchor: 'who-should-not-use' },
      { label: 'Perguntas Frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura Relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalAI: Offline AI Chat LLM é um app Android gratuito e de código fechado da Apex Creators que executa modelos GGUF no celular com llama.cpp, com chat de documentos e análise de fotos segundo a ficha e um upgrade pago opcional.',
          },
          {
            type: 'plain-terms',
            text: 'É um app de chat gratuito para Android que também lê seus PDFs e analisa suas fotos no celular. O desenvolvedor publica a política de privacidade, mas não o código, então as afirmações dependem em boa parte de confiança.',
          },
        ],
        items: [
          'Preço: [download](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) gratuito; compras no app de R$ 5,49 a R$ 539,99 por item na ficha brasileira do Google Play.',
          'Desenvolvedor: Apex Creators, operada por Abhinav Kumar em Bihar, Índia (suporte: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'Motor: [llama.cpp](https://github.com/ggml-org/llama.cpp) para modelos GGUF, executados no celular.',
          'Além do chat: arquivos PDF, Word, Excel, CSV e de texto; visão e OCR no aparelho; ditado e leitura em voz alta; ferramentas Studio.',
          'Código: fechado; nenhum repositório público encontrado.',
          'Nota no Google Play: 3,1 de 5 com 262 avaliações e mais de 50 mil downloads.',
          'Versão 26.12.3, atualizada no [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) em 12 de dezembro de 2026. Com esse nome, o app só foi encontrado no Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na ficha do Google Play, na política de privacidade e no site do desenvolvedor. A PromptQuorum não testou o app nem auditou o código; como o código não é publicado, não houve como auditá-lo.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obter o LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM está listado no Google Play; nenhum outro canal de download foi encontrado.**',
          'Esta análise complementa o [Diretório de Software de LLM Local](/pt/directory) da PromptQuorum, que indexa ferramentas de IA local em diversas plataformas, incluindo a própria entrada deste app.',
        ],
        columns: ['Canal', 'Onde Obter'],
        rows: [
          {
            'Canal': 'Google Play',
            'Onde Obter': '[LocalAI: Offline AI Chat LLM na Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'O app é gratuito para baixar. O Google Play lista compras no app de R$ 5,49 a R$ 539,99 por item (Brasil), sem dizer qual preço é de qual item.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'O Que é o LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM é um app Android que executa modelos no formato GGUF no celular com llama.cpp.** Além do chat, a ficha descreve chat com documentos, análise de fotos, ditado e ferramentas para resumir páginas web ou traduzir.',
          'O desenvolvedor é a [Apex Creators](https://www.apexcreators.co.in/), uma equipe sediada na Índia; a [política de privacidade](https://weareapexcreators.github.io/policies/llm-pp.txt) indica Abhinav Kumar como operador. Ela afirma não haver anúncios, rastreamento nem conta. Nenhum repositório público foi encontrado, diferença importante em relação a opções abertas como o [ToolNeuron](/pt/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como Começar',
        content: [
          '**Configurar o LocalAI leva poucos passos.** O tempo depende principalmente do tamanho do modelo baixado.',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Obtenha o [LocalAI: Offline AI Chat LLM na Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). O app em si é gratuito para instalar.',
          },
          {
            title: 'Baixe um modelo GGUF',
            whyItMatters: 'Navegue pelo Hugging Face dentro do app ou importe um arquivo GGUF. O download precisa de internet; segundo a ficha, downloads interrompidos são retomados.',
          },
          {
            title: 'Converse ou adicione um documento para RAG',
            whyItMatters: 'Anexe um arquivo PDF, Word, Excel, CSV ou de texto e faça perguntas. Segundo a ficha, os arquivos são lidos e pesquisados no celular.',
          },
          {
            title: 'Opcional: use um modelo com capacidade de visão',
            whyItMatters: 'Tire ou importe uma foto para descrevê-la ou extrair texto com um modelo de visão local. Resolver equações fotografadas exige o Supporter.',
          },
          {
            title: 'Opcional: fazer upgrade para o Supporter',
            whyItMatters: 'O Supporter libera cinco ferramentas Studio, o modo de voz, chaves de API de nuvem e mais temas. O chat e os modelos locais continuam grátis.',
          },
        ],
        note: 'A PromptQuorum não testou a compatibilidade dos modelos nem os tamanhos de download. Confira a ficha antes de um download grande ou de uma compra.',
      },
      features: {
        id: 'features',
        title: 'Recursos: chat com documentos, visão e ferramentas Studio',
        content: [
          '**Segundo a ficha no Google Play, o LocalAI executa modelos GGUF com [llama.cpp](https://github.com/ggml-org/llama.cpp) e vai além do chat.** O chat com documentos cobre arquivos PDF, Word, Excel, CSV e de texto, lidos e pesquisados no celular. Um modelo de visão local descreve fotos e extrai texto.',
          'Quatro ferramentas Studio são gratuitas: assistente de documentos, resumo de páginas, tradutor local e um espaço de testes para HTML, SVG e código. O Supporter adiciona matemática passo a passo, resolução por câmera, editor de diagramas, leitor de alimentos e ações offline. A ficha cita ainda 22 temas e 39 idiomas.',
          'A PromptQuorum não testou esses recursos; são capacidades declaradas pelo app, não resultados medidos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preços',
        content: [
          '**O LocalAI é grátis para conversar com modelos locais; o upgrade pago se chama Supporter.** A ficha brasileira do Google Play mostra compras no app de R$ 5,49 a R$ 539,99 por item. A política de privacidade fala em assinatura ou item opcional.',
        ],
        note: 'Antes de pagar, confira na [ficha do Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) qual item e período de cobrança você está comprando.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e Status de Código Aberto',
        content: [
          '**O LocalAI tem código fechado, e o desenvolvedor publica uma [política de privacidade](https://weareapexcreators.github.io/policies/llm-pp.txt) em vigor desde 13 de agosto de 2026.** Segundo ela, conversas locais e arquivos são processados no celular e as conversas ficam em um banco local criptografado. Como o código não é publicado, isso não pode ser conferido.',
          'É uma diferença importante em relação ao [ToolNeuron](/pt/power-local-llm/toolneuron-review), cujo código é publicado. Se a verificação independente importa para você, considere isso antes de instalar.',
        ],
        items: [
          '**Segurança dos dados.** No Google Play, o desenvolvedor declara que não coleta dados nem os compartilha com terceiros.',
          '**Uso de rede.** A política cita download de modelos do Hugging Face, compras pela loja, fontes tipográficas e provedores de nuvem opcionais.',
          '**Chaves de nuvem mudam o cenário.** Com sua própria chave de API, as mensagens saem do celular para esse provedor, sob a política dele.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefícios vs. Limitações',
        columns: ['Benefício', 'O que isso significa na prática', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'App básico gratuito com amplo conjunto de recursos',
            'O que isso significa na prática': 'Chat, RAG de documentos e suporte a modelos de visão não custam nada para experimentar.',
            'Limitação / ressalva': 'A PromptQuorum não testou o desempenho de cada recurso.',
          },
          {
            'Benefício': 'Documentos e visão além do chat',
            'O que isso significa na prática': 'Menos apps separados necessários para chat com PDF/Office ou análise de imagens.',
            'Limitação / ressalva': 'A profundidade e confiabilidade dos recursos dependem da descrição da própria página, não de testes independentes.',
          },
          {
            'Benefício': 'Modelos na nuvem opcionais com sua chave',
            'O que isso significa na prática': 'O Supporter aceita chaves da OpenAI, Anthropic ou OpenRouter, ou um servidor Ollama próprio.',
            'Limitação / ressalva': 'Mensagens enviadas a um provedor de nuvem saem do celular.',
          },
          {
            'Benefício': 'Nível premium opcional, sem paywall obrigatório',
            'O que isso significa na prática': 'Os recursos principais podem ser usados gratuitamente antes de decidir pagar.',
            'Limitação / ressalva': 'A ficha não diz qual preço corresponde a qual item.',
          },
        ],
        note: 'Código fechado, sem repositório público encontrado: diferente do ToolNeuron, essas afirmações não podem ser conferidas no código.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI vs. Alternativas',
        columns: ['App', 'Plataformas', 'Preço', 'Código aberto', 'Principal diferença'],
        rows: [
          {
            'App': 'LocalAI (ApexCreator)',
            'Plataformas': 'Apenas Android',
            'Preço': 'Grátis; itens R$ 5,49 a R$ 539,99',
            'Código aberto': 'Não — código fechado, nenhum repositório público encontrado',
            'Principal diferença': 'Chat com documentos, visão e chaves de nuvem segundo a ficha; código não publicado',
          },
          {
            'App': '[ToolNeuron](/pt/power-local-llm/toolneuron-review)',
            'Plataformas': 'Apenas Android',
            'Preço': 'Gratuito, código aberto (MIT)',
            'Código aberto': 'Sim — repositório público no GitHub',
            'Principal diferença': 'Amplitude de recursos semelhante (RAG, voz, plugins), código-fonte totalmente auditável',
          },
          {
            'App': '[Layla](/pt/power-local-llm/layla-review)',
            'Plataformas': 'Android e iOS',
            'Preço': 'US$ 19,99 de compra única, mais níveis dentro do app',
            'Código aberto': 'Não — código fechado',
            'Principal diferença': 'Foco em personas e roleplay, com modo em nuvem opcional (opt-in)',
          },
          {
            'App': '[RikkaHub](/pt/power-local-llm/rikkahub-review)',
            'Plataformas': 'Apenas Android',
            'Preço': 'Gratuito, código aberto',
            'Código aberto': 'Sim',
            'Principal diferença': 'Outra opção Android gratuita e de código aberto para comparação direta',
          },
        ],
        note: 'Detalhes de plataforma, preço e recursos de apps de terceiros mudam com frequência — verifique as especificações atuais na página de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem Deve Usar o LocalAI',
        items: [
          '**Usuários de Android que querem um app gratuito com recursos de documentos e visão incluídos.** O chat com PDF/Office e o suporte a modelos de visão vão além do chat de texto simples, segundo a página.',
          '**Leitores que não valorizam muito a transparência do código-fonte.** Se verificar o código pessoalmente não é uma prioridade, o status de código fechado pode não importar para seu caso de uso.',
          '**Leitores que já estão comparando vários apps de IA local para Android.** É um ponto de comparação gratuito e útil ao lado de opções de código aberto como ToolNeuron e RikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem Não Deve Usar o LocalAI',
        items: [
          '**Usuários de iPhone, computador ou web.** O LocalAI está listado para Android no Google Play. O mesmo desenvolvedor tem um app de iPhone com outro nome, [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262), que a PromptQuorum não testou nem comparou.',
          '**Leitores que querem auditar o código-fonte do app pessoalmente.** Esta análise não encontrou nenhum repositório público; uma alternativa de código aberto como o [ToolNeuron](/pt/power-local-llm/toolneuron-review) permite revisão independente de código.',
          '**Quem espera aceleração por GPU.** Segundo a ficha, o app usa a CPU por padrão e a GPU Vulkan fica desativada no Android.',
          '**Quem dá muito peso às notas das lojas.** O Google Play mostra 3,1 de 5 com 262 avaliações.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O LocalAI (ApexCreator) é gratuito?',
            a: 'O app básico, incluindo o chat com modelos locais, é gratuito. Para o upgrade opcional, o Google Play lista compras no app de R$ 5,49 a R$ 539,99 por item (Brasil).',
          },
          {
            q: 'Quem desenvolve o LocalAI: Offline AI Chat LLM?',
            a: 'Quem criou é a Apex Creators, uma equipe sediada na Índia. A política de privacidade indica Abhinav Kumar como operador. O [site do desenvolvedor](https://www.apexcreators.co.in/) é apexcreators.co.in e o suporte é [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: 'O que o LocalAI pode fazer além do chat?',
            a: 'Segundo a ficha no Google Play: chat com arquivos PDF, Word, Excel, CSV e de texto, visão e OCR locais, ditado e leitura em voz alta e ferramentas Studio. A PromptQuorum não testou esses recursos.',
          },
          {
            q: 'O LocalAI é de código aberto?',
            a: 'Nenhum repositório público de código foi encontrado, por isso o app é tratado aqui como de código fechado. A conta do desenvolvedor no GitHub tem um repositório de políticas de privacidade, não o código do app.',
          },
          {
            q: 'O LocalAI funciona offline?',
            a: 'Segundo a ficha, sim: chat, documentos e visão rodam offline depois de baixar um modelo. Downloads e recursos de nuvem precisam de internet.',
          },
          {
            q: 'Como o LocalAI se compara ao ToolNeuron?',
            a: 'O [ToolNeuron](/pt/power-local-llm/toolneuron-review) é gratuito e de código aberto, com repositório público no GitHub. O LocalAI (ApexCreator) oferece, segundo a ficha, documentos e visão, além de extras pagos, sem publicar o código. Depende de quanto um código auditável importa para você.',
          },
          {
            q: 'Que celular é preciso para o LocalAI?',
            a: 'A ficha não define um mínimo. Ela diz que celulares com 8 GB de RAM ou mais e um chip Snapdragon ou Dimensity recente geram texto mais rápido, e que o app verifica a RAM antes de carregar um modelo. Por padrão, usa a CPU.',
          },
          {
            q: 'Quais modelos o LocalAI executa?',
            a: 'Segundo a ficha, modelos GGUF quantizados do Hugging Face ou importados, incluindo as famílias LLaMA, Qwen, Gemma, Phi, Mistral e DeepSeek. Modelos grandes exigem mais RAM; comece por um pequeno.',
          },
          {
            q: 'O LocalAI envia dados para a nuvem?',
            a: 'Segundo a política do desenvolvedor, conversas locais, arquivos e voz são processados no celular. Dados saem do aparelho ao baixar modelos, comprar no app ou usar um provedor de nuvem ou servidor Ollama. A PromptQuorum não testou isso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O LocalAI: Offline AI Chat LLM reúne, segundo a ficha, muitos recursos em um app Android gratuito: chat com modelos locais via llama.cpp, documentos de escritório comuns, análise de fotos e ferramentas integradas.',
          'A ressalva é que o código não é publicado. O site e a política de privacidade não permitem verificar o que o app faz, e a nota no Google Play é 3,1 de 5.',
          'Se você quer testar um app de IA local gratuito e completo no Android sem exigir código aberto, é razoável; se quer código publicado, comece pelo [ToolNeuron](/pt/power-local-llm/toolneuron-review) ou pelo [RikkaHub](/pt/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[LocalAI: Offline AI Chat LLM no Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): recursos, faixa de compras no app, nota, versão e segurança dos dados.',
          '[Política de privacidade do LocalAI](https://weareapexcreators.github.io/policies/llm-pp.txt): operador, processamento local, uso de rede e chaves de nuvem.',
          '[Site da Apex Creators](https://www.apexcreators.co.in/) e [termos de serviço](https://www.apexcreators.co.in/terms): local do desenvolvedor e lei aplicável (Índia).',
          '[Apex Creators no GitHub](https://github.com/weareapexcreators): repositórios públicos da conta do desenvolvedor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[Análise do ToolNeuron](/pt/power-local-llm/toolneuron-review) — uma alternativa Android igualmente ampla, gratuita e de código aberto, com repositório público no GitHub.',
          '[Análise do Layla](/pt/power-local-llm/layla-review) — um app pago e multiplataforma de companhia no dispositivo, com modo em nuvem opcional.',
          '[Análise do RikkaHub](/pt/power-local-llm/rikkahub-review) — outro app de chat com IA local gratuito e de código aberto para Android.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — app de IA local gratuito e de código aberto para iOS e Android.',
          '[O Diretório Completo de Software de LLM Local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em diversas plataformas.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-ja.webp',
    title: 'LocalAIレビュー:ApexCreatorのオフラインAndroid AIチャットアプリ',
    seoTitle: 'LocalAI(ApexCreator)レビュー:オフラインAndroid AIチャット',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)は、[Apex Creators](https://www.apexcreators.co.in/)が提供する無料のAndroidアプリです。llama.cppでGGUFモデルをスマートフォン上で実行し、任意の有料アップグレード「Supporter」があります。Google Playの掲載情報によると、PDF、Word、Excel、CSV、テキストファイルとのチャット、端末内の視覚モデルによる写真解析、複数の内蔵ツールを備えます。[ToolNeuron](/ja/power-local-llm/toolneuron-review)と異なりクローズドソースで、公開ソースリポジトリは見つかりませんでした。以下は掲載情報、プライバシーポリシー、開発元サイトに基づきます。PromptQuorumは本アプリをテストしていません。',
    metaDescription:
      'LocalAI(ApexCreator)レビュー2026:llama.cppによるオフラインAIチャット、PDF/ドキュメントRAG、ビジョンモデルに対応した無料のAndroidアプリで、有料プレミアム層もオプションで用意されている。クローズドソース――掲載情報が主張する内容と、本レビューで確認できなかった内容を検証する。',
    twitterDescription:
      'LocalAI(ApexCreator)レビュー。llama.cppでGGUFモデルを端末上で実行する無料Androidアプリ。掲載情報によると、文書チャット、写真解析、任意のクラウドキーに対応。クローズドソース。',
    audience:
      'ドキュメントおよびビジョン機能を備えた無料のオンデバイスAIチャットアプリを検討しているAndroidユーザーで、何が確認済みで何がアプリ自身のストア掲載情報のみによる主張なのかを冷静に把握したい人。',
    readTime: '8分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLMは、Apex Creatorsが提供する無料のAndroidアプリで、llama.cppによりGGUFモデルを端末上で実行します。有料の「Supporter」は任意です。** Google Playの掲載情報によると、PDF、Word、Excel、CSV、テキストとのチャット、端末内の画像認識と写真OCR、翻訳やWeb要約などのツールがあります。クローズドソースで、公開リポジトリは見つかりませんでした。オープンソースを希望する場合は[ToolNeuronレビュー](/ja/power-local-llm/toolneuron-review)をご覧ください。',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'LocalAI(ApexCreator)はインストールする価値があるか?',
        answer:
          'ソースコードの透明性をどれだけ重視するかによります。チャットとローカルモデルは無料で、掲載情報によると文書チャットと写真解析もあります。開発元はプライバシーポリシーを公開していますが、コードは非公開のため照合できません。公開コードを求める場合は、まずToolNeuronをお試しください。',
        bullets: [
          'ダウンロードと利用は無料です。Google Playではアプリ内購入が1アイテムあたり¥190～¥18,500と表示されます(日本)。',
          'llama.cppでGGUFモデルを端末上で実行します。掲載情報によると、モデル取得後はチャット、文書、画像認識がオフラインで動作します。',
          'Supporterでは5つのStudioツール、ハンズフリー音声モード、追加テーマ、自分のAPIキーによるクラウドモデルが使えます。',
          'クローズドソースです。ToolNeuronと異なり、公開ソースリポジトリは見つかりませんでした。',
          'Google Playの評価は5点満点中3.1(レビュー262件)、ダウンロード数は5万以上。最終更新は2026年12月12日です。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LocalAIを入手する', anchor: 'get-it' },
      { label: 'LocalAIとは何か', anchor: 'what-is-localai' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '機能:文書チャット、画像認識、Studioツール', anchor: 'features' },
      { label: '価格', anchor: 'pricing' },
      { label: 'プライバシーとオープンソースの状況', anchor: 'privacy' },
      { label: 'トレードオフ:利点と限界', anchor: 'tradeoffs' },
      { label: 'LocalAIと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'LocalAIを使うべき人', anchor: 'who-should-use' },
      { label: 'LocalAIを使うべきでない人', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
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
            text: 'LocalAI: Offline AI Chat LLMは、Apex Creatorsの無料・クローズドソースのAndroidアプリで、llama.cppによりGGUFモデルを端末上で実行し、掲載情報によると文書チャットと写真解析に対応し、任意の有料アップグレードがあります。',
          },
          {
            type: 'plain-terms',
            text: '端末上でPDFを読み写真も解析できる、無料のAndroidチャットアプリです。開発元はプライバシーポリシーを公開していますがコードは非公開のため、説明の多くは信頼に頼ることになります。',
          },
        ],
        items: [
          '価格:[ダウンロード](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)は無料。日本のGoogle Playではアプリ内購入が1アイテムあたり¥190～¥18,500です。',
          '開発元:Apex Creators(インドのビハール州でAbhinav Kumar氏が運営)。サポート:[hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)',
          'エンジン:GGUFモデル向けの[llama.cpp](https://github.com/ggml-org/llama.cpp)(端末上で実行)。',
          'チャット以外:PDF、Word、Excel、CSV、テキストの文書チャット、端末内の画像認識と写真OCR、音声入力と読み上げ、内蔵Studioツール。',
          'ソース:クローズドソース。公開リポジトリは見つかりませんでした。',
          'Google Playの評価:3.1/5(レビュー262件)、ダウンロード5万以上。',
          'バージョン26.12.3。[Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)での最終更新は2026年12月12日。この名称ではGoogle Play以外で確認できませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューはGoogle Playの掲載情報、プライバシーポリシー、開発元サイトに基づきます。PromptQuorumはアプリのテストもコード監査もしていません。ソース非公開のため、コード監査は不可能でした。',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'LocalAIを入手する',
        content: [
          '**LocalAI: Offline AI Chat LLMはGoogle Playに掲載されています。他のダウンロード元は確認できませんでした。**',
          '本レビューは、プラットフォーム横断でローカルAIツールを索引化しているPromptQuorumの[ローカルLLMソフトウェアディレクトリ](/ja/directory)の補足記事であり、そこにはこのアプリ自体の項目も含まれている。',
        ],
        columns: ['チャネル', '入手方法'],
        rows: [
          {
            'チャネル': 'Google Play',
            '入手方法': '[LocalAI: Offline AI Chat LLM(Google Play)](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'アプリは無料でダウンロードできます。Google Playではアプリ内購入が1アイテムあたり¥190～¥18,500と表示されますが、どの価格がどの項目かは示されていません。',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'LocalAIとは何か',
        content: [
          '**LocalAI: Offline AI Chat LLMは、llama.cppでGGUF形式の言語モデルを端末上で実行するAndroidアプリです。** 掲載情報では、チャットに加えて文書チャット、写真解析、音声入力、Web要約や翻訳のツールが説明されています。',
          '開発元はインドを拠点とする[Apex Creators](https://www.apexcreators.co.in/)で、[プライバシーポリシー](https://weareapexcreators.github.io/policies/llm-pp.txt)は運営者としてAbhinav Kumar氏を挙げています。広告、追跡、アカウントはないと記載されています。公開ソースリポジトリは見つからず、[ToolNeuron](/ja/power-local-llm/toolneuron-review)のようなオープンソースの選択肢との大きな違いです。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**LocalAIの設定は数ステップです。** 所要時間は主にダウンロードするモデルの大きさで決まります。',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: '[LocalAI: Offline AI Chat LLM(Google Play)](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)を入手する。アプリ自体のインストールは無料。',
          },
          {
            title: 'GGUFモデルをダウンロードする',
            whyItMatters: 'アプリ内でHugging Faceを検索するか、GGUFファイルを取り込みます。ダウンロードには通信が必要で、掲載情報によると中断しても再開できます。',
          },
          {
            title: 'チャットする、またはRAG用にドキュメントを追加する',
            whyItMatters: 'PDF、Word、Excel、CSV、テキストを添付して質問します。掲載情報によると、ファイルは端末上で読み込まれ検索されます。',
          },
          {
            title: 'オプション:ビジョン対応モデルを使う',
            whyItMatters: '写真を撮るか取り込み、端末内の視覚モデルで説明や文字抽出をします。撮影した数式を解くにはSupporterが必要です。',
          },
          {
            title: '任意:Supporterへのアップグレード',
            whyItMatters: 'Supporterで5つのStudioツール、ハンズフリー音声モード、クラウドAPIキー、追加テーマが使えます。チャットとローカルモデルは無料のままです。',
          },
        ],
        note: 'PromptQuorumはモデルの互換性やダウンロード容量を検証していません。大きなダウンロードや購入の前に掲載情報をご確認ください。',
      },
      features: {
        id: 'features',
        title: '機能:文書チャット、画像認識、Studioツール',
        content: [
          '**Google Playの掲載情報によると、LocalAIは[llama.cpp](https://github.com/ggml-org/llama.cpp)でGGUFモデルを実行し、チャット以外の機能も備えます。** 文書チャットはPDF、Word、Excel、CSV、テキストに対応し、ファイルは端末上で読み込まれ検索されます。端末内の視覚モデルが写真の説明と文字抽出を行います。',
          '無料のStudioツールは文書アシスタント、Web要約、ローカル翻訳、HTML・SVG・コードの試用画面の4つです。Supporterでは段階式の数学解法、カメラ数式ソルバー、図表エディタ、食品スキャナー、オフラインの端末操作が加わります。掲載情報は22テーマと39言語も挙げています。',
          'PromptQuorumはこれらの機能をテストしていません。アプリ側が示す機能であり、測定結果ではありません。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '価格',
        content: [
          '**LocalAIはローカルモデルとのチャットが無料で、有料アップグレードはSupporterです。** 日本のGoogle Playではアプリ内購入が1アイテムあたり¥190～¥18,500です。プライバシーポリシーは任意の定期購入またはアプリ内アイテムに言及しています。',
        ],
        note: '支払う前に、[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)で購入する項目と請求期間をご確認ください。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとオープンソースの状況',
        content: [
          '**LocalAIはクローズドソースで、開発元は2026年8月13日発効の[プライバシーポリシー](https://weareapexcreators.github.io/policies/llm-pp.txt)を公開しています。** ポリシーでは、ローカルのチャットと添付ファイルは端末上で処理され、チャットは暗号化されたローカルデータベースに保存されるとしています。コードは非公開のため、照合はできません。',
          'コードを公開している[ToolNeuron](/ja/power-local-llm/toolneuron-review)との大きな違いです。独立した検証を重視する方は、導入前に考慮してください。',
        ],
        items: [
          '**データセーフティ。** Google Playで開発元は、データを収集せず第三者と共有しないと申告しています。',
          '**通信。** ポリシーはHugging Faceからのモデル取得、ストア経由の購入、フォント資源、任意のクラウド事業者を挙げています。',
          '**クラウドキーを使うと状況が変わります。** 自分のAPIキーを登録すると、メッセージは端末からその事業者に送られ、その事業者のポリシーが適用されます。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:利点と限界',
        columns: ['利点', '実際の利用での意味', '限界・注意点'],
        rows: [
          {
            '利点': '広範な機能セットを備えた無料の基本アプリ',
            '実際の利用での意味': 'チャット、ドキュメントRAG、ビジョンモデル対応を無料で試せる。',
            '限界・注意点': 'PromptQuorumは各機能の性能をテストしていません。',
          },
          {
            '利点': 'チャット以外の文書・画像機能',
            '実際の利用での意味': 'PDF/オフィスチャットや画像分析のために別々のアプリを用意する必要が減る。',
            '限界・注意点': '機能の深さと信頼性は独立したテストではなく掲載情報自体の説明に依拠している。',
          },
          {
            '利点': '自分のキーで使う任意のクラウドモデル',
            '実際の利用での意味': 'SupporterはOpenAI、Anthropic、OpenRouterのキー、または自前のOllamaサーバーに対応します。',
            '限界・注意点': 'クラウド事業者に送ったメッセージは端末の外に出ます。',
          },
          {
            '利点': 'オプションのプレミアム層で、厳格な有料化ではない',
            '実際の利用での意味': '支払うかどうか決める前にコア機能を無料で利用できる。',
            '限界・注意点': '掲載情報には、どの価格がどのアイテムかは示されていません。',
          },
        ],
        note: 'クローズドソースで公開リポジトリは未確認のため、ToolNeuronと異なり上記の内容はコードで検証できません。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAIと代替アプリの比較',
        columns: ['アプリ', 'プラットフォーム', '価格', 'オープンソース', '主な違い'],
        rows: [
          {
            'アプリ': 'LocalAI(ApexCreator)',
            'プラットフォーム': 'Androidのみ',
            '価格': '無料(アプリ内¥190～¥18,500)',
            'オープンソース': 'いいえ――クローズドソースで公開リポジトリは見つからない',
            '主な違い': '掲載情報では文書チャット、画像認識、任意のクラウドキー。ソースは非公開',
          },
          {
            'アプリ': '[ToolNeuron](/ja/power-local-llm/toolneuron-review)',
            'プラットフォーム': 'Androidのみ',
            '価格': '無料、オープンソース(MIT)',
            'オープンソース': 'はい――公開GitHubリポジトリあり',
            '主な違い': '同程度に広範な機能(RAG、音声、プラグイン)、完全に検証可能なソースコード',
          },
          {
            'アプリ': '[Layla](/ja/power-local-llm/layla-review)',
            'プラットフォーム': 'AndroidとiOS',
            '価格': '19.99ドルの一括購入、加えてアプリ内階層',
            'オープンソース': 'いいえ――クローズドソース',
            '主な違い': 'ペルソナとロールプレイに重点を置き、オプトインのクラウドモードもオプションで用意',
          },
          {
            'アプリ': '[RikkaHub](/ja/power-local-llm/rikkahub-review)',
            'プラットフォーム': 'Androidのみ',
            '価格': '無料、オープンソース',
            'オープンソース': 'はい',
            '主な違い': '直接比較できる、もう一つの無料オープンソースAndroidアプリ',
          },
        ],
        note: 'サードパーティアプリのプラットフォーム、価格、機能の詳細は頻繁に変わる――判断する前に各アプリ自体の掲載情報で最新の情報を確認すること。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LocalAIを使うべき人',
        items: [
          '**ドキュメントとビジョン機能がまとめて入った無料アプリを求めるAndroidユーザー。** 掲載情報によれば、PDF/オフィスチャットとビジョンモデル対応は単純なテキストチャットを超えている。',
          '**ソースコードの透明性をあまり重視しない読者。** コードを自分で検証することが優先事項でないなら、クローズドソースであることは自分の用途にとって重要でないかもしれない。',
          '**すでに複数のAndroidローカルAIアプリを比較している読者。** ToolNeuronやRikkaHubのようなオープンソースの選択肢と並べて比較する際の、無料で有用な参照点になる。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LocalAIを使うべきでない人',
        items: [
          '**iPhone、PC、Webの利用者。** LocalAIはGoogle PlayでAndroid向けに掲載されています。同じ開発元は別名のiPhoneアプリ[Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262)を掲載していますが、PromptQuorumはテストも比較もしていません。',
          '**アプリのソースコードを自分で検証したい読者。** 本レビューでは公開リポジトリは見つからなかった。[ToolNeuron](/ja/power-local-llm/toolneuron-review)のようなオープンソースの代替アプリなら独立したコード検証が可能。',
          '**GPUアクセラレーションを期待する方。** 掲載情報によると標準はCPU動作で、AndroidではGPU Vulkanが無効化されています。',
          '**ストア評価を重視する方。** Google Playの評価は3.1/5(レビュー262件)です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LocalAI(ApexCreator)は無料か?',
            a: 'ローカルモデルとのチャットを含む基本アプリは無料です。任意のアップグレードについて、Google Playは1アイテムあたり¥190～¥18,500のアプリ内購入を表示しています(日本)。',
          },
          {
            q: 'LocalAI: Offline AI Chat LLMは誰が作っているのか?',
            a: '日本企業ではなく、インドを拠点とするApex Creatorsです。プライバシーポリシーは運営者としてAbhinav Kumar氏を挙げています。[開発元サイト](https://www.apexcreators.co.in/)はapexcreators.co.in、サポート先は[hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)です。',
          },
          {
            q: 'LocalAIはチャット以外に何ができるのか?',
            a: 'Google Playの掲載情報によると、PDF、Word、Excel、CSV、テキストの文書チャット、端末内の画像認識と写真OCR、音声入力と読み上げ、内蔵Studioツールがあります。PromptQuorumは未テストです。',
          },
          {
            q: 'LocalAIはオープンソースか?',
            a: '公開ソースリポジトリは見つからなかったため、ここではクローズドソースとして扱います。開発元のGitHubアカウントにあるのはプライバシーポリシー用のリポジトリで、アプリのコードではありません。',
          },
          {
            q: 'LocalAIはオフラインで動作するのか?',
            a: '掲載情報によると可能です。モデル取得後はチャット、文書、画像認識がオフラインで動作します。ダウンロードと任意のクラウド機能には通信が必要です。',
          },
          {
            q: 'LocalAIはToolNeuronと比べてどうか?',
            a: '[ToolNeuron](/ja/power-local-llm/toolneuron-review)は無料のオープンソースで、GitHubで公開されています。LocalAI(ApexCreator)は掲載情報によると文書と画像に対応し有料機能もありますが、ソースは非公開です。監査できるコードを重視するかで選んでください。',
          },
          {
            q: 'LocalAIにはどんなスマートフォンが必要ですか?',
            a: '掲載情報に最低要件の記載はありません。RAM 8 GB以上で新しいSnapdragonやDimensity搭載の端末は生成が速く、モデル読み込み前にRAMを確認すると説明されています。標準ではCPUで動作します。',
          },
          {
            q: 'LocalAIはどのモデルを実行できますか?',
            a: '掲載情報によると、Hugging Faceから取得するか取り込んだ量子化GGUFモデルで、LLaMA、Qwen、Gemma、Phi、Mistral、DeepSeek系が含まれます。大きいモデルほどRAMが必要なので、小さいものから始めてください。',
          },
          {
            q: 'LocalAIはクラウドにデータを送りますか?',
            a: '開発元のプライバシーポリシーによると、ローカルのチャット、ファイル、音声は端末上で処理されます。モデル取得、アプリ内購入、クラウド事業者やOllamaサーバーの利用時にはデータが端末外に出ます。PromptQuorumは未検証です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'LocalAI: Offline AI Chat LLMは掲載情報によると、llama.cppによるローカルモデルのチャット、一般的な文書形式、写真解析、内蔵ツールを無料のAndroidアプリにまとめています。',
          '注意点はコードが非公開であることです。サイトとプライバシーポリシーだけではアプリの動作を検証できず、Google Playの評価は3.1/5です。',
          '無料で多機能なAndroidのローカルAIアプリを試したく、ソース公開を重視しないなら試す価値があります。公開コードを求める場合は[ToolNeuron](/ja/power-local-llm/toolneuron-review)か[RikkaHub](/ja/power-local-llm/rikkahub-review)から始めてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのLocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp):機能、アプリ内購入の価格帯、評価、バージョン、データセーフティ。',
          '[LocalAIのプライバシーポリシー](https://weareapexcreators.github.io/policies/llm-pp.txt):運営者、端末内処理、通信、クラウドキー。',
          '[Apex Creatorsのサイト](https://www.apexcreators.co.in/)と[利用規約](https://www.apexcreators.co.in/terms):開発元の所在地と準拠法(インド)。',
          '[GitHubのApex Creators](https://github.com/weareapexcreators):開発元アカウントの公開リポジトリ。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ToolNeuronレビュー](/ja/power-local-llm/toolneuron-review) ―― 公開GitHubリポジトリを持つ、同程度に広範な無料オープンソースのAndroid代替アプリ。',
          '[Laylaレビュー](/ja/power-local-llm/layla-review) ―― オプションのクラウドモードを備えた有料でクロスプラットフォームのオンデバイス伴走アプリ。',
          '[RikkaHubレビュー](/ja/power-local-llm/rikkahub-review) ―― もう一つの無料オープンソースAndroidローカルAIチャットアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroidに対応する無料のオープンソース・ローカルAIアプリ。',
          '[完全なローカルLLMソフトウェアディレクトリ](/ja/directory) ―― プラットフォーム横断でローカルLLMツールを網羅するより広範なディレクトリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-zh.webp',
    title: 'LocalAI评测:ApexCreator的Android离线AI聊天应用',
    seoTitle: 'LocalAI(ApexCreator)评测:Android离线AI聊天',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)是[Apex Creators](https://www.apexcreators.co.in/)开发的免费Android应用,通过llama.cpp在手机上运行GGUF模型,并提供可选付费升级Supporter。据Google Play页面介绍,它支持与PDF、Word、Excel、CSV和文本文件对话、用端侧视觉模型分析照片,并内置多种工具。与[ToolNeuron](/zh/power-local-llm/toolneuron-review)不同,它是闭源应用,未找到公开源码仓库。以下信息来自应用商店页面、隐私政策和开发者网站;PromptQuorum未测试过该应用。',
    metaDescription:
      'LocalAI(ApexCreator)评测2026:一款免费Android应用,通过llama.cpp实现离线AI聊天、PDF/文档RAG及视觉模型支持,并提供可选高级套餐。闭源——商店页面的说法与本次评测未能验证的部分。',
    twitterDescription:
      'LocalAI(ApexCreator)评测:免费Android应用,通过llama.cpp在手机上运行GGUF模型;据应用页面,支持文档对话、照片分析和可选云端密钥。闭源。',
    audience:
      '正在考虑使用一款免费、可在设备本地运行、具备文档与视觉功能的AI聊天应用的Android用户,希望清楚了解哪些内容已被确认,哪些仅是该应用自身商店页面的说法。',
    readTime: '8分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM是Apex Creators开发的免费Android应用,通过llama.cpp在手机上运行GGUF模型,并提供可选付费升级Supporter。** 据Google Play页面,它还支持与PDF、Word、Excel、CSV和文本文件对话、端侧视觉与照片OCR,以及翻译、网页摘要等工具。该应用闭源,未找到公开仓库。想要开源方案,请看[ToolNeuron评测](/zh/power-local-llm/toolneuron-review)。',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'LocalAI(ApexCreator)值得安装吗?',
        answer:
          '取决于您对源码透明度的重视程度。聊天和本地模型免费,页面还列出文档对话和照片分析。开发者公开了隐私政策,但未公开代码,无法对照核实。若需要公开源码,建议先试ToolNeuron。',
        bullets: [
          '可免费下载使用;Google Play显示应用内购买价格为每项$1.09至$104.99(美国区)。',
          '通过llama.cpp在手机上运行GGUF模型;据页面介绍,下载模型后聊天、文档和视觉功能可离线使用。',
          'Supporter增加五个Studio工具、免手动语音模式、更多主题,以及用您自己的API密钥调用云端模型。',
          '闭源:与ToolNeuron不同,未找到公开源码仓库。',
          'Google Play评分3.1/5(262条评价),下载量5万以上;最后更新于2026年12月12日。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: '获取LocalAI', anchor: 'get-it' },
      { label: 'LocalAI是什么', anchor: 'what-is-localai' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '功能:文档对话、视觉与Studio工具', anchor: 'features' },
      { label: '价格', anchor: 'pricing' },
      { label: '隐私与开源状态', anchor: 'privacy' },
      { label: '权衡:优点与局限', anchor: 'tradeoffs' },
      { label: 'LocalAI与其他方案对比', anchor: 'vs-alternatives' },
      { label: '哪些人适合使用LocalAI', anchor: 'who-should-use' },
      { label: '哪些人不适合使用LocalAI', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '参考来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalAI: Offline AI Chat LLM是Apex Creators的免费闭源Android应用,通过llama.cpp在手机上运行GGUF模型;据Google Play页面支持文档对话和照片分析,并提供可选付费升级。',
          },
          {
            type: 'plain-terms',
            text: '它是一款免费的Android聊天应用,还能在手机上读取PDF、分析照片。开发者公开了隐私政策但未公开代码,其隐私与功能说明很大程度上需要您信任。',
          },
        ],
        items: [
          '价格:免费[下载](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp);美国区Google Play显示应用内购买为每项$1.09至$104.99。',
          '开发者:Apex Creators,由印度比哈尔邦的Abhinav Kumar运营(支持邮箱:[hello@apexcreators.co.in](mailto:hello@apexcreators.co.in))。',
          '引擎:用于GGUF模型的[llama.cpp](https://github.com/ggml-org/llama.cpp),在手机上运行。',
          '聊天之外:PDF、Word、Excel、CSV和文本文档对话;端侧视觉与照片OCR;语音输入与朗读;内置Studio工具。',
          '开源状态:闭源;未找到公开源码仓库。',
          'Google Play评分:3.1/5,262条评价,下载量5万以上。',
          '版本26.12.3,[Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)最后更新于2026年12月12日。以此名称仅在Google Play找到该应用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于Google Play页面、隐私政策和开发者网站。PromptQuorum未测试该应用,也未审计代码;源码未公开,无法进行代码审计。',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM在Google Play上架;本评测未找到其他下载渠道。**',
          '本次评测是PromptQuorum[本地LLM软件目录](/zh/directory)的配套内容,该目录收录了各平台的本地AI工具,也包括这款应用本身的条目。',
        ],
        columns: ['渠道', '获取方式'],
        rows: [
          {
            '渠道': 'Google Play',
            '获取方式': '[LocalAI: Offline AI Chat LLM(Google Play)](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: '应用可免费下载。Google Play显示应用内购买为每项$1.09至$104.99(美国区),但未说明各价格对应哪个项目。',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'LocalAI是什么',
        content: [
          '**LocalAI: Offline AI Chat LLM是一款通过llama.cpp在手机上运行GGUF格式语言模型的Android应用。** 除聊天外,应用页面还介绍了文档对话、照片分析、语音输入以及网页摘要、翻译等工具。',
          '开发者是位于印度的[Apex Creators](https://www.apexcreators.co.in/);[隐私政策](https://weareapexcreators.github.io/policies/llm-pp.txt)列明运营者为Abhinav Kumar,并称无广告、无跟踪、无需账号。未找到公开源码仓库,这是它与[ToolNeuron](/zh/power-local-llm/toolneuron-review)等开源方案的重要区别。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**设置LocalAI只需几步。** 耗时主要取决于下载模型的大小。',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '从[Google Play获取LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)。应用本身可免费安装。',
          },
          {
            title: '下载一个GGUF模型',
            whyItMatters: '在应用内浏览Hugging Face,或从存储导入GGUF文件。下载需要联网;据页面介绍,中断的下载可续传。',
          },
          {
            title: '聊天,或添加一份文档用于RAG',
            whyItMatters: '添加PDF、Word、Excel、CSV或文本文件并提问。据页面介绍,文件在手机上读取和检索。',
          },
          {
            title: '可选:使用支持视觉的模型',
            whyItMatters: '拍摄或导入照片,用端侧视觉模型描述内容或提取文字。拍照解方程需要Supporter。',
          },
          {
            title: '可选:升级到Supporter',
            whyItMatters: 'Supporter解锁五个Studio工具、免手动语音模式、云端API密钥和更多主题。聊天与本地模型仍免费。',
          },
        ],
        note: 'PromptQuorum未测试模型兼容性和下载大小。大文件下载或购买前请查看应用页面。',
      },
      features: {
        id: 'features',
        title: '功能:文档对话、视觉与Studio工具',
        content: [
          '**据Google Play页面,LocalAI通过[llama.cpp](https://github.com/ggml-org/llama.cpp)运行GGUF模型,功能不止聊天。** 文档对话支持PDF、Word、Excel、CSV和文本文件,页面称在手机上读取和检索。端侧视觉模型可描述照片和提取文字。',
          '四个Studio工具免费:文档助手、网页摘要、本地翻译,以及HTML、SVG和代码预览区。Supporter增加分步数学、拍照解题、图表编辑器、食物扫描和离线设备操作。页面还列出22种主题和39种语言。',
          'PromptQuorum未测试这些功能;它们是应用自述的能力,并非实测结果。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: [
          '**LocalAI与本地模型聊天免费,付费升级名为Supporter。** 美国区Google Play显示应用内购买为每项$1.09至$104.99。隐私政策提到可选的订阅或应用内项目,各地区价格可能不同。',
        ],
        note: '付款前请在[Google Play页面](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)确认购买的项目和计费周期。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与开源状态',
        content: [
          '**LocalAI是闭源应用,开发者公开了自2026年8月13日生效的[隐私政策](https://weareapexcreators.github.io/policies/llm-pp.txt)。** 政策称本地聊天和附件在手机上处理,聊天记录保存在加密的本地数据库中。由于代码未公开,这些说法无法对照核实。',
          '这与代码公开的[ToolNeuron](/zh/power-local-llm/toolneuron-review)有重要区别。重视独立核验的用户应在安装前考虑这一点。',
        ],
        items: [
          '**数据安全声明。** 开发者在Google Play声明不收集数据,也不与第三方共享。',
          '**联网情况。** 政策列出从Hugging Face下载模型、应用商店内购、字体资源和可选的云服务商。',
          '**云端密钥会改变情况。** 添加自己的API密钥后,消息会从手机发给该服务商,并适用其隐私政策。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡:优点与局限',
        columns: ['优点', '实际使用中的意义', '局限/注意事项'],
        rows: [
          {
            '优点': '功能全面的免费基础应用',
            '实际使用中的意义': '聊天、文档RAG和视觉模型支持均可免费试用。',
            '局限/注意事项': 'PromptQuorum未测试各项功能的表现。',
          },
          {
            '优点': '聊天之外的文档与视觉功能',
            '实际使用中的意义': '无需再安装多个单独的应用来处理PDF/Office聊天或图像分析。',
            '局限/注意事项': '功能的深度与可靠性仅依据页面介绍本身的描述,并非独立测试的结果。',
          },
          {
            '优点': '用自己的密钥调用可选云端模型',
            '实际使用中的意义': 'Supporter支持OpenAI、Anthropic或OpenRouter密钥,或自托管Ollama服务器。',
            '局限/注意事项': '发给云服务商的消息会离开手机。',
          },
          {
            '优点': '可选高级套餐,而非强制付费墙',
            '实际使用中的意义': '核心功能可先免费使用,再决定是否付费。',
            '局限/注意事项': '应用页面未说明各价格对应哪个项目。',
          },
        ],
        note: '闭源且未找到公开仓库:与ToolNeuron不同,上述说法无法通过代码核实。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI与其他方案对比',
        columns: ['应用', '支持平台', '价格', '开源', '主要差异'],
        rows: [
          {
            '应用': 'LocalAI(ApexCreator)',
            '支持平台': '仅限Android',
            '价格': '免费;内购$1.09至$104.99',
            '开源': '否——闭源,未找到公开代码仓库',
            '主要差异': '据页面支持文档对话、视觉和可选云端密钥;源码未公开',
          },
          {
            '应用': '[ToolNeuron](/zh/power-local-llm/toolneuron-review)',
            '支持平台': '仅限Android',
            '价格': '免费,开源(MIT许可)',
            '开源': '是——公开GitHub仓库',
            '主要差异': '功能范围相近(RAG、语音、插件),源代码完全可供审查',
          },
          {
            '应用': '[Layla](/zh/power-local-llm/layla-review)',
            '支持平台': 'Android和iOS',
            '价格': '19.99美元一次性购买,外加应用内分级套餐',
            '开源': '否——闭源',
            '主要差异': '专注人设与角色扮演,提供可选的自愿云端模式',
          },
          {
            '应用': '[RikkaHub](/zh/power-local-llm/rikkahub-review)',
            '支持平台': '仅限Android',
            '价格': '免费,开源',
            '开源': '是',
            '主要差异': '另一款免费、开源的Android方案,可作直接对比',
          },
        ],
        note: '第三方应用的平台、价格和功能细节经常变动——做决定前请在各应用自身页面核实当前的具体信息。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '哪些人适合使用LocalAI',
        items: [
          '**希望使用一款集成文档与视觉功能的免费应用的Android用户。**根据页面介绍,PDF/Office聊天和视觉模型支持超出了普通文本聊天的范围。',
          '**不太看重源代码透明度的读者。**如果自行验证代码并非优先事项,那么闭源状态可能对你的使用场景影响不大。',
          '**已经在比较多款Android本地AI应用的读者。**作为一个免费选项,它可以与ToolNeuron和RikkaHub等开源方案放在一起对比参考。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '哪些人不适合使用LocalAI',
        items: [
          '**iPhone、电脑或网页用户。** LocalAI在Google Play上架,面向Android。同一开发者另有名称不同的iPhone应用[Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262),PromptQuorum未测试或比较过。',
          '**希望自行审查应用源代码的读者。**本次评测未能找到公开代码仓库;像[ToolNeuron](/zh/power-local-llm/toolneuron-review)这样的开源方案可供独立代码审查。',
          '**期待GPU加速的用户。** 据页面介绍,应用默认使用CPU,Android上GPU Vulkan已停用。',
          '**看重应用商店评分的用户。** Google Play评分为3.1/5(262条评价)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LocalAI(ApexCreator)是免费的吗?',
            a: '基础应用(含本地模型聊天)免费。可选升级方面,Google Play显示应用内购买为每项$1.09至$104.99(美国区)。',
          },
          {
            q: 'LocalAI: Offline AI Chat LLM是谁开发的?',
            a: '位于印度的Apex Creators。隐私政策列明运营者为Abhinav Kumar。[开发者网站](https://www.apexcreators.co.in/)是apexcreators.co.in,支持邮箱为[hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)。',
          },
          {
            q: 'LocalAI除聊天外还能做什么?',
            a: '据Google Play页面:PDF、Word、Excel、CSV和文本文档对话,端侧视觉与照片OCR,语音输入与朗读,以及内置Studio工具。PromptQuorum未测试这些功能。',
          },
          {
            q: 'LocalAI是开源的吗?',
            a: '未找到公开源码仓库,因此本文视其为闭源。开发者的GitHub账号中是隐私政策仓库,而非应用代码。',
          },
          {
            q: 'LocalAI能离线使用吗?',
            a: '据页面介绍可以:下载模型后,聊天、文档和视觉功能离线运行。下载模型和可选云端功能需要联网。',
          },
          {
            q: 'LocalAI与ToolNeuron相比如何?',
            a: '[ToolNeuron](/zh/power-local-llm/toolneuron-review)免费开源,有公开GitHub仓库。LocalAI(ApexCreator)据页面支持文档和视觉,另有付费功能,但不公开源码。取决于您是否重视可审计的代码。',
          },
          {
            q: '使用LocalAI需要什么手机?',
            a: '页面未给出最低要求。页面称8 GB以上内存、较新骁龙或天玑芯片的手机生成更快,应用在加载模型前会检查内存,默认使用CPU。',
          },
          {
            q: 'LocalAI能运行哪些模型?',
            a: '据页面介绍,可运行从Hugging Face下载或导入的量化GGUF模型,包括LLaMA、Qwen、Gemma、Phi、Mistral和DeepSeek系列。模型越大所需内存越多,建议从小模型开始。',
          },
          {
            q: 'LocalAI会把数据发送到云端吗?',
            a: '据开发者隐私政策,本地聊天、文件和语音在手机上处理。下载模型、应用内购买或使用云服务商及Ollama服务器时,数据会离开手机。PromptQuorum未对此进行测试。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '据应用页面,LocalAI: Offline AI Chat LLM把丰富功能装进一款免费Android应用:通过llama.cpp与本地模型聊天、常见办公文档对话、照片分析和内置工具。',
          '需要谨慎之处在于代码未公开。网站和隐私政策无法让您核实应用的实际行为,Google Play评分为3.1/5。',
          '如果想试用一款功能丰富的免费Android本地AI应用,且不太看重源码公开,可以尝试;若需要公开代码,请从[ToolNeuron](/zh/power-local-llm/toolneuron-review)或[RikkaHub](/zh/power-local-llm/rikkahub-review)开始。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Google Play上的LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp):功能、内购价格区间、评分、版本和数据安全声明。',
          '[LocalAI隐私政策](https://weareapexcreators.github.io/policies/llm-pp.txt):运营者、端侧处理、联网情况和云端密钥。',
          '[Apex Creators网站](https://www.apexcreators.co.in/)与[服务条款](https://www.apexcreators.co.in/terms):开发者所在地及适用法律(印度)。',
          '[GitHub上的Apex Creators](https://github.com/weareapexcreators):开发者账号的公开仓库。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[ToolNeuron评测](/zh/power-local-llm/toolneuron-review)——一款功能同样广泛、免费开源的Android替代方案,拥有公开的GitHub仓库。',
          '[Layla评测](/zh/power-local-llm/layla-review)——一款付费、跨平台的设备本地陪伴应用,提供可选的云端模式。',
          '[RikkaHub评测](/zh/power-local-llm/rikkahub-review)——另一款免费、开源的Android本地AI聊天应用。',
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 支持iOS和Android的免费开源本地AI应用。',
          '[完整的本地LLM软件目录](/zh/directory)——一个覆盖各平台本地LLM工具的更全面目录。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-ar.webp',
    title: 'مراجعة LocalAI: تطبيق ApexCreator للدردشة مع الذكاء الاصطناعي دون اتصال على أندرويد',
    seoTitle: 'مراجعة LocalAI (ApexCreator): دردشة ذكاء اصطناعي دون اتصال على أندرويد',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) من [Apex Creators](https://www.apexcreators.co.in/) تطبيق أندرويد مجاني يشغّل نماذج GGUF على الهاتف عبر llama.cpp، مع ترقية مدفوعة اختيارية اسمها Supporter. وبحسب صفحته على Google Play، يتيح الدردشة مع ملفات PDF وWord وExcel وCSV والنصوص، وتحليل الصور بنموذج رؤية محلي، وعدة أدوات مدمجة. وعلى خلاف [ToolNeuron](/ar/power-local-llm/toolneuron-review)، هو مغلق المصدر ولم يُعثر على مستودع عام له. المعلومات أدناه من صفحة المتجر وسياسة الخصوصية وموقع المطوّر؛ ولم تختبر PromptQuorum التطبيق.',
    metaDescription:
      'مراجعة LocalAI (ApexCreator) 2026: تطبيق أندرويد مجاني للدردشة دون اتصال مع الذكاء الاصطناعي، ودردشة على المستندات (RAG)، ونماذج رؤية عبر llama.cpp، مع فئة premium اختيارية. مغلق المصدر — ما تدّعيه الصفحة وما لم تستطع هذه المراجعة تأكيده.',
    twitterDescription:
      'مراجعة LocalAI (ApexCreator): تطبيق أندرويد مجاني يشغّل نماذج GGUF على الهاتف عبر llama.cpp، مع دردشة المستندات وتحليل الصور ومفاتيح سحابية اختيارية وفق صفحته. مغلق المصدر.',
    audience:
      'مستخدمو أندرويد الذين ينظرون في تطبيق دردشة ذكاء اصطناعي مجاني يعمل على الجهاز نفسه مع ميزات المستندات والرؤية، ويريدون قراءة واضحة لما هو مؤكد في مقابل ما تدّعيه صفحة المتجر الخاصة بالتطبيق فقط.',
    readTime: '8 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM تطبيق أندرويد مجاني من Apex Creators يشغّل نماذج GGUF على الهاتف عبر llama.cpp، مع ترقية اختيارية اسمها Supporter.** وبحسب صفحته على Google Play، يضيف الدردشة مع ملفات PDF وWord وExcel وCSV والنصوص، والرؤية وOCR للصور على الجهاز، وأدوات مثل المترجم وملخص صفحات الويب. وهو مغلق المصدر ولم يُعثر على مستودع عام. لبديل مفتوح المصدر، اقرأ [مراجعة ToolNeuron](/ar/power-local-llm/toolneuron-review).',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق تطبيق LocalAI (ApexCreator) التثبيت؟',
        answer:
          'يعتمد ذلك على أهمية الكود المفتوح لديك. الدردشة والنماذج المحلية مجانية، وتضيف الصفحة دردشة المستندات وتحليل الصور. ينشر المطوّر سياسة خصوصية لكنه لا ينشر الكود، فلا يمكن مطابقتها معه. إن أردت كودًا منشورًا فجرّب ToolNeuron أولًا.',
        bullets: [
          'تنزيله واستخدامه مجانيان؛ ويعرض Google Play مشتريات داخلية من $1.09 إلى $104.99 للعنصر (الولايات المتحدة).',
          'يشغّل نماذج GGUF على الهاتف عبر llama.cpp؛ وبحسب الصفحة تعمل الدردشة والمستندات والرؤية دون اتصال بعد تنزيل نموذج.',
          'تضيف Supporter خمس أدوات Studio ووضعًا صوتيًا دون استخدام اليدين وسمات إضافية ومفاتيح API الخاصة بك للنماذج السحابية.',
          'مغلق المصدر: على خلاف ToolNeuron، لم يُعثر على مستودع عام للكود.',
          'يعرض Google Play تقييم 3.1 من 5 من 262 مراجعة وأكثر من 50,000 تنزيل؛ وآخر تحديث في 12 ديسمبر 2026.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'الحصول على LocalAI', anchor: 'get-it' },
      { label: 'ما هو LocalAI', anchor: 'what-is-localai' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'الميزات: دردشة المستندات والرؤية وأدوات Studio', anchor: 'features' },
      { label: 'التسعير', anchor: 'pricing' },
      { label: 'الخصوصية وحالة المصدر المفتوح', anchor: 'privacy' },
      { label: 'المقايضات: المزايا في مقابل القيود', anchor: 'tradeoffs' },
      { label: 'LocalAI في مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم LocalAI', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم LocalAI', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalAI: Offline AI Chat LLM تطبيق أندرويد مجاني مغلق المصدر من Apex Creators يشغّل نماذج GGUF على الهاتف عبر llama.cpp، مع دردشة المستندات وتحليل الصور وفق صفحته على Google Play وترقية مدفوعة اختيارية.',
          },
          {
            type: 'plain-terms',
            text: 'هو تطبيق دردشة مجاني لأندرويد يقرأ ملفات PDF ويحلل صورك على الهاتف. ينشر المطوّر سياسة خصوصية لا الكود، لذا تعتمد أقواله عن الخصوصية والميزات على الثقة إلى حد كبير.',
          },
        ],
        items: [
          'السعر: [التنزيل](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) مجاني؛ والمشتريات الداخلية من $1.09 إلى $104.99 للعنصر في صفحة Google Play الأمريكية.',
          'المطوّر: Apex Creators، ويديرها Abhinav Kumar في ولاية بيهار بالهند (الدعم: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          'المحرك: [llama.cpp](https://github.com/ggml-org/llama.cpp) لنماذج GGUF، يعمل على الهاتف.',
          'إلى جانب الدردشة: ملفات PDF وWord وExcel وCSV والنصوص؛ الرؤية وOCR على الجهاز؛ الإملاء والقراءة الصوتية؛ أدوات Studio.',
          'المصدر: مغلق؛ لم يُعثر على مستودع عام.',
          'تقييم Google Play: 3.1 من 5 من 262 مراجعة، وأكثر من 50,000 تنزيل.',
          'الإصدار 26.12.3، وآخر تحديث على [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) في 12 ديسمبر 2026. بهذا الاسم لم يُعثر على التطبيق إلا في Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة Google Play وسياسة الخصوصية وموقع المطوّر. لم تختبر PromptQuorum التطبيق ولم تدقق كوده؛ وبما أن الكود غير منشور لم يكن التدقيق ممكنًا.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM مدرج في Google Play، ولم يُعثر على قناة تنزيل أخرى.**',
          'هذه المراجعة مكمّلة لـ[دليل برمجيات LLM المحلية](/ar/directory) من PromptQuorum، الذي يفهرس أدوات الذكاء الاصطناعي المحلي عبر المنصات، بما فيها إدخال هذا التطبيق نفسه.',
        ],
        columns: ['القناة', 'الحصول عليه'],
        rows: [
          {
            'القناة': 'Google Play',
            'الحصول عليه': '[LocalAI: Offline AI Chat LLM على Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: 'تنزيل التطبيق مجاني. يعرض Google Play مشتريات داخلية من $1.09 إلى $104.99 للعنصر (الولايات المتحدة) دون تحديد سعر كل عنصر.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'ما هو LocalAI',
        content: [
          '**LocalAI: Offline AI Chat LLM تطبيق أندرويد يشغّل نماذج لغوية بصيغة GGUF على الهاتف عبر llama.cpp.** وإلى جانب الدردشة، تصف صفحته دردشة المستندات وتحليل الصور والإملاء الصوتي وأدوات لتلخيص صفحات الويب والترجمة.',
          'المطوّر هو [Apex Creators](https://www.apexcreators.co.in/)، فريق مقره الهند؛ وتذكر [سياسة الخصوصية](https://weareapexcreators.github.io/policies/llm-pp.txt) أن Abhinav Kumar هو المشغّل، وأنه لا إعلانات ولا تتبع ولا حساب. لم يُعثر على مستودع عام للكود، وهذا فرق مهم عن البدائل المفتوحة مثل [ToolNeuron](/ar/power-local-llm/toolneuron-review).',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**إعداد LocalAI يتطلب خطوات قليلة.** وتعتمد المدة أساسًا على حجم النموذج الذي تنزّله.',
        ],
        numberedItems: [
          {
            title: 'تثبيت التطبيق',
            whyItMatters: 'احصل على [LocalAI: Offline AI Chat LLM من Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp). التطبيق نفسه مجاني التثبيت.',
          },
          {
            title: 'تنزيل نموذج GGUF',
            whyItMatters: 'تصفّح Hugging Face داخل التطبيق أو استورد ملف GGUF. يتطلب التنزيل اتصالًا، وبحسب الصفحة تُستأنف التنزيلات المنقطعة.',
          },
          {
            title: 'الدردشة، أو إضافة مستند لاستخدام RAG',
            whyItMatters: 'أرفق ملف PDF أو Word أو Excel أو CSV أو نصًا واطرح أسئلتك. وبحسب الصفحة تُقرأ الملفات ويُبحث فيها على الهاتف.',
          },
          {
            title: 'اختياري: استخدام نموذج ذي قدرة على الرؤية',
            whyItMatters: 'التقط صورة أو استوردها لوصفها أو استخراج نصها بنموذج رؤية محلي. حل المعادلات المصوّرة يتطلب Supporter.',
          },
          {
            title: 'اختياري: الترقية إلى Supporter',
            whyItMatters: 'تفتح Supporter خمس أدوات Studio والوضع الصوتي ومفاتيح API السحابية وسمات إضافية. وتبقى الدردشة والنماذج المحلية مجانية.',
          },
        ],
        note: 'لم تختبر PromptQuorum توافق النماذج ولا أحجام التنزيل. راجع الصفحة قبل تنزيل كبير أو عملية شراء.',
      },
      features: {
        id: 'features',
        title: 'الميزات: دردشة المستندات والرؤية وأدوات Studio',
        content: [
          '**بحسب صفحته على Google Play، يشغّل LocalAI نماذج GGUF عبر [llama.cpp](https://github.com/ggml-org/llama.cpp) ويتجاوز الدردشة العادية.** تشمل دردشة المستندات ملفات PDF وWord وExcel وCSV والنصوص، وتقول الصفحة إنها تُقرأ ويُبحث فيها على الهاتف. ويتولى نموذج رؤية محلي وصف الصور واستخراج النص.',
          'أربع أدوات Studio مجانية: مساعد المستندات وملخص الويب ومترجم محلي ومساحة تجربة لـ HTML وSVG والكود. وتضيف Supporter رياضيات خطوة بخطوة وحلًا بالكاميرا ومحرر مخططات وماسح الطعام وإجراءات على الجهاز دون اتصال. وتذكر الصفحة أيضًا 22 سمة و39 لغة.',
          'لم تختبر PromptQuorum هذه الميزات؛ فهي قدرات يعلنها التطبيق لا نتائج مقيسة.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'التسعير',
        content: [
          '**الدردشة مع النماذج المحلية في LocalAI مجانية، والترقية المدفوعة اسمها Supporter.** تعرض صفحة Google Play الأمريكية مشتريات داخلية من $1.09 إلى $104.99 للعنصر. وتشير سياسة الخصوصية إلى اشتراك أو عنصر اختياري، وقد تختلف الأسعار حسب المنطقة.',
        ],
        note: 'تحقق في [صفحة Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) من العنصر ومدة الفوترة قبل الدفع.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وحالة المصدر المفتوح',
        content: [
          '**LocalAI مغلق المصدر، وينشر مطوّره [سياسة خصوصية](https://weareapexcreators.github.io/policies/llm-pp.txt) سارية منذ 13 أغسطس 2026.** وتقول إن المحادثات المحلية والملفات المرفقة تُعالج على الهاتف وإن المحادثات تُحفظ في قاعدة بيانات محلية مشفرة. ولأن الكود غير منشور لا يمكن التحقق من ذلك.',
          'وهذا فرق مهم عن [ToolNeuron](/ar/power-local-llm/toolneuron-review) المنشور كوده. من يهمه التحقق المستقل عليه أخذ ذلك في الاعتبار قبل التثبيت.',
        ],
        items: [
          '**أمان البيانات.** يعلن المطوّر في Google Play أنه لا يجمع بيانات ولا يشاركها مع أطراف ثالثة.',
          '**استخدام الشبكة.** تذكر السياسة تنزيل النماذج من Hugging Face والمشتريات عبر المتجر وموارد الخطوط ومزودي سحابة اختياريين.',
          '**المفاتيح السحابية تغيّر الوضع.** عند إضافة مفتاح API خاص بك تنتقل رسائلك من الهاتف إلى ذلك المزود وفق سياسته.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا في مقابل القيود',
        columns: ['الميزة', 'ماذا تعني في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'تطبيق أساسي مجاني بمجموعة ميزات واسعة',
            'ماذا تعني في الاستخدام الفعلي': 'الدردشة ودردشة المستندات (RAG) ودعم نماذج الرؤية بلا تكلفة للتجربة.',
            'القيد / التحفظ': 'لم تختبر PromptQuorum أداء كل ميزة.',
          },
          {
            'الميزة': 'ميزات المستندات والرؤية إلى جانب الدردشة',
            'ماذا تعني في الاستخدام الفعلي': 'حاجة أقل لتطبيقات منفصلة لدردشة PDF/المكتب أو تحليل الصور.',
            'القيد / التحفظ': 'يعتمد عمق الميزات وموثوقيتها على وصف الصفحة نفسها، لا على اختبار مستقل.',
          },
          {
            'الميزة': 'نماذج سحابية اختيارية بمفتاحك',
            'ماذا تعني في الاستخدام الفعلي': 'تقبل Supporter مفاتيح OpenAI أو Anthropic أو OpenRouter أو خادم Ollama خاصًا بك.',
            'القيد / التحفظ': 'الرسائل المرسلة إلى مزود سحابي تغادر الهاتف.',
          },
          {
            'الميزة': 'فئة premium اختيارية، لا حاجز دفع صارم',
            'ماذا تعني في الاستخدام الفعلي': 'يمكن استخدام الميزات الأساسية مجانًا قبل اتخاذ قرار الدفع.',
            'القيد / التحفظ': 'لا تحدد الصفحة أي سعر يخص أي عنصر.',
          },
        ],
        note: 'مغلق المصدر دون مستودع عام معروف: على خلاف ToolNeuron لا يمكن التحقق من هذه الأقوال في الكود.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI في مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر', 'مفتوح المصدر', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': 'LocalAI (ApexCreator)',
            'المنصات': 'أندرويد فقط',
            'السعر': 'مجاني؛ مشتريات $1.09–$104.99',
            'مفتوح المصدر': 'لا — مغلق المصدر، لم يُعثر على مستودع عام',
            'الفرق الأساسي': 'دردشة المستندات والرؤية ومفاتيح سحابية وفق الصفحة؛ الكود غير منشور',
          },
          {
            'التطبيق': '[ToolNeuron](/ar/power-local-llm/toolneuron-review)',
            'المنصات': 'أندرويد فقط',
            'السعر': 'مجاني، مفتوح المصدر (MIT)',
            'مفتوح المصدر': 'نعم — مستودع GitHub عام',
            'الفرق الأساسي': 'مجموعة ميزات مماثلة في الاتساع (RAG، الصوت، الإضافات)، وكود مصدري قابل للتدقيق الكامل',
          },
          {
            'التطبيق': '[Layla](/ar/power-local-llm/layla-review)',
            'المنصات': 'أندرويد وiOS',
            'السعر': 'شراء لمرة واحدة بسعر 19.99 دولارًا، إلى جانب فئات داخل التطبيق',
            'مفتوح المصدر': 'لا — مغلق المصدر',
            'الفرق الأساسي': 'تركيز على الشخصيات ولعب الأدوار، مع وضع سحابي اختياري بموافقة المستخدم',
          },
          {
            'التطبيق': '[RikkaHub](/ar/power-local-llm/rikkahub-review)',
            'المنصات': 'أندرويد فقط',
            'السعر': 'مجاني، مفتوح المصدر',
            'مفتوح المصدر': 'نعم',
            'الفرق الأساسي': 'خيار آخر مجاني ومفتوح المصدر لأندرويد للمقارنة المباشرة',
          },
        ],
        note: 'تتغير تفاصيل المنصات والأسعار والميزات للتطبيقات الخارجية بشكل متكرر — تحقق من التفاصيل الحالية على صفحة كل تطبيق قبل اتخاذ القرار.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم LocalAI',
        items: [
          '**مستخدمو أندرويد الذين يريدون تطبيقًا مجانيًا مع ميزات مستندات ورؤية مدمجة.** تتجاوز دردشة PDF/المكتب ودعم نماذج الرؤية الدردشة النصية البسيطة، وفق الصفحة.',
          '**القرّاء الذين لا يعطون وزنًا كبيرًا لشفافية الكود المصدري.** إذا لم يكن التحقق من الكود بنفسك أولوية، فقد لا تهم حالة الإغلاق المصدري لحالة استخدامك.',
          '**القرّاء الذين يقارنون بالفعل بين عدة تطبيقات ذكاء اصطناعي محلي على أندرويد.** فهو نقطة مقارنة مجانية مفيدة إلى جانب خيارات مفتوحة المصدر مثل ToolNeuron وRikkaHub.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم LocalAI',
        items: [
          '**مستخدمو iPhone أو الحاسوب أو الويب.** LocalAI مدرج في Google Play لأندرويد. وللمطوّر نفسه تطبيق iPhone باسم مختلف، [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262)، لم تختبره PromptQuorum ولم تقارنه.',
          '**القرّاء الذين يريدون تدقيق الكود المصدري للتطبيق بأنفسهم.** لم تعثر هذه المراجعة على مستودع عام؛ ويسمح بديل مفتوح المصدر مثل [ToolNeuron](/ar/power-local-llm/toolneuron-review) بمراجعة كود مستقلة.',
          '**من ينتظرون تسريع GPU.** بحسب الصفحة يستخدم التطبيق CPU افتراضيًا وGPU Vulkan معطّل على أندرويد.',
          '**من يعطون تقييمات المتجر وزنًا كبيرًا.** يعرض Google Play تقييم 3.1 من 5 من 262 مراجعة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تطبيق LocalAI (ApexCreator) مجاني؟',
            a: 'التطبيق الأساسي، بما فيه الدردشة مع النماذج المحلية، مجاني. وللترقية الاختيارية يعرض Google Play مشتريات داخلية من $1.09 إلى $104.99 للعنصر (الولايات المتحدة).',
          },
          {
            q: 'من يصنع LocalAI: Offline AI Chat LLM؟',
            a: 'Apex Creators، فريق مقره الهند. وتذكر سياسة الخصوصية أن Abhinav Kumar هو المشغّل. [موقع المطوّر](https://www.apexcreators.co.in/) هو apexcreators.co.in وعنوان الدعم [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in).',
          },
          {
            q: 'ماذا يمكن أن يفعل LocalAI بعد الدردشة؟',
            a: 'بحسب صفحة Google Play: الدردشة مع ملفات PDF وWord وExcel وCSV والنصوص، والرؤية وOCR محليًا، والإملاء والقراءة الصوتية، وأدوات Studio. لم تختبر PromptQuorum هذه الميزات.',
          },
          {
            q: 'هل LocalAI مفتوح المصدر؟',
            a: 'لم يُعثر على مستودع عام للكود، لذا يُعد هنا مغلق المصدر. ويحتوي حساب المطوّر على GitHub على مستودع لسياسات الخصوصية لا كود التطبيق.',
          },
          {
            q: 'هل يعمل LocalAI دون اتصال؟',
            a: 'بحسب الصفحة نعم: تعمل الدردشة والمستندات والرؤية دون اتصال بعد تنزيل نموذج. وتحتاج التنزيلات والميزات السحابية إلى الإنترنت.',
          },
          {
            q: 'كيف يقارن LocalAI بـToolNeuron؟',
            a: '[ToolNeuron](/ar/power-local-llm/toolneuron-review) مجاني مفتوح المصدر بمستودع عام على GitHub. ويقدّم LocalAI (ApexCreator) وفق صفحته المستندات والرؤية وإضافات مدفوعة دون نشر كوده. الاختيار يتوقف على أهمية الكود القابل للتدقيق لديك.',
          },
          {
            q: 'ما الهاتف الذي تحتاجه لتشغيل LocalAI؟',
            a: 'لا تحدد الصفحة حدًا أدنى. تقول إن الهواتف ذات 8 GB RAM أو أكثر ومعالج Snapdragon أو Dimensity حديث تولّد النص أسرع، وإن التطبيق يفحص الذاكرة قبل تحميل النموذج، ويستخدم CPU افتراضيًا.',
          },
          {
            q: 'ما النماذج التي يشغّلها LocalAI؟',
            a: 'بحسب الصفحة، نماذج GGUF مكمّمة من Hugging Face أو مستوردة، منها عائلات LLaMA وQwen وGemma وPhi وMistral وDeepSeek. النماذج الأكبر تحتاج ذاكرة أكثر، فابدأ بصغير.',
          },
          {
            q: 'هل يرسل LocalAI البيانات إلى السحابة؟',
            a: 'بحسب سياسة المطوّر، تُعالج المحادثات المحلية والملفات والصوت على الهاتف. وتغادر البيانات الهاتف عند تنزيل النماذج أو الشراء داخل التطبيق أو استخدام مزود سحابي أو خادم Ollama. لم تختبر PromptQuorum ذلك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content: [
          'يجمع LocalAI: Offline AI Chat LLM، بحسب صفحته، ميزات كثيرة في تطبيق أندرويد مجاني: دردشة مع نماذج محلية عبر llama.cpp، وصيغ المستندات المكتبية الشائعة، وتحليل الصور، وأدوات مدمجة.',
          'سبب التحفظ أن الكود غير منشور. لا يتيح الموقع وسياسة الخصوصية التحقق من سلوك التطبيق، وتقييمه على Google Play هو 3.1 من 5.',
          'من يريد تجربة تطبيق ذكاء اصطناعي محلي مجاني وغني على أندرويد دون اشتراط كود مفتوح يمكنه تجربته؛ ومن يريد كودًا منشورًا فليبدأ بـ [ToolNeuron](/ar/power-local-llm/toolneuron-review) أو [RikkaHub](/ar/power-local-llm/rikkahub-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[LocalAI: Offline AI Chat LLM على Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): الميزات ونطاق المشتريات والتقييم والإصدار وأمان البيانات.',
          '[سياسة خصوصية LocalAI](https://weareapexcreators.github.io/policies/llm-pp.txt): المشغّل والمعالجة على الجهاز واستخدام الشبكة والمفاتيح السحابية.',
          '[موقع Apex Creators](https://www.apexcreators.co.in/) و[شروط الخدمة](https://www.apexcreators.co.in/terms): موقع المطوّر والقانون الحاكم (الهند).',
          '[Apex Creators على GitHub](https://github.com/weareapexcreators): المستودعات العامة لحساب المطوّر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة ToolNeuron](/ar/power-local-llm/toolneuron-review) — بديل أندرويد مجاني ومفتوح المصدر بمستودع GitHub عام، وباتساع مماثل في الميزات.',
          '[مراجعة Layla](/ar/power-local-llm/layla-review) — تطبيق مرافق مدفوع وعابر للمنصات يعمل على الجهاز، مع وضع سحابي اختياري.',
          '[مراجعة RikkaHub](/ar/power-local-llm/rikkahub-review) — تطبيق دردشة ذكاء اصطناعي محلي آخر مجاني ومفتوح المصدر لأندرويد.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — تطبيق ذكاء اصطناعي محلي مجاني مفتوح المصدر لـ iOS وأندرويد.',
          '[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — دليل أوسع لأدوات LLM المحلية عبر المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localai-apexcreator-review-hero-ko.webp',
    title: 'LocalAI 리뷰:ApexCreator의 오프라인 안드로이드 AI 채팅 앱',
    seoTitle: 'LocalAI(ApexCreator) 리뷰:오프라인 안드로이드 AI 채팅',
    intro:
      '[LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)은 [Apex Creators](https://www.apexcreators.co.in/)가 만든 무료 Android 앱으로, llama.cpp를 통해 GGUF 모델을 휴대전화에서 실행하며 선택형 유료 업그레이드 Supporter를 제공합니다. Google Play 등록 정보에 따르면 PDF, Word, Excel, CSV, 텍스트 파일 채팅, 기기 내 비전 모델을 이용한 사진 분석, 여러 내장 도구를 지원합니다. [ToolNeuron](/ko/power-local-llm/toolneuron-review)과 달리 클로즈드 소스이며 공개 소스 저장소를 찾지 못했습니다. 아래 내용은 스토어 등록 정보, 개인정보처리방침, 개발자 웹사이트에 근거하며 PromptQuorum은 앱을 테스트하지 않았습니다.',
    metaDescription:
      'LocalAI(ApexCreator) 리뷰 2026:llama.cpp를 통한 오프라인 AI 채팅, PDF/문서 RAG, 비전 모델을 지원하는 무료 안드로이드 앱, 선택적 프리미엄 등급 제공. 클로즈드 소스 — 등록 정보가 주장하는 내용과 이 리뷰가 확인하지 못한 내용.',
    twitterDescription:
      'LocalAI(ApexCreator) 리뷰: llama.cpp로 GGUF 모델을 휴대전화에서 실행하는 무료 Android 앱. 등록 정보에 따르면 문서 채팅, 사진 분석, 선택형 클라우드 키를 지원합니다. 클로즈드 소스입니다.',
    audience:
      '문서 및 비전 기능을 갖춘 무료 온디바이스 AI 채팅 앱을 고려 중인 안드로이드 사용자 대상——확인된 사항과 앱 자체 스토어 등록 정보만이 주장하는 사항을 명확히 구분한 리뷰를 원하는 독자.',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalAI ApexCreator review',
    targetKeywords: [
      'localai apexcreator review',
      'localai offline ai chat llm android',
      'apexcreator localai app',
      'offline ai chat app android',
      'local ai pdf chat android',
      'llama.cpp android app free',
      'localai vs toolneuron',
      'free local ai app android',
    ],
    current_models_mentioned: ['Llama', 'Qwen', 'Gemma', 'Phi', 'Mistral', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**LocalAI: Offline AI Chat LLM은 Apex Creators의 무료 Android 앱으로, llama.cpp를 통해 GGUF 모델을 휴대전화에서 실행하며 선택형 업그레이드 Supporter를 제공합니다.** Google Play 등록 정보에 따르면 PDF, Word, Excel, CSV, 텍스트 파일 채팅, 기기 내 비전과 사진 OCR, 번역기와 웹 요약 같은 도구를 지원합니다. 클로즈드 소스이며 공개 저장소를 찾지 못했습니다. 오픈소스를 원하시면 [ToolNeuron 리뷰](/ko/power-local-llm/toolneuron-review)를 보십시오.',
    quickAnswerTop: {
      en: {
        question: 'Is LocalAI (ApexCreator) worth installing?',
        answer:
          'It depends on how much you weigh source-code transparency. The app is free for chat and local models, and per its listing adds document chat and photo analysis. The developer publishes a privacy policy, but the code is not public, so the policy cannot be checked against it. If you want published source, try ToolNeuron first.',
        bullets: [
          'Free to download and use; Google Play lists in-app purchases from $1.09 to $104.99 per item (US).',
          'Runs GGUF language models on the phone via llama.cpp; the listing says chat, documents, and vision work offline once a model is downloaded.',
          'Supporter adds five Studio tools, hands-free voice mode, extra themes, and your own API keys for cloud models.',
          'Closed source: no public source repository was found for the app, unlike ToolNeuron.',
          'Google Play shows 3.1 out of 5 from 262 reviews and 50,000+ downloads; the app was last updated on December 12, 2026.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'LocalAI(ApexCreator)는 설치할 가치가 있을까요?',
        answer:
          '소스 코드 투명성을 얼마나 중시하는지에 달려 있습니다. 채팅과 로컬 모델은 무료이며 등록 정보에는 문서 채팅과 사진 분석도 있습니다. 개발자는 개인정보처리방침을 공개하지만 코드는 공개하지 않아 대조할 수 없습니다. 공개 소스를 원하시면 먼저 ToolNeuron을 사용해 보십시오.',
        bullets: [
          '다운로드와 사용은 무료이며, Google Play에는 항목당 ₩1,800~₩160,000의 인앱 구매가 표시됩니다(한국).',
          'llama.cpp로 GGUF 모델을 휴대전화에서 실행합니다. 등록 정보에 따르면 모델을 받은 뒤 채팅, 문서, 비전이 오프라인에서 동작합니다.',
          'Supporter는 Studio 도구 5개, 핸즈프리 음성 모드, 추가 테마, 본인의 API 키를 통한 클라우드 모델을 더합니다.',
          '클로즈드 소스입니다. ToolNeuron과 달리 공개 소스 저장소를 찾지 못했습니다.',
          'Google Play 평점은 5점 만점에 3.1(리뷰 262개), 다운로드 5만 회 이상이며 최근 업데이트는 2026년 12월 12일입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '요약 답변', anchor: 'quick-answer' },
      { label: 'LocalAI 받기', anchor: 'get-it' },
      { label: 'LocalAI란 무엇인가', anchor: 'what-is-localai' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '기능: 문서 채팅, 비전, Studio 도구', anchor: 'features' },
      { label: '가격', anchor: 'pricing' },
      { label: '개인정보 보호 및 오픈소스 여부', anchor: 'privacy' },
      { label: '장단점: 이점 vs. 한계', anchor: 'tradeoffs' },
      { label: 'LocalAI vs. 대안', anchor: 'vs-alternatives' },
      { label: 'LocalAI를 사용해야 하는 사람', anchor: 'who-should-use' },
      { label: 'LocalAI를 사용하지 말아야 하는 사람', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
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
            text: 'LocalAI: Offline AI Chat LLM은 Apex Creators의 무료 클로즈드 소스 Android 앱으로, llama.cpp를 통해 GGUF 모델을 휴대전화에서 실행하며 Google Play 등록 정보에 따라 문서 채팅과 사진 분석, 선택형 유료 업그레이드를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '휴대전화에서 PDF를 읽고 사진도 분석하는 무료 Android 채팅 앱입니다. 개발자는 개인정보처리방침은 공개하지만 코드는 공개하지 않으므로, 관련 설명은 상당 부분 신뢰에 의존합니다.',
          },
        ],
        items: [
          '가격: [다운로드](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) 무료. 한국 Google Play 등록 정보의 인앱 구매는 항목당 ₩1,800~₩160,000입니다.',
          '개발자: Apex Creators, 인도 비하르주의 Abhinav Kumar가 운영합니다(지원: [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)).',
          '엔진: GGUF 모델용 [llama.cpp](https://github.com/ggml-org/llama.cpp), 휴대전화에서 실행됩니다.',
          '채팅 외 기능: PDF, Word, Excel, CSV, 텍스트 문서 채팅, 기기 내 비전과 사진 OCR, 받아쓰기와 읽어주기, 내장 Studio 도구.',
          '소스: 클로즈드 소스이며 공개 저장소를 찾지 못했습니다.',
          'Google Play 평점: 3.1/5(리뷰 262개), 다운로드 5만 회 이상.',
          '버전 26.12.3, [Google Play](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) 최근 업데이트는 2026년 12월 12일입니다. 이 이름의 앱은 Google Play에서만 확인되었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 Google Play 등록 정보, 개인정보처리방침, 개발자 웹사이트에 근거합니다. PromptQuorum은 앱을 테스트하거나 코드를 감사하지 않았으며, 소스가 비공개이므로 코드 감사는 불가능했습니다.',
          },
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'LocalAI 받기',
        content: [
          '**LocalAI: Offline AI Chat LLM은 Google Play에 등록되어 있으며, 다른 다운로드 경로는 찾지 못했습니다.**',
          '이 리뷰는 플랫폼 전반의 로컬 AI 도구를 정리한 PromptQuorum의 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)와 함께 보는 자료이며, 이 앱의 자체 항목도 포함되어 있습니다.',
        ],
        columns: ['채널', '받기'],
        rows: [
          {
            '채널': 'Google Play',
            '받기': '[Google Play의 LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)',
          },
        ],
        note: '앱은 무료로 다운로드할 수 있습니다. Google Play에는 항목당 ₩1,800~₩160,000의 인앱 구매가 표시되지만 어떤 가격이 어느 항목인지는 밝히지 않습니다.',
      },
      whatIsLocalAI: {
        id: 'what-is-localai',
        title: 'LocalAI란 무엇인가',
        content: [
          '**LocalAI: Offline AI Chat LLM은 llama.cpp를 통해 GGUF 형식의 언어 모델을 휴대전화에서 실행하는 Android 앱입니다.** 등록 정보는 채팅 외에 문서 채팅, 사진 분석, 받아쓰기, 웹 요약과 번역 도구를 설명합니다.',
          '개발자는 인도에 있는 [Apex Creators](https://www.apexcreators.co.in/)이며, [개인정보처리방침](https://weareapexcreators.github.io/policies/llm-pp.txt)은 Abhinav Kumar를 운영자로 명시하고 광고, 추적, 계정이 없다고 밝힙니다. 공개 소스 저장소를 찾지 못했으며, 이는 [ToolNeuron](/ko/power-local-llm/toolneuron-review) 같은 오픈소스 대안과의 중요한 차이입니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**LocalAI 설정은 몇 단계면 됩니다.** 소요 시간은 주로 내려받는 모델 크기에 달려 있습니다.',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: '[Google Play에서 LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)을 받으세요. 앱 자체는 무료로 설치할 수 있습니다.',
          },
          {
            title: 'GGUF 모델 다운로드',
            whyItMatters: '앱에서 Hugging Face를 검색하거나 저장소의 GGUF 파일을 가져옵니다. 다운로드에는 인터넷이 필요하며, 등록 정보에 따르면 중단된 다운로드는 이어집니다.',
          },
          {
            title: '채팅하거나 RAG용 문서 추가',
            whyItMatters: 'PDF, Word, Excel, CSV 또는 텍스트 파일을 첨부하고 질문합니다. 등록 정보에 따르면 파일은 휴대전화에서 읽고 검색합니다.',
          },
          {
            title: '선택: 비전 지원 모델 사용',
            whyItMatters: '사진을 찍거나 가져와 기기 내 비전 모델로 설명하거나 글자를 추출합니다. 촬영한 수식 풀이는 Supporter가 필요합니다.',
          },
          {
            title: '선택: Supporter로 업그레이드',
            whyItMatters: 'Supporter는 Studio 도구 5개, 핸즈프리 음성 모드, 클라우드 API 키, 추가 테마를 제공합니다. 채팅과 로컬 모델은 계속 무료입니다.',
          },
        ],
        note: 'PromptQuorum은 모델 호환성과 다운로드 용량을 테스트하지 않았습니다. 큰 다운로드나 구매 전에 등록 정보를 확인하십시오.',
      },
      features: {
        id: 'features',
        title: '기능: 문서 채팅, 비전, Studio 도구',
        content: [
          '**Google Play 등록 정보에 따르면 LocalAI는 [llama.cpp](https://github.com/ggml-org/llama.cpp)로 GGUF 모델을 실행하며 채팅 이상의 기능을 제공합니다.** 문서 채팅은 PDF, Word, Excel, CSV, 텍스트 파일을 지원하며 휴대전화에서 읽고 검색한다고 합니다. 기기 내 비전 모델이 사진 설명과 글자 추출을 담당합니다.',
          '무료 Studio 도구는 문서 도우미, 웹 요약, 로컬 번역기, HTML·SVG·코드 실험 공간의 네 가지입니다. Supporter는 단계별 수학, 카메라 수식 풀이, 도표 편집기, 식품 스캐너, 오프라인 기기 작업을 더합니다. 등록 정보는 테마 22개와 언어 39개도 안내합니다.',
          'PromptQuorum은 이 기능들을 테스트하지 않았습니다. 앱이 밝힌 기능이며 측정 결과가 아닙니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: [
          '**LocalAI는 로컬 모델 채팅이 무료이며 유료 업그레이드는 Supporter입니다.** 한국 Google Play에는 항목당 ₩1,800~₩160,000의 인앱 구매가 표시됩니다. 개인정보처리방침은 선택형 구독 또는 인앱 항목을 언급합니다.',
        ],
        note: '결제 전에 [Google Play 등록 정보](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp)에서 구매 항목과 청구 주기를 확인하십시오.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호 및 오픈소스 여부',
        content: [
          '**LocalAI는 클로즈드 소스이며, 개발자는 2026년 8월 13일 시행 [개인정보처리방침](https://weareapexcreators.github.io/policies/llm-pp.txt)을 공개합니다.** 방침에 따르면 로컬 채팅과 첨부 파일은 휴대전화에서 처리되고 채팅은 암호화된 로컬 데이터베이스에 저장됩니다. 코드가 비공개라 대조할 수는 없습니다.',
          '이는 코드를 공개한 [ToolNeuron](/ko/power-local-llm/toolneuron-review)과의 중요한 차이입니다. 독립 검증을 중시하신다면 설치 전에 고려하십시오.',
        ],
        items: [
          '**데이터 보안.** 개발자는 Google Play에서 데이터를 수집하거나 제3자와 공유하지 않는다고 신고합니다.',
          '**네트워크 사용.** 방침은 Hugging Face 모델 다운로드, 스토어 인앱 구매, 글꼴 리소스, 선택형 클라우드 제공업체를 언급합니다.',
          '**클라우드 키를 쓰면 달라집니다.** 본인의 API 키를 추가하면 메시지가 휴대전화에서 해당 업체로 전송되며 그 업체의 방침이 적용됩니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점 vs. 한계',
        columns: ['이점', '실제 사용에서의 의미', '한계 / 주의 사항'],
        rows: [
          {
            '이점': '폭넓은 기능을 갖춘 무료 기본 앱',
            '실제 사용에서의 의미': '채팅, 문서 RAG, 비전 모델 지원을 비용 없이 사용해 볼 수 있습니다.',
            '한계 / 주의 사항': 'PromptQuorum은 각 기능의 성능을 테스트하지 않았습니다.',
          },
          {
            '이점': '채팅 외 문서·비전 기능',
            '실제 사용에서의 의미': 'PDF/오피스 채팅이나 이미지 분석을 위해 별도 앱이 덜 필요합니다.',
            '한계 / 주의 사항': '기능의 깊이와 신뢰성은 독립적인 테스트가 아니라 등록 정보 자체의 설명에 근거합니다.',
          },
          {
            '이점': '본인 키로 쓰는 선택형 클라우드 모델',
            '실제 사용에서의 의미': 'Supporter는 OpenAI, Anthropic, OpenRouter 키 또는 직접 운영하는 Ollama 서버를 지원합니다.',
            '한계 / 주의 사항': '클라우드 업체로 보낸 메시지는 휴대전화를 벗어납니다.',
          },
          {
            '이점': '선택적 프리미엄 등급, 강제 결제벽 아님',
            '실제 사용에서의 의미': '결제 여부를 결정하기 전에 핵심 기능을 무료로 사용할 수 있습니다.',
            '한계 / 주의 사항': '등록 정보는 어떤 가격이 어느 항목인지 밝히지 않습니다.',
          },
        ],
        note: '클로즈드 소스이며 공개 저장소를 찾지 못해, ToolNeuron과 달리 위 내용을 코드로 확인할 수 없습니다.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LocalAI vs. 대안',
        columns: ['앱', '플랫폼', '가격', '오픈소스', '핵심 차이'],
        rows: [
          {
            '앱': 'LocalAI (ApexCreator)',
            '플랫폼': '안드로이드 전용',
            '가격': '무료; 인앱 ₩1,800~₩160,000',
            '오픈소스': '아니오 — 클로즈드 소스, 공개 저장소를 찾지 못함',
            '핵심 차이': '등록 정보상 문서 채팅, 비전, 선택형 클라우드 키; 소스 비공개',
          },
          {
            '앱': '[ToolNeuron](/ko/power-local-llm/toolneuron-review)',
            '플랫폼': '안드로이드 전용',
            '가격': '무료, 오픈소스(MIT)',
            '오픈소스': '예 — 공개 GitHub 저장소',
            '핵심 차이': '비슷하게 폭넓은 기능(RAG, 음성, 플러그인), 완전히 감사 가능한 소스 코드',
          },
          {
            '앱': '[Layla](/ko/power-local-llm/layla-review)',
            '플랫폼': '안드로이드 및 iOS',
            '가격': '일회성 구매 19.99달러, 추가 인앱 등급',
            '오픈소스': '아니오 — 클로즈드 소스',
            '핵심 차이': '페르소나 및 롤플레이 중심, 선택적 옵트인 클라우드 모드',
          },
          {
            '앱': '[RikkaHub](/ko/power-local-llm/rikkahub-review)',
            '플랫폼': '안드로이드 전용',
            '가격': '무료, 오픈소스',
            '오픈소스': '예',
            '핵심 차이': '직접 비교할 만한 또 다른 무료 오픈소스 안드로이드 옵션',
          },
        ],
        note: '서드파티 앱의 플랫폼, 가격, 기능 정보는 자주 바뀝니다 — 결정 전에 각 앱 자체의 최신 등록 정보를 확인하세요.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LocalAI를 사용해야 하는 사람',
        items: [
          '**문서 및 비전 기능이 포함된 무료 앱을 원하는 안드로이드 사용자.** 등록 정보에 따르면 PDF/오피스 채팅과 비전 모델 지원이 단순 텍스트 채팅을 넘어섭니다.',
          '**소스 코드 투명성을 크게 중요시하지 않는 독자.** 코드를 스스로 검증하는 것이 우선순위가 아니라면 클로즈드 소스 여부는 사용 목적에 크게 영향을 주지 않을 수 있습니다.',
          '**이미 여러 안드로이드 로컬 AI 앱을 비교 중인 독자.** ToolNeuron이나 RikkaHub 같은 오픈소스 옵션과 나란히 놓고 볼 유용한 무료 비교 대상입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LocalAI를 사용하지 말아야 하는 사람',
        items: [
          '**iPhone, 데스크톱, 웹 사용자.** LocalAI는 Google Play에 Android용으로 등록되어 있습니다. 같은 개발자는 이름이 다른 iPhone 앱 [Ogma AI](https://apps.apple.com/us/app/ogma-ai-offline-ai-chat-llm/id6807374262)를 제공하지만 PromptQuorum은 테스트하거나 비교하지 않았습니다.',
          '**앱의 소스 코드를 직접 감사하고 싶은 독자.** 이 리뷰에서는 공개 저장소를 찾지 못했습니다. [ToolNeuron](/ko/power-local-llm/toolneuron-review) 같은 오픈소스 대안은 독립적인 코드 검토를 허용합니다.',
          '**GPU 가속을 기대하는 분.** 등록 정보에 따르면 기본적으로 CPU를 사용하며 Android에서는 GPU Vulkan이 비활성화되어 있습니다.',
          '**스토어 평점을 중시하는 분.** Google Play 평점은 3.1/5(리뷰 262개)입니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LocalAI(ApexCreator)는 무료인가요?',
            a: '로컬 모델 채팅을 포함한 기본 앱은 무료입니다. 선택형 업그레이드와 관련해 Google Play에는 항목당 ₩1,800~₩160,000의 인앱 구매가 표시됩니다(한국).',
          },
          {
            q: 'LocalAI: Offline AI Chat LLM은 누가 만드나요?',
            a: '인도에 있는 Apex Creators입니다. 개인정보처리방침은 Abhinav Kumar를 운영자로 명시합니다. [개발자 웹사이트](https://www.apexcreators.co.in/)는 apexcreators.co.in, 지원 주소는 [hello@apexcreators.co.in](mailto:hello@apexcreators.co.in)입니다.',
          },
          {
            q: 'LocalAI는 채팅 외에 무엇을 할 수 있나요?',
            a: 'Google Play 등록 정보에 따르면 PDF, Word, Excel, CSV, 텍스트 문서 채팅, 기기 내 비전과 사진 OCR, 받아쓰기와 읽어주기, 내장 Studio 도구가 있습니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'LocalAI는 오픈소스인가요?',
            a: '공개 소스 저장소를 찾지 못해 여기서는 클로즈드 소스로 봅니다. 개발자의 GitHub 계정에는 앱 코드가 아닌 개인정보처리방침 저장소가 있습니다.',
          },
          {
            q: 'LocalAI는 오프라인에서 작동하나요?',
            a: '등록 정보에 따르면 가능합니다. 모델을 받은 뒤 채팅, 문서, 비전이 오프라인에서 동작합니다. 다운로드와 선택형 클라우드 기능에는 인터넷이 필요합니다.',
          },
          {
            q: 'LocalAI는 ToolNeuron과 비교해 어떤가요?',
            a: '[ToolNeuron](/ko/power-local-llm/toolneuron-review)은 무료 오픈소스이며 GitHub에 공개되어 있습니다. LocalAI(ApexCreator)는 등록 정보상 문서와 비전, 유료 추가 기능을 제공하지만 소스를 공개하지 않습니다. 감사 가능한 코드가 중요한지에 따라 선택하십시오.',
          },
          {
            q: 'LocalAI에는 어떤 휴대전화가 필요합니까?',
            a: '등록 정보에 최소 사양은 없습니다. RAM 8 GB 이상과 최신 Snapdragon 또는 Dimensity 칩이면 생성이 더 빠르고, 모델을 불러오기 전에 RAM을 확인한다고 설명합니다. 기본적으로 CPU를 사용합니다.',
          },
          {
            q: 'LocalAI는 어떤 모델을 실행합니까?',
            a: '등록 정보에 따르면 Hugging Face에서 받거나 가져온 양자화 GGUF 모델이며 LLaMA, Qwen, Gemma, Phi, Mistral, DeepSeek 계열이 포함됩니다. 큰 모델일수록 RAM이 더 필요하므로 작은 모델부터 시작하십시오.',
          },
          {
            q: 'LocalAI는 데이터를 클라우드로 보냅니까?',
            a: '개발자 방침에 따르면 로컬 채팅, 파일, 음성은 휴대전화에서 처리됩니다. 모델 다운로드, 인앱 구매, 클라우드 업체나 Ollama 서버 사용 시에는 데이터가 밖으로 나갑니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'LocalAI: Offline AI Chat LLM은 등록 정보에 따르면 llama.cpp 로컬 모델 채팅, 일반 사무 문서, 사진 분석, 내장 도구를 무료 Android 앱에 담았습니다.',
          '주의할 점은 코드가 비공개라는 것입니다. 웹사이트와 방침만으로는 앱의 동작을 검증할 수 없으며 Google Play 평점은 3.1/5입니다.',
          '소스 공개를 크게 따지지 않고 기능이 많은 무료 Android 로컬 AI 앱을 써 보려면 시도할 만합니다. 공개 코드를 원하시면 [ToolNeuron](/ko/power-local-llm/toolneuron-review)이나 [RikkaHub](/ko/power-local-llm/rikkahub-review)부터 시작하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 LocalAI: Offline AI Chat LLM](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp): 기능, 인앱 가격 범위, 평점, 버전, 데이터 보안.',
          '[LocalAI 개인정보처리방침](https://weareapexcreators.github.io/policies/llm-pp.txt): 운영자, 기기 내 처리, 네트워크 사용, 클라우드 키.',
          '[Apex Creators 웹사이트](https://www.apexcreators.co.in/)와 [서비스 약관](https://www.apexcreators.co.in/terms): 개발자 소재지와 준거법(인도).',
          '[GitHub의 Apex Creators](https://github.com/weareapexcreators): 개발자 계정의 공개 저장소.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[ToolNeuron 리뷰](/ko/power-local-llm/toolneuron-review) — 공개 GitHub 저장소가 있는, 비슷하게 폭넓은 무료 오픈소스 안드로이드 대안.',
          '[Layla 리뷰](/ko/power-local-llm/layla-review) — 선택적 클라우드 모드가 있는 유료 크로스플랫폼 온디바이스 동반 앱.',
          '[RikkaHub 리뷰](/ko/power-local-llm/rikkahub-review) — 또 다른 무료 오픈소스 안드로이드 로컬 AI 채팅 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android를 지원하는 무료 오픈소스 로컬 AI 앱입니다.',
          '[전체 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 플랫폼 전반의 로컬 LLM 도구를 더 광범위하게 정리한 디렉터리.',
        ],
      },
    },
  },
}
