// Off Grid AI Review: Local AI for iOS, Android, macOS, Windows and Linux
// Slug: off-grid-ai-review
// Companion to: private-llm-review, pocketpal-ai-review, enclave-ai-review, loci-ai-review-offline-local-ai

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

// Star counts come from the directory tile (GEO_WRITING_GUIDELINES.md Rule 49) -- never type them into a string.
const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-en.webp',
    title: 'Off Grid AI Review: Local AI for iOS, Android, macOS, Windows and Linux',
    seoTitle: 'Off Grid AI Review: Pricing, Safety & 5 Platforms',
    intro:
      'Off Grid AI, made by [Wednesday Solutions, Inc.](https://getoffgridai.co), is a free app that runs open-weight AI models on your own device, with no account, on five platforms: iOS, Android, macOS, Windows, and Linux. Per the developer\'s own site, it has passed [250,000+ downloads](https://getoffgridai.co), and its mobile repository, [OGAM on GitHub](https://github.com/off-grid-ai/OGAM), has more than ' + st.en('off-grid-ai', 'bare') + ' stars under the MIT license. The desktop app, [OGAD](https://github.com/off-grid-ai/OGAD), is AGPL-3.0 open core, and the optional Pro tier ($119 lifetime or $7.99/month) is closed-source. The [App Store listing](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) shows 3.6 stars from 65 ratings, a small sample. This source check compares the developer\'s own figures with GitHub and the App Store, and answers the questions readers search for most: what Pro costs, whether the app is safe, and what the desktop version does.',
    metaDescription:
      'Off Grid AI desktop and mobile review 2026: free local AI for Mac, Windows, Linux, iOS, Android. Pro: $119 lifetime or $7.99/month. Sources checked.',
    twitterDescription:
      'Off Grid AI review 2026: free local AI for iOS, Android, macOS, Windows and Linux. Pro costs $119 lifetime or $7.99/month per the developer. Licenses (MIT mobile, AGPL-3.0 desktop), safety, desktop features and alternatives checked against GitHub and the App Store.',
    audience:
      'Users comparing free, open-source, cross-platform local-AI apps against paid or mobile-only alternatives — covers pricing, licenses, safety, the desktop app, supported models, App Store rating and privacy.',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Off Grid AI review',
    targetKeywords: [
      'off grid ai review',
      'off grid ai android',
      'off grid ai desktop',
      'off grid ai pro price',
      'is off grid ai safe',
      'off grid ai windows',
      'off grid ai github',
      'off grid ai alternatives',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Android phone', 'Apple Silicon Mac', 'Windows PC (x64)', 'Linux PC (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI is a free app that runs open-weight language, vision, image, and speech models on your own device — iOS, Android, macOS, Windows, and Linux — with no account.** Made by [Wednesday Solutions, Inc.](https://getoffgridai.co), it reports [250,000+ downloads](https://getoffgridai.co). The mobile repository, [OGAM](https://github.com/off-grid-ai/OGAM), is MIT-licensed with more than ' + st.en('off-grid-ai', 'bare') + ' GitHub stars; the desktop app, [OGAD](https://github.com/off-grid-ai/OGAD), is AGPL-3.0. The optional Pro tier costs $119 lifetime or $7.99/month, per the developer\'s [Pro page](https://getoffgridai.co/pro/), and the Pro features are not open source. The [App Store listing](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) shows 3.6 stars from only 65 ratings, so treat the rating as a thin signal. This is a source check of the developer\'s claims, GitHub, and the store listings, not a hands-on benchmark.',
    quickAnswerTop: {
      en: {
        question: 'Is Off Grid AI free, and is it safe to install?',
        answer:
          'The core app is free on all five platforms and needs no account. Safety is something you can check rather than take on trust: the mobile app and the desktop core publish their source on GitHub, and the developer says analytics and crash reports are off unless you turn them on. Install only from the App Store, the GitHub releases, or the developer\'s site. Pro is a separate, license-key purchase; the developer does not offer modified or cracked Pro builds, and an unofficial "mod APK" cannot be verified.',
        bullets: [
          'Free core app: no account, no subscription — see the developer\'s [site](https://getoffgridai.co).',
          'Five platforms: iOS 17+, Android (APK from [GitHub releases](https://github.com/off-grid-ai/OGAM/releases/latest)), macOS (Apple Silicon), Windows (x64), and Linux (x64, Ubuntu 24.04+).',
          'Licenses: mobile [OGAM](https://github.com/off-grid-ai/OGAM) is MIT; desktop [OGAD](https://github.com/off-grid-ai/OGAD) is AGPL-3.0; Pro is closed-source.',
          'Pro: $119 lifetime or $7.99/month, one key for up to 5 devices, per the developer\'s [Pro page](https://getoffgridai.co/pro/). A limited-time lower lifetime price was shown there when this page was updated.',
          'The App Store rating is thin: 3.6 stars from 65 ratings on the [iOS listing](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Off Grid AI Is', anchor: 'what-is-off-grid-ai' },
      { label: 'Get It: Download for Every Platform', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Pricing: Free Core vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: 'Supported Models and Speed', anchor: 'supported-models' },
      { label: 'Off Grid AI Desktop App: macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: 'Downloads, GitHub Stars, and the App Store Rating', anchor: 'traction-and-ratings' },
      { label: 'Privacy and Safety', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Off Grid AI vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Off Grid AI', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Off Grid AI', anchor: 'who-should-not-use' },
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
            text: 'Off Grid AI is a free, account-free app by Wednesday Solutions, Inc. that runs open-weight language, vision, image, and speech models on iOS, Android, macOS, Windows, and Linux, with an MIT-licensed mobile app, an AGPL-3.0 desktop core, and an optional closed-source Pro tier.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a free alternative to a subscription AI chatbot: you install it on your phone or computer, download a model once, and chat, image generation, and voice input then run on your own hardware without an internet connection.',
          },
        ],
        items: [
          'Free core: no account and no subscription for on-device chat, vision, image generation, and voice input.',
          'Five platforms: iOS, Android, macOS, Windows, and Linux. Latest stable versions at the time of this update: mobile 0.0.129 (released 2026-12-02), desktop 0.0.62 (released 2026-12-02).',
          'Licenses: mobile [OGAM](https://github.com/off-grid-ai/OGAM) is MIT, desktop [OGAD](https://github.com/off-grid-ai/OGAD) is AGPL-3.0, and Pro is a separate closed-source package.',
          'Pro costs $119 lifetime or $7.99/month, one key for up to 5 devices, per the developer\'s [Pro page](https://getoffgridai.co/pro/); a lower limited-time lifetime price was running when this page was updated and the developer says it can end at any time.',
          'Traction: 250,000+ downloads (developer-reported) and more than ' + st.en('off-grid-ai', 'bare') + ' GitHub stars on the mobile repository (verified on GitHub); the App Store listing shows 3.6 stars from 65 ratings.',
          'Privacy: inference runs on your device; anonymous stats and crash reports are off unless you turn them on, per the developer. Features that reach out on purpose, such as web search or a remote model server, send your query to that service.',
          'Speed (developer-reported, not measured by PromptQuorum): 15-30 tokens/s on flagship phone CPUs and 20-40 tokens/s on Snapdragon 8 Gen 2+ GPUs.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'What Off Grid AI Is',
        content: [
          '**Off Grid AI is an app that downloads open-weight AI models and runs them on your own phone, tablet, Mac, Windows PC, or Linux PC.** Once a model is downloaded, chat, vision, image generation, and voice transcription can run without an internet connection.',
          'It is built by [Wednesday Solutions, Inc.](https://getoffgridai.co). The project is split across repositories under the [off-grid-ai GitHub organization](https://github.com/off-grid-ai): [OGAM](https://github.com/off-grid-ai/OGAM) for iOS and Android (MIT), [OGAD](https://github.com/off-grid-ai/OGAD) for macOS, Windows, and Linux (AGPL-3.0 open core), plus smaller repositories for enterprise governance (OGAC) and local file sharing (OGAS).',
          'Do not confuse it with other products called "Off Grid" or "OffGrid AI". The developer\'s site states it is not affiliated with offgridai.us, a white paper about powering AI datacenters with off-grid solar. The iOS listing is titled [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) and the project domain is [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'Get It: Download for Every Platform',
        itemHeadings: true,
        content: [
          '**Off Grid AI has a separate verified download for each platform; there is no single "official" installer.**',
        ],
        columns: ['Platform', 'Where to get it', 'Notes'],
        rows: [
          { 'Platform': '**iOS**', 'Where to get it': '[App Store listing](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'Notes': 'Requires iOS 17.0+. Free download, version 0.0.129, in-app Pro purchase.' },
          { 'Platform': '**Android**', 'Where to get it': '[APK on GitHub releases](https://github.com/off-grid-ai/OGAM/releases/latest)', 'Notes': 'The developer\'s README lists the APK from the latest GitHub release as the Android install route.' },
          { 'Platform': '**macOS**', 'Where to get it': '[DMG download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'Notes': 'Apple Silicon, signed and notarized per the developer. Desktop version 0.0.62.' },
          { 'Platform': '**Windows**', 'Where to get it': '[Setup .exe download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'Notes': 'Windows x64 installer, same release channel as macOS.' },
          { 'Platform': '**Linux**', 'Where to get it': '[AppImage download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'Notes': 'x64, Ubuntu 24.04 or newer; also a .deb package. Core app only: Pro is not bundled on Linux.' },
        ],
        note: 'This review is a companion to Off Grid AI\'s entry in the [Local LLM Software Directory](/directory). The links above were taken from the developer\'s README and release pages; version numbers, requirements, and prices change between releases, so confirm them on [getoffgridai.co](https://getoffgridai.co) before installing.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setting up Off Grid AI takes five steps and no account creation, on any platform.**',
        ],
        numberedItems: [
          {
            title: 'Install the app for your platform',
            whyItMatters: 'Use the App Store, the Android APK, or the macOS, Windows, or Linux downloads above. Installing the app itself is free on every platform.',
          },
          {
            title: 'Pick a model that fits your device',
            whyItMatters: 'Off Grid AI runs GGUF-format models such as Llama, Qwen3, Gemma, and Phi-4. Phones and tablets handle smaller quantized models; a Mac, Windows PC, or Linux PC with more memory can run larger ones. The apps badge models that can use your GPU or NPU.',
          },
          {
            title: 'Download the model once',
            whyItMatters: 'Model files range from roughly 1 GB to double-digit gigabytes depending on size and quantization. This step needs an internet connection; later steps do not.',
          },
          {
            title: 'Chat, generate images, or dictate offline',
            whyItMatters: 'Once a model is downloaded, turn on airplane mode to check the offline behavior yourself. Text chat, image generation, and Whisper-based speech-to-text run without a network connection.',
          },
          {
            title: 'Optional: connect other tools or upgrade to Pro',
            whyItMatters: 'The free apps can connect to other OpenAI-compatible servers on your network, and the desktop app includes MCP connectors. Pro is a separate, optional purchase. The developer runs a Slack community and an [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/) subreddit for support.',
          },
        ],
        note: 'Model lists, download sizes, and minimum OS versions change between releases. Confirm current specifics in the app or on [getoffgridai.co](https://getoffgridai.co) before committing to a large download on a limited data plan.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing: Free Core vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**The core Off Grid AI app is free on every platform, with no account and no subscription.** Pro is an optional paid tier; the figures below come from the developer\'s [Pro page](https://getoffgridai.co/pro/) and the [OGAM README](https://github.com/off-grid-ai/OGAM) and are in US dollars.',
        ],
        columns: ['Tier', 'Price', 'What it covers'],
        rows: [
          { 'Tier': '**Core app**', 'Price': 'Free', 'What it covers': 'On-device chat, vision, image generation, and voice input; no account, no subscription.' },
          { 'Tier': '**Pro, lifetime**', 'Price': '$119 once', 'What it covers': 'One key for up to 5 devices. The developer says the price rises as more seats sell, toward $149.' },
          { 'Tier': '**Pro, monthly**', 'Price': '$7.99/month', 'What it covers': 'Same Pro features; the developer says the monthly price will rise to $9.99.' },
          { 'Tier': '**Limited-time lifetime offer**', 'Price': '$34.99 once', 'What it covers': 'Shown on the Pro page when this page was updated; the developer says it can end at any time.' },
        ],
        note: 'Per the developer, Pro adds memory across your work, actions you approve before anything is sent, and sync across your own devices; Pro is a separate closed-source package. Prices and offers change, so confirm them on the [Pro page](https://getoffgridai.co/pro/) before buying. PromptQuorum earns nothing from Pro sales.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'Supported Models and Speed',
        content: [
          '**Off Grid AI runs any GGUF-format language model, plus dedicated image, vision, and speech models, instead of limiting you to one curated list.**',
          'Text and chat: Qwen3, Llama, Gemma 3 and Gemma 4, Phi-4, and any GGUF file you bring. Vision: models such as SmolVLM and Qwen3-VL. Images: Stable Diffusion-family models on mobile (NPU-accelerated on Snapdragon, Core ML on iOS) and SDXL-Lightning, SDXL, SD 1.5/2.1, and Z-Image-Turbo in the desktop core. Speech: Whisper and NVIDIA Parakeet for speech-to-text, Kokoro for text-to-speech. Which models fit depends on the app version and your device memory; larger models generally need a computer rather than a phone.',
          'Speed, developer-reported in the OGAM README and not measured by PromptQuorum: 15-30 tokens/s on flagship phone CPUs, 20-40 tokens/s on Adreno GPUs of a Snapdragon 8 Gen 2 or newer, image generation in 5-10 seconds on a Snapdragon NPU, and about 7 seconds for a vision answer. The developer tested on Snapdragon 8 Gen 2/3 and Apple A17 Pro, and marks the Hexagon NPU path as experimental.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'Off Grid AI Desktop App: macOS, Windows, Linux',
        content: [
          '**The desktop app, OGAD, is a local-first runtime with a built-in studio and a local OpenAI-compatible API.** It runs models through bundled llama.cpp, stable-diffusion.cpp, and whisper.cpp builds.',
          'Free core features, per the [OGAD README](https://github.com/off-grid-ai/OGAD): chat with text, vision, and a reasoning mode; image generation; voice input and output; artifacts (HTML, React, SVG, Mermaid in a sandbox); projects with document-grounded answers; MCP connectors; and a model catalog with Hugging Face search.',
          'The local API listens on 127.0.0.1:7878 and speaks the OpenAI API for chat, images, speech-to-text, text-to-speech, and embeddings, so other apps on the same machine can use your models. Pro adds an opt-in layer that records and remembers your screen, meetings, and clipboard; the developer says that data stays on the device. Pro is not bundled in the Linux packages.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'Downloads, GitHub Stars, and the App Store Rating',
        itemHeadings: true,
        content: [
          '**Off Grid AI looks different depending on which source you read, so this review lists each source with its label.**',
          'Developer-reported: [getoffgridai.co](https://getoffgridai.co) states 250,000+ downloads and a 600+ member community. Verified on GitHub: the [OGAM repository](https://github.com/off-grid-ai/OGAM) has more than ' + st.en('off-grid-ai', 'bare') + ' stars and the [OGAD repository](https://github.com/off-grid-ai/OGAD) is separate, with its own, much smaller count.',
          'The [App Store listing](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) shows 3.6 stars from 65 ratings at version 0.0.129. That is a small sample and not enough to judge quality on its own; it covers iOS only and says nothing about Android, desktop, or GitHub users. The fair reading is a sizeable, verifiable open-source following next to a thin iOS review history.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Safety',
        content: [
          '**Off Grid AI\'s stated design is on-device inference with no account.** Per the developer, chats and files stay on your device, and anonymous stats and crash reports are off unless you turn them on and never include prompts, replies, or files (see the developer\'s [analytics note](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md)). Because the mobile app and the desktop core are open source, these statements can be checked in the code. Pro is closed-source, so its behavior cannot be checked the same way.',
          'Features that reach out do so by design. The built-in web search tool, a SearXNG, Brave Search, or Tavily setup, and any remote OpenAI-compatible server you connect send your query to that service. Pro connectors such as email or calendar act through those accounts, and the developer says nothing is sent without your approval. Pro licensing runs through a third-party licensing service.',
          'Safety in practice: install only from the App Store, the [GitHub releases](https://github.com/off-grid-ai/OGAM/releases/latest), or [getoffgridai.co](https://getoffgridai.co). Pro is activated with a license key, and the developer does not offer modified or cracked builds, so a "mod APK" from a third-party site cannot be verified and should be avoided. This is a source review, not a security audit.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'Trade-Offs: Benefits vs. Limitations',
        itemHeadings: true,
        content: [
          '**Off Grid AI\'s strength is being free, open core, and cross-platform at once; its weaknesses are a thin App Store history and a mixed license picture.**',
        ],
        columns: ['Benefit', 'Limitation / caveat'],
        rows: [
          { 'Benefit': 'Free core app, no account, no subscription.', 'Limitation / caveat': 'Pro ($119 lifetime or $7.99/month) is needed for memory, sync, and approved actions.' },
          { 'Benefit': 'iOS, Android, macOS, Windows, and Linux.', 'Limitation / caveat': 'Mobile (0.0.129) and desktop (0.0.62) are separate codebases with separate version numbers.' },
          { 'Benefit': 'Mobile is MIT; desktop core is AGPL-3.0; code can be inspected.', 'Limitation / caveat': 'Pro is closed-source, and AGPL-3.0 carries obligations if you redistribute.' },
          { 'Benefit': 'Chat, vision, images, voice, and a local API in one app.', 'Limitation / caveat': 'Larger, higher-quality models still need a computer rather than a phone.' },
          { 'Benefit': '250,000+ downloads and a verifiable GitHub following.', 'Limitation / caveat': 'App Store rating is thin: 3.6 stars from 65 ratings.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI vs. Alternatives',
        content: [
          '**Off Grid AI\'s closest comparisons are other mobile and cross-platform local-AI apps, not cloud chatbot apps.** The rows below are summaries from each tool\'s own review.',
        ],
        columns: ['App', 'Platforms', 'Price', 'Key difference'],
        rows: [
          { 'App': '**[Off Grid AI](/power-local-llm/off-grid-ai-review)**', 'Platforms': 'iOS/Android/macOS/Windows/Linux', 'Price': 'Free (Pro optional)', 'Key difference': 'Open core, five platforms, local API on desktop.' },
          { 'App': '**[Private LLM](/power-local-llm/private-llm-review)**', 'Platforms': 'iPhone/iPad/Mac', 'Price': '$4.99 one-time', 'Key difference': 'Closed source, Apple-only, curated model catalog.' },
          { 'App': '**[PocketPal AI](/power-local-llm/pocketpal-ai-review)**', 'Platforms': 'iOS/Android', 'Price': 'Free', 'Key difference': 'Open source (MIT), mobile-only, no desktop app.' },
          { 'App': '**[Enclave AI](/power-local-llm/enclave-ai-review)**', 'Platforms': 'iPhone/iPad/Mac', 'Price': 'Free (IAP)', 'Key difference': 'Apple-only local chat app; compare model libraries directly.' },
          { 'App': '**[Loci](/power-local-llm/loci-ai-review-offline-local-ai)**', 'Platforms': 'iPhone/iPad/Android/Mac/Windows', 'Price': 'Free', 'Key difference': 'Curated model list and low-friction setup.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Off Grid AI',
        content: [
          'Readers who want a free, no-account local-AI app that works the same way on a phone, a Mac, a Windows PC, and a Linux PC.',
          'Readers who value inspecting the source behind an on-device privacy claim rather than relying on marketing copy.',
          'Readers who want chat, image generation, voice, and a local OpenAI-compatible API on one desktop app.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Off Grid AI',
        content: [
          'Readers who want a large, established App Store rating history before installing: the iOS listing has 65 ratings.',
          'Readers who need every part of the stack to be open source: Pro is closed-source, and the desktop core is AGPL-3.0 rather than MIT.',
          'Readers who want to run frontier-scale models; those still need cloud AI or a high-end workstation. [Private LLM](/power-local-llm/private-llm-review) suits readers who prefer a one-time purchase on Apple devices.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Off Grid AI free?',
            a: 'The core app is free on iOS, Android, macOS, Windows, and Linux, with no account and no subscription for on-device chat, vision, image generation, or voice input. The optional Pro tier costs $119 lifetime or $7.99/month, per the developer\'s Pro page.',
          },
          {
            q: 'How much does Off Grid AI Pro cost, and do I need it?',
            a: 'Per the developer\'s Pro page, Pro is $119 once or $7.99/month, with one key for up to 5 devices; a lower limited-time lifetime price was shown when this page was updated. You do not need Pro for the core chat, vision, image, and voice features. Pro adds memory, approved actions, and sync across your devices.',
          },
          {
            q: 'Is Off Grid AI safe?',
            a: 'The mobile app (MIT) and the desktop core (AGPL-3.0) publish their source on GitHub, and the developer says analytics are off unless you turn them on. This review is a source check, not a security audit. Install only from the App Store, the GitHub releases, or getoffgridai.co. Pro is closed-source.',
          },
          {
            q: 'Is there an Off Grid AI Pro mod APK or a free license key?',
            a: 'The developer sells Pro through its own Pro page and activates it with a license key; it does not offer modified builds. A "mod APK" or key generator from another site cannot be verified and may carry malware, so avoid them. A free alternative is the free core app.',
          },
          {
            q: 'Does Off Grid AI work on Windows, Mac, and Linux?',
            a: 'Yes. The desktop app, OGAD, has a signed macOS build for Apple Silicon, a Windows x64 installer, and Linux x64 packages (AppImage and .deb) for Ubuntu 24.04 or newer. It includes a local OpenAI-compatible API on 127.0.0.1:7878.',
          },
          {
            q: 'How do I install Off Grid AI on Android?',
            a: 'The developer\'s README lists the APK on the latest GitHub release of the OGAM repository as the Android install route. Android may ask you to allow installs from your browser or file manager; download it only from the official GitHub releases page.',
          },
          {
            q: 'Why does Off Grid AI have such a low App Store rating?',
            a: 'The iOS listing shows 3.6 stars from 65 ratings, a small sample. It covers only iOS and does not capture Android, desktop, or GitHub users, where the developer reports 250,000+ downloads in total and the mobile repository has more than ' + st.en('off-grid-ai', 'bare') + ' stars.',
          },
          {
            q: 'Is Off Grid AI open source?',
            a: 'Partly. The mobile app, OGAM, is MIT-licensed. The desktop core, OGAD, is AGPL-3.0. Pro features live in a separate private package and are not open source. Both repositories are under the off-grid-ai GitHub organization.',
          },
          {
            q: 'Why do the desktop and mobile apps have different version numbers?',
            a: 'They are separate codebases with independent releases. At the time of this update, the latest stable mobile version is 0.0.129 and the latest desktop version is 0.0.62. Different version numbers are expected, not an error.',
          },
          {
            q: 'What are the best alternatives to Off Grid AI?',
            a: 'Private LLM (Apple-only, one-time purchase), PocketPal AI (free, open-source, mobile-only), Enclave AI, and Loci are the closest comparisons; see the table above and each tool\'s review for details.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Off Grid AI is one of the broadest free local-AI options, with two honest caveats: a thin App Store rating and a license picture that is mixed rather than fully open source.** The core app is free, account-free, and available on five platforms; the mobile code is MIT, the desktop core is AGPL-3.0, and Pro is closed-source at $119 lifetime or $7.99/month. A verified GitHub following and developer-reported 250,000+ downloads sit next to 3.6 stars from 65 ratings. Readers who want the widest free choice should install it and judge for themselves; readers who want a long review history or a one-time purchase on Apple devices should compare [Private LLM](/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        content: [
          '[Off Grid AI official site](https://getoffgridai.co) — download count, community size, and the statement that it is not affiliated with offgridai.us.',
          '[Off Grid AI Pro page](https://getoffgridai.co/pro/) — Pro prices, limited-time offer, and 5-device key.',
          '[Off Grid AI: Local AI & Images App on the App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — iOS version, rating, rating count, and requirements.',
          '[OGAM repository](https://github.com/off-grid-ai/OGAM) — mobile README, MIT license, star count, releases, and speed figures (developer-reported).',
          '[OGAD repository](https://github.com/off-grid-ai/OGAD) — desktop README, AGPL-3.0 license, platforms, local API, and releases.',
          '[off-grid-ai GitHub organization](https://github.com/off-grid-ai) — repository list.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        content: [
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid, closed-source Apple-only alternative.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source mobile-only alternative.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — another free local-AI app, for Apple devices, to compare model libraries.',
          '[Loci AI Review](/power-local-llm/loci-ai-review-offline-local-ai) — a curated, low-friction cross-platform alternative.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-de.webp',
    title: 'Off-Grid-AI-Rezension: Lokale KI für iOS, Android, macOS, Windows und Linux',
    seoTitle: 'Off-Grid-AI-Rezension: Preis, Sicherheit, 5 Systeme',
    intro:
      'Off Grid AI von [Wednesday Solutions, Inc.](https://getoffgridai.co) ist eine kostenlose App, die offene KI-Modelle ohne Konto direkt auf Ihrem eigenen Gerät ausführt — auf fünf Plattformen: iOS, Android, macOS, Windows und Linux. Laut der Website des Entwicklers hat die App [über 250.000 Downloads](https://getoffgridai.co) erreicht, und das Mobil-Repository [OGAM auf GitHub](https://github.com/off-grid-ai/OGAM) hat unter MIT-Lizenz mehr als ' + st.de('off-grid-ai', 'bare') + ' Sterne. Die Desktop-App [OGAD](https://github.com/off-grid-ai/OGAD) ist ein Open-Core-Projekt unter AGPL-3.0, und die optionale Pro-Stufe (119 $ einmalig oder 7,99 $/Monat) ist Closed Source. Der [App-Store-Eintrag](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) zeigt 3,6 Sterne bei 65 Bewertungen — eine kleine Stichprobe. Diese Quellenprüfung vergleicht die Angaben des Entwicklers mit GitHub und dem App Store und beantwortet die häufigsten Suchfragen: Was kostet Pro, ist die App sicher und was kann die Desktop-Version?',
    metaDescription:
      'Off-Grid-AI-Rezension 2026: kostenlose lokale KI für iOS, Android, Mac, Windows, Linux. Pro: 119 $ einmalig oder 7,99 $/Monat. Lizenzen, Sicherheit.',
    twitterDescription:
      'Off-Grid-AI-Rezension 2026: kostenlose lokale KI für iOS, Android, macOS, Windows und Linux. Pro kostet laut Entwickler 119 $ einmalig oder 7,99 $/Monat. Lizenzen (MIT mobil, AGPL-3.0 Desktop), Sicherheit, Desktop-Funktionen und Alternativen mit GitHub und App Store abgeglichen.',
    audience:
      'Leser, die kostenlose, quelloffene, plattformübergreifende lokale KI-Apps mit bezahlten oder rein mobilen Alternativen vergleichen — mit Preisen, Lizenzen, Sicherheit, Desktop-App, unterstützten Modellen, App-Store-Bewertung und Datenschutz.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Off Grid AI Rezension',
    targetKeywords: [
      'off grid ai rezension',
      'off grid ai android',
      'off grid ai desktop',
      'off grid ai pro preis',
      'ist off grid ai sicher',
      'off grid ai windows',
      'off grid ai github',
      'off grid ai alternative',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Android-Smartphone', 'Apple-Silicon-Mac', 'Windows-PC (x64)', 'Linux-PC (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI ist eine kostenlose App, die offene Sprach-, Bild-, Vision- und Sprachmodelle auf Ihrem eigenen Gerät ausführt — iOS, Android, macOS, Windows und Linux — ohne Konto.** Die App stammt von [Wednesday Solutions, Inc.](https://getoffgridai.co) und meldet [über 250.000 Downloads](https://getoffgridai.co). Das Mobil-Repository [OGAM](https://github.com/off-grid-ai/OGAM) steht unter MIT-Lizenz und hat mehr als ' + st.de('off-grid-ai', 'bare') + ' GitHub-Sterne; die Desktop-App [OGAD](https://github.com/off-grid-ai/OGAD) steht unter AGPL-3.0. Die optionale Pro-Stufe kostet laut [Pro-Seite](https://getoffgridai.co/pro/) des Entwicklers 119 $ einmalig oder 7,99 $/Monat; die Pro-Funktionen sind nicht quelloffen. Der [App-Store-Eintrag](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) zeigt 3,6 Sterne bei nur 65 Bewertungen — ein schwaches Signal. Dies ist eine Quellenprüfung der Entwicklerangaben, von GitHub und der Store-Einträge, kein praktischer Benchmark.',
    quickAnswerTop: {
      de: {
        question: 'Ist Off Grid AI kostenlos, und ist die Installation sicher?',
        answer:
          'Die Kern-App ist auf allen fünf Plattformen kostenlos und braucht kein Konto. Die Sicherheit müssen Sie nicht auf Treu und Glauben annehmen, sondern können sie prüfen: Die mobile App und der Desktop-Kern veröffentlichen ihren Quellcode auf GitHub, und laut Entwickler sind Statistiken und Absturzberichte aus, solange Sie sie nicht einschalten. Installieren Sie nur aus dem App Store, von den GitHub-Releases oder der Website des Entwicklers. Pro ist ein eigener Kauf mit Lizenzschlüssel; der Entwickler bietet keine veränderten oder geknackten Pro-Builds an, und eine inoffizielle „Mod-APK“ lässt sich nicht überprüfen.',
        bullets: [
          'Kostenlose Kern-App: kein Konto, kein Abo — siehe die [Website](https://getoffgridai.co) des Entwicklers.',
          'Fünf Plattformen: iOS 17+, Android (APK über die [GitHub-Releases](https://github.com/off-grid-ai/OGAM/releases/latest)), macOS (Apple Silicon), Windows (x64) und Linux (x64, Ubuntu 24.04+).',
          'Lizenzen: mobil [OGAM](https://github.com/off-grid-ai/OGAM) unter MIT; Desktop [OGAD](https://github.com/off-grid-ai/OGAD) unter AGPL-3.0; Pro ist Closed Source.',
          'Pro: 119 $ einmalig oder 7,99 $/Monat, ein Schlüssel für bis zu 5 Geräte, laut [Pro-Seite](https://getoffgridai.co/pro/) des Entwicklers. Ein zeitlich begrenzter, niedrigerer Lifetime-Preis wurde dort beim Update dieser Seite angezeigt.',
          'Die App-Store-Bewertung ist dünn: 3,6 Sterne bei 65 Bewertungen im [iOS-Eintrag](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was Off Grid AI ist', anchor: 'what-is-off-grid-ai' },
      { label: 'Download für jede Plattform', anchor: 'get-it' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Preise: Kostenloser Kern vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: 'Unterstützte Modelle und Tempo', anchor: 'supported-models' },
      { label: 'Desktop-App: macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: 'Downloads, GitHub-Sterne und App-Store-Bewertung', anchor: 'traction-and-ratings' },
      { label: 'Datenschutz und Sicherheit', anchor: 'privacy' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Off Grid AI im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer Off Grid AI nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer Off Grid AI nicht nutzen sollte', anchor: 'who-should-not-use' },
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
            text: 'Off Grid AI ist eine kostenlose App ohne Konto von Wednesday Solutions, Inc., die offene Sprach-, Vision-, Bild- und Sprachmodelle auf iOS, Android, macOS, Windows und Linux ausführt — mit MIT-lizenzierter mobiler App, AGPL-3.0-Desktop-Kern und optionaler Closed-Source-Stufe Pro.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich eine kostenlose Alternative zu einem Chatbot im Abo vor: Sie installieren die App auf Smartphone oder Computer, laden ein Modell einmal herunter, und Chat, Bilderzeugung und Spracheingabe laufen danach auf Ihrer eigenen Hardware ohne Internetverbindung.',
          },
        ],
        items: [
          'Kostenloser Kern: kein Konto und kein Abo für Chat, Vision, Bilderzeugung und Spracheingabe auf dem Gerät.',
          'Fünf Plattformen: iOS, Android, macOS, Windows und Linux. Neueste stabile Versionen zum Zeitpunkt dieses Updates: mobil 0.0.129 (veröffentlicht am 02.12.2026), Desktop 0.0.62 (veröffentlicht am 02.12.2026).',
          'Lizenzen: mobil [OGAM](https://github.com/off-grid-ai/OGAM) unter MIT, Desktop [OGAD](https://github.com/off-grid-ai/OGAD) unter AGPL-3.0, Pro ist ein separates Closed-Source-Paket.',
          'Pro kostet laut [Pro-Seite](https://getoffgridai.co/pro/) des Entwicklers 119 $ einmalig oder 7,99 $/Monat, ein Schlüssel für bis zu 5 Geräte; beim Update dieser Seite lief ein niedrigerer, zeitlich begrenzter Lifetime-Preis, der laut Entwickler jederzeit enden kann.',
          'Reichweite: über 250.000 Downloads (vom Entwickler angegeben) und mehr als ' + st.de('off-grid-ai', 'bare') + ' GitHub-Sterne im Mobil-Repository (auf GitHub geprüft); der App-Store-Eintrag zeigt 3,6 Sterne bei 65 Bewertungen.',
          'Datenschutz: Die Inferenz läuft auf Ihrem Gerät; anonyme Statistiken und Absturzberichte sind laut Entwickler aus, solange Sie sie nicht einschalten. Funktionen, die bewusst nach außen gehen, etwa Websuche oder ein externer Modellserver, senden Ihre Anfrage an diesen Dienst.',
          'Tempo (vom Entwickler angegeben, nicht von PromptQuorum gemessen): 15–30 Token/s auf Flaggschiff-CPUs von Smartphones und 20–40 Token/s auf Snapdragon-8-Gen-2+-GPUs.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Was Off Grid AI ist',
        content: [
          '**Off Grid AI ist eine App, die offene KI-Modelle herunterlädt und auf Ihrem eigenen Smartphone, Tablet, Mac, Windows-PC oder Linux-PC ausführt.** Sobald ein Modell geladen ist, können Chat, Vision, Bilderzeugung und Sprachtranskription ohne Internetverbindung laufen.',
          'Entwickelt wird sie von [Wednesday Solutions, Inc.](https://getoffgridai.co). Das Projekt verteilt sich auf mehrere Repositories der [GitHub-Organisation off-grid-ai](https://github.com/off-grid-ai): [OGAM](https://github.com/off-grid-ai/OGAM) für iOS und Android (MIT), [OGAD](https://github.com/off-grid-ai/OGAD) für macOS, Windows und Linux (Open Core unter AGPL-3.0) sowie kleinere Repositories für Unternehmens-Governance (OGAC) und lokale Dateifreigabe (OGAS).',
          'Verwechseln Sie sie nicht mit anderen Produkten namens „Off Grid“ oder „OffGrid AI“. Die Website des Entwicklers gibt an, dass sie nicht mit offgridai.us verbunden ist, einem Whitepaper über die Stromversorgung von KI-Rechenzentren mit Inselsolaranlagen. Der iOS-Eintrag heißt [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882), die Projekt-Domain ist [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'Download für jede Plattform',
        itemHeadings: true,
        content: [
          '**Off Grid AI hat für jede Plattform einen eigenen, geprüften Download; es gibt keinen einzigen „offiziellen“ Installer.**',
        ],
        columns: ['Plattform', 'Wo man es bekommt', 'Hinweise'],
        rows: [
          { 'Plattform': '**iOS**', 'Wo man es bekommt': '[App-Store-Eintrag](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'Hinweise': 'Erfordert iOS 17.0+. Kostenloser Download, Version 0.0.129, Pro als In-App-Kauf.' },
          { 'Plattform': '**Android**', 'Wo man es bekommt': '[APK in den GitHub-Releases](https://github.com/off-grid-ai/OGAM/releases/latest)', 'Hinweise': 'Die README des Entwicklers nennt die APK des neuesten GitHub-Releases als Installationsweg für Android.' },
          { 'Plattform': '**macOS**', 'Wo man es bekommt': '[DMG-Download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'Hinweise': 'Apple Silicon, laut Entwickler signiert und notarisiert. Desktop-Version 0.0.62.' },
          { 'Plattform': '**Windows**', 'Wo man es bekommt': '[Setup-.exe-Download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'Hinweise': 'Windows-x64-Installer, gleicher Release-Kanal wie macOS.' },
          { 'Plattform': '**Linux**', 'Wo man es bekommt': '[AppImage-Download](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'Hinweise': 'x64, Ubuntu 24.04 oder neuer; auch als .deb-Paket. Nur Kern-App: Pro ist unter Linux nicht enthalten.' },
        ],
        note: 'Diese Rezension ergänzt den Eintrag von Off Grid AI im [Verzeichnis lokaler LLM-Software](/de/directory). Die Links oben stammen aus der README und den Release-Seiten des Entwicklers; Versionsnummern, Anforderungen und Preise ändern sich mit Releases, prüfen Sie sie daher vor der Installation auf [getoffgridai.co](https://getoffgridai.co).',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung von Off Grid AI dauert fünf Schritte und erfordert auf keiner Plattform ein Konto.**',
        ],
        numberedItems: [
          {
            title: 'App für Ihre Plattform installieren',
            whyItMatters: 'Nutzen Sie den App Store, die Android-APK oder die Downloads für macOS, Windows und Linux oben. Die Installation der App selbst ist auf jeder Plattform kostenlos.',
          },
          {
            title: 'Ein zum Gerät passendes Modell wählen',
            whyItMatters: 'Off Grid AI führt Modelle im GGUF-Format wie Llama, Qwen3, Gemma und Phi-4 aus. Smartphones und Tablets bewältigen kleinere quantisierte Modelle; ein Mac, Windows- oder Linux-PC mit mehr Speicher kann größere ausführen. Die Apps kennzeichnen Modelle, die Ihre GPU oder NPU nutzen können.',
          },
          {
            title: 'Das Modell einmal herunterladen',
            whyItMatters: 'Modelldateien reichen je nach Größe und Quantisierung von etwa 1 GB bis zu zweistelligen Gigabyte. Dieser Schritt braucht eine Internetverbindung, die späteren nicht.',
          },
          {
            title: 'Offline chatten, Bilder erzeugen oder diktieren',
            whyItMatters: 'Ist ein Modell geladen, schalten Sie den Flugmodus ein, um das Offline-Verhalten selbst zu prüfen. Text-Chat, Bilderzeugung und Whisper-basierte Spracherkennung laufen ohne Netzwerkverbindung.',
          },
          {
            title: 'Optional: weitere Werkzeuge anbinden oder auf Pro upgraden',
            whyItMatters: 'Die kostenlosen Apps können sich mit anderen OpenAI-kompatiblen Servern in Ihrem Netzwerk verbinden, und die Desktop-App enthält MCP-Konnektoren. Pro ist ein separater, optionaler Kauf. Der Entwickler betreibt eine Slack-Community und den Subreddit [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/) für Support.',
          },
        ],
        note: 'Modelllisten, Downloadgrößen und Mindest-OS-Versionen ändern sich mit Releases. Prüfen Sie aktuelle Details in der App oder auf [getoffgridai.co](https://getoffgridai.co), bevor Sie einen großen Download mit begrenztem Datenvolumen starten.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preise: Kostenloser Kern vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**Die Kern-App von Off Grid AI ist auf jeder Plattform kostenlos, ohne Konto und ohne Abo.** Pro ist eine optionale, kostenpflichtige Stufe; die Angaben unten stammen von der [Pro-Seite](https://getoffgridai.co/pro/) des Entwicklers und der [OGAM-README](https://github.com/off-grid-ai/OGAM) und gelten in US-Dollar.',
        ],
        columns: ['Stufe', 'Preis', 'Was enthalten ist'],
        rows: [
          { 'Stufe': '**Kern-App**', 'Preis': 'Kostenlos', 'Was enthalten ist': 'Chat, Vision, Bilderzeugung und Spracheingabe auf dem Gerät; kein Konto, kein Abo.' },
          { 'Stufe': '**Pro, einmalig**', 'Preis': '119 $ einmalig', 'Was enthalten ist': 'Ein Schlüssel für bis zu 5 Geräte. Laut Entwickler steigt der Preis mit verkauften Plätzen bis auf 149 $.' },
          { 'Stufe': '**Pro, monatlich**', 'Preis': '7,99 $/Monat', 'Was enthalten ist': 'Gleiche Pro-Funktionen; laut Entwickler steigt der Monatspreis auf 9,99 $.' },
          { 'Stufe': '**Befristetes Lifetime-Angebot**', 'Preis': '34,99 $ einmalig', 'Was enthalten ist': 'Beim Update dieser Seite auf der Pro-Seite angezeigt; laut Entwickler kann es jederzeit enden.' },
        ],
        note: 'Laut Entwickler bietet Pro ein Gedächtnis über Ihre Arbeit, Aktionen, die Sie freigeben, bevor etwas gesendet wird, und Sync über Ihre eigenen Geräte; Pro ist ein separates Closed-Source-Paket. Preise und Angebote ändern sich, prüfen Sie sie daher vor dem Kauf auf der [Pro-Seite](https://getoffgridai.co/pro/). PromptQuorum verdient an Pro-Verkäufen nichts.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'Unterstützte Modelle und Tempo',
        content: [
          '**Off Grid AI führt jedes Sprachmodell im GGUF-Format aus, dazu eigene Bild-, Vision- und Sprachmodelle, statt Sie auf eine einzige kuratierte Liste zu beschränken.**',
          'Text und Chat: Qwen3, Llama, Gemma 3 und Gemma 4, Phi-4 und jede GGUF-Datei, die Sie mitbringen. Vision: Modelle wie SmolVLM und Qwen3-VL. Bilder: Modelle der Stable-Diffusion-Familie auf Mobilgeräten (NPU-beschleunigt auf Snapdragon, Core ML unter iOS) sowie SDXL-Lightning, SDXL, SD 1.5/2.1 und Z-Image-Turbo im Desktop-Kern. Sprache: Whisper und NVIDIA Parakeet für Spracherkennung, Kokoro für Sprachausgabe. Welche Modelle passen, hängt von der App-Version und dem Gerätespeicher ab; größere Modelle brauchen in der Regel einen Computer statt eines Smartphones.',
          'Tempo, vom Entwickler in der OGAM-README angegeben und nicht von PromptQuorum gemessen: 15–30 Token/s auf Flaggschiff-CPUs von Smartphones, 20–40 Token/s auf Adreno-GPUs eines Snapdragon 8 Gen 2 oder neuer, Bilderzeugung in 5–10 Sekunden auf einer Snapdragon-NPU und etwa 7 Sekunden für eine Vision-Antwort. Der Entwickler hat auf Snapdragon 8 Gen 2/3 und Apple A17 Pro getestet und kennzeichnet den Hexagon-NPU-Pfad als experimentell.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'Desktop-App: macOS, Windows, Linux',
        content: [
          '**Die Desktop-App OGAD ist eine Local-First-Laufzeit mit integriertem Studio und lokaler OpenAI-kompatibler API.** Sie führt Modelle über mitgelieferte Builds von llama.cpp, stable-diffusion.cpp und whisper.cpp aus.',
          'Kostenlose Kernfunktionen laut [OGAD-README](https://github.com/off-grid-ai/OGAD): Chat mit Text, Vision und Reasoning-Modus; Bilderzeugung; Spracheingabe und -ausgabe; Artefakte (HTML, React, SVG, Mermaid in einer Sandbox); Projekte mit dokumentbasierten Antworten; MCP-Konnektoren sowie ein Modellkatalog mit Hugging-Face-Suche.',
          'Die lokale API lauscht auf 127.0.0.1:7878 und spricht die OpenAI-API für Chat, Bilder, Spracherkennung, Sprachausgabe und Embeddings, sodass andere Apps auf demselben Rechner Ihre Modelle nutzen können. Pro ergänzt eine Opt-in-Ebene, die Bildschirm, Meetings und Zwischenablage aufzeichnet und speichert; laut Entwickler bleiben diese Daten auf dem Gerät. Pro ist in den Linux-Paketen nicht enthalten.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'Downloads, GitHub-Sterne und App-Store-Bewertung',
        itemHeadings: true,
        content: [
          '**Off Grid AI sieht je nach Quelle unterschiedlich aus, deshalb nennt diese Rezension jede Quelle mit ihrem Etikett.**',
          'Vom Entwickler angegeben: [getoffgridai.co](https://getoffgridai.co) nennt über 250.000 Downloads und eine Community mit über 600 Mitgliedern. Auf GitHub geprüft: Das [OGAM-Repository](https://github.com/off-grid-ai/OGAM) hat mehr als ' + st.de('off-grid-ai', 'bare') + ' Sterne; das [OGAD-Repository](https://github.com/off-grid-ai/OGAD) ist getrennt und hat eine eigene, deutlich kleinere Zahl.',
          'Der [App-Store-Eintrag](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) zeigt 3,6 Sterne bei 65 Bewertungen in Version 0.0.129. Das ist eine kleine Stichprobe und allein nicht ausreichend, um die Qualität zu beurteilen; sie gilt nur für iOS und sagt nichts über Android-, Desktop- oder GitHub-Nutzer. Fair gelesen: eine beachtliche, überprüfbare Open-Source-Gemeinde neben einer dünnen iOS-Bewertungshistorie.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Sicherheit',
        content: [
          '**Das erklärte Design von Off Grid AI ist Inferenz auf dem Gerät ohne Konto.** Laut Entwickler bleiben Chats und Dateien auf Ihrem Gerät, und anonyme Statistiken und Absturzberichte sind aus, solange Sie sie nicht einschalten; sie enthalten keine Prompts, Antworten oder Dateien (siehe die [Analytics-Notiz](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) des Entwicklers). Da die mobile App und der Desktop-Kern quelloffen sind, lassen sich diese Aussagen im Code prüfen. Pro ist Closed Source, sein Verhalten lässt sich so nicht prüfen.',
          'Funktionen, die nach außen gehen, tun das absichtlich. Das integrierte Websuche-Werkzeug, eine Einrichtung mit SearXNG, Brave Search oder Tavily und jeder angebundene externe OpenAI-kompatible Server senden Ihre Anfrage an diesen Dienst. Pro-Konnektoren wie E-Mail oder Kalender handeln über diese Konten, und laut Entwickler wird ohne Ihre Freigabe nichts gesendet. Die Pro-Lizenzierung läuft über einen externen Lizenzdienst.',
          'Sicherheit in der Praxis: Installieren Sie nur aus dem App Store, von den [GitHub-Releases](https://github.com/off-grid-ai/OGAM/releases/latest) oder von [getoffgridai.co](https://getoffgridai.co). Pro wird mit einem Lizenzschlüssel aktiviert, und der Entwickler bietet keine veränderten oder geknackten Builds an; eine „Mod-APK“ von einer Drittseite lässt sich daher nicht überprüfen und sollte gemieden werden. Dies ist eine Quellenprüfung, kein Sicherheitsaudit.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        itemHeadings: true,
        content: [
          '**Die Stärke von Off Grid AI ist die Kombination aus kostenlos, Open Core und plattformübergreifend; die Schwächen sind eine dünne App-Store-Historie und ein gemischtes Lizenzbild.**',
        ],
        columns: ['Vorteil', 'Einschränkung / Hinweis'],
        rows: [
          { 'Vorteil': 'Kostenlose Kern-App, kein Konto, kein Abo.', 'Einschränkung / Hinweis': 'Pro (119 $ einmalig oder 7,99 $/Monat) ist für Gedächtnis, Sync und freigegebene Aktionen nötig.' },
          { 'Vorteil': 'iOS, Android, macOS, Windows und Linux.', 'Einschränkung / Hinweis': 'Mobil (0.0.129) und Desktop (0.0.62) sind getrennte Codebasen mit eigenen Versionsnummern.' },
          { 'Vorteil': 'Mobil unter MIT, Desktop-Kern unter AGPL-3.0; Code prüfbar.', 'Einschränkung / Hinweis': 'Pro ist Closed Source, und AGPL-3.0 bringt Pflichten mit sich, wenn Sie weitergeben.' },
          { 'Vorteil': 'Chat, Vision, Bilder, Sprache und lokale API in einer App.', 'Einschränkung / Hinweis': 'Größere, bessere Modelle brauchen weiterhin einen Computer statt eines Smartphones.' },
          { 'Vorteil': 'Über 250.000 Downloads und eine prüfbare GitHub-Gemeinde.', 'Einschränkung / Hinweis': 'App-Store-Bewertung dünn: 3,6 Sterne bei 65 Bewertungen.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI im Vergleich zu Alternativen',
        content: [
          '**Die engsten Vergleiche zu Off Grid AI sind andere mobile und plattformübergreifende lokale KI-Apps, keine Cloud-Chatbot-Apps.** Die Zeilen unten fassen die jeweilige Rezension zusammen.',
        ],
        columns: ['App', 'Plattformen', 'Preis', 'Wichtigster Unterschied'],
        rows: [
          { 'App': '**[Off Grid AI](/de/power-local-llm/off-grid-ai-review)**', 'Plattformen': 'iOS/Android/macOS/Windows/Linux', 'Preis': 'Kostenlos (Pro optional)', 'Wichtigster Unterschied': 'Open Core, fünf Plattformen, lokale API am Desktop.' },
          { 'App': '**[Private LLM](/de/power-local-llm/private-llm-review)**', 'Plattformen': 'iPhone/iPad/Mac', 'Preis': '4,99 $ einmalig', 'Wichtigster Unterschied': 'Closed Source, nur Apple, kuratierter Modellkatalog.' },
          { 'App': '**[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)**', 'Plattformen': 'iOS/Android', 'Preis': 'Kostenlos', 'Wichtigster Unterschied': 'Open Source (MIT), nur mobil, keine Desktop-App.' },
          { 'App': '**[Enclave AI](/de/power-local-llm/enclave-ai-review)**', 'Plattformen': 'iPhone/iPad/Mac', 'Preis': 'Kostenlos (In-App-Käufe)', 'Wichtigster Unterschied': 'Lokale Chat-App nur für Apple-Geräte; Modellbibliotheken direkt vergleichen.' },
          { 'App': '**[Loci](/de/power-local-llm/loci-ai-review-offline-local-ai)**', 'Plattformen': 'iPhone/iPad/Android/Mac/Windows', 'Preis': 'Kostenlos', 'Wichtigster Unterschied': 'Kuratierte Modellliste und einfache Einrichtung.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer Off Grid AI nutzen sollte',
        content: [
          'Leser, die eine kostenlose lokale KI-App ohne Konto wollen, die auf Smartphone, Mac, Windows-PC und Linux-PC gleich funktioniert.',
          'Leser, denen es wichtig ist, den Quellcode hinter einem Datenschutzversprechen zu prüfen, statt sich auf Werbetexte zu verlassen.',
          'Leser, die Chat, Bilderzeugung, Sprache und eine lokale OpenAI-kompatible API in einer Desktop-App wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer Off Grid AI nicht nutzen sollte',
        content: [
          'Leser, die vor der Installation eine große, etablierte App-Store-Bewertungshistorie wünschen: Der iOS-Eintrag hat 65 Bewertungen.',
          'Leser, die einen vollständig quelloffenen Stack brauchen: Pro ist Closed Source, und der Desktop-Kern steht unter AGPL-3.0 statt MIT.',
          'Leser, die Modelle in Frontier-Größe ausführen wollen; dafür braucht es weiterhin Cloud-KI oder eine leistungsstarke Workstation. [Private LLM](/de/power-local-llm/private-llm-review) passt besser zu Lesern, die auf Apple-Geräten einen Einmalkauf bevorzugen.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Off Grid AI kostenlos?',
            a: 'Die Kern-App ist auf iOS, Android, macOS, Windows und Linux kostenlos, ohne Konto und ohne Abo für Chat, Vision, Bilderzeugung oder Spracheingabe auf dem Gerät. Die optionale Stufe Pro kostet laut Pro-Seite des Entwicklers 119 $ einmalig oder 7,99 $/Monat.',
          },
          {
            q: 'Was kostet Off Grid AI Pro, und brauche ich es?',
            a: 'Laut Pro-Seite des Entwicklers kostet Pro 119 $ einmalig oder 7,99 $/Monat, mit einem Schlüssel für bis zu 5 Geräte; beim Update dieser Seite wurde ein niedrigerer, zeitlich begrenzter Lifetime-Preis angezeigt. Für Chat, Vision, Bilder und Sprache im Kern brauchen Sie Pro nicht. Pro ergänzt Gedächtnis, freigegebene Aktionen und Sync über Ihre Geräte.',
          },
          {
            q: 'Ist Off Grid AI sicher?',
            a: 'Die mobile App (MIT) und der Desktop-Kern (AGPL-3.0) veröffentlichen ihren Quellcode auf GitHub, und laut Entwickler sind Statistiken aus, solange Sie sie nicht einschalten. Diese Rezension ist eine Quellenprüfung, kein Sicherheitsaudit. Installieren Sie nur aus dem App Store, von den GitHub-Releases oder von getoffgridai.co. Pro ist Closed Source.',
          },
          {
            q: 'Gibt es eine Off Grid AI Pro Mod-APK oder einen kostenlosen Lizenzschlüssel?',
            a: 'Der Entwickler verkauft Pro über seine eigene Pro-Seite und aktiviert es mit einem Lizenzschlüssel; veränderte Builds bietet er nicht an. Eine „Mod-APK“ oder ein Key-Generator von einer anderen Seite lässt sich nicht überprüfen und kann Schadsoftware enthalten, meiden Sie sie also. Eine kostenlose Alternative ist die kostenlose Kern-App.',
          },
          {
            q: 'Läuft Off Grid AI unter Windows, Mac und Linux?',
            a: 'Ja. Die Desktop-App OGAD hat einen signierten macOS-Build für Apple Silicon, einen Windows-x64-Installer und Linux-x64-Pakete (AppImage und .deb) für Ubuntu 24.04 oder neuer. Sie enthält eine lokale OpenAI-kompatible API auf 127.0.0.1:7878.',
          },
          {
            q: 'Wie installiere ich Off Grid AI unter Android?',
            a: 'Die README des Entwicklers nennt die APK im neuesten GitHub-Release des OGAM-Repositorys als Installationsweg für Android. Android fragt möglicherweise, ob Sie Installationen aus Ihrem Browser oder Dateimanager erlauben; laden Sie sie nur von der offiziellen GitHub-Releases-Seite herunter.',
          },
          {
            q: 'Warum hat Off Grid AI eine so niedrige App-Store-Bewertung?',
            a: 'Der iOS-Eintrag zeigt 3,6 Sterne bei 65 Bewertungen, eine kleine Stichprobe. Sie betrifft nur iOS und erfasst keine Android-, Desktop- oder GitHub-Nutzer, bei denen der Entwickler insgesamt über 250.000 Downloads angibt und das Mobil-Repository mehr als ' + st.de('off-grid-ai', 'bare') + ' Sterne hat.',
          },
          {
            q: 'Ist Off Grid AI Open Source?',
            a: 'Teilweise. Die mobile App OGAM steht unter MIT-Lizenz. Der Desktop-Kern OGAD steht unter AGPL-3.0. Die Pro-Funktionen liegen in einem separaten privaten Paket und sind nicht quelloffen. Beide Repositories gehören zur GitHub-Organisation off-grid-ai.',
          },
          {
            q: 'Warum haben Desktop- und Mobil-App unterschiedliche Versionsnummern?',
            a: 'Es sind getrennte Codebasen mit unabhängigen Releases. Zum Zeitpunkt dieses Updates ist die neueste stabile Mobil-Version 0.0.129 und die neueste Desktop-Version 0.0.62. Unterschiedliche Versionsnummern sind zu erwarten und kein Fehler.',
          },
          {
            q: 'Welche Alternativen zu Off Grid AI gibt es?',
            a: 'Private LLM (nur Apple, Einmalkauf), PocketPal AI (kostenlos, Open Source, nur mobil), Enclave AI und Loci sind die engsten Vergleiche; Details finden Sie in der Tabelle oben und in der jeweiligen Rezension.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**Off Grid AI ist eine der breitesten kostenlosen Optionen für lokale KI, mit zwei ehrlichen Vorbehalten: einer dünnen App-Store-Bewertung und einem gemischten statt vollständig offenen Lizenzbild.** Die Kern-App ist kostenlos, ohne Konto und auf fünf Plattformen verfügbar; der Mobil-Code steht unter MIT, der Desktop-Kern unter AGPL-3.0, und Pro ist Closed Source für 119 $ einmalig oder 7,99 $/Monat. Eine geprüfte GitHub-Gemeinde und vom Entwickler angegebene über 250.000 Downloads stehen neben 3,6 Sternen bei 65 Bewertungen. Wer die breiteste kostenlose Auswahl will, sollte sie installieren und selbst urteilen; wer eine lange Bewertungshistorie oder einen Einmalkauf auf Apple-Geräten bevorzugt, vergleicht [Private LLM](/de/power-local-llm/private-llm-review). Preise in US-Dollar; die Preise in Deutschland können abweichen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        content: [
          '[Offizielle Website von Off Grid AI](https://getoffgridai.co) — Download-Zahl, Community-Größe und die Angabe, dass keine Verbindung zu offgridai.us besteht.',
          '[Pro-Seite von Off Grid AI](https://getoffgridai.co/pro/) — Pro-Preise, befristetes Angebot und 5-Geräte-Schlüssel.',
          '[Off Grid AI: Local AI & Images App im App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — iOS-Version, Bewertung, Bewertungszahl und Anforderungen.',
          '[OGAM-Repository](https://github.com/off-grid-ai/OGAM) — Mobil-README, MIT-Lizenz, Sternzahl, Releases und Tempoangaben (vom Entwickler angegeben).',
          '[OGAD-Repository](https://github.com/off-grid-ai/OGAD) — Desktop-README, AGPL-3.0-Lizenz, Plattformen, lokale API und Releases.',
          '[GitHub-Organisation off-grid-ai](https://github.com/off-grid-ai) — Repository-Liste.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        content: [
          '[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — ein breiteres Verzeichnis lokaler LLM-Werkzeuge über Plattformen hinweg.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige, nur für Apple verfügbare Closed-Source-Alternative.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, quelloffene, rein mobile Alternative.',
          '[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — eine weitere kostenlose lokale KI-App für Apple-Geräte zum Vergleich der Modellbibliotheken.',
          '[Loci-AI-Rezension](/de/power-local-llm/loci-ai-review-offline-local-ai) — eine kuratierte, einfach einzurichtende plattformübergreifende Alternative.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-fr.webp',
    title: 'Avis Off Grid AI : IA locale pour iOS, Android, macOS, Windows et Linux',
    seoTitle: 'Avis Off Grid AI : prix, sécurité, 5 plateformes',
    intro:
      'Off Grid AI, développée par [Wednesday Solutions, Inc.](https://getoffgridai.co), est une application gratuite qui exécute des modèles d\'IA à poids ouverts sur votre propre appareil, sans compte, sur cinq plateformes : iOS, Android, macOS, Windows et Linux. Selon le site du développeur, elle a dépassé [250 000 téléchargements](https://getoffgridai.co), et son dépôt mobile, [OGAM sur GitHub](https://github.com/off-grid-ai/OGAM), compte plus de ' + st.fr('off-grid-ai', 'bare') + ' étoiles sous licence MIT. L\'application de bureau, [OGAD](https://github.com/off-grid-ai/OGAD), est un projet « open core » sous AGPL-3.0, et le niveau Pro optionnel (119 $ à vie ou 7,99 $/mois) est propriétaire. La [fiche App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) affiche 3,6 étoiles pour 65 avis, un petit échantillon. Cette vérification des sources compare les chiffres du développeur avec GitHub et l\'App Store, et répond aux questions les plus recherchées : combien coûte Pro, l\'application est-elle sûre, et que fait la version de bureau ?',
    metaDescription:
      'Avis Off Grid AI 2026 : IA locale gratuite pour iOS, Android, Mac, Windows, Linux. Pro : 119 $ à vie ou 7,99 $/mois. Licences et sécurité vérifiées.',
    twitterDescription:
      'Avis Off Grid AI 2026 : IA locale gratuite pour iOS, Android, macOS, Windows et Linux. Pro coûte 119 $ à vie ou 7,99 $/mois selon le développeur. Licences (MIT mobile, AGPL-3.0 bureau), sécurité, fonctions de bureau et alternatives vérifiées sur GitHub et l\'App Store.',
    audience:
      'Lecteurs qui comparent des applications d\'IA locale gratuites, open source et multiplateformes à des alternatives payantes ou mobiles uniquement — prix, licences, sécurité, application de bureau, modèles pris en charge, note App Store et confidentialité.',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis Off Grid AI',
    targetKeywords: [
      'avis off grid ai',
      'off grid ai android',
      'off grid ai desktop',
      'off grid ai pro prix',
      'off grid ai sécurité',
      'off grid ai windows',
      'off grid ai github',
      'alternative off grid ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Smartphone Android', 'Mac Apple Silicon', 'PC Windows (x64)', 'PC Linux (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI est une application gratuite qui exécute des modèles de langage, de vision, d\'image et de parole à poids ouverts sur votre propre appareil — iOS, Android, macOS, Windows et Linux — sans compte.** Développée par [Wednesday Solutions, Inc.](https://getoffgridai.co), elle annonce [250 000 téléchargements](https://getoffgridai.co). Son dépôt mobile, [OGAM](https://github.com/off-grid-ai/OGAM), est sous licence MIT avec plus de ' + st.fr('off-grid-ai', 'bare') + ' étoiles GitHub ; l\'application de bureau, [OGAD](https://github.com/off-grid-ai/OGAD), est sous AGPL-3.0. Le niveau Pro optionnel coûte 119 $ à vie ou 7,99 $/mois, selon la [page Pro](https://getoffgridai.co/pro/) du développeur, et les fonctions Pro ne sont pas open source. La [fiche App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) affiche 3,6 étoiles pour seulement 65 avis : un signal faible. Il s\'agit d\'une vérification des sources (affirmations du développeur, GitHub, fiches des stores), pas d\'un test de performance pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Off Grid AI est-elle gratuite, et son installation est-elle sûre ?',
        answer:
          'L\'application de base est gratuite sur les cinq plateformes et ne demande aucun compte. La sécurité se vérifie plutôt qu\'elle ne se croit sur parole : l\'application mobile et le cœur de l\'application de bureau publient leur code source sur GitHub, et le développeur indique que les statistiques et les rapports de plantage sont désactivés tant que vous ne les activez pas. Installez-la uniquement depuis l\'App Store, les versions GitHub ou le site du développeur. Pro est un achat distinct avec clé de licence ; le développeur ne propose pas de versions Pro modifiées ou piratées, et un « mod APK » non officiel ne peut pas être vérifié.',
        bullets: [
          'Application de base gratuite : pas de compte, pas d\'abonnement — voir le [site](https://getoffgridai.co) du développeur.',
          'Cinq plateformes : iOS 17+, Android (APK via les [versions GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)), macOS (Apple Silicon), Windows (x64) et Linux (x64, Ubuntu 24.04+).',
          'Licences : le mobile [OGAM](https://github.com/off-grid-ai/OGAM) est sous MIT ; le bureau [OGAD](https://github.com/off-grid-ai/OGAD) est sous AGPL-3.0 ; Pro est propriétaire.',
          'Pro : 119 $ à vie ou 7,99 $/mois, une clé pour jusqu\'à 5 appareils, selon la [page Pro](https://getoffgridai.co/pro/) du développeur. Un prix à vie plus bas, limité dans le temps, y figurait lors de la mise à jour de cette page.',
          'La note App Store est mince : 3,6 étoiles pour 65 avis sur la [fiche iOS](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Ce qu\'est Off Grid AI', anchor: 'what-is-off-grid-ai' },
      { label: 'Télécharger sur chaque plateforme', anchor: 'get-it' },
      { label: 'Comment démarrer', anchor: 'how-to-get-started' },
      { label: 'Prix : cœur gratuit vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: 'Modèles pris en charge et vitesse', anchor: 'supported-models' },
      { label: 'Application de bureau : macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: 'Téléchargements, étoiles GitHub et note App Store', anchor: 'traction-and-ratings' },
      { label: 'Confidentialité et sécurité', anchor: 'privacy' },
      { label: 'Compromis : avantages vs. limites', anchor: 'tradeoffs' },
      { label: 'Off Grid AI vs. alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser Off Grid AI', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser Off Grid AI', anchor: 'who-should-not-use' },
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
            text: 'Off Grid AI est une application gratuite et sans compte de Wednesday Solutions, Inc. qui exécute des modèles de langage, de vision, d\'image et de parole à poids ouverts sur iOS, Android, macOS, Windows et Linux, avec une application mobile sous MIT, un cœur de bureau sous AGPL-3.0 et un niveau Pro optionnel propriétaire.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-la comme une alternative gratuite à un chatbot par abonnement : vous l\'installez sur votre téléphone ou votre ordinateur, vous téléchargez un modèle une fois, puis la conversation, la génération d\'images et la saisie vocale tournent sur votre matériel sans connexion internet.',
          },
        ],
        items: [
          'Cœur gratuit : ni compte ni abonnement pour la conversation, la vision, la génération d\'images et la saisie vocale sur l\'appareil.',
          'Cinq plateformes : iOS, Android, macOS, Windows et Linux. Dernières versions stables lors de cette mise à jour : mobile 0.0.129 (publiée le 02/12/2026), bureau 0.0.62 (publiée le 02/12/2026).',
          'Licences : le mobile [OGAM](https://github.com/off-grid-ai/OGAM) est sous MIT, le bureau [OGAD](https://github.com/off-grid-ai/OGAD) sous AGPL-3.0, et Pro est un paquet propriétaire distinct.',
          'Pro coûte 119 $ à vie ou 7,99 $/mois, une clé pour jusqu\'à 5 appareils, selon la [page Pro](https://getoffgridai.co/pro/) du développeur ; un prix à vie plus bas, limité dans le temps, était affiché lors de la mise à jour de cette page, et le développeur indique qu\'il peut prendre fin à tout moment.',
          'Audience : plus de 250 000 téléchargements (annoncés par le développeur) et plus de ' + st.fr('off-grid-ai', 'bare') + ' étoiles GitHub sur le dépôt mobile (vérifiées sur GitHub) ; la fiche App Store affiche 3,6 étoiles pour 65 avis.',
          'Confidentialité : l\'inférence tourne sur votre appareil ; selon le développeur, les statistiques anonymes et les rapports de plantage sont désactivés tant que vous ne les activez pas. Les fonctions qui sortent volontairement, comme la recherche web ou un serveur de modèles distant, envoient votre requête à ce service.',
          'Vitesse (annoncée par le développeur, non mesurée par PromptQuorum) : 15-30 jetons/s sur les CPU de téléphones haut de gamme et 20-40 jetons/s sur les GPU Snapdragon 8 Gen 2+.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Ce qu\'est Off Grid AI',
        content: [
          '**Off Grid AI est une application qui télécharge des modèles d\'IA à poids ouverts et les exécute sur votre propre téléphone, tablette, Mac, PC Windows ou PC Linux.** Une fois un modèle téléchargé, la conversation, la vision, la génération d\'images et la transcription vocale peuvent fonctionner sans connexion internet.',
          'Elle est développée par [Wednesday Solutions, Inc.](https://getoffgridai.co). Le projet est réparti entre plusieurs dépôts de l\'[organisation GitHub off-grid-ai](https://github.com/off-grid-ai) : [OGAM](https://github.com/off-grid-ai/OGAM) pour iOS et Android (MIT), [OGAD](https://github.com/off-grid-ai/OGAD) pour macOS, Windows et Linux (open core sous AGPL-3.0), ainsi que de plus petits dépôts pour la gouvernance en entreprise (OGAC) et le partage local de fichiers (OGAS).',
          'Ne la confondez pas avec d\'autres produits appelés « Off Grid » ou « OffGrid AI ». Le site du développeur précise qu\'elle n\'est pas affiliée à offgridai.us, un livre blanc sur l\'alimentation de centres de données d\'IA par du solaire hors réseau. La fiche iOS s\'intitule [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) et le domaine du projet est [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'Télécharger sur chaque plateforme',
        itemHeadings: true,
        content: [
          '**Off Grid AI propose un téléchargement vérifié distinct pour chaque plateforme ; il n\'existe pas d\'installateur « officiel » unique.**',
        ],
        columns: ['Plateforme', 'Où l\'obtenir', 'Remarques'],
        rows: [
          { 'Plateforme': '**iOS**', 'Où l\'obtenir': '[Fiche App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'Remarques': 'Nécessite iOS 17.0+. Téléchargement gratuit, version 0.0.129, achat Pro intégré.' },
          { 'Plateforme': '**Android**', 'Où l\'obtenir': '[APK sur les versions GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)', 'Remarques': 'Le README du développeur indique l\'APK de la dernière version GitHub comme voie d\'installation Android.' },
          { 'Plateforme': '**macOS**', 'Où l\'obtenir': '[Téléchargement DMG](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'Remarques': 'Apple Silicon, signé et notarisé selon le développeur. Version bureau 0.0.62.' },
          { 'Plateforme': '**Windows**', 'Où l\'obtenir': '[Installateur .exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'Remarques': 'Installateur Windows x64, même canal de versions que macOS.' },
          { 'Plateforme': '**Linux**', 'Où l\'obtenir': '[Téléchargement AppImage](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'Remarques': 'x64, Ubuntu 24.04 ou plus récent ; aussi un paquet .deb. Application de base uniquement : Pro n\'est pas inclus sous Linux.' },
        ],
        note: 'Cet avis est un complément à la fiche d\'Off Grid AI dans le [répertoire des logiciels LLM locaux](/fr/directory). Les liens ci-dessus proviennent du README et des pages de versions du développeur ; numéros de version, prérequis et prix changent d\'une version à l\'autre, confirmez-les donc sur [getoffgridai.co](https://getoffgridai.co) avant d\'installer.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment démarrer',
        content: [
          '**Installer Off Grid AI prend cinq étapes et aucune création de compte, sur toutes les plateformes.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'application pour votre plateforme',
            whyItMatters: 'Utilisez l\'App Store, l\'APK Android ou les téléchargements macOS, Windows et Linux ci-dessus. L\'installation de l\'application elle-même est gratuite sur chaque plateforme.',
          },
          {
            title: 'Choisir un modèle adapté à votre appareil',
            whyItMatters: 'Off Grid AI exécute des modèles au format GGUF comme Llama, Qwen3, Gemma et Phi-4. Les téléphones et tablettes gèrent des modèles quantifiés plus petits ; un Mac, un PC Windows ou Linux avec plus de mémoire peut en exécuter de plus grands. Les applications signalent les modèles qui peuvent utiliser votre GPU ou NPU.',
          },
          {
            title: 'Télécharger le modèle une fois',
            whyItMatters: 'Les fichiers de modèles vont d\'environ 1 Go à plusieurs dizaines de gigaoctets selon la taille et la quantification. Cette étape demande une connexion internet ; les suivantes non.',
          },
          {
            title: 'Discuter, générer des images ou dicter hors ligne',
            whyItMatters: 'Une fois le modèle téléchargé, activez le mode avion pour vérifier vous-même le fonctionnement hors ligne. Le chat texte, la génération d\'images et la reconnaissance vocale basée sur Whisper fonctionnent sans connexion réseau.',
          },
          {
            title: 'Facultatif : connecter d\'autres outils ou passer à Pro',
            whyItMatters: 'Les applications gratuites peuvent se connecter à d\'autres serveurs compatibles OpenAI de votre réseau, et l\'application de bureau inclut des connecteurs MCP. Pro est un achat distinct et facultatif. Le développeur anime une communauté Slack et un subreddit [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/) pour l\'assistance.',
          },
        ],
        note: 'Listes de modèles, tailles de téléchargement et versions minimales du système changent d\'une version à l\'autre. Confirmez les détails actuels dans l\'application ou sur [getoffgridai.co](https://getoffgridai.co) avant un gros téléchargement avec un forfait de données limité.',
      },
      pricing: {
        id: 'pricing',
        title: 'Prix : cœur gratuit vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**L\'application de base Off Grid AI est gratuite sur toutes les plateformes, sans compte ni abonnement.** Pro est un niveau payant facultatif ; les chiffres ci-dessous proviennent de la [page Pro](https://getoffgridai.co/pro/) du développeur et du [README d\'OGAM](https://github.com/off-grid-ai/OGAM), en dollars américains.',
        ],
        columns: ['Niveau', 'Prix', 'Ce qui est inclus'],
        rows: [
          { 'Niveau': '**Application de base**', 'Prix': 'Gratuit', 'Ce qui est inclus': 'Conversation, vision, génération d\'images et saisie vocale sur l\'appareil ; pas de compte, pas d\'abonnement.' },
          { 'Niveau': '**Pro, à vie**', 'Prix': '119 $ une fois', 'Ce qui est inclus': 'Une clé pour jusqu\'à 5 appareils. Selon le développeur, le prix monte à mesure que les places se vendent, vers 149 $.' },
          { 'Niveau': '**Pro, mensuel**', 'Prix': '7,99 $/mois', 'Ce qui est inclus': 'Mêmes fonctions Pro ; selon le développeur, le tarif mensuel passera à 9,99 $.' },
          { 'Niveau': '**Offre à vie limitée**', 'Prix': '34,99 $ une fois', 'Ce qui est inclus': 'Affichée sur la page Pro lors de la mise à jour de cette page ; le développeur indique qu\'elle peut prendre fin à tout moment.' },
        ],
        note: 'Selon le développeur, Pro ajoute une mémoire de votre travail, des actions que vous approuvez avant tout envoi et la synchronisation entre vos propres appareils ; Pro est un paquet propriétaire distinct. Prix et offres changent, confirmez-les donc sur la [page Pro](https://getoffgridai.co/pro/) avant d\'acheter. PromptQuorum ne perçoit rien sur les ventes de Pro.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'Modèles pris en charge et vitesse',
        content: [
          '**Off Grid AI exécute tout modèle de langage au format GGUF, ainsi que des modèles dédiés d\'image, de vision et de parole, au lieu de vous limiter à une seule liste sélectionnée.**',
          'Texte et conversation : Qwen3, Llama, Gemma 3 et Gemma 4, Phi-4 et tout fichier GGUF que vous apportez. Vision : des modèles comme SmolVLM et Qwen3-VL. Images : modèles de la famille Stable Diffusion sur mobile (accélérés par NPU sur Snapdragon, Core ML sur iOS) et SDXL-Lightning, SDXL, SD 1.5/2.1 et Z-Image-Turbo dans le cœur de bureau. Parole : Whisper et NVIDIA Parakeet pour la reconnaissance vocale, Kokoro pour la synthèse vocale. Les modèles qui conviennent dépendent de la version de l\'application et de la mémoire de l\'appareil ; les plus grands exigent généralement un ordinateur plutôt qu\'un téléphone.',
          'Vitesse, annoncée par le développeur dans le README d\'OGAM et non mesurée par PromptQuorum : 15-30 jetons/s sur les CPU de téléphones haut de gamme, 20-40 jetons/s sur les GPU Adreno d\'un Snapdragon 8 Gen 2 ou plus récent, génération d\'image en 5-10 secondes sur un NPU Snapdragon et environ 7 secondes pour une réponse de vision. Le développeur a testé sur Snapdragon 8 Gen 2/3 et Apple A17 Pro, et qualifie la voie NPU Hexagon d\'expérimentale.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'Application de bureau : macOS, Windows, Linux',
        content: [
          '**L\'application de bureau, OGAD, est un environnement d\'exécution local d\'abord, avec un studio intégré et une API locale compatible OpenAI.** Elle exécute les modèles via des builds intégrés de llama.cpp, stable-diffusion.cpp et whisper.cpp.',
          'Fonctions de base gratuites, selon le [README d\'OGAD](https://github.com/off-grid-ai/OGAD) : conversation texte, vision et mode raisonnement ; génération d\'images ; entrée et sortie vocales ; artefacts (HTML, React, SVG, Mermaid dans un bac à sable) ; projets avec réponses fondées sur vos documents ; connecteurs MCP ; catalogue de modèles avec recherche Hugging Face.',
          'L\'API locale écoute sur 127.0.0.1:7878 et parle l\'API OpenAI pour la conversation, les images, la reconnaissance vocale, la synthèse vocale et les embeddings, de sorte que d\'autres applications de la même machine peuvent utiliser vos modèles. Pro ajoute une couche optionnelle qui enregistre et mémorise votre écran, vos réunions et votre presse-papiers ; selon le développeur, ces données restent sur l\'appareil. Pro n\'est pas inclus dans les paquets Linux.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'Téléchargements, étoiles GitHub et note App Store',
        itemHeadings: true,
        content: [
          '**Off Grid AI paraît différente selon la source consultée ; cet avis indique donc chaque source avec son étiquette.**',
          'Annoncé par le développeur : [getoffgridai.co](https://getoffgridai.co) indique plus de 250 000 téléchargements et une communauté de plus de 600 membres. Vérifié sur GitHub : le [dépôt OGAM](https://github.com/off-grid-ai/OGAM) compte plus de ' + st.fr('off-grid-ai', 'bare') + ' étoiles et le [dépôt OGAD](https://github.com/off-grid-ai/OGAD) est distinct, avec un nombre propre bien plus faible.',
          'La [fiche App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) affiche 3,6 étoiles pour 65 avis en version 0.0.129. C\'est un petit échantillon, insuffisant à lui seul pour juger la qualité ; il ne concerne qu\'iOS et ne dit rien des utilisateurs Android, bureau ou GitHub. La lecture équitable : une communauté open source importante et vérifiable, face à un historique d\'avis iOS mince.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et sécurité',
        content: [
          '**La conception annoncée d\'Off Grid AI est une inférence sur l\'appareil, sans compte.** Selon le développeur, les conversations et fichiers restent sur votre appareil, et les statistiques anonymes et rapports de plantage sont désactivés tant que vous ne les activez pas ; ils n\'incluent jamais invites, réponses ou fichiers (voir la [note sur l\'analyse d\'usage](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) du développeur). L\'application mobile et le cœur de bureau étant open source, ces affirmations peuvent être vérifiées dans le code. Pro est propriétaire : son comportement ne peut pas être vérifié de la même façon.',
          'Les fonctions qui sortent de l\'appareil le font volontairement. L\'outil de recherche web intégré, une configuration SearXNG, Brave Search ou Tavily, et tout serveur distant compatible OpenAI que vous connectez envoient votre requête à ce service. Les connecteurs Pro, comme la messagerie ou l\'agenda, agissent via ces comptes, et le développeur indique que rien n\'est envoyé sans votre approbation. La licence Pro passe par un service de licences tiers.',
          'La sécurité en pratique : installez uniquement depuis l\'App Store, les [versions GitHub](https://github.com/off-grid-ai/OGAM/releases/latest) ou [getoffgridai.co](https://getoffgridai.co). Pro s\'active avec une clé de licence et le développeur ne propose pas de versions modifiées ou piratées ; un « mod APK » d\'un site tiers ne peut donc pas être vérifié et doit être évité. Il s\'agit d\'une revue des sources, pas d\'un audit de sécurité.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'Compromis : avantages vs. limites',
        itemHeadings: true,
        content: [
          '**La force d\'Off Grid AI est d\'être à la fois gratuite, open core et multiplateforme ; ses faiblesses sont un historique App Store mince et des licences mixtes.**',
        ],
        columns: ['Avantage', 'Limite / remarque'],
        rows: [
          { 'Avantage': 'Application de base gratuite, sans compte ni abonnement.', 'Limite / remarque': 'Pro (119 $ à vie ou 7,99 $/mois) est nécessaire pour la mémoire, la synchro et les actions approuvées.' },
          { 'Avantage': 'iOS, Android, macOS, Windows et Linux.', 'Limite / remarque': 'Mobile (0.0.129) et bureau (0.0.62) sont des bases de code distinctes avec leurs propres numéros de version.' },
          { 'Avantage': 'Mobile sous MIT ; cœur de bureau sous AGPL-3.0 ; code vérifiable.', 'Limite / remarque': 'Pro est propriétaire, et l\'AGPL-3.0 impose des obligations si vous redistribuez.' },
          { 'Avantage': 'Conversation, vision, images, voix et API locale dans une seule application.', 'Limite / remarque': 'Les modèles plus grands et de meilleure qualité exigent toujours un ordinateur plutôt qu\'un téléphone.' },
          { 'Avantage': 'Plus de 250 000 téléchargements et une communauté GitHub vérifiable.', 'Limite / remarque': 'Note App Store mince : 3,6 étoiles pour 65 avis.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI vs. alternatives',
        content: [
          '**Les comparaisons les plus proches d\'Off Grid AI sont d\'autres applications d\'IA locale mobiles et multiplateformes, pas des applications de chatbot cloud.** Les lignes ci-dessous résument l\'avis de chaque outil.',
        ],
        columns: ['Application', 'Plateformes', 'Prix', 'Différence clé'],
        rows: [
          { 'Application': '**[Off Grid AI](/fr/power-local-llm/off-grid-ai-review)**', 'Plateformes': 'iOS/Android/macOS/Windows/Linux', 'Prix': 'Gratuit (Pro facultatif)', 'Différence clé': 'Open core, cinq plateformes, API locale sur bureau.' },
          { 'Application': '**[Private LLM](/fr/power-local-llm/private-llm-review)**', 'Plateformes': 'iPhone/iPad/Mac', 'Prix': '4,99 $ une fois', 'Différence clé': 'Code fermé, Apple uniquement, catalogue de modèles sélectionnés.' },
          { 'Application': '**[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)**', 'Plateformes': 'iOS/Android', 'Prix': 'Gratuit', 'Différence clé': 'Open source (MIT), mobile uniquement, pas d\'application de bureau.' },
          { 'Application': '**[Enclave AI](/fr/power-local-llm/enclave-ai-review)**', 'Plateformes': 'iPhone/iPad/Mac', 'Prix': 'Gratuit (achats intégrés)', 'Différence clé': 'Application de chat local réservée aux appareils Apple ; comparez directement les bibliothèques de modèles.' },
          { 'Application': '**[Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai)**', 'Plateformes': 'iPhone/iPad/Android/Mac/Windows', 'Prix': 'Gratuit', 'Différence clé': 'Liste de modèles sélectionnés et prise en main simple.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser Off Grid AI',
        content: [
          'Les lecteurs qui veulent une application d\'IA locale gratuite et sans compte, qui fonctionne de la même façon sur un téléphone, un Mac, un PC Windows et un PC Linux.',
          'Les lecteurs qui tiennent à pouvoir vérifier le code derrière une promesse de confidentialité plutôt que de se fier à un texte marketing.',
          'Les lecteurs qui veulent conversation, génération d\'images, voix et une API locale compatible OpenAI dans une seule application de bureau.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser Off Grid AI',
        content: [
          'Les lecteurs qui veulent un historique de notes App Store important avant d\'installer : la fiche iOS compte 65 avis.',
          'Les lecteurs qui exigent une pile entièrement open source : Pro est propriétaire et le cœur de bureau est sous AGPL-3.0 plutôt que MIT.',
          'Les lecteurs qui veulent exécuter des modèles de très grande taille ; ceux-ci exigent toujours une IA cloud ou une station de travail haut de gamme. [Private LLM](/fr/power-local-llm/private-llm-review) convient mieux à ceux qui préfèrent un achat unique sur appareils Apple.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Off Grid AI est-elle gratuite ?',
            a: 'L\'application de base est gratuite sur iOS, Android, macOS, Windows et Linux, sans compte ni abonnement pour la conversation, la vision, la génération d\'images ou la saisie vocale sur l\'appareil. Le niveau Pro facultatif coûte 119 $ à vie ou 7,99 $/mois, selon la page Pro du développeur.',
          },
          {
            q: 'Combien coûte Off Grid AI Pro, et en ai-je besoin ?',
            a: 'Selon la page Pro du développeur, Pro coûte 119 $ une fois ou 7,99 $/mois, avec une clé pour jusqu\'à 5 appareils ; un prix à vie plus bas, limité dans le temps, était affiché lors de la mise à jour de cette page. Vous n\'avez pas besoin de Pro pour la conversation, la vision, les images et la voix de base. Pro ajoute la mémoire, les actions approuvées et la synchronisation entre vos appareils.',
          },
          {
            q: 'Off Grid AI est-elle sûre ?',
            a: 'L\'application mobile (MIT) et le cœur de bureau (AGPL-3.0) publient leur code source sur GitHub, et le développeur indique que les statistiques sont désactivées tant que vous ne les activez pas. Cet avis est une revue des sources, pas un audit de sécurité. Installez uniquement depuis l\'App Store, les versions GitHub ou getoffgridai.co. Pro est propriétaire.',
          },
          {
            q: 'Existe-t-il un mod APK d\'Off Grid AI Pro ou une clé de licence gratuite ?',
            a: 'Le développeur vend Pro via sa propre page Pro et l\'active avec une clé de licence ; il ne propose pas de versions modifiées. Un « mod APK » ou un générateur de clés d\'un autre site ne peut pas être vérifié et peut contenir un logiciel malveillant : évitez-les. Une alternative gratuite est l\'application de base gratuite.',
          },
          {
            q: 'Off Grid AI fonctionne-t-elle sous Windows, Mac et Linux ?',
            a: 'Oui. L\'application de bureau OGAD propose un build macOS signé pour Apple Silicon, un installateur Windows x64 et des paquets Linux x64 (AppImage et .deb) pour Ubuntu 24.04 ou plus récent. Elle inclut une API locale compatible OpenAI sur 127.0.0.1:7878.',
          },
          {
            q: 'Comment installer Off Grid AI sur Android ?',
            a: 'Le README du développeur indique l\'APK de la dernière version GitHub du dépôt OGAM comme voie d\'installation Android. Android peut vous demander d\'autoriser les installations depuis votre navigateur ou gestionnaire de fichiers ; ne la téléchargez que depuis la page officielle des versions GitHub.',
          },
          {
            q: 'Pourquoi Off Grid AI a-t-elle une note App Store aussi basse ?',
            a: 'La fiche iOS affiche 3,6 étoiles pour 65 avis, un petit échantillon. Elle ne concerne qu\'iOS et ne reflète pas les utilisateurs Android, bureau ou GitHub, où le développeur annonce plus de 250 000 téléchargements au total et où le dépôt mobile compte plus de ' + st.fr('off-grid-ai', 'bare') + ' étoiles.',
          },
          {
            q: 'Off Grid AI est-elle open source ?',
            a: 'En partie. L\'application mobile, OGAM, est sous licence MIT. Le cœur de bureau, OGAD, est sous AGPL-3.0. Les fonctions Pro se trouvent dans un paquet privé distinct et ne sont pas open source. Les deux dépôts appartiennent à l\'organisation GitHub off-grid-ai.',
          },
          {
            q: 'Pourquoi les applications de bureau et mobile ont-elles des numéros de version différents ?',
            a: 'Ce sont des bases de code distinctes avec des versions indépendantes. Lors de cette mise à jour, la dernière version stable mobile est 0.0.129 et la dernière version de bureau est 0.0.62. Des numéros différents sont normaux, pas une erreur.',
          },
          {
            q: 'Quelles sont les meilleures alternatives à Off Grid AI ?',
            a: 'Private LLM (Apple uniquement, achat unique), PocketPal AI (gratuit, open source, mobile uniquement), Enclave AI et Loci sont les comparaisons les plus proches ; voir le tableau ci-dessus et l\'avis de chaque outil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Off Grid AI est l\'une des options d\'IA locale gratuites les plus larges, avec deux réserves honnêtes : une note App Store mince et un paysage de licences mixte plutôt qu\'entièrement ouvert.** L\'application de base est gratuite, sans compte et disponible sur cinq plateformes ; le code mobile est sous MIT, le cœur de bureau sous AGPL-3.0 et Pro est propriétaire à 119 $ à vie ou 7,99 $/mois. Une communauté GitHub vérifiée et plus de 250 000 téléchargements annoncés par le développeur côtoient 3,6 étoiles pour 65 avis. Qui veut le choix gratuit le plus large peut l\'installer et juger ; qui veut un long historique d\'avis ou un achat unique sur appareils Apple comparera [Private LLM](/fr/power-local-llm/private-llm-review). Prix en dollars US ; les prix en France peuvent varier.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        content: [
          '[Site officiel d\'Off Grid AI](https://getoffgridai.co) — nombre de téléchargements, taille de la communauté et mention de non-affiliation avec offgridai.us.',
          '[Page Pro d\'Off Grid AI](https://getoffgridai.co/pro/) — prix de Pro, offre limitée et clé pour 5 appareils.',
          '[Off Grid AI: Local AI & Images App sur l\'App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — version iOS, note, nombre d\'avis et prérequis.',
          '[Dépôt OGAM](https://github.com/off-grid-ai/OGAM) — README mobile, licence MIT, nombre d\'étoiles, versions et chiffres de vitesse (annoncés par le développeur).',
          '[Dépôt OGAD](https://github.com/off-grid-ai/OGAD) — README bureau, licence AGPL-3.0, plateformes, API locale et versions.',
          '[Organisation GitHub off-grid-ai](https://github.com/off-grid-ai) — liste des dépôts.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        content: [
          '[L\'annuaire complet des logiciels LLM locaux](/fr/directory) — un annuaire plus large d\'outils LLM locaux sur toutes les plateformes.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une alternative payante, à code fermé, réservée à Apple.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une alternative gratuite, open source, mobile uniquement.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — une autre application locale gratuite, pour les appareils Apple, pour comparer les bibliothèques de modèles.',
          '[Avis Loci AI](/fr/power-local-llm/loci-ai-review-offline-local-ai) — une alternative multiplateforme sélectionnée et à faible friction.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-es.webp',
    title: 'Reseña de Off Grid AI: IA local para iOS, Android, macOS, Windows y Linux',
    seoTitle: 'Reseña de Off Grid AI: precio, seguridad, 5 sistemas',
    intro:
      'Off Grid AI, creada por [Wednesday Solutions, Inc.](https://getoffgridai.co), es una app gratuita que ejecuta modelos de IA de pesos abiertos en tu propio dispositivo, sin cuenta, en cinco plataformas: iOS, Android, macOS, Windows y Linux. Según el propio sitio del desarrollador, ha superado [250.000 descargas](https://getoffgridai.co), y su repositorio móvil, [OGAM en GitHub](https://github.com/off-grid-ai/OGAM), tiene más de ' + st.es('off-grid-ai', 'bare') + ' estrellas con licencia MIT. La app de escritorio, [OGAD](https://github.com/off-grid-ai/OGAD), es un proyecto «open core» con licencia AGPL-3.0, y el nivel Pro opcional (119 USD de por vida o 7,99 USD/mes) es de código cerrado. La [ficha de la App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) muestra 3,6 estrellas con 65 valoraciones, una muestra pequeña. Esta revisión de fuentes compara las cifras del desarrollador con GitHub y la App Store, y responde a las preguntas más buscadas: cuánto cuesta Pro, si la app es segura y qué hace la versión de escritorio.',
    metaDescription:
      'Reseña de Off Grid AI 2026: IA local gratuita para iOS, Android, Mac, Windows y Linux. Pro: 119 USD de por vida o 7,99 USD/mes. Licencias y seguridad.',
    twitterDescription:
      'Reseña de Off Grid AI 2026: IA local gratuita para iOS, Android, macOS, Windows y Linux. Pro cuesta 119 USD de por vida o 7,99 USD/mes según el desarrollador. Licencias (MIT móvil, AGPL-3.0 escritorio), seguridad, funciones de escritorio y alternativas revisadas con GitHub y la App Store.',
    audience:
      'Lectores que comparan apps de IA local gratuitas, de código abierto y multiplataforma con alternativas de pago o solo móviles: precios, licencias, seguridad, app de escritorio, modelos compatibles, valoración en la App Store y privacidad.',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Off Grid AI',
    targetKeywords: [
      'off grid ai reseña',
      'off grid ai android',
      'off grid ai escritorio',
      'off grid ai pro precio',
      'off grid ai es seguro',
      'off grid ai windows',
      'off grid ai github',
      'alternativas a off grid ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Móvil Android', 'Mac con Apple Silicon', 'PC con Windows (x64)', 'PC con Linux (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI es una app gratuita que ejecuta modelos de lenguaje, visión, imagen y voz de pesos abiertos en tu propio dispositivo —iOS, Android, macOS, Windows y Linux— sin cuenta.** Creada por [Wednesday Solutions, Inc.](https://getoffgridai.co), informa de [250.000 descargas](https://getoffgridai.co). Su repositorio móvil, [OGAM](https://github.com/off-grid-ai/OGAM), tiene licencia MIT y más de ' + st.es('off-grid-ai', 'bare') + ' estrellas en GitHub; la app de escritorio, [OGAD](https://github.com/off-grid-ai/OGAD), usa AGPL-3.0. El nivel Pro opcional cuesta 119 USD de por vida o 7,99 USD/mes, según la [página Pro](https://getoffgridai.co/pro/) del desarrollador, y sus funciones no son de código abierto. La [ficha de la App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) muestra 3,6 estrellas con solo 65 valoraciones, una señal débil. Es una revisión de fuentes (afirmaciones del desarrollador, GitHub y fichas de las tiendas), no una prueba práctica de rendimiento.',
    quickAnswerTop: {
      es: {
        question: '¿Off Grid AI es gratuita y es seguro instalarla?',
        answer:
          'La app básica es gratuita en las cinco plataformas y no requiere cuenta. La seguridad se puede comprobar en lugar de darla por buena: la app móvil y el núcleo de escritorio publican su código fuente en GitHub, y el desarrollador afirma que las estadísticas y los informes de fallos están desactivados salvo que los actives. Instálala solo desde la App Store, las versiones de GitHub o el sitio del desarrollador. Pro es una compra aparte con clave de licencia; el desarrollador no ofrece versiones Pro modificadas o crackeadas, y un «mod APK» no oficial no se puede verificar.',
        bullets: [
          'App básica gratuita: sin cuenta ni suscripción — consulta el [sitio](https://getoffgridai.co) del desarrollador.',
          'Cinco plataformas: iOS 17+, Android (APK desde las [versiones de GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)), macOS (Apple Silicon), Windows (x64) y Linux (x64, Ubuntu 24.04+).',
          'Licencias: la app móvil [OGAM](https://github.com/off-grid-ai/OGAM) es MIT; la de escritorio [OGAD](https://github.com/off-grid-ai/OGAD) es AGPL-3.0; Pro es de código cerrado.',
          'Pro: 119 USD de por vida o 7,99 USD/mes, una clave para hasta 5 dispositivos, según la [página Pro](https://getoffgridai.co/pro/) del desarrollador. Al actualizar esta página se mostraba allí un precio vitalicio más bajo por tiempo limitado.',
          'La valoración de la App Store es escasa: 3,6 estrellas con 65 valoraciones en la [ficha de iOS](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es Off Grid AI', anchor: 'what-is-off-grid-ai' },
      { label: 'Descárgalo para cada plataforma', anchor: 'get-it' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Precios: núcleo gratuito vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: 'Modelos compatibles y velocidad', anchor: 'supported-models' },
      { label: 'App de escritorio: macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: 'Descargas, estrellas en GitHub y valoración en la App Store', anchor: 'traction-and-ratings' },
      { label: 'Privacidad y seguridad', anchor: 'privacy' },
      { label: 'Ventajas y desventajas', anchor: 'tradeoffs' },
      { label: 'Off Grid AI frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar Off Grid AI', anchor: 'who-should-use' },
      { label: 'Quién no debería usar Off Grid AI', anchor: 'who-should-not-use' },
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
            text: 'Off Grid AI es una app gratuita y sin cuenta de Wednesday Solutions, Inc. que ejecuta modelos de lenguaje, visión, imagen y voz de pesos abiertos en iOS, Android, macOS, Windows y Linux, con app móvil MIT, núcleo de escritorio AGPL-3.0 y un nivel Pro opcional de código cerrado.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en ella como una alternativa gratuita a un chatbot de suscripción: la instalas en tu móvil u ordenador, descargas un modelo una vez, y el chat, la generación de imágenes y el dictado funcionan después en tu propio hardware sin conexión a internet.',
          },
        ],
        items: [
          'Núcleo gratuito: sin cuenta ni suscripción para chat, visión, generación de imágenes y dictado en el dispositivo.',
          'Cinco plataformas: iOS, Android, macOS, Windows y Linux. Últimas versiones estables al actualizar esta página: móvil 0.0.129 (publicada el 02/12/2026), escritorio 0.0.62 (publicada el 02/12/2026).',
          'Licencias: la app móvil [OGAM](https://github.com/off-grid-ai/OGAM) es MIT, la de escritorio [OGAD](https://github.com/off-grid-ai/OGAD) es AGPL-3.0, y Pro es un paquete aparte de código cerrado.',
          'Pro cuesta 119 USD de por vida o 7,99 USD/mes, una clave para hasta 5 dispositivos, según la [página Pro](https://getoffgridai.co/pro/) del desarrollador; al actualizar esta página había un precio vitalicio más bajo por tiempo limitado, que según el desarrollador puede terminar en cualquier momento.',
          'Alcance: más de 250.000 descargas (informadas por el desarrollador) y más de ' + st.es('off-grid-ai', 'bare') + ' estrellas en GitHub en el repositorio móvil (verificadas en GitHub); la ficha de la App Store muestra 3,6 estrellas con 65 valoraciones.',
          'Privacidad: la inferencia se ejecuta en tu dispositivo; según el desarrollador, las estadísticas anónimas y los informes de fallos están desactivados salvo que los actives. Las funciones que salen a propósito, como la búsqueda web o un servidor de modelos remoto, envían tu consulta a ese servicio.',
          'Velocidad (informada por el desarrollador, no medida por PromptQuorum): 15-30 tokens/s en CPU de móviles de gama alta y 20-40 tokens/s en GPU Snapdragon 8 Gen 2+.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Qué es Off Grid AI',
        content: [
          '**Off Grid AI es una app que descarga modelos de IA de pesos abiertos y los ejecuta en tu propio móvil, tableta, Mac, PC con Windows o PC con Linux.** Una vez descargado un modelo, el chat, la visión, la generación de imágenes y la transcripción de voz pueden funcionar sin conexión a internet.',
          'La desarrolla [Wednesday Solutions, Inc.](https://getoffgridai.co). El proyecto se reparte en varios repositorios de la [organización de GitHub off-grid-ai](https://github.com/off-grid-ai): [OGAM](https://github.com/off-grid-ai/OGAM) para iOS y Android (MIT), [OGAD](https://github.com/off-grid-ai/OGAD) para macOS, Windows y Linux (open core con AGPL-3.0), además de repositorios menores para gobernanza empresarial (OGAC) y uso compartido local de archivos (OGAS).',
          'No la confundas con otros productos llamados «Off Grid» u «OffGrid AI». El sitio del desarrollador indica que no está afiliada a offgridai.us, un documento técnico sobre alimentar centros de datos de IA con energía solar aislada de la red. La ficha de iOS se titula [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) y el dominio del proyecto es [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'Descárgalo para cada plataforma',
        itemHeadings: true,
        content: [
          '**Off Grid AI tiene una descarga verificada distinta para cada plataforma; no existe un único instalador «oficial».**',
        ],
        columns: ['Plataforma', 'Dónde conseguirla', 'Notas'],
        rows: [
          { 'Plataforma': '**iOS**', 'Dónde conseguirla': '[Ficha de la App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'Notas': 'Requiere iOS 17.0+. Descarga gratuita, versión 0.0.129, compra Pro dentro de la app.' },
          { 'Plataforma': '**Android**', 'Dónde conseguirla': '[APK en las versiones de GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)', 'Notas': 'El README del desarrollador indica el APK de la última versión de GitHub como vía de instalación en Android.' },
          { 'Plataforma': '**macOS**', 'Dónde conseguirla': '[Descarga DMG](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'Notas': 'Apple Silicon, firmado y notarizado según el desarrollador. Versión de escritorio 0.0.62.' },
          { 'Plataforma': '**Windows**', 'Dónde conseguirla': '[Instalador .exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'Notas': 'Instalador de Windows x64, mismo canal de versiones que macOS.' },
          { 'Plataforma': '**Linux**', 'Dónde conseguirla': '[Descarga AppImage](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'Notas': 'x64, Ubuntu 24.04 o posterior; también paquete .deb. Solo la app básica: Pro no se incluye en Linux.' },
        ],
        note: 'Esta reseña complementa la ficha de Off Grid AI en el [directorio de software LLM local](/es/directory). Los enlaces anteriores proceden del README y de las páginas de versiones del desarrollador; los números de versión, los requisitos y los precios cambian con cada versión, así que confírmalos en [getoffgridai.co](https://getoffgridai.co) antes de instalar.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Configurar Off Grid AI lleva cinco pasos y no exige crear una cuenta en ninguna plataforma.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app para tu plataforma',
            whyItMatters: 'Usa la App Store, el APK de Android o las descargas de macOS, Windows y Linux de arriba. Instalar la app en sí es gratis en todas las plataformas.',
          },
          {
            title: 'Elige un modelo que encaje con tu dispositivo',
            whyItMatters: 'Off Grid AI ejecuta modelos en formato GGUF como Llama, Qwen3, Gemma y Phi-4. Los móviles y tabletas manejan modelos cuantizados más pequeños; un Mac, un PC con Windows o con Linux con más memoria puede ejecutar modelos mayores. Las apps marcan los modelos que pueden usar tu GPU o NPU.',
          },
          {
            title: 'Descarga el modelo una vez',
            whyItMatters: 'Los archivos de modelo van desde aproximadamente 1 GB hasta decenas de gigabytes según el tamaño y la cuantización. Este paso necesita conexión a internet; los siguientes no.',
          },
          {
            title: 'Chatea, genera imágenes o dicta sin conexión',
            whyItMatters: 'Con el modelo descargado, activa el modo avión para comprobar tú mismo el funcionamiento sin conexión. El chat de texto, la generación de imágenes y el reconocimiento de voz basado en Whisper funcionan sin red.',
          },
          {
            title: 'Opcional: conecta otras herramientas o pasa a Pro',
            whyItMatters: 'Las apps gratuitas pueden conectarse a otros servidores compatibles con OpenAI de tu red, y la app de escritorio incluye conectores MCP. Pro es una compra aparte y opcional. El desarrollador mantiene una comunidad en Slack y un subreddit, [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/), para soporte.',
          },
        ],
        note: 'Las listas de modelos, los tamaños de descarga y las versiones mínimas del sistema cambian con las versiones. Confirma los detalles actuales en la app o en [getoffgridai.co](https://getoffgridai.co) antes de hacer una descarga grande con un plan de datos limitado.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precios: núcleo gratuito vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**La app básica de Off Grid AI es gratuita en todas las plataformas, sin cuenta ni suscripción.** Pro es un nivel de pago opcional; las cifras de abajo proceden de la [página Pro](https://getoffgridai.co/pro/) del desarrollador y del [README de OGAM](https://github.com/off-grid-ai/OGAM), y están en dólares estadounidenses.',
        ],
        columns: ['Nivel', 'Precio', 'Qué incluye'],
        rows: [
          { 'Nivel': '**App básica**', 'Precio': 'Gratis', 'Qué incluye': 'Chat, visión, generación de imágenes y dictado en el dispositivo; sin cuenta ni suscripción.' },
          { 'Nivel': '**Pro, de por vida**', 'Precio': '119 USD una vez', 'Qué incluye': 'Una clave para hasta 5 dispositivos. Según el desarrollador, el precio sube a medida que se venden plazas, hacia 149 USD.' },
          { 'Nivel': '**Pro, mensual**', 'Precio': '7,99 USD/mes', 'Qué incluye': 'Las mismas funciones Pro; según el desarrollador, la cuota mensual subirá a 9,99 USD.' },
          { 'Nivel': '**Oferta vitalicia limitada**', 'Precio': '34,99 USD una vez', 'Qué incluye': 'Mostrada en la página Pro al actualizar esta página; el desarrollador indica que puede terminar en cualquier momento.' },
        ],
        note: 'Según el desarrollador, Pro añade memoria de tu trabajo, acciones que apruebas antes de que se envíe nada y sincronización entre tus propios dispositivos; Pro es un paquete aparte de código cerrado. Los precios y las ofertas cambian, así que confírmalos en la [página Pro](https://getoffgridai.co/pro/) antes de comprar. PromptQuorum no gana nada con las ventas de Pro.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'Modelos compatibles y velocidad',
        content: [
          '**Off Grid AI ejecuta cualquier modelo de lenguaje en formato GGUF, además de modelos dedicados de imagen, visión y voz, en lugar de limitarte a una única lista curada.**',
          'Texto y chat: Qwen3, Llama, Gemma 3 y Gemma 4, Phi-4 y cualquier archivo GGUF que aportes. Visión: modelos como SmolVLM y Qwen3-VL. Imágenes: modelos de la familia Stable Diffusion en móvil (aceleración por NPU en Snapdragon, Core ML en iOS) y SDXL-Lightning, SDXL, SD 1.5/2.1 y Z-Image-Turbo en el núcleo de escritorio. Voz: Whisper y NVIDIA Parakeet para voz a texto, Kokoro para texto a voz. Qué modelos caben depende de la versión de la app y de la memoria del dispositivo; los mayores suelen necesitar un ordenador en lugar de un móvil.',
          'Velocidad, informada por el desarrollador en el README de OGAM y no medida por PromptQuorum: 15-30 tokens/s en CPU de móviles de gama alta, 20-40 tokens/s en GPU Adreno de un Snapdragon 8 Gen 2 o posterior, generación de imágenes en 5-10 segundos en una NPU Snapdragon y unos 7 segundos para una respuesta de visión. El desarrollador probó en Snapdragon 8 Gen 2/3 y Apple A17 Pro, y marca la ruta de la NPU Hexagon como experimental.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'App de escritorio: macOS, Windows, Linux',
        content: [
          '**La app de escritorio, OGAD, es un entorno de ejecución local con estudio integrado y una API local compatible con OpenAI.** Ejecuta los modelos mediante compilaciones incluidas de llama.cpp, stable-diffusion.cpp y whisper.cpp.',
          'Funciones básicas gratuitas, según el [README de OGAD](https://github.com/off-grid-ai/OGAD): chat con texto, visión y modo de razonamiento; generación de imágenes; entrada y salida de voz; artefactos (HTML, React, SVG, Mermaid en un entorno aislado); proyectos con respuestas basadas en documentos; conectores MCP y un catálogo de modelos con búsqueda en Hugging Face.',
          'La API local escucha en 127.0.0.1:7878 y habla la API de OpenAI para chat, imágenes, voz a texto, texto a voz y embeddings, de modo que otras apps del mismo equipo pueden usar tus modelos. Pro añade una capa opcional que registra y recuerda tu pantalla, reuniones y portapapeles; según el desarrollador, esos datos permanecen en el dispositivo. Pro no se incluye en los paquetes de Linux.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'Descargas, estrellas en GitHub y valoración en la App Store',
        itemHeadings: true,
        content: [
          '**Off Grid AI se ve distinta según la fuente que consultes, por eso esta reseña indica cada fuente con su etiqueta.**',
          'Informado por el desarrollador: [getoffgridai.co](https://getoffgridai.co) indica más de 250.000 descargas y una comunidad de más de 600 miembros. Verificado en GitHub: el [repositorio OGAM](https://github.com/off-grid-ai/OGAM) tiene más de ' + st.es('off-grid-ai', 'bare') + ' estrellas y el [repositorio OGAD](https://github.com/off-grid-ai/OGAD) es aparte, con una cifra propia mucho menor.',
          'La [ficha de la App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) muestra 3,6 estrellas con 65 valoraciones en la versión 0.0.129. Es una muestra pequeña y no basta por sí sola para juzgar la calidad; solo cubre iOS y no dice nada de los usuarios de Android, escritorio o GitHub. La lectura justa: una comunidad de código abierto considerable y verificable junto a un historial de reseñas de iOS escaso.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y seguridad',
        content: [
          '**El diseño declarado de Off Grid AI es inferencia en el dispositivo, sin cuenta.** Según el desarrollador, los chats y archivos permanecen en tu dispositivo, y las estadísticas anónimas y los informes de fallos están desactivados salvo que los actives y nunca incluyen prompts, respuestas ni archivos (consulta la [nota sobre analíticas](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) del desarrollador). Como la app móvil y el núcleo de escritorio son de código abierto, estas afirmaciones se pueden comprobar en el código. Pro es de código cerrado, así que su comportamiento no se puede comprobar de la misma manera.',
          'Las funciones que se comunican con el exterior lo hacen a propósito. La herramienta de búsqueda web integrada, una configuración con SearXNG, Brave Search o Tavily y cualquier servidor remoto compatible con OpenAI que conectes envían tu consulta a ese servicio. Los conectores Pro, como correo o calendario, actúan a través de esas cuentas, y el desarrollador indica que no se envía nada sin tu aprobación. La licencia de Pro se gestiona mediante un servicio de licencias de terceros.',
          'Seguridad en la práctica: instala solo desde la App Store, las [versiones de GitHub](https://github.com/off-grid-ai/OGAM/releases/latest) o [getoffgridai.co](https://getoffgridai.co). Pro se activa con una clave de licencia y el desarrollador no ofrece versiones modificadas o crackeadas, de modo que un «mod APK» de un sitio de terceros no se puede verificar y conviene evitarlo. Es una revisión de fuentes, no una auditoría de seguridad.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'Ventajas y desventajas',
        itemHeadings: true,
        content: [
          '**La fortaleza de Off Grid AI es ser gratuita, open core y multiplataforma a la vez; sus debilidades son un historial escaso en la App Store y un panorama de licencias mixto.**',
        ],
        columns: ['Ventaja', 'Limitación / advertencia'],
        rows: [
          { 'Ventaja': 'App básica gratuita, sin cuenta ni suscripción.', 'Limitación / advertencia': 'Pro (119 USD de por vida o 7,99 USD/mes) hace falta para memoria, sincronización y acciones aprobadas.' },
          { 'Ventaja': 'iOS, Android, macOS, Windows y Linux.', 'Limitación / advertencia': 'Móvil (0.0.129) y escritorio (0.0.62) son bases de código separadas con números de versión propios.' },
          { 'Ventaja': 'Móvil con MIT; núcleo de escritorio con AGPL-3.0; código revisable.', 'Limitación / advertencia': 'Pro es de código cerrado, y la AGPL-3.0 impone obligaciones si redistribuyes.' },
          { 'Ventaja': 'Chat, visión, imágenes, voz y API local en una sola app.', 'Limitación / advertencia': 'Los modelos mayores y de más calidad siguen necesitando un ordenador en lugar de un móvil.' },
          { 'Ventaja': 'Más de 250.000 descargas y una comunidad verificable en GitHub.', 'Limitación / advertencia': 'Valoración escasa en la App Store: 3,6 estrellas con 65 valoraciones.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI frente a alternativas',
        content: [
          '**Las comparaciones más cercanas de Off Grid AI son otras apps de IA local móviles y multiplataforma, no apps de chatbot en la nube.** Las filas siguientes resumen la reseña de cada herramienta.',
        ],
        columns: ['App', 'Plataformas', 'Precio', 'Diferencia clave'],
        rows: [
          { 'App': '**[Off Grid AI](/es/power-local-llm/off-grid-ai-review)**', 'Plataformas': 'iOS/Android/macOS/Windows/Linux', 'Precio': 'Gratis (Pro opcional)', 'Diferencia clave': 'Open core, cinco plataformas, API local en escritorio.' },
          { 'App': '**[Private LLM](/es/power-local-llm/private-llm-review)**', 'Plataformas': 'iPhone/iPad/Mac', 'Precio': '4,99 USD una vez', 'Diferencia clave': 'Código cerrado, solo Apple, catálogo de modelos curado.' },
          { 'App': '**[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)**', 'Plataformas': 'iOS/Android', 'Precio': 'Gratis', 'Diferencia clave': 'Código abierto (MIT), solo móvil, sin app de escritorio.' },
          { 'App': '**[Enclave AI](/es/power-local-llm/enclave-ai-review)**', 'Plataformas': 'iPhone/iPad/Mac', 'Precio': 'Gratis (compras dentro de la app)', 'Diferencia clave': 'App de chat local solo para dispositivos Apple; compara directamente las bibliotecas de modelos.' },
          { 'App': '**[Loci](/es/power-local-llm/loci-ai-review-offline-local-ai)**', 'Plataformas': 'iPhone/iPad/Android/Mac/Windows', 'Precio': 'Gratis', 'Diferencia clave': 'Lista de modelos curada y configuración sencilla.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar Off Grid AI',
        content: [
          'Lectores que quieren una app de IA local gratuita y sin cuenta que funcione igual en un móvil, un Mac, un PC con Windows y un PC con Linux.',
          'Lectores que valoran poder revisar el código detrás de una promesa de privacidad en lugar de fiarse solo de un texto de marketing.',
          'Lectores que quieren chat, generación de imágenes, voz y una API local compatible con OpenAI en una sola app de escritorio.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar Off Grid AI',
        content: [
          'Lectores que quieren un historial amplio y consolidado de valoraciones en la App Store antes de instalar: la ficha de iOS tiene 65 valoraciones.',
          'Lectores que necesitan una pila totalmente de código abierto: Pro es de código cerrado y el núcleo de escritorio usa AGPL-3.0 en lugar de MIT.',
          'Lectores que quieren ejecutar modelos de escala frontera; esos siguen necesitando IA en la nube o una estación de trabajo potente. [Private LLM](/es/power-local-llm/private-llm-review) encaja mejor con quienes prefieren una compra única en dispositivos Apple.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Off Grid AI es gratuita?',
            a: 'La app básica es gratuita en iOS, Android, macOS, Windows y Linux, sin cuenta ni suscripción para chat, visión, generación de imágenes o dictado en el dispositivo. El nivel Pro opcional cuesta 119 USD de por vida o 7,99 USD/mes, según la página Pro del desarrollador.',
          },
          {
            q: '¿Cuánto cuesta Off Grid AI Pro y lo necesito?',
            a: 'Según la página Pro del desarrollador, Pro cuesta 119 USD una vez o 7,99 USD/mes, con una clave para hasta 5 dispositivos; al actualizar esta página se mostraba un precio vitalicio más bajo por tiempo limitado. No necesitas Pro para el chat, la visión, las imágenes y la voz básicos. Pro añade memoria, acciones aprobadas y sincronización entre tus dispositivos.',
          },
          {
            q: '¿Es segura Off Grid AI?',
            a: 'La app móvil (MIT) y el núcleo de escritorio (AGPL-3.0) publican su código fuente en GitHub, y el desarrollador afirma que las estadísticas están desactivadas salvo que las actives. Esta reseña es una revisión de fuentes, no una auditoría de seguridad. Instala solo desde la App Store, las versiones de GitHub o getoffgridai.co. Pro es de código cerrado.',
          },
          {
            q: '¿Existe un mod APK de Off Grid AI Pro o una clave de licencia gratuita?',
            a: 'El desarrollador vende Pro a través de su propia página Pro y lo activa con una clave de licencia; no ofrece versiones modificadas. Un «mod APK» o un generador de claves de otro sitio no se puede verificar y puede contener malware, así que evítalos. Una alternativa gratuita es la app básica gratuita.',
          },
          {
            q: '¿Funciona Off Grid AI en Windows, Mac y Linux?',
            a: 'Sí. La app de escritorio OGAD tiene una compilación firmada de macOS para Apple Silicon, un instalador de Windows x64 y paquetes de Linux x64 (AppImage y .deb) para Ubuntu 24.04 o posterior. Incluye una API local compatible con OpenAI en 127.0.0.1:7878.',
          },
          {
            q: '¿Cómo instalo Off Grid AI en Android?',
            a: 'El README del desarrollador indica el APK de la última versión de GitHub del repositorio OGAM como vía de instalación en Android. Android puede pedirte que permitas instalaciones desde tu navegador o gestor de archivos; descárgalo solo desde la página oficial de versiones de GitHub.',
          },
          {
            q: '¿Por qué Off Grid AI tiene una valoración tan baja en la App Store?',
            a: 'La ficha de iOS muestra 3,6 estrellas con 65 valoraciones, una muestra pequeña. Solo cubre iOS y no recoge a los usuarios de Android, escritorio o GitHub, donde el desarrollador informa de más de 250.000 descargas en total y el repositorio móvil tiene más de ' + st.es('off-grid-ai', 'bare') + ' estrellas.',
          },
          {
            q: '¿Es Off Grid AI de código abierto?',
            a: 'En parte. La app móvil, OGAM, tiene licencia MIT. El núcleo de escritorio, OGAD, usa AGPL-3.0. Las funciones Pro están en un paquete privado aparte y no son de código abierto. Ambos repositorios pertenecen a la organización de GitHub off-grid-ai.',
          },
          {
            q: '¿Por qué las apps de escritorio y móvil tienen números de versión distintos?',
            a: 'Son bases de código separadas con versiones independientes. Al actualizar esta página, la última versión estable móvil es la 0.0.129 y la última de escritorio es la 0.0.62. Que los números difieran es normal, no un error.',
          },
          {
            q: '¿Cuáles son las mejores alternativas a Off Grid AI?',
            a: 'Private LLM (solo Apple, compra única), PocketPal AI (gratuita, de código abierto, solo móvil), Enclave AI y Loci son las comparaciones más cercanas; consulta la tabla de arriba y la reseña de cada herramienta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**Off Grid AI es una de las opciones gratuitas de IA local más amplias, con dos reservas honestas: una valoración escasa en la App Store y un panorama de licencias mixto en lugar de totalmente abierto.** La app básica es gratuita, sin cuenta y disponible en cinco plataformas; el código móvil es MIT, el núcleo de escritorio AGPL-3.0 y Pro es de código cerrado a 119 USD de por vida o 7,99 USD/mes. Una comunidad verificada en GitHub y más de 250.000 descargas informadas por el desarrollador conviven con 3,6 estrellas y 65 valoraciones. Quien quiera la opción gratuita más amplia puede instalarla y juzgar; quien prefiera un historial largo de reseñas o una compra única en dispositivos Apple debería comparar [Private LLM](/es/power-local-llm/private-llm-review). Precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        content: [
          '[Sitio oficial de Off Grid AI](https://getoffgridai.co) — cifra de descargas, tamaño de la comunidad y la indicación de que no está afiliada a offgridai.us.',
          '[Página Pro de Off Grid AI](https://getoffgridai.co/pro/) — precios de Pro, oferta limitada y clave para 5 dispositivos.',
          '[Off Grid AI: Local AI & Images App en la App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — versión de iOS, valoración, número de valoraciones y requisitos.',
          '[Repositorio OGAM](https://github.com/off-grid-ai/OGAM) — README móvil, licencia MIT, estrellas, versiones y cifras de velocidad (informadas por el desarrollador).',
          '[Repositorio OGAD](https://github.com/off-grid-ai/OGAD) — README de escritorio, licencia AGPL-3.0, plataformas, API local y versiones.',
          '[Organización de GitHub off-grid-ai](https://github.com/off-grid-ai) — lista de repositorios.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        content: [
          '[El directorio completo de software LLM local](/es/directory) — un directorio más amplio de herramientas de LLM local en todas las plataformas.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una alternativa de pago, de código cerrado y solo para Apple.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una alternativa gratuita, de código abierto y solo móvil.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — otra app local gratuita, para dispositivos Apple, para comparar bibliotecas de modelos.',
          '[Reseña de Loci AI](/es/power-local-llm/loci-ai-review-offline-local-ai) — una alternativa multiplataforma curada y de baja fricción.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-pt.webp',
    title: 'Análise do Off Grid AI: IA local para iOS, Android, macOS, Windows e Linux',
    seoTitle: 'Análise do Off Grid AI: preço, segurança, 5 sistemas',
    intro:
      'O Off Grid AI, criado pela [Wednesday Solutions, Inc.](https://getoffgridai.co), é um app gratuito que executa modelos de IA de pesos abertos no seu próprio dispositivo, sem conta, em cinco plataformas: iOS, Android, macOS, Windows e Linux. Segundo o próprio site do desenvolvedor, ele já passou de [250.000 downloads](https://getoffgridai.co), e o repositório móvel, [OGAM no GitHub](https://github.com/off-grid-ai/OGAM), tem mais de ' + st.pt('off-grid-ai', 'bare') + ' estrelas sob a licença MIT. O app para desktop, [OGAD](https://github.com/off-grid-ai/OGAD), é um projeto open core sob AGPL-3.0, e o nível Pro opcional (US$ 119 vitalício ou US$ 7,99/mês) é de código fechado. A [página da App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) mostra 3,6 estrelas com 65 avaliações, uma amostra pequena. Esta verificação de fontes compara os números do desenvolvedor com o GitHub e a App Store e responde às perguntas mais buscadas: quanto custa o Pro, se o app é seguro e o que a versão para desktop faz.',
    metaDescription:
      'Análise do Off Grid AI 2026: IA local grátis para iOS, Android, Mac, Windows e Linux. Pro: US$ 119 vitalício ou US$ 7,99/mês. Licenças e segurança.',
    twitterDescription:
      'Análise do Off Grid AI 2026: IA local gratuita para iOS, Android, macOS, Windows e Linux. O Pro custa US$ 119 vitalício ou US$ 7,99/mês, segundo o desenvolvedor. Licenças (MIT no móvel, AGPL-3.0 no desktop), segurança, recursos do desktop e alternativas verificados no GitHub e na App Store.',
    audience:
      'Leitores que comparam apps de IA local gratuitos, de código aberto e multiplataforma com alternativas pagas ou só para celular: preços, licenças, segurança, app para desktop, modelos suportados, avaliação na App Store e privacidade.',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Off Grid AI',
    targetKeywords: [
      'off grid ai análise',
      'off grid ai android',
      'off grid ai desktop',
      'off grid ai pro preço',
      'off grid ai é seguro',
      'off grid ai windows',
      'off grid ai github',
      'alternativas ao off grid ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Celular Android', 'Mac com Apple Silicon', 'PC com Windows (x64)', 'PC com Linux (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**O Off Grid AI é um app gratuito que executa modelos de linguagem, visão, imagem e fala de pesos abertos no seu próprio dispositivo — iOS, Android, macOS, Windows e Linux — sem conta.** Criado pela [Wednesday Solutions, Inc.](https://getoffgridai.co), ele informa [250.000 downloads](https://getoffgridai.co). O repositório móvel, [OGAM](https://github.com/off-grid-ai/OGAM), tem licença MIT e mais de ' + st.pt('off-grid-ai', 'bare') + ' estrelas no GitHub; o app para desktop, [OGAD](https://github.com/off-grid-ai/OGAD), usa AGPL-3.0. O nível Pro opcional custa US$ 119 vitalício ou US$ 7,99/mês, segundo a [página Pro](https://getoffgridai.co/pro/) do desenvolvedor, e seus recursos não são de código aberto. A [página da App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) mostra 3,6 estrelas com apenas 65 avaliações, um sinal fraco. Esta é uma verificação de fontes (afirmações do desenvolvedor, GitHub e páginas das lojas), não um teste prático de desempenho.',
    quickAnswerTop: {
      pt: {
        question: 'O Off Grid AI é gratuito e é seguro instalar?',
        answer:
          'O app básico é gratuito nas cinco plataformas e não exige conta. A segurança pode ser verificada em vez de aceita na confiança: o app móvel e o núcleo do desktop publicam o código-fonte no GitHub, e o desenvolvedor afirma que estatísticas e relatórios de falhas ficam desativados, a menos que você os ative. Instale apenas pela App Store, pelas versões do GitHub ou pelo site do desenvolvedor. O Pro é uma compra à parte, com chave de licença; o desenvolvedor não oferece versões Pro modificadas ou crackeadas, e um «mod APK» não oficial não pode ser verificado.',
        bullets: [
          'App básico gratuito: sem conta, sem assinatura — veja o [site](https://getoffgridai.co) do desenvolvedor.',
          'Cinco plataformas: iOS 17+, Android (APK pelas [versões do GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)), macOS (Apple Silicon), Windows (x64) e Linux (x64, Ubuntu 24.04+).',
          'Licenças: o móvel [OGAM](https://github.com/off-grid-ai/OGAM) é MIT; o desktop [OGAD](https://github.com/off-grid-ai/OGAD) é AGPL-3.0; o Pro é de código fechado.',
          'Pro: US$ 119 vitalício ou US$ 7,99/mês, uma chave para até 5 dispositivos, segundo a [página Pro](https://getoffgridai.co/pro/) do desenvolvedor. Um preço vitalício menor, por tempo limitado, aparecia ali na atualização desta página.',
          'A avaliação na App Store é pequena: 3,6 estrelas com 65 avaliações na [página do iOS](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Off Grid AI', anchor: 'what-is-off-grid-ai' },
      { label: 'Baixe para cada plataforma', anchor: 'get-it' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'Preços: núcleo gratuito vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: 'Modelos suportados e velocidade', anchor: 'supported-models' },
      { label: 'App para desktop: macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: 'Downloads, estrelas no GitHub e avaliação na App Store', anchor: 'traction-and-ratings' },
      { label: 'Privacidade e segurança', anchor: 'privacy' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'Off Grid AI vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem deveria usar o Off Grid AI', anchor: 'who-should-use' },
      { label: 'Quem não deveria usar o Off Grid AI', anchor: 'who-should-not-use' },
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
            text: 'O Off Grid AI é um app gratuito e sem conta da Wednesday Solutions, Inc. que executa modelos de linguagem, visão, imagem e fala de pesos abertos em iOS, Android, macOS, Windows e Linux, com app móvel MIT, núcleo de desktop AGPL-3.0 e um nível Pro opcional de código fechado.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como uma alternativa gratuita a um chatbot por assinatura: você instala no celular ou no computador, baixa um modelo uma vez, e o chat, a geração de imagens e o ditado passam a rodar no seu próprio hardware, sem conexão com a internet.',
          },
        ],
        items: [
          'Núcleo gratuito: sem conta e sem assinatura para chat, visão, geração de imagens e ditado no dispositivo.',
          'Cinco plataformas: iOS, Android, macOS, Windows e Linux. Últimas versões estáveis na atualização desta página: móvel 0.0.129 (lançada em 02/12/2026), desktop 0.0.62 (lançada em 02/12/2026).',
          'Licenças: o móvel [OGAM](https://github.com/off-grid-ai/OGAM) é MIT, o desktop [OGAD](https://github.com/off-grid-ai/OGAD) é AGPL-3.0, e o Pro é um pacote separado de código fechado.',
          'O Pro custa US$ 119 vitalício ou US$ 7,99/mês, uma chave para até 5 dispositivos, segundo a [página Pro](https://getoffgridai.co/pro/) do desenvolvedor; na atualização desta página havia um preço vitalício menor por tempo limitado, que, segundo o desenvolvedor, pode acabar a qualquer momento.',
          'Alcance: mais de 250.000 downloads (informados pelo desenvolvedor) e mais de ' + st.pt('off-grid-ai', 'bare') + ' estrelas no GitHub no repositório móvel (verificadas no GitHub); a página da App Store mostra 3,6 estrelas com 65 avaliações.',
          'Privacidade: a inferência roda no seu dispositivo; segundo o desenvolvedor, estatísticas anônimas e relatórios de falhas ficam desativados, a menos que você os ative. Recursos que saem de propósito, como a busca na web ou um servidor de modelos remoto, enviam sua consulta a esse serviço.',
          'Velocidade (informada pelo desenvolvedor, não medida pelo PromptQuorum): 15-30 tokens/s em CPUs de celulares topo de linha e 20-40 tokens/s em GPUs Snapdragon 8 Gen 2+.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'O que é o Off Grid AI',
        content: [
          '**O Off Grid AI é um app que baixa modelos de IA de pesos abertos e os executa no seu próprio celular, tablet, Mac, PC com Windows ou PC com Linux.** Depois que um modelo é baixado, chat, visão, geração de imagens e transcrição de voz podem funcionar sem conexão com a internet.',
          'Ele é desenvolvido pela [Wednesday Solutions, Inc.](https://getoffgridai.co). O projeto está dividido em vários repositórios da [organização off-grid-ai no GitHub](https://github.com/off-grid-ai): [OGAM](https://github.com/off-grid-ai/OGAM) para iOS e Android (MIT), [OGAD](https://github.com/off-grid-ai/OGAD) para macOS, Windows e Linux (open core sob AGPL-3.0), além de repositórios menores para governança corporativa (OGAC) e compartilhamento local de arquivos (OGAS).',
          'Não o confunda com outros produtos chamados «Off Grid» ou «OffGrid AI». O site do desenvolvedor informa que ele não é afiliado ao offgridai.us, um white paper sobre alimentar data centers de IA com energia solar isolada da rede. A página do iOS se chama [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) e o domínio do projeto é [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'Baixe para cada plataforma',
        itemHeadings: true,
        content: [
          '**O Off Grid AI tem um download verificado diferente para cada plataforma; não existe um único instalador «oficial».**',
        ],
        columns: ['Plataforma', 'Onde conseguir', 'Notas'],
        rows: [
          { 'Plataforma': '**iOS**', 'Onde conseguir': '[Página da App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'Notas': 'Requer iOS 17.0+. Download gratuito, versão 0.0.129, compra do Pro dentro do app.' },
          { 'Plataforma': '**Android**', 'Onde conseguir': '[APK nas versões do GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)', 'Notas': 'O README do desenvolvedor indica o APK da última versão do GitHub como forma de instalação no Android.' },
          { 'Plataforma': '**macOS**', 'Onde conseguir': '[Download do DMG](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'Notas': 'Apple Silicon, assinado e notarizado segundo o desenvolvedor. Versão desktop 0.0.62.' },
          { 'Plataforma': '**Windows**', 'Onde conseguir': '[Instalador .exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'Notas': 'Instalador para Windows x64, mesmo canal de versões do macOS.' },
          { 'Plataforma': '**Linux**', 'Onde conseguir': '[Download do AppImage](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'Notas': 'x64, Ubuntu 24.04 ou mais recente; também há pacote .deb. Só o app básico: o Pro não vem incluído no Linux.' },
        ],
        note: 'Esta análise complementa a ficha do Off Grid AI no [diretório de software de LLM local](/pt/directory). Os links acima vêm do README e das páginas de versões do desenvolvedor; números de versão, requisitos e preços mudam entre versões, então confirme em [getoffgridai.co](https://getoffgridai.co) antes de instalar.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Configurar o Off Grid AI leva cinco passos e não exige criar conta em nenhuma plataforma.**',
        ],
        numberedItems: [
          {
            title: 'Instale o app para a sua plataforma',
            whyItMatters: 'Use a App Store, o APK do Android ou os downloads de macOS, Windows e Linux acima. Instalar o app em si é grátis em todas as plataformas.',
          },
          {
            title: 'Escolha um modelo que caiba no seu dispositivo',
            whyItMatters: 'O Off Grid AI executa modelos em formato GGUF, como Llama, Qwen3, Gemma e Phi-4. Celulares e tablets lidam com modelos quantizados menores; um Mac, PC com Windows ou Linux com mais memória pode rodar modelos maiores. Os apps sinalizam os modelos que podem usar sua GPU ou NPU.',
          },
          {
            title: 'Baixe o modelo uma vez',
            whyItMatters: 'Os arquivos de modelo vão de cerca de 1 GB a dezenas de gigabytes, conforme o tamanho e a quantização. Esta etapa precisa de internet; as seguintes não.',
          },
          {
            title: 'Converse, gere imagens ou dite offline',
            whyItMatters: 'Com o modelo baixado, ative o modo avião para conferir o funcionamento offline por conta própria. Chat de texto, geração de imagens e reconhecimento de voz baseado no Whisper funcionam sem rede.',
          },
          {
            title: 'Opcional: conecte outras ferramentas ou faça upgrade para o Pro',
            whyItMatters: 'Os apps gratuitos podem se conectar a outros servidores compatíveis com OpenAI na sua rede, e o app de desktop inclui conectores MCP. O Pro é uma compra separada e opcional. O desenvolvedor mantém uma comunidade no Slack e o subreddit [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/) para suporte.',
          },
        ],
        note: 'Listas de modelos, tamanhos de download e versões mínimas do sistema mudam entre versões. Confirme os detalhes atuais no app ou em [getoffgridai.co](https://getoffgridai.co) antes de fazer um download grande com um plano de dados limitado.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preços: núcleo gratuito vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**O app básico do Off Grid AI é gratuito em todas as plataformas, sem conta e sem assinatura.** O Pro é um nível pago opcional; os valores abaixo vêm da [página Pro](https://getoffgridai.co/pro/) do desenvolvedor e do [README do OGAM](https://github.com/off-grid-ai/OGAM), em dólares americanos.',
        ],
        columns: ['Nível', 'Preço', 'O que cobre'],
        rows: [
          { 'Nível': '**App básico**', 'Preço': 'Grátis', 'O que cobre': 'Chat, visão, geração de imagens e ditado no dispositivo; sem conta, sem assinatura.' },
          { 'Nível': '**Pro, vitalício**', 'Preço': 'US$ 119 uma vez', 'O que cobre': 'Uma chave para até 5 dispositivos. Segundo o desenvolvedor, o preço sobe conforme as vagas são vendidas, rumo a US$ 149.' },
          { 'Nível': '**Pro, mensal**', 'Preço': 'US$ 7,99/mês', 'O que cobre': 'Os mesmos recursos Pro; segundo o desenvolvedor, a mensalidade subirá para US$ 9,99.' },
          { 'Nível': '**Oferta vitalícia limitada**', 'Preço': 'US$ 34,99 uma vez', 'O que cobre': 'Exibida na página Pro na atualização desta página; o desenvolvedor afirma que pode acabar a qualquer momento.' },
        ],
        note: 'Segundo o desenvolvedor, o Pro acrescenta memória do seu trabalho, ações que você aprova antes de qualquer envio e sincronização entre seus próprios dispositivos; o Pro é um pacote separado de código fechado. Preços e ofertas mudam, então confirme na [página Pro](https://getoffgridai.co/pro/) antes de comprar. O PromptQuorum não ganha nada com as vendas do Pro.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'Modelos suportados e velocidade',
        content: [
          '**O Off Grid AI executa qualquer modelo de linguagem em formato GGUF, além de modelos dedicados de imagem, visão e fala, em vez de limitar você a uma única lista curada.**',
          'Texto e chat: Qwen3, Llama, Gemma 3 e Gemma 4, Phi-4 e qualquer arquivo GGUF que você trouxer. Visão: modelos como SmolVLM e Qwen3-VL. Imagens: modelos da família Stable Diffusion no celular (aceleração por NPU no Snapdragon, Core ML no iOS) e SDXL-Lightning, SDXL, SD 1.5/2.1 e Z-Image-Turbo no núcleo do desktop. Fala: Whisper e NVIDIA Parakeet para fala em texto, Kokoro para texto em fala. Quais modelos cabem depende da versão do app e da memória do dispositivo; modelos maiores geralmente exigem um computador, não um celular.',
          'Velocidade, informada pelo desenvolvedor no README do OGAM e não medida pelo PromptQuorum: 15-30 tokens/s em CPUs de celulares topo de linha, 20-40 tokens/s em GPUs Adreno de um Snapdragon 8 Gen 2 ou mais novo, geração de imagem em 5-10 segundos em uma NPU Snapdragon e cerca de 7 segundos para uma resposta de visão. O desenvolvedor testou em Snapdragon 8 Gen 2/3 e Apple A17 Pro e marca o caminho da NPU Hexagon como experimental.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'App para desktop: macOS, Windows, Linux',
        content: [
          '**O app para desktop, OGAD, é um ambiente de execução local com estúdio integrado e uma API local compatível com OpenAI.** Ele executa os modelos por meio de builds incluídos do llama.cpp, stable-diffusion.cpp e whisper.cpp.',
          'Recursos básicos gratuitos, segundo o [README do OGAD](https://github.com/off-grid-ai/OGAD): chat com texto, visão e modo de raciocínio; geração de imagens; entrada e saída de voz; artefatos (HTML, React, SVG, Mermaid em um ambiente isolado); projetos com respostas baseadas em documentos; conectores MCP e um catálogo de modelos com busca no Hugging Face.',
          'A API local escuta em 127.0.0.1:7878 e fala a API da OpenAI para chat, imagens, fala em texto, texto em fala e embeddings, de modo que outros apps na mesma máquina podem usar seus modelos. O Pro acrescenta uma camada opcional que registra e memoriza sua tela, reuniões e área de transferência; segundo o desenvolvedor, esses dados ficam no dispositivo. O Pro não vem nos pacotes de Linux.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'Downloads, estrelas no GitHub e avaliação na App Store',
        itemHeadings: true,
        content: [
          '**O Off Grid AI parece diferente conforme a fonte consultada, por isso esta análise lista cada fonte com seu rótulo.**',
          'Informado pelo desenvolvedor: o [getoffgridai.co](https://getoffgridai.co) cita mais de 250.000 downloads e uma comunidade com mais de 600 membros. Verificado no GitHub: o [repositório OGAM](https://github.com/off-grid-ai/OGAM) tem mais de ' + st.pt('off-grid-ai', 'bare') + ' estrelas e o [repositório OGAD](https://github.com/off-grid-ai/OGAD) é separado, com um número próprio bem menor.',
          'A [página da App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) mostra 3,6 estrelas com 65 avaliações na versão 0.0.129. É uma amostra pequena e insuficiente, por si só, para julgar a qualidade; vale só para iOS e nada diz sobre usuários de Android, desktop ou GitHub. A leitura justa: uma comunidade de código aberto considerável e verificável ao lado de um histórico de avaliações no iOS ainda curto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e segurança',
        content: [
          '**O desenho declarado do Off Grid AI é inferência no dispositivo, sem conta.** Segundo o desenvolvedor, chats e arquivos ficam no seu dispositivo, e estatísticas anônimas e relatórios de falhas ficam desativados, a menos que você os ative, e nunca incluem prompts, respostas ou arquivos (veja a [nota sobre analytics](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) do desenvolvedor). Como o app móvel e o núcleo do desktop são de código aberto, essas afirmações podem ser conferidas no código. O Pro é de código fechado, então seu comportamento não pode ser conferido da mesma forma.',
          'Recursos que se comunicam com o exterior fazem isso de propósito. A ferramenta de busca na web integrada, uma configuração com SearXNG, Brave Search ou Tavily e qualquer servidor remoto compatível com OpenAI que você conectar enviam sua consulta a esse serviço. Conectores do Pro, como e-mail ou agenda, agem por meio dessas contas, e o desenvolvedor afirma que nada é enviado sem a sua aprovação. O licenciamento do Pro passa por um serviço de licenças de terceiros.',
          'Segurança na prática: instale apenas pela App Store, pelas [versões do GitHub](https://github.com/off-grid-ai/OGAM/releases/latest) ou pelo [getoffgridai.co](https://getoffgridai.co). O Pro é ativado com uma chave de licença e o desenvolvedor não oferece builds modificados ou crackeados; um «mod APK» de um site de terceiros, portanto, não pode ser verificado e deve ser evitado. Esta é uma revisão de fontes, não uma auditoria de segurança.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'Prós e contras',
        itemHeadings: true,
        content: [
          '**A força do Off Grid AI é ser gratuito, open core e multiplataforma ao mesmo tempo; as fraquezas são um histórico curto na App Store e um quadro de licenças misto.**',
        ],
        columns: ['Vantagem', 'Limitação / ressalva'],
        rows: [
          { 'Vantagem': 'App básico gratuito, sem conta e sem assinatura.', 'Limitação / ressalva': 'O Pro (US$ 119 vitalício ou US$ 7,99/mês) é necessário para memória, sincronização e ações aprovadas.' },
          { 'Vantagem': 'iOS, Android, macOS, Windows e Linux.', 'Limitação / ressalva': 'Móvel (0.0.129) e desktop (0.0.62) são bases de código separadas, com números de versão próprios.' },
          { 'Vantagem': 'Móvel sob MIT; núcleo do desktop sob AGPL-3.0; código verificável.', 'Limitação / ressalva': 'O Pro é de código fechado, e a AGPL-3.0 impõe obrigações se você redistribuir.' },
          { 'Vantagem': 'Chat, visão, imagens, voz e API local em um só app.', 'Limitação / ressalva': 'Modelos maiores e de maior qualidade ainda exigem um computador, não um celular.' },
          { 'Vantagem': 'Mais de 250.000 downloads e uma comunidade verificável no GitHub.', 'Limitação / ressalva': 'Avaliação pequena na App Store: 3,6 estrelas com 65 avaliações.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI vs. alternativas',
        content: [
          '**As comparações mais próximas do Off Grid AI são outros apps de IA local móveis e multiplataforma, não apps de chatbot na nuvem.** As linhas abaixo resumem a análise de cada ferramenta.',
        ],
        columns: ['App', 'Plataformas', 'Preço', 'Diferença-chave'],
        rows: [
          { 'App': '**[Off Grid AI](/pt/power-local-llm/off-grid-ai-review)**', 'Plataformas': 'iOS/Android/macOS/Windows/Linux', 'Preço': 'Grátis (Pro opcional)', 'Diferença-chave': 'Open core, cinco plataformas, API local no desktop.' },
          { 'App': '**[Private LLM](/pt/power-local-llm/private-llm-review)**', 'Plataformas': 'iPhone/iPad/Mac', 'Preço': 'US$ 4,99 uma vez', 'Diferença-chave': 'Código fechado, só Apple, catálogo de modelos curado.' },
          { 'App': '**[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)**', 'Plataformas': 'iOS/Android', 'Preço': 'Grátis', 'Diferença-chave': 'Código aberto (MIT), só móvel, sem app para desktop.' },
          { 'App': '**[Enclave AI](/pt/power-local-llm/enclave-ai-review)**', 'Plataformas': 'iPhone/iPad/Mac', 'Preço': 'Grátis (compras no app)', 'Diferença-chave': 'App de chat local só para dispositivos Apple; compare as bibliotecas de modelos diretamente.' },
          { 'App': '**[Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai)**', 'Plataformas': 'iPhone/iPad/Android/Mac/Windows', 'Preço': 'Grátis', 'Diferença-chave': 'Lista de modelos curada e configuração simples.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o Off Grid AI',
        content: [
          'Leitores que querem um app de IA local gratuito e sem conta que funcione do mesmo jeito em celular, Mac, PC com Windows e PC com Linux.',
          'Leitores que valorizam poder conferir o código por trás de uma promessa de privacidade, em vez de confiar apenas em texto de marketing.',
          'Leitores que querem chat, geração de imagens, voz e uma API local compatível com OpenAI em um só app de desktop.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem não deveria usar o Off Grid AI',
        content: [
          'Leitores que querem um histórico amplo e consolidado de avaliações na App Store antes de instalar: a página do iOS tem 65 avaliações.',
          'Leitores que precisam de toda a pilha em código aberto: o Pro é de código fechado, e o núcleo do desktop usa AGPL-3.0, não MIT.',
          'Leitores que querem rodar modelos de escala de fronteira; isso ainda exige IA na nuvem ou uma estação de trabalho potente. O [Private LLM](/pt/power-local-llm/private-llm-review) serve melhor a quem prefere uma compra única em dispositivos Apple.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Off Grid AI é gratuito?',
            a: 'O app básico é gratuito em iOS, Android, macOS, Windows e Linux, sem conta e sem assinatura para chat, visão, geração de imagens ou ditado no dispositivo. O nível Pro opcional custa US$ 119 vitalício ou US$ 7,99/mês, segundo a página Pro do desenvolvedor.',
          },
          {
            q: 'Quanto custa o Off Grid AI Pro e eu preciso dele?',
            a: 'Segundo a página Pro do desenvolvedor, o Pro custa US$ 119 uma vez ou US$ 7,99/mês, com uma chave para até 5 dispositivos; na atualização desta página havia um preço vitalício menor por tempo limitado. Você não precisa do Pro para o chat, a visão, as imagens e a voz básicos. O Pro acrescenta memória, ações aprovadas e sincronização entre seus dispositivos.',
          },
          {
            q: 'O Off Grid AI é seguro?',
            a: 'O app móvel (MIT) e o núcleo do desktop (AGPL-3.0) publicam o código-fonte no GitHub, e o desenvolvedor afirma que as estatísticas ficam desativadas, a menos que você as ative. Esta análise é uma revisão de fontes, não uma auditoria de segurança. Instale apenas pela App Store, pelas versões do GitHub ou pelo getoffgridai.co. O Pro é de código fechado.',
          },
          {
            q: 'Existe um mod APK do Off Grid AI Pro ou uma chave de licença grátis?',
            a: 'O desenvolvedor vende o Pro pela própria página Pro e o ativa com uma chave de licença; não oferece builds modificados. Um «mod APK» ou gerador de chaves de outro site não pode ser verificado e pode conter malware, então evite. Uma alternativa gratuita é o app básico gratuito.',
          },
          {
            q: 'O Off Grid AI funciona no Windows, Mac e Linux?',
            a: 'Sim. O app de desktop OGAD tem um build assinado para macOS com Apple Silicon, um instalador para Windows x64 e pacotes para Linux x64 (AppImage e .deb) para Ubuntu 24.04 ou mais recente. Ele inclui uma API local compatível com OpenAI em 127.0.0.1:7878.',
          },
          {
            q: 'Como instalo o Off Grid AI no Android?',
            a: 'O README do desenvolvedor indica o APK da última versão do GitHub do repositório OGAM como forma de instalação no Android. O Android pode pedir que você permita instalações vindas do navegador ou do gerenciador de arquivos; baixe-o apenas da página oficial de versões do GitHub.',
          },
          {
            q: 'Por que o Off Grid AI tem uma avaliação tão baixa na App Store?',
            a: 'A página do iOS mostra 3,6 estrelas com 65 avaliações, uma amostra pequena. Ela vale só para iOS e não capta usuários de Android, desktop ou GitHub, onde o desenvolvedor informa mais de 250.000 downloads no total e o repositório móvel tem mais de ' + st.pt('off-grid-ai', 'bare') + ' estrelas.',
          },
          {
            q: 'O Off Grid AI é de código aberto?',
            a: 'Em parte. O app móvel, OGAM, tem licença MIT. O núcleo do desktop, OGAD, usa AGPL-3.0. Os recursos Pro ficam em um pacote privado separado e não são de código aberto. Os dois repositórios pertencem à organização off-grid-ai no GitHub.',
          },
          {
            q: 'Por que os apps de desktop e móvel têm números de versão diferentes?',
            a: 'São bases de código separadas, com lançamentos independentes. Na atualização desta página, a última versão estável móvel é a 0.0.129 e a última de desktop é a 0.0.62. Números diferentes são esperados, não um erro.',
          },
          {
            q: 'Quais são as melhores alternativas ao Off Grid AI?',
            a: 'Private LLM (só Apple, compra única), PocketPal AI (gratuito, código aberto, só móvel), Enclave AI e Loci são as comparações mais próximas; veja a tabela acima e a análise de cada ferramenta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O Off Grid AI é uma das opções gratuitas de IA local mais amplas, com duas ressalvas honestas: uma avaliação pequena na App Store e um quadro de licenças misto, em vez de totalmente aberto.** O app básico é gratuito, sem conta e disponível em cinco plataformas; o código móvel é MIT, o núcleo do desktop é AGPL-3.0 e o Pro é de código fechado, por US$ 119 vitalício ou US$ 7,99/mês. Uma comunidade verificada no GitHub e mais de 250.000 downloads informados pelo desenvolvedor convivem com 3,6 estrelas e 65 avaliações. Quem quer a opção gratuita mais ampla pode instalar e julgar por conta própria; quem prefere um longo histórico de avaliações ou uma compra única em dispositivos Apple deve comparar o [Private LLM](/pt/power-local-llm/private-llm-review). Preços em dólares; os preços no Brasil podem variar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        content: [
          '[Site oficial do Off Grid AI](https://getoffgridai.co) — número de downloads, tamanho da comunidade e a informação de que não há afiliação com offgridai.us.',
          '[Página Pro do Off Grid AI](https://getoffgridai.co/pro/) — preços do Pro, oferta limitada e chave para 5 dispositivos.',
          '[Off Grid AI: Local AI & Images App na App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — versão do iOS, avaliação, número de avaliações e requisitos.',
          '[Repositório OGAM](https://github.com/off-grid-ai/OGAM) — README móvel, licença MIT, estrelas, versões e números de velocidade (informados pelo desenvolvedor).',
          '[Repositório OGAD](https://github.com/off-grid-ai/OGAD) — README do desktop, licença AGPL-3.0, plataformas, API local e versões.',
          '[Organização off-grid-ai no GitHub](https://github.com/off-grid-ai) — lista de repositórios.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        content: [
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em todas as plataformas.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — uma alternativa paga, de código fechado e só para Apple.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — uma alternativa gratuita, de código aberto e só móvel.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — outro app local gratuito, para dispositivos Apple, para comparar bibliotecas de modelos.',
          '[Análise do Loci AI](/pt/power-local-llm/loci-ai-review-offline-local-ai) — uma alternativa multiplataforma curada e de baixo atrito.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-ja.webp',
    title: 'Off Grid AIレビュー：iOS・Android・macOS・Windows・Linux対応のローカルAI',
    seoTitle: 'Off Grid AIレビュー：価格・安全性・5環境',
    intro:
      '[Wednesday Solutions, Inc.](https://getoffgridai.co)が開発するOff Grid AIは、アカウント不要で、オープンウェイトのAIモデルを自分のデバイス上で動かす無料アプリです。iOS、Android、macOS、Windows、Linuxの5つのプラットフォームに対応しています。開発元のサイトによると[25万回以上のダウンロード](https://getoffgridai.co)を超え、モバイル版リポジトリ[GitHubのOGAM](https://github.com/off-grid-ai/OGAM)はMITライセンスで' + st.ja('off-grid-ai', 'bare') + '以上のスターを獲得しています。デスクトップ版[OGAD](https://github.com/off-grid-ai/OGAD)はAGPL-3.0のオープンコア、任意のProプラン（$119買い切りまたは月$7.99）はクローズドソースです。[App Storeの掲載ページ](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)の評価は65件で3.6つ星と、サンプルは小さめです。本レビューは開発元の数値をGitHubとApp Storeで照合し、検索されることの多い疑問、つまりProの料金、安全性、デスクトップ版でできることに答える情報源の確認です。',
    metaDescription:
      'Off Grid AIレビュー2026：iOS・Android・Mac・Windows・Linux対応の無料ローカルAI。Proは$119買い切りまたは月$7.99。ライセンスと安全性を検証。',
    twitterDescription:
      'Off Grid AIレビュー2026：iOS・Android・macOS・Windows・Linux対応の無料ローカルAI。開発元によるとProは$119買い切りまたは月$7.99。ライセンス（モバイルはMIT、デスクトップはAGPL-3.0）、安全性、デスクトップ機能、代替アプリをGitHubとApp Storeで確認しました。',
    audience:
      '無料・オープンソース・クロスプラットフォームのローカルAIアプリを、有料アプリやモバイル専用アプリと比較したい読者向け。価格、ライセンス、安全性、デスクトップ版、対応モデル、App Store評価、プライバシーを扱います。',
    readTime: '読了時間10分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Off Grid AI レビュー',
    targetKeywords: [
      'off grid ai レビュー',
      'off grid ai android',
      'off grid ai デスクトップ',
      'off grid ai pro 料金',
      'off grid ai 安全',
      'off grid ai windows',
      'off grid ai github',
      'off grid ai 代替',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Androidスマートフォン', 'Apple Silicon搭載Mac', 'Windows PC (x64)', 'Linux PC (x64、Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AIは、オープンウェイトの言語・画像・ビジョン・音声モデルを自分のデバイス上で動かす無料アプリで、iOS、Android、macOS、Windows、Linuxに対応し、アカウントは不要です。** 開発元は[Wednesday Solutions, Inc.](https://getoffgridai.co)で、[25万回以上のダウンロード](https://getoffgridai.co)を公表しています。モバイル版リポジトリ[OGAM](https://github.com/off-grid-ai/OGAM)はMITライセンスでGitHubスターは' + st.ja('off-grid-ai', 'bare') + '以上、デスクトップ版[OGAD](https://github.com/off-grid-ai/OGAD)はAGPL-3.0です。任意のProは、開発元の[Proページ](https://getoffgridai.co/pro/)によると$119買い切りまたは月$7.99で、Proの機能はオープンソースではありません。[App Storeの掲載ページ](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)は65件の評価で3.6つ星と、弱いシグナルです。本稿は開発元の主張、GitHub、ストア掲載情報を確認した情報源チェックであり、実機ベンチマークではありません。',
    quickAnswerTop: {
      ja: {
        question: 'Off Grid AIは無料ですか。インストールしても安全ですか。',
        answer:
          '基本アプリは5つのプラットフォームすべてで無料で、アカウントは不要です。安全性は信じるのではなく確認できます。モバイルアプリとデスクトップ版のコアはGitHubでソースコードを公開しており、開発元によると統計とクラッシュレポートはオンにしない限り無効です。インストールはApp Store、GitHubのリリース、開発元のサイトからのみ行ってください。Proはライセンスキーによる別売りで、開発元は改変版やクラック版のProを提供していません。非公式の「mod APK」は検証できません。',
        bullets: [
          '無料の基本アプリ：アカウント不要、サブスクリプション不要。開発元の[サイト](https://getoffgridai.co)を参照。',
          '5つのプラットフォーム：iOS 17+、Android（[GitHubリリース](https://github.com/off-grid-ai/OGAM/releases/latest)のAPK）、macOS（Apple Silicon）、Windows（x64）、Linux（x64、Ubuntu 24.04+）。',
          'ライセンス：モバイル版[OGAM](https://github.com/off-grid-ai/OGAM)はMIT、デスクトップ版[OGAD](https://github.com/off-grid-ai/OGAD)はAGPL-3.0、Proはクローズドソース。',
          'Pro：$119買い切りまたは月$7.99、1つのキーで最大5台、開発元の[Proページ](https://getoffgridai.co/pro/)による。本ページの更新時には、期間限定のより安い買い切り価格が表示されていました。',
          'App Storeの評価は少数です：[iOSの掲載ページ](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)で65件の評価、3.6つ星。',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Off Grid AIとは', anchor: 'what-is-off-grid-ai' },
      { label: '入手方法：全プラットフォーム対応ダウンロード', anchor: 'get-it' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '価格：無料コア vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: '対応モデルと速度', anchor: 'supported-models' },
      { label: 'デスクトップ版：macOS・Windows・Linux', anchor: 'desktop-app' },
      { label: 'ダウンロード数、GitHubスター、App Store評価', anchor: 'traction-and-ratings' },
      { label: 'プライバシーと安全性', anchor: 'privacy' },
      { label: 'トレードオフ：利点と制限', anchor: 'tradeoffs' },
      { label: 'Off Grid AI vs. 代替アプリ', anchor: 'vs-alternatives' },
      { label: 'Off Grid AIを使うべき人', anchor: 'who-should-use' },
      { label: 'Off Grid AIを使うべきでない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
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
            text: 'Off Grid AIは、Wednesday Solutions, Inc.によるアカウント不要の無料アプリで、オープンウェイトの言語・ビジョン・画像・音声モデルをiOS、Android、macOS、Windows、Linuxで動かします。モバイル版はMIT、デスクトップ版コアはAGPL-3.0、任意のProはクローズドソースです。',
          },
          {
            type: 'plain-terms',
            text: 'サブスクリプション型のAIチャットボットに代わる無料の選択肢と考えてください。スマートフォンやパソコンにインストールし、モデルを一度ダウンロードすれば、チャット、画像生成、音声入力は自分のハードウェア上でインターネットなしに動きます。',
          },
        ],
        items: [
          '無料のコア：デバイス上のチャット、ビジョン、画像生成、音声入力にアカウントもサブスクリプションも不要です。',
          '5つのプラットフォーム：iOS、Android、macOS、Windows、Linux。本更新時点の最新安定版はモバイル0.0.129（2026-12-02公開）、デスクトップ0.0.62（2026-12-02公開）。',
          'ライセンス：モバイル版[OGAM](https://github.com/off-grid-ai/OGAM)はMIT、デスクトップ版[OGAD](https://github.com/off-grid-ai/OGAD)はAGPL-3.0、Proは別のクローズドソースパッケージです。',
          'Proは開発元の[Proページ](https://getoffgridai.co/pro/)によると$119買い切りまたは月$7.99で、1つのキーで最大5台。本ページの更新時には期間限定のより安い買い切り価格が表示されており、開発元はいつでも終了しうるとしています。',
          '実績：25万回以上のダウンロード（開発元の公表）、モバイル版リポジトリのGitHubスター' + st.ja('off-grid-ai', 'bare') + '以上（GitHubで確認）。App Storeの掲載ページは65件の評価で3.6つ星です。',
          'プライバシー：推論はデバイス上で行われ、開発元によると匿名の統計とクラッシュレポートはオンにしない限り無効です。Web検索やリモートのモデルサーバーなど意図的に外部へ出る機能は、クエリをそのサービスへ送ります。',
          '速度（開発元の公表値で、PromptQuorumは測定していません）：フラッグシップスマートフォンのCPUで15〜30トークン/秒、Snapdragon 8 Gen 2以降のGPUで20〜40トークン/秒。',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Off Grid AIとは',
        content: [
          '**Off Grid AIは、オープンウェイトのAIモデルをダウンロードし、自分のスマートフォン、タブレット、Mac、Windows PC、Linux PCで動かすアプリです。** モデルをダウンロードすれば、チャット、ビジョン、画像生成、音声文字起こしをインターネットなしで実行できます。',
          '開発元は[Wednesday Solutions, Inc.](https://getoffgridai.co)です。プロジェクトは[off-grid-ai GitHub組織](https://github.com/off-grid-ai)の複数のリポジトリに分かれています。iOSとAndroid向けの[OGAM](https://github.com/off-grid-ai/OGAM)（MIT）、macOS・Windows・Linux向けの[OGAD](https://github.com/off-grid-ai/OGAD)（AGPL-3.0のオープンコア）、そして企業ガバナンス向け（OGAC）とローカルのファイル共有向け（OGAS）の小さなリポジトリです。',
          '「Off Grid」や「OffGrid AI」という名前の他の製品と混同しないでください。開発元のサイトは、AIデータセンターをオフグリッド太陽光で稼働させるホワイトペーパーであるoffgridai.usとは無関係だと明記しています。iOSの掲載名は[Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)、プロジェクトのドメインは[getoffgridai.co](https://getoffgridai.co)です。',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: '入手方法：全プラットフォーム対応ダウンロード',
        itemHeadings: true,
        content: [
          '**Off Grid AIにはプラットフォームごとに確認済みのダウンロードがあり、単一の「公式」インストーラーはありません。**',
        ],
        columns: ['プラットフォーム', '入手先', '注記'],
        rows: [
          { 'プラットフォーム': '**iOS**', '入手先': '[App Storeの掲載ページ](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', '注記': 'iOS 17.0以上。無料ダウンロード、バージョン0.0.129、Proはアプリ内課金。' },
          { 'プラットフォーム': '**Android**', '入手先': '[GitHubリリースのAPK](https://github.com/off-grid-ai/OGAM/releases/latest)', '注記': '開発元のREADMEは、最新のGitHubリリースのAPKをAndroidの導入方法として案内しています。' },
          { 'プラットフォーム': '**macOS**', '入手先': '[DMGダウンロード](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', '注記': 'Apple Silicon。開発元によると署名・公証済み。デスクトップ版0.0.62。' },
          { 'プラットフォーム': '**Windows**', '入手先': '[セットアップ.exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', '注記': 'Windows x64インストーラー。macOSと同じリリースチャネル。' },
          { 'プラットフォーム': '**Linux**', '入手先': '[AppImageダウンロード](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', '注記': 'x64、Ubuntu 24.04以降。.debパッケージもあり。コアアプリのみで、LinuxにProは含まれません。' },
        ],
        note: '本レビューは、[ローカルLLMソフトウェアディレクトリ](/ja/directory)におけるOff Grid AIの掲載情報を補完するものです。上記リンクは開発元のREADMEとリリースページに基づいています。バージョン、動作要件、価格はリリースごとに変わるため、インストール前に[getoffgridai.co](https://getoffgridai.co)で最新情報を確認してください。',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**Off Grid AIの設定は5ステップで、どのプラットフォームでもアカウント作成は不要です。**',
        ],
        numberedItems: [
          {
            title: 'お使いのプラットフォーム向けにアプリをインストールする',
            whyItMatters: 'App Store、AndroidのAPK、または上記のmacOS・Windows・Linux向けダウンロードを使います。アプリ自体のインストールはどのプラットフォームでも無料です。',
          },
          {
            title: 'デバイスに合ったモデルを選ぶ',
            whyItMatters: 'Off Grid AIは、Llama、Qwen3、Gemma、Phi-4などのGGUF形式モデルを実行します。スマートフォンやタブレットでは小さめの量子化モデル、メモリの多いMac、Windows PC、Linux PCではより大きなモデルを動かせます。アプリはGPUやNPUを使えるモデルにバッジを付けます。',
          },
          {
            title: 'モデルを一度ダウンロードする',
            whyItMatters: 'モデルファイルは、サイズと量子化により約1GBから数十GBまであります。この手順にはインターネット接続が必要ですが、以降は不要です。',
          },
          {
            title: 'オフラインでチャット、画像生成、音声入力をする',
            whyItMatters: 'モデルをダウンロードしたら、機内モードをオンにしてオフライン動作を自分で確認できます。テキストチャット、画像生成、Whisperによる音声認識はネットワークなしで動きます。',
          },
          {
            title: '任意：他のツールと連携する、またはProにアップグレードする',
            whyItMatters: '無料アプリは同じネットワーク上の他のOpenAI互換サーバーに接続でき、デスクトップ版にはMCPコネクタが含まれます。Proは別売りの任意購入です。開発元はサポート用にSlackコミュニティとsubreddit [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/)を運営しています。',
          },
        ],
        note: 'モデル一覧、ダウンロードサイズ、最小OSバージョンはリリースごとに変わります。データ通信量に制限がある環境で大きなダウンロードをする前に、アプリまたは[getoffgridai.co](https://getoffgridai.co)で最新情報を確認してください。',
      },
      pricing: {
        id: 'pricing',
        title: '価格：無料コア vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**Off Grid AIの基本アプリは、すべてのプラットフォームでアカウントもサブスクリプションも不要の無料です。** Proは任意の有料プランです。以下の数値は開発元の[Proページ](https://getoffgridai.co/pro/)と[OGAMのREADME](https://github.com/off-grid-ai/OGAM)に基づき、米ドル建てです。',
        ],
        columns: ['階層', '価格', '内容'],
        rows: [
          { '階層': '**基本アプリ**', '価格': '無料', '内容': 'デバイス上のチャット、ビジョン、画像生成、音声入力。アカウント不要、サブスクリプション不要。' },
          { '階層': '**Pro（買い切り）**', '価格': '$119（一回払い）', '内容': '1つのキーで最大5台。開発元によると、販売枠が埋まるにつれ$149に向けて価格が上がります。' },
          { '階層': '**Pro（月額）**', '価格': '月$7.99', '内容': '同じPro機能。開発元によると月額は$9.99に上がります。' },
          { '階層': '**期間限定の買い切りオファー**', '価格': '$34.99（一回払い）', '内容': '本ページの更新時にProページで表示。開発元はいつでも終了しうるとしています。' },
        ],
        note: '開発元によると、Proは作業の記憶、送信前に承認するアクション、自分のデバイス間の同期を追加します。Proは別のクローズドソースパッケージです。価格とオファーは変わるため、購入前に[Proページ](https://getoffgridai.co/pro/)で確認してください。PromptQuorumはProの販売から収益を得ていません。',
      },
      supportedModels: {
        id: 'supported-models',
        title: '対応モデルと速度',
        content: [
          '**Off Grid AIは、単一の選定リストに縛られることなく、GGUF形式の任意の言語モデルと、専用の画像・ビジョン・音声モデルを実行します。**',
          'テキストとチャット：Qwen3、Llama、Gemma 3とGemma 4、Phi-4、および持ち込んだ任意のGGUFファイル。ビジョン：SmolVLMやQwen3-VLなど。画像：モバイルではStable Diffusionファミリー（SnapdragonではNPU高速化、iOSではCore ML）、デスクトップ版コアではSDXL-Lightning、SDXL、SD 1.5/2.1、Z-Image-Turbo。音声：音声認識にWhisperとNVIDIA Parakeet、音声合成にKokoro。収まるモデルはアプリのバージョンとデバイスのメモリによります。大きなモデルは通常、スマートフォンではなくパソコンが必要です。',
          '速度は開発元がOGAMのREADMEで公表している値で、PromptQuorumは測定していません：フラッグシップスマートフォンのCPUで15〜30トークン/秒、Snapdragon 8 Gen 2以降のAdreno GPUで20〜40トークン/秒、Snapdragon NPUで画像生成5〜10秒、ビジョン回答は約7秒です。開発元はSnapdragon 8 Gen 2/3とApple A17 Proで検証しており、Hexagon NPU経路は実験的と明記しています。',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'デスクトップ版：macOS・Windows・Linux',
        content: [
          '**デスクトップ版のOGADは、スタジオを内蔵し、OpenAI互換のローカルAPIを備えたローカルファーストの実行環境です。** 同梱のllama.cpp、stable-diffusion.cpp、whisper.cppのビルドでモデルを実行します。',
          '[OGADのREADME](https://github.com/off-grid-ai/OGAD)による無料のコア機能：テキスト・ビジョン・推論モードのチャット、画像生成、音声入出力、アーティファクト（サンドボックス内のHTML、React、SVG、Mermaid）、ドキュメントに基づく回答のプロジェクト、MCPコネクタ、Hugging Face検索付きのモデルカタログ。',
          'ローカルAPIは127.0.0.1:7878で待ち受け、チャット、画像、音声認識、音声合成、埋め込みにOpenAI APIで応答するため、同じマシン上の他のアプリがあなたのモデルを使えます。Proは、画面、会議、クリップボードを記録して記憶する任意のレイヤーを追加し、開発元によるとそのデータはデバイス上に残ります。LinuxパッケージにはProは含まれません。',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'ダウンロード数、GitHubスター、App Store評価',
        itemHeadings: true,
        content: [
          '**Off Grid AIは参照する情報源によって見え方が異なるため、本レビューでは各情報源をラベル付きで示します。**',
          '開発元の公表：[getoffgridai.co](https://getoffgridai.co)は25万回以上のダウンロードと600人以上のコミュニティを掲げています。GitHubで確認：[OGAMリポジトリ](https://github.com/off-grid-ai/OGAM)は' + st.ja('off-grid-ai', 'bare') + '以上のスターを獲得しており、[OGADリポジトリ](https://github.com/off-grid-ai/OGAD)は別で、スター数ははるかに少なくなっています。',
          '[App Storeの掲載ページ](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)は、バージョン0.0.129で65件の評価、3.6つ星です。サンプルが小さく、これだけで品質を判断するには不十分で、iOSのみが対象でありAndroid、デスクトップ、GitHubのユーザーは反映されていません。公平な見方は、確認できる規模のオープンソースコミュニティがある一方で、iOSの評価履歴は少ない、というものです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーと安全性',
        content: [
          '**Off Grid AIが掲げる設計は、アカウント不要のデバイス上推論です。** 開発元によると、チャットとファイルはデバイス上に残り、匿名の統計とクラッシュレポートはオンにしない限り無効で、プロンプト、応答、ファイルは含まれません（開発元の[アナリティクスに関する説明](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md)を参照）。モバイルアプリとデスクトップ版コアはオープンソースなので、これらの主張はコードで確認できます。Proはクローズドソースのため、同じ方法では確認できません。',
          '外部と通信する機能は、意図的にそうなっています。内蔵のWeb検索ツール、SearXNG・Brave Search・Tavilyの設定、接続したリモートのOpenAI互換サーバーは、クエリをそのサービスへ送ります。メールやカレンダーなどのProコネクタはそれらのアカウント経由で動作し、開発元によると承認なしには何も送信されません。Proのライセンス管理は第三者のライセンスサービスを通じて行われます。',
          '実際の安全対策：App Store、[GitHubリリース](https://github.com/off-grid-ai/OGAM/releases/latest)、[getoffgridai.co](https://getoffgridai.co)からのみインストールしてください。Proはライセンスキーで有効化され、開発元は改変版やクラック版を提供していないため、第三者サイトの「mod APK」は検証できず避けるべきです。本稿は情報源のレビューであり、セキュリティ監査ではありません。',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'トレードオフ：利点と制限',
        itemHeadings: true,
        content: [
          '**Off Grid AIの強みは、無料・オープンコア・クロスプラットフォームを同時に満たす点で、弱みはApp Storeの評価履歴が少ないことと、ライセンスが混在していることです。**',
        ],
        columns: ['利点', '制限・注記'],
        rows: [
          { '利点': '無料の基本アプリ。アカウント不要、サブスクリプション不要。', '制限・注記': '記憶、同期、承認付きアクションにはPro（$119買い切りまたは月$7.99）が必要。' },
          { '利点': 'iOS、Android、macOS、Windows、Linux。', '制限・注記': 'モバイル（0.0.129）とデスクトップ（0.0.62）は別のコードベースで、バージョン番号も別。' },
          { '利点': 'モバイルはMIT、デスクトップ版コアはAGPL-3.0。コードを確認できる。', '制限・注記': 'Proはクローズドソース。AGPL-3.0は再配布する場合に義務が生じる。' },
          { '利点': 'チャット、ビジョン、画像、音声、ローカルAPIが1つのアプリに。', '制限・注記': 'より大きく高品質なモデルは、スマートフォンではなくパソコンが必要。' },
          { '利点': '25万回以上のダウンロードと、確認できるGitHubコミュニティ。', '制限・注記': 'App Storeの評価は少数：65件で3.6つ星。' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI vs. 代替アプリ',
        content: [
          '**Off Grid AIに最も近い比較対象は、クラウド型チャットボットアプリではなく、他のモバイルおよびクロスプラットフォームのローカルAIアプリです。** 以下の行は各ツールのレビューの要約です。',
        ],
        columns: ['アプリ', 'プラットフォーム', '価格', '主な違い'],
        rows: [
          { 'アプリ': '**[Off Grid AI](/ja/power-local-llm/off-grid-ai-review)**', 'プラットフォーム': 'iOS/Android/macOS/Windows/Linux', '価格': '無料（Proは任意）', '主な違い': 'オープンコア、5プラットフォーム、デスクトップにローカルAPI。' },
          { 'アプリ': '**[Private LLM](/ja/power-local-llm/private-llm-review)**', 'プラットフォーム': 'iPhone/iPad/Mac', '価格': '$4.99（買い切り）', '主な違い': 'クローズドソース、Apple専用、厳選モデルのカタログ。' },
          { 'アプリ': '**[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)**', 'プラットフォーム': 'iOS/Android', '価格': '無料', '主な違い': 'オープンソース（MIT）、モバイル専用、デスクトップ版なし。' },
          { 'アプリ': '**[Enclave AI](/ja/power-local-llm/enclave-ai-review)**', 'プラットフォーム': 'iPhone/iPad/Mac', '価格': '無料（アプリ内課金あり）', '主な違い': 'Apple端末専用のローカルチャットアプリ。モデルライブラリを直接比較。' },
          { 'アプリ': '**[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)**', 'プラットフォーム': 'iPhone/iPad/Android/Mac/Windows', '価格': '無料', '主な違い': '厳選されたモデルリストと簡単なセットアップ。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Off Grid AIを使うべき人',
        content: [
          'スマートフォン、Mac、Windows PC、Linux PCで同じように使える、無料でアカウント不要のローカルAIアプリを求める読者。',
          'マーケティング文句に頼らず、デバイス上処理というプライバシーの主張の裏にあるソースコードを確認したい読者。',
          'チャット、画像生成、音声、OpenAI互換のローカルAPIを1つのデスクトップアプリで使いたい読者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Off Grid AIを使うべきでない人',
        content: [
          'インストール前に、App Storeで十分な評価の蓄積を求める読者。iOSの掲載ページの評価は65件です。',
          'すべてがオープンソースのスタックを必要とする読者。Proはクローズドソースで、デスクトップ版コアはMITではなくAGPL-3.0です。',
          'フロンティア規模のモデルを動かしたい読者。それにはクラウドAIか高性能なワークステーションが必要です。Apple端末での買い切りを好む読者には[Private LLM](/ja/power-local-llm/private-llm-review)が向いています。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Off Grid AIは無料ですか。',
            a: '基本アプリはiOS、Android、macOS、Windows、Linuxで無料で、デバイス上のチャット、ビジョン、画像生成、音声入力にアカウントもサブスクリプションも不要です。任意のProは、開発元のProページによると$119買い切りまたは月$7.99です。',
          },
          {
            q: 'Off Grid AI Proの料金はいくらで、必要ですか。',
            a: '開発元のProページによると、Proは$119（一回払い）または月$7.99で、1つのキーで最大5台に使えます。本ページの更新時には期間限定のより安い買い切り価格が表示されていました。基本のチャット、ビジョン、画像、音声にProは必要ありません。Proは記憶、承認付きアクション、デバイス間の同期を追加します。',
          },
          {
            q: 'Off Grid AIは安全ですか。',
            a: 'モバイルアプリ（MIT）とデスクトップ版コア（AGPL-3.0）はGitHubでソースを公開しており、開発元によると統計はオンにしない限り無効です。本稿は情報源のレビューであり、セキュリティ監査ではありません。インストールはApp Store、GitHubリリース、getoffgridai.coからのみにしてください。Proはクローズドソースです。',
          },
          {
            q: 'Off Grid AI ProのmodのAPKや無料のライセンスキーはありますか。',
            a: '開発元は自社のProページでProを販売し、ライセンスキーで有効化します。改変版は提供していません。他サイトの「mod APK」やキージェネレーターは検証できず、マルウェアを含む可能性があるため避けてください。無料の選択肢は無料の基本アプリです。',
          },
          {
            q: 'Off Grid AIはWindows、Mac、Linuxで動きますか。',
            a: 'はい。デスクトップ版のOGADには、Apple Silicon向けの署名済みmacOSビルド、Windows x64インストーラー、Ubuntu 24.04以降向けのLinux x64パッケージ（AppImageと.deb）があります。127.0.0.1:7878でOpenAI互換のローカルAPIも備えています。',
          },
          {
            q: 'AndroidにOff Grid AIをインストールするには。',
            a: '開発元のREADMEは、OGAMリポジトリの最新GitHubリリースのAPKをAndroidの導入方法として案内しています。Androidはブラウザやファイルマネージャーからのインストールを許可するか尋ねる場合があります。公式のGitHubリリースページからのみダウンロードしてください。',
          },
          {
            q: 'Off Grid AIのApp Store評価が低いのはなぜですか。',
            a: 'iOSの掲載ページは65件の評価で3.6つ星と、サンプルが小さい状態です。iOSのみが対象で、Android、デスクトップ、GitHubのユーザーは反映されていません。開発元は合計25万回以上のダウンロードを公表し、モバイル版リポジトリは' + st.ja('off-grid-ai', 'bare') + '以上のスターを獲得しています。',
          },
          {
            q: 'Off Grid AIはオープンソースですか。',
            a: '一部です。モバイルアプリのOGAMはMITライセンスです。デスクトップ版コアのOGADはAGPL-3.0です。Pro機能は別の非公開パッケージにあり、オープンソースではありません。両リポジトリはGitHub組織off-grid-aiにあります。',
          },
          {
            q: 'デスクトップ版とモバイル版でバージョン番号が違うのはなぜですか。',
            a: '別のコードベースで、リリースも独立しているためです。本更新時点の最新安定版は、モバイルが0.0.129、デスクトップが0.0.62です。番号が異なるのは想定どおりで、エラーではありません。',
          },
          {
            q: 'Off Grid AIの代替アプリは何ですか。',
            a: 'Private LLM（Apple専用、買い切り）、PocketPal AI（無料、オープンソース、モバイル専用）、Enclave AI、Lociが、最も近い比較対象です。上の表と各ツールのレビューを参照してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '**Off Grid AIは、無料のローカルAIの中でも最も幅広い選択肢の1つですが、App Storeの評価が少ないことと、ライセンスが完全なオープンではなく混在していることという2つの注意点があります。** 基本アプリは無料でアカウント不要、5つのプラットフォームで利用できます。モバイルのコードはMIT、デスクトップ版コアはAGPL-3.0、Proはクローズドソースで$119買い切りまたは月$7.99です。確認できるGitHubコミュニティと開発元公表の25万回以上のダウンロードがある一方、App Storeは65件の評価で3.6つ星です。最も幅広い無料の選択肢を求める人は、インストールして自分で判断してください。評価の蓄積やApple端末での買い切りを重視する人は[Private LLM](/ja/power-local-llm/private-llm-review)と比較してください。価格は米ドル表記です。価格は地域や販売店により異なります。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        content: [
          '[Off Grid AI公式サイト](https://getoffgridai.co) — ダウンロード数、コミュニティ規模、offgridai.usとは無関係である旨の記載。',
          '[Off Grid AI Proページ](https://getoffgridai.co/pro/) — Proの価格、期間限定オファー、5台対応のキー。',
          '[App StoreのOff Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — iOSのバージョン、評価、評価件数、動作要件。',
          '[OGAMリポジトリ](https://github.com/off-grid-ai/OGAM) — モバイル版README、MITライセンス、スター数、リリース、速度の数値（開発元の公表）。',
          '[OGADリポジトリ](https://github.com/off-grid-ai/OGAD) — デスクトップ版README、AGPL-3.0ライセンス、対応プラットフォーム、ローカルAPI、リリース。',
          '[off-grid-ai GitHub組織](https://github.com/off-grid-ai) — リポジトリ一覧。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        content: [
          '[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — 全プラットフォームにわたるローカルLLMツールのより広範なディレクトリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — 有料・クローズドソースのApple専用アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 無料・オープンソースのモバイル専用アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — モデルライブラリを比較するためのApple端末向けのもう一つの無料ローカルAIアプリ。',
          '[Loci AIレビュー](/ja/power-local-llm/loci-ai-review-offline-local-ai) — 厳選されたモデルと摩擦の少ないクロスプラットフォームアプリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-zh.webp',
    title: 'Off Grid AI评测：支持iOS、Android、macOS、Windows和Linux的本地AI',
    seoTitle: 'Off Grid AI评测：价格、安全性与5大平台',
    intro:
      'Off Grid AI由[Wednesday Solutions, Inc.](https://getoffgridai.co)开发，是一款无需账号的免费应用，可在你自己的设备上运行开放权重AI模型，支持iOS、Android、macOS、Windows和Linux五个平台。据开发者官网称，下载量已超过[25万次](https://getoffgridai.co)，其移动端仓库[GitHub上的OGAM](https://github.com/off-grid-ai/OGAM)采用MIT许可证，星标超过' + st.zh('off-grid-ai', 'bare') + '。桌面端[OGAD](https://github.com/off-grid-ai/OGAD)是AGPL-3.0的开放核心项目，可选的Pro层（$119买断或$7.99/月）为闭源。[App Store页面](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)显示65条评分、平均3.6星，样本较小。本文是一次来源核查：把开发者给出的数据与GitHub和App Store对照，并回答读者最常搜索的问题：Pro多少钱、应用是否安全、桌面版能做什么。',
    metaDescription:
      'Off Grid AI评测2026：支持iOS、Android、Mac、Windows和Linux的免费本地AI。Pro为$119买断或$7.99/月。已核查许可证与安全性。',
    twitterDescription:
      'Off Grid AI评测2026：支持iOS、Android、macOS、Windows和Linux的免费本地AI。据开发者称，Pro为$119买断或$7.99/月。已对照GitHub和App Store核查许可证（移动端MIT、桌面端AGPL-3.0）、安全性、桌面功能和替代方案。',
    audience:
      '正在把免费、开源、跨平台的本地AI应用与付费或仅限移动端的替代品进行比较的读者，涵盖价格、许可证、安全性、桌面版、支持的模型、App Store评分和隐私。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Off Grid AI 评测',
    targetKeywords: [
      'off grid ai 评测',
      'off grid ai android',
      'off grid ai 桌面版',
      'off grid ai pro 价格',
      'off grid ai 安全吗',
      'off grid ai windows',
      'off grid ai github',
      'off grid ai 替代品',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Android手机', 'Apple Silicon Mac', 'Windows PC (x64)', 'Linux PC (x64，Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI是一款免费应用，可在你自己的设备上运行开放权重的语言、视觉、图像和语音模型，支持iOS、Android、macOS、Windows和Linux，无需账号。** 开发者是[Wednesday Solutions, Inc.](https://getoffgridai.co)，对外称下载量超过[25万次](https://getoffgridai.co)。移动端仓库[OGAM](https://github.com/off-grid-ai/OGAM)采用MIT许可证，GitHub星标超过' + st.zh('off-grid-ai', 'bare') + '；桌面端[OGAD](https://github.com/off-grid-ai/OGAD)采用AGPL-3.0。据开发者[Pro页面](https://getoffgridai.co/pro/)，可选的Pro层为$119买断或$7.99/月，Pro功能不是开源的。[App Store页面](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)仅有65条评分、平均3.6星，信号偏弱。本文是对开发者说法、GitHub和应用商店页面的来源核查，不是实机基准测试。',
    quickAnswerTop: {
      zh: {
        question: 'Off Grid AI免费吗？安装安全吗？',
        answer:
          '基础应用在全部五个平台上免费，无需账号。安全性可以核查，而不必凭信任：移动端应用和桌面端核心都在GitHub公开源代码，开发者称统计数据和崩溃报告在你主动开启前是关闭的。请只从App Store、GitHub发布页或开发者官网安装。Pro是需要许可证密钥的单独购买项；开发者不提供修改版或破解版Pro，非官方的“mod APK”无法验证。',
        bullets: [
          '免费的基础应用：无需账号，无需订阅——见开发者[官网](https://getoffgridai.co)。',
          '五个平台：iOS 17+、Android（[GitHub发布页](https://github.com/off-grid-ai/OGAM/releases/latest)的APK）、macOS（Apple Silicon）、Windows（x64）和Linux（x64，Ubuntu 24.04+）。',
          '许可证：移动端[OGAM](https://github.com/off-grid-ai/OGAM)为MIT；桌面端[OGAD](https://github.com/off-grid-ai/OGAD)为AGPL-3.0；Pro为闭源。',
          'Pro：$119买断或$7.99/月，一个密钥最多5台设备，据开发者[Pro页面](https://getoffgridai.co/pro/)。本页更新时，该页面显示了限时的更低买断价。',
          'App Store评分样本较少：[iOS页面](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)显示65条评分、3.6星。',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'Off Grid AI是什么', anchor: 'what-is-off-grid-ai' },
      { label: '获取方式：各平台下载', anchor: 'get-it' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '定价：免费核心 vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: '支持的模型与速度', anchor: 'supported-models' },
      { label: '桌面版：macOS、Windows、Linux', anchor: 'desktop-app' },
      { label: '下载量、GitHub星标与App Store评分', anchor: 'traction-and-ratings' },
      { label: '隐私与安全', anchor: 'privacy' },
      { label: '取舍：优点与局限', anchor: 'tradeoffs' },
      { label: 'Off Grid AI与替代方案对比', anchor: 'vs-alternatives' },
      { label: '谁应该使用Off Grid AI', anchor: 'who-should-use' },
      { label: '谁不应该使用Off Grid AI', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '要点速览',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Off Grid AI是Wednesday Solutions, Inc.推出的免费、无需账号的应用，可在iOS、Android、macOS、Windows和Linux上运行开放权重的语言、视觉、图像和语音模型；移动端为MIT许可证，桌面端核心为AGPL-3.0，可选的Pro层为闭源。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作订阅制AI聊天机器人的免费替代品：安装到手机或电脑，下载一次模型，之后的聊天、图像生成和语音输入都在你自己的硬件上运行，不需要联网。',
          },
        ],
        items: [
          '免费核心：设备端聊天、视觉、图像生成和语音输入无需账号和订阅。',
          '五个平台：iOS、Android、macOS、Windows和Linux。本次更新时的最新稳定版：移动端0.0.129（2026-12-02发布），桌面端0.0.62（2026-12-02发布）。',
          '许可证：移动端[OGAM](https://github.com/off-grid-ai/OGAM)为MIT，桌面端[OGAD](https://github.com/off-grid-ai/OGAD)为AGPL-3.0，Pro是单独的闭源包。',
          '据开发者[Pro页面](https://getoffgridai.co/pro/)，Pro为$119买断或$7.99/月，一个密钥最多5台设备；本页更新时有限时的更低买断价，开发者称可能随时结束。',
          '体量：下载量超过25万次（开发者自报），移动端仓库GitHub星标超过' + st.zh('off-grid-ai', 'bare') + '（已在GitHub核实）；App Store页面为65条评分、3.6星。',
          '隐私：推理在你的设备上运行；据开发者称，匿名统计和崩溃报告在你主动开启前是关闭的。像网页搜索或远程模型服务器这类有意联网的功能，会把你的查询发送给对应服务。',
          '速度（开发者自报，PromptQuorum未测量）：旗舰手机CPU上15–30 token/秒，Snapdragon 8 Gen 2+的GPU上20–40 token/秒。',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Off Grid AI是什么',
        content: [
          '**Off Grid AI是一款下载开放权重AI模型，并在你自己的手机、平板、Mac、Windows PC或Linux PC上运行的应用。** 模型下载后，聊天、视觉、图像生成和语音转写都可以在不联网的情况下运行。',
          '它由[Wednesday Solutions, Inc.](https://getoffgridai.co)开发。项目分布在[off-grid-ai GitHub组织](https://github.com/off-grid-ai)的多个仓库中：面向iOS和Android的[OGAM](https://github.com/off-grid-ai/OGAM)（MIT）、面向macOS、Windows和Linux的[OGAD](https://github.com/off-grid-ai/OGAD)（AGPL-3.0开放核心），以及面向企业治理（OGAC）和本地文件共享（OGAS）的较小仓库。',
          '请不要把它与其他名为“Off Grid”或“OffGrid AI”的产品混淆。开发者官网声明，它与offgridai.us无关，后者是一份关于用离网太阳能为AI数据中心供电的白皮书。iOS页面标题为[Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)，项目域名为[getoffgridai.co](https://getoffgridai.co)。',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: '获取方式：各平台下载',
        itemHeadings: true,
        content: [
          '**Off Grid AI为每个平台提供各自核实过的下载方式，没有单一的“官方”安装包。**',
        ],
        columns: ['平台', '获取地址', '备注'],
        rows: [
          { '平台': '**iOS**', '获取地址': '[App Store页面](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', '备注': '需要iOS 17.0+。免费下载，版本0.0.129，Pro为应用内购买。' },
          { '平台': '**Android**', '获取地址': '[GitHub发布页的APK](https://github.com/off-grid-ai/OGAM/releases/latest)', '备注': '开发者README将最新GitHub发布版的APK列为Android安装途径。' },
          { '平台': '**macOS**', '获取地址': '[DMG下载](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', '备注': 'Apple Silicon，据开发者称已签名并公证。桌面版0.0.62。' },
          { '平台': '**Windows**', '获取地址': '[安装程序.exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', '备注': 'Windows x64安装程序，与macOS同一发布渠道。' },
          { '平台': '**Linux**', '获取地址': '[AppImage下载](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', '备注': 'x64，Ubuntu 24.04或更新；另有.deb包。仅核心应用：Linux版不含Pro。' },
        ],
        note: '本评测是[本地LLM软件目录](/zh/directory)中Off Grid AI条目的配套文章。上述链接取自开发者的README和发布页；版本号、系统要求和价格会随版本变化，安装前请在[getoffgridai.co](https://getoffgridai.co)确认。',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**设置Off Grid AI只需五步，在任何平台上都无需创建账号。**',
        ],
        numberedItems: [
          {
            title: '为你的平台安装应用',
            whyItMatters: '使用App Store、Android的APK，或上文的macOS、Windows、Linux下载。应用本身在每个平台上都可免费安装。',
          },
          {
            title: '选择适合你设备的模型',
            whyItMatters: 'Off Grid AI运行GGUF格式模型，如Llama、Qwen3、Gemma和Phi-4。手机和平板适合较小的量化模型；内存更大的Mac、Windows或Linux电脑可运行更大的模型。应用会标出能使用GPU或NPU的模型。',
          },
          {
            title: '下载一次模型',
            whyItMatters: '模型文件大小从约1 GB到数十GB不等，取决于参数规模和量化方式。这一步需要联网，之后的步骤不需要。',
          },
          {
            title: '离线聊天、生成图像或语音输入',
            whyItMatters: '模型下载完成后，可以开启飞行模式亲自验证离线运行。文本聊天、图像生成和基于Whisper的语音识别都可在没有网络的情况下运行。',
          },
          {
            title: '可选：连接其他工具或升级到Pro',
            whyItMatters: '免费应用可连接同一网络中的其他OpenAI兼容服务器，桌面版还包含MCP连接器。Pro是单独的可选购买项。开发者运营Slack社区和subreddit [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/)提供支持。',
          },
        ],
        note: '模型列表、下载大小和最低系统版本会随版本变化。在流量有限的情况下进行大文件下载之前，请先在应用内或[getoffgridai.co](https://getoffgridai.co)确认最新信息。',
      },
      pricing: {
        id: 'pricing',
        title: '定价：免费核心 vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**Off Grid AI基础应用在所有平台上免费，无需账号，无需订阅。** Pro是可选的付费层；以下数字来自开发者的[Pro页面](https://getoffgridai.co/pro/)和[OGAM README](https://github.com/off-grid-ai/OGAM)，以美元计价。',
        ],
        columns: ['层级', '价格', '包含内容'],
        rows: [
          { '层级': '**基础应用**', '价格': '免费', '包含内容': '设备端聊天、视觉、图像生成和语音输入；无需账号，无需订阅。' },
          { '层级': '**Pro买断**', '价格': '$119一次性', '包含内容': '一个密钥最多5台设备。据开发者称，价格会随售出名额增加而上涨，直至$149。' },
          { '层级': '**Pro月付**', '价格': '$7.99/月', '包含内容': '相同的Pro功能；据开发者称，月费将涨至$9.99。' },
          { '层级': '**限时买断优惠**', '价格': '$34.99一次性', '包含内容': '本页更新时显示于Pro页面；开发者称可能随时结束。' },
        ],
        note: '据开发者称，Pro增加了对你工作的记忆、发送前需你批准的操作，以及自有设备间的同步；Pro是单独的闭源包。价格和优惠会变动，购买前请在[Pro页面](https://getoffgridai.co/pro/)确认。PromptQuorum不从Pro的销售中获得任何收入。',
      },
      supportedModels: {
        id: 'supported-models',
        title: '支持的模型与速度',
        content: [
          '**Off Grid AI可运行任何GGUF格式的语言模型，以及专用的图像、视觉和语音模型，而不是把你限制在某一份精选清单里。**',
          '文本与聊天：Qwen3、Llama、Gemma 3和Gemma 4、Phi-4，以及你自带的任意GGUF文件。视觉：如SmolVLM和Qwen3-VL。图像：移动端为Stable Diffusion系列模型（Snapdragon上由NPU加速，iOS上使用Core ML），桌面端核心包含SDXL-Lightning、SDXL、SD 1.5/2.1和Z-Image-Turbo。语音：Whisper和NVIDIA Parakeet用于语音转文字，Kokoro用于文字转语音。能装下哪些模型取决于应用版本和设备内存；更大的模型通常需要电脑而不是手机。',
          '速度为开发者在OGAM README中的自报数据，PromptQuorum未测量：旗舰手机CPU上15–30 token/秒，Snapdragon 8 Gen 2或更新机型的Adreno GPU上20–40 token/秒，Snapdragon NPU上图像生成5–10秒，视觉回答约7秒。开发者在Snapdragon 8 Gen 2/3和Apple A17 Pro上测试，并将Hexagon NPU路径标注为实验性。',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: '桌面版：macOS、Windows、Linux',
        content: [
          '**桌面版OGAD是本地优先的运行环境，内置工作室和本地的OpenAI兼容API。** 它通过内置的llama.cpp、stable-diffusion.cpp和whisper.cpp构建来运行模型。',
          '据[OGAD README](https://github.com/off-grid-ai/OGAD)，免费核心功能包括：文本、视觉和推理模式的聊天；图像生成；语音输入和输出；工件（沙盒中的HTML、React、SVG、Mermaid）；基于文档回答的项目；MCP连接器；以及带Hugging Face搜索的模型目录。',
          '本地API监听127.0.0.1:7878，用OpenAI API提供聊天、图像、语音转文字、文字转语音和嵌入服务，因此同一台机器上的其他应用也能使用你的模型。Pro增加了一个可选层，用于记录并记忆你的屏幕、会议和剪贴板；据开发者称，这些数据保留在设备上。Linux安装包不含Pro。',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: '下载量、GitHub星标与App Store评分',
        itemHeadings: true,
        content: [
          '**Off Grid AI在不同来源下呈现的样子不同，因此本评测为每个来源加上标签。**',
          '开发者自报：[getoffgridai.co](https://getoffgridai.co)称下载量超过25万次，社区成员超过600人。GitHub核实：[OGAM仓库](https://github.com/off-grid-ai/OGAM)星标超过' + st.zh('off-grid-ai', 'bare') + '，[OGAD仓库](https://github.com/off-grid-ai/OGAD)另计，星标数少得多。',
          '[App Store页面](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)在版本0.0.129下显示65条评分、3.6星。样本较小，单凭它不足以判断质量；它只涵盖iOS，不反映Android、桌面或GitHub用户。公平的解读是：有规模可观且可验证的开源社区，同时iOS评价历史较少。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与安全',
        content: [
          '**Off Grid AI宣称的设计是无需账号的设备端推理。** 据开发者称，聊天和文件留在你的设备上，匿名统计和崩溃报告在你主动开启前是关闭的，且从不包含提示词、回复或文件（见开发者的[分析说明](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md)）。由于移动端应用和桌面端核心是开源的，这些说法可以在代码中核查。Pro是闭源的，其行为无法以同样方式核查。',
          '会对外联网的功能是有意如此设计的。内置的网页搜索工具、SearXNG、Brave Search或Tavily配置，以及你连接的任何远程OpenAI兼容服务器，都会把你的查询发送给对应服务。邮件、日历等Pro连接器通过这些账号工作，据开发者称，未经你批准不会发送任何内容。Pro的许可证管理通过第三方许可服务进行。',
          '实际安全建议：只从App Store、[GitHub发布页](https://github.com/off-grid-ai/OGAM/releases/latest)或[getoffgridai.co](https://getoffgridai.co)安装。Pro通过许可证密钥激活，开发者不提供修改版或破解版，因此第三方网站上的“mod APK”无法验证，应当避免。本文是对来源的审阅，不是安全审计。',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: '取舍：优点与局限',
        itemHeadings: true,
        content: [
          '**Off Grid AI的优势是同时做到免费、开放核心和跨平台；弱点是App Store评价历史较少，以及许可证情况混合。**',
        ],
        columns: ['优点', '局限/说明'],
        rows: [
          { '优点': '免费基础应用，无需账号，无需订阅。', '局限/说明': '记忆、同步和需批准的操作需要Pro（$119买断或$7.99/月）。' },
          { '优点': 'iOS、Android、macOS、Windows和Linux。', '局限/说明': '移动端（0.0.129）和桌面端（0.0.62）是独立代码库，版本号各自独立。' },
          { '优点': '移动端为MIT，桌面端核心为AGPL-3.0；代码可审阅。', '局限/说明': 'Pro为闭源，AGPL-3.0在你再分发时带有义务。' },
          { '优点': '聊天、视觉、图像、语音和本地API集于一个应用。', '局限/说明': '更大、质量更高的模型仍需要电脑而不是手机。' },
          { '优点': '下载量超过25万次，GitHub社区可验证。', '局限/说明': 'App Store评分样本少：65条评分、3.6星。' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI与替代方案对比',
        content: [
          '**Off Grid AI最接近的对比对象是其他移动端和跨平台的本地AI应用，而不是云端聊天机器人应用。** 下表各行概述各工具自己的评测。',
        ],
        columns: ['应用', '平台', '价格', '关键区别'],
        rows: [
          { '应用': '**[Off Grid AI](/zh/power-local-llm/off-grid-ai-review)**', '平台': 'iOS/Android/macOS/Windows/Linux', '价格': '免费（Pro可选）', '关键区别': '开放核心，五个平台，桌面端含本地API。' },
          { '应用': '**[Private LLM](/zh/power-local-llm/private-llm-review)**', '平台': 'iPhone/iPad/Mac', '价格': '$4.99一次性', '关键区别': '闭源，仅限Apple，精选模型目录。' },
          { '应用': '**[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)**', '平台': 'iOS/Android', '价格': '免费', '关键区别': '开源（MIT），仅限移动端，无桌面版。' },
          { '应用': '**[Enclave AI](/zh/power-local-llm/enclave-ai-review)**', '平台': 'iPhone/iPad/Mac', '价格': '免费（含应用内购买）', '关键区别': '仅限 Apple 设备的本地聊天应用；可直接对比模型库。' },
          { '应用': '**[Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai)**', '平台': 'iPhone/iPad/Android/Mac/Windows', '价格': '免费', '关键区别': '精选模型列表，上手简单。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁应该使用Off Grid AI',
        content: [
          '想要一款在手机、Mac、Windows PC和Linux PC上用法一致的免费、无需账号的本地AI应用的读者。',
          '希望能够审阅设备端隐私承诺背后的源代码，而不是只依赖营销文案的读者。',
          '希望在一个桌面应用中同时获得聊天、图像生成、语音和OpenAI兼容本地API的读者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不应该使用Off Grid AI',
        content: [
          '安装前希望看到大量、成熟的App Store评分历史的读者：iOS页面目前只有65条评分。',
          '需要整套技术栈全部开源的读者：Pro是闭源的，桌面端核心采用AGPL-3.0而非MIT。',
          '想运行前沿规模模型的读者；这仍然需要云端AI或高端工作站。偏好在Apple设备上一次性购买的读者更适合[Private LLM](/zh/power-local-llm/private-llm-review)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Off Grid AI免费吗？',
            a: '基础应用在iOS、Android、macOS、Windows和Linux上免费，设备端聊天、视觉、图像生成或语音输入无需账号和订阅。据开发者Pro页面，可选的Pro层为$119买断或$7.99/月。',
          },
          {
            q: 'Off Grid AI Pro多少钱，我需要它吗？',
            a: '据开发者Pro页面，Pro为$119一次性或$7.99/月，一个密钥最多5台设备；本页更新时显示了限时的更低买断价。基础的聊天、视觉、图像和语音不需要Pro。Pro增加记忆、需批准的操作和设备间同步。',
          },
          {
            q: 'Off Grid AI安全吗？',
            a: '移动端应用（MIT）和桌面端核心（AGPL-3.0）在GitHub公开源代码，开发者称统计数据在你主动开启前是关闭的。本文是对来源的审阅，不是安全审计。请只从App Store、GitHub发布页或getoffgridai.co安装。Pro是闭源的。',
          },
          {
            q: '有Off Grid AI Pro的mod APK或免费许可证密钥吗？',
            a: '开发者通过自己的Pro页面销售Pro，并用许可证密钥激活；不提供修改版。其他网站上的“mod APK”或密钥生成器无法验证，可能带有恶意软件，请避免使用。免费的替代方案是免费的基础应用。',
          },
          {
            q: 'Off Grid AI能在Windows、Mac和Linux上运行吗？',
            a: '可以。桌面应用OGAD提供面向Apple Silicon的已签名macOS版本、Windows x64安装程序，以及适用于Ubuntu 24.04或更新版本的Linux x64安装包（AppImage和.deb）。它包含位于127.0.0.1:7878的OpenAI兼容本地API。',
          },
          {
            q: '如何在Android上安装Off Grid AI？',
            a: '开发者README将OGAM仓库最新GitHub发布版中的APK列为Android安装途径。Android可能会询问是否允许通过浏览器或文件管理器安装；请只从官方GitHub发布页下载。',
          },
          {
            q: '为什么Off Grid AI的App Store评分这么低？',
            a: 'iOS页面显示65条评分、3.6星，样本较小。它只涵盖iOS，不反映Android、桌面或GitHub用户；开发者称总下载量超过25万次，移动端仓库星标超过' + st.zh('off-grid-ai', 'bare') + '。',
          },
          {
            q: 'Off Grid AI是开源的吗？',
            a: '部分是。移动端应用OGAM采用MIT许可证。桌面端核心OGAD采用AGPL-3.0。Pro功能位于单独的私有包中，不是开源的。两个仓库都属于GitHub组织off-grid-ai。',
          },
          {
            q: '为什么桌面版和移动版的版本号不同？',
            a: '它们是独立的代码库，发布节奏各自独立。本次更新时，移动端最新稳定版是0.0.129，桌面端最新版本是0.0.62。版本号不同属于正常现象，并非错误。',
          },
          {
            q: 'Off Grid AI有哪些最佳替代品？',
            a: 'Private LLM（仅限Apple，一次性购买）、PocketPal AI（免费、开源、仅限移动端）、Enclave AI和Loci是最接近的对比对象；详见上表和各工具的评测。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**Off Grid AI是最广泛的免费本地AI选择之一，但有两点需要坦率说明：App Store评分样本少，以及许可证情况是混合的，而非完全开源。** 基础应用免费、无需账号，覆盖五个平台；移动端代码为MIT，桌面端核心为AGPL-3.0，Pro为闭源，价格为$119买断或$7.99/月。经核实的GitHub社区和开发者自报的25万次以上下载，与65条评分、3.6星并存。想要最广泛免费选择的读者可以自行安装并判断；更看重评价历史或在Apple设备上一次性购买的读者，可以对比[Private LLM](/zh/power-local-llm/private-llm-review)。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        content: [
          '[Off Grid AI官网](https://getoffgridai.co) — 下载量、社区规模，以及与offgridai.us无关的声明。',
          '[Off Grid AI Pro页面](https://getoffgridai.co/pro/) — Pro价格、限时优惠和5台设备密钥。',
          '[App Store上的Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — iOS版本、评分、评分数量和系统要求。',
          '[OGAM仓库](https://github.com/off-grid-ai/OGAM) — 移动端README、MIT许可证、星标数、发布版本和速度数据（开发者自报）。',
          '[OGAD仓库](https://github.com/off-grid-ai/OGAD) — 桌面端README、AGPL-3.0许可证、平台、本地API和发布版本。',
          '[off-grid-ai GitHub组织](https://github.com/off-grid-ai) — 仓库列表。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        content: [
          '[完整的本地LLM软件目录](/zh/directory) — 涵盖所有平台的更广泛本地LLM工具目录。',
          '[Private LLM评测](/zh/power-local-llm/private-llm-review) — 一款付费闭源的Apple专属替代品。',
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 一款免费开源的仅限移动端替代品。',
          '[Enclave AI评测](/zh/power-local-llm/enclave-ai-review) — 另一款面向 Apple 设备的免费本地AI应用，可用于对比模型库。',
          '[Loci AI评测](/zh/power-local-llm/loci-ai-review-offline-local-ai) — 一款精选、低摩擦的跨平台替代品。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-ar.webp',
    title: 'مراجعة Off Grid AI: ذكاء اصطناعي محلي لأنظمة iOS وAndroid وmacOS وWindows وLinux',
    seoTitle: 'مراجعة Off Grid AI: السعر والأمان و5 منصات',
    intro:
      'تطبيق Off Grid AI من [Wednesday Solutions, Inc.](https://getoffgridai.co) تطبيق مجاني يشغّل نماذج ذكاء اصطناعي مفتوحة الأوزان على جهازك مباشرة ودون حساب، على خمس منصات: iOS وAndroid وmacOS وWindows وLinux. وبحسب موقع المطوّر نفسه، تجاوزت التنزيلات [250,000 تنزيل](https://getoffgridai.co)، ويضم مستودع نسخة الجوال [OGAM على GitHub](https://github.com/off-grid-ai/OGAM) أكثر من ' + st.ar('off-grid-ai', 'bare') + ' نجمة بترخيص MIT. أما تطبيق سطح المكتب [OGAD](https://github.com/off-grid-ai/OGAD) فهو مشروع «نواة مفتوحة» بترخيص AGPL-3.0، والمستوى الاختياري Pro (119 دولارًا مرة واحدة أو 7.99 دولارات شهريًا) مغلق المصدر. وتعرض [صفحة App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) تقييم 3.6 نجمة من 65 تقييمًا، وهي عيّنة صغيرة. تقارن هذه المراجعة المصدرية أرقام المطوّر مع GitHub وApp Store، وتجيب عن أكثر الأسئلة بحثًا: كم يكلّف Pro، وهل التطبيق آمن، وماذا تفعل نسخة سطح المكتب.',
    metaDescription:
      'مراجعة Off Grid AI 2026: ذكاء اصطناعي محلي مجاني لكل المنصات. سعر Pro: 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا. تحققنا من التراخيص والأمان.',
    twitterDescription:
      'مراجعة Off Grid AI 2026: ذكاء اصطناعي محلي مجاني لـ iOS وAndroid وmacOS وWindows وLinux. بحسب المطوّر يكلّف Pro مبلغ 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا. راجعنا التراخيص (MIT للجوال وAGPL-3.0 لسطح المكتب) والأمان وميزات سطح المكتب والبدائل عبر GitHub وApp Store.',
    audience:
      'قراء يقارنون تطبيقات الذكاء الاصطناعي المحلي المجانية ومفتوحة المصدر وعابرة المنصات ببدائل مدفوعة أو مخصصة للجوال فقط، وتشمل المراجعة الأسعار والتراخيص والأمان وتطبيق سطح المكتب والنماذج المدعومة وتقييم App Store والخصوصية.',
    readTime: '10 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Off Grid AI',
    targetKeywords: [
      'مراجعة off grid ai',
      'off grid ai android',
      'off grid ai سطح المكتب',
      'سعر off grid ai pro',
      'هل off grid ai آمن',
      'off grid ai windows',
      'off grid ai github',
      'بدائل off grid ai',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'هاتف Android', 'Mac بمعالج Apple Silicon', 'حاسوب Windows (x64)', 'حاسوب Linux (x64، Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI تطبيق مجاني يشغّل نماذج لغة ورؤية وصور وكلام مفتوحة الأوزان على جهازك مباشرة — iOS وAndroid وmacOS وWindows وLinux — ودون حساب.** يعود التطبيق إلى [Wednesday Solutions, Inc.](https://getoffgridai.co) ويعلن عن [250,000 تنزيل](https://getoffgridai.co). مستودع نسخة الجوال [OGAM](https://github.com/off-grid-ai/OGAM) بترخيص MIT وفيه أكثر من ' + st.ar('off-grid-ai', 'bare') + ' نجمة على GitHub؛ أما تطبيق سطح المكتب [OGAD](https://github.com/off-grid-ai/OGAD) فبترخيص AGPL-3.0. ويكلّف المستوى الاختياري Pro مبلغ 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا بحسب [صفحة Pro](https://getoffgridai.co/pro/) لدى المطوّر، وميزات Pro ليست مفتوحة المصدر. وتعرض [صفحة App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) تقييم 3.6 نجمة من 65 تقييمًا فقط، وهي إشارة ضعيفة. هذه مراجعة مصدرية لادعاءات المطوّر وGitHub وصفحات المتاجر، وليست اختبار أداء عمليًا.',
    quickAnswerTop: {
      ar: {
        question: 'هل Off Grid AI مجاني، وهل تثبيته آمن؟',
        answer:
          'التطبيق الأساسي مجاني على المنصات الخمس ولا يتطلب حسابًا. يمكن التحقق من الأمان بدل الاكتفاء بالثقة: فتطبيق الجوال ونواة سطح المكتب ينشران الشيفرة المصدرية على GitHub، ويقول المطوّر إن الإحصاءات وتقارير الأعطال معطّلة ما لم تفعّلها. ثبّته فقط من App Store أو إصدارات GitHub أو موقع المطوّر. Pro عملية شراء منفصلة بمفتاح ترخيص؛ ولا يقدّم المطوّر نسخ Pro معدّلة أو مكسورة، ولا يمكن التحقق من أي «mod APK» غير رسمي.',
        bullets: [
          'تطبيق أساسي مجاني: بلا حساب وبلا اشتراك — راجع [موقع](https://getoffgridai.co) المطوّر.',
          'خمس منصات: iOS 17+ وAndroid (ملف APK من [إصدارات GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)) وmacOS (Apple Silicon) وWindows (x64) وLinux (x64، Ubuntu 24.04+).',
          'التراخيص: نسخة الجوال [OGAM](https://github.com/off-grid-ai/OGAM) بترخيص MIT؛ ونسخة سطح المكتب [OGAD](https://github.com/off-grid-ai/OGAD) بترخيص AGPL-3.0؛ وPro مغلق المصدر.',
          'Pro: 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا، مفتاح واحد لما يصل إلى 5 أجهزة، بحسب [صفحة Pro](https://getoffgridai.co/pro/) لدى المطوّر. وكان سعر مدى الحياة أقل ولفترة محدودة معروضًا هناك عند تحديث هذه الصفحة.',
          'تقييم App Store محدود: 3.6 نجمة من 65 تقييمًا في [صفحة iOS](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882).',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Off Grid AI', anchor: 'what-is-off-grid-ai' },
      { label: 'الحصول عليه: تنزيل لكل منصة', anchor: 'get-it' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'الأسعار: نواة مجانية مقابل Off Grid AI Pro', anchor: 'pricing' },
      { label: 'النماذج المدعومة والسرعة', anchor: 'supported-models' },
      { label: 'تطبيق سطح المكتب: macOS وWindows وLinux', anchor: 'desktop-app' },
      { label: 'التنزيلات ونجوم GitHub وتقييم App Store', anchor: 'traction-and-ratings' },
      { label: 'الخصوصية والأمان', anchor: 'privacy' },
      { label: 'المقايضات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'Off Grid AI مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم Off Grid AI', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم Off Grid AI', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'الخلاصة السريعة',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Off Grid AI تطبيق مجاني ودون حساب من Wednesday Solutions, Inc. يشغّل نماذج لغة ورؤية وصور وكلام مفتوحة الأوزان على iOS وAndroid وmacOS وWindows وLinux، بتطبيق جوال بترخيص MIT ونواة سطح مكتب بترخيص AGPL-3.0 ومستوى Pro اختياري مغلق المصدر.',
          },
          {
            type: 'plain-terms',
            text: 'فكّر فيه كبديل مجاني لروبوت دردشة بالاشتراك: تثبّته على هاتفك أو حاسوبك وتنزّل نموذجًا مرة واحدة، ثم تعمل الدردشة وتوليد الصور والإدخال الصوتي على عتادك دون اتصال بالإنترنت.',
          },
        ],
        items: [
          'نواة مجانية: لا حساب ولا اشتراك للدردشة والرؤية وتوليد الصور والإدخال الصوتي على الجهاز.',
          'خمس منصات: iOS وAndroid وmacOS وWindows وLinux. آخر الإصدارات المستقرة عند هذا التحديث: الجوال 0.0.129 (صدر في 2026-12-02) وسطح المكتب 0.0.62 (صدر في 2026-12-02).',
          'التراخيص: نسخة الجوال [OGAM](https://github.com/off-grid-ai/OGAM) بترخيص MIT، ونسخة سطح المكتب [OGAD](https://github.com/off-grid-ai/OGAD) بترخيص AGPL-3.0، وPro حزمة منفصلة مغلقة المصدر.',
          'يكلّف Pro مبلغ 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا، مفتاح واحد لما يصل إلى 5 أجهزة، بحسب [صفحة Pro](https://getoffgridai.co/pro/) لدى المطوّر؛ وكان سعر مدى الحياة أقل ولفترة محدودة معروضًا عند تحديث هذه الصفحة، ويقول المطوّر إنه قد ينتهي في أي وقت.',
          'الانتشار: أكثر من 250,000 تنزيل (بحسب المطوّر) وأكثر من ' + st.ar('off-grid-ai', 'bare') + ' نجمة على GitHub لمستودع الجوال (جرى التحقق منها على GitHub)؛ وتعرض صفحة App Store تقييم 3.6 نجمة من 65 تقييمًا.',
          'الخصوصية: يعمل الاستدلال على جهازك؛ وبحسب المطوّر تكون الإحصاءات المجهولة وتقارير الأعطال معطّلة ما لم تفعّلها. أما الميزات التي تتصل بالخارج عمدًا، مثل البحث في الويب أو خادم نماذج بعيد، فترسل استعلامك إلى تلك الخدمة.',
          'السرعة (بحسب المطوّر ولم يقِسها PromptQuorum): من 15 إلى 30 رمزًا/ثانية على معالجات الهواتف الرائدة ومن 20 إلى 40 رمزًا/ثانية على معالجات رسوميات Snapdragon 8 Gen 2+.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'ما هو Off Grid AI',
        content: [
          '**Off Grid AI تطبيق ينزّل نماذج ذكاء اصطناعي مفتوحة الأوزان ويشغّلها على هاتفك أو جهازك اللوحي أو Mac أو حاسوب Windows أو حاسوب Linux.** وبعد تنزيل النموذج يمكن أن تعمل الدردشة والرؤية وتوليد الصور وتفريغ الصوت دون اتصال بالإنترنت.',
          'يطوّره [Wednesday Solutions, Inc.](https://getoffgridai.co). وينقسم المشروع على عدة مستودعات ضمن [منظمة off-grid-ai على GitHub](https://github.com/off-grid-ai): [OGAM](https://github.com/off-grid-ai/OGAM) لنظامي iOS وAndroid (MIT)، و[OGAD](https://github.com/off-grid-ai/OGAD) لأنظمة macOS وWindows وLinux (نواة مفتوحة بترخيص AGPL-3.0)، إضافة إلى مستودعات أصغر لحوكمة المؤسسات (OGAC) ومشاركة الملفات محليًا (OGAS).',
          'لا تخلطه بمنتجات أخرى تحمل اسم «Off Grid» أو «OffGrid AI». يذكر موقع المطوّر أنه غير تابع لـ offgridai.us، وهي ورقة بيضاء عن تشغيل مراكز بيانات الذكاء الاصطناعي بالطاقة الشمسية المنفصلة عن الشبكة. وعنوان صفحة iOS هو [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)، ونطاق المشروع هو [getoffgridai.co](https://getoffgridai.co).',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: 'الحصول عليه: تنزيل لكل منصة',
        itemHeadings: true,
        content: [
          '**لدى Off Grid AI تنزيل موثّق مستقل لكل منصة، ولا يوجد مثبّت «رسمي» واحد.**',
        ],
        columns: ['المنصة', 'أين تحصل عليه', 'ملاحظات'],
        rows: [
          { 'المنصة': '**iOS**', 'أين تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', 'ملاحظات': 'يتطلب iOS 17.0+. تنزيل مجاني، الإصدار 0.0.129، وشراء Pro داخل التطبيق.' },
          { 'المنصة': '**Android**', 'أين تحصل عليه': '[ملف APK في إصدارات GitHub](https://github.com/off-grid-ai/OGAM/releases/latest)', 'ملاحظات': 'يذكر ملف README لدى المطوّر ملف APK من أحدث إصدار على GitHub كطريقة تثبيت على Android.' },
          { 'المنصة': '**macOS**', 'أين تحصل عليه': '[تنزيل DMG](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', 'ملاحظات': 'Apple Silicon، وبحسب المطوّر موقّع وموثّق. إصدار سطح المكتب 0.0.62.' },
          { 'المنصة': '**Windows**', 'أين تحصل عليه': '[مثبّت .exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', 'ملاحظات': 'مثبّت Windows x64، وقناة الإصدارات نفسها مثل macOS.' },
          { 'المنصة': '**Linux**', 'أين تحصل عليه': '[تنزيل AppImage](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', 'ملاحظات': 'x64، وUbuntu 24.04 أو أحدث؛ وتتوفر أيضًا حزمة .deb. التطبيق الأساسي فقط: لا يتضمن Linux ميزة Pro.' },
        ],
        note: 'هذه المراجعة مكمّلة لقيد Off Grid AI في [دليل برمجيات LLM المحلية](/ar/directory). الروابط أعلاه مأخوذة من ملف README وصفحات الإصدارات لدى المطوّر؛ وتتغير أرقام الإصدارات والمتطلبات والأسعار بين الإصدارات، فتأكد منها على [getoffgridai.co](https://getoffgridai.co) قبل التثبيت.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**يستغرق إعداد Off Grid AI خمس خطوات ولا يتطلب إنشاء حساب على أي منصة.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق لمنصتك',
            whyItMatters: 'استخدم App Store أو ملف APK لنظام Android أو تنزيلات macOS وWindows وLinux أعلاه. تثبيت التطبيق نفسه مجاني على كل منصة.',
          },
          {
            title: 'اختر نموذجًا يناسب جهازك',
            whyItMatters: 'يشغّل Off Grid AI نماذج بصيغة GGUF مثل Llama وQwen3 وGemma وPhi-4. تتعامل الهواتف والأجهزة اللوحية مع نماذج مكمّمة أصغر؛ أما Mac أو حاسوب Windows أو Linux ذو ذاكرة أكبر فيشغّل نماذج أكبر. وتضع التطبيقات شارة على النماذج التي تستطيع استخدام GPU أو NPU.',
          },
          {
            title: 'نزّل النموذج مرة واحدة',
            whyItMatters: 'تتراوح أحجام ملفات النماذج من نحو 1 GB إلى عشرات الجيجابايتات بحسب الحجم والتكميم. تحتاج هذه الخطوة إلى اتصال بالإنترنت، أما الخطوات التالية فلا.',
          },
          {
            title: 'دردش أو ولّد الصور أو أملِ صوتيًا دون اتصال',
            whyItMatters: 'بعد تنزيل النموذج، فعّل وضع الطيران لتتحقق بنفسك من العمل دون اتصال. تعمل الدردشة النصية وتوليد الصور والتعرف على الكلام المعتمد على Whisper دون شبكة.',
          },
          {
            title: 'اختياري: اربط أدوات أخرى أو رقِّ إلى Pro',
            whyItMatters: 'تستطيع التطبيقات المجانية الاتصال بخوادم أخرى متوافقة مع OpenAI على شبكتك، ويتضمن تطبيق سطح المكتب موصّلات MCP. وPro عملية شراء منفصلة واختيارية. ويدير المطوّر مجتمعًا على Slack وsubreddit باسم [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/) للدعم.',
          },
        ],
        note: 'تتغير قوائم النماذج وأحجام التنزيل وأدنى إصدارات النظام بين الإصدارات. تأكد من التفاصيل الحالية في التطبيق أو على [getoffgridai.co](https://getoffgridai.co) قبل إجراء تنزيل كبير على باقة بيانات محدودة.',
      },
      pricing: {
        id: 'pricing',
        title: 'الأسعار: نواة مجانية مقابل Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**التطبيق الأساسي في Off Grid AI مجاني على كل منصة، دون حساب ودون اشتراك.** وPro مستوى مدفوع اختياري؛ والأرقام أدناه من [صفحة Pro](https://getoffgridai.co/pro/) لدى المطوّر ومن [README الخاص بـ OGAM](https://github.com/off-grid-ai/OGAM)، وهي بالدولار الأمريكي.',
        ],
        columns: ['المستوى', 'السعر', 'ما يشمله'],
        rows: [
          { 'المستوى': '**التطبيق الأساسي**', 'السعر': 'مجاني', 'ما يشمله': 'الدردشة والرؤية وتوليد الصور والإدخال الصوتي على الجهاز؛ بلا حساب وبلا اشتراك.' },
          { 'المستوى': '**Pro مدى الحياة**', 'السعر': '119 دولارًا مرة واحدة', 'ما يشمله': 'مفتاح واحد لما يصل إلى 5 أجهزة. ويقول المطوّر إن السعر يرتفع مع بيع المقاعد نحو 149 دولارًا.' },
          { 'المستوى': '**Pro شهريًا**', 'السعر': '7.99 دولارات شهريًا', 'ما يشمله': 'ميزات Pro نفسها؛ ويقول المطوّر إن السعر الشهري سيرتفع إلى 9.99 دولارات.' },
          { 'المستوى': '**عرض مدى الحياة لفترة محدودة**', 'السعر': '34.99 دولارًا مرة واحدة', 'ما يشمله': 'كان معروضًا في صفحة Pro عند تحديث هذه الصفحة؛ ويقول المطوّر إنه قد ينتهي في أي وقت.' },
        ],
        note: 'بحسب المطوّر، يضيف Pro ذاكرة لعملك وإجراءات توافق عليها قبل إرسال أي شيء ومزامنة بين أجهزتك؛ وPro حزمة منفصلة مغلقة المصدر. تتغير الأسعار والعروض، فتأكد منها على [صفحة Pro](https://getoffgridai.co/pro/) قبل الشراء. ولا يحقق PromptQuorum أي دخل من مبيعات Pro.',
      },
      supportedModels: {
        id: 'supported-models',
        title: 'النماذج المدعومة والسرعة',
        content: [
          '**يشغّل Off Grid AI أي نموذج لغة بصيغة GGUF، إضافة إلى نماذج مخصصة للصور والرؤية والكلام، بدل حصرك في قائمة منتقاة واحدة.**',
          'النص والدردشة: Qwen3 وLlama وGemma 3 وGemma 4 وPhi-4 وأي ملف GGUF تجلبه بنفسك. الرؤية: نماذج مثل SmolVLM وQwen3-VL. الصور: نماذج عائلة Stable Diffusion على الجوال (تسريع بوحدة NPU على Snapdragon وCore ML على iOS)، وSDXL-Lightning وSDXL وSD 1.5/2.1 وZ-Image-Turbo في نواة سطح المكتب. الكلام: Whisper وNVIDIA Parakeet لتحويل الكلام إلى نص، وKokoro لتحويل النص إلى كلام. وتعتمد النماذج التي تناسبك على إصدار التطبيق وذاكرة الجهاز؛ والنماذج الأكبر تحتاج عادة إلى حاسوب لا إلى هاتف.',
          'السرعة بحسب المطوّر في README الخاص بـ OGAM ولم يقِسها PromptQuorum: من 15 إلى 30 رمزًا/ثانية على معالجات الهواتف الرائدة، ومن 20 إلى 40 رمزًا/ثانية على معالجات Adreno الرسومية في Snapdragon 8 Gen 2 أو أحدث، وتوليد صورة في 5 إلى 10 ثوانٍ على NPU من Snapdragon، ونحو 7 ثوانٍ لإجابة رؤية. اختبر المطوّر على Snapdragon 8 Gen 2/3 وApple A17 Pro، ويصف مسار Hexagon NPU بأنه تجريبي.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: 'تطبيق سطح المكتب: macOS وWindows وLinux',
        content: [
          '**تطبيق سطح المكتب OGAD بيئة تشغيل محلية أولًا، فيها استوديو مدمج وواجهة API محلية متوافقة مع OpenAI.** يشغّل النماذج عبر إصدارات مضمّنة من llama.cpp وstable-diffusion.cpp وwhisper.cpp.',
          'الميزات الأساسية المجانية بحسب [README الخاص بـ OGAD](https://github.com/off-grid-ai/OGAD): دردشة بالنص والرؤية ووضع الاستدلال؛ وتوليد الصور؛ والإدخال والإخراج الصوتي؛ والمخرجات (HTML وReact وSVG وMermaid داخل بيئة معزولة)؛ ومشاريع بإجابات مستندة إلى المستندات؛ وموصّلات MCP؛ وفهرس نماذج مع بحث في Hugging Face.',
          'تستمع واجهة API المحلية على 127.0.0.1:7878 وتتحدث بواجهة OpenAI للدردشة والصور وتحويل الكلام إلى نص وتحويل النص إلى كلام والتضمينات، فتستطيع تطبيقات أخرى على الجهاز نفسه استخدام نماذجك. ويضيف Pro طبقة اختيارية تسجّل شاشتك واجتماعاتك والحافظة وتتذكرها؛ وبحسب المطوّر تبقى هذه البيانات على الجهاز. ولا يتضمن Linux حزمة Pro.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: 'التنزيلات ونجوم GitHub وتقييم App Store',
        itemHeadings: true,
        content: [
          '**يبدو Off Grid AI مختلفًا بحسب المصدر الذي تقرأه، لذلك تعرض هذه المراجعة كل مصدر مع وسمه.**',
          'بحسب المطوّر: يذكر [getoffgridai.co](https://getoffgridai.co) أكثر من 250,000 تنزيل ومجتمعًا يضم أكثر من 600 عضو. وتم التحقق منه على GitHub: لدى [مستودع OGAM](https://github.com/off-grid-ai/OGAM) أكثر من ' + st.ar('off-grid-ai', 'bare') + ' نجمة، أما [مستودع OGAD](https://github.com/off-grid-ai/OGAD) فمستقل وله عدد نجوم أصغر بكثير.',
          'تعرض [صفحة App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) تقييم 3.6 نجمة من 65 تقييمًا في الإصدار 0.0.129. هذه عيّنة صغيرة لا تكفي وحدها للحكم على الجودة؛ وهي تخص iOS فقط ولا تعكس مستخدمي Android أو سطح المكتب أو GitHub. والقراءة المنصفة: مجتمع مفتوح المصدر كبير يمكن التحقق منه، إلى جانب سجل تقييمات محدود على iOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والأمان',
        content: [
          '**التصميم المعلن لـ Off Grid AI هو الاستدلال على الجهاز دون حساب.** وبحسب المطوّر تبقى المحادثات والملفات على جهازك، وتكون الإحصاءات المجهولة وتقارير الأعطال معطّلة ما لم تفعّلها ولا تتضمن أبدًا المطالبات أو الردود أو الملفات (انظر [ملاحظة التحليلات](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) لدى المطوّر). ولأن تطبيق الجوال ونواة سطح المكتب مفتوحا المصدر، يمكن التحقق من هذه العبارات في الشيفرة. أما Pro فمغلق المصدر، ولا يمكن التحقق من سلوكه بالطريقة نفسها.',
          'الميزات التي تتصل بالخارج تفعل ذلك عمدًا. فأداة البحث في الويب المدمجة، وإعداد SearXNG أو Brave Search أو Tavily، وأي خادم بعيد متوافق مع OpenAI تربطه، ترسل استعلامك إلى تلك الخدمة. وموصّلات Pro مثل البريد أو التقويم تعمل عبر تلك الحسابات، ويذكر المطوّر أنه لا يُرسل شيء دون موافقتك. ويجري ترخيص Pro عبر خدمة تراخيص تابعة لطرف ثالث.',
          'الأمان عمليًا: ثبّت فقط من App Store أو [إصدارات GitHub](https://github.com/off-grid-ai/OGAM/releases/latest) أو [getoffgridai.co](https://getoffgridai.co). يُفعَّل Pro بمفتاح ترخيص ولا يقدّم المطوّر نسخًا معدّلة أو مكسورة، لذلك لا يمكن التحقق من «mod APK» على موقع طرف ثالث ويجب تجنبه. هذه مراجعة مصدرية وليست تدقيقًا أمنيًا.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: 'المقايضات: المزايا مقابل القيود',
        itemHeadings: true,
        content: [
          '**قوة Off Grid AI أنه مجاني ونواته مفتوحة وعابر للمنصات في آن واحد؛ وضعفه سجل تقييمات محدود في App Store وصورة تراخيص مختلطة.**',
        ],
        columns: ['ميزة', 'قيد / ملاحظة'],
        rows: [
          { 'ميزة': 'تطبيق أساسي مجاني، بلا حساب وبلا اشتراك.', 'قيد / ملاحظة': 'يلزم Pro (119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا) للذاكرة والمزامنة والإجراءات الموافَق عليها.' },
          { 'ميزة': 'iOS وAndroid وmacOS وWindows وLinux.', 'قيد / ملاحظة': 'الجوال (0.0.129) وسطح المكتب (0.0.62) قاعدتا شيفرة منفصلتان بأرقام إصدار مستقلة.' },
          { 'ميزة': 'الجوال بترخيص MIT، ونواة سطح المكتب بترخيص AGPL-3.0؛ والشيفرة قابلة للفحص.', 'قيد / ملاحظة': 'Pro مغلق المصدر، وترخيص AGPL-3.0 يفرض التزامات إذا أعدت التوزيع.' },
          { 'ميزة': 'الدردشة والرؤية والصور والصوت وAPI محلية في تطبيق واحد.', 'قيد / ملاحظة': 'النماذج الأكبر والأعلى جودة ما زالت تحتاج إلى حاسوب لا إلى هاتف.' },
          { 'ميزة': 'أكثر من 250,000 تنزيل ومجتمع GitHub يمكن التحقق منه.', 'قيد / ملاحظة': 'تقييم App Store محدود: 3.6 نجمة من 65 تقييمًا.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI مقابل البدائل',
        content: [
          '**أقرب مقارنات Off Grid AI هي تطبيقات الذكاء الاصطناعي المحلي الأخرى للجوال وعابرة المنصات، لا تطبيقات روبوتات الدردشة السحابية.** تلخص الصفوف أدناه مراجعة كل أداة.',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '**[Off Grid AI](/ar/power-local-llm/off-grid-ai-review)**', 'المنصات': 'iOS/Android/macOS/Windows/Linux', 'السعر': 'مجاني (Pro اختياري)', 'الفرق الرئيسي': 'نواة مفتوحة، خمس منصات، وAPI محلية على سطح المكتب.' },
          { 'التطبيق': '**[Private LLM](/ar/power-local-llm/private-llm-review)**', 'المنصات': 'iPhone/iPad/Mac', 'السعر': '4.99 دولارات مرة واحدة', 'الفرق الرئيسي': 'مغلق المصدر، لأجهزة Apple فقط، وفهرس نماذج منتقى.' },
          { 'التطبيق': '**[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)**', 'المنصات': 'iOS/Android', 'السعر': 'مجاني', 'الفرق الرئيسي': 'مفتوح المصدر (MIT)، للجوال فقط، بلا تطبيق لسطح المكتب.' },
          { 'التطبيق': '**[Enclave AI](/ar/power-local-llm/enclave-ai-review)**', 'المنصات': 'iPhone/iPad/Mac', 'السعر': 'مجاني (مع مشتريات داخل التطبيق)', 'الفرق الرئيسي': 'تطبيق دردشة محلي لأجهزة Apple فقط؛ قارن مكتبات النماذج مباشرة.' },
          { 'التطبيق': '**[Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai)**', 'المنصات': 'iPhone/iPad/Android/Mac/Windows', 'السعر': 'مجاني', 'الفرق الرئيسي': 'قائمة نماذج منتقاة وإعداد سهل.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم Off Grid AI',
        content: [
          'القراء الذين يريدون تطبيق ذكاء اصطناعي محلي مجانيًا ودون حساب يعمل بالطريقة نفسها على الهاتف وMac وحاسوب Windows وحاسوب Linux.',
          'القراء الذين يهمهم فحص الشيفرة المصدرية وراء ادعاء الخصوصية على الجهاز بدل الاكتفاء بنصوص التسويق.',
          'القراء الذين يريدون الدردشة وتوليد الصور والصوت وAPI محلية متوافقة مع OpenAI في تطبيق سطح مكتب واحد.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم Off Grid AI',
        content: [
          'القراء الذين يريدون سجل تقييمات كبيرًا وراسخًا في App Store قبل التثبيت: لدى صفحة iOS 65 تقييمًا.',
          'القراء الذين يحتاجون إلى حزمة مفتوحة المصدر بالكامل: Pro مغلق المصدر، ونواة سطح المكتب بترخيص AGPL-3.0 لا MIT.',
          'القراء الذين يريدون تشغيل نماذج بحجم الحدود القصوى؛ فهذه ما زالت تحتاج إلى ذكاء اصطناعي سحابي أو محطة عمل قوية. ويناسب [Private LLM](/ar/power-local-llm/private-llm-review) من يفضّل الشراء لمرة واحدة على أجهزة Apple.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Off Grid AI مجاني؟',
            a: 'التطبيق الأساسي مجاني على iOS وAndroid وmacOS وWindows وLinux، دون حساب ودون اشتراك للدردشة والرؤية وتوليد الصور والإدخال الصوتي على الجهاز. ويكلّف المستوى الاختياري Pro مبلغ 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا بحسب صفحة Pro لدى المطوّر.',
          },
          {
            q: 'كم يكلّف Off Grid AI Pro وهل أحتاج إليه؟',
            a: 'بحسب صفحة Pro لدى المطوّر، يكلّف Pro مبلغ 119 دولارًا مرة واحدة أو 7.99 دولارات شهريًا، بمفتاح واحد لما يصل إلى 5 أجهزة؛ وكان سعر مدى الحياة أقل ولفترة محدودة معروضًا عند تحديث هذه الصفحة. لا تحتاج إلى Pro للدردشة والرؤية والصور والصوت الأساسية. ويضيف Pro الذاكرة والإجراءات الموافَق عليها والمزامنة بين أجهزتك.',
          },
          {
            q: 'هل Off Grid AI آمن؟',
            a: 'ينشر تطبيق الجوال (MIT) ونواة سطح المكتب (AGPL-3.0) شيفرتهما المصدرية على GitHub، ويقول المطوّر إن الإحصاءات معطّلة ما لم تفعّلها. هذه المراجعة مصدرية وليست تدقيقًا أمنيًا. ثبّت فقط من App Store أو إصدارات GitHub أو getoffgridai.co. وPro مغلق المصدر.',
          },
          {
            q: 'هل توجد نسخة mod APK من Off Grid AI Pro أو مفتاح ترخيص مجاني؟',
            a: 'يبيع المطوّر Pro عبر صفحة Pro الخاصة به ويفعّله بمفتاح ترخيص، ولا يقدّم نسخًا معدّلة. لا يمكن التحقق من «mod APK» أو مولّد مفاتيح من موقع آخر وقد يحمل برمجيات خبيثة، فتجنبه. والبديل المجاني هو التطبيق الأساسي المجاني.',
          },
          {
            q: 'هل يعمل Off Grid AI على Windows وMac وLinux؟',
            a: 'نعم. يوفّر تطبيق سطح المكتب OGAD إصدارًا موقّعًا لنظام macOS على Apple Silicon، ومثبّتًا لنظام Windows x64، وحزم Linux x64 (AppImage و.deb) لنظام Ubuntu 24.04 أو أحدث. ويتضمن API محلية متوافقة مع OpenAI على 127.0.0.1:7878.',
          },
          {
            q: 'كيف أثبّت Off Grid AI على Android؟',
            a: 'يذكر README لدى المطوّر ملف APK من أحدث إصدار على GitHub لمستودع OGAM كطريقة تثبيت على Android. قد يسألك Android هل تسمح بالتثبيت من المتصفح أو مدير الملفات؛ نزّله فقط من صفحة إصدارات GitHub الرسمية.',
          },
          {
            q: 'لماذا تقييم Off Grid AI في App Store منخفض؟',
            a: 'تعرض صفحة iOS تقييم 3.6 نجمة من 65 تقييمًا، وهي عيّنة صغيرة. وهي تخص iOS فقط ولا تعكس مستخدمي Android وسطح المكتب وGitHub، حيث يعلن المطوّر أكثر من 250,000 تنزيل إجمالًا ولدى مستودع الجوال أكثر من ' + st.ar('off-grid-ai', 'bare') + ' نجمة.',
          },
          {
            q: 'هل Off Grid AI مفتوح المصدر؟',
            a: 'جزئيًا. تطبيق الجوال OGAM بترخيص MIT. ونواة سطح المكتب OGAD بترخيص AGPL-3.0. أما ميزات Pro فتقع في حزمة خاصة منفصلة وليست مفتوحة المصدر. ويتبع المستودعان منظمة off-grid-ai على GitHub.',
          },
          {
            q: 'لماذا تختلف أرقام إصدار سطح المكتب والجوال؟',
            a: 'هما قاعدتا شيفرة منفصلتان بإصدارات مستقلة. عند هذا التحديث، أحدث إصدار مستقر للجوال هو 0.0.129 وأحدث إصدار لسطح المكتب هو 0.0.62. اختلاف الأرقام أمر متوقع وليس خطأ.',
          },
          {
            q: 'ما أفضل بدائل Off Grid AI؟',
            a: 'Private LLM (لأجهزة Apple فقط، شراء لمرة واحدة) وPocketPal AI (مجاني ومفتوح المصدر وللجوال فقط) وEnclave AI وLoci هي أقرب المقارنات؛ راجع الجدول أعلاه ومراجعة كل أداة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**Off Grid AI من أوسع الخيارات المجانية للذكاء الاصطناعي المحلي، مع تحفظين صريحين: تقييم محدود في App Store وصورة تراخيص مختلطة لا مفتوحة بالكامل.** التطبيق الأساسي مجاني ودون حساب ومتاح على خمس منصات؛ وشيفرة الجوال بترخيص MIT ونواة سطح المكتب بترخيص AGPL-3.0، وPro مغلق المصدر بسعر 119 دولارًا مدى الحياة أو 7.99 دولارات شهريًا. ويقف مجتمع GitHub الذي جرى التحقق منه وأكثر من 250,000 تنزيل بحسب المطوّر إلى جانب 3.6 نجمة من 65 تقييمًا. من يريد أوسع خيار مجاني فليثبّته وليحكم بنفسه؛ ومن يفضّل سجل تقييمات طويلًا أو شراءً لمرة واحدة على أجهزة Apple فليقارن مع [Private LLM](/ar/power-local-llm/private-llm-review).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        content: [
          '[الموقع الرسمي لـ Off Grid AI](https://getoffgridai.co) — عدد التنزيلات وحجم المجتمع والإشارة إلى عدم التبعية لـ offgridai.us.',
          '[صفحة Pro لدى Off Grid AI](https://getoffgridai.co/pro/) — أسعار Pro والعرض المحدود ومفتاح الأجهزة الخمسة.',
          '[Off Grid AI: Local AI & Images App في App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — إصدار iOS والتقييم وعدد التقييمات والمتطلبات.',
          '[مستودع OGAM](https://github.com/off-grid-ai/OGAM) — README الجوال وترخيص MIT وعدد النجوم والإصدارات وأرقام السرعة (بحسب المطوّر).',
          '[مستودع OGAD](https://github.com/off-grid-ai/OGAD) — README سطح المكتب وترخيص AGPL-3.0 والمنصات وواجهة API المحلية والإصدارات.',
          '[منظمة off-grid-ai على GitHub](https://github.com/off-grid-ai) — قائمة المستودعات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        content: [
          '[الدليل الشامل لبرمجيات النماذج اللغوية المحلية](/ar/directory) — دليل أوسع لأدوات النماذج اللغوية المحلية عبر جميع المنصات.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — بديل مدفوع ومغلق المصدر خاص بـ Apple فقط.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — بديل مجاني ومفتوح المصدر للجوال فقط.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — تطبيق آخر مجاني للذكاء الاصطناعي المحلي على أجهزة Apple لمقارنة مكتبات النماذج.',
          '[مراجعة Loci AI](/ar/power-local-llm/loci-ai-review-offline-local-ai) — بديل عابر للمنصات منتقى وسلس الإعداد.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-04',
    next_refresh_due: '2027-06-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/off-grid-ai-review-hero-ko.webp',
    title: 'Off Grid AI 리뷰: iOS, Android, macOS, Windows, Linux용 로컬 AI',
    seoTitle: 'Off Grid AI 리뷰: 가격·안전성·5개 플랫폼',
    intro:
      '[Wednesday Solutions, Inc.](https://getoffgridai.co)가 만든 Off Grid AI는 계정 없이 오픈 웨이트 AI 모델을 내 기기에서 직접 실행하는 무료 앱으로, iOS, Android, macOS, Windows, Linux의 다섯 플랫폼을 지원합니다. 개발사 사이트에 따르면 [25만 회 이상 다운로드](https://getoffgridai.co)를 넘었고, 모바일 저장소 [GitHub의 OGAM](https://github.com/off-grid-ai/OGAM)은 MIT 라이선스로 ' + st.ko('off-grid-ai', 'bare') + ' 이상의 스타를 받았습니다. 데스크톱 앱 [OGAD](https://github.com/off-grid-ai/OGAD)는 AGPL-3.0 오픈 코어이며, 선택 사항인 Pro 등급($119 평생 또는 월 $7.99)은 비공개 소스입니다. [App Store 페이지](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)는 평점 65개에 3.6점으로, 표본이 작습니다. 이 리뷰는 개발사가 밝힌 수치를 GitHub와 App Store로 대조하고, 가장 많이 검색되는 질문, 즉 Pro 가격, 앱의 안전성, 데스크톱 버전의 기능에 답하는 출처 점검입니다.',
    metaDescription:
      'Off Grid AI 리뷰 2026: iOS·Android·Mac·Windows·Linux용 무료 로컬 AI. Pro는 $119 평생 또는 월 $7.99. 라이선스와 안전성을 점검했습니다.',
    twitterDescription:
      'Off Grid AI 리뷰 2026: iOS, Android, macOS, Windows, Linux용 무료 로컬 AI. 개발사에 따르면 Pro는 $119 평생 또는 월 $7.99입니다. 라이선스(모바일 MIT, 데스크톱 AGPL-3.0), 안전성, 데스크톱 기능, 대안을 GitHub와 App Store로 확인했습니다.',
    audience:
      '무료, 오픈소스, 크로스플랫폼 로컬 AI 앱을 유료 앱이나 모바일 전용 앱과 비교하려는 독자를 위한 글로, 가격, 라이선스, 안전성, 데스크톱 앱, 지원 모델, App Store 평점, 개인정보 보호를 다룹니다.',
    readTime: '읽는 시간 10분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Off Grid AI 리뷰',
    targetKeywords: [
      'off grid ai 리뷰',
      'off grid ai android',
      'off grid ai 데스크톱',
      'off grid ai pro 가격',
      'off grid ai 안전',
      'off grid ai windows',
      'off grid ai github',
      'off grid ai 대안',
    ],
    current_models_mentioned: ['Llama', 'Qwen3', 'Gemma 3', 'Gemma 4', 'Phi-4', 'SmolVLM', 'Stable Diffusion XL', 'Z-Image-Turbo', 'Whisper', 'Kokoro'],
    current_hardware_mentioned: ['iPhone (iOS 17+)', 'Android 스마트폰', 'Apple Silicon Mac', 'Windows PC (x64)', 'Linux PC (x64, Ubuntu 24.04+)', 'Snapdragon 8 Gen 2+'],
    leadAnswerBlock:
      '**Off Grid AI는 오픈 웨이트 언어, 비전, 이미지, 음성 모델을 내 기기에서 직접 실행하는 무료 앱이며, iOS, Android, macOS, Windows, Linux를 지원하고 계정이 필요 없습니다.** 개발사는 [Wednesday Solutions, Inc.](https://getoffgridai.co)이며 [25만 회 이상 다운로드](https://getoffgridai.co)를 밝히고 있습니다. 모바일 저장소 [OGAM](https://github.com/off-grid-ai/OGAM)은 MIT 라이선스에 GitHub 스타 ' + st.ko('off-grid-ai', 'bare') + ' 이상이고, 데스크톱 앱 [OGAD](https://github.com/off-grid-ai/OGAD)는 AGPL-3.0입니다. 선택 사항인 Pro 등급은 개발사의 [Pro 페이지](https://getoffgridai.co/pro/)에 따르면 $119 평생 또는 월 $7.99이며, Pro 기능은 오픈소스가 아닙니다. [App Store 페이지](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)는 평점 65개에 3.6점으로 약한 신호입니다. 이 글은 개발사의 주장, GitHub, 스토어 페이지를 확인한 출처 점검이며, 직접 수행한 벤치마크가 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: 'Off Grid AI는 무료이고, 설치해도 안전한가요?',
        answer:
          '기본 앱은 다섯 플랫폼 모두에서 무료이며 계정이 필요 없습니다. 안전성은 믿는 것이 아니라 확인할 수 있습니다. 모바일 앱과 데스크톱 코어 모두 GitHub에 소스 코드를 공개하고 있으며, 개발사는 통계와 크래시 리포트가 사용자가 켜지 않는 한 꺼져 있다고 밝힙니다. 설치는 App Store, GitHub 릴리스, 개발사 사이트에서만 하십시오. Pro는 라이선스 키가 필요한 별도 구매이며, 개발사는 변조되거나 크랙된 Pro 빌드를 제공하지 않으므로 비공식 "mod APK"는 검증할 수 없습니다.',
        bullets: [
          '무료 기본 앱: 계정과 구독이 필요 없음 — 개발사 [사이트](https://getoffgridai.co) 참조.',
          '다섯 플랫폼: iOS 17+, Android([GitHub 릴리스](https://github.com/off-grid-ai/OGAM/releases/latest)의 APK), macOS(Apple Silicon), Windows(x64), Linux(x64, Ubuntu 24.04+).',
          '라이선스: 모바일 [OGAM](https://github.com/off-grid-ai/OGAM)은 MIT, 데스크톱 [OGAD](https://github.com/off-grid-ai/OGAD)는 AGPL-3.0, Pro는 비공개 소스.',
          'Pro: $119 평생 또는 월 $7.99, 키 하나로 최대 5대, 개발사 [Pro 페이지](https://getoffgridai.co/pro/) 기준. 이 페이지를 업데이트할 때 기간 한정의 더 낮은 평생 가격이 표시되어 있었습니다.',
          'App Store 평점은 표본이 적습니다: [iOS 페이지](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)에서 평점 65개, 3.6점.',
        ],
        updatedDate: '2026-12-04',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Off Grid AI란 무엇인가', anchor: 'what-is-off-grid-ai' },
      { label: '다운로드: 모든 플랫폼 지원', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '가격: 무료 코어 vs. Off Grid AI Pro', anchor: 'pricing' },
      { label: '지원 모델과 속도', anchor: 'supported-models' },
      { label: '데스크톱 앱: macOS, Windows, Linux', anchor: 'desktop-app' },
      { label: '다운로드 수, GitHub 스타, App Store 평점', anchor: 'traction-and-ratings' },
      { label: '개인정보 보호와 안전성', anchor: 'privacy' },
      { label: '장단점: 이점과 한계', anchor: 'tradeoffs' },
      { label: 'Off Grid AI 대 대안 앱', anchor: 'vs-alternatives' },
      { label: 'Off Grid AI를 사용해야 할 사람', anchor: 'who-should-use' },
      { label: 'Off Grid AI를 사용하지 말아야 할 사람', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Off Grid AI는 Wednesday Solutions, Inc.의 무료 무계정 앱으로, 오픈 웨이트 언어, 비전, 이미지, 음성 모델을 iOS, Android, macOS, Windows, Linux에서 실행하며, 모바일 앱은 MIT, 데스크톱 코어는 AGPL-3.0이고 선택 사항인 Pro 등급은 비공개 소스입니다.',
          },
          {
            type: 'plain-terms',
            text: '구독형 AI 챗봇을 대신하는 무료 대안이라고 생각하시면 됩니다. 스마트폰이나 컴퓨터에 설치하고 모델을 한 번 내려받으면, 채팅, 이미지 생성, 음성 입력이 인터넷 연결 없이 내 하드웨어에서 실행됩니다.',
          },
        ],
        items: [
          '무료 코어: 기기 내 채팅, 비전, 이미지 생성, 음성 입력에 계정과 구독이 필요 없습니다.',
          '다섯 플랫폼: iOS, Android, macOS, Windows, Linux. 이번 업데이트 시점의 최신 안정 버전은 모바일 0.0.129(2026-12-02 공개), 데스크톱 0.0.62(2026-12-02 공개)입니다.',
          '라이선스: 모바일 [OGAM](https://github.com/off-grid-ai/OGAM)은 MIT, 데스크톱 [OGAD](https://github.com/off-grid-ai/OGAD)는 AGPL-3.0이며, Pro는 별도의 비공개 소스 패키지입니다.',
          'Pro는 개발사 [Pro 페이지](https://getoffgridai.co/pro/)에 따르면 $119 평생 또는 월 $7.99이고 키 하나로 최대 5대까지 쓸 수 있습니다. 이 페이지를 업데이트할 때 기간 한정의 더 낮은 평생 가격이 표시되어 있었고, 개발사는 언제든 종료될 수 있다고 밝힙니다.',
          '규모: 다운로드 25만 회 이상(개발사 발표), 모바일 저장소 GitHub 스타 ' + st.ko('off-grid-ai', 'bare') + ' 이상(GitHub에서 확인). App Store 페이지는 평점 65개에 3.6점입니다.',
          '개인정보: 추론은 내 기기에서 실행되며, 개발사에 따르면 익명 통계와 크래시 리포트는 사용자가 켜지 않는 한 꺼져 있습니다. 웹 검색이나 원격 모델 서버처럼 의도적으로 외부와 통신하는 기능은 질의를 해당 서비스로 보냅니다.',
          '속도(개발사 발표 수치이며 PromptQuorum이 측정하지 않음): 플래그십 스마트폰 CPU에서 15–30 토큰/초, Snapdragon 8 Gen 2 이상 GPU에서 20–40 토큰/초.',
        ],
      },
      whatIsOffGridAI: {
        id: 'what-is-off-grid-ai',
        title: 'Off Grid AI란 무엇인가',
        content: [
          '**Off Grid AI는 오픈 웨이트 AI 모델을 내려받아 내 스마트폰, 태블릿, Mac, Windows PC, Linux PC에서 직접 실행하는 앱입니다.** 모델을 내려받고 나면 채팅, 비전, 이미지 생성, 음성 받아쓰기를 인터넷 연결 없이 실행할 수 있습니다.',
          '개발사는 [Wednesday Solutions, Inc.](https://getoffgridai.co)입니다. 프로젝트는 [off-grid-ai GitHub 조직](https://github.com/off-grid-ai)의 여러 저장소로 나뉘어 있습니다. iOS와 Android용 [OGAM](https://github.com/off-grid-ai/OGAM)(MIT), macOS, Windows, Linux용 [OGAD](https://github.com/off-grid-ai/OGAD)(AGPL-3.0 오픈 코어), 그리고 기업 거버넌스(OGAC)와 로컬 파일 공유(OGAS)를 위한 소규모 저장소가 있습니다.',
          '"Off Grid"나 "OffGrid AI"라는 이름의 다른 제품과 혼동하지 마십시오. 개발사 사이트는 AI 데이터센터를 오프그리드 태양광으로 구동하는 백서인 offgridai.us와 관련이 없다고 밝힙니다. iOS 페이지의 이름은 [Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)이고, 프로젝트 도메인은 [getoffgridai.co](https://getoffgridai.co)입니다.',
        ],
      },
      getItCTA: {
        id: 'get-it',
        title: '다운로드: 모든 플랫폼 지원',
        itemHeadings: true,
        content: [
          '**Off Grid AI에는 플랫폼마다 확인된 별도의 다운로드가 있으며, 하나의 "공식" 설치 프로그램은 없습니다.**',
        ],
        columns: ['플랫폼', '다운로드 위치', '참고'],
        rows: [
          { '플랫폼': '**iOS**', '다운로드 위치': '[App Store 페이지](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)', '참고': 'iOS 17.0 이상 필요. 무료 다운로드, 버전 0.0.129, Pro는 앱 내 구매.' },
          { '플랫폼': '**Android**', '다운로드 위치': '[GitHub 릴리스의 APK](https://github.com/off-grid-ai/OGAM/releases/latest)', '참고': '개발사 README는 최신 GitHub 릴리스의 APK를 Android 설치 경로로 안내합니다.' },
          { '플랫폼': '**macOS**', '다운로드 위치': '[DMG 다운로드](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.dmg)', '참고': 'Apple Silicon, 개발사에 따르면 서명 및 공증 완료. 데스크톱 버전 0.0.62.' },
          { '플랫폼': '**Windows**', '다운로드 위치': '[설치 .exe](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest-setup.exe)', '참고': 'Windows x64 설치 프로그램, macOS와 같은 릴리스 채널.' },
          { '플랫폼': '**Linux**', '다운로드 위치': '[AppImage 다운로드](https://github.com/off-grid-ai/OGAD/releases/latest/download/OffGrid-latest.AppImage)', '참고': 'x64, Ubuntu 24.04 이상. .deb 패키지도 있음. 코어 앱만 해당하며 Linux에는 Pro가 포함되지 않습니다.' },
        ],
        note: '이 리뷰는 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에 실린 Off Grid AI 항목의 보완 자료입니다. 위 링크는 개발사의 README와 릴리스 페이지에서 가져왔습니다. 버전 번호, 요구 사항, 가격은 릴리스마다 바뀌므로 설치 전에 [getoffgridai.co](https://getoffgridai.co)에서 확인하십시오.',
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**Off Grid AI 설정은 다섯 단계이며, 어느 플랫폼에서도 계정을 만들 필요가 없습니다.**',
        ],
        numberedItems: [
          {
            title: '내 플랫폼에 맞는 앱 설치',
            whyItMatters: 'App Store, Android APK, 또는 위의 macOS, Windows, Linux 다운로드를 이용합니다. 앱 설치 자체는 모든 플랫폼에서 무료입니다.',
          },
          {
            title: '기기에 맞는 모델 선택',
            whyItMatters: 'Off Grid AI는 Llama, Qwen3, Gemma, Phi-4 같은 GGUF 형식 모델을 실행합니다. 스마트폰과 태블릿은 더 작은 양자화 모델을, 메모리가 큰 Mac, Windows PC, Linux PC는 더 큰 모델을 실행할 수 있습니다. 앱은 GPU나 NPU를 사용할 수 있는 모델에 배지를 표시합니다.',
          },
          {
            title: '모델을 한 번 내려받기',
            whyItMatters: '모델 파일은 크기와 양자화에 따라 대략 1 GB에서 수십 GB까지 다양합니다. 이 단계에는 인터넷 연결이 필요하지만 이후 단계에는 필요하지 않습니다.',
          },
          {
            title: '오프라인으로 채팅, 이미지 생성, 음성 입력',
            whyItMatters: '모델을 내려받은 뒤 비행기 모드를 켜서 오프라인 동작을 직접 확인할 수 있습니다. 텍스트 채팅, 이미지 생성, Whisper 기반 음성 인식은 네트워크 없이 실행됩니다.',
          },
          {
            title: '선택 사항: 다른 도구 연결 또는 Pro 업그레이드',
            whyItMatters: '무료 앱은 같은 네트워크의 다른 OpenAI 호환 서버에 연결할 수 있고, 데스크톱 앱에는 MCP 커넥터가 포함되어 있습니다. Pro는 별도의 선택 구매입니다. 개발사는 지원을 위해 Slack 커뮤니티와 서브레딧 [r/off_grid_ai](https://www.reddit.com/r/off_grid_ai/)를 운영합니다.',
          },
        ],
        note: '모델 목록, 다운로드 크기, 최소 OS 버전은 릴리스마다 바뀝니다. 데이터 요금제가 제한된 환경에서 큰 파일을 내려받기 전에 앱이나 [getoffgridai.co](https://getoffgridai.co)에서 최신 정보를 확인하십시오.',
      },
      pricing: {
        id: 'pricing',
        title: '가격: 무료 코어 vs. Off Grid AI Pro',
        itemHeadings: true,
        content: [
          '**Off Grid AI 기본 앱은 모든 플랫폼에서 계정과 구독 없이 무료입니다.** Pro는 선택 사항인 유료 등급이며, 아래 수치는 개발사의 [Pro 페이지](https://getoffgridai.co/pro/)와 [OGAM README](https://github.com/off-grid-ai/OGAM)를 근거로 하며 미국 달러 기준입니다.',
        ],
        columns: ['등급', '가격', '포함 내용'],
        rows: [
          { '등급': '**기본 앱**', '가격': '무료', '포함 내용': '기기 내 채팅, 비전, 이미지 생성, 음성 입력. 계정과 구독 불필요.' },
          { '등급': '**Pro, 평생**', '가격': '$119 일시불', '포함 내용': '키 하나로 최대 5대. 개발사에 따르면 판매 좌석이 늘수록 가격이 $149까지 오릅니다.' },
          { '등급': '**Pro, 월간**', '가격': '월 $7.99', '포함 내용': '같은 Pro 기능. 개발사에 따르면 월 요금은 $9.99로 오를 예정입니다.' },
          { '등급': '**기간 한정 평생 할인**', '가격': '$34.99 일시불', '포함 내용': '이 페이지를 업데이트할 때 Pro 페이지에 표시됨. 개발사는 언제든 종료될 수 있다고 밝힙니다.' },
        ],
        note: '개발사에 따르면 Pro는 작업에 대한 기억, 전송 전에 승인하는 작업, 내 기기 간 동기화를 추가하며, Pro는 별도의 비공개 소스 패키지입니다. 가격과 할인은 바뀌므로 구매 전에 [Pro 페이지](https://getoffgridai.co/pro/)에서 확인하십시오. PromptQuorum은 Pro 판매로 수익을 얻지 않습니다.',
      },
      supportedModels: {
        id: 'supported-models',
        title: '지원 모델과 속도',
        content: [
          '**Off Grid AI는 하나의 큐레이션 목록에 가두지 않고, GGUF 형식의 모든 언어 모델과 전용 이미지, 비전, 음성 모델을 실행합니다.**',
          '텍스트와 채팅: Qwen3, Llama, Gemma 3와 Gemma 4, Phi-4, 그리고 직접 가져온 모든 GGUF 파일. 비전: SmolVLM, Qwen3-VL 같은 모델. 이미지: 모바일에서는 Stable Diffusion 계열 모델(Snapdragon에서는 NPU 가속, iOS에서는 Core ML), 데스크톱 코어에서는 SDXL-Lightning, SDXL, SD 1.5/2.1, Z-Image-Turbo. 음성: 음성 인식에는 Whisper와 NVIDIA Parakeet, 음성 합성에는 Kokoro. 어떤 모델이 들어갈지는 앱 버전과 기기 메모리에 달려 있으며, 더 큰 모델은 대체로 스마트폰이 아닌 컴퓨터가 필요합니다.',
          '속도는 개발사가 OGAM README에 밝힌 수치이며 PromptQuorum이 측정한 것이 아닙니다. 플래그십 스마트폰 CPU에서 15–30 토큰/초, Snapdragon 8 Gen 2 이상의 Adreno GPU에서 20–40 토큰/초, Snapdragon NPU에서 이미지 생성 5–10초, 비전 응답 약 7초입니다. 개발사는 Snapdragon 8 Gen 2/3와 Apple A17 Pro에서 테스트했으며 Hexagon NPU 경로는 실험적이라고 표시합니다.',
        ],
      },
      desktopApp: {
        id: 'desktop-app',
        title: '데스크톱 앱: macOS, Windows, Linux',
        content: [
          '**데스크톱 앱 OGAD는 스튜디오가 내장되고 OpenAI 호환 로컬 API를 갖춘 로컬 우선 실행 환경입니다.** 번들된 llama.cpp, stable-diffusion.cpp, whisper.cpp 빌드로 모델을 실행합니다.',
          '[OGAD README](https://github.com/off-grid-ai/OGAD)에 따른 무료 코어 기능: 텍스트, 비전, 추론 모드 채팅, 이미지 생성, 음성 입출력, 아티팩트(샌드박스 안의 HTML, React, SVG, Mermaid), 문서 기반 답변을 제공하는 프로젝트, MCP 커넥터, Hugging Face 검색이 있는 모델 카탈로그.',
          '로컬 API는 127.0.0.1:7878에서 대기하며 채팅, 이미지, 음성 인식, 음성 합성, 임베딩에 OpenAI API로 응답하므로, 같은 컴퓨터의 다른 앱이 내 모델을 사용할 수 있습니다. Pro는 화면, 회의, 클립보드를 기록하고 기억하는 선택형 계층을 추가하며, 개발사에 따르면 해당 데이터는 기기에 남습니다. Linux 패키지에는 Pro가 포함되지 않습니다.',
        ],
      },
      tractionAndRatings: {
        id: 'traction-and-ratings',
        title: '다운로드 수, GitHub 스타, App Store 평점',
        itemHeadings: true,
        content: [
          '**Off Grid AI는 어떤 출처를 보느냐에 따라 달리 보이므로, 이 리뷰는 각 출처를 라벨과 함께 제시합니다.**',
          '개발사 발표: [getoffgridai.co](https://getoffgridai.co)는 다운로드 25만 회 이상과 600명 이상의 커뮤니티를 내세웁니다. GitHub에서 확인: [OGAM 저장소](https://github.com/off-grid-ai/OGAM)는 ' + st.ko('off-grid-ai', 'bare') + ' 이상의 스타를 받았고, [OGAD 저장소](https://github.com/off-grid-ai/OGAD)는 별도이며 스타 수가 훨씬 적습니다.',
          '[App Store 페이지](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)는 버전 0.0.129에서 평점 65개, 3.6점을 보여 줍니다. 표본이 작아 이것만으로 품질을 판단하기는 어렵고, iOS에만 해당하며 Android, 데스크톱, GitHub 사용자는 반영되지 않습니다. 공정한 해석은 확인 가능한 규모의 오픈소스 커뮤니티가 있는 반면 iOS 평가 이력은 적다는 것입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 안전성',
        content: [
          '**Off Grid AI가 밝히는 설계는 계정 없이 기기 안에서 추론하는 것입니다.** 개발사에 따르면 채팅과 파일은 기기에 남고, 익명 통계와 크래시 리포트는 사용자가 켜지 않는 한 꺼져 있으며 프롬프트, 응답, 파일은 포함하지 않습니다(개발사의 [분석 안내](https://github.com/off-grid-ai/OGAM/blob/main/docs/ANALYTICS.md) 참조). 모바일 앱과 데스크톱 코어는 오픈소스이므로 이러한 주장은 코드에서 확인할 수 있습니다. Pro는 비공개 소스여서 같은 방식으로 동작을 확인할 수 없습니다.',
          '외부와 통신하는 기능은 의도적으로 그렇게 설계되어 있습니다. 내장 웹 검색 도구, SearXNG, Brave Search, Tavily 설정, 그리고 연결한 모든 원격 OpenAI 호환 서버는 질의를 해당 서비스로 보냅니다. 이메일이나 캘린더 같은 Pro 커넥터는 해당 계정을 통해 동작하며, 개발사에 따르면 사용자의 승인 없이는 아무것도 전송되지 않습니다. Pro 라이선스 관리는 외부 라이선스 서비스를 통해 이루어집니다.',
          '실제 안전 수칙: App Store, [GitHub 릴리스](https://github.com/off-grid-ai/OGAM/releases/latest), [getoffgridai.co](https://getoffgridai.co)에서만 설치하십시오. Pro는 라이선스 키로 활성화되며 개발사는 변조 또는 크랙 빌드를 제공하지 않으므로, 제3자 사이트의 "mod APK"는 검증할 수 없어 피해야 합니다. 이 글은 출처 점검이며 보안 감사가 아닙니다.',
        ],
      },
      tradeoffs: {
        id: 'tradeoffs',
        title: '장단점: 이점과 한계',
        itemHeadings: true,
        content: [
          '**Off Grid AI의 강점은 무료, 오픈 코어, 크로스플랫폼을 동시에 갖췄다는 점이고, 약점은 App Store 평가 이력이 적다는 점과 라이선스가 혼합되어 있다는 점입니다.**',
        ],
        columns: ['이점', '한계 / 참고'],
        rows: [
          { '이점': '무료 기본 앱. 계정과 구독 불필요.', '한계 / 참고': '기억, 동기화, 승인형 작업에는 Pro($119 평생 또는 월 $7.99)가 필요.' },
          { '이점': 'iOS, Android, macOS, Windows, Linux 지원.', '한계 / 참고': '모바일(0.0.129)과 데스크톱(0.0.62)은 별도 코드베이스이며 버전 번호도 따로 관리.' },
          { '이점': '모바일은 MIT, 데스크톱 코어는 AGPL-3.0이며 코드를 확인할 수 있음.', '한계 / 참고': 'Pro는 비공개 소스이고, AGPL-3.0은 재배포 시 의무가 따름.' },
          { '이점': '채팅, 비전, 이미지, 음성, 로컬 API를 한 앱에서.', '한계 / 참고': '더 크고 품질 높은 모델은 여전히 스마트폰이 아닌 컴퓨터가 필요.' },
          { '이점': '25만 회 이상 다운로드와 확인 가능한 GitHub 커뮤니티.', '한계 / 참고': 'App Store 평점 표본이 적음: 평점 65개, 3.6점.' },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Off Grid AI 대 대안 앱',
        content: [
          '**Off Grid AI와 가장 가까운 비교 대상은 클라우드 챗봇 앱이 아니라 다른 모바일 및 크로스플랫폼 로컬 AI 앱입니다.** 아래 행은 각 도구 자체 리뷰의 요약입니다.',
        ],
        columns: ['앱', '플랫폼', '가격', '핵심 차이'],
        rows: [
          { '앱': '**[Off Grid AI](/ko/power-local-llm/off-grid-ai-review)**', '플랫폼': 'iOS/Android/macOS/Windows/Linux', '가격': '무료(Pro 선택)', '핵심 차이': '오픈 코어, 다섯 플랫폼, 데스크톱에 로컬 API.' },
          { '앱': '**[Private LLM](/ko/power-local-llm/private-llm-review)**', '플랫폼': 'iPhone/iPad/Mac', '가격': '$4.99 일시불', '핵심 차이': '비공개 소스, Apple 전용, 큐레이션된 모델 카탈로그.' },
          { '앱': '**[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)**', '플랫폼': 'iOS/Android', '가격': '무료', '핵심 차이': '오픈소스(MIT), 모바일 전용, 데스크톱 앱 없음.' },
          { '앱': '**[Enclave AI](/ko/power-local-llm/enclave-ai-review)**', '플랫폼': 'iPhone/iPad/Mac', '가격': '무료(인앱 구매 있음)', '핵심 차이': 'Apple 기기 전용 로컬 채팅 앱. 모델 라이브러리를 직접 비교.' },
          { '앱': '**[Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)**', '플랫폼': 'iPhone/iPad/Android/Mac/Windows', '가격': '무료', '핵심 차이': '큐레이션된 모델 목록과 간편한 설정.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Off Grid AI를 사용해야 할 사람',
        content: [
          '스마트폰, Mac, Windows PC, Linux PC에서 똑같이 쓸 수 있는 무료 무계정 로컬 AI 앱을 원하는 독자.',
          '마케팅 문구에만 의존하지 않고 기기 내 처리라는 개인정보 주장 뒤의 소스 코드를 직접 확인하고 싶은 독자.',
          '채팅, 이미지 생성, 음성, OpenAI 호환 로컬 API를 하나의 데스크톱 앱에서 쓰고 싶은 독자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Off Grid AI를 사용하지 말아야 할 사람',
        content: [
          '설치 전에 App Store에서 충분히 쌓인 평점 이력을 원하는 독자. iOS 페이지의 평점은 65개입니다.',
          '전체 스택이 오픈소스여야 하는 독자. Pro는 비공개 소스이고, 데스크톱 코어는 MIT가 아닌 AGPL-3.0입니다.',
          '프런티어급 모델을 실행하려는 독자. 그런 모델은 여전히 클라우드 AI나 고성능 워크스테이션이 필요합니다. Apple 기기에서 일시불 구매를 선호한다면 [Private LLM](/ko/power-local-llm/private-llm-review)이 더 어울립니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Off Grid AI는 무료인가요?',
            a: '기본 앱은 iOS, Android, macOS, Windows, Linux에서 무료이며, 기기 내 채팅, 비전, 이미지 생성, 음성 입력에 계정과 구독이 필요 없습니다. 선택 사항인 Pro 등급은 개발사 Pro 페이지에 따르면 $119 평생 또는 월 $7.99입니다.',
          },
          {
            q: 'Off Grid AI Pro는 얼마이고, 꼭 필요한가요?',
            a: '개발사 Pro 페이지에 따르면 Pro는 $119 일시불 또는 월 $7.99이며 키 하나로 최대 5대에서 쓸 수 있습니다. 이 페이지를 업데이트할 때 기간 한정의 더 낮은 평생 가격이 표시되어 있었습니다. 기본 채팅, 비전, 이미지, 음성에는 Pro가 필요하지 않습니다. Pro는 기억, 승인형 작업, 기기 간 동기화를 추가합니다.',
          },
          {
            q: 'Off Grid AI는 안전한가요?',
            a: '모바일 앱(MIT)과 데스크톱 코어(AGPL-3.0)는 GitHub에 소스를 공개하며, 개발사는 통계가 사용자가 켜지 않는 한 꺼져 있다고 밝힙니다. 이 글은 출처 점검이며 보안 감사가 아닙니다. 설치는 App Store, GitHub 릴리스, getoffgridai.co에서만 하십시오. Pro는 비공개 소스입니다.',
          },
          {
            q: 'Off Grid AI Pro의 mod APK나 무료 라이선스 키가 있나요?',
            a: '개발사는 자체 Pro 페이지에서 Pro를 판매하고 라이선스 키로 활성화하며, 변조된 빌드는 제공하지 않습니다. 다른 사이트의 "mod APK"나 키 생성기는 검증할 수 없고 악성코드가 포함되어 있을 수 있으므로 피하십시오. 무료 대안은 무료 기본 앱입니다.',
          },
          {
            q: 'Off Grid AI는 Windows, Mac, Linux에서 작동하나요?',
            a: '예. 데스크톱 앱 OGAD에는 Apple Silicon용 서명된 macOS 빌드, Windows x64 설치 프로그램, Ubuntu 24.04 이상용 Linux x64 패키지(AppImage와 .deb)가 있습니다. 127.0.0.1:7878의 OpenAI 호환 로컬 API도 포함합니다.',
          },
          {
            q: 'Android에서 Off Grid AI는 어떻게 설치하나요?',
            a: '개발사 README는 OGAM 저장소의 최신 GitHub 릴리스에 있는 APK를 Android 설치 경로로 안내합니다. Android가 브라우저나 파일 관리자에서의 설치를 허용할지 물을 수 있으며, 공식 GitHub 릴리스 페이지에서만 내려받으십시오.',
          },
          {
            q: 'Off Grid AI의 App Store 평점이 왜 낮은가요?',
            a: 'iOS 페이지는 평점 65개에 3.6점으로 표본이 작습니다. iOS에만 해당하며 Android, 데스크톱, GitHub 사용자는 반영하지 않습니다. 개발사는 전체 25만 회 이상 다운로드를 밝히고 있고, 모바일 저장소는 ' + st.ko('off-grid-ai', 'bare') + ' 이상의 스타를 받았습니다.',
          },
          {
            q: 'Off Grid AI는 오픈소스인가요?',
            a: '일부만 그렇습니다. 모바일 앱 OGAM은 MIT 라이선스입니다. 데스크톱 코어 OGAD는 AGPL-3.0입니다. Pro 기능은 별도의 비공개 패키지에 있으며 오픈소스가 아닙니다. 두 저장소 모두 GitHub 조직 off-grid-ai에 있습니다.',
          },
          {
            q: '데스크톱과 모바일 앱의 버전 번호가 다른 이유는 무엇인가요?',
            a: '별도의 코드베이스이며 릴리스도 독립적입니다. 이번 업데이트 시점의 최신 안정 버전은 모바일 0.0.129, 데스크톱 0.0.62입니다. 번호가 다른 것은 정상이며 오류가 아닙니다.',
          },
          {
            q: 'Off Grid AI의 가장 좋은 대안은 무엇인가요?',
            a: 'Private LLM(Apple 전용, 일시불), PocketPal AI(무료, 오픈소스, 모바일 전용), Enclave AI, Loci가 가장 가까운 비교 대상입니다. 위의 표와 각 도구의 리뷰를 참고하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**Off Grid AI는 무료 로컬 AI 중 가장 폭넓은 선택지 가운데 하나이지만, App Store 평점 표본이 적다는 점과 라이선스가 완전한 오픈이 아니라 혼합되어 있다는 두 가지 단서가 있습니다.** 기본 앱은 무료이고 계정이 필요 없으며 다섯 플랫폼에서 쓸 수 있습니다. 모바일 코드는 MIT, 데스크톱 코어는 AGPL-3.0이고, Pro는 비공개 소스로 $119 평생 또는 월 $7.99입니다. 확인된 GitHub 커뮤니티와 개발사가 밝힌 25만 회 이상 다운로드가 있는 한편, App Store는 평점 65개에 3.6점입니다. 가장 폭넓은 무료 선택지를 원한다면 설치해 보고 직접 판단하십시오. 긴 평가 이력이나 Apple 기기에서의 일시불 구매를 선호한다면 [Private LLM](/ko/power-local-llm/private-llm-review)과 비교해 보십시오. 가격은 미국 달러 기준이며 한국에서의 가격은 다를 수 있습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        content: [
          '[Off Grid AI 공식 사이트](https://getoffgridai.co) — 다운로드 수, 커뮤니티 규모, offgridai.us와 무관하다는 안내.',
          '[Off Grid AI Pro 페이지](https://getoffgridai.co/pro/) — Pro 가격, 기간 한정 할인, 5대용 키.',
          '[App Store의 Off Grid AI: Local AI & Images App](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882) — iOS 버전, 평점, 평점 수, 요구 사항.',
          '[OGAM 저장소](https://github.com/off-grid-ai/OGAM) — 모바일 README, MIT 라이선스, 스타 수, 릴리스, 속도 수치(개발사 발표).',
          '[OGAD 저장소](https://github.com/off-grid-ai/OGAD) — 데스크톱 README, AGPL-3.0 라이선스, 플랫폼, 로컬 API, 릴리스.',
          '[off-grid-ai GitHub 조직](https://github.com/off-grid-ai) — 저장소 목록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        content: [
          '[전체 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 모든 플랫폼에 걸친 더 광범위한 로컬 LLM 도구 디렉터리.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 유료, 비공개 소스, Apple 전용 대안.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 무료, 오픈소스, 모바일 전용 대안.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 모델 라이브러리를 비교할 수 있는 Apple 기기용의 또 다른 무료 로컬 AI 앱.',
          '[Loci AI 리뷰](/ko/power-local-llm/loci-ai-review-offline-local-ai) — 큐레이션되고 저마찰인 크로스플랫폼 대안.',
        ],
      },
    },
  },
}
