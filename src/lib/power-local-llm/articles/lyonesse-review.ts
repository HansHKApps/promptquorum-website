// Lyonesse Review: Offline AI Transcription and Meeting Notes for iPhone and Mac
// Slug: lyonesse-review
// Companion to: whisper-notes-review, macwhisper-review, meetily-review, local-llm-voice-audio-compared
// Sources: the App Store listing (apps.apple.com/us/app/id6754086711, iTunes lookup API, per-storefront in-app prices), lyonesse.app, lyonesse.app/privacy.html
// (last updated 2026-11-10), lyonesse.app/terms.html (last updated 2026-10-26) and the maker's measurement posts, all checked 2026-12-20 — no hands-on testing.
// In-app prices are per-storefront App Store prices (US $7.99 / $29.99 / $59.99, DE/ES/FR 8,99 / 34,99 / 69,99 EUR, JP JPY 1,300 / 5,000 / 10,000,
// KR KRW 12,000 / 49,000 / 99,000, BR R$ 49,90 / 199,90 / 399,90), never converted.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-en.webp',
    title: 'Lyonesse Review: Offline AI Transcription and Meeting Notes for iPhone and Mac',
    seoTitle: 'Lyonesse Review: Offline AI Transcription for iPhone, Mac',
    intro:
      'Lyonesse is an iPhone, iPad and Mac app that transcribes recordings, summarises meetings and answers questions about your notes and documents, and says all of it runs on the device with no account. It is free to download with one recording included, then sold as a subscription or a one-time lifetime purchase. This review is based on the App Store listing and the maker\'s [website](https://lyonesse.app), privacy policy, terms and three measurement posts, checked on 20 December 2026; PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'Lyonesse review: iPhone, iPad and Mac app for offline AI transcription, meeting notes and document chat. Free first recording, lifetime option; untested.',
    twitterDescription:
      'Lyonesse review: offline transcription, meeting notes and document chat for iPhone, iPad and Mac. Pricing, privacy, requirements and what the sources leave unconfirmed.',
    audience:
      'iPhone and Mac users who want private transcription and meeting notes and need to know what the sources confirm, what the maker only claims and what it costs.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Lyonesse review',
    targetKeywords: [
      'lyonesse review',
      'lyonesse ai transcript and chat',
      'offline transcription app iphone',
      'private meeting notes app mac',
      'on-device ai transcription',
      'offline ai meeting notes',
      'chat with pdf offline iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse (version 2.0.26, updated 19 December 2026) is an offline AI transcription and meeting-notes app for iPhone, iPad, Mac and Apple Watch.** The maker says recordings and documents are processed on the device, and no account is needed.',
    quickAnswerTop: {
      en: {
        question: 'Does Lyonesse really work offline on iPhone and Mac?',
        answer:
          'Per the maker, yes: once the speech and AI models have downloaded, recording, transcription, summaries and questions work in airplane mode. One exception is an optional setting, off by default, that lets Apple’s servers transcribe a language with no on-device model.',
        bullets: [
          'Records on an Apple Watch on its own, with the iPhone out of range; the audio file transfers to the iPhone later, and the iPhone does the transcription and summaries.',
          'Live transcription with speaker labels in 15 languages; European languages use NVIDIA Parakeet by default, others use Apple’s speech engine (maker).',
          'Summaries, key points and an Action Center that lists tasks, owners and due dates.',
          'Ask Lyonesse answers questions across notes, transcripts, PDFs and images, with citations.',
          'On the Mac it records microphone and system audio, so no meeting bot joins the call.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Lyonesse?', anchor: 'what-is-lyonesse' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Lyonesse at a Glance', anchor: 'at-a-glance' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'The Maker\'s Own Measurements', anchor: 'maker-measurements' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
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
            text: 'Lyonesse is a closed-source Apple-platform app that records or imports audio and documents, transcribes and summarises them, and answers questions about them without an account.',
          },
          {
            type: 'plain-terms',
            text: 'You record a lecture or meeting, or import a file, and get a transcript with speakers, a summary and a task list; you can then ask the app questions about everything you saved.',
          },
        ],
        items: [
          'Apple Watch: records on its own, so the iPhone does not need to be nearby; when the watch is back in range the audio transfers to the iPhone, which transcribes and summarises it (maker).',
          'Maintenance: version 2.0.26 was released on 19 December 2026 after frequent updates, so no stale-project warning applies.',
          'Cost: free with one recording; after that a monthly or yearly subscription or a one-time lifetime purchase.',
          'Requirements: iOS, iPadOS or macOS 26.0 or later; the on-device AI works best on recent Apple hardware.',
          'Maker: an independent developer, with no published source code; the App Store seller also sells [Castmates](/power-local-llm/castmates-review).',
          'Evidence: the accuracy and privacy figures are the maker\'s own measurements, not independent tests.',
          'Maker review: Josip Markovic, the developer, reviewed this page on 26 October 2026 and supplied corrections and a note (see From the Maker).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, recorded with or benchmarked the app, so transcription and summary quality are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'What Is Lyonesse?',
        content: [
          '**Lyonesse is an Apple-platform app that records or imports audio, transcribes it, summarises it and lets you ask questions about your notes, PDFs, Office files and photos, all described as running on the device.** The US App Store lists it as "Transcribe Offline: Lyonesse" in Productivity, from the seller Josip Markovic (copyright "Markovic Software, obrt za usluge"); the website, privacy policy and terms name no person or company. The listing first appeared on 31 October 2025, and version 2.0.1 on 3 September 2026 renamed the app from Inscribe to Lyonesse.',
          'The App Store title differs by storefront, for example "KI Transkription: Lyonesse" in Germany and "オフライン文字起こし: Lyonesse" in Japan; both are the same app.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**Lyonesse is an App Store download for iPhone, iPad and Mac; no Android or Windows version of the app is listed.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'iPhone and iPad', 'How to get it': '[Lyonesse on the App Store](https://apps.apple.com/us/app/lyonesse-ai-transcript-chat/id6754086711), free with in-app purchases' },
          { 'Option': 'Mac', 'How to get it': 'Same App Store entry, macOS 26.0 or later per the listing' },
          { 'Option': 'Apple Watch', 'How to get it': 'Recorder app, watchOS 11.0 or later; records on its own without the iPhone nearby and transfers the audio to the iPhone when back in range; added in version 2.0.5' },
          { 'Option': 'Paid options', 'How to get it': 'Monthly $7.99, yearly $29.99 or lifetime $59.99 (US store)' },
          { 'Option': 'Website', 'How to get it': '[lyonesse.app](https://lyonesse.app)' },
          { 'Option': 'Privacy policy', 'How to get it': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'Option': 'Terms', 'How to get it': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'Option': 'Source code', 'How to get it': 'Not published' },
        ],
        note: 'Version reviewed: 2.0.26, released on 19 December 2026 per the App Store; the app is 78.2 MB before model downloads. The free download includes one recording with every feature. Prices are US-store figures, unchanged when checked on 20 December 2026, and vary by country. PromptQuorum did not install the Mac or Watch versions.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse at a Glance',
        columns: ['Attribute', 'Lyonesse'],
        rows: [
          { 'Attribute': 'Platform', 'Lyonesse': 'iPhone, iPad, Mac; Apple Watch records on its own' },
          { 'Attribute': 'Apple Watch', 'Lyonesse': 'Standalone recorder; the iPhone transcribes and summarises the transferred audio' },
          { 'Attribute': 'Price', 'Lyonesse': 'Free first recording; subscription or lifetime' },
          { 'Attribute': 'License', 'Lyonesse': 'Proprietary, closed source' },
          { 'Attribute': 'Runs', 'Lyonesse': 'On the device; models download once' },
          { 'Attribute': 'Languages', 'Lyonesse': '15 for transcription; the app itself is translated into 14' },
          { 'Attribute': 'Real-time transcription', 'Lyonesse': 'Yes; live transcription and captions' },
          { 'Attribute': 'Speaker labels', 'Lyonesse': 'Yes' },
          { 'Attribute': 'Usable on CPU only', 'Lyonesse': 'Not stated; Apple hardware only' },
          { 'Attribute': 'Local API server', 'Lyonesse': 'Not stated' },
        ],
        note: 'Attributes follow the speech-to-text comparison used in the Local LLM Software Directory. A missing statement on the site means unknown, not unsupported.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The App Store lists iOS, iPadOS and macOS 26.0 as the minimum, and the maker says the on-device AI works best on recent Apple hardware.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          { 'Item': 'Operating system', 'What the sources say': 'iOS, iPadOS, macOS and visionOS 26.0 or later; watchOS 11.0 for the Watch recorder (App Store)' },
          { 'Item': 'Best hardware', 'What the sources say': 'iPhone 15 Pro or later, iPad with an M-series chip, Mac with Apple silicon (maker\'s site)' },
          { 'Item': 'AI engines', 'What the sources say': 'Transcription: since version 2.0.18, NVIDIA Parakeet Ultra is the default for the 25 European languages it covers; other languages, including Japanese, Korean and Chinese, use Apple’s speech recognition, which is also the fallback. Speaker labels: FluidAudio’s open diarization models. Summaries and chat: Apple Intelligence where the device has it, otherwise an open Qwen3 model (0.6B, 1.7B or 4B, 4-bit, from the mlx-community repositories on Hugging Face) running on MLX. Image understanding: Qwen2-VL 2B the same way (maker)' },
          { 'Item': 'Apple Intelligence', 'What the sources say': 'Not required: without it, summaries and chat use the downloadable local model (maker; the terms, last updated on 26 October 2026, say the same)' },
          { 'Item': 'Model download', 'What the sources say': 'Needed once, downloaded in the background; the maker puts the speech model at about 470 MB and the speaker-label models at about 18 MB. Until it is ready, Apple’s recognition is used' },
          { 'Item': 'Memory', 'What the sources say': 'No RAM figure is stated anywhere' },
        ],
        note: 'The App Store entry decides whether the app installs; the maker\'s site lists no operating-system version.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the maker\'s own description; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Install and download the models',
            whyItMatters: 'Install Lyonesse from the App Store and let it download its speech and AI models once.',
          },
          {
            title: 'Record or import',
            whyItMatters: 'Record on the iPhone, Mac or Apple Watch, or import audio, video, PDFs, Word, Excel and PowerPoint files and photos.',
          },
          {
            title: 'Review the notes',
            whyItMatters: 'Read the transcript with speaker labels, the summary, the key points and the tasks in the Action Center.',
          },
          {
            title: 'Ask and export',
            whyItMatters: 'Ask questions with Ask Lyonesse, then export notes or send action items to Apple Reminders.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the App Store description, its version history or the maker\'s website; none has been independently tested.**',
        ],
        items: [
          '**Recording on the Apple Watch.** The Watch app records on its own, so the iPhone does not need to be nearby while you record. When the watch is back in range, the audio file transfers to the iPhone, which does the transcription and summaries (maker; version 2.0.5; PromptQuorum did not test the Watch app).',
          '**Transcription.** Live transcription with speaker labels in 15 languages; the version 2.0.4 notes list translated live captions, custom vocabulary and a clean verbatim view. The maker says live captions take about 7 seconds to start.',
          '**Summaries and tasks.** AI summaries, key points and decisions, plus an Action Center that extracts tasks, owners and due dates.',
          '**Ask Lyonesse and document chat.** Questions across notes, transcripts, PDFs, Word, Excel, PowerPoint and images, with citations and on-device OCR; Folders (formerly Projects) group recordings and documents.',
          '**Meeting assistant.** Calendar linking, live captions, name-mention alerts, AI-drafted minutes and action items sent to Apple Reminders; on the Mac it records the microphone and system audio, so no bot joins the call.',
          '**Apple ecosystem.** Widgets, Siri and Shortcuts support (version 2.0.1) and iCloud sync, which is on by default and can be switched off.',
          '**Planning and recovery.** Versions 2.0.15 to 2.0.17 added a Today screen, Quick Add with reminders, an email recap draft, per-folder auto-clearing, an off-the-record mode, a consent log and recovery of recordings if the app closes before you save (release notes).',
        ],
        note: 'Subfolders, a default summary format per folder and one-off instructions for a note, which the maker announced below, arrived in version 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'The Maker\'s Own Measurements',
        content: [
          '**The maker publishes measurement posts; the three used here are all his own, and PromptQuorum reproduced none of them.**',
          'In the speech benchmark, published on 15 July 2026, the maker compared eight engines on the English LibriSpeech corpus on one Apple M2 Pro. It reports word error rates on clean and noisier speech of 2.12% and 4.56% for Apple SpeechAnalyzer and 2.51% and 4.28% for Parakeet TDT v3. It also reports that version 1.8.9 dropped Whisper. The post states that it covers English only, read audiobook speech rather than meetings, and one machine.',
          'A later [real-meetings post](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) dated 20 November 2026 compared the two engines on six English meeting recordings (3.5 hours) on one M2 Pro: a word error rate of 17.1% for Parakeet Ultra against 20.9% for Apple’s engine. The result covers English only.',
          'In the upload measurement, the maker played a 10-minute meeting clip on one Mac and logged network bytes per process. It reports that Lyonesse 2.0.4 sent 0.02 MB while recording, against 115.7 MB for Notion AI Meeting Notes 7.39.0. The post calls itself a vendor self-test of one network on one day, with two of five planned apps, bytes only and no security audit, and notes that Lyonesse also downloaded about 18 MB of speaker-detection models once and synced about 0.4 MB of note text through iCloud.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The privacy policy, last updated on 10 November 2026, says processing happens on the device and audio leaves it only if you switch on "Allow Apple servers" for a language with no on-device model.** That setting is off by default; Apple’s speech service then processes the audio under Apple’s policy. No account is needed.',
          'Some data does move. The policy says usage events (app opens, feature use, that a recording finished and how long it was, errors, device type, system, language and app version) and crash reports go to Mixpanel on EU servers under a random identifier, never with content; Mixpanel uses the IP address to estimate country and city. RevenueCat checks purchases, and models download from Hugging Face. The App Store privacy label lists Device ID, Product Interaction and Crash Data as collected and not linked to you. Transcripts and summaries sync through iCloud by default (audio does not), which you can switch off; the maker says he cannot see that data. The policy states there is no advertising or cross-app tracking.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the developer\'s declarations, not audit results, and the source code is not published. PromptQuorum has not inspected the app\'s network traffic. The policy and terms name no legal entity or postal address; the App Store copyright line reads "Markovic Software, obrt za usluge" and the terms apply Croatian law.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Josip Markovic, the developer of Lyonesse, reviewed the draft of this review and sent corrections and the note below. It is presented as the developer\'s own words, not as PromptQuorum\'s independent editorial assessment. His corrections on languages, models, the Apple Watch recorder, the sync default, analytics and the hardware requirement are applied in this review:',
          '"I built Lyonesse because I wanted meeting notes without a bot joining the call and without my audio going to someone\'s server. Everything runs on the device: Apple\'s speech model or Parakeet for transcription, Apple Intelligence or a small open model for summaries. When I measured it, a 10-minute meeting sent 0.02 MB from Lyonesse against 115.7 MB from Notion\'s meeting notes. Next up are the things users asked for: subfolders, a default note format per folder and one-off AI instructions on a note."',
        ],
        note: '— Josip Markovic, developer',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Students and interviewers** who record lectures or conversations and want a transcript, summary and searchable library without an account.',
          '**Mac users in many calls** who want notes without a bot joining the meeting.',
          '**Buyers who dislike subscriptions** and want a lifetime-purchase option after trying the free recording.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy in practice.** PromptQuorum did not record or transcribe anything, so transcript quality, speaker-label accuracy, summary quality and coverage of all 15 languages are not assessed.',
          '**Recording reliability.** Release notes describe fixes for recordings lost or split when the app closed. PromptQuorum did not test long or interrupted recordings.',
          '**"Nothing leaves your device."** Usage and crash data do leave it, and the optional Apple-servers setting sends audio; the terms still say recordings never leave the device. PromptQuorum has not inspected network traffic.',
          '**Hardware fit.** The terms say the on-device models work best on an iPhone 15 Pro or later, an M-series iPad or an Apple silicon Mac; speed on older devices was not checked.',
          '**Track record.** The App Store showed 7 US ratings averaging 3.6 on 20 December 2026, and the app carried the name Inscribe until 3 September 2026.',
          '**Regulated use.** Suitability for medical, legal or other regulated recording was not assessed.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[Whisper Notes](/power-local-llm/whisper-notes-review)', 'Platforms': 'iPhone, iPad, Mac', 'Price / license': 'One-time / closed source', 'Key difference': 'Offline transcription with speaker labels, live text in 25 European languages; one-time purchase instead of a subscription' },
          { 'App': '[MacWhisper](/power-local-llm/macwhisper-review)', 'Platforms': 'macOS; iPhone, iPad (App Store edition)', 'Price / license': 'Freemium / proprietary', 'Key difference': 'Local Whisper and Parakeet transcription, mainly for the Mac; the App Store edition, Whisper Transcription, also runs on iPhone and iPad' },
          { 'App': '[Meetily](/power-local-llm/meetily-review)', 'Platforms': 'macOS, Windows', 'Price / license': 'Freemium / MIT', 'Key difference': 'Open-source meeting notes with local transcription and Ollama summaries; runs on Windows too' },
        ],
        note: 'Confirm each app\'s current price, license and platforms on its own listing before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I record with only the Apple Watch?',
            a: 'Yes, per the maker: the Watch app records on its own, and the iPhone does not need to be nearby while you record. When the watch is back in range, the audio file transfers to the iPhone, where the transcription and summaries happen. PromptQuorum did not test the Watch app.',
          },
          {
            q: 'What does Lyonesse cost outside the United States?',
            a: 'In the App Store storefronts checked on 20 December 2026, Monthly / Annual / lifetime Unlimited were €8.99 / €34.99 / €69.99 in Germany, Spain and France, ¥1,300 / ¥5,000 / ¥10,000 in Japan, ₩12,000 / ₩49,000 / ₩99,000 in South Korea, R$49.90 / R$199.90 / R$399.90 in Brazil, ¥58 / ¥198 / ¥398 in China and SAR 34.99 / 129.99 / 249.99 in Saudi Arabia.',
          },
          {
            q: 'Does it transcribe Japanese, Korean or Chinese?',
            a: 'Yes, per the maker, but with Apple’s speech recognition rather than the newer Parakeet model, so his English accuracy figures do not apply to them.',
          },
          {
            q: 'Do I need permission to record a meeting?',
            a: 'The terms make you solely responsible for complying with the recording laws that apply to you, which in some places require consent from everyone on the call; the maker accepts no liability for violations.',
          },
          {
            q: 'How do renewals and refunds work?',
            a: 'Per the terms, subscriptions renew automatically unless cancelled at least 24 hours before the period ends in your Apple ID settings, the lifetime purchase has no recurring fees, and purchases are final except where the law requires a refund.',
          },
          {
            q: 'Is there a Windows or Android version?',
            a: 'None is listed. The maker also offers a separate free [web transcriber](https://transcribeoffline.app) that runs Whisper in the browser; it is not the Lyonesse app.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Lyonesse is a broad, actively updated way to get transcripts, meeting notes and document chat on an iPhone or Mac, and its Apple Watch app can record on its own, with the iPhone doing the transcription later. A free recording lets you try it, and a lifetime-purchase option sits next to the subscriptions. Against that, it is closed-source, comes from one independent developer, needs a 26-series operating system, and rests its privacy and accuracy claims on the maker\'s own measurements. It suits people with recent Apple hardware who want account-free notes and can test the free recording first; anyone recording sensitive or regulated material should read the privacy policy and check the sync and Apple-servers settings before relying on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Lyonesse on the App Store](https://apps.apple.com/us/app/lyonesse-ai-transcript-chat/id6754086711) — description, version history, requirements, privacy labels and in-app purchase prices per storefront, checked 20 December 2026.',
          '[Lyonesse website](https://lyonesse.app) — feature list, pricing text and comparison table, checked 20 December 2026.',
          '[Lyonesse privacy policy](https://lyonesse.app/privacy.html) — data collection and sync, last updated 10 November 2026.',
          '[Lyonesse terms](https://lyonesse.app/terms.html) — subscriptions, refunds and recording consent, last updated 26 October 2026.',
          '[Speech benchmark post](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [real-meetings post](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) and [upload measurement post](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — the maker’s own measurements.',
          'Email from the developer to PromptQuorum, 26 October 2026 — corrections on languages, models, the Watch recorder, sync, analytics and requirements, plus the maker note; not independently verified.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline speech-to-text for iPhone, iPad and Mac.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper and Parakeet transcription on the Mac.',
          '[Meetily Review](/power-local-llm/meetily-review) — open-source meeting notes with local models.',
          '[Castmates Review](/power-local-llm/castmates-review) — an offline iPhone character-chat app from the same App Store seller.',
          '[Pajdo Review](/power-local-llm/pajdo-review) — an Apple Health companion from the same developer, with questions answered on the iPhone.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison this review belongs to.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lyonesse Review: Offline AI Transcription and Meeting Notes for iPhone and Mac',
      description:
        'Lyonesse review: an iPhone, iPad and Mac app for offline AI transcription, meeting notes and document chat. Pricing, requirements, privacy and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/lyonesse-review',
      inLanguage: 'en',
      datePublished: '2026-10-26',
      dateModified: '2026-12-20',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'iPhone and Mac users evaluating an offline AI transcription and meeting-notes app' },
      about: [
        { '@type': 'Thing', name: 'Lyonesse' },
        { '@type': 'Thing', name: 'Speech-to-text' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Meeting notes' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/lyonesse-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Lyonesse Review', item: 'https://www.promptquorum.com/power-local-llm/lyonesse-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-de.webp',
    title: 'Lyonesse-Rezension: Offline-KI-Transkription und Meeting-Notizen für iPhone und Mac',
    seoTitle: 'Lyonesse-Rezension: Offline-Transkription für iPhone, Mac',
    intro:
      'Lyonesse ist eine App für iPhone, iPad und Mac, die Aufnahmen transkribiert, Meetings zusammenfasst und Fragen zu Ihren Notizen und Dokumenten beantwortet; laut Hersteller läuft alles auf dem Gerät und ohne Konto. Der Download ist kostenlos und enthält eine Aufnahme, danach gibt es ein Abo oder einen einmaligen Lifetime-Kauf. Diese Rezension stützt sich auf den App-Store-Eintrag sowie auf [Website](https://lyonesse.app/de/), Datenschutzerklärung, Nutzungsbedingungen und drei Messberichte des Herstellers, geprüft am 20. Dezember 2026; PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'Lyonesse-Rezension: iPhone-, iPad- und Mac-App für Offline-KI-Transkription, Meeting-Notizen und Dokument-Chat. Erste Aufnahme gratis; ungetestet.',
    twitterDescription:
      'Lyonesse-Rezension: Offline-Transkription, Meeting-Notizen und Dokument-Chat für iPhone, iPad und Mac. Preise, Datenschutz, Anforderungen und was die Quellen offenlassen.',
    audience:
      'iPhone- und Mac-Nutzer, die private Transkription und Meeting-Notizen suchen und wissen müssen, was die Quellen bestätigen, was der Hersteller nur behauptet und was die App kostet.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Lyonesse Rezension',
    targetKeywords: [
      'lyonesse rezension',
      'lyonesse ki transkript und chat',
      'offline transkription app iphone',
      'private meeting notizen app mac',
      'ki transkription auf dem gerät',
      'offline ki meeting notizen',
      'mit pdf chatten offline iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse (Version 2.0.26, aktualisiert am 19. Dezember 2026) ist eine Offline-KI-App für Transkription und Meeting-Notizen auf iPhone, iPad, Mac und Apple Watch.** Laut Hersteller werden Aufnahmen und Dokumente auf dem Gerät verarbeitet, ein Konto ist nicht nötig.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Lyonesse auf iPhone und Mac wirklich offline?',
        answer:
          'Laut Hersteller ja: Sobald die Sprach- und KI-Modelle geladen sind, funktionieren Aufnahme, Transkription, Zusammenfassungen und Fragen im Flugmodus. Ausnahme ist eine standardmäßig ausgeschaltete Einstellung, mit der Apples Server Sprachen ohne Modell auf dem Gerät transkribieren.',
        bullets: [
          'Nimmt auf einer Apple Watch eigenständig auf, auch wenn das iPhone außer Reichweite ist; die Audiodatei wird später auf das iPhone übertragen, und das iPhone übernimmt die Transkription und die Zusammenfassungen.',
          'Live-Transkription mit Sprecherkennzeichnung in 15 Sprachen; für europäische Sprachen ist NVIDIA Parakeet voreingestellt, andere nutzen Apples Spracherkennung (Hersteller).',
          'Zusammenfassungen, Kernpunkte und ein Action Center, das Aufgaben, Verantwortliche und Fristen auflistet.',
          'Ask Lyonesse beantwortet Fragen zu Notizen, Transkripten, PDFs und Bildern, mit Quellenangaben.',
          'Auf dem Mac nimmt die App Mikrofon und Systemton auf, sodass kein Meeting-Bot dem Gespräch beitritt.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Lyonesse?', anchor: 'what-is-lyonesse' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Lyonesse im Überblick', anchor: 'at-a-glance' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Die eigenen Messungen des Herstellers', anchor: 'maker-measurements' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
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
            text: 'Lyonesse ist eine quellgeschlossene App für Apple-Plattformen, die Audio und Dokumente aufnimmt oder importiert, transkribiert, zusammenfasst und Fragen dazu ohne Konto beantwortet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nehmen eine Vorlesung oder ein Meeting auf oder importieren eine Datei und erhalten ein Transkript mit Sprechern, eine Zusammenfassung und eine Aufgabenliste; anschließend können Sie der App Fragen zu allem Gespeicherten stellen.',
          },
        ],
        items: [
          'Apple Watch: nimmt eigenständig auf, das iPhone muss also nicht in der Nähe sein; sobald die Watch wieder in Reichweite ist, wird das Audio auf das iPhone übertragen, das es transkribiert und zusammenfasst (Hersteller).',
          'Pflege: Version 2.0.26 erschien am 19. Dezember 2026 nach häufigen Updates; ein Warnhinweis für veraltete Projekte entfällt daher.',
          'Kosten: kostenlos mit einer Aufnahme; danach ein Monats- oder Jahresabo oder ein einmaliger Lifetime-Kauf.',
          'Anforderungen: iOS, iPadOS oder macOS 26.0 oder neuer; die KI auf dem Gerät arbeitet am besten auf aktueller Apple-Hardware.',
          'Hersteller: ein unabhängiger Entwickler, ohne veröffentlichten Quellcode; der App-Store-Anbieter verkauft auch [Castmates](/de/power-local-llm/castmates-review).',
          'Belege: Die Angaben zu Genauigkeit und Datenschutz sind eigene Messungen des Herstellers, keine unabhängigen Tests.',
          'Prüfung durch den Hersteller: Josip Markovic, der Entwickler, hat diese Seite am 26. Oktober 2026 durchgesehen und Korrekturen sowie eine Anmerkung geliefert (siehe Vom Entwickler).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat die App weder installiert noch damit aufgenommen oder gemessen; die Qualität von Transkription und Zusammenfassung wird daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'Was ist Lyonesse?',
        content: [
          '**Lyonesse ist eine App für Apple-Plattformen, die Audio aufnimmt oder importiert, transkribiert, zusammenfasst und Fragen zu Ihren Notizen, PDFs, Office-Dateien und Fotos beantwortet; all das soll laut Beschreibung auf dem Gerät laufen.** Der deutsche App Store führt die App als „KI Transkription: Lyonesse“ in der Kategorie Produktivität, Anbieter ist Josip Markovic (Copyright „Markovic Software, obrt za usluge“); Website, Datenschutzerklärung und Nutzungsbedingungen nennen weder eine Person noch ein Unternehmen. Der Eintrag erschien erstmals am 31. Oktober 2025, und Version 2.0.1 benannte die App am 3. September 2026 von Inscribe in Lyonesse um.',
          'Der Titel im App Store unterscheidet sich je nach Land, etwa „Transcribe Offline: Lyonesse“ in den USA und „オフライン文字起こし: Lyonesse“ in Japan; gemeint ist dieselbe App.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**Lyonesse gibt es als Download im App Store für iPhone, iPad und Mac; eine Android- oder Windows-Version der App ist nicht gelistet.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          { 'Option': 'iPhone und iPad', 'Bezug': '[Lyonesse im App Store](https://apps.apple.com/de/app/id6754086711), kostenlos mit In-App-Käufen' },
          { 'Option': 'Mac', 'Bezug': 'Derselbe App-Store-Eintrag, laut Eintrag macOS 26.0 oder neuer' },
          { 'Option': 'Apple Watch', 'Bezug': 'Recorder-App, watchOS 11.0 oder neuer; nimmt eigenständig ohne iPhone in der Nähe auf und überträgt das Audio auf das iPhone, sobald die Watch wieder in Reichweite ist; mit Version 2.0.5 hinzugekommen' },
          { 'Option': 'Bezahloptionen', 'Bezug': 'Monatlich 8,99 €, jährlich 34,99 € oder Lifetime 69,99 € (deutscher Store)' },
          { 'Option': 'Website', 'Bezug': '[lyonesse.app](https://lyonesse.app/de/)' },
          { 'Option': 'Datenschutzerklärung', 'Bezug': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'Option': 'Nutzungsbedingungen', 'Bezug': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'Option': 'Quellcode', 'Bezug': 'Nicht veröffentlicht' },
        ],
        note: 'Geprüfte Version: 2.0.26, laut App Store am 19. Dezember 2026 veröffentlicht; die App ist vor den Modell-Downloads 78,2 MB groß. Der kostenlose Download enthält eine Aufnahme mit allen Funktionen. Die Preise stammen aus dem deutschen App Store, waren bei der Prüfung am 20. Dezember 2026 unverändert und variieren je nach Land. PromptQuorum hat die Mac- und Watch-Versionen nicht installiert.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse im Überblick',
        columns: ['Merkmal', 'Lyonesse'],
        rows: [
          { 'Merkmal': 'Plattform', 'Lyonesse': 'iPhone, iPad, Mac; Apple Watch nimmt eigenständig auf' },
          { 'Merkmal': 'Apple Watch', 'Lyonesse': 'Eigenständiger Recorder; das iPhone transkribiert und fasst das übertragene Audio zusammen' },
          { 'Merkmal': 'Preis', 'Lyonesse': 'Erste Aufnahme gratis; Abo oder Lifetime' },
          { 'Merkmal': 'Lizenz', 'Lyonesse': 'Proprietär, quellgeschlossen' },
          { 'Merkmal': 'Ausführung', 'Lyonesse': 'Auf dem Gerät; Modelle werden einmal geladen' },
          { 'Merkmal': 'Sprachen', 'Lyonesse': '15 für die Transkription; die App selbst ist in 14 Sprachen übersetzt' },
          { 'Merkmal': 'Echtzeit-Transkription', 'Lyonesse': 'Ja; Live-Transkription und Untertitel' },
          { 'Merkmal': 'Sprecherkennzeichnung', 'Lyonesse': 'Ja' },
          { 'Merkmal': 'Nur mit CPU nutzbar', 'Lyonesse': 'Nicht angegeben; nur Apple-Hardware' },
          { 'Merkmal': 'Lokaler API-Server', 'Lyonesse': 'Nicht angegeben' },
        ],
        note: 'Die Merkmale folgen dem Spracherkennungs-Vergleich im Verzeichnis lokaler LLM-Software. Fehlt eine Angabe auf der Website, bedeutet das „unbekannt“, nicht „nicht unterstützt“.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Der App Store nennt iOS, iPadOS und macOS 26.0 als Mindestversion, und laut Hersteller arbeitet die KI auf dem Gerät am besten auf aktueller Apple-Hardware.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          { 'Punkt': 'Betriebssystem', 'Angaben der Quellen': 'iOS, iPadOS, macOS und visionOS 26.0 oder neuer; watchOS 11.0 für den Watch-Recorder (App Store)' },
          { 'Punkt': 'Beste Hardware', 'Angaben der Quellen': 'iPhone 15 Pro oder neuer, iPad mit M-Chip, Mac mit Apple Silicon (Website des Herstellers)' },
          { 'Punkt': 'KI-Engines', 'Angaben der Quellen': 'Transkription: Seit Version 2.0.18 ist NVIDIA Parakeet Ultra der Standard für die 25 europäischen Sprachen, die es abdeckt; andere Sprachen, darunter Japanisch, Koreanisch und Chinesisch, nutzen Apples Spracherkennung, die auch als Rückfall dient. Sprecherkennzeichnung: die offenen Diarisierungsmodelle von FluidAudio. Zusammenfassungen und Chat: Apple Intelligence, wo das Gerät sie bietet, andernfalls ein offenes Qwen3-Modell (0.6B, 1.7B oder 4B, 4 Bit, aus den mlx-community-Repositories auf Hugging Face), das auf MLX läuft. Bildverständnis: Qwen2-VL 2B auf dieselbe Weise (Hersteller)' },
          { 'Punkt': 'Apple Intelligence', 'Angaben der Quellen': 'Nicht erforderlich: Ohne sie nutzen Zusammenfassungen und Chat das herunterladbare lokale Modell (Hersteller; die Nutzungsbedingungen vom 26. Oktober 2026 sagen dasselbe)' },
          { 'Punkt': 'Modell-Download', 'Angaben der Quellen': 'Einmalig nötig, Download im Hintergrund; der Hersteller beziffert das Sprachmodell auf etwa 470 MB und die Modelle für die Sprecherkennzeichnung auf etwa 18 MB. Bis dahin wird Apples Erkennung genutzt' },
          { 'Punkt': 'Arbeitsspeicher', 'Angaben der Quellen': 'Nirgends wird ein RAM-Wert genannt' },
        ],
        note: 'Maßgeblich dafür, ob die App installiert werden kann, ist der App-Store-Eintrag; die Website des Herstellers nennt keine Betriebssystemversion.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der eigenen Beschreibung des Herstellers; PromptQuorum hat sie nicht selbst durchgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Installieren und Modelle laden',
            whyItMatters: 'Installieren Sie Lyonesse aus dem App Store und lassen Sie die App ihre Sprach- und KI-Modelle einmalig herunterladen.',
          },
          {
            title: 'Aufnehmen oder importieren',
            whyItMatters: 'Nehmen Sie auf iPhone, Mac oder Apple Watch auf, oder importieren Sie Audio, Video, PDFs, Word-, Excel- und PowerPoint-Dateien sowie Fotos.',
          },
          {
            title: 'Notizen durchsehen',
            whyItMatters: 'Lesen Sie das Transkript mit Sprecherkennzeichnung, die Zusammenfassung, die Kernpunkte und die Aufgaben im Action Center.',
          },
          {
            title: 'Fragen stellen und exportieren',
            whyItMatters: 'Stellen Sie Fragen mit Ask Lyonesse, exportieren Sie dann die Notizen oder senden Sie Aufgaben an Apple Erinnerungen.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus der App-Store-Beschreibung, ihrem Versionsverlauf oder von der Website des Herstellers; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Aufnahme auf der Apple Watch.** Die Watch-App nimmt eigenständig auf, das iPhone muss also während der Aufnahme nicht in der Nähe sein. Sobald die Watch wieder in Reichweite ist, wird die Audiodatei auf das iPhone übertragen, das die Transkription und die Zusammenfassungen übernimmt (Hersteller; Version 2.0.5; PromptQuorum hat die Watch-App nicht getestet).',
          '**Transkription.** Live-Transkription mit Sprecherkennzeichnung in 15 Sprachen; die Versionshinweise zu 2.0.4 nennen übersetzte Live-Untertitel, ein eigenes Vokabular und eine bereinigte Wortlaut-Ansicht. Laut Hersteller starten Live-Untertitel nach etwa 7 Sekunden.',
          '**Zusammenfassungen und Aufgaben.** KI-Zusammenfassungen, Kernpunkte und Entscheidungen sowie ein Action Center, das Aufgaben, Verantwortliche und Fristen extrahiert.',
          '**Ask Lyonesse und Dokument-Chat.** Fragen zu Notizen, Transkripten, PDFs, Word, Excel, PowerPoint und Bildern, mit Quellenangaben und OCR auf dem Gerät; Ordner (früher Projekte) bündeln Aufnahmen und Dokumente.',
          '**Meeting-Assistent.** Kalenderverknüpfung, Live-Untertitel, Hinweise bei Namensnennung, von der KI entworfene Protokolle und Aufgaben, die an Apple Erinnerungen gesendet werden; auf dem Mac nimmt die App Mikrofon und Systemton auf, sodass kein Bot dem Gespräch beitritt.',
          '**Apple-Umfeld.** Widgets, Siri- und Kurzbefehle-Unterstützung (Version 2.0.1) sowie iCloud-Synchronisierung, die standardmäßig aktiviert ist und sich abschalten lässt.',
          '**Planung und Wiederherstellung.** Die Versionen 2.0.15 bis 2.0.17 brachten eine Heute-Ansicht, Schnelleingabe mit Erinnerungen, einen E-Mail-Rückblick, automatisches Löschen je Ordner, einen Off-the-record-Modus, ein Einwilligungsprotokoll und die Wiederherstellung von Aufnahmen, wenn die App vor dem Speichern schließt (Versionshinweise).',
        ],
        note: 'Unterordner, ein Standard-Notizformat je Ordner und einmalige Anweisungen zu einer Notiz, die der Hersteller unten ankündigt, kamen mit Version 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'Die eigenen Messungen des Herstellers',
        content: [
          '**Der Hersteller veröffentlicht Messberichte; die drei hier verwendeten stammen alle von ihm, und PromptQuorum hat keinen nachgebildet.**',
          'Im Sprach-Benchmark, veröffentlicht am 15. Juli 2026, verglich der Hersteller acht Engines auf dem englischen LibriSpeech-Korpus auf einem Apple M2 Pro. Er nennt Wortfehlerraten bei klarer und schwierigerer Sprache von 2,12 % und 4,56 % für Apple SpeechAnalyzer sowie 2,51 % und 4,28 % für Parakeet TDT v3. Außerdem gibt er an, dass Version 1.8.9 Whisper entfernte. Der Beitrag selbst betont, dass er nur Englisch, vorgelesene Hörbuchsprache statt Meetings und eine einzelne Maschine abdeckt.',
          'Ein späterer [Beitrag zu echten Meetings](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) vom 20. November 2026 verglich beide Engines an sechs englischen Meeting-Aufnahmen (3,5 Stunden) auf einem M2 Pro: 17,1 % Wortfehlerrate für Parakeet Ultra gegenüber 20,9 % für Apples Engine. Das Ergebnis gilt nur für Englisch.',
          'In der Upload-Messung spielte der Hersteller einen 10-minütigen Meeting-Clip auf einem Mac ab und protokollierte die Netzwerk-Bytes je Prozess. Er gibt an, dass Lyonesse 2.0.4 während der Aufnahme 0,02 MB sendete, gegenüber 115,7 MB bei Notion AI Meeting Notes 7.39.0. Der Beitrag bezeichnet sich als Selbsttest des Herstellers in einem Netzwerk an einem Tag, mit zwei von fünf geplanten Apps, nur Bytes und ohne Sicherheitsprüfung, und vermerkt, dass Lyonesse außerdem einmalig etwa 18 MB Modelle zur Sprechererkennung lud und etwa 0,4 MB Notiztext über iCloud synchronisierte.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung, zuletzt aktualisiert am 10. November 2026, läuft die Verarbeitung auf dem Gerät, und Audio verlässt es nur, wenn Sie „Allow Apple servers“ für eine Sprache ohne Modell auf dem Gerät einschalten.** Die Einstellung ist standardmäßig aus; dann verarbeitet Apples Spracherkennungsdienst das Audio nach Apples Richtlinie. Ein Konto ist nicht nötig.',
          'Einige Daten werden dennoch übertragen. Laut Erklärung gehen Nutzungsereignisse (App-Starts, Funktionsnutzung, dass eine Aufnahme beendet wurde und wie lang sie war, Fehler, Gerätetyp, System, Sprache und App-Version) und Absturzberichte unter einer zufälligen Kennung an Mixpanel auf EU-Servern, nie mit Inhalten; Mixpanel nutzt die IP-Adresse, um Land und Stadt zu schätzen. RevenueCat prüft Käufe, Modelle kommen von Hugging Face. Die Datenschutzangaben im App Store führen Geräte-ID, Produktinteraktion und Absturzdaten als erfasst und nicht mit Ihnen verknüpft auf. Transkripte und Zusammenfassungen werden standardmäßig über iCloud synchronisiert (Audio nicht), was sich abschalten lässt; der Hersteller sagt, er könne diese Daten nicht einsehen. Laut Erklärung gibt es keine Werbung und kein App-übergreifendes Tracking.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Entwicklers, keine Prüfergebnisse, und der Quellcode ist nicht veröffentlicht. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Erklärung und Bedingungen nennen weder ein Unternehmen noch eine Postanschrift; die Copyright-Zeile im App Store lautet „Markovic Software, obrt za usluge“, und die Bedingungen wenden kroatisches Recht an.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Josip Markovic, der Entwickler von Lyonesse, hat den Entwurf dieser Rezension durchgesehen und Korrekturen sowie die folgende Anmerkung geschickt. Sie wird als Aussage des Entwicklers wiedergegeben, nicht als unabhängige redaktionelle Bewertung von PromptQuorum. Seine Korrekturen zu Sprachen, Modellen, dem Apple-Watch-Recorder, dem Standard der Synchronisierung, den Analysediensten und der Hardware-Anforderung sind in diese Rezension eingearbeitet:',
          '„Ich habe Lyonesse gebaut, weil ich Meeting-Notizen wollte, ohne dass ein Bot dem Gespräch beitritt und ohne dass mein Audio auf dem Server von irgendjemandem landet. Alles läuft auf dem Gerät: Apples Sprachmodell oder Parakeet für die Transkription, Apple Intelligence oder ein kleines offenes Modell für die Zusammenfassungen. Als ich es gemessen habe, sendete ein 10-minütiges Meeting 0,02 MB von Lyonesse, gegenüber 115,7 MB bei den Meeting-Notizen von Notion. Als Nächstes folgen die Dinge, die sich Nutzer gewünscht haben: Unterordner, ein Standard-Notizformat pro Ordner und einmalige KI-Anweisungen zu einer Notiz.“',
        ],
        note: '— Josip Markovic, Entwickler',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Studierende und Interviewer**, die Vorlesungen oder Gespräche aufnehmen und ein Transkript, eine Zusammenfassung und eine durchsuchbare Bibliothek ohne Konto möchten.',
          '**Mac-Nutzer mit vielen Calls**, die Notizen ohne Bot im Meeting möchten.',
          '**Käufer, die Abos nicht mögen** und nach dem Test der kostenlosen Aufnahme eine Lifetime-Option wünschen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit in der Praxis.** PromptQuorum hat nichts aufgenommen oder transkribiert; Qualität des Transkripts, Genauigkeit der Sprecherkennzeichnung, Qualität der Zusammenfassungen und die Abdeckung aller 15 Sprachen werden daher nicht bewertet.',
          '**Zuverlässigkeit der Aufnahme.** Die Versionshinweise nennen Korrekturen für Aufnahmen, die beim Schließen der App verloren gingen oder geteilt wurden. PromptQuorum hat lange oder unterbrochene Aufnahmen nicht getestet.',
          '**„Nichts verlässt Ihr Gerät.“** Nutzungs- und Absturzdaten verlassen es, und die optionale Apple-Server-Einstellung sendet Audio; die Nutzungsbedingungen sagen weiterhin, Aufnahmen verließen das Gerät nie. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          '**Hardware.** Laut Bedingungen arbeiten die Modelle am besten auf einem iPhone 15 Pro oder neuer, einem iPad mit M-Chip oder einem Mac mit Apple Silicon; das Tempo auf älteren Geräten wurde nicht geprüft.',
          '**Erfahrungswerte.** Der App Store zeigte am 20. Dezember 2026 in den USA 7 Bewertungen mit durchschnittlich 3,6, und die App hieß bis zum 3. September 2026 Inscribe.',
          '**Regulierter Einsatz.** Die Eignung für medizinische, juristische oder andere regulierte Aufnahmen wurde nicht bewertet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          { 'App': '[Whisper Notes](/de/power-local-llm/whisper-notes-review)', 'Plattformen': 'iPhone, iPad, Mac', 'Preis / Lizenz': 'Einmalkauf / quellgeschlossen', 'Wichtigster Unterschied': 'Offline-Transkription mit Sprecherkennzeichnung, Live-Text in 25 europäischen Sprachen; Einmalkauf statt Abo' },
          { 'App': '[MacWhisper](/de/power-local-llm/macwhisper-review)', 'Plattformen': 'macOS; iPhone, iPad (App-Store-Ausgabe)', 'Preis / Lizenz': 'Freemium / proprietär', 'Wichtigster Unterschied': 'Lokale Whisper- und Parakeet-Transkription, vor allem für den Mac; die App-Store-Ausgabe Whisper Transcription läuft auch auf iPhone und iPad' },
          { 'App': '[Meetily](/de/power-local-llm/meetily-review)', 'Plattformen': 'macOS, Windows', 'Preis / Lizenz': 'Freemium / MIT', 'Wichtigster Unterschied': 'Quelloffene Meeting-Notizen mit lokaler Transkription und Zusammenfassungen über Ollama; läuft auch unter Windows' },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag, bevor Sie sich entscheiden.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich nur mit der Apple Watch aufnehmen?',
            a: 'Ja, laut Hersteller: Die Watch-App nimmt eigenständig auf, und das iPhone muss während der Aufnahme nicht in der Nähe sein. Sobald die Watch wieder in Reichweite ist, wird die Audiodatei auf das iPhone übertragen, wo die Transkription und die Zusammenfassungen stattfinden. PromptQuorum hat die Watch-App nicht getestet.',
          },
          {
            q: 'Was kostet Lyonesse außerhalb der USA?',
            a: 'In den am 20. Dezember 2026 geprüften App-Store-Ländern kosteten Monats-, Jahresabo und Lifetime-Unlimited 8,99 € / 34,99 € / 69,99 € in Deutschland, Spanien und Frankreich, 1.300 ¥ / 5.000 ¥ / 10.000 ¥ in Japan, 12.000 ₩ / 49.000 ₩ / 99.000 ₩ in Südkorea, R$ 49,90 / R$ 199,90 / R$ 399,90 in Brasilien, 58 ¥ / 198 ¥ / 398 ¥ in China und 34,99 / 129,99 / 249,99 SAR in Saudi-Arabien.',
          },
          {
            q: 'Transkribiert die App Japanisch, Koreanisch oder Chinesisch?',
            a: 'Ja, laut Hersteller, aber mit Apples Spracherkennung statt mit dem neueren Parakeet-Modell; seine Genauigkeitswerte für Englisch gelten dafür nicht.',
          },
          {
            q: 'Brauche ich eine Erlaubnis, um ein Meeting aufzunehmen?',
            a: 'Laut Bedingungen sind allein Sie dafür verantwortlich, die für Sie geltenden Aufnahmegesetze einzuhalten, die mancherorts die Zustimmung aller Gesprächsteilnehmer verlangen; der Hersteller übernimmt keine Haftung für Verstöße.',
          },
          {
            q: 'Wie funktionieren Verlängerung und Erstattung?',
            a: 'Laut Bedingungen verlängern sich Abos automatisch, sofern sie nicht mindestens 24 Stunden vor Ablauf des Zeitraums in den Apple-ID-Einstellungen gekündigt werden; der Lifetime-Kauf hat keine wiederkehrenden Kosten, und Käufe sind endgültig, außer wo das Gesetz eine Erstattung verlangt.',
          },
          {
            q: 'Gibt es eine Windows- oder Android-Version?',
            a: 'Keine ist gelistet. Der Hersteller bietet außerdem einen separaten kostenlosen [Web-Transkriptor](https://transcribeoffline.app) an, der Whisper im Browser ausführt; das ist nicht die Lyonesse-App.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Lyonesse ist ein breit angelegter, aktiv gepflegter Weg, auf dem iPhone oder Mac Transkripte, Meeting-Notizen und Dokument-Chat zu erhalten, und die Apple-Watch-App kann eigenständig aufnehmen, wobei das iPhone die Transkription später übernimmt. Eine kostenlose Aufnahme erlaubt das Ausprobieren, und neben den Abos gibt es einen einmaligen Lifetime-Kauf. Dem stehen gegenüber: Die App ist quellgeschlossen, stammt von einem einzelnen unabhängigen Entwickler, erfordert ein Betriebssystem der Version 26 und stützt ihre Aussagen zu Datenschutz und Genauigkeit auf die eigenen Messungen des Herstellers. Sie eignet sich für Menschen mit aktueller Apple-Hardware, die Notizen ohne Konto wünschen und die kostenlose Aufnahme zuerst testen können; wer sensible oder regulierte Inhalte aufnimmt, sollte die Datenschutzerklärung lesen und die Einstellungen zu Synchronisierung und Apple-Servern prüfen, bevor er sich darauf verlässt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Lyonesse im App Store](https://apps.apple.com/de/app/id6754086711) — Beschreibung, Versionsverlauf, Anforderungen, Datenschutzangaben und In-App-Kaufpreise je Land, geprüft am 20. Dezember 2026.',
          '[Website von Lyonesse](https://lyonesse.app/de/) — Funktionsliste, Preistext und Vergleichstabelle, geprüft am 20. Dezember 2026.',
          '[Datenschutzerklärung von Lyonesse](https://lyonesse.app/privacy.html) — Datenerhebung und Synchronisierung, zuletzt aktualisiert am 10. November 2026.',
          '[Nutzungsbedingungen von Lyonesse](https://lyonesse.app/terms.html) — Abos, Erstattungen und Aufnahmeeinwilligung, zuletzt aktualisiert am 26. Oktober 2026.',
          '[Sprach-Benchmark](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [Beitrag zu echten Meetings](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) und [Upload-Messung](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — die eigenen Messungen des Herstellers.',
          'E-Mail des Entwicklers an PromptQuorum, 26. Oktober 2026 — Korrekturen zu Sprachen, Modellen, dem Watch-Recorder, der Synchronisierung, den Analysediensten und den Anforderungen sowie die Anmerkung des Herstellers; nicht unabhängig überprüft.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — Offline-Spracherkennung für iPhone, iPad und Mac.',
          '[MacWhisper-Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper- und Parakeet-Transkription auf dem Mac.',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review) — quelloffene Meeting-Notizen mit lokalen Modellen.',
          '[Castmates-Rezension](/de/power-local-llm/castmates-review) — eine Offline-Charakter-Chat-App für das iPhone vom selben App-Store-Anbieter.',
          '[Pajdo-Rezension](/de/power-local-llm/pajdo-review) — ein Apple-Health-Begleiter vom selben Entwickler, dessen Fragen auf dem iPhone beantwortet werden.',
          '[Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich, zu dem diese Rezension gehört.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-es.webp',
    title: 'Reseña de Lyonesse: transcripción con IA y notas de reuniones en iPhone y Mac',
    seoTitle: 'Reseña de Lyonesse: transcripción con IA sin conexión',
    intro:
      'Lyonesse es una app para iPhone, iPad y Mac que transcribe grabaciones, resume reuniones y responde preguntas sobre tus notas y documentos, y según su creador todo ello se ejecuta en el dispositivo y sin cuenta. Se descarga gratis con una grabación incluida y después se vende como suscripción o como compra única vitalicia. Esta reseña se basa en la ficha de la App Store y en el [sitio web](https://lyonesse.app/es/), la política de privacidad, los términos y tres publicaciones de mediciones del creador, comprobados el 20 de diciembre de 2026; PromptQuorum no ha probado la app.',
    metaDescription:
      'Reseña de Lyonesse: app de iPhone, iPad y Mac para transcripción con IA sin conexión, notas de reuniones y chat con documentos. Primera grabación gratis.',
    twitterDescription:
      'Reseña de Lyonesse: transcripción sin conexión, notas de reuniones y chat con documentos en iPhone, iPad y Mac. Precios, privacidad, requisitos y lo que las fuentes no confirman.',
    audience:
      'Usuarios de iPhone y Mac que quieren transcripción y notas de reuniones privadas y necesitan saber qué confirman las fuentes, qué solo afirma el creador y cuánto cuesta.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Lyonesse',
    targetKeywords: [
      'reseña lyonesse',
      'lyonesse ai transcript and chat',
      'app de transcripción sin conexión para iphone',
      'app privada de notas de reuniones para mac',
      'transcripción con ia en el dispositivo',
      'notas de reuniones con ia sin conexión',
      'chat con pdf sin conexión en iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse (versión 2.0.26, actualizada el 19 de diciembre de 2026) es una app de IA sin conexión para transcripción y notas de reuniones en iPhone, iPad, Mac y Apple Watch.** Según el creador, las grabaciones y los documentos se procesan en el dispositivo y no hace falta cuenta.',
    quickAnswerTop: {
      es: {
        question: '¿Lyonesse funciona de verdad sin conexión en iPhone y Mac?',
        answer:
          'Según el creador, sí: una vez descargados los modelos de voz y de IA, la grabación, la transcripción, los resúmenes y las preguntas funcionan en modo avión. La excepción es un ajuste opcional, desactivado por defecto, para que los servidores de Apple transcriban idiomas sin modelo local.',
        bullets: [
          'Graba por sí solo en un Apple Watch, con el iPhone fuera de alcance; el archivo de audio se transfiere después al iPhone, que hace la transcripción y los resúmenes.',
          'Transcripción en directo con etiquetas de hablante en 15 idiomas; los idiomas europeos usan NVIDIA Parakeet por defecto y los demás, el reconocimiento de Apple (creador).',
          'Resúmenes, puntos clave y un Action Center que lista tareas, responsables y fechas límite.',
          'Ask Lyonesse responde preguntas sobre notas, transcripciones, PDF e imágenes, con citas.',
          'En el Mac graba el micrófono y el audio del sistema, así que ningún bot se une a la llamada.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Lyonesse?', anchor: 'what-is-lyonesse' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Lyonesse de un vistazo', anchor: 'at-a-glance' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Las mediciones del propio creador', anchor: 'maker-measurements' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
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
            text: 'Lyonesse es una app de código cerrado para plataformas Apple que graba o importa audio y documentos, los transcribe y resume, y responde preguntas sobre ellos sin necesidad de cuenta.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas una clase o una reunión, o importas un archivo, y obtienes una transcripción con hablantes, un resumen y una lista de tareas; después puedes hacerle preguntas a la app sobre todo lo que guardaste.',
          },
        ],
        items: [
          'Apple Watch: graba por sí solo, así que el iPhone no tiene que estar cerca; cuando el reloj vuelve a estar a su alcance, el audio se transfiere al iPhone, que lo transcribe y lo resume (creador).',
          'Mantenimiento: la versión 2.0.26 se publicó el 19 de diciembre de 2026 tras actualizaciones frecuentes, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Coste: gratis con una grabación; después, suscripción mensual o anual, o compra única vitalicia.',
          'Requisitos: iOS, iPadOS o macOS 26.0 o posterior; la IA en el dispositivo funciona mejor con hardware Apple reciente.',
          'Creador: un desarrollador independiente, sin código fuente publicado; el vendedor de la App Store también vende [Castmates](/es/power-local-llm/castmates-review).',
          'Evidencia: las cifras de precisión y privacidad son mediciones del propio creador, no pruebas independientes.',
          'Revisión del creador: Josip Markovic, el desarrollador, revisó esta página el 26 de octubre de 2026 y aportó correcciones y una nota (véase «La palabra del desarrollador»).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado la app, ni grabado con ella, ni la ha medido, así que no se evalúa la calidad de la transcripción ni de los resúmenes.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: '¿Qué es Lyonesse?',
        content: [
          '**Lyonesse es una app para plataformas Apple que graba o importa audio, lo transcribe, lo resume y te permite hacer preguntas sobre tus notas, PDF, archivos de Office y fotos, todo ello descrito como ejecutado en el dispositivo.** La App Store española la muestra como "Transcripción IA: Lyonesse" en Productividad, con Josip Markovic como vendedor (copyright "Markovic Software, obrt za usluge"); el sitio web, la política de privacidad y los términos no nombran a ninguna persona ni empresa. La ficha apareció por primera vez el 31 de octubre de 2025, y la versión 2.0.1, del 3 de septiembre de 2026, cambió el nombre de la app de Inscribe a Lyonesse.',
          'El título en la App Store cambia según el país, por ejemplo "Transcribe Offline: Lyonesse" en Estados Unidos y "オフライン文字起こし: Lyonesse" en Japón; es la misma app.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Dónde conseguirlo',
        content: [
          '**Lyonesse se descarga desde la App Store para iPhone, iPad y Mac; no figura ninguna versión de la app para Android ni Windows.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          { 'Opción': 'iPhone y iPad', 'Cómo conseguirlo': '[Lyonesse en la App Store](https://apps.apple.com/es/app/id6754086711), gratis con compras dentro de la app' },
          { 'Opción': 'Mac', 'Cómo conseguirlo': 'Misma ficha de la App Store, macOS 26.0 o posterior según la ficha' },
          { 'Opción': 'Apple Watch', 'Cómo conseguirlo': 'App de grabación, watchOS 11.0 o posterior; graba por sí sola sin el iPhone cerca y transfiere el audio al iPhone cuando vuelve a estar a su alcance; añadida en la versión 2.0.5' },
          { 'Opción': 'Opciones de pago', 'Cómo conseguirlo': 'Mensual 8,99 €, anual 34,99 € o vitalicia 69,99 € (tienda española)' },
          { 'Opción': 'Sitio web', 'Cómo conseguirlo': '[lyonesse.app](https://lyonesse.app/es/)' },
          { 'Opción': 'Política de privacidad', 'Cómo conseguirlo': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'Opción': 'Términos', 'Cómo conseguirlo': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'Opción': 'Código fuente', 'Cómo conseguirlo': 'No publicado' },
        ],
        note: 'Versión revisada: 2.0.26, publicada el 19 de diciembre de 2026 según la App Store; la app ocupa 78,2 MB antes de descargar los modelos. La descarga gratuita incluye una grabación con todas las funciones. Los precios son los de la tienda española, sin cambios al comprobarlos el 20 de diciembre de 2026, y varían según el país. PromptQuorum no instaló las versiones para Mac ni para Watch.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse de un vistazo',
        columns: ['Atributo', 'Lyonesse'],
        rows: [
          { 'Atributo': 'Plataforma', 'Lyonesse': 'iPhone, iPad, Mac; el Apple Watch graba por sí solo' },
          { 'Atributo': 'Apple Watch', 'Lyonesse': 'Grabadora independiente; el iPhone transcribe y resume el audio transferido' },
          { 'Atributo': 'Precio', 'Lyonesse': 'Primera grabación gratis; suscripción o compra vitalicia' },
          { 'Atributo': 'Licencia', 'Lyonesse': 'Propietaria, código cerrado' },
          { 'Atributo': 'Se ejecuta', 'Lyonesse': 'En el dispositivo; los modelos se descargan una vez' },
          { 'Atributo': 'Idiomas', 'Lyonesse': '15 para transcripción; la propia app está traducida a 14' },
          { 'Atributo': 'Transcripción en tiempo real', 'Lyonesse': 'Sí; transcripción y subtítulos en directo' },
          { 'Atributo': 'Etiquetas de hablante', 'Lyonesse': 'Sí' },
          { 'Atributo': 'Usable solo con CPU', 'Lyonesse': 'No se indica; solo hardware Apple' },
          { 'Atributo': 'Servidor API local', 'Lyonesse': 'No se indica' },
        ],
        note: 'Los atributos siguen la comparativa de voz a texto del Directorio de software de LLM local. Si el sitio no menciona algo, significa que se desconoce, no que no sea compatible.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La App Store indica iOS, iPadOS y macOS 26.0 como mínimo, y el creador afirma que la IA en el dispositivo funciona mejor con hardware Apple reciente.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          { 'Elemento': 'Sistema operativo', 'Qué dicen las fuentes': 'iOS, iPadOS, macOS y visionOS 26.0 o posterior; watchOS 11.0 para la app de grabación del Watch (App Store)' },
          { 'Elemento': 'Mejor hardware', 'Qué dicen las fuentes': 'iPhone 15 Pro o posterior, iPad con chip de la serie M, Mac con Apple silicon (sitio del creador)' },
          { 'Elemento': 'Motores de IA', 'Qué dicen las fuentes': 'Transcripción: desde la versión 2.0.18, NVIDIA Parakeet Ultra es el motor por defecto para los 25 idiomas europeos que cubre; los demás, incluidos japonés, coreano y chino, usan el reconocimiento de voz de Apple, que también sirve de respaldo. Etiquetas de hablante: los modelos abiertos de diarización de FluidAudio. Resúmenes y chat: Apple Intelligence cuando el dispositivo la tiene; si no, un modelo abierto Qwen3 (0.6B, 1.7B o 4B, a 4 bits, de los repositorios mlx-community en Hugging Face) que se ejecuta en MLX. Comprensión de imágenes: Qwen2-VL 2B de la misma manera (creador)' },
          { 'Elemento': 'Apple Intelligence', 'Qué dicen las fuentes': 'No es obligatoria: sin ella, los resúmenes y el chat usan el modelo local descargable (creador; los términos del 26 de octubre de 2026 dicen lo mismo)' },
          { 'Elemento': 'Descarga de modelos', 'Qué dicen las fuentes': 'Necesaria una vez, en segundo plano; el creador calcula el modelo de voz en unos 470 MB y los de etiquetas de hablante en unos 18 MB. Hasta entonces se usa el reconocimiento de Apple' },
          { 'Elemento': 'Memoria', 'Qué dicen las fuentes': 'No se indica ninguna cifra de RAM en ninguna fuente' },
        ],
        note: 'La ficha de la App Store es la que decide si la app se instala; el sitio del creador no indica ninguna versión del sistema operativo.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen la descripción del propio creador; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app y descarga los modelos',
            whyItMatters: 'Instala Lyonesse desde la App Store y deja que descargue una sola vez sus modelos de voz y de IA.',
          },
          {
            title: 'Graba o importa',
            whyItMatters: 'Graba en el iPhone, el Mac o el Apple Watch, o importa audio, vídeo, PDF, archivos de Word, Excel y PowerPoint, y fotos.',
          },
          {
            title: 'Revisa las notas',
            whyItMatters: 'Lee la transcripción con etiquetas de hablante, el resumen, los puntos clave y las tareas del Action Center.',
          },
          {
            title: 'Pregunta y exporta',
            whyItMatters: 'Haz preguntas con Ask Lyonesse y después exporta las notas o envía las tareas a Recordatorios de Apple.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de esta lista procede de la descripción de la App Store, de su historial de versiones o del sitio web del creador; ninguno se ha probado de forma independiente.**',
        ],
        items: [
          '**Grabación en el Apple Watch.** La app del Watch graba por sí sola, así que el iPhone no tiene que estar cerca mientras grabas. Cuando el reloj vuelve a estar a su alcance, el archivo de audio se transfiere al iPhone, que hace la transcripción y los resúmenes (creador; versión 2.0.5; PromptQuorum no probó la app del Watch).',
          '**Transcripción.** Transcripción en directo con etiquetas de hablante en 15 idiomas; las notas de la versión 2.0.4 mencionan subtítulos traducidos en directo, vocabulario personalizado y una vista literal limpia. Según el creador, los subtítulos en directo tardan unos 7 segundos en empezar.',
          '**Resúmenes y tareas.** Resúmenes con IA, puntos clave y decisiones, además de un Action Center que extrae tareas, responsables y fechas límite.',
          '**Ask Lyonesse y chat con documentos.** Preguntas sobre notas, transcripciones, PDF, Word, Excel, PowerPoint e imágenes, con citas y OCR en el dispositivo; las Carpetas (antes Projects) agrupan grabaciones y documentos.',
          '**Asistente de reuniones.** Vinculación con el calendario, subtítulos en directo, avisos cuando se menciona tu nombre, actas redactadas con IA y tareas enviadas a Recordatorios de Apple; en el Mac graba el micrófono y el audio del sistema, así que ningún bot se une a la llamada.',
          '**Ecosistema Apple.** Widgets, compatibilidad con Siri y Atajos (versión 2.0.1) y sincronización con iCloud, activada por defecto y que puedes desactivar.',
          '**Planificación y recuperación.** Las versiones 2.0.15 a 2.0.17 añadieron una vista Hoy, entrada rápida con recordatorios, un borrador de correo resumen, borrado automático por carpeta, un modo fuera de registro, un registro de consentimiento y la recuperación de grabaciones si la app se cierra antes de guardar (notas de versión).',
        ],
        note: 'Las subcarpetas, el formato de nota por carpeta y las instrucciones puntuales que el creador anuncia más abajo llegaron en la versión 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'Las mediciones del propio creador',
        content: [
          '**El creador publica mediciones; las tres que se usan aquí son suyas y PromptQuorum no ha reproducido ninguna.**',
          'En la prueba de reconocimiento de voz, publicada el 15 de julio de 2026, el creador comparó ocho motores con el corpus inglés LibriSpeech en un Apple M2 Pro. Informa de tasas de error de palabras en voz limpia y en voz con más ruido de 2.12% y 4.56% para Apple SpeechAnalyzer y de 2.51% y 4.28% para Parakeet TDT v3. También indica que la versión 1.8.9 eliminó Whisper. La publicación aclara que cubre solo inglés, voz leída de audiolibros en lugar de reuniones, y una sola máquina.',
          'Una [publicación posterior sobre reuniones reales](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html), del 20 de noviembre de 2026, comparó ambos motores con seis grabaciones de reuniones en inglés (3,5 horas) en un M2 Pro: 17,1 % de error de palabras para Parakeet Ultra frente a 20,9 % del motor de Apple. El resultado solo cubre el inglés.',
          'En la medición de subida de datos, el creador reprodujo un clip de reunión de 10 minutos en un Mac y registró los bytes de red por proceso. Informa de que Lyonesse 2.0.4 envió 0.02 MB durante la grabación, frente a 115.7 MB de Notion AI Meeting Notes 7.39.0. La publicación se define como una autoprueba del fabricante, con una red en un solo día, dos de las cinco apps previstas, solo bytes y sin auditoría de seguridad, y señala que Lyonesse también descargó una vez unos 18 MB de modelos de detección de hablantes y sincronizó unos 0.4 MB de texto de notas a través de iCloud.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, actualizada por última vez el 10 de noviembre de 2026, el procesamiento se hace en el dispositivo y el audio solo sale de él si activas "Allow Apple servers" para un idioma sin modelo local.** El ajuste está desactivado por defecto; con él, el servicio de voz de Apple procesa el audio según la política de Apple. No hace falta cuenta.',
          'Algunos datos sí se mueven. Según la política, los eventos de uso (aperturas, uso de funciones, que una grabación terminó y cuánto duró, errores, tipo de dispositivo, sistema, idioma y versión) y los informes de fallos van a Mixpanel, en servidores de la UE, con un identificador aleatorio y nunca con contenido; Mixpanel usa la IP para estimar país y ciudad. RevenueCat verifica las compras y los modelos se descargan de Hugging Face. Las etiquetas de privacidad de la App Store indican identificador del dispositivo, interacción con el producto y datos de fallos como recopilados y no vinculados a ti. Las transcripciones y los resúmenes se sincronizan por iCloud por defecto (el audio no), y puedes desactivarlo; el creador dice que no puede ver esos datos. La política afirma que no hay publicidad ni seguimiento entre apps.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría, y el código fuente no está publicado. PromptQuorum no ha inspeccionado el tráfico de red de la app. La política y los términos no nombran ninguna entidad jurídica ni dirección postal; el copyright de la App Store dice "Markovic Software, obrt za usluge" y los términos aplican la ley croata.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del desarrollador',
        content: [
          'Josip Markovic, el desarrollador de Lyonesse, revisó el borrador de esta reseña y envió correcciones y la nota siguiente. Se presenta como palabras del propio desarrollador, no como valoración editorial independiente de PromptQuorum. Sus correcciones sobre idiomas, modelos, la grabadora del Apple Watch, la sincronización por defecto, la analítica y el requisito de hardware se han aplicado en esta reseña:',
          '«Creé Lyonesse porque quería notas de reuniones sin que un bot se uniera a la llamada y sin que mi audio fuera al servidor de otra persona. Todo se ejecuta en el dispositivo: el modelo de voz de Apple o Parakeet para la transcripción, Apple Intelligence o un modelo abierto pequeño para los resúmenes. Cuando lo medí, una reunión de 10 minutos envió 0.02 MB desde Lyonesse frente a 115.7 MB de las notas de reuniones de Notion. Lo próximo son las cosas que pidieron los usuarios: subcarpetas, un formato de nota predeterminado por carpeta e instrucciones de IA puntuales en una nota.»',
        ],
        note: '— Josip Markovic, desarrollador',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Estudiantes y entrevistadores** que graban clases o conversaciones y quieren una transcripción, un resumen y una biblioteca con búsqueda, sin cuenta.',
          '**Usuarios de Mac con muchas llamadas** que quieren notas sin que un bot se una a la reunión.',
          '**Compradores a los que no les gustan las suscripciones** y quieren una opción de compra vitalicia después de probar la grabación gratuita.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión en la práctica.** PromptQuorum no grabó ni transcribió nada, así que no se evalúan la calidad de las transcripciones, la precisión de las etiquetas de hablante, la calidad de los resúmenes ni la cobertura de los 15 idiomas.',
          '**Fiabilidad de la grabación.** Las notas de versión describen correcciones de grabaciones perdidas o divididas al cerrarse la app. PromptQuorum no probó grabaciones largas ni interrumpidas.',
          '**"Nada sale de tu dispositivo".** Los datos de uso y de fallos sí salen, y el ajuste opcional de servidores de Apple envía audio; los términos siguen diciendo que las grabaciones nunca salen del dispositivo. PromptQuorum no ha inspeccionado el tráfico de red.',
          '**Hardware.** Según los términos, los modelos funcionan mejor en un iPhone 15 Pro o posterior, un iPad con chip M o un Mac con Apple silicon; no se comprobó la velocidad en equipos anteriores.',
          '**Trayectoria.** La App Store mostraba en Estados Unidos 7 valoraciones con una media de 3,6 el 20 de diciembre de 2026, y la app se llamó Inscribe hasta el 3 de septiembre de 2026.',
          '**Uso regulado.** No se evaluó su idoneidad para grabaciones médicas, jurídicas u otras reguladas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[Whisper Notes](/es/power-local-llm/whisper-notes-review)', 'Plataformas': 'iPhone, iPad, Mac', 'Precio / licencia': 'Pago único / código cerrado', 'Diferencia clave': 'Transcripción sin conexión con etiquetas de hablante, texto en directo en 25 idiomas europeos; pago único en vez de suscripción' },
          { 'App': '[MacWhisper](/es/power-local-llm/macwhisper-review)', 'Plataformas': 'macOS; iPhone, iPad (edición App Store)', 'Precio / licencia': 'Freemium / propietaria', 'Diferencia clave': 'Transcripción local con Whisper y Parakeet, sobre todo para Mac; la edición de la App Store, Whisper Transcription, también funciona en iPhone y iPad' },
          { 'App': '[Meetily](/es/power-local-llm/meetily-review)', 'Plataformas': 'macOS, Windows', 'Precio / licencia': 'Freemium / MIT', 'Diferencia clave': 'Notas de reuniones de código abierto con transcripción local y resúmenes con Ollama; también funciona en Windows' },
        ],
        note: 'Confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo grabar solo con el Apple Watch?',
            a: 'Sí, según el creador: la app del Watch graba por sí sola y el iPhone no tiene que estar cerca mientras grabas. Cuando el reloj vuelve a estar a su alcance, el archivo de audio se transfiere al iPhone, donde se hacen la transcripción y los resúmenes. PromptQuorum no probó la app del Watch.',
          },
          {
            q: '¿Cuánto cuesta Lyonesse fuera de Estados Unidos?',
            a: 'En las tiendas de la App Store consultadas el 20 de diciembre de 2026, los planes mensual, anual y vitalicio Unlimited costaban 8,99 € / 34,99 € / 69,99 € en Alemania, España y Francia, 1300 ¥ / 5000 ¥ / 10 000 ¥ en Japón, 12 000 ₩ / 49 000 ₩ / 99 000 ₩ en Corea del Sur, R$ 49,90 / R$ 199,90 / R$ 399,90 en Brasil, 58 ¥ / 198 ¥ / 398 ¥ en China y 34,99 / 129,99 / 249,99 SAR en Arabia Saudí.',
          },
          {
            q: '¿Transcribe japonés, coreano o chino?',
            a: 'Sí, según el creador, pero con el reconocimiento de voz de Apple y no con el modelo Parakeet más nuevo; sus cifras de precisión en inglés no se aplican a esos idiomas.',
          },
          {
            q: '¿Necesito permiso para grabar una reunión?',
            a: 'Los términos te hacen único responsable de cumplir las leyes de grabación que te sean aplicables, que en algunos lugares exigen el consentimiento de todos los participantes de la llamada; el creador no asume ninguna responsabilidad por los incumplimientos.',
          },
          {
            q: '¿Cómo funcionan las renovaciones y los reembolsos?',
            a: 'Según los términos, las suscripciones se renuevan automáticamente salvo que las canceles al menos 24 horas antes de que termine el periodo en los ajustes de tu ID de Apple, la compra vitalicia no tiene cargos recurrentes y las compras son definitivas, salvo que la ley exija un reembolso.',
          },
          {
            q: '¿Hay una versión para Windows o Android?',
            a: 'No figura ninguna. El creador ofrece además un [transcriptor web](https://transcribeoffline.app) gratuito e independiente que ejecuta Whisper en el navegador; no es la app Lyonesse.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Lyonesse es una forma amplia y activamente actualizada de obtener transcripciones, notas de reuniones y chat con documentos en un iPhone o un Mac, y su app para Apple Watch puede grabar por sí sola, mientras el iPhone hace la transcripción más tarde. Una grabación gratuita permite probarla, y junto a las suscripciones hay una opción de compra única vitalicia. En contra, es de código cerrado, procede de un único desarrollador independiente, requiere un sistema operativo de la serie 26 y basa sus afirmaciones de privacidad y precisión en las mediciones del propio creador. Encaja con quienes tienen hardware Apple reciente, quieren notas sin cuenta y pueden probar antes la grabación gratuita; quien grabe material sensible o regulado debería leer la política de privacidad y revisar los ajustes de sincronización y de servidores de Apple antes de depender de ella.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Lyonesse en la App Store](https://apps.apple.com/es/app/id6754086711) — descripción, historial de versiones, requisitos, etiquetas de privacidad y precios de compras dentro de la app por tienda, comprobado el 20 de diciembre de 2026.',
          '[Sitio web de Lyonesse](https://lyonesse.app/es/) — lista de funciones, texto de precios y tabla comparativa, comprobado el 20 de diciembre de 2026.',
          '[Política de privacidad de Lyonesse](https://lyonesse.app/privacy.html) — recopilación de datos y sincronización, actualizada por última vez el 10 de noviembre de 2026.',
          '[Términos de Lyonesse](https://lyonesse.app/terms.html) — suscripciones, reembolsos y consentimiento para grabar, actualizados por última vez el 26 de octubre de 2026.',
          '[Publicación de la prueba de voz](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [publicación sobre reuniones reales](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) y [publicación de la medición de subida de datos](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — las mediciones del propio creador.',
          'Correo del desarrollador a PromptQuorum, 26 de octubre de 2026 — correcciones sobre idiomas, modelos, la grabadora del Watch, la sincronización, la analítica y los requisitos, más la nota del creador; no verificado de forma independiente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — voz a texto sin conexión para iPhone, iPad y Mac.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper y Parakeet en el Mac.',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review) — notas de reuniones de código abierto con modelos locales.',
          '[Reseña de Castmates](/es/power-local-llm/castmates-review) — una app de chat con personajes sin conexión para iPhone del mismo vendedor de la App Store.',
          '[Reseña de Pajdo](/es/power-local-llm/pajdo-review) — un compañero de Apple Salud del mismo desarrollador, con preguntas respondidas en el iPhone.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la comparativa de categoría a la que pertenece esta reseña.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-fr.webp',
    title: 'Test de Lyonesse : transcription IA hors ligne et notes de réunion pour iPhone et Mac',
    seoTitle: 'Test de Lyonesse : transcription IA hors ligne, iPhone/Mac',
    intro:
      'Lyonesse est une application pour iPhone, iPad et Mac qui transcrit des enregistrements, résume des réunions et répond à des questions sur vos notes et documents ; selon son développeur, tout s’exécute sur l’appareil, sans compte. Le téléchargement est gratuit avec un enregistrement inclus, puis l’application se vend par abonnement ou en achat unique à vie. Ce test repose sur la fiche App Store et sur le [site](https://lyonesse.app/fr/), la politique de confidentialité, les conditions d’utilisation et trois articles de mesure du développeur, consultés le 20 décembre 2026 ; PromptQuorum n’a pas testé l’application en conditions réelles.',
    metaDescription:
      'Test de Lyonesse : app iPhone, iPad et Mac de transcription IA hors ligne, notes de réunion, chat de documents. 1er enregistrement gratuit ; non testée.',
    twitterDescription:
      'Test de Lyonesse : transcription hors ligne, notes de réunion et chat de documents pour iPhone, iPad et Mac. Prix, confidentialité, prérequis et ce que les sources ne confirment pas.',
    audience:
      'Utilisateurs d’iPhone et de Mac qui veulent une transcription et des notes de réunion privées et ont besoin de savoir ce que les sources confirment, ce que le développeur se contente d’affirmer et ce que cela coûte.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test lyonesse',
    targetKeywords: [
      'test lyonesse',
      'lyonesse ai transcript and chat',
      'application de transcription hors ligne iphone',
      'notes de réunion privées mac',
      'transcription ia sur l’appareil',
      'notes de réunion ia hors ligne',
      'chat avec pdf hors ligne iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse (version 2.0.26, mise à jour le 19 décembre 2026) est une application d’IA hors ligne de transcription et de notes de réunion pour iPhone, iPad, Mac et Apple Watch.** Selon le développeur, les enregistrements et documents sont traités sur l’appareil, sans compte.',
    quickAnswerTop: {
      fr: {
        question: 'Lyonesse fonctionne-t-elle vraiment hors ligne sur iPhone et Mac ?',
        answer:
          'Selon le développeur, oui : une fois les modèles de voix et d’IA téléchargés, l’enregistrement, la transcription, les résumés et les questions fonctionnent en mode avion. Exception : un réglage facultatif, désactivé par défaut, confie aux serveurs d’Apple les langues sans modèle local.',
        bullets: [
          'Enregistre sur une Apple Watch de façon autonome, iPhone hors de portée ; le fichier audio est transféré plus tard vers l’iPhone, qui assure la transcription et les résumés.',
          'Transcription en direct avec étiquettes de locuteurs dans 15 langues ; les langues européennes utilisent NVIDIA Parakeet par défaut, les autres la reconnaissance d’Apple (développeur).',
          'Résumés, points clés et un Action Center qui liste tâches, responsables et échéances.',
          'Ask Lyonesse répond à des questions sur les notes, transcriptions, PDF et images, avec citations.',
          'Sur Mac, elle enregistre le micro et l’audio système : aucun bot de réunion ne rejoint l’appel.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que Lyonesse ?', anchor: 'what-is-lyonesse' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Lyonesse en un coup d’œil', anchor: 'at-a-glance' },
      { label: 'Prérequis', anchor: 'requirements' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Les mesures du développeur', anchor: 'maker-measurements' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'À qui elle s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Lyonesse est une application à code fermé pour les plateformes Apple qui enregistre ou importe de l’audio et des documents, les transcrit et les résume, et répond à des questions à leur sujet sans compte.',
          },
          {
            type: 'plain-terms',
            text: 'Vous enregistrez un cours ou une réunion, ou vous importez un fichier, et vous obtenez une transcription avec les locuteurs, un résumé et une liste de tâches ; vous pouvez ensuite poser des questions à l’application sur tout ce que vous avez enregistré.',
          },
        ],
        items: [
          'Apple Watch : enregistre de façon autonome, sans que l’iPhone ait besoin d’être à proximité ; lorsque la montre est de nouveau à portée, l’audio est transféré vers l’iPhone, qui le transcrit et le résume (développeur).',
          'Maintenance : la version 2.0.26 est sortie le 19 décembre 2026 après des mises à jour fréquentes ; aucun avertissement de projet délaissé ne s’applique.',
          'Coût : gratuite avec un enregistrement ; ensuite, abonnement mensuel ou annuel, ou achat unique à vie.',
          'Prérequis : iOS, iPadOS ou macOS 26.0 ou ultérieur ; l’IA sur l’appareil fonctionne mieux sur du matériel Apple récent.',
          'Éditeur : un développeur indépendant, sans code source publié ; le vendeur App Store propose aussi [Castmates](/fr/power-local-llm/castmates-review).',
          'Preuves : les chiffres de précision et de confidentialité sont des mesures du développeur, pas des tests indépendants.',
          'Relecture du développeur : Josip Markovic, le développeur, a relu cette page le 26 octobre 2026 et a fourni des corrections ainsi qu’une note (voir Le mot du développeur).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé l’application, ni enregistré avec elle, ni réalisé de mesures : la qualité des transcriptions et des résumés n’est donc pas évaluée.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'Qu’est-ce que Lyonesse ?',
        content: [
          '**Lyonesse est une application pour les plateformes Apple qui enregistre ou importe de l’audio, le transcrit, le résume et permet de poser des questions sur vos notes, PDF, fichiers Office et photos, le tout présenté comme exécuté sur l’appareil.** L’App Store français la référence sous le nom « Transcription IA: Lyonesse » dans la catégorie Productivité, vendue par Josip Markovic (copyright « Markovic Software, obrt za usluge ») ; le site, la politique de confidentialité et les conditions n’indiquent ni personne ni société. La fiche est apparue le 31 octobre 2025, et la version 2.0.1, le 3 septembre 2026, a rebaptisé l’application d’Inscribe en Lyonesse.',
          'Le titre sur l’App Store varie selon le pays, par exemple « Transcribe Offline: Lyonesse » aux États-Unis et « オフライン文字起こし: Lyonesse » au Japon ; il s’agit de la même application.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**Lyonesse se télécharge sur l’App Store pour iPhone, iPad et Mac ; aucune version Android ou Windows de l’application n’est proposée.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          { 'Option': 'iPhone et iPad', 'Comment l’obtenir': '[Lyonesse sur l’App Store](https://apps.apple.com/fr/app/id6754086711), gratuite avec achats intégrés' },
          { 'Option': 'Mac', 'Comment l’obtenir': 'Même fiche App Store, macOS 26.0 ou ultérieur selon la fiche' },
          { 'Option': 'Apple Watch', 'Comment l’obtenir': 'App d’enregistrement, watchOS 11.0 ou ultérieur ; enregistre de façon autonome sans iPhone à proximité et transfère l’audio vers l’iPhone lorsque la montre est de nouveau à portée ; ajoutée en version 2.0.5' },
          { 'Option': 'Options payantes', 'Comment l’obtenir': 'Mensuel 8,99 €, annuel 34,99 € ou à vie 69,99 € (App Store français)' },
          { 'Option': 'Site web', 'Comment l’obtenir': '[lyonesse.app](https://lyonesse.app/fr/)' },
          { 'Option': 'Confidentialité', 'Comment l’obtenir': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'Option': 'Conditions', 'Comment l’obtenir': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'Option': 'Code source', 'Comment l’obtenir': 'Non publié' },
        ],
        note: 'Version testée : 2.0.26, publiée le 19 décembre 2026 selon l’App Store ; l’application pèse 78,2 Mo avant le téléchargement des modèles. Le téléchargement gratuit inclut un enregistrement avec toutes les fonctions. Les prix proviennent de l’App Store français, inchangés à la vérification du 20 décembre 2026, et varient selon le pays. PromptQuorum n’a pas installé les versions Mac et Watch.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse en un coup d’œil',
        columns: ['Attribut', 'Lyonesse'],
        rows: [
          { 'Attribut': 'Plateforme', 'Lyonesse': 'iPhone, iPad, Mac ; l’Apple Watch enregistre de façon autonome' },
          { 'Attribut': 'Apple Watch', 'Lyonesse': 'Enregistreur autonome ; l’iPhone transcrit et résume l’audio transféré' },
          { 'Attribut': 'Prix', 'Lyonesse': 'Premier enregistrement gratuit ; abonnement ou achat à vie' },
          { 'Attribut': 'Licence', 'Lyonesse': 'Propriétaire, code fermé' },
          { 'Attribut': 'Exécution', 'Lyonesse': 'Sur l’appareil ; modèles téléchargés une fois' },
          { 'Attribut': 'Langues', 'Lyonesse': '15 pour la transcription ; l’application elle-même est traduite en 14' },
          { 'Attribut': 'Transcription en temps réel', 'Lyonesse': 'Oui ; transcription et sous-titres en direct' },
          { 'Attribut': 'Étiquettes de locuteurs', 'Lyonesse': 'Oui' },
          { 'Attribut': 'Utilisable sur CPU seul', 'Lyonesse': 'Non précisé ; matériel Apple uniquement' },
          { 'Attribut': 'Serveur d’API local', 'Lyonesse': 'Non précisé' },
        ],
        note: 'Les attributs suivent le comparatif de reconnaissance vocale utilisé dans l’annuaire des logiciels LLM locaux. L’absence d’indication sur le site signifie « inconnu », pas « non pris en charge ».',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**L’App Store exige au minimum iOS, iPadOS et macOS 26.0, et le développeur indique que l’IA sur l’appareil fonctionne mieux sur du matériel Apple récent.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          { 'Élément': 'Système', 'Ce que disent les sources': 'iOS, iPadOS, macOS et visionOS 26.0 ou ultérieur ; watchOS 11.0 pour l’app Watch (App Store)' },
          { 'Élément': 'Meilleur matériel', 'Ce que disent les sources': 'iPhone 15 Pro ou plus récent, iPad avec puce M, Mac à puce Apple (site du développeur)' },
          { 'Élément': 'Moteurs d’IA', 'Ce que disent les sources': 'Transcription : depuis la version 2.0.18, NVIDIA Parakeet Ultra est le moteur par défaut pour les 25 langues européennes couvertes ; les autres, dont le japonais, le coréen et le chinois, utilisent la reconnaissance vocale d’Apple, qui sert aussi de repli. Étiquettes de locuteurs : les modèles ouverts de diarisation de FluidAudio. Résumés et chat : Apple Intelligence lorsque l’appareil en dispose, sinon un modèle ouvert Qwen3 (0.6B, 1.7B ou 4B, 4 bits, issu des dépôts mlx-community sur Hugging Face) exécuté sur MLX. Compréhension d’images : Qwen2-VL 2B, de la même manière (développeur)' },
          { 'Élément': 'Apple Intelligence', 'Ce que disent les sources': 'Non requise : sans elle, les résumés et le chat utilisent le modèle local téléchargeable (développeur ; les conditions du 26 octobre 2026 disent de même)' },
          { 'Élément': 'Téléchargement des modèles', 'Ce que disent les sources': 'Nécessaire une fois, en arrière-plan ; le développeur situe le modèle vocal à environ 470 Mo et les modèles de locuteurs à environ 18 Mo. En attendant, la reconnaissance d’Apple est utilisée' },
          { 'Élément': 'Mémoire', 'Ce que disent les sources': 'Aucune valeur de RAM n’est indiquée nulle part' },
        ],
        note: 'C’est la fiche App Store qui détermine si l’application s’installe ; le site du développeur n’indique aucune version du système.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Les étapes suivent la description du développeur ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Installer et télécharger les modèles',
            whyItMatters: 'Installez Lyonesse depuis l’App Store et laissez-la télécharger une fois ses modèles de reconnaissance vocale et d’IA.',
          },
          {
            title: 'Enregistrer ou importer',
            whyItMatters: 'Enregistrez sur l’iPhone, le Mac ou l’Apple Watch, ou importez de l’audio, des vidéos, des PDF, des fichiers Word, Excel et PowerPoint et des photos.',
          },
          {
            title: 'Relire les notes',
            whyItMatters: 'Lisez la transcription avec les étiquettes de locuteurs, le résumé, les points clés et les tâches de l’Action Center.',
          },
          {
            title: 'Poser des questions et exporter',
            whyItMatters: 'Posez vos questions avec Ask Lyonesse, puis exportez les notes ou envoyez les actions à Rappels d’Apple.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient de la description App Store, de son historique des versions ou du site du développeur ; aucun n’a été testé de manière indépendante.**',
        ],
        items: [
          '**Enregistrement sur l’Apple Watch.** L’app Watch enregistre de façon autonome : l’iPhone n’a pas besoin d’être à proximité pendant l’enregistrement. Lorsque la montre est de nouveau à portée, le fichier audio est transféré vers l’iPhone, qui assure la transcription et les résumés (développeur ; version 2.0.5 ; PromptQuorum n’a pas testé l’app Watch).',
          '**Transcription.** Transcription en direct avec étiquettes de locuteurs dans 15 langues ; les notes de la version 2.0.4 citent les sous-titres traduits en direct, le vocabulaire personnalisé et un affichage verbatim propre. Selon le développeur, les sous-titres en direct mettent environ 7 secondes à démarrer.',
          '**Résumés et tâches.** Résumés IA, points clés et décisions, plus un Action Center qui extrait tâches, responsables et échéances.',
          '**Ask Lyonesse et chat de documents.** Questions sur les notes, transcriptions, PDF, fichiers Word, Excel, PowerPoint et images, avec citations et OCR sur l’appareil ; les Dossiers (ex-Projets) regroupent enregistrements et documents.',
          '**Assistant de réunion.** Liaison au calendrier, sous-titres en direct, alertes de mention de votre nom, comptes rendus rédigés par l’IA et actions envoyées à Rappels d’Apple ; sur Mac, elle enregistre le micro et l’audio système, sans bot dans l’appel.',
          '**Écosystème Apple.** Widgets, prise en charge de Siri et des Raccourcis (version 2.0.1) et synchronisation iCloud, activée par défaut et désactivable.',
          '**Organisation et récupération.** Les versions 2.0.15 à 2.0.17 ont ajouté une vue Aujourd’hui, la saisie rapide avec rappels, un brouillon d’e-mail récapitulatif, l’effacement automatique par dossier, un mode hors enregistrement, un journal des consentements et la récupération des enregistrements si l’application se ferme avant la sauvegarde (notes de version).',
        ],
        note: 'Les sous-dossiers, le format de note par dossier et les instructions ponctuelles annoncés plus bas par le développeur sont arrivés avec la version 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'Les mesures du développeur',
        content: [
          '**Le développeur publie des mesures ; les trois utilisées ici sont les siennes et PromptQuorum n’en a reproduit aucune.**',
          'Dans le benchmark vocal, publié le 15 juillet 2026, le développeur a comparé huit moteurs sur le corpus anglais LibriSpeech, sur un seul Apple M2 Pro. Il indique des taux d’erreur de mots sur parole claire et plus bruitée de 2.12 % et 4.56 % pour Apple SpeechAnalyzer, et de 2.51 % et 4.28 % pour Parakeet TDT v3. Il précise aussi que la version 1.8.9 a abandonné Whisper. L’article indique qu’il ne couvre que l’anglais, de la parole lue issue de livres audio plutôt que des réunions, et une seule machine.',
          'Un [article ultérieur sur des réunions réelles](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html), daté du 20 novembre 2026, a comparé les deux moteurs sur six enregistrements de réunions en anglais (3,5 heures) sur un M2 Pro : 17,1 % d’erreurs de mots pour Parakeet Ultra contre 20,9 % pour le moteur d’Apple. Le résultat ne vaut que pour l’anglais.',
          'Dans la mesure d’envoi de données, le développeur a diffusé un extrait de réunion de 10 minutes sur un seul Mac et relevé les octets réseau par processus. Il indique que Lyonesse 2.0.4 a envoyé 0.02 MB pendant l’enregistrement, contre 115.7 MB pour Notion AI Meeting Notes 7.39.0. L’article se présente comme un autotest du fournisseur, sur un réseau et un jour, avec deux applications sur cinq prévues, mesurant uniquement les octets et sans audit de sécurité ; il note aussi que Lyonesse a téléchargé une fois environ 18 MB de modèles de détection des locuteurs et synchronisé environ 0.4 MB de texte de notes via iCloud.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, mise à jour le 10 novembre 2026, le traitement se fait sur l’appareil et l’audio n’en sort que si vous activez « Allow Apple servers » pour une langue sans modèle local.** Ce réglage est désactivé par défaut ; le service vocal d’Apple traite alors l’audio selon la politique d’Apple. Aucun compte n’est requis.',
          'Certaines données circulent toutefois. Selon la politique, les événements d’usage (ouvertures, fonctions utilisées, fin d’un enregistrement et sa durée, erreurs, type d’appareil, système, langue et version) et les rapports de plantage sont envoyés à Mixpanel, sur des serveurs de l’UE, sous un identifiant aléatoire et jamais avec le contenu ; Mixpanel utilise l’adresse IP pour estimer le pays et la ville. RevenueCat vérifie les achats et les modèles proviennent de Hugging Face. Les étiquettes de confidentialité de l’App Store indiquent identifiant de l’appareil, interaction avec le produit et données de plantage comme collectés et non liés à vous. Transcriptions et résumés se synchronisent par défaut via iCloud (pas l’audio), ce qui peut être désactivé ; le développeur dit ne pas pouvoir voir ces données. La politique indique qu’il n’y a ni publicité ni suivi entre applications.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations du développeur, pas de résultats d’audit, et le code source n’est pas publié. PromptQuorum n’a pas inspecté le trafic réseau de l’application. La politique et les conditions n’indiquent ni entité juridique ni adresse postale ; le copyright de l’App Store est « Markovic Software, obrt za usluge » et les conditions appliquent le droit croate.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Josip Markovic, le développeur de Lyonesse, a relu le projet de ce test et envoyé des corrections ainsi que la note ci-dessous. Elle est présentée comme les propres mots du développeur, et non comme l’évaluation éditoriale indépendante de PromptQuorum. Ses corrections sur les langues, les modèles, l’enregistreur Apple Watch, la synchronisation par défaut, les analyses d’usage et le matériel requis sont appliquées dans ce test :',
          '« J’ai créé Lyonesse parce que je voulais des notes de réunion sans qu’un bot rejoigne l’appel et sans que mon audio parte sur le serveur de quelqu’un d’autre. Tout s’exécute sur l’appareil : le modèle vocal d’Apple ou Parakeet pour la transcription, Apple Intelligence ou un petit modèle ouvert pour les résumés. Lors de ma mesure, une réunion de 10 minutes a envoyé 0.02 MB depuis Lyonesse contre 115.7 MB depuis les notes de réunion de Notion. La suite porte sur ce que les utilisateurs ont demandé : des sous-dossiers, un format de note par défaut pour chaque dossier et des instructions IA ponctuelles sur une note. »',
        ],
        note: '— Josip Markovic, développeur',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s’adresse',
        items: [
          '**Étudiants et intervieweurs** qui enregistrent des cours ou des conversations et veulent une transcription, un résumé et une bibliothèque consultable sans compte.',
          '**Utilisateurs de Mac enchaînant les appels** qui veulent des notes sans bot dans la réunion.',
          '**Acheteurs réfractaires aux abonnements** qui veulent une option d’achat à vie après avoir essayé l’enregistrement gratuit.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision en pratique.** PromptQuorum n’a rien enregistré ni transcrit : qualité des transcriptions, exactitude des étiquettes de locuteurs, qualité des résumés et couverture des 15 langues ne sont pas évaluées.',
          '**Fiabilité de l’enregistrement.** Les notes de version décrivent des correctifs pour des enregistrements perdus ou scindés à la fermeture de l’application. PromptQuorum n’a pas testé d’enregistrements longs ou interrompus.',
          '**« Rien ne quitte votre appareil. »** Les données d’usage et de plantage en sortent, et le réglage facultatif des serveurs Apple envoie de l’audio ; les conditions affirment toujours que les enregistrements ne quittent jamais l’appareil. PromptQuorum n’a pas inspecté le trafic réseau.',
          '**Matériel.** Selon les conditions, les modèles fonctionnent mieux sur un iPhone 15 Pro ou plus récent, un iPad à puce M ou un Mac à puce Apple ; la vitesse sur des appareils plus anciens n’a pas été vérifiée.',
          '**Historique.** L’App Store affichait aux États-Unis 7 notes, avec une moyenne de 3,6, le 20 décembre 2026, et l’application s’appelait Inscribe jusqu’au 3 septembre 2026.',
          '**Usage réglementé.** L’adéquation à des enregistrements médicaux, juridiques ou autrement réglementés n’a pas été évaluée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'Application': '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)', 'Plateformes': 'iPhone, iPad, Mac', 'Prix / licence': 'Achat unique / code fermé', 'Différence clé': 'Transcription hors ligne avec étiquettes de locuteurs, texte en direct dans 25 langues européennes ; achat unique sans abonnement' },
          { 'Application': '[MacWhisper](/fr/power-local-llm/macwhisper-review)', 'Plateformes': 'macOS ; iPhone, iPad (édition App Store)', 'Prix / licence': 'Freemium / propriétaire', 'Différence clé': 'Transcription locale avec Whisper et Parakeet, surtout pour Mac ; l’édition App Store, Whisper Transcription, fonctionne aussi sur iPhone et iPad' },
          { 'Application': '[Meetily](/fr/power-local-llm/meetily-review)', 'Plateformes': 'macOS, Windows', 'Prix / licence': 'Freemium / MIT', 'Différence clé': 'Notes de réunion open source avec transcription locale et résumés via Ollama ; fonctionne aussi sous Windows' },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre fiche avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je enregistrer uniquement avec l’Apple Watch ?',
            a: 'Oui, selon le développeur : l’app Watch enregistre de façon autonome, et l’iPhone n’a pas besoin d’être à proximité pendant l’enregistrement. Lorsque la montre est de nouveau à portée, le fichier audio est transféré vers l’iPhone, où ont lieu la transcription et les résumés. PromptQuorum n’a pas testé l’app Watch.',
          },
          {
            q: 'Combien coûte Lyonesse en dehors des États-Unis ?',
            a: 'Sur les App Store consultés le 20 décembre 2026, les formules mensuelle, annuelle et à vie (Unlimited) coûtaient 8,99 € / 34,99 € / 69,99 € en Allemagne, en Espagne et en France, 1 300 ¥ / 5 000 ¥ / 10 000 ¥ au Japon, 12 000 ₩ / 49 000 ₩ / 99 000 ₩ en Corée du Sud, 49,90 R$ / 199,90 R$ / 399,90 R$ au Brésil, 58 ¥ / 198 ¥ / 398 ¥ en Chine et 34,99 / 129,99 / 249,99 SAR en Arabie saoudite.',
          },
          {
            q: 'Transcrit-elle le japonais, le coréen ou le chinois ?',
            a: 'Oui, selon le développeur, mais avec la reconnaissance vocale d’Apple et non avec le modèle Parakeet plus récent ; ses chiffres de précision en anglais ne s’appliquent pas à ces langues.',
          },
          {
            q: 'Ai-je besoin d’une autorisation pour enregistrer une réunion ?',
            a: 'Les conditions vous rendent seul responsable du respect des lois sur l’enregistrement qui s’appliquent à vous, lesquelles exigent parfois le consentement de tous les participants à l’appel ; le développeur décline toute responsabilité en cas de violation.',
          },
          {
            q: 'Comment fonctionnent les renouvellements et les remboursements ?',
            a: 'Selon les conditions, les abonnements se renouvellent automatiquement sauf résiliation au moins 24 heures avant la fin de la période dans les réglages de votre identifiant Apple, l’achat à vie n’entraîne aucuns frais récurrents, et les achats sont définitifs sauf si la loi impose un remboursement.',
          },
          {
            q: 'Existe-t-il une version Windows ou Android ?',
            a: 'Aucune n’est indiquée. Le développeur propose aussi un [transcripteur web](https://transcribeoffline.app) gratuit et distinct qui exécute Whisper dans le navigateur ; ce n’est pas l’application Lyonesse.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Lyonesse est un moyen large et activement mis à jour d’obtenir transcriptions, notes de réunion et chat de documents sur un iPhone ou un Mac, et son app Apple Watch peut enregistrer de façon autonome, l’iPhone se chargeant ensuite de la transcription. Un enregistrement gratuit permet de l’essayer, et une option d’achat à vie côtoie les abonnements. En contrepartie, son code est fermé, il provient d’un seul développeur indépendant, exige un système de la série 26 et appuie ses affirmations de confidentialité et de précision sur les propres mesures du développeur. Elle convient aux personnes disposant d’un matériel Apple récent qui veulent des notes sans compte et peuvent d’abord essayer l’enregistrement gratuit ; quiconque enregistre des contenus sensibles ou réglementés devrait lire la politique de confidentialité et vérifier les réglages de synchronisation et des serveurs Apple avant de s’y fier.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Lyonesse sur l’App Store](https://apps.apple.com/fr/app/id6754086711) — description, historique des versions, prérequis, étiquettes de confidentialité et prix des achats intégrés par pays, consultés le 20 décembre 2026.',
          '[Site de Lyonesse](https://lyonesse.app/fr/) — liste des fonctions, texte tarifaire et tableau comparatif, consultés le 20 décembre 2026.',
          '[Politique de confidentialité de Lyonesse](https://lyonesse.app/privacy.html) — collecte de données et synchronisation, mise à jour le 10 novembre 2026.',
          '[Conditions d’utilisation de Lyonesse](https://lyonesse.app/terms.html) — abonnements, remboursements et consentement à l’enregistrement, mises à jour le 26 octobre 2026.',
          '[Article de benchmark vocal](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [article sur des réunions réelles](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) et [article de mesure des envois](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — les mesures du développeur.',
          'E-mail du développeur à PromptQuorum, 26 octobre 2026 — corrections sur les langues, les modèles, l’enregistreur Watch, la synchronisation, les analyses d’usage et les prérequis, ainsi que la note du développeur ; non vérifié de manière indépendante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Whisper Notes](/fr/power-local-llm/whisper-notes-review) — reconnaissance vocale hors ligne pour iPhone, iPad et Mac.',
          '[Avis sur MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription locale avec Whisper et Parakeet sur Mac.',
          '[Avis sur Meetily](/fr/power-local-llm/meetily-review) — notes de réunion open source avec modèles locaux.',
          '[Test de Castmates](/fr/power-local-llm/castmates-review) — une application de chat de personnages hors ligne pour iPhone, du même vendeur App Store.',
          '[Avis sur Pajdo](/fr/power-local-llm/pajdo-review) — un compagnon Apple Santé du même développeur, dont les questions sont traitées sur l\'iPhone.',
          '[Comparatif des outils voix et audio](/fr/power-local-llm/local-llm-voice-audio-compared) — le comparatif de catégorie auquel appartient ce test.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-ja.webp',
    title: 'Lyonesseレビュー：iPhone・Mac向けオフラインAI文字起こしと会議メモ',
    seoTitle: 'Lyonesseレビュー：オフラインAI文字起こしアプリ',
    intro:
      'Lyonesseは、録音の文字起こし、会議の要約、メモやドキュメントに関する質問への回答を行うiPhone・iPad・Mac向けのアプリです。開発者によれば、すべてアカウント不要で端末上で動作します。ダウンロードは無料で、最初の1回の録音が付属し、その後はサブスクリプションまたは買い切りで利用します。このレビューは、2026年12月20日に確認したApp Storeの掲載情報と、開発者の[公式サイト](https://lyonesse.app/ja/)、プライバシーポリシー、利用規約、3本の計測記事に基づきます。PromptQuorumは実機でのテストを行っていません。',
    metaDescription:
      'Lyonesseレビュー：iPhone・iPad・Mac向けのオフラインAI文字起こし・会議メモ・ドキュメントチャットアプリ。最初の1回は無料で、買い切りも選べます。未検証の点も解説。',
    twitterDescription:
      'Lyonesseレビュー：iPhone・iPad・Mac向けのオフライン文字起こし、会議メモ、ドキュメントチャット。料金、プライバシー、動作要件、情報源で確認できなかった点。',
    audience:
      'プライベートな文字起こしや会議メモを求めるiPhone・Macユーザー。情報源で確認できる点、開発者の主張にとどまる点、費用を知りたい方向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'lyonesse レビュー',
    targetKeywords: [
      'lyonesse レビュー',
      'lyonesse ai 文字起こし チャット',
      'オフライン 文字起こし アプリ iphone',
      'プライベート 会議メモ アプリ mac',
      'オンデバイス ai 文字起こし',
      'オフライン ai 議事録',
      'pdf チャット オフライン iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse（バージョン2.0.26、2026年12月19日更新）は、iPhone・iPad・Mac・Apple Watch向けのオフラインAI文字起こし・会議メモアプリです。**開発者によれば、録音とドキュメントは端末上で処理され、アカウントは不要です。',
    quickAnswerTop: {
      ja: {
        question: 'LyonesseはiPhoneやMacで本当にオフラインで使えますか？',
        answer:
          '開発者によれば可能です。音声モデルとAIモデルをダウンロードした後は、録音、文字起こし、要約、質問を機内モードで使えます。例外は、端末内モデルがない言語をAppleのサーバーで文字起こしする任意の設定（初期状態はオフ）です。',
        bullets: [
          'Apple Watchで単独で録音でき、iPhoneが通信範囲外でも使えます。音声ファイルは後からiPhoneに転送され、文字起こしと要約はiPhoneが行います。',
          '15言語の話者ラベル付きライブ文字起こし。欧州言語は標準でNVIDIA Parakeet、日本語などその他の言語はAppleの音声認識を使います（開発者）。',
          '要約、要点、タスク・担当者・期限を一覧にするAction Centerを備えます。',
          'Ask Lyonesseは、メモ、文字起こし、PDF、画像をまたいで引用付きで質問に答えます。',
          'Macではマイクとシステム音声を録音するため、会議にボットが参加しません。',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Lyonesseとは', anchor: 'what-is-lyonesse' },
      { label: '入手方法', anchor: 'get-it' },
      { label: 'Lyonesseの概要', anchor: 'at-a-glance' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: '開発者自身の計測', anchor: 'maker-measurements' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '開発者より', anchor: 'from-the-maker' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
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
            text: 'Lyonesseは、音声やドキュメントを録音・取り込み、文字起こしと要約を行い、それらに関する質問にアカウントなしで答える、クローズドソースのApple向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: '講義や会議を録音するかファイルを取り込むと、話者付きの文字起こし、要約、タスク一覧が得られ、保存した内容についてアプリに質問できます。',
          },
        ],
        items: [
          'Apple Watch：単独で録音するため、iPhoneが近くになくても使えます。Watchが再び通信範囲に入ると音声がiPhoneに転送され、iPhoneが文字起こしと要約を行います（開発者）。',
          'メンテナンス：バージョン2.0.26は2026年12月19日に公開され、更新が続いているため、更新停止の警告は対象外です。',
          '費用：最初の1回の録音は無料で、その後は月額または年額のサブスクリプション、もしくは買い切りです。',
          '動作要件：iOS、iPadOS、macOS 26.0以降。オンデバイスAIは新しめのApple製ハードウェアで最もよく動作します。',
          '開発元：独立系の開発者で、ソースコードは公開されていません。App Storeの販売元は[Castmates](/ja/power-local-llm/castmates-review)も販売しています。',
          '根拠：精度とプライバシーの数値は開発者自身の計測であり、第三者によるテストではありません。',
          '開発者によるレビュー：開発者のJosip Markovic氏が2026年10月26日にこのページを確認し、訂正と一言コメントを寄せました（「開発者より」を参照）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、2026年12月20日に確認したApp Storeの掲載情報と、開発者のサイト、プライバシーポリシー、利用規約、計測記事に基づきます。PromptQuorumはアプリのインストール、録音、ベンチマークを行っていないため、文字起こしや要約の品質は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'Lyonesseとは',
        content: [
          '**Lyonesseは、音声を録音または取り込んで文字起こしと要約を行い、メモ、PDF、Officeファイル、写真について質問できる、Appleプラットフォーム向けのアプリです。いずれも端末上で動作すると説明されています。**日本のApp Storeでは「オフライン文字起こし: Lyonesse」として「仕事効率化」カテゴリに掲載され、販売元はJosip Markovic（著作権表示は「Markovic Software, obrt za usluge」）です。公式サイト、プライバシーポリシー、利用規約には個人名も会社名も記載されていません。掲載が初めて確認できるのは2025年10月31日で、2026年9月3日のバージョン2.0.1でアプリ名がInscribeからLyonesseに変更されました。',
          'App Storeのタイトルはストアごとに異なり、たとえば米国では「Transcribe Offline: Lyonesse」、ドイツでは「KI Transkription: Lyonesse」ですが、同じアプリです。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**LyonesseはiPhone、iPad、Mac向けにApp Storeから入手します。このアプリのAndroid版とWindows版は掲載されていません。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'iPhoneとiPad', '入手方法': '[App StoreのLyonesse](https://apps.apple.com/jp/app/id6754086711)、無料（App内課金あり）' },
          { '項目': 'Mac', '入手方法': '同じApp Storeの掲載ページ。掲載情報ではmacOS 26.0以降' },
          { '項目': 'Apple Watch', '入手方法': 'レコーダーアプリ、watchOS 11.0以降。iPhoneが近くになくても単独で録音し、通信範囲に戻ると音声をiPhoneに転送します。バージョン2.0.5で追加' },
          { '項目': '有料オプション', '入手方法': '月額¥1,300、年額¥5,000、買い切り¥10,000（日本のApp Store）' },
          { '項目': '公式サイト', '入手方法': '[lyonesse.app](https://lyonesse.app/ja/)' },
          { '項目': 'プライバシーポリシー', '入手方法': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { '項目': '利用規約', '入手方法': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { '項目': 'ソースコード', '入手方法': '非公開' },
        ],
        note: 'レビュー対象のバージョン：2.0.26（App Storeによれば2026年12月19日公開）。モデルのダウンロード前のアプリサイズは78.2 MBです。無料版には、すべての機能を使える録音1回分が含まれます。価格は日本のApp Storeのもので、2026年12月20日の確認時点で変更はなく、ストアによって異なります。PromptQuorumはMac版とWatch版をインストールしていません。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesseの概要',
        columns: ['項目', 'Lyonesse'],
        rows: [
          { '項目': 'プラットフォーム', 'Lyonesse': 'iPhone、iPad、Mac。Apple Watchは単独で録音' },
          { '項目': 'Apple Watch', 'Lyonesse': '単独で動くレコーダー。転送された音声はiPhoneが文字起こしと要約を行う' },
          { '項目': '価格', 'Lyonesse': '最初の1回は無料。サブスクまたは買い切り' },
          { '項目': 'ライセンス', 'Lyonesse': 'プロプライエタリ、クローズドソース' },
          { '項目': '動作場所', 'Lyonesse': '端末上。モデルは初回のみダウンロード' },
          { '項目': '対応言語', 'Lyonesse': '文字起こしは15言語。アプリ自体は14言語に翻訳済み' },
          { '項目': 'リアルタイム文字起こし', 'Lyonesse': '対応。ライブ文字起こしとライブキャプション' },
          { '項目': '話者ラベル', 'Lyonesse': '対応' },
          { '項目': 'CPUのみで利用可能', 'Lyonesse': '記載なし。Apple製ハードウェアのみ' },
          { '項目': 'ローカルAPIサーバー', 'Lyonesse': '記載なし' },
        ],
        note: '項目は、ローカルLLMソフトウェアディレクトリで使われている音声認識の比較に沿っています。サイトに記載がない場合は、未対応ではなく不明を意味します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**App Storeでは最小要件はiOS、iPadOS、macOS 26.0とされ、開発者はオンデバイスAIが新しめのApple製ハードウェアで最もよく動作するとしています。**',
        ],
        columns: ['項目', '情報源の記載'],
        rows: [
          { '項目': 'OS', '情報源の記載': 'iOS、iPadOS、macOS、visionOS 26.0以降。WatchレコーダーはwatchOS 11.0（App Store）' },
          { '項目': '推奨ハードウェア', '情報源の記載': 'iPhone 15 Pro以降、Mシリーズ搭載のiPad、AppleシリコンのMac（開発者のサイト）' },
          { '項目': 'AIエンジン', '情報源の記載': '文字起こし：バージョン2.0.18から、対応する欧州25言語ではNVIDIA Parakeet Ultraが標準です。日本語、韓国語、中国語を含むその他の言語はAppleの音声認識を使い、これは予備の役割も担います。話者ラベル：FluidAudioのオープンな話者分離モデル。要約とチャット：端末が対応していればApple Intelligence、それ以外はHugging Faceのmlx-communityリポジトリにあるオープンなQwen3モデル（0.6B、1.7B、4B、4ビット）をMLXで実行。画像の理解：同じ方法でQwen2-VL 2Bを使用（開発者）' },
          { '項目': 'Apple Intelligence', '情報源の記載': '必須ではありません。ない場合、要約とチャットにはダウンロード型のローカルモデルが使われます（開発者。2026年10月26日更新の利用規約も同じ記載です）' },
          { '項目': 'モデルのダウンロード', '情報源の記載': '一度だけ必要で、バックグラウンドでダウンロードされます。開発者によれば音声モデルは約470 MB、話者ラベルのモデルは約18 MBです。完了まではAppleの認識を使います' },
          { '項目': 'メモリ', '情報源の記載': 'RAMの数値はどこにも記載されていません' },
        ],
        note: 'アプリをインストールできるかどうかを決めるのはApp Storeの記載です。開発者のサイトにはOSのバージョンの記載がありません。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**以下の手順は開発者自身の説明に沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'インストールしてモデルをダウンロードする',
            whyItMatters: 'App StoreからLyonesseをインストールし、音声モデルとAIモデルを一度ダウンロードします。',
          },
          {
            title: '録音または取り込みをする',
            whyItMatters: 'iPhone、Mac、Apple Watchで録音するか、音声、動画、PDF、Word・Excel・PowerPointファイル、写真を取り込みます。',
          },
          {
            title: 'メモを確認する',
            whyItMatters: '話者ラベル付きの文字起こし、要約、要点、Action Centerのタスクを確認します。',
          },
          {
            title: '質問して書き出す',
            whyItMatters: 'Ask Lyonesseで質問し、メモを書き出すか、アクションアイテムをApple リマインダーに送ります。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべてApp Storeの説明文、バージョン履歴、または開発者のサイトによるもので、独自のテストは行っていません。**',
        ],
        items: [
          '**Apple Watchでの録音。**Watchアプリは単独で録音するため、録音中にiPhoneが近くになくても使えます。Watchが再び通信範囲に入ると、音声ファイルがiPhoneに転送され、iPhoneが文字起こしと要約を行います（開発者、バージョン2.0.5。PromptQuorumはWatchアプリをテストしていません）。',
          '**文字起こし。**15言語で話者ラベル付きのライブ文字起こしに対応。バージョン2.0.4のリリースノートには、ライブ翻訳キャプション、カスタム語彙、クリーンな逐語表示が挙げられています。開発者によれば、ライブキャプションの表示開始まで約7秒かかります。',
          '**要約とタスク。**AIによる要約、要点、決定事項に加え、タスク、担当者、期限を抽出するAction Centerがあります。',
          '**Ask Lyonesseとドキュメントチャット。**メモ、文字起こし、PDF、Word、Excel、PowerPoint、画像をまたいで、引用付きで質問できます。オンデバイスOCRにも対応し、フォルダ（旧Projects）で録音とドキュメントをまとめられます。',
          '**会議アシスタント。**カレンダー連携、ライブキャプション、名前呼びかけの通知、AIによる議事録の下書き、Apple リマインダーへのアクションアイテム送信に対応します。Macではマイクとシステム音声を録音するため、ボットが会議に参加しません。',
          '**Appleのエコシステム。**ウィジェット、Siriとショートカット（バージョン2.0.1）、初期状態でオンで、オフにもできるiCloud同期に対応します。',
          '**予定管理と復元。**バージョン2.0.15～2.0.17で、「今日」画面、リマインダー付きのクイック追加、メール要約の下書き、フォルダごとの自動削除、オフレコモード、同意の記録、保存前にアプリが終了した録音の復元が追加されました（リリースノート）。',
        ],
        note: '下で開発者が予告しているサブフォルダ、フォルダごとのメモ形式、一回限りの指示は、バージョン2.0.8で追加されました。',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: '開発者自身の計測',
        content: [
          '**開発者は計測記事を公開しています。ここで使う3本はすべて開発者自身のもので、PromptQuorumは再現していません。**',
          '2026年7月15日公開の音声認識ベンチマークでは、開発者が英語のLibriSpeechコーパスで8つのエンジンを、Apple M2 Pro 1台で比較しています。クリーンな音声とノイズの多い音声での単語誤り率は、Apple SpeechAnalyzerが2.12%と4.56%、Parakeet TDT v3が2.51%と4.28%と報告されています。また、バージョン1.8.9でWhisperを廃止したとしています。記事自体が、対象は英語のみで、会議ではなく朗読音声であり、マシンは1台だけだと明記しています。',
          '2026年11月20日の[実際の会議を使った記事](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html)では、英語の会議録音6本（3.5時間）をM2 Pro 1台で比較し、単語誤り率はParakeet Ultraが17.1%、Appleのエンジンが20.9%でした。結果は英語のみが対象で、日本語には当てはまりません。',
          '送信量の計測では、開発者が10分間の会議クリップをMac 1台で再生し、プロセスごとのネットワークバイト数を記録しています。録音中に送信したのは、Lyonesse 2.0.4が0.02 MB、Notion AI Meeting Notes 7.39.0が115.7 MBと報告されています。この記事は、1日・1つのネットワークでのベンダー自身のテストで、予定した5アプリのうち2つのみ、バイト数だけで、セキュリティ監査ではないと自ら説明しています。また、Lyonesseは話者検出モデル約18 MBを一度ダウンロードし、メモのテキスト約0.4 MBをiCloudで同期したとも記しています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年11月10日に最終更新されたプライバシーポリシーによれば、処理は端末上で行われ、音声が端末の外に出るのは、端末内モデルがない言語向けに「Allow Apple servers」をオンにした場合だけです。**この設定は初期状態でオフで、オンにするとAppleの音声認識サービスがAppleのポリシーに基づいて処理します。アカウントは不要です。',
          '一方で、一部のデータは移動します。ポリシーによれば、利用イベント（起動、機能の利用、録音の完了と長さ、エラー、端末の種類、システム、言語、アプリのバージョン）とクラッシュレポートは、ランダムな識別子を付けてEU内のサーバーのMixpanelに送られ、内容は含まれません。MixpanelはIPアドレスから国と都市を推定します。RevenueCatが購入を確認し、モデルはHugging Faceから取得します。App Storeのプライバシーラベルでは、デバイスID、製品の操作、クラッシュデータが収集され、ユーザーに紐づけられないとされています。文字起こしと要約は初期状態でiCloud同期され（音声は同期されません）、オフにできます。開発者はそのデータを見られないとしています。ポリシーには、広告もアプリをまたぐ追跡もないとあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の申告であり監査結果ではなく、ソースコードも公開されていません。PromptQuorumはアプリのネットワーク通信を調べていません。ポリシーと利用規約には法人名も所在地も記載されていません。App Storeの著作権表示は「Markovic Software, obrt za usluge」で、利用規約にはクロアチア法が適用されるとあります。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者より',
        content: [
          'Lyonesseの開発者であるJosip Markovic氏が、このレビューの草稿を確認し、訂正と以下の一言コメントを寄せました。これは開発者自身の言葉として掲載するもので、PromptQuorumの独立した編集上の評価ではありません。言語、モデル、Apple Watchレコーダー、同期の初期設定、アナリティクス、ハードウェア要件に関する訂正は、このレビューに反映しています。',
          '「通話にボットが参加せず、自分の音声が誰かのサーバーに送られない会議メモが欲しくて、Lyonesseを作りました。すべて端末上で動きます。文字起こしはAppleの音声モデルかParakeet、要約はApple Intelligenceか小さなオープンモデルです。計測したところ、10分間の会議でLyonesseが送信したのは0.02 MB、Notionの議事録機能は115.7 MBでした。次は、ユーザーから要望の多かったサブフォルダ、フォルダごとのデフォルトのメモ形式、メモに対する一回限りのAI指示に取り組みます。」',
        ],
        note: '— Josip Markovic氏、開発者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**学生やインタビュアー。**講義や会話を録音し、アカウントなしで文字起こし、要約、検索できるライブラリが欲しい方。',
          '**通話の多いMacユーザー。**ボットを会議に参加させずにメモを取りたい方。',
          '**サブスクリプションを避けたい方。**無料の1回の録音を試したうえで、買い切りの選択肢が欲しい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実際の精度。**PromptQuorumは録音も文字起こしも行っていないため、文字起こしの品質、話者ラベルの精度、要約の品質、15言語すべての対応状況は評価していません。',
          '**録音の信頼性。**リリースノートには、アプリ終了時に録音が失われたり分割されたりする問題の修正が記載されています。PromptQuorumは長時間の録音や中断のある録音をテストしていません。',
          '**「データは端末の外に出ません」。**利用データとクラッシュデータは端末の外に出ますし、任意のAppleサーバー設定は音声を送信します。利用規約は今も、録音は端末の外に出ないとしています。PromptQuorumはネットワーク通信を調べていません。',
          '**ハードウェア。**利用規約によれば、モデルはiPhone 15 Pro以降、Mシリーズ搭載のiPad、AppleシリコンのMacで最もよく動作します。古い端末での速度は確認していません。',
          '**実績。**2026年12月20日時点の米国App Storeの評価は7件（平均3.6）で、アプリは2026年9月3日までInscribeという名前でした。',
          '**規制対象の用途。**医療、法律などの規制対象となる録音への適合性は評価していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)', '対応プラットフォーム': 'iPhone、iPad、Mac', '価格／ライセンス': '買い切り／クローズドソース', '主な違い': '話者ラベル付きのオフライン文字起こし。欧州25言語はライブで文字が表示される。サブスクではなく買い切り' },
          { 'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)', '対応プラットフォーム': 'macOS。iPhone、iPad（App Store版）', '価格／ライセンス': 'フリーミアム／プロプライエタリ', '主な違い': 'ローカルのWhisperとParakeetによる文字起こしで、主にMac向け。App Store版のWhisper TranscriptionはiPhoneとiPadでも動作する' },
          { 'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)', '対応プラットフォーム': 'macOS、Windows', '価格／ライセンス': 'フリーミアム／MIT', '主な違い': 'ローカル文字起こしとOllamaによる要約に対応したオープンソースの会議メモ。Windowsでも動作する' },
        ],
        note: '選ぶ前に、各アプリの最新の価格、ライセンス、対応プラットフォームをそれぞれの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Apple Watchだけで録音できますか？',
            a: 'はい、開発者によれば可能です。Watchアプリは単独で録音するため、録音中にiPhoneが近くになくても使えます。Watchが再び通信範囲に入ると、音声ファイルがiPhoneに転送され、iPhoneで文字起こしと要約が行われます。PromptQuorumはWatchアプリをテストしていません。',
          },
          {
            q: '米国以外ではLyonesseの料金はいくらですか？',
            a: '2026年12月20日に確認したApp Storeの各ストアでは、月額／年額／買い切り（Unlimited）は、ドイツ・スペイン・フランスで€8.99／€34.99／€69.99、日本で¥1,300／¥5,000／¥10,000、韓国で₩12,000／₩49,000／₩99,000、ブラジルでR$49.90／R$199.90／R$399.90、中国で58元／198元／398元、サウジアラビアで34.99／129.99／249.99 SARでした。',
          },
          {
            q: '日本語の文字起こしに対応していますか？',
            a: '開発者によれば対応していますが、新しいParakeetモデルではなくAppleの音声認識を使います。開発者が公表する英語の精度の数値は日本語には当てはまりません。',
          },
          {
            q: '会議を録音するのに許可は必要ですか？',
            a: '利用規約では、適用される録音に関する法律の順守はご自身の責任とされており、地域によっては通話の参加者全員の同意が必要です。違反について開発者は責任を負わないとしています。',
          },
          {
            q: '更新と返金はどうなっていますか？',
            a: '利用規約によれば、サブスクリプションは、期間終了の24時間前までにApple IDの設定で解約しない限り自動更新されます。買い切りには継続課金がなく、法律で返金が義務付けられている場合を除き、購入は最終的なものです。',
          },
          {
            q: 'WindowsやAndroid版はありますか？',
            a: '掲載されていません。開発者は別に、ブラウザでWhisperを動かす無料の[Web文字起こしツール](https://transcribeoffline.app)も提供していますが、Lyonesseアプリとは別物です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Lyonesseは、iPhoneやMacで文字起こし、会議メモ、ドキュメントチャットを手に入れるための、幅広く活発に更新されているアプリで、Apple Watchアプリは単独で録音でき、文字起こしは後からiPhoneが行います。試せる無料の録音があり、サブスクリプションと並んで買い切りの選択肢もあります。一方で、クローズドソースで、開発者は独立系の1人であり、26系のOSが必要で、プライバシーと精度に関する主張は開発者自身の計測に基づいています。新しめのApple製ハードウェアを使い、アカウント不要のメモを求め、先に無料の録音を試せる方に向いています。機密性の高い内容や規制対象の内容を録音する方は、利用する前にプライバシーポリシーを読み、同期とAppleサーバーの設定をご自身で確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのLyonesse](https://apps.apple.com/jp/app/id6754086711) — 説明文、バージョン履歴、動作要件、プライバシーラベル、ストアごとのApp内課金価格（2026年12月20日確認）。',
          '[Lyonesse公式サイト](https://lyonesse.app/ja/) — 機能一覧、料金の説明、比較表（2026年12月20日確認）。',
          '[Lyonesseプライバシーポリシー](https://lyonesse.app/privacy.html) — データ収集と同期（2026年11月10日最終更新）。',
          '[Lyonesse利用規約](https://lyonesse.app/terms.html) — サブスクリプション、返金、録音の同意（2026年10月26日最終更新）。',
          '[音声認識ベンチマーク記事](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html)、[実際の会議の記事](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html)、[送信量の計測記事](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — 開発者自身による計測。',
          '開発者からPromptQuorumへのメール（2026年10月26日）— 言語、モデル、Watchレコーダー、同期、アナリティクス、要件に関する訂正と、開発者の一言コメント。独立した検証はしていません。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhone、iPad、Mac向けのオフライン音声認識。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Mac上でのローカルWhisperとParakeetによる文字起こし。',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカルモデルを使うオープンソースの会議メモ。',
          '[Castmatesレビュー](/ja/power-local-llm/castmates-review) — 同じApp Store販売元によるオフラインのiPhoneキャラクターチャットアプリ。',
          '[Pajdoレビュー](/ja/power-local-llm/pajdo-review) — 同じ開発者によるApple Healthコンパニオン。質問への回答はiPhone上で行われます。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — このレビューが属するカテゴリの比較記事。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-pt.webp',
    title: 'Análise do Lyonesse: transcrição e notas de reunião com IA offline para iPhone e Mac',
    seoTitle: 'Análise do Lyonesse: transcrição com IA offline no iPhone',
    intro:
      'O Lyonesse é um app para iPhone, iPad e Mac que transcreve gravações, resume reuniões e responde a perguntas sobre suas notas e seus documentos e, segundo o desenvolvedor, faz tudo isso no próprio aparelho, sem conta. O download é gratuito e inclui uma gravação; depois, o app é vendido por assinatura ou por uma compra vitalícia única. Esta análise se baseia na página da App Store e no [site](https://lyonesse.app), na política de privacidade, nos termos e em três publicações de medição do desenvolvedor, verificados em 20 de dezembro de 2026; a PromptQuorum não testou o app na prática.',
    metaDescription:
      'Análise do Lyonesse: app para iPhone, iPad e Mac de transcrição com IA offline, notas de reunião e chat com documentos. 1ª gravação grátis; sem teste.',
    twitterDescription:
      'Análise do Lyonesse: transcrição offline, notas de reunião e chat com documentos para iPhone, iPad e Mac. Preços, privacidade, requisitos e o que as fontes não confirmam.',
    audience:
      'Usuários de iPhone e Mac que querem transcrição e notas de reunião privadas e precisam saber o que as fontes confirmam, o que o desenvolvedor apenas afirma e quanto custa.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do lyonesse',
    targetKeywords: [
      'análise lyonesse',
      'lyonesse ai transcript e chat',
      'app de transcrição offline para iphone',
      'app de notas de reunião privado para mac',
      'transcrição com ia no aparelho',
      'notas de reunião com ia offline',
      'chat com pdf offline no iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**O Lyonesse (versão 2.0.26, atualizada em 19 de dezembro de 2026) é um app de IA offline para transcrição e notas de reunião no iPhone, iPad, Mac e Apple Watch.** Segundo o desenvolvedor, gravações e documentos são processados no aparelho, sem conta.',
    quickAnswerTop: {
      pt: {
        question: 'O Lyonesse realmente funciona offline no iPhone e no Mac?',
        answer:
          'Segundo o desenvolvedor, sim: depois de baixados os modelos de voz e de IA, gravação, transcrição, resumos e perguntas funcionam no modo avião. A exceção é um ajuste opcional, desativado por padrão, para os servidores da Apple transcreverem idiomas sem modelo local.',
        bullets: [
          'Grava no Apple Watch por conta própria, com o iPhone fora de alcance; o arquivo de áudio é transferido depois para o iPhone, que faz a transcrição e os resumos.',
          'Transcrição ao vivo com rótulos de falante em 15 idiomas; os idiomas europeus usam NVIDIA Parakeet por padrão e os demais, o reconhecimento da Apple (desenvolvedor).',
          'Resumos, pontos-chave e uma Central de ações que lista tarefas, responsáveis e prazos.',
          'O Ask Lyonesse responde a perguntas sobre notas, transcrições, PDFs e imagens, com citações.',
          'No Mac, ele grava o microfone e o áudio do sistema, então nenhum bot entra na chamada.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Lyonesse?', anchor: 'what-is-lyonesse' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Lyonesse em resumo', anchor: 'at-a-glance' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'As medições do próprio desenvolvedor', anchor: 'maker-measurements' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'A palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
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
            text: 'O Lyonesse é um app de código fechado para plataformas Apple que grava ou importa áudio e documentos, transcreve e resume o conteúdo e responde a perguntas sobre ele, sem exigir conta.',
          },
          {
            type: 'plain-terms',
            text: 'Você grava uma aula ou reunião, ou importa um arquivo, e recebe uma transcrição com os falantes, um resumo e uma lista de tarefas; depois, pode fazer perguntas ao app sobre tudo o que salvou.',
          },
        ],
        items: [
          'Apple Watch: grava sozinho, então o iPhone não precisa estar por perto; quando o relógio volta ao alcance, o áudio é transferido para o iPhone, que o transcreve e resume (desenvolvedor).',
          'Manutenção: a versão 2.0.26 foi lançada em 19 de dezembro de 2026 após atualizações frequentes, então não se aplica nenhum aviso de projeto parado.',
          'Custo: grátis com uma gravação; depois, assinatura mensal ou anual ou uma compra vitalícia única.',
          'Requisitos: iOS, iPadOS ou macOS 26.0 ou posterior; a IA no aparelho funciona melhor em hardware Apple recente.',
          'Desenvolvedor: independente, sem código-fonte publicado; o vendedor na App Store também vende o [Castmates](/pt/power-local-llm/castmates-review).',
          'Evidências: os números de precisão e de privacidade são medições do próprio desenvolvedor, não testes independentes.',
          'Revisão do desenvolvedor: Josip Markovic, o desenvolvedor, revisou esta página em 26 de outubro de 2026 e enviou correções e uma nota (veja A palavra do desenvolvedor).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou o app, não gravou com ele nem o submeteu a benchmarks, então a qualidade da transcrição e dos resumos não é avaliada.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'O que é o Lyonesse?',
        content: [
          '**O Lyonesse é um app para plataformas Apple que grava ou importa áudio, transcreve, resume e permite fazer perguntas sobre suas notas, PDFs, arquivos do Office e fotos, tudo descrito como executado no aparelho.** A App Store brasileira o lista como "Transcrição com IA: Lyonesse" na categoria Produtividade, do vendedor Josip Markovic (copyright "Markovic Software, obrt za usluge"); o site, a política de privacidade e os termos não citam nenhuma pessoa nem empresa. A página apareceu pela primeira vez em 31 de outubro de 2025, e a versão 2.0.1, de 3 de setembro de 2026, mudou o nome do app de Inscribe para Lyonesse.',
          'O título na App Store varia conforme a loja, por exemplo "Transcribe Offline: Lyonesse" nos Estados Unidos e "オフライン文字起こし: Lyonesse" no Japão; é o mesmo app.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Onde obter',
        content: [
          '**O Lyonesse é baixado pela App Store para iPhone, iPad e Mac; não há versão do app listada para Android ou Windows.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          { 'Opção': 'iPhone e iPad', 'Onde obter': '[Lyonesse na App Store](https://apps.apple.com/br/app/id6754086711), grátis com compras no app' },
          { 'Opção': 'Mac', 'Onde obter': 'Mesma página da App Store, macOS 26.0 ou posterior segundo a página' },
          { 'Opção': 'Apple Watch', 'Onde obter': 'App gravador, watchOS 11.0 ou posterior; grava sozinho sem o iPhone por perto e transfere o áudio para o iPhone quando volta ao alcance; adicionado na versão 2.0.5' },
          { 'Opção': 'Opções pagas', 'Onde obter': 'Mensal R$ 49,90, anual R$ 199,90 ou vitalícia R$ 399,90 (loja brasileira)' },
          { 'Opção': 'Site', 'Onde obter': '[lyonesse.app](https://lyonesse.app)' },
          { 'Opção': 'Política de privacidade', 'Onde obter': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'Opção': 'Termos', 'Onde obter': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'Opção': 'Código-fonte', 'Onde obter': 'Não publicado' },
        ],
        note: 'Versão analisada: 2.0.26, lançada em 19 de dezembro de 2026 segundo a App Store; o app tem 78,2 MB antes do download dos modelos. O download gratuito inclui uma gravação com todos os recursos. Os preços são da loja brasileira, sem mudança na conferência de 20 de dezembro de 2026, e variam conforme o país. A PromptQuorum não instalou as versões para Mac e Watch.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse em resumo',
        columns: ['Atributo', 'Lyonesse'],
        rows: [
          { 'Atributo': 'Plataforma', 'Lyonesse': 'iPhone, iPad, Mac; o Apple Watch grava sozinho' },
          { 'Atributo': 'Apple Watch', 'Lyonesse': 'Gravador independente; o iPhone transcreve e resume o áudio transferido' },
          { 'Atributo': 'Preço', 'Lyonesse': 'Primeira gravação grátis; assinatura ou vitalícia' },
          { 'Atributo': 'Licença', 'Lyonesse': 'Proprietária, código fechado' },
          { 'Atributo': 'Execução', 'Lyonesse': 'No aparelho; modelos baixados uma vez' },
          { 'Atributo': 'Idiomas', 'Lyonesse': '15 para transcrição; o próprio app está traduzido para 14' },
          { 'Atributo': 'Transcrição em tempo real', 'Lyonesse': 'Sim; transcrição e legendas ao vivo' },
          { 'Atributo': 'Rótulos de falante', 'Lyonesse': 'Sim' },
          { 'Atributo': 'Utilizável só com CPU', 'Lyonesse': 'Não informado; apenas hardware Apple' },
          { 'Atributo': 'Servidor de API local', 'Lyonesse': 'Não informado' },
        ],
        note: 'Os atributos seguem a comparação de voz para texto usada no diretório de software de LLM local. Uma informação ausente no site significa «desconhecido», não «sem suporte».',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A App Store indica iOS, iPadOS e macOS 26.0 como mínimo, e o desenvolvedor diz que a IA no aparelho funciona melhor em hardware Apple recente.**',
        ],
        columns: ['Item', 'O que as fontes dizem'],
        rows: [
          { 'Item': 'Sistema operacional', 'O que as fontes dizem': 'iOS, iPadOS, macOS e visionOS 26.0 ou posterior; watchOS 11.0 para o gravador do Watch (App Store)' },
          { 'Item': 'Melhor hardware', 'O que as fontes dizem': 'iPhone 15 Pro ou posterior, iPad com chip da série M, Mac com Apple silicon (site do desenvolvedor)' },
          { 'Item': 'Mecanismos de IA', 'O que as fontes dizem': 'Transcrição: desde a versão 2.0.18, o NVIDIA Parakeet Ultra é o mecanismo padrão nos 25 idiomas europeus que cobre; os demais, incluindo japonês, coreano e chinês, usam o reconhecimento de fala da Apple, que também serve de reserva. Rótulos de falante: os modelos abertos de diarização do FluidAudio. Resumos e chat: Apple Intelligence quando o aparelho a tem; caso contrário, um modelo Qwen3 aberto (0.6B, 1.7B ou 4B, 4 bits, dos repositórios mlx-community no Hugging Face) executado no MLX. Compreensão de imagens: Qwen2-VL 2B da mesma forma (desenvolvedor)' },
          { 'Item': 'Apple Intelligence', 'O que as fontes dizem': 'Não é obrigatória: sem ela, os resumos e o chat usam o modelo local baixável (desenvolvedor; os termos de 26 de outubro de 2026 dizem o mesmo)' },
          { 'Item': 'Download dos modelos', 'O que as fontes dizem': 'Necessário uma vez, em segundo plano; o desenvolvedor estima o modelo de fala em cerca de 470 MB e os de rótulos de falante em cerca de 18 MB. Até lá, usa o reconhecimento da Apple' },
          { 'Item': 'Memória', 'O que as fontes dizem': 'Nenhuma fonte informa a quantidade de RAM' },
        ],
        note: 'Quem decide se o app é instalado é a página da App Store; o site do desenvolvedor não indica nenhuma versão do sistema operacional.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Os passos seguem a descrição do próprio desenvolvedor; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Instale e baixe os modelos',
            whyItMatters: 'Instale o Lyonesse pela App Store e deixe que ele baixe os modelos de fala e de IA uma única vez.',
          },
          {
            title: 'Grave ou importe',
            whyItMatters: 'Grave no iPhone, no Mac ou no Apple Watch, ou importe áudio, vídeo, PDFs, arquivos do Word, Excel e PowerPoint e fotos.',
          },
          {
            title: 'Revise as notas',
            whyItMatters: 'Leia a transcrição com rótulos de falante, o resumo, os pontos-chave e as tarefas na Central de ações.',
          },
          {
            title: 'Pergunte e exporte',
            whyItMatters: 'Faça perguntas com o Ask Lyonesse e depois exporte as notas ou envie as ações ao app Lembretes da Apple.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que está abaixo vem da descrição na App Store, do histórico de versões ou do site do desenvolvedor; nada foi testado de forma independente.**',
        ],
        items: [
          '**Gravação no Apple Watch.** O app do Watch grava sozinho, então o iPhone não precisa estar por perto enquanto você grava. Quando o relógio volta ao alcance, o arquivo de áudio é transferido para o iPhone, que faz a transcrição e os resumos (desenvolvedor; versão 2.0.5; a PromptQuorum não testou o app do Watch).',
          '**Transcrição.** Transcrição ao vivo com rótulos de falante em 15 idiomas; as notas da versão 2.0.4 citam legendas traduzidas ao vivo, vocabulário personalizado e uma visualização literal limpa. Segundo o desenvolvedor, as legendas ao vivo levam cerca de 7 segundos para começar.',
          '**Resumos e tarefas.** Resumos com IA, pontos-chave e decisões, além de uma Central de ações que extrai tarefas, responsáveis e prazos.',
          '**Ask Lyonesse e chat com documentos.** Perguntas sobre notas, transcrições, PDFs, Word, Excel, PowerPoint e imagens, com citações e OCR no aparelho; as Pastas (antes Projetos) agrupam gravações e documentos.',
          '**Assistente de reuniões.** Vínculo com o calendário, legendas ao vivo, alertas de menção ao seu nome, atas redigidas por IA e ações enviadas ao app Lembretes da Apple; no Mac, grava o microfone e o áudio do sistema, então nenhum bot entra na chamada.',
          '**Ecossistema Apple.** Widgets, suporte a Siri e Atalhos (versão 2.0.1) e sincronização pelo iCloud, ativada por padrão e que pode ser desligada.',
          '**Planejamento e recuperação.** As versões 2.0.15 a 2.0.17 acrescentaram uma tela Hoje, adição rápida com lembretes, rascunho de e-mail de resumo, limpeza automática por pasta, modo fora do registro, registro de consentimento e recuperação de gravações se o app fechar antes de salvar (notas de versão).',
        ],
        note: 'Subpastas, formato de nota por pasta e instruções pontuais, anunciados abaixo pelo desenvolvedor, chegaram na versão 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'As medições do próprio desenvolvedor',
        content: [
          '**O desenvolvedor publica medições; as três usadas aqui são dele, e a PromptQuorum não reproduziu nenhuma.**',
          'No benchmark de fala, publicado em 15 de julho de 2026, o desenvolvedor comparou oito mecanismos no corpus inglês LibriSpeech, em um único Apple M2 Pro. Ele informa taxas de erro de palavras em fala limpa e mais ruidosa de 2.12% e 4.56% para o Apple SpeechAnalyzer e de 2.51% e 4.28% para o Parakeet TDT v3. Informa também que a versão 1.8.9 removeu o Whisper. A publicação afirma que cobre apenas inglês, fala lida de audiolivros e não reuniões, e uma só máquina.',
          'Uma [publicação posterior com reuniões reais](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html), de 20 de novembro de 2026, comparou os dois mecanismos em seis gravações de reuniões em inglês (3,5 horas) em um M2 Pro: 17,1% de erro de palavras no Parakeet Ultra contra 20,9% no mecanismo da Apple. O resultado vale só para o inglês.',
          'Na medição de envio de dados, o desenvolvedor reproduziu um trecho de reunião de 10 minutos em um Mac e registrou os bytes de rede por processo. Ele informa que o Lyonesse 2.0.4 enviou 0.02 MB durante a gravação, contra 115.7 MB do Notion AI Meeting Notes 7.39.0. A publicação se descreve como um autoteste do fabricante, em uma rede e em um dia, com dois de cinco apps planejados, só bytes e sem auditoria de segurança, e observa que o Lyonesse também baixou uma vez cerca de 18 MB de modelos de detecção de falantes e sincronizou cerca de 0.4 MB de texto de notas pelo iCloud.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, atualizada em 10 de novembro de 2026, o processamento é feito no aparelho e o áudio só sai dele se você ativar "Allow Apple servers" para um idioma sem modelo local.** O ajuste vem desativado; com ele, o serviço de fala da Apple processa o áudio segundo a política da Apple. Não é preciso conta.',
          'Alguns dados, porém, se movem. Segundo a política, eventos de uso (aberturas, uso de recursos, que uma gravação terminou e sua duração, erros, tipo de aparelho, sistema, idioma e versão) e relatórios de falhas vão para o Mixpanel, em servidores na UE, com um identificador aleatório e nunca com conteúdo; o Mixpanel usa o IP para estimar país e cidade. O RevenueCat confere as compras e os modelos são baixados do Hugging Face. Os rótulos de privacidade da App Store listam ID do dispositivo, interação com o produto e dados de falhas como coletados e não vinculados a você. Transcrições e resumos são sincronizados pelo iCloud por padrão (o áudio não), e isso pode ser desligado; o desenvolvedor diz que não vê esses dados. A política afirma que não há publicidade nem rastreamento entre apps.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do desenvolvedor, não resultados de auditoria, e o código-fonte não é publicado. A PromptQuorum não inspecionou o tráfego de rede do app. A política e os termos não citam nenhuma entidade jurídica nem endereço postal; a linha de copyright da App Store diz "Markovic Software, obrt za usluge" e os termos aplicam a lei croata.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'Josip Markovic, o desenvolvedor do Lyonesse, revisou o rascunho desta análise e enviou correções e a nota abaixo. Ela é apresentada como palavras do próprio desenvolvedor, não como avaliação editorial independente da PromptQuorum. Suas correções sobre idiomas, modelos, o gravador para Apple Watch, o padrão da sincronização, a análise de uso e o requisito de hardware estão aplicadas nesta análise:',
          '"Criei o Lyonesse porque queria notas de reunião sem um bot entrando na chamada e sem o meu áudio indo para o servidor de alguém. Tudo roda no aparelho: o modelo de fala da Apple ou o Parakeet para a transcrição, a Apple Intelligence ou um modelo aberto pequeno para os resumos. Quando medi, uma reunião de 10 minutos enviou 0.02 MB pelo Lyonesse, contra 115.7 MB pelas notas de reunião do Notion. Os próximos passos são o que os usuários pediram: subpastas, um formato de nota padrão por pasta e instruções de IA pontuais em uma nota."',
        ],
        note: '— Josip Markovic, desenvolvedor',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Estudantes e entrevistadores** que gravam aulas ou conversas e querem transcrição, resumo e biblioteca pesquisável sem conta.',
          '**Usuários de Mac com muitas chamadas** que querem notas sem que um bot entre na reunião.',
          '**Quem não gosta de assinaturas** e quer uma opção de compra vitalícia depois de testar a gravação gratuita.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão na prática.** A PromptQuorum não gravou nem transcreveu nada, então a qualidade da transcrição, a precisão dos rótulos de falante, a qualidade dos resumos e a cobertura dos 15 idiomas não são avaliadas.',
          '**Confiabilidade da gravação.** As notas de versão descrevem correções de gravações perdidas ou divididas quando o app fechava. A PromptQuorum não testou gravações longas ou interrompidas.',
          '**"Nada sai do seu aparelho."** Dados de uso e de falhas saem, e o ajuste opcional dos servidores da Apple envia áudio; os termos ainda dizem que as gravações nunca saem do aparelho. A PromptQuorum não inspecionou o tráfego de rede.',
          '**Hardware.** Segundo os termos, os modelos funcionam melhor em um iPhone 15 Pro ou posterior, iPad com chip M ou Mac com Apple silicon; a velocidade em aparelhos mais antigos não foi conferida.',
          '**Histórico.** A App Store mostrava nos EUA 7 avaliações, com média 3,6, em 20 de dezembro de 2026, e o app se chamou Inscribe até 3 de setembro de 2026.',
          '**Uso regulamentado.** A adequação para gravações médicas, jurídicas ou de outras áreas regulamentadas não foi avaliada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)', 'Plataformas': 'iPhone, iPad, Mac', 'Preço / licença': 'Pagamento único / código fechado', 'Diferença principal': 'Transcrição offline com rótulos de falante, texto ao vivo em 25 idiomas europeus; pagamento único em vez de assinatura' },
          { 'App': '[MacWhisper](/pt/power-local-llm/macwhisper-review)', 'Plataformas': 'macOS; iPhone, iPad (edição da App Store)', 'Preço / licença': 'Freemium / proprietário', 'Diferença principal': 'Transcrição local com Whisper e Parakeet, principalmente para Mac; a edição da App Store, Whisper Transcription, também roda no iPhone e no iPad' },
          { 'App': '[Meetily](/pt/power-local-llm/meetily-review)', 'Plataformas': 'macOS, Windows', 'Preço / licença': 'Freemium / MIT', 'Diferença principal': 'Notas de reunião de código aberto com transcrição local e resumos pelo Ollama; também roda no Windows' },
        ],
        note: 'Confirme o preço, a licença e as plataformas atuais de cada app na página dele antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso gravar só com o Apple Watch?',
            a: 'Sim, segundo o desenvolvedor: o app do Watch grava sozinho, e o iPhone não precisa estar por perto enquanto você grava. Quando o relógio volta ao alcance, o arquivo de áudio é transferido para o iPhone, onde acontecem a transcrição e os resumos. A PromptQuorum não testou o app do Watch.',
          },
          {
            q: 'Quanto o Lyonesse custa fora dos Estados Unidos?',
            a: 'Nas lojas da App Store conferidas em 20 de dezembro de 2026, os planos Mensal / Anual / Unlimited vitalício custavam 8,99 € / 34,99 € / 69,99 € na Alemanha, Espanha e França, ¥1.300 / ¥5.000 / ¥10.000 no Japão, ₩12.000 / ₩49.000 / ₩99.000 na Coreia do Sul, R$ 49,90 / R$ 199,90 / R$ 399,90 no Brasil, ¥58 / ¥198 / ¥398 na China e 34,99 / 129,99 / 249,99 SAR na Arábia Saudita.',
          },
          {
            q: 'Ele transcreve japonês, coreano ou chinês?',
            a: 'Sim, segundo o desenvolvedor, mas com o reconhecimento de fala da Apple, e não com o modelo Parakeet mais novo; os números de precisão dele em inglês não valem para esses idiomas.',
          },
          {
            q: 'Preciso de permissão para gravar uma reunião?',
            a: 'Os termos tornam você o único responsável por cumprir as leis de gravação que valem para você, que em alguns lugares exigem o consentimento de todos na chamada; o desenvolvedor não assume responsabilidade por violações.',
          },
          {
            q: 'Como funcionam as renovações e os reembolsos?',
            a: 'Segundo os termos, as assinaturas são renovadas automaticamente, a menos que sejam canceladas pelo menos 24 horas antes do fim do período nos ajustes do seu ID Apple; a compra vitalícia não tem cobranças recorrentes, e as compras são definitivas, salvo quando a lei exigir reembolso.',
          },
          {
            q: 'Existe versão para Windows ou Android?',
            a: 'Nenhuma é listada. O desenvolvedor também oferece um [transcritor web](https://transcribeoffline.app) gratuito e separado, que roda o Whisper no navegador; não é o app Lyonesse.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O Lyonesse é uma forma ampla e ativamente atualizada de ter transcrições, notas de reunião e chat com documentos no iPhone ou no Mac, e o app para Apple Watch pode gravar sozinho, com o iPhone fazendo a transcrição depois. Uma gravação gratuita permite testá-lo, e há uma compra vitalícia ao lado das assinaturas. Em contrapartida, tem código fechado, vem de um único desenvolvedor independente, exige um sistema operacional da série 26 e baseia as afirmações de privacidade e precisão nas medições do próprio desenvolvedor. Serve para quem tem hardware Apple recente, quer notas sem conta e pode testar primeiro a gravação gratuita; quem grava material sensível ou regulamentado deve ler a política de privacidade e conferir os ajustes de sincronização e dos servidores da Apple antes de confiar no app.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Lyonesse na App Store](https://apps.apple.com/br/app/id6754086711) — descrição, histórico de versões, requisitos, rótulos de privacidade e preços das compras no app por loja, conferidos em 20 de dezembro de 2026.',
          '[Site do Lyonesse](https://lyonesse.app) — lista de recursos, texto de preços e tabela comparativa, conferidos em 20 de dezembro de 2026.',
          '[Política de privacidade do Lyonesse](https://lyonesse.app/privacy.html) — coleta de dados e sincronização, atualizada pela última vez em 10 de novembro de 2026.',
          '[Termos do Lyonesse](https://lyonesse.app/terms.html) — assinaturas, reembolsos e consentimento para gravação, atualizados pela última vez em 26 de outubro de 2026.',
          '[Publicação do benchmark de fala](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [publicação sobre reuniões reais](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) e [publicação da medição de envio de dados](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — as medições do próprio desenvolvedor.',
          'E-mail do desenvolvedor à PromptQuorum, 26 de outubro de 2026 — correções sobre idiomas, modelos, o gravador do Watch, sincronização, análise de uso e requisitos, além da nota do desenvolvedor; não verificado de forma independente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — transcrição de fala offline para iPhone, iPad e Mac.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper e Parakeet no Mac.',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review) — notas de reunião de código aberto com modelos locais.',
          '[Análise do Castmates](/pt/power-local-llm/castmates-review) — um app de chat com personagens offline para iPhone, do mesmo vendedor na App Store.',
          '[Análise do Pajdo](/pt/power-local-llm/pajdo-review) — um companheiro do Apple Saúde do mesmo desenvolvedor, com as perguntas respondidas no iPhone.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a comparação de categoria à qual esta análise pertence.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA locais.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-ar.webp',
    title: 'مراجعة Lyonesse: تفريغ صوتي ومحاضر اجتماعات بالذكاء الاصطناعي دون اتصال على أجهزة Apple',
    seoTitle: 'مراجعة Lyonesse: تفريغ صوتي دون اتصال على iPhone وMac',
    intro:
      'Lyonesse تطبيق لأجهزة iPhone وiPad وMac يفرّغ التسجيلات صوتيًا ويلخّص الاجتماعات ويجيب عن الأسئلة حول ملاحظاتك ومستنداتك، ويقول المطوّر إن كل ذلك يعمل على الجهاز نفسه دون حساب. تنزيله مجاني مع تسجيل واحد مشمول، ثم يُباع باشتراك أو بشراء دائم لمرة واحدة. تستند هذه المراجعة إلى صفحة التطبيق في App Store و[موقع](https://lyonesse.app) المطوّر وسياسة الخصوصية والشروط وثلاثة منشورات قياس، وقد رُوجعت في 20 ديسمبر 2026؛ ولم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'مراجعة Lyonesse: تطبيق لـ iPhone وiPad وMac للتفريغ الصوتي ومحاضر الاجتماعات والدردشة مع المستندات دون اتصال. أول تسجيل مجاني وشراء دائم؛ لم نختبره.',
    twitterDescription:
      'مراجعة Lyonesse: تفريغ صوتي ومحاضر اجتماعات ودردشة مع المستندات دون اتصال على iPhone وiPad وMac. السعر والخصوصية والمتطلبات وما لا تؤكده المصادر.',
    audience:
      'مستخدمو iPhone وMac الذين يريدون تفريغًا صوتيًا ومحاضر اجتماعات خاصة، ويحتاجون إلى معرفة ما تؤكده المصادر وما يكتفي المطوّر بادعائه وكم تبلغ التكلفة.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Lyonesse',
    targetKeywords: [
      'مراجعة lyonesse',
      'lyonesse ai transcript and chat',
      'تطبيق تفريغ صوتي بدون إنترنت iphone',
      'تطبيق محاضر اجتماعات خاص mac',
      'تفريغ صوتي بالذكاء الاصطناعي على الجهاز',
      'محاضر اجتماعات بالذكاء الاصطناعي بدون إنترنت',
      'الدردشة مع ملفات pdf بدون إنترنت iphone',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse (الإصدار 2.0.26، حُدِّث في 19 ديسمبر 2026) تطبيق ذكاء اصطناعي دون اتصال للتفريغ الصوتي ومحاضر الاجتماعات على iPhone وiPad وMac وApple Watch.** يقول المطوّر إن التسجيلات والمستندات تُعالَج على الجهاز دون حساب.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Lyonesse فعلًا دون اتصال على iPhone وMac؟',
        answer:
          'وفق المطوّر، نعم: بعد تنزيل نماذج الكلام والذكاء الاصطناعي تعمل التسجيلات والتفريغ والملخصات والأسئلة في وضع الطيران. والاستثناء إعداد اختياري متوقف افتراضيًا يتيح لخوادم Apple تفريغ اللغات التي لا يتوفر لها نموذج على الجهاز.',
        bullets: [
          'يسجّل على Apple Watch بمفرده، وiPhone خارج النطاق؛ ينتقل ملف الصوت إلى iPhone لاحقًا، ويتولى iPhone التفريغ الصوتي والملخصات.',
          'تفريغ مباشر مع تسمية المتحدثين بـ 15 لغة؛ تستخدم اللغات الأوروبية NVIDIA Parakeet افتراضيًا، وغيرها تعرّف الكلام من Apple (المطوّر).',
          'ملخصات ونقاط رئيسية ومركز إجراءات (Action Center) يسرد المهام ومسؤوليها ومواعيدها.',
          'يجيب Ask Lyonesse عن الأسئلة عبر الملاحظات والنصوص المفرَّغة وملفات PDF والصور مع الاستشهاد بالمصادر.',
          'على Mac يسجّل الميكروفون وصوت النظام، فلا ينضم أي بوت اجتماعات إلى المكالمة.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Lyonesse؟', anchor: 'what-is-lyonesse' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'Lyonesse في لمحة', anchor: 'at-a-glance' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'قياسات المطوّر نفسه', anchor: 'maker-measurements' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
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
            text: 'Lyonesse تطبيق مغلق المصدر لمنصات Apple يسجّل الصوت والمستندات أو يستورده ويفرّغه ويلخّصه ويجيب عن الأسئلة حوله دون حساب.',
          },
          {
            type: 'plain-terms',
            text: 'تسجّل محاضرة أو اجتماعًا، أو تستورد ملفًا، فتحصل على نص مفرَّغ مع المتحدثين وملخص وقائمة مهام؛ ثم تسأل التطبيق عن كل ما حفظته.',
          },
        ],
        items: [
          'Apple Watch: يسجّل بمفرده، فلا يلزم وجود iPhone بالقرب منه؛ وعندما تعود الساعة إلى النطاق ينتقل الصوت إلى iPhone الذي يفرّغه ويلخّصه (المطوّر).',
          'الصيانة: صدر الإصدار 2.0.26 في 19 ديسمبر 2026 بعد تحديثات متكررة، لذا لا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: مجاني مع تسجيل واحد؛ وبعده اشتراك شهري أو سنوي أو شراء دائم لمرة واحدة.',
          'المتطلبات: iOS أو iPadOS أو macOS الإصدار 26.0 أو أحدث؛ ويعمل الذكاء الاصطناعي على الجهاز بأفضل صورة على عتاد Apple الحديث.',
          'المطوّر: مطوّر مستقل، وبلا شيفرة مصدرية منشورة؛ والبائع نفسه في App Store يبيع أيضًا [Castmates](/ar/power-local-llm/castmates-review).',
          'الدليل: أرقام الدقة والخصوصية هي قياسات المطوّر نفسه، لا اختبارات مستقلة.',
          'مراجعة المطوّر: راجع Josip Markovic، مطوّر التطبيق، هذه الصفحة في 26 أكتوبر 2026 وقدّم تصحيحات وملاحظة (انظر «من مطوّر التطبيق»).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum التطبيق ولم تسجّل به ولم تقِس أداءه، لذا لا تقيّم المراجعة جودة التفريغ ولا جودة الملخصات.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'ما هو Lyonesse؟',
        content: [
          '**Lyonesse تطبيق لمنصات Apple يسجّل الصوت أو يستورده ويفرّغه ويلخّصه ويتيح لك طرح أسئلة حول ملاحظاتك وملفات PDF وملفات Office والصور، وكل ذلك موصوف بأنه يعمل على الجهاز.** يدرجه متجر App Store الأمريكي باسم "Transcribe Offline: Lyonesse" ضمن فئة الإنتاجية، والبائع Josip Markovic (حقوق النشر "Markovic Software, obrt za usluge")؛ ولا يذكر الموقع ولا سياسة الخصوصية ولا الشروط أي شخص أو شركة. ظهرت صفحة التطبيق لأول مرة في 31 أكتوبر 2025، وغيّر الإصدار 2.0.1 في 3 سبتمبر 2026 اسم التطبيق من Inscribe إلى Lyonesse.',
          'يختلف اسم التطبيق في App Store من متجر لآخر، فهو مثلًا "KI Transkription: Lyonesse" في ألمانيا و"オフライン文字起こし: Lyonesse" في اليابان؛ وهو التطبيق نفسه.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'كيف تحصل عليه',
        content: [
          '**Lyonesse متاح للتنزيل من App Store على iPhone وiPad وMac؛ ولا توجد نسخة مدرجة من التطبيق لـ Android أو Windows.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          { 'الخيار': 'iPhone وiPad', 'مصدر الحصول عليه': '[Lyonesse على App Store](https://apps.apple.com/sa/app/id6754086711)، مجاني مع شراء داخل التطبيق' },
          { 'الخيار': 'Mac', 'مصدر الحصول عليه': 'صفحة App Store نفسها، macOS 26.0 أو أحدث وفق الصفحة' },
          { 'الخيار': 'Apple Watch', 'مصدر الحصول عليه': 'تطبيق تسجيل، watchOS 11.0 أو أحدث؛ يسجّل بمفرده دون الحاجة إلى وجود iPhone بالقرب منه، وينقل الصوت إلى iPhone عند العودة إلى النطاق؛ أُضيف في الإصدار 2.0.5' },
          { 'الخيار': 'الخيارات المدفوعة', 'مصدر الحصول عليه': 'شهري $7.99 أو سنوي $29.99 أو دائم $59.99 (المتجر الأمريكي)' },
          { 'الخيار': 'الموقع', 'مصدر الحصول عليه': '[lyonesse.app](https://lyonesse.app)' },
          { 'الخيار': 'سياسة الخصوصية', 'مصدر الحصول عليه': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { 'الخيار': 'الشروط', 'مصدر الحصول عليه': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { 'الخيار': 'الشيفرة المصدرية', 'مصدر الحصول عليه': 'غير منشورة' },
        ],
        note: 'الإصدار الذي رُوجع: 2.0.26، صدر في 19 ديسمبر 2026 وفق App Store؛ وحجم التطبيق 78.2 MB قبل تنزيل النماذج. يشمل التنزيل المجاني تسجيلًا واحدًا بجميع الميزات. الأسعار من المتجر الأمريكي ولم تتغير عند التحقق في 20 ديسمبر 2026 وتختلف حسب البلد. لم تثبّت PromptQuorum نسختي Mac وWatch.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse في لمحة',
        columns: ['السمة', 'Lyonesse'],
        rows: [
          { 'السمة': 'المنصة', 'Lyonesse': 'iPhone وiPad وMac؛ ويسجّل Apple Watch بمفرده' },
          { 'السمة': 'Apple Watch', 'Lyonesse': 'مسجّل مستقل؛ ويتولى iPhone تفريغ الصوت المنقول وتلخيصه' },
          { 'السمة': 'السعر', 'Lyonesse': 'أول تسجيل مجاني؛ اشتراك أو شراء دائم' },
          { 'السمة': 'الرخصة', 'Lyonesse': 'ملكية خاصة، مغلق المصدر' },
          { 'السمة': 'مكان التشغيل', 'Lyonesse': 'على الجهاز؛ تُنزَّل النماذج مرة واحدة' },
          { 'السمة': 'اللغات', 'Lyonesse': '15 لغة للتفريغ الصوتي؛ والتطبيق نفسه مترجم إلى 14' },
          { 'السمة': 'التفريغ الفوري', 'Lyonesse': 'نعم؛ تفريغ وترجمة نصية مباشرة' },
          { 'السمة': 'تسمية المتحدثين', 'Lyonesse': 'نعم' },
          { 'السمة': 'يعمل بالمعالج فقط', 'Lyonesse': 'غير مذكور؛ عتاد Apple فقط' },
          { 'السمة': 'خادم API محلي', 'Lyonesse': 'غير مذكور' },
        ],
        note: 'تتبع السمات مقارنة تحويل الكلام إلى نص المستخدمة في دليل برامج LLM المحلية. غياب التصريح في الموقع يعني أن الأمر غير معروف، لا أنه غير مدعوم.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحدد App Store الإصدار 26.0 من iOS وiPadOS وmacOS حدًا أدنى، ويقول المطوّر إن الذكاء الاصطناعي على الجهاز يعمل بأفضل صورة على عتاد Apple الحديث.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          { 'البند': 'نظام التشغيل', 'ما تقوله المصادر': 'iOS وiPadOS وmacOS وvisionOS الإصدار 26.0 أو أحدث؛ وwatchOS 11.0 لتطبيق Watch (App Store)' },
          { 'البند': 'أفضل عتاد', 'ما تقوله المصادر': 'iPhone 15 Pro أو أحدث، وiPad بمعالج من سلسلة M، وMac بمعالج Apple silicon (موقع المطوّر)' },
          { 'البند': 'محرّكات الذكاء الاصطناعي', 'ما تقوله المصادر': 'التفريغ الصوتي: منذ الإصدار 2.0.18 أصبح NVIDIA Parakeet Ultra المحرّك الافتراضي للغات الأوروبية الـ 25 التي يغطيها؛ أما غيرها، ومنها اليابانية والكورية والصينية، فتستخدم تعرّف الكلام من Apple، وهو أيضًا الخيار الاحتياطي. تسمية المتحدثين: نماذج تمييز المتحدثين المفتوحة في FluidAudio. الملخصات والدردشة: Apple Intelligence حيث يتوفر، وإلا نموذج Qwen3 مفتوح (0.6B أو 1.7B أو 4B، بدقة 4-bit، من مستودعات mlx-community على Hugging Face) يعمل على MLX. فهم الصور: Qwen2-VL 2B بالطريقة نفسها (المطوّر)' },
          { 'البند': 'Apple Intelligence', 'ما تقوله المصادر': 'غير مطلوب: ففي غيابه تستخدم الملخصات والدردشة النموذج المحلي القابل للتنزيل (المطوّر؛ وتقول الشروط المحدَّثة في 26 أكتوبر 2026 الأمر نفسه)' },
          { 'البند': 'تنزيل النماذج', 'ما تقوله المصادر': 'مطلوب مرة واحدة ويُنزَّل في الخلفية؛ يقدّر المطوّر حجم نموذج الكلام بنحو 470 MB ونماذج تسمية المتحدثين بنحو 18 MB. وحتى ذلك يُستخدم تعرّف Apple' },
          { 'البند': 'الذاكرة', 'ما تقوله المصادر': 'لا يرد أي رقم لذاكرة RAM في أي مصدر' },
        ],
        note: 'صفحة App Store هي التي تحدد إن كان التطبيق سيُثبَّت؛ ولا يذكر موقع المطوّر أي إصدار لنظام التشغيل.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع الخطوات وصف المطوّر نفسه؛ ولم تنفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق ونزّل النماذج',
            whyItMatters: 'ثبّت Lyonesse من App Store ودعه ينزّل نماذج الكلام والذكاء الاصطناعي مرة واحدة.',
          },
          {
            title: 'سجّل أو استورد',
            whyItMatters: 'سجّل على iPhone أو Mac أو Apple Watch، أو استورد ملفات الصوت والفيديو وPDF وWord وExcel وPowerPoint والصور.',
          },
          {
            title: 'راجع الملاحظات',
            whyItMatters: 'اقرأ النص المفرَّغ مع تسمية المتحدثين والملخص والنقاط الرئيسية والمهام في Action Center.',
          },
          {
            title: 'اسأل وصدّر',
            whyItMatters: 'اطرح أسئلتك عبر Ask Lyonesse، ثم صدّر الملاحظات أو أرسل بنود الإجراءات إلى تطبيق Apple Reminders.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره وصف App Store أو سجل إصداراته أو موقع المطوّر؛ ولم يُختبر أي منها اختبارًا مستقلًا.**',
        ],
        items: [
          '**التسجيل على Apple Watch.** يسجّل تطبيق Watch بمفرده، فلا يلزم وجود iPhone بالقرب منك أثناء التسجيل. وعندما تعود الساعة إلى النطاق ينتقل ملف الصوت إلى iPhone الذي يتولى التفريغ الصوتي والملخصات (المطوّر؛ الإصدار 2.0.5؛ ولم تختبر PromptQuorum تطبيق Watch).',
          '**التفريغ الصوتي.** تفريغ مباشر مع تسمية المتحدثين بـ 15 لغة؛ وتذكر ملاحظات الإصدار 2.0.4 الترجمة النصية المباشرة والمفردات المخصصة والعرض الحرفي النظيف. ويقول المطوّر إن الترجمة المباشرة تبدأ بعد نحو 7 ثوانٍ.',
          '**الملخصات والمهام.** ملخصات بالذكاء الاصطناعي ونقاط رئيسية وقرارات، إضافة إلى Action Center الذي يستخرج المهام ومسؤوليها ومواعيدها.',
          '**Ask Lyonesse والدردشة مع المستندات.** أسئلة عبر الملاحظات والنصوص المفرَّغة وملفات PDF وWord وExcel وPowerPoint والصور، مع استشهادات وتعرّف ضوئي على الحروف (OCR) على الجهاز؛ وتجمع المجلدات (Projects سابقًا) التسجيلات والمستندات.',
          '**مساعد الاجتماعات.** ربط بالتقويم وترجمة نصية مباشرة وتنبيهات عند ذكر اسمك ومحاضر مصوغة بالذكاء الاصطناعي وبنود إجراءات تُرسل إلى Apple Reminders؛ وعلى Mac يسجّل الميكروفون وصوت النظام، فلا ينضم أي بوت إلى المكالمة.',
          '**منظومة Apple.** أدوات (Widgets) ودعم Siri وShortcuts (الإصدار 2.0.1) ومزامنة iCloud المفعّلة افتراضيًا والقابلة للإيقاف.',
          '**التخطيط والاستعادة.** أضافت الإصدارات من 2.0.15 إلى 2.0.17 شاشة اليوم وإضافة سريعة مع تذكيرات ومسودة بريد ملخِّصة ومسحًا تلقائيًا لكل مجلد ووضعًا خارج التسجيل وسجل موافقات واستعادة التسجيلات إذا أُغلق التطبيق قبل الحفظ (ملاحظات الإصدار).',
        ],
        note: 'وصلت المجلدات الفرعية وصيغة الملاحظة لكل مجلد والتعليمات لمرة واحدة، التي يعلن عنها المطوّر أدناه، في الإصدار 2.0.8.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: 'قياسات المطوّر نفسه',
        content: [
          '**ينشر المطوّر قياساته؛ والثلاثة المستخدمة هنا من إعداده، ولم تعد PromptQuorum إنتاج أي منها.**',
          'في اختبار الكلام المنشور في 15 يوليو 2026، قارن المطوّر ثمانية محرّكات على مجموعة LibriSpeech الإنجليزية على جهاز Apple M2 Pro واحد. ويورد معدلات خطأ الكلمات على الكلام النظيف والأكثر ضجيجًا: 2.12% و4.56% لـ Apple SpeechAnalyzer، و2.51% و4.28% لـ Parakeet TDT v3. ويذكر أيضًا أن الإصدار 1.8.9 أزال Whisper. وينص المنشور على أنه يغطي الإنجليزية فقط، وكلامًا مقروءًا من كتب صوتية لا اجتماعات، وجهازًا واحدًا.',
          'قارن [منشور لاحق عن اجتماعات حقيقية](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) بتاريخ 20 نوفمبر 2026 المحرّكين على ستة تسجيلات اجتماعات بالإنجليزية (3.5 ساعات) على جهاز M2 Pro: معدل خطأ الكلمات 17.1% لـ Parakeet Ultra مقابل 20.9% لمحرّك Apple. النتيجة تخص الإنجليزية فقط.',
          'في قياس الرفع، شغّل المطوّر مقطع اجتماع مدته 10 دقائق على جهاز Mac واحد وسجّل بايتات الشبكة لكل عملية. ويورد أن Lyonesse 2.0.4 أرسل 0.02 MB أثناء التسجيل، مقابل 115.7 MB لـ Notion AI Meeting Notes 7.39.0. ويصف المنشور نفسه بأنه اختبار ذاتي من المطوّر على شبكة واحدة في يوم واحد، مع تطبيقين من خمسة مخططة، وللبايتات فقط ودون تدقيق أمني، ويشير إلى أن Lyonesse نزّل أيضًا نحو 18 MB من نماذج اكتشاف المتحدثين مرة واحدة وزامن نحو 0.4 MB من نص الملاحظات عبر iCloud.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول سياسة الخصوصية، المحدَّثة آخر مرة في 10 نوفمبر 2026، إن المعالجة تتم على الجهاز وإن الصوت لا يغادره إلا إذا فعّلت "Allow Apple servers" للغة لا يتوفر لها نموذج على الجهاز.** الإعداد متوقف افتراضيًا، وعند تفعيله تعالج خدمة الكلام من Apple الصوت وفق سياسة Apple. لا يلزم حساب.',
          'لكن بعض البيانات تنتقل. وفق السياسة، تُرسل أحداث الاستخدام (مرات الفتح واستخدام الميزات وانتهاء تسجيل ومدته والأخطاء ونوع الجهاز والنظام واللغة وإصدار التطبيق) وتقارير الأعطال إلى Mixpanel على خوادم في الاتحاد الأوروبي بمعرّف عشوائي دون أي محتوى؛ ويستخدم Mixpanel عنوان IP لتقدير البلد والمدينة. يتحقق RevenueCat من المشتريات، وتُنزَّل النماذج من Hugging Face. وتدرج ملصقات الخصوصية في App Store معرّف الجهاز والتفاعل مع المنتج وبيانات الأعطال بوصفها تُجمع وغير مرتبطة بك. تُزامَن النصوص المفرَّغة والملخصات عبر iCloud افتراضيًا (دون الصوت) ويمكن إيقاف ذلك؛ ويقول المطوّر إنه لا يستطيع الاطلاع على هذه البيانات. وتنص السياسة على عدم وجود إعلانات أو تتبّع عبر التطبيقات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر وليست نتائج تدقيق، والشيفرة المصدرية غير منشورة. لم تفحص PromptQuorum حركة الشبكة الصادرة عن التطبيق. ولا تذكر السياسة ولا الشروط أي كيان قانوني أو عنوان بريدي؛ ويرد في سطر حقوق النشر في App Store "Markovic Software, obrt za usluge"، وتطبّق الشروط القانون الكرواتي.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مطوّر التطبيق',
        content: [
          'راجع Josip Markovic، مطوّر Lyonesse، مسودة هذه المراجعة وأرسل تصحيحات والملاحظة أدناه. وهي معروضة بوصفها كلام المطوّر نفسه، لا بوصفها تقييمًا تحريريًا مستقلًا من PromptQuorum. وقد طُبّقت في هذه المراجعة تصحيحاته بشأن اللغات والنماذج وتطبيق التسجيل على Apple Watch والإعداد الافتراضي للمزامنة والتحليلات ومتطلب العتاد:',
          '«بنيت Lyonesse لأنني أردت محاضر اجتماعات دون أن ينضم بوت إلى المكالمة ودون أن يذهب صوتي إلى خادم أحد. كل شيء يعمل على الجهاز: نموذج الكلام من Apple أو Parakeet للتفريغ الصوتي، وApple Intelligence أو نموذج مفتوح صغير للملخصات. وعندما قِستُه، أرسل اجتماع مدته 10 دقائق 0.02 MB من Lyonesse مقابل 115.7 MB من ملاحظات الاجتماعات في Notion. والخطوة التالية هي ما طلبه المستخدمون: مجلدات فرعية، وصيغة ملاحظة افتراضية لكل مجلد، وتعليمات ذكاء اصطناعي لمرة واحدة على ملاحظة.»',
        ],
        note: '— Josip Markovic، مطوّر التطبيق',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الطلاب ومُجرو المقابلات** الذين يسجّلون محاضرات أو محادثات ويريدون نصًا مفرَّغًا وملخصًا ومكتبة قابلة للبحث دون حساب.',
          '**مستخدمو Mac الكثيرو المكالمات** الذين يريدون ملاحظات دون انضمام بوت إلى الاجتماع.',
          '**المشترون الذين لا يحبون الاشتراكات** ويريدون خيار شراء دائم بعد تجربة التسجيل المجاني.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة عمليًا.** لم تسجّل PromptQuorum أو تفرّغ أي شيء، لذا لم تُقيَّم جودة النص المفرَّغ ولا دقة تسمية المتحدثين ولا جودة الملخصات ولا تغطية اللغات الخمس عشرة كلها.',
          '**موثوقية التسجيل.** تذكر ملاحظات الإصدار إصلاحات لتسجيلات ضاعت أو انقسمت عند إغلاق التطبيق. ولم تختبر PromptQuorum التسجيلات الطويلة أو المتقطعة.',
          '**«لا شيء يغادر جهازك».** بيانات الاستخدام والأعطال تغادره، وإعداد خوادم Apple الاختياري يرسل الصوت؛ وما زالت الشروط تقول إن التسجيلات لا تغادر الجهاز. ولم تفحص PromptQuorum حركة الشبكة.',
          '**العتاد.** وفق الشروط تعمل النماذج بأفضل صورة على iPhone 15 Pro أو أحدث أو iPad بمعالج M أو Mac بمعالج Apple silicon؛ ولم تُفحص السرعة على الأجهزة الأقدم.',
          '**السجل العملي.** أظهر App Store الأمريكي في 20 ديسمبر 2026 سبعة تقييمات بمتوسط 3.6، وحمل التطبيق اسم Inscribe حتى 3 سبتمبر 2026.',
          '**الاستخدام المنظَّم.** لم تُقيَّم مدى ملاءمته للتسجيل الطبي أو القانوني أو غيره من المجالات المنظَّمة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          { 'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)', 'المنصات': 'iPhone وiPad وMac', 'السعر / الرخصة': 'دفعة واحدة / مغلق المصدر', 'الفرق الأبرز': 'تفريغ صوتي دون اتصال مع تسمية المتحدثين، نص مباشر بـ 25 لغة أوروبية؛ شراء لمرة واحدة بدل الاشتراك' },
          { 'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)', 'المنصات': 'macOS؛ iPhone وiPad (إصدار App Store)', 'السعر / الرخصة': 'مجاني جزئيًا / ملكية خاصة', 'الفرق الأبرز': 'تفريغ محلي عبر Whisper وParakeet، موجّه أساسًا إلى Mac؛ ويعمل إصدار App Store باسم Whisper Transcription على iPhone وiPad أيضًا' },
          { 'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)', 'المنصات': 'macOS وWindows', 'السعر / الرخصة': 'مجاني جزئيًا / MIT', 'الفرق الأبرز': 'محاضر اجتماعات مفتوحة المصدر بتفريغ محلي وملخصات عبر Ollama؛ ويعمل على Windows أيضًا' },
        ],
        note: 'تحقّق من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته الخاصة قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني التسجيل باستخدام Apple Watch وحدها؟',
            a: 'نعم، وفق المطوّر: يسجّل تطبيق Watch بمفرده، ولا يلزم وجود iPhone بالقرب منك أثناء التسجيل. وعندما تعود الساعة إلى النطاق ينتقل ملف الصوت إلى iPhone، حيث يجري التفريغ الصوتي والتلخيص. ولم تختبر PromptQuorum تطبيق Watch.',
          },
          {
            q: 'كم يكلّف Lyonesse خارج الولايات المتحدة؟',
            a: 'في متاجر App Store التي رُوجعت في 20 ديسمبر 2026، كانت أسعار الاشتراك الشهري / السنوي / Unlimited الدائم 8.99 € / 34.99 € / 69.99 € في ألمانيا وإسبانيا وفرنسا، و¥1,300 / ¥5,000 / ¥10,000 في اليابان، و₩12,000 / ₩49,000 / ₩99,000 في كوريا الجنوبية، وR$ 49.90 / R$ 199.90 / R$ 399.90 في البرازيل، و¥58 / ¥198 / ¥398 في الصين، و34.99 / 129.99 / 249.99 SAR في السعودية.',
          },
          {
            q: 'هل يفرّغ اليابانية أو الكورية أو الصينية؟',
            a: 'نعم وفق المطوّر، لكن بتعرّف الكلام من Apple لا بنموذج Parakeet الأحدث؛ ولا تنطبق أرقام دقته بالإنجليزية على هذه اللغات.',
          },
          {
            q: 'هل أحتاج إلى إذن لتسجيل اجتماع؟',
            a: 'تجعلك الشروط وحدك مسؤولًا عن الالتزام بقوانين التسجيل السارية عليك، والتي تشترط في بعض الأماكن موافقة جميع المشاركين في المكالمة؛ ولا يقبل المطوّر أي مسؤولية عن المخالفات.',
          },
          {
            q: 'كيف يعمل التجديد واسترداد المبالغ؟',
            a: 'وفق الشروط، تتجدد الاشتراكات تلقائيًا ما لم تُلغَ قبل 24 ساعة على الأقل من نهاية المدة في إعدادات Apple ID، وليس على الشراء الدائم أي رسوم متكررة، والمشتريات نهائية إلا حيث يوجب القانون استرداد المبلغ.',
          },
          {
            q: 'هل توجد نسخة لـ Windows أو Android؟',
            a: 'لا توجد نسخة مدرجة. ويقدّم المطوّر أيضًا [أداة تفريغ على الويب](https://transcribeoffline.app) مجانية ومنفصلة تشغّل Whisper في المتصفح؛ وهي ليست تطبيق Lyonesse.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Lyonesse وسيلة واسعة ومحدَّثة باستمرار للحصول على نصوص مفرَّغة ومحاضر اجتماعات ودردشة مع المستندات على iPhone أو Mac، ويستطيع تطبيقه على Apple Watch التسجيل بمفرده على أن يتولى iPhone التفريغ الصوتي لاحقًا. يتيح لك تسجيل مجاني تجربته، ويوجد خيار شراء دائم إلى جانب الاشتراكات. في المقابل، هو مغلق المصدر، ويأتي من مطوّر مستقل واحد، ويتطلب نظام تشغيل من سلسلة 26، ويقيم ادعاءاته عن الخصوصية والدقة على قياسات المطوّر نفسه. يناسب من يملكون عتاد Apple حديثًا ويريدون ملاحظات دون حساب ويمكنهم تجربة التسجيل المجاني أولًا؛ أما من يسجّلون مواد حساسة أو خاضعة للتنظيم فعليهم قراءة سياسة الخصوصية والتحقق من إعدادي المزامنة وخوادم Apple قبل الاعتماد عليه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Lyonesse على App Store](https://apps.apple.com/sa/app/id6754086711) — الوصف وسجل الإصدارات والمتطلبات وملصقات الخصوصية وأسعار الشراء داخل التطبيق لكل متجر، رُوجعت في 20 ديسمبر 2026.',
          '[موقع Lyonesse](https://lyonesse.app) — قائمة الميزات ونص التسعير وجدول المقارنة، رُوجع في 20 ديسمبر 2026.',
          '[سياسة خصوصية Lyonesse](https://lyonesse.app/privacy.html) — جمع البيانات والمزامنة، آخر تحديث في 10 نوفمبر 2026.',
          '[شروط Lyonesse](https://lyonesse.app/terms.html) — الاشتراكات واسترداد المبالغ وموافقة التسجيل، آخر تحديث في 26 أكتوبر 2026.',
          '[منشور اختبار الكلام](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html) و[منشور الاجتماعات الحقيقية](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html) و[منشور قياس الرفع](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — قياسات المطوّر نفسه.',
          'رسالة بريد إلكتروني من المطوّر إلى PromptQuorum، 26 أكتوبر 2026 — تصحيحات بشأن اللغات والنماذج وتطبيق التسجيل على Watch والمزامنة والتحليلات والمتطلبات، إضافة إلى ملاحظة المطوّر؛ لم يجرِ التحقق منها بصورة مستقلة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تحويل الكلام إلى نص دون اتصال على iPhone وiPad وMac.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي عبر Whisper وParakeet على Mac.',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — محاضر اجتماعات مفتوحة المصدر بنماذج محلية.',
          '[مراجعة Castmates](/ar/power-local-llm/castmates-review) — تطبيق دردشة شخصيات دون اتصال على iPhone من البائع نفسه في App Store.',
          '[مراجعة Pajdo](/ar/power-local-llm/pajdo-review) — رفيق لتطبيق Apple Health من المطوّر نفسه، تُجاب أسئلته على iPhone.',
          '[مقارنة أدوات الصوت والكلام](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة الفئة التي تنتمي إليها هذه المراجعة.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-zh.webp',
    title: 'Lyonesse 评测：适用于 iPhone 和 Mac 的离线 AI 转录与会议笔记应用',
    seoTitle: 'Lyonesse 评测：iPhone/Mac 离线 AI 转录',
    intro:
      'Lyonesse 是一款适用于 iPhone、iPad 和 Mac 的应用，可转录录音、总结会议，并回答关于你的笔记和文档的问题；开发者表示这一切都在设备本机运行，无需账号。应用可免费下载并含一次录音，之后可订阅，也可一次性买断终身使用。本评测基于 2026年12月20日核对的 App Store 页面，以及开发者的[官网](https://lyonesse.app)、隐私政策、服务条款和三篇测量文章；PromptQuorum 未上手实测该应用。',
    metaDescription:
      'Lyonesse 评测：适用于 iPhone、iPad 和 Mac 的离线 AI 转录、会议笔记与文档对话应用。首次录音免费，可选终身买断；PromptQuorum 未实测。',
    twitterDescription:
      'Lyonesse 评测：适用于 iPhone、iPad 和 Mac 的离线转录、会议笔记与文档对话。价格、隐私、运行要求，以及来源未能证实的内容。',
    audience:
      '希望获得私密转录和会议笔记的 iPhone 与 Mac 用户，需要了解来源证实了什么、哪些只是开发者的说法，以及费用是多少。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'lyonesse 评测',
    targetKeywords: [
      'lyonesse 评测',
      'lyonesse ai transcript and chat',
      'iphone 离线转录 app',
      'mac 私密会议笔记 app',
      '端侧 ai 转录',
      '离线 ai 会议笔记',
      'iphone 离线 pdf 对话',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse（版本 2.0.26，2026年12月19日更新）是一款适用于 iPhone、iPad、Mac 和 Apple Watch 的离线 AI 转录与会议笔记应用。**开发者表示，录音和文档在设备本机处理，无需账号。',
    quickAnswerTop: {
      zh: {
        question: 'Lyonesse 真的能在 iPhone 和 Mac 上离线使用吗？',
        answer:
          '按开发者的说法，可以：语音和 AI 模型下载完成后，录音、转录、摘要和提问在飞行模式下也能使用。例外是一个默认关闭的可选设置：对没有本机模型的语言，可让 Apple 服务器转录。',
        bullets: [
          '可在 Apple Watch 上独立录音，iPhone 不在连接范围内也行；音频文件稍后传输到 iPhone，由 iPhone 完成转录和摘要。',
          '实时转录并标注说话人，支持 15 种语言；欧洲语言默认使用 NVIDIA Parakeet，中文等其他语言使用 Apple 语音识别（开发者）。',
          '生成摘要、要点，并通过 Action Center 列出任务、负责人和截止日期。',
          'Ask Lyonesse 可跨笔记、转录文本、PDF 和图片回答问题，并附带引用。',
          '在 Mac 上可录制麦克风和系统音频，因此无需会议机器人加入通话。',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Lyonesse 是什么？', anchor: 'what-is-lyonesse' },
      { label: '获取方式', anchor: 'get-it' },
      { label: 'Lyonesse 一览', anchor: 'at-a-glance' },
      { label: '运行要求', anchor: 'requirements' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: '开发者自己的测量', anchor: 'maker-measurements' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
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
            text: 'Lyonesse 是一款闭源的苹果平台应用，可录制或导入音频和文档，对其进行转录和总结，并在无需账号的情况下回答相关问题。',
          },
          {
            type: 'plain-terms',
            text: '你录下一场讲座或会议，或导入一个文件，就能得到带说话人的转录文本、摘要和任务清单；之后还可以向应用询问你保存的所有内容。',
          },
        ],
        items: [
          'Apple Watch：可独立录音，因此 iPhone 不必在身边；手表回到连接范围后，音频会传输到 iPhone，由 iPhone 转录并生成摘要（开发者）。',
          '维护状态：版本 2.0.26 于 2026年12月19日发布，更新频繁，因此无需显示项目停更警告。',
          '费用：免费下载并含一次录音；之后可选月付或年付订阅，或一次性买断终身使用。',
          '运行要求：iOS、iPadOS 或 macOS 26.0 及以上；端侧 AI 在较新的 Apple 硬件上效果最好。',
          '开发者：一位独立开发者，未公开源代码；该 App Store 销售者还发布了 [Castmates](/zh/power-local-llm/castmates-review)。',
          '证据：准确率和隐私方面的数据是开发者自己的测量结果，并非独立测试。',
          '开发者审阅：开发者 Josip Markovic 于 2026年10月26日审阅了本页，并提供了更正和一段说明（见“来自开发者”）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、录音或跑分测试该应用，因此不评价转录和摘要的质量。',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'Lyonesse 是什么？',
        content: [
          '**Lyonesse 是一款苹果平台应用，可录制或导入音频，对其转录和总结，并让你就笔记、PDF、Office 文件和照片提问，据称这一切都在设备本机运行。**它在中国区 App Store 上的名称为“离线录音转文字·AI 笔记：Lyonesse”，归入“效率”类别，销售者为 Josip Markovic（版权信息为“Markovic Software, obrt za usluge”）；官网、隐私政策和服务条款都没有列出任何个人或公司名称。该应用于 2025年10月31日首次上架，2026年9月3日发布的 2.0.1 版将应用名称从 Inscribe 改为 Lyonesse。',
          'App Store 上的应用名称因地区而异，例如美国为“Transcribe Offline: Lyonesse”，日本为“オフライン文字起こし: Lyonesse”；它们是同一款应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**Lyonesse 通过 App Store 下载，适用于 iPhone、iPad 和 Mac；该应用未列出 Android 或 Windows 版本。**',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': 'iPhone 和 iPad', '获取方式': '[App Store 上的 Lyonesse](https://apps.apple.com/cn/app/id6754086711)，免费下载，含 App 内购买' },
          { '选项': 'Mac', '获取方式': '同一个 App Store 条目，据页面标注需 macOS 26.0 及以上' },
          { '选项': 'Apple Watch', '获取方式': '录音应用，需 watchOS 11.0 及以上；无需 iPhone 在身边即可独立录音，手表回到连接范围后将音频传输到 iPhone；2.0.5 版新增' },
          { '选项': '付费选项', '获取方式': '月付 $7.99、年付 $29.99 或终身 $59.99（美国商店）' },
          { '选项': '官网', '获取方式': '[lyonesse.app](https://lyonesse.app)' },
          { '选项': '隐私政策', '获取方式': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { '选项': '服务条款', '获取方式': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { '选项': '源代码', '获取方式': '未公开' },
        ],
        note: '本次评测版本：2.0.26，据 App Store 于 2026年12月19日发布；下载模型前应用大小为 78.2 MB。免费下载包含一次可使用全部功能的录音。价格取自美国区，2026年12月20日核对时未变化，各国/地区有所不同。PromptQuorum 未安装 Mac 和 Watch 版本。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse 一览',
        columns: ['属性', 'Lyonesse'],
        rows: [
          { '属性': '平台', 'Lyonesse': 'iPhone、iPad、Mac；Apple Watch 可独立录音' },
          { '属性': 'Apple Watch', 'Lyonesse': '独立录音应用；由 iPhone 转录并总结传输过来的音频' },
          { '属性': '价格', 'Lyonesse': '首次录音免费；订阅或终身买断' },
          { '属性': '许可证', 'Lyonesse': '专有软件，闭源' },
          { '属性': '运行方式', 'Lyonesse': '在设备本机运行；模型仅下载一次' },
          { '属性': '语言', 'Lyonesse': '转录支持 15 种；应用界面翻译为 14 种' },
          { '属性': '实时转录', 'Lyonesse': '支持；实时转录和实时字幕' },
          { '属性': '说话人标签', 'Lyonesse': '支持' },
          { '属性': '仅 CPU 可用', 'Lyonesse': '未说明；仅限 Apple 硬件' },
          { '属性': '本地 API 服务器', 'Lyonesse': '未说明' },
        ],
        note: '这些属性与本地 LLM 软件目录中的语音转文字对比保持一致。官网未提及某项功能，表示未知，而不是不支持。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**App Store 标注的最低系统为 iOS、iPadOS 和 macOS 26.0；开发者称端侧 AI 在较新的 Apple 硬件上效果最好。**',
        ],
        columns: ['项目', '来源说明'],
        rows: [
          { '项目': '操作系统', '来源说明': 'iOS、iPadOS、macOS 和 visionOS 26.0 及以上；Watch 录音应用需 watchOS 11.0（App Store）' },
          { '项目': '推荐硬件', '来源说明': 'iPhone 15 Pro 或更新机型、搭载 M 系列芯片的 iPad、搭载 Apple 芯片的 Mac（开发者官网）' },
          { '项目': 'AI 引擎', '来源说明': '转录：自 2.0.18 版起，对其覆盖的 25 种欧洲语言默认使用 NVIDIA Parakeet Ultra；包括中文、日语和韩语在内的其他语言使用 Apple 语音识别，它也作为后备。说话人标签：FluidAudio 的开放说话人分离模型。摘要和对话：设备支持时使用 Apple Intelligence，否则使用在 MLX 上运行的开放 Qwen3 模型（0.6B、1.7B 或 4B，4 位量化，来自 Hugging Face 上的 mlx-community 仓库）。图像理解：以同样方式运行 Qwen2-VL 2B（开发者）' },
          { '项目': 'Apple Intelligence', '来源说明': '并非必需：没有它时，摘要和对话使用可下载的本地模型（开发者；2026年10月26日的服务条款也如此说明）' },
          { '项目': '模型下载', '来源说明': '只需下载一次，在后台进行；开发者称语音模型约 470 MB，说话人标签模型约 18 MB。下载完成前使用 Apple 的识别' },
          { '项目': '内存', '来源说明': '各处均未给出内存（RAM）要求' },
        ],
        note: '能否安装以 App Store 条目为准；开发者官网没有列出操作系统版本。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤按开发者自己的说明整理；PromptQuorum 未实际操作。**',
        ],
        numberedItems: [
          {
            title: '安装并下载模型',
            whyItMatters: '从 App Store 安装 Lyonesse，并让它一次性下载语音和 AI 模型。',
          },
          {
            title: '录制或导入',
            whyItMatters: '在 iPhone、Mac 或 Apple Watch 上录音，或导入音频、视频、PDF、Word、Excel、PowerPoint 文件和照片。',
          },
          {
            title: '查看笔记',
            whyItMatters: '阅读带说话人标签的转录文本、摘要、要点，以及 Action Center 中的任务。',
          },
          {
            title: '提问并导出',
            whyItMatters: '用 Ask Lyonesse 提问，然后导出笔记，或把待办事项发送到 Apple“提醒事项”。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自 App Store 描述、版本历史或开发者官网，均未经独立测试。**',
        ],
        items: [
          '**在 Apple Watch 上录音。**Watch 应用可独立录音，因此录音时 iPhone 不必在身边。手表回到连接范围后，音频文件会传输到 iPhone，由 iPhone 完成转录和摘要（开发者；2.0.5 版；PromptQuorum 未测试 Watch 应用）。',
          '**转录。**实时转录并标注说话人，支持 15 种语言；2.0.4 版说明列出了实时翻译字幕、自定义词汇和纯净逐字视图。开发者称实时字幕约需 7 秒才开始显示。',
          '**摘要与任务。**AI 摘要、要点和决定，外加可提取任务、负责人和截止日期的 Action Center。',
          '**Ask Lyonesse 与文档对话。**可跨笔记、转录文本、PDF、Word、Excel、PowerPoint 和图片提问，附带引用和端侧 OCR；文件夹（原 Projects）可把录音和文档归类到一起。',
          '**会议助手。**关联日历、实时字幕、被点名提醒、AI 起草的会议纪要，以及发送到 Apple“提醒事项”的待办事项；在 Mac 上可录制麦克风和系统音频，因此无需机器人加入通话。',
          '**Apple 生态。**小组件、Siri 和快捷指令支持（2.0.1 版），以及默认开启、可以关闭的 iCloud 同步。',
          '**计划与恢复。**2.0.15 至 2.0.17 版新增“今天”页面、带提醒的快速添加、邮件摘要草稿、按文件夹自动清理、不记录模式、同意记录，以及应用在保存前关闭时恢复录音（版本说明）。',
        ],
        note: '开发者在下文预告的子文件夹、按文件夹设置的笔记格式和单次指令，已在 2.0.8 版推出。',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: '开发者自己的测量',
        content: [
          '**开发者发布了测量文章；本文使用的三篇均出自开发者，PromptQuorum 一篇也未复现。**',
          '在 2026年7月15日发布的语音基准测试中，开发者在一台 Apple M2 Pro 上用英语 LibriSpeech 语料比较了八个引擎。它报告的干净语音和较嘈杂语音词错误率分别为：Apple SpeechAnalyzer 为 2.12% 和 4.56%，Parakeet TDT v3 为 2.51% 和 4.28%。文章还称 1.8.9 版移除了 Whisper。文章自己说明，测试只涵盖英语、朗读的有声书语音（而非会议）以及一台机器。',
          '开发者 2026年11月20日发布的[真实会议测试文章](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html)在一台 M2 Pro 上用六段英语会议录音（共 3.5 小时）比较了两个引擎：Parakeet Ultra 的词错误率为 17.1%，Apple 引擎为 20.9%。结果只适用于英语，不代表中文。',
          '在上传量测量中，开发者在一台 Mac 上播放一段 10 分钟的会议片段，并按进程记录网络字节数。它报告称，Lyonesse 2.0.4 在录音期间发送了 0.02 MB，而 Notion AI Meeting Notes 7.39.0 为 115.7 MB。文章自称这是厂商自测：一个网络、一天、五个计划测试的应用中只测了两个，只统计字节数，也不是安全审计；同时说明 Lyonesse 还一次性下载了约 18 MB 的说话人检测模型，并通过 iCloud 同步了约 0.4 MB 的笔记文本。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**隐私政策（最后更新于 2026年11月10日）称处理在设备本机完成，只有当你为没有本机模型的语言开启“Allow Apple servers”时，音频才会离开设备。**该设置默认关闭；开启后由 Apple 的语音服务按 Apple 政策处理。无需账号。',
          '部分数据确实会流出。政策称，使用事件（打开应用、功能使用、录音完成及时长、错误、设备类型、系统、语言和应用版本）和崩溃报告会以随机标识符发送到 Mixpanel 的欧盟服务器，从不包含内容；Mixpanel 根据 IP 地址推断国家和城市。RevenueCat 核验购买，模型从 Hugging Face 下载。App Store 隐私标签把设备 ID、产品交互和崩溃数据列为已收集但未与你关联。转录文本和摘要默认通过 iCloud 同步（音频不同步），可以关闭；开发者称自己看不到这些数据。政策声明没有广告，也不做跨应用跟踪。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的声明，并非审计结果，且源代码未公开。PromptQuorum 未检查该应用的网络流量。政策和条款都没有列出法律实体或邮寄地址；App Store 的版权信息为“Markovic Software, obrt za usluge”，条款适用克罗地亚法律。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'Lyonesse 的开发者 Josip Markovic 审阅了本评测的草稿，并发来了更正和下面的说明。以下内容作为开发者自己的话呈现，并非 PromptQuorum 的独立编辑评价。他提出的关于语言、模型、Apple Watch 录音应用、同步默认设置、分析工具和硬件要求的更正，已在本评测中采纳：',
          '“我开发 Lyonesse，是因为我想要不需要机器人加入通话、音频也不会传到别人服务器上的会议笔记。一切都在设备上运行：转录用 Apple 的语音模型或 Parakeet，摘要用 Apple Intelligence 或一个小型开放模型。我测量过：一场 10 分钟的会议，Lyonesse 发送了 0.02 MB，而 Notion 的会议笔记发送了 115.7 MB。接下来要做的是用户提出的需求：子文件夹、每个文件夹的默认笔记格式，以及针对单条笔记的一次性 AI 指令。”',
        ],
        note: '— Josip Markovic,开发者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**学生和采访者**：录制讲座或对话，想要无需账号的转录文本、摘要和可搜索的资料库。',
          '**经常开会的 Mac 用户**：希望记笔记时不用机器人加入会议。',
          '**不喜欢订阅的买家**：试用免费录音后，想要终身买断选项。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**实际准确度。**PromptQuorum 没有录制或转录任何内容，因此不评价转录质量、说话人标签的准确度、摘要质量，以及全部 15 种语言的覆盖情况。',
          '**录音可靠性。**版本说明记载了对应用关闭时录音丢失或被拆分问题的修复。PromptQuorum 未测试长时间或中断的录音。',
          '**“没有任何内容离开你的设备。”**使用数据和崩溃数据会离开设备，可选的 Apple 服务器设置会发送音频；服务条款仍称录音绝不离开设备。PromptQuorum 未检查网络流量。',
          '**硬件。**条款称模型在 iPhone 15 Pro 或更新机型、M 系列 iPad 或 Apple 芯片 Mac 上效果最好；未核对旧设备上的速度。',
          '**过往记录。**2026年12月20日美国区 App Store 有 7 条评分，平均 3.6，且该应用在 2026年9月3日之前一直叫 Inscribe。',
          '**受监管场景。**未评估其是否适用于医疗、法律或其他受监管的录音场景。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          { '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)', '平台': 'iPhone、iPad、Mac', '价格 / 许可证': '一次性买断 / 闭源', '主要区别': '离线转录并标注说话人，25 种欧洲语言可实时显示文字；一次性买断而非订阅' },
          { '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)', '平台': 'macOS；iPhone、iPad（App Store 版）', '价格 / 许可证': '免费增值 / 专有', '主要区别': '本地 Whisper 和 Parakeet 转录，主要面向 Mac；App Store 版 Whisper Transcription 也可在 iPhone 和 iPad 上运行' },
          { '应用': '[Meetily](/zh/power-local-llm/meetily-review)', '平台': 'macOS、Windows', '价格 / 许可证': '免费增值 / MIT', '主要区别': '开源会议笔记，本地转录并用 Ollama 生成摘要；也可在 Windows 上运行' },
        ],
        note: '选择之前，请在各应用的官方页面核实当前价格、许可证和支持平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '只用 Apple Watch 能录音吗？',
            a: '可以，依据是开发者的说法：Watch 应用可独立录音，录音时 iPhone 不必在身边。手表回到连接范围后，音频文件会传输到 iPhone，在那里完成转录和摘要。PromptQuorum 未测试 Watch 应用。',
          },
          {
            q: 'Lyonesse 在美国以外的价格是多少？',
            a: '在 2026年12月20日核对的各地区 App Store 中，月付 / 年付 / 终身 Unlimited 的价格在德国、西班牙和法国为 €8.99 / €34.99 / €69.99，日本为 ¥1,300 / ¥5,000 / ¥10,000（日元），韩国为 ₩12,000 / ₩49,000 / ₩99,000，巴西为 R$49.90 / R$199.90 / R$399.90，中国为 ¥58 / ¥198 / ¥398（人民币），沙特为 34.99 / 129.99 / 249.99 SAR。',
          },
          {
            q: '能转录中文、日语或韩语吗？',
            a: '开发者称可以，但使用的是 Apple 语音识别，而不是较新的 Parakeet 模型；开发者公布的英语准确率数据不适用于这些语言。',
          },
          {
            q: '录制会议需要获得许可吗？',
            a: '条款规定，你须自行负责遵守适用于你的录音法律，其中一些地区要求获得通话中所有人的同意；对于违规行为，开发者不承担责任。',
          },
          {
            q: '续订和退款是怎么规定的？',
            a: '按条款，订阅会自动续订，除非在当前周期结束前至少 24 小时于 Apple ID 设置中取消；终身买断没有后续费用；除法律要求退款的情形外，购买一律不可退款。',
          },
          {
            q: '有 Windows 或 Android 版本吗？',
            a: '没有列出。开发者另外提供一个免费的[网页转录工具](https://transcribeoffline.app)，在浏览器中运行 Whisper；它并不是 Lyonesse 应用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Lyonesse 覆盖面广、更新活跃，可在 iPhone 或 Mac 上获得转录文本、会议笔记和文档对话，其 Apple Watch 应用可独立录音，之后由 iPhone 完成转录。它提供一次免费录音供试用，并在订阅之外提供终身买断选项。另一方面，它闭源、出自一位独立开发者、需要 26 系列操作系统，并且其隐私和准确率方面的说法依赖开发者自己的测量。它适合使用较新 Apple 硬件、想要无需账号的笔记并能先试用免费录音的用户；录制敏感或受监管内容的用户，在依赖它之前应阅读隐私政策并核对同步和 Apple 服务器设置。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Lyonesse](https://apps.apple.com/cn/app/id6754086711) — 描述、版本历史、运行要求、隐私标签及各地区 App 内购买价格，核对于 2026年12月20日。',
          '[Lyonesse 官网](https://lyonesse.app) — 功能列表、定价说明和对比表，核对于 2026年12月20日。',
          '[Lyonesse 隐私政策](https://lyonesse.app/privacy.html) — 数据收集与同步，最后更新于 2026年11月10日。',
          '[Lyonesse 服务条款](https://lyonesse.app/terms.html) — 订阅、退款和录音同意，最后更新于 2026年10月26日。',
          '[语音基准测试文章](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html)、[真实会议测试文章](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html)和[上传量测量文章](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — 开发者自己的测量。',
          '开发者致 PromptQuorum 的邮件，2026年10月26日 — 对语言、模型、Watch 录音应用、同步、分析工具和运行要求的更正，以及开发者说明；未经独立验证。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 适用于 iPhone、iPad 和 Mac 的离线语音转文字。',
          '[MacWhisper 点评](/zh/power-local-llm/macwhisper-review) — 在 Mac 上进行本地 Whisper 和 Parakeet 转录。',
          '[Meetily 点评](/zh/power-local-llm/meetily-review) — 使用本地模型的开源会议笔记。',
          '[Castmates 评测](/zh/power-local-llm/castmates-review) — 来自同一 App Store 销售者的 iPhone 离线角色聊天应用。',
          '[Pajdo 评测](/zh/power-local-llm/pajdo-review) — 同一开发者推出的 Apple 健康助手，问题在 iPhone 上回答。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 本评测所属类别的对比文章。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-20',
    next_refresh_due: '2027-06-20',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/lyonesse-review-hero-ko.webp',
    title: 'Lyonesse 리뷰: iPhone·Mac용 오프라인 AI 받아쓰기와 회의 노트',
    seoTitle: 'Lyonesse 리뷰: iPhone·Mac 오프라인 AI 받아쓰기',
    intro:
      'Lyonesse는 녹음을 텍스트로 옮기고, 회의를 요약하고, 노트와 문서에 대한 질문에 답하는 iPhone·iPad·Mac 앱으로, 이 모든 작업이 계정 없이 기기에서 실행된다고 밝히고 있습니다. 다운로드는 무료이며 녹음 1건이 포함되어 있고, 이후에는 구독 또는 1회 평생 구매로 판매합니다. 이 리뷰는 2026년 12월 20일에 확인한 App Store 페이지와 개발자의 [웹사이트](https://lyonesse.app), 개인정보 처리방침, 이용 약관, 측정 게시물 3건을 바탕으로 하며, PromptQuorum은 앱을 직접 사용해 보지 않았습니다.',
    metaDescription:
      'Lyonesse 리뷰: 오프라인 AI 받아쓰기, 회의 노트, 문서 채팅을 제공하는 iPhone·iPad·Mac 앱입니다. 첫 녹음 무료, 평생 구매 옵션이 있으며 직접 테스트하지는 않았습니다.',
    twitterDescription:
      'Lyonesse 리뷰: iPhone·iPad·Mac용 오프라인 받아쓰기, 회의 노트, 문서 채팅. 가격, 개인정보, 요구 사항, 그리고 출처가 확인하지 못한 사항.',
    audience:
      '비공개로 받아쓰기와 회의 노트를 사용하고 싶으며, 출처가 무엇을 확인해 주고 개발자가 무엇을 주장할 뿐이며 비용이 얼마인지 알고 싶은 iPhone·Mac 사용자를 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'lyonesse 리뷰',
    targetKeywords: [
      'lyonesse 리뷰',
      'lyonesse ai 받아쓰기 챗',
      '오프라인 받아쓰기 앱 아이폰',
      '비공개 회의 노트 앱 맥',
      '온디바이스 ai 받아쓰기',
      '오프라인 ai 회의 노트',
      '오프라인 pdf 채팅 아이폰',
    ],
    current_models_mentioned: ['Apple Speech', 'NVIDIA Parakeet', 'Apple Intelligence', 'Qwen3', 'Qwen2-VL', 'FluidAudio'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'iPhone 15 Pro'],
    leadAnswerBlock:
      '**Lyonesse(버전 2.0.26, 2026년 12월 19일 업데이트)는 iPhone·iPad·Mac·Apple Watch용 오프라인 AI 받아쓰기·회의 노트 앱입니다.** 개발자는 녹음과 문서가 기기에서 처리되며 계정이 필요 없다고 밝힙니다.',
    quickAnswerTop: {
      ko: {
        question: 'Lyonesse는 정말 iPhone과 Mac에서 오프라인으로 작동합니까?',
        answer:
          '개발자에 따르면 그렇습니다. 음성 모델과 AI 모델을 내려받은 뒤에는 녹음, 받아쓰기, 요약, 질문이 비행기 모드에서도 작동합니다. 예외는 기본으로 꺼져 있는 선택 설정으로, 기기 내 모델이 없는 언어를 Apple 서버가 받아쓰게 합니다.',
        bullets: [
          'Apple Watch에서 iPhone이 범위 밖에 있어도 단독으로 녹음하며, 오디오 파일은 나중에 iPhone으로 전송되고 받아쓰기와 요약은 iPhone이 수행합니다.',
          '15개 언어의 화자 구분 실시간 받아쓰기를 제공합니다. 유럽 언어는 기본으로 NVIDIA Parakeet, 한국어 등 그 밖의 언어는 Apple 음성 인식을 사용합니다(개발자).',
          '요약, 핵심 포인트, 작업·담당자·기한을 정리하는 Action Center를 제공합니다.',
          'Ask Lyonesse는 노트, 대화 내용, PDF, 이미지 전반에 걸친 질문에 출처 표시와 함께 답합니다.',
          'Mac에서는 마이크와 시스템 오디오를 녹음하므로 회의 봇이 통화에 참여하지 않습니다.',
        ],
        updatedDate: '2026-12-20',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Lyonesse란?', anchor: 'what-is-lyonesse' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: 'Lyonesse 한눈에 보기', anchor: 'at-a-glance' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '개발자 자체 측정 결과', anchor: 'maker-measurements' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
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
            text: 'Lyonesse는 오디오와 문서를 녹음하거나 가져와 받아쓰기와 요약을 하고, 계정 없이 그 내용에 대한 질문에 답하는 비공개 소스 Apple 플랫폼 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '강의나 회의를 녹음하거나 파일을 가져오면 화자가 구분된 대화 내용, 요약, 할 일 목록을 얻고, 저장한 모든 내용에 대해 앱에 질문할 수 있습니다.',
          },
        ],
        items: [
          'Apple Watch: 단독으로 녹음하므로 iPhone이 근처에 있을 필요가 없으며, 워치가 다시 연결 범위에 들어오면 오디오가 iPhone으로 전송되어 받아쓰기와 요약이 이루어집니다(개발자).',
          '유지 관리: 버전 2.0.26이 2026년 12월 19일에 출시되었고 업데이트가 잦으므로 업데이트 중단 경고는 해당하지 않습니다.',
          '비용: 녹음 1건은 무료이며, 이후에는 월간 또는 연간 구독이나 1회 평생 구매로 이용합니다.',
          '요구 사항: iOS, iPadOS 또는 macOS 26.0 이상이며, 온디바이스 AI는 최신 Apple 기기에서 가장 잘 작동합니다.',
          '개발자: 독립 개발자 1인이 만들며 공개된 소스 코드는 없습니다. App Store 판매자는 [Castmates](/ko/power-local-llm/castmates-review)도 판매합니다.',
          '근거: 정확도와 개인정보 보호 수치는 독립적인 테스트가 아니라 개발자 자체 측정 결과입니다.',
          '개발자 검토: 개발자 Josip Markovic이 2026년 10월 26일에 이 페이지를 검토하고 정정 사항과 메모를 보내 왔습니다(개발자의 말 참조).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 앱을 설치하거나 녹음해 보거나 벤치마크하지 않았으므로 받아쓰기와 요약의 품질은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-lyonesse',
        title: 'Lyonesse란?',
        content: [
          '**Lyonesse는 오디오를 녹음하거나 가져와 받아쓰기와 요약을 하고, 노트·PDF·Office 파일·사진에 대해 질문할 수 있게 해 주는 Apple 플랫폼 앱이며, 이 모든 작업이 기기에서 실행된다고 설명됩니다.** App Store에는 판매자 Josip Markovic(저작권 표기 "Markovic Software, obrt za usluge")의 "오프라인 받아쓰기·AI 노트: Lyonesse"라는 이름으로 생산성 카테고리에 등록되어 있으며, 웹사이트, 개인정보 처리방침, 이용 약관에는 개인이나 회사 이름이 나오지 않습니다. 이 앱은 2025년 10월 31일에 처음 등록되었고, 2026년 9월 3일의 버전 2.0.1에서 이름이 Inscribe에서 Lyonesse로 바뀌었습니다.',
          'App Store의 앱 이름은 국가별 스토어마다 달라서 미국에서는 "Transcribe Offline: Lyonesse", 일본에서는 "オフライン文字起こし: Lyonesse"로 표시되지만 같은 앱입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '입수 방법',
        content: [
          '**Lyonesse는 App Store에서 내려받는 iPhone·iPad·Mac 앱이며, 앱의 Android·Windows 버전은 등록되어 있지 않습니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          { '옵션': 'iPhone 및 iPad', '입수 방법': '[App Store의 Lyonesse](https://apps.apple.com/kr/app/id6754086711), 무료 다운로드, 앱 내 구입 있음' },
          { '옵션': 'Mac', '입수 방법': 'App Store 페이지 기준 같은 항목, macOS 26.0 이상' },
          { '옵션': 'Apple Watch', '입수 방법': '레코더 앱, watchOS 11.0 이상. iPhone이 근처에 없어도 단독으로 녹음하고 다시 연결 범위에 들어오면 오디오를 iPhone으로 전송함. 버전 2.0.5에서 추가' },
          { '옵션': '유료 옵션', '입수 방법': '월 ₩12,000, 연 ₩49,000, 평생 ₩99,000(한국 스토어)' },
          { '옵션': '웹사이트', '입수 방법': '[lyonesse.app](https://lyonesse.app)' },
          { '옵션': '개인정보 처리방침', '입수 방법': '[lyonesse.app/privacy](https://lyonesse.app/privacy.html)' },
          { '옵션': '이용 약관', '입수 방법': '[lyonesse.app/terms](https://lyonesse.app/terms.html)' },
          { '옵션': '소스 코드', '입수 방법': '공개되지 않음' },
        ],
        note: '리뷰 대상 버전: App Store 기준 2026년 12월 19일에 출시된 2.0.26이며, 앱 크기는 모델 다운로드 전 78.2 MB입니다. 무료 다운로드에는 모든 기능을 쓸 수 있는 녹음 1건이 포함됩니다. 가격은 한국 스토어 기준이고 2026년 12월 20일 확인 시 변동이 없었으며 국가마다 다릅니다(미국 스토어는 월 $7.99, 연 $29.99, 평생 $59.99). PromptQuorum은 Mac 및 Watch 버전을 설치하지 않았습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Lyonesse 한눈에 보기',
        columns: ['속성', 'Lyonesse'],
        rows: [
          { '속성': '플랫폼', 'Lyonesse': 'iPhone, iPad, Mac / Apple Watch는 단독으로 녹음' },
          { '속성': 'Apple Watch', 'Lyonesse': '독립형 레코더 / 전송된 오디오의 받아쓰기와 요약은 iPhone이 수행' },
          { '속성': '가격', 'Lyonesse': '첫 녹음 무료 / 구독 또는 평생 구매' },
          { '속성': '라이선스', 'Lyonesse': '독점, 비공개 소스' },
          { '속성': '실행 위치', 'Lyonesse': '기기에서 실행 / 모델은 1회 다운로드' },
          { '속성': '언어', 'Lyonesse': '받아쓰기 15개 / 앱 자체는 14개 언어로 번역됨' },
          { '속성': '실시간 받아쓰기', 'Lyonesse': '지원 / 실시간 받아쓰기와 자막' },
          { '속성': '화자 구분', 'Lyonesse': '지원' },
          { '속성': 'CPU만으로 사용 가능', 'Lyonesse': '명시 없음 / Apple 기기 전용' },
          { '속성': '로컬 API 서버', 'Lyonesse': '명시 없음' },
        ],
        note: '속성은 로컬 LLM 소프트웨어 디렉터리에서 사용하는 음성 인식 비교 항목을 따릅니다. 사이트에 언급이 없다는 것은 미지원이 아니라 알 수 없다는 뜻입니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**App Store에는 최소 iOS, iPadOS, macOS 26.0이 표시되어 있으며, 개발자는 온디바이스 AI가 최신 Apple 기기에서 가장 잘 작동한다고 말합니다.**',
        ],
        columns: ['항목', '출처의 설명'],
        rows: [
          { '항목': '운영체제', '출처의 설명': 'iOS, iPadOS, macOS, visionOS 26.0 이상 / Watch 레코더는 watchOS 11.0(App Store)' },
          { '항목': '권장 하드웨어', '출처의 설명': 'iPhone 15 Pro 이상, M 시리즈 칩 탑재 iPad, Apple silicon Mac(개발자 사이트)' },
          { '항목': 'AI 엔진', '출처의 설명': '받아쓰기: 버전 2.0.18부터 지원하는 유럽 언어 25개에는 NVIDIA Parakeet Ultra가 기본입니다. 한국어, 일본어, 중국어를 포함한 그 밖의 언어는 Apple 음성 인식을 사용하며 이는 대체 수단이기도 합니다. 화자 구분: FluidAudio의 오픈 화자 구분 모델. 요약과 채팅: 기기가 지원하면 Apple Intelligence, 그렇지 않으면 Hugging Face의 mlx-community 저장소에서 받는 오픈 Qwen3 모델(0.6B, 1.7B 또는 4B, 4비트)을 MLX로 실행. 이미지 이해: 같은 방식으로 Qwen2-VL 2B 실행(개발자)' },
          { '항목': 'Apple Intelligence', '출처의 설명': '필수가 아님: 없으면 요약과 채팅에 내려받는 로컬 모델을 사용함(개발자. 2026년 10월 26일 업데이트된 약관도 같은 내용)' },
          { '항목': '모델 다운로드', '출처의 설명': '1회 필요하며 백그라운드에서 내려받음. 개발자는 음성 모델을 약 470 MB, 화자 구분 모델을 약 18 MB로 표기함. 완료 전에는 Apple 인식을 사용' },
          { '항목': '메모리', '출처의 설명': 'RAM 수치는 어디에도 명시되어 있지 않음' },
        ],
        note: '앱 설치 가능 여부를 결정하는 것은 App Store 항목이며, 개발자 사이트에는 운영체제 버전이 표기되어 있지 않습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 개발자가 직접 제시한 설명을 따른 것이며, PromptQuorum이 실행해 보지는 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '설치하고 모델 내려받기',
            whyItMatters: 'App Store에서 Lyonesse를 설치하고, 음성 모델과 AI 모델을 한 번 내려받습니다.',
          },
          {
            title: '녹음하거나 가져오기',
            whyItMatters: 'iPhone, Mac 또는 Apple Watch에서 녹음하거나, 오디오, 동영상, PDF, Word·Excel·PowerPoint 파일, 사진을 가져옵니다.',
          },
          {
            title: '노트 확인하기',
            whyItMatters: '화자가 구분된 대화 내용, 요약, 핵심 포인트, Action Center의 작업 목록을 확인합니다.',
          },
          {
            title: '질문하고 내보내기',
            whyItMatters: 'Ask Lyonesse로 질문한 뒤 노트를 내보내거나 실행 항목을 Apple 미리 알림으로 보냅니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 App Store 설명, 버전 기록 또는 개발자 웹사이트에 근거하며, 독립적으로 테스트한 것은 없습니다.**',
        ],
        items: [
          '**Apple Watch 녹음.** Watch 앱은 단독으로 녹음하므로 녹음하는 동안 iPhone이 근처에 있을 필요가 없습니다. 워치가 다시 연결 범위에 들어오면 오디오 파일이 iPhone으로 전송되고, iPhone이 받아쓰기와 요약을 수행합니다(개발자, 버전 2.0.5. PromptQuorum은 Watch 앱을 테스트하지 않았습니다).',
          '**받아쓰기.** 15개 언어로 화자 구분과 함께 실시간 받아쓰기를 제공하며, 버전 2.0.4 릴리스 노트에는 실시간 번역 자막, 사용자 지정 어휘, 깔끔한 원문 보기가 나와 있습니다. 개발자에 따르면 실시간 자막은 시작까지 약 7초가 걸립니다.',
          '**요약과 작업.** AI 요약, 핵심 포인트, 결정 사항과 함께 작업, 담당자, 기한을 추출하는 Action Center를 제공합니다.',
          '**Ask Lyonesse와 문서 채팅.** 노트, 대화 내용, PDF, Word, Excel, PowerPoint, 이미지 전반에 걸친 질문에 출처 표시와 온디바이스 OCR로 답하며, 폴더(이전 이름 Projects)로 녹음과 문서를 묶을 수 있습니다.',
          '**회의 어시스턴트.** 캘린더 연동, 실시간 자막, 이름 언급 알림, AI가 작성한 회의록, Apple 미리 알림으로 보내는 실행 항목을 제공합니다. Mac에서는 마이크와 시스템 오디오를 녹음하므로 봇이 통화에 참여하지 않습니다.',
          '**Apple 생태계.** 위젯, Siri 및 단축어 지원(버전 2.0.1)과 기본으로 켜져 있고 끌 수 있는 iCloud 동기화를 제공합니다.',
          '**일정 관리와 복구.** 버전 2.0.15~2.0.17에서 오늘 화면, 알림이 있는 빠른 추가, 요약 이메일 초안, 폴더별 자동 삭제, 기록 제외 모드, 동의 기록, 저장 전에 앱이 종료된 녹음의 복구가 추가되었습니다(릴리스 노트).',
        ],
        note: '개발자가 아래에서 예고한 하위 폴더, 폴더별 노트 형식, 일회성 지시는 버전 2.0.8에서 추가되었습니다.',
      },
      makerMeasurements: {
        id: 'maker-measurements',
        title: '개발자 자체 측정 결과',
        content: [
          '**개발자는 측정 게시물을 공개합니다. 여기서 사용한 3건은 모두 개발자의 것이며 PromptQuorum은 하나도 재현하지 않았습니다.**',
          '2026년 7월 15일에 게시된 음성 벤치마크에서 개발자는 Apple M2 Pro 한 대에서 영어 LibriSpeech 코퍼스로 엔진 8종을 비교했습니다. 깨끗한 음성과 잡음이 있는 음성에서의 단어 오류율은 Apple SpeechAnalyzer가 2.12%와 4.56%, Parakeet TDT v3가 2.51%와 4.28%라고 보고합니다. 또한 버전 1.8.9에서 Whisper를 제거했다고 밝힙니다. 이 게시물은 영어만 다루고, 회의가 아닌 낭독 오디오북 음성이며, 기기 한 대에서 측정했다고 명시합니다.',
          '2026년 11월 20일의 [실제 회의 측정 게시물](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html)은 M2 Pro 한 대에서 영어 회의 녹음 6건(3.5시간)으로 두 엔진을 비교했으며, 단어 오류율은 Parakeet Ultra 17.1%, Apple 엔진 20.9%였습니다. 영어만 다룬 결과이며 한국어에는 적용되지 않습니다.',
          '업로드 측정에서 개발자는 Mac 한 대에서 10분짜리 회의 클립을 재생하고 프로세스별 네트워크 바이트를 기록했습니다. Lyonesse 2.0.4는 녹음 중 0.02 MB를 전송한 반면 Notion AI Meeting Notes 7.39.0은 115.7 MB를 전송했다고 보고합니다. 이 게시물은 스스로를 하루 동안 한 네트워크에서 계획된 앱 5개 중 2개만 대상으로 한, 바이트만 본 개발자 자체 테스트이며 보안 감사가 아니라고 밝히고, Lyonesse가 화자 감지 모델 약 18 MB를 한 번 내려받고 노트 텍스트 약 0.4 MB를 iCloud로 동기화했다고도 덧붙입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**2026년 11월 10일에 마지막으로 업데이트된 개인정보 처리방침에 따르면 처리는 기기에서 이루어지며, 기기 내 모델이 없는 언어에 "Allow Apple servers"를 켠 경우에만 오디오가 기기를 떠납니다.** 이 설정은 기본으로 꺼져 있고, 켜면 Apple의 음성 서비스가 Apple 정책에 따라 처리합니다. 계정은 필요 없습니다.',
          '이동하는 데이터도 있습니다. 처리방침에 따르면 사용 이벤트(앱 실행, 기능 사용, 녹음 완료와 길이, 오류, 기기 유형, 시스템, 언어, 앱 버전)와 충돌 보고서는 임의 식별자를 붙여 EU 서버의 Mixpanel로 전송되며 콘텐츠는 포함되지 않습니다. Mixpanel은 IP 주소로 국가와 도시를 추정합니다. RevenueCat은 구매를 확인하고 모델은 Hugging Face에서 내려받습니다. App Store 개인정보 레이블에는 기기 ID, 제품 상호작용, 충돌 데이터가 수집되며 사용자에게 연결되지 않는 항목으로 표시됩니다. 대화 내용과 요약은 기본으로 iCloud 동기화되며(오디오는 제외) 끌 수 있고, 개발자는 이 데이터를 볼 수 없다고 밝힙니다. 처리방침은 광고나 앱 간 추적이 없다고 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 선언이지 감사 결과가 아니며, 소스 코드도 공개되지 않았습니다. PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았습니다. 처리방침과 약관에는 법인명이나 우편 주소가 없으며, App Store 저작권 표기는 "Markovic Software, obrt za usluge"이고 약관은 크로아티아 법을 적용합니다.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'Lyonesse의 개발자 Josip Markovic이 이 리뷰의 초안을 검토하고 정정 사항과 아래 메모를 보내 왔습니다. 이는 개발자 본인의 말로 제시되며 PromptQuorum의 독립적인 편집 평가가 아닙니다. 언어, 모델, Apple Watch 레코더, 동기화 기본값, 분석, 하드웨어 요구 사항에 관한 개발자의 정정 사항은 이 리뷰에 반영되어 있습니다.',
          '"저는 통화에 봇이 들어오지 않고 제 오디오가 남의 서버로 가지 않는 회의 노트를 원해서 Lyonesse를 만들었습니다. 모든 작업은 기기에서 실행됩니다. 받아쓰기에는 Apple의 음성 모델 또는 Parakeet을, 요약에는 Apple Intelligence 또는 작은 오픈 모델을 사용합니다. 측정해 보니 10분짜리 회의에서 Lyonesse는 0.02 MB를 전송한 반면 Notion의 회의 노트는 115.7 MB를 전송했습니다. 다음 계획은 사용자 여러분이 요청하신 하위 폴더, 폴더별 기본 노트 형식, 노트별 일회성 AI 지시입니다."',
        ],
        note: '— Josip Markovic, 개발자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**학생과 인터뷰 진행자** 중 강의나 대화를 녹음하며 계정 없이 대화 내용, 요약, 검색 가능한 라이브러리를 원하는 분.',
          '**통화가 많은 Mac 사용자** 중 회의 봇이 참여하지 않는 노트를 원하는 분.',
          '**구독을 싫어하는 구매자** 중 무료 녹음으로 먼저 써 본 뒤 평생 구매 옵션을 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 정확도.** PromptQuorum은 녹음이나 받아쓰기를 해 보지 않았으므로 대화 내용의 품질, 화자 구분의 정확도, 요약의 품질, 15개 언어 전체의 지원 수준은 평가하지 않았습니다.',
          '**녹음 안정성.** 릴리스 노트에는 앱이 종료될 때 녹음이 사라지거나 나뉘던 문제의 수정이 나와 있습니다. PromptQuorum은 긴 녹음이나 중단된 녹음을 테스트하지 않았습니다.',
          '**"기기 밖으로 나가는 것은 없습니다."** 사용 데이터와 충돌 데이터는 기기를 벗어나며, 선택 사항인 Apple 서버 설정은 오디오를 전송합니다. 약관에는 여전히 녹음이 기기를 떠나지 않는다고 적혀 있습니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          '**하드웨어.** 약관에 따르면 모델은 iPhone 15 Pro 이상, M 시리즈 iPad, Apple silicon Mac에서 가장 잘 작동합니다. 구형 기기의 속도는 확인하지 않았습니다.',
          '**실적.** 2026년 12월 20일 미국 App Store 평점은 7건, 평균 3.6이며, 앱은 2026년 9월 3일까지 Inscribe라는 이름이었습니다.',
          '**규제 대상 용도.** 의료, 법률 등 규제 대상 녹음에 대한 적합성은 평가하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          { '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)', '플랫폼': 'iPhone, iPad, Mac', '가격 / 라이선스': '1회 구매 / 비공개 소스', '핵심 차이점': '화자 구분이 있는 오프라인 받아쓰기이지만 유럽 언어 25개는 실시간으로 텍스트가 표시되고, 구독이 아닌 1회 구매입니다' },
          { '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)', '플랫폼': 'macOS; iPhone, iPad(App Store 판)', '가격 / 라이선스': '프리미엄 / 독점', '핵심 차이점': '주로 Mac용인 로컬 Whisper·Parakeet 받아쓰기이며, App Store 판인 Whisper Transcription은 iPhone과 iPad에서도 실행됩니다' },
          { '앱': '[Meetily](/ko/power-local-llm/meetily-review)', '플랫폼': 'macOS, Windows', '가격 / 라이선스': '프리미엄 / MIT', '핵심 차이점': '로컬 받아쓰기와 Ollama 요약을 쓰는 오픈소스 회의 노트이며, Windows에서도 실행됩니다' },
        ],
        note: '선택하기 전에 각 앱의 현재 가격, 라이선스, 플랫폼을 해당 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Apple Watch만으로 녹음할 수 있습니까?',
            a: '개발자에 따르면 그렇습니다. Watch 앱은 단독으로 녹음하며 녹음하는 동안 iPhone이 근처에 있을 필요가 없습니다. 워치가 다시 연결 범위에 들어오면 오디오 파일이 iPhone으로 전송되고, 그곳에서 받아쓰기와 요약이 이루어집니다. PromptQuorum은 Watch 앱을 테스트하지 않았습니다.',
          },
          {
            q: '미국 외 지역에서 Lyonesse 가격은 얼마입니까?',
            a: '2026년 12월 20일에 확인한 App Store 스토어별 월간 / 연간 / 평생(Unlimited) 가격은 독일·스페인·프랑스 €8.99 / €34.99 / €69.99, 일본 ¥1,300 / ¥5,000 / ¥10,000, 한국 ₩12,000 / ₩49,000 / ₩99,000, 브라질 R$49.90 / R$199.90 / R$399.90, 중국 ¥58 / ¥198 / ¥398, 사우디아라비아 34.99 / 129.99 / 249.99 SAR이었습니다.',
          },
          {
            q: '한국어, 일본어, 중국어도 받아쓰기가 됩니까?',
            a: '개발자에 따르면 됩니다. 다만 최신 Parakeet 모델이 아니라 Apple 음성 인식을 사용하며, 개발자의 영어 정확도 수치는 이 언어들에 적용되지 않습니다.',
          },
          {
            q: '회의를 녹음하려면 허락이 필요합니까?',
            a: '약관은 사용자에게 적용되는 녹음 관련 법률을 준수할 책임을 전적으로 사용자에게 지우며, 지역에 따라 통화 참가자 전원의 동의가 필요할 수 있습니다. 개발자는 위반에 대해 책임을 지지 않는다고 밝힙니다.',
          },
          {
            q: '갱신과 환불은 어떻게 처리됩니까?',
            a: '약관에 따르면 구독은 Apple ID 설정에서 기간 종료 최소 24시간 전에 취소하지 않으면 자동 갱신되고, 평생 구매에는 반복 요금이 없으며, 법률이 환불을 요구하는 경우를 제외하고 구매는 환불되지 않습니다.',
          },
          {
            q: 'Windows나 Android 버전이 있습니까?',
            a: '등록된 것은 없습니다. 개발자는 브라우저에서 Whisper를 실행하는 별도의 무료 [웹 받아쓰기 도구](https://transcribeoffline.app)도 제공하지만 Lyonesse 앱은 아닙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Lyonesse는 iPhone이나 Mac에서 대화 내용, 회의 노트, 문서 채팅을 얻을 수 있는, 폭넓고 활발히 업데이트되는 앱이며, Apple Watch 앱은 단독으로 녹음하고 받아쓰기는 나중에 iPhone이 수행합니다. 체험용 무료 녹음이 있고 구독 옆에 평생 구매 옵션이 있습니다. 반면 비공개 소스이고 독립 개발자 1인이 만들며, 26 계열 운영체제가 필요하고, 개인정보 보호와 정확도에 관한 주장이 개발자 자체 측정 결과에 의존합니다. 최신 Apple 기기를 사용하며 계정 없이 노트를 원하고 무료 녹음을 먼저 시험해 볼 수 있는 분에게 적합하며, 민감하거나 규제 대상인 자료를 녹음하는 분은 의존하기 전에 개인정보 처리방침을 읽고 동기화와 Apple 서버 설정을 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Lyonesse](https://apps.apple.com/kr/app/id6754086711) — 설명, 버전 기록, 요구 사항, 개인정보 레이블, 스토어별 앱 내 구입 가격, 2026년 12월 20일 확인.',
          '[Lyonesse 웹사이트](https://lyonesse.app) — 기능 목록, 가격 안내 문구, 비교표, 2026년 12월 20일 확인.',
          '[Lyonesse 개인정보 처리방침](https://lyonesse.app/privacy.html) — 데이터 수집과 동기화, 2026년 11월 10일 최종 업데이트.',
          '[Lyonesse 이용 약관](https://lyonesse.app/terms.html) — 구독, 환불, 녹음 동의, 2026년 10월 26일 최종 업데이트.',
          '[음성 벤치마크 게시물](https://lyonesse.app/blog/parakeet-moss-apple-speech-benchmark.html), [실제 회의 측정 게시물](https://lyonesse.app/blog/parakeet-apple-speech-real-meetings.html), [업로드 측정 게시물](https://lyonesse.app/blog/meeting-notes-upload-measured.html) — 개발자 자체 측정 결과.',
          '개발자가 PromptQuorum에 보낸 이메일, 2026년 10월 26일 — 언어, 모델, Watch 레코더, 동기화, 분석, 요구 사항에 관한 정정 사항과 개발자 메모. 독립적으로 검증되지 않음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone, iPad, Mac용 오프라인 음성 인식.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Mac에서의 로컬 Whisper 및 Parakeet 받아쓰기.',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 모델을 쓰는 오픈소스 회의 노트.',
          '[Castmates 리뷰](/ko/power-local-llm/castmates-review) — 같은 App Store 판매자의 오프라인 iPhone 캐릭터 채팅 앱.',
          '[Pajdo 리뷰](/ko/power-local-llm/pajdo-review) — 같은 개발자가 만든 Apple 건강 도우미로, 질문에 대한 답변이 iPhone에서 생성됩니다.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 이 리뷰가 속한 카테고리 비교 글.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
