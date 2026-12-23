// Sokuji Review: Live Two-Way Speech Translation for Meetings, Cloud or On Your Own Device
// Slug: sokuji-review
// Companion to: buzz-captions-review, sablate-review, minutes-review, rescript-review
// Sources (all read 2026-12-23, no hands-on testing): official website (home page, /download, /local-ai, /privacy summary, /docs/privacy, /docs/terms and /docs/commerce, all in the 8 locale versions where they exist), /mobile/version.json,
// GitHub repository kizuna-ai-lab/sokuji (API metadata, README, LICENSE, releases v0.51.0 to v0.59.0 with asset lists, commits, docs/privacy-policy.html dated 3 June 2025), Chrome Web Store and App Store listings, SignPath Foundation project page,
// Microsoft Teams and Google Meet support pages for the platform built-ins. Privacy policy and Terms last updated 21 November 2026; Commerce Disclosure dated 6 October 2026.
// The request came from the site owner, not from the maker.
// Last upstream update 2026-12-23 (last commit on main; release v0.59.0 on 2026-12-23) => no stale warning.
// Theme: 'Voice, Speech & Multimodal' (as rescript-review). HQ flag: JP (Terms of Service name the laws of Japan and the courts of Tokyo; set per the owner's standing HQ-flag rule).
// Licence: AGPL-3.0. The maker's account server is not open source (privacy page).
// No typed star counts in the text; starsFor() is not needed because no count is quoted.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-en.webp',
    title: 'Sokuji Review: Live Two-Way Speech Translation for Meetings',
    seoTitle: 'Sokuji Review: Live Speech Translation for Meetings',
    intro:
      'Sokuji 0.59.0 is an open-source desktop app and Chrome and Edge extension that translates speech live in both directions for bilingual meetings; the maker’s download page also lists a mobile app. It works with cloud AI providers or, according to the maker, with recognition, translation and speech models that run on your own device. The licence is AGPL-3.0. This review is based on the maker’s website, the GitHub repository with its releases, the privacy and terms pages and the App Store listing, all read on 23 December 2026. PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Sokuji is an open-source live speech translation app for bilingual meetings, using cloud AI or on-device models. What the maker says, what is unverified.',
    twitterDescription:
      'Sokuji: an open-source live speech translation app for bilingual meetings, on desktop, as a Chrome and Edge extension and, per the maker, on mobile. What the maker states.',
    audience:
      'People in bilingual meetings and calls, teams that want live subtitles in another language, and privacy-minded users who want to try on-device recognition, translation and speech',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sokuji review',
    targetKeywords: [
      'Sokuji review',
      'live speech translation app',
      'real-time meeting translation',
      'offline speech translation',
      'virtual microphone translator',
      'open-source live translator',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji is an open-source app that translates speech live in both directions for bilingual meetings, using cloud AI providers or, according to the maker, on-device models.** According to the maker, it runs on desktop, Chrome and Edge, and is free. PromptQuorum has not tested it.',
    quickAnswerTop: {
      en: {
        question: 'What is Sokuji and who is it for?',
        answer:
          'Sokuji is a live speech translation app for meetings, developed in the open on GitHub by Kizuna AI Lab. It suits people who talk across a language barrier and want translated voice or subtitles in the apps they already use.',
        bullets: [
          'Licensed under AGPL-3.0; according to the maker the app is free, and on-device models need no account and no API key.',
          'According to the maker, a two-way mode detects which of two chosen languages is spoken and translates in both directions, as a translated voice or as live subtitles.',
          'According to the maker, it works with cloud providers such as OpenAI, Google Gemini, Soniox, Palabra.ai and Doubao AST 2.0, or with on-device models; cloud use is billed by the provider or from a prepaid Kizuna AI balance.',
          'According to the maker, the desktop app acts as a virtual microphone on Windows, macOS and Linux; the Chrome and Edge extension works on supported meeting sites; the maker’s download page also lists iOS and Android apps.',
          'Version 0.59.0 was released on 23 December 2026 and the last commit on the main branch was on 23 December 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Overview', anchor: 'overview' },
      { label: 'How to Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features', anchor: 'features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What PromptQuorum Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Sokuji is an open-source app that translates speech live in both directions for bilingual meetings, using cloud AI providers or, according to the maker, models that run on your own device.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as an interpreter between you and your meeting app: it listens, translates, and either speaks the result through a virtual microphone or shows it as subtitles. You choose whether recognition, translation and speech come from a cloud provider or from models stored on your computer.',
          },
        ],
        items: [
          'Install a desktop app from the GitHub releases page (setup EXE for Windows, PKG for macOS, DEB or AppImage for Linux), add the extension for Chrome or Edge from the store, or, according to the maker’s download page, use the iOS or Android app.',
          'Pick a provider: your own API key, a prepaid Kizuna AI account, or on-device models that, according to the maker, need no account and no key.',
          'The maker says meeting content goes straight from your device to the provider you picked, and with only on-device models it stays on your computer; its privacy page lists the exceptions, among them Microsoft online engines.',
          'Usage statistics and error reports go to PostHog, and the privacy policy dated 21 November 2026 says the apps have no in-app switch to turn them off.',
          'PromptQuorum has not tested the app, so recognition accuracy, translation quality, latency and on-device speed are unverified.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The privacy page says that with on-device models meeting content never leaves your computer once the models are downloaded. PromptQuorum did not inspect network traffic, so it cannot confirm this beyond what the maker writes.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Overview',
        content: [
          '**Sokuji is a live speech translation app by Kizuna AI Lab, released as a desktop app for Windows, macOS and Linux and as a browser extension for Chrome and Edge under the AGPL-3.0 licence.**',
          'It is developed in the open at [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji). The repository was created in April 2025; GitHub lists 13 releases between 19 November and 23 December 2026, the newest being version 0.59.0 on 23 December 2026, and the last commit on the main branch was on 23 December 2026, so development is active and no stale-project warning applies. The terms of service, last updated 21 November 2026, name Kizuna AI Lab as the provider and are governed by the laws of Japan, with the courts of Tokyo as exclusive venue. The maker’s [Commerce Disclosure](https://sokuji.kizuna.ai/docs/commerce) page, which the maker presents as a notice under Japanese law and dates 6 October 2026, lists Kizuna AI Lab as the operator and says its address and phone number are disclosed on request; PromptQuorum found no published company address or registration number. According to the maker, its account server is not open source.',
          'According to the maker, Sokuji sits between you and your meeting app like a microphone: your speech is recognised, translated and spoken or shown as subtitles in the other language, and what the other side says comes back as subtitles or read aloud to you. A two-way mode detects which of two chosen languages is spoken and translates in both directions. The README and the maker’s documentation list OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI-compatible endpoints, a Kizuna AI account and on-device Local Inference as ways to do this. According to the release notes, version 0.51.0 added a History with recordings and meeting notes to the desktop app, and version 0.59.0 added a separate Translate switch for each side.',
          'PromptQuorum has not run the app and has not checked recognition accuracy, translation quality, latency or the speed of the on-device models.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'How to Get It',
        content: [
          '**You can install Sokuji as a desktop app from the packages on its GitHub releases page, or add its extension to Chrome or Edge from the store; the maker’s download page lists both, and it also lists mobile apps.**',
          'The v0.59.0 release lists a setup EXE for Windows, PKG installers for macOS on Apple silicon and on Intel, DEB packages and AppImages for Linux on x64 and arm64, and the extension as a ZIP. The download page says the Windows installer is code-signed through the SignPath Foundation and the macOS app is signed and notarized. The Chrome Web Store listing shows version 0.58.0, updated 16 December 2026.',
        ],
        columns: ['Platform', 'Package'],
        rows: [
          { 'Platform': 'Windows', 'Package': 'Setup EXE (VB-CABLE installed separately)' },
          { 'Platform': 'macOS (Apple silicon)', 'Package': 'PKG' },
          { 'Platform': 'macOS (Intel)', 'Package': 'PKG (x64)' },
          { 'Platform': 'Linux (x64, arm64)', 'Package': 'DEB or AppImage' },
          { 'Platform': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak)', 'Package': 'Extension from the Chrome Web Store' },
          { 'Platform': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'Package': 'Extension from Edge Add-ons' },
          { 'Platform': '[iOS](https://apps.apple.com/app/id6829729599)', 'Package': 'App Store; version 1.7.1 per maker’s version file' },
          { 'Platform': '[Android](https://sokuji.kizuna.ai/download)', 'Package': 'APK 1.7.1 or Google Play closed test' },
        ],
        note: 'Download from the [GitHub releases page](https://github.com/kizuna-ai-lab/sokuji/releases/latest) or the maker’s [download page](https://sokuji.kizuna.ai/download). PromptQuorum did not run any installer or app and did not check whether they are signed or notarized; those statements are the maker’s.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        content: [
          '**Sokuji needs Windows, macOS or Linux for the desktop app, or Chromium 116 or newer for the extension; PromptQuorum found no memory or GPU minimum on the maker’s pages.**',
          'The maker’s [Commerce Disclosure](https://sokuji.kizuna.ai/docs/commerce) page lists Windows 10 or later, macOS 13 or later and Linux (Ubuntu 20.04 or later recommended) for the desktop app, and also lists a stable broadband connection and a microphone; its Local AI page says on-device models work with the network off once downloaded. According to the download page, the Windows virtual microphone needs VB-CABLE, installed separately; on macOS the audio driver ships inside the installer; on Linux the app creates the virtual microphone through PulseAudio or PipeWire and needs pulseaudio-utils. The extension works only on supported meeting sites; for anything else you need the desktop app. On-device models are downloaded once, and the maker says the app detects your GPU and downloads the engine package built for it. The App Store listing says the iOS app requires iOS 16.4 or later; PromptQuorum found no Android minimum on the pages it read. PromptQuorum did not measure memory use or speed.',
        ],
        columns: ['Item', 'Stated figure'],
        rows: [
          { 'Item': 'Desktop', 'Stated figure': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (recommended)' },
          { 'Item': 'Extension', 'Stated figure': 'Chrome and Edge, Chromium 116 or newer' },
          { 'Item': 'iOS app', 'Stated figure': 'iOS 16.4 or later (App Store listing)' },
          { 'Item': 'Windows audio', 'Stated figure': 'VB-CABLE, installed separately' },
          { 'Item': 'Linux audio', 'Stated figure': 'PulseAudio or PipeWire, pulseaudio-utils' },
          { 'Item': 'On-device models', 'Stated figure': 'Downloaded once; no expensive GPU needed (README)' },
          { 'Item': 'Memory and GPU', 'Stated figure': 'No minimum found' },
        ],
        note: 'A provider is needed for translation: on-device models, your own API key or a Kizuna AI account. The maker says none of them is required to install, and that no account is needed to use Sokuji with your own key or on-device models.',
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**Sokuji is built around live speech translation in meetings; the virtual microphone, subtitles and provider choice sit around it.** All items below are maker claims from the website, the README, the release notes and the App Store listing.',
        ],
        items: [
          'Two-way translation: set two languages and Sokuji detects which one is spoken and translates in both directions; the README attributes this mode to Soniox and says it covers more than 60 languages, while the website says 35+ translation languages and the README lists 99+ recognition, 55+ translation and 53 speech-synthesis languages, so the figures differ by source.',
          'Translate your voice: the other side hears the translation through a virtual microphone in Zoom, Google Meet, Microsoft Teams, Discord or any app that lets you pick a microphone.',
          'Translate what others say: the extension translates the audio of the meeting tab and the desktop app translates system audio, shown as live subtitles or read aloud to you.',
          'Face-to-face and subtitle modes: according to the website, two people at one computer can each wear one earbud and hear only the translation into their language, or both read the same screen as subtitles; subtitle mode can be shared so the other side can read along.',
          'History and notes (desktop): according to the release notes, every session is kept on your computer with its transcript, translations and recording, can be searched and exported, and notes with topics, decisions and to-dos can be written with your own OpenAI key or by Kizuna AI from your balance; recordings made elsewhere can be imported through Soniox.',
          'Version 0.59.0: according to its release notes, a separate Translate switch for what you say and what the other side says, and an optional “Review before speaking” check that holds each translated sentence until you choose Send or Skip; it is off by default.',
          'On-device models: according to the README, 44 speech recognition, 75 translation and 137 speech synthesis models, including Whisper-family recognition, Opus-MT language pairs, multilingual language models such as Qwen and TranslateGemma, and engines such as Piper and Coqui, run through WASM and WebGPU.',
          'Cloud providers: the README table lists OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, OpenAI-compatible endpoints (desktop only) and a Kizuna AI account, and the website says ten-plus providers; the privacy policy and release notes also name Qwen LiveTranslate and Gemini Transcribe. The README lists voice cloning for Palabra.ai, Doubao AST 2.0 and Soniox.',
          'Audio tools: AI noise suppression, echo cancellation and a passthrough to monitor your own voice.',
          'Interface: 30 interface languages, a Simple Mode for setup and an Advanced Mode with waveform display.',
          'Mobile: according to its App Store listing, the iOS app shows live subtitles, has a face-to-face mode, can show subtitles over other apps and charges sessions to your account balance; PromptQuorum did not install it.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Translating a meeting means sending other people’s speech to the provider you choose, and voice cloning processes a person’s voice. Tell participants before you use it, check your employer’s and the meeting platform’s rules, and get consent before cloning anyone’s voice. This is general information, not legal advice.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**According to the maker, meeting content goes straight from your device to the AI provider you choose, never through Kizuna AI, and with only on-device models it stays on your computer; PromptQuorum did not inspect network traffic and cannot confirm this.**',
          'The privacy policy, last updated 21 November 2026, lists the exceptions. With a Kizuna AI account, a voice sample recorded for voice cloning passes through the maker’s server on its way to Soniox and is discarded afterwards; the transcript text of a session for which Kizuna AI writes meeting notes passes through its server to OpenAI and is not stored; and a recording that Kizuna AI transcribes in History passes through its server to Soniox and is not stored, although a record of the job is kept for billing. Without an account you use your own key or on-device models. According to the policy, the mobile app uses Soniox through a Kizuna AI account and asks for your permission before it first sends speech.',
          'The “Online” engines in local inference, Edge TTS for speech and Bing Translator, do not run on your computer. According to the maker they are used automatically when no on-device model is ready, or when you choose them, and the text to be spoken or translated is then sent to Microsoft. Other connections that carry no meeting content are model downloads, update checks, latency checks against the Soniox or Qwen service you use, and usage statistics and error reports. The policy lists Soniox regions in the United States, the European Union, Japan and India and says that data may be processed in mainland China if you choose the Beijing region for Qwen or use Volcengine.',
          'Usage statistics and error reports go to PostHog in the United States and, once you sign in, are linked to your account ID, email and name, according to the maker; the policy says there is currently no in-app switch to turn them off. A Kizuna AI account stores an email address, sign-in records, balance and usage, and payment details received from Stripe; the maker states that it does not sell or rent data and does not train models on it.',
          'According to the maker, the source code of the desktop app and the extension is public on GitHub under AGPL-3.0, so that part of the data flow can be inspected. PromptQuorum found no public source code for the mobile apps or the account server on 23 December 2026 and did not inspect any code; the maker says the account server is not open source.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        content: [
          '**Sokuji fits people who talk across a language barrier and want translation inside the meeting apps they already use.**',
        ],
        items: [
          'People in bilingual meetings who want the other side to hear a translated voice through a virtual microphone, in any app and not only in a browser.',
          'Listeners at lectures, talks or videos who want live translated subtitles of what they hear.',
          'Speakers who want their audience to read translated subtitles of their own talk.',
          'Privacy-minded users who want to try recognition, translation and speech on their own device without a key, according to the maker.',
          'Readers who prefer an app whose code is public under AGPL-3.0.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What PromptQuorum Could Not Verify',
        content: [
          '**Sokuji is a poor fit in some situations, and several details remain unverified.**',
        ],
        items: [
          'Not a fit: situations where a mistranslation matters. The maker’s own page says a large hosted model is still ahead of on-device models on accuracy and latency, and that for a high-stakes call you will probably want one; its terms of service say translations may contain errors and should not be relied on alone for critical communications, legal documents, medical information or safety-critical applications.',
          'Not a fit: anyone who needs usage statistics switched off. The privacy policy dated 21 November 2026 says there is currently no in-app setting to disable them.',
          'Unverified: recognition accuracy, translation quality, latency and the speed of the on-device models on typical laptops. PromptQuorum has not run the app.',
          'Unverified: the claim that nothing leaves the device with on-device models, next to the Microsoft online engines, model downloads, update checks and usage statistics; PromptQuorum did not inspect network traffic.',
          'Unverified: whether the Windows installer is code-signed and the macOS app is notarized; these are the maker’s statements, and the SignPath Foundation project page that PromptQuorum read lists Sokuji as a project but says nothing about a specific installer.',
          'Unclear: the repository still contains an extension privacy policy file dated 3 June 2025 that describes analytics as opt-in with an in-app switch, while the current policy says there is no switch; PromptQuorum treats the current policy as the one that applies.',
          'Unverified: the mobile apps. The maker’s download page and the App Store list them, but the README platform list names only desktop and browser, and PromptQuorum did not install the mobile apps.',
          'Unverified: company details beyond the name Kizuna AI Lab (the Commerce Disclosure page says the address is disclosed on request; no registration number found) and independent reviews: the Chrome Web Store listing, the SourceForge mirror page and a Substack post, read on 23 December 2026, contain no hands-on test, and the Chrome listing shows 4.6 stars from 8 ratings.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji vs Alternatives',
        itemHeadings: true,
        content: [
          '**Sokuji overlaps with tools that transcribe or subtitle speech, but it is built for live translation in meetings; PromptQuorum has not compared it with them hands-on.** The tools below are in the directory and are described from their own reviews.',
          'Meeting platforms also offer their own translation. According to [Microsoft’s support page](https://support.microsoft.com/en-us/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260), live translated captions in Teams meetings are part of Teams Premium and Microsoft Copilot, and [Google’s support page](https://support.google.com/meet/answer/10964115) lists specific Google Workspace editions for translated captions in Meet; both were read on 23 December 2026. Sokuji is a separate app, so PromptQuorum has not compared it with those features.',
        ],
        columns: ['Tool', 'Noted in sources'],
        rows: [
          { 'Tool': 'Sokuji', 'Noted in sources': 'AGPL-3.0; desktop, browser, mobile; live two-way translation' },
          { 'Tool': '[Buzz](/power-local-llm/buzz-captions-review)', 'Noted in sources': 'MIT; Mac/Windows/Linux; local Whisper transcription' },
          { 'Tool': '[Sablate](/power-local-llm/sablate-review)', 'Noted in sources': 'Closed source; Windows/Mac; subtitles and translation' },
          { 'Tool': '[Minutes](/power-local-llm/minutes-review)', 'Noted in sources': 'MIT; Mac/Windows; meeting notes from transcription' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Does Sokuji work offline?',
            a: 'According to the maker, yes once the on-device models are downloaded: recognition, translation and speech then run on your computer without a network. According to the privacy page, the “Online” engines, Edge TTS and Bing Translator, need the network and send text to Microsoft, and the app still makes update and statistics connections. PromptQuorum did not test this.',
          },
          {
            q: 'Is Sokuji free?',
            a: 'The app is free and open source under AGPL-3.0, according to the maker, and on-device models cost nothing. Cloud providers are billed by the provider when you use your own key. A Kizuna AI account uses a prepaid balance in US dollars; the Commerce Disclosure page and the terms, read on 23 December 2026, list top-ups of 5 to 100 US dollars valid for one year, say that refund requests for unused balance may be submitted within 14 days of purchase and that a processing fee may apply, say that promotional balance is not refundable, and mention a seven-day trial credit. PromptQuorum did not create an account.',
          },
          {
            q: 'Which meeting apps does Sokuji work with?',
            a: 'The desktop app registers as a microphone, so any app that lets you choose a microphone can use it. According to the download page, the extension is built for Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town and Yandex Telemost.',
          },
          {
            q: 'Does Sokuji send my meetings to Kizuna AI?',
            a: 'According to the maker, no: meeting content goes straight to the provider you picked. The exceptions it lists are voice-clone samples, meeting-note transcripts and recordings transcribed in History when you use a Kizuna AI account, which pass through its server and are not stored. PromptQuorum did not inspect network traffic.',
          },
          {
            q: 'Can I turn off usage statistics?',
            a: 'The privacy policy dated 21 November 2026 says there is currently no in-app switch to turn them off. An older privacy policy file in the repository describes an opt-out, so check the setting in the app before you rely on either.',
          },
          {
            q: 'How often does Sokuji update?',
            a: 'GitHub lists 13 releases between 19 November and 23 December 2026, from version 0.51.0 to 0.59.0, which was published on 23 December 2026; the last commit on the main branch was also on 23 December 2026.',
          },
          {
            q: 'Which systems does Sokuji run on?',
            a: 'According to the maker’s Commerce Disclosure page, the desktop app needs Windows 10 or later, macOS 13 or later, or Linux (Ubuntu 20.04 or later recommended). The Chrome and Edge extension needs Chromium 116 or newer, and the App Store listing says iOS 16.4 or later. PromptQuorum found no memory or GPU minimum and did not measure memory use or speed.',
          },
          {
            q: 'Do I need an account or an API key for Sokuji?',
            a: 'According to the maker, no account is needed to use Sokuji with your own API key or with on-device models, and neither is required just to install it. To translate you need one of three sources: on-device models, your own API key for a cloud provider, or a prepaid Kizuna AI account.',
          },
          {
            q: 'Which translation providers does Sokuji support?',
            a: 'The README and the maker’s documentation list OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI-compatible endpoints (desktop only), a Kizuna AI account and on-device Local Inference. Voice cloning is listed for Palabra.ai, Doubao AST 2.0 and Soniox. According to the maker, meeting content then goes to the provider you pick.',
          },
          {
            q: 'What does two-way mode do?',
            a: 'According to the maker, you set two languages and Sokuji detects which one is spoken and translates in both directions, as a translated voice or as live subtitles. The README attributes this mode to Soniox and says it covers more than 60 languages. PromptQuorum did not test the language detection or the translation quality.',
          },
          {
            q: 'Does Sokuji need extra audio software?',
            a: 'According to the download page, the Windows virtual microphone needs VB-CABLE, which is installed separately; on macOS the audio driver ships inside the installer; on Linux the app creates the virtual microphone through PulseAudio or PipeWire and needs pulseaudio-utils. The extension works only on supported meeting sites, so for other apps you need the desktop app.',
          },
          {
            q: 'How good are the on-device models compared with cloud models?',
            a: 'PromptQuorum has not measured this. The maker’s own Local AI page says a large hosted model is still ahead of on-device models on accuracy and latency, and that for a high-stakes call you will probably want one. On-device models are downloaded once and, according to the README, need no expensive GPU.',
          },
          {
            q: 'Where is the Sokuji GitHub repository, and where do I download Sokuji?',
            a: 'The code is at github.com/kizuna-ai-lab/sokuji under AGPL-3.0, according to the repository. The maker’s download page and the GitHub releases page list the desktop installers, the extension is in the Chrome Web Store and Edge Add-ons, and the download page also lists mobile apps. PromptQuorum did not run any of them.',
          },
          {
            q: 'Does Sokuji have a mobile app?',
            a: 'According to the maker’s download page and version file, yes: an iOS app on the App Store and an Android app as an APK or a Google Play closed test, both at version 1.7.1 on 23 December 2026. The README platform list names only desktop and browser, and PromptQuorum did not install the mobile apps.',
          },
          {
            q: 'What does the name Sokuji mean?',
            a: 'The README writes the name as 即時 and calls Sokuji the maker’s flagship tool for real-time communication across languages. It explains Kizuna, the maker’s name, as meaning “bond” in Japanese. PromptQuorum found no further definition in the pages it read.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Sokuji is worth a look if you hold bilingual meetings and want live two-way translation from a desktop app or a browser extension, with a choice between cloud providers and, according to the maker, on-device models.**',
          'On paper it covers a lot: a virtual microphone for any app, subtitles, two-way language detection, several cloud providers, local models, a desktop History with notes and an open code base. Development is active, with 13 releases between 19 November and 23 December 2026.',
          'The trade-offs are real: the maker itself says on-device quality trails large hosted models, the current policy says usage statistics cannot be switched off in the app, and PromptQuorum has not tested anything. Try it on a low-stakes call and check recognition and translation in both languages before you rely on it.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Sokuji website](https://sokuji.kizuna.ai) — features and scenarios, read on 23 December 2026.',
          '[Download page](https://sokuji.kizuna.ai/download) — platforms, install requirements and signing statements, read on 23 December 2026.',
          '[Mobile version file](https://sokuji.kizuna.ai/mobile/version.json) — mobile app versions and install routes, read on 23 December 2026.',
          '[Local AI page](https://sokuji.kizuna.ai/local-ai) — on-device models and the maker’s comparison with cloud models, read on 23 December 2026.',
          '[Privacy summary](https://sokuji.kizuna.ai/privacy) — where meeting content goes, read on 23 December 2026.',
          '[Privacy Policy](https://sokuji.kizuna.ai/docs/privacy) — data collected and retention, last updated 21 November 2026, read on 23 December 2026.',
          '[Terms of Service](https://sokuji.kizuna.ai/docs/terms) — provider, balance, governing law and venue, last updated 21 November 2026, read on 23 December 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/docs/commerce) — operator, prepaid balance terms and system requirements, presented by the maker as a notice under Japanese law and dated 6 October 2026, read on 23 December 2026.',
          '[GitHub repository](https://github.com/kizuna-ai-lab/sokuji) — licence, creation date and last commit, read on 23 December 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — features, providers, model counts, install and privacy notes, read on 23 December 2026.',
          '[GitHub releases](https://github.com/kizuna-ai-lab/sokuji/releases) — release dates, packages for v0.59.0 and release notes for v0.51.0 and v0.59.0, read on 23 December 2026.',
          '[Older privacy policy file](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — extension privacy policy dated 3 June 2025, read on 23 December 2026.',
          '[SignPath Foundation project page](https://signpath.org/projects/sokuji) — lists Sokuji as a code-signing project, read on 23 December 2026.',
          '[Chrome Web Store listing](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak) — extension version, update date and rating, read on 23 December 2026.',
          '[App Store listing](https://apps.apple.com/app/id6829729599) — iOS app description, requirements and version history, read on 23 December 2026.',
          '[Microsoft support: live captions in Teams](https://support.microsoft.com/en-us/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — licences for translated captions, read on 23 December 2026.',
          '[Google support: translated captions in Meet](https://support.google.com/meet/answer/10964115) — Workspace editions for translated captions, read on 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — text-to-speech, speech-to-text and voice agents side by side.',
          '[Buzz Review](/power-local-llm/buzz-captions-review) — local Whisper transcription on the desktop.',
          '[Sablate Review](/power-local-llm/sablate-review) — subtitles and translation for video on Windows and Mac.',
          '[Minutes Review](/power-local-llm/minutes-review) — meeting notes from transcription, free and open source.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-de.webp',
    title: 'Sokuji-Rezension: Live-Sprachübersetzung in beide Richtungen für Meetings',
    seoTitle: 'Sokuji-Rezension: Live-Sprachübersetzung für Meetings',
    intro:
      'Sokuji 0.59.0 ist eine quelloffene Desktop-App und Erweiterung für Chrome und Edge, die Sprache für zweisprachige Meetings live in beide Richtungen übersetzt; die Download-Seite des Herstellers nennt außerdem eine mobile App. Sie arbeitet mit Cloud-KI-Anbietern oder laut Hersteller mit Modellen für Spracherkennung, Übersetzung und Sprachausgabe, die auf Ihrem eigenen Gerät laufen. Die Lizenz ist AGPL-3.0. Diese Rezension stützt sich auf die Website des Herstellers, das GitHub-Repository mit seinen Releases, die Datenschutz- und Nutzungsbedingungen sowie den App-Store-Eintrag, alle gelesen am 23. Dezember 2026. PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'Sokuji: quelloffene App für Live-Sprachübersetzung in zweisprachigen Meetings, per Cloud oder auf dem Gerät. Was der Hersteller sagt, was offen ist.',
    twitterDescription:
      'Sokuji: quelloffene App für Live-Sprachübersetzung in zweisprachigen Meetings, am Desktop, als Erweiterung für Chrome und Edge und laut Hersteller mobil. Was der Hersteller angibt.',
    audience:
      'Personen in zweisprachigen Meetings und Telefonaten, Teams, die Live-Untertitel in einer anderen Sprache wünschen, und datenschutzbewusste Nutzer, die Spracherkennung, Übersetzung und Sprachausgabe auf dem Gerät ausprobieren möchten',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sokuji Rezension',
    targetKeywords: [
      'Sokuji Rezension',
      'Live-Sprachübersetzung App',
      'Meeting in Echtzeit übersetzen',
      'Sprachübersetzung offline',
      'Übersetzer mit virtuellem Mikrofon',
      'quelloffener Live-Übersetzer',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji ist eine quelloffene App, die Sprache für zweisprachige Meetings live in beide Richtungen übersetzt, mit Cloud-KI-Anbietern oder laut Hersteller mit Modellen auf dem Gerät.** Laut Hersteller läuft sie am Desktop und in Chrome und Edge und ist kostenlos. PromptQuorum hat sie nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was ist Sokuji, und für wen ist es gedacht?',
        answer:
          'Sokuji ist eine App für Live-Sprachübersetzung in Meetings, die Kizuna AI Lab offen auf GitHub entwickelt. Sie eignet sich für Personen, die über Sprachgrenzen hinweg sprechen und übersetzte Stimme oder Untertitel in den Apps haben möchten, die sie ohnehin nutzen.',
        bullets: [
          'Lizenziert unter AGPL-3.0; laut Hersteller ist die App kostenlos, und Modelle auf dem Gerät brauchen weder Konto noch API-Schlüssel.',
          'Laut Hersteller erkennt ein Zwei-Wege-Modus, welche von zwei gewählten Sprachen gesprochen wird, und übersetzt in beide Richtungen, als übersetzte Stimme oder als Live-Untertitel.',
          'Laut Hersteller funktioniert die App mit Cloud-Anbietern wie OpenAI, Google Gemini, Soniox, Palabra.ai und Doubao AST 2.0 oder mit Modellen auf dem Gerät; Cloud-Nutzung wird vom Anbieter oder über ein vorausbezahltes Kizuna-AI-Guthaben abgerechnet.',
          'Laut Hersteller dient die Desktop-App unter Windows, macOS und Linux als virtuelles Mikrofon; die Erweiterung für Chrome und Edge funktioniert auf unterstützten Meeting-Seiten; die Download-Seite des Herstellers nennt außerdem Apps für iOS und Android.',
          'Version 0.59.0 erschien am 23. Dezember 2026, der letzte Commit auf dem Hauptzweig stammt vom 23. Dezember 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Überblick', anchor: 'overview' },
      { label: 'So bekommen Sie die App', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was PromptQuorum nicht überprüfen konnte', anchor: 'who-should-not-use' },
      { label: 'Alternativen', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Sokuji ist eine quelloffene App, die Sprache für zweisprachige Meetings live in beide Richtungen übersetzt, mit Cloud-KI-Anbietern oder laut Hersteller mit Modellen, die auf Ihrem eigenen Gerät laufen.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich einen Dolmetscher zwischen Ihnen und Ihrer Meeting-App vor: Sokuji hört zu, übersetzt und spricht das Ergebnis entweder über ein virtuelles Mikrofon oder zeigt es als Untertitel an. Sie wählen, ob Erkennung, Übersetzung und Sprachausgabe von einem Cloud-Anbieter oder von Modellen auf Ihrem Rechner kommen.',
          },
        ],
        items: [
          'Installieren Sie eine Desktop-App von der GitHub-Releases-Seite (Setup-EXE für Windows, PKG für macOS, DEB oder AppImage für Linux), fügen Sie die Erweiterung für Chrome oder Edge aus dem Store hinzu oder nutzen Sie laut Download-Seite des Herstellers die App für iOS oder Android.',
          'Wählen Sie einen Anbieter: Ihren eigenen API-Schlüssel, ein vorausbezahltes Kizuna-AI-Konto oder Modelle auf dem Gerät, die laut Hersteller weder Konto noch Schlüssel brauchen.',
          'Laut Hersteller gehen Meeting-Inhalte direkt von Ihrem Gerät zum gewählten Anbieter, und mit ausschließlich Modellen auf dem Gerät bleiben sie auf Ihrem Rechner; die Datenschutzseite nennt die Ausnahmen, darunter Online-Engines von Microsoft.',
          'Nutzungsstatistiken und Fehlerberichte gehen an PostHog, und die Datenschutzerklärung vom 21. November 2026 sagt, dass die Apps keinen Schalter zum Abschalten haben.',
          'PromptQuorum hat die App nicht getestet; Erkennungsgenauigkeit, Übersetzungsqualität, Latenz und Geschwindigkeit der Modelle auf dem Gerät sind daher nicht überprüft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Datenschutzseite sagt, dass Meeting-Inhalte mit Modellen auf dem Gerät Ihren Rechner nie verlassen, sobald die Modelle heruntergeladen sind. PromptQuorum hat den Netzwerkverkehr nicht untersucht und kann das daher nur als Angabe des Herstellers wiedergeben.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Überblick',
        content: [
          '**Sokuji ist eine App für Live-Sprachübersetzung von Kizuna AI Lab, veröffentlicht als Desktop-App für Windows, macOS und Linux sowie als Browser-Erweiterung für Chrome und Edge unter der Lizenz AGPL-3.0.**',
          'Sie wird offen auf [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji) entwickelt. Das Repository wurde im April 2025 angelegt; GitHub listet 13 Releases zwischen dem 19. November und dem 23. Dezember 2026, das neueste ist Version 0.59.0 vom 23. Dezember 2026, und der letzte Commit auf dem Hauptzweig stammt vom 23. Dezember 2026; die Entwicklung ist also aktiv, und es gilt keine Warnung vor einem verwaisten Projekt. Die Nutzungsbedingungen, zuletzt aktualisiert am 21. November 2026, nennen Kizuna AI Lab als Anbieter und unterliegen japanischem Recht, ausschließlicher Gerichtsstand sind die Gerichte in Tokio. Die Seite [Commerce Disclosure](https://sokuji.kizuna.ai/de/docs/commerce) des Herstellers, die der Hersteller als Angabe nach japanischem Recht bezeichnet und auf den 6. Oktober 2026 datiert, nennt Kizuna AI Lab als Betreiber und sagt, Anschrift und Telefonnummer würden auf Anfrage mitgeteilt; PromptQuorum hat keine veröffentlichte Firmenanschrift und keine Registernummer gefunden. Laut Hersteller ist der Konto-Server nicht quelloffen.',
          'Laut Hersteller sitzt Sokuji wie ein Mikrofon zwischen Ihnen und Ihrer Meeting-App: Ihre Sprache wird erkannt, übersetzt und in der anderen Sprache gesprochen oder als Untertitel angezeigt, und was die Gegenseite sagt, kommt als Untertitel oder vorgelesen zu Ihnen zurück. Ein Zwei-Wege-Modus erkennt, welche von zwei gewählten Sprachen gesprochen wird, und übersetzt in beide Richtungen. README und Dokumentation des Herstellers nennen OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI-kompatible Endpunkte, ein Kizuna-AI-Konto und die Inferenz auf dem Gerät („Local Inference“) als Möglichkeiten dafür. Laut den Release Notes brachte Version 0.51.0 eine Chronik („History“) mit Aufnahmen und Meeting-Notizen in die Desktop-App, und Version 0.59.0 einen eigenen Übersetzungsschalter für jede Seite.',
          'PromptQuorum hat die App nicht ausgeführt und weder Erkennungsgenauigkeit, Übersetzungsqualität, Latenz noch die Geschwindigkeit der Modelle auf dem Gerät geprüft.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'So bekommen Sie die App',
        content: [
          '**Sie können Sokuji als Desktop-App aus den Paketen auf der GitHub-Releases-Seite installieren oder die Erweiterung für Chrome oder Edge aus dem Store hinzufügen; die Download-Seite des Herstellers nennt beides und außerdem mobile Apps.**',
          'Das Release v0.59.0 listet eine Setup-EXE für Windows, PKG-Installer für macOS auf Apple Silicon und Intel, DEB-Pakete und AppImages für Linux auf x64 und arm64 sowie die Erweiterung als ZIP. Die Download-Seite sagt, der Windows-Installer sei über die SignPath Foundation codesigniert und die macOS-App signiert und notarisiert. Der Eintrag im Chrome Web Store zeigt Version 0.58.0, aktualisiert am 16. Dezember 2026.',
        ],
        columns: ['Plattform', 'Paket'],
        rows: [
          { 'Plattform': 'Windows', 'Paket': 'Setup-EXE (VB-CABLE separat installieren)' },
          { 'Plattform': 'macOS (Apple Silicon)', 'Paket': 'PKG' },
          { 'Plattform': 'macOS (Intel)', 'Paket': 'PKG (x64)' },
          { 'Plattform': 'Linux (x64, arm64)', 'Paket': 'DEB oder AppImage' },
          { 'Plattform': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=de)', 'Paket': 'Erweiterung aus dem Chrome Web Store' },
          { 'Plattform': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'Paket': 'Erweiterung aus Edge Add-ons' },
          { 'Plattform': '[iOS](https://apps.apple.com/de/app/id6829729599)', 'Paket': 'App Store; Version 1.7.1 laut Versionsdatei' },
          { 'Plattform': '[Android](https://sokuji.kizuna.ai/de/download)', 'Paket': 'APK 1.7.1 oder Google-Play-Closed-Test' },
        ],
        note: 'Laden Sie die App von der [GitHub-Releases-Seite](https://github.com/kizuna-ai-lab/sokuji/releases/latest) oder der [Download-Seite](https://sokuji.kizuna.ai/de/download) des Herstellers herunter. PromptQuorum hat keinen Installer und keine App ausgeführt und nicht geprüft, ob sie signiert oder notarisiert sind; diese Angaben stammen vom Hersteller.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        content: [
          '**Sokuji braucht für die Desktop-App Windows, macOS oder Linux, für die Erweiterung Chromium 116 oder neuer; PromptQuorum hat auf den Seiten des Herstellers kein Minimum für Arbeitsspeicher oder GPU gefunden.**',
          'Die Seite [Commerce Disclosure](https://sokuji.kizuna.ai/de/docs/commerce) des Herstellers nennt für die Desktop-App Windows 10 oder neuer, macOS 13 oder neuer und Linux (Ubuntu 20.04 oder neuer empfohlen) und führt außerdem eine stabile Breitbandverbindung und ein Mikrofon auf; seine Seite zu lokaler KI sagt, dass Modelle auf dem Gerät nach dem Download ohne Netzwerk funktionieren. Laut Download-Seite braucht das virtuelle Mikrofon unter Windows VB-CABLE, das separat installiert wird; unter macOS ist der Audiotreiber im Installer enthalten; unter Linux legt die App das virtuelle Mikrofon über PulseAudio oder PipeWire an und braucht pulseaudio-utils. Die Erweiterung funktioniert nur auf unterstützten Meeting-Seiten; für alles andere brauchen Sie die Desktop-App. Modelle auf dem Gerät werden einmal heruntergeladen, und laut Hersteller erkennt die App Ihre GPU und lädt das passende Engine-Paket. Laut App-Store-Eintrag braucht die iOS-App iOS 16.4 oder neuer; ein Minimum für Android hat PromptQuorum auf den gelesenen Seiten nicht gefunden. PromptQuorum hat weder Speicherbedarf noch Geschwindigkeit gemessen.',
        ],
        columns: ['Punkt', 'Angegebener Wert'],
        rows: [
          { 'Punkt': 'Desktop', 'Angegebener Wert': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (empfohlen)' },
          { 'Punkt': 'Erweiterung', 'Angegebener Wert': 'Chrome und Edge, Chromium 116 oder neuer' },
          { 'Punkt': 'iOS-App', 'Angegebener Wert': 'iOS 16.4 oder neuer (App-Store-Eintrag)' },
          { 'Punkt': 'Windows-Audio', 'Angegebener Wert': 'VB-CABLE, separat installiert' },
          { 'Punkt': 'Linux-Audio', 'Angegebener Wert': 'PulseAudio oder PipeWire, pulseaudio-utils' },
          { 'Punkt': 'Modelle auf dem Gerät', 'Angegebener Wert': 'Einmal geladen; keine teure GPU nötig (README)' },
          { 'Punkt': 'Speicher und GPU', 'Angegebener Wert': 'Kein Minimum gefunden' },
        ],
        note: 'Für die Übersetzung wird ein Anbieter gebraucht: Modelle auf dem Gerät, Ihr eigener API-Schlüssel oder ein Kizuna-AI-Konto. Laut Hersteller ist keiner davon zur Installation nötig, und für die Nutzung mit eigenem Schlüssel oder Modellen auf dem Gerät braucht es kein Konto.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Sokuji ist auf Live-Sprachübersetzung in Meetings ausgelegt; virtuelles Mikrofon, Untertitel und Anbieterauswahl ergänzen das.** Alle folgenden Punkte sind Angaben des Herstellers aus Website, README, Release Notes und App-Store-Eintrag.',
        ],
        items: [
          'Zwei-Wege-Übersetzung: Sie legen zwei Sprachen fest, und Sokuji erkennt, welche gesprochen wird, und übersetzt in beide Richtungen; die README ordnet diesen Modus Soniox zu und nennt mehr als 60 Sprachen, während die Website 35+ Übersetzungssprachen nennt und die README 99+ Sprachen für die Erkennung, 55+ für die Übersetzung und 53 für die Sprachsynthese aufführt; die Zahlen unterscheiden sich also je nach Quelle.',
          'Die eigene Stimme übersetzen: Die Gegenseite hört die Übersetzung über ein virtuelles Mikrofon in Zoom, Google Meet, Microsoft Teams, Discord oder jeder App, in der Sie ein Mikrofon wählen können.',
          'Übersetzen, was andere sagen: Die Erweiterung übersetzt den Ton des Meeting-Tabs, die Desktop-App den Systemton, als Live-Untertitel oder vorgelesen.',
          'Gespräch vor Ort und Untertitelmodus: Laut Website können zwei Personen an einem Computer je einen Ohrhörer tragen und nur die Übersetzung in ihre Sprache hören oder beide denselben Bildschirm als Untertitel lesen; der Untertitelmodus lässt sich teilen, damit die Gegenseite mitlesen kann.',
          'Chronik und Notizen (Desktop): Laut Release Notes wird jede Sitzung mit Transkript, Übersetzungen und Aufnahme auf Ihrem Computer gespeichert, lässt sich durchsuchen und exportieren, und Notizen mit Themen, Entscheidungen und Aufgaben lassen sich mit Ihrem eigenen OpenAI-Schlüssel oder von Kizuna AI aus Ihrem Guthaben erstellen; anderswo gemachte Aufnahmen lassen sich über Soniox importieren.',
          'Version 0.59.0: Laut ihren Release Notes ein eigener Übersetzungsschalter für das, was Sie sagen, und das, was die Gegenseite sagt, sowie eine optionale Prüfung „Review before speaking“, die jeden übersetzten Satz zurückhält, bis Sie „Send“ oder „Skip“ wählen; sie ist standardmäßig aus.',
          'Modelle auf dem Gerät: Laut README 44 Modelle für Spracherkennung, 75 für Übersetzung und 137 für Sprachsynthese, darunter Erkennung der Whisper-Familie, Opus-MT-Sprachpaare, mehrsprachige Sprachmodelle wie Qwen und TranslateGemma sowie Engines wie Piper und Coqui; sie laufen über WASM und WebGPU.',
          'Cloud-Anbieter: Die README-Tabelle nennt OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, OpenAI-kompatible Endpunkte (nur Desktop) und ein Kizuna-AI-Konto, und die Website spricht von mehr als zehn Anbietern; Datenschutzerklärung und Release Notes nennen außerdem Qwen LiveTranslate und Gemini Transcribe. Die README führt Stimmklonen für Palabra.ai, Doubao AST 2.0 und Soniox auf.',
          'Audiowerkzeuge: KI-Rauschunterdrückung, Echounterdrückung und eine Durchleitung, um die eigene Stimme mitzuhören.',
          'Oberfläche: 30 Oberflächensprachen, ein einfacher Modus für die Einrichtung und ein erweiterter Modus mit Wellenformanzeige.',
          'Mobil: Laut App-Store-Eintrag zeigt die iOS-App Live-Untertitel, hat einen Modus für Gespräche vor Ort, kann Untertitel über anderen Apps einblenden und bucht die Kosten der Sitzungen von Ihrem Kontoguthaben ab; PromptQuorum hat sie nicht installiert.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Wer ein Meeting übersetzt, sendet die Sprache anderer Personen an den gewählten Anbieter, und beim Stimmklonen wird die Stimme einer Person verarbeitet. Informieren Sie die Teilnehmenden vorab, prüfen Sie die Regeln Ihres Arbeitgebers und der Meeting-Plattform und holen Sie die Einwilligung ein, bevor Sie die Stimme einer Person klonen. Dies sind allgemeine Informationen, keine Rechtsberatung.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Laut Hersteller gehen Meeting-Inhalte direkt von Ihrem Gerät zum gewählten KI-Anbieter, nie über Kizuna AI, und mit ausschließlich Modellen auf dem Gerät bleiben sie auf Ihrem Rechner; PromptQuorum hat den Netzwerkverkehr nicht untersucht und kann das nicht bestätigen.**',
          'Die Datenschutzerklärung, zuletzt aktualisiert am 21. November 2026, nennt die Ausnahmen. Mit einem Kizuna-AI-Konto läuft eine für das Stimmklonen aufgenommene Stimmprobe über den Server des Herstellers zu Soniox und wird danach verworfen; der Transkripttext einer Sitzung, für die Kizuna AI Meeting-Notizen schreibt, läuft über den Server zu OpenAI und wird nicht gespeichert; und eine Aufnahme, die Kizuna AI in der Chronik transkribiert, läuft über den Server zu Soniox und wird nicht gespeichert, wobei ein Datensatz zum Auftrag für die Abrechnung bleibt. Ohne Konto nutzen Sie Ihren eigenen Schlüssel oder Modelle auf dem Gerät. Laut der Erklärung nutzt die mobile App Soniox über ein Kizuna-AI-Konto und fragt um Erlaubnis, bevor sie erstmals Sprache sendet.',
          'Die „Online“-Engines der lokalen Inferenz, Edge TTS für Sprache und Bing Translator, laufen nicht auf Ihrem Rechner. Laut Hersteller werden sie automatisch genutzt, wenn kein Modell auf dem Gerät bereit ist oder wenn Sie sie wählen, und der zu sprechende oder zu übersetzende Text geht dann an Microsoft. Weitere Verbindungen ohne Meeting-Inhalte sind Modell-Downloads, Update-Prüfungen, Latenzmessungen gegenüber dem genutzten Soniox- oder Qwen-Dienst sowie Nutzungsstatistiken und Fehlerberichte. Die Erklärung nennt Soniox-Regionen in den USA, der Europäischen Union, Japan und Indien und sagt, dass Daten auch in Festlandchina verarbeitet werden können, wenn Sie für Qwen die Region Peking wählen oder Volcengine nutzen.',
          'Nutzungsstatistiken und Fehlerberichte gehen laut Hersteller an PostHog in den USA und werden nach der Anmeldung mit Konto-ID, E-Mail-Adresse und Namen verknüpft; die Erklärung sagt, es gebe derzeit keinen Schalter in der App, um sie abzuschalten. Ein Kizuna-AI-Konto speichert E-Mail-Adresse, Anmeldeprotokolle, Guthaben und Nutzung sowie von Stripe erhaltene Zahlungsdaten; der Hersteller gibt an, Daten weder zu verkaufen oder zu vermieten noch Modelle damit zu trainieren.',
          'Laut Hersteller ist der Quellcode von Desktop-App und Erweiterung unter AGPL-3.0 auf GitHub öffentlich, sodass sich dieser Teil des Datenflusses einsehen lässt. PromptQuorum fand am 23. Dezember 2026 keinen öffentlichen Quellcode für die mobilen Apps oder den Konto-Server und hat keinen Code untersucht; laut Hersteller ist der Konto-Server nicht quelloffen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        content: [
          '**Sokuji passt zu Personen, die über Sprachgrenzen hinweg sprechen und eine Übersetzung in den Meeting-Apps wünschen, die sie ohnehin nutzen.**',
        ],
        items: [
          'Personen in zweisprachigen Meetings, die möchten, dass die Gegenseite über ein virtuelles Mikrofon eine übersetzte Stimme hört, in jeder App und nicht nur im Browser.',
          'Zuhörer bei Vorlesungen, Vorträgen oder Videos, die live übersetzte Untertitel des Gehörten wünschen.',
          'Vortragende, deren Publikum übersetzte Untertitel des eigenen Vortrags lesen soll.',
          'Datenschutzbewusste Nutzer, die laut Hersteller Spracherkennung, Übersetzung und Sprachausgabe ohne Schlüssel auf dem eigenen Gerät ausprobieren möchten.',
          'Leser, die eine App bevorzugen, deren Code unter AGPL-3.0 öffentlich ist.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was PromptQuorum nicht überprüfen konnte',
        content: [
          '**Sokuji passt in manchen Situationen schlecht, und mehrere Angaben sind nicht überprüft.**',
        ],
        items: [
          'Nicht geeignet: Situationen, in denen eine Fehlübersetzung zählt. Die Seite des Herstellers sagt selbst, ein großes gehostetes Modell sei bei Genauigkeit und Latenz Modellen auf dem Gerät noch voraus, und für ein folgenreiches Gespräch werde man wohl eines davon wollen; seine Nutzungsbedingungen sagen, Übersetzungen könnten Fehler enthalten und sollten für kritische Kommunikation, Rechtsdokumente, medizinische Informationen oder sicherheitskritische Anwendungen nicht allein herangezogen werden.',
          'Nicht geeignet: wer Nutzungsstatistiken abgeschaltet haben muss. Die Datenschutzerklärung vom 21. November 2026 sagt, es gebe derzeit keine Einstellung in der App, um sie zu deaktivieren.',
          'Nicht überprüft: Erkennungsgenauigkeit, Übersetzungsqualität, Latenz und Geschwindigkeit der Modelle auf dem Gerät auf üblichen Laptops. PromptQuorum hat die App nicht ausgeführt.',
          'Nicht überprüft: die Angabe, dass mit Modellen auf dem Gerät nichts das Gerät verlässt, neben den Online-Engines von Microsoft, Modell-Downloads, Update-Prüfungen und Nutzungsstatistiken; PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          'Nicht überprüft: ob der Windows-Installer codesigniert und die macOS-App notarisiert ist; das sind Angaben des Herstellers, und die gelesene Projektseite der SignPath Foundation führt Sokuji als Projekt auf, sagt aber nichts zu einem bestimmten Installer.',
          'Unklar: Im Repository liegt noch eine Datenschutzdatei für die Erweiterung vom 3. Juni 2025, die Analysen als Opt-in mit Schalter in der App beschreibt, während die aktuelle Erklärung sagt, es gebe keinen Schalter; PromptQuorum behandelt die aktuelle Erklärung als maßgeblich.',
          'Nicht überprüft: die mobilen Apps. Die Download-Seite des Herstellers und der App Store nennen sie, die README-Plattformliste führt aber nur Desktop und Browser auf, und PromptQuorum hat die mobilen Apps nicht installiert.',
          'Nicht überprüft: Firmendetails über den Namen Kizuna AI Lab hinaus (laut Seite Commerce Disclosure wird die Anschrift auf Anfrage mitgeteilt; keine Registernummer gefunden) sowie unabhängige Tests: Der Eintrag im Chrome Web Store, die SourceForge-Spiegelseite und ein Substack-Beitrag, gelesen am 23. Dezember 2026, enthalten keinen praktischen Test, und der Chrome-Eintrag zeigt 4,6 Sterne aus 8 Bewertungen.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji im Vergleich zu Alternativen',
        itemHeadings: true,
        content: [
          '**Sokuji überschneidet sich mit Werkzeugen, die Sprache transkribieren oder untertiteln, ist aber für Live-Übersetzung in Meetings gebaut; PromptQuorum hat es nicht praktisch mit ihnen verglichen.** Die folgenden Werkzeuge stehen im Verzeichnis und werden anhand ihrer eigenen Rezensionen beschrieben.',
          'Meeting-Plattformen bieten auch eigene Übersetzung. Laut der [Support-Seite von Microsoft](https://support.microsoft.com/de-de/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) gehören live übersetzte Untertitel in Teams-Meetings zu Teams Premium und Microsoft Copilot, und die [Support-Seite von Google](https://support.google.com/meet/answer/10964115?hl=de) nennt bestimmte Google-Workspace-Editionen für übersetzte Untertitel in Meet; beide wurden am 23. Dezember 2026 gelesen. Sokuji ist eine eigene App, daher hat PromptQuorum es nicht mit diesen Funktionen verglichen.',
        ],
        columns: ['Werkzeug', 'In Quellen genannt'],
        rows: [
          { 'Werkzeug': 'Sokuji', 'In Quellen genannt': 'AGPL-3.0; Desktop, Browser, mobil; Live-Übersetzung beidseitig' },
          { 'Werkzeug': '[Buzz](/de/power-local-llm/buzz-captions-review)', 'In Quellen genannt': 'MIT; Mac/Windows/Linux; lokale Whisper-Transkription' },
          { 'Werkzeug': '[Sablate](/de/power-local-llm/sablate-review)', 'In Quellen genannt': 'Closed Source; Windows/Mac; Untertitel und Übersetzung' },
          { 'Werkzeug': '[Minutes](/de/power-local-llm/minutes-review)', 'In Quellen genannt': 'MIT; Mac/Windows; Meeting-Notizen aus Transkription' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Funktioniert Sokuji offline?',
            a: 'Laut Hersteller ja, sobald die Modelle auf dem Gerät heruntergeladen sind: Erkennung, Übersetzung und Sprachausgabe laufen dann ohne Netzwerk auf Ihrem Rechner. Laut Datenschutzseite brauchen die „Online“-Engines Edge TTS und Bing Translator das Netzwerk und senden Text an Microsoft, und die App baut weiterhin Verbindungen für Updates und Statistiken auf. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Ist Sokuji kostenlos?',
            a: 'Laut Hersteller ist die App kostenlos und quelloffen unter AGPL-3.0, und Modelle auf dem Gerät kosten nichts. Cloud-Anbieter rechnen bei eigenem Schlüssel selbst ab. Ein Kizuna-AI-Konto nutzt ein vorausbezahltes Guthaben in US-Dollar; die Seite Commerce Disclosure und die Bedingungen, gelesen am 23. Dezember 2026, nennen Aufladungen von 5 bis 100 US-Dollar mit einem Jahr Gültigkeit, sagen, dass Erstattungsanträge für nicht genutztes Guthaben binnen 14 Tagen nach dem Kauf gestellt werden können und eine Bearbeitungsgebühr anfallen kann, sagen, dass Aktionsguthaben nicht erstattet wird, und nennen ein Testguthaben mit sieben Tagen Gültigkeit. PromptQuorum hat kein Konto angelegt.',
          },
          {
            q: 'Mit welchen Meeting-Apps funktioniert Sokuji?',
            a: 'Die Desktop-App meldet sich als Mikrofon an, sodass jede App, in der Sie ein Mikrofon wählen können, sie nutzen kann. Laut Download-Seite ist die Erweiterung für Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town und Yandex Telemost gebaut.',
          },
          {
            q: 'Schickt Sokuji meine Meetings an Kizuna AI?',
            a: 'Laut Hersteller nein: Meeting-Inhalte gehen direkt zum gewählten Anbieter. Die genannten Ausnahmen sind Stimmproben zum Klonen, Transkripte für Meeting-Notizen und in der Chronik transkribierte Aufnahmen bei einem Kizuna-AI-Konto; sie laufen über den Server des Herstellers und werden nicht gespeichert. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
          {
            q: 'Kann ich Nutzungsstatistiken abschalten?',
            a: 'Die Datenschutzerklärung vom 21. November 2026 sagt, es gebe derzeit keinen Schalter in der App, um sie abzuschalten. Eine ältere Datenschutzdatei im Repository beschreibt ein Opt-out; prüfen Sie daher die Einstellung in der App, bevor Sie sich auf eine der beiden Angaben verlassen.',
          },
          {
            q: 'Wie oft wird Sokuji aktualisiert?',
            a: 'GitHub listet 13 Releases zwischen dem 19. November und dem 23. Dezember 2026, von Version 0.51.0 bis 0.59.0, die am 23. Dezember 2026 veröffentlicht wurde; der letzte Commit auf dem Hauptzweig stammt ebenfalls vom 23. Dezember 2026.',
          },
          {
            q: 'Auf welchen Systemen läuft Sokuji?',
            a: 'Laut der Seite „Commerce Disclosure“ des Herstellers braucht die Desktop-App Windows 10 oder neuer, macOS 13 oder neuer oder Linux (Ubuntu 20.04 oder neuer empfohlen). Die Erweiterung für Chrome und Edge braucht Chromium 116 oder neuer, und laut App-Store-Eintrag die iOS-App iOS 16.4 oder neuer. PromptQuorum hat kein Minimum für Arbeitsspeicher oder GPU gefunden und weder Speicherverbrauch noch Geschwindigkeit gemessen.',
          },
          {
            q: 'Brauche ich für Sokuji ein Konto oder einen API-Schlüssel?',
            a: 'Laut Hersteller ist für die Nutzung mit eigenem API-Schlüssel oder mit Modellen auf dem Gerät kein Konto nötig, und für die bloße Installation ist keines von beidem erforderlich. Zum Übersetzen brauchen Sie eine von drei Quellen: Modelle auf dem Gerät, Ihren eigenen API-Schlüssel für einen Cloud-Anbieter oder ein vorausbezahltes Kizuna-AI-Konto.',
          },
          {
            q: 'Welche Übersetzungsanbieter unterstützt Sokuji?',
            a: 'Die README und die Dokumentation des Herstellers nennen OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI-kompatible Endpunkte (nur Desktop), ein Kizuna-AI-Konto und lokale Inferenz auf dem Gerät. Stimmklonen wird für Palabra.ai, Doubao AST 2.0 und Soniox aufgeführt. Laut Hersteller gehen Meeting-Inhalte dann an den von Ihnen gewählten Anbieter.',
          },
          {
            q: 'Was macht der Zwei-Wege-Modus?',
            a: 'Laut Hersteller stellen Sie zwei Sprachen ein, und Sokuji erkennt, welche gesprochen wird, und übersetzt in beide Richtungen, als übersetzte Stimme oder als Live-Untertitel. Die README ordnet diesen Modus Soniox zu und nennt mehr als 60 Sprachen. PromptQuorum hat weder die Spracherkennung noch die Übersetzungsqualität getestet.',
          },
          {
            q: 'Braucht Sokuji zusätzliche Audio-Software?',
            a: 'Laut Download-Seite braucht das virtuelle Mikrofon unter Windows VB-CABLE, das separat installiert wird; unter macOS liegt der Audiotreiber dem Installer bei; unter Linux erzeugt die App das virtuelle Mikrofon über PulseAudio oder PipeWire und benötigt pulseaudio-utils. Die Erweiterung funktioniert nur auf unterstützten Meeting-Seiten, für andere Apps brauchen Sie die Desktop-App.',
          },
          {
            q: 'Wie gut sind die Modelle auf dem Gerät im Vergleich zu Cloud-Modellen?',
            a: 'PromptQuorum hat das nicht gemessen. Die Local-AI-Seite des Herstellers sagt selbst, dass ein großes gehostetes Modell bei Genauigkeit und Latenz noch vor den Modellen auf dem Gerät liegt und dass Sie für ein wichtiges Gespräch wahrscheinlich eines wollen. Modelle auf dem Gerät werden einmal heruntergeladen und brauchen laut README keine teure GPU.',
          },
          {
            q: 'Wo liegt das Sokuji-GitHub-Repository, und wo lade ich Sokuji herunter?',
            a: 'Der Code liegt laut Repository unter AGPL-3.0 auf github.com/kizuna-ai-lab/sokuji. Die Download-Seite des Herstellers und die GitHub-Releases-Seite listen die Desktop-Installer, die Erweiterung gibt es im Chrome Web Store und bei Edge Add-ons, und die Download-Seite nennt außerdem mobile Apps. PromptQuorum hat keine davon ausgeführt.',
          },
          {
            q: 'Gibt es Sokuji als mobile App?',
            a: 'Laut Download-Seite und Versionsdatei des Herstellers ja: eine iOS-App im App Store und eine Android-App als APK oder Google-Play-Closed-Test, beide in Version 1.7.1 am 23. Dezember 2026. Die README-Plattformliste führt nur Desktop und Browser auf, und PromptQuorum hat die mobilen Apps nicht installiert.',
          },
          {
            q: 'Was bedeutet der Name Sokuji?',
            a: 'Die README schreibt den Namen als 即時 und nennt Sokuji das Vorzeigewerkzeug des Herstellers für Echtzeit-Kommunikation über Sprachgrenzen hinweg. Den Namen Kizuna des Herstellers erklärt sie als „Band“ auf Japanisch. Eine weitere Definition hat PromptQuorum auf den gelesenen Seiten nicht gefunden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**Sokuji ist einen Blick wert, wenn Sie zweisprachige Meetings führen und eine Live-Übersetzung in beide Richtungen per Desktop-App oder Browser-Erweiterung möchten, mit der Wahl zwischen Cloud-Anbietern und laut Hersteller Modellen auf dem Gerät.**',
          'Auf dem Papier deckt es viel ab: ein virtuelles Mikrofon für jede App, Untertitel, laut Hersteller die Erkennung der gesprochenen Sprache in beide Richtungen, mehrere Cloud-Anbieter, lokale Modelle, eine Chronik mit Notizen am Desktop und eine offene Codebasis. Die Entwicklung ist aktiv, mit 13 Releases zwischen dem 19. November und dem 23. Dezember 2026.',
          'Die Kompromisse sind real: Der Hersteller selbst sagt, die Qualität auf dem Gerät liege hinter großen gehosteten Modellen, die aktuelle Erklärung sagt, Nutzungsstatistiken ließen sich in der App nicht abschalten, und PromptQuorum hat nichts getestet. Probieren Sie es in einem Gespräch ohne viel Gewicht aus und prüfen Sie Erkennung und Übersetzung in beiden Sprachen, bevor Sie sich darauf verlassen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Sokuji-Website](https://sokuji.kizuna.ai/de) — Funktionen und Einsatzszenarien, gelesen am 23. Dezember 2026.',
          '[Download-Seite](https://sokuji.kizuna.ai/de/download) — Plattformen, Installationsvoraussetzungen und Angaben zur Signierung, gelesen am 23. Dezember 2026.',
          '[Versionsdatei der mobilen Apps](https://sokuji.kizuna.ai/mobile/version.json) — Versionen und Installationswege der mobilen Apps, gelesen am 23. Dezember 2026.',
          '[Seite zu lokaler KI](https://sokuji.kizuna.ai/de/local-ai) — Modelle auf dem Gerät und der Vergleich des Herstellers mit Cloud-Modellen, gelesen am 23. Dezember 2026.',
          '[Datenschutz-Zusammenfassung](https://sokuji.kizuna.ai/de/privacy) — wohin Meeting-Inhalte gehen, gelesen am 23. Dezember 2026.',
          '[Datenschutzerklärung](https://sokuji.kizuna.ai/de/docs/privacy) — erhobene Daten und Speicherdauer, zuletzt aktualisiert am 21. November 2026, gelesen am 23. Dezember 2026.',
          '[Nutzungsbedingungen](https://sokuji.kizuna.ai/de/docs/terms) — Anbieter, Guthaben, anwendbares Recht und Gerichtsstand, zuletzt aktualisiert am 21. November 2026, gelesen am 23. Dezember 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/de/docs/commerce) — Betreiber, Bedingungen des Guthabens und Systemanforderungen, vom Hersteller als Angabe nach japanischem Recht bezeichnet und auf den 6. Oktober 2026 datiert, gelesen am 23. Dezember 2026.',
          '[GitHub-Repository](https://github.com/kizuna-ai-lab/sokuji) — Lizenz, Erstellungsdatum und letzter Commit, gelesen am 23. Dezember 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — Funktionen, Anbieter, Modellzahlen, Installation und Datenschutzhinweise, gelesen am 23. Dezember 2026.',
          '[GitHub Releases](https://github.com/kizuna-ai-lab/sokuji/releases) — Release-Daten, Pakete zu v0.59.0 und Release Notes zu v0.51.0 und v0.59.0, gelesen am 23. Dezember 2026.',
          '[Ältere Datenschutzdatei](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — Datenschutzerklärung der Erweiterung vom 3. Juni 2025, gelesen am 23. Dezember 2026.',
          '[Projektseite der SignPath Foundation](https://signpath.org/projects/sokuji) — führt Sokuji als Projekt für Code-Signierung auf, gelesen am 23. Dezember 2026.',
          '[Eintrag im Chrome Web Store](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=de) — Version der Erweiterung, Aktualisierungsdatum und Bewertung, gelesen am 23. Dezember 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/de/app/id6829729599) — Beschreibung der iOS-App, Anforderungen und Versionsverlauf, gelesen am 23. Dezember 2026.',
          '[Microsoft-Support: Live-Untertitel in Teams](https://support.microsoft.com/de-de/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — Lizenzen für übersetzte Untertitel, gelesen am 23. Dezember 2026.',
          '[Google-Support: übersetzte Untertitel in Meet](https://support.google.com/meet/answer/10964115?hl=de) — Workspace-Editionen für übersetzte Untertitel, gelesen am 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lokale Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Text-to-Speech, Speech-to-Text und Sprachagenten nebeneinander.',
          '[Buzz-Rezension](/de/power-local-llm/buzz-captions-review) — lokale Whisper-Transkription auf dem Desktop.',
          '[Sablate-Rezension](/de/power-local-llm/sablate-review) — Untertitel und Übersetzung für Video unter Windows und Mac.',
          '[Minutes-Rezension](/de/power-local-llm/minutes-review) — Meeting-Notizen aus Transkription, kostenlos und quelloffen.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-fr.webp',
    title: 'Avis sur Sokuji : traduction vocale en direct dans les deux sens pour vos réunions',
    seoTitle: 'Avis sur Sokuji : traduction vocale en direct en réunion',
    intro:
      'Sokuji 0.59.0 est une application de bureau et une extension Chrome et Edge, à code source ouvert, qui traduit la parole en direct dans les deux sens pour des réunions bilingues ; la page de téléchargement de l’éditeur mentionne aussi une application mobile. Elle fonctionne avec des fournisseurs d’IA cloud ou, selon l’éditeur, avec des modèles de reconnaissance, de traduction et de synthèse vocale exécutés sur votre propre appareil. La licence est AGPL-3.0. Cet avis s’appuie sur le site officiel, le dépôt GitHub et ses versions, les pages de confidentialité et de conditions d’utilisation ainsi que la fiche de l’App Store, lus le 23 décembre 2026. PromptQuorum n’a pas testé l’application.',
    metaDescription:
      'Sokuji : appli open source de traduction vocale en direct pour réunions bilingues, cloud ou sur l’appareil. Ce que dit l’éditeur, ce qui reste ouvert.',
    twitterDescription:
      'Sokuji : appli open source de traduction vocale en direct pour réunions bilingues, en application de bureau, extension Chrome et Edge et, selon l’éditeur, sur mobile. Ce que dit l’éditeur.',
    audience:
      'Personnes en réunion ou en appel bilingue, équipes qui veulent des sous-titres en direct dans une autre langue, et utilisateurs soucieux de leur vie privée qui veulent essayer la reconnaissance, la traduction et la synthèse vocale sur l’appareil',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis sur Sokuji',
    targetKeywords: [
      'avis sur Sokuji',
      'application de traduction vocale en direct',
      'traduction de réunion en temps réel',
      'traduction vocale hors ligne',
      'traducteur à micro virtuel',
      'traducteur en direct open source',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji est une application open source qui traduit la parole en direct dans les deux sens en réunion bilingue, avec des IA cloud ou, selon l’éditeur, des modèles sur l’appareil.** Selon l’éditeur, elle tourne sur ordinateur, Chrome et Edge, et est gratuite. PromptQuorum ne l’a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'Qu’est-ce que Sokuji et à qui s’adresse-t-il ?',
        answer:
          'Sokuji est une application de traduction vocale en direct pour les réunions, développée ouvertement sur GitHub par Kizuna AI Lab. Elle convient à celles et ceux qui parlent par-delà une barrière de langue et veulent une voix traduite ou des sous-titres dans les applications qu’ils utilisent déjà.',
        bullets: [
          'Sous licence AGPL-3.0 ; selon l’éditeur, l’application est gratuite et les modèles sur l’appareil ne demandent ni compte ni clé d’API.',
          'Selon l’éditeur, un mode bidirectionnel détecte laquelle de deux langues choisies est parlée et traduit dans les deux sens, en voix traduite ou en sous-titres en direct.',
          'Selon l’éditeur, l’application fonctionne avec des fournisseurs cloud comme OpenAI, Google Gemini, Soniox, Palabra.ai et Doubao AST 2.0, ou avec des modèles sur l’appareil ; l’usage cloud est facturé par le fournisseur ou depuis un solde Kizuna AI prépayé.',
          'Selon l’éditeur, l’application de bureau joue le rôle de micro virtuel sous Windows, macOS et Linux ; l’extension Chrome et Edge fonctionne sur les sites de réunion pris en charge ; la page de téléchargement de l’éditeur mentionne aussi des applications iOS et Android.',
          'La version 0.59.0 est sortie le 23 décembre 2026 et le dernier commit sur la branche principale date du 23 décembre 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Présentation', anchor: 'overview' },
      { label: 'Comment l’obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce que PromptQuorum n’a pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Sokuji est une application à code source ouvert qui traduit la parole en direct dans les deux sens pour des réunions bilingues, avec des fournisseurs d’IA cloud ou, selon l’éditeur, des modèles qui tournent sur votre propre appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez un interprète entre vous et votre application de réunion : Sokuji écoute, traduit, puis prononce le résultat par un micro virtuel ou l’affiche en sous-titres. Vous choisissez si la reconnaissance, la traduction et la synthèse vocale viennent d’un fournisseur cloud ou de modèles sur votre ordinateur.',
          },
        ],
        items: [
          'Installez une application de bureau depuis la page des versions GitHub (installateur EXE pour Windows, PKG pour macOS, DEB ou AppImage pour Linux), ajoutez l’extension Chrome ou Edge depuis la boutique, ou, selon la page de téléchargement de l’éditeur, utilisez l’application iOS ou Android.',
          'Choisissez un fournisseur : votre propre clé d’API, un compte Kizuna AI prépayé ou des modèles sur l’appareil qui, selon l’éditeur, ne demandent ni compte ni clé.',
          'Selon l’éditeur, le contenu des réunions va directement de votre appareil au fournisseur choisi, et avec des modèles sur l’appareil uniquement il reste sur votre ordinateur ; la page de confidentialité cite les exceptions, dont les moteurs en ligne de Microsoft.',
          'Les statistiques d’usage et les rapports d’erreur vont à PostHog, et la politique de confidentialité du 21 novembre 2026 indique que les applications n’ont pas d’interrupteur pour les désactiver.',
          'PromptQuorum n’a pas testé l’application ; la précision de reconnaissance, la qualité de traduction, la latence et la vitesse des modèles sur l’appareil ne sont donc pas vérifiées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La page de confidentialité indique qu’avec des modèles sur l’appareil, le contenu des réunions ne quitte jamais votre ordinateur une fois les modèles téléchargés. PromptQuorum n’a pas examiné le trafic réseau et ne peut donc que rapporter cette affirmation de l’éditeur.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Présentation',
        content: [
          '**Sokuji est une application de traduction vocale en direct de Kizuna AI Lab, publiée en application de bureau pour Windows, macOS et Linux et en extension de navigateur pour Chrome et Edge, sous licence AGPL-3.0.**',
          'Elle est développée ouvertement sur [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji). Le dépôt a été créé en avril 2025 ; GitHub liste 13 versions entre le 19 novembre et le 23 décembre 2026, la plus récente étant la version 0.59.0 du 23 décembre 2026, et le dernier commit sur la branche principale date du 23 décembre 2026 ; le développement est donc actif et aucun avertissement de projet abandonné ne s’applique. Les conditions d’utilisation, mises à jour le 21 novembre 2026, désignent Kizuna AI Lab comme fournisseur et sont régies par le droit japonais, avec compétence exclusive des tribunaux de Tokyo. La page [Commerce Disclosure](https://sokuji.kizuna.ai/fr/docs/commerce) de l’éditeur, que celui-ci présente comme une mention au titre du droit japonais et date du 6 octobre 2026, nomme Kizuna AI Lab comme exploitant et indique que l’adresse et le numéro de téléphone sont communiqués sur demande ; PromptQuorum n’a trouvé ni adresse d’entreprise publiée ni numéro d’immatriculation. Selon l’éditeur, le serveur de comptes n’est pas open source.',
          'Selon l’éditeur, Sokuji se place comme un micro entre vous et votre application de réunion : votre voix est reconnue, traduite et prononcée dans l’autre langue ou affichée en sous-titres, et ce que dit l’autre partie revient vers vous en sous-titres ou lu à voix haute. Un mode bidirectionnel détecte laquelle de deux langues choisies est parlée et traduit dans les deux sens. Le README et la documentation de l’éditeur citent OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, des points d’accès compatibles OpenAI, un compte Kizuna AI et l’inférence sur l’appareil (« Local Inference ») comme moyens d’y parvenir. Selon les notes de version, la version 0.51.0 a ajouté à l’application de bureau un historique (« History ») avec enregistrements et notes de réunion, et la version 0.59.0 un interrupteur de traduction distinct pour chaque côté.',
          'PromptQuorum n’a pas exécuté l’application et n’a vérifié ni la précision de reconnaissance, ni la qualité de traduction, ni la latence, ni la vitesse des modèles sur l’appareil.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Comment l’obtenir',
        content: [
          '**Vous pouvez installer Sokuji en application de bureau à partir des paquets de la page des versions GitHub, ou ajouter l’extension Chrome ou Edge depuis la boutique ; la page de téléchargement de l’éditeur mentionne les deux et aussi des applications mobiles.**',
          'La version v0.59.0 liste un installateur EXE pour Windows, des installateurs PKG pour macOS sur Apple Silicon et Intel, des paquets DEB et des AppImage pour Linux en x64 et arm64, ainsi que l’extension en ZIP. La page de téléchargement indique que l’installateur Windows est signé via la SignPath Foundation et que l’application macOS est signée et notarisée. La fiche du Chrome Web Store affiche la version 0.58.0, mise à jour le 16 décembre 2026.',
        ],
        columns: ['Plateforme', 'Paquet'],
        rows: [
          { 'Plateforme': 'Windows', 'Paquet': 'Installateur EXE (VB-CABLE à part)' },
          { 'Plateforme': 'macOS (Apple Silicon)', 'Paquet': 'PKG' },
          { 'Plateforme': 'macOS (Intel)', 'Paquet': 'PKG (x64)' },
          { 'Plateforme': 'Linux (x64, arm64)', 'Paquet': 'DEB ou AppImage' },
          { 'Plateforme': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=fr)', 'Paquet': 'Extension du Chrome Web Store' },
          { 'Plateforme': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'Paquet': 'Extension d’Edge Add-ons' },
          { 'Plateforme': '[iOS](https://apps.apple.com/fr/app/id6829729599)', 'Paquet': 'App Store ; version 1.7.1 selon le fichier de version' },
          { 'Plateforme': '[Android](https://sokuji.kizuna.ai/fr/download)', 'Paquet': 'APK 1.7.1 ou test fermé Google Play' },
        ],
        note: 'Téléchargez l’application depuis la [page des versions GitHub](https://github.com/kizuna-ai-lab/sokuji/releases/latest) ou la [page de téléchargement](https://sokuji.kizuna.ai/fr/download) de l’éditeur. PromptQuorum n’a exécuté aucun installateur ni aucune application et n’a pas vérifié s’ils sont signés ou notarisés ; ces indications viennent de l’éditeur.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**Sokuji demande Windows, macOS ou Linux pour l’application de bureau et Chromium 116 ou plus récent pour l’extension ; PromptQuorum n’a trouvé aucun minimum de mémoire ou de GPU sur les pages de l’éditeur.**',
          'La page [Commerce Disclosure](https://sokuji.kizuna.ai/fr/docs/commerce) de l’éditeur indique pour l’application de bureau Windows 10 ou plus récent, macOS 13 ou plus récent et Linux (Ubuntu 20.04 ou plus récent recommandé), et ajoute une connexion haut débit stable et un microphone ; sa page sur l’IA locale précise que les modèles sur l’appareil fonctionnent sans réseau après le téléchargement. Selon la page de téléchargement, le micro virtuel demande VB-CABLE sous Windows, installé séparément ; sous macOS, le pilote audio est inclus dans l’installateur ; sous Linux, l’application crée le micro virtuel via PulseAudio ou PipeWire et demande pulseaudio-utils. L’extension ne fonctionne que sur les sites de réunion pris en charge ; pour tout le reste, il faut l’application de bureau. Les modèles sur l’appareil se téléchargent une fois et, selon l’éditeur, l’application détecte votre GPU et charge le paquet de moteur adapté. Selon la fiche de l’App Store, l’application iOS demande iOS 16.4 ou plus récent ; PromptQuorum n’a trouvé aucun minimum pour Android sur les pages lues. PromptQuorum n’a mesuré ni la mémoire utilisée ni la vitesse.',
        ],
        columns: ['Élément', 'Valeur indiquée'],
        rows: [
          { 'Élément': 'Bureau', 'Valeur indiquée': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (recommandé)' },
          { 'Élément': 'Extension', 'Valeur indiquée': 'Chrome et Edge, Chromium 116 ou plus récent' },
          { 'Élément': 'Application iOS', 'Valeur indiquée': 'iOS 16.4 ou plus récent (fiche App Store)' },
          { 'Élément': 'Audio Windows', 'Valeur indiquée': 'VB-CABLE, installé à part' },
          { 'Élément': 'Audio Linux', 'Valeur indiquée': 'PulseAudio ou PipeWire, pulseaudio-utils' },
          { 'Élément': 'Modèles sur l’appareil', 'Valeur indiquée': 'Téléchargés une fois ; pas de GPU coûteux (README)' },
          { 'Élément': 'Mémoire et GPU', 'Valeur indiquée': 'Aucun minimum trouvé' },
        ],
        note: 'Il faut un fournisseur pour traduire : des modèles sur l’appareil, votre propre clé d’API ou un compte Kizuna AI. Selon l’éditeur, aucun n’est requis pour installer l’application, et ni compte ni clé n’est nécessaire avec votre propre clé ou des modèles sur l’appareil.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**Sokuji est conçu pour la traduction vocale en direct en réunion ; micro virtuel, sous-titres et choix du fournisseur s’y ajoutent.** Tous les points suivants sont des affirmations de l’éditeur tirées du site, du README, des notes de version et de la fiche de l’App Store.',
        ],
        items: [
          'Traduction bidirectionnelle : vous fixez deux langues, et Sokuji détecte laquelle est parlée et traduit dans les deux sens ; le README associe ce mode à Soniox et cite plus de 60 langues, alors que le site mentionne plus de 35 langues de traduction et que le README liste plus de 99 langues pour la reconnaissance, plus de 55 pour la traduction et 53 pour la synthèse vocale ; les chiffres diffèrent donc selon la source.',
          'Traduire votre propre voix : l’autre partie entend la traduction par un micro virtuel dans Zoom, Google Meet, Microsoft Teams, Discord ou toute application où l’on peut choisir un microphone.',
          'Traduire ce que disent les autres : l’extension traduit le son de l’onglet de la réunion, l’application de bureau le son du système, en sous-titres en direct ou lu à voix haute.',
          'Conversation en face à face et mode sous-titres : selon le site, deux personnes devant un même ordinateur peuvent porter chacune une oreillette et n’entendre que la traduction dans leur langue, ou lire toutes deux le même écran en sous-titres ; le mode sous-titres peut être partagé pour que l’autre partie suive.',
          'Historique et notes (bureau) : selon les notes de version, chaque session est enregistrée sur votre ordinateur avec transcription, traductions et enregistrement, peut être recherchée et exportée, et des notes avec sujets, décisions et tâches peuvent être générées avec votre propre clé OpenAI ou par Kizuna AI depuis votre solde ; des enregistrements faits ailleurs peuvent être importés via Soniox.',
          'Version 0.59.0 : selon ses notes de version, un interrupteur de traduction distinct pour ce que vous dites et pour ce que dit l’autre partie, et une vérification facultative « Review before speaking » qui retient chaque phrase traduite jusqu’à ce que vous choisissiez « Send » ou « Skip » ; elle est désactivée par défaut.',
          'Modèles sur l’appareil : selon le README, 44 modèles de reconnaissance vocale, 75 de traduction et 137 de synthèse vocale, dont la reconnaissance de la famille Whisper, des paires de langues Opus-MT, des modèles de langage multilingues comme Qwen et TranslateGemma et des moteurs comme Piper et Coqui ; ils s’exécutent via WASM et WebGPU.',
          'Fournisseurs cloud : le tableau du README cite OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, des points d’accès compatibles OpenAI (bureau uniquement) et un compte Kizuna AI, et le site parle de plus de dix fournisseurs ; la politique de confidentialité et les notes de version citent aussi Qwen LiveTranslate et Gemini Transcribe. Le README indique le clonage de voix pour Palabra.ai, Doubao AST 2.0 et Soniox.',
          'Outils audio : suppression de bruit par IA, suppression d’écho et un passage direct pour vous entendre vous-même.',
          'Interface : 30 langues d’interface, un mode simple pour la configuration et un mode avancé avec affichage de la forme d’onde.',
          'Mobile : selon la fiche de l’App Store, l’application iOS affiche des sous-titres en direct, propose un mode conversation en face à face, peut superposer des sous-titres à d’autres applications et débite les sessions de votre solde de compte ; PromptQuorum ne l’a pas installée.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Traduire une réunion envoie la voix d’autres personnes au fournisseur choisi, et le clonage de voix traite la voix d’une personne. Informez les participants à l’avance, vérifiez les règles de votre employeur et de la plateforme de réunion, et obtenez un consentement avant de cloner la voix de quelqu’un. Ce sont des informations générales, pas un conseil juridique.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**Selon l’éditeur, le contenu des réunions va directement de votre appareil au fournisseur d’IA choisi, jamais via Kizuna AI, et avec des modèles sur l’appareil uniquement il reste sur votre ordinateur ; PromptQuorum n’a pas examiné le trafic réseau et ne peut pas le confirmer.**',
          'La politique de confidentialité, mise à jour le 21 novembre 2026, cite les exceptions. Avec un compte Kizuna AI, un échantillon de voix enregistré pour le clonage de voix passe par le serveur de l’éditeur jusqu’à Soniox puis est supprimé ; le texte de transcription d’une session pour laquelle Kizuna AI rédige des notes de réunion passe par le serveur jusqu’à OpenAI et n’est pas conservé ; et un enregistrement que Kizuna AI transcrit dans l’historique passe par le serveur jusqu’à Soniox et n’est pas conservé, un enregistrement de la tâche restant pour la facturation. Sans compte, vous utilisez votre propre clé ou des modèles sur l’appareil. Selon la politique, l’application mobile utilise Soniox via un compte Kizuna AI et demande votre autorisation avant d’envoyer de la voix pour la première fois.',
          'Les moteurs « en ligne » de l’inférence locale, Edge TTS pour la voix et Bing Translator, ne tournent pas sur votre ordinateur. Selon l’éditeur, ils sont utilisés automatiquement lorsqu’aucun modèle sur l’appareil n’est prêt ou lorsque vous les choisissez, et le texte à prononcer ou à traduire part alors chez Microsoft. D’autres connexions sans contenu de réunion sont les téléchargements de modèles, les vérifications de mises à jour, les mesures de latence vers le service Soniox ou Qwen utilisé, ainsi que les statistiques d’usage et les rapports d’erreur. La politique cite des régions Soniox aux États-Unis, dans l’Union européenne, au Japon et en Inde, et indique que des données peuvent aussi être traitées en Chine continentale si vous choisissez la région de Pékin pour Qwen ou utilisez Volcengine.',
          'Selon l’éditeur, les statistiques d’usage et les rapports d’erreur vont à PostHog aux États-Unis et sont reliés, après connexion, à l’identifiant de compte, à l’adresse e-mail et au nom ; la politique indique qu’il n’y a actuellement aucun interrupteur dans l’application pour les désactiver. Un compte Kizuna AI conserve l’adresse e-mail, les journaux de connexion, le solde et l’usage, ainsi que les données de paiement reçues de Stripe ; l’éditeur déclare ne pas vendre ni louer les données et ne pas entraîner de modèles avec elles.',
          'Selon l’éditeur, le code source de l’application de bureau et de l’extension est public sur GitHub sous AGPL-3.0, ce qui permet d’examiner cette partie du flux de données. PromptQuorum n’a trouvé le 23 décembre 2026 aucun code source public pour les applications mobiles ni pour le serveur de comptes et n’a examiné aucun code ; selon l’éditeur, le serveur de comptes n’est pas open source.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        content: [
          '**Sokuji convient à celles et ceux qui parlent par-delà une barrière de langue et veulent une traduction dans les applications de réunion qu’ils utilisent déjà.**',
        ],
        items: [
          'Les personnes en réunion bilingue qui veulent que l’autre côté entende une voix traduite par un micro virtuel, dans n’importe quelle application et pas seulement dans un navigateur.',
          'Les auditeurs de cours, d’exposés ou de vidéos qui veulent des sous-titres traduits en direct de ce qu’ils entendent.',
          'Les intervenants dont le public doit pouvoir lire des sous-titres traduits de leur propre exposé.',
          'Les utilisateurs soucieux de leur vie privée qui veulent, selon l’éditeur, essayer la reconnaissance, la traduction et la synthèse vocale sur leur appareil sans clé.',
          'Les lecteurs qui préfèrent une application dont le code est public sous AGPL-3.0.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que PromptQuorum n’a pas pu vérifier',
        content: [
          '**Sokuji convient mal à certaines situations, et plusieurs affirmations ne sont pas vérifiées.**',
        ],
        items: [
          'Peu adapté : les situations où une erreur de traduction compte. La page de l’éditeur indique elle-même qu’un grand modèle hébergé reste devant les modèles sur l’appareil en précision et en latence et que, pour une conversation lourde de conséquences, on voudra probablement l’un d’eux ; ses conditions d’utilisation disent que les traductions peuvent contenir des erreurs et ne doivent pas être le seul fondement pour des communications critiques, des documents juridiques, des informations médicales ou des usages touchant à la sécurité.',
          'Peu adapté : qui doit pouvoir désactiver les statistiques d’usage. La politique de confidentialité du 21 novembre 2026 indique qu’il n’existe actuellement aucun réglage dans l’application pour le faire.',
          'Non vérifié : précision de reconnaissance, qualité de traduction, latence et vitesse des modèles sur l’appareil sur des portables courants. PromptQuorum n’a pas exécuté l’application.',
          'Non vérifié : l’affirmation qu’avec des modèles sur l’appareil rien ne quitte l’appareil, hormis les moteurs en ligne de Microsoft, les téléchargements de modèles, les vérifications de mises à jour et les statistiques d’usage ; PromptQuorum n’a pas examiné le trafic réseau.',
          'Non vérifié : si l’installateur Windows est signé et l’application macOS notarisée ; ce sont des affirmations de l’éditeur, et la page de projet de la SignPath Foundation lue liste Sokuji comme projet mais ne dit rien d’un installateur précis.',
          'Peu clair : le dépôt contient encore un fichier de confidentialité de l’extension daté du 3 juin 2025 qui décrit les analyses comme optionnelles avec un interrupteur dans l’application, alors que la politique actuelle dit qu’il n’y en a pas ; PromptQuorum considère la politique actuelle comme celle qui fait foi.',
          'Non vérifié : les applications mobiles. La page de téléchargement de l’éditeur et l’App Store les mentionnent, mais la liste des plateformes du README ne cite que le bureau et le navigateur, et PromptQuorum n’a pas installé les applications mobiles.',
          'Non vérifié : les détails de l’entreprise au-delà du nom Kizuna AI Lab (selon la page Commerce Disclosure, l’adresse est communiquée sur demande ; aucun numéro d’immatriculation trouvé) ainsi que les tests indépendants : la fiche du Chrome Web Store, la page miroir SourceForge et un article Substack, lus le 23 décembre 2026, ne contiennent aucun test pratique, et la fiche Chrome affiche 4,6 étoiles sur 8 notes.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji face aux alternatives',
        itemHeadings: true,
        content: [
          '**Sokuji recoupe des outils qui transcrivent ou sous-titrent la parole, mais il est conçu pour la traduction en direct en réunion ; PromptQuorum ne l’a pas comparé en pratique à ces outils.** Les outils suivants figurent dans l’annuaire et sont décrits d’après leurs propres avis.',
          'Les plateformes de réunion proposent aussi leur propre traduction. Selon la [page d’assistance de Microsoft](https://support.microsoft.com/fr-fr/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260), les sous-titres traduits en direct dans les réunions Teams relèvent de Teams Premium et de Microsoft Copilot, et la [page d’assistance de Google](https://support.google.com/meet/answer/10964115?hl=fr) cite certaines éditions de Google Workspace pour les sous-titres traduits dans Meet ; les deux ont été lues le 23 décembre 2026. Sokuji étant une application à part, PromptQuorum ne l’a pas comparé à ces fonctions.',
        ],
        columns: ['Outil', 'Indiqué dans les sources'],
        rows: [
          { 'Outil': 'Sokuji', 'Indiqué dans les sources': 'AGPL-3.0 ; bureau, navigateur, mobile ; traduction en direct dans les deux sens' },
          { 'Outil': '[Buzz](/fr/power-local-llm/buzz-captions-review)', 'Indiqué dans les sources': 'MIT ; Mac/Windows/Linux ; transcription Whisper locale' },
          { 'Outil': '[Sablate](/fr/power-local-llm/sablate-review)', 'Indiqué dans les sources': 'Code fermé ; Windows/Mac ; sous-titres et traduction' },
          { 'Outil': '[Minutes](/fr/power-local-llm/minutes-review)', 'Indiqué dans les sources': 'MIT ; Mac/Windows ; notes de réunion issues de la transcription' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Sokuji fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, oui une fois les modèles sur l’appareil téléchargés : reconnaissance, traduction et synthèse vocale tournent alors sans réseau sur votre ordinateur. Selon la page de confidentialité, les moteurs « en ligne » Edge TTS et Bing Translator ont besoin du réseau et envoient du texte à Microsoft, et l’application continue d’établir des connexions pour les mises à jour et les statistiques. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Sokuji est-il gratuit ?',
            a: 'Selon l’éditeur, l’application est gratuite et open source sous AGPL-3.0, et les modèles sur l’appareil ne coûtent rien. Les fournisseurs cloud facturent eux-mêmes avec votre propre clé. Un compte Kizuna AI utilise un solde prépayé en dollars américains ; la page Commerce Disclosure et les conditions, lues le 23 décembre 2026, citent des recharges de 5 à 100 dollars américains valables un an, indiquent que les demandes de remboursement du solde non utilisé peuvent être déposées dans les 14 jours suivant l’achat et que des frais de traitement peuvent s’appliquer, précisent que le solde promotionnel n’est pas remboursable et mentionnent un crédit d’essai valable sept jours. PromptQuorum n’a pas créé de compte.',
          },
          {
            q: 'Avec quelles applications de réunion Sokuji fonctionne-t-il ?',
            a: 'L’application de bureau se déclare comme un microphone, de sorte que toute application où l’on peut choisir un microphone peut l’utiliser. Selon la page de téléchargement, l’extension est conçue pour Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town et Yandex Telemost.',
          },
          {
            q: 'Sokuji envoie-t-il mes réunions à Kizuna AI ?',
            a: 'Selon l’éditeur, non : le contenu des réunions va directement au fournisseur choisi. Les exceptions citées sont les échantillons de voix pour le clonage, les transcriptions pour les notes de réunion et les enregistrements transcrits dans l’historique avec un compte Kizuna AI ; ils passent par le serveur de l’éditeur et ne sont pas conservés. PromptQuorum n’a pas examiné le trafic réseau.',
          },
          {
            q: 'Puis-je désactiver les statistiques d’usage ?',
            a: 'La politique de confidentialité du 21 novembre 2026 indique qu’il n’y a actuellement aucun interrupteur dans l’application pour les désactiver. Un ancien fichier de confidentialité du dépôt décrit une désactivation possible ; vérifiez donc le réglage dans l’application avant de vous fier à l’une ou l’autre indication.',
          },
          {
            q: 'À quelle fréquence Sokuji est-il mis à jour ?',
            a: 'GitHub liste 13 versions entre le 19 novembre et le 23 décembre 2026, de la version 0.51.0 à la 0.59.0, publiée le 23 décembre 2026 ; le dernier commit sur la branche principale date lui aussi du 23 décembre 2026.',
          },
          {
            q: 'Sur quels systèmes Sokuji fonctionne-t-il ?',
            a: 'Selon la page « Commerce Disclosure » de l’éditeur, l’application de bureau demande Windows 10 ou plus récent, macOS 13 ou plus récent ou Linux (Ubuntu 20.04 ou plus récent recommandé). L’extension Chrome et Edge demande Chromium 116 ou plus récent et, selon la fiche de l’App Store, l’application iOS demande iOS 16.4 ou plus récent. PromptQuorum n’a trouvé aucun minimum de mémoire ou de GPU et n’a mesuré ni l’usage mémoire ni la vitesse.',
          },
          {
            q: 'Faut-il un compte ou une clé d’API pour Sokuji ?',
            a: 'Selon l’éditeur, aucun compte n’est nécessaire avec votre propre clé d’API ou des modèles sur l’appareil, et rien de tout cela n’est requis pour simplement installer l’application. Pour traduire, il faut l’une de trois sources : des modèles sur l’appareil, votre propre clé d’API chez un fournisseur cloud ou un compte Kizuna AI prépayé.',
          },
          {
            q: 'Quels fournisseurs de traduction Sokuji prend-il en charge ?',
            a: 'Le README et la documentation de l’éditeur citent OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, des points d’accès compatibles OpenAI (bureau uniquement), un compte Kizuna AI et l’inférence locale sur l’appareil. Le clonage de voix est indiqué pour Palabra.ai, Doubao AST 2.0 et Soniox. Selon l’éditeur, le contenu des réunions va alors au fournisseur que vous avez choisi.',
          },
          {
            q: 'Que fait le mode bidirectionnel ?',
            a: 'Selon l’éditeur, vous réglez deux langues, et Sokuji détecte laquelle est parlée et traduit dans les deux sens, en voix traduite ou en sous-titres en direct. Le README associe ce mode à Soniox et cite plus de 60 langues. PromptQuorum n’a testé ni la détection de la langue ni la qualité de traduction.',
          },
          {
            q: 'Sokuji demande-t-il un logiciel audio supplémentaire ?',
            a: 'Selon la page de téléchargement, le micro virtuel demande VB-CABLE sous Windows, installé séparément ; sous macOS, le pilote audio est fourni avec l’installateur ; sous Linux, l’application crée le micro virtuel via PulseAudio ou PipeWire et demande pulseaudio-utils. L’extension ne fonctionne que sur les sites de réunion pris en charge ; pour les autres applications, il faut l’application de bureau.',
          },
          {
            q: 'Les modèles sur l’appareil valent-ils les modèles cloud ?',
            a: 'PromptQuorum ne l’a pas mesuré. La page IA locale de l’éditeur indique elle-même qu’un grand modèle hébergé reste devant les modèles sur l’appareil en précision et en latence et que, pour une conversation importante, vous voudrez probablement l’un d’eux. Les modèles sur l’appareil se téléchargent une fois et, selon le README, ne demandent pas de GPU coûteux.',
          },
          {
            q: 'Où se trouve le dépôt GitHub de Sokuji et où le télécharger ?',
            a: 'Selon le dépôt, le code est sous AGPL-3.0 sur github.com/kizuna-ai-lab/sokuji. La page de téléchargement de l’éditeur et la page des versions GitHub listent les installateurs de bureau, l’extension est dans le Chrome Web Store et chez Edge Add-ons, et la page de téléchargement mentionne aussi des applications mobiles. PromptQuorum n’en a exécuté aucune.',
          },
          {
            q: 'Existe-t-il une application mobile Sokuji ?',
            a: 'Selon la page de téléchargement et le fichier de version de l’éditeur, oui : une application iOS dans l’App Store et une application Android en APK ou en test fermé Google Play, toutes deux en version 1.7.1 le 23 décembre 2026. La liste des plateformes du README ne cite que le bureau et le navigateur, et PromptQuorum n’a pas installé les applications mobiles.',
          },
          {
            q: 'Que signifie le nom Sokuji ?',
            a: 'Le README écrit le nom 即時 et présente Sokuji comme l’outil phare de l’éditeur pour la communication en temps réel au-delà des langues. Il explique le nom Kizuna de l’éditeur comme « lien » en japonais. PromptQuorum n’a pas trouvé d’autre définition sur les pages lues.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Sokuji vaut un coup d’œil si vous tenez des réunions bilingues et voulez une traduction en direct dans les deux sens par application de bureau ou extension de navigateur, avec le choix entre fournisseurs cloud et, selon l’éditeur, modèles sur l’appareil.**',
          'Sur le papier, il couvre beaucoup : un micro virtuel pour toute application, des sous-titres, selon l’éditeur la détection de la langue parlée dans les deux sens, plusieurs fournisseurs cloud, des modèles locaux, un historique avec notes sur le bureau et une base de code ouverte. Le développement est actif, avec 13 versions entre le 19 novembre et le 23 décembre 2026.',
          'Les compromis sont réels : l’éditeur dit lui-même que la qualité sur l’appareil reste derrière les grands modèles hébergés, la politique actuelle dit que les statistiques d’usage ne se désactivent pas dans l’application, et PromptQuorum n’a rien testé. Essayez-le dans une conversation sans grand enjeu et vérifiez la reconnaissance et la traduction dans les deux langues avant de vous y fier.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Sokuji](https://sokuji.kizuna.ai/fr) — fonctionnalités et scénarios d’usage, lu le 23 décembre 2026.',
          '[Page de téléchargement](https://sokuji.kizuna.ai/fr/download) — plateformes, prérequis d’installation et indications de signature, lu le 23 décembre 2026.',
          '[Fichier de version des applications mobiles](https://sokuji.kizuna.ai/mobile/version.json) — versions et modes d’installation des applications mobiles, lu le 23 décembre 2026.',
          '[Page IA locale](https://sokuji.kizuna.ai/fr/local-ai) — modèles sur l’appareil et comparaison de l’éditeur avec les modèles cloud, lu le 23 décembre 2026.',
          '[Résumé de confidentialité](https://sokuji.kizuna.ai/fr/privacy) — où va le contenu des réunions, lu le 23 décembre 2026.',
          '[Politique de confidentialité](https://sokuji.kizuna.ai/fr/docs/privacy) — données collectées et durées de conservation, mise à jour le 21 novembre 2026, lu le 23 décembre 2026.',
          '[Conditions d’utilisation](https://sokuji.kizuna.ai/fr/docs/terms) — fournisseur, crédits, droit applicable et juridiction, mises à jour le 21 novembre 2026, lu le 23 décembre 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/fr/docs/commerce) — exploitant, conditions du solde et configuration requise, présenté par l’éditeur comme une mention au titre du droit japonais et daté du 6 octobre 2026, lu le 23 décembre 2026.',
          '[Dépôt GitHub](https://github.com/kizuna-ai-lab/sokuji) — licence, date de création et dernier commit, lu le 23 décembre 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — fonctionnalités, fournisseurs, nombres de modèles, installation et notes de confidentialité, lu le 23 décembre 2026.',
          '[Versions GitHub](https://github.com/kizuna-ai-lab/sokuji/releases) — dates de version, paquets de la v0.59.0 et notes de version des v0.51.0 et v0.59.0, lu le 23 décembre 2026.',
          '[Ancien fichier de confidentialité](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — politique de confidentialité de l’extension du 3 juin 2025, lu le 23 décembre 2026.',
          '[Page de projet de la SignPath Foundation](https://signpath.org/projects/sokuji) — liste Sokuji comme projet de signature de code, lu le 23 décembre 2026.',
          '[Fiche du Chrome Web Store](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=fr) — version de l’extension, date de mise à jour et note, lu le 23 décembre 2026.',
          '[Fiche de l’App Store](https://apps.apple.com/fr/app/id6829729599) — description de l’application iOS, prérequis et historique des versions, lu le 23 décembre 2026.',
          '[Assistance Microsoft : sous-titres en direct dans Teams](https://support.microsoft.com/fr-fr/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — licences pour les sous-titres traduits, lu le 23 décembre 2026.',
          '[Assistance Google : sous-titres traduits dans Meet](https://support.google.com/meet/answer/10964115?hl=fr) — éditions Workspace pour les sous-titres traduits, lu le 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — synthèse vocale, reconnaissance vocale et agents vocaux côte à côte.',
          '[Avis sur Buzz](/fr/power-local-llm/buzz-captions-review) — transcription Whisper locale sur le bureau.',
          '[Avis sur Sablate](/fr/power-local-llm/sablate-review) — sous-titres et traduction de vidéos sous Windows et Mac.',
          '[Avis sur Minutes](/fr/power-local-llm/minutes-review) — notes de réunion à partir de la transcription, gratuit et à code source ouvert.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-es.webp',
    title: 'Reseña de Sokuji: traducción de voz en directo en ambos sentidos para reuniones',
    seoTitle: 'Reseña de Sokuji: voz traducida en directo en reuniones',
    intro:
      'Sokuji 0.59.0 es una aplicación de escritorio y una extensión para Chrome y Edge, de código abierto, que traduce voz en directo en ambos sentidos para reuniones bilingües; la página de descarga del desarrollador menciona además una aplicación móvil. Funciona con proveedores de IA en la nube o, según el desarrollador, con modelos de reconocimiento, traducción y síntesis de voz que se ejecutan en tu propio dispositivo. La licencia es AGPL-3.0. Esta reseña se basa en el sitio web oficial, el repositorio de GitHub y sus versiones, las páginas de privacidad y de condiciones de uso y la ficha de la App Store, leídos el 23 de diciembre de 2026. PromptQuorum no ha probado la aplicación.',
    metaDescription:
      'Sokuji: app de código abierto de traducción de voz en directo para reuniones bilingües, en la nube o en el dispositivo. Lo que dice el desarrollador.',
    twitterDescription:
      'Sokuji: aplicación de código abierto de traducción de voz en directo para reuniones bilingües, en escritorio, extensión de Chrome y Edge y, según el desarrollador, en móvil. Qué dice el desarrollador.',
    audience:
      'Personas en reuniones y llamadas bilingües, equipos que quieren subtítulos en directo en otro idioma y usuarios atentos a la privacidad que quieren probar reconocimiento, traducción y voz en el dispositivo',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Sokuji',
    targetKeywords: [
      'reseña de Sokuji',
      'app de traducción de voz en directo',
      'traducción de reuniones en tiempo real',
      'traducción de voz sin conexión',
      'traductor con micrófono virtual',
      'traductor en directo de código abierto',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji es una app de código abierto que traduce voz en directo en ambos sentidos en reuniones bilingües, con IA en la nube o, según el desarrollador, modelos en el dispositivo.** Según el desarrollador, funciona en escritorio, Chrome y Edge, y es gratis. PromptQuorum no la probó.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es Sokuji y para quién es?',
        answer:
          'Sokuji es una aplicación de traducción de voz en directo para reuniones, desarrollada abiertamente en GitHub por Kizuna AI Lab. Es para quienes hablan a través de una barrera de idioma y quieren voz traducida o subtítulos en las aplicaciones que ya usan.',
        bullets: [
          'Licencia AGPL-3.0; según el desarrollador, la aplicación es gratuita y los modelos en el dispositivo no requieren cuenta ni clave de API.',
          'Según el desarrollador, un modo bidireccional detecta cuál de dos idiomas elegidos se habla y traduce en ambos sentidos, como voz traducida o subtítulos en directo.',
          'Según el desarrollador, funciona con proveedores en la nube como OpenAI, Google Gemini, Soniox, Palabra.ai y Doubao AST 2.0, o con modelos en el dispositivo; el uso en la nube lo cobra el proveedor o se descuenta de un saldo prepagado de Kizuna AI.',
          'Según el desarrollador, la aplicación de escritorio actúa como micrófono virtual en Windows, macOS y Linux; la extensión de Chrome y Edge funciona en los sitios de reuniones compatibles; la página de descarga del desarrollador menciona además aplicaciones para iOS y Android.',
          'La versión 0.59.0 salió el 23 de diciembre de 2026 y el último commit en la rama principal es del 23 de diciembre de 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Descripción general', anchor: 'overview' },
      { label: 'Cómo conseguirla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que PromptQuorum no pudo verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Sokuji es una aplicación de código abierto que traduce voz en directo en ambos sentidos para reuniones bilingües, con proveedores de IA en la nube o, según el desarrollador, con modelos que se ejecutan en tu propio dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en un intérprete entre tú y tu aplicación de reuniones: Sokuji escucha, traduce y dice el resultado por un micrófono virtual o lo muestra como subtítulos. Tú eliges si el reconocimiento, la traducción y la voz sintética vienen de un proveedor en la nube o de modelos en tu ordenador.',
          },
        ],
        items: [
          'Instala una aplicación de escritorio desde la página de versiones de GitHub (instalador EXE para Windows, PKG para macOS, DEB o AppImage para Linux), añade la extensión de Chrome o Edge desde la tienda o, según la página de descarga del desarrollador, usa la aplicación de iOS o Android.',
          'Elige un proveedor: tu propia clave de API, una cuenta prepagada de Kizuna AI o modelos en el dispositivo que, según el desarrollador, no necesitan cuenta ni clave.',
          'Según el desarrollador, el contenido de las reuniones va directamente de tu dispositivo al proveedor elegido, y con modelos solo en el dispositivo se queda en tu ordenador; la página de privacidad nombra las excepciones, entre ellas los motores en línea de Microsoft.',
          'Las estadísticas de uso y los informes de errores van a PostHog, y la política de privacidad del 21 de noviembre de 2026 indica que las aplicaciones no tienen un interruptor para desactivarlos.',
          'PromptQuorum no ha probado la aplicación; la precisión del reconocimiento, la calidad de la traducción, la latencia y la velocidad de los modelos en el dispositivo no están verificadas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La página de privacidad dice que, con modelos en el dispositivo, el contenido de las reuniones nunca sale de tu ordenador una vez descargados los modelos. PromptQuorum no ha examinado el tráfico de red, así que solo puede trasladar esto como una afirmación del desarrollador.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Descripción general',
        content: [
          '**Sokuji es una aplicación de traducción de voz en directo de Kizuna AI Lab, publicada como aplicación de escritorio para Windows, macOS y Linux y como extensión de navegador para Chrome y Edge, con licencia AGPL-3.0.**',
          'Se desarrolla abiertamente en [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji). El repositorio se creó en abril de 2025; GitHub lista 13 versiones entre el 19 de noviembre y el 23 de diciembre de 2026, la más reciente es la 0.59.0 del 23 de diciembre de 2026, y el último commit en la rama principal es del 23 de diciembre de 2026; el desarrollo es, por tanto, activo y no se aplica ninguna advertencia de proyecto abandonado. Las condiciones de uso, actualizadas el 21 de noviembre de 2026, nombran a Kizuna AI Lab como proveedor y se rigen por la ley japonesa, con jurisdicción exclusiva de los tribunales de Tokio. La página [Commerce Disclosure](https://sokuji.kizuna.ai/es/docs/commerce) del desarrollador, que este presenta como una declaración conforme a la ley japonesa y fecha el 6 de octubre de 2026, nombra a Kizuna AI Lab como operador y dice que la dirección y el teléfono se facilitan si se solicitan; PromptQuorum no encontró ni una dirección de empresa publicada ni un número de registro. Según el desarrollador, el servidor de cuentas no es de código abierto.',
          'Según el desarrollador, Sokuji se coloca como un micrófono entre tú y tu aplicación de reuniones: tu voz se reconoce, se traduce y se dice en el otro idioma o se muestra como subtítulos, y lo que dice la otra parte te llega como subtítulos o leído en voz alta. Un modo bidireccional detecta cuál de dos idiomas elegidos se habla y traduce en ambos sentidos. El README y la documentación del desarrollador nombran OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, puntos de acceso compatibles con OpenAI, una cuenta de Kizuna AI y la inferencia en el dispositivo («Local Inference») como formas de lograrlo. Según las notas de versión, la 0.51.0 añadió a la aplicación de escritorio un historial («History») con grabaciones y notas de reuniones, y la 0.59.0 un interruptor de traducción independiente para cada lado.',
          'PromptQuorum no ejecutó la aplicación y no verificó la precisión del reconocimiento, la calidad de la traducción, la latencia ni la velocidad de los modelos en el dispositivo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirla',
        content: [
          '**Puedes instalar Sokuji como aplicación de escritorio desde los paquetes de la página de versiones de GitHub o añadir la extensión de Chrome o Edge desde la tienda; la página de descarga del desarrollador menciona ambas y también aplicaciones móviles.**',
          'La versión v0.59.0 lista un instalador EXE para Windows, instaladores PKG para macOS en Apple Silicon e Intel, paquetes DEB y AppImage para Linux en x64 y arm64, y la extensión en ZIP. La página de descarga dice que el instalador de Windows está firmado a través de la SignPath Foundation y que la aplicación de macOS está firmada y notarizada. La ficha de la Chrome Web Store muestra la versión 0.58.0, actualizada el 16 de diciembre de 2026.',
        ],
        columns: ['Plataforma', 'Paquete'],
        rows: [
          { 'Plataforma': 'Windows', 'Paquete': 'Instalador EXE (VB-CABLE aparte)' },
          { 'Plataforma': 'macOS (Apple Silicon)', 'Paquete': 'PKG' },
          { 'Plataforma': 'macOS (Intel)', 'Paquete': 'PKG (x64)' },
          { 'Plataforma': 'Linux (x64, arm64)', 'Paquete': 'DEB o AppImage' },
          { 'Plataforma': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=es)', 'Paquete': 'Extensión de la Chrome Web Store' },
          { 'Plataforma': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'Paquete': 'Extensión de Edge Add-ons' },
          { 'Plataforma': '[iOS](https://apps.apple.com/es/app/id6829729599)', 'Paquete': 'App Store; versión 1.7.1 según el archivo de versión' },
          { 'Plataforma': '[Android](https://sokuji.kizuna.ai/es/download)', 'Paquete': 'APK 1.7.1 o prueba cerrada de Google Play' },
        ],
        note: 'Descarga la aplicación desde la [página de versiones de GitHub](https://github.com/kizuna-ai-lab/sokuji/releases/latest) o la [página de descarga](https://sokuji.kizuna.ai/es/download) del desarrollador. PromptQuorum no ejecutó ningún instalador ni ninguna aplicación y no comprobó si están firmados o notarizados; esas indicaciones son del desarrollador.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**Sokuji necesita Windows, macOS o Linux para la aplicación de escritorio y Chromium 116 o posterior para la extensión; PromptQuorum no encontró ningún mínimo de memoria o GPU en las páginas del desarrollador.**',
          'La página [Commerce Disclosure](https://sokuji.kizuna.ai/es/docs/commerce) del desarrollador indica para la aplicación de escritorio Windows 10 o posterior, macOS 13 o posterior y Linux (se recomienda Ubuntu 20.04 o posterior), y añade una conexión de banda ancha estable y un micrófono; su página sobre IA local dice que los modelos en el dispositivo funcionan sin red tras la descarga. Según la página de descarga, el micrófono virtual necesita VB-CABLE en Windows, que se instala aparte; en macOS el controlador de audio va incluido en el instalador; en Linux la aplicación crea el micrófono virtual mediante PulseAudio o PipeWire y necesita pulseaudio-utils. La extensión solo funciona en los sitios de reuniones compatibles; para todo lo demás necesitas la aplicación de escritorio. Los modelos en el dispositivo se descargan una vez y, según el desarrollador, la aplicación detecta tu GPU y carga el paquete de motor adecuado. Según la ficha de la App Store, la aplicación de iOS necesita iOS 16.4 o posterior; PromptQuorum no encontró un mínimo para Android en las páginas leídas. PromptQuorum no midió ni la memoria usada ni la velocidad.',
        ],
        columns: ['Aspecto', 'Valor indicado'],
        rows: [
          { 'Aspecto': 'Escritorio', 'Valor indicado': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (recomendado)' },
          { 'Aspecto': 'Extensión', 'Valor indicado': 'Chrome y Edge, Chromium 116 o posterior' },
          { 'Aspecto': 'Aplicación de iOS', 'Valor indicado': 'iOS 16.4 o posterior (ficha de la App Store)' },
          { 'Aspecto': 'Audio en Windows', 'Valor indicado': 'VB-CABLE, instalado aparte' },
          { 'Aspecto': 'Audio en Linux', 'Valor indicado': 'PulseAudio o PipeWire, pulseaudio-utils' },
          { 'Aspecto': 'Modelos en el dispositivo', 'Valor indicado': 'Descarga única; sin GPU cara (README)' },
          { 'Aspecto': 'Memoria y GPU', 'Valor indicado': 'No se encontró ningún mínimo' },
        ],
        note: 'Para traducir hace falta un proveedor: modelos en el dispositivo, tu propia clave de API o una cuenta de Kizuna AI. Según el desarrollador, ninguno es necesario para instalar la aplicación, y no hace falta cuenta con tu propia clave o con modelos en el dispositivo.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**Sokuji está pensado para la traducción de voz en directo en reuniones; el micrófono virtual, los subtítulos y la elección de proveedor lo complementan.** Todos los puntos siguientes son afirmaciones del desarrollador tomadas del sitio web, el README, las notas de versión y la ficha de la App Store.',
        ],
        items: [
          'Traducción bidireccional: fijas dos idiomas, y Sokuji detecta cuál se habla y traduce en ambos sentidos; el README asocia este modo con Soniox y cita más de 60 idiomas, mientras que el sitio web menciona más de 35 idiomas de traducción y el README lista más de 99 idiomas para el reconocimiento, más de 55 para la traducción y 53 para la síntesis de voz; las cifras difieren, pues, según la fuente.',
          'Traducir tu propia voz: la otra parte oye la traducción por un micrófono virtual en Zoom, Google Meet, Microsoft Teams, Discord o cualquier aplicación en la que puedas elegir un micrófono.',
          'Traducir lo que dicen los demás: la extensión traduce el audio de la pestaña de la reunión y la aplicación de escritorio el audio del sistema, como subtítulos en directo o leído en voz alta.',
          'Conversación presencial y modo de subtítulos: según el sitio web, dos personas ante un mismo ordenador pueden llevar un auricular cada una y oír solo la traducción a su idioma, o leer ambas la misma pantalla como subtítulos; el modo de subtítulos se puede compartir para que la otra parte lo siga.',
          'Historial y notas (escritorio): según las notas de versión, cada sesión se guarda en tu ordenador con transcripción, traducciones y grabación, se puede buscar y exportar, y las notas con temas, decisiones y tareas se pueden generar con tu propia clave de OpenAI o por Kizuna AI desde tu saldo; las grabaciones hechas en otro sitio se pueden importar mediante Soniox.',
          'Versión 0.59.0: según sus notas de versión, un interruptor de traducción independiente para lo que dices tú y lo que dice la otra parte, y una revisión opcional «Review before speaking» que retiene cada frase traducida hasta que eliges «Send» o «Skip»; está desactivada por defecto.',
          'Modelos en el dispositivo: según el README, 44 modelos de reconocimiento de voz, 75 de traducción y 137 de síntesis de voz, entre ellos reconocimiento de la familia Whisper, pares de idiomas Opus-MT, modelos de lenguaje multilingües como Qwen y TranslateGemma y motores como Piper y Coqui; se ejecutan mediante WASM y WebGPU.',
          'Proveedores en la nube: la tabla del README cita OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, puntos de acceso compatibles con OpenAI (solo escritorio) y una cuenta de Kizuna AI, y el sitio web habla de más de diez proveedores; la política de privacidad y las notas de versión citan además Qwen LiveTranslate y Gemini Transcribe. El README indica clonación de voz para Palabra.ai, Doubao AST 2.0 y Soniox.',
          'Herramientas de audio: supresión de ruido con IA, supresión de eco y una función de paso directo para oírte a ti mismo.',
          'Interfaz: 30 idiomas de interfaz, un modo sencillo para la configuración y un modo avanzado con visualización de la forma de onda.',
          'Móvil: según la ficha de la App Store, la aplicación de iOS muestra subtítulos en directo, tiene un modo de conversación presencial, puede superponer subtítulos sobre otras aplicaciones y descuenta las sesiones del saldo de tu cuenta; PromptQuorum no la instaló.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Traducir una reunión envía la voz de otras personas al proveedor elegido, y la clonación de voz trata la voz de una persona. Avisa de antemano a los participantes, revisa las normas de tu empleador y de la plataforma de reuniones y obtén consentimiento antes de clonar la voz de alguien. Esto es información general, no asesoramiento jurídico.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**Según el desarrollador, el contenido de las reuniones va directamente de tu dispositivo al proveedor de IA elegido, nunca a través de Kizuna AI, y con modelos solo en el dispositivo se queda en tu ordenador; PromptQuorum no examinó el tráfico de red y no puede confirmarlo.**',
          'La política de privacidad, actualizada el 21 de noviembre de 2026, nombra las excepciones. Con una cuenta de Kizuna AI, una muestra de voz grabada para la clonación de voz pasa por el servidor del desarrollador hasta Soniox y luego se descarta; el texto de la transcripción de una sesión para la que Kizuna AI redacta notas de reunión pasa por el servidor hasta OpenAI y no se almacena; y una grabación que Kizuna AI transcribe en el historial pasa por el servidor hasta Soniox y no se almacena, aunque queda un registro del trabajo para la facturación. Sin cuenta, usas tu propia clave o modelos en el dispositivo. Según la política, la aplicación móvil usa Soniox mediante una cuenta de Kizuna AI y pide permiso antes de enviar voz por primera vez.',
          'Los motores «en línea» de la inferencia local, Edge TTS para la voz y Bing Translator, no se ejecutan en tu ordenador. Según el desarrollador, se usan automáticamente cuando no hay ningún modelo en el dispositivo listo o cuando los eliges, y el texto que se va a decir o traducir se envía entonces a Microsoft. Otras conexiones sin contenido de reuniones son las descargas de modelos, las comprobaciones de actualizaciones, las mediciones de latencia hacia el servicio de Soniox o Qwen en uso, y las estadísticas de uso y los informes de errores. La política cita regiones de Soniox en Estados Unidos, la Unión Europea, Japón e India, y dice que los datos también pueden procesarse en China continental si eliges la región de Pekín para Qwen o usas Volcengine.',
          'Según el desarrollador, las estadísticas de uso y los informes de errores van a PostHog en Estados Unidos y, tras iniciar sesión, se vinculan al identificador de cuenta, el correo electrónico y el nombre; la política dice que actualmente no hay ningún interruptor en la aplicación para desactivarlos. Una cuenta de Kizuna AI guarda el correo electrónico, los registros de inicio de sesión, el saldo y el uso, además de los datos de pago recibidos de Stripe; el desarrollador declara que no vende ni alquila datos ni entrena modelos con ellos.',
          'Según el desarrollador, el código fuente de la aplicación de escritorio y de la extensión es público en GitHub con licencia AGPL-3.0, de modo que esa parte del flujo de datos puede examinarse. PromptQuorum no encontró el 23 de diciembre de 2026 código fuente público de las aplicaciones móviles ni del servidor de cuentas y no examinó ningún código; según el desarrollador, el servidor de cuentas no es de código abierto.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        content: [
          '**Sokuji encaja con quienes hablan a través de una barrera de idioma y quieren traducción dentro de las aplicaciones de reuniones que ya usan.**',
        ],
        items: [
          'Personas en reuniones bilingües que quieren que la otra parte oiga una voz traducida por un micrófono virtual, en cualquier aplicación y no solo en un navegador.',
          'Oyentes de clases, charlas o vídeos que quieren subtítulos traducidos en directo de lo que oyen.',
          'Ponentes que quieren que su público lea subtítulos traducidos de su propia charla.',
          'Usuarios atentos a la privacidad que quieren probar, según el desarrollador, reconocimiento, traducción y voz en su propio dispositivo sin clave.',
          'Lectores que prefieren una aplicación cuyo código es público con licencia AGPL-3.0.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que PromptQuorum no pudo verificar',
        content: [
          '**Sokuji encaja mal en algunas situaciones, y varias afirmaciones no están verificadas.**',
        ],
        items: [
          'Poco adecuada: situaciones en las que importa una traducción errónea. La página del desarrollador dice ella misma que un modelo grande alojado sigue por delante de los modelos en el dispositivo en precisión y latencia y que, para una conversación de peso, probablemente querrás uno de ellos; sus condiciones de uso dicen que las traducciones pueden contener errores y no deben ser la única base para comunicaciones críticas, documentos legales, información médica o usos relacionados con la seguridad.',
          'Poco adecuada: quien necesite poder desactivar las estadísticas de uso. La política de privacidad del 21 de noviembre de 2026 dice que actualmente no hay ningún ajuste en la aplicación para hacerlo.',
          'No verificado: precisión del reconocimiento, calidad de la traducción, latencia y velocidad de los modelos en el dispositivo en portátiles habituales. PromptQuorum no ejecutó la aplicación.',
          'No verificado: la afirmación de que con modelos en el dispositivo nada sale del dispositivo, aparte de los motores en línea de Microsoft, las descargas de modelos, las comprobaciones de actualizaciones y las estadísticas de uso; PromptQuorum no examinó el tráfico de red.',
          'No verificado: si el instalador de Windows está firmado y la aplicación de macOS notarizada; son afirmaciones del desarrollador, y la página de proyecto de la SignPath Foundation que se leyó lista Sokuji como proyecto pero no dice nada de un instalador concreto.',
          'Poco claro: el repositorio aún contiene un archivo de privacidad de la extensión del 3 de junio de 2025 que describe los análisis como opcionales con un interruptor en la aplicación, mientras que la política actual dice que no lo hay; PromptQuorum trata la política actual como la que manda.',
          'No verificado: las aplicaciones móviles. La página de descarga del desarrollador y la App Store las mencionan, pero la lista de plataformas del README solo cita escritorio y navegador, y PromptQuorum no instaló las aplicaciones móviles.',
          'No verificado: los datos de la empresa más allá del nombre Kizuna AI Lab (según la página Commerce Disclosure, la dirección se facilita si se solicita; no se encontró número de registro) y las pruebas independientes: la ficha de la Chrome Web Store, la página espejo de SourceForge y una publicación de Substack, leídas el 23 de diciembre de 2026, no contienen ninguna prueba práctica, y la ficha de Chrome muestra 4,6 estrellas de 8 valoraciones.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji frente a las alternativas',
        itemHeadings: true,
        content: [
          '**Sokuji se solapa con herramientas que transcriben o subtitulan voz, pero está pensado para la traducción en directo en reuniones; PromptQuorum no lo comparó en la práctica con ellas.** Las herramientas siguientes figuran en el directorio y se describen a partir de sus propias reseñas.',
          'Las plataformas de reuniones también ofrecen traducción propia. Según la [página de soporte de Microsoft](https://support.microsoft.com/es-es/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260), los subtítulos traducidos en directo en reuniones de Teams forman parte de Teams Premium y Microsoft Copilot, y la [página de soporte de Google](https://support.google.com/meet/answer/10964115?hl=es) nombra determinadas ediciones de Google Workspace para los subtítulos traducidos en Meet; ambas se leyeron el 23 de diciembre de 2026. Como Sokuji es una aplicación independiente, PromptQuorum no lo comparó con estas funciones.',
        ],
        columns: ['Herramienta', 'Indicado en las fuentes'],
        rows: [
          { 'Herramienta': 'Sokuji', 'Indicado en las fuentes': 'AGPL-3.0; escritorio, navegador, móvil; traducción en directo en ambos sentidos' },
          { 'Herramienta': '[Buzz](/es/power-local-llm/buzz-captions-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows/Linux; transcripción local con Whisper' },
          { 'Herramienta': '[Sablate](/es/power-local-llm/sablate-review)', 'Indicado en las fuentes': 'Código cerrado; Windows/Mac; subtítulos y traducción' },
          { 'Herramienta': '[Minutes](/es/power-local-llm/minutes-review)', 'Indicado en las fuentes': 'MIT; Mac/Windows; notas de reunión desde la transcripción' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Sokuji sin conexión?',
            a: 'Según el desarrollador, sí una vez descargados los modelos en el dispositivo: el reconocimiento, la traducción y la síntesis de voz se ejecutan entonces sin red en tu ordenador. Según la página de privacidad, los motores «en línea» Edge TTS y Bing Translator necesitan red y envían texto a Microsoft, y la aplicación sigue haciendo conexiones para actualizaciones y estadísticas. PromptQuorum no lo probó.',
          },
          {
            q: '¿Es gratuito Sokuji?',
            a: 'Según el desarrollador, la aplicación es gratuita y de código abierto con licencia AGPL-3.0, y los modelos en el dispositivo no cuestan nada. Los proveedores en la nube cobran ellos mismos si usas tu propia clave. Una cuenta de Kizuna AI usa un saldo prepagado en dólares estadounidenses; la página Commerce Disclosure y las condiciones, leídas el 23 de diciembre de 2026, citan recargas de 5 a 100 dólares estadounidenses con un año de validez, indican que las solicitudes de reembolso del saldo no usado pueden presentarse en los 14 días siguientes a la compra y que puede aplicarse una tarifa de tramitación, señalan que el saldo promocional no es reembolsable y mencionan un crédito de prueba válido durante siete días. PromptQuorum no creó ninguna cuenta.',
          },
          {
            q: '¿Con qué aplicaciones de reuniones funciona Sokuji?',
            a: 'La aplicación de escritorio se presenta como un micrófono, así que cualquier aplicación en la que puedas elegir un micrófono puede usarla. Según la página de descarga, la extensión está pensada para Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town y Yandex Telemost.',
          },
          {
            q: '¿Envía Sokuji mis reuniones a Kizuna AI?',
            a: 'Según el desarrollador, no: el contenido de las reuniones va directamente al proveedor elegido. Las excepciones citadas son las muestras de voz para clonar, las transcripciones para notas de reunión y las grabaciones transcritas en el historial con una cuenta de Kizuna AI; pasan por el servidor del desarrollador y no se almacenan. PromptQuorum no examinó el tráfico de red.',
          },
          {
            q: '¿Puedo desactivar las estadísticas de uso?',
            a: 'La política de privacidad del 21 de noviembre de 2026 dice que actualmente no hay ningún interruptor en la aplicación para desactivarlas. Un archivo de privacidad más antiguo del repositorio describe una opción de desactivación; comprueba por tanto el ajuste en la aplicación antes de fiarte de una u otra indicación.',
          },
          {
            q: '¿Con qué frecuencia se actualiza Sokuji?',
            a: 'GitHub lista 13 versiones entre el 19 de noviembre y el 23 de diciembre de 2026, de la 0.51.0 a la 0.59.0, publicada el 23 de diciembre de 2026; el último commit en la rama principal también es del 23 de diciembre de 2026.',
          },
          {
            q: '¿En qué sistemas funciona Sokuji?',
            a: 'Según la página «Commerce Disclosure» del desarrollador, la aplicación de escritorio necesita Windows 10 o posterior, macOS 13 o posterior o Linux (se recomienda Ubuntu 20.04 o posterior). La extensión de Chrome y Edge necesita Chromium 116 o posterior y, según la ficha de la App Store, la aplicación de iOS necesita iOS 16.4 o posterior. PromptQuorum no encontró ningún mínimo de memoria o GPU y no midió ni el uso de memoria ni la velocidad.',
          },
          {
            q: '¿Necesito una cuenta o una clave de API para Sokuji?',
            a: 'Según el desarrollador, no hace falta cuenta con tu propia clave de API o con modelos en el dispositivo, y nada de eso es necesario solo para instalar la aplicación. Para traducir necesitas una de tres fuentes: modelos en el dispositivo, tu propia clave de API de un proveedor en la nube o una cuenta prepagada de Kizuna AI.',
          },
          {
            q: '¿Qué proveedores de traducción admite Sokuji?',
            a: 'El README y la documentación del desarrollador nombran OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, puntos de acceso compatibles con OpenAI (solo escritorio), una cuenta de Kizuna AI y la inferencia local en el dispositivo. La clonación de voz se indica para Palabra.ai, Doubao AST 2.0 y Soniox. Según el desarrollador, el contenido de las reuniones va entonces al proveedor que hayas elegido.',
          },
          {
            q: '¿Qué hace el modo bidireccional?',
            a: 'Según el desarrollador, configuras dos idiomas, y Sokuji detecta cuál se habla y traduce en ambos sentidos, como voz traducida o subtítulos en directo. El README asocia este modo con Soniox y cita más de 60 idiomas. PromptQuorum no probó ni la detección del idioma ni la calidad de la traducción.',
          },
          {
            q: '¿Necesita Sokuji software de audio adicional?',
            a: 'Según la página de descarga, el micrófono virtual necesita VB-CABLE en Windows, que se instala aparte; en macOS el controlador de audio viene con el instalador; en Linux la aplicación crea el micrófono virtual mediante PulseAudio o PipeWire y necesita pulseaudio-utils. La extensión solo funciona en los sitios de reuniones compatibles; para otras aplicaciones necesitas la aplicación de escritorio.',
          },
          {
            q: '¿Qué tal están los modelos en el dispositivo frente a los de la nube?',
            a: 'PromptQuorum no lo midió. La página de IA local del desarrollador dice ella misma que un modelo grande alojado sigue por delante de los modelos en el dispositivo en precisión y latencia y que, para una conversación importante, probablemente querrás uno de ellos. Los modelos en el dispositivo se descargan una vez y, según el README, no necesitan una GPU cara.',
          },
          {
            q: '¿Dónde está el repositorio de GitHub de Sokuji y dónde lo descargo?',
            a: 'Según el repositorio, el código está bajo AGPL-3.0 en github.com/kizuna-ai-lab/sokuji. La página de descarga del desarrollador y la página de versiones de GitHub listan los instaladores de escritorio, la extensión está en la Chrome Web Store y en Edge Add-ons, y la página de descarga menciona además aplicaciones móviles. PromptQuorum no ejecutó ninguna.',
          },
          {
            q: '¿Hay una aplicación móvil de Sokuji?',
            a: 'Según la página de descarga y el archivo de versión del desarrollador, sí: una aplicación de iOS en la App Store y una de Android como APK o prueba cerrada de Google Play, ambas en la versión 1.7.1 el 23 de diciembre de 2026. La lista de plataformas del README solo cita escritorio y navegador, y PromptQuorum no instaló las aplicaciones móviles.',
          },
          {
            q: '¿Qué significa el nombre Sokuji?',
            a: 'El README escribe el nombre como 即時 y presenta Sokuji como la herramienta insignia del desarrollador para la comunicación en tiempo real entre idiomas. Explica el nombre Kizuna del desarrollador como «vínculo» en japonés. PromptQuorum no encontró otra definición en las páginas leídas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**Sokuji merece un vistazo si tienes reuniones bilingües y quieres traducción en directo en ambos sentidos con una aplicación de escritorio o una extensión de navegador, con la opción de elegir entre proveedores en la nube y, según el desarrollador, modelos en el dispositivo.**',
          'Sobre el papel cubre mucho: un micrófono virtual para cualquier aplicación, subtítulos, según el desarrollador la detección del idioma hablado en ambos sentidos, varios proveedores en la nube, modelos locales, un historial con notas en escritorio y una base de código abierta. El desarrollo es activo, con 13 versiones entre el 19 de noviembre y el 23 de diciembre de 2026.',
          'Las contrapartidas son reales: el propio desarrollador dice que la calidad en el dispositivo va por detrás de los grandes modelos alojados, la política actual dice que las estadísticas de uso no se pueden desactivar en la aplicación, y PromptQuorum no probó nada. Pruébalo en una conversación sin demasiado en juego y comprueba el reconocimiento y la traducción en ambos idiomas antes de fiarte.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Sokuji](https://sokuji.kizuna.ai/es) — funciones y casos de uso, leído el 23 de diciembre de 2026.',
          '[Página de descarga](https://sokuji.kizuna.ai/es/download) — plataformas, requisitos de instalación e indicaciones de firma, leído el 23 de diciembre de 2026.',
          '[Archivo de versión de las aplicaciones móviles](https://sokuji.kizuna.ai/mobile/version.json) — versiones y formas de instalación de las aplicaciones móviles, leído el 23 de diciembre de 2026.',
          '[Página de IA local](https://sokuji.kizuna.ai/es/local-ai) — modelos en el dispositivo y comparación del desarrollador con los modelos en la nube, leído el 23 de diciembre de 2026.',
          '[Resumen de privacidad](https://sokuji.kizuna.ai/es/privacy) — adónde va el contenido de las reuniones, leído el 23 de diciembre de 2026.',
          '[Política de privacidad](https://sokuji.kizuna.ai/es/docs/privacy) — datos recogidos y plazos de conservación, actualizada el 21 de noviembre de 2026, leído el 23 de diciembre de 2026.',
          '[Condiciones de uso](https://sokuji.kizuna.ai/es/docs/terms) — proveedor, créditos, ley aplicable y jurisdicción, actualizadas el 21 de noviembre de 2026, leído el 23 de diciembre de 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/es/docs/commerce) — operador, condiciones del saldo y requisitos del sistema, presentada por el desarrollador como declaración conforme a la ley japonesa y fechada el 6 de octubre de 2026, leído el 23 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/kizuna-ai-lab/sokuji) — licencia, fecha de creación y último commit, leído el 23 de diciembre de 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — funciones, proveedores, cifras de modelos, instalación y notas de privacidad, leído el 23 de diciembre de 2026.',
          '[Versiones de GitHub](https://github.com/kizuna-ai-lab/sokuji/releases) — fechas de versión, paquetes de la v0.59.0 y notas de versión de la v0.51.0 y la v0.59.0, leído el 23 de diciembre de 2026.',
          '[Archivo de privacidad antiguo](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — política de privacidad de la extensión del 3 de junio de 2025, leído el 23 de diciembre de 2026.',
          '[Página de proyecto de la SignPath Foundation](https://signpath.org/projects/sokuji) — lista Sokuji como proyecto de firma de código, leído el 23 de diciembre de 2026.',
          '[Ficha de la Chrome Web Store](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=es) — versión de la extensión, fecha de actualización y valoración, leído el 23 de diciembre de 2026.',
          '[Ficha de la App Store](https://apps.apple.com/es/app/id6829729599) — descripción de la aplicación de iOS, requisitos e historial de versiones, leído el 23 de diciembre de 2026.',
          '[Soporte de Microsoft: subtítulos en directo en Teams](https://support.microsoft.com/es-es/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — licencias para los subtítulos traducidos, leído el 23 de diciembre de 2026.',
          '[Soporte de Google: subtítulos traducidos en Meet](https://support.google.com/meet/answer/10964115?hl=es) — ediciones de Workspace para los subtítulos traducidos, leído el 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — síntesis de voz, reconocimiento de voz y agentes de voz lado a lado.',
          '[Reseña de Buzz](/es/power-local-llm/buzz-captions-review) — transcripción Whisper local en el escritorio.',
          '[Reseña de Sablate](/es/power-local-llm/sablate-review) — subtítulos y traducción de vídeo en Windows y Mac.',
          '[Reseña de Minutes](/es/power-local-llm/minutes-review) — notas de reunión a partir de la transcripción, gratuito y de código abierto.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-pt.webp',
    title: 'Análise do Sokuji: tradução de voz ao vivo nos dois sentidos para reuniões',
    seoTitle: 'Análise do Sokuji: tradução de voz ao vivo em reuniões',
    intro:
      'O Sokuji 0.59.0 é um aplicativo de desktop e uma extensão para Chrome e Edge, de código aberto, que traduz a fala ao vivo nos dois sentidos em reuniões bilíngues; a página de download do desenvolvedor cita também um aplicativo móvel. Ele funciona com provedores de IA na nuvem ou, segundo o desenvolvedor, com modelos de reconhecimento, tradução e síntese de voz que rodam no seu próprio dispositivo. A licença é AGPL-3.0. Esta análise se baseia no site oficial, no repositório do GitHub e em suas versões, nas páginas de privacidade e de termos de uso e na página da App Store, lidos em 23 de dezembro de 2026. A PromptQuorum não testou o aplicativo.',
    metaDescription:
      'Sokuji: app de código aberto de tradução de fala ao vivo em reuniões bilíngues, na nuvem ou no dispositivo. O que o desenvolvedor diz e o que falta.',
    twitterDescription:
      'Sokuji: aplicativo de código aberto de tradução de fala ao vivo para reuniões bilíngues, no desktop, como extensão do Chrome e Edge e, segundo o desenvolvedor, no celular. O que o desenvolvedor afirma.',
    audience:
      'Pessoas em reuniões e chamadas bilíngues, equipes que querem legendas ao vivo em outro idioma e usuários atentos à privacidade que querem experimentar reconhecimento, tradução e voz no dispositivo',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Sokuji',
    targetKeywords: [
      'análise do Sokuji',
      'aplicativo de tradução de voz ao vivo',
      'tradução de reuniões em tempo real',
      'tradução de voz offline',
      'tradutor com microfone virtual',
      'tradutor ao vivo de código aberto',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**O Sokuji é um app de código aberto que traduz fala ao vivo nos dois sentidos em reuniões bilíngues, com IA na nuvem ou, segundo o desenvolvedor, modelos no dispositivo.** Segundo o desenvolvedor, roda no desktop, Chrome e Edge e é gratuito. A PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o Sokuji e para quem ele serve?',
        answer:
          'O Sokuji é um aplicativo de tradução de fala ao vivo para reuniões, desenvolvido abertamente no GitHub pela Kizuna AI Lab. Ele serve para quem conversa além de uma barreira de idioma e quer voz traduzida ou legendas nos aplicativos que já usa.',
        bullets: [
          'Licença AGPL-3.0; segundo o desenvolvedor, o aplicativo é gratuito e os modelos no dispositivo não exigem conta nem chave de API.',
          'Segundo o desenvolvedor, um modo bidirecional detecta qual de dois idiomas escolhidos está sendo falado e traduz nos dois sentidos, como voz traduzida ou legendas ao vivo.',
          'Segundo o desenvolvedor, funciona com provedores na nuvem como OpenAI, Google Gemini, Soniox, Palabra.ai e Doubao AST 2.0, ou com modelos no dispositivo; o uso na nuvem é cobrado pelo provedor ou debitado de um saldo pré-pago da Kizuna AI.',
          'Segundo o desenvolvedor, o aplicativo de desktop atua como microfone virtual no Windows, macOS e Linux; a extensão do Chrome e Edge funciona em sites de reunião compatíveis; a página de download do desenvolvedor cita também aplicativos para iOS e Android.',
          'A versão 0.59.0 saiu em 23 de dezembro de 2026 e o último commit no ramo principal é de 23 de dezembro de 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Visão geral', anchor: 'overview' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que a PromptQuorum não conseguiu verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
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
            text: 'O Sokuji é um aplicativo de código aberto que traduz a fala ao vivo nos dois sentidos em reuniões bilíngues, com provedores de IA na nuvem ou, segundo o desenvolvedor, modelos que rodam no seu próprio dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Pense num intérprete entre você e o seu aplicativo de reunião: o Sokuji escuta, traduz e fala o resultado por um microfone virtual ou o mostra como legendas. Você escolhe se o reconhecimento, a tradução e a voz sintética vêm de um provedor na nuvem ou de modelos no seu computador.',
          },
        ],
        items: [
          'Instale um aplicativo de desktop pela página de versões do GitHub (instalador EXE para Windows, PKG para macOS, DEB ou AppImage para Linux), adicione a extensão do Chrome ou Edge pela loja ou, segundo a página de download do desenvolvedor, use o aplicativo para iOS ou Android.',
          'Escolha um provedor: sua própria chave de API, uma conta pré-paga da Kizuna AI ou modelos no dispositivo que, segundo o desenvolvedor, não exigem conta nem chave.',
          'Segundo o desenvolvedor, o conteúdo das reuniões vai direto do seu dispositivo para o provedor escolhido e, com modelos apenas no dispositivo, fica no seu computador; a página de privacidade cita as exceções, entre elas os mecanismos online da Microsoft.',
          'Estatísticas de uso e relatórios de erro vão para a PostHog, e a política de privacidade de 21 de novembro de 2026 diz que os aplicativos não têm uma chave para desligá-los.',
          'A PromptQuorum não testou o aplicativo; precisão do reconhecimento, qualidade da tradução, latência e velocidade dos modelos no dispositivo, portanto, não foram verificadas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A página de privacidade diz que, com modelos no dispositivo, o conteúdo das reuniões nunca sai do seu computador depois que os modelos são baixados. A PromptQuorum não inspecionou o tráfego de rede e só pode repassar isso como afirmação do desenvolvedor.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Visão geral',
        content: [
          '**O Sokuji é um aplicativo de tradução de fala ao vivo da Kizuna AI Lab, publicado como aplicativo de desktop para Windows, macOS e Linux e como extensão de navegador para Chrome e Edge, com licença AGPL-3.0.**',
          'Ele é desenvolvido abertamente em [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji). O repositório foi criado em abril de 2025; o GitHub lista 13 versões entre 19 de novembro e 23 de dezembro de 2026, a mais recente é a 0.59.0 de 23 de dezembro de 2026, e o último commit no ramo principal é de 23 de dezembro de 2026; o desenvolvimento, portanto, está ativo e nenhum aviso de projeto abandonado se aplica. Os termos de uso, atualizados em 21 de novembro de 2026, nomeiam a Kizuna AI Lab como fornecedora e são regidos pela lei japonesa, com foro exclusivo nos tribunais de Tóquio. A página [Commerce Disclosure](https://sokuji.kizuna.ai/pt/docs/commerce) do desenvolvedor, que ele apresenta como uma divulgação conforme a lei japonesa e data de 6 de outubro de 2026, nomeia a Kizuna AI Lab como operadora e diz que endereço e telefone são informados mediante solicitação; a PromptQuorum não encontrou endereço de empresa publicado nem número de registro. Segundo o desenvolvedor, o servidor de contas não é de código aberto.',
          'Segundo o desenvolvedor, o Sokuji fica como um microfone entre você e o seu aplicativo de reunião: sua fala é reconhecida, traduzida e dita no outro idioma ou mostrada como legendas, e o que a outra parte diz volta para você como legendas ou lido em voz alta. Um modo bidirecional detecta qual de dois idiomas escolhidos está sendo falado e traduz nos dois sentidos. O README e a documentação do desenvolvedor citam OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, endpoints compatíveis com a OpenAI, uma conta da Kizuna AI e a inferência no dispositivo («Local Inference») como formas de fazer isso. Segundo as notas de versão, a 0.51.0 trouxe ao aplicativo de desktop um histórico («History») com gravações e notas de reunião, e a 0.59.0 uma chave de tradução separada para cada lado.',
          'A PromptQuorum não executou o aplicativo e não verificou precisão do reconhecimento, qualidade da tradução, latência nem velocidade dos modelos no dispositivo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você pode instalar o Sokuji como aplicativo de desktop a partir dos pacotes da página de versões do GitHub ou adicionar a extensão do Chrome ou Edge pela loja; a página de download do desenvolvedor cita as duas e também aplicativos móveis.**',
          'A versão v0.59.0 lista um instalador EXE para Windows, instaladores PKG para macOS em Apple Silicon e Intel, pacotes DEB e AppImage para Linux em x64 e arm64, e a extensão em ZIP. A página de download diz que o instalador do Windows é assinado pela SignPath Foundation e que o aplicativo do macOS é assinado e notarizado. A página da Chrome Web Store mostra a versão 0.58.0, atualizada em 16 de dezembro de 2026.',
        ],
        columns: ['Plataforma', 'Pacote'],
        rows: [
          { 'Plataforma': 'Windows', 'Pacote': 'Instalador EXE (VB-CABLE à parte)' },
          { 'Plataforma': 'macOS (Apple Silicon)', 'Pacote': 'PKG' },
          { 'Plataforma': 'macOS (Intel)', 'Pacote': 'PKG (x64)' },
          { 'Plataforma': 'Linux (x64, arm64)', 'Pacote': 'DEB ou AppImage' },
          { 'Plataforma': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=pt-BR)', 'Pacote': 'Extensão da Chrome Web Store' },
          { 'Plataforma': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'Pacote': 'Extensão do Edge Add-ons' },
          { 'Plataforma': '[iOS](https://apps.apple.com/br/app/id6829729599)', 'Pacote': 'App Store; versão 1.7.1 segundo o arquivo de versão' },
          { 'Plataforma': '[Android](https://sokuji.kizuna.ai/pt/download)', 'Pacote': 'APK 1.7.1 ou teste fechado do Google Play' },
        ],
        note: 'Baixe o aplicativo pela [página de versões do GitHub](https://github.com/kizuna-ai-lab/sokuji/releases/latest) ou pela [página de download](https://sokuji.kizuna.ai/pt/download) do desenvolvedor. A PromptQuorum não executou nenhum instalador nem aplicativo e não verificou se estão assinados ou notarizados; essas indicações vêm do desenvolvedor.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**O Sokuji exige Windows, macOS ou Linux para o aplicativo de desktop e Chromium 116 ou posterior para a extensão; a PromptQuorum não encontrou nenhum mínimo de memória ou GPU nas páginas do desenvolvedor.**',
          'A página [Commerce Disclosure](https://sokuji.kizuna.ai/pt/docs/commerce) do desenvolvedor indica para o aplicativo de desktop Windows 10 ou posterior, macOS 13 ou posterior e Linux (recomenda-se Ubuntu 20.04 ou posterior), e acrescenta uma conexão de banda larga estável e um microfone; a página dele sobre IA local diz que os modelos no dispositivo funcionam sem rede depois do download. Segundo a página de download, o microfone virtual exige o VB-CABLE no Windows, instalado à parte; no macOS o driver de áudio vem no instalador; no Linux o aplicativo cria o microfone virtual via PulseAudio ou PipeWire e exige pulseaudio-utils. A extensão só funciona em sites de reunião compatíveis; para todo o resto é preciso o aplicativo de desktop. Os modelos no dispositivo são baixados uma vez e, segundo o desenvolvedor, o aplicativo detecta sua GPU e carrega o pacote de motor adequado. Segundo a página da App Store, o aplicativo de iOS exige iOS 16.4 ou posterior; a PromptQuorum não encontrou um mínimo para Android nas páginas lidas. A PromptQuorum não mediu nem o uso de memória nem a velocidade.',
        ],
        columns: ['Item', 'Valor indicado'],
        rows: [
          { 'Item': 'Desktop', 'Valor indicado': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (recomendado)' },
          { 'Item': 'Extensão', 'Valor indicado': 'Chrome e Edge, Chromium 116 ou posterior' },
          { 'Item': 'Aplicativo de iOS', 'Valor indicado': 'iOS 16.4 ou posterior (página da App Store)' },
          { 'Item': 'Áudio no Windows', 'Valor indicado': 'VB-CABLE, instalado à parte' },
          { 'Item': 'Áudio no Linux', 'Valor indicado': 'PulseAudio ou PipeWire, pulseaudio-utils' },
          { 'Item': 'Modelos no dispositivo', 'Valor indicado': 'Baixados uma vez; sem GPU cara (README)' },
          { 'Item': 'Memória e GPU', 'Valor indicado': 'Nenhum mínimo encontrado' },
        ],
        note: 'É preciso um provedor para traduzir: modelos no dispositivo, sua própria chave de API ou uma conta da Kizuna AI. Segundo o desenvolvedor, nenhum é necessário para instalar o aplicativo, e não é preciso conta com sua própria chave ou com modelos no dispositivo.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O Sokuji foi feito para a tradução de fala ao vivo em reuniões; microfone virtual, legendas e escolha de provedor complementam isso.** Todos os pontos a seguir são afirmações do desenvolvedor tiradas do site, do README, das notas de versão e da página da App Store.',
        ],
        items: [
          'Tradução bidirecional: você define dois idiomas, e o Sokuji detecta qual está sendo falado e traduz nos dois sentidos; o README associa esse modo à Soniox e cita mais de 60 idiomas, enquanto o site menciona mais de 35 idiomas de tradução e o README lista mais de 99 idiomas para reconhecimento, mais de 55 para tradução e 53 para síntese de voz; os números, portanto, diferem conforme a fonte.',
          'Traduzir a sua própria voz: a outra parte ouve a tradução por um microfone virtual no Zoom, Google Meet, Microsoft Teams, Discord ou em qualquer aplicativo em que se possa escolher um microfone.',
          'Traduzir o que os outros dizem: a extensão traduz o áudio da aba da reunião e o aplicativo de desktop o áudio do sistema, como legendas ao vivo ou lido em voz alta.',
          'Conversa presencial e modo de legendas: segundo o site, duas pessoas diante de um mesmo computador podem usar um fone cada uma e ouvir só a tradução para o seu idioma, ou ler as duas a mesma tela como legendas; o modo de legendas pode ser compartilhado para que a outra parte acompanhe.',
          'Histórico e notas (desktop): segundo as notas de versão, cada sessão é salva no seu computador com transcrição, traduções e gravação, pode ser pesquisada e exportada, e notas com tópicos, decisões e tarefas podem ser geradas com a sua própria chave da OpenAI ou pela Kizuna AI a partir do seu saldo; gravações feitas em outro lugar podem ser importadas via Soniox.',
          'Versão 0.59.0: segundo as notas de versão, uma chave de tradução separada para o que você diz e para o que a outra parte diz, e uma revisão opcional «Review before speaking» que retém cada frase traduzida até você escolher «Send» ou «Skip»; ela vem desligada por padrão.',
          'Modelos no dispositivo: segundo o README, 44 modelos de reconhecimento de fala, 75 de tradução e 137 de síntese de voz, entre eles reconhecimento da família Whisper, pares de idiomas Opus-MT, modelos de linguagem multilíngues como Qwen e TranslateGemma e motores como Piper e Coqui; rodam via WASM e WebGPU.',
          'Provedores na nuvem: a tabela do README cita OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, endpoints compatíveis com a OpenAI (só desktop) e uma conta da Kizuna AI, e o site fala em mais de dez provedores; a política de privacidade e as notas de versão citam também Qwen LiveTranslate e Gemini Transcribe. O README indica clonagem de voz para Palabra.ai, Doubao AST 2.0 e Soniox.',
          'Ferramentas de áudio: supressão de ruído por IA, supressão de eco e uma passagem direta para você ouvir a si mesmo.',
          'Interface: 30 idiomas de interface, um modo simples para a configuração e um modo avançado com exibição da forma de onda.',
          'Celular: segundo a página da App Store, o aplicativo de iOS mostra legendas ao vivo, tem um modo de conversa presencial, pode sobrepor legendas a outros aplicativos e debita as sessões do saldo da sua conta; a PromptQuorum não o instalou.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Traduzir uma reunião envia a voz de outras pessoas ao provedor escolhido, e a clonagem de voz trata a voz de uma pessoa. Avise os participantes com antecedência, confira as regras do seu empregador e da plataforma de reunião e obtenha consentimento antes de clonar a voz de alguém. Isto é informação geral, não aconselhamento jurídico.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**Segundo o desenvolvedor, o conteúdo das reuniões vai direto do seu dispositivo ao provedor de IA escolhido, nunca pela Kizuna AI, e com modelos apenas no dispositivo fica no seu computador; a PromptQuorum não inspecionou o tráfego de rede e não pode confirmar isso.**',
          'A política de privacidade, atualizada em 21 de novembro de 2026, cita as exceções. Com uma conta da Kizuna AI, uma amostra de voz gravada para a clonagem de voz passa pelo servidor do desenvolvedor até a Soniox e depois é descartada; o texto da transcrição de uma sessão para a qual a Kizuna AI escreve notas de reunião passa pelo servidor até a OpenAI e não é armazenado; e uma gravação que a Kizuna AI transcreve no histórico passa pelo servidor até a Soniox e não é armazenada, embora um registro do trabalho permaneça para a cobrança. Sem conta, você usa sua própria chave ou modelos no dispositivo. Segundo a política, o aplicativo móvel usa a Soniox por meio de uma conta da Kizuna AI e pede sua permissão antes de enviar voz pela primeira vez.',
          'Os mecanismos «online» da inferência local, Edge TTS para voz e Bing Translator, não rodam no seu computador. Segundo o desenvolvedor, são usados automaticamente quando nenhum modelo no dispositivo está pronto ou quando você os escolhe, e o texto a ser falado ou traduzido vai então para a Microsoft. Outras conexões sem conteúdo de reunião são downloads de modelos, verificações de atualização, medições de latência para o serviço Soniox ou Qwen em uso, além das estatísticas de uso e dos relatórios de erro. A política cita regiões da Soniox nos Estados Unidos, na União Europeia, no Japão e na Índia, e diz que dados também podem ser processados na China continental se você escolher a região de Pequim para a Qwen ou usar a Volcengine.',
          'Segundo o desenvolvedor, estatísticas de uso e relatórios de erro vão para a PostHog nos Estados Unidos e, após o login, são vinculados ao identificador da conta, ao e-mail e ao nome; a política diz que atualmente não há nenhuma chave no aplicativo para desligá-los. Uma conta da Kizuna AI guarda e-mail, registros de login, saldo e uso, além de dados de pagamento recebidos da Stripe; o desenvolvedor declara que não vende nem aluga dados e não treina modelos com eles.',
          'Segundo o desenvolvedor, o código-fonte do aplicativo de desktop e da extensão é público no GitHub sob a AGPL-3.0, então essa parte do fluxo de dados pode ser examinada. A PromptQuorum não encontrou em 23 de dezembro de 2026 código-fonte público dos aplicativos móveis nem do servidor de contas e não examinou nenhum código; segundo o desenvolvedor, o servidor de contas não é de código aberto.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        content: [
          '**O Sokuji serve para quem conversa além de uma barreira de idioma e quer tradução dentro dos aplicativos de reunião que já usa.**',
        ],
        items: [
          'Pessoas em reuniões bilíngues que querem que o outro lado ouça uma voz traduzida por um microfone virtual, em qualquer aplicativo e não só no navegador.',
          'Ouvintes de aulas, palestras ou vídeos que querem legendas traduzidas ao vivo do que ouvem.',
          'Palestrantes que querem que o público leia legendas traduzidas da própria fala.',
          'Usuários atentos à privacidade que querem experimentar, segundo o desenvolvedor, reconhecimento, tradução e voz no próprio dispositivo sem chave.',
          'Leitores que preferem um aplicativo cujo código é público sob AGPL-3.0.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que a PromptQuorum não conseguiu verificar',
        content: [
          '**O Sokuji encaixa mal em algumas situações, e várias afirmações não foram verificadas.**',
        ],
        items: [
          'Pouco adequado: situações em que uma tradução errada importa. A página do desenvolvedor diz ela mesma que um modelo grande hospedado ainda está à frente dos modelos no dispositivo em precisão e latência e que, para uma conversa de peso, você provavelmente vai querer um deles; os termos de uso dizem que as traduções podem conter erros e não devem ser a única base para comunicações críticas, documentos jurídicos, informações médicas ou usos ligados à segurança.',
          'Pouco adequado: quem precisa poder desligar as estatísticas de uso. A política de privacidade de 21 de novembro de 2026 diz que atualmente não há nenhuma configuração no aplicativo para isso.',
          'Não verificado: precisão do reconhecimento, qualidade da tradução, latência e velocidade dos modelos no dispositivo em notebooks comuns. A PromptQuorum não executou o aplicativo.',
          'Não verificado: a afirmação de que com modelos no dispositivo nada sai do dispositivo, além dos mecanismos online da Microsoft, downloads de modelos, verificações de atualização e estatísticas de uso; a PromptQuorum não inspecionou o tráfego de rede.',
          'Não verificado: se o instalador do Windows é assinado e o aplicativo do macOS notarizado; são afirmações do desenvolvedor, e a página de projeto da SignPath Foundation que foi lida lista o Sokuji como projeto, mas não diz nada sobre um instalador específico.',
          'Pouco claro: o repositório ainda contém um arquivo de privacidade da extensão de 3 de junho de 2025 que descreve as análises como opcionais, com uma chave no aplicativo, enquanto a política atual diz que não há; a PromptQuorum trata a política atual como a que vale.',
          'Não verificado: os aplicativos móveis. A página de download do desenvolvedor e a App Store os citam, mas a lista de plataformas do README só menciona desktop e navegador, e a PromptQuorum não instalou os aplicativos móveis.',
          'Não verificado: detalhes da empresa além do nome Kizuna AI Lab (segundo a página Commerce Disclosure, o endereço é informado mediante solicitação; nenhum número de registro encontrado) e testes independentes: a página da Chrome Web Store, a página espelho do SourceForge e uma publicação no Substack, lidas em 23 de dezembro de 2026, não contêm nenhum teste prático, e a página do Chrome mostra 4,6 estrelas em 8 avaliações.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji em comparação com alternativas',
        itemHeadings: true,
        content: [
          '**O Sokuji se sobrepõe a ferramentas que transcrevem ou legendam fala, mas foi feito para a tradução ao vivo em reuniões; a PromptQuorum não o comparou na prática com elas.** As ferramentas a seguir estão no diretório e são descritas com base nas próprias análises.',
          'As plataformas de reunião também oferecem tradução própria. Segundo a [página de suporte da Microsoft](https://support.microsoft.com/pt-br/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260), as legendas traduzidas ao vivo em reuniões do Teams fazem parte do Teams Premium e do Microsoft Copilot, e a [página de suporte do Google](https://support.google.com/meet/answer/10964115?hl=pt-BR) cita determinadas edições do Google Workspace para legendas traduzidas no Meet; ambas foram lidas em 23 de dezembro de 2026. Como o Sokuji é um aplicativo à parte, a PromptQuorum não o comparou com esses recursos.',
        ],
        columns: ['Ferramenta', 'Indicado nas fontes'],
        rows: [
          { 'Ferramenta': 'Sokuji', 'Indicado nas fontes': 'AGPL-3.0; desktop, navegador, celular; tradução ao vivo nos dois sentidos' },
          { 'Ferramenta': '[Buzz](/pt/power-local-llm/buzz-captions-review)', 'Indicado nas fontes': 'MIT; Mac/Windows/Linux; transcrição local com Whisper' },
          { 'Ferramenta': '[Sablate](/pt/power-local-llm/sablate-review)', 'Indicado nas fontes': 'Código fechado; Windows/Mac; legendas e tradução' },
          { 'Ferramenta': '[Minutes](/pt/power-local-llm/minutes-review)', 'Indicado nas fontes': 'MIT; Mac/Windows; notas de reunião a partir da transcrição' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Sokuji funciona offline?',
            a: 'Segundo o desenvolvedor, sim, depois que os modelos no dispositivo são baixados: reconhecimento, tradução e síntese de voz rodam então sem rede no seu computador. Segundo a página de privacidade, os mecanismos «online» Edge TTS e Bing Translator precisam de rede e enviam texto à Microsoft, e o aplicativo continua fazendo conexões para atualizações e estatísticas. A PromptQuorum não testou isso.',
          },
          {
            q: 'O Sokuji é gratuito?',
            a: 'Segundo o desenvolvedor, o aplicativo é gratuito e de código aberto sob a AGPL-3.0, e os modelos no dispositivo não custam nada. Os provedores na nuvem cobram por conta própria se você usa sua chave. Uma conta da Kizuna AI usa um saldo pré-pago em dólares americanos; a página Commerce Disclosure e os termos, lidos em 23 de dezembro de 2026, citam recargas de 5 a 100 dólares americanos com validade de um ano, indicam que pedidos de reembolso do saldo não usado podem ser feitos em até 14 dias após a compra e que pode haver uma taxa de processamento, dizem que o saldo promocional não é reembolsável e mencionam um crédito de teste válido por sete dias. A PromptQuorum não criou conta.',
          },
          {
            q: 'Com quais aplicativos de reunião o Sokuji funciona?',
            a: 'O aplicativo de desktop se apresenta como um microfone, então qualquer aplicativo em que se possa escolher um microfone pode usá-lo. Segundo a página de download, a extensão foi feita para Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town e Yandex Telemost.',
          },
          {
            q: 'O Sokuji envia minhas reuniões para a Kizuna AI?',
            a: 'Segundo o desenvolvedor, não: o conteúdo das reuniões vai direto ao provedor escolhido. As exceções citadas são amostras de voz para clonagem, transcrições para notas de reunião e gravações transcritas no histórico com uma conta da Kizuna AI; elas passam pelo servidor do desenvolvedor e não são armazenadas. A PromptQuorum não inspecionou o tráfego de rede.',
          },
          {
            q: 'Posso desligar as estatísticas de uso?',
            a: 'A política de privacidade de 21 de novembro de 2026 diz que atualmente não há nenhuma chave no aplicativo para desligá-las. Um arquivo de privacidade mais antigo do repositório descreve uma opção de desativação; confira portanto a configuração no aplicativo antes de confiar em uma ou outra indicação.',
          },
          {
            q: 'Com que frequência o Sokuji é atualizado?',
            a: 'O GitHub lista 13 versões entre 19 de novembro e 23 de dezembro de 2026, da 0.51.0 à 0.59.0, publicada em 23 de dezembro de 2026; o último commit no ramo principal também é de 23 de dezembro de 2026.',
          },
          {
            q: 'Em quais sistemas o Sokuji roda?',
            a: 'Segundo a página «Commerce Disclosure» do desenvolvedor, o aplicativo de desktop exige Windows 10 ou posterior, macOS 13 ou posterior ou Linux (recomenda-se Ubuntu 20.04 ou posterior). A extensão do Chrome e Edge exige Chromium 116 ou posterior e, segundo a página da App Store, o aplicativo de iOS exige iOS 16.4 ou posterior. A PromptQuorum não encontrou nenhum mínimo de memória ou GPU e não mediu nem o uso de memória nem a velocidade.',
          },
          {
            q: 'Preciso de uma conta ou de uma chave de API para o Sokuji?',
            a: 'Segundo o desenvolvedor, não é preciso conta com sua própria chave de API ou com modelos no dispositivo, e nada disso é necessário só para instalar o aplicativo. Para traduzir, você precisa de uma de três fontes: modelos no dispositivo, sua própria chave de API de um provedor na nuvem ou uma conta pré-paga da Kizuna AI.',
          },
          {
            q: 'Quais provedores de tradução o Sokuji aceita?',
            a: 'O README e a documentação do desenvolvedor citam OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, endpoints compatíveis com a OpenAI (só desktop), uma conta da Kizuna AI e a inferência local no dispositivo. A clonagem de voz é indicada para Palabra.ai, Doubao AST 2.0 e Soniox. Segundo o desenvolvedor, o conteúdo das reuniões vai então para o provedor que você escolheu.',
          },
          {
            q: 'O que faz o modo bidirecional?',
            a: 'Segundo o desenvolvedor, você define dois idiomas, e o Sokuji detecta qual está sendo falado e traduz nos dois sentidos, como voz traduzida ou legendas ao vivo. O README associa esse modo à Soniox e cita mais de 60 idiomas. A PromptQuorum não testou nem a detecção do idioma nem a qualidade da tradução.',
          },
          {
            q: 'O Sokuji exige software de áudio adicional?',
            a: 'Segundo a página de download, o microfone virtual exige o VB-CABLE no Windows, instalado à parte; no macOS o driver de áudio vem com o instalador; no Linux o aplicativo cria o microfone virtual via PulseAudio ou PipeWire e exige pulseaudio-utils. A extensão só funciona em sites de reunião compatíveis; para outros aplicativos é preciso o aplicativo de desktop.',
          },
          {
            q: 'Como os modelos no dispositivo se comparam aos da nuvem?',
            a: 'A PromptQuorum não mediu isso. A página de IA local do desenvolvedor diz ela mesma que um modelo grande hospedado ainda está à frente dos modelos no dispositivo em precisão e latência e que, para uma conversa importante, você provavelmente vai querer um deles. Os modelos no dispositivo são baixados uma vez e, segundo o README, não exigem uma GPU cara.',
          },
          {
            q: 'Onde fica o repositório do Sokuji no GitHub e onde baixo o aplicativo?',
            a: 'Segundo o repositório, o código está sob a AGPL-3.0 em github.com/kizuna-ai-lab/sokuji. A página de download do desenvolvedor e a página de versões do GitHub listam os instaladores de desktop, a extensão está na Chrome Web Store e no Edge Add-ons, e a página de download cita também aplicativos móveis. A PromptQuorum não executou nenhum deles.',
          },
          {
            q: 'Existe um aplicativo móvel do Sokuji?',
            a: 'Segundo a página de download e o arquivo de versão do desenvolvedor, sim: um aplicativo de iOS na App Store e um de Android como APK ou teste fechado do Google Play, ambos na versão 1.7.1 em 23 de dezembro de 2026. A lista de plataformas do README só cita desktop e navegador, e a PromptQuorum não instalou os aplicativos móveis.',
          },
          {
            q: 'O que significa o nome Sokuji?',
            a: 'O README escreve o nome como 即時 e apresenta o Sokuji como a ferramenta principal do desenvolvedor para comunicação em tempo real entre idiomas. Ele explica o nome Kizuna do desenvolvedor como «laço» em japonês. A PromptQuorum não encontrou outra definição nas páginas lidas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O Sokuji vale uma olhada se você faz reuniões bilíngues e quer tradução ao vivo nos dois sentidos por aplicativo de desktop ou extensão de navegador, com a opção entre provedores na nuvem e, segundo o desenvolvedor, modelos no dispositivo.**',
          'No papel, ele cobre muita coisa: microfone virtual para qualquer aplicativo, legendas, segundo o desenvolvedor a detecção do idioma falado nos dois sentidos, vários provedores na nuvem, modelos locais, um histórico com notas no desktop e uma base de código aberta. O desenvolvimento está ativo, com 13 versões entre 19 de novembro e 23 de dezembro de 2026.',
          'As contrapartidas são reais: o próprio desenvolvedor diz que a qualidade no dispositivo fica atrás dos grandes modelos hospedados, a política atual diz que as estatísticas de uso não podem ser desligadas no aplicativo, e a PromptQuorum não testou nada. Experimente numa conversa sem muito em jogo e confira o reconhecimento e a tradução nos dois idiomas antes de confiar nele.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Sokuji](https://sokuji.kizuna.ai/pt) — recursos e cenários de uso, lido em 23 de dezembro de 2026.',
          '[Página de download](https://sokuji.kizuna.ai/pt/download) — plataformas, requisitos de instalação e indicações de assinatura, lido em 23 de dezembro de 2026.',
          '[Arquivo de versão dos aplicativos móveis](https://sokuji.kizuna.ai/mobile/version.json) — versões e formas de instalação dos aplicativos móveis, lido em 23 de dezembro de 2026.',
          '[Página de IA local](https://sokuji.kizuna.ai/pt/local-ai) — modelos no dispositivo e a comparação do desenvolvedor com modelos na nuvem, lido em 23 de dezembro de 2026.',
          '[Resumo de privacidade](https://sokuji.kizuna.ai/pt/privacy) — para onde vai o conteúdo das reuniões, lido em 23 de dezembro de 2026.',
          '[Política de privacidade](https://sokuji.kizuna.ai/pt/docs/privacy) — dados coletados e prazos de retenção, atualizada em 21 de novembro de 2026, lido em 23 de dezembro de 2026.',
          '[Termos de uso](https://sokuji.kizuna.ai/pt/docs/terms) — fornecedor, créditos, lei aplicável e foro, atualizados em 21 de novembro de 2026, lido em 23 de dezembro de 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/pt/docs/commerce) — operador, condições do saldo e requisitos de sistema, apresentada pelo desenvolvedor como divulgação conforme a lei japonesa e datada de 6 de outubro de 2026, lido em 23 de dezembro de 2026.',
          '[Repositório do GitHub](https://github.com/kizuna-ai-lab/sokuji) — licença, data de criação e último commit, lido em 23 de dezembro de 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — recursos, provedores, números de modelos, instalação e notas de privacidade, lido em 23 de dezembro de 2026.',
          '[Versões do GitHub](https://github.com/kizuna-ai-lab/sokuji/releases) — datas de versão, pacotes da v0.59.0 e notas de versão da v0.51.0 e da v0.59.0, lido em 23 de dezembro de 2026.',
          '[Arquivo de privacidade antigo](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — política de privacidade da extensão de 3 de junho de 2025, lido em 23 de dezembro de 2026.',
          '[Página de projeto da SignPath Foundation](https://signpath.org/projects/sokuji) — lista o Sokuji como projeto de assinatura de código, lido em 23 de dezembro de 2026.',
          '[Página da Chrome Web Store](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=pt-BR) — versão da extensão, data de atualização e avaliação, lido em 23 de dezembro de 2026.',
          '[Página da App Store](https://apps.apple.com/br/app/id6829729599) — descrição do aplicativo de iOS, requisitos e histórico de versões, lido em 23 de dezembro de 2026.',
          '[Suporte da Microsoft: legendas ao vivo no Teams](https://support.microsoft.com/pt-br/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — licenças para legendas traduzidas, lido em 23 de dezembro de 2026.',
          '[Suporte do Google: legendas traduzidas no Meet](https://support.google.com/meet/answer/10964115?hl=pt-BR) — edições do Workspace para legendas traduzidas, lido em 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — síntese de voz, reconhecimento de voz e agentes de voz lado a lado.',
          '[Análise do Buzz](/pt/power-local-llm/buzz-captions-review) — transcrição Whisper local no desktop.',
          '[Análise do Sablate](/pt/power-local-llm/sablate-review) — legendas e tradução de vídeo no Windows e no Mac.',
          '[Análise do Minutes](/pt/power-local-llm/minutes-review) — notas de reunião a partir da transcrição, gratuito e de código aberto.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-ja.webp',
    title: 'Sokujiレビュー：会議向け双方向音声翻訳',
    seoTitle: 'Sokujiレビュー：会議向けリアルタイム音声翻訳',
    intro:
      'Sokuji 0.59.0は、バイリンガル会議で音声を双方向にリアルタイム翻訳する、オープンソースのデスクトップアプリとChrome・Edge拡張機能です。開発元のダウンロードページにはモバイルアプリも記載されています。クラウドAIプロバイダーのほか、開発元の説明では、音声認識・翻訳・音声合成のモデルを自分の端末で動かすこともできます。ライセンスはAGPL-3.0です。このレビューは、公式サイト、GitHubリポジトリとそのリリース、プライバシーと利用規約のページ、App Storeの掲載ページを、2026年12月23日に読み取った内容に基づいています。PromptQuorumはアプリを実際には試していません。',
    metaDescription:
      'Sokujiはバイリンガル会議向けのオープンソースのリアルタイム音声翻訳アプリで、クラウドまたはオンデバイスモデルで動きます。開発元の説明と未確認の点をまとめました。',
    twitterDescription:
      'Sokuji：バイリンガル会議向けのオープンソースのリアルタイム音声翻訳アプリ。デスクトップ、Chrome・Edge拡張機能、開発元によればモバイルでも使えます。開発元の説明をまとめました。',
    audience:
      'バイリンガルの会議や通話に参加する人、別の言語でリアルタイム字幕を使いたいチーム、音声認識・翻訳・音声合成を端末内で試したいプライバシー重視の人',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sokujiレビュー',
    targetKeywords: [
      'Sokujiレビュー',
      'リアルタイム音声翻訳アプリ',
      '会議 同時通訳 アプリ',
      'オフライン音声翻訳',
      '仮想マイク 翻訳',
      'オープンソース 同時翻訳',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokujiは、バイリンガル会議で音声を双方向にリアルタイム翻訳するオープンソースのアプリで、クラウドAIプロバイダー、または開発元の説明ではオンデバイスモデルを使います。** 開発元によれば、デスクトップとChrome・Edgeで動き、無料です。PromptQuorumはこのアプリを試していません。',
    quickAnswerTop: {
      ja: {
        question: 'Sokujiとは何で、どんな人向けですか？',
        answer:
          'Sokujiは会議向けのリアルタイム音声翻訳アプリで、Kizuna AI LabがGitHubで公開開発しています。言語の壁を越えて話す人が、普段使っているアプリの中で翻訳音声や字幕を使いたい場合に向いています。',
        bullets: [
          'ライセンスはAGPL-3.0です。開発元によればアプリは無料で、オンデバイスモデルにはアカウントもAPIキーも不要です。',
          '開発元によれば、双方向モードは選んだ2つの言語のどちらが話されているかを検出し、翻訳音声またはリアルタイム字幕として双方向に翻訳します。',
          '開発元によれば、OpenAI、Google Gemini、Soniox、Palabra.ai、Doubao AST 2.0などのクラウドプロバイダー、またはオンデバイスモデルで動きます。クラウド利用の費用はプロバイダー、またはKizuna AIのプリペイド残高から差し引かれます。',
          '開発元によれば、デスクトップアプリはWindows・macOS・Linuxで仮想マイクとして働き、Chrome・Edge拡張機能は対応する会議サイトで動きます。開発元のダウンロードページにはiOSとAndroidのアプリも記載されています。',
          'バージョン0.59.0は2026年12月23日にリリースされ、メインブランチの最新コミットは2026年12月23日です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '概要', anchor: 'overview' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '機能', anchor: 'features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: 'PromptQuorumが確認できなかったこと', anchor: 'who-should-not-use' },
      { label: '代替ツール', anchor: 'alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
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
            text: 'Sokujiは、バイリンガル会議で音声を双方向にリアルタイム翻訳するオープンソースのアプリで、クラウドAIプロバイダー、または開発元の説明では自分の端末で動くモデルを使います。',
          },
          {
            type: 'plain-terms',
            text: 'あなたと会議アプリのあいだに通訳が入るようなものです。Sokujiが聞き取って翻訳し、結果を仮想マイクから話すか、字幕として表示します。音声認識・翻訳・音声合成をクラウドプロバイダーに任せるか、自分のパソコン上のモデルで動かすかは選べます。',
          },
        ],
        items: [
          'GitHubのリリースページからデスクトップアプリ（Windowsはセットアップ用EXE、macOSはPKG、LinuxはDEBまたはAppImage）を入れるか、ストアからChrome・Edge拡張機能を追加します。開発元のダウンロードページによれば、iOS・Androidアプリも使えます。',
          'プロバイダーを選びます。自分のAPIキー、Kizuna AIのプリペイドアカウント、または開発元によればアカウントもキーも不要なオンデバイスモデルです。',
          '開発元によれば、会議の内容は端末から選んだプロバイダーへ直接送られ、オンデバイスモデルだけを使う場合はパソコンの中にとどまります。プライバシーページはMicrosoftのオンラインエンジンなどの例外を挙げています。',
          '利用統計とエラーレポートはPostHogに送られ、2026年11月21日付のプライバシーポリシーには、アプリにこれをオフにするスイッチはないと書かれています。',
          'PromptQuorumはアプリを試していないため、認識精度、翻訳品質、遅延、オンデバイスモデルの速度は未確認です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーページには、オンデバイスモデルを使う場合、モデルのダウンロード後は会議の内容がパソコンの外に出ないと書かれています。PromptQuorumはネットワーク通信を調べていないため、開発元の記述として伝えるにとどまります。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概要',
        content: [
          '**Sokujiは、Kizuna AI Labが公開しているリアルタイム音声翻訳アプリで、Windows・macOS・Linux向けデスクトップアプリとChrome・Edge向けブラウザ拡張機能として、AGPL-3.0のもとで配布されています。**',
          '開発は[github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji)で公開されています。リポジトリは2025年4月に作成され、GitHubには2026年11月19日から2026年12月23日までに13件のリリースがあり、最新は2026年12月23日のバージョン0.59.0、メインブランチの最新コミットも2026年12月23日です。開発は活発で、放置プロジェクトの警告は当てはまりません。2026年11月21日更新の利用規約はKizuna AI Labを提供者とし、準拠法は日本法、専属的な管轄裁判所は東京の裁判所です。開発元が日本法に基づく表示だとする[Commerce Disclosure](https://sokuji.kizuna.ai/ja/docs/commerce)ページ（2026年10月6日付）は、Kizuna AI Labを運営者とし、住所と電話番号は請求があれば開示すると書いています。PromptQuorumは、公開されている会社の住所も登記番号も見つけられませんでした。開発元によれば、アカウント用サーバーはオープンソースではありません。',
          '開発元によれば、Sokujiはあなたと会議アプリのあいだのマイクとして働きます。あなたの音声を認識して翻訳し、相手の言語で話すか字幕として表示し、相手の発言も字幕または読み上げで返します。双方向モードは選んだ2つの言語のどちらが話されているかを検出し、双方向に翻訳します。READMEと開発元のドキュメントは、その手段としてOpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、Qwen LiveTranslate、OpenAI互換エンドポイント、Kizuna AIアカウント、端末上の推論（「Local Inference」）を挙げています。リリースノートによれば、バージョン0.51.0で録音と会議ノートを含む履歴（「History」）がデスクトップアプリに加わり、バージョン0.59.0で話す側ごとに翻訳をオン・オフするスイッチが加わりました。',
          'PromptQuorumはアプリを実行しておらず、認識精度、翻訳品質、遅延、オンデバイスモデルの速度は確認していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Sokujiは、GitHubのリリースページのパッケージからデスクトップアプリとして入れるか、ストアからChrome・Edge拡張機能を追加して使います。開発元のダウンロードページにはこの両方に加えてモバイルアプリも記載されています。**',
          'リリースv0.59.0には、Windows用のセットアップEXE、Apple SiliconとIntel向けのmacOS用PKGインストーラー、x64とarm64向けのLinux用DEBパッケージとAppImage、拡張機能のZIPが並んでいます。ダウンロードページには、WindowsインストーラーはSignPath Foundationを通じてコード署名され、macOSアプリは署名と公証が済んでいると書かれています。Chrome Web Storeの掲載ページはバージョン0.58.0（2026年12月16日更新）を表示しています。',
        ],
        columns: ['プラットフォーム', 'パッケージ'],
        rows: [
          { 'プラットフォーム': 'Windows', 'パッケージ': 'セットアップEXE（VB-CABLEは別途）' },
          { 'プラットフォーム': 'macOS（Apple Silicon）', 'パッケージ': 'PKG' },
          { 'プラットフォーム': 'macOS（Intel）', 'パッケージ': 'PKG（x64）' },
          { 'プラットフォーム': 'Linux（x64、arm64）', 'パッケージ': 'DEBまたはAppImage' },
          { 'プラットフォーム': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ja)', 'パッケージ': 'Chrome Web Storeの拡張機能' },
          { 'プラットフォーム': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'パッケージ': 'Edgeアドオンの拡張機能' },
          { 'プラットフォーム': '[iOS](https://apps.apple.com/jp/app/id6829729599)', 'パッケージ': 'App Store（バージョンファイルでは1.7.1）' },
          { 'プラットフォーム': '[Android](https://sokuji.kizuna.ai/ja/download)', 'パッケージ': 'APK 1.7.1またはGoogle Playクローズドテスト' },
        ],
        note: '[GitHubのリリースページ](https://github.com/kizuna-ai-lab/sokuji/releases/latest)または開発元の[ダウンロードページ](https://sokuji.kizuna.ai/ja/download)から入手します。PromptQuorumはインストーラーもアプリも実行しておらず、署名や公証の有無も確認していません。これらは開発元の記述です。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        content: [
          '**Sokujiのデスクトップアプリに必要なのはWindows、macOS、Linuxのいずれかで、拡張機能にはChromium 116以降が必要です。PromptQuorumは、開発元のページでメモリやGPUの最小要件を見つけられませんでした。**',
          '開発元の[Commerce Disclosure](https://sokuji.kizuna.ai/ja/docs/commerce)ページは、デスクトップアプリの対象としてWindows 10以降、macOS 13以降、Linux（Ubuntu 20.04以降を推奨）を挙げ、安定したブロードバンド接続とマイクも挙げています。ローカルAIのページには、オンデバイスモデルはダウンロード後にネットワークなしで動くと書かれています。ダウンロードページによれば、仮想マイクにはWindowsでVB-CABLEが必要で別途インストールします。macOSではオーディオドライバーがインストーラーに含まれ、LinuxではPulseAudioまたはPipeWireで仮想マイクを作り、pulseaudio-utilsが必要です。拡張機能は対応する会議サイトでしか動かないため、それ以外ではデスクトップアプリが必要です。オンデバイスモデルは一度ダウンロードすれば使え、開発元によればアプリがGPUを検出して適切なエンジンパッケージを読み込みます。App Storeの掲載ページによれば、iOSアプリにはiOS 16.4以降が必要です。Androidの最小要件は、読み取ったページでは見つかりませんでした。PromptQuorumはメモリ使用量も速度も測っていません。',
        ],
        columns: ['項目', '記載されている内容'],
        rows: [
          { '項目': 'デスクトップ', '記載されている内容': 'Windows 10以降、macOS 13以降、Ubuntu 20.04以降（推奨）' },
          { '項目': '拡張機能', '記載されている内容': 'Chrome・Edge、Chromium 116以降' },
          { '項目': 'iOSアプリ', '記載されている内容': 'iOS 16.4以降（App Storeの掲載ページ）' },
          { '項目': 'Windowsの音声', '記載されている内容': 'VB-CABLE、別途インストール' },
          { '項目': 'Linuxの音声', '記載されている内容': 'PulseAudioまたはPipeWire、pulseaudio-utils' },
          { '項目': 'オンデバイスモデル', '記載されている内容': '一度ダウンロード、高価なGPU不要（README）' },
          { '項目': 'メモリとGPU', '記載されている内容': '最小要件は見つからず' },
        ],
        note: '翻訳にはプロバイダーが必要です。オンデバイスモデル、自分のAPIキー、またはKizuna AIアカウントのいずれかです。開発元によれば、インストールにはどれも不要で、自分のキーやオンデバイスモデルで使うならアカウントも不要です。',
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**Sokujiは会議でのリアルタイム音声翻訳のために作られており、仮想マイク、字幕、プロバイダーの選択がそれを補います。** 以下はすべて、公式サイト、README、リリースノート、App Storeの掲載ページにある開発元の記述です。',
        ],
        items: [
          '双方向翻訳：2つの言語を設定すると、Sokujiがどちらが話されているかを検出して双方向に翻訳します。READMEはこのモードをSonioxに結びつけて60以上の言語を挙げていますが、公式サイトは翻訳35言語以上、READMEは認識99言語以上・翻訳55言語以上・音声合成53言語としており、出典によって数字が異なります。',
          '自分の声を翻訳：ZoomやGoogle Meet、Microsoft Teams、Discordなど、マイクを選べるアプリで、相手が仮想マイク経由で翻訳を聞きます。',
          '相手の発言を翻訳：拡張機能は会議タブの音声を、デスクトップアプリはシステム音声を、リアルタイム字幕または読み上げで翻訳します。',
          '対面での会話と字幕モード：公式サイトによれば、1台のパソコンを囲む2人がそれぞれイヤホンを片方ずつ着けて自分の言語の翻訳だけを聞くか、同じ画面の字幕を2人で読めます。字幕モードは共有して相手に見せることもできます。',
          '履歴とノート（デスクトップ）：リリースノートによれば、各セッションは文字起こし、翻訳、録音とともにパソコンに保存され、検索とエクスポートができます。話題・決定事項・タスクを含むノートは、自分のOpenAIキーか、残高を使ったKizuna AIで作れ、ほかで録音した音声はSoniox経由で取り込めます。',
          'バージョン0.59.0：リリースノートによれば、自分の発言と相手の発言で翻訳をそれぞれオン・オフできるスイッチと、翻訳された各文を「Send」か「Skip」を選ぶまで保留する任意の確認機能「Review before speaking」が加わりました。後者は初期設定でオフです。',
          'オンデバイスモデル：READMEによれば、音声認識44、翻訳75、音声合成137のモデルがあり、Whisper系の認識、Opus-MTの言語ペア、QwenやTranslateGemmaなどの多言語言語モデル、PiperやCoquiなどのエンジンを含みます。WASMとWebGPUで動きます。',
          'クラウドプロバイダー：READMEの表にはOpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、OpenAI互換エンドポイント（デスクトップのみ）、Kizuna AIアカウントが挙がり、公式サイトは10社以上としています。プライバシーポリシーとリリースノートはQwen LiveTranslateとGemini Transcribeも挙げています。READMEは、Palabra.ai、Doubao AST 2.0、Sonioxで音声クローンができるとしています。',
          '音声ツール：AIノイズ抑制、エコー抑制、自分の声を聞くためのパススルー。',
          'インターフェース：30の表示言語、セットアップ用のシンプルモード、波形表示のある詳細モード。日本語では、開発元の[日本語サイト](https://sokuji.kizuna.ai/ja)、[日本語のREADME](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/README.ja.md)、日本語に対応するApp Storeの掲載ページが読み取れました。',
          'モバイル：App Storeの掲載ページによれば、iOSアプリはリアルタイム字幕を表示し、対面会話モードがあり、ほかのアプリの上に字幕を重ねて表示でき、セッションはアカウント残高から差し引かれます。PromptQuorumはインストールしていません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '会議を翻訳すると、ほかの参加者の声が選んだプロバイダーに送られ、音声クローンは特定の人の声を処理します。事前に参加者へ知らせ、勤務先と会議プラットフォームのルールを確認し、誰かの声をクローンする前に同意を得てください。これは一般的な情報であり、法的助言ではありません。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**開発元によれば、会議の内容は端末から選んだAIプロバイダーへ直接送られ、Kizuna AIを経由することはなく、オンデバイスモデルだけを使う場合はパソコンの中にとどまります。PromptQuorumはネットワーク通信を調べておらず、確認できません。**',
          '2026年11月21日更新のプライバシーポリシーは、例外を挙げています。Kizuna AIアカウントを使う場合、音声クローン用に録音した声のサンプルは開発元のサーバー経由でSonioxに送られ、その後破棄されます。Kizuna AIが会議ノートを書くセッションの文字起こしテキストはサーバー経由でOpenAIに送られ、保存されません。履歴でKizuna AIが文字起こしする録音はサーバー経由でSonioxに送られ、保存されませんが、請求のためジョブの記録は残ります。アカウントがなければ、自分のキーかオンデバイスモデルを使います。ポリシーによれば、モバイルアプリはKizuna AIアカウント経由でSonioxを使い、初めて音声を送る前に許可を求めます。',
          'ローカル推論の「オンライン」エンジンである音声用のEdge TTSとBing Translatorは、パソコン上では動きません。開発元によれば、使えるオンデバイスモデルがないときや自分で選んだときに自動で使われ、話す、または翻訳するテキストはMicrosoftに送られます。会議の内容を含まないその他の通信は、モデルのダウンロード、アップデートの確認、使用中のSonioxまたはQwenサービスへの遅延測定、利用統計とエラーレポートです。ポリシーはSonioxのリージョンとして米国、EU、日本、インドを挙げ、Qwenで北京リージョンを選ぶかVolcengineを使うと、中国本土でもデータが処理されることがあると書いています。',
          '開発元によれば、利用統計とエラーレポートは米国のPostHogに送られ、ログイン後はアカウントID、メールアドレス、名前と結びつきます。ポリシーは、現在アプリにこれをオフにするスイッチはないとしています。Kizuna AIアカウントはメールアドレス、ログイン記録、残高と利用状況、Stripeから受け取る支払い情報を保持します。開発元は、データを販売も貸与もせず、モデルの学習にも使わないとしています。',
          '開発元によれば、デスクトップアプリと拡張機能のソースコードはAGPL-3.0でGitHubに公開されており、データの流れのその部分は確認できます。PromptQuorumは2026年12月23日に、モバイルアプリとアカウント用サーバーの公開ソースコードを見つけられず、コードも調べていません。開発元は、アカウント用サーバーはオープンソースではないとしています。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        content: [
          '**Sokujiは、言語の壁を越えて話し、普段使っている会議アプリの中で翻訳を使いたい人に向いています。**',
        ],
        items: [
          'バイリンガル会議で、ブラウザだけでなくどのアプリでも、相手に仮想マイクで翻訳音声を聞かせたい人。',
          '講義、講演、動画で、聞いている内容のリアルタイム翻訳字幕がほしい人。',
          '自分の講演について、聴衆に翻訳字幕を読んでもらいたい人。',
          '開発元によれば、キーなしで音声認識・翻訳・音声合成を自分の端末で試したいプライバシー重視の人。',
          'AGPL-3.0でコードが公開されているアプリを好む人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorumが確認できなかったこと',
        content: [
          '**Sokujiが向かない場面があり、いくつかの記述は未確認です。**',
        ],
        items: [
          '向かない：誤訳が重大な結果につながる場面。開発元のページ自体が、精度と遅延では大規模なホスト型モデルがまだオンデバイスモデルを上回り、重要な会話ではそちらを使いたくなるだろうと書いています。利用規約も、翻訳には誤りが含まれることがあり、重要な連絡、法的文書、医療情報、安全に関わる用途の唯一の根拠にしてはならないとしています。',
          '向かない：利用統計をオフにする必要がある人。2026年11月21日付のプライバシーポリシーは、現在アプリにこれをオフにする設定はないとしています。',
          '未確認：一般的なノートパソコンでの認識精度、翻訳品質、遅延、オンデバイスモデルの速度。PromptQuorumはアプリを実行していません。',
          '未確認：オンデバイスモデルを使えば、Microsoftのオンラインエンジン、モデルのダウンロード、アップデートの確認、利用統計を除いて何も端末から出ないという記述。PromptQuorumはネットワーク通信を調べていません。',
          '未確認：Windowsインストーラーがコード署名され、macOSアプリが公証されているかどうか。これらは開発元の記述で、読み取ったSignPath Foundationのプロジェクトページは、Sokujiをプロジェクトとして挙げているものの、特定のインストーラーには触れていません。',
          '不明確：リポジトリには、2025年6月3日付の拡張機能のプライバシーファイルが残っており、分析はオプトインでアプリ内にスイッチがあると書かれていますが、現行ポリシーはスイッチはないとしています。PromptQuorumは現行ポリシーを優先します。',
          '未確認：モバイルアプリ。開発元のダウンロードページとApp Storeには記載がありますが、READMEの対応プラットフォーム一覧にはデスクトップとブラウザしかなく、PromptQuorumはモバイルアプリをインストールしていません。',
          '未確認：Kizuna AI Lab以外の会社情報（Commerce Disclosureページによれば住所は請求があれば開示、登記番号は見つからず）と、第三者による検証。2026年12月23日に読み取ったChrome Web Storeの掲載ページ、SourceForgeのミラーページ、Substackの投稿には実際に使った検証が含まれておらず、Chromeの掲載ページは8件の評価で星4.6です。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokujiと代替ツールの比較',
        itemHeadings: true,
        content: [
          '**Sokujiは、音声を文字起こしや字幕にするツールと重なりますが、会議でのリアルタイム翻訳のために作られています。PromptQuorumはこれらのツールと実際に比べてはいません。** 以下のツールはディレクトリに載っており、それぞれのレビューをもとに説明しています。',
          '会議プラットフォームにも独自の翻訳機能があります。[Microsoftのサポートページ](https://support.microsoft.com/ja-jp/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260)によれば、Teams会議のリアルタイム翻訳字幕はTeams PremiumとMicrosoft Copilotの一部で、[Googleのサポートページ](https://support.google.com/meet/answer/10964115?hl=ja)はMeetの翻訳字幕について特定のGoogle Workspaceエディションを挙げています。どちらも2026年12月23日に読み取りました。Sokujiは別のアプリなので、PromptQuorumはこれらの機能とは比べていません。',
        ],
        columns: ['ツール', '情報源での記載'],
        rows: [
          { 'ツール': 'Sokuji', '情報源での記載': 'AGPL-3.0、デスクトップ・ブラウザ・モバイル、双方向リアルタイム翻訳' },
          { 'ツール': '[Buzz](/ja/power-local-llm/buzz-captions-review)', '情報源での記載': 'MIT、Mac/Windows/Linux、ローカルWhisper文字起こし' },
          { 'ツール': '[Sablate](/ja/power-local-llm/sablate-review)', '情報源での記載': 'クローズドソース、Windows/Mac、字幕と翻訳' },
          { 'ツール': '[Minutes](/ja/power-local-llm/minutes-review)', '情報源での記載': 'MIT、Mac/Windows、文字起こしからの議事メモ' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Sokujiはオフラインで動きますか？',
            a: '開発元によれば、オンデバイスモデルをダウンロードしたあとは動きます。音声認識、翻訳、音声合成がパソコン上でネットワークなしに実行されます。プライバシーページによれば、「オンライン」エンジンのEdge TTSとBing Translatorにはネットワークが必要でMicrosoftにテキストを送り、アプリはアップデートと統計のための通信も続けます。PromptQuorumは試していません。',
          },
          {
            q: 'Sokujiは無料ですか？',
            a: '開発元によれば、アプリは無料でAGPL-3.0のオープンソースであり、オンデバイスモデルに費用はかかりません。自分のキーを使えば、クラウドプロバイダーが各自で課金します。Kizuna AIアカウントは米ドルのプリペイド残高を使い、2026年12月23日に読み取ったCommerce Disclosureページと規約は、5〜100米ドルのチャージと有効期間1年を挙げ、未使用残高の返金リクエストは購入から14日以内に行え手数料がかかる場合があること、プロモーション残高は返金できないことを述べ、有効期間7日の試用クレジットにも触れています。PromptQuorumはアカウントを作っていません。',
          },
          {
            q: 'Sokujiはどの会議アプリで使えますか？',
            a: 'デスクトップアプリはマイクとして自分を登録するため、マイクを選べるアプリならどれでも使えます。ダウンロードページによれば、拡張機能はZoom、Google Meet、Microsoft Teams、Slack、Discord、Jitsi Meet、Whereby、Gather Town、Yandex Telemost向けに作られています。',
          },
          {
            q: 'Sokujiは会議をKizuna AIに送りますか？',
            a: '開発元によれば、送りません。会議の内容は選んだプロバイダーへ直接送られます。挙げられている例外は、Kizuna AIアカウントでの音声クローン用の声のサンプル、会議ノート用の文字起こし、履歴で文字起こしする録音で、開発元のサーバー経由になりますが保存されません。PromptQuorumはネットワーク通信を調べていません。',
          },
          {
            q: '利用統計をオフにできますか？',
            a: '2026年11月21日付のプライバシーポリシーは、現在アプリにこれをオフにするスイッチはないとしています。リポジトリの古いプライバシーファイルにはオプトアウトの記述があるため、どちらかの記述に頼る前にアプリの設定を確認してください。',
          },
          {
            q: 'Sokujiはどのくらいの頻度で更新されますか？',
            a: 'GitHubには、2026年11月19日から2026年12月23日までに13件のリリースがあり、バージョン0.51.0から0.59.0まで、最新の0.59.0は2026年12月23日にリリースされました。メインブランチの最新コミットも2026年12月23日です。',
          },
          {
            q: 'Sokujiはどの環境で動きますか？',
            a: '開発元の「Commerce Disclosure」ページによれば、デスクトップアプリにはWindows 10以降、macOS 13以降、またはLinux（Ubuntu 20.04以降を推奨）が必要です。Chrome・Edge拡張機能にはChromium 116以降が必要で、App Storeの掲載ページによればiOSアプリにはiOS 16.4以降が必要です。PromptQuorumはメモリやGPUの最小要件を見つけられず、メモリ使用量も速度も測っていません。',
          },
          {
            q: 'SokujiにはアカウントやAPIキーが必要ですか？',
            a: '開発元によれば、自分のAPIキーやオンデバイスモデルで使うならアカウントは不要で、インストールだけならどちらも必要ありません。翻訳するには、オンデバイスモデル、クラウドプロバイダーの自分のAPIキー、Kizuna AIのプリペイドアカウントのいずれかが必要です。',
          },
          {
            q: 'Sokujiはどの翻訳プロバイダーに対応していますか？',
            a: 'READMEと開発元のドキュメントは、OpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、Qwen LiveTranslate、OpenAI互換エンドポイント（デスクトップのみ）、Kizuna AIアカウント、端末上のローカル推論を挙げています。音声クローンはPalabra.ai、Doubao AST 2.0、Sonioxで挙げられています。開発元によれば、その場合の会議の内容は選んだプロバイダーへ送られます。',
          },
          {
            q: '双方向モードは何をしますか？',
            a: '開発元によれば、2つの言語を設定すると、Sokujiがどちらが話されているかを検出し、翻訳音声またはリアルタイム字幕として双方向に翻訳します。READMEはこのモードをSonioxに結びつけて60以上の言語を挙げています。PromptQuorumは言語検出も翻訳品質も試していません。',
          },
          {
            q: 'Sokujiには追加の音声ソフトが必要ですか？',
            a: 'ダウンロードページによれば、仮想マイクにはWindowsでVB-CABLEが必要で別途インストールします。macOSではオーディオドライバーがインストーラーに付属し、LinuxではPulseAudioまたはPipeWireで仮想マイクを作り、pulseaudio-utilsが必要です。拡張機能は対応する会議サイトでしか動かないため、ほかのアプリにはデスクトップアプリが必要です。',
          },
          {
            q: 'オンデバイスモデルはクラウドモデルと比べてどうですか？',
            a: 'PromptQuorumは測っていません。開発元のローカルAIのページ自体が、精度と遅延では大規模なホスト型モデルがまだオンデバイスモデルを上回り、重要な会話ではそちらを使いたくなるだろうと書いています。オンデバイスモデルは一度ダウンロードすれば使え、READMEによれば高価なGPUは不要です。',
          },
          {
            q: 'SokujiのGitHubリポジトリはどこで、どこからダウンロードしますか？',
            a: 'リポジトリによれば、コードはgithub.com/kizuna-ai-lab/sokujiでAGPL-3.0のもとにあります。デスクトップ用インストーラーは開発元のダウンロードページとGitHubのリリースページに並び、拡張機能はChrome Web StoreとEdgeアドオンにあり、ダウンロードページにはモバイルアプリも記載されています。PromptQuorumはどれも実行していません。',
          },
          {
            q: 'Sokujiのモバイルアプリはありますか？',
            a: '開発元のダウンロードページとバージョンファイルによれば、あります。App StoreのiOSアプリと、APKまたはGoogle PlayクローズドテストのAndroidアプリで、どちらも2026年12月23日時点でバージョン1.7.1です。READMEの対応プラットフォーム一覧にはデスクトップとブラウザしかなく、PromptQuorumはモバイルアプリをインストールしていません。',
          },
          {
            q: 'Sokujiという名前は何を意味しますか？',
            a: 'READMEは名前を「即時」と表記し、Sokujiを言語を越えたリアルタイムのコミュニケーションのための開発元の主力ツールとしています。開発元の名前Kizunaは、日本語の「絆」を意味するとREADMEは説明しています。読み取ったページには、ほかの定義は見つかりませんでした。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '**バイリンガル会議があり、デスクトップアプリかブラウザ拡張機能で双方向のリアルタイム翻訳を使いたい人は、クラウドプロバイダーと、開発元の説明ではオンデバイスモデルのどちらも選べるSokujiを見てみる価値があります。**',
          '紙の上では多くをカバーしています。どのアプリでも使える仮想マイク、字幕、開発元によれば話されている言語を双方向に検出する機能、複数のクラウドプロバイダー、ローカルモデル、デスクトップの履歴とノート、公開されたコードベースです。開発は活発で、2026年11月19日から2026年12月23日までに13件のリリースがありました。',
          'トレードオフは現実的です。開発元自身がオンデバイスの品質は大規模なホスト型モデルに及ばないとしており、現行ポリシーは利用統計をアプリ内でオフにできないとしており、PromptQuorumは何も試していません。重要度の低い会話で試し、頼る前に両方の言語で認識と翻訳を確かめてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Sokujiの公式サイト](https://sokuji.kizuna.ai/ja)：機能と利用シーン、2026年12月23日に読み取った。',
          '[ダウンロードページ](https://sokuji.kizuna.ai/ja/download)：対応プラットフォーム、インストール要件、署名に関する記述、2026年12月23日に読み取った。',
          '[モバイルアプリのバージョンファイル](https://sokuji.kizuna.ai/mobile/version.json)：モバイルアプリのバージョンと入手経路、2026年12月23日に読み取った。',
          '[ローカルAIのページ](https://sokuji.kizuna.ai/ja/local-ai)：オンデバイスモデルと、開発元によるクラウドモデルとの比較、2026年12月23日に読み取った。',
          '[プライバシーの概要](https://sokuji.kizuna.ai/ja/privacy)：会議の内容の送信先、2026年12月23日に読み取った。',
          '[プライバシーポリシー](https://sokuji.kizuna.ai/ja/docs/privacy)：収集するデータと保持期間、2026年11月21日更新、2026年12月23日に読み取った。',
          '[利用規約](https://sokuji.kizuna.ai/ja/docs/terms)：提供者、クレジット、準拠法と管轄、2026年11月21日更新、2026年12月23日に読み取った。',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/ja/docs/commerce)：運営者、残高の条件、システム要件。開発元が日本法に基づく表示としており、日付は2026年10月6日、2026年12月23日に読み取った。',
          '[GitHubリポジトリ](https://github.com/kizuna-ai-lab/sokuji)：ライセンス、作成日、最新コミット、2026年12月23日に読み取った。',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme)：機能、プロバイダー、モデル数、インストール、プライバシーに関する記述、2026年12月23日に読み取った。',
          '[日本語のREADME](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/README.ja.md)：日本語版の概要、2026年12月23日に読み取った。',
          '[GitHubのリリース](https://github.com/kizuna-ai-lab/sokuji/releases)：リリース日、v0.59.0のパッケージ、v0.51.0とv0.59.0のリリースノート、2026年12月23日に読み取った。',
          '[古いプライバシーファイル](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html)：2025年6月3日付の拡張機能のプライバシーポリシー、2026年12月23日に読み取った。',
          '[SignPath Foundationのプロジェクトページ](https://signpath.org/projects/sokuji)：Sokujiをコード署名の対象プロジェクトとして掲載、2026年12月23日に読み取った。',
          '[Chrome Web Storeの掲載ページ](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ja)：拡張機能のバージョン、更新日、評価、2026年12月23日に読み取った。',
          '[App Storeの掲載ページ](https://apps.apple.com/jp/app/id6829729599)：iOSアプリの説明、要件、バージョン履歴、2026年12月23日に読み取った。',
          '[Microsoftサポート：Teamsのライブ字幕](https://support.microsoft.com/ja-jp/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260)：翻訳字幕に必要なライセンス、2026年12月23日に読み取った。',
          '[Googleサポート：Meetの翻訳字幕](https://support.google.com/meet/answer/10964115?hl=ja)：翻訳字幕に対応するWorkspaceエディション、2026年12月23日に読み取った。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル音声ツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントを並べて比較。',
          '[Buzzレビュー](/ja/power-local-llm/buzz-captions-review) — デスクトップでのローカルWhisper文字起こし。',
          '[Sablateレビュー](/ja/power-local-llm/sablate-review) — WindowsとMacでの動画の字幕と翻訳。',
          '[Minutesレビュー](/ja/power-local-llm/minutes-review) — 文字起こしからの会議メモ。無料でオープンソース。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-zh.webp',
    title: 'Sokuji 解读：面向会议的双向实时语音翻译（基于公开资料）',
    seoTitle: 'Sokuji 解读：面向会议的双向实时语音翻译应用',
    intro:
      'Sokuji 0.59.0 是一款开源的桌面应用，同时提供 Chrome 和 Edge 扩展，可在双语会议中双向实时翻译语音；开发者的下载页还列出了移动应用。它既能使用云端 AI 服务商，据开发者称也能运行在你自己设备上的语音识别、翻译和语音合成模型。许可证为 AGPL-3.0。本解读基于官方网站、GitHub 仓库及其发布版本、隐私和条款页面以及 App Store 页面，均读取于 2026 年 12 月 23 日。PromptQuorum 没有实际测试过这款应用。',
    metaDescription:
      'Sokuji 是面向双语会议的开源实时语音翻译应用，可用云端服务商或设备端模型。梳理开发者的说法、尚未核实的内容，并说明安装方式、隐私与数据流向。',
    twitterDescription:
      'Sokuji：面向双语会议的开源实时语音翻译应用，提供桌面应用、Chrome 和 Edge 扩展，据开发者称还有移动应用。开发者说法汇总。',
    audience:
      '参加双语会议和通话的人、需要另一种语言实时字幕的团队，以及想在设备上试用语音识别、翻译和语音合成的注重隐私的用户',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sokuji 解读',
    targetKeywords: [
      'Sokuji 解读',
      '实时语音翻译应用',
      '会议实时翻译',
      '离线语音翻译',
      '虚拟麦克风翻译',
      '开源实时翻译工具',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji 是一款开源应用，可在双语会议中双向实时翻译语音，使用云端 AI 服务商，据开发者称也可使用设备端模型。** 据开发者称，它可在桌面以及 Chrome 和 Edge 中运行，并且免费。PromptQuorum 没有测试过它。',
    quickAnswerTop: {
      zh: {
        question: 'Sokuji 是什么，适合谁用？',
        answer:
          'Sokuji 是面向会议的实时语音翻译应用，由 Kizuna AI Lab 在 GitHub 上公开开发。适合跨语言交流、希望在已在使用的应用里获得翻译语音或字幕的人。',
        bullets: [
          '许可证为 AGPL-3.0；据开发者称，应用免费，设备端模型无需账户或 API 密钥。',
          '据开发者称，双向模式会检测所选两种语言中正在说的是哪一种，并双向翻译，输出为翻译语音或实时字幕。',
          '据开发者称，可搭配 OpenAI、Google Gemini、Soniox、Palabra.ai、Doubao AST 2.0 等云端服务商，或使用设备端模型；云端用量由服务商收费，或从预付的 Kizuna AI 余额中扣除。',
          '据开发者称，桌面应用在 Windows、macOS 和 Linux 上充当虚拟麦克风；Chrome 和 Edge 扩展可在受支持的会议网站上使用；开发者的下载页还列出了 iOS 和 Android 应用。',
          '0.59.0 版本发布于 2026 年 12 月 23 日，主分支最近一次提交为 2026 年 12 月 23 日。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '概览', anchor: 'overview' },
      { label: '如何获取', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '功能', anchor: 'features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: 'PromptQuorum 无法核实的内容', anchor: 'who-should-not-use' },
      { label: '替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Sokuji 是一款开源应用，可在双语会议中双向实时翻译语音，使用云端 AI 服务商，据开发者称也可使用运行在你自己设备上的模型。',
          },
          {
            type: 'plain-terms',
            text: '把它想成你和会议应用之间的一位口译员：Sokuji 听、译，再通过虚拟麦克风说出结果，或以字幕显示。语音识别、翻译和语音合成来自云端服务商还是你电脑上的模型，由你选择。',
          },
        ],
        items: [
          '从 GitHub 发布页安装桌面应用（Windows 为安装程序 EXE，macOS 为 PKG，Linux 为 DEB 或 AppImage），从应用商店添加 Chrome 或 Edge 扩展，或按开发者下载页的说法使用 iOS 或 Android 应用。',
          '选择服务商：你自己的 API 密钥、预付的 Kizuna AI 账户，或据开发者称无需账户和密钥的设备端模型。',
          '据开发者称，会议内容直接从你的设备发送到所选服务商，仅使用设备端模型时则留在你的电脑上；隐私页面列出了例外，包括 Microsoft 的在线引擎。',
          '使用统计和错误报告会发送到 PostHog，2026 年 11 月 21 日的隐私政策称应用中没有关闭它们的开关。',
          'PromptQuorum 没有测试这款应用，因此识别准确度、翻译质量、延迟和设备端模型的速度均未核实。',
        ],
        callouts: [
          {
            type: 'note',
            text: '隐私页面称，使用设备端模型时，模型下载完成后会议内容不会离开你的电脑。PromptQuorum 没有检查网络流量，因此只能转述开发者的说法。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概览',
        content: [
          '**Sokuji 是 Kizuna AI Lab 的实时语音翻译应用，以 Windows、macOS 和 Linux 桌面应用以及 Chrome、Edge 浏览器扩展的形式发布，许可证为 AGPL-3.0。**',
          '它在 [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji) 上公开开发。仓库创建于 2025 年 4 月；GitHub 列出了 2026 年 11 月 19 日至 2026 年 12 月 23 日之间的 13 个版本，最新为 2026 年 12 月 23 日的 0.59.0 版，主分支最近一次提交为 2026 年 12 月 23 日；开发仍然活跃，不适用“项目已无人维护”的警告。2026 年 11 月 21 日更新的服务条款将 Kizuna AI Lab 列为提供方，适用日本法律，专属管辖法院为东京的法院。开发者称依据日本法律提供、日期为 2026 年 10 月 6 日的 [Commerce Disclosure](https://sokuji.kizuna.ai/zh/docs/commerce) 页面将 Kizuna AI Lab 列为运营方，并称地址和电话在收到请求后提供；PromptQuorum 没有找到公开的公司地址或注册号。据开发者称，账户服务器不是开源的。',
          '据开发者称，Sokuji 像一个麦克风那样位于你和会议应用之间：你的语音被识别、翻译，并以另一种语言说出或显示为字幕，对方所说的内容则以字幕或朗读的方式回到你这里。双向模式会检测所选两种语言中正在说的是哪一种，并双向翻译。README 和开发者文档列出了 OpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、Qwen LiveTranslate、兼容 OpenAI 的端点、Kizuna AI 账户以及设备端推理（“Local Inference”）作为实现方式。据发布说明，0.51.0 版为桌面应用加入了包含录音和会议笔记的历史记录（“History”），0.59.0 版则加入了对每一方单独开关翻译的开关。',
          'PromptQuorum 没有运行这款应用，也没有核实识别准确度、翻译质量、延迟或设备端模型的速度。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**你可以从 GitHub 发布页的安装包安装 Sokuji 桌面应用，或从应用商店添加 Chrome 或 Edge 扩展；开发者的下载页列出了这两种方式，还列出了移动应用。**',
          'v0.59.0 版本列出了 Windows 的安装程序 EXE、适用于 Apple Silicon 和 Intel 的 macOS PKG 安装包、适用于 x64 和 arm64 的 Linux DEB 包和 AppImage，以及 ZIP 格式的扩展。下载页称 Windows 安装程序通过 SignPath Foundation 进行代码签名，macOS 应用已签名并公证。Chrome 应用商店页面显示版本为 0.58.0，更新于 2026 年 12 月 16 日。',
        ],
        columns: ['平台', '安装包'],
        rows: [
          { '平台': 'Windows', '安装包': '安装程序 EXE（VB-CABLE 另装）' },
          { '平台': 'macOS（Apple Silicon）', '安装包': 'PKG' },
          { '平台': 'macOS（Intel）', '安装包': 'PKG（x64）' },
          { '平台': 'Linux（x64、arm64）', '安装包': 'DEB 或 AppImage' },
          { '平台': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=zh-CN)', '安装包': 'Chrome 应用商店扩展' },
          { '平台': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', '安装包': 'Edge 加载项扩展' },
          { '平台': '[iOS](https://apps.apple.com/app/id6829729599)', '安装包': 'App Store；版本文件中为 1.7.1' },
          { '平台': '[Android](https://sokuji.kizuna.ai/zh/download)', '安装包': 'APK 1.7.1 或 Google Play 封闭测试' },
        ],
        note: '可从 [GitHub 发布页](https://github.com/kizuna-ai-lab/sokuji/releases/latest)或开发者的[下载页](https://sokuji.kizuna.ai/zh/download)下载。PromptQuorum 没有运行任何安装程序或应用，也没有核实它们是否已签名或公证；这些说法来自开发者。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        content: [
          '**Sokuji 桌面应用需要 Windows、macOS 或 Linux，扩展需要 Chromium 116 或更高版本；PromptQuorum 在开发者页面上没有找到内存或 GPU 的最低要求。**',
          '开发者的 [Commerce Disclosure](https://sokuji.kizuna.ai/zh/docs/commerce) 页面为桌面应用列出 Windows 10 或更高版本、macOS 13 或更高版本和 Linux（建议 Ubuntu 20.04 或更高版本），另列出稳定的宽带连接和麦克风；其本地 AI 页面称，设备端模型下载后无需网络即可运行。据下载页，虚拟麦克风在 Windows 上需要 VB-CABLE，需另行安装；macOS 上音频驱动包含在安装程序中；Linux 上应用通过 PulseAudio 或 PipeWire 创建虚拟麦克风，并需要 pulseaudio-utils。扩展只能在受支持的会议网站上使用；其他场景需要桌面应用。设备端模型只需下载一次，据开发者称，应用会检测你的 GPU 并加载合适的引擎包。据 App Store 页面，iOS 应用需要 iOS 16.4 或更高版本；PromptQuorum 在已读取的页面上没有找到 Android 的最低要求。PromptQuorum 没有测量内存占用，也没有测量速度。',
        ],
        columns: ['项目', '记载内容'],
        rows: [
          { '项目': '桌面', '记载内容': 'Windows 10+、macOS 13+、Ubuntu 20.04+（建议）' },
          { '项目': '扩展', '记载内容': 'Chrome 和 Edge，Chromium 116 或更高' },
          { '项目': 'iOS 应用', '记载内容': 'iOS 16.4 或更高（App Store 页面）' },
          { '项目': 'Windows 音频', '记载内容': 'VB-CABLE，另行安装' },
          { '项目': 'Linux 音频', '记载内容': 'PulseAudio 或 PipeWire，pulseaudio-utils' },
          { '项目': '设备端模型', '记载内容': '下载一次；无需昂贵 GPU（README）' },
          { '项目': '内存与 GPU', '记载内容': '未找到最低要求' },
        ],
        note: '翻译需要一个服务商：设备端模型、你自己的 API 密钥或 Kizuna AI 账户。据开发者称，安装时三者都不需要，使用自己的密钥或设备端模型时也不需要账户。',
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**Sokuji 为会议中的实时语音翻译而设计，虚拟麦克风、字幕和服务商选择是补充。** 以下各项均为开发者在官网、README、发布说明和 App Store 页面中的说法。',
        ],
        items: [
          '双向翻译：设定两种语言，Sokuji 会检测正在说的是哪一种并双向翻译；README 将此模式与 Soniox 关联，并列出 60 多种语言，而官网称翻译支持 35 种以上语言，README 则列出识别 99 种以上、翻译 55 种以上、语音合成 53 种语言，所以不同来源的数字并不一致。',
          '翻译你自己的声音：对方通过虚拟麦克风在 Zoom、Google Meet、Microsoft Teams、Discord 或任何可选择麦克风的应用中听到译文。',
          '翻译他人所说的内容：扩展翻译会议标签页的音频，桌面应用翻译系统音频，输出为实时字幕或朗读。',
          '面对面交流和字幕模式：据官网，两个人围着一台电脑，可以各戴一只耳机、只听自己语言的译文，或共同阅读同一块屏幕上的字幕；字幕模式可以分享给对方查看。',
          '历史记录和笔记（桌面）：据发布说明，每次会话的转写、译文和录音都保存在你的电脑上，可搜索和导出；包含主题、决定和待办事项的笔记可用你自己的 OpenAI 密钥生成，或由 Kizuna AI 从你的余额中生成；在别处录制的音频可通过 Soniox 导入。',
          '0.59.0 版：据其发布说明，可以分别开关“你说的话”和“对方说的话”的翻译，并有一个可选的“Review before speaking”检查，会扣留每个译句，直到你选择“Send”或“Skip”；默认关闭。',
          '设备端模型：据 README，有 44 个语音识别模型、75 个翻译模型和 137 个语音合成模型，包括 Whisper 系列识别、Opus-MT 语言对、Qwen 和 TranslateGemma 等多语言模型，以及 Piper 和 Coqui 等引擎；通过 WASM 和 WebGPU 运行。',
          '云端服务商：README 表格列出 OpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、兼容 OpenAI 的端点（仅桌面）和 Kizuna AI 账户，官网称有十多家服务商；隐私政策和发布说明还提到 Qwen LiveTranslate 和 Gemini Transcribe。README 称 Palabra.ai、Doubao AST 2.0 和 Soniox 支持声音克隆。',
          '音频工具：AI 降噪、回声消除，以及用于听到自己声音的直通功能。',
          '界面：30 种界面语言、用于设置的简易模式，以及带波形显示的高级模式。',
          '移动端：据 App Store 页面，iOS 应用显示实时字幕，有面对面对话模式，可在其他应用上叠加字幕，会话从你的账户余额中扣费；PromptQuorum 没有安装它。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '翻译会议会把其他人的语音发送给所选服务商，声音克隆则会处理一个人的声音。请事先告知与会者，核对你的雇主和会议平台的规定，并在克隆任何人的声音前取得同意。以上为一般性信息，不构成法律意见。',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**据开发者称，会议内容直接从你的设备发送到所选 AI 服务商，不经过 Kizuna AI，仅使用设备端模型时则留在你的电脑上；PromptQuorum 没有检查网络流量，无法确认这一点。**',
          '2026 年 11 月 21 日更新的隐私政策列出了例外。使用 Kizuna AI 账户时，为声音克隆录制的语音样本会经开发者的服务器发送到 Soniox，之后被丢弃；由 Kizuna AI 撰写会议笔记的会话，其转写文本会经服务器发送到 OpenAI，不会被存储；由 Kizuna AI 在历史记录中转写的录音会经服务器发送到 Soniox，不会被存储，但会保留一条用于计费的任务记录。没有账户时，你使用自己的密钥或设备端模型。据该政策，移动应用通过 Kizuna AI 账户使用 Soniox，并在首次发送语音前征求你的许可。',
          '本地推理的“在线”引擎，即用于语音的 Edge TTS 和 Bing Translator，不在你的电脑上运行。据开发者称，当没有可用的设备端模型或你主动选择时，它们会被自动使用，要朗读或翻译的文本随后会发送到 Microsoft。其他不含会议内容的连接包括模型下载、更新检查、对所用 Soniox 或 Qwen 服务的延迟测量，以及使用统计和错误报告。该政策列出了位于美国、欧盟、日本和印度的 Soniox 区域，并称如果你为 Qwen 选择北京区域或使用 Volcengine，数据也可能在中国大陆处理。',
          '据开发者称，使用统计和错误报告会发送到美国的 PostHog，登录后与账户 ID、电子邮件地址和姓名关联；该政策称目前应用中没有关闭它们的开关。Kizuna AI 账户会保存电子邮件地址、登录记录、余额和使用情况，以及从 Stripe 收到的支付数据；开发者声明不出售或出租数据，也不用其训练模型。',
          '据开发者称，桌面应用和扩展的源代码以 AGPL-3.0 在 GitHub 上公开，因此这部分数据流向可以检查。PromptQuorum 于 2026 年 12 月 23 日未找到移动应用或账户服务器的公开源代码，也没有检查任何代码；据开发者称，账户服务器不是开源的。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        content: [
          '**Sokuji 适合需要跨语言沟通、想在已在使用的会议应用里获得翻译的人。**',
        ],
        items: [
          '参加双语会议的人，希望对方通过虚拟麦克风听到翻译语音，在任何应用里都能用，而不只是在浏览器里。',
          '听讲座、演讲或视频的人，希望获得所听内容的实时翻译字幕。',
          '做演讲的人，希望听众能阅读自己演讲的翻译字幕。',
          '注重隐私的用户，想按开发者的说法，不用密钥就在自己的设备上试用语音识别、翻译和语音合成。',
          '偏好代码以 AGPL-3.0 公开的应用的读者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum 无法核实的内容',
        content: [
          '**Sokuji 在某些情况下并不合适，也有几处细节尚未核实。**',
        ],
        items: [
          '不太合适：译错会造成后果的场合。开发者的页面本身就称，在准确度和延迟上，大型托管模型仍领先于设备端模型，对重要的对话你可能会想用前者；其服务条款称译文可能有错误，不应作为关键沟通、法律文件、医疗信息或安全相关用途的唯一依据。',
          '不太合适：必须能关闭使用统计的人。2026 年 11 月 21 日的隐私政策称，目前应用中没有可以关闭它的设置。',
          '未核实：识别准确度、翻译质量、延迟，以及设备端模型在常见笔记本电脑上的速度。PromptQuorum 没有运行这款应用。',
          '未核实：使用设备端模型时，除 Microsoft 在线引擎、模型下载、更新检查和使用统计外没有任何内容离开设备的说法；PromptQuorum 没有检查网络流量。',
          '未核实：Windows 安装程序是否已代码签名、macOS 应用是否已公证；这些是开发者的说法，已读取的 SignPath Foundation 项目页面把 Sokuji 列为项目，但没有说明具体的安装程序。',
          '不明确：仓库中仍有一份 2025 年 6 月 3 日的扩展隐私文件，称分析为可选加入、应用内有开关，而现行政策称没有开关；PromptQuorum 以现行政策为准。',
          '未核实：移动应用。开发者的下载页和 App Store 都列出了它们，但 README 的平台列表只有桌面和浏览器，PromptQuorum 没有安装移动应用。',
          '未核实：除 Kizuna AI Lab 这一名称之外的公司信息（据 Commerce Disclosure 页面，地址在收到请求后提供；未找到注册号）以及独立点评：Chrome 应用商店页面、SourceForge 镜像页面和一篇 Substack 文章（均读取于 2026 年 12 月 23 日）都没有实际使用的测试，Chrome 页面显示 8 个评分、4.6 星。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji 与替代方案对比',
        itemHeadings: true,
        content: [
          '**Sokuji 与转写或为语音加字幕的工具有重叠，但它是为会议中的实时翻译而设计的；PromptQuorum 没有把它与这些工具做实际对比。** 以下工具收录在目录中，描述依据它们各自的点评。',
          '会议平台也提供自带的翻译。据 [Microsoft 支持页面](https://support.microsoft.com/zh-cn/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260)，Teams 会议中的实时翻译字幕属于 Teams Premium 和 Microsoft Copilot；[Google 支持页面](https://support.google.com/meet/answer/10964115?hl=zh-CN)则列出了 Meet 翻译字幕所需的特定 Google Workspace 版本；两者均读取于 2026 年 12 月 23 日。Sokuji 是独立应用，因此 PromptQuorum 没有将它与这些功能做对比。',
        ],
        columns: ['工具', '来源中的记载'],
        rows: [
          { '工具': 'Sokuji', '来源中的记载': 'AGPL-3.0；桌面、浏览器、移动；双向实时翻译' },
          { '工具': '[Buzz](/zh/power-local-llm/buzz-captions-review)', '来源中的记载': 'MIT；Mac/Windows/Linux；本地 Whisper 转写' },
          { '工具': '[Sablate](/zh/power-local-llm/sablate-review)', '来源中的记载': '闭源；Windows/Mac；字幕和翻译' },
          { '工具': '[Minutes](/zh/power-local-llm/minutes-review)', '来源中的记载': 'MIT；Mac/Windows；由转写生成会议笔记' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Sokuji 可以离线使用吗？',
            a: '据开发者称，设备端模型下载后可以：语音识别、翻译和语音合成随后在你的电脑上无需网络运行。据隐私页面，“在线”引擎 Edge TTS 和 Bing Translator 需要网络并会把文本发送给 Microsoft，应用也仍会为更新和统计建立连接。PromptQuorum 没有测试过这一点。',
          },
          {
            q: 'Sokuji 免费吗？',
            a: '据开发者称，应用免费，并以 AGPL-3.0 开源，设备端模型不收费。使用自己的密钥时，云端服务商自行收费。Kizuna AI 账户使用以美元计的预付余额；2026 年 12 月 23 日读取的 Commerce Disclosure 页面和条款列出 5 至 100 美元的充值和一年有效期，称未使用余额可在购买后 14 天内提交退款申请且可能收取手续费，称促销余额不可退款，并提到有效期七天的试用额度。PromptQuorum 没有创建账户。',
          },
          {
            q: 'Sokuji 支持哪些会议应用？',
            a: '桌面应用把自己注册为麦克风，因此任何可以选择麦克风的应用都可以使用。据下载页，扩展面向 Zoom、Google Meet、Microsoft Teams、Slack、Discord、Jitsi Meet、Whereby、Gather Town 和 Yandex Telemost 设计。',
          },
          {
            q: 'Sokuji 会把我的会议发送给 Kizuna AI 吗？',
            a: '据开发者称不会：会议内容直接发送到所选服务商。所列例外是使用 Kizuna AI 账户时用于克隆的声音样本、用于会议笔记的转写文本，以及在历史记录中转写的录音；它们经开发者的服务器传输，不会被存储。PromptQuorum 没有检查网络流量。',
          },
          {
            q: '可以关闭使用统计吗？',
            a: '2026 年 11 月 21 日的隐私政策称，目前应用中没有关闭它们的开关。仓库中较旧的隐私文件描述了退出选项；因此在依赖任一说法之前，请先查看应用中的设置。',
          },
          {
            q: 'Sokuji 多久更新一次？',
            a: 'GitHub 列出了 2026 年 11 月 19 日至 2026 年 12 月 23 日之间的 13 个版本，从 0.51.0 到 0.59.0，其中 0.59.0 发布于 2026 年 12 月 23 日；主分支最近一次提交同样是 2026 年 12 月 23 日。',
          },
          {
            q: 'Sokuji 可以在哪些系统上运行？',
            a: '据开发者的“Commerce Disclosure”页面，桌面应用需要 Windows 10 或更高版本、macOS 13 或更高版本，或 Linux（建议 Ubuntu 20.04 或更高版本）。Chrome 和 Edge 扩展需要 Chromium 116 或更高版本，据 App Store 页面，iOS 应用需要 iOS 16.4 或更高版本。PromptQuorum 没有找到内存或 GPU 的最低要求，也没有测量内存占用或速度。',
          },
          {
            q: '使用 Sokuji 需要账户或 API 密钥吗？',
            a: '据开发者称，使用自己的 API 密钥或设备端模型时不需要账户，仅安装应用也不需要这两者。要翻译，你需要三种来源之一：设备端模型、你在云端服务商处的 API 密钥，或预付的 Kizuna AI 账户。',
          },
          {
            q: 'Sokuji 支持哪些翻译服务商？',
            a: 'README 和开发者文档列出了 OpenAI、Google Gemini、Palabra.ai、Doubao AST 2.0、Soniox、Qwen LiveTranslate、兼容 OpenAI 的端点（仅桌面）、Kizuna AI 账户和设备端本地推理。声音克隆列在 Palabra.ai、Doubao AST 2.0 和 Soniox 之下。据开发者称，此时会议内容会发送到你所选的服务商。',
          },
          {
            q: '双向模式是做什么的？',
            a: '据开发者称，你设定两种语言，Sokuji 会检测正在说的是哪一种并双向翻译，输出为翻译语音或实时字幕。README 将此模式与 Soniox 关联，并列出 60 多种语言。PromptQuorum 没有测试语言检测，也没有测试翻译质量。',
          },
          {
            q: 'Sokuji 需要额外的音频软件吗？',
            a: '据下载页，虚拟麦克风在 Windows 上需要 VB-CABLE，需另行安装；macOS 上音频驱动随安装程序提供；Linux 上应用通过 PulseAudio 或 PipeWire 创建虚拟麦克风，并需要 pulseaudio-utils。扩展只能在受支持的会议网站上使用；其他应用需要桌面应用。',
          },
          {
            q: '设备端模型与云端模型相比如何？',
            a: 'PromptQuorum 没有测量过。开发者的本地 AI 页面本身就称，在准确度和延迟上，大型托管模型仍领先于设备端模型，对重要的对话你可能会想用前者。设备端模型只需下载一次，据 README 不需要昂贵的 GPU。',
          },
          {
            q: 'Sokuji 的 GitHub 仓库在哪里，从哪里下载？',
            a: '据仓库，代码以 AGPL-3.0 发布在 github.com/kizuna-ai-lab/sokuji。开发者的下载页和 GitHub 发布页列出了桌面安装程序，扩展在 Chrome 应用商店和 Edge 加载项中，下载页还列出了移动应用。PromptQuorum 没有运行其中任何一个。',
          },
          {
            q: 'Sokuji 有移动应用吗？',
            a: '据开发者的下载页和版本文件，有：App Store 上的 iOS 应用，以及以 APK 或 Google Play 封闭测试提供的 Android 应用，两者在 2026 年 12 月 23 日均为 1.7.1 版。README 的平台列表只有桌面和浏览器，PromptQuorum 没有安装移动应用。',
          },
          {
            q: 'Sokuji 这个名字是什么意思？',
            a: 'README 把名字写作“即時”，并称 Sokuji 是开发者用于跨语言实时沟通的旗舰工具。README 把开发者的名字 Kizuna 解释为日语中的“羁绊”。PromptQuorum 在已读取的页面上没有找到其他定义。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**如果你有双语会议，并希望通过桌面应用或浏览器扩展获得双向实时翻译，且想在云端服务商和（据开发者称）设备端模型之间选择，Sokuji 值得一看。**',
          '从纸面上看，它覆盖面很广：适用于任何应用的虚拟麦克风、字幕、据开发者称可双向检测所说语言的功能、多家云端服务商、本地模型、桌面端带笔记的历史记录，以及公开的代码库。开发活跃，2026 年 11 月 19 日至 2026 年 12 月 23 日之间有 13 个版本。',
          '代价是真实的：开发者自己称设备端质量落后于大型托管模型，现行政策称应用中无法关闭使用统计，而 PromptQuorum 没有测试任何内容。请先在不太重要的对话中试用，并在依赖它之前检查两种语言的识别和翻译。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Sokuji 官方网站](https://sokuji.kizuna.ai/zh) — 功能与使用场景，读取于 2026 年 12 月 23 日。',
          '[下载页](https://sokuji.kizuna.ai/zh/download) — 平台、安装要求和签名说法，读取于 2026 年 12 月 23 日。',
          '[移动应用版本文件](https://sokuji.kizuna.ai/mobile/version.json) — 移动应用的版本和安装途径，读取于 2026 年 12 月 23 日。',
          '[本地 AI 页面](https://sokuji.kizuna.ai/zh/local-ai) — 设备端模型以及开发者与云端模型的对比，读取于 2026 年 12 月 23 日。',
          '[隐私概要](https://sokuji.kizuna.ai/zh/privacy) — 会议内容的去向，读取于 2026 年 12 月 23 日。',
          '[隐私政策](https://sokuji.kizuna.ai/zh/docs/privacy) — 收集的数据和保留期限，2026 年 11 月 21 日更新，读取于 2026 年 12 月 23 日。',
          '[服务条款](https://sokuji.kizuna.ai/zh/docs/terms) — 提供方、额度、适用法律和管辖，2026 年 11 月 21 日更新，读取于 2026 年 12 月 23 日。',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/zh/docs/commerce) — 运营方、余额条款和系统要求，开发者称依据日本法律提供，日期为 2026 年 10 月 6 日，读取于 2026 年 12 月 23 日。',
          '[GitHub 仓库](https://github.com/kizuna-ai-lab/sokuji) — 许可证、创建日期和最近一次提交，读取于 2026 年 12 月 23 日。',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — 功能、服务商、模型数量、安装和隐私说明，读取于 2026 年 12 月 23 日。',
          '[GitHub 发布页](https://github.com/kizuna-ai-lab/sokuji/releases) — 发布日期、v0.59.0 的安装包以及 v0.51.0 和 v0.59.0 的发布说明，读取于 2026 年 12 月 23 日。',
          '[较旧的隐私文件](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — 2025 年 6 月 3 日的扩展隐私政策，读取于 2026 年 12 月 23 日。',
          '[SignPath Foundation 项目页面](https://signpath.org/projects/sokuji) — 将 Sokuji 列为代码签名项目，读取于 2026 年 12 月 23 日。',
          '[Chrome 应用商店页面](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=zh-CN) — 扩展版本、更新日期和评分，读取于 2026 年 12 月 23 日。',
          '[App Store 页面](https://apps.apple.com/app/id6829729599) — iOS 应用的说明、要求和版本历史，读取于 2026 年 12 月 23 日。',
          '[Microsoft 支持：Teams 实时字幕](https://support.microsoft.com/zh-cn/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — 翻译字幕所需的许可，读取于 2026 年 12 月 23 日。',
          '[Google 支持：Meet 翻译字幕](https://support.google.com/meet/answer/10964115?hl=zh-CN) — 翻译字幕所需的 Workspace 版本，读取于 2026 年 12 月 23 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音合成、语音识别和语音智能体并排对比。',
          '[Buzz 解读](/zh/power-local-llm/buzz-captions-review) — 桌面端的本地 Whisper 转写。',
          '[Sablate 解读](/zh/power-local-llm/sablate-review) — Windows 和 Mac 上的视频字幕与翻译。',
          '[Minutes 解读](/zh/power-local-llm/minutes-review) — 由转写生成会议纪要，免费开源。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-ko.webp',
    title: 'Sokuji 리뷰: 회의용 양방향 음성 번역',
    seoTitle: 'Sokuji 리뷰: 회의용 양방향 실시간 음성 번역',
    intro:
      'Sokuji 0.59.0은 이중 언어 회의에서 음성을 양방향으로 실시간 번역하는 오픈소스 데스크톱 앱이자 Chrome·Edge 확장 프로그램이며, 개발사의 다운로드 페이지에는 모바일 앱도 나와 있습니다. 클라우드 AI 제공업체와 함께 쓸 수 있고, 개발사 설명에 따르면 음성 인식, 번역, 음성 합성 모델을 사용자 기기에서 직접 실행할 수도 있습니다. 라이선스는 AGPL-3.0입니다. 이 리뷰는 공식 웹사이트, GitHub 저장소와 릴리스, 개인정보 및 이용약관 페이지, App Store 페이지를 바탕으로 하며, 모두 2026년 12월 23일에 읽은 내용입니다. PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription:
      'Sokuji는 이중 언어 회의를 위한 오픈소스 실시간 음성 번역 앱으로, 클라우드 또는 기기 내 모델을 지원합니다. 개발사의 설명과 미확인 내용을 정리했습니다.',
    twitterDescription:
      'Sokuji: 이중 언어 회의를 위한 오픈소스 실시간 음성 번역 앱. 데스크톱 앱, Chrome·Edge 확장 프로그램, 개발사에 따르면 모바일 앱도 제공합니다. 개발사의 설명을 정리했습니다.',
    audience:
      '이중 언어 회의와 통화에 참여하는 사람, 다른 언어로 실시간 자막이 필요한 팀, 기기에서 음성 인식·번역·음성 합성을 시험해 보고 싶은 개인정보 중시 사용자',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sokuji 리뷰',
    targetKeywords: [
      'Sokuji 리뷰',
      '실시간 음성 번역 앱',
      '회의 실시간 번역',
      '오프라인 음성 번역',
      '가상 마이크 번역',
      '오픈소스 실시간 번역기',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji는 이중 언어 회의에서 음성을 양방향으로 실시간 번역하는 오픈소스 앱으로, 클라우드 AI 제공업체 또는 개발사 설명에 따르면 기기 내 모델을 사용합니다.** 개발사에 따르면 데스크톱과 Chrome·Edge에서 실행되며 무료입니다. PromptQuorum은 이 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Sokuji는 무엇이며 누구를 위한 앱인가요?',
        answer:
          'Sokuji는 회의용 실시간 음성 번역 앱으로, Kizuna AI Lab이 GitHub에서 공개적으로 개발합니다. 언어 장벽을 넘어 대화하면서 이미 쓰는 앱 안에서 번역 음성이나 자막을 쓰고 싶은 사람에게 맞습니다.',
        bullets: [
          '라이선스는 AGPL-3.0이며, 개발사에 따르면 앱은 무료이고 기기 내 모델에는 계정이나 API 키가 필요하지 않습니다.',
          '개발사에 따르면 양방향 모드는 선택한 두 언어 중 어느 쪽이 말해지는지 감지해 번역 음성 또는 실시간 자막으로 양방향 번역합니다.',
          '개발사에 따르면 OpenAI, Google Gemini, Soniox, Palabra.ai, Doubao AST 2.0 같은 클라우드 제공업체 또는 기기 내 모델과 함께 작동하며, 클라우드 사용 요금은 제공업체가 청구하거나 선불 Kizuna AI 잔액에서 차감됩니다.',
          '개발사에 따르면 데스크톱 앱은 Windows, macOS, Linux에서 가상 마이크로 작동하고, Chrome·Edge 확장 프로그램은 지원되는 회의 사이트에서 작동하며, 개발사의 다운로드 페이지에는 iOS와 Android 앱도 나와 있습니다.',
          '버전 0.59.0은 2026년 12월 23일에 릴리스되었고, 메인 브랜치의 마지막 커밋은 2026년 12월 23일입니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '개요', anchor: 'overview' },
      { label: '설치 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '기능', anchor: 'features' },
      { label: '개인정보 보호와 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: 'PromptQuorum이 확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Sokuji는 이중 언어 회의에서 음성을 양방향으로 실시간 번역하는 오픈소스 앱으로, 클라우드 AI 제공업체 또는 개발사 설명에 따르면 사용자 기기에서 실행되는 모델을 사용합니다.',
          },
          {
            type: 'plain-terms',
            text: '나와 회의 앱 사이에 통역사가 한 명 있다고 생각하면 됩니다. Sokuji가 듣고 번역한 뒤 결과를 가상 마이크로 말하거나 자막으로 보여 줍니다. 음성 인식, 번역, 음성 합성을 클라우드 제공업체에 맡길지 내 컴퓨터의 모델로 돌릴지는 사용자가 고릅니다.',
          },
        ],
        items: [
          'GitHub 릴리스 페이지에서 데스크톱 앱(Windows는 설치용 EXE, macOS는 PKG, Linux는 DEB 또는 AppImage)을 설치하거나, 스토어에서 Chrome 또는 Edge 확장 프로그램을 추가하거나, 개발사 다운로드 페이지에 따라 iOS·Android 앱을 사용합니다.',
          '제공업체를 고릅니다. 자신의 API 키, 선불 Kizuna AI 계정, 또는 개발사에 따르면 계정과 키가 필요 없는 기기 내 모델입니다.',
          '개발사에 따르면 회의 내용은 기기에서 선택한 제공업체로 직접 전송되고, 기기 내 모델만 쓰면 컴퓨터 안에 머뭅니다. 개인정보 페이지는 Microsoft의 온라인 엔진 등 예외를 밝힙니다.',
          '사용 통계와 오류 보고서는 PostHog로 전송되며, 2026년 11월 21일자 개인정보 처리방침은 앱에 이를 끌 수 있는 스위치가 없다고 밝힙니다.',
          'PromptQuorum은 앱을 테스트하지 않았으므로 인식 정확도, 번역 품질, 지연 시간, 기기 내 모델의 속도는 확인되지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 페이지는 기기 내 모델을 쓰면 모델 다운로드 후 회의 내용이 컴퓨터 밖으로 나가지 않는다고 밝힙니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았으므로 개발사의 설명으로만 전달할 수 있습니다.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '개요',
        content: [
          '**Sokuji는 Kizuna AI Lab의 실시간 음성 번역 앱으로, Windows·macOS·Linux용 데스크톱 앱과 Chrome·Edge용 브라우저 확장 프로그램으로 AGPL-3.0 라이선스에 따라 배포됩니다.**',
          '개발은 [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji)에서 공개적으로 이루어집니다. 저장소는 2025년 4월에 만들어졌고, GitHub에는 2026년 11월 19일부터 2026년 12월 23일 사이에 13개의 릴리스가 나와 있으며 최신은 2026년 12월 23일의 버전 0.59.0이고 메인 브랜치의 마지막 커밋도 2026년 12월 23일입니다. 개발이 활발하므로 방치된 프로젝트 경고는 해당하지 않습니다. 2026년 11월 21일에 갱신된 이용약관은 Kizuna AI Lab을 제공자로 밝히고 일본 법을 준거법으로, 도쿄의 법원을 전속 관할로 정합니다. 개발사가 일본 법에 따른 표기라고 설명하며 2026년 10월 6일자로 표시한 [Commerce Disclosure](https://sokuji.kizuna.ai/ko/docs/commerce) 페이지는 Kizuna AI Lab을 운영자로 밝히고, 주소와 전화번호는 요청 시 공개한다고 적었습니다. PromptQuorum은 공개된 회사 주소나 등록번호를 찾지 못했습니다. 개발사에 따르면 계정 서버는 오픈소스가 아닙니다.',
          '개발사에 따르면 Sokuji는 나와 회의 앱 사이에서 마이크처럼 작동합니다. 내 음성을 인식해 번역한 뒤 상대 언어로 말하거나 자막으로 보여 주고, 상대가 하는 말도 자막이나 음성 읽기로 돌려줍니다. 양방향 모드는 선택한 두 언어 중 어느 쪽이 말해지는지 감지해 양방향으로 번역합니다. README와 개발사 문서는 이를 위한 수단으로 OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI 호환 엔드포인트, Kizuna AI 계정, 기기 내 추론("Local Inference")을 꼽습니다. 릴리스 노트에 따르면 버전 0.51.0은 녹음과 회의 노트가 있는 기록("History")을 데스크톱 앱에 추가했고, 버전 0.59.0은 말하는 쪽마다 번역을 켜고 끄는 스위치를 추가했습니다.',
          'PromptQuorum은 앱을 실행하지 않았으며 인식 정확도, 번역 품질, 지연 시간, 기기 내 모델의 속도를 확인하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Sokuji는 GitHub 릴리스 페이지의 패키지로 데스크톱 앱을 설치하거나 스토어에서 Chrome 또는 Edge 확장 프로그램을 추가해 사용합니다. 개발사의 다운로드 페이지에는 이 둘과 함께 모바일 앱도 나와 있습니다.**',
          '릴리스 v0.59.0에는 Windows용 설치 EXE, Apple Silicon과 Intel용 macOS PKG 설치 프로그램, x64와 arm64용 Linux DEB 패키지와 AppImage, ZIP 형식의 확장 프로그램이 올라 있습니다. 다운로드 페이지는 Windows 설치 프로그램이 SignPath Foundation을 통해 코드 서명되고 macOS 앱은 서명과 공증을 마쳤다고 밝힙니다. Chrome 웹 스토어 페이지에는 2026년 12월 16일에 갱신된 버전 0.58.0이 표시됩니다.',
        ],
        columns: ['방법', '패키지'],
        rows: [
          { '방법': 'Windows', '패키지': '설치 EXE (VB-CABLE은 별도)' },
          { '방법': 'macOS (Apple Silicon)', '패키지': 'PKG' },
          { '방법': 'macOS (Intel)', '패키지': 'PKG (x64)' },
          { '방법': 'Linux (x64, arm64)', '패키지': 'DEB 또는 AppImage' },
          { '방법': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ko)', '패키지': 'Chrome 웹 스토어 확장 프로그램' },
          { '방법': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', '패키지': 'Edge 부가 기능 확장 프로그램' },
          { '방법': '[iOS](https://apps.apple.com/kr/app/id6829729599)', '패키지': 'App Store (버전 파일상 1.7.1)' },
          { '방법': '[Android](https://sokuji.kizuna.ai/ko/download)', '패키지': 'APK 1.7.1 또는 Google Play 비공개 테스트' },
        ],
        note: '[GitHub 릴리스 페이지](https://github.com/kizuna-ai-lab/sokuji/releases/latest) 또는 개발사의 [다운로드 페이지](https://sokuji.kizuna.ai/ko/download)에서 받을 수 있습니다. PromptQuorum은 설치 프로그램이나 앱을 실행하지 않았으며 서명이나 공증 여부도 확인하지 않았습니다. 이 내용은 개발사의 설명입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        content: [
          '**Sokuji 데스크톱 앱에는 Windows, macOS, Linux 중 하나가 필요하고 확장 프로그램에는 Chromium 116 이상이 필요합니다. PromptQuorum은 개발사 페이지에서 메모리나 GPU 최소 사양을 찾지 못했습니다.**',
          '개발사의 [Commerce Disclosure](https://sokuji.kizuna.ai/ko/docs/commerce) 페이지는 데스크톱 앱 대상으로 Windows 10 이상, macOS 13 이상, Linux(Ubuntu 20.04 이상 권장)를 들고 안정적인 브로드밴드 연결과 마이크도 함께 적었습니다. 로컬 AI 페이지는 기기 내 모델이 다운로드 후 네트워크 없이 작동한다고 밝힙니다. 다운로드 페이지에 따르면 가상 마이크에는 Windows에서 VB-CABLE이 필요하며 따로 설치해야 하고, macOS에서는 오디오 드라이버가 설치 프로그램에 포함되며, Linux에서는 앱이 PulseAudio 또는 PipeWire로 가상 마이크를 만들고 pulseaudio-utils가 필요합니다. 확장 프로그램은 지원되는 회의 사이트에서만 작동하므로 그 밖의 경우에는 데스크톱 앱이 필요합니다. 기기 내 모델은 한 번 내려받으며, 개발사에 따르면 앱이 GPU를 감지해 알맞은 엔진 패키지를 불러옵니다. App Store 페이지에 따르면 iOS 앱에는 iOS 16.4 이상이 필요하며, PromptQuorum은 읽은 페이지에서 Android 최소 요구 사항을 찾지 못했습니다. PromptQuorum은 메모리 사용량도 속도도 측정하지 않았습니다.',
        ],
        columns: ['항목', '명시된 내용'],
        rows: [
          { '항목': '데스크톱', '명시된 내용': 'Windows 10+, macOS 13+, Ubuntu 20.04+ (권장)' },
          { '항목': '확장 프로그램', '명시된 내용': 'Chrome·Edge, Chromium 116 이상' },
          { '항목': 'iOS 앱', '명시된 내용': 'iOS 16.4 이상 (App Store 페이지)' },
          { '항목': 'Windows 오디오', '명시된 내용': 'VB-CABLE, 별도 설치' },
          { '항목': 'Linux 오디오', '명시된 내용': 'PulseAudio 또는 PipeWire, pulseaudio-utils' },
          { '항목': '기기 내 모델', '명시된 내용': '한 번 다운로드, 고가 GPU 불필요 (README)' },
          { '항목': '메모리와 GPU', '명시된 내용': '최소 사양을 찾지 못함' },
        ],
        note: '번역에는 제공업체가 필요합니다. 기기 내 모델, 자신의 API 키, 또는 Kizuna AI 계정 중 하나입니다. 개발사에 따르면 설치에는 셋 다 필요하지 않으며, 자신의 키나 기기 내 모델로 쓸 때는 계정도 필요 없습니다.',
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**Sokuji는 회의에서의 실시간 음성 번역을 위해 만들어졌으며, 가상 마이크, 자막, 제공업체 선택이 이를 보완합니다.** 아래 내용은 모두 공식 웹사이트, README, 릴리스 노트, App Store 페이지에 있는 개발사의 설명입니다.',
        ],
        items: [
          '양방향 번역: 두 언어를 정하면 Sokuji가 어느 쪽이 말해지는지 감지해 양방향으로 번역합니다. README는 이 모드를 Soniox와 연결해 60개 이상의 언어를 들지만, 웹사이트는 번역 35개 이상 언어를, README는 인식 99개 이상, 번역 55개 이상, 음성 합성 53개 언어를 적어 출처에 따라 수치가 다릅니다.',
          '내 목소리 번역: Zoom, Google Meet, Microsoft Teams, Discord 등 마이크를 고를 수 있는 앱에서 상대가 가상 마이크를 통해 번역을 듣습니다.',
          '상대가 하는 말 번역: 확장 프로그램은 회의 탭의 오디오를, 데스크톱 앱은 시스템 오디오를 실시간 자막 또는 음성 읽기로 번역합니다.',
          '대면 대화와 자막 모드: 웹사이트에 따르면 컴퓨터 한 대를 두고 마주한 두 사람이 이어폰을 한쪽씩 끼고 자기 언어의 번역만 듣거나, 같은 화면의 자막을 함께 읽을 수 있습니다. 자막 모드는 상대가 볼 수 있도록 공유할 수도 있습니다.',
          '기록과 노트(데스크톱): 릴리스 노트에 따르면 각 세션은 전사, 번역, 녹음과 함께 컴퓨터에 저장되고 검색과 내보내기가 가능합니다. 주제, 결정, 할 일이 담긴 노트는 자신의 OpenAI 키 또는 잔액을 쓰는 Kizuna AI로 만들 수 있고, 다른 곳에서 녹음한 오디오는 Soniox를 통해 가져올 수 있습니다.',
          '버전 0.59.0: 릴리스 노트에 따르면 내가 하는 말과 상대가 하는 말의 번역을 각각 켜고 끄는 스위치와, 번역된 각 문장을 "Send" 또는 "Skip"을 고를 때까지 붙잡아 두는 선택 기능 "Review before speaking"이 추가되었습니다. 후자는 기본값이 꺼짐입니다.',
          '기기 내 모델: README에 따르면 음성 인식 44개, 번역 75개, 음성 합성 137개 모델이 있으며, Whisper 계열 인식, Opus-MT 언어쌍, Qwen과 TranslateGemma 같은 다국어 언어 모델, Piper와 Coqui 같은 엔진을 포함합니다. WASM과 WebGPU로 실행됩니다.',
          '클라우드 제공업체: README 표는 OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, OpenAI 호환 엔드포인트(데스크톱만), Kizuna AI 계정을 들고 웹사이트는 10곳 이상이라고 합니다. 개인정보 처리방침과 릴리스 노트는 Qwen LiveTranslate와 Gemini Transcribe도 언급합니다. README는 Palabra.ai, Doubao AST 2.0, Soniox에서 음성 복제가 가능하다고 적었습니다.',
          '오디오 도구: AI 노이즈 억제, 에코 억제, 내 목소리를 들을 수 있는 패스스루.',
          '인터페이스: 30개 표시 언어, 설정용 간단 모드, 파형 표시가 있는 고급 모드. 한국어로는 개발사의 [한국어 사이트](https://sokuji.kizuna.ai/ko), Chrome 웹 스토어의 한국어 표시, 한국어를 지원하는 App Store 페이지를 읽을 수 있었으며, 한국어 README는 찾지 못했습니다.',
          '모바일: App Store 페이지에 따르면 iOS 앱은 실시간 자막을 표시하고, 대면 대화 모드가 있으며, 다른 앱 위에 자막을 겹쳐 보여 줄 수 있고, 세션 요금은 계정 잔액에서 차감됩니다. PromptQuorum은 설치하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '회의를 번역하면 다른 사람들의 음성이 선택한 제공업체로 전송되고, 음성 복제는 한 사람의 목소리를 처리합니다. 미리 참석자에게 알리고, 소속 조직과 회의 플랫폼의 규칙을 확인하며, 누군가의 목소리를 복제하기 전에 동의를 받으십시오. 이는 일반적인 정보이며 법률 자문이 아닙니다.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 데이터 흐름',
        content: [
          '**개발사에 따르면 회의 내용은 기기에서 선택한 AI 제공업체로 직접 전송되며 Kizuna AI를 거치지 않고, 기기 내 모델만 쓰면 컴퓨터 안에 머뭅니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았으므로 이를 확인할 수 없습니다.**',
          '2026년 11월 21일에 갱신된 개인정보 처리방침은 예외를 밝힙니다. Kizuna AI 계정을 쓰면 음성 복제를 위해 녹음한 음성 샘플은 개발사 서버를 거쳐 Soniox로 전송된 뒤 폐기되고, Kizuna AI가 회의 노트를 작성하는 세션의 전사 텍스트는 서버를 거쳐 OpenAI로 전송되며 저장되지 않으며, Kizuna AI가 기록에서 전사하는 녹음은 서버를 거쳐 Soniox로 전송되고 저장되지 않지만 요금 청구를 위한 작업 기록은 남습니다. 계정이 없으면 자신의 키나 기기 내 모델을 씁니다. 처리방침에 따르면 모바일 앱은 Kizuna AI 계정을 통해 Soniox를 사용하며 처음 음성을 보내기 전에 허락을 구합니다.',
          '로컬 추론의 "온라인" 엔진인 음성용 Edge TTS와 Bing Translator는 내 컴퓨터에서 실행되지 않습니다. 개발사에 따르면 사용할 수 있는 기기 내 모델이 없거나 사용자가 고를 때 자동으로 쓰이며, 이때 말하거나 번역할 텍스트가 Microsoft로 전송됩니다. 회의 내용이 담기지 않는 그 밖의 연결은 모델 다운로드, 업데이트 확인, 사용 중인 Soniox 또는 Qwen 서비스에 대한 지연 시간 측정, 사용 통계와 오류 보고서입니다. 처리방침은 Soniox 리전으로 미국, 유럽연합, 일본, 인도를 들고, Qwen에 베이징 리전을 고르거나 Volcengine을 쓰면 중국 본토에서도 데이터가 처리될 수 있다고 밝힙니다.',
          '개발사에 따르면 사용 통계와 오류 보고서는 미국의 PostHog로 전송되고 로그인 후에는 계정 ID, 이메일 주소, 이름과 연결됩니다. 처리방침은 현재 앱에 이를 끌 수 있는 스위치가 없다고 밝힙니다. Kizuna AI 계정은 이메일 주소, 로그인 기록, 잔액과 사용 내역, Stripe에서 받은 결제 데이터를 보관합니다. 개발사는 데이터를 판매하거나 대여하지 않으며 모델 학습에도 쓰지 않는다고 밝힙니다.',
          '개발사에 따르면 데스크톱 앱과 확장 프로그램의 소스 코드는 AGPL-3.0으로 GitHub에 공개되어 있어 데이터 흐름 중 그 부분은 검토할 수 있습니다. PromptQuorum은 2026년 12월 23일에 모바일 앱과 계정 서버의 공개 소스 코드를 찾지 못했고 코드를 직접 살펴보지도 않았습니다. 개발사는 계정 서버가 오픈소스가 아니라고 밝힙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        content: [
          '**Sokuji는 언어 장벽을 넘어 대화하면서 이미 쓰는 회의 앱 안에서 번역을 쓰고 싶은 분께 적합합니다.**',
        ],
        items: [
          '이중 언어 회의에서 브라우저뿐 아니라 어떤 앱에서든 상대방이 가상 마이크로 번역 음성을 듣도록 하고 싶은 분.',
          '강의, 발표, 영상에서 듣는 내용의 실시간 번역 자막이 필요한 분.',
          '자신의 발표에 대해 청중이 번역 자막을 읽도록 하고 싶은 분.',
          '개발사의 설명대로 키 없이 자기 기기에서 음성 인식, 번역, 음성 합성을 시험해 보고 싶은 개인정보 중시 사용자.',
          'AGPL-3.0으로 코드가 공개된 앱을 선호하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'PromptQuorum이 확인하지 못한 내용',
        content: [
          '**Sokuji가 맞지 않는 상황이 있으며, 몇몇 설명은 확인되지 않았습니다.**',
        ],
        items: [
          '적합하지 않음: 오역이 중대한 결과를 낳는 상황. 개발사 페이지 스스로 정확도와 지연 시간에서는 대형 호스팅 모델이 아직 기기 내 모델보다 앞서며 중요한 대화에서는 그쪽을 쓰고 싶을 것이라고 적었고, 이용약관은 번역에 오류가 있을 수 있으며 중요한 의사소통, 법률 문서, 의료 정보, 안전과 관련된 용도의 유일한 근거로 삼아서는 안 된다고 밝힙니다.',
          '적합하지 않음: 사용 통계를 꺼야 하는 사람. 2026년 11월 21일자 개인정보 처리방침은 현재 앱에 이를 끄는 설정이 없다고 밝힙니다.',
          '미확인: 일반적인 노트북에서의 인식 정확도, 번역 품질, 지연 시간, 기기 내 모델의 속도. PromptQuorum은 앱을 실행하지 않았습니다.',
          '미확인: 기기 내 모델을 쓰면 Microsoft 온라인 엔진, 모델 다운로드, 업데이트 확인, 사용 통계를 빼고는 아무것도 기기를 떠나지 않는다는 설명. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          '미확인: Windows 설치 프로그램이 코드 서명되고 macOS 앱이 공증되었는지 여부. 이는 개발사의 설명이며, 읽은 SignPath Foundation 프로젝트 페이지는 Sokuji를 프로젝트로 나열하지만 특정 설치 프로그램에 대해서는 말하지 않습니다.',
          '불명확: 저장소에는 2025년 6월 3일자 확장 프로그램 개인정보 파일이 남아 있어 분석이 옵트인이며 앱에 스위치가 있다고 적혀 있지만, 현재 처리방침은 스위치가 없다고 밝힙니다. PromptQuorum은 현재 처리방침을 기준으로 삼습니다.',
          '미확인: 모바일 앱. 개발사 다운로드 페이지와 App Store에는 나와 있지만 README의 지원 플랫폼 목록에는 데스크톱과 브라우저만 있으며, PromptQuorum은 모바일 앱을 설치하지 않았습니다.',
          '미확인: Kizuna AI Lab이라는 이름 외의 회사 정보(Commerce Disclosure 페이지에 따르면 주소는 요청 시 공개, 등록번호는 찾지 못함)와 독립적인 검증. 2026년 12월 23일에 읽은 Chrome 웹 스토어 페이지, SourceForge 미러 페이지, Substack 게시물에는 실제 사용 테스트가 없고, Chrome 페이지는 평점 8건에 별 4.6개를 표시합니다.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji와 대안 비교',
        itemHeadings: true,
        content: [
          '**Sokuji는 음성을 전사하거나 자막으로 만드는 도구와 겹치지만 회의에서의 실시간 번역을 위해 만들어졌습니다. PromptQuorum은 이 도구들과 직접 비교해 보지 않았습니다.** 아래 도구는 디렉터리에 있으며 각 도구의 리뷰를 바탕으로 설명합니다.',
          '회의 플랫폼도 자체 번역 기능을 제공합니다. [Microsoft 지원 페이지](https://support.microsoft.com/ko-kr/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260)에 따르면 Teams 회의의 실시간 번역 자막은 Teams Premium과 Microsoft Copilot에 포함되고, [Google 지원 페이지](https://support.google.com/meet/answer/10964115?hl=ko)는 Meet의 번역 자막에 특정 Google Workspace 에디션을 들고 있습니다. 둘 다 2026년 12월 23일에 읽었습니다. Sokuji는 별도의 앱이므로 PromptQuorum은 이 기능들과 비교하지 않았습니다.',
        ],
        columns: ['도구', '출처에 기재된 내용'],
        rows: [
          { '도구': 'Sokuji', '출처에 기재된 내용': 'AGPL-3.0, 데스크톱·브라우저·모바일, 양방향 실시간 번역' },
          { '도구': '[Buzz](/ko/power-local-llm/buzz-captions-review)', '출처에 기재된 내용': 'MIT, Mac/Windows/Linux, 로컬 Whisper 전사' },
          { '도구': '[Sablate](/ko/power-local-llm/sablate-review)', '출처에 기재된 내용': '비공개 소스, Windows/Mac, 자막과 번역' },
          { '도구': '[Minutes](/ko/power-local-llm/minutes-review)', '출처에 기재된 내용': 'MIT, Mac/Windows, 전사 기반 회의 노트' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Sokuji는 오프라인에서 작동하나요?',
            a: '개발사에 따르면 기기 내 모델을 내려받은 뒤에는 작동합니다. 음성 인식, 번역, 음성 합성이 네트워크 없이 컴퓨터에서 실행됩니다. 개인정보 페이지에 따르면 "온라인" 엔진인 Edge TTS와 Bing Translator는 네트워크가 필요하고 Microsoft로 텍스트를 보내며, 앱은 업데이트와 통계를 위한 연결도 계속 만듭니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
          {
            q: 'Sokuji는 무료인가요?',
            a: '개발사에 따르면 앱은 무료이며 AGPL-3.0 오픈소스이고 기기 내 모델은 비용이 들지 않습니다. 자신의 키를 쓰면 클라우드 제공업체가 직접 요금을 청구합니다. Kizuna AI 계정은 미국 달러 선불 잔액을 쓰며, 2026년 12월 23일에 읽은 Commerce Disclosure 페이지와 약관은 5~100달러 충전과 유효기간 1년을 들고, 사용하지 않은 잔액의 환불 요청은 구매 후 14일 이내에 할 수 있으며 처리 수수료가 부과될 수 있다고 밝히고, 프로모션 잔액은 환불되지 않는다고 하며, 유효기간 7일의 체험 크레딧을 언급합니다. PromptQuorum은 계정을 만들지 않았습니다.',
          },
          {
            q: 'Sokuji는 어떤 회의 앱에서 작동하나요?',
            a: '데스크톱 앱은 자신을 마이크로 등록하므로 마이크를 고를 수 있는 앱이면 어디서든 쓸 수 있습니다. 다운로드 페이지에 따르면 확장 프로그램은 Zoom, Google Meet, Microsoft Teams, Slack, Discord, Jitsi Meet, Whereby, Gather Town, Yandex Telemost용으로 만들어졌습니다.',
          },
          {
            q: 'Sokuji는 내 회의를 Kizuna AI로 보내나요?',
            a: '개발사에 따르면 보내지 않습니다. 회의 내용은 선택한 제공업체로 직접 전송됩니다. 밝혀진 예외는 Kizuna AI 계정으로 쓸 때의 복제용 음성 샘플, 회의 노트용 전사 텍스트, 기록에서 전사하는 녹음이며, 개발사 서버를 거치지만 저장되지 않습니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          },
          {
            q: '사용 통계를 끌 수 있나요?',
            a: '2026년 11월 21일자 개인정보 처리방침은 현재 앱에 이를 끄는 스위치가 없다고 밝힙니다. 저장소의 오래된 개인정보 파일에는 옵트아웃이 적혀 있으므로, 어느 쪽 설명이든 믿기 전에 앱의 설정을 확인하십시오.',
          },
          {
            q: 'Sokuji는 얼마나 자주 업데이트되나요?',
            a: 'GitHub에는 2026년 11월 19일부터 2026년 12월 23일 사이에 버전 0.51.0부터 0.59.0까지 13개의 릴리스가 있으며, 0.59.0은 2026년 12월 23일에 나왔습니다. 메인 브랜치의 마지막 커밋도 2026년 12월 23일입니다.',
          },
          {
            q: 'Sokuji는 어떤 시스템에서 실행되나요?',
            a: '개발사의 "Commerce Disclosure" 페이지에 따르면 데스크톱 앱에는 Windows 10 이상, macOS 13 이상, 또는 Linux(Ubuntu 20.04 이상 권장)가 필요합니다. Chrome·Edge 확장 프로그램에는 Chromium 116 이상이 필요하고, App Store 페이지에 따르면 iOS 앱에는 iOS 16.4 이상이 필요합니다. PromptQuorum은 메모리나 GPU 최소 사양을 찾지 못했고 메모리 사용량과 속도도 측정하지 않았습니다.',
          },
          {
            q: 'Sokuji에 계정이나 API 키가 필요한가요?',
            a: '개발사에 따르면 자신의 API 키나 기기 내 모델로 쓸 때는 계정이 필요 없고, 설치만 하는 데는 둘 다 필요하지 않습니다. 번역하려면 세 가지 중 하나가 필요합니다. 기기 내 모델, 클라우드 제공업체의 자신의 API 키, 선불 Kizuna AI 계정입니다.',
          },
          {
            q: 'Sokuji는 어떤 번역 제공업체를 지원하나요?',
            a: 'README와 개발사 문서는 OpenAI, Google Gemini, Palabra.ai, Doubao AST 2.0, Soniox, Qwen LiveTranslate, OpenAI 호환 엔드포인트(데스크톱만), Kizuna AI 계정, 기기 내 로컬 추론을 듭니다. 음성 복제는 Palabra.ai, Doubao AST 2.0, Soniox에 대해 나와 있습니다. 개발사에 따르면 이때 회의 내용은 사용자가 고른 제공업체로 갑니다.',
          },
          {
            q: '양방향 모드는 무엇을 하나요?',
            a: '개발사에 따르면 두 언어를 정하면 Sokuji가 어느 쪽이 말해지는지 감지해 번역 음성 또는 실시간 자막으로 양방향 번역합니다. README는 이 모드를 Soniox와 연결해 60개 이상의 언어를 듭니다. PromptQuorum은 언어 감지도 번역 품질도 테스트하지 않았습니다.',
          },
          {
            q: 'Sokuji에 추가 오디오 소프트웨어가 필요한가요?',
            a: '다운로드 페이지에 따르면 가상 마이크에는 Windows에서 VB-CABLE이 필요하며 따로 설치해야 하고, macOS에서는 오디오 드라이버가 설치 프로그램에 들어 있으며, Linux에서는 앱이 PulseAudio 또는 PipeWire로 가상 마이크를 만들고 pulseaudio-utils가 필요합니다. 확장 프로그램은 지원되는 회의 사이트에서만 작동하므로 다른 앱에는 데스크톱 앱이 필요합니다.',
          },
          {
            q: '기기 내 모델은 클라우드 모델과 비교해 어떤가요?',
            a: 'PromptQuorum은 측정하지 않았습니다. 개발사의 로컬 AI 페이지 스스로 정확도와 지연 시간에서는 대형 호스팅 모델이 아직 기기 내 모델보다 앞서며 중요한 대화에서는 그쪽을 쓰고 싶을 것이라고 적었습니다. 기기 내 모델은 한 번 내려받으며 README에 따르면 고가 GPU가 필요하지 않습니다.',
          },
          {
            q: 'Sokuji의 GitHub 저장소는 어디에 있고 어디서 내려받나요?',
            a: '저장소에 따르면 코드는 github.com/kizuna-ai-lab/sokuji에서 AGPL-3.0으로 공개되어 있습니다. 개발사 다운로드 페이지와 GitHub 릴리스 페이지에 데스크톱 설치 프로그램이 있고, 확장 프로그램은 Chrome 웹 스토어와 Edge 부가 기능에 있으며, 다운로드 페이지에는 모바일 앱도 나와 있습니다. PromptQuorum은 어느 것도 실행하지 않았습니다.',
          },
          {
            q: 'Sokuji 모바일 앱이 있나요?',
            a: '개발사의 다운로드 페이지와 버전 파일에 따르면 있습니다. App Store의 iOS 앱과 APK 또는 Google Play 비공개 테스트로 제공되는 Android 앱이며, 둘 다 2026년 12월 23일 기준 버전 1.7.1입니다. README의 지원 플랫폼 목록에는 데스크톱과 브라우저만 있으며, PromptQuorum은 모바일 앱을 설치하지 않았습니다.',
          },
          {
            q: 'Sokuji라는 이름은 무슨 뜻인가요?',
            a: 'README는 이름을 即時로 적고 Sokuji를 언어를 넘어선 실시간 소통을 위한 개발사의 대표 도구라고 소개합니다. 개발사 이름인 Kizuna는 일본어로 "유대"라는 뜻이라고 README가 설명합니다. PromptQuorum은 읽은 페이지에서 다른 정의를 찾지 못했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**이중 언어 회의를 하면서 데스크톱 앱이나 브라우저 확장 프로그램으로 양방향 실시간 번역을 쓰고 싶고, 클라우드 제공업체와 개발사 설명에 따른 기기 내 모델 중에서 고르고 싶다면 Sokuji는 살펴볼 만합니다.**',
          '문서상으로는 많은 것을 다룹니다. 어떤 앱에서든 쓰는 가상 마이크, 자막, 개발사에 따르면 말해지는 언어를 양방향으로 감지하는 기능, 여러 클라우드 제공업체, 로컬 모델, 데스크톱의 노트가 있는 기록, 공개된 코드베이스입니다. 개발은 활발해서 2026년 11월 19일부터 2026년 12월 23일 사이에 13개의 릴리스가 있었습니다.',
          '대가는 분명합니다. 개발사 스스로 기기 내 품질이 대형 호스팅 모델에 못 미친다고 밝히고, 현재 처리방침은 사용 통계를 앱에서 끌 수 없다고 밝히며, PromptQuorum은 아무것도 테스트하지 않았습니다. 부담이 적은 대화에서 먼저 써 보고, 의존하기 전에 두 언어의 인식과 번역을 확인하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Sokuji 웹사이트](https://sokuji.kizuna.ai/ko) — 기능과 사용 시나리오, 2026년 12월 23일에 읽음.',
          '[다운로드 페이지](https://sokuji.kizuna.ai/ko/download) — 플랫폼, 설치 요구 사항, 서명 관련 설명, 2026년 12월 23일에 읽음.',
          '[모바일 앱 버전 파일](https://sokuji.kizuna.ai/mobile/version.json) — 모바일 앱의 버전과 설치 경로, 2026년 12월 23일에 읽음.',
          '[로컬 AI 페이지](https://sokuji.kizuna.ai/ko/local-ai) — 기기 내 모델과 개발사의 클라우드 모델 비교, 2026년 12월 23일에 읽음.',
          '[개인정보 요약](https://sokuji.kizuna.ai/ko/privacy) — 회의 내용이 가는 곳, 2026년 12월 23일에 읽음.',
          '[개인정보 처리방침](https://sokuji.kizuna.ai/ko/docs/privacy) — 수집 데이터와 보관 기간, 2026년 11월 21일 갱신, 2026년 12월 23일에 읽음.',
          '[이용약관](https://sokuji.kizuna.ai/ko/docs/terms) — 제공자, 크레딧, 준거법과 관할, 2026년 11월 21일 갱신, 2026년 12월 23일에 읽음.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/ko/docs/commerce) — 운영자, 잔액 조건, 시스템 요구 사항. 개발사가 일본 법에 따른 표기라고 설명하며 2026년 10월 6일자로 표시, 2026년 12월 23일에 읽음.',
          '[GitHub 저장소](https://github.com/kizuna-ai-lab/sokuji) — 라이선스, 생성일, 마지막 커밋, 2026년 12월 23일에 읽음.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — 기능, 제공업체, 모델 수, 설치, 개인정보 관련 설명, 2026년 12월 23일에 읽음.',
          '[GitHub 릴리스](https://github.com/kizuna-ai-lab/sokuji/releases) — 릴리스 날짜, v0.59.0 패키지, v0.51.0과 v0.59.0 릴리스 노트, 2026년 12월 23일에 읽음.',
          '[오래된 개인정보 파일](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — 2025년 6월 3일자 확장 프로그램 개인정보 처리방침, 2026년 12월 23일에 읽음.',
          '[SignPath Foundation 프로젝트 페이지](https://signpath.org/projects/sokuji) — Sokuji를 코드 서명 대상 프로젝트로 나열, 2026년 12월 23일에 읽음.',
          '[Chrome 웹 스토어 페이지](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ko) — 확장 프로그램 버전, 갱신일, 평점, 2026년 12월 23일에 읽음.',
          '[App Store 페이지](https://apps.apple.com/kr/app/id6829729599) — iOS 앱 설명, 요구 사항, 버전 기록, 2026년 12월 23일에 읽음.',
          '[Microsoft 지원: Teams 실시간 자막](https://support.microsoft.com/ko-kr/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — 번역 자막에 필요한 라이선스, 2026년 12월 23일에 읽음.',
          '[Google 지원: Meet 번역 자막](https://support.google.com/meet/answer/10964115?hl=ko) — 번역 자막에 대응하는 Workspace 에디션, 2026년 12월 23일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트를 나란히 비교합니다.',
          '[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review) — 데스크톱에서의 로컬 Whisper 전사.',
          '[Sablate 리뷰](/ko/power-local-llm/sablate-review) — Windows와 Mac에서의 영상 자막과 번역.',
          '[Minutes 리뷰](/ko/power-local-llm/minutes-review) — 전사 기반 회의 노트, 무료 오픈소스.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/sokuji-review-hero-ar.webp',
    title: 'مراجعة Sokuji: ترجمة صوتية فورية في الاتجاهين للاجتماعات',
    seoTitle: 'مراجعة Sokuji: ترجمة صوتية فورية للاجتماعات',
    intro:
      'إصدار Sokuji 0.59.0 تطبيق مفتوح المصدر لسطح المكتب مع إضافة لمتصفحي Chrome وEdge، يترجم الكلام فوريًا في الاتجاهين في الاجتماعات ثنائية اللغة، وتذكر صفحة التنزيل لدى المطوّر تطبيقًا للهاتف أيضًا. يعمل مع مزوّدي ذكاء اصطناعي سحابيين، وبحسب المطوّر يمكنه أيضًا تشغيل نماذج التعرّف على الكلام والترجمة وتوليد الصوت على جهازك أنت. الترخيص هو AGPL-3.0. تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub وإصداراته وصفحتي الخصوصية والشروط وصفحة App Store، وقد قُرئت جميعها في 23 ديسمبر 2026. لم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'Sokuji تطبيق مفتوح المصدر للترجمة الصوتية الفورية في الاجتماعات ثنائية اللغة، بمزوّدين سحابيين أو نماذج على الجهاز. ما يقوله المطوّر وما بقي مفتوحًا.',
    twitterDescription:
      'Sokuji: تطبيق مفتوح المصدر للترجمة الصوتية الفورية في الاجتماعات ثنائية اللغة، لسطح المكتب وإضافة لمتصفحي Chrome وEdge، وبحسب المطوّر للهاتف أيضًا. ما يقوله المطوّر.',
    audience:
      'المشاركون في اجتماعات ومكالمات ثنائية اللغة، والفرق التي تريد ترجمة نصية فورية بلغة أخرى، والمستخدمون المهتمون بالخصوصية الذين يريدون تجربة التعرّف على الكلام والترجمة وتوليد الصوت على الجهاز',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Sokuji',
    targetKeywords: [
      'مراجعة Sokuji',
      'تطبيق ترجمة صوتية فورية',
      'ترجمة الاجتماعات في الوقت الفعلي',
      'ترجمة صوتية بدون اتصال',
      'مترجم بميكروفون افتراضي',
      'مترجم فوري مفتوح المصدر',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Sokuji تطبيق مفتوح المصدر يترجم الكلام فوريًا في الاتجاهين في الاجتماعات ثنائية اللغة، بمزوّدي ذكاء اصطناعي سحابيين أو، بحسب المطوّر، بنماذج على الجهاز.** وبحسب المطوّر يعمل على سطح المكتب وفي Chrome وEdge وهو مجاني. لم تختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو Sokuji ولمن هو؟',
        answer:
          'Sokuji تطبيق للترجمة الصوتية الفورية في الاجتماعات، تطوّره Kizuna AI Lab علنًا على GitHub. يناسب من يتحدثون عبر حاجز لغوي ويريدون صوتًا مترجمًا أو ترجمة نصية مرئية داخل التطبيقات التي يستخدمونها أصلًا.',
        bullets: [
          'الترخيص AGPL-3.0؛ وبحسب المطوّر التطبيق مجاني ولا تحتاج النماذج على الجهاز إلى حساب أو مفتاح API.',
          'بحسب المطوّر، يكتشف الوضع ثنائي الاتجاه أيّ لغتين من اللغتين المختارتين يجري التحدث بها ويترجم في الاتجاهين، صوتًا مترجمًا أو ترجمة نصية مباشرة.',
          'بحسب المطوّر، يعمل مع مزوّدين سحابيين مثل OpenAI وGoogle Gemini وSoniox وPalabra.ai وDoubao AST 2.0 أو مع نماذج على الجهاز؛ ويُحاسَب الاستخدام السحابي من المزوّد أو من رصيد Kizuna AI المدفوع مسبقًا.',
          'بحسب المطوّر، يعمل تطبيق سطح المكتب كميكروفون افتراضي على Windows وmacOS وLinux؛ وتعمل إضافة Chrome وEdge على مواقع الاجتماعات المدعومة؛ وتذكر صفحة التنزيل لدى المطوّر تطبيقين لنظامي iOS وAndroid أيضًا.',
          'صدر الإصدار 0.59.0 في 23 ديسمبر 2026، وآخر إيداع (commit) على الفرع الرئيسي في 23 ديسمبر 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'نظرة عامة', anchor: 'overview' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم تتمكن PromptQuorum من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'البدائل', anchor: 'alternatives' },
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
            text: 'Sokuji تطبيق مفتوح المصدر يترجم الكلام فوريًا في الاتجاهين في الاجتماعات ثنائية اللغة، بمزوّدي ذكاء اصطناعي سحابيين أو، بحسب المطوّر، بنماذج تعمل على جهازك أنت.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل مترجمًا فوريًا بينك وبين تطبيق الاجتماعات: يستمع Sokuji ويترجم ثم ينطق الناتج عبر ميكروفون افتراضي أو يعرضه ترجمةً نصية. وأنت تختار هل يأتي التعرّف على الكلام والترجمة وتوليد الصوت من مزوّد سحابي أم من نماذج على حاسوبك.',
          },
        ],
        items: [
          'ثبّت تطبيق سطح المكتب من صفحة إصدارات GitHub (مثبّت EXE لنظام Windows، وPKG لنظام macOS، وDEB أو AppImage لنظام Linux)، أو أضف إضافة Chrome أو Edge من المتجر، أو استخدم تطبيق iOS أو Android بحسب صفحة التنزيل لدى المطوّر.',
          'اختر مزوّدًا: مفتاح API الخاص بك، أو حسابًا مدفوعًا مسبقًا لدى Kizuna AI، أو نماذج على الجهاز لا تحتاج بحسب المطوّر إلى حساب أو مفتاح.',
          'بحسب المطوّر، ينتقل محتوى الاجتماعات مباشرة من جهازك إلى المزوّد الذي اخترته، وإذا استخدمت نماذج على الجهاز فقط فإنه يبقى على حاسوبك؛ وتذكر صفحة الخصوصية استثناءات، منها محركات Microsoft عبر الإنترنت.',
          'تُرسَل إحصاءات الاستخدام وتقارير الأخطاء إلى PostHog، وتقول سياسة الخصوصية بتاريخ 21 نوفمبر 2026 إن التطبيقات لا تملك مفتاحًا لإيقافها.',
          'لم تختبر PromptQuorum التطبيق، لذلك لم يجرِ التحقق من دقة التعرّف وجودة الترجمة وزمن الاستجابة وسرعة النماذج على الجهاز.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقول صفحة الخصوصية إن محتوى الاجتماعات لا يغادر حاسوبك أبدًا عند استخدام نماذج على الجهاز بعد تنزيلها. لم تفحص PromptQuorum حركة الشبكة، لذلك لا تستطيع سوى نقل هذا بوصفه قولًا للمطوّر.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'نظرة عامة',
        content: [
          '**Sokuji تطبيق للترجمة الصوتية الفورية من Kizuna AI Lab، يُوزَّع تطبيقًا لسطح المكتب على Windows وmacOS وLinux وإضافةً لمتصفحي Chrome وEdge، بترخيص AGPL-3.0.**',
          'يجري تطويره علنًا على [github.com/kizuna-ai-lab/sokuji](https://github.com/kizuna-ai-lab/sokuji). أُنشئ المستودع في أبريل 2025؛ ويسرد GitHub ثلاثة عشر إصدارًا بين 19 نوفمبر 2026 و23 ديسمبر 2026، أحدثها الإصدار 0.59.0 في 23 ديسمبر 2026، وآخر إيداع على الفرع الرئيسي في 23 ديسمبر 2026؛ فالتطوير نشط ولا ينطبق تحذير المشروع المهجور. وتسمّي شروط الاستخدام، المحدَّثة في 21 نوفمبر 2026، Kizuna AI Lab جهةً مقدِّمة وتخضع للقانون الياباني مع اختصاص حصري لمحاكم طوكيو. وتسمّي صفحة [Commerce Disclosure](https://sokuji.kizuna.ai/ar/docs/commerce) لدى المطوّر، التي يصفها بأنها إفصاح بموجب القانون الياباني ويؤرّخها في 6 أكتوبر 2026، Kizuna AI Lab جهةً مشغِّلة وتقول إن العنوان ورقم الهاتف يُقدَّمان عند الطلب؛ ولم تجد PromptQuorum عنوانًا منشورًا للشركة ولا رقم تسجيل. وبحسب المطوّر، خادم الحسابات ليس مفتوح المصدر.',
          'بحسب المطوّر، يقف Sokuji كميكروفون بينك وبين تطبيق الاجتماعات: يُتعرَّف على كلامك ويُترجَم ويُنطَق بلغة أخرى أو يُعرض ترجمةً نصية، وما يقوله الطرف الآخر يعود إليك ترجمةً نصية أو مقروءًا بصوت عالٍ. ويكتشف وضع ثنائي الاتجاه أيّ لغتين من اللغتين المختارتين يجري التحدث بها ويترجم في الاتجاهين. وتذكر README ووثائق المطوّر OpenAI وGoogle Gemini وPalabra.ai وDoubao AST 2.0 وSoniox وQwen LiveTranslate ونقاط وصول متوافقة مع OpenAI وحساب Kizuna AI والاستدلال على الجهاز ("Local Inference") وسائل لذلك. وبحسب ملاحظات الإصدار، أضاف الإصدار 0.51.0 إلى تطبيق سطح المكتب سجلًّا ("History") فيه تسجيلات وملاحظات اجتماعات، وأضاف الإصدار 0.59.0 مفتاح ترجمة مستقلًّا لكل طرف.',
          'لم تشغّل PromptQuorum التطبيق ولم تتحقق من دقة التعرّف ولا جودة الترجمة ولا زمن الاستجابة ولا سرعة النماذج على الجهاز.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يمكنك تثبيت Sokuji تطبيقًا لسطح المكتب من حزم صفحة إصدارات GitHub، أو إضافة إضافة Chrome أو Edge من المتجر؛ وتذكر صفحة التنزيل لدى المطوّر الطريقتين وتذكر أيضًا تطبيقات الهاتف.**',
          'يسرد الإصدار v0.59.0 مثبّت EXE لنظام Windows، ومثبّتات PKG لنظام macOS على Apple Silicon وIntel، وحزم DEB وAppImage لنظام Linux على x64 وarm64، والإضافة بصيغة ZIP. وتقول صفحة التنزيل إن مثبّت Windows موقَّع رقميًا عبر SignPath Foundation وإن تطبيق macOS موقَّع وموثَّق. وتعرض صفحة متجر Chrome الإلكتروني الإصدار 0.58.0، المحدَّث في 16 ديسمبر 2026.',
        ],
        columns: ['المنصة', 'الحزمة'],
        rows: [
          { 'المنصة': 'Windows', 'الحزمة': 'مثبّت EXE (VB-CABLE منفصل)' },
          { 'المنصة': 'macOS (Apple Silicon)', 'الحزمة': 'PKG' },
          { 'المنصة': 'macOS (Intel)', 'الحزمة': 'PKG (x64)' },
          { 'المنصة': 'Linux (x64, arm64)', 'الحزمة': 'DEB أو AppImage' },
          { 'المنصة': '[Chrome](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ar)', 'الحزمة': 'إضافة من متجر Chrome الإلكتروني' },
          { 'المنصة': '[Edge](https://microsoftedge.microsoft.com/addons/detail/sokuji-ai-meeting-trans/dcmmcdkeibkalgdjlahlembodjhijhkm)', 'الحزمة': 'إضافة من Edge Add-ons' },
          { 'المنصة': '[iOS](https://apps.apple.com/sa/app/id6829729599)', 'الحزمة': 'App Store؛ الإصدار 1.7.1 بحسب ملف الإصدار' },
          { 'المنصة': '[Android](https://sokuji.kizuna.ai/ar/download)', 'الحزمة': 'APK 1.7.1 أو اختبار مغلق على Google Play' },
        ],
        note: 'نزّل من [صفحة إصدارات GitHub](https://github.com/kizuna-ai-lab/sokuji/releases/latest) أو من [صفحة التنزيل](https://sokuji.kizuna.ai/ar/download) لدى المطوّر. لم تشغّل PromptQuorum أي مثبّت ولا أي تطبيق ولم تتحقق من كونها موقَّعة أو موثَّقة؛ هذه الأقوال من المطوّر.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        content: [
          '**يحتاج تطبيق سطح المكتب في Sokuji إلى Windows أو macOS أو Linux، وتحتاج الإضافة إلى Chromium 116 أو أحدث؛ ولم تجد PromptQuorum في صفحات المطوّر حدًّا أدنى للذاكرة أو لوحدة معالجة الرسومات.**',
          'تذكر صفحة [Commerce Disclosure](https://sokuji.kizuna.ai/ar/docs/commerce) لدى المطوّر لتطبيق سطح المكتب نظام Windows 10 أو أحدث وmacOS 13 أو أحدث وLinux (يُنصح بـ Ubuntu 20.04 أو أحدث)، وتضيف اتصال نطاق عريض مستقرًّا وميكروفونًا؛ وتقول صفحته عن الذكاء الاصطناعي المحلي إن النماذج على الجهاز تعمل بلا شبكة بعد التنزيل. وبحسب صفحة التنزيل، يحتاج الميكروفون الافتراضي على Windows إلى VB-CABLE ويُثبَّت منفصلًا؛ وعلى macOS يأتي مشغّل الصوت مع المثبّت؛ وعلى Linux ينشئ التطبيق الميكروفون الافتراضي عبر PulseAudio أو PipeWire ويحتاج إلى pulseaudio-utils. وتعمل الإضافة على مواقع الاجتماعات المدعومة فقط؛ وفي ما عدا ذلك تحتاج إلى تطبيق سطح المكتب. وتُنزَّل النماذج على الجهاز مرة واحدة، وبحسب المطوّر يكتشف التطبيق وحدة معالجة الرسومات لديك ويحمّل حزمة المحرك المناسبة. وبحسب صفحة App Store يحتاج تطبيق iOS إلى iOS 16.4 أو أحدث؛ ولم تجد PromptQuorum حدًّا أدنى لنظام Android في الصفحات المقروءة. ولم تقِس PromptQuorum استهلاك الذاكرة ولا السرعة.',
        ],
        columns: ['البند', 'القيمة المعلنة'],
        rows: [
          { 'البند': 'سطح المكتب', 'القيمة المعلنة': 'Windows 10+، macOS 13+، Ubuntu 20.04+ (موصى به)' },
          { 'البند': 'الإضافة', 'القيمة المعلنة': 'Chrome وEdge، Chromium 116 أو أحدث' },
          { 'البند': 'تطبيق iOS', 'القيمة المعلنة': 'iOS 16.4 أو أحدث (صفحة App Store)' },
          { 'البند': 'صوت Windows', 'القيمة المعلنة': 'VB-CABLE، يُثبَّت منفصلًا' },
          { 'البند': 'صوت Linux', 'القيمة المعلنة': 'PulseAudio أو PipeWire، pulseaudio-utils' },
          { 'البند': 'النماذج على الجهاز', 'القيمة المعلنة': 'تنزيل مرة واحدة؛ بلا GPU باهظة (README)' },
          { 'البند': 'الذاكرة وGPU', 'القيمة المعلنة': 'لم يُعثر على حد أدنى' },
        ],
        note: 'تحتاج الترجمة إلى مزوّد: نماذج على الجهاز أو مفتاح API الخاص بك أو حساب Kizuna AI. وبحسب المطوّر لا يلزم أيٌّ منها للتثبيت، ولا يلزم حساب عند الاستخدام بمفتاحك أو بنماذج على الجهاز.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**صُمّم Sokuji للترجمة الصوتية الفورية في الاجتماعات، ويكمّله ميكروفون افتراضي وترجمة نصية مباشرة واختيار المزوّد.** كل ما يلي من أقوال المطوّر في الموقع وREADME وملاحظات الإصدار وصفحة App Store.',
        ],
        items: [
          'الترجمة ثنائية الاتجاه: تحدّد لغتين فيكتشف Sokuji أيتهما يجري التحدث بها ويترجم في الاتجاهين؛ وتربط README هذا الوضع بـ Soniox وتذكر أكثر من 60 لغة، بينما يذكر الموقع أكثر من 35 لغة ترجمة وتسرد README أكثر من 99 لغة للتعرّف وأكثر من 55 للترجمة و53 لتوليد الصوت، فالأرقام تختلف بحسب المصدر.',
          'ترجمة صوتك: يسمع الطرف الآخر الترجمة عبر ميكروفون افتراضي في Zoom وGoogle Meet وMicrosoft Teams وDiscord أو أي تطبيق يمكنك فيه اختيار ميكروفون.',
          'ترجمة ما يقوله الآخرون: تترجم الإضافة صوت تبويب الاجتماع، ويترجم تطبيق سطح المكتب صوت النظام، ترجمةً نصية مباشرة أو مقروءةً بصوت عالٍ.',
          'المحادثة وجهًا لوجه ووضع الترجمة النصية: بحسب الموقع، يمكن لشخصين أمام حاسوب واحد أن يضع كلٌّ منهما سماعة أذن فيسمع ترجمة لغته فقط، أو أن يقرآ معًا الشاشة نفسها ترجمةً نصية؛ ويمكن مشاركة وضع الترجمة النصية ليتابعه الطرف الآخر.',
          'السجل والملاحظات (سطح المكتب): بحسب ملاحظات الإصدار، تُحفظ كل جلسة على حاسوبك مع النص المفرَّغ والترجمات والتسجيل، ويمكن البحث فيها وتصديرها؛ ويمكن إنشاء ملاحظات تضم الموضوعات والقرارات والمهام بمفتاح OpenAI الخاص بك أو عبر Kizuna AI من رصيدك؛ ويمكن استيراد التسجيلات المصنوعة في مكان آخر عبر Soniox.',
          'الإصدار 0.59.0: بحسب ملاحظات إصداره، مفتاح ترجمة مستقل لما تقوله أنت ولما يقوله الطرف الآخر، ومراجعة اختيارية "Review before speaking" تحبس كل جملة مترجمة حتى تختار "Send" أو "Skip"؛ وهي متوقفة افتراضيًا.',
          'النماذج على الجهاز: بحسب README، 44 نموذجًا للتعرّف على الكلام و75 للترجمة و137 لتوليد الصوت، منها تعرّف من عائلة Whisper وأزواج لغات Opus-MT ونماذج لغوية متعددة اللغات مثل Qwen وTranslateGemma ومحركات مثل Piper وCoqui؛ وتعمل عبر WASM وWebGPU.',
          'المزوّدون السحابيون: يذكر جدول README كلًّا من OpenAI وGoogle Gemini وPalabra.ai وDoubao AST 2.0 وSoniox ونقاط وصول متوافقة مع OpenAI (على سطح المكتب فقط) وحساب Kizuna AI، ويتحدث الموقع عن أكثر من عشرة مزوّدين؛ وتذكر سياسة الخصوصية وملاحظات الإصدار أيضًا Qwen LiveTranslate وGemini Transcribe. وتذكر README استنساخ الصوت لدى Palabra.ai وDoubao AST 2.0 وSoniox.',
          'أدوات الصوت: كتم الضوضاء بالذكاء الاصطناعي وكتم الصدى وتمرير مباشر لسماع صوتك أنت.',
          'الواجهة: 30 لغة للواجهة، ووضع بسيط للإعداد ووضع متقدم بعرض الموجة الصوتية.',
          'الهاتف: بحسب صفحة App Store، يعرض تطبيق iOS ترجمة نصية مباشرة، وفيه وضع للمحادثة وجهًا لوجه، ويمكنه عرض الترجمة النصية فوق تطبيقات أخرى، وتُخصم الجلسات من رصيد حسابك؛ ولم تثبّته PromptQuorum.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'ترجمة اجتماع ترسل أصوات أشخاص آخرين إلى المزوّد المختار، واستنساخ الصوت يعالج صوت شخص بعينه. أبلغ المشاركين مسبقًا، وراجع قواعد جهة عملك ومنصة الاجتماعات، واحصل على الموافقة قبل استنساخ صوت أي شخص. هذه معلومات عامة وليست استشارة قانونية.',
          },
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**بحسب المطوّر، ينتقل محتوى الاجتماعات مباشرة من جهازك إلى مزوّد الذكاء الاصطناعي الذي اخترته ولا يمرّ عبر Kizuna AI أبدًا، وإذا استخدمت نماذج على الجهاز فقط فإنه يبقى على حاسوبك؛ لم تفحص PromptQuorum حركة الشبكة ولا تستطيع تأكيد ذلك.**',
          'تذكر سياسة الخصوصية، المحدَّثة في 21 نوفمبر 2026، الاستثناءات. عند استخدام حساب Kizuna AI، تمرّ عيّنة صوت مسجَّلة لاستنساخ الصوت عبر خادم المطوّر إلى Soniox ثم تُتلف؛ ويمرّ نص التفريغ لجلسة تكتب لها Kizuna AI ملاحظات اجتماع عبر الخادم إلى OpenAI ولا يُخزَّن؛ ويمرّ تسجيل تفرّغه Kizuna AI في السجل عبر الخادم إلى Soniox ولا يُخزَّن، مع بقاء سجل للمهمة لأغراض الفوترة. وبلا حساب تستخدم مفتاحك أو نماذج على الجهاز. وبحسب السياسة يستخدم تطبيق الهاتف Soniox عبر حساب Kizuna AI ويطلب إذنك قبل إرسال الصوت أول مرة.',
          'محركات "الإنترنت" في الاستدلال المحلي، أي Edge TTS للصوت وBing Translator، لا تعمل على حاسوبك. وبحسب المطوّر تُستخدم تلقائيًا حين لا يكون هناك نموذج جاهز على الجهاز أو حين تختارها، ويُرسَل النص المراد نطقه أو ترجمته عندئذٍ إلى Microsoft. وتشمل الاتصالات الأخرى التي لا تحمل محتوى اجتماعات تنزيل النماذج وفحص التحديثات وقياس زمن الاستجابة إلى خدمة Soniox أو Qwen المستخدمة وإحصاءات الاستخدام وتقارير الأخطاء. وتذكر السياسة مناطق Soniox في الولايات المتحدة والاتحاد الأوروبي واليابان والهند، وتقول إن البيانات قد تُعالَج أيضًا في البر الرئيسي للصين إذا اخترت منطقة بكين لـ Qwen أو استخدمت Volcengine.',
          'بحسب المطوّر، تُرسَل إحصاءات الاستخدام وتقارير الأخطاء إلى PostHog في الولايات المتحدة وتُربط بعد تسجيل الدخول بمعرّف الحساب والبريد الإلكتروني والاسم؛ وتقول السياسة إنه لا يوجد حاليًا في التطبيق مفتاح لإيقافها. ويحتفظ حساب Kizuna AI بالبريد الإلكتروني وسجلات الدخول والرصيد والاستخدام وبيانات الدفع الواردة من Stripe؛ ويصرّح المطوّر بأنه لا يبيع البيانات ولا يؤجرها ولا يدرّب بها نماذج.',
          'بحسب المطوّر، الشيفرة المصدرية لتطبيق سطح المكتب والإضافة علنية على GitHub بترخيص AGPL-3.0، فيمكن فحص هذا الجزء من تدفق البيانات. لم تعثر PromptQuorum في 23 ديسمبر 2026 على شيفرة مصدرية علنية لتطبيقي الجوال أو لخادم الحسابات، ولم تفحص أي شيفرة؛ ويقول المطوّر إن خادم الحسابات ليس مفتوح المصدر.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        content: [
          '**يناسب Sokuji من يتحدثون عبر حاجز لغوي ويريدون ترجمة داخل تطبيقات الاجتماعات التي يستخدمونها أصلًا.**',
        ],
        items: [
          'المشاركون في اجتماعات ثنائية اللغة الذين يريدون أن يسمع الطرف الآخر صوتًا مترجمًا عبر ميكروفون افتراضي، في أي تطبيق وليس في المتصفح وحده.',
          'المستمعون إلى المحاضرات أو الكلمات أو مقاطع الفيديو الذين يريدون ترجمة نصية فورية لما يسمعونه.',
          'المتحدثون الذين يريدون أن يقرأ جمهورهم ترجمة نصية لحديثهم هم.',
          'المستخدمون المهتمون بالخصوصية الذين يريدون، بحسب المطوّر، تجربة التعرّف على الكلام والترجمة وتوليد الصوت على جهازهم دون مفتاح.',
          'القرّاء الذين يفضّلون تطبيقًا شيفرته علنية بترخيص AGPL-3.0.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم تتمكن PromptQuorum من التحقق منه',
        content: [
          '**لا يناسب Sokuji بعض المواقف، وتبقى عدة أقوال غير متحقَّق منها.**',
        ],
        items: [
          'غير مناسب: المواقف التي تهمّ فيها الترجمة الخاطئة. تقول صفحة المطوّر نفسها إن نموذجًا كبيرًا مستضافًا ما زال متقدمًا على النماذج على الجهاز في الدقة وزمن الاستجابة وإنك على الأرجح ستريده في محادثة مهمة؛ وتقول شروط الاستخدام إن الترجمات قد تتضمن أخطاء ولا ينبغي أن تكون الأساس الوحيد للاتصالات الحرجة أو الوثائق القانونية أو المعلومات الطبية أو الاستخدامات المتعلقة بالسلامة.',
          'غير مناسب: من يحتاج إلى إيقاف إحصاءات الاستخدام. تقول سياسة الخصوصية بتاريخ 21 نوفمبر 2026 إنه لا يوجد حاليًا في التطبيق إعداد لذلك.',
          'غير متحقَّق منه: دقة التعرّف وجودة الترجمة وزمن الاستجابة وسرعة النماذج على الجهاز على الحواسيب المحمولة المعتادة. لم تشغّل PromptQuorum التطبيق.',
          'غير متحقَّق منه: القول إن شيئًا لا يغادر الجهاز عند استخدام نماذج على الجهاز، باستثناء محركات Microsoft عبر الإنترنت وتنزيل النماذج وفحص التحديثات وإحصاءات الاستخدام؛ لم تفحص PromptQuorum حركة الشبكة.',
          'غير متحقَّق منه: هل مثبّت Windows موقَّع رقميًا وهل تطبيق macOS موثَّق؛ هذه أقوال المطوّر، وصفحة مشروع SignPath Foundation المقروءة تسرد Sokuji مشروعًا لكنها لا تقول شيئًا عن مثبّت بعينه.',
          'غير واضح: ما زال في المستودع ملف خصوصية للإضافة بتاريخ 3 يونيو 2025 يصف التحليلات بأنها اختيارية بمفتاح داخل التطبيق، بينما تقول السياسة الحالية إنه لا يوجد مفتاح؛ وتعدّ PromptQuorum السياسة الحالية هي المعتمدة.',
          'غير متحقَّق منه: تطبيقا الهاتف. تذكرهما صفحة التنزيل لدى المطوّر وApp Store، لكن قائمة المنصات في README لا تذكر سوى سطح المكتب والمتصفح، ولم تثبّت PromptQuorum تطبيقي الهاتف.',
          'غير متحقَّق منه: تفاصيل الشركة غير الاسم Kizuna AI Lab (بحسب صفحة Commerce Disclosure يُقدَّم العنوان عند الطلب؛ ولم يُعثر على رقم تسجيل) والاختبارات المستقلة: صفحة متجر Chrome الإلكتروني وصفحة النسخة المرآة على SourceForge ومنشور على Substack، قُرئت في 23 ديسمبر 2026، لا تتضمن اختبارًا عمليًا، وتعرض صفحة Chrome تقييم 4.6 نجمة من 8 تقييمات.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Sokuji مقابل البدائل',
        itemHeadings: true,
        content: [
          '**يتقاطع Sokuji مع أدوات تفرّغ الكلام نصًّا أو تضع له ترجمة نصية، لكنه مصمَّم للترجمة الفورية في الاجتماعات؛ ولم تقارنه PromptQuorum عمليًا بها.** الأدوات التالية في الدليل وتُوصف استنادًا إلى مراجعاتها الخاصة.',
          'تقدّم منصات الاجتماعات أيضًا ترجمتها الخاصة. بحسب [صفحة دعم Microsoft](https://support.microsoft.com/ar-sa/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) تندرج الترجمة النصية المباشرة في اجتماعات Teams ضمن Teams Premium وMicrosoft Copilot، وتذكر [صفحة دعم Google](https://support.google.com/meet/answer/10964115?hl=ar) إصدارات محددة من Google Workspace للترجمة النصية في Meet؛ وقد قُرئتا في 23 ديسمبر 2026. ولأن Sokuji تطبيق مستقل، لم تقارنه PromptQuorum بهذه الميزات.',
        ],
        columns: ['الأداة', 'المذكور في المصادر'],
        rows: [
          { 'الأداة': 'Sokuji', 'المذكور في المصادر': 'AGPL-3.0؛ سطح المكتب والمتصفح والهاتف؛ ترجمة فورية في الاتجاهين' },
          { 'الأداة': '[Buzz](/ar/power-local-llm/buzz-captions-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows/Linux؛ تفريغ Whisper محلي' },
          { 'الأداة': '[Sablate](/ar/power-local-llm/sablate-review)', 'المذكور في المصادر': 'مغلق المصدر؛ Windows/Mac؛ ترجمة نصية وترجمة' },
          { 'الأداة': '[Minutes](/ar/power-local-llm/minutes-review)', 'المذكور في المصادر': 'MIT؛ Mac/Windows؛ ملاحظات اجتماعات من التفريغ' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Sokuji دون اتصال؟',
            a: 'بحسب المطوّر نعم، بعد تنزيل النماذج على الجهاز: يعمل التعرّف على الكلام والترجمة وتوليد الصوت حينئذٍ بلا شبكة على حاسوبك. وبحسب صفحة الخصوصية، يحتاج محركا "الإنترنت" Edge TTS وBing Translator إلى الشبكة ويرسلان النص إلى Microsoft، ويواصل التطبيق إجراء اتصالات للتحديثات والإحصاءات. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل Sokuji مجاني؟',
            a: 'بحسب المطوّر، التطبيق مجاني ومفتوح المصدر بترخيص AGPL-3.0، والنماذج على الجهاز بلا تكلفة. ويحاسب المزوّدون السحابيون بأنفسهم عند استخدام مفتاحك. ويستخدم حساب Kizuna AI رصيدًا مدفوعًا مسبقًا بالدولار الأمريكي؛ وتذكر صفحة Commerce Disclosure والشروط، كما قُرئتا في 23 ديسمبر 2026، عمليات شحن من 5 إلى 100 دولار أمريكي بصلاحية سنة واحدة، وتقول إن طلبات استرداد الرصيد غير المستخدم يمكن تقديمها خلال 14 يومًا من الشراء وإن رسوم معالجة قد تُطبَّق، وإن الرصيد الترويجي غير قابل للاسترداد، وتذكر رصيدًا تجريبيًا صالحًا لسبعة أيام. لم تنشئ PromptQuorum حسابًا.',
          },
          {
            q: 'مع أي تطبيقات اجتماعات يعمل Sokuji؟',
            a: 'يسجّل تطبيق سطح المكتب نفسه ميكروفونًا، فيمكن لأي تطبيق تختار فيه ميكروفونًا أن يستخدمه. وبحسب صفحة التنزيل، صُنعت الإضافة لـ Zoom وGoogle Meet وMicrosoft Teams وSlack وDiscord وJitsi Meet وWhereby وGather Town وYandex Telemost.',
          },
          {
            q: 'هل يرسل Sokuji اجتماعاتي إلى Kizuna AI؟',
            a: 'بحسب المطوّر لا: ينتقل محتوى الاجتماعات مباشرة إلى المزوّد المختار. والاستثناءات المذكورة هي عيّنات الصوت للاستنساخ ونصوص التفريغ لملاحظات الاجتماعات والتسجيلات المفرَّغة في السجل عند استخدام حساب Kizuna AI؛ وتمرّ عبر خادم المطوّر ولا تُخزَّن. لم تفحص PromptQuorum حركة الشبكة.',
          },
          {
            q: 'هل يمكنني إيقاف إحصاءات الاستخدام؟',
            a: 'تقول سياسة الخصوصية بتاريخ 21 نوفمبر 2026 إنه لا يوجد حاليًا في التطبيق مفتاح لإيقافها. ويصف ملف خصوصية أقدم في المستودع خيارًا للانسحاب؛ لذا افحص الإعداد داخل التطبيق قبل الاعتماد على أي من القولين.',
          },
          {
            q: 'كم مرة يُحدَّث Sokuji؟',
            a: 'يسرد GitHub ثلاثة عشر إصدارًا بين 19 نوفمبر 2026 و23 ديسمبر 2026، من الإصدار 0.51.0 إلى 0.59.0 الذي صدر في 23 ديسمبر 2026؛ وآخر إيداع على الفرع الرئيسي في 23 ديسمبر 2026 أيضًا.',
          },
          {
            q: 'على أي أنظمة يعمل Sokuji؟',
            a: 'بحسب صفحة "Commerce Disclosure" لدى المطوّر، يحتاج تطبيق سطح المكتب إلى Windows 10 أو أحدث أو macOS 13 أو أحدث أو Linux (يُنصح بـ Ubuntu 20.04 أو أحدث). وتحتاج إضافة Chrome وEdge إلى Chromium 116 أو أحدث، وبحسب صفحة App Store يحتاج تطبيق iOS إلى iOS 16.4 أو أحدث. لم تجد PromptQuorum حدًّا أدنى للذاكرة أو وحدة معالجة الرسومات ولم تقِس استهلاك الذاكرة ولا السرعة.',
          },
          {
            q: 'هل أحتاج إلى حساب أو مفتاح API لاستخدام Sokuji؟',
            a: 'بحسب المطوّر لا يلزم حساب عند الاستخدام بمفتاح API الخاص بك أو بنماذج على الجهاز، ولا يلزم أيٌّ منهما لمجرد التثبيت. وللترجمة تحتاج إلى مصدر من ثلاثة: نماذج على الجهاز أو مفتاح API الخاص بك لدى مزوّد سحابي أو حساب Kizuna AI مدفوع مسبقًا.',
          },
          {
            q: 'ما مزوّدو الترجمة الذين يدعمهم Sokuji؟',
            a: 'تذكر README ووثائق المطوّر OpenAI وGoogle Gemini وPalabra.ai وDoubao AST 2.0 وSoniox وQwen LiveTranslate ونقاط وصول متوافقة مع OpenAI (على سطح المكتب فقط) وحساب Kizuna AI والاستدلال المحلي على الجهاز. ويُذكر استنساخ الصوت لدى Palabra.ai وDoubao AST 2.0 وSoniox. وبحسب المطوّر ينتقل محتوى الاجتماعات عندئذٍ إلى المزوّد الذي اخترته.',
          },
          {
            q: 'ماذا يفعل الوضع ثنائي الاتجاه؟',
            a: 'بحسب المطوّر، تحدّد لغتين فيكتشف Sokuji أيتهما يجري التحدث بها ويترجم في الاتجاهين، صوتًا مترجمًا أو ترجمة نصية مباشرة. وتربط README هذا الوضع بـ Soniox وتذكر أكثر من 60 لغة. لم تختبر PromptQuorum اكتشاف اللغة ولا جودة الترجمة.',
          },
          {
            q: 'هل يحتاج Sokuji إلى برنامج صوت إضافي؟',
            a: 'بحسب صفحة التنزيل، يحتاج الميكروفون الافتراضي على Windows إلى VB-CABLE ويُثبَّت منفصلًا؛ وعلى macOS يأتي مشغّل الصوت مع المثبّت؛ وعلى Linux ينشئ التطبيق الميكروفون الافتراضي عبر PulseAudio أو PipeWire ويحتاج إلى pulseaudio-utils. وتعمل الإضافة على مواقع الاجتماعات المدعومة فقط؛ أما التطبيقات الأخرى فتحتاج إلى تطبيق سطح المكتب.',
          },
          {
            q: 'كيف تقارن النماذج على الجهاز بالنماذج السحابية؟',
            a: 'لم تقِس PromptQuorum ذلك. تقول صفحة الذكاء الاصطناعي المحلي لدى المطوّر نفسها إن نموذجًا كبيرًا مستضافًا ما زال متقدمًا على النماذج على الجهاز في الدقة وزمن الاستجابة وإنك على الأرجح ستريده في محادثة مهمة. وتُنزَّل النماذج على الجهاز مرة واحدة ولا تحتاج بحسب README إلى وحدة معالجة رسومات باهظة.',
          },
          {
            q: 'أين مستودع Sokuji على GitHub ومن أين أنزّله؟',
            a: 'بحسب المستودع، الشيفرة بترخيص AGPL-3.0 على github.com/kizuna-ai-lab/sokuji. وتسرد صفحة التنزيل لدى المطوّر وصفحة إصدارات GitHub مثبّتات سطح المكتب، وتوجد الإضافة في متجر Chrome الإلكتروني وEdge Add-ons، وتذكر صفحة التنزيل أيضًا تطبيقات الهاتف. لم تشغّل PromptQuorum أيًّا منها.',
          },
          {
            q: 'هل يوجد تطبيق Sokuji للهاتف؟',
            a: 'بحسب صفحة التنزيل وملف الإصدار لدى المطوّر نعم: تطبيق iOS على App Store وتطبيق Android بصيغة APK أو اختبار مغلق على Google Play، وكلاهما بالإصدار 1.7.1 في 23 ديسمبر 2026. وقائمة المنصات في README لا تذكر سوى سطح المكتب والمتصفح، ولم تثبّت PromptQuorum تطبيقي الهاتف.',
          },
          {
            q: 'ماذا يعني اسم Sokuji؟',
            a: 'تكتب README الاسم هكذا: 即時، وتصف Sokuji بأنه الأداة الرئيسية لدى المطوّر للتواصل الفوري عبر اللغات. وتشرح اسم المطوّر Kizuna بأنه "الرابطة" بالياباني. ولم تجد PromptQuorum تعريفًا آخر في الصفحات المقروءة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يستحق Sokuji نظرة إن كنت تعقد اجتماعات ثنائية اللغة وتريد ترجمة فورية في الاتجاهين عبر تطبيق سطح المكتب أو إضافة المتصفح، مع الاختيار بين مزوّدين سحابيين ونماذج على الجهاز بحسب المطوّر.**',
          'على الورق يغطي الكثير: ميكروفون افتراضي لأي تطبيق، وترجمة نصية مباشرة، واكتشاف اللغة المنطوقة في الاتجاهين بحسب المطوّر، وعدة مزوّدين سحابيين، ونماذج محلية، وسجل بملاحظات على سطح المكتب، وشيفرة مفتوحة. والتطوير نشط، بثلاثة عشر إصدارًا بين 19 نوفمبر 2026 و23 ديسمبر 2026.',
          'المقايضات حقيقية: يقول المطوّر نفسه إن الجودة على الجهاز أدنى من النماذج الكبيرة المستضافة، وتقول السياسة الحالية إن إحصاءات الاستخدام لا يمكن إيقافها في التطبيق، ولم تختبر PromptQuorum شيئًا. جرّبه في محادثة لا يترتب عليها الكثير، وافحص التعرّف والترجمة في اللغتين قبل الاعتماد عليه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Sokuji](https://sokuji.kizuna.ai/ar) — الميزات وسيناريوهات الاستخدام، قُرئ في 23 ديسمبر 2026.',
          '[صفحة التنزيل](https://sokuji.kizuna.ai/ar/download) — المنصات ومتطلبات التثبيت وأقوال التوقيع، قُرئت في 23 ديسمبر 2026.',
          '[ملف إصدارات تطبيقي الهاتف](https://sokuji.kizuna.ai/mobile/version.json) — إصدارات تطبيقي الهاتف وطرق تثبيتهما، قُرئ في 23 ديسمبر 2026.',
          '[صفحة الذكاء الاصطناعي المحلي](https://sokuji.kizuna.ai/ar/local-ai) — النماذج على الجهاز ومقارنة المطوّر مع النماذج السحابية، قُرئت في 23 ديسمبر 2026.',
          '[ملخص الخصوصية](https://sokuji.kizuna.ai/ar/privacy) — وجهة محتوى الاجتماعات، قُرئ في 23 ديسمبر 2026.',
          '[سياسة الخصوصية](https://sokuji.kizuna.ai/ar/docs/privacy) — البيانات المجمَّعة ومدد الاحتفاظ، محدَّثة في 21 نوفمبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[شروط الاستخدام](https://sokuji.kizuna.ai/ar/docs/terms) — الجهة المقدِّمة والأرصدة والقانون المنطبق والاختصاص القضائي، محدَّثة في 21 نوفمبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[Commerce Disclosure](https://sokuji.kizuna.ai/ar/docs/commerce) — الجهة المشغِّلة وشروط الرصيد ومتطلبات النظام، يصفها المطوّر بأنها إفصاح بموجب القانون الياباني ومؤرَّخة في 6 أكتوبر 2026، قُرئت في 23 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/kizuna-ai-lab/sokuji) — الترخيص وتاريخ الإنشاء وآخر إيداع، قُرئ في 23 ديسمبر 2026.',
          '[README](https://github.com/kizuna-ai-lab/sokuji#readme) — الميزات والمزوّدون وأعداد النماذج والتثبيت وملاحظات الخصوصية، قُرئ في 23 ديسمبر 2026.',
          '[إصدارات GitHub](https://github.com/kizuna-ai-lab/sokuji/releases) — تواريخ الإصدارات وحزم v0.59.0 وملاحظات إصدار v0.51.0 وv0.59.0، قُرئت في 23 ديسمبر 2026.',
          '[ملف الخصوصية الأقدم](https://github.com/kizuna-ai-lab/sokuji/blob/main/docs/privacy-policy.html) — سياسة خصوصية الإضافة بتاريخ 3 يونيو 2025، قُرئ في 23 ديسمبر 2026.',
          '[صفحة مشروع SignPath Foundation](https://signpath.org/projects/sokuji) — تسرد Sokuji مشروعًا للتوقيع الرقمي للشيفرة، قُرئت في 23 ديسمبر 2026.',
          '[صفحة متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/sokuji-ai-meeting-transla/ppmihnhelgfpjomhjhpecobloelicnak?hl=ar) — إصدار الإضافة وتاريخ التحديث والتقييم، قُرئت في 23 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/sa/app/id6829729599) — وصف تطبيق iOS ومتطلباته وسجل إصداراته، قُرئت في 23 ديسمبر 2026.',
          '[دعم Microsoft: الترجمة النصية المباشرة في Teams](https://support.microsoft.com/ar-sa/office/use-live-captions-in-a-microsoft-teams-meeting-4be2d304-f675-4b57-8347-cbd000a21260) — التراخيص اللازمة للترجمة النصية المترجمة، قُرئت في 23 ديسمبر 2026.',
          '[دعم Google: الترجمة النصية في Meet](https://support.google.com/meet/answer/10964115?hl=ar) — إصدارات Workspace للترجمة النصية، قُرئت في 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أدوات الصوت والكلام المحلية مقارنةً](/ar/power-local-llm/local-llm-voice-audio-compared) — تحويل النص إلى كلام والتعرّف على الكلام ووكلاء الصوت جنبًا إلى جنب.',
          '[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review) — تفريغ Whisper محلي على سطح المكتب.',
          '[مراجعة Sablate](/ar/power-local-llm/sablate-review) — ترجمات مصاحبة وترجمة للفيديو على Windows وMac.',
          '[مراجعة Minutes](/ar/power-local-llm/minutes-review) — ملاحظات اجتماعات من التفريغ، مجاني ومفتوح المصدر.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
}
