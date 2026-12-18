// MemoryAI Review: Free Offline AI Chat for iPhone and Android
// Slug: memoryai-review
// Companion to: private-mind-review, pocketpal-ai-review, off-grid-ai-review, google-ai-edge-gallery-review,
// best-local-llm-apps-android-2026, best-local-llm-apps-iphone-2026
// Sources: App Store + Google Play listings, the developer's website / privacy policy and the public feedback
// repository, all checked 2026-10-19 and re-checked 2026-10-23 (both stores on 1.0.56; App Store on 1.0.60 since 2026-10-25, re-checked 2026-10-28) — no hands-on testing. The developer wrote to PromptQuorum on 2026-10-18 asking
// for inclusion; every fact below was re-checked against those primary sources, not taken from the message.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-en.webp',
    title: 'MemoryAI Review: Free Offline AI Chat for iPhone and Android',
    seoTitle: 'MemoryAI Review: Free Offline AI Chat App for Phones',
    intro:
      'MemoryAI is an offline chat app for iPhone and Android from Alessandro Facchini (trading as Facchinits), an independent developer in Italy. It runs open-weight language models on the phone through two engines, llama.cpp and Google\'s LiteRT, and was first released on the App Store on 30 March 2026. This review reflects its store listings, website, user manual and privacy policy as checked on 18 December 2026.',
    metaDescription:
      'MemoryAI review: free, closed-source offline AI chat for iPhone and Android with editable Agent Memory, document Q&A and optional web search. Privacy.',
    twitterDescription:
      'MemoryAI review: a free, closed-source offline AI chat app for iPhone and Android with document Q&A, editable on-device memory, hands-free voice and parental controls. What the listings and privacy policy say.',
    audience:
      'iPhone and Android users who want a free chat app that runs language models on the device, and who need to know what stays offline, what it sends out, and what the sources do not confirm.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'MemoryAI review',
    targetKeywords: [
      'memoryai app review',
      'memoryai offline private ai',
      'offline ai chat app iphone android',
      'on-device ai agent memory',
      'offline ai chat app for kids',
      'gguf import mobile app',
      'memoryai vs private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI is a free, account-less offline chat app for iPhone and Android with an editable on-device memory and a PIN-locked Kid Mode.** After a model download it chats without internet; usage statistics and crash reports without chat content still leave the phone.',
    quickAnswerTop: {
      en: {
        question: 'Is MemoryAI really offline and free?',
        answer:
          'Per its listings and manual, yes for the core: after a one-time model download, chat and document questions work offline on the phone, with no ads or in-app purchases. Android dictation may work online, web search is optional, and usage statistics and crash reports without chat content are sent out.',
        bullets: [
          'Free on [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) and the [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'Chat with GGUF and LiteRT models such as Gemma, Qwen, Llama, Phi and DeepSeek.',
          'Optional Agent Memory that you can view, edit and delete, plus document and image questions.',
          'Parental controls with a PIN, a content filter and a locked model.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is MemoryAI?', anchor: 'what-is-memoryai' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Kid Mode', anchor: 'kid-mode' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI is a closed-source iPhone and Android app that keeps an editable Agent Memory on the device and adds document questions, hands-free voice and parental controls.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, download a model once, and then chat, talk or ask about your own PDFs without an account; the optional memory it keeps about you lives on the phone, where you can read and delete it.',
          },
        ],
        items: [
          'Developer: Alessandro Facchini, a single developer publishing as Facchinits, with no company behind it beyond that and no public source code.',
          'Maintenance: Google Play shows version 1.0.89, updated on 16 December 2026, and the App Store shows version 1.0.66, released on 10 November 2026, so no stale-project warning applies.',
          'Reach: Google Play shows 5K+ downloads and the US App Store one rating, so the app has little public track record.',
          'Platforms: iPhone (iOS 16.4 or later) and Android 9 or later; the App Store also lists Macs with Apple M1 or later, marked "not verified for macOS". The Android app lists some features that the iPhone listing does not.',
          'Languages: the app is available in English, Italian, German, French, Spanish and Portuguese.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the App Store and Google Play listings, the developer\'s website, user manual and privacy policy, and the public feedback repository, checked on 18 December 2026. PromptQuorum has not installed, tested or benchmarked the app.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'What Is MemoryAI?',
        content: [
          '**MemoryAI is a mobile chat app that runs open-weight language models on the phone instead of calling a cloud AI service.** No model ships inside the app: it picks a first one to suit the phone\'s memory, and you can switch to another or import a compatible GGUF file from Hugging Face. The first run needs a network connection. Two inference engines are offered, llama.cpp for GGUF models and Google\'s LiteRT (MediaPipe) for models in LiteRT format. The developer says LiteRT is not limited to Gemma: it also runs Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B and Phi-4 Mini.',
          'The App Store listing is titled "MemoryAI: Offline Private AI" in the US, Japanese and Korean storefronts, "MemoryAI: Private Offline-KI" in Germany and "MemoryAI: Chat IA Offline" in Brazil and Spain; the Google Play package is com.ts.memoryai. Its "Agent Memory" is a feature of this app, not a separate product.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**MemoryAI is installed from the two mobile stores; no desktop build, source code or sideloaded file is offered.** Both store links below are the ones the developer\'s site and listings use.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'iPhone',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 or later, 200.4 MB)',
          },
          {
            'Platform': 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'Platform': 'User manual',
            'Where to get it': '[MemoryAI manual](https://alessandrofacchini.github.io/memoryai/guide/) (describes the Android app, version 1.0.85, with notes on where the iPhone differs)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (English and Italian; last updated 4 December 2026)',
          },
          {
            'Platform': 'Bug reports',
            'Where to get it': '[GitHub issues](https://github.com/alessandrofacchini/memoryai-feedback/issues) (feedback only, no source code)',
          },
        ],
        note: 'Versions listed: 1.0.89 on Android (Google Play, updated 16 December 2026) and 1.0.66 on iOS (App Store, released 10 November 2026). The developer\'s website and manual give Android 9 or later as the minimum.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**Setup follows the order described in the store listings; PromptQuorum has not run these steps.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Download MemoryAI from the App Store or Google Play; the listings say no account is required and the phone should have 4 GB of RAM or more.',
          },
          {
            title: 'Download a model on Wi-Fi',
            whyItMatters: 'The manual says the app picks one by the phone\'s memory: Gemma 4 E2B (2.58 GB) on Android phones reporting more than 8.5 GB of RAM and on iPhones with 6 GB or more; Qwen 2.5 1.5B (1.6 GB) on Android phones between 4.5 and 8.5 GB; Qwen3 0.6B (397 MB) on smaller Android phones; and Qwen3.5 0.8B (765 MB) on other iPhones. On Wi-Fi the download starts by itself and resumes after an interruption. The store listings put models at 0.3 to 4 GB; the manual says up to about 6 GB.',
          },
          {
            title: 'Chat or talk',
            whyItMatters: 'Type, dictate, or switch on the continuous voice mode. The manual says that on Android, dictation uses Android\'s speech recognition, which may work online, and Voice Mode needs a phone sold with at least 6 GB of RAM; on iPhone, dictation is recognized on the phone.',
          },
          {
            title: 'Add documents or images',
            whyItMatters: 'Attach one PDF or text file to a message, add files to the document store for repeated questions (this needs an embedding model), or pick photos with a model that has the Vision label.',
          },
          {
            title: 'Optionally turn on Agent Memory',
            whyItMatters: 'It is off by default and needs an embedding model; once on, you can open, edit or delete what it has stored.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the store descriptions, the developer\'s manual or the privacy policy.**',
        ],
        items: [
          '**Two engines and custom models.** Choose llama.cpp or Google\'s MediaPipe/LiteRT per model, import any compatible GGUF file from Hugging Face, save a Hugging Face token for gated models, pause and resume downloads, and adjust temperature, top-k, top-p and maximum tokens per model.',
          '**Agent Memory.** Optional; the AI stores what you tell it in your own words on the device, and you can view, edit or delete each memory. The 1.0.52 notes say requests such as "write an email" are no longer saved as memories.',
          '**Documents and images.** Questions about PDF, TXT and Markdown files, image analysis with vision models (several images at once) and text recognition on photos through Google ML Kit. The manual says an attached file is read up to the first 120,000 characters, and scanned or password-protected PDFs cannot be read.',
          '**Voice.** Voice input, read-aloud and a continuous hands-free mode. Per the manual, Android dictation uses Android\'s speech recognition and may work online; iPhone dictation is recognized on the phone.',
          '**Everyday tools.** Chat search, 20 persona templates, a speed benchmark in tokens per second, a context-window display, a screen showing whether the loaded model runs on the GPU or CPU, and backup to Google Drive on Android or iCloud on iPhone.',
          '**Web search (optional, off by default).** Listed for Android: turn it on in Settings and tap the globe in a chat, and the app searches and answers with sources. The privacy policy says the words of your message go to You.com, or to Wikipedia when it does not answer.',
          '**Tools and actions.** The Android listing names a calculator and a clock on Qwen3.5 models. The Google Play notes for the current version add calendar events and alarms that you confirm with a tap (llama.cpp engine, a model with the Tools label).',
          '**A bigger model on your computer (Android).** The app can use models served by Ollama or LM Studio on a PC or Mac in your own network; the manual says the iPhone app does not have this.',
        ],
        note: 'The two store descriptions differ: the Google Play text lists web search, tools and the computer connection, which the App Store text does not. The installed build is the final authority.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'Kid Mode',
        content: [
          '**The app offers a PIN-protected mode for children that its store descriptions present as a headline feature.** The points below come from those descriptions, the developer\'s website and manual, and the privacy policy; PromptQuorum has not tested how well the mode holds up.',
        ],
        items: [
          '**Parent PIN.** A parent sets a four-digit PIN. The manual warns that the app cannot show or reset a forgotten PIN, and that five wrong tries mean a one-minute wait.',
          '**Locked model.** The active model is fixed, and per the manual the Models and Settings tabs open only with the PIN.',
          '**Content filter.** A question with unsafe words gets a fixed reply that sends the child to a parent or teacher, and a safety prompt guides age-appropriate replies.',
          '**Import warnings.** The app warns before an unverified imported model can run in this mode.',
          '**Parental unlock.** Settings and documents can be opened temporarily from the chat screen without ending the mode.',
          '**No notifications.** The privacy policy says notifications are off while Kid Mode is active, and that turning the mode off restores the parent\'s choice. It also says usage statistics and crash reports may still be collected in this mode.',
          '**Reduced feature set.** Per the manual and website, files, photos, the microphone and web search are not offered, Agent Memory is switched off and only learning and utility assistants are listed.',
          '**Limits.** The developer says the mode reduces unsafe content but does not eliminate it, and chats already on the phone stay in the list. Google Play rates the app Teen and the App Store 13+.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**Chats, documents and memories are stored on the device by default, and the developer says it has no servers that receive your content.** The Google Play Data safety section declares no data shared with third parties, with possible collection of app activity, app info and performance, and device or other IDs, encrypted in transit. The App Store privacy label lists search history, device ID and product interaction for analytics, and device ID, crash and performance data for app functionality, all marked not linked to you.',
          'The [privacy policy](https://alessandrofacchini.github.io/memoryai-privacy/), updated on 4 December 2026, lists what uses the network: usage statistics to TelemetryDeck (tied to a random app identifier, sent as a hash), crash reports to Sentry, model downloads from Hugging Face or, for the first model on Android, Google Play, technical usage data that Google ML Kit sends to Google, and update checks. Only if you turn them on: web search, a backup to Google Drive or iCloud, a model on your own computer (the chat and its files go to that computer) and notifications. Notifications use Firebase Cloud Messaging from version 1.0.70; earlier versions, including iPhone version 1.0.66, use OneSignal, which also receives that random identifier and the name of the last loaded model. Google Analytics for Firebase ran only on Android versions before 1.0.55, with consent. The policy also says the app does not encrypt local data by default and relies on the device’s own protection, such as device encryption and the screen lock.',
          'The store descriptions say "no in-app purchases", and the developer confirmed to PromptQuorum that the app has none. The App Store text also says "no tracking"; that does not mean nothing leaves the phone, since the statistics and crash reports above still apply.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The app is closed source, so none of these claims can be checked in code, and PromptQuorum has not audited network traffic. Anyone handling confidential data, or configuring parental controls for a child, should verify behavior on their own device.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Alessandro Facchini, the developer of MemoryAI, checked the draft of this review on 19 October 2026 and sent the note below, which describes the app at that time. It is presented as the developer\'s own words, not as PromptQuorum\'s independent editorial assessment. The corrections in the same message on purchases, data flows, engines and the Android version were applied to this review:',
          '"I built MemoryAI for people who want an AI assistant without handing their words to a server. Once a model is downloaded, it answers with no internet connection, and the conversation stays on the phone.',
          'Two ideas shape it. The first is a memory you can see: the app can remember what you tell it, in your own words, and you can open that memory, correct it or delete it at any time. The second is family use: Kid Mode locks the model and the settings behind a parent PIN and keeps replies age-appropriate.',
          'It is free, with no account and no ads, and it speaks six languages. I build it in Italy with a small team, and two testers try new builds on real Android phones and iPhones. Next on the list: tools the model can use on the phone, now in testing, and on iPhone the faster first answer that Android users already have."',
        ],
        note: '— Alessandro Facchini, developer',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want a phone assistant that remembers them without a cloud account.** The Agent Memory is stored locally and editable.',
          '**Parents who want a child-facing offline chat.** Parental controls are included, with the caveat that their strength is unverified.',
          '**People who want to question their own PDFs and photos privately.** Document and image questions are included.',
          '**Users who like to bring their own models.** GGUF import and two engines suit anyone who already has a favorite model.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on performance.** PromptQuorum did not run the app, so speed, battery use, answer quality and the real strength of the parental controls are not assessed.',
          '**Source code and license.** The app is closed source; the feedback repository holds only a README and an issue tracker.',
          '**Analytics and traffic.** The app is closed source and PromptQuorum has not audited its network traffic, so the data flows above are the account of the developer and the policy.',
          '**Android requirements.** The developer\'s website and manual give Android 9 or later; the iOS minimum is 16.4. PromptQuorum has not checked either on a device.',
          '**Track record.** The app has been out for under nine months, with 5K+ Google Play downloads and one US App Store rating; the sources give no support commitment.',
          '**Not for users who need very large models on the phone.** The models that run on the device are small; heavier work needs a computer, which the Android app can connect to over your network.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Private Mind](/power-local-llm/private-mind-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat with on-device document Q&A and benchmarks',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source on-device chat client with its own model library',
          },
          {
            'App': '[Off Grid](/power-local-llm/off-grid-ai-review)',
            'Platforms': 'iOS, Android, Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT / AGPL-3.0',
            'Key difference': 'Open-source offline AI suite on phones and desktops',
          },
          {
            'App': '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)',
            'Platforms': 'iOS, Android, Mac',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source on-device app from Google\'s AI Edge team',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing. Of these four, MemoryAI is the only closed-source app.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Who makes MemoryAI?',
            a: 'Alessandro Facchini, who publishes under the name Facchinits; the privacy policy names Facchinits as the data controller.',
          },
          {
            q: 'Can I edit what the AI remembers?',
            a: 'Yes. Agent Memory is optional, stored on the device in your own words, and each entry can be viewed, edited or deleted. It needs an embedding model to work.',
          },
          {
            q: 'Can I use my own models?',
            a: 'Yes. You can import compatible GGUF files from Hugging Face and run them on the llama.cpp engine; the LiteRT engine runs Gemma and, per the developer, also Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B and Phi-4 Mini in LiteRT format.',
          },
          {
            q: 'Does it work on a Mac?',
            a: 'The App Store lists Macs with macOS 13.3 or later and Apple M1 or later but marks the app "Designed for iPhone. Not verified for macOS", and there is no separate desktop build.',
          },
          {
            q: 'Where do I report a problem?',
            a: 'In the developer\'s public [feedback repository](https://github.com/alessandrofacchini/memoryai-feedback/issues) on GitHub, or by the support email on the Google Play listing.',
          },
          {
            q: 'Does anything leave my phone?',
            a: 'Yes. Usage statistics and crash reports without chat content are sent, plus model downloads and update checks. Web search, backup, a model on your computer and notifications send more only after you turn them on.',
          },
          {
            q: 'Which model does MemoryAI pick for my phone?',
            a: 'Per the developer\'s [model page](https://alessandrofacchini.github.io/memoryai/models/), Gemma 4 E2B on Android phones reporting more than 8.5 GB of RAM and iPhones with 6 GB or more, Qwen 2.5 1.5B or Qwen3 0.6B on smaller Android phones, and Qwen3.5 0.8B on other iPhones.',
          },
          {
            q: 'Does voice input work offline?',
            a: 'On iPhone the manual says dictation is recognized on the phone. On Android it uses the system speech recognition, which may work online.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'MemoryAI is a free offline mobile chat app that keeps an editable memory of the user on the device and offers parental controls, alongside document and image questions, hands-free voice and, on Android, optional web search and a connection to a model on your own computer. It is actively updated, with a Google Play release two days before this check. Against that, it is closed source, young, small in reach, limited to small models on the phone itself, and its privacy claims cannot be checked in code. It suits readers who want these features and accept a young, closed app; readers who want auditable code can compare [Private Mind](/power-local-llm/private-mind-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MemoryAI on the App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — price, version history, requirements, privacy label and description, checked 18 December 2026.',
          '[MemoryAI on Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — description, release notes, download count, Data safety section and last-updated date, checked 18 December 2026.',
          '[MemoryAI website](https://alessandrofacchini.github.io/memoryai/) — the developer\'s product page on offline use, Kid Mode and features, checked 18 December 2026.',
          '[MemoryAI privacy policy](https://alessandrofacchini.github.io/memoryai-privacy/) — data handling, network use, permissions and third-party services, policy last updated 4 December 2026.',
          '[MemoryAI user manual](https://alessandrofacchini.github.io/memoryai/guide/) and [model page](https://alessandrofacchini.github.io/memoryai/models/) — the developer\'s description of setup, voice, Kid Mode and model selection, checked 18 December 2026.',
          '[memoryai-feedback on GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — the developer\'s public issue tracker.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app for iPhone and Android.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[Off Grid Review](/power-local-llm/off-grid-ai-review) — an open-source offline AI suite for phones and desktops.',
          '[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google\'s open-source on-device AI app.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — the broader Android roundup.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'MemoryAI Review: Free Offline AI Chat for iPhone and Android',
      description:
        'MemoryAI review: a free, closed-source offline AI chat app for iPhone and Android with editable Agent Memory, document Q&A, voice, optional web search and parental controls. Privacy, limits and what the sources do not confirm.',
      url: 'https://www.promptquorum.com/power-local-llm/memoryai-review',
      inLanguage: 'en',
      datePublished: '2026-10-19',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'iPhone and Android users evaluating a free offline AI chat app' },
      about: [
        { '@type': 'Thing', name: 'MemoryAI' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Local LLM' },
        { '@type': 'Thing', name: 'llama.cpp' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/memoryai-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'MemoryAI Review', item: 'https://www.promptquorum.com/power-local-llm/memoryai-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-de.webp',
    title: 'MemoryAI-Rezension: Kostenlose Offline-KI-Chat-App für iPhone und Android',
    seoTitle: 'MemoryAI-Rezension: Kostenlose Offline-KI-Chat-App',
    intro:
      'MemoryAI ist eine Offline-Chat-App für iPhone und Android von Alessandro Facchini (Handelsname Facchinits), einem unabhängigen Entwickler in Italien. Sie führt Open-Weight-Sprachmodelle über zwei Engines auf dem Telefon aus, llama.cpp und Googles LiteRT, und wurde am 30. März 2026 erstmals im App Store veröffentlicht. Diese Rezension gibt die Store-Einträge, die Website, das Benutzerhandbuch und die Datenschutzerklärung wieder, wie am 18. Dezember 2026 geprüft.',
    metaDescription:
      'MemoryAI-Rezension: kostenlose Offline-KI-Chat-App für iPhone und Android ohne offenen Code, mit Agent Memory, Dokumenten-Q&A und Websuche. Datenschutz.',
    twitterDescription:
      'MemoryAI-Rezension: kostenlose, nicht quelloffene Offline-KI-Chat-App für iPhone und Android mit Dokumenten-Q&A, editierbarem Gerätegedächtnis, freihändiger Sprache und Kindersicherung. Was die Quellen sagen.',
    audience:
      'iPhone- und Android-Nutzer, die eine kostenlose Chat-App wünschen, die Sprachmodelle auf dem Gerät ausführt, und die wissen müssen, was offline bleibt, was nach außen gesendet wird und was die Quellen nicht bestätigen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'MemoryAI Rezension',
    targetKeywords: [
      'memoryai app test',
      'memoryai offline private ki',
      'offline ki chat app iphone android',
      'agent memory ki auf dem gerät',
      'offline ki chat app für kinder',
      'gguf import mobile app',
      'memoryai vs private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI ist eine kostenlose Offline-Chat-App ohne Konto für iPhone und Android mit editierbarem Gedächtnis auf dem Gerät und PIN-geschütztem Kindermodus.** Nach dem Modell-Download chattet sie ohne Internet; Nutzungsstatistiken und Absturzberichte ohne Chat-Inhalte verlassen das Telefon dennoch.',
    quickAnswerTop: {
      de: {
        question: 'Läuft MemoryAI wirklich offline und kostenlos?',
        answer:
          'Laut Einträgen und Handbuch ja, für den Kern: Nach einem einmaligen Modell-Download funktionieren Chat und Dokumentenfragen offline auf dem Telefon, ohne Werbung und In-App-Käufe. Das Diktieren unter Android kann online arbeiten, die Websuche ist optional, und Nutzungsstatistiken und Absturzberichte ohne Chat-Inhalte werden gesendet.',
        bullets: [
          'Kostenlos bei [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) und im [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'Chat mit GGUF- und LiteRT-Modellen wie Gemma, Qwen, Llama, Phi und DeepSeek.',
          'Optionaler Agent Memory, den Sie ansehen, bearbeiten und löschen können, dazu Fragen zu Dokumenten und Bildern.',
          'Kindersicherung mit PIN, Inhaltsfilter und gesperrtem Modell.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist MemoryAI?', anchor: 'what-is-memoryai' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Kindermodus', anchor: 'kid-mode' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI ist eine nicht quelloffene iPhone- und Android-App, die einen editierbaren Agent Memory auf dem Gerät führt und Dokumentenfragen, freihändige Sprache und eine Kindersicherung bietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Modell herunter und chatten, sprechen oder fragen dann ohne Konto zu Ihren eigenen PDFs; das optionale Gedächtnis, das sie über Sie führt, liegt auf dem Telefon, wo Sie es lesen und löschen können.',
          },
        ],
        items: [
          'Entwickler: Alessandro Facchini, ein einzelner Entwickler, der unter dem Namen Facchinits veröffentlicht, ohne dahinterstehendes Unternehmen und ohne öffentlichen Quellcode.',
          'Pflege: Google Play zeigt Version 1.0.89, aktualisiert am 16. Dezember 2026, der App Store Version 1.0.66 vom 10. November 2026; eine Warnung vor einem veralteten Projekt entfällt daher.',
          'Reichweite: Google Play zeigt 5K+ Downloads und der US-App-Store eine Bewertung; die App hat also wenig öffentliche Erfolgsbilanz.',
          'Plattformen: iPhone (iOS 16.4 oder neuer) und Android 9 oder neuer; der App Store führt außerdem Macs mit Apple M1 oder neuer auf, markiert mit „nicht für macOS verifiziert“. Der Android-Eintrag nennt einige Funktionen, die der iPhone-Eintrag nicht nennt.',
          'Sprachen: Die App ist auf Englisch, Italienisch, Deutsch, Französisch, Spanisch und Portugiesisch verfügbar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Einträge im App Store und bei Google Play, die Website, das Benutzerhandbuch und die Datenschutzerklärung des Entwicklers sowie das öffentliche Feedback-Repository, geprüft am 18. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet oder einem Benchmark unterzogen.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'Was ist MemoryAI?',
        content: [
          '**MemoryAI ist eine mobile Chat-App, die Open-Weight-Sprachmodelle auf dem Telefon ausführt, statt einen Cloud-KI-Dienst aufzurufen.** In der App steckt kein Modell: Sie wählt ein erstes passend zum Arbeitsspeicher des Telefons, und Sie können wechseln oder eine kompatible GGUF-Datei von Hugging Face importieren. Der erste Start braucht eine Netzwerkverbindung. Angeboten werden zwei Inferenz-Engines, llama.cpp für GGUF-Modelle und Googles LiteRT (MediaPipe) für Modelle im LiteRT-Format. Laut Entwickler ist LiteRT nicht auf Gemma beschränkt: Es führt auch Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B und Phi-4 Mini aus.',
          'Der App-Store-Eintrag heißt in den Stores für die USA, Japan und Korea „MemoryAI: Offline Private AI“, in Deutschland „MemoryAI: Private Offline-KI“ und in Brasilien und Spanien „MemoryAI: Chat IA Offline“; das Google-Play-Paket lautet com.ts.memoryai. Der „Agent Memory“ (Agentengedächtnis) ist eine Funktion dieser App, kein eigenes Produkt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**MemoryAI wird über die beiden mobilen Stores installiert; weder ein Desktop-Build noch Quellcode noch eine Sideload-Datei werden angeboten.** Die beiden Store-Links unten sind die, die die Website und die Einträge des Entwicklers verwenden.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'iPhone',
            'Bezugsquelle': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 oder neuer, 200,4 MB)',
          },
          {
            'Plattform': 'Android',
            'Bezugsquelle': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'Plattform': 'Benutzerhandbuch',
            'Bezugsquelle': '[MemoryAI-Handbuch](https://alessandrofacchini.github.io/memoryai/guide/) (beschreibt die Android-App, Version 1.0.85, mit Hinweisen zu Abweichungen auf dem iPhone)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (Englisch und Italienisch; Stand 4. Dezember 2026)',
          },
          {
            'Plattform': 'Fehlermeldungen',
            'Bezugsquelle': '[GitHub Issues](https://github.com/alessandrofacchini/memoryai-feedback/issues) (nur Feedback, kein Quellcode)',
          },
        ],
        note: 'Gelistete Versionen: 1.0.89 unter Android (Google Play, aktualisiert am 16. Dezember 2026) und 1.0.66 unter iOS (App Store, veröffentlicht am 10. November 2026). Website und Handbuch des Entwicklers nennen Android 9 oder neuer als Minimum.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Einrichtung folgt der Reihenfolge, die die Store-Einträge beschreiben; PromptQuorum hat diese Schritte nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Laden Sie MemoryAI aus dem App Store oder von Google Play herunter; laut Einträgen ist kein Konto nötig, und das Telefon sollte 4 GB RAM oder mehr haben.',
          },
          {
            title: 'Modell per WLAN herunterladen',
            whyItMatters: 'Laut Handbuch wählt die App nach dem Arbeitsspeicher: Gemma 4 E2B (2,58 GB) auf Android-Telefonen, die mehr als 8,5 GB RAM melden, und auf iPhones mit 6 GB oder mehr; Qwen 2.5 1.5B (1,6 GB) auf Android-Telefonen zwischen 4,5 und 8,5 GB; Qwen3 0.6B (397 MB) auf kleineren Android-Telefonen; Qwen3.5 0.8B (765 MB) auf den übrigen iPhones. Im WLAN startet der Download von selbst und setzt nach einer Unterbrechung fort. Die Store-Einträge nennen 0,3 bis 4 GB je Modell, das Handbuch bis etwa 6 GB.',
          },
          {
            title: 'Chatten oder sprechen',
            whyItMatters: 'Tippen Sie, diktieren Sie oder schalten Sie den kontinuierlichen Sprachmodus ein. Laut Handbuch nutzt das Diktieren unter Android die Spracherkennung von Android, die online arbeiten kann, und der Sprachmodus braucht dort ein Telefon, das mit mindestens 6 GB RAM verkauft wurde; auf dem iPhone wird das Diktat auf dem Telefon erkannt.',
          },
          {
            title: 'Dokumente oder Bilder hinzufügen',
            whyItMatters: 'Hängen Sie eine PDF- oder Textdatei an eine Nachricht an, legen Sie Dateien für wiederholte Fragen im Dokumentenspeicher ab (dafür ist ein Embedding-Modell nötig) oder wählen Sie Fotos mit einem Modell mit der Kennzeichnung Vision.',
          },
          {
            title: 'Optional Agent Memory einschalten',
            whyItMatters: 'Er ist standardmäßig aus und braucht ein Embedding-Modell; ist er an, können Sie ansehen, bearbeiten oder löschen, was er gespeichert hat.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus den Store-Beschreibungen, dem Handbuch des Entwicklers oder der Datenschutzerklärung.**',
        ],
        items: [
          '**Zwei Engines und eigene Modelle.** Wählen Sie je Modell llama.cpp oder Googles MediaPipe/LiteRT, importieren Sie eine beliebige kompatible GGUF-Datei von Hugging Face, speichern Sie ein Hugging-Face-Token für geschützte Modelle, pausieren und setzen Sie Downloads fort und passen Sie Temperatur, Top-k, Top-p und maximale Tokenzahl je Modell an.',
          '**Agent Memory.** Optional; die KI speichert, was Sie ihr in Ihren eigenen Worten sagen, auf dem Gerät, und Sie können jede Erinnerung ansehen, bearbeiten oder löschen. Die Hinweise zu 1.0.52 besagen, dass Anfragen wie „schreibe eine E-Mail“ nicht mehr als Erinnerungen gespeichert werden.',
          '**Dokumente und Bilder.** Fragen zu PDF-, TXT- und Markdown-Dateien, Bildanalyse mit Vision-Modellen (mehrere Bilder gleichzeitig) und Texterkennung auf Fotos über Google ML Kit. Laut Handbuch wird eine angehängte Datei bis zu den ersten 120.000 Zeichen gelesen; gescannte oder passwortgeschützte PDFs lassen sich nicht lesen.',
          '**Sprache.** Spracheingabe, Vorlesen und ein kontinuierlicher freihändiger Modus. Laut Handbuch nutzt das Diktieren unter Android die Android-Spracherkennung und kann online arbeiten; auf dem iPhone wird das Diktat auf dem Telefon erkannt.',
          '**Alltagswerkzeuge.** Chat-Suche, 20 Persona-Vorlagen, ein Geschwindigkeits-Benchmark in Token pro Sekunde, eine Anzeige des Kontextfensters, eine Ansicht, ob das geladene Modell auf GPU oder CPU läuft, und Backup bei Google Drive unter Android oder iCloud auf dem iPhone.',
          '**Websuche (optional, standardmäßig aus).** Für Android aufgeführt: in den Einstellungen einschalten und im Chat auf den Globus tippen, dann sucht die App und antwortet mit Quellen. Laut Datenschutzerklärung gehen die Wörter Ihrer Nachricht an You.com oder, wenn dieser Dienst nicht antwortet, an Wikipedia.',
          '**Werkzeuge und Aktionen.** Der Android-Eintrag nennt einen Taschenrechner und eine Uhr bei Qwen3.5-Modellen. Die Google-Play-Hinweise zur aktuellen Version ergänzen Kalendereinträge und Wecker, die Sie per Tippen bestätigen (llama.cpp-Engine, ein Modell mit der Kennzeichnung Tools).',
          '**Ein größeres Modell auf Ihrem Computer (Android).** Die App kann Modelle nutzen, die Ollama oder LM Studio auf einem PC oder Mac im eigenen Netzwerk bereitstellen; laut Handbuch hat die iPhone-App dies nicht.',
        ],
        note: 'Die beiden Store-Beschreibungen unterscheiden sich: Der Google-Play-Text nennt Websuche, Werkzeuge und die Computerverbindung, der App-Store-Text nicht. Maßgeblich ist die installierte Version.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'Kindermodus',
        content: [
          '**Die App bietet einen PIN-geschützten Modus für Kinder, den ihre Store-Beschreibungen als zentrale Funktion darstellen.** Die folgenden Punkte stammen aus diesen Beschreibungen, der Website und dem Handbuch des Entwicklers sowie der Datenschutzerklärung; PromptQuorum hat nicht getestet, wie gut der Modus standhält.',
        ],
        items: [
          '**Eltern-PIN.** Ein Elternteil legt eine vierstellige PIN fest. Das Handbuch warnt, dass die App eine vergessene PIN weder anzeigen noch zurücksetzen kann und dass nach fünf falschen Versuchen eine Minute gewartet werden muss.',
          '**Gesperrtes Modell.** Das aktive Modell ist fest vorgegeben, und laut Handbuch öffnen sich die Reiter Modelle und Einstellungen nur mit der PIN.',
          '**Inhaltsfilter.** Eine Frage mit unsicheren Wörtern erhält eine feste Antwort, die das Kind an Eltern oder Lehrkräfte verweist, und ein Sicherheitsprompt steuert altersgerechte Antworten.',
          '**Importwarnungen.** Die App warnt, bevor ein nicht verifiziertes importiertes Modell in diesem Modus laufen kann.',
          '**Eltern-Entsperrung.** Einstellungen und Dokumente lassen sich vom Chatbildschirm aus vorübergehend öffnen, ohne den Modus zu beenden.',
          '**Keine Benachrichtigungen.** Laut Datenschutzerklärung sind Benachrichtigungen bei aktivem Kindermodus ausgeschaltet; beim Beenden des Modus gilt wieder die Wahl der Eltern. Nutzungsstatistiken und Absturzberichte können laut Erklärung auch in diesem Modus erfasst werden.',
          '**Eingeschränkter Funktionsumfang.** Laut Handbuch und Website werden Dateien, Fotos, Mikrofon und Websuche nicht angeboten, Agent Memory ist ausgeschaltet und nur Lern- und Hilfsassistenten werden angezeigt.',
          '**Grenzen.** Laut Entwickler verringert der Modus unsichere Inhalte, schließt sie aber nicht aus, und vorhandene Chats bleiben in der Liste. Google Play stuft die App als „Teen“ ein, der App Store ab 13 Jahren.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Chats, Dokumente und Erinnerungen werden standardmäßig auf dem Gerät gespeichert, und laut Entwickler gibt es keine Server, die Ihre Inhalte empfangen.** Der Abschnitt „Datensicherheit“ bei Google Play erklärt, dass keine Daten an Dritte weitergegeben werden, mit möglicher Erhebung von App-Aktivitäten, App-Informationen und Leistungsdaten sowie Geräte- oder anderen Kennungen, verschlüsselt übertragen. Das Datenschutzlabel im App Store führt Suchverlauf, Geräte-ID und Produktinteraktion für Analysen sowie Geräte-ID, Absturz- und Leistungsdaten für die App-Funktionalität auf, jeweils als nicht mit Ihnen verknüpft markiert.',
          'Die [Datenschutzerklärung](https://alessandrofacchini.github.io/memoryai-privacy/), aktualisiert am 4. Dezember 2026, nennt, was das Netzwerk nutzt: Nutzungsstatistiken an TelemetryDeck (an eine zufällige App-Kennung gebunden, als Hash gesendet), Absturzberichte an Sentry, Modell-Downloads von Hugging Face oder beim ersten Android-Modell über Google Play, technische Nutzungsdaten, die Google ML Kit an Google sendet, und Update-Prüfungen. Nur nach dem Einschalten: Websuche, Backup in Google Drive oder iCloud, ein Modell auf dem eigenen Computer (Chat und Dateien gehen an diesen Computer) und Benachrichtigungen. Benachrichtigungen laufen ab Version 1.0.70 über Firebase Cloud Messaging; frühere Versionen, auch die iPhone-Version 1.0.66, nutzen OneSignal, das zusätzlich die zufällige Kennung und den Namen des zuletzt geladenen Modells erhält. Google Analytics for Firebase lief nur unter Android-Versionen vor 1.0.55 und mit Einwilligung. Laut Erklärung verschlüsselt die App lokale Daten standardmäßig nicht selbst und verlässt sich auf den Schutz des Geräts, etwa Geräteverschlüsselung und Bildschirmsperre.',
          'Die Store-Beschreibungen sagen „keine In-App-Käufe“, und der Entwickler hat PromptQuorum bestätigt, dass die App keine hat. Der App-Store-Text sagt zudem „kein Tracking“; das heißt nicht, dass nichts das Telefon verlässt, denn die genannten Statistiken und Absturzberichte gelten weiterhin.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die App ist nicht quelloffen, daher lässt sich keine dieser Angaben im Code prüfen, und PromptQuorum hat den Netzwerkverkehr nicht geprüft. Wer vertrauliche Daten verarbeitet oder die Kindersicherung für ein Kind einrichtet, sollte das Verhalten auf dem eigenen Gerät überprüfen.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Alessandro Facchini, der Entwickler von MemoryAI, hat den Entwurf dieser Rezension am 19. Oktober 2026 geprüft und die folgende Notiz geschickt, die den damaligen Stand der App beschreibt. Sie wird als eigene Worte des Entwicklers wiedergegeben, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum. Die Korrekturen aus derselben Nachricht zu Käufen, Datenflüssen, Engines und Android-Version wurden in diese Rezension eingearbeitet:',
          '„Ich habe MemoryAI für Menschen gebaut, die einen KI-Assistenten wollen, ohne ihre Worte einem Server zu überlassen. Sobald ein Modell heruntergeladen ist, antwortet es ohne Internetverbindung, und das Gespräch bleibt auf dem Telefon.',
          'Zwei Ideen prägen die App. Die erste ist ein Gedächtnis, das man sehen kann: Die App kann sich merken, was Sie ihr sagen, in Ihren eigenen Worten, und Sie können dieses Gedächtnis jederzeit öffnen, korrigieren oder löschen. Die zweite ist die Nutzung in der Familie: Der Kindermodus sperrt Modell und Einstellungen hinter einer Eltern-PIN und hält die Antworten altersgerecht.',
          'Sie ist kostenlos, ohne Konto und ohne Werbung, und sie spricht sechs Sprachen. Ich entwickle sie in Italien mit einem kleinen Team, und zwei Tester probieren neue Versionen auf echten Android-Telefonen und iPhones aus. Als Nächstes stehen Werkzeuge an, die das Modell auf dem Telefon nutzen kann (derzeit in der Testphase), und auf dem iPhone die schnellere erste Antwort, die Android-Nutzer bereits haben.“',
        ],
        note: '— Alessandro Facchini, Entwickler',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die einen Telefon-Assistenten wünschen, der sich ohne Cloud-Konto an sie erinnert.** Der Agent Memory wird lokal gespeichert und ist editierbar.',
          '**Eltern, die einen Offline-Chat für ihr Kind wünschen.** Eine Kindersicherung ist enthalten, wobei ihre Stärke nicht verifiziert ist.',
          '**Menschen, die ihre eigenen PDFs und Fotos privat befragen möchten.** Fragen zu Dokumenten und Bildern sind enthalten.',
          '**Nutzer, die gern eigene Modelle mitbringen.** GGUF-Import und zwei Engines passen zu allen, die bereits ein Lieblingsmodell haben.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praktische Leistung.** PromptQuorum hat die App nicht ausgeführt; Geschwindigkeit, Akkuverbrauch, Antwortqualität und die tatsächliche Stärke der Kindersicherung wurden daher nicht bewertet.',
          '**Quellcode und Lizenz.** Die App ist nicht quelloffen; das Feedback-Repository enthält nur eine README und einen Issue-Tracker.',
          '**Analyse und Datenverkehr.** Die App ist nicht quelloffen und PromptQuorum hat ihren Netzwerkverkehr nicht geprüft; die oben beschriebenen Datenflüsse stammen daher vom Entwickler und aus der Datenschutzerklärung.',
          '**Android-Anforderungen.** Website und Handbuch des Entwicklers nennen Android 9 oder neuer; unter iOS ist das Minimum 16.4. PromptQuorum hat beides nicht auf einem Gerät geprüft.',
          '**Erfolgsbilanz.** Die App ist seit weniger als neun Monaten erhältlich, mit 5K+ Downloads bei Google Play und einer Bewertung im US-App-Store; die Quellen enthalten keine Zusage zur Unterstützung.',
          '**Nicht für Nutzer, die sehr große Modelle auf dem Telefon brauchen.** Die auf dem Gerät laufenden Modelle sind klein; schwerere Aufgaben brauchen einen Computer, mit dem sich die Android-App im eigenen Netzwerk verbinden kann.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[Private Mind](/de/power-local-llm/private-mind-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Offline-Chat mit Dokumenten-Q&A auf dem Gerät und Benchmarks',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener On-Device-Chat-Client mit eigener Modellbibliothek',
          },
          {
            'App': '[Off Grid](/de/power-local-llm/off-grid-ai-review)',
            'Plattformen': 'iOS, Android, Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT / AGPL-3.0',
            'Wesentlicher Unterschied': 'Quelloffene Offline-KI-Suite für Telefone und Desktops',
          },
          {
            'App': '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)',
            'Plattformen': 'iOS, Android, Mac',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffene On-Device-App vom AI-Edge-Team von Google',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Von diesen vier ist MemoryAI die einzige App, die nicht quelloffen ist.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wer entwickelt MemoryAI?',
            a: 'Alessandro Facchini, der unter dem Namen Facchinits veröffentlicht; die Datenschutzerklärung nennt Facchinits als Verantwortlichen für die Datenverarbeitung.',
          },
          {
            q: 'Kann ich bearbeiten, woran sich die KI erinnert?',
            a: 'Ja. Der Agent Memory ist optional, wird in Ihren eigenen Worten auf dem Gerät gespeichert, und jeder Eintrag lässt sich ansehen, bearbeiten oder löschen. Er braucht dafür ein Embedding-Modell.',
          },
          {
            q: 'Kann ich eigene Modelle verwenden?',
            a: 'Ja. Sie können kompatible GGUF-Dateien von Hugging Face importieren und auf der llama.cpp-Engine ausführen; die LiteRT-Engine führt Gemma und laut Entwickler auch Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B und Phi-4 Mini im LiteRT-Format aus.',
          },
          {
            q: 'Funktioniert sie auf einem Mac?',
            a: 'Der App Store führt Macs mit macOS 13.3 oder neuer und Apple M1 oder neuer auf, markiert die App aber mit „Für iPhone entwickelt. Nicht für macOS verifiziert“, und es gibt keinen separaten Desktop-Build.',
          },
          {
            q: 'Wo melde ich ein Problem?',
            a: 'Im öffentlichen [Feedback-Repository](https://github.com/alessandrofacchini/memoryai-feedback/issues) des Entwicklers auf GitHub oder über die Support-E-Mail im Google-Play-Eintrag.',
          },
          {
            q: 'Verlässt etwas mein Telefon?',
            a: 'Ja. Nutzungsstatistiken und Absturzberichte ohne Chat-Inhalte werden gesendet, außerdem Modell-Downloads und Update-Prüfungen. Websuche, Backup, ein Modell auf dem eigenen Computer und Benachrichtigungen senden mehr erst, wenn Sie sie einschalten.',
          },
          {
            q: 'Welches Modell wählt MemoryAI für mein Telefon?',
            a: 'Laut der [Modellseite](https://alessandrofacchini.github.io/memoryai/models/) des Entwicklers Gemma 4 E2B auf Android-Telefonen mit mehr als 8,5 GB gemeldetem RAM und iPhones ab 6 GB, Qwen 2.5 1.5B oder Qwen3 0.6B auf kleineren Android-Telefonen und Qwen3.5 0.8B auf den übrigen iPhones.',
          },
          {
            q: 'Funktioniert die Spracheingabe offline?',
            a: 'Auf dem iPhone wird das Diktat laut Handbuch auf dem Telefon erkannt. Unter Android nutzt es die Spracherkennung des Systems, die online arbeiten kann.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'MemoryAI ist eine kostenlose mobile Offline-Chat-App, die ein editierbares Gedächtnis über den Nutzer auf dem Gerät führt und eine Kindersicherung bietet, dazu Fragen zu Dokumenten und Bildern, freihändige Sprache und unter Android optionale Websuche und eine Verbindung zu einem Modell auf dem eigenen Computer. Sie wird aktiv gepflegt, mit einer Google-Play-Veröffentlichung zwei Tage vor dieser Prüfung. Dagegen steht: Sie ist nicht quelloffen, jung, in der Reichweite klein, auf dem Telefon selbst auf kleine Modelle begrenzt, und ihre Datenschutzangaben lassen sich nicht im Code prüfen. Sie eignet sich für Leser, die diese Funktionen wollen und eine junge, geschlossene App akzeptieren; wer prüfbaren Code möchte, kann [Private Mind](/de/power-local-llm/private-mind-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MemoryAI im App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — Preis, Versionshistorie, Anforderungen, Datenschutzlabel und Beschreibung, geprüft am 18. Dezember 2026.',
          '[MemoryAI bei Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — Beschreibung, Versionshinweise, Download-Zahl, Abschnitt „Datensicherheit“ und Datum der letzten Aktualisierung, geprüft am 18. Dezember 2026.',
          '[MemoryAI-Website](https://alessandrofacchini.github.io/memoryai/) — die Produktseite des Entwicklers zu Offline-Nutzung, Kindermodus und Funktionen, geprüft am 18. Dezember 2026.',
          '[MemoryAI-Datenschutzerklärung](https://alessandrofacchini.github.io/memoryai-privacy/) — Datenverarbeitung, Netzwerknutzung, Berechtigungen und Drittanbieterdienste, zuletzt aktualisiert am 4. Dezember 2026.',
          '[MemoryAI-Benutzerhandbuch](https://alessandrofacchini.github.io/memoryai/guide/) und [Modellseite](https://alessandrofacchini.github.io/memoryai/models/) — die Angaben des Entwicklers zu Einrichtung, Sprache, Kindermodus und Modellwahl, geprüft am 18. Dezember 2026.',
          '[memoryai-feedback auf GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — der öffentliche Issue-Tracker des Entwicklers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose, MIT-lizenzierte Offline-Chat-App für iPhone und Android.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener On-Device-Chat-Client für iOS und Android.',
          '[Off-Grid-Rezension](/de/power-local-llm/off-grid-ai-review) — eine quelloffene Offline-KI-Suite für Telefone und Desktops.',
          '[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review) — Googles quelloffene On-Device-KI-App.',
          '[Die besten lokalen LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — die breitere Übersicht für Android.',
          '[Die besten lokalen LLM-Apps für iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere Übersicht für das iPhone.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-es.webp',
    title: 'Análisis de MemoryAI: chat de IA offline y gratuito para iPhone y Android',
    seoTitle: 'Análisis de MemoryAI: app de chat de IA offline gratis',
    intro:
      'MemoryAI es una app de chat offline para iPhone y Android de Alessandro Facchini (nombre comercial Facchinits), un desarrollador independiente de Italia. Ejecuta modelos de lenguaje de pesos abiertos en el teléfono con dos motores, llama.cpp y LiteRT de Google, y se publicó por primera vez en la App Store el 30 de marzo de 2026. Este análisis refleja sus fichas en las tiendas, su web, su manual de usuario y su política de privacidad, consultados el 18 de diciembre de 2026.',
    metaDescription:
      'Análisis de MemoryAI: chat de IA offline, gratis y de código cerrado para iPhone y Android, con memoria editable, documentos y búsqueda web. Privacidad.',
    twitterDescription:
      'Análisis de MemoryAI: una app de chat de IA offline, gratuita y de código cerrado para iPhone y Android con preguntas sobre documentos, memoria editable en el dispositivo, voz con manos libres y controles parentales. Lo que dicen las fichas y la política de privacidad.',
    audience:
      'Usuarios de iPhone y Android que quieren una app de chat gratuita que ejecute modelos de lenguaje en el dispositivo, y que necesitan saber qué se queda offline, qué envía fuera la app y qué no confirman las fuentes.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de MemoryAI',
    targetKeywords: [
      'opiniones app memoryai',
      'memoryai offline private ai',
      'app de chat de ia offline iphone android',
      'memoria de agente de ia en el dispositivo',
      'app de chat de ia offline para niños',
      'importar gguf app móvil',
      'memoryai vs private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI es una app de chat offline gratuita y sin cuenta para iPhone y Android, con memoria editable y un Kid Mode con PIN.** Tras descargar un modelo, chatea sin internet; las estadísticas de uso y los informes de fallos, sin contenido de chat, sí salen del teléfono.',
    quickAnswerTop: {
      es: {
        question: '¿MemoryAI es realmente offline y gratuita?',
        answer:
          'Según sus fichas y su manual, sí en lo esencial: tras descargar un modelo una vez, el chat y las preguntas sobre documentos funcionan sin conexión en el teléfono, sin anuncios ni compras dentro de la app. El dictado en Android puede usar internet, la búsqueda web es opcional y se envían estadísticas de uso e informes de fallos sin contenido de los chats.',
        bullets: [
          'Gratis en [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) y en la [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'Chat con modelos GGUF y LiteRT como Gemma, Qwen, Llama, Phi y DeepSeek.',
          'Agent Memory opcional que puedes ver, editar y borrar, además de preguntas sobre documentos e imágenes.',
          'Controles parentales con PIN, filtro de contenido y modelo bloqueado.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es MemoryAI?', anchor: 'what-is-memoryai' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Kid Mode', anchor: 'kid-mode' },
      { label: 'Privacidad y uso de la red', anchor: 'privacy' },
      { label: 'La palabra del desarrollador', anchor: 'from-the-maker' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI es una app de código cerrado para iPhone y Android que mantiene en el dispositivo una Agent Memory editable y añade preguntas sobre documentos, voz con manos libres y controles parentales.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas, descargas un modelo una sola vez y después chateas, hablas o preguntas sobre tus propios PDF sin cuenta; la memoria opcional que guarda sobre ti vive en el teléfono, donde puedes leerla y borrarla.',
          },
        ],
        items: [
          'Desarrollador: Alessandro Facchini, un único desarrollador que publica como Facchinits, sin ninguna empresa detrás aparte de eso ni código fuente público.',
          'Mantenimiento: Google Play muestra la versión 1.0.89, actualizada el 16 de diciembre de 2026, y la App Store la versión 1.0.66, publicada el 10 de noviembre de 2026, así que no se aplica ningún aviso de proyecto abandonado.',
          'Alcance: Google Play muestra 5K+ descargas y la App Store de EE. UU. una valoración, así que la app tiene poco historial público.',
          'Plataformas: iPhone (iOS 16.4 o posterior) y Android 9 o posterior; la App Store también incluye Mac con Apple M1 o posterior, marcada como «no verificada para macOS». La ficha de Android incluye funciones que la de iPhone no menciona.',
          'Idiomas: la app está disponible en inglés, italiano, alemán, francés, español y portugués.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en las fichas de la App Store y Google Play, la web, el manual de usuario y la política de privacidad del desarrollador y el repositorio público de comentarios, consultados el 18 de diciembre de 2026. PromptQuorum no ha instalado, probado ni medido la app.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: '¿Qué es MemoryAI?',
        content: [
          '**MemoryAI es una app de chat móvil que ejecuta modelos de lenguaje de pesos abiertos en el teléfono en lugar de llamar a un servicio de IA en la nube.** La app no trae ningún modelo dentro: elige uno inicial según la memoria del teléfono, y puedes cambiarlo o importar un archivo GGUF compatible de Hugging Face. El primer arranque necesita conexión. Ofrece dos motores de inferencia, llama.cpp para modelos GGUF y LiteRT (MediaPipe) de Google para modelos en formato LiteRT. El desarrollador dice que LiteRT no se limita a Gemma: también ejecuta Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B y Phi-4 Mini.',
          'La ficha de la App Store se titula «MemoryAI: Offline Private AI» en las tiendas de EE. UU., Japón y Corea, «MemoryAI: Private Offline-KI» en Alemania y «MemoryAI: Chat IA Offline» en Brasil y España; el paquete de Google Play es com.ts.memoryai. Su «Agent Memory» es una función de esta app, no un producto aparte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**MemoryAI se instala desde las dos tiendas móviles; no se ofrece ninguna versión de escritorio, código fuente ni archivo para instalación manual.** Los dos enlaces de tienda siguientes son los que usan el sitio web y las fichas del desarrollador.',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            'Plataforma': 'iPhone',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 o posterior, 200.4 MB)',
          },
          {
            'Plataforma': 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerla': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'Plataforma': 'Manual de usuario',
            'Dónde obtenerla': '[Manual de MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) (describe la app de Android, versión 1.0.85, con notas sobre las diferencias en iPhone)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerla': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (inglés e italiano; actualizada el 4 de diciembre de 2026)',
          },
          {
            'Plataforma': 'Informes de errores',
            'Dónde obtenerla': '[Incidencias en GitHub](https://github.com/alessandrofacchini/memoryai-feedback/issues) (solo feedback, sin código)',
          },
        ],
        note: 'Versiones listadas: 1.0.89 en Android (Google Play, actualizada el 16 de diciembre de 2026) y 1.0.66 en iOS (App Store, publicada el 10 de noviembre de 2026). La web y el manual del desarrollador indican Android 9 o posterior como mínimo.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración sigue el orden descrito en las fichas de las tiendas; PromptQuorum no ha ejecutado estos pasos.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Descarga MemoryAI desde la App Store o Google Play; las fichas dicen que no hace falta cuenta y que el teléfono debería tener 4 GB de RAM o más.',
          },
          {
            title: 'Descarga un modelo con Wi-Fi',
            whyItMatters: 'Según el manual, la app lo elige según la memoria del teléfono: Gemma 4 E2B (2.58 GB) en los Android que indican más de 8.5 GB de RAM y en los iPhone con 6 GB o más; Qwen 2.5 1.5B (1.6 GB) en los Android de entre 4.5 y 8.5 GB; Qwen3 0.6B (397 MB) en los Android más pequeños, y Qwen3.5 0.8B (765 MB) en los demás iPhone. Con wifi la descarga empieza sola y se reanuda tras una interrupción. Las fichas hablan de modelos de 0.3 a 4 GB; el manual, de hasta unos 6 GB.',
          },
          {
            title: 'Chatea o habla',
            whyItMatters: 'Escribe, dicta o activa el modo de voz continuo. Según el manual, en Android el dictado usa el reconocimiento de voz de Android, que puede funcionar en línea, y Voice Mode necesita un teléfono vendido con al menos 6 GB de RAM; en iPhone el dictado se reconoce en el teléfono.',
          },
          {
            title: 'Añade documentos o imágenes',
            whyItMatters: 'Adjunta un PDF o archivo de texto a un mensaje, añade archivos al almacén de documentos para consultas repetidas (necesita un modelo de embeddings) o elige fotos con un modelo que tenga la etiqueta Vision.',
          },
          {
            title: 'Activa Agent Memory si quieres',
            whyItMatters: 'Está desactivada por defecto y necesita un modelo de embeddings; una vez activada, puedes abrir, editar o borrar lo que ha guardado.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de las descripciones de las tiendas, del manual del desarrollador o de la política de privacidad.**',
        ],
        items: [
          '**Dos motores y modelos propios.** Elige llama.cpp o MediaPipe/LiteRT de Google para cada modelo, importa cualquier archivo GGUF compatible de Hugging Face, guarda un token de Hugging Face para modelos restringidos, pausa y reanuda descargas, y ajusta la temperatura, top-k, top-p y el máximo de tokens por modelo.',
          '**Agent Memory.** Opcional; la IA guarda en el dispositivo, con tus propias palabras, lo que le cuentas, y puedes ver, editar o borrar cada recuerdo. Las notas de la versión 1.0.52 dicen que peticiones como «escribe un correo» ya no se guardan como recuerdos.',
          '**Documentos e imágenes.** Preguntas sobre archivos PDF, TXT y Markdown, análisis de imágenes con modelos de visión (varias a la vez) y reconocimiento de texto en fotos con Google ML Kit. Según el manual, de un archivo adjunto se leen como máximo los primeros 120,000 caracteres, y los PDF escaneados o protegidos con contraseña no se pueden leer.',
          '**Voz.** Entrada de voz, lectura en voz alta y un modo continuo con manos libres. Según el manual, el dictado en Android usa el reconocimiento de voz de Android y puede funcionar en línea; en iPhone se reconoce en el teléfono.',
          '**Herramientas del día a día.** Búsqueda en los chats, 20 plantillas de personaje, una prueba de velocidad en tokens por segundo, una vista de la ventana de contexto, una pantalla que indica si el modelo cargado se ejecuta en la GPU o en la CPU, y copia de seguridad en Google Drive en Android o en iCloud en iPhone.',
          '**Búsqueda web (opcional, desactivada por defecto).** Incluida para Android: actívala en Ajustes y toca el globo en un chat, y la app busca y responde con fuentes. La política de privacidad dice que las palabras de tu mensaje van a You.com, o a Wikipedia cuando ese servicio no responde.',
          '**Herramientas y acciones.** La ficha de Android menciona una calculadora y un reloj en los modelos Qwen3.5. Las notas de Google Play de la versión actual añaden eventos de calendario y alarmas que confirmas con un toque (motor llama.cpp y un modelo con la etiqueta Tools).',
          '**Un modelo más grande en tu ordenador (Android).** La app puede usar modelos servidos por Ollama o LM Studio en un PC o Mac de tu propia red; el manual dice que la app de iPhone no lo tiene.',
        ],
        note: 'Las dos descripciones difieren: el texto de Google Play menciona la búsqueda web, las herramientas y la conexión con el ordenador, y el de la App Store no. La versión instalada es la que manda.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'Kid Mode',
        content: [
          '**La app ofrece un modo para niños protegido con PIN que sus descripciones presentan como función destacada.** Los puntos siguientes proceden de esas descripciones, de la web y el manual del desarrollador y de la política de privacidad; PromptQuorum no ha probado cuánto resiste.',
        ],
        items: [
          '**PIN parental.** Un padre o una madre establece un PIN de cuatro cifras. El manual advierte que la app no puede mostrar ni restablecer un PIN olvidado y que, tras cinco intentos fallidos, hay que esperar un minuto.',
          '**Modelo bloqueado.** El modelo activo queda fijado y, según el manual, las pestañas de modelos y ajustes solo se abren con el PIN.',
          '**Filtro de contenido.** Una pregunta con palabras inseguras recibe una respuesta fija que remite al niño a sus padres o a un docente, y un prompt de seguridad orienta las respuestas a su edad.',
          '**Avisos de importación.** La app avisa antes de que un modelo importado no verificado pueda ejecutarse en este modo.',
          '**Desbloqueo parental.** Los ajustes y los documentos se pueden abrir de forma temporal desde la pantalla del chat sin terminar el modo.',
          '**Sin notificaciones.** Según la política de privacidad, las notificaciones están desactivadas mientras el Kid Mode está activo, y al desactivar el modo vuelve a regir la elección de los padres. La política añade que las estadísticas de uso y los informes de fallos aún pueden recopilarse en este modo.',
          '**Funciones reducidas.** Según el manual y la web, no se ofrecen archivos, fotos, micrófono ni búsqueda web, Agent Memory está desactivada y solo aparecen asistentes de aprendizaje y utilidades.',
          '**Límites.** El desarrollador dice que el modo reduce el contenido inseguro pero no lo elimina, y los chats que ya estaban en el teléfono siguen en la lista. Google Play clasifica la app como «Teen» y la App Store para mayores de 13 años.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**Los chats, los documentos y los recuerdos se guardan en el dispositivo por defecto, y el desarrollador dice que no tiene servidores que reciban tu contenido.** La sección Seguridad de los datos de Google Play declara que no se comparten datos con terceros, con posible recogida de actividad en la app, información y rendimiento de la app e identificadores de dispositivo u otros, cifrados en tránsito. La etiqueta de privacidad de la App Store indica historial de búsqueda, ID de dispositivo e interacción con el producto para analítica, e ID de dispositivo, datos de fallos y de rendimiento para el funcionamiento, todo marcado como no vinculado a ti.',
          'La [política de privacidad](https://alessandrofacchini.github.io/memoryai-privacy/), actualizada el 4 de diciembre de 2026, enumera qué usa la red: estadísticas de uso a TelemetryDeck (ligadas a un identificador aleatorio de la app, enviado como hash), informes de fallos a Sentry, descargas de modelos desde Hugging Face o, para el primer modelo en Android, desde Google Play, datos técnicos de uso que Google ML Kit envía a Google y comprobaciones de actualizaciones. Solo si los activas: búsqueda web, copia en Google Drive o iCloud, un modelo en tu propio ordenador (el chat y sus archivos van a ese ordenador) y notificaciones. Las notificaciones usan Firebase Cloud Messaging desde la versión 1.0.70; las anteriores, incluida la 1.0.66 de iPhone, usan OneSignal, que además recibe ese identificador aleatorio y el nombre del último modelo cargado. Google Analytics for Firebase solo funcionó en versiones de Android anteriores a la 1.0.55 y con consentimiento. La política indica además que la app no cifra los datos locales por defecto y depende de la protección del propio dispositivo, como el cifrado y el bloqueo de pantalla.',
          'Las descripciones de las tiendas dicen «sin compras dentro de la app», y el desarrollador confirmó a PromptQuorum que no hay ninguna. El texto de la App Store dice además «sin seguimiento»; eso no significa que nada salga del teléfono, porque las estadísticas y los informes de fallos anteriores siguen aplicándose.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La app es de código cerrado, por lo que ninguna de estas afirmaciones se puede comprobar en el código, y PromptQuorum no ha auditado el tráfico de red. Quien maneje datos confidenciales, o configure los controles parentales para un niño, debería verificar el comportamiento en su propio dispositivo.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del desarrollador',
        content: [
          'Alessandro Facchini, el desarrollador de MemoryAI, revisó el borrador de este análisis el 19 de octubre de 2026 y envió la nota siguiente, que describe la app en aquel momento. Se presenta como palabras del propio desarrollador, no como valoración editorial independiente de PromptQuorum. Las correcciones del mismo mensaje sobre compras, flujos de datos, motores y versión de Android se aplicaron a este análisis:',
          '«Creé MemoryAI para quienes quieren un asistente de IA sin entregar sus palabras a un servidor. Una vez descargado un modelo, responde sin conexión a internet y la conversación se queda en el teléfono.',
          'Dos ideas le dan forma. La primera es una memoria que puedes ver: la app puede recordar lo que le cuentas, con tus propias palabras, y puedes abrir esa memoria, corregirla o borrarla en cualquier momento. La segunda es el uso en familia: el Kid Mode bloquea el modelo y los ajustes tras un PIN de madre o padre y mantiene las respuestas adecuadas a la edad.',
          'Es gratuita, sin cuenta ni anuncios, y habla seis idiomas. La desarrollo en Italia con un equipo pequeño, y dos testers prueban las versiones nuevas en teléfonos Android y iPhone reales. Lo siguiente en la lista: herramientas que el modelo pueda usar en el teléfono, ahora en pruebas, y en iPhone la primera respuesta más rápida que ya tienen los usuarios de Android.»',
        ],
        note: '— Alessandro Facchini, desarrollador',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren un asistente en el teléfono que las recuerde sin una cuenta en la nube.** Agent Memory se guarda en local y se puede editar.',
          '**Padres que quieren un chat offline pensado para niños.** Los controles parentales están incluidos, con la salvedad de que su solidez no está verificada.',
          '**Personas que quieren hacer preguntas sobre sus propios PDF y fotos de forma privada.** Las preguntas sobre documentos e imágenes están incluidas.',
          '**Usuarios a los que les gusta traer sus propios modelos.** La importación de GGUF y los dos motores van bien a quien ya tiene un modelo favorito.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento en la práctica.** PromptQuorum no ejecutó la app, así que no se evalúan la velocidad, el consumo de batería, la calidad de las respuestas ni la eficacia real de los controles parentales.',
          '**Código fuente y licencia.** La app es de código cerrado; el repositorio de comentarios solo contiene un README y un gestor de incidencias.',
          '**Analítica y tráfico de red.** La app es de código cerrado y PromptQuorum no ha auditado su tráfico de red, así que los flujos de datos descritos arriba son la versión del desarrollador y de la política.',
          '**Requisitos en Android.** La web y el manual del desarrollador indican Android 9 o posterior; en iOS el mínimo es 16.4. PromptQuorum no ha comprobado ninguno en un dispositivo.',
          '**Trayectoria.** La app lleva menos de nueve meses disponible, con 5K+ descargas en Google Play y una valoración en la App Store de EE. UU.; las fuentes no ofrecen compromiso de soporte.',
          '**No es para quien necesita modelos muy grandes en el teléfono.** Los modelos que corren en el dispositivo son pequeños; para tareas pesadas hace falta un ordenador, al que la app de Android puede conectarse en tu red.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[Private Mind](/es/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat offline de código abierto con preguntas sobre documentos en el dispositivo y pruebas de rendimiento',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat de código abierto en el dispositivo con su propia biblioteca de modelos',
          },
          {
            'App': '[Off Grid](/es/power-local-llm/off-grid-ai-review)',
            'Plataformas': 'iOS, Android, Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT / AGPL-3.0',
            'Diferencia clave': 'Suite de IA offline de código abierto para teléfonos y ordenadores de escritorio',
          },
          {
            'App': '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android, Mac',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'App de código abierto en el dispositivo del equipo de AI Edge de Google',
          },
        ],
        note: 'Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha. De estas cuatro, MemoryAI es la única app de código cerrado.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Quién hace MemoryAI?',
            a: 'Alessandro Facchini, que publica con el nombre Facchinits; la política de privacidad nombra a Facchinits como responsable del tratamiento de los datos.',
          },
          {
            q: '¿Puedo editar lo que recuerda la IA?',
            a: 'Sí. Agent Memory es opcional, se guarda en el dispositivo con tus propias palabras y cada entrada se puede ver, editar o borrar. Necesita un modelo de embeddings para funcionar.',
          },
          {
            q: '¿Puedo usar mis propios modelos?',
            a: 'Sí. Puedes importar archivos GGUF compatibles de Hugging Face y ejecutarlos con el motor llama.cpp; el motor LiteRT ejecuta Gemma y, según el desarrollador, también Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B y Phi-4 Mini en formato LiteRT.',
          },
          {
            q: '¿Funciona en un Mac?',
            a: 'La App Store incluye Mac con macOS 13.3 o posterior y Apple M1 o posterior, pero marca la app como «Diseñada para iPhone. No verificada para macOS», y no existe una versión de escritorio aparte.',
          },
          {
            q: '¿Dónde informo de un problema?',
            a: 'En el [repositorio público de comentarios](https://github.com/alessandrofacchini/memoryai-feedback/issues) del desarrollador en GitHub, o por el correo de soporte que aparece en la ficha de Google Play.',
          },
          {
            q: '¿Sale algo de mi teléfono?',
            a: 'Sí. Se envían estadísticas de uso e informes de fallos sin contenido de los chats, además de descargas de modelos y comprobaciones de actualizaciones. La búsqueda web, la copia de seguridad, un modelo en tu ordenador y las notificaciones solo envían más si los activas.',
          },
          {
            q: '¿Qué modelo elige MemoryAI para mi teléfono?',
            a: 'Según la [página de modelos](https://alessandrofacchini.github.io/memoryai/models/) del desarrollador, Gemma 4 E2B en los Android con más de 8.5 GB de RAM declarada y en iPhone con 6 GB o más, Qwen 2.5 1.5B o Qwen3 0.6B en Android más pequeños y Qwen3.5 0.8B en los demás iPhone.',
          },
          {
            q: '¿Funciona la entrada de voz sin conexión?',
            a: 'En iPhone, según el manual, el dictado se reconoce en el teléfono. En Android usa el reconocimiento de voz del sistema, que puede funcionar en línea.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'MemoryAI es una app de chat móvil offline y gratuita que guarda en el dispositivo una memoria editable del usuario y ofrece control parental, además de preguntas sobre documentos e imágenes, voz manos libres y, en Android, búsqueda web opcional y conexión con un modelo en tu propio ordenador. Se actualiza activamente, con una versión en Google Play dos días antes de esta consulta. En contra: es de código cerrado, joven, de alcance pequeño, limitada a modelos pequeños en el propio teléfono, y sus afirmaciones de privacidad no pueden comprobarse en el código. Encaja con quien quiere estas funciones y acepta una app joven y cerrada; quien quiera código auditable puede comparar [Private Mind](/es/power-local-llm/private-mind-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[MemoryAI en la App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — precio, historial de versiones, requisitos, etiqueta de privacidad y descripción, consultados el 18 de diciembre de 2026.',
          '[MemoryAI en Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — descripción, notas de versión, número de descargas, sección Seguridad de los datos y fecha de actualización, consultados el 18 de diciembre de 2026.',
          '[Web de MemoryAI](https://alessandrofacchini.github.io/memoryai/) — la página del producto sobre el uso sin conexión, Kid Mode y funciones, consultada el 18 de diciembre de 2026.',
          '[Política de privacidad de MemoryAI](https://alessandrofacchini.github.io/memoryai-privacy/) — tratamiento de datos, uso de la red, permisos y servicios de terceros, actualizada por última vez el 4 de diciembre de 2026.',
          '[Manual de usuario de MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) y [página de modelos](https://alessandrofacchini.github.io/memoryai/models/) — la descripción del desarrollador sobre instalación, voz, Kid Mode y elección de modelo, consultados el 18 de diciembre de 2026.',
          '[memoryai-feedback en GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — el gestor público de incidencias del desarrollador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat offline gratuita y con licencia MIT para iPhone y Android.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat en el dispositivo gratuito y de código abierto para iOS y Android.',
          '[Análisis de Off Grid](/es/power-local-llm/off-grid-ai-review) — una suite de IA offline de código abierto para teléfonos y ordenadores de escritorio.',
          '[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de IA en el dispositivo de código abierto de Google.',
          '[Las mejores apps de LLM local para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — la selección más amplia para Android.',
          '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — la selección más amplia para iPhone.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-fr.webp',
    title: 'Avis MemoryAI : chat IA gratuit hors ligne pour iPhone et Android',
    seoTitle: 'Avis MemoryAI : appli de chat IA gratuite hors ligne',
    intro:
      'MemoryAI est une application de chat hors ligne pour iPhone et Android d’Alessandro Facchini (nom commercial Facchinits), un développeur indépendant en Italie. Elle exécute des modèles de langage à poids ouverts sur le téléphone avec deux moteurs, llama.cpp et LiteRT de Google, et a été publiée pour la première fois sur l’App Store le 30 mars 2026. Ce test reflète ses fiches sur les boutiques, son site, son manuel d’utilisation et sa politique de confidentialité, consultés le 18 décembre 2026.',
    metaDescription:
      'Test de MemoryAI : chat IA hors ligne gratuit et propriétaire sur iPhone et Android, avec mémoire modifiable, documents et recherche web. Confidentialité.',
    twitterDescription:
      'Avis MemoryAI : une appli de chat IA gratuite et à code fermé pour iPhone et Android, avec Q&R sur documents, mémoire modifiable sur l\'appareil, voix mains libres et contrôle parental. Ce que disent les fiches et la politique de confidentialité.',
    audience:
      'Utilisateurs d\'iPhone et d\'Android qui veulent une application de chat gratuite exécutant des modèles de langage sur l\'appareil, et qui ont besoin de savoir ce qui reste hors ligne, ce qu\'elle envoie à l\'extérieur et ce que les sources ne confirment pas.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis MemoryAI',
    targetKeywords: [
      'avis application memoryai',
      'memoryai ia privée hors ligne',
      'application chat ia hors ligne iphone android',
      'mémoire d\'agent ia sur l\'appareil',
      'application chat ia hors ligne pour enfants',
      'importer gguf application mobile',
      'memoryai vs private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI est une application de chat hors ligne gratuite et sans compte pour iPhone et Android, avec mémoire modifiable et Kid Mode à code PIN.** Une fois un modèle téléchargé, elle fonctionne sans internet ; des statistiques d’usage et des rapports de plantage sans contenu de chat quittent le téléphone.',
    quickAnswerTop: {
      fr: {
        question: 'MemoryAI fonctionne-t-elle vraiment hors ligne et gratuitement ?',
        answer:
          'Selon ses fiches et son manuel, oui pour l’essentiel : après un téléchargement unique de modèle, le chat et les questions sur des documents fonctionnent hors ligne sur le téléphone, sans publicité ni achat intégré. La dictée sous Android peut passer en ligne, la recherche web est facultative, et des statistiques d’usage et rapports de plantage sans contenu de chat sont envoyés.',
        bullets: [
          'Gratuite sur [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) et l\'[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'Chat avec des modèles GGUF et LiteRT tels que Gemma, Qwen, Llama, Phi et DeepSeek.',
          'Agent Memory facultative que vous pouvez consulter, modifier et supprimer, ainsi que des questions sur documents et images.',
          'Contrôle parental avec code PIN, filtre de contenu et modèle verrouillé.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que MemoryAI ?', anchor: 'what-is-memoryai' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Pour bien démarrer', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Kid Mode', anchor: 'kid-mode' },
      { label: 'Confidentialité et usage du réseau', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'À qui elle convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI est une application à code source fermé pour iPhone et Android, qui conserve sur l\'appareil une Agent Memory modifiable et ajoute des questions sur documents, la voix mains libres et le contrôle parental.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez, téléchargez un modèle une seule fois, puis discutez, parlez ou posez des questions sur vos propres PDF sans compte ; la mémoire facultative qu\'elle garde à votre sujet reste sur le téléphone, où vous pouvez la lire et la supprimer.',
          },
        ],
        items: [
          'Développeur : Alessandro Facchini, développeur unique qui publie sous le nom Facchinits, sans société derrière l\'application et sans code source public.',
          'Maintenance : Google Play affiche la version 1.0.89, mise à jour le 16 décembre 2026, et l’App Store la version 1.0.66, publiée le 10 novembre 2026 ; aucun avertissement de projet inactif ne s’applique donc.',
          'Diffusion : Google Play affiche 5K+ téléchargements et l’App Store américain une note ; l’application a donc peu d’antécédents publics.',
          'Plateformes : iPhone (iOS 16.4 ou ultérieur) et Android 9 ou ultérieur ; l’App Store mentionne aussi les Mac avec puce Apple M1 ou ultérieure, avec la mention « non vérifiée pour macOS ». La fiche Android cite des fonctions absentes de la fiche iPhone.',
          'Langues : l\'application est disponible en anglais, italien, allemand, français, espagnol et portugais.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s’appuie sur les fiches App Store et Google Play, le site, le manuel d’utilisation et la politique de confidentialité du développeur et le dépôt public de retours, consultés le 18 décembre 2026. PromptQuorum n’a ni installé, ni testé, ni mesuré l’application.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'Qu\'est-ce que MemoryAI ?',
        content: [
          '**MemoryAI est une application de chat mobile qui exécute des modèles de langage à poids ouverts sur le téléphone au lieu d’appeler un service d’IA dans le cloud.** Aucun modèle n’est fourni dans l’application : elle en choisit un premier selon la mémoire du téléphone, et vous pouvez en changer ou importer un fichier GGUF compatible depuis Hugging Face. Le premier lancement nécessite une connexion. Deux moteurs d’inférence sont proposés, llama.cpp pour les modèles GGUF et LiteRT (MediaPipe) de Google pour les modèles au format LiteRT. Le développeur indique que LiteRT ne se limite pas à Gemma : il exécute aussi Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B et Phi-4 Mini.',
          'La fiche App Store s’intitule « MemoryAI: Offline Private AI » dans les boutiques américaine, japonaise et coréenne, « MemoryAI: Private Offline-KI » en Allemagne et « MemoryAI: Chat IA Offline » au Brésil et en Espagne ; le paquet Google Play est com.ts.memoryai. Son « Agent Memory » est une fonction de cette application, pas un produit distinct.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**MemoryAI s\'installe depuis les deux boutiques mobiles ; aucune version pour ordinateur, aucun code source ni fichier à installer manuellement n\'est proposé.** Les deux liens de boutique ci-dessous sont ceux qu\'utilisent le site du développeur et les fiches.',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            'Plateforme': 'iPhone',
            'Où la trouver': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 ou ultérieur, 200.4 Mo)',
          },
          {
            'Plateforme': 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'Plateforme': 'Site web',
            'Où la trouver': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'Plateforme': 'Manuel d’utilisation',
            'Où la trouver': '[Manuel de MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) (décrit l’application Android, version 1.0.85, avec les différences sur iPhone)',
          },
          {
            'Plateforme': 'Confidentialité',
            'Où la trouver': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (anglais et italien ; mise à jour le 4 décembre 2026)',
          },
          {
            'Plateforme': 'Signaler un bug',
            'Où la trouver': '[GitHub issues](https://github.com/alessandrofacchini/memoryai-feedback/issues) (retours uniquement, sans code source)',
          },
        ],
        note: 'Versions affichées : 1.0.89 sur Android (Google Play, mise à jour le 16 décembre 2026) et 1.0.66 sur iOS (App Store, publiée le 10 novembre 2026). Le site et le manuel du développeur indiquent Android 9 ou ultérieur au minimum.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**La configuration suit l\'ordre décrit dans les fiches des boutiques ; PromptQuorum n\'a pas exécuté ces étapes.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'application',
            whyItMatters: 'Téléchargez MemoryAI depuis l\'App Store ou Google Play ; selon les fiches, aucun compte n\'est requis et le téléphone doit disposer de 4 Go de RAM ou plus.',
          },
          {
            title: 'Télécharger un modèle en Wi-Fi',
            whyItMatters: 'Selon le manuel, l’application le choisit d’après la mémoire du téléphone : Gemma 4 E2B (2.58 Go) sur les Android déclarant plus de 8.5 Go de RAM et les iPhone de 6 Go ou plus ; Qwen 2.5 1.5B (1.6 Go) sur les Android de 4.5 à 8.5 Go ; Qwen3 0.6B (397 Mo) sur les Android plus modestes ; Qwen3.5 0.8B (765 Mo) sur les autres iPhone. En Wi-Fi, le téléchargement démarre seul et reprend après une coupure. Les fiches indiquent des modèles de 0.3 à 4 Go, le manuel jusqu’à environ 6 Go.',
          },
          {
            title: 'Discuter ou parler',
            whyItMatters: 'Saisissez, dictez ou activez le mode vocal continu. Selon le manuel, la dictée sous Android utilise la reconnaissance vocale d’Android, qui peut fonctionner en ligne, et Voice Mode exige un téléphone vendu avec au moins 6 Go de RAM ; sur iPhone, la dictée est reconnue sur le téléphone.',
          },
          {
            title: 'Ajouter des documents ou des images',
            whyItMatters: 'Joignez un fichier PDF ou texte à un message, ajoutez des fichiers à la bibliothèque de documents pour des questions répétées (un modèle d’embedding est nécessaire) ou choisissez des photos avec un modèle portant l’étiquette Vision.',
          },
          {
            title: 'Activer l\'Agent Memory, si souhaité',
            whyItMatters: 'Elle est désactivée par défaut et nécessite un modèle d\'embedding ; une fois activée, vous pouvez ouvrir, modifier ou supprimer ce qu\'elle a enregistré.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient des descriptions des boutiques, du manuel du développeur ou de la politique de confidentialité.**',
        ],
        items: [
          '**Deux moteurs et des modèles personnalisés.** Choisissez llama.cpp ou MediaPipe/LiteRT de Google pour chaque modèle, importez n\'importe quel fichier GGUF compatible depuis Hugging Face, enregistrez un jeton Hugging Face pour les modèles à accès restreint, mettez les téléchargements en pause et reprenez-les, et réglez la température, le top-k, le top-p et le nombre maximal de tokens par modèle.',
          '**Agent Memory.** Facultative ; l\'IA enregistre sur l\'appareil, avec vos propres mots, ce que vous lui dites, et vous pouvez consulter, modifier ou supprimer chaque souvenir. Les notes de la version 1.0.52 indiquent que des demandes telles que « écris un e-mail » ne sont plus enregistrées comme souvenirs.',
          '**Documents et images.** Questions sur des fichiers PDF, TXT et Markdown, analyse d’images avec des modèles de vision (plusieurs à la fois) et reconnaissance de texte sur les photos via Google ML Kit. Selon le manuel, un fichier joint est lu dans la limite des 120 000 premiers caractères, et les PDF scannés ou protégés par mot de passe ne sont pas lisibles.',
          '**Voix.** Saisie vocale, lecture à voix haute et mode continu mains libres. Selon le manuel, la dictée sous Android utilise la reconnaissance vocale d’Android et peut fonctionner en ligne ; sur iPhone, elle est reconnue sur le téléphone.',
          '**Outils du quotidien.** Recherche dans les conversations, 20 modèles de personas, un test de vitesse en tokens par seconde, un affichage de la fenêtre de contexte, un écran indiquant si le modèle chargé s\'exécute sur le GPU ou le CPU, et une sauvegarde sur Google Drive sur Android ou sur iCloud sur iPhone.',
          '**Recherche web (facultative, désactivée par défaut).** Annoncée pour Android : activez-la dans les réglages puis touchez le globe dans une conversation ; l’application cherche et répond avec ses sources. La politique de confidentialité indique que les mots de votre message sont envoyés à You.com, ou à Wikipédia quand ce service ne répond pas.',
          '**Outils et actions.** La fiche Android cite une calculatrice et une horloge avec les modèles Qwen3.5. Les notes Google Play de la version actuelle ajoutent des événements d’agenda et des alarmes que vous confirmez d’un geste (moteur llama.cpp et modèle portant l’étiquette Tools).',
          '**Un plus grand modèle sur votre ordinateur (Android).** L’application peut utiliser des modèles servis par Ollama ou LM Studio sur un PC ou un Mac de votre réseau ; selon le manuel, l’application iPhone n’a pas cette fonction.',
        ],
        note: 'Les deux descriptions diffèrent : le texte Google Play mentionne la recherche web, les outils et la connexion à un ordinateur, pas celui de l’App Store. La version installée fait foi.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'Kid Mode',
        content: [
          '**L’application propose pour les enfants un mode protégé par code PIN que ses descriptions mettent en avant.** Les points ci-dessous viennent de ces descriptions, du site et du manuel du développeur et de la politique de confidentialité ; PromptQuorum n’a pas testé la solidité du mode.',
        ],
        items: [
          '**Code PIN parental.** Un parent définit un code à quatre chiffres. Le manuel prévient que l’application ne peut ni afficher ni réinitialiser un code oublié, et qu’après cinq essais ratés il faut attendre une minute.',
          '**Modèle verrouillé.** Le modèle actif est fixé et, selon le manuel, les onglets des modèles et des réglages ne s’ouvrent qu’avec le code.',
          '**Filtre de contenu.** Une question contenant des mots à risque reçoit une réponse fixe qui renvoie l’enfant vers un parent ou un enseignant, et un prompt de sécurité oriente des réponses adaptées à l’âge.',
          '**Avertissements à l\'import.** L\'application avertit avant qu\'un modèle importé non vérifié puisse s\'exécuter dans ce mode.',
          '**Déverrouillage parental.** Les réglages et les documents peuvent être ouverts temporairement depuis l\'écran de chat sans mettre fin au mode.',
          '**Pas de notifications.** Selon la politique de confidentialité, les notifications sont désactivées tant que le Kid Mode est actif, et désactiver le mode rétablit le choix du parent. La politique ajoute que des statistiques d\'usage et des rapports de plantage peuvent encore être collectés dans ce mode.',
          '**Fonctions réduites.** Selon le manuel et le site, fichiers, photos, micro et recherche web ne sont pas proposés, Agent Memory est désactivée et seuls les assistants d’apprentissage et utilitaires apparaissent.',
          '**Limites.** Le développeur indique que le mode réduit les contenus à risque sans les supprimer, et les conversations déjà présentes restent dans la liste. Google Play classe l’application « Teen » et l’App Store à partir de 13 ans.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Les conversations, documents et souvenirs sont stockés par défaut sur l’appareil, et le développeur affirme n’avoir aucun serveur qui reçoive vos contenus.** La section Sécurité des données de Google Play déclare qu’aucune donnée n’est partagée avec des tiers, avec une collecte possible de l’activité dans l’application, d’informations et de performances et d’identifiants d’appareil ou autres, chiffrés en transit. L’étiquette de confidentialité de l’App Store indique l’historique de recherche, l’identifiant d’appareil et les interactions produit pour l’analyse, ainsi que l’identifiant d’appareil, les données de plantage et de performance pour le fonctionnement, le tout non relié à vous.',
          'La [politique de confidentialité](https://alessandrofacchini.github.io/memoryai-privacy/), mise à jour le 4 décembre 2026, liste ce qui utilise le réseau : statistiques d’usage vers TelemetryDeck (liées à un identifiant aléatoire de l’application, envoyé haché), rapports de plantage vers Sentry, modèles téléchargés depuis Hugging Face ou, pour le premier modèle sous Android, Google Play, données techniques d’usage que Google ML Kit envoie à Google et vérifications de mise à jour. Seulement si vous les activez : la recherche web, une sauvegarde sur Google Drive ou iCloud, un modèle sur votre ordinateur (la conversation et ses fichiers partent vers cet ordinateur) et les notifications. Celles-ci passent par Firebase Cloud Messaging depuis la version 1.0.70 ; les versions antérieures, dont la 1.0.66 sur iPhone, utilisent OneSignal, qui reçoit aussi cet identifiant aléatoire et le nom du dernier modèle chargé. Google Analytics for Firebase n’a fonctionné que sur les versions Android antérieures à la 1.0.55, avec consentement. La politique indique aussi que l’application ne chiffre pas les données locales par défaut et s’appuie sur la protection de l’appareil, comme son chiffrement et le verrouillage de l’écran.',
          'Les descriptions des boutiques indiquent « aucun achat intégré », et le développeur a confirmé à PromptQuorum que l’application n’en a pas. Le texte de l’App Store dit aussi « pas de suivi » ; cela ne signifie pas que rien ne quitte le téléphone, les statistiques et rapports de plantage ci-dessus restant envoyés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L\'application étant à code source fermé, aucune de ces affirmations ne peut être vérifiée dans le code, et PromptQuorum n\'a pas audité le trafic réseau. Quiconque traite des données confidentielles, ou configure le contrôle parental pour un enfant, devrait vérifier le comportement sur son propre appareil.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Alessandro Facchini, le développeur de MemoryAI, a relu le brouillon de ce test le 19 octobre 2026 et envoyé la note ci-dessous, qui décrit l’application à cette date. Elle est présentée comme la parole du développeur, et non comme une évaluation éditoriale indépendante de PromptQuorum. Les corrections du même message sur les achats, les flux de données, les moteurs et la version d’Android ont été intégrées à ce test :',
          '« J\'ai créé MemoryAI pour les personnes qui veulent un assistant IA sans confier leurs mots à un serveur. Une fois un modèle téléchargé, il répond sans connexion internet, et la conversation reste sur le téléphone.',
          'Deux idées la façonnent. La première est une mémoire que l\'on peut voir : l\'application peut retenir ce que vous lui dites, avec vos propres mots, et vous pouvez ouvrir cette mémoire, la corriger ou la supprimer à tout moment. La seconde est l\'usage en famille : le Kid Mode verrouille le modèle et les réglages derrière un code PIN parental et garde des réponses adaptées à l\'âge.',
          'Elle est gratuite, sans compte et sans publicité, et elle parle six langues. Je la développe en Italie avec une petite équipe, et deux testeurs essaient les nouvelles versions sur de vrais téléphones Android et iPhone. Prochaines étapes : des outils que le modèle peut utiliser sur le téléphone, actuellement en test, et sur iPhone la première réponse plus rapide dont bénéficient déjà les utilisateurs Android. »',
        ],
        note: '— Alessandro Facchini, développeur',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Les personnes qui veulent un assistant sur téléphone qui se souvient d\'elles sans compte cloud.** L\'Agent Memory est stockée en local et modifiable.',
          '**Les parents qui veulent un chat hors ligne destiné à un enfant.** Le contrôle parental est inclus, avec la réserve que sa solidité n\'est pas vérifiée.',
          '**Les personnes qui veulent interroger leurs propres PDF et photos en toute confidentialité.** Les questions sur documents et images sont incluses.',
          '**Les utilisateurs qui aiment apporter leurs propres modèles.** L\'import GGUF et les deux moteurs conviennent à quiconque a déjà un modèle favori.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Performances en pratique.** PromptQuorum n\'a pas exécuté l\'application : la vitesse, la consommation de batterie, la qualité des réponses et la solidité réelle du contrôle parental ne sont donc pas évaluées.',
          '**Code source et licence.** L\'application est à code source fermé ; le dépôt de retours ne contient qu\'un README et un outil de suivi des problèmes.',
          '**Analytique et trafic réseau.** L\'application est à code source fermé et PromptQuorum n\'a pas audité son trafic réseau : les flux de données décrits ci-dessus reflètent donc le récit du développeur et de la politique.',
          '**Configuration Android.** Le site et le manuel du développeur indiquent Android 9 ou ultérieur ; sur iOS, le minimum est 16.4. PromptQuorum n’a vérifié ni l’un ni l’autre sur un appareil.',
          '**Antécédents.** L’application est disponible depuis moins de neuf mois, avec 5K+ téléchargements sur Google Play et une note sur l’App Store américain ; les sources ne mentionnent aucun engagement d’assistance.',
          '**Pas pour qui a besoin de très grands modèles sur le téléphone.** Les modèles exécutés sur l’appareil sont petits ; les tâches lourdes demandent un ordinateur, auquel l’application Android peut se connecter sur votre réseau.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[Private Mind](/fr/power-local-llm/private-mind-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Chat hors ligne open source avec Q&R sur documents sur l\'appareil et benchmarks',
          },
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Client de chat open source sur l\'appareil, avec sa propre bibliothèque de modèles',
          },
          {
            'Application': '[Off Grid](/fr/power-local-llm/off-grid-ai-review)',
            'Plateformes': 'iOS, Android, Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT / AGPL-3.0',
            'Différence clé': 'Suite d\'IA hors ligne open source sur téléphones et ordinateurs',
          },
          {
            'Application': '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)',
            'Plateformes': 'iOS, Android, Mac',
            'Prix / licence': 'Gratuite / Apache 2.0',
            'Différence clé': 'Application open source sur l\'appareil de l\'équipe Google AI Edge',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre fiche. Parmi ces quatre, MemoryAI est la seule application à code source fermé.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qui développe MemoryAI ?',
            a: 'Alessandro Facchini, qui publie sous le nom Facchinits ; la politique de confidentialité désigne Facchinits comme responsable du traitement des données.',
          },
          {
            q: 'Puis-je modifier ce dont l\'IA se souvient ?',
            a: 'Oui. L\'Agent Memory est facultative, stockée sur l\'appareil avec vos propres mots, et chaque entrée peut être consultée, modifiée ou supprimée. Elle nécessite un modèle d\'embedding pour fonctionner.',
          },
          {
            q: 'Puis-je utiliser mes propres modèles ?',
            a: 'Oui. Vous pouvez importer des fichiers GGUF compatibles depuis Hugging Face et les exécuter avec le moteur llama.cpp ; le moteur LiteRT exécute Gemma et, selon le développeur, aussi Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B et Phi-4 Mini au format LiteRT.',
          },
          {
            q: 'Fonctionne-t-elle sur Mac ?',
            a: 'L’App Store mentionne les Mac sous macOS 13.3 ou ultérieur avec puce Apple M1 ou ultérieure, mais indique pour l’application « Designed for iPhone. Not verified for macOS » ; il n’existe pas de version distincte pour ordinateur.',
          },
          {
            q: 'Où signaler un problème ?',
            a: 'Dans le [dépôt de retours](https://github.com/alessandrofacchini/memoryai-feedback/issues) public du développeur sur GitHub, ou à l\'adresse e-mail de support indiquée sur la fiche Google Play.',
          },
          {
            q: 'Est-ce que quelque chose quitte mon téléphone ?',
            a: 'Oui. Des statistiques d’usage et des rapports de plantage sans contenu de chat sont envoyés, ainsi que les téléchargements de modèles et les vérifications de mise à jour. La recherche web, la sauvegarde, un modèle sur votre ordinateur et les notifications n’envoient davantage qu’après activation.',
          },
          {
            q: 'Quel modèle MemoryAI choisit-il pour mon téléphone ?',
            a: 'Selon la [page des modèles](https://alessandrofacchini.github.io/memoryai/models/) du développeur : Gemma 4 E2B sur les Android déclarant plus de 8.5 Go de RAM et les iPhone de 6 Go ou plus, Qwen 2.5 1.5B ou Qwen3 0.6B sur les Android plus modestes, et Qwen3.5 0.8B sur les autres iPhone.',
          },
          {
            q: 'La saisie vocale fonctionne-t-elle hors ligne ?',
            a: 'Sur iPhone, selon le manuel, la dictée est reconnue sur le téléphone. Sous Android, elle utilise la reconnaissance vocale du système, qui peut fonctionner en ligne.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'MemoryAI est une application de chat mobile hors ligne et gratuite qui conserve sur l’appareil une mémoire modifiable de l’utilisateur et propose un contrôle parental, des questions sur documents et images, la voix mains libres et, sur Android, une recherche web facultative et la connexion à un modèle sur votre ordinateur. Elle est activement mise à jour, avec une version Google Play deux jours avant cette vérification. En face : code fermé, application jeune, peu diffusée, limitée à de petits modèles sur le téléphone, et ses engagements de confidentialité ne sont pas vérifiables dans le code. Elle convient à qui veut ces fonctions et accepte une application jeune et fermée ; qui veut un code auditable peut comparer [Private Mind](/fr/power-local-llm/private-mind-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MemoryAI sur l’App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — prix, historique des versions, prérequis, libellé de confidentialité et description, consultés le 18 décembre 2026.',
          '[MemoryAI sur Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — description, notes de version, nombre de téléchargements, section Sécurité des données et date de mise à jour, consultés le 18 décembre 2026.',
          '[Site de MemoryAI](https://alessandrofacchini.github.io/memoryai/) — la page produit du développeur sur l’usage hors ligne, le Kid Mode et les fonctions, consultée le 18 décembre 2026.',
          '[Politique de confidentialité de MemoryAI](https://alessandrofacchini.github.io/memoryai-privacy/) — traitement des données, usage du réseau, autorisations et services tiers, dernière mise à jour le 4 décembre 2026.',
          '[Manuel d’utilisation de MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) et [page des modèles](https://alessandrofacchini.github.io/memoryai/models/) — la description par le développeur de l’installation, de la voix, du Kid Mode et du choix du modèle, consultés le 18 décembre 2026.',
          '[memoryai-feedback sur GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — l\'outil public de suivi des problèmes du développeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une application de chat hors ligne gratuite, sous licence MIT, pour iPhone et Android.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat open source gratuit sur l\'appareil pour iOS et Android.',
          '[Avis Off Grid](/fr/power-local-llm/off-grid-ai-review) — une suite d\'IA hors ligne open source pour téléphones et ordinateurs.',
          '[Avis Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l\'application d\'IA open source sur l\'appareil de Google.',
          '[Les meilleures applications de LLM local pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — le comparatif Android plus large.',
          '[Les meilleures applications de LLM local pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le comparatif iPhone plus large.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-ja.webp',
    title: 'MemoryAIレビュー:iPhone・Android向けの無料オフラインAIチャット',
    seoTitle: 'MemoryAIレビュー:無料のオフラインAIチャットアプリ',
    intro:
      'MemoryAIは、イタリアの個人開発者Alessandro Facchini(屋号Facchinits)によるiPhone・Android向けのオフラインチャットアプリです。llama.cppとGoogleのLiteRTという2つのエンジンでオープンウェイトの言語モデルを端末上で実行し、2026年3月30日にApp Storeで初公開されました。本レビューは、ストアの掲載情報、公式サイト、ユーザーマニュアル、プライバシーポリシーを2026年12月18日に確認した内容です。',
    metaDescription:
      'MemoryAIレビュー:iPhone・Android向けの無料オフラインAIチャット(非公開ソース)。編集できるメモリ、文書Q&A、任意のWeb検索に対応。プライバシーと制限も解説します。',
    twitterDescription:
      'MemoryAIレビュー:ドキュメントQ&A、編集可能な端末内メモリ、ハンズフリー音声、ペアレンタルコントロールを備えた、iPhone・Android向けの無料・ソース非公開のオフラインAIチャットアプリ。ストアの掲載情報とプライバシーポリシーの内容を解説します。',
    audience:
      '言語モデルを端末上で動かす無料のチャットアプリを求めるiPhoneとAndroidのユーザーで、何がオフラインのままなのか、何が外部に送信されるのか、情報源が何を確認していないのかを知りたい方向け。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'MemoryAI レビュー',
    targetKeywords: [
      'memoryai アプリ レビュー',
      'memoryai offline private ai',
      'オフライン aiチャット アプリ iphone android',
      '端末内 ai エージェントメモリ',
      'お子さま向け オフライン aiチャット アプリ',
      'gguf インポート モバイルアプリ',
      'memoryai private mind 比較',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAIは、アカウント不要で無料のiPhone・Android向けオフラインチャットアプリです。端末内の編集可能なメモリとPINで保護されたキッズモードを備えます。** モデルを一度取得すればネットなしで会話できますが、会話内容を含まない利用統計とクラッシュレポートは送信されます。',
    quickAnswerTop: {
      ja: {
        question: 'MemoryAIは本当にオフラインで動き、無料で使えますか?',
        answer:
          '掲載情報とマニュアルによれば、基本機能は該当します。モデルを一度ダウンロードすれば、チャットと文書への質問は端末上でオフラインで動作し、広告もアプリ内課金もありません。Androidの音声入力はオンラインで処理される場合があり、Web検索は任意で、会話内容を含まない利用統計とクラッシュレポートは送信されます。',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)と[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586)で無料。',
          'Gemma、Qwen、Llama、Phi、DeepSeekなどのGGUFおよびLiteRTモデルでチャットできる。',
          '表示・編集・削除できるオプションのAgent Memory、ドキュメントや画像についての質問。',
          'PIN、コンテンツフィルター、ロックされたモデルを備えたペアレンタルコントロール。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'MemoryAIとは?', anchor: 'what-is-memoryai' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '情報源で確認できる機能', anchor: 'key-features' },
      { label: 'キッズモード', anchor: 'kid-mode' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
      { label: '開発者より', anchor: 'from-the-maker' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAIは、ソース非公開のiPhone・Androidアプリで、編集可能なAgent Memoryを端末上に保持し、ドキュメントへの質問、ハンズフリー音声、ペアレンタルコントロールを備えている。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、モデルを一度ダウンロードすれば、アカウントなしでチャットや会話、手元のPDFについての質問ができます。アプリが保持するオプションのメモリは端末上にあり、読むことも削除することもできます。',
          },
        ],
        items: [
          '開発元:Facchinitsの名義で公開している個人開発者Alessandro Facchini。それ以外に背後の企業はなく、ソースコードも公開されていない。',
          'メンテナンス:Google Playはバージョン1.0.89(2026年12月16日更新)、App Storeはバージョン1.0.66(2026年11月10日リリース)を掲載しているため、更新停止の警告は当てはまりません。',
          '普及度:Google Playのダウンロード数は5K+、米国App Storeの評価は1件で、公開されている実績はまだ少ないアプリです。',
          '対応プラットフォーム:iPhone(iOS 16.4以降)とAndroid 9以降。App StoreにはApple M1以降のMacも表示されますが、「macOSでは未検証」と記されています。Androidの掲載情報には、iPhoneの掲載情報にない機能があります。',
          '言語:アプリは英語、イタリア語、ドイツ語、フランス語、スペイン語、ポルトガル語で利用できる。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、App StoreとGoogle Playの掲載情報、開発者の公式サイト、ユーザーマニュアル、プライバシーポリシー、公開フィードバックリポジトリに基づき、2026年12月18日に確認しました。PromptQuorumはアプリのインストール、テスト、ベンチマークを行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'MemoryAIとは?',
        content: [
          '**MemoryAIは、クラウドのAIサービスを呼び出さず、オープンウェイトの言語モデルを端末上で実行するモバイルチャットアプリです。** モデルはアプリに同梱されていません。端末のメモリに合わせて最初の1つが自動で選ばれ、別のモデルへの切り替えや、Hugging Faceの対応GGUFファイルの取り込みもできます。初回起動にはネット接続が必要です。推論エンジンは2つで、GGUFモデル用のllama.cppと、LiteRT形式のモデル用のGoogleのLiteRT(MediaPipe)があります。開発者によれば、LiteRTはGemma専用ではなく、Qwen 2.5 1.5B、DeepSeek R1 Distill 1.5B、Phi-4 Miniも動作します。',
          'App Storeの名称は、米国・日本・韓国では「MemoryAI: Offline Private AI」、ドイツでは「MemoryAI: Private Offline-KI」、ブラジルとスペインでは「MemoryAI: Chat IA Offline」です。Google Playのパッケージ名はcom.ts.memoryaiです。「Agent Memory」はこのアプリの一機能で、別の製品ではありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MemoryAIは2つのモバイルストアから入手します。デスクトップ版、ソースコード、サイドロード用ファイルは提供されていません。** 以下の2つのストアリンクは、開発者のサイトと掲載情報が使っているものです。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'iPhone',
            '入手先': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586)(iOS 16.4以降、200.4 MB)',
          },
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'プラットフォーム': 'ユーザーマニュアル',
            '入手先': '[MemoryAIのマニュアル](https://alessandrofacchini.github.io/memoryai/guide/)(Android版バージョン1.0.85の説明で、iPhoneとの違いも注記)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/)(英語・イタリア語、2026年12月4日更新)',
          },
          {
            'プラットフォーム': '不具合の報告',
            '入手先': '[GitHub issues](https://github.com/alessandrofacchini/memoryai-feedback/issues)(フィードバック専用、ソースコードなし)',
          },
        ],
        note: '掲載バージョン:Androidは1.0.89(Google Play、2026年12月16日更新)、iOSは1.0.66(App Store、2026年11月10日リリース)です。開発者の公式サイトとマニュアルは、最低要件をAndroid 9以降としています。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**セットアップはストアの掲載情報に書かれた順序に沿っています。PromptQuorumはこれらの手順を実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'App StoreまたはGoogle PlayからMemoryAIをダウンロードします。掲載情報によれば、アカウントは不要で、端末のRAMは4 GB以上が望ましいとされています。',
          },
          {
            title: 'Wi-Fiでモデルをダウンロードする',
            whyItMatters: 'マニュアルによれば、アプリは端末のメモリで最初のモデルを選びます。RAMが8.5 GBを超えるAndroid端末と6 GB以上のiPhoneはGemma 4 E2B(2.58 GB)、4.5〜8.5 GBのAndroidはQwen 2.5 1.5B(1.6 GB)、それ以下のAndroidはQwen3 0.6B(397 MB)、その他のiPhoneはQwen3.5 0.8B(765 MB)です。Wi-Fiではダウンロードが自動で始まり、中断しても再開します。ストアの掲載情報はモデルを0.3〜4 GB、マニュアルは約6 GBまでとしています。',
          },
          {
            title: 'チャットまたは会話する',
            whyItMatters: '入力、音声入力、または連続音声モードを使います。マニュアルによれば、Androidの音声入力はAndroidの音声認識を使うためオンラインで処理される場合があり、Voice ModeにはRAM 6 GB以上で販売された端末が必要です。iPhoneでは端末上で認識されます。',
          },
          {
            title: 'ドキュメントや画像を追加する',
            whyItMatters: 'PDFやテキストファイルを1つメッセージに添付するか、繰り返し質問するファイルを文書ストアに追加するか(埋め込みモデルが必要)、Visionラベルのあるモデルで写真を選びます。',
          },
          {
            title: '必要に応じてAgent Memoryをオンにする',
            whyItMatters: '既定ではオフで、埋め込みモデルが必要です。オンにすると、保存された内容を開いて編集または削除できます。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下の項目はすべて、ストアの説明文、開発者のマニュアル、またはプライバシーポリシーに基づきます。**',
        ],
        items: [
          '**2つのエンジンとカスタムモデル。** モデルごとにllama.cppまたはGoogleのMediaPipe/LiteRTを選べます。Hugging Faceから互換性のある任意のGGUFファイルをインポートでき、制限付きモデル向けにHugging Faceトークンを保存でき、ダウンロードの一時停止と再開ができ、モデルごとにtemperature、top-k、top-p、最大トークン数を調整できます。',
          '**Agent Memory。** オプションの機能です。AIはユーザーが伝えた内容をユーザー自身の言葉で端末上に保存し、各メモリを表示、編集、削除できます。1.0.52のリリースノートによれば、「メールを書いて」のような依頼はメモリとして保存されなくなりました。',
          '**文書と画像。** PDF、TXT、Markdownファイルへの質問、ビジョンモデルによる画像解析(複数枚を同時に可能)、Google ML Kitによる写真の文字認識に対応します。マニュアルによれば、添付ファイルは先頭から最大12万文字まで読み込まれ、スキャンしたPDFやパスワード付きPDFは読めません。',
          '**音声。** 音声入力、読み上げ、ハンズフリーの連続モードがあります。マニュアルによれば、Androidの音声入力はAndroidの音声認識を使うためオンラインで処理される場合があり、iPhoneでは端末上で認識されます。',
          '**日常的なツール。** チャット検索、20種類のペルソナテンプレート、1秒あたりのトークン数で示す速度ベンチマーク、コンテキストウィンドウの表示、読み込んだモデルがGPUとCPUのどちらで動いているかを示す画面、AndroidではGoogle Drive、iPhoneではiCloudへのバックアップがあります。',
          '**Web検索(任意、初期状態はオフ)。** Android向けに掲載されています。設定でオンにしてチャットの地球アイコンをタップすると、検索して出典付きで回答します。プライバシーポリシーによれば、メッセージの文言はYou.comに送られ、応答がない場合はWikipediaに送られます。',
          '**ツールと操作。** Androidの掲載情報は、Qwen3.5モデルでの電卓と時計を挙げています。現行版のGoogle Playのリリースノートでは、タップで確認するカレンダー予定とアラームが追加されました(llama.cppエンジンとToolsラベル付きモデルが必要)。',
          '**自分のパソコンの大きなモデル(Android)。** 自宅ネットワーク内のPCやMacでOllamaやLM Studioが提供するモデルを利用できます。マニュアルによれば、iPhone版にはこの機能がありません。',
        ],
        note: '2つのストアの説明文は異なり、Google Playの文面はWeb検索、ツール、パソコン接続に触れていますが、App Storeの文面にはありません。実際にインストールした版が最終的な基準です。',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'キッズモード',
        content: [
          '**子ども向けのPIN保護モードがあり、ストアの説明文では主要機能として紹介されています。** 以下は、その説明文、開発者の公式サイトとマニュアル、プライバシーポリシーに基づきます。PromptQuorumはこのモードの堅牢性をテストしていません。',
        ],
        items: [
          '**保護者用PIN。** 保護者が4桁のPINを設定します。マニュアルは、忘れたPINは表示も再設定もできず、5回間違えると1分間待つ必要があると注意しています。',
          '**モデルの固定。** 使用中のモデルは固定され、マニュアルによればモデルと設定のタブはPINがないと開けません。',
          '**コンテンツフィルター。** 不適切な語を含む質問には、保護者や先生に相談するよう促す定型の返答が返り、安全用プロンプトが年齢に合った回答を促します。',
          '**インポート時の警告。** 未検証のインポートモデルをこのモードで実行する前に、アプリが警告を表示します。',
          '**保護者用ロック解除。** チャット画面から、モードを終了せずに設定とドキュメントを一時的に開けます。',
          '**通知なし。** プライバシーポリシーによれば、キッズモードの間は通知がオフになり、モードをオフにすると保護者の選択に戻ります。同ポリシーは、このモードでも利用統計とクラッシュレポートが収集される場合があるとも述べています。',
          '**機能の制限。** マニュアルと公式サイトによれば、ファイル、写真、マイク、Web検索は使えず、Agent Memoryはオフになり、学習系と実用系のアシスタントだけが表示されます。',
          '**限界。** 開発者は、このモードは有害な内容を減らすものの完全には排除できないとしており、端末に既にあるチャットは一覧に残ります。Google Playの区分は「Teen」、App Storeは13歳以上です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**チャット、文書、メモリは既定で端末に保存され、開発者によれば内容を受け取るサーバーはありません。** Google PlayのData safetyでは、第三者と共有するデータはなく、アプリ内の操作、アプリ情報とパフォーマンス、デバイスなどのIDを収集する可能性があり、通信は暗号化されると申告されています。App Storeのプライバシーラベルは、分析用に検索履歴・デバイスID・製品の操作を、機能用にデバイスID・クラッシュと性能のデータを挙げ、いずれもユーザーに紐づかないとしています。',
          '2026年12月4日更新の[プライバシーポリシー](https://alessandrofacchini.github.io/memoryai-privacy/)は、ネットワークを使うものとして次を挙げています。TelemetryDeckへの利用統計(アプリのランダムな識別子をハッシュ化して送信)、Sentryへのクラッシュレポート、Hugging Faceからのモデル取得(Androidの最初のモデルはGoogle Play経由の場合あり)、Google ML KitがGoogleに送る技術的な利用データ、更新確認です。有効にした場合のみ、Web検索、Google DriveまたはiCloudへのバックアップ、自分のパソコンのモデル(チャットと添付ファイルがそのパソコンに送られます)、通知が使われます。通知はバージョン1.0.70以降はFirebase Cloud Messaging、iPhone版1.0.66を含む旧版はOneSignalを使い、OneSignalはそのランダム識別子と最後に読み込んだモデル名も受け取ります。Google Analytics for Firebaseは1.0.55より前のAndroid版で、同意した場合にのみ動作しました。ポリシーは、端末内のデータを既定ではアプリ側で暗号化せず、端末の暗号化や画面ロックなどの保護に依存するとも述べています。',
          'ストアの説明文には「アプリ内課金なし」とあり、開発者もPromptQuorumにそう確認しています。App Storeの文面には「トラッキングなし」ともありますが、上記の利用統計とクラッシュレポートは送信されるため、端末から何も出ないという意味ではありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'アプリはソース非公開のため、これらの主張をコードで確認することはできず、PromptQuorumはネットワーク通信の監査も行っていません。機密データを扱う方や、お子さまのためにペアレンタルコントロールを設定する方は、ご自身の端末で動作を確認してください。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者より',
        content: [
          'MemoryAIの開発者Alessandro Facchini氏は、2026年10月19日に本レビューの草稿を確認し、当時のアプリについて以下のコメントを寄せました。これは開発者自身の言葉であり、PromptQuorumの独立した編集上の評価ではありません。同じ連絡にあった課金、データの流れ、エンジン、Androidのバージョンに関する訂正は、本レビューに反映しました。',
          '「私がMemoryAIを作ったのは、自分の言葉をサーバーに渡さずにAIアシスタントを使いたい人のためです。モデルをダウンロードすれば、インターネット接続なしで応答し、会話は端末の中にとどまります。',
          'このアプリには2つの考え方があります。1つ目は、目に見えるメモリです。アプリは、あなたが伝えたことをあなた自身の言葉で記憶でき、そのメモリはいつでも開いて、修正したり削除したりできます。2つ目は家族での利用です。キッズモードは、モデルと設定を保護者用PINの内側にロックし、年齢にふさわしい返答を保ちます。',
          '無料で、アカウントも広告もなく、6言語に対応しています。私はイタリアで小さなチームとともに開発しており、2人のテスターが実際のAndroid端末とiPhoneで新しいビルドを試しています。次の予定は、端末上でモデルが使えるツール(現在テスト中)と、iPhoneでの、Androidではすでに実現している、より速い最初の応答です。」',
        ],
        note: '— Alessandro Facchini氏、開発者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**クラウドアカウントなしで、自分のことを覚えていてくれるスマートフォンのアシスタントを求める人。** Agent Memoryは端末内に保存され、編集できます。',
          '**お子さま向けのオフラインチャットを求める保護者。** ペアレンタルコントロールは含まれていますが、その強度は未検証です。',
          '**自分のPDFや写真についてプライベートに質問したい人。** ドキュメントと画像への質問が含まれています。',
          '**自分のモデルを持ち込みたいユーザー。** GGUFのインポートと2つのエンジンは、すでにお気に入りのモデルがある人に向いています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実機での性能。** PromptQuorumはアプリを実行していないため、速度、バッテリー消費、回答の品質、ペアレンタルコントロールの実際の強度は評価していません。',
          '**ソースコードとライセンス。** アプリはソース非公開で、フィードバック用リポジトリにはREADMEとイシュートラッカーしかありません。',
          '**分析機能と通信内容。** アプリはソース非公開で、PromptQuorumは通信を監査していません。上記のデータの流れは、開発者とポリシーの説明によるものです。',
          '**Androidの要件。** 開発者の公式サイトとマニュアルはAndroid 9以降、iOSの最低要件は16.4です。PromptQuorumはどちらも実機で確認していません。',
          '**実績。** 公開から9か月未満で、Google Playのダウンロードは5K+、米国App Storeの評価は1件です。サポートの約束は情報源にありません。',
          '**端末上で非常に大きなモデルが必要な人には向きません。** 端末で動くモデルは小型です。重い作業にはパソコンが必要で、Android版は同じネットワーク内のパソコンに接続できます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '端末内ドキュメントQ&Aとベンチマークを備えた、オープンソースのオフラインチャット',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '独自のモデルライブラリを持つ、オープンソースの端末内チャットクライアント',
          },
          {
            'アプリ': '[Off Grid](/ja/power-local-llm/off-grid-ai-review)',
            'プラットフォーム': 'iOS、Android、Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / MIT / AGPL-3.0',
            '主な違い': 'スマートフォンとデスクトップで使えるオープンソースのオフラインAIスイート',
          },
          {
            'アプリ': '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)',
            'プラットフォーム': 'iOS、Android、Mac',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'GoogleのAI Edgeチームによるオープンソースの端末内アプリ',
          },
        ],
        note: '競合アプリの詳細は頻繁に変わります。現在の価格、ライセンス、対応プラットフォームは、各アプリの掲載ページで確認してください。この4つのうち、ソースが非公開なのはMemoryAIだけです。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MemoryAIは誰が作っていますか?',
            a: 'Facchinitsの名前で公開しているAlessandro Facchiniです。プライバシーポリシーは、Facchinitsをデータ管理者として挙げています。',
          },
          {
            q: 'AIが覚えている内容を編集できますか?',
            a: 'はい。Agent Memoryはオプションで、ユーザー自身の言葉で端末上に保存され、各項目を表示、編集、削除できます。動作には埋め込みモデルが必要です。',
          },
          {
            q: '自分のモデルを使えますか?',
            a: 'はい。Hugging Faceから互換性のあるGGUFファイルをインポートして、llama.cppエンジンで実行できます。LiteRTエンジンはGemmaのほか、開発者によればLiteRT形式のQwen 2.5 1.5B、DeepSeek R1 Distill 1.5B、Phi-4 Miniも実行します。',
          },
          {
            q: 'Macでも動きますか?',
            a: 'App StoreにはmacOS 13.3以降かつApple M1以降のMacが表示されていますが、アプリには「iPhone向けに設計。macOSでは未検証」と記されており、独立したデスクトップ版はありません。',
          },
          {
            q: '問題はどこに報告すればよいですか?',
            a: 'GitHubにある開発者の公開[フィードバック用リポジトリ](https://github.com/alessandrofacchini/memoryai-feedback/issues)か、Google Playの掲載情報にあるサポート用メールアドレスに報告してください。',
          },
          {
            q: '端末の外に何か送られますか?',
            a: 'はい。会話内容を含まない利用統計とクラッシュレポート、モデルのダウンロードと更新確認があります。Web検索、バックアップ、パソコンのモデル、通知は、有効にした場合にのみ追加の送信が発生します。',
          },
          {
            q: 'MemoryAIは私の端末にどのモデルを選びますか?',
            a: '開発者の[モデルページ](https://alessandrofacchini.github.io/memoryai/models/)によれば、RAMが8.5 GBを超えるAndroid端末と6 GB以上のiPhoneはGemma 4 E2B、より小さいAndroidはQwen 2.5 1.5BまたはQwen3 0.6B、その他のiPhoneはQwen3.5 0.8Bです。',
          },
          {
            q: '音声入力はオフラインで使えますか?',
            a: 'マニュアルによれば、iPhoneでは端末上で認識されます。Androidはシステムの音声認識を使うため、オンラインで処理される場合があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'MemoryAIは、ユーザーについての編集可能なメモリを端末に保持し、保護者向け機能を備えた無料のオフラインチャットアプリです。文書や画像への質問、ハンズフリー音声に加え、Android版では任意のWeb検索と自分のパソコンのモデルへの接続も使えます。更新は活発で、この確認の2日前にGoogle Playで更新がありました。一方で、ソースは非公開で、新しく、利用者は少なく、端末上では小型モデルに限られ、プライバシーの主張はコードで確認できません。これらの機能を求め、新しい非公開アプリを受け入れられる方に向いています。監査できるコードを重視するなら[Private Mind](/ja/power-local-llm/private-mind-review)や[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)と比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのMemoryAI](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — 価格、バージョン履歴、要件、プライバシーラベル、説明文。2026年12月18日に確認。',
          '[Google PlayのMemoryAI](https://play.google.com/store/apps/details?id=com.ts.memoryai) — 説明文、リリースノート、ダウンロード数、Data safety、更新日。2026年12月18日に確認。',
          '[MemoryAI公式サイト](https://alessandrofacchini.github.io/memoryai/) — オフライン利用、キッズモード、機能に関する開発者の製品ページ。2026年12月18日に確認。',
          '[MemoryAIのプライバシーポリシー](https://alessandrofacchini.github.io/memoryai-privacy/) — データの扱い、通信、権限、第三者サービス。2026年12月4日更新。',
          '[MemoryAIユーザーマニュアル](https://alessandrofacchini.github.io/memoryai/guide/)と[モデルページ](https://alessandrofacchini.github.io/memoryai/models/) — 設定、音声、キッズモード、モデル選択に関する開発者の説明。2026年12月18日に確認。',
          '[GitHubのmemoryai-feedback](https://github.com/alessandrofacchini/memoryai-feedback) — 開発者の公開イシュートラッカー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhone・Android向けの無料でMITライセンスのオフラインチャットアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOS・Android向けの無料のオープンソース端末内チャットクライアント。',
          '[Off Gridレビュー](/ja/power-local-llm/off-grid-ai-review) — スマートフォンとデスクトップ向けのオープンソースのオフラインAIスイート。',
          '[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review) — Googleのオープンソースの端末内AIアプリ。',
          '[2026年版 Android向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-android-2026) — Android向けのより幅広いまとめ。',
          '[2026年版 iPhone向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより幅広いまとめ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-pt.webp',
    title: 'MemoryAI: Análise do App Gratuito de Chat de IA Offline para iPhone e Android',
    seoTitle: 'Análise do MemoryAI: App Grátis de Chat de IA Offline',
    intro:
      'O MemoryAI é um app de chat offline para iPhone e Android de Alessandro Facchini (nome comercial Facchinits), um desenvolvedor independente na Itália. Ele executa modelos de linguagem de pesos abertos no celular com dois motores, llama.cpp e LiteRT do Google, e foi lançado na App Store em 30 de março de 2026. Esta análise reflete as fichas nas lojas, o site, o manual do usuário e a política de privacidade, consultados em 18 de dezembro de 2026.',
    metaDescription:
      'Análise do MemoryAI: chat de IA offline, grátis e de código fechado para iPhone e Android, com memória editável, documentos e busca na web. Privacidade.',
    twitterDescription:
      'Análise do MemoryAI: app de chat de IA offline, gratuito e de código fechado, para iPhone e Android, com perguntas sobre documentos, memória editável no dispositivo, voz com as mãos livres e controles parentais. O que dizem as fichas e a política de privacidade.',
    audience:
      'Usuários de iPhone e Android que querem um app de chat gratuito que rode modelos de linguagem no dispositivo e que precisam saber o que fica offline, o que é enviado para fora e o que as fontes não confirmam.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do MemoryAI',
    targetKeywords: [
      'memoryai app análise',
      'memoryai ia offline privada',
      'app de chat de ia offline iphone android',
      'memória de agente de ia no dispositivo',
      'app de chat de ia offline para crianças',
      'importar gguf app de celular',
      'memoryai vs private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**O MemoryAI é um app de chat offline gratuito e sem conta para iPhone e Android, com memória editável no dispositivo e Modo Criança protegido por PIN.** Depois de baixar um modelo, conversa sem internet; estatísticas de uso e relatórios de falhas, sem conteúdo das conversas, ainda saem do celular.',
    quickAnswerTop: {
      pt: {
        question: 'O MemoryAI é mesmo offline e gratuito?',
        answer:
          'Segundo as fichas e o manual, sim no essencial: após baixar um modelo uma vez, o chat e as perguntas sobre documentos funcionam offline no celular, sem anúncios nem compras no app. O ditado no Android pode usar a internet, a busca na web é opcional e estatísticas de uso e relatórios de falhas sem o conteúdo das conversas são enviados.',
        bullets: [
          'Gratuito no [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) e na [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'Chat com modelos GGUF e LiteRT como Gemma, Qwen, Llama, Phi e DeepSeek.',
          'Agent Memory opcional que você pode ver, editar e apagar, além de perguntas sobre documentos e imagens.',
          'Controles parentais com PIN, filtro de conteúdo e modelo bloqueado.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o MemoryAI?', anchor: 'what-is-memoryai' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Modo Criança', anchor: 'kid-mode' },
      { label: 'Privacidade e uso da rede', anchor: 'privacy' },
      { label: 'A palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O MemoryAI é um app de código fechado para iPhone e Android que mantém no dispositivo uma Agent Memory editável e acrescenta perguntas sobre documentos, voz com as mãos livres e controles parentais.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, baixa um modelo uma vez e depois conversa, fala ou faz perguntas sobre seus próprios PDFs sem conta; a memória opcional que ele guarda sobre você fica no celular, onde você pode lê-la e apagá-la.',
          },
        ],
        items: [
          'Desenvolvedor: Alessandro Facchini, um único desenvolvedor que publica como Facchinits, sem empresa por trás além disso e sem código-fonte público.',
          'Manutenção: o Google Play mostra a versão 1.0.89, atualizada em 16 de dezembro de 2026, e a App Store a versão 1.0.66, lançada em 10 de novembro de 2026, então não se aplica aviso de projeto abandonado.',
          'Alcance: o Google Play mostra 5K+ downloads e a App Store dos EUA uma avaliação, então o app tem pouco histórico público.',
          'Plataformas: iPhone (iOS 16.4 ou posterior) e Android 9 ou posterior; a App Store também lista Macs com Apple M1 ou posterior, marcados como "não verificado para macOS". A ficha do Android cita recursos que a do iPhone não menciona.',
          'Idiomas: o app está disponível em inglês, italiano, alemão, francês, espanhol e português.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas fichas da App Store e do Google Play, no site, no manual do usuário e na política de privacidade do desenvolvedor e no repositório público de feedback, consultados em 18 de dezembro de 2026. A PromptQuorum não instalou, testou nem mediu o app.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'O que é o MemoryAI?',
        content: [
          '**O MemoryAI é um app de chat para celular que executa modelos de linguagem de pesos abertos no próprio aparelho em vez de chamar um serviço de IA na nuvem.** Nenhum modelo vem dentro do app: ele escolhe um primeiro conforme a memória do celular, e você pode trocar ou importar um arquivo GGUF compatível do Hugging Face. A primeira execução precisa de conexão. Há dois motores de inferência, llama.cpp para modelos GGUF e LiteRT (MediaPipe) do Google para modelos no formato LiteRT. O desenvolvedor diz que o LiteRT não se limita ao Gemma: também roda Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B e Phi-4 Mini.',
          'A ficha na App Store se chama "MemoryAI: Offline Private AI" nas lojas dos EUA, Japão e Coreia, "MemoryAI: Private Offline-KI" na Alemanha e "MemoryAI: Chat IA Offline" no Brasil e na Espanha; o pacote no Google Play é com.ts.memoryai. O "Agent Memory" é um recurso deste app, não um produto separado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O MemoryAI é instalado pelas duas lojas de apps para celular; não há versão para computador, código-fonte nem arquivo para instalação manual.** Os dois links das lojas abaixo são os que o site e as fichas do desenvolvedor usam.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'iPhone',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 ou posterior, 200.4 MB)',
          },
          {
            'Plataforma': 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'Plataforma': 'Manual do usuário',
            'Onde obter': '[Manual do MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) (descreve o app Android, versão 1.0.85, com notas sobre as diferenças no iPhone)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (inglês e italiano; atualizada em 4 de dezembro de 2026)',
          },
          {
            'Plataforma': 'Relatos de bugs',
            'Onde obter': '[GitHub issues](https://github.com/alessandrofacchini/memoryai-feedback/issues) (só feedback, sem código-fonte)',
          },
        ],
        note: 'Versões listadas: 1.0.89 no Android (Google Play, atualizada em 16 de dezembro de 2026) e 1.0.66 no iOS (App Store, lançada em 10 de novembro de 2026). O site e o manual do desenvolvedor indicam Android 9 ou posterior como mínimo.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**A configuração segue a ordem descrita nas fichas das lojas; a PromptQuorum não executou esses passos.**',
        ],
        numberedItems: [
          {
            title: 'Instalar o app',
            whyItMatters: 'Baixe o MemoryAI na App Store ou no Google Play; segundo as fichas, não é necessário conta e o celular deve ter 4 GB de RAM ou mais.',
          },
          {
            title: 'Baixar um modelo no Wi-Fi',
            whyItMatters: 'Segundo o manual, o app escolhe conforme a memória do celular: Gemma 4 E2B (2.58 GB) em Androids que informam mais de 8.5 GB de RAM e em iPhones com 6 GB ou mais; Qwen 2.5 1.5B (1.6 GB) em Androids entre 4.5 e 8.5 GB; Qwen3 0.6B (397 MB) em Androids menores; e Qwen3.5 0.8B (765 MB) nos demais iPhones. No Wi-Fi o download começa sozinho e é retomado após interrupções. As fichas citam modelos de 0.3 a 4 GB; o manual, até cerca de 6 GB.',
          },
          {
            title: 'Conversar ou falar',
            whyItMatters: 'Digite, dite ou ligue o modo de voz contínuo. Segundo o manual, no Android o ditado usa o reconhecimento de voz do Android, que pode funcionar online, e o Voice Mode exige um celular vendido com pelo menos 6 GB de RAM; no iPhone o ditado é reconhecido no aparelho.',
          },
          {
            title: 'Adicionar documentos ou imagens',
            whyItMatters: 'Anexe um PDF ou arquivo de texto a uma mensagem, adicione arquivos ao repositório de documentos para perguntas repetidas (precisa de um modelo de embeddings) ou escolha fotos com um modelo com o selo Vision.',
          },
          {
            title: 'Ativar a Agent Memory, se quiser',
            whyItMatters: 'Ela vem desativada por padrão e precisa de um modelo de embedding; depois de ativada, você pode abrir, editar ou apagar o que ela guardou.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem das descrições das lojas, do manual do desenvolvedor ou da política de privacidade.**',
        ],
        items: [
          '**Dois motores e modelos personalizados.** Escolha o llama.cpp ou o MediaPipe/LiteRT do Google para cada modelo, importe qualquer arquivo GGUF compatível do Hugging Face, salve um token do Hugging Face para modelos com acesso restrito, pause e retome downloads e ajuste temperatura, top-k, top-p e o máximo de tokens por modelo.',
          '**Agent Memory.** Opcional; a IA guarda no dispositivo, em suas próprias palavras, o que você conta a ela, e você pode ver, editar ou apagar cada memória. As notas da versão 1.0.52 dizem que pedidos como "escreva um e-mail" deixaram de ser salvos como memórias.',
          '**Documentos e imagens.** Perguntas sobre arquivos PDF, TXT e Markdown, análise de imagens com modelos de visão (várias de uma vez) e reconhecimento de texto em fotos pelo Google ML Kit. Segundo o manual, um arquivo anexado é lido até os primeiros 120,000 caracteres, e PDFs digitalizados ou protegidos por senha não podem ser lidos.',
          '**Voz.** Entrada de voz, leitura em voz alta e um modo contínuo com as mãos livres. Segundo o manual, o ditado no Android usa o reconhecimento de voz do Android e pode funcionar online; no iPhone é reconhecido no aparelho.',
          '**Ferramentas do dia a dia.** Busca nas conversas, 20 modelos de persona, um benchmark de velocidade em tokens por segundo, a exibição da janela de contexto, uma tela que mostra se o modelo carregado roda na GPU ou na CPU e backup no Google Drive no Android ou no iCloud no iPhone.',
          '**Busca na web (opcional, desativada por padrão).** Listada para Android: ligue nas configurações e toque no globo em uma conversa, e o app pesquisa e responde com fontes. A política de privacidade diz que as palavras da sua mensagem vão para o You.com, ou para a Wikipédia quando ele não responde.',
          '**Ferramentas e ações.** A ficha do Android cita calculadora e relógio nos modelos Qwen3.5. As notas do Google Play da versão atual acrescentam eventos de calendário e alarmes que você confirma com um toque (motor llama.cpp e um modelo com o selo Tools).',
          '**Um modelo maior no seu computador (Android).** O app pode usar modelos servidos pelo Ollama ou LM Studio em um PC ou Mac da sua própria rede; o manual diz que o app de iPhone não tem isso.',
        ],
        note: 'As duas descrições diferem: o texto do Google Play cita busca na web, ferramentas e a conexão com o computador, e o da App Store não. A versão instalada é a palavra final.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'Modo Criança',
        content: [
          '**O app oferece um modo para crianças protegido por PIN que as descrições apresentam como destaque.** Os pontos abaixo vêm dessas descrições, do site e do manual do desenvolvedor e da política de privacidade; a PromptQuorum não testou a robustez do modo.',
        ],
        items: [
          '**PIN dos pais.** Um dos pais define um PIN de quatro dígitos. O manual avisa que o app não consegue mostrar nem redefinir um PIN esquecido e que, após cinco tentativas erradas, é preciso esperar um minuto.',
          '**Modelo bloqueado.** O modelo ativo fica fixo e, segundo o manual, as abas de modelos e configurações só abrem com o PIN.',
          '**Filtro de conteúdo.** Uma pergunta com palavras inseguras recebe uma resposta fixa que encaminha a criança aos pais ou a um professor, e um prompt de segurança orienta respostas adequadas à idade.',
          '**Avisos de importação.** O app avisa antes de um modelo importado não verificado poder rodar neste modo.',
          '**Desbloqueio dos pais.** As configurações e os documentos podem ser abertos temporariamente a partir da tela de chat sem encerrar o modo.',
          '**Sem notificações.** Segundo a política de privacidade, as notificações ficam desativadas enquanto o Modo Criança está ativo, e desligar o modo restaura a escolha dos responsáveis. A política acrescenta que estatísticas de uso e relatórios de falhas ainda podem ser coletados nesse modo.',
          '**Recursos reduzidos.** Segundo o manual e o site, arquivos, fotos, microfone e busca na web não são oferecidos, o Agent Memory fica desligado e só aparecem assistentes de aprendizado e utilidades.',
          '**Limites.** O desenvolvedor diz que o modo reduz conteúdo inseguro, mas não o elimina, e as conversas já existentes continuam na lista. O Google Play classifica o app como "Teen" e a App Store para maiores de 13 anos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**Conversas, documentos e memórias ficam armazenados no dispositivo por padrão, e o desenvolvedor diz que não tem servidores que recebam o seu conteúdo.** A seção Segurança dos dados do Google Play declara que nenhum dado é compartilhado com terceiros, com possível coleta de atividade no app, informações e desempenho do app e IDs do dispositivo ou outros, criptografados em trânsito. O rótulo de privacidade da App Store lista histórico de pesquisa, ID do dispositivo e interação com o produto para análise, e ID do dispositivo, dados de falhas e de desempenho para o funcionamento, tudo marcado como não vinculado a você.',
          'A [política de privacidade](https://alessandrofacchini.github.io/memoryai-privacy/), atualizada em 4 de dezembro de 2026, lista o que usa a rede: estatísticas de uso para a TelemetryDeck (ligadas a um identificador aleatório do app, enviado como hash), relatórios de falhas para a Sentry, downloads de modelos do Hugging Face ou, para o primeiro modelo no Android, do Google Play, dados técnicos de uso que o Google ML Kit envia ao Google e verificações de atualização. Só se você ativar: busca na web, backup no Google Drive ou iCloud, um modelo no seu próprio computador (a conversa e os arquivos vão para ele) e notificações. As notificações usam o Firebase Cloud Messaging a partir da versão 1.0.70; versões anteriores, incluindo a 1.0.66 do iPhone, usam o OneSignal, que também recebe esse identificador aleatório e o nome do último modelo carregado. O Google Analytics for Firebase rodou apenas em versões Android anteriores à 1.0.55, com consentimento. A política informa ainda que o app não criptografa os dados locais por padrão e depende da proteção do próprio aparelho, como a criptografia e o bloqueio de tela.',
          'As descrições das lojas dizem "sem compras no app", e o desenvolvedor confirmou à PromptQuorum que não há nenhuma. O texto da App Store também diz "sem rastreamento"; isso não significa que nada saia do celular, pois as estatísticas e os relatórios de falhas acima continuam valendo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O app é de código fechado, então nenhuma dessas afirmações pode ser conferida no código, e a PromptQuorum não auditou o tráfego de rede. Quem lida com dados confidenciais, ou configura os controles parentais para uma criança, deve verificar o comportamento no próprio aparelho.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'Alessandro Facchini, o desenvolvedor do MemoryAI, revisou o rascunho desta análise em 19 de outubro de 2026 e enviou a nota abaixo, que descreve o app naquele momento. Ela é apresentada como palavras do próprio desenvolvedor, não como avaliação editorial independente da PromptQuorum. As correções da mesma mensagem sobre compras, fluxos de dados, motores e versão do Android foram aplicadas a esta análise:',
          '"Criei o MemoryAI para quem quer um assistente de IA sem entregar suas palavras a um servidor. Depois que um modelo é baixado, ele responde sem conexão com a internet, e a conversa fica no celular.',
          'Duas ideias o moldam. A primeira é uma memória que você pode ver: o app pode lembrar o que você conta, com as suas próprias palavras, e você pode abrir essa memória, corrigi-la ou apagá-la a qualquer momento. A segunda é o uso em família: o Modo Criança trava o modelo e as configurações atrás de um PIN dos responsáveis e mantém as respostas adequadas à idade.',
          'É gratuito, sem conta e sem anúncios, e fala seis idiomas. Eu o desenvolvo na Itália com uma equipe pequena, e dois testadores experimentam as novas versões em celulares Android e iPhones reais. O que vem a seguir: ferramentas que o modelo pode usar no celular, agora em teste, e, no iPhone, a primeira resposta mais rápida que os usuários de Android já têm."',
        ],
        note: '— Alessandro Facchini, desenvolvedor',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Pessoas que querem um assistente no celular que se lembre delas sem uma conta na nuvem.** A Agent Memory é guardada localmente e é editável.',
          '**Pais que querem um chat offline para crianças.** Os controles parentais estão incluídos, com a ressalva de que sua força não foi verificada.',
          '**Pessoas que querem fazer perguntas sobre seus próprios PDFs e fotos com privacidade.** Perguntas sobre documentos e imagens estão incluídas.',
          '**Usuários que gostam de trazer os próprios modelos.** A importação de GGUF e os dois motores servem a quem já tem um modelo favorito.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho na prática.** A PromptQuorum não executou o app, então velocidade, consumo de bateria, qualidade das respostas e a força real dos controles parentais não foram avaliados.',
          '**Código-fonte e licença.** O app é de código fechado; o repositório de feedback contém apenas um README e um rastreador de problemas.',
          '**Análises de uso e tráfego de rede.** O app é de código fechado e a PromptQuorum não auditou o tráfego de rede dele; os fluxos de dados descritos acima são, portanto, o relato do desenvolvedor e da política.',
          '**Requisitos no Android.** O site e o manual do desenvolvedor indicam Android 9 ou posterior; no iOS o mínimo é 16.4. A PromptQuorum não verificou nenhum dos dois em um aparelho.',
          '**Histórico.** O app está disponível há menos de nove meses, com 5K+ downloads no Google Play e uma avaliação na App Store dos EUA; as fontes não trazem compromisso de suporte.',
          '**Não é para quem precisa de modelos muito grandes no celular.** Os modelos que rodam no aparelho são pequenos; tarefas pesadas pedem um computador, ao qual o app de Android pode se conectar na sua rede.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[Private Mind](/pt/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat offline de código aberto com perguntas sobre documentos no dispositivo e benchmarks',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente de chat de código aberto no dispositivo, com biblioteca de modelos própria',
          },
          {
            'App': '[Off Grid](/pt/power-local-llm/off-grid-ai-review)',
            'Plataformas': 'iOS, Android, Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT / AGPL-3.0',
            'Diferença principal': 'Suíte de IA offline de código aberto para celulares e computadores',
          },
          {
            'App': '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android, Mac',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'App de código aberto no dispositivo da equipe de AI Edge do Google',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme o preço, a licença e as plataformas atuais de cada app na ficha dele. Entre esses quatro, o MemoryAI é o único app de código fechado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quem faz o MemoryAI?',
            a: 'Alessandro Facchini, que publica com o nome Facchinits; a política de privacidade nomeia a Facchinits como controladora dos dados.',
          },
          {
            q: 'Posso editar o que a IA lembra?',
            a: 'Sim. A Agent Memory é opcional, fica guardada no dispositivo em suas próprias palavras, e cada entrada pode ser vista, editada ou apagada. Ela precisa de um modelo de embedding para funcionar.',
          },
          {
            q: 'Posso usar meus próprios modelos?',
            a: 'Sim. Você pode importar arquivos GGUF compatíveis do Hugging Face e rodá-los no motor llama.cpp; o motor LiteRT roda o Gemma e, segundo o desenvolvedor, também Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B e Phi-4 Mini em formato LiteRT.',
          },
          {
            q: 'Funciona em um Mac?',
            a: 'A App Store lista Macs com macOS 13.3 ou posterior e Apple M1 ou posterior, mas marca o app como "Designed for iPhone. Not verified for macOS" ("Projetado para iPhone. Não verificado para macOS"), e não há versão separada para computador.',
          },
          {
            q: 'Onde relato um problema?',
            a: 'No [repositório de feedback](https://github.com/alessandrofacchini/memoryai-feedback/issues) público do desenvolvedor no GitHub, ou pelo e-mail de suporte que consta na ficha do Google Play.',
          },
          {
            q: 'Alguma coisa sai do meu celular?',
            a: 'Sim. São enviados estatísticas de uso e relatórios de falhas sem o conteúdo das conversas, além de downloads de modelos e verificações de atualização. Busca na web, backup, um modelo no seu computador e notificações só enviam mais depois de ativados.',
          },
          {
            q: 'Qual modelo o MemoryAI escolhe para o meu celular?',
            a: 'Segundo a [página de modelos](https://alessandrofacchini.github.io/memoryai/models/) do desenvolvedor, Gemma 4 E2B em Androids com mais de 8.5 GB de RAM informada e iPhones com 6 GB ou mais, Qwen 2.5 1.5B ou Qwen3 0.6B em Androids menores e Qwen3.5 0.8B nos demais iPhones.',
          },
          {
            q: 'A entrada de voz funciona offline?',
            a: 'No iPhone, segundo o manual, o ditado é reconhecido no aparelho. No Android ele usa o reconhecimento de voz do sistema, que pode funcionar online.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O MemoryAI é um app de chat offline gratuito para celular que mantém no dispositivo uma memória editável do usuário e oferece controle parental, além de perguntas sobre documentos e imagens, voz mãos livres e, no Android, busca na web opcional e conexão com um modelo no seu computador. É atualizado ativamente, com uma versão no Google Play dois dias antes desta consulta. Em contrapartida, tem código fechado, é jovem, de alcance pequeno, limitado a modelos pequenos no próprio celular, e suas promessas de privacidade não podem ser conferidas no código. Serve a quem quer esses recursos e aceita um app novo e fechado; quem quer código auditável pode comparar o [Private Mind](/pt/power-local-llm/private-mind-review) ou o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[MemoryAI na App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — preço, histórico de versões, requisitos, rótulo de privacidade e descrição, consultados em 18 de dezembro de 2026.',
          '[MemoryAI no Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — descrição, notas de versão, número de downloads, seção Segurança dos dados e data de atualização, consultados em 18 de dezembro de 2026.',
          '[Site do MemoryAI](https://alessandrofacchini.github.io/memoryai/) — a página do produto sobre uso offline, Modo Criança e recursos, consultada em 18 de dezembro de 2026.',
          '[Política de privacidade do MemoryAI](https://alessandrofacchini.github.io/memoryai-privacy/) — tratamento de dados, uso de rede, permissões e serviços de terceiros, atualizada pela última vez em 4 de dezembro de 2026.',
          '[Manual do usuário do MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) e [página de modelos](https://alessandrofacchini.github.io/memoryai/models/) — a descrição do desenvolvedor sobre instalação, voz, Modo Criança e escolha do modelo, consultados em 18 de dezembro de 2026.',
          '[memoryai-feedback no GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — o rastreador público de problemas do desenvolvedor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito, com licença MIT, para iPhone e Android.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat no dispositivo, gratuito e de código aberto, para iOS e Android.',
          '[Análise do Off Grid](/pt/power-local-llm/off-grid-ai-review) — uma suíte de IA offline de código aberto para celulares e computadores.',
          '[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de IA no dispositivo, de código aberto, do Google.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — o panorama mais amplo para Android.',
          '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-ar.webp',
    title: 'مراجعة MemoryAI: تطبيق دردشة ذكاء اصطناعي مجاني دون اتصال لـ iPhone وأندرويد',
    seoTitle: 'مراجعة MemoryAI: دردشة ذكاء اصطناعي مجانية دون اتصال',
    intro:
      'MemoryAI تطبيق دردشة يعمل دون اتصال على iPhone وأندرويد، من Alessandro Facchini (الاسم التجاري Facchinits)، وهو مطوّر مستقل في إيطاليا. يشغّل التطبيق نماذج لغوية مفتوحة الأوزان على الهاتف عبر محرّكين، llama.cpp وLiteRT من Google، وصدر لأول مرة على App Store في 30 مارس 2026. تعكس هذه المراجعة صفحات المتاجر والموقع ودليل المستخدم وسياسة الخصوصية كما جرى التحقق منها في 18 ديسمبر 2026.',
    metaDescription:
      'مراجعة MemoryAI: دردشة ذكاء اصطناعي مجانية ومغلقة المصدر دون اتصال لـ iPhone وأندرويد، بذاكرة قابلة للتعديل وأسئلة المستندات وبحث ويب اختياري.',
    twitterDescription:
      'مراجعة MemoryAI: تطبيق دردشة مجاني ومغلق المصدر دون اتصال لـ iPhone وأندرويد مع أسئلة على المستندات وذاكرة قابلة للتعديل على الجهاز ووضع صوتي دون لمس ورقابة أبوية. ما تقوله صفحتا المتجر وسياسة الخصوصية.',
    audience:
      'مستخدمو iPhone وأندرويد الذين يريدون تطبيق دردشة مجانياً يشغّل النماذج اللغوية على الجهاز، ويحتاجون إلى معرفة ما يبقى دون اتصال، وما الذي يرسله إلى الخارج، وما الذي لا تؤكده المصادر.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MemoryAI',
    targetKeywords: [
      'مراجعة تطبيق memoryai',
      'memoryai ذكاء اصطناعي خاص دون اتصال',
      'تطبيق دردشة ذكاء اصطناعي دون اتصال iphone أندرويد',
      'ذاكرة وكيل ذكاء اصطناعي على الجهاز',
      'تطبيق دردشة ذكاء اصطناعي دون اتصال للأطفال',
      'استيراد gguf في تطبيق للهاتف',
      'memoryai مقابل private mind',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI تطبيق دردشة مجاني دون اتصال على iPhone وأندرويد، لا يتطلب حساباً، ويوفّر ذاكرة قابلة للتعديل على الجهاز ووضع أطفال محمياً برقم PIN.** بعد تنزيل نموذج يعمل دون إنترنت؛ لكن إحصاءات الاستخدام وتقارير الأعطال الخالية من محتوى المحادثات تغادر الهاتف.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل MemoryAI فعلاً دون اتصال وبلا أي تكلفة؟',
        answer:
          'بحسب صفحتَي المتجرين والدليل، نعم في الأساسيات: بعد تنزيل نموذج مرة واحدة تعمل الدردشة وأسئلة المستندات دون اتصال على الهاتف، بلا إعلانات ولا مشتريات داخل التطبيق. قد يعمل الإملاء على أندرويد عبر الإنترنت، وبحث الويب اختياري، وتُرسل إحصاءات استخدام وتقارير أعطال دون محتوى المحادثات.',
        bullets: [
          'مجاني على [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) و[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586).',
          'دردشة مع نماذج GGUF و LiteRT مثل Gemma و Qwen و Llama و Phi و DeepSeek.',
          'ميزة Agent Memory اختيارية يمكنك عرضها وتعديلها وحذفها، إضافة إلى أسئلة عن المستندات والصور.',
          'رقابة أبوية برقم PIN ومرشّح محتوى ونموذج مقفل.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو MemoryAI؟', anchor: 'what-is-memoryai' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي تؤكدها المصادر', anchor: 'key-features' },
      { label: 'وضع الأطفال', anchor: 'kid-mode' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'من مطوّر التطبيق', anchor: 'from-the-maker' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI تطبيق مغلق المصدر لأجهزة iPhone وأندرويد، يحتفظ بميزة Agent Memory (ذاكرة الوكيل) القابلة للتعديل على الجهاز ويضيف أسئلة عن المستندات، وصوتاً دون لمس، ورقابة أبوية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته وتنزّل نموذجاً مرة واحدة، ثم تدردش أو تتحدث أو تسأل عن ملفات PDF الخاصة بك دون حساب؛ أما الذاكرة الاختيارية التي يحتفظ بها عنك فتبقى على الهاتف، حيث يمكنك قراءتها وحذفها.',
          },
        ],
        items: [
          'المطوّر: أليساندرو فاكيني، مطوّر واحد ينشر باسم Facchinits، دون شركة وراءه غير ذلك ودون كود مصدري عام.',
          'الصيانة: تعرض Google Play الإصدار 1.0.89 المحدَّث في 16 ديسمبر 2026، ويعرض App Store الإصدار 1.0.66 الصادر في 10 نوفمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'الانتشار: تعرض Google Play أكثر من 5K من عمليات التنزيل، ويعرض App Store الأمريكي تقييماً واحداً، فسجل التطبيق العام لا يزال محدوداً.',
          'المنصات: iPhone (iOS 16.4 أو أحدث) وأندرويد 9 أو أحدث؛ ويدرج App Store أيضاً أجهزة Mac بمعالج Apple M1 أو أحدث مع عبارة «غير مجرَّب على macOS». وتذكر صفحة أندرويد ميزات لا تذكرها صفحة iPhone.',
          'اللغات: التطبيق متاح بالإنجليزية والإيطالية والألمانية والفرنسية والإسبانية والبرتغالية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحتَي App Store وGoogle Play وموقع المطوّر ودليل المستخدم وسياسة الخصوصية ومستودع الملاحظات العام، وجرى التحقق منها في 18 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره ولم تقِس أداءه.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'ما هو MemoryAI؟',
        content: [
          '**MemoryAI تطبيق دردشة للهاتف يشغّل نماذج لغوية مفتوحة الأوزان على الجهاز بدلاً من استدعاء خدمة ذكاء اصطناعي سحابية.** لا يأتي أي نموذج داخل التطبيق: يختار نموذجاً أول يناسب ذاكرة الهاتف، ويمكنك التبديل أو استيراد ملف GGUF متوافق من Hugging Face. يحتاج التشغيل الأول إلى اتصال. وهناك محرّكا استدلال، llama.cpp لنماذج GGUF وLiteRT (MediaPipe) من Google للنماذج بصيغة LiteRT. ويقول المطوّر إن LiteRT لا يقتصر على Gemma، بل يشغّل أيضاً Qwen 2.5 1.5B وDeepSeek R1 Distill 1.5B وPhi-4 Mini.',
          'عنوان صفحة App Store هو «MemoryAI: Offline Private AI» في متاجر الولايات المتحدة واليابان وكوريا، و«MemoryAI: Private Offline-KI» في ألمانيا، و«MemoryAI: Chat IA Offline» في البرازيل وإسبانيا؛ واسم الحزمة على Google Play هو com.ts.memoryai. أما «Agent Memory» فهي ميزة في هذا التطبيق وليست منتجاً منفصلاً.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت MemoryAI من متجري الهواتف؛ ولا تتوفر نسخة لسطح المكتب ولا كود مصدري ولا ملف للتثبيت الجانبي.** الرابطان أدناه هما اللذان يستخدمهما موقع المطوّر وصفحتا المتجر.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'iPhone',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) (iOS 16.4 أو أحدث، 200.4 ميغابايت)',
          },
          {
            'المنصة': 'أندرويد',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            'المنصة': 'الموقع',
            'مكان الحصول عليه': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            'المنصة': 'دليل المستخدم',
            'مكان الحصول عليه': '[دليل MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) (يصف تطبيق أندرويد، الإصدار 1.0.85، مع ملاحظات على اختلافات iPhone)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/) (بالإنجليزية والإيطالية؛ آخر تحديث 4 ديسمبر 2026)',
          },
          {
            'المنصة': 'الإبلاغ عن الأخطاء',
            'مكان الحصول عليه': '[مشكلات GitHub](https://github.com/alessandrofacchini/memoryai-feedback/issues) (للملاحظات فقط)',
          },
        ],
        note: 'الإصدارات المدرجة: 1.0.89 على أندرويد (Google Play، حُدّث في 16 ديسمبر 2026) و1.0.66 على iOS (App Store، صدر في 10 نوفمبر 2026). ويحدد موقع المطوّر ودليله أندرويد 9 أو أحدث حداً أدنى.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**يتبع الإعداد الترتيب الوارد في صفحتي المتجر؛ ولم تنفّذ PromptQuorum هذه الخطوات.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'نزّل MemoryAI من App Store أو Google Play؛ وتقول صفحتا المتجر إنه لا يلزم حساب، وإن ذاكرة الهاتف ينبغي أن تكون 4 جيجابايت أو أكثر.',
          },
          {
            title: 'نزّل نموذجاً عبر Wi-Fi',
            whyItMatters: 'بحسب الدليل، يختار التطبيق النموذج وفق ذاكرة الهاتف: Gemma 4 E2B (2.58 غيغابايت) على هواتف أندرويد التي تُبلغ بأكثر من 8.5 غيغابايت من الذاكرة وعلى أجهزة iPhone بسعة 6 غيغابايت أو أكثر؛ وQwen 2.5 1.5B (1.6 غيغابايت) على هواتف أندرويد بين 4.5 و8.5 غيغابايت؛ وQwen3 0.6B (397 ميغابايت) على الهواتف الأصغر؛ وQwen3.5 0.8B (765 ميغابايت) على بقية أجهزة iPhone. على Wi-Fi يبدأ التنزيل تلقائياً ويستأنف بعد الانقطاع. تذكر صفحتا المتجرين نماذج من 0.3 إلى 4 غيغابايت، ويذكر الدليل حتى نحو 6 غيغابايت.',
          },
          {
            title: 'دردش أو تحدّث',
            whyItMatters: 'اكتب أو أملِ أو فعّل وضع الصوت المستمر. بحسب الدليل، يستخدم الإملاء على أندرويد خدمة التعرف على الكلام في أندرويد التي قد تعمل عبر الإنترنت، ويحتاج Voice Mode إلى هاتف بيع بذاكرة 6 غيغابايت على الأقل؛ أما على iPhone فيجري التعرف على الإملاء على الهاتف.',
          },
          {
            title: 'أضف مستندات أو صوراً',
            whyItMatters: 'أرفق ملف PDF أو ملفاً نصياً برسالة، أو أضف ملفات إلى مخزن المستندات لأسئلة متكررة (يتطلب نموذج تضمين)، أو اختر صوراً مع نموذج يحمل علامة Vision.',
          },
          {
            title: 'فعّل Agent Memory عند الرغبة',
            whyItMatters: 'هي معطّلة افتراضياً وتحتاج إلى نموذج تضمين؛ وبعد تفعيلها يمكنك فتح ما خزّنته وتعديله أو حذفه.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من وصف المتجرين أو دليل المطوّر أو سياسة الخصوصية.**',
        ],
        items: [
          '**محرّكان ونماذج مخصصة.** اختر llama.cpp أو MediaPipe/LiteRT من Google لكل نموذج، واستورد أي ملف GGUF متوافق من Hugging Face، واحفظ رمز Hugging Face للنماذج المقيّدة، وأوقف التنزيلات مؤقتاً واستأنفها، واضبط درجة الحرارة و top-k و top-p والحد الأقصى للرموز لكل نموذج.',
          '**Agent Memory.** اختيارية؛ يخزّن الذكاء الاصطناعي ما تخبره به بكلماتك على الجهاز، ويمكنك عرض كل ذاكرة أو تعديلها أو حذفها. وتذكر ملاحظات الإصدار 1.0.52 أن طلبات مثل «اكتب بريداً إلكترونياً» لم تعد تُحفظ كذكريات.',
          '**المستندات والصور.** أسئلة عن ملفات PDF وTXT وMarkdown، وتحليل الصور بنماذج الرؤية (عدة صور معاً)، والتعرف على النص في الصور عبر Google ML Kit. وبحسب الدليل يُقرأ من الملف المرفق أول 120,000 حرف كحد أقصى، ولا تُقرأ ملفات PDF الممسوحة ضوئياً أو المحمية بكلمة مرور.',
          '**الصوت.** إدخال صوتي وقراءة الردود بصوت عالٍ ووضع مستمر دون لمس. بحسب الدليل، يستخدم الإملاء على أندرويد التعرف على الكلام في النظام وقد يعمل عبر الإنترنت، وعلى iPhone يجري التعرف على الهاتف.',
          '**أدوات يومية.** بحث في المحادثات، و20 قالب شخصية، واختبار سرعة بالرموز في الثانية، وعرض لنافذة السياق، وشاشة تبيّن إن كان النموذج المحمّل يعمل على GPU أو CPU، ونسخ احتياطي إلى Google Drive على أندرويد أو iCloud على iPhone.',
          '**بحث الويب (اختياري ومتوقف افتراضياً).** مذكور لأندرويد: فعّله في الإعدادات ثم المس رمز الكرة الأرضية في المحادثة، فيبحث التطبيق ويجيب مع المصادر. وتقول سياسة الخصوصية إن كلمات رسالتك تُرسل إلى You.com، أو إلى Wikipedia عندما لا يستجيب.',
          '**الأدوات والإجراءات.** تذكر صفحة أندرويد آلة حاسبة وساعة مع نماذج Qwen3.5. وتضيف ملاحظات Google Play للإصدار الحالي أحداث التقويم والمنبهات التي تؤكدها بلمسة (محرك llama.cpp ونموذج يحمل علامة Tools).',
          '**نموذج أكبر على حاسوبك (أندرويد).** يمكن للتطبيق استخدام نماذج يقدّمها Ollama أو LM Studio على حاسوب PC أو Mac في شبكتك؛ ويقول الدليل إن تطبيق iPhone لا يملك هذه الميزة.',
        ],
        note: 'يختلف وصفا المتجرين: يذكر نص Google Play بحث الويب والأدوات والاتصال بالحاسوب، ولا يذكرها نص App Store. والنسخة المثبتة هي المرجع النهائي.',
      },
      kidMode: {
        id: 'kid-mode',
        title: 'وضع الأطفال',
        content: [
          '**يقدّم التطبيق وضعاً للأطفال محمياً برقم PIN، ويعرضه وصف المتجرين بوصفه ميزة بارزة.** النقاط التالية مأخوذة من ذلك الوصف ومن موقع المطوّر ودليله ومن سياسة الخصوصية؛ ولم تختبر PromptQuorum مدى صمود هذا الوضع.',
        ],
        items: [
          '**رقم PIN للوالدين.** يضبط أحد الوالدين رقماً من أربع خانات. ويحذّر الدليل من أن التطبيق لا يستطيع عرض رقم منسي أو إعادة ضبطه، وأن خمس محاولات خاطئة تستلزم الانتظار دقيقة.',
          '**نموذج مقفل.** يبقى النموذج النشط ثابتاً، وبحسب الدليل لا تُفتح علامتا التبويب الخاصتان بالنماذج والإعدادات إلا برقم PIN.',
          '**مرشّح المحتوى.** يتلقى السؤال الذي يحوي كلمات غير آمنة رداً ثابتاً يحيل الطفل إلى أحد والديه أو معلمه، ويوجّه تلقينٌ أمني الردود لتناسب العمر.',
          '**تحذيرات الاستيراد.** يحذّر التطبيق قبل تشغيل نموذج مستورد غير موثّق في هذا الوضع.',
          '**الفتح الوالدي.** يمكن فتح الإعدادات والمستندات مؤقتاً من شاشة الدردشة دون إنهاء الوضع.',
          '**لا إشعارات.** بحسب سياسة الخصوصية، تكون الإشعارات متوقفة أثناء تفعيل وضع الأطفال، وعند إيقاف الوضع يعود اختيار الوالدين. وتضيف السياسة أنه قد يستمر جمع إحصاءات الاستخدام وتقارير الأعطال في هذا الوضع.',
          '**ميزات أقل.** بحسب الدليل والموقع لا تتوفر الملفات ولا الصور ولا الميكروفون ولا بحث الويب، وتتوقف Agent Memory، ولا تظهر إلا مساعدات التعلم والأدوات المساعدة.',
          '**الحدود.** يقول المطوّر إن الوضع يقلل المحتوى غير الآمن لكنه لا يمنعه تماماً، وتبقى المحادثات الموجودة على الهاتف في القائمة. تصنّف Google Play التطبيق «Teen» ويصنّفه App Store لعمر 13 فأكثر.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تُخزَّن المحادثات والمستندات والذكريات على الجهاز افتراضياً، ويقول المطوّر إنه لا يملك خوادم تستقبل محتواك.** ويصرّح قسم أمان البيانات في Google Play بعدم مشاركة أي بيانات مع أطراف ثالثة، مع احتمال جمع النشاط داخل التطبيق ومعلومات التطبيق والأداء ومعرّفات الجهاز أو غيرها، وتُشفَّر أثناء النقل. وتدرج بطاقة الخصوصية في App Store سجل البحث ومعرّف الجهاز والتفاعل مع المنتج للتحليلات، ومعرّف الجهاز وبيانات الأعطال والأداء لعمل التطبيق، وكلها غير مرتبطة بك.',
          'تسرد [سياسة الخصوصية](https://alessandrofacchini.github.io/memoryai-privacy/)، المحدّثة في 4 ديسمبر 2026، ما يستخدم الشبكة: إحصاءات استخدام إلى TelemetryDeck (مرتبطة بمعرّف عشوائي للتطبيق يُرسل مجزّأً)، وتقارير الأعطال إلى Sentry، وتنزيل النماذج من Hugging Face أو من Google Play للنموذج الأول على أندرويد، وبيانات استخدام تقنية ترسلها Google ML Kit إلى Google، والتحقق من التحديثات. وفقط إذا فعّلتها: بحث الويب، والنسخ الاحتياطي إلى Google Drive أو iCloud، ونموذج على حاسوبك (تُرسل المحادثة وملفاتها إليه)، والإشعارات. تستخدم الإشعارات Firebase Cloud Messaging منذ الإصدار 1.0.70، أما الإصدارات الأقدم، ومنها إصدار iPhone ‏1.0.66، فتستخدم OneSignal التي تتلقى أيضاً ذلك المعرّف العشوائي واسم آخر نموذج جرى تحميله. ولم يعمل Google Analytics for Firebase إلا على إصدارات أندرويد السابقة لـ1.0.55 وبموافقتك. وتذكر السياسة أيضاً أن التطبيق لا يشفّر البيانات المحلية افتراضياً، ويعتمد على حماية الجهاز نفسه مثل تشفير الجهاز وقفل الشاشة.',
          'يقول وصف المتجرين إنه «لا توجد مشتريات داخل التطبيق»، وأكد المطوّر لـPromptQuorum أنه لا توجد. ويذكر نص App Store أيضاً «لا تتبع»؛ وهذا لا يعني أن شيئاً لا يغادر الهاتف، فالإحصاءات وتقارير الأعطال أعلاه ما تزال تُرسل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'التطبيق مغلق المصدر، لذا لا يمكن التحقق من أي من هذه الادعاءات في الكود، ولم تدقق PromptQuorum حركة الشبكة. وينبغي لمن يتعامل مع بيانات سرية، أو يضبط الرقابة الأبوية لطفل، أن يتحقق من السلوك على جهازه.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مطوّر التطبيق',
        content: [
          'راجع Alessandro Facchini، مطوّر MemoryAI، مسودة هذه المراجعة في 19 أكتوبر 2026 وأرسل الملاحظة أدناه التي تصف التطبيق في ذلك الوقت. وهي معروضة بوصفها كلام المطوّر نفسه، لا تقييماً تحريرياً مستقلاً من PromptQuorum. وقد طُبّقت على هذه المراجعة التصحيحات الواردة في الرسالة نفسها بشأن المشتريات وتدفق البيانات والمحرّكات وإصدار أندرويد:',
          '«بنيتُ MemoryAI لمن يريدون مساعداً بالذكاء الاصطناعي دون تسليم كلماتهم إلى خادم. فبعد تنزيل النموذج يجيب دون اتصال بالإنترنت، وتبقى المحادثة على الهاتف.',
          'تشكّله فكرتان. الأولى ذاكرة يمكنك رؤيتها: يستطيع التطبيق أن يتذكر ما تخبره به، بكلماتك أنت، ويمكنك فتح هذه الذاكرة وتصحيحها أو حذفها في أي وقت. والثانية الاستخدام العائلي: يقفل وضع الأطفال النموذج والإعدادات خلف رمز PIN للوالدين ويُبقي الردود مناسبة للعمر.',
          'التطبيق مجاني، بلا حساب ولا إعلانات، ويدعم ست لغات. أطوّره في إيطاليا مع فريق صغير، ويجرّب مختبِران الإصدارات الجديدة على هواتف أندرويد وiPhone حقيقية. وما يلي في القائمة: أدوات يستطيع النموذج استخدامها على الهاتف وهي قيد الاختبار الآن، وعلى iPhone الإجابة الأولى الأسرع التي يحصل عليها مستخدمو أندرويد بالفعل.»',
        ],
        note: '— Alessandro Facchini، مطوّر التطبيق',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد مساعداً على الهاتف يتذكره دون حساب سحابي.** تُخزَّن Agent Memory محلياً وهي قابلة للتعديل.',
          '**الآباء الذين يريدون دردشة دون اتصال موجّهة للأطفال.** تتوفر رقابة أبوية، مع التنبيه إلى أن قوتها غير مؤكدة.',
          '**من يريد طرح أسئلة على ملفات PDF وصوره الخاصة بخصوصية.** تتوفر أسئلة المستندات والصور.',
          '**المستخدمون الذين يحبون إحضار نماذجهم الخاصة.** يناسب استيراد GGUF ووجود محرّكين كل من لديه نموذج مفضّل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء العملي.** لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم السرعة واستهلاك البطارية وجودة الإجابات والقوة الفعلية للرقابة الأبوية.',
          '**الكود المصدري والترخيص.** التطبيق مغلق المصدر؛ ولا يحتوي مستودع الملاحظات إلا على ملف README ونظام تتبع للمشكلات.',
          '**التحليلات وحركة الشبكة.** التطبيق مغلق المصدر ولم تدقّق PromptQuorum حركة الشبكة فيه، لذا فإن تدفقات البيانات المذكورة أعلاه هي رواية المطوّر والسياسة.',
          '**متطلبات أندرويد.** يحدد موقع المطوّر ودليله أندرويد 9 أو أحدث، والحد الأدنى على iOS هو 16.4. ولم تتحقق PromptQuorum من أيٍّ منهما على جهاز.',
          '**السجل.** التطبيق متاح منذ أقل من تسعة أشهر، مع أكثر من 5K من التنزيلات على Google Play وتقييم واحد على App Store الأمريكي؛ ولا تذكر المصادر التزاماً بالدعم.',
          '**ليس مناسباً لمن يحتاج نماذج ضخمة جداً على الهاتف.** النماذج التي تعمل على الجهاز صغيرة؛ والمهام الثقيلة تحتاج إلى حاسوب يمكن لتطبيق أندرويد الاتصال به عبر شبكتك.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS وأندرويد',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة مفتوحة المصدر دون اتصال مع أسئلة على المستندات داخل الجهاز واختبارات سرعة',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS وأندرويد',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر على الجهاز مع مكتبة نماذج خاصة به',
          },
          {
            'التطبيق': '[Off Grid](/ar/power-local-llm/off-grid-ai-review)',
            'المنصات': 'iOS وأندرويد وMac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئياً (Freemium) / MIT / AGPL-3.0',
            'الفرق الرئيسي': 'مجموعة ذكاء اصطناعي مفتوحة المصدر تعمل دون اتصال على الهواتف وأجهزة سطح المكتب',
          },
          {
            'التطبيق': '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)',
            'المنصات': 'iOS وأندرويد وMac',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر على الجهاز من فريق AI Edge في Google',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ فتأكد من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته. ومن بين هذه التطبيقات الأربعة، MemoryAI هو الوحيد المغلق المصدر.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'من يصنع MemoryAI؟',
            a: 'أليساندرو فاكيني، الذي ينشر باسم Facchinits؛ وتسمّي سياسة الخصوصية Facchinits بوصفه المسؤول عن معالجة البيانات.',
          },
          {
            q: 'هل يمكنني تعديل ما يتذكره الذكاء الاصطناعي؟',
            a: 'نعم. ميزة Agent Memory اختيارية، وتُخزَّن على الجهاز بكلماتك أنت، ويمكن عرض كل إدخال أو تعديله أو حذفه. وهي تحتاج إلى نموذج تضمين لتعمل.',
          },
          {
            q: 'هل يمكنني استخدام نماذجي الخاصة؟',
            a: 'نعم. يمكنك استيراد ملفات GGUF متوافقة من Hugging Face وتشغيلها على محرّك llama.cpp؛ ويشغّل محرّك LiteRT نموذج Gemma، وبحسب المطوّر أيضاً Qwen 2.5 1.5B وDeepSeek R1 Distill 1.5B وPhi-4 Mini بصيغة LiteRT.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'يدرج App Store أجهزة Mac بنظام macOS 13.3 أو أحدث ومعالج Apple M1 أو أحدث، لكنه يصف التطبيق بعبارة «مصمَّم لـ iPhone. غير مجرَّب على macOS»، ولا توجد نسخة منفصلة لسطح المكتب.',
          },
          {
            q: 'أين أبلّغ عن مشكلة؟',
            a: 'في [مستودع الملاحظات](https://github.com/alessandrofacchini/memoryai-feedback/issues) العام للمطوّر على GitHub، أو عبر البريد الإلكتروني للدعم المذكور في صفحة Google Play.',
          },
          {
            q: 'هل يغادر هاتفي أي شيء؟',
            a: 'نعم. تُرسل إحصاءات استخدام وتقارير أعطال دون محتوى المحادثات، إضافة إلى تنزيل النماذج والتحقق من التحديثات. أما بحث الويب والنسخ الاحتياطي ونموذج حاسوبك والإشعارات فلا ترسل المزيد إلا بعد تفعيلها.',
          },
          {
            q: 'أي نموذج يختاره MemoryAI لهاتفي؟',
            a: 'بحسب [صفحة النماذج](https://alessandrofacchini.github.io/memoryai/models/) لدى المطوّر: Gemma 4 E2B على هواتف أندرويد بأكثر من 8.5 غيغابايت من الذاكرة المُبلَغة وأجهزة iPhone بسعة 6 غيغابايت أو أكثر، وQwen 2.5 1.5B أو Qwen3 0.6B على الهواتف الأصغر، وQwen3.5 0.8B على بقية أجهزة iPhone.',
          },
          {
            q: 'هل يعمل الإدخال الصوتي دون اتصال؟',
            a: 'على iPhone يقول الدليل إن الإملاء يُتعرَّف عليه على الهاتف. وعلى أندرويد يستخدم التعرف على الكلام في النظام، وقد يعمل عبر الإنترنت.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'MemoryAI تطبيق دردشة مجاني للهاتف يعمل دون اتصال، يحتفظ على الجهاز بذاكرة قابلة للتعديل عن المستخدم ويوفّر رقابة أبوية، إضافة إلى أسئلة المستندات والصور والصوت دون لمس، وعلى أندرويد بحث ويب اختياري واتصال بنموذج على حاسوبك. ويجري تحديثه بنشاط، إذ صدر تحديث على Google Play قبل يومين من هذا التحقق. في المقابل، فهو مغلق المصدر وحديث ومحدود الانتشار ومقتصر على نماذج صغيرة على الهاتف نفسه، ولا يمكن التحقق من وعود الخصوصية في الشيفرة. يناسب من يريد هذه الميزات ويقبل تطبيقاً حديثاً مغلقاً؛ ومن يريد شيفرة قابلة للتدقيق يمكنه المقارنة مع [Private Mind](/ar/power-local-llm/private-mind-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[MemoryAI على App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — السعر وسجل الإصدارات والمتطلبات وبطاقة الخصوصية والوصف، جرى التحقق منها في 18 ديسمبر 2026.',
          '[MemoryAI على Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) — الوصف وملاحظات الإصدار وعدد التنزيلات وقسم أمان البيانات وتاريخ آخر تحديث، جرى التحقق منها في 18 ديسمبر 2026.',
          '[موقع MemoryAI](https://alessandrofacchini.github.io/memoryai/) — صفحة المنتج لدى المطوّر عن الاستخدام دون اتصال ووضع الأطفال والميزات، جرى التحقق منها في 18 ديسمبر 2026.',
          '[سياسة خصوصية MemoryAI](https://alessandrofacchini.github.io/memoryai-privacy/) — معالجة البيانات واستخدام الشبكة والأذونات وخدمات الأطراف الثالثة، آخر تحديث 4 ديسمبر 2026.',
          '[دليل مستخدم MemoryAI](https://alessandrofacchini.github.io/memoryai/guide/) و[صفحة النماذج](https://alessandrofacchini.github.io/memoryai/models/) — وصف المطوّر للإعداد والصوت ووضع الأطفال واختيار النموذج، جرى التحقق منهما في 18 ديسمبر 2026.',
          '[memoryai-feedback على GitHub](https://github.com/alessandrofacchini/memoryai-feedback) — نظام تتبع المشكلات العام للمطوّر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مجاني بترخيص MIT يعمل دون اتصال لـ iPhone وأندرويد.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لنظامي iOS وأندرويد.',
          '[مراجعة Off Grid](/ar/power-local-llm/off-grid-ai-review) — مجموعة ذكاء اصطناعي مفتوحة المصدر تعمل دون اتصال على الهواتف وأجهزة سطح المكتب.',
          '[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق Google المفتوح المصدر للذكاء الاصطناعي على الجهاز.',
          '[أفضل تطبيقات النماذج اللغوية المحلية لأندرويد في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — الدليل الأشمل لأندرويد.',
          '[أفضل تطبيقات النماذج اللغوية المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الدليل الأشمل لـ iPhone.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-zh.webp',
    title: 'MemoryAI 评测:适用于 iPhone 和 Android 的免费离线 AI 聊天应用',
    seoTitle: 'MemoryAI 评测:适用于手机的免费离线 AI 聊天应用',
    intro:
      'MemoryAI 是一款面向 iPhone 和 Android 的离线聊天应用,由意大利独立开发者 Alessandro Facchini(商号 Facchinits)开发。它通过 llama.cpp 和 Google LiteRT 两个引擎在手机上运行开放权重语言模型,2026 年 3 月 30 日首次在 App Store 上架。本评测依据应用商店页面、官网、用户手册和隐私政策,核实于 2026 年 12 月 18 日。',
    metaDescription:
      'MemoryAI 评测:面向 iPhone 和 Android 的免费闭源离线 AI 聊天应用,支持可编辑记忆、文档问答和可选网页搜索。介绍隐私与局限。',
    twitterDescription:
      'MemoryAI 评测:免费、闭源的 iPhone 和 Android 离线 AI 聊天应用——文档问答、可编辑的设备端记忆、免动手语音和家长控制。应用商店页面与隐私政策怎么说。',
    audience:
      '希望使用免费聊天应用在设备上运行语言模型的 iPhone 和 Android 用户,并且需要了解哪些内容保持离线、应用会向外发送什么,以及哪些内容来源并未确认。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'MemoryAI 评测',
    targetKeywords: [
      'memoryai 应用评测',
      'memoryai 离线私密 ai',
      '离线 ai 聊天应用 iphone android',
      '设备端 ai 代理记忆',
      '适合孩子的离线 ai 聊天应用',
      'gguf 导入 手机应用',
      'memoryai 与 private mind 对比',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI 是一款免费、无需账号的 iPhone 和 Android 离线聊天应用,具备可编辑的设备端记忆和 PIN 锁定的儿童模式。** 下载模型后无需联网即可聊天;不含聊天内容的使用统计和崩溃报告仍会离开手机。',
    quickAnswerTop: {
      zh: {
        question: 'MemoryAI 真的能离线运行并且免费吗?',
        answer:
          '根据商店页面和手册,核心功能确实如此:一次性下载模型后,聊天和文档问答可在手机上离线使用,没有广告和应用内购买。Android 上的听写可能联网,网页搜索为可选功能,不含聊天内容的使用统计和崩溃报告会被发送。',
        bullets: [
          '可在 [Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai) 和 [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) 免费获取。',
          '可与 Gemma、Qwen、Llama、Phi 和 DeepSeek 等 GGUF 和 LiteRT 模型聊天。',
          '可选的 Agent Memory,可查看、编辑和删除,另支持文档和图片提问。',
          '家长控制带 PIN、内容过滤器和锁定的模型。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'MemoryAI 是什么?', anchor: 'what-is-memoryai' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '如何开始使用', anchor: 'getting-started' },
      { label: '来源已确认的功能', anchor: 'key-features' },
      { label: '儿童模式', anchor: 'kid-mode' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '适合哪些人使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI 是一款闭源的 iPhone 和 Android 应用,在设备上保存可编辑的 Agent Memory,并提供文档问答、免动手语音和家长控制。',
          },
          {
            type: 'plain-terms',
            text: '安装应用,下载一次模型,之后无需账号即可聊天、对话,或针对你自己的 PDF 提问;它为你保存的可选记忆存放在手机上,你可以查看并删除。',
          },
        ],
        items: [
          '开发者:Alessandro Facchini,以 Facchinits 名义发布的个人开发者,除此之外背后没有公司,也没有公开的源代码。',
          '维护情况:Google Play 显示版本 1.0.89(2026 年 12 月 16 日更新),App Store 显示版本 1.0.66(2026 年 11 月 10 日发布),因此不适用项目停滞警告。',
          '传播范围:Google Play 显示 5K+ 次下载,美国区 App Store 仅有 1 个评分,公开记录仍然有限。',
          '平台:iPhone(iOS 16.4 或更高版本)和 Android 9 或更高版本;App Store 还列出搭载 Apple M1 或更新芯片的 Mac,并标注“未针对 macOS 验证”。Android 页面列出了一些 iPhone 页面没有提及的功能。',
          '语言:该应用提供英语、意大利语、德语、法语、西班牙语和葡萄牙语版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 App Store 和 Google Play 页面、开发者的官网、用户手册和隐私政策以及公开反馈仓库,核实于 2026 年 12 月 18 日。PromptQuorum 未安装、测试或跑分该应用。',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'MemoryAI 是什么?',
        content: [
          '**MemoryAI 是一款在手机上运行开放权重语言模型的移动聊天应用,而不是调用云端 AI 服务。** 应用内不附带模型:它会按手机内存选择首个模型,你也可以切换,或从 Hugging Face 导入兼容的 GGUF 文件。首次运行需要联网。提供两个推理引擎:用于 GGUF 模型的 llama.cpp,以及用于 LiteRT 格式模型的 Google LiteRT(MediaPipe)。开发者称 LiteRT 不限于 Gemma,还可运行 Qwen 2.5 1.5B、DeepSeek R1 Distill 1.5B 和 Phi-4 Mini。',
          'App Store 页面在美国、日本和韩国区名为“MemoryAI: Offline Private AI”,在德国名为“MemoryAI: Private Offline-KI”,在巴西和西班牙名为“MemoryAI: Chat IA Offline”;Google Play 包名为 com.ts.memoryai。“Agent Memory”是这款应用的功能,不是单独的产品。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**MemoryAI 通过两大手机应用商店安装;不提供桌面版、源代码或旁加载文件。** 下方两个商店链接均为开发者网站和应用商店页面所使用的链接。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'iPhone',
            '获取方式': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586)(iOS 16.4 或更高版本,200.4 MB)',
          },
          {
            '平台': 'Android',
            '获取方式': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            '平台': '网站',
            '获取方式': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            '平台': '用户手册',
            '获取方式': '[MemoryAI 手册](https://alessandrofacchini.github.io/memoryai/guide/)(介绍 Android 版 1.0.85,并注明 iPhone 的差异)',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/)(英文和意大利文;2026 年 12 月 4 日更新)',
          },
          {
            '平台': '问题反馈',
            '获取方式': '[GitHub issues](https://github.com/alessandrofacchini/memoryai-feedback/issues)(仅限反馈,无源代码)',
          },
        ],
        note: '页面所列版本:Android 为 1.0.89(Google Play,2026 年 12 月 16 日更新),iOS 为 1.0.66(App Store,2026 年 11 月 10 日发布)。开发者官网和手册给出的最低要求是 Android 9。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '如何开始使用',
        content: [
          '**设置顺序遵循应用商店页面中的描述;PromptQuorum 并未实际执行这些步骤。**',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '从 App Store 或 Google Play 下载 MemoryAI;页面称无需账号,且手机应有 4 GB 或更多内存。',
          },
          {
            title: '在 Wi-Fi 下下载模型',
            whyItMatters: '手册称应用按手机内存选择模型:报告内存超过 8.5 GB 的 Android 手机以及 6 GB 及以上的 iPhone 使用 Gemma 4 E2B(2.58 GB);4.5 到 8.5 GB 的 Android 手机使用 Qwen 2.5 1.5B(1.6 GB);更小的 Android 手机使用 Qwen3 0.6B(397 MB);其他 iPhone 使用 Qwen3.5 0.8B(765 MB)。连接 Wi-Fi 时下载自动开始,中断后可续传。商店页面称模型为 0.3 到 4 GB,手册称最大约 6 GB。',
          },
          {
            title: '聊天或对话',
            whyItMatters: '打字、听写或开启连续语音模式。手册称,Android 上的听写使用 Android 语音识别,可能联网;Voice Mode 需要出厂内存至少 6 GB 的手机;iPhone 上的听写在手机上识别。',
          },
          {
            title: '添加文档或图片',
            whyItMatters: '在消息中附加一个 PDF 或文本文件,把需要反复提问的文件加入文档库(需要嵌入模型),或使用带 Vision 标签的模型选择照片。',
          },
          {
            title: '可选:开启 Agent Memory',
            whyItMatters: '默认关闭,并且需要一个嵌入模型;开启后,你可以打开、编辑或删除它已存储的内容。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: [
          '**以下各项均来自应用商店描述、开发者手册或隐私政策。**',
        ],
        items: [
          '**两个引擎与自定义模型。** 可按模型选择 llama.cpp 或 Google 的 MediaPipe/LiteRT,从 Hugging Face 导入任何兼容的 GGUF 文件,为受限模型保存 Hugging Face 令牌,暂停和恢复下载,并按模型调整 temperature、top-k、top-p 和最大 token 数。',
          '**Agent Memory。** 可选;AI 会以你自己的话把你告诉它的内容存储在设备上,你可以查看、编辑或删除每一条记忆。1.0.52 版本的更新说明称,诸如“写一封邮件”之类的请求不再被保存为记忆。',
          '**文档与图片。** 可就 PDF、TXT、Markdown 文件提问,用视觉模型分析图片(可同时多张),并通过 Google ML Kit 识别照片中的文字。手册称附件最多读取前 120,000 个字符,扫描版或加密的 PDF 无法读取。',
          '**语音。** 支持语音输入、朗读和免动手的连续模式。手册称,Android 上的听写使用系统语音识别,可能联网;iPhone 上在手机本地识别。',
          '**日常工具。** 聊天搜索、20 个角色模板、以每秒 token 数计的速度基准测试、上下文窗口显示、显示已加载模型运行在 GPU 还是 CPU 上的界面,以及备份(Android 上到 Google Drive,iPhone 上到 iCloud)。',
          '**网页搜索(可选,默认关闭)。** Android 页面列出:在设置中开启后,在聊天中点击地球图标,应用会搜索并附来源作答。隐私政策称消息内容会发送给 You.com,若其无响应则发送给 Wikipedia。',
          '**工具与操作。** Android 页面提到在 Qwen3.5 模型上提供计算器和时钟。当前版本的 Google Play 更新说明新增需点击确认的日历事件和闹钟(llama.cpp 引擎,带 Tools 标签的模型)。',
          '**使用电脑上的更大模型(Android)。** 应用可使用你自己网络中 PC 或 Mac 上由 Ollama 或 LM Studio 提供的模型;手册称 iPhone 版没有此功能。',
        ],
        note: '两家商店的描述不同:Google Play 文字提到网页搜索、工具和电脑连接,App Store 文字没有。以实际安装的版本为准。',
      },
      kidMode: {
        id: 'kid-mode',
        title: '儿童模式',
        content: [
          '**应用提供 PIN 保护的儿童模式,商店描述将其作为重点功能。** 以下内容来自这些描述、开发者官网和手册以及隐私政策;PromptQuorum 未测试该模式的可靠程度。',
        ],
        items: [
          '**家长 PIN。** 家长设置四位数 PIN。手册提醒,应用无法显示或重置忘记的 PIN,连续输错五次须等待一分钟。',
          '**锁定模型。** 当前模型固定不变,手册称模型和设置页面只有输入 PIN 才能打开。',
          '**内容过滤。** 含不安全词语的提问会收到固定回复,让孩子去找家长或老师,安全提示词引导适龄回答。',
          '**导入警告。** 在未经验证的导入模型于该模式下运行之前,应用会发出警告。',
          '**家长解锁。** 可在聊天界面临时打开设置和文档,而不会结束该模式。',
          '**无通知。** 据隐私政策,儿童模式开启期间通知处于关闭状态,关闭该模式后将恢复家长的选择。政策还称,该模式下仍可能收集使用统计和崩溃报告。',
          '**功能缩减。** 手册和官网称,该模式下不提供文件、照片、麦克风和网页搜索,Agent Memory 关闭,只列出学习类和实用类助手。',
          '**局限。** 开发者称该模式只能减少、不能消除不安全内容,手机上已有的聊天仍在列表中。Google Play 将应用评为“Teen”,App Store 为 13 岁以上。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**聊天、文档和记忆默认存储在设备上,开发者称没有接收你内容的服务器。** Google Play 的数据安全部分声明不与第三方共享数据,可能收集应用内活动、应用信息和性能数据以及设备或其他 ID,传输时加密。App Store 隐私标签列出用于分析的搜索历史、设备 ID 和产品交互,以及用于功能的设备 ID、崩溃和性能数据,均标注为未与你关联。',
          '[隐私政策](https://alessandrofacchini.github.io/memoryai-privacy/)(2026 年 12 月 4 日更新)列出了会使用网络的项目:发送到 TelemetryDeck 的使用统计(关联应用生成的随机标识符,以哈希形式发送)、发送到 Sentry 的崩溃报告、从 Hugging Face 下载模型(Android 上的首个模型也可能通过 Google Play)、Google ML Kit 发送给 Google 的技术使用数据,以及更新检查。仅在你开启时才有:网页搜索、备份到 Google Drive 或 iCloud、使用你自己电脑上的模型(聊天和文件会发送到该电脑)和通知。1.0.70 起通知使用 Firebase Cloud Messaging;更早的版本(包括 iPhone 版 1.0.66)使用 OneSignal,它还会收到该随机标识符和最近加载的模型名称。Google Analytics for Firebase 仅在 1.0.55 之前的 Android 版本上经同意后运行。政策还说明,应用默认不加密本地数据,而是依靠设备自身的保护,例如设备加密和锁屏。',
          '商店描述写明“无应用内购买”,开发者也向 PromptQuorum 确认没有。App Store 文字还称“无追踪”,但这并不表示没有任何数据离开手机,上述统计和崩溃报告仍会发送。',
        ],
        callouts: [
          {
            type: 'note',
            text: '该应用为闭源,因此这些说法均无法通过代码核查,PromptQuorum 也未审计其网络流量。处理机密数据的人,或为孩子配置家长控制的人,应在自己的设备上核实其行为。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'MemoryAI 的开发者 Alessandro Facchini 于 2026 年 10 月 19 日查看了本评测草稿,并发来以下说明,描述的是当时的应用。此处按开发者原话呈现,不代表 PromptQuorum 的独立编辑评价。同一消息中关于购买、数据流向、引擎和 Android 版本的更正已纳入本评测:',
          '“我做 MemoryAI,是为了那些想要 AI 助手、却不想把自己的话交给服务器的人。模型下载完成后,它无需联网即可回答,对话也留在手机上。',
          '它由两个理念塑造。第一是看得见的记忆:应用可以用你自己的话记住你告诉它的内容,你可以随时打开这份记忆,修改或删除它。第二是家庭使用:儿童模式把模型和设置锁在家长 PIN 之后,并让回复适合孩子的年龄。',
          '它免费,无需账号,没有广告,支持六种语言。我在意大利与一个小团队一起开发它,两位测试人员会在真实的 Android 手机和 iPhone 上试用新版本。接下来的计划:让模型在手机上使用的工具(目前在测试中),以及在 iPhone 上实现 Android 用户已经拥有的更快的首次回答。”',
        ],
        note: '— Alessandro Facchini,开发者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**想要一个无需云账号就能记住自己的手机助手的人。** Agent Memory 存储在本地,且可编辑。',
          '**想要面向孩子的离线聊天的家长。** 应用包含家长控制,但其强度未经验证。',
          '**想要私密地查询自己的 PDF 和照片的人。** 已包含文档和图片提问。',
          '**喜欢自带模型的用户。** GGUF 导入和两个引擎适合已经有喜爱模型的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**实际使用性能。** PromptQuorum 没有运行该应用,因此速度、耗电、回答质量以及家长控制的真实效果均未评估。',
          '**源代码与许可证。** 该应用为闭源;反馈代码仓库仅包含 README 和问题追踪器。',
          '**数据分析与网络流量。** 该应用为闭源,PromptQuorum 未审计其网络流量,因此上述数据流来自开发者和隐私政策的说明。',
          '**Android 要求。** 开发者官网和手册称需要 Android 9 或更高版本,iOS 最低为 16.4。PromptQuorum 未在设备上核实。',
          '**历史记录。** 应用上架不到九个月,Google Play 下载 5K+,美国区 App Store 有 1 个评分;资料中没有支持承诺。',
          '**不适合需要在手机上运行超大模型的用户。** 在设备上运行的模型较小;更重的任务需要电脑,Android 版可通过你的网络连接电脑。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源离线聊天,支持设备端文档问答和基准测试',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源设备端聊天客户端,自带模型库',
          },
          {
            '应用': '[Off Grid](/zh/power-local-llm/off-grid-ai-review)',
            '平台': 'iOS、Android、Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / MIT / AGPL-3.0',
            '主要区别': '覆盖手机和桌面的开源离线 AI 套件',
          },
          {
            '应用': '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)',
            '平台': 'iOS、Android、Mac',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '来自 Google AI Edge 团队的开源设备端应用',
          },
        ],
        note: '竞品信息变化频繁;请在各应用自己的页面上确认其当前价格、许可证和平台。这四款应用中,MemoryAI 是唯一闭源的。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MemoryAI 是谁开发的?',
            a: 'Alessandro Facchini,以 Facchinits 名义发布;隐私政策将 Facchinits 列为数据控制者。',
          },
          {
            q: '我可以编辑 AI 记住的内容吗?',
            a: '可以。Agent Memory 为可选功能,以你自己的话存储在设备上,每一条都可以查看、编辑或删除。它需要一个嵌入模型才能工作。',
          },
          {
            q: '我可以使用自己的模型吗?',
            a: '可以。你可以从 Hugging Face 导入兼容的 GGUF 文件,并在 llama.cpp 引擎上运行;LiteRT 引擎可运行 Gemma,据开发者称还能运行 LiteRT 格式的 Qwen 2.5 1.5B、DeepSeek R1 Distill 1.5B 和 Phi-4 Mini。',
          },
          {
            q: '它能在 Mac 上使用吗?',
            a: 'App Store 列出运行 macOS 13.3 或更高版本、搭载 Apple M1 或更新芯片的 Mac,但将应用标注为“为 iPhone 设计。未针对 macOS 验证”,并且没有单独的桌面版。',
          },
          {
            q: '在哪里报告问题?',
            a: '可在开发者位于 GitHub 的公开[反馈代码仓库](https://github.com/alessandrofacchini/memoryai-feedback/issues)中提交,或通过 Google Play 页面上的支持邮箱联系。',
          },
          {
            q: '有数据会离开我的手机吗?',
            a: '有。不含聊天内容的使用统计和崩溃报告会被发送,另有模型下载和更新检查。网页搜索、备份、电脑上的模型和通知只有开启后才会发送更多数据。',
          },
          {
            q: 'MemoryAI 会为我的手机选择哪个模型?',
            a: '开发者的[模型页面](https://alessandrofacchini.github.io/memoryai/models/)显示:报告内存超过 8.5 GB 的 Android 手机和 6 GB 及以上的 iPhone 使用 Gemma 4 E2B,较小的 Android 手机使用 Qwen 2.5 1.5B 或 Qwen3 0.6B,其他 iPhone 使用 Qwen3.5 0.8B。',
          },
          {
            q: '语音输入可以离线使用吗?',
            a: '手册称 iPhone 上的听写在手机本地识别。Android 使用系统语音识别,可能联网。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'MemoryAI 是一款免费的离线手机聊天应用,在设备上保存可编辑的用户记忆并提供家长控制,另有文档与图片问答、免提语音,Android 版还有可选网页搜索和连接自己电脑模型的功能。它更新活跃,本次核实前两天刚在 Google Play 更新。不足是:闭源、上架时间短、用户量小、手机端只能运行小模型,隐私说法无法通过代码核实。适合需要这些功能且能接受年轻闭源应用的读者;重视代码可审计的读者可比较 [Private Mind](/zh/power-local-llm/private-mind-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 MemoryAI](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — 价格、版本历史、系统要求、隐私标签和描述,核实于 2026 年 12 月 18 日。',
          '[Google Play 上的 MemoryAI](https://play.google.com/store/apps/details?id=com.ts.memoryai) — 描述、更新说明、下载量、数据安全部分和更新日期,核实于 2026 年 12 月 18 日。',
          '[MemoryAI 官网](https://alessandrofacchini.github.io/memoryai/) — 开发者关于离线使用、儿童模式和功能的产品页面,核实于 2026 年 12 月 18 日。',
          '[MemoryAI 隐私政策](https://alessandrofacchini.github.io/memoryai-privacy/) — 数据处理、网络使用、权限和第三方服务,最后更新于 2026 年 12 月 4 日。',
          '[MemoryAI 用户手册](https://alessandrofacchini.github.io/memoryai/guide/)和[模型页面](https://alessandrofacchini.github.io/memoryai/models/) — 开发者关于设置、语音、儿童模式和模型选择的说明,核实于 2026 年 12 月 18 日。',
          '[GitHub 上的 memoryai-feedback](https://github.com/alessandrofacchini/memoryai-feedback) — 开发者的公开问题追踪器。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 适用于 iPhone 和 Android 的免费、MIT 许可的离线聊天应用。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 适用于 iOS 和 Android 的免费开源设备端聊天客户端。',
          '[Off Grid 评测](/zh/power-local-llm/off-grid-ai-review) — 覆盖手机和桌面的开源离线 AI 套件。',
          '[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 的开源设备端 AI 应用。',
          '[2026 年 Android 最佳本地大模型应用](/zh/power-local-llm/best-local-llm-apps-android-2026) — 更全面的 Android 应用盘点。',
          '[2026 年 iPhone 最佳本地大模型应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的 iPhone 应用盘点。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-19',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/memoryai-review-hero-ko.webp',
    title: 'MemoryAI 리뷰: iPhone·Android용 무료 오프라인 AI 채팅 앱',
    seoTitle: 'MemoryAI 리뷰: 무료 오프라인 AI 채팅 앱',
    intro:
      'MemoryAI는 이탈리아의 독립 개발자 Alessandro Facchini(상호 Facchinits)가 만든 iPhone·Android용 오프라인 채팅 앱입니다. llama.cpp와 Google의 LiteRT 두 엔진으로 오픈 웨이트 언어 모델을 휴대폰에서 실행하며, 2026년 3월 30일 App Store에 처음 출시되었습니다. 이 리뷰는 스토어 게재 정보, 웹사이트, 사용 설명서, 개인정보 처리방침을 2026년 12월 18일에 확인한 내용입니다.',
    metaDescription:
      'MemoryAI 리뷰: iPhone·Android용 무료 비공개 소스 오프라인 AI 채팅 앱. 편집 가능한 메모리, 문서 질의응답, 선택형 웹 검색과 개인정보를 정리했습니다.',
    twitterDescription:
      'MemoryAI 리뷰: 문서 Q&A, 편집 가능한 온디바이스 메모리, 핸즈프리 음성, 자녀 보호 기능을 갖춘 iPhone·Android용 무료 비공개 소스 오프라인 AI 채팅 앱. 스토어 게재 정보와 개인정보 처리방침의 내용을 다룹니다.',
    audience:
      '기기에서 언어 모델을 실행하는 무료 채팅 앱을 찾는 iPhone·Android 이용자로, 무엇이 오프라인에 머무는지, 무엇을 외부로 보내는지, 출처가 무엇을 확인해 주지 않는지 알아야 하는 분들.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'MemoryAI 리뷰',
    targetKeywords: [
      'memoryai 앱 리뷰',
      'memoryai 오프라인 프라이빗 ai',
      '오프라인 ai 채팅 앱 아이폰 안드로이드',
      '온디바이스 ai 에이전트 메모리',
      '어린이용 오프라인 ai 채팅 앱',
      'gguf 가져오기 모바일 앱',
      'memoryai private mind 비교',
    ],
    current_models_mentioned: ['Gemma', 'Llama', 'Phi', 'Qwen', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'Android', 'Apple M1'],
    leadAnswerBlock:
      '**MemoryAI는 계정 없이 쓰는 iPhone·Android용 무료 오프라인 채팅 앱으로, 편집 가능한 온디바이스 메모리와 PIN으로 잠그는 키즈 모드를 갖췄습니다.** 모델을 내려받은 뒤에는 인터넷 없이 대화하지만, 채팅 내용이 없는 사용 통계와 오류 보고서는 전송됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'MemoryAI는 정말 오프라인으로 실행되며 무료입니까?',
        answer:
          '게재 정보와 설명서에 따르면 핵심 기능은 그렇습니다. 모델을 한 번 내려받으면 채팅과 문서 질문이 휴대폰에서 오프라인으로 작동하며 광고와 인앱 구매가 없습니다. Android 받아쓰기는 온라인으로 처리될 수 있고, 웹 검색은 선택 사항이며, 채팅 내용이 없는 사용 통계와 오류 보고서는 전송됩니다.',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)와 [App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586)에서 무료.',
          'Gemma, Qwen, Llama, Phi, DeepSeek 같은 GGUF·LiteRT 모델로 채팅할 수 있습니다.',
          '이용자가 보고, 편집하고, 삭제할 수 있는 선택형 Agent Memory와 문서·이미지 질문.',
          'PIN, 콘텐츠 필터, 잠긴 모델을 갖춘 자녀 보호 기능.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'MemoryAI란 무엇인가?', anchor: 'what-is-memoryai' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인되는 기능', anchor: 'key-features' },
      { label: '키즈 모드', anchor: 'kid-mode' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MemoryAI는 편집 가능한 Agent Memory를 기기에 보관하고 문서 질문, 핸즈프리 음성, 자녀 보호 기능을 더한 비공개 소스 iPhone·Android 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 한 번 내려받으면 계정 없이 채팅하고, 대화하고, 내 PDF에 대해 질문할 수 있습니다. 앱이 이용자에 관해 보관하는 선택형 메모리는 휴대폰에 저장되며, 직접 읽고 삭제할 수 있습니다.',
          },
        ],
        items: [
          '개발자: Facchinits라는 이름으로 배포하는 개인 개발자 Alessandro Facchini이며, 그 외에 뒤에 있는 회사는 없고 공개된 소스 코드도 없습니다.',
          '유지보수: Google Play에는 버전 1.0.89(2026년 12월 16일 업데이트), App Store에는 버전 1.0.66(2026년 11월 10일 출시)이 표시되므로 방치된 프로젝트 경고는 해당되지 않습니다.',
          '이용 규모: Google Play는 5K+ 다운로드, 미국 App Store는 평점 1건이어서 공개된 이력이 아직 적습니다.',
          '플랫폼: iPhone(iOS 16.4 이상)과 Android 9 이상. App Store에는 Apple M1 이상 Mac도 표시되지만 "macOS용으로 검증되지 않음"으로 표시됩니다. Android 게재 정보에는 iPhone 게재 정보에 없는 기능이 있습니다.',
          '언어: 앱은 영어, 이탈리아어, 독일어, 프랑스어, 스페인어, 포르투갈어로 제공됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 App Store와 Google Play 게재 정보, 개발자의 웹사이트·사용 설명서·개인정보 처리방침, 공개 피드백 저장소를 근거로 하며 2026년 12월 18일에 확인했습니다. PromptQuorum은 앱을 설치, 테스트, 벤치마크하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-memoryai',
        title: 'MemoryAI란 무엇인가?',
        content: [
          '**MemoryAI는 클라우드 AI 서비스를 호출하지 않고 오픈 웨이트 언어 모델을 휴대폰에서 실행하는 모바일 채팅 앱입니다.** 앱에는 모델이 들어 있지 않습니다. 휴대폰 메모리에 맞춰 첫 모델을 골라 주며, 다른 모델로 바꾸거나 Hugging Face의 호환 GGUF 파일을 가져올 수 있습니다. 첫 실행에는 네트워크 연결이 필요합니다. 추론 엔진은 GGUF 모델용 llama.cpp와 LiteRT 형식 모델용 Google LiteRT(MediaPipe) 두 가지입니다. 개발자에 따르면 LiteRT는 Gemma에 한정되지 않고 Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B, Phi-4 Mini도 실행합니다.',
          'App Store 게재명은 미국·일본·한국에서 "MemoryAI: Offline Private AI", 독일에서 "MemoryAI: Private Offline-KI", 브라질과 스페인에서 "MemoryAI: Chat IA Offline"이며, Google Play 패키지는 com.ts.memoryai입니다. "Agent Memory"는 이 앱의 기능이며 별도 제품이 아닙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**MemoryAI는 두 모바일 스토어에서 설치하며, 데스크톱 빌드, 소스 코드, 사이드로드 파일은 제공되지 않습니다.** 아래 두 스토어 링크는 개발자의 사이트와 게재 정보가 사용하는 것입니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'iPhone',
            '받는 곳': '[App Store](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586)(iOS 16.4 이상, 200.4 MB)',
          },
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.ts.memoryai)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[alessandrofacchini.github.io/memoryai](https://alessandrofacchini.github.io/memoryai/)',
          },
          {
            '플랫폼': '사용 설명서',
            '받는 곳': '[MemoryAI 설명서](https://alessandrofacchini.github.io/memoryai/guide/)(Android 앱 1.0.85 기준, iPhone과의 차이 표기)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[memoryai-privacy](https://alessandrofacchini.github.io/memoryai-privacy/)(영어·이탈리아어, 2026년 12월 4일 업데이트)',
          },
          {
            '플랫폼': '버그 신고',
            '받는 곳': '[GitHub 이슈](https://github.com/alessandrofacchini/memoryai-feedback/issues) (피드백 전용, 소스 코드 없음)',
          },
        ],
        note: '게재 버전은 Android 1.0.89(Google Play, 2026년 12월 16일 업데이트)와 iOS 1.0.66(App Store, 2026년 11월 10일 출시)입니다. 개발자의 웹사이트와 설명서는 최소 요구 사항을 Android 9 이상으로 안내합니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**설정은 스토어 게재 정보에 설명된 순서를 따른 것이며, PromptQuorum은 이 단계를 직접 실행하지 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: 'App Store 또는 Google Play에서 MemoryAI를 내려받습니다. 게재 정보에는 계정이 필요 없으며 휴대폰 RAM이 4 GB 이상이어야 한다고 되어 있습니다.',
          },
          {
            title: 'Wi-Fi에서 모델 내려받기',
            whyItMatters: '설명서에 따르면 앱은 휴대폰 메모리에 따라 모델을 고릅니다. RAM이 8.5 GB를 넘는 Android 폰과 6 GB 이상 iPhone은 Gemma 4 E2B(2.58 GB), 4.5~8.5 GB Android는 Qwen 2.5 1.5B(1.6 GB), 더 작은 Android는 Qwen3 0.6B(397 MB), 그 밖의 iPhone은 Qwen3.5 0.8B(765 MB)입니다. Wi-Fi에서는 다운로드가 자동으로 시작되고 끊겨도 이어받습니다. 스토어 게재 정보는 모델 크기를 0.3~4 GB, 설명서는 약 6 GB까지로 안내합니다.',
          },
          {
            title: '채팅 또는 대화',
            whyItMatters: '입력하거나 받아쓰거나 연속 음성 모드를 켭니다. 설명서에 따르면 Android 받아쓰기는 Android 음성 인식을 사용해 온라인으로 처리될 수 있으며, Voice Mode는 RAM 6 GB 이상으로 판매된 휴대폰이 필요합니다. iPhone에서는 휴대폰에서 인식합니다.',
          },
          {
            title: '문서나 이미지 추가',
            whyItMatters: '메시지에 PDF나 텍스트 파일 하나를 첨부하거나, 반복해서 물을 파일을 문서 저장소에 추가하거나(임베딩 모델 필요), Vision 표시가 있는 모델로 사진을 고릅니다.',
          },
          {
            title: '필요하면 Agent Memory 켜기',
            whyItMatters: '기본값은 꺼짐이며 임베딩 모델이 필요합니다. 켜면 저장된 내용을 열어 보고, 편집하고, 삭제할 수 있습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 스토어 설명, 개발자의 설명서, 개인정보 처리방침에 근거합니다.**',
        ],
        items: [
          '**두 엔진과 사용자 지정 모델.** 모델별로 llama.cpp 또는 Google의 MediaPipe/LiteRT를 선택하고, Hugging Face의 호환 GGUF 파일을 가져오며, 제한 접근 모델용 Hugging Face 토큰을 저장하고, 다운로드를 일시 중지·재개하며, 모델별로 temperature, top-k, top-p, 최대 토큰 수를 조절할 수 있습니다.',
          '**Agent Memory.** 선택 사항이며, AI가 이용자가 말한 내용을 이용자 자신의 표현으로 기기에 저장하고, 각 메모리를 보고 편집하거나 삭제할 수 있습니다. 1.0.52 노트에는 "이메일 써 줘" 같은 요청은 더 이상 메모리로 저장되지 않는다고 되어 있습니다.',
          '**문서와 이미지.** PDF, TXT, Markdown 파일에 대한 질문, 비전 모델을 통한 이미지 분석(여러 장 동시), Google ML Kit를 통한 사진 속 글자 인식을 지원합니다. 설명서에 따르면 첨부 파일은 앞부분 최대 120,000자까지 읽으며, 스캔본이나 암호가 걸린 PDF는 읽을 수 없습니다.',
          '**음성.** 음성 입력, 소리 내어 읽기, 핸즈프리 연속 모드를 지원합니다. 설명서에 따르면 Android 받아쓰기는 Android 음성 인식을 사용해 온라인으로 처리될 수 있고, iPhone에서는 휴대폰에서 인식합니다.',
          '**일상 도구.** 채팅 검색, 페르소나 템플릿 20개, 초당 토큰 수로 보여 주는 속도 벤치마크, 컨텍스트 윈도우 표시, 불러온 모델이 GPU와 CPU 중 어디서 실행되는지 보여 주는 화면, Android의 Google Drive 또는 iPhone의 iCloud 백업.',
          '**웹 검색(선택, 기본값 꺼짐).** Android용으로 안내됩니다. 설정에서 켠 뒤 채팅의 지구본을 누르면 검색해 출처와 함께 답합니다. 개인정보 처리방침에 따르면 메시지의 문구가 You.com으로, 응답이 없으면 Wikipedia로 전송됩니다.',
          '**도구와 작업.** Android 게재 정보는 Qwen3.5 모델의 계산기와 시계를 언급합니다. 현재 버전의 Google Play 노트는 탭으로 확인하는 캘린더 일정과 알람을 추가했습니다(llama.cpp 엔진, Tools 표시 모델).',
          '**내 컴퓨터의 더 큰 모델(Android).** 내 네트워크의 PC나 Mac에서 Ollama 또는 LM Studio가 제공하는 모델을 사용할 수 있습니다. 설명서에 따르면 iPhone 앱에는 이 기능이 없습니다.',
        ],
        note: '두 스토어 설명은 서로 다릅니다. Google Play 문구는 웹 검색, 도구, 컴퓨터 연결을 언급하지만 App Store 문구에는 없습니다. 설치한 버전이 최종 기준입니다.',
      },
      kidMode: {
        id: 'kid-mode',
        title: '키즈 모드',
        content: [
          '**앱은 PIN으로 보호되는 어린이용 모드를 제공하며, 스토어 설명은 이를 주요 기능으로 소개합니다.** 아래 내용은 그 설명, 개발자의 웹사이트와 설명서, 개인정보 처리방침에 근거합니다. PromptQuorum은 이 모드가 얼마나 견고한지 테스트하지 않았습니다.',
        ],
        items: [
          '**부모 PIN.** 부모가 네 자리 PIN을 설정합니다. 설명서는 잊은 PIN을 앱에서 보여 주거나 재설정할 수 없고, 다섯 번 틀리면 1분을 기다려야 한다고 안내합니다.',
          '**모델 잠금.** 사용 중인 모델이 고정되며, 설명서에 따르면 모델 탭과 설정 탭은 PIN이 있어야 열립니다.',
          '**콘텐츠 필터.** 안전하지 않은 단어가 있는 질문에는 부모나 선생님께 물어보라는 고정 답변이 나오고, 안전 프롬프트가 연령에 맞는 답변을 유도합니다.',
          '**가져오기 경고.** 검증되지 않은 가져온 모델이 이 모드에서 실행되기 전에 앱이 경고합니다.',
          '**부모 잠금 해제.** 모드를 끝내지 않고 채팅 화면에서 설정과 문서를 잠시 열 수 있습니다.',
          '**알림 없음.** 개인정보 처리방침에 따르면 키즈 모드가 켜져 있는 동안 알림은 꺼지며, 모드를 끄면 부모의 선택으로 돌아갑니다. 정책은 이 모드에서도 사용 통계와 오류 보고서가 수집될 수 있다고 덧붙입니다.',
          '**기능 제한.** 설명서와 웹사이트에 따르면 파일, 사진, 마이크, 웹 검색이 제공되지 않고 Agent Memory는 꺼지며 학습·유틸리티 도우미만 표시됩니다.',
          '**한계.** 개발자는 이 모드가 안전하지 않은 콘텐츠를 줄이지만 없애지는 못한다고 밝히며, 이미 있던 채팅은 목록에 남습니다. Google Play 등급은 "Teen", App Store는 13세 이상입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**채팅, 문서, 메모리는 기본적으로 기기에 저장되며, 개발자는 콘텐츠를 받는 서버가 없다고 밝힙니다.** Google Play 데이터 보안 항목에는 제3자와 공유하는 데이터가 없고, 앱 활동, 앱 정보 및 성능, 기기 또는 기타 ID가 수집될 수 있으며 전송 중 암호화된다고 되어 있습니다. App Store 개인정보 라벨은 분석용으로 검색 기록, 기기 ID, 제품 상호작용을, 기능용으로 기기 ID, 오류 및 성능 데이터를 열거하며 모두 사용자와 연결되지 않는다고 표시합니다.',
          '2026년 12월 4일 업데이트된 [개인정보 처리방침](https://alessandrofacchini.github.io/memoryai-privacy/)은 네트워크를 쓰는 항목을 열거합니다. TelemetryDeck으로 가는 사용 통계(앱의 무작위 식별자를 해시로 전송), Sentry로 가는 오류 보고서, Hugging Face의 모델 다운로드(Android의 첫 모델은 Google Play 경유 가능), Google ML Kit가 Google에 보내는 기술 사용 데이터, 업데이트 확인입니다. 켠 경우에만 웹 검색, Google Drive 또는 iCloud 백업, 내 컴퓨터의 모델(채팅과 파일이 그 컴퓨터로 전송), 알림이 사용됩니다. 알림은 1.0.70부터 Firebase Cloud Messaging을 쓰며, iPhone 1.0.66을 포함한 이전 버전은 OneSignal을 사용해 그 무작위 식별자와 마지막으로 불러온 모델 이름도 전달됩니다. Google Analytics for Firebase는 1.0.55 이전 Android 버전에서 동의한 경우에만 작동했습니다. 방침은 앱이 기본적으로 로컬 데이터를 암호화하지 않으며 기기 암호화와 화면 잠금 같은 기기 자체의 보호에 의존한다고도 밝힙니다.',
          '스토어 설명에는 "인앱 구매 없음"이라고 되어 있고 개발자도 PromptQuorum에 없다고 확인했습니다. App Store 문구에는 "추적 없음"도 있지만, 위의 통계와 오류 보고서는 전송되므로 휴대폰에서 아무것도 나가지 않는다는 뜻은 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 앱은 소스 코드가 공개되어 있지 않아 위 주장은 어느 것도 코드에서 확인할 수 없으며, PromptQuorum은 네트워크 트래픽을 감사하지 않았습니다. 기밀 데이터를 다루는 분이나 자녀 보호 기능을 설정하는 분은 본인 기기에서 동작을 직접 확인해야 합니다.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'MemoryAI 개발자 Alessandro Facchini는 2026년 10월 19일 이 리뷰 초안을 확인하고 당시 앱을 설명하는 아래 글을 보냈습니다. 개발자 본인의 말로 소개하며 PromptQuorum의 독립적인 편집 평가가 아닙니다. 같은 메시지의 구매, 데이터 흐름, 엔진, Android 버전에 관한 정정은 이 리뷰에 반영했습니다.',
          '"저는 자신의 말을 서버에 넘기지 않고 AI 어시스턴트를 쓰고 싶은 사람들을 위해 MemoryAI를 만들었습니다. 모델을 내려받고 나면 인터넷 연결 없이 답하며, 대화는 휴대폰에 남습니다.',
          '이 앱을 이루는 아이디어는 두 가지입니다. 첫째는 눈으로 볼 수 있는 메모리입니다. 앱은 여러분이 말한 내용을 여러분 자신의 표현으로 기억할 수 있고, 그 메모리를 언제든 열어 고치거나 삭제할 수 있습니다. 둘째는 가족 사용입니다. 키즈 모드는 모델과 설정을 부모 PIN 뒤에 잠그고 답변을 나이에 맞게 유지합니다.',
          '무료이며 계정과 광고가 없고 6개 언어를 지원합니다. 저는 이탈리아에서 작은 팀과 함께 개발하고 있으며, 테스터 두 명이 실제 Android 폰과 iPhone에서 새 빌드를 시험합니다. 다음 계획은 모델이 휴대폰에서 쓸 수 있는 도구(현재 테스트 중)와, Android 사용자가 이미 누리는 더 빠른 첫 답변을 iPhone에도 제공하는 것입니다."',
        ],
        note: '— Alessandro Facchini, 개발자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**클라우드 계정 없이 자신을 기억하는 휴대폰 어시스턴트를 원하는 분.** Agent Memory는 로컬에 저장되며 편집할 수 있습니다.',
          '**아이가 쓸 오프라인 채팅을 원하는 부모.** 자녀 보호 기능이 포함되어 있지만 그 강도는 검증되지 않았습니다.',
          '**자신의 PDF와 사진에 대해 비공개로 질문하고 싶은 분.** 문서·이미지 질문이 포함되어 있습니다.',
          '**자신의 모델을 가져와 쓰고 싶은 이용자.** GGUF 가져오기와 두 엔진은 이미 좋아하는 모델이 있는 분께 맞습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**직접 사용해 본 성능.** PromptQuorum은 앱을 실행하지 않았으므로 속도, 배터리 사용량, 답변 품질, 자녀 보호 기능의 실제 강도는 평가하지 않았습니다.',
          '**소스 코드와 라이선스.** 앱은 소스 코드가 공개되어 있지 않으며, 피드백 저장소에는 README와 이슈 트래커만 있습니다.',
          '**분석과 네트워크 트래픽.** 앱은 소스 코드가 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 감사하지 않았으므로, 위의 데이터 흐름은 개발자와 처리방침의 설명입니다.',
          '**Android 요구 사항.** 개발자의 웹사이트와 설명서는 Android 9 이상, iOS 최소 버전은 16.4입니다. PromptQuorum은 둘 다 기기에서 확인하지 않았습니다.',
          '**이력.** 출시된 지 9개월이 안 되었고 Google Play 다운로드 5K+, 미국 App Store 평점 1건입니다. 지원 약속은 자료에 없습니다.',
          '**휴대폰에서 아주 큰 모델이 필요한 분께는 맞지 않습니다.** 기기에서 실행되는 모델은 작으며, 무거운 작업에는 컴퓨터가 필요합니다. Android 앱은 같은 네트워크의 컴퓨터에 연결할 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '온디바이스 문서 Q&A와 벤치마크를 갖춘 오픈 소스 오프라인 채팅',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '자체 모델 라이브러리를 갖춘 오픈 소스 온디바이스 채팅 클라이언트',
          },
          {
            '앱': '[Off Grid](/ko/power-local-llm/off-grid-ai-review)',
            '플랫폼': 'iOS, Android, Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / MIT / AGPL-3.0',
            '핵심 차이': '휴대폰과 데스크톱에서 쓰는 오픈 소스 오프라인 AI 모음',
          },
          {
            '앱': '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)',
            '플랫폼': 'iOS, Android, Mac',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Google AI Edge 팀이 만든 오픈 소스 온디바이스 앱',
          },
        ],
        note: '경쟁 앱의 세부 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 게재 정보에서 확인하시기 바랍니다. 이 네 앱 중 MemoryAI만 소스 코드가 공개되어 있지 않습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MemoryAI는 누가 만들었나요?',
            a: 'Facchinits라는 이름으로 배포하는 Alessandro Facchini이며, 개인정보 처리방침은 Facchinits를 개인정보 처리자(data controller)로 명시합니다.',
          },
          {
            q: 'AI가 기억하는 내용을 편집할 수 있나요?',
            a: '예. Agent Memory는 선택 사항이며 이용자 자신의 표현으로 기기에 저장되고, 각 항목을 보고, 편집하고, 삭제할 수 있습니다. 작동하려면 임베딩 모델이 필요합니다.',
          },
          {
            q: '내 모델을 쓸 수 있나요?',
            a: '예. Hugging Face의 호환 GGUF 파일을 가져와 llama.cpp 엔진에서 실행할 수 있고, LiteRT 엔진은 Gemma와, 개발자에 따르면 LiteRT 형식의 Qwen 2.5 1.5B, DeepSeek R1 Distill 1.5B, Phi-4 Mini도 실행합니다.',
          },
          {
            q: 'Mac에서도 작동하나요?',
            a: 'App Store에는 macOS 13.3 이상 및 Apple M1 이상 Mac이 표시되어 있지만 앱은 "iPhone용으로 설계됨. macOS용으로 검증되지 않음"으로 표시되어 있고, 별도의 데스크톱 빌드는 없습니다.',
          },
          {
            q: '문제는 어디에 신고하나요?',
            a: 'GitHub에 있는 개발자의 공개 [피드백 저장소](https://github.com/alessandrofacchini/memoryai-feedback/issues)나 Google Play 게재 정보에 있는 지원 이메일로 신고하시면 됩니다.',
          },
          {
            q: '휴대폰 밖으로 나가는 것이 있습니까?',
            a: '있습니다. 채팅 내용이 없는 사용 통계와 오류 보고서, 모델 다운로드, 업데이트 확인이 전송됩니다. 웹 검색, 백업, 컴퓨터의 모델, 알림은 켠 경우에만 더 많은 데이터를 보냅니다.',
          },
          {
            q: 'MemoryAI는 내 휴대폰에 어떤 모델을 고릅니까?',
            a: '개발자의 [모델 페이지](https://alessandrofacchini.github.io/memoryai/models/)에 따르면 RAM이 8.5 GB를 넘는 Android 폰과 6 GB 이상 iPhone은 Gemma 4 E2B, 더 작은 Android는 Qwen 2.5 1.5B 또는 Qwen3 0.6B, 그 밖의 iPhone은 Qwen3.5 0.8B입니다.',
          },
          {
            q: '음성 입력은 오프라인에서 작동합니까?',
            a: '설명서에 따르면 iPhone 받아쓰기는 휴대폰에서 인식합니다. Android는 시스템 음성 인식을 사용해 온라인으로 처리될 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'MemoryAI는 사용자에 대한 편집 가능한 메모리를 기기에 보관하고 보호자 기능을 갖춘 무료 오프라인 모바일 채팅 앱입니다. 문서·이미지 질문과 핸즈프리 음성에 더해 Android에서는 선택형 웹 검색과 내 컴퓨터의 모델 연결도 제공합니다. 확인 이틀 전 Google Play 업데이트가 있을 만큼 활발히 갱신됩니다. 반면 소스가 비공개이고, 출시가 오래되지 않았으며, 이용 규모가 작고, 휴대폰에서는 작은 모델만 실행되며, 개인정보 관련 설명을 코드로 확인할 수 없습니다. 이 기능들이 필요하고 새롭고 비공개인 앱을 받아들일 수 있는 분께 맞습니다. 코드 감사가 중요하다면 [Private Mind](/ko/power-local-llm/private-mind-review)나 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)와 비교하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 MemoryAI](https://apps.apple.com/us/app/memoryai-offline-private-ai/id6758719586) — 가격, 버전 기록, 요구 사항, 개인정보 보호 라벨, 설명. 2026년 12월 18일 확인.',
          '[Google Play의 MemoryAI](https://play.google.com/store/apps/details?id=com.ts.memoryai) — 설명, 업데이트 노트, 다운로드 수, 데이터 보안 항목, 업데이트 날짜. 2026년 12월 18일 확인.',
          '[MemoryAI 웹사이트](https://alessandrofacchini.github.io/memoryai/) — 오프라인 사용, 키즈 모드, 기능에 관한 개발자의 제품 페이지. 2026년 12월 18일 확인.',
          '[MemoryAI 개인정보 처리방침](https://alessandrofacchini.github.io/memoryai-privacy/) — 데이터 처리, 네트워크 사용, 권한, 제3자 서비스. 2026년 12월 4일 최종 업데이트.',
          '[MemoryAI 사용 설명서](https://alessandrofacchini.github.io/memoryai/guide/)와 [모델 페이지](https://alessandrofacchini.github.io/memoryai/models/) — 설정, 음성, 키즈 모드, 모델 선택에 관한 개발자의 설명. 2026년 12월 18일 확인.',
          '[GitHub의 memoryai-feedback](https://github.com/alessandrofacchini/memoryai-feedback) — 개발자의 공개 이슈 트래커.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone·Android용 무료 MIT 라이선스 오프라인 채팅 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS·Android용 무료 오픈 소스 온디바이스 채팅 클라이언트.',
          '[Off Grid 리뷰](/ko/power-local-llm/off-grid-ai-review) — 휴대폰과 데스크톱용 오픈 소스 오프라인 AI 모음.',
          '[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review) — Google의 오픈 소스 온디바이스 AI 앱.',
          '[2026년 Android용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026) — Android 전반을 다룬 종합 정리.',
          '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone 전반을 다룬 종합 정리.',
        ],
      },
    },
  },
}
