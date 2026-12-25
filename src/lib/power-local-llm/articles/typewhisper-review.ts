// TypeWhisper Review: GPLv3 dictation app with local engines; what needs a Commercial license, platform versions and data flow (FeatureAppPost)
// Slug: typewhisper-review
// Companion to: superwhisper-review, whispering-review, macwhisper-review, whisper-notes-review
// Sources (all read 2026-12-26, no hands-on testing): typewhisper.com (home /en/, /en/pricing, /en/changelog, /en/privacy (last updated December 2026),
// /en/legal-notice, /en/docs incl. mac/windows/ios/android installation and android engines pages; robots.txt allows all), GitHub TypeWhisper org
// (typewhisper-mac release v1.9.0 published 2026-12-22, stable; GPL-3.0). Windows 1.3.1 dated 2026-12-23 on the changelog.
// HQ: legal notice names Marco Hillger, Zeuthen, Germany -> hqCountry DE. Prices are EUR (vendor-billed): fr/es/de keep EUR; pt/ja/ko carry the fallback note.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. Site has only EN and DE versions: DE block links /de/, others link /en/.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.typewhisper.com/en/',
    nugget: {
      angle: 'unsigned Windows installer',
      fact: 'The changelog says the GitHub installers for Windows, including the MSI, are not code-signed, so Windows SmartScreen may ask for confirmation; the Windows docs recommend the Microsoft Store version.',
      sourceUrl: 'https://www.typewhisper.com/en/changelog/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TypeWhisper Review: What the Free Core Leaves to Premium',
    seoTitle: 'TypeWhisper: What the Free GPLv3 Core Leaves to Premium',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/) is a speech-to-text app for macOS, Windows, iPhone, iPad and Android that, per its website, runs local engines on the device and keeps cloud providers off until you add one. Its core is free under GPLv3, while some features sit behind a Commercial license from €5 a month. This review reflects the website, documentation, changelog, privacy policy and legal notice read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'TypeWhisper is a GPLv3 dictation app for Mac, Windows, iPhone and Android with local engines. Sync and correction learning need a license from €5 a month.',
    twitterDescription: 'TypeWhisper review: GPLv3 dictation with local engines on Mac, Windows, iPhone and Android. Which features need a paid license, and what leaves the device.',
    audience: 'People who want to know what TypeWhisper does on the device, which features need a Commercial license, how its platforms differ in version, and what the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TypeWhisper review',
    targetKeywords: [
      'typewhisper review',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper pricing',
      'typewhisper offline dictation',
      'typewhisper open source',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper (macOS version 1.9.0, released 22 December 2026) is an open-source dictation app whose local engines run on your own device, and per its website the core stays free under GPLv3.** Premium sync, learning from corrections and Ask History need a Commercial license, and each behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does TypeWhisper keep my voice on my device?',
        answer: 'With local engines, yes according to its privacy policy: audio processing, transcription and storage happen on the device by default. If you add and select a cloud engine, the data for that request goes to the provider you chose.',
        bullets: [
          'Local engines named on the website include WhisperKit, Parakeet TDT v3 and, on Windows, whisper.cpp.',
          'Per the website there is no telemetry and no account is needed for the core features.',
          'Cloud engines such as OpenAI or Zoom Scribe are optional and need your own setup.',
          'Premium sync and learning from corrections need a Commercial license from €5 a month.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install TypeWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is TypeWhisper?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper is a dictation app for Mac, Windows, iPhone, iPad and Android that transcribes with local engines by default and treats cloud engines as an opt-in.',
          },
          {
            type: 'plain-terms',
            text: 'You press a hotkey, speak, and the text is inserted into the active field; the speech model runs on your own device unless you choose a cloud provider, per the maker.',
          },
        ],
        items: [
          'Maintenance: macOS 1.9.0 was released on 22 December 2026 and Windows 1.3.1 on 23 December 2026 per the changelog, and release candidates for 1.9.1 were already out on GitHub; no stale-project warning applies.',
          'Licence: the core is GPLv3 and free, including internal use at work per the pricing page; Commercial plans start at €5 a month.',
          'Versions differ: the site lists macOS 1.9.0, Windows 1.3.1, iOS 1.3.2 and Android 1.2.1.',
          'Maker: the legal notice names Marco Hillger in Zeuthen, Germany as responsible for the site and the project.',
          'Basis: website, docs, changelog, privacy policy and legal notice read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked TypeWhisper. Speed, accuracy and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install TypeWhisper',
        content: '**The free GPLv3 core covers dictation with local engines, but sync, learning from corrections and Ask History need a Commercial license, and the Windows installer from GitHub is not code-signed.**',
        items: [
          'What the home page does not lead with: per the [pricing page](https://www.typewhisper.com/en/pricing/), a Commercial license from €5 a month unlocks Sync Dictionary & Snippets, Learn from Corrections and Ask History; licensing is described as honor-based.',
          'Known limit: the [Windows changelog](https://www.typewhisper.com/en/changelog/) says the GitHub installers, including the MSI, are not code-signed, so Windows SmartScreen may ask for confirmation; the Windows docs recommend the Microsoft Store version instead.',
          'Be careful: if you add a cloud engine or a language-model provider, the [privacy policy](https://www.typewhisper.com/en/privacy/) says the data for that request, including excerpts sent by Ask History, goes to that provider.',
          'Alternatives: [Superwhisper](/power-local-llm/superwhisper-review) for a closed-source option on the same five platforms, or [Whispering](/power-local-llm/whispering-review) under AGPL-3.0.',
          'What this page adds: licence, platform-version and data-flow facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested TypeWhisper.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'What Is TypeWhisper?',
        content: [
          '**TypeWhisper is a speech-to-text app that, per its website, dictates into the active text field of any app and offers local engines, per-app rules and workflows on the same device.** Its tagline is “Speak once. Keep writing everywhere.” and it ships for macOS, Windows, iOS and iPadOS (with an Apple Watch app) and Android.',
          'The code is public on GitHub under the TypeWhisper organization, with separate repositories for macOS and Windows under GPL-3.0. The legal notice names Marco Hillger in Zeuthen, Germany as the party responsible for the site and the project, and the site is marked “Made in Germany”.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**TypeWhisper is installed from a direct download, Homebrew or a store, depending on the platform.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14 or later)',
            'How to get it': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) or `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            Option: 'Windows 10 or 11 (x64)',
            'How to get it': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) or [GitHub releases](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            Option: 'iPhone and iPad (iOS 18 or later)',
            'How to get it': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            Option: 'Android (Android 10 or later)',
            'How to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            Option: 'Website',
            'How to get it': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'Versions per the changelog and docs: macOS 1.9.0 (22 December 2026) and Windows 1.3.1 (23 December 2026); the site also lists iOS 1.3.2 and Android 1.2.1. The Commercial plans are listed in euros: Individual from €5 a month, Team from €19 a month and Enterprise from €199 a month, and the site says you may pay more than the listed price. PromptQuorum did not download or run the installers.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The Mac docs name macOS 14 or later with 8 GB of RAM as the minimum; other platforms list their own limits.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 (Sonoma) or later; Apple silicon recommended, Intel supported; 8 GB RAM minimum, 16 GB or more recommended',
          },
          {
            Item: 'Mac extras',
            'What the sources say': 'Apple SpeechAnalyzer and Apple Intelligence features need macOS 26 or later; Apple Translate features need macOS 15 or later',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 (build 19041) or 11, x64, .NET 11 runtime; optional NVIDIA CUDA, Vulkan or AMD ROCm acceleration for local models',
          },
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 18 or later; Apple Watch app needs watchOS 11 or later',
          },
          {
            Item: 'Android',
            'What the sources say': 'Android 10 or later',
          },
          {
            Item: 'Disk',
            'What the sources say': 'Free space for the local models you download; they are fetched inside the app',
          },
        ],
        note: 'No speed or accuracy figures are published in the pages we read, so performance on your hardware is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or the docs; none has been tested.**',
        ],
        items: [
          '**Dictation anywhere.** A hotkey inserts speech into the active field, with per-app or per-website rules; on Mac, Accessibility access is optional and the text otherwise goes to the clipboard for ⌘V.',
          '**Local engines.** WhisperKit (Whisper models, 99+ languages), Parakeet TDT v3 (25 European languages), Apple SpeechAnalyzer on macOS 26 and later, and a whisper.cpp add-on on Windows.',
          '**Workflows.** Steps that remove filler words, fix punctuation, format notes and translate, using the language model you choose.',
          '**Files and history.** File and video transcription with a watch folder, searchable history, snippets and a personal dictionary.',
          '**Automation.** A local API, a command-line tool, an SDK and add-ons, including Obsidian and MCP; the site counts 64 add-ons.',
          '**Phones.** iPhone, iPad and Android apps, and a paired phone can transcribe with the Mac’s models over the local network, which is a Premium option per the docs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, TypeWhisper collects no telemetry by default and processes and stores audio and transcriptions on your device; a cloud or custom endpoint only receives the data for requests you route to it.** The Android section lists cloud speech engines and language-model providers that work only after you pick them and enter your own API key.',
          'The website uses a self-hosted Plausible instance for aggregate page statistics, and an optional “Improve TypeWhisper” feature can send selected corrections after you review and confirm them manually. Ask History sends your question and matching excerpts of your history to the language-model provider you choose; audio is not sent.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People on several platforms** who want one dictation app for Mac, Windows, iPhone and Android with an open-source core.',
          '**Privacy-minded users** who want to choose a local engine and add a cloud provider only when they need one.',
          '**Teams and developers** who want a local API, a command-line tool or managed settings, which the docs describe for Mac and Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The pages we read publish no benchmark and PromptQuorum ran no recordings.',
          '**Privacy statements.** The no-telemetry and on-device claims were not checked against the code or network traffic.',
          '**Lifetime price.** The pricing page shows a monthly and a Lifetime option, but the Lifetime amount was not visible in the page text we read.',
          '**Version parity.** The platforms ship different version numbers, so features described for macOS may not be in the Windows, iOS or Android app yet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Superwhisper](/power-local-llm/superwhisper-review)',
            Platforms: 'Mac, Windows, Linux, iPhone, Android',
            'Price / license': 'Free plan / paid Pro, closed source',
            'Key difference': 'Dictation with on-device and cloud models, on five platforms',
          },
          {
            App: '[Whispering](/power-local-llm/whispering-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Open-source dictation with local models or a cloud service you choose',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac, iPhone, iPad',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Local Whisper and Parakeet transcription for files and dictation on Apple devices',
          },
          {
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Offline transcription on Apple devices with speaker labels',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against TypeWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is TypeWhisper free?',
            a: 'The core app is free and open source under GPLv3, including internal use at work, according to the pricing page. This is not legal advice. Premium features need a Commercial license from €5 a month.',
          },
          {
            q: 'Does TypeWhisper work offline?',
            a: 'The docs say its local engines work offline once the model is downloaded. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Which TypeWhisper features need a license?',
            a: 'Per the pricing page: syncing the dictionary and snippets, Learn from Corrections and Ask History, plus non-GPL terms, procurement and priority support.',
          },
          {
            q: 'Who makes TypeWhisper?',
            a: 'The legal notice names Marco Hillger in Zeuthen, Germany as responsible for the site and the project.',
          },
          {
            q: 'What is the latest version of TypeWhisper?',
            a: 'The changelog lists macOS 1.9.0 and Windows 1.3.1 as the latest stable versions; the macOS 1.9.0 release on GitHub is dated 22 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TypeWhisper is an actively released dictation app that, per its website, runs local engines on the device, covers Mac, Windows, iPhone and Android, and keeps its core free under GPLv3. Against that, sync and learning from corrections need a Commercial license, the Windows GitHub installer is unsigned, platform versions differ, and no accuracy or privacy claim was tested here. Start with the free core and a local engine, and add a cloud provider only if you accept that those requests leave your device.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[TypeWhisper website](https://www.typewhisper.com/en/) — product summary, platforms and engines, checked 26 December 2026.',
          '[Pricing and licensing](https://www.typewhisper.com/en/pricing/) — GPLv3 core and Commercial plans.',
          '[Changelog](https://www.typewhisper.com/en/changelog/) — stable versions and the Windows installer note.',
          '[Privacy policy](https://www.typewhisper.com/en/privacy/) — data flow, last updated December 2026.',
          '[Legal notice](https://www.typewhisper.com/en/legal-notice/) — responsible party.',
          '[TypeWhisper on GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — macOS 1.9.0 release notes and download.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation for five platforms with local and cloud models.',
          '[Whispering Review](/power-local-llm/whispering-review) — free AGPL-licensed dictation for desktop.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Apple devices.',
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline transcription with speaker labels.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'TypeWhisper Review: What the Free Core Leaves to Premium',
      description: 'TypeWhisper review: GPLv3 dictation app for Mac, Windows, iPhone and Android with local engines. Which features need a Commercial license, platform versions and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/typewhisper-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a dictation app that runs speech engines locally',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'TypeWhisper',
          url: 'https://www.typewhisper.com/en/',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'macOS, Windows, iOS, iPadOS, Android',
          softwareVersion: '1.9.0',
          license: 'https://www.gnu.org/licenses/gpl-3.0.html',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'EUR',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/typewhisper-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'TypeWhisper Review',
          item: 'https://www.promptquorum.com/power-local-llm/typewhisper-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TypeWhisper-Rezension: Was der freie Kern Premium überlässt',
    seoTitle: 'TypeWhisper: Was der freie GPLv3-Kern Premium überlässt',
    intro: '[TypeWhisper](https://www.typewhisper.com/de/) ist eine Diktier-App für macOS, Windows, iPhone, iPad und Android, die laut Website lokale Engines auf dem Gerät ausführt und Cloud-Anbieter erst nutzt, wenn Sie einen hinzufügen. Der Kern ist unter GPLv3 kostenlos, einige Funktionen erfordern eine Commercial-Lizenz ab 5 € im Monat. Diese Rezension gibt Website, Dokumentation, Changelog, Datenschutzerklärung und Impressum wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'TypeWhisper ist eine GPLv3-Diktier-App für Mac, Windows, iPhone und Android mit lokalen Engines. Sync und Lernen brauchen eine Lizenz ab 5 €/Monat.',
    twitterDescription: 'TypeWhisper-Rezension: GPLv3-Diktat mit lokalen Engines für Mac, Windows, iPhone und Android. Welche Funktionen eine Lizenz brauchen und was das Gerät verlässt.',
    audience: 'Menschen, die wissen möchten, was TypeWhisper auf dem Gerät leistet, welche Funktionen eine Commercial-Lizenz brauchen, wie sich die Plattformen in der Version unterscheiden und was die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TypeWhisper Rezension',
    targetKeywords: [
      'typewhisper rezension',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper preis',
      'typewhisper offline diktieren',
      'typewhisper open source',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper (macOS-Version 1.9.0, veröffentlicht am 22. Dezember 2026) ist eine Open-Source-Diktier-App, deren lokale Engines auf Ihrem eigenen Gerät laufen; der Kern bleibt laut Website unter GPLv3 kostenlos.** Premium-Sync, Lernen aus Korrekturen und Ask History brauchen eine Commercial-Lizenz, und jedes hier beschriebene Verhalten ist eine Aussage des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Bleibt meine Stimme bei TypeWhisper auf dem Gerät?',
        answer: 'Mit lokalen Engines ja, laut Datenschutzerklärung: Audioverarbeitung, Transkription und Speicherung erfolgen standardmäßig auf dem Gerät. Wenn Sie eine Cloud-Engine hinzufügen und auswählen, gehen die Daten dieser Anfrage an den gewählten Anbieter.',
        bullets: [
          'Auf der Website genannte lokale Engines sind WhisperKit, Parakeet TDT v3 und unter Windows whisper.cpp.',
          'Laut Website gibt es keine Telemetrie, und für die Kernfunktionen ist kein Konto nötig.',
          'Cloud-Engines wie OpenAI oder Zoom Scribe sind optional und erfordern eigene Einrichtung.',
          'Premium-Sync und Lernen aus Korrekturen brauchen eine Commercial-Lizenz ab 5 € im Monat.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie TypeWhisper installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist TypeWhisper?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper ist eine Diktier-App für Mac, Windows, iPhone, iPad und Android, die standardmäßig mit lokalen Engines transkribiert und Cloud-Engines nur auf Wunsch einbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Tastenkombination, sprechen, und der Text landet im aktiven Feld; das Sprachmodell läuft laut Hersteller auf Ihrem Gerät, sofern Sie keinen Cloud-Anbieter wählen.',
          },
        ],
        items: [
          'Pflege: macOS 1.9.0 erschien am 22. Dezember 2026 und Windows 1.3.1 am 23. Dezember 2026 laut Changelog, und Release Candidates für 1.9.1 lagen bereits auf GitHub; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Lizenz: Der Kern steht unter GPLv3 und ist kostenlos, laut Preisseite auch für den internen Einsatz im Beruf; Commercial-Pläne beginnen bei 5 € im Monat.',
          'Versionen weichen ab: Die Website nennt macOS 1.9.0, Windows 1.3.1, iOS 1.3.2 und Android 1.2.1.',
          'Hersteller: Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt.',
          'Grundlage: Website, Doku, Changelog, Datenschutzerklärung und Impressum, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat TypeWhisper weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie TypeWhisper installieren',
        content: '**Der freie GPLv3-Kern deckt Diktat mit lokalen Engines ab, aber Sync, Lernen aus Korrekturen und Ask History brauchen eine Commercial-Lizenz, und der Windows-Installer von GitHub ist nicht codesigniert.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Laut [Preisseite](https://www.typewhisper.com/de/pricing/) schaltet eine Commercial-Lizenz ab 5 € im Monat Wörterbuch- und Snippet-Sync, Lernen aus Korrekturen und Ask History frei; die Lizenzierung wird als auf Vertrauen beruhend beschrieben.',
          'Bekannte Einschränkung: Der [Windows-Changelog](https://www.typewhisper.com/de/changelog/) nennt die GitHub-Installer, auch die MSI, nicht codesigniert, sodass Windows SmartScreen nachfragen kann; die Windows-Doku empfiehlt stattdessen die Microsoft-Store-Version.',
          'Vorsicht: Wenn Sie eine Cloud-Engine oder einen Sprachmodell-Anbieter hinzufügen, gehen laut [Datenschutzerklärung](https://www.typewhisper.com/de/privacy/) die Daten dieser Anfrage, auch Auszüge aus Ask History, an diesen Anbieter.',
          'Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review) als Closed-Source-Option auf denselben fünf Plattformen oder [Whispering](/de/power-local-llm/whispering-review) unter AGPL-3.0.',
          'Was diese Seite ergänzt: Lizenz, Plattformversionen und Datenfluss an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat TypeWhisper weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'Was ist TypeWhisper?',
        content: [
          '**TypeWhisper ist eine Sprache-zu-Text-App, die laut Website in das aktive Textfeld jeder App diktiert und lokale Engines, Regeln pro App und Workflows auf demselben Gerät bietet.** Der Slogan lautet „Speak once. Keep writing everywhere.“, und die App erscheint für macOS, Windows, iOS und iPadOS (mit Apple-Watch-App) und Android.',
          'Der Code liegt öffentlich bei GitHub in der Organisation TypeWhisper, mit getrennten Repositories für macOS und Windows unter GPL-3.0. Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt, und die Seite trägt den Hinweis „Made in Germany“.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**TypeWhisper wird je nach Plattform per Direkt-Download, Homebrew oder Store installiert.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14 oder neuer)',
            'So erhalten Sie sie': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) oder `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            Option: 'Windows 10 oder 11 (x64)',
            'So erhalten Sie sie': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) oder [GitHub-Releases](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            Option: 'iPhone und iPad (iOS 18 oder neuer)',
            'So erhalten Sie sie': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            Option: 'Android (Android 10 oder neuer)',
            'So erhalten Sie sie': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[typewhisper.com](https://www.typewhisper.com/de/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[typewhisper.com/de/privacy](https://www.typewhisper.com/de/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie sie': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'Versionen laut Changelog und Doku: macOS 1.9.0 (22. Dezember 2026) und Windows 1.3.1 (23. Dezember 2026); die Website nennt außerdem iOS 1.3.2 und Android 1.2.1. Die Commercial-Pläne stehen in Euro: Individual ab 5 € im Monat, Team ab 19 € im Monat und Enterprise ab 199 € im Monat; laut Seite dürfen Sie mehr als den genannten Preis zahlen. PromptQuorum hat die Installer weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Mac-Doku nennt macOS 14 oder neuer mit mindestens 8 GB RAM; andere Plattformen nennen eigene Grenzen.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 14.0 (Sonoma) oder neuer; Apple Silicon empfohlen, Intel unterstützt; mindestens 8 GB RAM, empfohlen 16 GB oder mehr',
          },
          {
            Punkt: 'Mac-Extras',
            'Was die Quellen sagen': 'Apple SpeechAnalyzer und Apple-Intelligence-Funktionen brauchen macOS 26 oder neuer; Apple-Translate-Funktionen brauchen macOS 15 oder neuer',
          },
          {
            Punkt: 'Windows',
            'Was die Quellen sagen': 'Windows 10 (Build 19041) oder 11, x64, .NET-11-Runtime; optionale Beschleunigung mit NVIDIA CUDA, Vulkan oder AMD ROCm für lokale Modelle',
          },
          {
            Punkt: 'iPhone und iPad',
            'Was die Quellen sagen': 'iOS oder iPadOS 18 oder neuer; die Apple-Watch-App braucht watchOS 11 oder neuer',
          },
          {
            Punkt: 'Android',
            'Was die Quellen sagen': 'Android 10 oder neuer',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Freier Platz für die lokalen Modelle, die Sie laden; sie werden in der App heruntergeladen',
          },
        ],
        note: 'In den gelesenen Seiten stehen keine Angaben zu Geschwindigkeit oder Genauigkeit, daher ist die Leistung auf Ihrer Hardware unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website oder aus der Doku; keiner wurde getestet.**',
        ],
        items: [
          '**Diktat überall.** Eine Tastenkombination fügt Sprache in das aktive Feld ein, mit Regeln pro App oder Website; auf dem Mac ist der Bedienungshilfen-Zugriff optional, sonst landet der Text in der Zwischenablage für ⌘V.',
          '**Lokale Engines.** WhisperKit (Whisper-Modelle, über 99 Sprachen), Parakeet TDT v3 (25 europäische Sprachen), Apple SpeechAnalyzer ab macOS 26 und ein whisper.cpp-Add-on unter Windows.',
          '**Workflows.** Schritte, die Füllwörter entfernen, Zeichensetzung korrigieren, Notizen formatieren und übersetzen, mit dem Sprachmodell Ihrer Wahl.',
          '**Dateien und Verlauf.** Datei- und Video-Transkription mit Überwachungsordner, durchsuchbarer Verlauf, Snippets und ein persönliches Wörterbuch.',
          '**Automatisierung.** Eine lokale API, ein Kommandozeilenwerkzeug, ein SDK und Add-ons, darunter Obsidian und MCP; die Website zählt 64 Add-ons.',
          '**Smartphones.** Apps für iPhone, iPad und Android; ein gekoppeltes Telefon kann laut Doku mit den Modellen des Mac über das lokale Netzwerk transkribieren, eine Premium-Option.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt TypeWhisper standardmäßig keine Telemetrie und verarbeitet und speichert Audio und Transkriptionen auf Ihrem Gerät; ein Cloud- oder eigener Endpunkt erhält nur die Daten der Anfragen, die Sie dorthin leiten.** Der Android-Abschnitt nennt Cloud-Sprach-Engines und Sprachmodell-Anbieter, die erst funktionieren, wenn Sie sie wählen und einen eigenen API-Schlüssel eintragen.',
          'Die Website nutzt eine selbst betriebene Plausible-Instanz für aggregierte Seitenstatistik, und die optionale Funktion „Improve TypeWhisper“ kann ausgewählte Korrekturen senden, nachdem Sie sie geprüft und manuell bestätigt haben. Ask History sendet Ihre Frage und passende Auszüge Ihres Verlaufs an den Sprachmodell-Anbieter Ihrer Wahl; Audio wird nicht gesendet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen mit mehreren Plattformen**, die eine Diktier-App für Mac, Windows, iPhone und Android mit Open-Source-Kern wünschen.',
          '**Datenschutzbewusste Nutzer**, die eine lokale Engine wählen und einen Cloud-Anbieter nur bei Bedarf hinzufügen möchten.',
          '**Teams und Entwickler**, die eine lokale API, ein Kommandozeilenwerkzeug oder verwaltete Einstellungen wollen, die die Doku für Mac und Windows beschreibt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** Die gelesenen Seiten veröffentlichen keinen Benchmark, und PromptQuorum hat keine Aufnahmen getestet.',
          '**Datenschutzaussagen.** Die Aussagen zu fehlender Telemetrie und Verarbeitung auf dem Gerät wurden nicht am Code oder am Netzwerkverkehr geprüft.',
          '**Lifetime-Preis.** Die Preisseite zeigt eine monatliche und eine Lifetime-Option, doch der Lifetime-Betrag war im gelesenen Seitentext nicht sichtbar.',
          '**Versionsgleichstand.** Die Plattformen haben unterschiedliche Versionsnummern, daher kann eine für macOS beschriebene Funktion in der Windows-, iOS- oder Android-App noch fehlen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Superwhisper](/de/power-local-llm/superwhisper-review)',
            Plattformen: 'Mac, Windows, Linux, iPhone, Android',
            'Preis / Lizenz': 'Gratis-Tarif / kostenpflichtiges Pro, Closed Source',
            'Wichtigster Unterschied': 'Diktat mit Modellen auf dem Gerät und in der Cloud auf fünf Plattformen',
          },
          {
            App: '[Whispering](/de/power-local-llm/whispering-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Open-Source-Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac, iPhone, iPad',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Lokale Whisper- und Parakeet-Transkription für Dateien und Diktat auf Apple-Geräten',
          },
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Offline-Transkription auf Apple-Geräten mit Sprecherkennzeichnung',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite. Keine wurde gegen TypeWhisper getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist TypeWhisper kostenlos?',
            a: 'Laut Preisseite ist die Kern-App kostenlos und Open Source unter GPLv3, auch für den internen Einsatz im Beruf. Das ist keine Rechtsberatung. Premium-Funktionen brauchen eine Commercial-Lizenz ab 5 € im Monat.',
          },
          {
            q: 'Funktioniert TypeWhisper offline?',
            a: 'Laut Doku arbeiten die lokalen Engines offline, sobald das Modell geladen ist. PromptQuorum hat die App nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Welche Funktionen von TypeWhisper brauchen eine Lizenz?',
            a: 'Laut Preisseite: Sync von Wörterbuch und Snippets, Lernen aus Korrekturen und Ask History sowie Nicht-GPL-Bedingungen, Beschaffung und bevorzugter Support.',
          },
          {
            q: 'Wer entwickelt TypeWhisper?',
            a: 'Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt.',
          },
          {
            q: 'Was ist die aktuelle Version von TypeWhisper?',
            a: 'Der Changelog nennt macOS 1.9.0 und Windows 1.3.1 als neueste stabile Versionen; das macOS-Release 1.9.0 auf GitHub trägt das Datum 22. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'TypeWhisper ist eine aktiv veröffentlichte Diktier-App, die laut Website lokale Engines auf dem Gerät ausführt, Mac, Windows, iPhone und Android abdeckt und ihren Kern unter GPLv3 kostenlos hält. Dagegen brauchen Sync und Lernen aus Korrekturen eine Commercial-Lizenz, der Windows-Installer von GitHub ist nicht signiert, die Plattformversionen weichen ab, und keine Aussage zu Genauigkeit oder Datenschutz wurde hier getestet. Beginnen Sie mit dem freien Kern und einer lokalen Engine und fügen Sie einen Cloud-Anbieter nur hinzu, wenn Sie akzeptieren, dass diese Anfragen Ihr Gerät verlassen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[TypeWhisper-Website](https://www.typewhisper.com/de/) — Produktüberblick, Plattformen und Engines, geprüft am 26. Dezember 2026.',
          '[Preise und Lizenz](https://www.typewhisper.com/de/pricing/) — GPLv3-Kern und Commercial-Pläne.',
          '[Changelog](https://www.typewhisper.com/de/changelog/) — stabile Versionen und Hinweis zum Windows-Installer.',
          '[Datenschutzerklärung](https://www.typewhisper.com/de/privacy/) — Datenfluss, zuletzt aktualisiert im Dezember 2026.',
          '[Impressum](https://www.typewhisper.com/de/legal-notice/) — Verantwortlicher.',
          '[TypeWhisper auf GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — Release-Notizen und Download für macOS 1.9.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Superwhisper Rezension](/de/power-local-llm/superwhisper-review) — Diktat für fünf Plattformen mit lokalen und Cloud-Modellen.',
          '[Whispering Rezension](/de/power-local-llm/whispering-review) — kostenloses Diktat unter AGPL für den Desktop.',
          '[MacWhisper Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Apple-Geräte.',
          '[Whisper Notes Rezension](/de/power-local-llm/whisper-notes-review) — Offline-Transkription mit Sprecherkennzeichnung.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de TypeWhisper: lo que el núcleo gratuito deja a Premium',
    seoTitle: 'TypeWhisper: lo que el núcleo GPLv3 gratis deja a Premium',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/) es una app de voz a texto para macOS, Windows, iPhone, iPad y Android que, según su web, ejecuta motores locales en el dispositivo y no usa proveedores en la nube hasta que añades uno. Su núcleo es gratuito bajo GPLv3, mientras que algunas funciones requieren una licencia Commercial desde 5 € al mes. Esta reseña recoge la web, la documentación, el registro de cambios, la política de privacidad y el aviso legal leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'TypeWhisper es una app de dictado GPLv3 para Mac, Windows, iPhone y Android con motores locales. Sincronizar y aprender requieren licencia desde 5 €/mes.',
    twitterDescription: 'Reseña de TypeWhisper: dictado GPLv3 con motores locales en Mac, Windows, iPhone y Android. Qué funciones requieren licencia y qué sale del dispositivo.',
    audience: 'Personas que quieren saber qué hace TypeWhisper en el dispositivo, qué funciones requieren una licencia Commercial, cómo difieren las versiones por plataforma y qué dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de TypeWhisper',
    targetKeywords: [
      'reseña typewhisper',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper precio',
      'typewhisper dictado sin conexión',
      'typewhisper código abierto',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper (versión 1.9.0 para macOS, publicada el 22 de diciembre de 2026) es una app de dictado de código abierto cuyos motores locales se ejecutan en tu propio dispositivo, y según su web el núcleo sigue siendo gratuito bajo GPLv3.** La sincronización Premium, el aprendizaje de correcciones y Ask History requieren una licencia Commercial, y cada comportamiento descrito aquí es una afirmación del desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿TypeWhisper mantiene mi voz en mi dispositivo?',
        answer: 'Con motores locales, sí según su política de privacidad: el procesamiento de audio, la transcripción y el almacenamiento ocurren por defecto en el dispositivo. Si añades y seleccionas un motor en la nube, los datos de esa solicitud van al proveedor elegido.',
        bullets: [
          'Los motores locales que cita la web incluyen WhisperKit, Parakeet TDT v3 y, en Windows, whisper.cpp.',
          'Según la web no hay telemetría y no hace falta cuenta para las funciones básicas.',
          'Los motores en la nube como OpenAI o Zoom Scribe son opcionales y requieren configuración propia.',
          'La sincronización Premium y el aprendizaje de correcciones requieren una licencia Commercial desde 5 € al mes.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar TypeWhisper',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es TypeWhisper?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper es una app de dictado para Mac, Windows, iPhone, iPad y Android que transcribe por defecto con motores locales y trata los motores en la nube como opción voluntaria.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas un atajo, hablas y el texto se inserta en el campo activo; el modelo de voz se ejecuta en tu dispositivo salvo que elijas un proveedor en la nube, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: macOS 1.9.0 se publicó el 22 de diciembre de 2026 y Windows 1.3.1 el 23 de diciembre de 2026 según el registro de cambios, y ya había candidatas de la 1.9.1 en GitHub; no se aplica advertencia de proyecto abandonado.',
          'Licencia: el núcleo es GPLv3 y gratuito, también para uso interno en el trabajo según la página de precios; los planes Commercial empiezan en 5 € al mes.',
          'Las versiones difieren: la web indica macOS 1.9.0, Windows 1.3.1, iOS 1.3.2 y Android 1.2.1.',
          'Desarrollador: el aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable de la web y el proyecto.',
          'Base: web, documentación, registro de cambios, política de privacidad y aviso legal leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido TypeWhisper. Las afirmaciones sobre velocidad, precisión y privacidad de abajo son las del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar TypeWhisper',
        content: '**El núcleo GPLv3 gratuito cubre el dictado con motores locales, pero la sincronización, el aprendizaje de correcciones y Ask History requieren una licencia Commercial, y el instalador de Windows de GitHub no está firmado.**',
        items: [
          'Lo que la portada no destaca: según la [página de precios](https://www.typewhisper.com/en/pricing/), una licencia Commercial desde 5 € al mes desbloquea la sincronización de diccionario y fragmentos, el aprendizaje de correcciones y Ask History; la licencia se describe como basada en la confianza.',
          'Límite conocido: el [registro de cambios de Windows](https://www.typewhisper.com/en/changelog/) indica que los instaladores de GitHub, incluido el MSI, no están firmados, por lo que Windows SmartScreen puede pedir confirmación; la documentación de Windows recomienda la versión de Microsoft Store.',
          'Cuidado: si añades un motor en la nube o un proveedor de modelos de lenguaje, la [política de privacidad](https://www.typewhisper.com/en/privacy/) indica que los datos de esa solicitud, incluidos los fragmentos de Ask History, van a ese proveedor.',
          'Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review) como opción de código cerrado en las mismas cinco plataformas, o [Whispering](/es/power-local-llm/whispering-review) bajo AGPL-3.0.',
          'Lo que añade esta página: licencia, versiones por plataforma y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado TypeWhisper.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: '¿Qué es TypeWhisper?',
        content: [
          '**TypeWhisper es una app de voz a texto que, según su web, dicta en el campo de texto activo de cualquier app y ofrece motores locales, reglas por app y flujos de trabajo en el mismo dispositivo.** Su lema es “Speak once. Keep writing everywhere.” y existe para macOS, Windows, iOS e iPadOS (con app para Apple Watch) y Android.',
          'El código es público en GitHub bajo la organización TypeWhisper, con repositorios separados para macOS y Windows bajo GPL-3.0. El aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable de la web y el proyecto, y el sitio lleva la mención “Made in Germany”.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**TypeWhisper se instala con descarga directa, Homebrew o una tienda, según la plataforma.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Mac (macOS 14 o posterior)',
            'Cómo conseguirla': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) o `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            'Opción': 'Windows 10 u 11 (x64)',
            'Cómo conseguirla': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) o [versiones en GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            'Opción': 'iPhone y iPad (iOS 18 o posterior)',
            'Cómo conseguirla': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            'Opción': 'Android (Android 10 o posterior)',
            'Cómo conseguirla': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'Versiones según el registro de cambios y la documentación: macOS 1.9.0 (22 de diciembre de 2026) y Windows 1.3.1 (23 de diciembre de 2026); la web también indica iOS 1.3.2 y Android 1.2.1. Los planes Commercial figuran en euros: Individual desde 5 € al mes, Team desde 19 € al mes y Enterprise desde 199 € al mes, y la web dice que puedes pagar más que el precio indicado. PromptQuorum no descargó ni ejecutó los instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La documentación de Mac indica macOS 14 o posterior con 8 GB de RAM como mínimo; otras plataformas listan sus propios límites.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.0 (Sonoma) o posterior; se recomienda Apple silicon, Intel compatible; mínimo 8 GB de RAM, recomendado 16 GB o más',
          },
          {
            Elemento: 'Extras de Mac',
            'Qué dicen las fuentes': 'Apple SpeechAnalyzer y las funciones de Apple Intelligence requieren macOS 26 o posterior; las funciones de Apple Translate requieren macOS 15 o posterior',
          },
          {
            Elemento: 'Windows',
            'Qué dicen las fuentes': 'Windows 10 (compilación 19041) u 11, x64, runtime .NET 11; aceleración opcional con NVIDIA CUDA, Vulkan o AMD ROCm para modelos locales',
          },
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 18 o posterior; la app de Apple Watch requiere watchOS 11 o posterior',
          },
          {
            Elemento: 'Android',
            'Qué dicen las fuentes': 'Android 10 o posterior',
          },
          {
            Elemento: 'Disco',
            'Qué dicen las fuentes': 'Espacio libre para los modelos locales que descargues; se obtienen dentro de la app',
          },
        ],
        note: 'Las páginas leídas no publican cifras de velocidad ni de precisión, así que el rendimiento en tu equipo es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento de abajo procede de la web o de la documentación; ninguno se ha probado.**',
        ],
        items: [
          '**Dictado en cualquier sitio.** Un atajo inserta la voz en el campo activo, con reglas por app o sitio web; en Mac el acceso de Accesibilidad es opcional y, si no, el texto va al portapapeles para ⌘V.',
          '**Motores locales.** WhisperKit (modelos Whisper, más de 99 idiomas), Parakeet TDT v3 (25 idiomas europeos), Apple SpeechAnalyzer desde macOS 26 y un complemento whisper.cpp en Windows.',
          '**Flujos de trabajo.** Pasos que quitan muletillas, corrigen la puntuación, dan formato a notas y traducen, con el modelo de lenguaje que elijas.',
          '**Archivos e historial.** Transcripción de archivos y vídeo con carpeta vigilada, historial con búsqueda, fragmentos y diccionario personal.',
          '**Automatización.** Una API local, una herramienta de línea de comandos, un SDK y complementos, incluidos Obsidian y MCP; la web cuenta 64 complementos.',
          '**Móviles.** Apps para iPhone, iPad y Android; un móvil emparejado puede transcribir con los modelos del Mac por la red local, una opción Premium según la documentación.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, TypeWhisper no recoge telemetría por defecto y procesa y guarda audio y transcripciones en tu dispositivo; un endpoint en la nube o personalizado solo recibe los datos de las solicitudes que le envías.** La sección de Android lista motores de voz en la nube y proveedores de modelos de lenguaje que solo funcionan cuando los eliges e introduces tu propia clave de API.',
          'La web usa una instancia autoalojada de Plausible para estadísticas agregadas de visitas, y la función opcional “Improve TypeWhisper” puede enviar correcciones seleccionadas después de que las revises y confirmes manualmente. Ask History envía tu pregunta y fragmentos de tu historial al proveedor de modelos de lenguaje que elijas; el audio no se envía.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con varias plataformas** que quieren una sola app de dictado para Mac, Windows, iPhone y Android con núcleo de código abierto.',
          '**Usuarios atentos a la privacidad** que quieren elegir un motor local y añadir un proveedor en la nube solo cuando lo necesiten.',
          '**Equipos y desarrolladores** que quieren una API local, una herramienta de línea de comandos o ajustes gestionados, que la documentación describe para Mac y Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Las páginas leídas no publican ningún benchmark y PromptQuorum no probó grabaciones.',
          '**Afirmaciones de privacidad.** Lo de no telemetría y procesamiento en el dispositivo no se comprobó con el código ni con el tráfico de red.',
          '**Precio Lifetime.** La página de precios muestra una opción mensual y otra Lifetime, pero el importe Lifetime no se veía en el texto de la página leída.',
          '**Paridad de versiones.** Las plataformas tienen números de versión distintos, así que una función descrita para macOS puede faltar aún en la app de Windows, iOS o Android.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Superwhisper](/es/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Precio / licencia': 'Plan gratuito / Pro de pago, código cerrado',
            'Diferencia clave': 'Dictado con modelos en el dispositivo y en la nube en cinco plataformas',
          },
          {
            App: '[Whispering](/es/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Dictado de código abierto con modelos locales o un servicio en la nube a tu elección',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Precio / licencia': 'Freemium / propietario',
            'Diferencia clave': 'Transcripción local con Whisper y Parakeet para archivos y dictado en dispositivos Apple',
          },
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'Transcripción sin conexión en dispositivos Apple con etiquetas de hablante',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a TypeWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿TypeWhisper es gratis?',
            a: 'Según la página de precios, la app base es gratuita y de código abierto bajo GPLv3, también para uso interno en el trabajo. Esto no es asesoramiento legal. Las funciones Premium requieren una licencia Commercial desde 5 € al mes.',
          },
          {
            q: '¿TypeWhisper funciona sin conexión?',
            a: 'La documentación dice que sus motores locales funcionan sin conexión una vez descargado el modelo. PromptQuorum no la ha probado sin red.',
          },
          {
            q: '¿Qué funciones de TypeWhisper requieren licencia?',
            a: 'Según la página de precios: sincronizar diccionario y fragmentos, Learn from Corrections y Ask History, además de términos no GPL, compras corporativas y soporte prioritario.',
          },
          {
            q: '¿Quién desarrolla TypeWhisper?',
            a: 'El aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable de la web y el proyecto.',
          },
          {
            q: '¿Cuál es la última versión de TypeWhisper?',
            a: 'El registro de cambios indica macOS 1.9.0 y Windows 1.3.1 como últimas versiones estables; la versión 1.9.0 de macOS en GitHub lleva fecha del 22 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'TypeWhisper es una app de dictado con lanzamientos activos que, según su web, ejecuta motores locales en el dispositivo, cubre Mac, Windows, iPhone y Android y mantiene su núcleo gratis bajo GPLv3. En contra, la sincronización y el aprendizaje de correcciones requieren una licencia Commercial, el instalador de Windows de GitHub no está firmado, las versiones por plataforma difieren y aquí no se probó ninguna afirmación de precisión o privacidad. Empieza con el núcleo gratuito y un motor local, y añade un proveedor en la nube solo si aceptas que esas solicitudes salen de tu dispositivo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de TypeWhisper](https://www.typewhisper.com/en/) — resumen del producto, plataformas y motores, consultado el 26 de diciembre de 2026.',
          '[Precios y licencias](https://www.typewhisper.com/en/pricing/) — núcleo GPLv3 y planes Commercial.',
          '[Registro de cambios](https://www.typewhisper.com/en/changelog/) — versiones estables y nota sobre el instalador de Windows.',
          '[Política de privacidad](https://www.typewhisper.com/en/privacy/) — flujo de datos, actualizada por última vez en diciembre de 2026.',
          '[Aviso legal](https://www.typewhisper.com/en/legal-notice/) — responsable.',
          '[TypeWhisper en GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — notas de la versión y descarga de macOS 1.9.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review) — dictado para cinco plataformas con modelos locales y en la nube.',
          '[Reseña de Whispering](/es/power-local-llm/whispering-review) — dictado gratuito con licencia AGPL para escritorio.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para dispositivos Apple.',
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — transcripción sin conexión con etiquetas de hablante.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Avis sur TypeWhisper : ce que le noyau gratuit laisse à Premium',
    seoTitle: 'TypeWhisper : ce que le noyau gratuit laisse à Premium',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/) est une appli de transcription vocale pour macOS, Windows, iPhone, iPad et Android qui, selon son site, exécute des moteurs locaux sur l’appareil et n’utilise un fournisseur cloud que si vous en ajoutez un. Son noyau est gratuit sous GPLv3, tandis que certaines fonctions demandent une licence Commercial à partir de 5 € par mois. Cet avis reprend le site, la documentation, le journal des modifications, la politique de confidentialité et les mentions légales lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'TypeWhisper est une appli de dictée GPLv3 pour Mac, Windows, iPhone et Android, à moteurs locaux. Synchro et apprentissage : licence dès 5 €/mois.',
    twitterDescription: 'Avis TypeWhisper : dictée GPLv3 avec moteurs locaux sur Mac, Windows, iPhone et Android. Quelles fonctions exigent une licence et ce qui quitte l’appareil.',
    audience: 'Les personnes qui veulent savoir ce que TypeWhisper fait sur l’appareil, quelles fonctions exigent une licence Commercial, comment les versions diffèrent selon la plateforme et ce que les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis TypeWhisper',
    targetKeywords: [
      'avis typewhisper',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper prix',
      'typewhisper dictée hors ligne',
      'typewhisper open source',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper (version 1.9.0 pour macOS, publiée le 22 décembre 2026) est une appli de dictée open source dont les moteurs locaux tournent sur votre propre appareil, et selon son site le noyau reste gratuit sous GPLv3.** La synchro Premium, l’apprentissage des corrections et Ask History demandent une licence Commercial, et chaque comportement décrit ici est une déclaration de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'TypeWhisper garde-t-il ma voix sur mon appareil ?',
        answer: 'Avec les moteurs locaux, oui selon sa politique de confidentialité : le traitement audio, la transcription et le stockage se font par défaut sur l’appareil. Si vous ajoutez et sélectionnez un moteur cloud, les données de cette requête partent chez le fournisseur choisi.',
        bullets: [
          'Les moteurs locaux cités sur le site incluent WhisperKit, Parakeet TDT v3 et, sous Windows, whisper.cpp.',
          'Selon le site, il n’y a pas de télémétrie et aucun compte n’est nécessaire pour les fonctions de base.',
          'Les moteurs cloud comme OpenAI ou Zoom Scribe sont facultatifs et demandent votre propre configuration.',
          'La synchro Premium et l’apprentissage des corrections exigent une licence Commercial dès 5 € par mois.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer TypeWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que TypeWhisper ?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper est une appli de dictée pour Mac, Windows, iPhone, iPad et Android qui transcrit par défaut avec des moteurs locaux et traite les moteurs cloud comme une option.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur un raccourci, vous parlez, et le texte s’insère dans le champ actif ; le modèle vocal tourne sur votre appareil sauf si vous choisissez un fournisseur cloud, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : macOS 1.9.0 est sorti le 22 décembre 2026 et Windows 1.3.1 le 23 décembre 2026 d’après le journal des modifications, et des versions candidates de la 1.9.1 étaient déjà sur GitHub ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : le noyau est sous GPLv3 et gratuit, y compris pour un usage interne au travail selon la page des tarifs ; les formules Commercial débutent à 5 € par mois.',
          'Les versions diffèrent : le site indique macOS 1.9.0, Windows 1.3.1, iOS 1.3.2 et Android 1.2.1.',
          'Éditeur : les mentions légales nomment Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet.',
          'Base : site, documentation, journal des modifications, politique de confidentialité et mentions légales lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré TypeWhisper. Les affirmations sur la vitesse, la précision et la confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer TypeWhisper',
        content: '**Le noyau GPLv3 gratuit couvre la dictée avec moteurs locaux, mais la synchro, l’apprentissage des corrections et Ask History exigent une licence Commercial, et l’installeur Windows de GitHub n’est pas signé.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : selon la [page des tarifs](https://www.typewhisper.com/en/pricing/), une licence Commercial dès 5 € par mois débloque la synchro du dictionnaire et des extraits, l’apprentissage des corrections et Ask History ; la licence est décrite comme reposant sur la confiance.',
          'Limite connue : le [journal des modifications Windows](https://www.typewhisper.com/en/changelog/) indique que les installeurs GitHub, MSI compris, ne sont pas signés, si bien que Windows SmartScreen peut demander confirmation ; la documentation Windows recommande la version du Microsoft Store.',
          'Attention : si vous ajoutez un moteur cloud ou un fournisseur de modèles de langage, la [politique de confidentialité](https://www.typewhisper.com/en/privacy/) indique que les données de cette requête, y compris les extraits d’Ask History, vont à ce fournisseur.',
          'Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), option à code fermé sur les mêmes cinq plateformes, ou [Whispering](/fr/power-local-llm/whispering-review) sous AGPL-3.0.',
          'Ce que cette page ajoute : licence, versions par plateforme et flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé TypeWhisper.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'Qu’est-ce que TypeWhisper ?',
        content: [
          '**TypeWhisper est une appli de transcription vocale qui, selon son site, dicte dans le champ de texte actif de n’importe quelle appli et propose des moteurs locaux, des règles par appli et des workflows sur le même appareil.** Sa devise est « Speak once. Keep writing everywhere. » et elle existe pour macOS, Windows, iOS et iPadOS (avec une appli Apple Watch) et Android.',
          'Le code est public sur GitHub dans l’organisation TypeWhisper, avec des dépôts distincts pour macOS et Windows sous GPL-3.0. Les mentions légales nomment Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet, et le site porte la mention « Made in Germany ».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**TypeWhisper s’installe par téléchargement direct, Homebrew ou une boutique, selon la plateforme.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14 ou plus récent)',
            'Comment l’obtenir': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) ou `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            Option: 'Windows 10 ou 11 (x64)',
            'Comment l’obtenir': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) ou [versions GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            Option: 'iPhone et iPad (iOS 18 ou plus récent)',
            'Comment l’obtenir': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            Option: 'Android (Android 10 ou plus récent)',
            'Comment l’obtenir': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'Versions d’après le journal des modifications et la documentation : macOS 1.9.0 (22 décembre 2026) et Windows 1.3.1 (23 décembre 2026) ; le site indique aussi iOS 1.3.2 et Android 1.2.1. Les formules Commercial sont en euros : Individual dès 5 € par mois, Team dès 19 € par mois et Enterprise dès 199 € par mois, et le site dit que vous pouvez payer davantage que le prix indiqué. PromptQuorum n’a ni téléchargé ni exécuté les installeurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La documentation Mac indique macOS 14 ou plus récent avec 8 Go de RAM au minimum ; les autres plateformes listent leurs propres limites.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 (Sonoma) ou plus récent ; Apple silicon recommandé, Intel pris en charge ; 8 Go de RAM minimum, 16 Go ou plus recommandés',
          },
          {
            'Élément': 'Extras Mac',
            'Ce que disent les sources': 'Apple SpeechAnalyzer et les fonctions Apple Intelligence exigent macOS 26 ou plus récent ; les fonctions Apple Translate exigent macOS 15 ou plus récent',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 (build 19041) ou 11, x64, runtime .NET 11 ; accélération facultative NVIDIA CUDA, Vulkan ou AMD ROCm pour les modèles locaux',
          },
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 18 ou plus récent ; l’appli Apple Watch exige watchOS 11 ou plus récent',
          },
          {
            'Élément': 'Android',
            'Ce que disent les sources': 'Android 10 ou plus récent',
          },
          {
            'Élément': 'Disque',
            'Ce que disent les sources': 'Espace libre pour les modèles locaux que vous téléchargez ; ils sont récupérés dans l’appli',
          },
        ],
        note: 'Les pages lues ne publient aucun chiffre de vitesse ou de précision, donc les performances sur votre matériel sont inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          '**Dictée partout.** Un raccourci insère la parole dans le champ actif, avec des règles par appli ou par site ; sur Mac, l’accès Accessibilité est facultatif et sinon le texte va dans le presse-papiers pour ⌘V.',
          '**Moteurs locaux.** WhisperKit (modèles Whisper, plus de 99 langues), Parakeet TDT v3 (25 langues européennes), Apple SpeechAnalyzer à partir de macOS 26 et un module whisper.cpp sous Windows.',
          '**Workflows.** Des étapes qui suppriment les mots parasites, corrigent la ponctuation, mettent en forme les notes et traduisent, avec le modèle de langage de votre choix.',
          '**Fichiers et historique.** Transcription de fichiers et de vidéos avec dossier surveillé, historique consultable, extraits et dictionnaire personnel.',
          '**Automatisation.** Une API locale, un outil en ligne de commande, un SDK et des modules, dont Obsidian et MCP ; le site compte 64 modules.',
          '**Téléphones.** Applis iPhone, iPad et Android ; un téléphone couplé peut transcrire avec les modèles du Mac via le réseau local, une option Premium selon la documentation.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, TypeWhisper ne collecte aucune télémétrie par défaut et traite et stocke audio et transcriptions sur votre appareil ; un point d’accès cloud ou personnalisé ne reçoit que les données des requêtes que vous lui envoyez.** La section Android liste des moteurs vocaux cloud et des fournisseurs de modèles de langage qui ne fonctionnent qu’après votre choix et la saisie de votre propre clé d’API.',
          'Le site utilise une instance Plausible auto-hébergée pour des statistiques de visites agrégées, et la fonction facultative « Improve TypeWhisper » peut envoyer des corrections choisies après votre relecture et votre confirmation manuelle. Ask History envoie votre question et des extraits de votre historique au fournisseur de modèles de langage que vous choisissez ; l’audio n’est pas envoyé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes multiplateformes** qui veulent une seule appli de dictée pour Mac, Windows, iPhone et Android avec un noyau open source.',
          '**Les utilisateurs attentifs à la confidentialité** qui veulent choisir un moteur local et n’ajouter un fournisseur cloud qu’en cas de besoin.',
          '**Les équipes et les développeurs** qui veulent une API locale, un outil en ligne de commande ou des réglages gérés, que la documentation décrit pour Mac et Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Les pages lues ne publient aucun benchmark et PromptQuorum n’a testé aucun enregistrement.',
          '**Déclarations de confidentialité.** L’absence de télémétrie et le traitement sur l’appareil n’ont pas été vérifiés dans le code ni dans le trafic réseau.',
          '**Prix Lifetime.** La page des tarifs montre une option mensuelle et une option Lifetime, mais le montant Lifetime n’était pas visible dans le texte de page lu.',
          '**Parité des versions.** Les plateformes ont des numéros de version différents, donc une fonction décrite pour macOS peut manquer encore dans l’appli Windows, iOS ou Android.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Superwhisper](/fr/power-local-llm/superwhisper-review)',
            Plateformes: 'Mac, Windows, Linux, iPhone, Android',
            'Prix / licence': 'Offre gratuite / Pro payant, code fermé',
            'Différence principale': 'Dictée avec modèles sur l’appareil et cloud sur cinq plateformes',
          },
          {
            Appli: '[Whispering](/fr/power-local-llm/whispering-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Dictée open source avec modèles locaux ou service cloud de votre choix',
          },
          {
            Appli: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac, iPhone, iPad',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Transcription locale Whisper et Parakeet pour fichiers et dictée sur appareils Apple',
          },
          {
            Appli: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Transcription hors ligne sur appareils Apple avec étiquettes de locuteur',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche. Aucune n’a été testée face à TypeWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'TypeWhisper est-il gratuit ?',
            a: 'Selon la page des tarifs, l’appli de base est gratuite et open source sous GPLv3, y compris pour un usage interne au travail. Ceci ne constitue pas un conseil juridique. Les fonctions Premium exigent une licence Commercial dès 5 € par mois.',
          },
          {
            q: 'TypeWhisper fonctionne-t-il hors ligne ?',
            a: 'La documentation dit que ses moteurs locaux fonctionnent hors ligne une fois le modèle téléchargé. PromptQuorum ne l’a pas testé sans réseau.',
          },
          {
            q: 'Quelles fonctions de TypeWhisper exigent une licence ?',
            a: 'Selon la page des tarifs : la synchro du dictionnaire et des extraits, Learn from Corrections et Ask History, ainsi que des conditions non GPL, les achats d’entreprise et un support prioritaire.',
          },
          {
            q: 'Qui édite TypeWhisper ?',
            a: 'Les mentions légales nomment Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet.',
          },
          {
            q: 'Quelle est la dernière version de TypeWhisper ?',
            a: 'Le journal des modifications indique macOS 1.9.0 et Windows 1.3.1 comme dernières versions stables ; la version macOS 1.9.0 sur GitHub est datée du 22 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TypeWhisper est une appli de dictée aux publications actives qui, selon son site, exécute des moteurs locaux sur l’appareil, couvre Mac, Windows, iPhone et Android et garde son noyau gratuit sous GPLv3. En revanche, la synchro et l’apprentissage des corrections exigent une licence Commercial, l’installeur Windows de GitHub n’est pas signé, les versions varient selon la plateforme et aucune affirmation de précision ou de confidentialité n’a été testée ici. Commencez par le noyau gratuit et un moteur local, et n’ajoutez un fournisseur cloud que si vous acceptez que ces requêtes quittent votre appareil.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de TypeWhisper](https://www.typewhisper.com/en/) — présentation du produit, plateformes et moteurs, consulté le 26 décembre 2026.',
          '[Tarifs et licences](https://www.typewhisper.com/en/pricing/) — noyau GPLv3 et formules Commercial.',
          '[Journal des modifications](https://www.typewhisper.com/en/changelog/) — versions stables et note sur l’installeur Windows.',
          '[Politique de confidentialité](https://www.typewhisper.com/en/privacy/) — flux de données, dernière mise à jour en décembre 2026.',
          '[Mentions légales](https://www.typewhisper.com/en/legal-notice/) — responsable.',
          '[TypeWhisper sur GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — notes de version et téléchargement de macOS 1.9.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) — dictée pour cinq plateformes avec modèles locaux et cloud.',
          '[Avis Whispering](/fr/power-local-llm/whispering-review) — dictée gratuite sous AGPL pour ordinateur.',
          '[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription locale Whisper pour appareils Apple.',
          '[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — transcription hors ligne avec étiquettes de locuteur.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TypeWhisperレビュー：無料版の範囲とPremium限定機能',
    seoTitle: 'TypeWhisperレビュー：無料版の範囲とPremium限定機能',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/)はmacOS、Windows、iPhone、iPad、Android向けの音声入力アプリで、公式サイトによるとローカルエンジンを端末上で動かし、ユーザーが追加するまでクラウドを使いません。コアはGPLv3で無料ですが、一部機能は月額€5からのCommercialライセンスが必要です。本レビューは2026年12月26日に確認した公式サイト、ドキュメント、変更履歴、プライバシーポリシー、法的表示に基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'TypeWhisperはローカルエンジンで動くGPLv3の音声入力アプリ（Mac・Windows・iPhone・Android対応）。同期と修正の学習は月額€5からのライセンスが必要です。',
    twitterDescription: 'TypeWhisperレビュー：Mac、Windows、iPhone、Androidで使えるGPLv3の音声入力。ライセンスが必要な機能と端末の外に出るデータを整理します。',
    audience: 'TypeWhisperが端末上で何をするか、どの機能にCommercialライセンスが必要か、プラットフォームごとにバージョンがどう違うか、情報源で確認できなかった点は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TypeWhisper レビュー',
    targetKeywords: [
      'typewhisper レビュー',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper 料金',
      'typewhisper オフライン 音声入力',
      'typewhisper オープンソース',
      'typewhisper superwhisper 比較',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper（macOS版1.9.0、2026年12月22日公開）は、ローカルエンジンを自分の端末で動かすオープンソースの音声入力アプリで、公式サイトによるとコアはGPLv3のまま無料です。** Premiumの同期、修正からの学習、Ask HistoryにはCommercialライセンスが必要で、ここで述べる動作はすべて開発元の主張です。',
    quickAnswerTop: {
      ja: {
        question: 'TypeWhisperは音声を端末内にとどめますか？',
        answer: 'ローカルエンジンを使う場合は、プライバシーポリシーによると音声処理、文字起こし、保存はデフォルトで端末上で行われます。クラウドエンジンを追加して選ぶと、そのリクエストのデータは選んだ事業者に送られます。',
        bullets: [
          '公式サイトが挙げるローカルエンジンには、WhisperKit、Parakeet TDT v3、Windowsではwhisper.cppがあります。',
          '公式サイトによるとテレメトリはなく、基本機能にアカウントは不要です。',
          'OpenAIやZoom Scribeなどのクラウドエンジンは任意で、自分で設定が必要です。',
          'Premiumの同期と修正の学習には月額€5からのCommercialライセンスが必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'TypeWhisperをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'TypeWhisperとは？',
        anchor: 'what-is-typewhisper',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisperはMac、Windows、iPhone、iPad、Android向けの音声入力アプリで、標準ではローカルエンジンで文字起こしし、クラウドエンジンは任意です。',
          },
          {
            type: 'plain-terms',
            text: 'ショートカットを押して話すと、アクティブな入力欄にテキストが入ります。開発元によると、クラウドを選ばない限り音声モデルは自分の端末で動きます。',
          },
        ],
        items: [
          'メンテナンス：変更履歴によるとmacOS 1.9.0は2026年12月22日、Windows 1.3.1は2026年12月23日に公開され、GitHubには1.9.1のリリース候補も出ていました。放置プロジェクトの警告は該当しません。',
          'ライセンス：コアはGPLv3で無料、料金ページによると職場での社内利用も含まれます。Commercialプランは月額€5から。',
          'バージョンは異なります：公式サイトはmacOS 1.9.0、Windows 1.3.1、iOS 1.3.2、Android 1.2.1を掲載しています。',
          '開発元：法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としています。',
          '根拠：2026年12月26日に確認した公式サイト、ドキュメント、変更履歴、プライバシーポリシー、法的表示。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTypeWhisperをインストール、実行、計測していません。以下の速度、精度、プライバシーに関する記述はプロジェクト側の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TypeWhisperをインストールする前に',
        content: '**無料のGPLv3コアはローカルエンジンでの音声入力をカバーしますが、同期、修正からの学習、Ask HistoryにはCommercialライセンスが必要で、GitHubのWindowsインストーラーはコード署名されていません。**',
        items: [
          'トップページが前面に出していないこと：[料金ページ](https://www.typewhisper.com/en/pricing/)によると、月額€5からのCommercialライセンスで辞書とスニペットの同期、修正からの学習、Ask Historyが使えます。ライセンスは性善説による運用と説明されています。',
          '既知の制限：[Windowsの変更履歴](https://www.typewhisper.com/en/changelog/)は、MSIを含むGitHubのインストーラーはコード署名されておらず、Windows SmartScreenが確認を求める場合があると述べています。WindowsのドキュメントはMicrosoft Store版を勧めています。',
          '注意：クラウドエンジンや言語モデル事業者を追加すると、[プライバシーポリシー](https://www.typewhisper.com/en/privacy/)によれば、Ask Historyの抜粋を含むそのリクエストのデータがその事業者に送られます。',
          '代替：同じ5プラットフォームで使えるクローズドソースの[Superwhisper](/ja/power-local-llm/superwhisper-review)、またはAGPL-3.0の[Whispering](/ja/power-local-llm/whispering-review)。',
          '本ページの付加価値：ライセンス、プラットフォーム別バージョン、データの流れを1か所にまとめました。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはTypeWhisperをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'TypeWhisperとは？',
        content: [
          '**TypeWhisperは、公式サイトによるとあらゆるアプリのアクティブな入力欄へ音声入力でき、ローカルエンジン、アプリごとのルール、ワークフローを同じ端末で使える音声認識アプリです。** キャッチコピーは「Speak once. Keep writing everywhere.」で、macOS、Windows、iOS/iPadOS（Apple Watchアプリ付き）、Android向けに提供されています。',
          'コードはGitHubのTypeWhisper組織で公開されており、macOS版とWindows版は別リポジトリでGPL-3.0です。法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としており、サイトには「Made in Germany」と記されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**TypeWhisperはプラットフォームに応じて、直接ダウンロード、Homebrew、ストアのいずれかで入手します。**',
        ],
        columns: [
          '方法',
          '入手方法',
        ],
        rows: [
          {
            '方法': 'Mac（macOS 14以降）',
            '入手方法': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg)または`brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            '方法': 'Windows 10/11（x64）',
            '入手方法': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0)または[GitHubリリース](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            '方法': 'iPhoneとiPad（iOS 18以降）',
            '入手方法': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            '方法': 'Android（Android 10以降）',
            '入手方法': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            '方法': '公式サイト',
            '入手方法': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手方法': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            '方法': 'ソースコード',
            '入手方法': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: '変更履歴とドキュメントによるバージョン：macOS 1.9.0（2026年12月22日）、Windows 1.3.1（2026年12月23日）。公式サイトはiOS 1.3.2とAndroid 1.2.1も掲載しています。Commercialプランはユーロ建てで、Individualは月額€5から、Teamは月額€19から、Enterpriseは月額€199からです。表示価格より多く支払うこともできると公式サイトは述べています。価格はユーロ表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはインストーラーをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Mac向けドキュメントはmacOS 14以降とRAM最低8GBを挙げ、他のプラットフォームはそれぞれ別の要件を示しています。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記述': 'macOS 14.0（Sonoma）以降。Apple silicon推奨、Intelも対応。RAMは最低8GB、16GB以上を推奨',
          },
          {
            '項目': 'Macの追加機能',
            '情報源の記述': 'Apple SpeechAnalyzerとApple Intelligence関連機能にはmacOS 26以降、Apple Translate関連機能にはmacOS 15以降が必要',
          },
          {
            '項目': 'Windows',
            '情報源の記述': 'Windows 10（ビルド19041）または11、x64、.NET 11ランタイム。ローカルモデル向けにNVIDIA CUDA、Vulkan、AMD ROCmによる高速化が任意で使用可能',
          },
          {
            '項目': 'iPhoneとiPad',
            '情報源の記述': 'iOSまたはiPadOS 18以降。Apple WatchアプリにはwatchOS 11以降が必要',
          },
          {
            '項目': 'Android',
            '情報源の記述': 'Android 10以降',
          },
          {
            '項目': 'ディスク',
            '情報源の記述': 'ダウンロードするローカルモデル用の空き容量。モデルはアプリ内で取得されます',
          },
        ],
        note: '確認したページには速度や精度の数値が載っていないため、お使いの環境での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて公式サイトまたはドキュメントによるもので、いずれも検証していません。**',
        ],
        items: [
          '**どこでも音声入力。** ショートカットでアクティブな入力欄に音声を入力します。アプリやWebサイトごとのルールも設定可能。Macではアクセシビリティ許可は任意で、許可しない場合はクリップボードにコピーされ⌘Vで貼り付けます。',
          '**ローカルエンジン。** WhisperKit（Whisperモデル、99以上の言語）、Parakeet TDT v3（欧州25言語）、macOS 26以降のApple SpeechAnalyzer、Windows用のwhisper.cppアドオン。',
          '**ワークフロー。** 選んだ言語モデルを使い、フィラーの除去、句読点の修正、メモの整形、翻訳を行う手順。',
          '**ファイルと履歴。** 監視フォルダー付きのファイル・動画の文字起こし、検索できる履歴、スニペット、個人辞書。',
          '**自動化。** ローカルAPI、コマンドラインツール、SDK、ObsidianやMCPを含むアドオン。公式サイトでは64個のアドオンが数えられています。',
          '**スマートフォン。** iPhone、iPad、Androidアプリ。ドキュメントによると、ペアリングしたスマートフォンはローカルネットワーク経由でMacのモデルを使って文字起こしでき、これはPremiumのオプションです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、TypeWhisperは既定でテレメトリを収集せず、音声と文字起こしを端末上で処理・保存します。クラウドやカスタムのエンドポイントには、ユーザーがそこへ送るリクエストのデータだけが渡ります。** Androidの項には、ユーザーが選び自分のAPIキーを入力して初めて動作するクラウド音声エンジンと言語モデル事業者が挙げられています。',
          '公式サイトは集計用のアクセス統計に自社運用のPlausibleを使っており、任意機能「Improve TypeWhisper」は、ユーザーが確認して手動で承認した修正だけを送信できます。Ask Historyは質問と履歴の該当箇所を、選んだ言語モデル事業者に送ります。音声は送られません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**複数のプラットフォームを使う人**で、オープンソースのコアを持つ音声入力アプリをMac、Windows、iPhone、Androidで1つにまとめたい人。',
          '**プライバシーを重視する人**で、まずローカルエンジンを選び、必要なときだけクラウドを追加したい人。',
          '**チームや開発者**で、ドキュメントがMacとWindowsについて説明しているローカルAPI、コマンドラインツール、管理設定を使いたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 確認したページにはベンチマークがなく、PromptQuorumは録音でのテストをしていません。',
          '**プライバシーの主張。** テレメトリなしと端末内処理の主張は、コードやネットワーク通信で確認していません。',
          '**買い切り価格。** 料金ページには月額と買い切り（Lifetime）の選択肢がありますが、確認したページのテキストでは買い切りの金額が見えませんでした。',
          '**バージョンの差。** プラットフォームごとにバージョン番号が異なるため、macOS向けに書かれた機能がWindows、iOS、Android版にまだない場合があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Superwhisper](/ja/power-local-llm/superwhisper-review)',
            '対応環境': 'Mac、Windows、Linux、iPhone、Android',
            '価格／ライセンス': '無料プランあり／有料Pro、クローズドソース',
            '主な違い': '5つのプラットフォームで端末上モデルとクラウドモデルを使う音声入力',
          },
          {
            'アプリ': '[Whispering](/ja/power-local-llm/whispering-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ローカルモデルまたは好きなクラウドサービスを使うオープンソースの音声入力',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応環境': 'Mac、iPhone、iPad',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': 'Apple端末でファイルと音声入力をローカルのWhisperとParakeetで文字起こし',
          },
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': 'Apple端末でのオフライン文字起こし、話者ラベル付き',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式ページで確認してください。TypeWhisperとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TypeWhisperは無料ですか？',
            a: '料金ページによると、基本アプリはGPLv3の無料オープンソースで、職場での社内利用も含まれます。これは法的助言ではありません。Premium機能には月額€5からのCommercialライセンスが必要です。',
          },
          {
            q: 'TypeWhisperはオフラインで動きますか？',
            a: 'ドキュメントによると、ローカルエンジンはモデルをダウンロードした後はオフラインで動作します。PromptQuorumはネットワークなしでのテストはしていません。',
          },
          {
            q: 'TypeWhisperでライセンスが必要な機能は？',
            a: '料金ページによると、辞書とスニペットの同期、Learn from Corrections、Ask Historyのほか、非GPL条件、調達対応、優先サポートです。',
          },
          {
            q: 'TypeWhisperは誰が作っていますか？',
            a: '法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としています。',
          },
          {
            q: 'TypeWhisperの最新バージョンは？',
            a: '変更履歴は最新の安定版としてmacOS 1.9.0とWindows 1.3.1を挙げており、GitHubのmacOS 1.9.0リリースの日付は2026年12月22日です。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'TypeWhisperは、公式サイトによるとローカルエンジンを端末上で動かし、Mac、Windows、iPhone、Androidに対応し、コアをGPLv3で無料に保つ、更新が活発な音声入力アプリです。一方で、同期と修正からの学習にはCommercialライセンスが必要で、GitHubのWindowsインストーラーは署名されておらず、プラットフォームごとにバージョンが異なり、精度やプライバシーの主張はここでは検証していません。まず無料のコアとローカルエンジンで始め、クラウド事業者は、そのリクエストが端末の外に出ることを了承できる場合にだけ追加してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[TypeWhisper公式サイト](https://www.typewhisper.com/en/) — 製品概要、対応環境、エンジン（2026年12月26日確認）。',
          '[料金とライセンス](https://www.typewhisper.com/en/pricing/) — GPLv3のコアとCommercialプラン。',
          '[変更履歴](https://www.typewhisper.com/en/changelog/) — 安定版とWindowsインストーラーに関する注記。',
          '[プライバシーポリシー](https://www.typewhisper.com/en/privacy/) — データの流れ（最終更新は2026年12月）。',
          '[法的表示](https://www.typewhisper.com/en/legal-notice/) — 責任者。',
          '[GitHubのTypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — macOS 1.9.0のリリースノートとダウンロード。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — 端末上モデルとクラウドモデルを使う5プラットフォーム対応の音声入力。',
          '[Whisperingレビュー](/ja/power-local-llm/whispering-review) — AGPLライセンスの無料デスクトップ音声入力。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Apple端末向けのローカルWhisper文字起こし。',
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — 話者ラベル付きのオフライン文字起こし。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do TypeWhisper: o que o núcleo grátis deixa para o Premium',
    seoTitle: 'TypeWhisper: o que o núcleo GPLv3 grátis deixa ao Premium',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/) é um app de fala para texto para macOS, Windows, iPhone, iPad e Android que, segundo o site, executa mecanismos locais no dispositivo e só usa provedores na nuvem quando você adiciona um. O núcleo é gratuito sob a GPLv3, enquanto alguns recursos exigem uma licença Commercial a partir de €5 por mês. Esta análise reflete o site, a documentação, o registro de alterações, a política de privacidade e o aviso legal lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O TypeWhisper é um app de ditado GPLv3 para Mac, Windows, iPhone e Android com motores locais. Sincronização e aprendizado exigem licença de €5/mês.',
    twitterDescription: 'Análise do TypeWhisper: ditado GPLv3 com mecanismos locais em Mac, Windows, iPhone e Android. Quais recursos exigem licença e o que sai do dispositivo.',
    audience: 'Pessoas que querem saber o que o TypeWhisper faz no dispositivo, quais recursos exigem uma licença Commercial, como as versões variam por plataforma e o que as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise TypeWhisper',
    targetKeywords: [
      'análise typewhisper',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper preço',
      'typewhisper ditado offline',
      'typewhisper código aberto',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**O TypeWhisper (versão 1.9.0 para macOS, lançada em 22 de dezembro de 2026) é um app de ditado de código aberto cujos mecanismos locais rodam no seu próprio dispositivo, e segundo o site o núcleo continua gratuito sob a GPLv3.** A sincronização Premium, o aprendizado com correções e o Ask History exigem uma licença Commercial, e cada comportamento descrito aqui é uma declaração do desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O TypeWhisper mantém minha voz no meu dispositivo?',
        answer: 'Com mecanismos locais, sim, segundo a política de privacidade: o processamento de áudio, a transcrição e o armazenamento acontecem por padrão no dispositivo. Se você adicionar e selecionar um mecanismo na nuvem, os dados dessa solicitação vão para o provedor escolhido.',
        bullets: [
          'Os mecanismos locais citados no site incluem WhisperKit, Parakeet TDT v3 e, no Windows, whisper.cpp.',
          'Segundo o site, não há telemetria e não é preciso conta para os recursos básicos.',
          'Mecanismos na nuvem como OpenAI ou Zoom Scribe são opcionais e exigem configuração própria.',
          'A sincronização Premium e o aprendizado com correções exigem uma licença Commercial a partir de €5 por mês.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o TypeWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o TypeWhisper?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O TypeWhisper é um app de ditado para Mac, Windows, iPhone, iPad e Android que transcreve por padrão com mecanismos locais e trata os mecanismos na nuvem como opção voluntária.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta um atalho, fala e o texto entra no campo ativo; o modelo de voz roda no seu dispositivo, a menos que você escolha um provedor na nuvem, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: o macOS 1.9.0 foi lançado em 22 de dezembro de 2026 e o Windows 1.3.1 em 23 de dezembro de 2026, segundo o registro de alterações, e candidatas da 1.9.1 já estavam no GitHub; não se aplica aviso de projeto abandonado.',
          'Licença: o núcleo é GPLv3 e gratuito, inclusive para uso interno no trabalho segundo a página de preços; os planos Commercial começam em €5 por mês.',
          'As versões diferem: o site lista macOS 1.9.0, Windows 1.3.1, iOS 1.3.2 e Android 1.2.1.',
          'Desenvolvedor: o aviso legal nomeia Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto.',
          'Base: site, documentação, registro de alterações, política de privacidade e aviso legal lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o TypeWhisper. As afirmações sobre velocidade, precisão e privacidade abaixo são as do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o TypeWhisper',
        content: '**O núcleo GPLv3 gratuito cobre o ditado com mecanismos locais, mas a sincronização, o aprendizado com correções e o Ask History exigem uma licença Commercial, e o instalador do Windows no GitHub não é assinado.**',
        items: [
          'O que a página inicial não destaca: segundo a [página de preços](https://www.typewhisper.com/en/pricing/), uma licença Commercial a partir de €5 por mês libera a sincronização de dicionário e trechos, o aprendizado com correções e o Ask History; o licenciamento é descrito como baseado na confiança.',
          'Limite conhecido: o [registro de alterações do Windows](https://www.typewhisper.com/en/changelog/) diz que os instaladores do GitHub, inclusive o MSI, não são assinados, então o Windows SmartScreen pode pedir confirmação; a documentação do Windows recomenda a versão da Microsoft Store.',
          'Cuidado: se você adicionar um mecanismo na nuvem ou um provedor de modelos de linguagem, a [política de privacidade](https://www.typewhisper.com/en/privacy/) diz que os dados dessa solicitação, inclusive trechos do Ask History, vão para esse provedor.',
          'Alternativas: o [Superwhisper](/pt/power-local-llm/superwhisper-review), opção de código fechado nas mesmas cinco plataformas, ou o [Whispering](/pt/power-local-llm/whispering-review) sob AGPL-3.0.',
          'O que esta página acrescenta: licença, versões por plataforma e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o TypeWhisper.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'O que é o TypeWhisper?',
        content: [
          '**O TypeWhisper é um app de fala para texto que, segundo o site, dita no campo de texto ativo de qualquer app e oferece mecanismos locais, regras por app e fluxos de trabalho no mesmo dispositivo.** O lema é “Speak once. Keep writing everywhere.” e ele existe para macOS, Windows, iOS e iPadOS (com app para Apple Watch) e Android.',
          'O código é público no GitHub, na organização TypeWhisper, com repositórios separados para macOS e Windows sob GPL-3.0. O aviso legal nomeia Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto, e o site traz a marca “Made in Germany”.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O TypeWhisper é instalado por download direto, Homebrew ou loja, conforme a plataforma.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac (macOS 14 ou posterior)',
            'Como obter': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) ou `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            'Opção': 'Windows 10 ou 11 (x64)',
            'Como obter': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) ou [versões no GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            'Opção': 'iPhone e iPad (iOS 18 ou posterior)',
            'Como obter': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            'Opção': 'Android (Android 10 ou posterior)',
            'Como obter': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'Versões segundo o registro de alterações e a documentação: macOS 1.9.0 (22 de dezembro de 2026) e Windows 1.3.1 (23 de dezembro de 2026); o site também lista iOS 1.3.2 e Android 1.2.1. Os planos Commercial são cobrados em euros: Individual a partir de €5 por mês, Team a partir de €19 por mês e Enterprise a partir de €199 por mês, e o site diz que você pode pagar mais que o preço indicado. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não baixou nem executou os instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A documentação do Mac cita macOS 14 ou posterior com no mínimo 8 GB de RAM; as outras plataformas listam limites próprios.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'macOS 14.0 (Sonoma) ou posterior; Apple silicon recomendado, Intel compatível; mínimo de 8 GB de RAM, recomendado 16 GB ou mais',
          },
          {
            Item: 'Extras do Mac',
            'O que dizem as fontes': 'Apple SpeechAnalyzer e os recursos do Apple Intelligence exigem macOS 26 ou posterior; os recursos do Apple Translate exigem macOS 15 ou posterior',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Windows 10 (build 19041) ou 11, x64, runtime .NET 11; aceleração opcional com NVIDIA CUDA, Vulkan ou AMD ROCm para modelos locais',
          },
          {
            Item: 'iPhone e iPad',
            'O que dizem as fontes': 'iOS ou iPadOS 18 ou posterior; o app do Apple Watch exige watchOS 11 ou posterior',
          },
          {
            Item: 'Android',
            'O que dizem as fontes': 'Android 10 ou posterior',
          },
          {
            Item: 'Disco',
            'O que dizem as fontes': 'Espaço livre para os modelos locais que você baixar; eles são obtidos dentro do app',
          },
        ],
        note: 'As páginas lidas não publicam números de velocidade ou precisão, então o desempenho no seu hardware é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Ditado em qualquer lugar.** Um atalho insere a fala no campo ativo, com regras por app ou site; no Mac o acesso de Acessibilidade é opcional e, sem ele, o texto vai para a área de transferência para ⌘V.',
          '**Mecanismos locais.** WhisperKit (modelos Whisper, mais de 99 idiomas), Parakeet TDT v3 (25 idiomas europeus), Apple SpeechAnalyzer a partir do macOS 26 e um complemento whisper.cpp no Windows.',
          '**Fluxos de trabalho.** Etapas que removem hesitações, corrigem a pontuação, formatam notas e traduzem, com o modelo de linguagem que você escolher.',
          '**Arquivos e histórico.** Transcrição de arquivos e vídeos com pasta monitorada, histórico pesquisável, trechos e dicionário pessoal.',
          '**Automação.** Uma API local, uma ferramenta de linha de comando, um SDK e complementos, incluindo Obsidian e MCP; o site conta 64 complementos.',
          '**Celulares.** Apps para iPhone, iPad e Android; um celular pareado pode transcrever com os modelos do Mac pela rede local, uma opção Premium segundo a documentação.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o TypeWhisper não coleta telemetria por padrão e processa e armazena áudio e transcrições no seu dispositivo; um endpoint na nuvem ou personalizado só recebe os dados das solicitações que você envia a ele.** A seção do Android lista mecanismos de voz na nuvem e provedores de modelos de linguagem que só funcionam depois que você os escolhe e informa sua própria chave de API.',
          'O site usa uma instância própria do Plausible para estatísticas agregadas de visitas, e o recurso opcional “Improve TypeWhisper” pode enviar correções selecionadas depois que você as revisa e confirma manualmente. O Ask History envia sua pergunta e trechos do seu histórico ao provedor de modelos de linguagem que você escolher; o áudio não é enviado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não leu o código-fonte a fundo nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas com várias plataformas** que querem um único app de ditado para Mac, Windows, iPhone e Android com núcleo de código aberto.',
          '**Usuários atentos à privacidade** que querem escolher um mecanismo local e adicionar um provedor na nuvem só quando precisarem.',
          '**Equipes e desenvolvedores** que querem uma API local, uma ferramenta de linha de comando ou configurações gerenciadas, que a documentação descreve para Mac e Windows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** As páginas lidas não publicam benchmark e a PromptQuorum não testou gravações.',
          '**Declarações de privacidade.** A ausência de telemetria e o processamento no dispositivo não foram conferidos no código nem no tráfego de rede.',
          '**Preço Lifetime.** A página de preços mostra uma opção mensal e uma Lifetime, mas o valor Lifetime não estava visível no texto da página lida.',
          '**Paridade de versões.** As plataformas têm números de versão diferentes, então um recurso descrito para macOS pode ainda faltar no app de Windows, iOS ou Android.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Superwhisper](/pt/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Preço / licença': 'Plano grátis / Pro pago, código fechado',
            'Diferença principal': 'Ditado com modelos no dispositivo e na nuvem em cinco plataformas',
          },
          {
            App: '[Whispering](/pt/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Ditado de código aberto com modelos locais ou um serviço na nuvem à sua escolha',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Preço / licença': 'Freemium / proprietário',
            'Diferença principal': 'Transcrição local com Whisper e Parakeet para arquivos e ditado em dispositivos Apple',
          },
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'Transcrição offline em dispositivos Apple com rótulos de falante',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado contra o TypeWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O TypeWhisper é gratuito?',
            a: 'Segundo a página de preços, o app básico é gratuito e de código aberto sob a GPLv3, inclusive para uso interno no trabalho. Isto não é aconselhamento jurídico. Os recursos Premium exigem uma licença Commercial a partir de €5 por mês.',
          },
          {
            q: 'O TypeWhisper funciona offline?',
            a: 'A documentação diz que os mecanismos locais funcionam offline depois que o modelo é baixado. A PromptQuorum não o testou sem rede.',
          },
          {
            q: 'Quais recursos do TypeWhisper exigem licença?',
            a: 'Segundo a página de preços: sincronizar dicionário e trechos, Learn from Corrections e Ask History, além de termos não GPL, compras corporativas e suporte prioritário.',
          },
          {
            q: 'Quem desenvolve o TypeWhisper?',
            a: 'O aviso legal nomeia Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto.',
          },
          {
            q: 'Qual é a versão mais recente do TypeWhisper?',
            a: 'O registro de alterações lista macOS 1.9.0 e Windows 1.3.1 como as versões estáveis mais recentes; a versão 1.9.0 do macOS no GitHub tem data de 22 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O TypeWhisper é um app de ditado com lançamentos ativos que, segundo o site, executa mecanismos locais no dispositivo, cobre Mac, Windows, iPhone e Android e mantém o núcleo gratuito sob a GPLv3. Em contrapartida, a sincronização e o aprendizado com correções exigem uma licença Commercial, o instalador do Windows no GitHub não é assinado, as versões variam por plataforma e nenhuma afirmação de precisão ou privacidade foi testada aqui. Comece com o núcleo gratuito e um mecanismo local, e adicione um provedor na nuvem só se aceitar que essas solicitações saiam do seu dispositivo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do TypeWhisper](https://www.typewhisper.com/en/) — resumo do produto, plataformas e mecanismos, consultado em 26 de dezembro de 2026.',
          '[Preços e licenças](https://www.typewhisper.com/en/pricing/) — núcleo GPLv3 e planos Commercial.',
          '[Registro de alterações](https://www.typewhisper.com/en/changelog/) — versões estáveis e nota sobre o instalador do Windows.',
          '[Política de privacidade](https://www.typewhisper.com/en/privacy/) — fluxo de dados, atualizada pela última vez em dezembro de 2026.',
          '[Aviso legal](https://www.typewhisper.com/en/legal-notice/) — responsável.',
          '[TypeWhisper no GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — notas da versão e download do macOS 1.9.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review) — ditado para cinco plataformas com modelos locais e na nuvem.',
          '[Análise do Whispering](/pt/power-local-llm/whispering-review) — ditado gratuito sob AGPL para desktop.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper para dispositivos Apple.',
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — transcrição offline com rótulos de falante.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة TypeWhisper: ما يتركه الجزء المجاني لخطة Premium',
    seoTitle: 'مراجعة TypeWhisper: ما يتركه الجزء المجاني لخطة Premium',
    intro: 'تطبيق [TypeWhisper](https://www.typewhisper.com/en/) لتحويل الكلام إلى نص على macOS وWindows وiPhone وiPad وAndroid، ووفق موقعه يشغّل محركات محلية على الجهاز ولا يستخدم مزودي السحابة حتى تضيف أحدهم بنفسك. نواته مجانية بترخيص GPLv3، بينما تتطلب بعض الميزات ترخيص Commercial يبدأ من €5 شهريًا. تعكس هذه المراجعة الموقع والتوثيق وسجل التغييرات وسياسة الخصوصية والإشعار القانوني التي قُرئت في 26 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'TypeWhisper تطبيق إملاء بترخيص GPLv3 لأنظمة Mac وWindows وiPhone وAndroid بمحركات محلية. المزامنة والتعلم من التصحيحات يتطلبان ترخيصًا من €5 شهريًا.',
    twitterDescription: 'مراجعة TypeWhisper: إملاء بترخيص GPLv3 بمحركات محلية على Mac وWindows وiPhone وAndroid. أي الميزات تحتاج ترخيصًا مدفوعًا وما الذي يغادر الجهاز.',
    audience: 'من يريد معرفة ما يفعله TypeWhisper على الجهاز، وأي الميزات تتطلب ترخيص Commercial، وكيف تختلف الإصدارات بين المنصات، وما الذي تتركه المصادر دون تأكيد.',
    readTime: 'قراءة في 7 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة TypeWhisper',
    targetKeywords: [
      'مراجعة typewhisper',
      'typewhisper mac',
      'typewhisper windows',
      'سعر typewhisper',
      'typewhisper إملاء بدون إنترنت',
      'typewhisper مفتوح المصدر',
      'typewhisper مقابل superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper (إصدار macOS 1.9.0 الصادر في 22 ديسمبر 2026) تطبيق إملاء مفتوح المصدر تعمل محركاته المحلية على جهازك، ووفق موقعه تبقى النواة مجانية بترخيص GPLv3.** تتطلب مزامنة Premium والتعلم من التصحيحات وAsk History ترخيص Commercial، وكل سلوك موصوف هنا هو ما تقوله الجهة المطوّرة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي TypeWhisper صوتي على جهازي؟',
        answer: 'مع المحركات المحلية نعم وفق سياسة الخصوصية: معالجة الصوت والتفريغ والتخزين تتم افتراضيًا على الجهاز. وإذا أضفت محركًا سحابيًا واخترته، تذهب بيانات ذلك الطلب إلى المزوّد الذي اخترته.',
        bullets: [
          'من المحركات المحلية التي يذكرها الموقع WhisperKit وParakeet TDT v3 وwhisper.cpp على Windows.',
          'وفق الموقع لا توجد قياسات عن بُعد ولا حاجة إلى حساب للميزات الأساسية.',
          'المحركات السحابية مثل OpenAI وZoom Scribe اختيارية وتتطلب إعدادًا منك.',
          'مزامنة Premium والتعلم من التصحيحات يتطلبان ترخيص Commercial من €5 شهريًا.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت TypeWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو TypeWhisper؟',
        anchor: 'what-is-typewhisper',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper تطبيق إملاء لأنظمة Mac وWindows وiPhone وiPad وAndroid ينسخ افتراضيًا بمحركات محلية ويعامل المحركات السحابية كخيار اختياري.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط اختصارًا وتتكلم فيُدرج النص في الحقل النشط؛ ووفق المطوّر يعمل نموذج الصوت على جهازك ما لم تختر مزوّدًا سحابيًا.',
          },
        ],
        items: [
          'الصيانة: صدر macOS 1.9.0 في 22 ديسمبر 2026 وWindows 1.3.1 في 23 ديسمبر 2026 وفق سجل التغييرات، وكانت إصدارات مرشحة للنسخة 1.9.1 قد ظهرت على GitHub؛ ولا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: النواة بترخيص GPLv3 ومجانية، وتشمل الاستخدام الداخلي في العمل وفق صفحة الأسعار؛ وتبدأ خطط Commercial من €5 شهريًا.',
          'تختلف الإصدارات: يعرض الموقع macOS 1.9.0 وWindows 1.3.1 وiOS 1.3.2 وAndroid 1.2.1.',
          'الجهة المطوّرة: يذكر الإشعار القانوني Marco Hillger في تسويتن (Zeuthen) بألمانيا مسؤولًا عن الموقع والمشروع.',
          'الأساس: الموقع والتوثيق وسجل التغييرات وسياسة الخصوصية والإشعار القانوني التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق TypeWhisper ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة والدقة والخصوصية هو ما يقوله المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت TypeWhisper',
        content: '**تغطي النواة المجانية بترخيص GPLv3 الإملاء بمحركات محلية، لكن المزامنة والتعلم من التصحيحات وAsk History تتطلب ترخيص Commercial، كما أن مثبّت Windows من GitHub غير موقّع رقميًا.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: وفق [صفحة الأسعار](https://www.typewhisper.com/en/pricing/) يفتح ترخيص Commercial من €5 شهريًا مزامنة القاموس والمقتطفات والتعلم من التصحيحات وAsk History؛ ويوصف الترخيص بأنه قائم على الثقة.',
          'قيد معروف: يذكر [سجل تغييرات Windows](https://www.typewhisper.com/en/changelog/) أن مثبّتات GitHub، ومنها MSI، غير موقّعة رقميًا، فقد يطلب Windows SmartScreen تأكيدًا؛ وتوصي وثائق Windows بنسخة Microsoft Store.',
          'احذر: إذا أضفت محركًا سحابيًا أو مزوّد نماذج لغوية فإن [سياسة الخصوصية](https://www.typewhisper.com/en/privacy/) تقول إن بيانات ذلك الطلب، ومنها مقتطفات Ask History، تذهب إلى ذلك المزوّد.',
          'البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) خيار مغلق المصدر على المنصات الخمس نفسها، أو [Whispering](/ar/power-local-llm/whispering-review) بترخيص AGPL-3.0.',
          'ما تضيفه هذه الصفحة: الترخيص وإصدارات المنصات وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum التطبيق ولم تختبره.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'ما هو TypeWhisper؟',
        content: [
          '**TypeWhisper تطبيق لتحويل الكلام إلى نص يُملي، وفق موقعه، في حقل النص النشط داخل أي تطبيق، ويقدّم محركات محلية وقواعد لكل تطبيق وسير عمل على الجهاز نفسه.** شعاره «Speak once. Keep writing everywhere.» ويتوفر لأنظمة macOS وWindows وiOS وiPadOS (مع تطبيق لساعة Apple Watch) وAndroid.',
          'الشيفرة منشورة على GitHub ضمن مؤسسة TypeWhisper، مع مستودعين منفصلين لـ macOS وWindows بترخيص GPL-3.0. يذكر الإشعار القانوني Marco Hillger في تسويتن بألمانيا مسؤولًا عن الموقع والمشروع، ويحمل الموقع عبارة «Made in Germany».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت TypeWhisper بتنزيل مباشر أو عبر Homebrew أو متجر، بحسب المنصة.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac (macOS 14 أو أحدث)',
            'كيف تحصل عليه': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) أو `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            'الخيار': 'Windows 10 أو 11 (x64)',
            'كيف تحصل عليه': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) أو [إصدارات GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            'الخيار': 'iPhone وiPad (iOS 18 أو أحدث)',
            'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            'الخيار': 'Android (Android 10 أو أحدث)',
            'كيف تحصل عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: 'الإصدارات وفق سجل التغييرات والتوثيق: macOS 1.9.0 (22 ديسمبر 2026) وWindows 1.3.1 (23 ديسمبر 2026)؛ ويعرض الموقع أيضًا iOS 1.3.2 وAndroid 1.2.1. خطط Commercial مسعّرة باليورو: Individual من €5 شهريًا وTeam من €19 شهريًا وEnterprise من €199 شهريًا، ويقول الموقع إن بإمكانك دفع أكثر من السعر المعلن. لم تنزّل PromptQuorum المثبّتات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر وثائق Mac نظام macOS 14 أو أحدث مع 8 غيغابايت من الذاكرة كحد أدنى؛ وللمنصات الأخرى حدودها الخاصة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 (Sonoma) أو أحدث؛ يُنصح بمعالج Apple silicon ويُدعم Intel؛ 8 غيغابايت ذاكرة كحد أدنى ويُنصح بـ 16 غيغابايت أو أكثر',
          },
          {
            'البند': 'إضافات Mac',
            'ما تقوله المصادر': 'تتطلب ميزات Apple SpeechAnalyzer وApple Intelligence نظام macOS 26 أو أحدث؛ وتتطلب ميزات Apple Translate نظام macOS 15 أو أحدث',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 (الإصدار 19041) أو 11، معمارية x64، وبيئة تشغيل .NET 11؛ وتسريع اختياري عبر NVIDIA CUDA أو Vulkan أو AMD ROCm للنماذج المحلية',
          },
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 18 أو أحدث؛ ويتطلب تطبيق الساعة watchOS 11 أو أحدث',
          },
          {
            'البند': 'Android',
            'ما تقوله المصادر': 'Android 10 أو أحدث',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': 'مساحة حرة للنماذج المحلية التي تنزّلها؛ وتُجلب داخل التطبيق',
          },
        ],
        note: 'لا تنشر الصفحات التي قُرئت أرقامًا للسرعة أو الدقة، لذلك فالأداء على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع أو التوثيق، ولم يُختبر أي منها.**',
        ],
        items: [
          '**إملاء في كل مكان.** اختصار لوحة مفاتيح يُدرج الكلام في الحقل النشط مع قواعد لكل تطبيق أو موقع؛ وعلى Mac إذن إتاحة الوصول اختياري، وبدونه يذهب النص إلى الحافظة لتلصقه بـ ⌘V.',
          '**محركات محلية.** WhisperKit (نماذج Whisper، أكثر من 99 لغة) وParakeet TDT v3 (25 لغة أوروبية) وApple SpeechAnalyzer ابتداءً من macOS 26 وإضافة whisper.cpp على Windows.',
          '**سير العمل.** خطوات تحذف كلمات الحشو وتصحح علامات الترقيم وتنسّق الملاحظات وتترجم، بالنموذج اللغوي الذي تختاره.',
          '**الملفات والسجل.** تفريغ الملفات ومقاطع الفيديو مع مجلد مراقَب، وسجل قابل للبحث ومقتطفات وقاموس شخصي.',
          '**الأتمتة.** واجهة برمجية محلية وأداة سطر أوامر وSDK وإضافات منها Obsidian وMCP؛ ويحصي الموقع 64 إضافة.',
          '**الهواتف.** تطبيقات iPhone وiPad وAndroid؛ ووفق التوثيق يمكن لهاتف مقترن أن ينسخ بنماذج Mac عبر الشبكة المحلية، وهو خيار ضمن Premium.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق سياسة الخصوصية لا يجمع TypeWhisper قياسات عن بُعد افتراضيًا ويعالج الصوت والتفريغ ويخزنهما على جهازك؛ ولا تتلقى نقطة النهاية السحابية أو المخصصة سوى بيانات الطلبات التي ترسلها إليها.** ويسرد قسم Android محركات صوت سحابية ومزوّدي نماذج لغوية لا تعمل إلا بعد أن تختارها وتدخل مفتاح API الخاص بك.',
          'يستخدم الموقع نسخة Plausible مستضافة ذاتيًا لإحصاءات الزيارات المجمّعة، ويمكن للميزة الاختيارية «Improve TypeWhisper» إرسال تصحيحات مختارة بعد أن تراجعها وتؤكدها يدويًا. ويرسل Ask History سؤالك والمقتطفات المطابقة من سجلك إلى مزوّد النماذج اللغوية الذي تختاره؛ ولا يُرسل الصوت.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الجهة المطوّرة وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يستخدمون منصات متعددة** ويريدون تطبيق إملاء واحدًا بنواة مفتوحة المصدر لأنظمة Mac وWindows وiPhone وAndroid.',
          '**المهتمون بالخصوصية** الذين يريدون اختيار محرك محلي وإضافة مزوّد سحابي عند الحاجة فقط.',
          '**الفرق والمطورون** الذين يريدون واجهة برمجية محلية أو أداة سطر أوامر أو إعدادات مُدارة، وهي ما تصفه الوثائق لنظامي Mac وWindows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا تنشر الصفحات التي قُرئت أي اختبار مرجعي، ولم تجرِ PromptQuorum أي تسجيلات.',
          '**ادعاءات الخصوصية.** لم يُتحقق من غياب القياسات عن بُعد ومن المعالجة على الجهاز عبر الشيفرة أو حركة الشبكة.',
          '**سعر الترخيص الدائم.** تعرض صفحة الأسعار خيارًا شهريًا وآخر دائمًا (Lifetime)، لكن مبلغ الدائم لم يكن ظاهرًا في نص الصفحة التي قُرئت.',
          '**تكافؤ الإصدارات.** تحمل المنصات أرقام إصدارات مختلفة، فقد تغيب عن تطبيق Windows أو iOS أو Android ميزة موصوفة لـ macOS.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[Superwhisper](/ar/power-local-llm/superwhisper-review)',
            'المنصات': 'Mac وWindows وLinux وiPhone وAndroid',
            'السعر / الترخيص': 'خطة مجانية / Pro مدفوع، مغلق المصدر',
            'الفرق الأهم': 'إملاء بنماذج على الجهاز وسحابية على خمس منصات',
          },
          {
            'التطبيق': '[Whispering](/ar/power-local-llm/whispering-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأهم': 'إملاء مفتوح المصدر بنماذج محلية أو بخدمة سحابية تختارها',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac وiPhone وiPad',
            'السعر / الترخيص': 'مجاني بخطة مدفوعة / ملكية خاصة',
            'الفرق الأهم': 'تفريغ محلي بنماذج Whisper وParakeet للملفات والإملاء على أجهزة Apple',
          },
          {
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الأهم': 'تفريغ بلا إنترنت على أجهزة Apple مع تمييز المتحدثين',
          },
        ],
        note: 'تفاصيل المنافسين تتغير كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل TypeWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل TypeWhisper مجاني؟',
            a: 'وفق صفحة الأسعار التطبيق الأساسي مجاني ومفتوح المصدر بترخيص GPLv3، ويشمل الاستخدام الداخلي في العمل. هذا لا يُعد استشارة قانونية. وتتطلب ميزات Premium ترخيص Commercial من €5 شهريًا.',
          },
          {
            q: 'هل يعمل TypeWhisper بلا إنترنت؟',
            a: 'تقول الوثائق إن محركاته المحلية تعمل بلا اتصال بعد تنزيل النموذج. لم تختبره PromptQuorum والشبكة مقطوعة.',
          },
          {
            q: 'أي ميزات TypeWhisper تتطلب ترخيصًا؟',
            a: 'وفق صفحة الأسعار: مزامنة القاموس والمقتطفات وLearn from Corrections وAsk History، إضافة إلى شروط غير GPL والمشتريات المؤسسية والدعم ذي الأولوية.',
          },
          {
            q: 'من يطوّر TypeWhisper؟',
            a: 'يذكر الإشعار القانوني Marco Hillger في تسويتن بألمانيا مسؤولًا عن الموقع والمشروع.',
          },
          {
            q: 'ما أحدث إصدار من TypeWhisper؟',
            a: 'يذكر سجل التغييرات macOS 1.9.0 وWindows 1.3.1 كأحدث إصدارين مستقرين؛ وإصدار macOS 1.9.0 على GitHub مؤرخ 22 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'TypeWhisper تطبيق إملاء بإصدارات نشطة يشغّل، وفق موقعه، محركات محلية على الجهاز ويغطي Mac وWindows وiPhone وAndroid ويُبقي نواته مجانية بترخيص GPLv3. في المقابل تتطلب المزامنة والتعلم من التصحيحات ترخيص Commercial، ومثبّت Windows على GitHub غير موقّع، وتختلف الإصدارات بين المنصات، ولم يُختبر هنا أي ادعاء عن الدقة أو الخصوصية. ابدأ بالنواة المجانية ومحرك محلي، ولا تضف مزودًا سحابيًا إلا إذا قبلت أن تغادر تلك الطلبات جهازك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع TypeWhisper](https://www.typewhisper.com/en/) — ملخص المنتج والمنصات والمحركات، جرى التحقق في 26 ديسمبر 2026.',
          '[الأسعار والتراخيص](https://www.typewhisper.com/en/pricing/) — نواة GPLv3 وخطط Commercial.',
          '[سجل التغييرات](https://www.typewhisper.com/en/changelog/) — الإصدارات المستقرة وملاحظة مثبّت Windows.',
          '[سياسة الخصوصية](https://www.typewhisper.com/en/privacy/) — تدفق البيانات، آخر تحديث في ديسمبر 2026.',
          '[الإشعار القانوني](https://www.typewhisper.com/en/legal-notice/) — الجهة المسؤولة.',
          '[TypeWhisper على GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — ملاحظات إصدار macOS 1.9.0 والتنزيل.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review) — إملاء لخمس منصات بنماذج محلية وسحابية.',
          '[مراجعة Whispering](/ar/power-local-llm/whispering-review) — إملاء مجاني بترخيص AGPL لسطح المكتب.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي بنماذج Whisper لأجهزة Apple.',
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تفريغ بلا إنترنت مع تمييز المتحدثين.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TypeWhisper 评测：免费核心与 Premium 的分界',
    seoTitle: 'TypeWhisper 评测：免费核心与 Premium 的分界',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/) 是一款面向 macOS、Windows、iPhone、iPad 和 Android 的语音转文字应用，据其官网介绍，本地引擎在设备上运行，只有你自己添加后才会使用云服务。核心部分以 GPLv3 免费提供，部分功能需要每月 €5 起的 Commercial 许可。本评测基于 2026 年 12 月 26 日阅读的官网、文档、更新日志、隐私政策和法律声明；PromptQuorum 没有安装或运行过该应用。',
    metaDescription: 'TypeWhisper 是支持 Mac、Windows、iPhone 和 Android 的 GPLv3 听写应用，带本地引擎。同步和纠错学习需要每月 €5 起的许可。',
    twitterDescription: 'TypeWhisper 评测：GPLv3 听写应用，Mac、Windows、iPhone、Android 均可用，带本地引擎。哪些功能需要付费许可，哪些数据会离开设备。',
    audience: '想了解 TypeWhisper 在设备上做什么、哪些功能需要 Commercial 许可、各平台版本有何差异，以及资料中哪些内容无法确认的读者。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TypeWhisper 评测',
    targetKeywords: [
      'typewhisper 评测',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper 价格',
      'typewhisper 离线听写',
      'typewhisper 开源',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper（macOS 版本 1.9.0，2026 年 12 月 22 日发布）是一款开源听写应用，本地引擎在你自己的设备上运行，据官网介绍，核心部分保持 GPLv3 免费。** Premium 同步、纠错学习和 Ask History 需要 Commercial 许可，这里描述的每项行为都是开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'TypeWhisper 会把我的声音留在设备上吗？',
        answer: '使用本地引擎时，据其隐私政策，音频处理、转写和存储默认都在设备上完成。如果你添加并选择云引擎，该次请求的数据会发送给你选定的服务商。',
        bullets: [
          '官网列出的本地引擎包括 WhisperKit、Parakeet TDT v3，以及 Windows 上的 whisper.cpp。',
          '据官网介绍，没有遥测，基础功能无需账户。',
          'OpenAI、Zoom Scribe 等云引擎是可选的，需要自己配置。',
          'Premium 同步和纠错学习需要每月 €5 起的 Commercial 许可。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 TypeWhisper 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'TypeWhisper 是什么？',
        anchor: 'what-is-typewhisper',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper 是面向 Mac、Windows、iPhone、iPad 和 Android 的听写应用，默认使用本地引擎转写，云引擎仅为可选项。',
          },
          {
            type: 'plain-terms',
            text: '按下快捷键说话，文字就会插入当前输入框；据开发者介绍，除非你选择云服务商，语音模型都在你自己的设备上运行。',
          },
        ],
        items: [
          '维护情况：据更新日志，macOS 1.9.0 于 2026 年 12 月 22 日发布，Windows 1.3.1 于 2026 年 12 月 23 日发布，GitHub 上已有 1.9.1 的候选版本；不适用项目停更警告。',
          '许可：核心为 GPLv3 免费，据价格页也包括工作中的内部使用；Commercial 套餐每月 €5 起。',
          '各平台版本不同：官网列出 macOS 1.9.0、Windows 1.3.1、iOS 1.3.2 和 Android 1.2.1。',
          '开发者：法律声明将德国措伊滕的 Marco Hillger 列为网站和项目的负责人。',
          '依据：2026 年 12 月 26 日阅读的官网、文档、更新日志、隐私政策和法律声明，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测试 TypeWhisper。下文关于速度、准确度和隐私的说法均为项目自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 TypeWhisper 之前',
        content: '**免费的 GPLv3 核心涵盖使用本地引擎的听写，但同步、纠错学习和 Ask History 需要 Commercial 许可，而且 GitHub 上的 Windows 安装包没有代码签名。**',
        items: [
          '首页没有突出的内容：据[价格页](https://www.typewhisper.com/en/pricing/)，每月 €5 起的 Commercial 许可可解锁词典与片段同步、纠错学习和 Ask History；许可被描述为基于自觉。',
          '已知限制：[Windows 更新日志](https://www.typewhisper.com/en/changelog/)说明 GitHub 安装包（包括 MSI）没有代码签名，Windows SmartScreen 可能要求确认；Windows 文档推荐使用 Microsoft Store 版本。',
          '注意：如果你添加云引擎或语言模型服务商，据[隐私政策](https://www.typewhisper.com/en/privacy/)，该次请求的数据（包括 Ask History 发送的摘录）会发送给该服务商。',
          '替代方案：同样覆盖五个平台的闭源应用 [Superwhisper](/zh/power-local-llm/superwhisper-review)，或采用 AGPL-3.0 的 [Whispering](/zh/power-local-llm/whispering-review)。',
          '本页补充的内容：把许可、各平台版本和数据流向放在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 TypeWhisper。',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'TypeWhisper 是什么？',
        content: [
          '**TypeWhisper 是一款语音转文字应用，据官网介绍，可在任意应用的当前文本框中听写，并在同一设备上提供本地引擎、按应用设置的规则和工作流。** 它的口号是“Speak once. Keep writing everywhere.”，提供 macOS、Windows、iOS 和 iPadOS（含 Apple Watch 应用）以及 Android 版本。',
          '代码公开在 GitHub 的 TypeWhisper 组织下，macOS 和 Windows 各有独立仓库，均为 GPL-3.0。法律声明将德国措伊滕的 Marco Hillger 列为网站和项目的负责人，网站标有“Made in Germany”。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**TypeWhisper 按平台通过直接下载、Homebrew 或应用商店安装。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'Mac（macOS 14 或更高）',
            '获取方法': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) 或 `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            '方式': 'Windows 10 或 11（x64）',
            '获取方法': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) 或 [GitHub 发布页](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            '方式': 'iPhone 和 iPad（iOS 18 或更高）',
            '获取方法': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            '方式': 'Android（Android 10 或更高）',
            '获取方法': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            '方式': '官网',
            '获取方法': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            '方式': '源代码',
            '获取方法': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: '版本依据更新日志和文档：macOS 1.9.0（2026 年 12 月 22 日）和 Windows 1.3.1（2026 年 12 月 23 日）；官网另列出 iOS 1.3.2 和 Android 1.2.1。Commercial 套餐以欧元标价：Individual 每月 €5 起，Team 每月 €19 起，Enterprise 每月 €199 起，官网称你可以支付高于标价的金额。PromptQuorum 没有下载或运行这些安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Mac 文档要求 macOS 14 或更高，内存至少 8 GB；其他平台各有自己的要求。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '资料说明': 'macOS 14.0（Sonoma）或更高；推荐 Apple 芯片，支持 Intel；内存至少 8 GB，推荐 16 GB 或以上',
          },
          {
            '项目': 'Mac 附加功能',
            '资料说明': 'Apple SpeechAnalyzer 和 Apple Intelligence 功能需要 macOS 26 或更高；Apple Translate 功能需要 macOS 15 或更高',
          },
          {
            '项目': 'Windows',
            '资料说明': 'Windows 10（build 19041）或 11，x64，.NET 11 运行时；本地模型可选用 NVIDIA CUDA、Vulkan 或 AMD ROCm 加速',
          },
          {
            '项目': 'iPhone 和 iPad',
            '资料说明': 'iOS 或 iPadOS 18 或更高；Apple Watch 应用需要 watchOS 11 或更高',
          },
          {
            '项目': 'Android',
            '资料说明': 'Android 10 或更高',
          },
          {
            '项目': '磁盘',
            '资料说明': '为你下载的本地模型预留空间；模型在应用内获取',
          },
        ],
        note: '所读页面没有给出速度或准确度数据，因此在你的硬件上的表现未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官网或文档，均未测试。**',
        ],
        items: [
          '**随处听写。** 快捷键把语音插入当前输入框，可按应用或网站设置规则；在 Mac 上辅助功能权限是可选的，不授权时文字会进入剪贴板，再按 ⌘V 粘贴。',
          '**本地引擎。** WhisperKit（Whisper 模型，99 种以上语言）、Parakeet TDT v3（25 种欧洲语言）、macOS 26 及以上的 Apple SpeechAnalyzer，以及 Windows 上的 whisper.cpp 附加组件。',
          '**工作流。** 借助你选择的语言模型，去除口头禅、修正标点、整理笔记并翻译的步骤。',
          '**文件与历史。** 带监视文件夹的文件和视频转写、可搜索的历史记录、片段和个人词典。',
          '**自动化。** 本地 API、命令行工具、SDK 和附加组件，包括 Obsidian 和 MCP；官网统计有 64 个附加组件。',
          '**手机。** iPhone、iPad 和 Android 应用；据文档，配对的手机可通过本地网络使用 Mac 的模型转写，这是 Premium 选项。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，TypeWhisper 默认不收集遥测，音频和转写内容在你的设备上处理和存储；云端或自定义端点只会收到你发送给它们的请求数据。** Android 部分列出了云语音引擎和语言模型服务商，只有在你选择并填入自己的 API 密钥后才会工作。',
          '网站使用自行托管的 Plausible 做聚合访问统计，可选功能“Improve TypeWhisper”只会在你审阅并手动确认后发送选定的纠错内容。Ask History 会把你的问题和历史记录中的相关摘录发送给你选择的语言模型服务商；音频不会发送。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用多个平台的人**，想用一款核心开源的听写应用同时覆盖 Mac、Windows、iPhone 和 Android。',
          '**注重隐私的用户**，希望先选本地引擎，仅在需要时再添加云服务商。',
          '**团队和开发者**，需要文档中针对 Mac 和 Windows 描述的本地 API、命令行工具或托管设置。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 所读页面没有公布基准测试，PromptQuorum 也没有测试录音。',
          '**隐私说法。** 无遥测和设备端处理的说法没有对照代码或网络流量验证。',
          '**买断价格。** 价格页显示按月和买断（Lifetime）两种选项，但所读页面文本中看不到买断金额。',
          '**版本一致性。** 各平台版本号不同，因此为 macOS 描述的功能在 Windows、iOS 或 Android 版中可能尚未提供。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Superwhisper](/zh/power-local-llm/superwhisper-review)',
            '平台': 'Mac、Windows、Linux、iPhone、Android',
            '价格 / 许可': '有免费方案 / 付费 Pro，闭源',
            '主要区别': '在五个平台上使用设备端和云端模型的听写',
          },
          {
            '应用': '[Whispering](/zh/power-local-llm/whispering-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '开源听写，使用本地模型或你选择的云服务',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac、iPhone、iPad',
            '价格 / 许可': '免费增值 / 专有',
            '主要区别': '在苹果设备上用本地 Whisper 和 Parakeet 转写文件并听写',
          },
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '付费 / 闭源',
            '主要区别': '苹果设备上的离线转写，带说话人标签',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可和平台。没有一款与 TypeWhisper 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'TypeWhisper 免费吗？',
            a: '据价格页，基础应用以 GPLv3 免费开源，也包括工作中的内部使用。这不构成法律建议。Premium 功能需要每月 €5 起的 Commercial 许可。',
          },
          {
            q: 'TypeWhisper 能离线使用吗？',
            a: '文档说，本地引擎在模型下载后可离线工作。PromptQuorum 没有在断网状态下测试。',
          },
          {
            q: 'TypeWhisper 的哪些功能需要许可？',
            a: '据价格页：词典和片段同步、Learn from Corrections 和 Ask History，以及非 GPL 条款、采购和优先支持。',
          },
          {
            q: '谁开发 TypeWhisper？',
            a: '法律声明将 德国措伊滕的 Marco Hillger 列为网站和项目的负责人。',
          },
          {
            q: 'TypeWhisper 的最新版本是什么？',
            a: '更新日志列出 macOS 1.9.0 和 Windows 1.3.1 为最新稳定版；GitHub 上的 macOS 1.9.0 发布日期为 2026 年 12 月 22 日。核对于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'TypeWhisper 是一款更新活跃的听写应用，据官网介绍，本地引擎在设备上运行，覆盖 Mac、Windows、iPhone 和 Android，核心保持 GPLv3 免费。另一方面，同步和纠错学习需要 Commercial 许可，GitHub 上的 Windows 安装包未签名，各平台版本不同，这里也没有测试任何准确度或隐私说法。建议先用免费核心和本地引擎，只有在接受这些请求会离开设备时才添加云服务商。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[TypeWhisper 官网](https://www.typewhisper.com/en/) — 产品概述、平台与引擎，核对于 2026 年 12 月 26 日。',
          '[价格与许可](https://www.typewhisper.com/en/pricing/) — GPLv3 核心与 Commercial 套餐。',
          '[更新日志](https://www.typewhisper.com/en/changelog/) — 稳定版本和 Windows 安装包说明。',
          '[隐私政策](https://www.typewhisper.com/en/privacy/) — 数据流向，最后更新于 2026 年 12 月。',
          '[法律声明](https://www.typewhisper.com/en/legal-notice/) — 负责人。',
          '[GitHub 上的 TypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — macOS 1.9.0 发布说明和下载。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 覆盖五个平台、使用本地和云端模型的听写。',
          '[Whispering 评测](/zh/power-local-llm/whispering-review) — 采用 AGPL 的免费桌面听写。',
          '[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 面向苹果设备的本地 Whisper 转写。',
          '[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 带说话人标签的离线转写。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'TypeWhisper 리뷰: 무료 코어와 Premium의 경계',
    seoTitle: 'TypeWhisper 리뷰: 무료 코어와 Premium의 경계',
    intro: '[TypeWhisper](https://www.typewhisper.com/en/)는 macOS, Windows, iPhone, iPad, Android용 음성 받아쓰기 앱으로, 공식 사이트에 따르면 로컬 엔진을 기기에서 실행하며 사용자가 직접 추가하기 전에는 클라우드를 쓰지 않습니다. 코어는 GPLv3로 무료이고, 일부 기능은 월 €5부터의 Commercial 라이선스가 필요합니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 문서, 변경 내역, 개인정보 처리방침, 법적 고지를 바탕으로 하며 PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'TypeWhisper는 로컬 엔진을 쓰는 GPLv3 받아쓰기 앱으로 Mac, Windows, iPhone, Android를 지원합니다. 동기화와 교정 학습은 월 €5부터의 라이선스가 필요합니다.',
    twitterDescription: 'TypeWhisper 리뷰: Mac, Windows, iPhone, Android에서 쓰는 GPLv3 받아쓰기. 라이선스가 필요한 기능과 기기 밖으로 나가는 데이터를 정리했습니다.',
    audience: 'TypeWhisper가 기기에서 무엇을 하는지, 어떤 기능에 Commercial 라이선스가 필요한지, 플랫폼별 버전이 어떻게 다른지, 출처로 확인하지 못한 내용이 무엇인지 알고 싶은 사람.',
    readTime: '7분 소요',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TypeWhisper 리뷰',
    targetKeywords: [
      'typewhisper 리뷰',
      'typewhisper mac',
      'typewhisper windows',
      'typewhisper 가격',
      'typewhisper 오프라인 받아쓰기',
      'typewhisper 오픈소스',
      'typewhisper vs superwhisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**TypeWhisper(macOS 버전 1.9.0, 2026년 12월 22일 공개)는 로컬 엔진이 사용자의 기기에서 실행되는 오픈소스 받아쓰기 앱이며, 공식 사이트에 따르면 코어는 GPLv3로 계속 무료입니다.** Premium 동기화, 교정 학습, Ask History에는 Commercial 라이선스가 필요하며, 여기에 설명한 모든 동작은 개발사의 주장입니다.',
    quickAnswerTop: {
      ko: {
        question: 'TypeWhisper는 내 목소리를 기기 안에 두나요?',
        answer: '로컬 엔진을 쓰면 개인정보 처리방침에 따라 음성 처리, 전사, 저장이 기본적으로 기기에서 이루어집니다. 클라우드 엔진을 추가하고 선택하면 그 요청의 데이터가 선택한 사업자에게 전송됩니다.',
        bullets: [
          '공식 사이트가 든 로컬 엔진에는 WhisperKit, Parakeet TDT v3, Windows의 whisper.cpp가 있습니다.',
          '공식 사이트에 따르면 텔레메트리가 없고 기본 기능에는 계정이 필요 없습니다.',
          'OpenAI, Zoom Scribe 같은 클라우드 엔진은 선택 사항이며 직접 설정해야 합니다.',
          'Premium 동기화와 교정 학습에는 월 €5부터의 Commercial 라이선스가 필요합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'TypeWhisper를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'TypeWhisper란?',
        anchor: 'what-is-typewhisper',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'TypeWhisper는 Mac, Windows, iPhone, iPad, Android용 받아쓰기 앱으로, 기본적으로 로컬 엔진으로 전사하고 클라우드 엔진은 선택 사항입니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누르고 말하면 활성 입력란에 텍스트가 들어갑니다. 개발사에 따르면 클라우드 사업자를 고르지 않는 한 음성 모델은 사용자의 기기에서 실행됩니다.',
          },
        ],
        items: [
          '유지보수: 변경 내역에 따르면 macOS 1.9.0은 2026년 12월 22일, Windows 1.3.1은 2026년 12월 23일에 나왔고, GitHub에는 1.9.1 릴리스 후보도 올라와 있었습니다. 방치된 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: 코어는 GPLv3로 무료이며 가격 페이지에 따르면 직장 내 사용도 포함됩니다. Commercial 플랜은 월 €5부터입니다.',
          '버전이 다릅니다: 공식 사이트는 macOS 1.9.0, Windows 1.3.1, iOS 1.3.2, Android 1.2.1을 표시합니다.',
          '개발사: 법적 고지는 독일 초이텐의 Marco Hillger를 사이트와 프로젝트의 책임자로 밝힙니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 문서, 변경 내역, 개인정보 처리방침, 법적 고지. 직접 사용해 검증하지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 TypeWhisper를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 설명은 프로젝트 측 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TypeWhisper를 설치하기 전에',
        content: '**무료 GPLv3 코어는 로컬 엔진을 쓴 받아쓰기를 다루지만, 동기화, 교정 학습, Ask History에는 Commercial 라이선스가 필요하고 GitHub의 Windows 설치 파일에는 코드 서명이 없습니다.**',
        items: [
          '첫 화면이 앞세우지 않는 점: [가격 페이지](https://www.typewhisper.com/en/pricing/)에 따르면 월 €5부터의 Commercial 라이선스로 사전과 스니펫 동기화, 교정 학습, Ask History를 쓸 수 있으며, 라이선스는 양심에 맡기는 방식이라고 설명합니다.',
          '알려진 제한: [Windows 변경 내역](https://www.typewhisper.com/en/changelog/)은 MSI를 포함한 GitHub 설치 파일에 코드 서명이 없어 Windows SmartScreen이 확인을 요구할 수 있다고 밝히며, Windows 문서는 Microsoft Store 버전을 권합니다.',
          '주의: 클라우드 엔진이나 언어 모델 사업자를 추가하면 [개인정보 처리방침](https://www.typewhisper.com/en/privacy/)에 따라 Ask History가 보내는 발췌를 포함한 그 요청의 데이터가 해당 사업자에게 전송됩니다.',
          '대안: 같은 다섯 플랫폼에서 쓰는 비공개 소스 앱 [Superwhisper](/ko/power-local-llm/superwhisper-review), 또는 AGPL-3.0의 [Whispering](/ko/power-local-llm/whispering-review).',
          '이 페이지가 더하는 것: 라이선스, 플랫폼별 버전, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인. PromptQuorum은 TypeWhisper를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-typewhisper',
        title: 'TypeWhisper란?',
        content: [
          '**TypeWhisper는 공식 사이트에 따르면 모든 앱의 활성 입력란에 받아쓰기를 입력하고, 같은 기기에서 로컬 엔진, 앱별 규칙, 워크플로를 제공하는 음성 인식 앱입니다.** 슬로건은 “Speak once. Keep writing everywhere.”이며 macOS, Windows, iOS와 iPadOS(Apple Watch 앱 포함), Android용으로 나옵니다.',
          '코드는 GitHub의 TypeWhisper 조직에 공개되어 있고 macOS와 Windows는 별도 저장소로 GPL-3.0입니다. 법적 고지는 독일 초이텐의 Marco Hillger를 사이트와 프로젝트의 책임자로 밝히며, 사이트에는 “Made in Germany”라고 표시되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**TypeWhisper는 플랫폼에 따라 직접 다운로드, Homebrew, 스토어로 설치합니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'Mac(macOS 14 이상)',
            '입수 방법': '[TypeWhisper-v1.9.0.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.0/TypeWhisper-v1.9.0.dmg) 또는 `brew install --cask typewhisper/tap/typewhisper`',
          },
          {
            '방법': 'Windows 10 또는 11(x64)',
            '입수 방법': '[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) 또는 [GitHub 릴리스](https://github.com/TypeWhisper/typewhisper-win/releases)',
          },
          {
            '방법': 'iPhone과 iPad(iOS 18 이상)',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)',
          },
          {
            '방법': 'Android(Android 10 이상)',
            '입수 방법': '[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)',
          },
          {
            '방법': '공식 사이트',
            '입수 방법': '[typewhisper.com](https://www.typewhisper.com/en/)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)',
          },
          {
            '방법': '소스 코드',
            '입수 방법': '[github.com/TypeWhisper](https://github.com/TypeWhisper)',
          },
        ],
        note: '변경 내역과 문서에 따른 버전: macOS 1.9.0(2026년 12월 22일), Windows 1.3.1(2026년 12월 23일). 공식 사이트는 iOS 1.3.2와 Android 1.2.1도 표시합니다. Commercial 플랜은 유로로 표시됩니다: Individual 월 €5부터, Team 월 €19부터, Enterprise 월 €199부터이며, 표시된 가격보다 더 낼 수도 있다고 사이트는 밝힙니다. 가격은 유로 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Mac 문서는 macOS 14 이상과 최소 8GB RAM을 요구하며, 다른 플랫폼은 각자의 조건을 제시합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0(Sonoma) 이상. Apple silicon 권장, Intel 지원. RAM 최소 8GB, 16GB 이상 권장',
          },
          {
            '항목': 'Mac 추가 기능',
            '출처의 설명': 'Apple SpeechAnalyzer와 Apple Intelligence 기능은 macOS 26 이상, Apple Translate 기능은 macOS 15 이상 필요',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Windows 10(빌드 19041) 또는 11, x64, .NET 11 런타임. 로컬 모델용 NVIDIA CUDA, Vulkan, AMD ROCm 가속은 선택 사항',
          },
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'iOS 또는 iPadOS 18 이상. Apple Watch 앱은 watchOS 11 이상 필요',
          },
          {
            '항목': 'Android',
            '출처의 설명': 'Android 10 이상',
          },
          {
            '항목': '디스크',
            '출처의 설명': '내려받는 로컬 모델을 위한 여유 공간. 모델은 앱 안에서 받습니다',
          },
        ],
        note: '확인한 페이지에는 속도나 정확도 수치가 없어 사용자의 하드웨어에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 문서에서 나온 것이며 검증하지 않았습니다.**',
        ],
        items: [
          '**어디서나 받아쓰기.** 단축키로 활성 입력란에 음성을 입력하며 앱별 또는 웹사이트별 규칙을 둘 수 있습니다. Mac에서는 손쉬운 사용 권한이 선택 사항이고, 없으면 텍스트가 클립보드로 가서 ⌘V로 붙여 넣습니다.',
          '**로컬 엔진.** WhisperKit(Whisper 모델, 99개 이상 언어), Parakeet TDT v3(유럽 25개 언어), macOS 26 이상의 Apple SpeechAnalyzer, Windows용 whisper.cpp 애드온.',
          '**워크플로.** 선택한 언어 모델로 군말 제거, 문장부호 교정, 메모 서식 정리, 번역을 하는 단계.',
          '**파일과 기록.** 감시 폴더가 있는 파일·동영상 전사, 검색 가능한 기록, 스니펫, 개인 사전.',
          '**자동화.** 로컬 API, 명령줄 도구, SDK, Obsidian과 MCP를 포함한 애드온. 사이트는 애드온을 64개로 집계합니다.',
          '**스마트폰.** iPhone, iPad, Android 앱. 문서에 따르면 페어링한 스마트폰은 로컬 네트워크로 Mac의 모델을 써서 전사할 수 있으며 이는 Premium 옵션입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 TypeWhisper는 기본적으로 텔레메트리를 수집하지 않으며 음성과 전사를 기기에서 처리·저장합니다. 클라우드나 사용자 지정 엔드포인트는 사용자가 보낸 요청의 데이터만 받습니다.** Android 항목은 사용자가 선택하고 자신의 API 키를 입력해야만 작동하는 클라우드 음성 엔진과 언어 모델 사업자를 나열합니다.',
          '사이트는 집계용 방문 통계에 자체 운영하는 Plausible을 쓰며, 선택 기능 “Improve TypeWhisper”는 사용자가 검토하고 수동으로 확인한 교정만 보낼 수 있습니다. Ask History는 질문과 기록의 관련 발췌를 사용자가 고른 언어 모델 사업자에게 보내며 음성은 보내지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽거나 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**여러 플랫폼을 쓰는 사람**으로, 오픈소스 코어를 가진 받아쓰기 앱 하나로 Mac, Windows, iPhone, Android를 모두 쓰고 싶은 사람.',
          '**개인정보를 중시하는 사용자**로, 로컬 엔진을 고르고 필요할 때만 클라우드 사업자를 추가하고 싶은 사람.',
          '**팀과 개발자**로, 문서가 Mac과 Windows에 대해 설명하는 로컬 API, 명령줄 도구, 관리형 설정이 필요한 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 확인한 페이지에는 벤치마크가 없고 PromptQuorum은 녹음을 테스트하지 않았습니다.',
          '**개인정보 관련 주장.** 텔레메트리가 없다는 점과 기기 내 처리는 코드나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**평생 라이선스 가격.** 가격 페이지에는 월 결제와 평생(Lifetime) 옵션이 있지만, 확인한 페이지 텍스트에서는 평생 금액이 보이지 않았습니다.',
          '**버전 일치.** 플랫폼마다 버전 번호가 달라, macOS용으로 설명된 기능이 Windows, iOS, Android 앱에는 아직 없을 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Superwhisper](/ko/power-local-llm/superwhisper-review)',
            '플랫폼': 'Mac, Windows, Linux, iPhone, Android',
            '가격 / 라이선스': '무료 플랜 / 유료 Pro, 비공개 소스',
            '핵심 차이': '다섯 플랫폼에서 기기 내 모델과 클라우드 모델을 쓰는 받아쓰기',
          },
          {
            '앱': '[Whispering](/ko/power-local-llm/whispering-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '로컬 모델 또는 원하는 클라우드 서비스를 쓰는 오픈소스 받아쓰기',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac, iPhone, iPad',
            '가격 / 라이선스': '프리미엄 모델 / 독점',
            '핵심 차이': 'Apple 기기에서 파일과 받아쓰기를 로컬 Whisper와 Parakeet으로 전사',
          },
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'Apple 기기의 오프라인 전사, 화자 레이블 포함',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. TypeWhisper와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'TypeWhisper는 무료인가요?',
            a: '가격 페이지에 따르면 기본 앱은 GPLv3의 무료 오픈소스이며 직장 내 사용도 포함됩니다. 법률 자문이 아닙니다. Premium 기능에는 월 €5부터의 Commercial 라이선스가 필요합니다.',
          },
          {
            q: 'TypeWhisper는 오프라인에서 작동하나요?',
            a: '문서에 따르면 로컬 엔진은 모델을 내려받은 뒤 오프라인에서 작동합니다. PromptQuorum은 네트워크를 끈 상태로 테스트하지 않았습니다.',
          },
          {
            q: 'TypeWhisper의 어떤 기능에 라이선스가 필요한가요?',
            a: '가격 페이지에 따르면 사전과 스니펫 동기화, Learn from Corrections, Ask History, 그리고 비GPL 조건, 조달, 우선 지원입니다.',
          },
          {
            q: 'TypeWhisper는 누가 만드나요?',
            a: '법적 고지는 독일 초이텐의 Marco Hillger를 사이트와 프로젝트의 책임자로 밝힙니다.',
          },
          {
            q: 'TypeWhisper의 최신 버전은 무엇인가요?',
            a: '변경 내역은 최신 안정 버전으로 macOS 1.9.0과 Windows 1.3.1을 나열하며, GitHub의 macOS 1.9.0 릴리스 날짜는 2026년 12월 22일입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'TypeWhisper는 공식 사이트에 따르면 로컬 엔진을 기기에서 실행하고, Mac, Windows, iPhone, Android를 지원하며 코어를 GPLv3로 무료로 유지하는, 릴리스가 활발한 받아쓰기 앱입니다. 반면 동기화와 교정 학습에는 Commercial 라이선스가 필요하고, GitHub의 Windows 설치 파일은 서명이 없으며, 플랫폼별 버전이 다르고, 정확도나 개인정보 관련 주장은 여기서 검증하지 않았습니다. 무료 코어와 로컬 엔진으로 시작하고, 그 요청이 기기 밖으로 나가도 괜찮을 때만 클라우드 사업자를 추가하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[TypeWhisper 공식 사이트](https://www.typewhisper.com/en/) — 제품 개요, 플랫폼, 엔진(2026년 12월 26일 확인).',
          '[가격과 라이선스](https://www.typewhisper.com/en/pricing/) — GPLv3 코어와 Commercial 플랜.',
          '[변경 내역](https://www.typewhisper.com/en/changelog/) — 안정 버전과 Windows 설치 파일 안내.',
          '[개인정보 처리방침](https://www.typewhisper.com/en/privacy/) — 데이터 흐름, 마지막 업데이트 2026년 12월.',
          '[법적 고지](https://www.typewhisper.com/en/legal-notice/) — 책임자.',
          '[GitHub의 TypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.0) — macOS 1.9.0 릴리스 노트와 다운로드.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 로컬 모델과 클라우드 모델을 쓰는 다섯 플랫폼용 받아쓰기.',
          '[Whispering 리뷰](/ko/power-local-llm/whispering-review) — AGPL 라이선스의 무료 데스크톱 받아쓰기.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Apple 기기용 로컬 Whisper 전사.',
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — 화자 레이블이 있는 오프라인 전사.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
