// AiGoodbye Review: iOS 26 requirement, model sizes and data flow (FeatureAppPost)
// Slug: aigoodbye-review
// Companion to: locally-ai-review, private-llm-review, fullmoon-review, noema-review
// Sources (all read 2026-12-26, no hands-on testing): aigoodbye.ai (home, privacy-policy.html updated 2026-10-20, terms.html updated 2026-12-08,
// support.html), the App Store listing id6757513032 (version 4.0.2, iTunes lookup currentVersionReleaseDate 2026-12-25, requirements, price, privacy label).
// The pages name only "Dealer Of Happiness" as operator: no address, imprint or country, so no HQ flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://aigoodbye.ai/',
    nugget: {
      angle: 'iOS 26 and model storage',
      fact: 'The App Store listing sets iOS 26.0 as the minimum for iPhone and iPad (macOS 26.0 and an M1 chip for Mac) and says downloaded models need 0.7 to 6 GB of free space, up to 224 GB for the largest Mac model.',
      sourceUrl: 'https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AiGoodbye Review: iOS 26 Required, Models Up to 6 GB',
    seoTitle: 'AiGoodbye Review: iOS 26 Needed, Models Up to 6 GB',
    intro: 'AiGoodbye is a free local AI chat app for iPhone, iPad and Apple silicon Macs that, per its maker, runs models on the device and collects no data. This review reflects its website, privacy policy, terms and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'AiGoodbye runs local AI on iPhone, iPad and Mac, free with no ads. The App Store lists iOS 26 as the minimum; privacy policy and optional features checked.',
    twitterDescription: 'AiGoodbye runs local AI on iPhone, iPad and Mac, free with no ads. The App Store lists iOS 26 as the minimum; privacy policy and optional features checked.',
    audience: 'People with an iPhone, iPad or Mac who want to know what AiGoodbye needs, which models it downloads, what leaves the device and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AiGoodbye review',
    targetKeywords: [
      'aigoodbye review',
      'aigoodbye app',
      'aigoodbye offline ai chat',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye privacy',
      'offline ai iphone app',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye (version 4.0.2, updated 25 December 2026) is a free local AI chat app that, per its maker, needs iOS 26 or later on iPhone and iPad and downloads models of 0.7 to 6 GB.** Its no-data-collected claim comes from the maker’s own privacy policy and App Store label, which PromptQuorum did not test.',
    quickAnswerTop: {
      en: {
        question: 'What does AiGoodbye need to run?',
        answer: 'An iPhone or iPad on iOS 26 or iPadOS 26, or a Mac with an M1 chip or later on macOS 26, according to the App Store listing. Downloaded models need 0.7 to 6 GB of free space on iPhone and iPad, and the listing says up to 224 GB for the largest Mac model.',
        bullets: [
          'The app is free, with no subscriptions, in-app purchases or ads, per the maker.',
          'Models run on the device with Apple’s MLX framework, or use Apple Intelligence on supported devices.',
          'Models are downloaded from Hugging Face, or from ModelScope where Hugging Face is blocked.',
          'Windows and Android are not supported.',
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
        label: 'Before You Install AiGoodbye',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is AiGoodbye?',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye is a free app that chats, transcribes, translates and reads documents with local AI on an Apple device, once you have downloaded a model.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, pick a model your device can run, wait for the one-time download, and after that the main features work without a connection, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 4.0.2 was updated on 25 December 2026 and the store lists more than twenty releases since late October, so no stale-project warning applies.',
          'Requirements: iOS 26 or iPadOS 26 on iPhone and iPad, macOS 26 and an M1 chip or later on Mac, per the App Store.',
          'Models: Qwen3 and Qwen3.5 Vision, Gemma 4, Smol Vision and Apple Intelligence, plus your own models from Hugging Face.',
          'Maker: the pages name “Dealer Of Happiness” and say one independent developer makes the app; no address or country is stated.',
          'Basis: website, privacy policy, terms and store listing read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked AiGoodbye. Speed, answer quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install AiGoodbye',
        content: '**AiGoodbye needs a recent Apple operating system and a large model download, and a few optional features are described only in the store text, not in the privacy policy.**',
        items: [
          'What the website does not lead with: the [App Store listing](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) sets iOS 26.0 as the minimum for iPhone and iPad and macOS 26.0 with an M1 chip for Mac, and says models need 0.7 to 6 GB of free space, up to 224 GB for the largest Mac model.',
          'Known limit: the [website](https://aigoodbye.ai/) says small models such as Qwen3.5 Vision 0.8B often get facts wrong and that the 9B Pro model needs more memory than iOS gives one iPhone app, so it is meant for iPad and Mac.',
          'Be careful: the store text lists optional online lookup (Wikipedia), iCloud sync and a link between your own devices, but the [privacy policy](https://aigoodbye.ai/privacy-policy.html) names only model downloads, Apple system services and the website host as connections. The [terms](https://aigoodbye.ai/terms.html) say its describe-surroundings feature is an aid only and does not replace a cane or guide dog.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [Private LLM](/power-local-llm/private-llm-review) or [fullmoon](/power-local-llm/fullmoon-review).',
          'What this page adds: requirements, data flow and the gaps between store text and policy in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested AiGoodbye.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'What Is AiGoodbye?',
        content: [
          '**AiGoodbye is an iPhone, iPad and Mac app that, per the App Store text, runs local AI models for chat, voice conversation, meeting transcription, translation, camera questions and document questions.** The site lists a Describe Surroundings mode for blind and low-vision users, personas, a Knowledge Library and links to Siri, Shortcuts, widgets and the share sheet.',
          'The maker is named on the website as Dealer Of Happiness, which describes the app as made by one independent developer. The site is [aigoodbye.ai](https://aigoodbye.ai/); no company address, imprint or country is given, so the directory shows no headquarters flag.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**AiGoodbye is installed from the App Store; there is no download for Windows or Android.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS or iPadOS 26.0 or later',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing, macOS 26.0 or later and an Apple M1 chip or later',
          },
          {
            Option: 'Website',
            'How to get it': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            Option: 'Support',
            'How to get it': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'Version reviewed: 4.0.2, updated on 25 December 2026 per the App Store listing, which is the latest upstream update at the time of checking. The app itself is 46.4 MB; models are downloaded separately. The listing shows the price as free with no in-app purchases; PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources give storage figures for models but no general RAM requirement; the app offers only the models it judges your device can run.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 26.0 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 26.0 or later, Apple M1 chip or later',
          },
          {
            Item: 'Model storage',
            'What the sources say': '0.7 to 6 GB on iPhone and iPad; up to 224 GB for the largest Mac model',
          },
          {
            Item: 'Memory',
            'What the sources say': 'No figure published; the site says Gemma 4 E2B suits devices with 8 GB',
          },
          {
            Item: 'Apple Intelligence',
            'What the sources say': 'Supported device with the feature turned on; no model download',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Needed to download models; offline afterwards, per the maker',
          },
        ],
        note: 'No minimum RAM is published, so which model runs well on your device is unknown until you try it.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or store text; none has been tested.**',
        ],
        items: [
          '**Chat.** Projects with their own instructions, notes and files, editable memory, branching chats and private chats that are deleted when you leave them.',
          '**Voice and meetings.** Hands-free voice conversations and on-device meeting transcription with summaries and exports to Word, Markdown, text or subtitles.',
          '**Translation.** Two-way spoken translation between 13 languages, offline, per the maker.',
          '**Vision and documents.** Questions about photos, screenshots and handwritten notes, document scanning, PDFs and a Knowledge Library.',
          '**Models.** Apple Intelligence, Qwen and Gemma models and your own models from Hugging Face; on Mac, larger Gemma and Qwen models up to 397B parameters are listed.',
          '**System links.** Siri, Shortcuts, Spotlight, widgets, Control Center, a Face ID lock and encrypted backups.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, AiGoodbye has no servers of its own, collects no personal data, analytics or identifiers, and keeps chats, recordings, photos and documents on the device.** The only connections it names are model downloads from Hugging Face (ModelScope where Hugging Face is blocked), a check of custom models on Hugging Face, and speech or language resources that iOS may fetch from Apple.',
          'The policy, last updated 20 October 2026, says an in-app Privacy Center lists every connection, and the App Store label reads Data Not Collected. The store text also mentions optional online lookup, end-to-end encrypted iCloud sync and a device link on your local network, which the policy does not describe. The website runs on GitHub Pages with no cookies or analytics, per the policy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone and iPad owners on iOS 26** who want chat, transcription and translation from local AI without an account.',
          '**Mac users with Apple silicon** who want to try larger models and have the storage for them.',
          '**People who need the Describe Surroundings aid** and can treat it as a helper only, as the terms say.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** No benchmark is published and PromptQuorum ran no tasks.',
          '**Privacy claims.** The no-data-collected label and offline claims were not checked against network traffic.',
          '**Optional features.** Online lookup, iCloud sync and the device link appear in store text only.',
          '**Hardware needs.** No RAM minimum or per-device model advice is published, and the support page gives no Mac model sizes.',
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
            App: '[Locally AI](/power-local-llm/locally-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Runs open models on Apple devices through MLX',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Local chat app for Apple devices; paid, per its directory entry',
          },
          {
            App: '[fullmoon](/power-local-llm/fullmoon-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source local chat app for Apple devices',
          },
          {
            App: '[Noema](/power-local-llm/noema-review)',
            Platforms: 'iPhone, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Local chat app for iPhone and Mac',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against AiGoodbye.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does AiGoodbye work offline?',
            a: 'Per the maker, once a model is downloaded the main features work without a connection, including in airplane mode. PromptQuorum has not tested this.',
          },
          {
            q: 'Is AiGoodbye free?',
            a: 'The App Store lists it as free with no in-app purchases, and the website says there are no subscriptions or ads. Checked on 26 December 2026.',
          },
          {
            q: 'Does AiGoodbye run on Android or Windows?',
            a: 'No. The website says Windows is not supported right now, and the sources list only iPhone, iPad and Mac.',
          },
          {
            q: 'Who makes AiGoodbye?',
            a: 'The website and policy name Dealer Of Happiness and describe one independent developer; no address, imprint or country is given, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of AiGoodbye?',
            a: 'The App Store lists version 4.0.2, updated on 25 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AiGoodbye is a frequently updated, free app that, per its maker, brings chat, transcription, translation and document questions to Apple devices with local AI and no data collection. Against that, it needs iOS 26 or macOS 26, models take up to 6 GB on iPhone and iPad, some optional features appear only in store text, and none of its privacy or speed claims was tested here. Check your operating system and storage first, then try a small model on non-sensitive content.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AiGoodbye website](https://aigoodbye.ai/) — product summary, models and limits, checked 26 December 2026.',
          '[App Store listing](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — version 4.0.2, requirements, price and privacy label.',
          '[AiGoodbye privacy policy](https://aigoodbye.ai/privacy-policy.html) — last updated 20 October 2026.',
          '[AiGoodbye terms](https://aigoodbye.ai/terms.html) — disclaimers and model licenses, last updated 8 December 2026.',
          '[AiGoodbye support page](https://aigoodbye.ai/support.html) — memory and storage notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a local chat app for iPhone, iPad and Mac.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid local chat app for Apple devices.',
          '[fullmoon Review](/power-local-llm/fullmoon-review) — an open-source local chat app for Apple devices.',
          '[Noema Review](/power-local-llm/noema-review) — an on-device chat app for iPhone and Mac.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AiGoodbye Review: iOS 26 Required, Models Up to 6 GB',
      description: 'AiGoodbye review: free local AI chat app for iPhone, iPad and Mac. iOS 26 requirement, model sizes, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/aigoodbye-review',
      inLanguage: 'en',
      datePublished: '2026-12-26',
      dateModified: '2026-12-26',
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
        audienceType: 'People evaluating a local AI chat app for iPhone, iPad or Mac',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'AiGoodbye',
          url: 'https://aigoodbye.ai/',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS, iPadOS, macOS',
          softwareVersion: '4.0.2',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/aigoodbye-review',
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
          name: 'AiGoodbye Review',
          item: 'https://www.promptquorum.com/power-local-llm/aigoodbye-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AiGoodbye-Rezension: iOS 26 nötig, Modelle bis 6 GB',
    seoTitle: 'AiGoodbye-Rezension: iOS 26 nötig, Modelle bis 6 GB',
    intro: 'AiGoodbye ist eine kostenlose Chat-App mit lokaler KI für iPhone, iPad und Macs mit Apple Silicon, die laut Hersteller Modelle auf dem Gerät ausführt und keine Daten erhebt. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen und App-Store-Eintrag wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'AiGoodbye führt lokale KI auf iPhone, iPad und Mac aus, gratis und werbefrei. Laut App Store mindestens iOS 26; Datenschutz und Zusatzfunktionen geprüft.',
    twitterDescription: 'AiGoodbye führt lokale KI auf iPhone, iPad und Mac aus, gratis und werbefrei. Laut App Store mindestens iOS 26; Datenschutz und Zusatzfunktionen geprüft.',
    audience: 'Menschen mit iPhone, iPad oder Mac, die wissen möchten, was AiGoodbye braucht, welche Modelle es lädt, was das Gerät verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AiGoodbye Rezension',
    targetKeywords: [
      'aigoodbye rezension',
      'aigoodbye app',
      'aigoodbye offline ki chat',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye datenschutz',
      'offline ki iphone app',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye (Version 4.0.2, aktualisiert am 25. Dezember 2026) ist eine kostenlose Chat-App mit lokaler KI, die laut Hersteller auf iPhone und iPad iOS 26 oder neuer braucht und Modelle von 0,7 bis 6 GB lädt.** Die Aussage „keine Daten erhoben“ stammt aus der Datenschutzerklärung und dem App-Store-Label des Herstellers, die PromptQuorum nicht getestet hat.',
    quickAnswerTop: {
      de: {
        question: 'Was braucht AiGoodbye zum Laufen?',
        answer: 'Laut App-Store-Eintrag ein iPhone mit iOS 26 oder ein iPad mit iPadOS 26 oder einen Mac mit M1-Chip oder neuer unter macOS 26. Geladene Modelle brauchen auf iPhone und iPad 0,7 bis 6 GB freien Speicher, beim größten Mac-Modell nennt der Eintrag bis zu 224 GB.',
        bullets: [
          'Die App ist laut Hersteller kostenlos, ohne Abos, In-App-Käufe oder Werbung.',
          'Modelle laufen mit Apples MLX-Framework auf dem Gerät oder nutzen auf unterstützten Geräten Apple Intelligence.',
          'Modelle kommen von Hugging Face, oder von ModelScope, wo Hugging Face gesperrt ist.',
          'Windows und Android werden nicht unterstützt.',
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
        label: 'Bevor Sie AiGoodbye installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist AiGoodbye?',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye ist eine kostenlose App, die mit lokaler KI auf einem Apple-Gerät chattet, transkribiert, übersetzt und Dokumente liest, sobald ein Modell geladen ist.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, wählen ein Modell, das Ihr Gerät ausführen kann, und warten auf den einmaligen Download; danach arbeiten die Hauptfunktionen laut Hersteller ohne Verbindung.',
          },
        ],
        items: [
          'Pflege: Version 4.0.2 wurde am 25. Dezember 2026 aktualisiert, und der Store nennt seit Ende Oktober mehr als zwanzig Versionen; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Voraussetzungen: laut App Store iOS 26 oder iPadOS 26 auf iPhone und iPad, macOS 26 und M1-Chip oder neuer auf dem Mac.',
          'Modelle: Qwen3 und Qwen3.5 Vision, Gemma 4, Smol Vision und Apple Intelligence sowie eigene Modelle von Hugging Face.',
          'Hersteller: Die Seiten nennen „Dealer Of Happiness“ und sprechen von einem unabhängigen Entwickler; Adresse oder Land fehlen.',
          'Grundlage: Website, Datenschutzerklärung, Bedingungen und Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat AiGoodbye weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Antwortqualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie AiGoodbye installieren',
        content: '**AiGoodbye braucht ein aktuelles Apple-Betriebssystem und einen großen Modell-Download, und einige optionale Funktionen stehen nur im Store-Text, nicht in der Datenschutzerklärung.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Der [App-Store-Eintrag](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) nennt iOS 26.0 als Minimum für iPhone und iPad sowie macOS 26.0 mit M1-Chip für den Mac und gibt für Modelle 0,7 bis 6 GB freien Speicher an, beim größten Mac-Modell bis zu 224 GB.',
          'Bekannte Grenze: Laut [Website](https://aigoodbye.ai/) liefern kleine Modelle wie Qwen3.5 Vision 0.8B oft falsche Fakten, und das 9B-Pro-Modell braucht mehr Speicher, als iOS einer iPhone-App gibt, und ist daher für iPad und Mac gedacht.',
          'Vorsicht: Der Store-Text nennt optionale Online-Suche (Wikipedia), iCloud-Sync und eine Verbindung zwischen eigenen Geräten, doch die [Datenschutzerklärung](https://aigoodbye.ai/privacy-policy.html) nennt nur Modell-Downloads, Apple-Systemdienste und den Website-Host als Verbindungen. Laut den [Bedingungen](https://aigoodbye.ai/terms.html) ist die Funktion Umgebung beschreiben nur eine Hilfe und ersetzt keinen Blindenstock oder Blindenführhund.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [Private LLM](/de/power-local-llm/private-llm-review) oder [fullmoon](/de/power-local-llm/fullmoon-review).',
          'Was diese Seite ergänzt: Anforderungen, Datenfluss und die Lücken zwischen Store-Text und Erklärung an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat AiGoodbye nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'Was ist AiGoodbye?',
        content: [
          '**AiGoodbye ist eine App für iPhone, iPad und Mac, die laut App-Store-Text lokale KI-Modelle für Chat, Sprachgespräche, Besprechungs-Transkription, Übersetzung, Kamerafragen und Dokumentfragen ausführt.** Die Website nennt einen Modus „Umgebung beschreiben“ für blinde und sehbehinderte Menschen, Personas, eine Wissensbibliothek und Anbindungen an Siri, Kurzbefehle, Widgets und das Teilen-Menü.',
          'Als Hersteller nennt die Website Dealer Of Happiness und beschreibt die App als Werk eines unabhängigen Entwicklers. Die Seite ist [aigoodbye.ai](https://aigoodbye.ai/); Firmenadresse, Impressum oder Land fehlen, daher zeigt das Verzeichnis keine Länderflagge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**AiGoodbye wird über den App Store installiert; für Windows oder Android gibt es keinen Download.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[App-Store-Eintrag](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS oder iPadOS 26.0 oder neuer',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe Eintrag, macOS 26.0 oder neuer und Apple-M1-Chip oder neuer',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'Geprüfte Version: 4.0.2, laut App-Store-Eintrag am 25. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die App selbst ist 46,4 MB groß; Modelle werden separat geladen. Der Eintrag zeigt den Preis als kostenlos ohne In-App-Käufe; PromptQuorum hat die App weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen Speicherbedarf für Modelle, aber keinen allgemeinen RAM-Bedarf; die App bietet nur Modelle an, die sie für Ihr Gerät für lauffähig hält.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS oder iPadOS 26.0 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 26.0 oder neuer, Apple-M1-Chip oder neuer',
          },
          {
            Punkt: 'Modellspeicher',
            'Das sagen die Quellen': '0,7 bis 6 GB auf iPhone und iPad; bis zu 224 GB beim größten Mac-Modell',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Das sagen die Quellen': 'Keine Angabe; laut Website passt Gemma 4 E2B zu Geräten mit 8 GB',
          },
          {
            Punkt: 'Apple Intelligence',
            'Das sagen die Quellen': 'Unterstütztes Gerät mit eingeschalteter Funktion; kein Modell-Download',
          },
          {
            Punkt: 'Internet',
            'Das sagen die Quellen': 'Zum Laden der Modelle nötig; danach laut Hersteller offline',
          },
        ],
        note: 'Es gibt keinen veröffentlichten Mindest-RAM, daher zeigt sich erst beim Ausprobieren, welches Modell auf Ihrem Gerät gut läuft.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Website oder dem Store-Text des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Chat.** Projekte mit eigenen Anweisungen, Notizen und Dateien, bearbeitbares Gedächtnis, verzweigte Chats und private Chats, die beim Verlassen gelöscht werden.',
          '**Sprache und Besprechungen.** Freihändige Sprachgespräche und Transkription von Besprechungen auf dem Gerät mit Zusammenfassungen und Export als Word, Markdown, Text oder Untertitel.',
          '**Übersetzung.** Gesprochene Übersetzung in beide Richtungen zwischen 13 Sprachen, offline, laut Hersteller.',
          '**Bild und Dokumente.** Fragen zu Fotos, Screenshots und handschriftlichen Notizen, Dokumente scannen, PDFs und eine Wissensbibliothek.',
          '**Modelle.** Apple Intelligence, Qwen- und Gemma-Modelle und eigene Modelle von Hugging Face; auf dem Mac sind größere Gemma- und Qwen-Modelle bis 397B Parameter aufgeführt.',
          '**Systemanbindung.** Siri, Kurzbefehle, Spotlight, Widgets, Kontrollzentrum, Face-ID-Sperre und verschlüsselte Backups.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung hat AiGoodbye keine eigenen Server, erhebt keine personenbezogenen Daten, Analysen oder Kennungen und hält Chats, Aufnahmen, Fotos und Dokumente auf dem Gerät.** Als Verbindungen nennt sie nur Modell-Downloads von Hugging Face (ModelScope, wo Hugging Face gesperrt ist), eine Prüfung eigener Modelle bei Hugging Face und Ressourcen für Sprache oder Sprachen, die iOS bei Apple laden kann.',
          'Die Erklärung, zuletzt aktualisiert am 20. Oktober 2026, sagt, ein Datenschutz-Center in der App liste jede Verbindung, und das App-Store-Label lautet „Daten werden nicht erfasst“. Der Store-Text nennt außerdem optionale Online-Suche, Ende-zu-Ende-verschlüsselten iCloud-Sync und eine Geräteverbindung im lokalen Netz, die die Erklärung nicht beschreibt. Die Website läuft laut Erklärung auf GitHub Pages ohne Cookies oder Analyse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Auditergebnisse. PromptQuorum hat keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone- und iPad-Besitzer mit iOS 26,** die Chat, Transkription und Übersetzung mit lokaler KI ohne Konto möchten.',
          '**Mac-Nutzer mit Apple Silicon,** die größere Modelle ausprobieren möchten und genug Speicher dafür haben.',
          '**Menschen, die die Hilfe „Umgebung beschreiben“ nutzen möchten** und sie, wie die Bedingungen sagen, nur als Unterstützung ansehen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Es gibt keinen veröffentlichten Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzaussagen.** Das Label „Daten werden nicht erfasst“ und die Offline-Angaben wurden nicht mit dem Netzwerkverkehr abgeglichen.',
          '**Optionale Funktionen.** Online-Suche, iCloud-Sync und Geräteverbindung stehen nur im Store-Text.',
          '**Hardware-Bedarf.** Mindest-RAM oder Modellempfehlungen je Gerät werden nicht genannt, und die Support-Seite nennt keine Modellgrößen für den Mac.',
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
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            'Wichtigster Unterschied': 'Führt offene Modelle auf Apple-Geräten über MLX aus',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Lokale Chat-App für Apple-Geräte; kostenpflichtig laut Verzeichniseintrag',
          },
          {
            App: '[fullmoon](/de/power-local-llm/fullmoon-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffene lokale Chat-App für Apple-Geräte',
          },
          {
            App: '[Noema](/de/power-local-llm/noema-review)',
            Plattformen: 'iPhone, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            'Wichtigster Unterschied': 'Lokale Chat-App für iPhone und Mac',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite. Keine der Apps wurde im Vergleich mit AiGoodbye getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert AiGoodbye offline?',
            a: 'Laut Hersteller arbeiten die Hauptfunktionen nach dem Laden eines Modells ohne Verbindung, auch im Flugmodus. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Ist AiGoodbye kostenlos?',
            a: 'Der App Store führt die App als kostenlos ohne In-App-Käufe, und die Website nennt keine Abos und keine Werbung. Geprüft am 26. Dezember 2026.',
          },
          {
            q: 'Läuft AiGoodbye auf Android oder Windows?',
            a: 'Nein. Die Website sagt, Windows werde derzeit nicht unterstützt, und die Quellen nennen nur iPhone, iPad und Mac.',
          },
          {
            q: 'Wer steht hinter AiGoodbye?',
            a: 'Website und Erklärung nennen Dealer Of Happiness und sprechen von einem unabhängigen Entwickler; Adresse, Impressum oder Land werden nicht genannt, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Welche Version von AiGoodbye ist aktuell?',
            a: 'Der App Store führt Version 4.0.2, aktualisiert am 25. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'AiGoodbye ist eine häufig aktualisierte, kostenlose App, die laut Hersteller Chat, Transkription, Übersetzung und Dokumentfragen mit lokaler KI und ohne Datenerhebung auf Apple-Geräte bringt. Dagegen braucht sie iOS 26 oder macOS 26, Modelle belegen auf iPhone und iPad bis zu 6 GB, einige optionale Funktionen stehen nur im Store-Text, und keine Aussage zu Datenschutz oder Geschwindigkeit wurde hier getestet. Prüfen Sie zuerst Betriebssystem und Speicher und probieren Sie dann ein kleines Modell mit unkritischen Inhalten aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AiGoodbye-Website](https://aigoodbye.ai/) — Produktübersicht, Modelle und Grenzen, geprüft am 26. Dezember 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — Version 4.0.2, Anforderungen, Preis und Datenschutz-Label.',
          '[AiGoodbye-Datenschutzerklärung](https://aigoodbye.ai/privacy-policy.html) — zuletzt aktualisiert am 20. Oktober 2026.',
          '[AiGoodbye-Bedingungen](https://aigoodbye.ai/terms.html) — Haftungsausschlüsse und Modelllizenzen, zuletzt aktualisiert am 8. Dezember 2026.',
          '[AiGoodbye-Support-Seite](https://aigoodbye.ai/support.html) — Hinweise zu Speicher und Arbeitsspeicher.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine lokale Chat-App für iPhone, iPad und Mac.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige lokale Chat-App für Apple-Geräte.',
          '[fullmoon-Rezension](/de/power-local-llm/fullmoon-review) — eine quelloffene lokale Chat-App für Apple-Geräte.',
          '[Noema-Rezension](/de/power-local-llm/noema-review) — eine Chat-App auf dem Gerät für iPhone und Mac.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Reseña de AiGoodbye: requiere iOS 26, modelos de hasta 6 GB',
    seoTitle: 'Reseña de AiGoodbye: iOS 26 y modelos de hasta 6 GB',
    intro: 'AiGoodbye es una app de chat gratuita con IA local para iPhone, iPad y Mac con Apple silicon que, según su desarrollador, ejecuta los modelos en el dispositivo y no recopila datos. Esta reseña refleja su web, política de privacidad, términos y ficha de la App Store leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'AiGoodbye ejecuta IA local en iPhone, iPad y Mac, gratis y sin anuncios. La App Store exige iOS 26 como mínimo; privacidad y funciones opcionales vistas.',
    twitterDescription: 'AiGoodbye ejecuta IA local en iPhone, iPad y Mac, gratis y sin anuncios. La App Store exige iOS 26 como mínimo; privacidad y funciones opcionales vistas.',
    audience: 'Personas con iPhone, iPad o Mac que quieren saber qué necesita AiGoodbye, qué modelos descarga, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de AiGoodbye',
    targetKeywords: [
      'reseña aigoodbye',
      'app aigoodbye',
      'aigoodbye chat ia sin conexión',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye privacidad',
      'app ia sin conexión iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye (versión 4.0.2, actualizada el 25 de diciembre de 2026) es una app de chat gratuita con IA local que, según su desarrollador, requiere iOS 26 o posterior en iPhone y iPad y descarga modelos de 0,7 a 6 GB.** La afirmación de que no recopila datos procede de la política de privacidad y la etiqueta de la App Store del propio desarrollador, que PromptQuorum no probó.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesita AiGoodbye para funcionar?',
        answer: 'Según la ficha de la App Store, un iPhone con iOS 26 o un iPad con iPadOS 26, o un Mac con chip M1 o posterior y macOS 26. Los modelos descargados necesitan de 0,7 a 6 GB de espacio libre en iPhone y iPad, y la ficha indica hasta 224 GB para el modelo más grande de Mac.',
        bullets: [
          'La app es gratuita, sin suscripciones, compras integradas ni anuncios, según el desarrollador.',
          'Los modelos se ejecutan en el dispositivo con el framework MLX de Apple, o usan Apple Intelligence en dispositivos compatibles.',
          'Los modelos se descargan de Hugging Face, o de ModelScope donde Hugging Face está bloqueado.',
          'Windows y Android no son compatibles.',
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
        label: 'Antes de instalar AiGoodbye',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es AiGoodbye?',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye es una app gratuita que charla, transcribe, traduce y lee documentos con IA local en un dispositivo Apple, una vez descargado un modelo.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, eliges un modelo que tu dispositivo pueda ejecutar, esperas la descarga única y después las funciones principales funcionan sin conexión, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 4.0.2 se actualizó el 25 de diciembre de 2026 y la tienda lista más de veinte versiones desde finales de octubre; no se aplica ninguna advertencia de proyecto abandonado.',
          'Requisitos: iOS 26 o iPadOS 26 en iPhone y iPad, macOS 26 y chip M1 o posterior en Mac, según la App Store.',
          'Modelos: Qwen3 y Qwen3.5 Vision, Gemma 4, Smol Vision y Apple Intelligence, además de tus propios modelos de Hugging Face.',
          'Desarrollador: las páginas nombran a «Dealer Of Happiness» y hablan de un desarrollador independiente; no se indica dirección ni país.',
          'Base: web, política de privacidad, términos y ficha de la tienda leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido AiGoodbye. Las afirmaciones sobre velocidad, calidad de las respuestas y privacidad de abajo son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar AiGoodbye',
        content: '**AiGoodbye requiere un sistema Apple reciente y una descarga grande de modelo, y algunas funciones opcionales figuran solo en el texto de la tienda, no en la política de privacidad.**',
        items: [
          'Lo que la web no destaca: la [ficha de la App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) fija iOS 26.0 como mínimo en iPhone y iPad y macOS 26.0 con chip M1 en Mac, y indica de 0,7 a 6 GB de espacio libre para los modelos, hasta 224 GB para el mayor modelo de Mac.',
          'Límite conocido: según la [web](https://aigoodbye.ai/), los modelos pequeños como Qwen3.5 Vision 0.8B suelen equivocarse en los datos, y el modelo 9B Pro necesita más memoria de la que iOS da a una app de iPhone, por lo que está pensado para iPad y Mac.',
          'Precaución: el texto de la tienda cita la búsqueda en línea opcional (Wikipedia), la sincronización con iCloud y un enlace entre tus propios dispositivos, pero la [política de privacidad](https://aigoodbye.ai/privacy-policy.html) solo nombra como conexiones las descargas de modelos, los servicios del sistema de Apple y el alojamiento de la web. Según los [términos](https://aigoodbye.ai/terms.html), la función de describir el entorno es solo una ayuda y no sustituye al bastón ni al perro guía.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [Private LLM](/es/power-local-llm/private-llm-review) o [fullmoon](/es/power-local-llm/fullmoon-review).',
          'Lo que añade esta página: requisitos, flujo de datos y las diferencias entre el texto de la tienda y la política en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado AiGoodbye.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: '¿Qué es AiGoodbye?',
        content: [
          '**AiGoodbye es una app para iPhone, iPad y Mac que, según el texto de la App Store, ejecuta modelos de IA local para chat, conversación por voz, transcripción de reuniones, traducción, preguntas con la cámara y preguntas sobre documentos.** La web cita un modo Describir el entorno para personas ciegas o con baja visión, personas, una biblioteca de conocimiento y enlaces con Siri, Atajos, widgets y el menú de compartir.',
          'La web nombra como desarrollador a Dealer Of Happiness y describe la app como obra de un desarrollador independiente. El sitio es [aigoodbye.ai](https://aigoodbye.ai/); no se da dirección de empresa, aviso legal ni país, así que el directorio no muestra bandera de sede.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**AiGoodbye se instala desde la App Store; no hay descarga para Windows ni Android.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS o iPadOS 26.0 o posterior',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha, macOS 26.0 o posterior y chip Apple M1 o posterior',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'Versión revisada: 4.0.2, actualizada el 25 de diciembre de 2026 según la ficha de la App Store, la última actualización del proyecto en el momento de la comprobación. La app pesa 46,4 MB; los modelos se descargan aparte. La ficha muestra el precio como gratuito sin compras integradas; PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes dan cifras de almacenamiento para los modelos pero ningún requisito general de RAM; la app solo ofrece los modelos que considera ejecutables en tu dispositivo.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 26.0 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 26.0 o posterior, chip Apple M1 o posterior',
          },
          {
            Elemento: 'Almacenamiento de modelos',
            'Qué dicen las fuentes': 'De 0,7 a 6 GB en iPhone y iPad; hasta 224 GB para el mayor modelo de Mac',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'Sin cifra publicada; según la web, Gemma 4 E2B encaja en dispositivos de 8 GB',
          },
          {
            Elemento: 'Apple Intelligence',
            'Qué dicen las fuentes': 'Dispositivo compatible con la función activada; sin descarga de modelo',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'Necesario para descargar modelos; sin conexión después, según el desarrollador',
          },
        ],
        note: 'No se publica un mínimo de RAM, así que qué modelo funciona bien en tu dispositivo solo se sabe probándolo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto siguiente procede de la web o del texto de la tienda del desarrollador; ninguno se ha probado.**',
        ],
        items: [
          '**Chat.** Proyectos con sus propias instrucciones, notas y archivos, memoria editable, chats ramificados y chats privados que se borran al salir.',
          '**Voz y reuniones.** Conversaciones de voz con manos libres y transcripción de reuniones en el dispositivo con resúmenes y exportación a Word, Markdown, texto o subtítulos.',
          '**Traducción.** Traducción hablada en ambos sentidos entre 13 idiomas, sin conexión, según el desarrollador.',
          '**Visión y documentos.** Preguntas sobre fotos, capturas de pantalla y notas manuscritas, escaneo de documentos, PDF y una biblioteca de conocimiento.',
          '**Modelos.** Apple Intelligence, modelos Qwen y Gemma y tus propios modelos de Hugging Face; en Mac se listan modelos Gemma y Qwen más grandes, de hasta 397B parámetros.',
          '**Integración con el sistema.** Siri, Atajos, Spotlight, widgets, Centro de control, bloqueo con Face ID y copias de seguridad cifradas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, AiGoodbye no tiene servidores propios, no recopila datos personales, analíticas ni identificadores, y guarda chats, grabaciones, fotos y documentos en el dispositivo.** Las únicas conexiones que nombra son las descargas de modelos desde Hugging Face (ModelScope donde Hugging Face está bloqueado), una comprobación de modelos personalizados en Hugging Face y recursos de voz o idioma que iOS puede obtener de Apple.',
          'La política, actualizada el 20 de octubre de 2026, dice que un Centro de privacidad dentro de la app lista cada conexión, y la etiqueta de la App Store indica «Datos no recopilados». El texto de la tienda también cita la búsqueda en línea opcional, la sincronización de iCloud con cifrado de extremo a extremo y un enlace entre dispositivos en tu red local, que la política no describe. La web funciona en GitHub Pages sin cookies ni analítica, según la política.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de iPhone y iPad con iOS 26** que quieren chat, transcripción y traducción con IA local sin cuenta.',
          '**Usuarios de Mac con Apple silicon** que quieren probar modelos más grandes y tienen almacenamiento para ellos.',
          '**Personas que necesitan la ayuda Describir el entorno** y la tratan solo como apoyo, como dicen los términos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** No se publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Afirmaciones de privacidad.** La etiqueta «Datos no recopilados» y las afirmaciones sin conexión no se contrastaron con el tráfico de red.',
          '**Funciones opcionales.** La búsqueda en línea, la sincronización con iCloud y el enlace entre dispositivos aparecen solo en el texto de la tienda.',
          '**Necesidades de hardware.** No se publica RAM mínima ni consejo de modelo por dispositivo, y la página de soporte no da tamaños de modelo para Mac.',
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
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'Ejecuta modelos abiertos en dispositivos Apple mediante MLX',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'App de chat local para dispositivos Apple; de pago según su ficha del directorio',
          },
          {
            App: '[fullmoon](/es/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat local de código abierto para dispositivos Apple',
          },
          {
            App: '[Noema](/es/power-local-llm/noema-review)',
            Plataformas: 'iPhone, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'App de chat local para iPhone y Mac',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a AiGoodbye.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿AiGoodbye funciona sin conexión?',
            a: 'Según el desarrollador, una vez descargado un modelo, las funciones principales funcionan sin conexión, también en modo avión. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Es gratis AiGoodbye?',
            a: 'La App Store la lista como gratuita sin compras integradas, y la web dice que no hay suscripciones ni anuncios. Comprobado el 26 de diciembre de 2026.',
          },
          {
            q: '¿AiGoodbye funciona en Android o Windows?',
            a: 'No. La web dice que Windows no es compatible por ahora, y las fuentes solo citan iPhone, iPad y Mac.',
          },
          {
            q: '¿Quién hace AiGoodbye?',
            a: 'La web y la política nombran a Dealer Of Happiness y hablan de un desarrollador independiente; no se da dirección, aviso legal ni país, así que el directorio no muestra bandera de sede.',
          },
          {
            q: '¿Cuál es la última versión de AiGoodbye?',
            a: 'La App Store lista la versión 4.0.2, actualizada el 25 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'AiGoodbye es una app gratuita y con actualizaciones frecuentes que, según su desarrollador, lleva chat, transcripción, traducción y preguntas sobre documentos a los dispositivos Apple con IA local y sin recopilar datos. En contra, requiere iOS 26 o macOS 26, los modelos ocupan hasta 6 GB en iPhone y iPad, algunas funciones opcionales figuran solo en el texto de la tienda y ninguna afirmación de privacidad o velocidad se probó aquí. Comprueba primero tu sistema y tu almacenamiento y luego prueba un modelo pequeño con contenido no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de AiGoodbye](https://aigoodbye.ai/) — resumen del producto, modelos y límites, consultada el 26 de diciembre de 2026.',
          '[Ficha de la App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — versión 4.0.2, requisitos, precio y etiqueta de privacidad.',
          '[Política de privacidad de AiGoodbye](https://aigoodbye.ai/privacy-policy.html) — actualizada el 20 de octubre de 2026.',
          '[Términos de AiGoodbye](https://aigoodbye.ai/terms.html) — descargos y licencias de modelos, actualizados el 8 de diciembre de 2026.',
          '[Página de soporte de AiGoodbye](https://aigoodbye.ai/support.html) — notas sobre memoria y almacenamiento.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat local para iPhone, iPad y Mac.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de chat local de pago para dispositivos Apple.',
          '[Reseña de fullmoon](/es/power-local-llm/fullmoon-review) — una app de chat local de código abierto para dispositivos Apple.',
          '[Reseña de Noema](/es/power-local-llm/noema-review) — una app de chat en el dispositivo para iPhone y Mac.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Avis AiGoodbye : iOS 26 requis, modèles jusqu’à 6 Go',
    seoTitle: 'Avis AiGoodbye : iOS 26 requis, modèles jusqu’à 6 Go',
    intro: 'AiGoodbye est une application de chat gratuite avec IA locale pour iPhone, iPad et Mac Apple silicon qui, selon son éditeur, exécute les modèles sur l’appareil et ne collecte aucune donnée. Cet avis reflète son site, sa politique de confidentialité, ses conditions et sa fiche App Store lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'AiGoodbye exécute une IA locale sur iPhone, iPad et Mac, gratuite et sans pub. L’App Store exige iOS 26 au minimum ; confidentialité et options vérifiées.',
    twitterDescription: 'AiGoodbye exécute une IA locale sur iPhone, iPad et Mac, gratuite et sans pub. L’App Store exige iOS 26 au minimum ; confidentialité et options vérifiées.',
    audience: 'Les personnes ayant un iPhone, un iPad ou un Mac qui veulent savoir ce que demande AiGoodbye, quels modèles il télécharge, ce qui quitte l’appareil et quelles affirmations les sources laissent non confirmées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis AiGoodbye',
    targetKeywords: [
      'avis aigoodbye',
      'application aigoodbye',
      'aigoodbye chat ia hors ligne',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye confidentialité',
      'application ia hors ligne iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye (version 4.0.2, mise à jour le 25 décembre 2026) est une application de chat gratuite avec IA locale qui, selon son éditeur, demande iOS 26 ou plus récent sur iPhone et iPad et télécharge des modèles de 0,7 à 6 Go.** L’affirmation « aucune donnée collectée » vient de la politique de confidentialité et de l’étiquette App Store de l’éditeur, que PromptQuorum n’a pas testées.',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il pour faire tourner AiGoodbye ?',
        answer: 'D’après la fiche App Store, un iPhone sous iOS 26 ou un iPad sous iPadOS 26, ou un Mac avec puce M1 ou plus récente sous macOS 26. Les modèles téléchargés demandent 0,7 à 6 Go d’espace libre sur iPhone et iPad, et la fiche indique jusqu’à 224 Go pour le plus grand modèle Mac.',
        bullets: [
          'L’application est gratuite, sans abonnement, achat intégré ni publicité, selon l’éditeur.',
          'Les modèles tournent sur l’appareil avec le framework MLX d’Apple, ou utilisent Apple Intelligence sur les appareils compatibles.',
          'Les modèles sont téléchargés depuis Hugging Face, ou depuis ModelScope là où Hugging Face est bloqué.',
          'Windows et Android ne sont pas pris en charge.',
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
        label: 'Avant d’installer AiGoodbye',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’AiGoodbye ?',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye est une application gratuite qui discute, transcrit, traduit et lit des documents avec une IA locale sur un appareil Apple, une fois un modèle téléchargé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application, choisissez un modèle que votre appareil peut exécuter, attendez le téléchargement unique, puis les fonctions principales marchent sans connexion, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 4.0.2 a été mise à jour le 25 décembre 2026 et le store liste plus de vingt versions depuis fin octobre ; aucun avertissement de projet abandonné ne s’applique.',
          'Prérequis : iOS 26 ou iPadOS 26 sur iPhone et iPad, macOS 26 et puce M1 ou plus récente sur Mac, selon l’App Store.',
          'Modèles : Qwen3 et Qwen3.5 Vision, Gemma 4, Smol Vision et Apple Intelligence, plus vos propres modèles depuis Hugging Face.',
          'Éditeur : les pages nomment « Dealer Of Happiness » et parlent d’un développeur indépendant ; ni adresse ni pays ne sont indiqués.',
          'Base : site, politique de confidentialité, conditions et fiche du store lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré AiGoodbye. Les affirmations sur la vitesse, la qualité des réponses et la confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer AiGoodbye',
        content: '**AiGoodbye exige un système Apple récent et un gros téléchargement de modèle, et certaines fonctions optionnelles ne figurent que dans le texte du store, pas dans la politique de confidentialité.**',
        items: [
          'Ce que le site ne met pas en avant : la [fiche App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) fixe iOS 26.0 comme minimum sur iPhone et iPad et macOS 26.0 avec puce M1 sur Mac, et indique 0,7 à 6 Go d’espace libre pour les modèles, jusqu’à 224 Go pour le plus grand modèle Mac.',
          'Limite connue : selon le [site](https://aigoodbye.ai/), les petits modèles comme Qwen3.5 Vision 0.8B se trompent souvent sur les faits, et le modèle 9B Pro demande plus de mémoire que iOS n’en donne à une application iPhone ; il est donc prévu pour iPad et Mac.',
          'Prudence : le texte du store cite la recherche en ligne facultative (Wikipédia), la synchronisation iCloud et une liaison entre vos propres appareils, mais la [politique de confidentialité](https://aigoodbye.ai/privacy-policy.html) ne nomme comme connexions que les téléchargements de modèles, les services système d’Apple et l’hébergeur du site. Selon les [conditions](https://aigoodbye.ai/terms.html), la fonction de description de l’environnement n’est qu’une aide et ne remplace ni canne ni chien guide.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [Private LLM](/fr/power-local-llm/private-llm-review) ou [fullmoon](/fr/power-local-llm/fullmoon-review).',
          'Ce que cette page ajoute : prérequis, flux de données et écarts entre texte du store et politique au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé AiGoodbye.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'Qu’est-ce qu’AiGoodbye ?',
        content: [
          '**AiGoodbye est une application pour iPhone, iPad et Mac qui, d’après le texte de l’App Store, exécute des modèles d’IA locale pour le chat, la conversation vocale, la transcription de réunions, la traduction, les questions par caméra et les questions sur documents.** Le site cite un mode Décrire l’environnement pour les personnes aveugles ou malvoyantes, des personas, une bibliothèque de connaissances et des liens avec Siri, Raccourcis, les widgets et le menu de partage.',
          'Le site nomme comme éditeur Dealer Of Happiness et présente l’application comme l’œuvre d’un développeur indépendant. Le site est [aigoodbye.ai](https://aigoodbye.ai/) ; ni adresse d’entreprise, ni mentions légales, ni pays ne sont donnés, donc l’annuaire n’affiche aucun drapeau de siège.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**AiGoodbye s’installe depuis l’App Store ; il n’existe pas de téléchargement pour Windows ou Android.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS ou iPadOS 26.0 ou plus récent',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche, macOS 26.0 ou plus récent et puce Apple M1 ou plus récente',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'Version examinée : 4.0.2, mise à jour le 25 décembre 2026 selon la fiche App Store, soit la dernière mise à jour en amont au moment de la vérification. L’application elle-même pèse 46,4 Mo ; les modèles se téléchargent à part. La fiche affiche le prix gratuit sans achat intégré ; PromptQuorum n’a ni téléchargé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources donnent des tailles de stockage pour les modèles mais pas d’exigence générale de RAM ; l’application ne propose que les modèles qu’elle juge exécutables sur votre appareil.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 26.0 ou plus récent',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 26.0 ou plus récent, puce Apple M1 ou plus récente',
          },
          {
            'Élément': 'Stockage des modèles',
            'Ce que disent les sources': '0,7 à 6 Go sur iPhone et iPad ; jusqu’à 224 Go pour le plus grand modèle Mac',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Aucun chiffre publié ; selon le site, Gemma 4 E2B convient aux appareils de 8 Go',
          },
          {
            'Élément': 'Apple Intelligence',
            'Ce que disent les sources': 'Appareil compatible avec la fonction activée ; aucun téléchargement de modèle',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Nécessaire pour télécharger les modèles ; hors ligne ensuite, selon l’éditeur',
          },
        ],
        note: 'Aucun minimum de RAM n’est publié ; savoir quel modèle tourne bien sur votre appareil demande donc un essai.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous vient du site ou du texte du store de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat.** Projets avec leurs propres consignes, notes et fichiers, mémoire modifiable, conversations ramifiées et conversations privées supprimées à la sortie.',
          '**Voix et réunions.** Conversations vocales mains libres et transcription de réunions sur l’appareil avec résumés et exports Word, Markdown, texte ou sous-titres.',
          '**Traduction.** Traduction orale dans les deux sens entre 13 langues, hors ligne, selon l’éditeur.',
          '**Vision et documents.** Questions sur des photos, captures d’écran et notes manuscrites, numérisation de documents, PDF et bibliothèque de connaissances.',
          '**Modèles.** Apple Intelligence, modèles Qwen et Gemma et vos propres modèles depuis Hugging Face ; sur Mac, des modèles Gemma et Qwen plus grands, jusqu’à 397 milliards de paramètres, sont listés.',
          '**Intégration système.** Siri, Raccourcis, Spotlight, widgets, Centre de contrôle, verrouillage Face ID et sauvegardes chiffrées.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, AiGoodbye n’a pas de serveurs propres, ne collecte ni donnée personnelle, ni analyse, ni identifiant, et garde conversations, enregistrements, photos et documents sur l’appareil.** Les seules connexions citées sont les téléchargements de modèles depuis Hugging Face (ModelScope là où Hugging Face est bloqué), une vérification des modèles personnalisés sur Hugging Face et des ressources vocales ou linguistiques que iOS peut récupérer chez Apple.',
          'La politique, mise à jour le 20 octobre 2026, indique qu’un Centre de confidentialité dans l’application liste chaque connexion, et l’étiquette App Store indique « Données non collectées ». Le texte du store cite aussi la recherche en ligne facultative, la synchronisation iCloud chiffrée de bout en bout et une liaison d’appareils sur votre réseau local, que la politique ne décrit pas. Le site tourne sur GitHub Pages sans cookies ni analyse, selon la politique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone et d’iPad sous iOS 26** qui veulent chat, transcription et traduction avec une IA locale sans compte.',
          '**Les utilisateurs de Mac Apple silicon** qui veulent essayer de plus grands modèles et ont le stockage pour cela.',
          '**Les personnes qui veulent l’aide Décrire l’environnement** et la considèrent seulement comme un appui, comme le disent les conditions.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Aucun benchmark n’est publié et PromptQuorum n’a exécuté aucune tâche.',
          '**Affirmations de confidentialité.** L’étiquette « Données non collectées » et les affirmations hors ligne n’ont pas été comparées au trafic réseau.',
          '**Fonctions optionnelles.** Recherche en ligne, synchronisation iCloud et liaison d’appareils n’apparaissent que dans le texte du store.',
          '**Besoins matériels.** Aucun minimum de RAM ni conseil de modèle par appareil n’est publié, et la page d’assistance ne donne pas de tailles de modèles pour Mac.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / source fermée',
            'Différence principale': 'Exécute des modèles ouverts sur appareils Apple via MLX',
          },
          {
            Application: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / source fermée',
            'Différence principale': 'Application de chat locale pour appareils Apple ; payante selon sa fiche d’annuaire',
          },
          {
            Application: '[fullmoon](/fr/power-local-llm/fullmoon-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application de chat locale open source pour appareils Apple',
          },
          {
            Application: '[Noema](/fr/power-local-llm/noema-review)',
            Plateformes: 'iPhone, Mac',
            'Prix / licence': 'Gratuit / source fermée',
            'Différence principale': 'Application de chat locale pour iPhone et Mac',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune n’a été testée face à AiGoodbye.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'AiGoodbye fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, une fois un modèle téléchargé, les fonctions principales marchent sans connexion, y compris en mode avion. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'AiGoodbye est-il gratuit ?',
            a: 'L’App Store le liste comme gratuit sans achat intégré, et le site indique ni abonnement ni publicité. Vérifié le 26 décembre 2026.',
          },
          {
            q: 'AiGoodbye fonctionne-t-il sur Android ou Windows ?',
            a: 'Non. Le site dit que Windows n’est pas pris en charge pour le moment, et les sources ne citent que iPhone, iPad et Mac.',
          },
          {
            q: 'Qui édite AiGoodbye ?',
            a: 'Le site et la politique nomment Dealer Of Happiness et parlent d’un développeur indépendant ; ni adresse, ni mentions légales, ni pays ne sont donnés, donc l’annuaire n’affiche aucun drapeau de siège.',
          },
          {
            q: 'Quelle est la dernière version d’AiGoodbye ?',
            a: 'L’App Store liste la version 4.0.2, mise à jour le 25 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'AiGoodbye est une application gratuite, souvent mise à jour, qui apporte selon son éditeur chat, transcription, traduction et questions sur documents aux appareils Apple avec une IA locale et sans collecte de données. En revanche, elle exige iOS 26 ou macOS 26, les modèles occupent jusqu’à 6 Go sur iPhone et iPad, certaines fonctions optionnelles ne figurent que dans le texte du store, et aucune affirmation de confidentialité ou de vitesse n’a été testée ici. Vérifiez d’abord votre système et votre stockage, puis essayez un petit modèle sur des contenus non sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site AiGoodbye](https://aigoodbye.ai/) — résumé du produit, modèles et limites, vérifié le 26 décembre 2026.',
          '[Fiche App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — version 4.0.2, prérequis, prix et étiquette de confidentialité.',
          '[Politique de confidentialité d’AiGoodbye](https://aigoodbye.ai/privacy-policy.html) — mise à jour le 20 octobre 2026.',
          '[Conditions d’AiGoodbye](https://aigoodbye.ai/terms.html) — avertissements et licences des modèles, mises à jour le 8 décembre 2026.',
          '[Page d’assistance d’AiGoodbye](https://aigoodbye.ai/support.html) — notes sur la mémoire et le stockage.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une application de chat locale pour iPhone, iPad et Mac.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application de chat locale payante pour appareils Apple.',
          '[Avis fullmoon](/fr/power-local-llm/fullmoon-review) — une application de chat locale open source pour appareils Apple.',
          '[Avis Noema](/fr/power-local-llm/noema-review) — une application de chat sur l’appareil pour iPhone et Mac.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AiGoodbyeレビュー：iOS 26が必須、モデルは最大6GB',
    seoTitle: 'AiGoodbyeレビュー：iOS 26が必須、モデルは最大6GB',
    intro: 'AiGoodbyeは、iPhone、iPad、Apple シリコン搭載Mac向けの無料のローカルAIチャットアプリで、開発元によれば、モデルを端末上で動かし、データを収集しません。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、App Storeの掲載情報に基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'AiGoodbyeはiPhone・iPad・MacでローカルAIを動かす無料アプリ。広告なし。App Storeの最低要件はiOS 26。プライバシーとオプション機能を確認。',
    twitterDescription: 'AiGoodbyeはiPhone・iPad・MacでローカルAIを動かす無料アプリ。広告なし。App Storeの最低要件はiOS 26。プライバシーとオプション機能を確認。',
    audience: 'iPhone、iPad、MacでAiGoodbyeを検討していて、必要な環境、ダウンロードされるモデル、端末から外に出る情報、情報源が確認していない点を知りたい人。',
    readTime: '読了時間：約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AiGoodbye レビュー',
    targetKeywords: [
      'aigoodbye レビュー',
      'aigoodbye アプリ',
      'aigoodbye オフライン ai チャット',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye プライバシー',
      'オフライン ai iphone アプリ',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye（バージョン4.0.2、2026年12月25日更新）は無料のローカルAIチャットアプリで、開発元によればiPhoneとiPadではiOS 26以降が必要で、0.7〜6GBのモデルをダウンロードします。** 「データを収集しない」という点は開発元自身のプライバシーポリシーとApp Storeのラベルによるもので、PromptQuorumは検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'AiGoodbyeを動かすには何が必要ですか？',
        answer: 'App Storeの掲載情報によると、iOS 26のiPhone、iPadOS 26のiPad、またはmacOS 26でM1チップ以降のMacです。ダウンロードするモデルはiPhoneとiPadで0.7〜6GBの空き容量を必要とし、Mac向けの最大モデルでは最大224GBと記載されています。',
        bullets: [
          '開発元によれば、アプリは無料で、サブスクリプション、アプリ内課金、広告はありません。',
          'モデルはAppleのMLXフレームワークで端末上で動作するか、対応端末ではApple Intelligenceを使います。',
          'モデルはHugging Faceから、Hugging Faceが使えない地域ではModelScopeからダウンロードされます。',
          'WindowsとAndroidには対応していません。',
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
        label: 'AiGoodbyeをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'AiGoodbyeとは？',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbyeは、モデルをダウンロードした後、Apple端末上のローカルAIでチャット、文字起こし、翻訳、文書の読み取りを行う無料アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、端末で動くモデルを選んで一度だけダウンロードすれば、開発元によると主要機能は接続なしで動作します。',
          },
        ],
        items: [
          'メンテナンス：バージョン4.0.2は2026年12月25日に更新され、ストアには10月下旬以降20を超えるバージョンが載っているため、放置プロジェクトの警告は該当しません。',
          '要件：App Storeによると、iPhoneとiPadはiOS 26またはiPadOS 26、MacはmacOS 26とM1チップ以降です。',
          'モデル：Qwen3とQwen3.5 Vision、Gemma 4、Smol Vision、Apple Intelligence、およびHugging Faceの独自モデル。',
          '開発元：各ページには「Dealer Of Happiness」とあり、個人の独立開発者によるアプリとされています。住所や国は記載がありません。',
          '根拠：2026年12月26日に確認したサイト、プライバシーポリシー、利用規約、ストア掲載情報で、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはAiGoodbyeをインストール、実行、計測していません。以下の速度、回答品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AiGoodbyeをインストールする前に',
        content: '**AiGoodbyeは新しいAppleのOSと大きなモデルのダウンロードが必要で、一部のオプション機能はプライバシーポリシーではなくストアの説明文にしか書かれていません。**',
        items: [
          'サイトが前面に出していない点：[App Storeの掲載情報](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)は、iPhoneとiPadの最低要件をiOS 26.0、MacをmacOS 26.0とM1チップとし、モデルに0.7〜6GBの空き容量が必要で、Mac向け最大モデルでは最大224GBと記載しています。',
          '既知の制約：[公式サイト](https://aigoodbye.ai/)によると、Qwen3.5 Vision 0.8Bのような小型モデルは事実を誤ることが多く、9B ProモデルはiOSが1つのiPhoneアプリに与えるメモリを超えるため、iPadとMac向けです。',
          '注意点：ストアの説明文にはオンライン検索（Wikipedia）、iCloud同期、自分の端末同士の連携がオプションとして載っていますが、[プライバシーポリシー](https://aigoodbye.ai/privacy-policy.html)が接続として挙げているのは、モデルのダウンロード、Appleのシステムサービス、サイトのホスティングだけです。[利用規約](https://aigoodbye.ai/terms.html)は、周囲の説明機能は補助にすぎず、白杖や盲導犬の代わりにはならないとしています。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)、[fullmoon](/ja/power-local-llm/fullmoon-review)。',
          'このページが加えるもの：要件、データの流れ、ストア説明文とポリシーの食い違いを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはAiGoodbyeをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'AiGoodbyeとは？',
        content: [
          '**AiGoodbyeはiPhone、iPad、Mac向けのアプリで、App Storeの説明によると、ローカルAIモデルでチャット、音声会話、会議の文字起こし、翻訳、カメラへの質問、文書への質問を行います。** 公式サイトには、視覚に障害のある人向けの周囲の説明モード、ペルソナ、ナレッジライブラリ、Siri、ショートカット、ウィジェット、共有メニューとの連携が載っています。',
          '公式サイトは開発元をDealer Of Happinessとし、個人の独立開発者によるアプリと説明しています。サイトは[aigoodbye.ai](https://aigoodbye.ai/)で、会社の住所、運営者情報、国の記載がないため、ディレクトリには本社の国旗を表示していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**AiGoodbyeはApp Storeからインストールします。WindowsとAndroid向けのダウンロードはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)、iOSまたはiPadOS 26.0以降',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じ掲載ページ、macOS 26.0以降とApple M1チップ以降',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: '確認したバージョン：4.0.2。App Storeの掲載情報では2026年12月25日に更新されており、確認時点での最新の更新です。アプリ本体は46.4MBで、モデルは別にダウンロードします。掲載情報では価格は無料でアプリ内課金なしです。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源にはモデルの保存容量はありますが、一般的なRAM要件はありません。アプリは端末で動かせると判断したモデルだけを提示します。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '情報源の記載': 'iOSまたはiPadOS 26.0以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 26.0以降、Apple M1チップ以降',
          },
          {
            '項目': 'モデルの保存容量',
            '情報源の記載': 'iPhoneとiPadで0.7〜6GB、Mac向け最大モデルは最大224GB',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '数値は非公開。サイトによるとGemma 4 E2Bは8GBの端末向け',
          },
          {
            '項目': 'Apple Intelligence',
            '情報源の記載': '機能を有効にした対応端末。モデルのダウンロードは不要',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'モデルのダウンロードに必要。その後は開発元によればオフライン',
          },
        ],
        note: '最低RAMは公開されていないため、自分の端末でどのモデルが快適に動くかは試すまで分かりません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のサイトまたはストアの説明文に基づくもので、検証はしていません。**',
        ],
        items: [
          '**チャット。** 指示、メモ、ファイルを持つプロジェクト、編集できるメモリ、分岐するチャット、閉じると削除されるプライベートチャット。',
          '**音声と会議。** ハンズフリーの音声会話と、端末上での会議の文字起こし。要約と、Word、Markdown、テキスト、字幕への書き出し。',
          '**翻訳。** 開発元によれば、13言語間の双方向の音声翻訳をオフラインで行えます。',
          '**画像と文書。** 写真、スクリーンショット、手書きメモへの質問、文書のスキャン、PDF、ナレッジライブラリ。',
          '**モデル。** Apple Intelligence、QwenとGemmaのモデル、Hugging Faceの独自モデル。Macでは397Bパラメータまでの大型のGemmaとQwenモデルが挙げられています。',
          '**システム連携。** Siri、ショートカット、Spotlight、ウィジェット、コントロールセンター、Face IDロック、暗号化バックアップ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、AiGoodbyeは独自のサーバーを持たず、個人データ、分析、識別子を収集せず、チャット、録音、写真、文書を端末内に保持します。** 挙げられている接続は、Hugging Faceからのモデルのダウンロード（Hugging Faceが使えない地域ではModelScope）、Hugging Face上での独自モデルの確認、iOSがAppleから取得することのある音声や言語のリソースだけです。',
          '2026年10月20日に更新されたポリシーは、アプリ内のプライバシーセンターがすべての接続を一覧表示すると述べ、App Storeのラベルは「データは収集されません」です。ストアの説明文にはオンライン検索、エンドツーエンドで暗号化されたiCloud同期、ローカルネットワーク上の端末連携もオプションとして書かれていますが、ポリシーには説明がありません。ポリシーによれば、サイトはCookieも分析もないGitHub Pagesで動いています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iOS 26のiPhoneやiPadを持つ人**で、アカウントなしでローカルAIによるチャット、文字起こし、翻訳を使いたい人。',
          '**Appleシリコン搭載Macのユーザー**で、大きなモデルを試したく、保存容量に余裕がある人。',
          '**周囲の説明機能を使いたい人**で、利用規約のとおり補助としてのみ扱える人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** ベンチマークは公開されておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの主張。** 「データは収集されません」のラベルとオフラインの主張は、ネットワーク通信と照合していません。',
          '**オプション機能。** オンライン検索、iCloud同期、端末連携はストアの説明文にしか載っていません。',
          '**必要なハードウェア。** 最低RAMや端末ごとのモデルの目安は公開されておらず、サポートページにもMac向けのモデルサイズはありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応プラットフォーム': 'iPhone、iPad、Mac',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'MLX経由でApple端末上でオープンモデルを実行',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応プラットフォーム': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': 'Apple端末向けのローカルチャットアプリ。ディレクトリの掲載では有料',
          },
          {
            'アプリ': '[fullmoon](/ja/power-local-llm/fullmoon-review)',
            '対応プラットフォーム': 'iPhone、iPad、Mac',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Apple端末向けのオープンソースのローカルチャットアプリ',
          },
          {
            'アプリ': '[Noema](/ja/power-local-llm/noema-review)',
            '対応プラットフォーム': 'iPhone、Mac',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'iPhoneとMac向けのローカルチャットアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応プラットフォームは各アプリの掲載ページで確認してください。AiGoodbyeとの比較検証はしていません。価格は米ドル表記ではなく、いずれも無料または有料の区分のみです。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AiGoodbyeはオフラインで動きますか？',
            a: '開発元によれば、モデルをダウンロードした後は機内モードでも主要機能が接続なしで動作します。PromptQuorumはこれを検証していません。',
          },
          {
            q: 'AiGoodbyeは無料ですか？',
            a: 'App Storeでは無料でアプリ内課金なしと表示され、公式サイトにもサブスクリプションや広告はないとあります。2026年12月26日に確認。',
          },
          {
            q: 'AiGoodbyeはAndroidやWindowsで動きますか？',
            a: 'いいえ。公式サイトはWindowsには現時点で対応していないとしており、情報源が挙げるのはiPhone、iPad、Macだけです。',
          },
          {
            q: 'AiGoodbyeを作っているのは誰ですか？',
            a: '公式サイトとポリシーはDealer Of Happinessを挙げ、個人の独立開発者と説明しています。住所、運営者情報、国の記載はないため、ディレクトリには本社の国旗を表示していません。',
          },
          {
            q: 'AiGoodbyeの最新バージョンは？',
            a: 'App Storeでは2026年12月25日に更新されたバージョン4.0.2です。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'AiGoodbyeは頻繁に更新される無料アプリで、開発元によれば、データを収集せずローカルAIでチャット、文字起こし、翻訳、文書への質問をApple端末にもたらします。一方で、iOS 26またはmacOS 26が必要で、iPhoneとiPadではモデルが最大6GBを占め、一部のオプション機能はストアの説明文にしか載っておらず、プライバシーや速度の主張はここでは検証していません。まずOSと空き容量を確認し、機密でない内容で小さなモデルから試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[AiGoodbye公式サイト](https://aigoodbye.ai/) — 製品概要、モデル、制約。2026年12月26日に確認。',
          '[App Storeの掲載情報](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — バージョン4.0.2、要件、価格、プライバシーラベル。',
          '[AiGoodbyeのプライバシーポリシー](https://aigoodbye.ai/privacy-policy.html) — 2026年10月20日更新。',
          '[AiGoodbyeの利用規約](https://aigoodbye.ai/terms.html) — 免責事項とモデルのライセンス、2026年12月8日更新。',
          '[AiGoodbyeのサポートページ](https://aigoodbye.ai/support.html) — メモリと保存容量に関する注記。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのローカルチャットアプリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — Apple端末向けの有料ローカルチャットアプリ。',
          '[fullmoonレビュー](/ja/power-local-llm/fullmoon-review) — Apple端末向けのオープンソースのローカルチャットアプリ。',
          '[Noemaレビュー](/ja/power-local-llm/noema-review) — iPhoneとMac向けの端末内チャットアプリ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Análise do AiGoodbye: exige iOS 26, modelos de até 6 GB',
    seoTitle: 'Análise do AiGoodbye: iOS 26 e modelos de até 6 GB',
    intro: 'O AiGoodbye é um app de chat gratuito com IA local para iPhone, iPad e Macs com Apple silicon que, segundo o desenvolvedor, executa os modelos no aparelho e não coleta dados. Esta análise reflete o site, a política de privacidade, os termos e a página da App Store lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O AiGoodbye roda IA local em iPhone, iPad e Mac, grátis e sem anúncios. A App Store exige iOS 26 no mínimo; privacidade e recursos opcionais verificados.',
    twitterDescription: 'O AiGoodbye roda IA local em iPhone, iPad e Mac, grátis e sem anúncios. A App Store exige iOS 26 no mínimo; privacidade e recursos opcionais verificados.',
    audience: 'Pessoas com iPhone, iPad ou Mac que querem saber o que o AiGoodbye exige, quais modelos baixa, o que sai do aparelho e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do AiGoodbye',
    targetKeywords: [
      'análise aigoodbye',
      'app aigoodbye',
      'aigoodbye chat ia offline',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye privacidade',
      'app ia offline iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O AiGoodbye (versão 4.0.2, atualizada em 25 de dezembro de 2026) é um app de chat gratuito com IA local que, segundo o desenvolvedor, exige iOS 26 ou posterior no iPhone e no iPad e baixa modelos de 0,7 a 6 GB.** A afirmação de que não coleta dados vem da política de privacidade e do rótulo da App Store do próprio desenvolvedor, que a PromptQuorum não testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que o AiGoodbye precisa para funcionar?',
        answer: 'Segundo a página da App Store, um iPhone com iOS 26 ou um iPad com iPadOS 26, ou um Mac com chip M1 ou posterior e macOS 26. Os modelos baixados precisam de 0,7 a 6 GB de espaço livre no iPhone e no iPad, e a página cita até 224 GB para o maior modelo do Mac.',
        bullets: [
          'O app é gratuito, sem assinaturas, compras no app nem anúncios, segundo o desenvolvedor.',
          'Os modelos rodam no aparelho com o framework MLX da Apple, ou usam o Apple Intelligence em aparelhos compatíveis.',
          'Os modelos são baixados do Hugging Face, ou do ModelScope onde o Hugging Face está bloqueado.',
          'Windows e Android não são compatíveis.',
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
        label: 'Antes de instalar o AiGoodbye',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o AiGoodbye?',
        anchor: 'what-is-aigoodbye',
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
            text: 'O AiGoodbye é um app gratuito que conversa, transcreve, traduz e lê documentos com IA local em um aparelho Apple, depois que um modelo é baixado.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, escolhe um modelo que seu aparelho consiga rodar, espera o download único e depois as funções principais funcionam sem conexão, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a versão 4.0.2 foi atualizada em 25 de dezembro de 2026 e a loja lista mais de vinte versões desde o fim de outubro; nenhum aviso de projeto abandonado se aplica.',
          'Requisitos: iOS 26 ou iPadOS 26 no iPhone e no iPad, macOS 26 e chip M1 ou posterior no Mac, segundo a App Store.',
          'Modelos: Qwen3 e Qwen3.5 Vision, Gemma 4, Smol Vision e Apple Intelligence, além de modelos próprios do Hugging Face.',
          'Desenvolvedor: as páginas citam “Dealer Of Happiness” e falam de um desenvolvedor independente; não há endereço nem país.',
          'Base: site, política de privacidade, termos e página da loja lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o AiGoodbye. As afirmações sobre velocidade, qualidade das respostas e privacidade abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o AiGoodbye',
        content: '**O AiGoodbye exige um sistema Apple recente e um download grande de modelo, e alguns recursos opcionais aparecem só no texto da loja, não na política de privacidade.**',
        items: [
          'O que o site não destaca: a [página da App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) define iOS 26.0 como mínimo no iPhone e no iPad e macOS 26.0 com chip M1 no Mac, e indica 0,7 a 6 GB de espaço livre para os modelos, até 224 GB para o maior modelo do Mac.',
          'Limite conhecido: segundo o [site](https://aigoodbye.ai/), modelos pequenos como o Qwen3.5 Vision 0.8B costumam errar fatos, e o modelo 9B Pro precisa de mais memória do que o iOS dá a um app de iPhone, por isso é pensado para iPad e Mac.',
          'Cuidado: o texto da loja cita pesquisa online opcional (Wikipédia), sincronização com o iCloud e um vínculo entre seus próprios aparelhos, mas a [política de privacidade](https://aigoodbye.ai/privacy-policy.html) só nomeia como conexões os downloads de modelos, os serviços de sistema da Apple e a hospedagem do site. Segundo os [termos](https://aigoodbye.ai/terms.html), o recurso de descrever o ambiente é só um auxílio e não substitui bengala nem cão-guia.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [Private LLM](/pt/power-local-llm/private-llm-review) ou [fullmoon](/pt/power-local-llm/fullmoon-review).',
          'O que esta página acrescenta: requisitos, fluxo de dados e as diferenças entre o texto da loja e a política em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o AiGoodbye.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'O que é o AiGoodbye?',
        content: [
          '**O AiGoodbye é um app para iPhone, iPad e Mac que, segundo o texto da App Store, executa modelos de IA local para chat, conversa por voz, transcrição de reuniões, tradução, perguntas pela câmera e perguntas sobre documentos.** O site cita um modo Descrever o ambiente para pessoas cegas ou com baixa visão, personas, uma biblioteca de conhecimento e vínculos com a Siri, Atalhos, widgets e o menu de compartilhamento.',
          'O site cita como desenvolvedor a Dealer Of Happiness e descreve o app como obra de um desenvolvedor independente. O site é [aigoodbye.ai](https://aigoodbye.ai/); não há endereço de empresa, aviso legal nem país, então o diretório não mostra bandeira de sede.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O AiGoodbye é instalado pela App Store; não há download para Windows nem Android.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS ou iPadOS 26.0 ou posterior',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'A mesma página, macOS 26.0 ou posterior e chip Apple M1 ou posterior',
          },
          {
            'Opção': 'Site',
            'Como obter': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'Versão analisada: 4.0.2, atualizada em 25 de dezembro de 2026 segundo a página da App Store, a atualização mais recente do projeto no momento da verificação. O app em si tem 46,4 MB; os modelos são baixados à parte. A página mostra o preço como gratuito sem compras no app; a PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes dão números de armazenamento para os modelos, mas nenhuma exigência geral de RAM; o app só oferece os modelos que considera executáveis no seu aparelho.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS ou iPadOS 26.0 ou posterior',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 26.0 ou posterior, chip Apple M1 ou posterior',
          },
          {
            Item: 'Armazenamento dos modelos',
            'O que as fontes dizem': '0,7 a 6 GB no iPhone e no iPad; até 224 GB para o maior modelo do Mac',
          },
          {
            Item: 'Memória',
            'O que as fontes dizem': 'Sem número publicado; segundo o site, o Gemma 4 E2B serve a aparelhos de 8 GB',
          },
          {
            Item: 'Apple Intelligence',
            'O que as fontes dizem': 'Aparelho compatível com o recurso ativado; sem download de modelo',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Necessária para baixar modelos; offline depois, segundo o desenvolvedor',
          },
        ],
        note: 'Não há mínimo de RAM publicado, então qual modelo roda bem no seu aparelho só se descobre testando.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou do texto da loja do desenvolvedor; nenhum foi testado.**',
        ],
        items: [
          '**Chat.** Projetos com instruções, notas e arquivos próprios, memória editável, conversas ramificadas e conversas privadas apagadas ao sair.',
          '**Voz e reuniões.** Conversas por voz com as mãos livres e transcrição de reuniões no aparelho com resumos e exportação para Word, Markdown, texto ou legendas.',
          '**Tradução.** Tradução falada nos dois sentidos entre 13 idiomas, offline, segundo o desenvolvedor.',
          '**Visão e documentos.** Perguntas sobre fotos, capturas de tela e anotações manuscritas, digitalização de documentos, PDFs e uma biblioteca de conhecimento.',
          '**Modelos.** Apple Intelligence, modelos Qwen e Gemma e modelos próprios do Hugging Face; no Mac, modelos Gemma e Qwen maiores, de até 397B parâmetros, estão listados.',
          '**Integração com o sistema.** Siri, Atalhos, Spotlight, widgets, Central de Controle, bloqueio com Face ID e backups criptografados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o AiGoodbye não tem servidores próprios, não coleta dados pessoais, análises nem identificadores, e mantém conversas, gravações, fotos e documentos no aparelho.** As únicas conexões citadas são os downloads de modelos do Hugging Face (ModelScope onde o Hugging Face está bloqueado), uma verificação de modelos personalizados no Hugging Face e recursos de fala ou idioma que o iOS pode buscar na Apple.',
          'A política, atualizada em 20 de outubro de 2026, diz que uma Central de Privacidade no app lista cada conexão, e o rótulo da App Store indica “Dados não coletados”. O texto da loja também cita pesquisa online opcional, sincronização do iCloud com criptografia de ponta a ponta e um vínculo de aparelhos na sua rede local, que a política não descreve. O site roda no GitHub Pages sem cookies nem análise, segundo a política.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone e iPad com iOS 26** que querem chat, transcrição e tradução com IA local sem conta.',
          '**Usuários de Mac com Apple silicon** que querem testar modelos maiores e têm armazenamento para eles.',
          '**Pessoas que precisam do auxílio Descrever o ambiente** e o tratam só como apoio, como dizem os termos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** Nenhum benchmark é publicado e a PromptQuorum não executou tarefas.',
          '**Afirmações de privacidade.** O rótulo “Dados não coletados” e as afirmações offline não foram conferidos com o tráfego de rede.',
          '**Recursos opcionais.** Pesquisa online, sincronização do iCloud e vínculo entre aparelhos aparecem só no texto da loja.',
          '**Necessidades de hardware.** Não há RAM mínima nem recomendação de modelo por aparelho, e a página de suporte não dá tamanhos de modelo para o Mac.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Principal diferença': 'Executa modelos abertos em aparelhos Apple via MLX',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'App de chat local para aparelhos Apple; pago segundo sua ficha no diretório',
          },
          {
            App: '[fullmoon](/pt/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de chat local de código aberto para aparelhos Apple',
          },
          {
            App: '[Noema](/pt/power-local-llm/noema-review)',
            Plataformas: 'iPhone, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Principal diferença': 'App de chat local para iPhone e Mac',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado diante do AiGoodbye.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O AiGoodbye funciona offline?',
            a: 'Segundo o desenvolvedor, depois que um modelo é baixado, as funções principais funcionam sem conexão, inclusive no modo avião. A PromptQuorum não testou isso.',
          },
          {
            q: 'O AiGoodbye é gratuito?',
            a: 'A App Store o lista como gratuito sem compras no app, e o site diz que não há assinaturas nem anúncios. Verificado em 26 de dezembro de 2026.',
          },
          {
            q: 'O AiGoodbye roda no Android ou no Windows?',
            a: 'Não. O site diz que o Windows não é compatível por ora, e as fontes citam apenas iPhone, iPad e Mac.',
          },
          {
            q: 'Quem faz o AiGoodbye?',
            a: 'O site e a política citam a Dealer Of Happiness e falam de um desenvolvedor independente; não há endereço, aviso legal nem país, então o diretório não mostra bandeira de sede.',
          },
          {
            q: 'Qual é a versão mais recente do AiGoodbye?',
            a: 'A App Store lista a versão 4.0.2, atualizada em 25 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O AiGoodbye é um app gratuito e atualizado com frequência que, segundo o desenvolvedor, leva chat, transcrição, tradução e perguntas sobre documentos aos aparelhos Apple com IA local e sem coleta de dados. Em contrapartida, exige iOS 26 ou macOS 26, os modelos ocupam até 6 GB no iPhone e no iPad, alguns recursos opcionais aparecem só no texto da loja e nenhuma afirmação de privacidade ou velocidade foi testada aqui. Verifique primeiro seu sistema e seu armazenamento e depois teste um modelo pequeno com conteúdo não sensível.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do AiGoodbye](https://aigoodbye.ai/) — resumo do produto, modelos e limites, consultado em 26 de dezembro de 2026.',
          '[Página da App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — versão 4.0.2, requisitos, preço e rótulo de privacidade.',
          '[Política de privacidade do AiGoodbye](https://aigoodbye.ai/privacy-policy.html) — atualizada em 20 de outubro de 2026.',
          '[Termos do AiGoodbye](https://aigoodbye.ai/terms.html) — isenções e licenças dos modelos, atualizados em 8 de dezembro de 2026.',
          '[Página de suporte do AiGoodbye](https://aigoodbye.ai/support.html) — notas sobre memória e armazenamento.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat local para iPhone, iPad e Mac.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app de chat local pago para aparelhos Apple.',
          '[Análise do fullmoon](/pt/power-local-llm/fullmoon-review) — um app de chat local de código aberto para aparelhos Apple.',
          '[Análise do Noema](/pt/power-local-llm/noema-review) — um app de chat no aparelho para iPhone e Mac.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'مراجعة AiGoodbye: يتطلب iOS 26 ونماذج حتى 6 جيجابايت',
    seoTitle: 'مراجعة AiGoodbye: يتطلب iOS 26 ونماذج حتى 6 جيجابايت',
    intro: 'AiGoodbye تطبيق دردشة مجاني بالذكاء الاصطناعي المحلي لأجهزة iPhone وiPad وأجهزة Mac بمعالجات Apple، وبحسب مطوّره يشغّل النماذج على الجهاز ولا يجمع أي بيانات. تعكس هذه المراجعة موقعه وسياسة الخصوصية وشروط الاستخدام وصفحة App Store التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يشغّل AiGoodbye الذكاء الاصطناعي المحلي على iPhone وiPad وMac مجانًا وبلا إعلانات. يذكر App Store الحد الأدنى iOS 26؛ راجعنا الخصوصية والميزات.',
    twitterDescription: 'يشغّل AiGoodbye الذكاء الاصطناعي المحلي على iPhone وiPad وMac مجانًا وبلا إعلانات. يذكر App Store الحد الأدنى iOS 26؛ راجعنا الخصوصية والميزات.',
    audience: 'من يملك iPhone أو iPad أو Mac ويريد معرفة ما يحتاجه AiGoodbye، وأي النماذج ينزّلها، وما الذي يغادر الجهاز، وأي الادعاءات تركتها المصادر بلا تأكيد.',
    readTime: 'قراءة في 6 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة AiGoodbye',
    targetKeywords: [
      'مراجعة aigoodbye',
      'تطبيق aigoodbye',
      'aigoodbye دردشة ذكاء اصطناعي دون اتصال',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye الخصوصية',
      'تطبيق ذكاء اصطناعي دون اتصال iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye (الإصدار 4.0.2، حُدّث في 25 ديسمبر 2026) تطبيق دردشة مجاني بالذكاء الاصطناعي المحلي، وبحسب مطوّره يتطلب iOS 26 أو أحدث على iPhone وiPad وينزّل نماذج بحجم 0.7 إلى 6 جيجابايت.** ادعاء عدم جمع البيانات مصدره سياسة الخصوصية وملصق App Store لدى المطوّر نفسه، ولم تختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يحتاج AiGoodbye ليعمل؟',
        answer: 'بحسب صفحة App Store: iPhone بنظام iOS 26 أو iPad بنظام iPadOS 26 أو جهاز Mac بمعالج M1 أو أحدث ونظام macOS 26. تحتاج النماذج المنزَّلة إلى 0.7 إلى 6 جيجابايت من المساحة الحرة على iPhone وiPad، وتذكر الصفحة ما يصل إلى 224 جيجابايت لأكبر نموذج على Mac.',
        bullets: [
          'التطبيق مجاني بحسب المطوّر، بلا اشتراكات أو مشتريات داخل التطبيق أو إعلانات.',
          'تعمل النماذج على الجهاز عبر إطار MLX من Apple، أو تستخدم Apple Intelligence على الأجهزة المدعومة.',
          'تُنزَّل النماذج من Hugging Face، أو من ModelScope حيث يكون Hugging Face محجوبًا.',
          'نظاما Windows وAndroid غير مدعومين.',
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
        label: 'قبل تثبيت AiGoodbye',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو AiGoodbye؟',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye تطبيق مجاني يدردش وينسخ الكلام ويترجم ويقرأ المستندات بالذكاء الاصطناعي المحلي على جهاز Apple بعد تنزيل نموذج.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتختار نموذجًا يستطيع جهازك تشغيله وتنتظر التنزيل لمرة واحدة، وبعد ذلك تعمل الميزات الرئيسية دون اتصال بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 4.0.2 في 25 ديسمبر 2026 ويسرد المتجر أكثر من عشرين إصدارًا منذ أواخر أكتوبر، فلا ينطبق تحذير المشروع المهجور.',
          'المتطلبات: بحسب App Store، iOS 26 أو iPadOS 26 على iPhone وiPad، وmacOS 26 مع معالج M1 أو أحدث على Mac.',
          'النماذج: Qwen3 وQwen3.5 Vision وGemma 4 وSmol Vision وApple Intelligence، إضافة إلى نماذجك الخاصة من Hugging Face.',
          'المطوّر: تذكر الصفحات «Dealer Of Happiness» وتقول إن مطوّرًا مستقلًا واحدًا يصنع التطبيق؛ ولا يُذكر عنوان أو بلد.',
          'الأساس: الموقع وسياسة الخصوصية والشروط وصفحة المتجر التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق AiGoodbye ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة وجودة الإجابات والخصوصية هو ادعاءات المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت AiGoodbye',
        content: '**يحتاج AiGoodbye إلى نظام Apple حديث وتنزيل نموذج كبير، وبعض الميزات الاختيارية مذكورة في نص المتجر فقط لا في سياسة الخصوصية.**',
        items: [
          'ما لا يبرزه الموقع: تحدد [صفحة App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) الحد الأدنى iOS 26.0 لـ iPhone وiPad وmacOS 26.0 مع معالج M1 لـ Mac، وتذكر أن النماذج تحتاج 0.7 إلى 6 جيجابايت من المساحة الحرة، وما يصل إلى 224 جيجابايت لأكبر نموذج على Mac.',
          'حد معروف: بحسب [الموقع](https://aigoodbye.ai/) كثيرًا ما تخطئ النماذج الصغيرة مثل Qwen3.5 Vision 0.8B في الوقائع، ويحتاج نموذج 9B Pro إلى ذاكرة أكبر مما يمنحه iOS لتطبيق iPhone واحد، لذا فهو مخصص لـ iPad وMac.',
          'تنبيه: يذكر نص المتجر بحثًا اختياريًا على الإنترنت (ويكيبيديا) ومزامنة iCloud وربطًا بين أجهزتك، لكن [سياسة الخصوصية](https://aigoodbye.ai/privacy-policy.html) لا تذكر كاتصالات إلا تنزيل النماذج وخدمات نظام Apple واستضافة الموقع. وتقول [الشروط](https://aigoodbye.ai/terms.html) إن ميزة وصف المحيط وسيلة مساعدة فقط ولا تغني عن العصا البيضاء أو كلب الإرشاد.',
          'بدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review) أو [fullmoon](/ar/power-local-llm/fullmoon-review).',
          'ما تضيفه هذه الصفحة: المتطلبات وتدفق البيانات والفجوات بين نص المتجر والسياسة في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق AiGoodbye ولم تختبره.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'ما هو AiGoodbye؟',
        content: [
          '**AiGoodbye تطبيق لأجهزة iPhone وiPad وMac، وبحسب نص App Store يشغّل نماذج ذكاء اصطناعي محلي للدردشة والمحادثة الصوتية ونسخ الاجتماعات والترجمة والأسئلة عبر الكاميرا والأسئلة عن المستندات.** يذكر الموقع وضع وصف المحيط للمكفوفين وضعاف البصر، وشخصيات جاهزة، ومكتبة معرفة، وربطًا مع Siri والاختصارات والودجات وقائمة المشاركة.',
          'يذكر الموقع المطوّر باسم Dealer Of Happiness ويصف التطبيق بأنه من صنع مطوّر مستقل واحد. الموقع هو [aigoodbye.ai](https://aigoodbye.ai/)؛ ولا يُذكر عنوان شركة أو بيانات قانونية أو بلد، لذا لا يعرض الدليل علم مقرّ.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت AiGoodbye من App Store؛ ولا يوجد تنزيل لنظامي Windows وAndroid.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)، نظام iOS أو iPadOS 26.0 أو أحدث',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': 'الصفحة نفسها، macOS 26.0 أو أحدث ومعالج Apple M1 أو أحدث',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            'الخيار': 'الدعم',
            'كيف تحصل عليه': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: 'الإصدار الذي روجع: 4.0.2، وقد حُدّث في 25 ديسمبر 2026 بحسب صفحة App Store، وهو أحدث تحديث للمشروع عند الفحص. حجم التطبيق نفسه 46.4 ميجابايت وتُنزَّل النماذج منفصلة. تعرض الصفحة السعر مجانيًا بلا مشتريات داخل التطبيق؛ ولم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تعطي المصادر أرقام تخزين للنماذج لكنها لا تذكر متطلب ذاكرة عامًا؛ ولا يعرض التطبيق إلا النماذج التي يرى أن جهازك قادر على تشغيلها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 26.0 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 26.0 أو أحدث، ومعالج Apple M1 أو أحدث',
          },
          {
            'البند': 'تخزين النماذج',
            'ما تقوله المصادر': '0.7 إلى 6 جيجابايت على iPhone وiPad؛ وما يصل إلى 224 جيجابايت لأكبر نموذج على Mac',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'لا رقم منشورًا؛ وبحسب الموقع يناسب Gemma 4 E2B الأجهزة ذات 8 جيجابايت',
          },
          {
            'البند': 'Apple Intelligence',
            'ما تقوله المصادر': 'جهاز مدعوم مع تفعيل الميزة؛ دون تنزيل نموذج',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'لازم لتنزيل النماذج؛ ودون اتصال بعد ذلك بحسب المطوّر',
          },
        ],
        note: 'لا يوجد حد أدنى منشور للذاكرة، لذا لا يُعرف أي نموذج يعمل جيدًا على جهازك إلا بالتجربة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر أو نص المتجر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**الدردشة.** مشاريع لها تعليماتها وملاحظاتها وملفاتها، وذاكرة قابلة للتعديل، ومحادثات متفرعة، ومحادثات خاصة تُحذف عند مغادرتها.',
          '**الصوت والاجتماعات.** محادثات صوتية دون استخدام اليدين، ونسخ الاجتماعات على الجهاز مع ملخصات وتصدير إلى Word وMarkdown ونص وترجمات.',
          '**الترجمة.** ترجمة منطوقة باتجاهين بين 13 لغة دون اتصال بحسب المطوّر.',
          '**الرؤية والمستندات.** أسئلة عن الصور ولقطات الشاشة والملاحظات المكتوبة بخط اليد، ومسح المستندات وملفات PDF ومكتبة معرفة.',
          '**النماذج.** Apple Intelligence ونماذج Qwen وGemma ونماذجك من Hugging Face؛ وعلى Mac تُذكر نماذج Gemma وQwen أكبر تصل إلى 397B معامل.',
          '**الربط بالنظام.** Siri والاختصارات وSpotlight والودجات ومركز التحكم وقفل Face ID ونسخ احتياطية مشفرة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية لا يملك AiGoodbye خوادم خاصة به ولا يجمع بيانات شخصية أو تحليلات أو معرّفات، ويحتفظ بالمحادثات والتسجيلات والصور والمستندات على الجهاز.** الاتصالات الوحيدة التي تذكرها هي تنزيل النماذج من Hugging Face (أو ModelScope حيث يُحجب Hugging Face)، وفحص النماذج المخصصة على Hugging Face، وموارد الكلام أو اللغة التي قد ينزّلها iOS من Apple.',
          'تقول السياسة، المحدّثة في 20 أكتوبر 2026، إن مركز خصوصية داخل التطبيق يسرد كل اتصال، وملصق App Store يقول «لم تُجمع بيانات». ويذكر نص المتجر أيضًا بحثًا اختياريًا على الإنترنت ومزامنة iCloud بتشفير من طرف إلى طرف وربط أجهزة على شبكتك المحلية، ولا تصفها السياسة. ويعمل الموقع بحسب السياسة على GitHub Pages دون ملفات تعريف ارتباط أو تحليلات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone وiPad بنظام iOS 26** ممن يريدون دردشة ونسخًا وترجمة بالذكاء الاصطناعي المحلي دون حساب.',
          '**مستخدمو Mac بمعالجات Apple** ممن يريدون تجربة نماذج أكبر ولديهم مساحة تخزين كافية.',
          '**من يحتاجون مساعدة وصف المحيط** ويعدّونها وسيلة مساعدة فقط كما تقول الشروط.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا يوجد اختبار أداء منشور ولم تنفذ PromptQuorum أي مهام.',
          '**ادعاءات الخصوصية.** لم يُقارَن ملصق «لم تُجمع بيانات» والادعاءات عن العمل دون اتصال بحركة الشبكة.',
          '**الميزات الاختيارية.** البحث على الإنترنت ومزامنة iCloud وربط الأجهزة موجودة في نص المتجر فقط.',
          '**متطلبات العتاد.** لا حد أدنى منشورًا للذاكرة ولا نصيحة بنموذج لكل جهاز، ولا تذكر صفحة الدعم أحجام النماذج على Mac.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة على أجهزة Apple عبر MLX',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة محلي لأجهزة Apple؛ مدفوع بحسب مدخله في الدليل',
          },
          {
            'التطبيق': '[fullmoon](/ar/power-local-llm/fullmoon-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق دردشة محلي مفتوح المصدر لأجهزة Apple',
          },
          {
            'التطبيق': '[Noema](/ar/power-local-llm/noema-review)',
            'المنصات': 'iPhone وMac',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة محلي لـ iPhone وMac',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقارنةً بـ AiGoodbye.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل AiGoodbye دون اتصال؟',
            a: 'بحسب المطوّر تعمل الميزات الرئيسية دون اتصال بعد تنزيل نموذج، حتى في وضع الطيران. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل AiGoodbye مجاني؟',
            a: 'يعرضه App Store مجانيًا بلا مشتريات داخل التطبيق، ويقول الموقع إنه بلا اشتراكات أو إعلانات. روجع في 26 ديسمبر 2026.',
          },
          {
            q: 'هل يعمل AiGoodbye على Android أو Windows؟',
            a: 'لا. يقول الموقع إن Windows غير مدعوم حاليًا، ولا تذكر المصادر سوى iPhone وiPad وMac.',
          },
          {
            q: 'من يصنع AiGoodbye؟',
            a: 'يذكر الموقع والسياسة Dealer Of Happiness ويصفان مطوّرًا مستقلًا واحدًا؛ ولا يُذكر عنوان أو بيانات قانونية أو بلد، لذا لا يعرض الدليل علم مقرّ.',
          },
          {
            q: 'ما أحدث إصدار من AiGoodbye؟',
            a: 'يعرض App Store الإصدار 4.0.2 المحدَّث في 25 ديسمبر 2026. روجع في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'AiGoodbye تطبيق مجاني كثير التحديث، وبحسب مطوّره يجلب الدردشة والنسخ والترجمة والأسئلة عن المستندات إلى أجهزة Apple بالذكاء الاصطناعي المحلي ودون جمع بيانات. في المقابل يتطلب iOS 26 أو macOS 26، وتشغل النماذج حتى 6 جيجابايت على iPhone وiPad، وبعض الميزات الاختيارية مذكورة في نص المتجر فقط، ولم تُختبر هنا أي من ادعاءات الخصوصية أو السرعة. افحص نظامك ومساحة التخزين أولًا، ثم جرّب نموذجًا صغيرًا بمحتوى غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع AiGoodbye](https://aigoodbye.ai/) — ملخص المنتج والنماذج والحدود، روجع في 26 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — الإصدار 4.0.2 والمتطلبات والسعر وملصق الخصوصية.',
          '[سياسة خصوصية AiGoodbye](https://aigoodbye.ai/privacy-policy.html) — محدّثة في 20 أكتوبر 2026.',
          '[شروط AiGoodbye](https://aigoodbye.ai/terms.html) — إخلاءات المسؤولية وتراخيص النماذج، محدّثة في 8 ديسمبر 2026.',
          '[صفحة دعم AiGoodbye](https://aigoodbye.ai/support.html) — ملاحظات عن الذاكرة والتخزين.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة محلي لأجهزة iPhone وiPad وMac.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق دردشة محلي مدفوع لأجهزة Apple.',
          '[مراجعة fullmoon](/ar/power-local-llm/fullmoon-review) — تطبيق دردشة محلي مفتوح المصدر لأجهزة Apple.',
          '[مراجعة Noema](/ar/power-local-llm/noema-review) — تطبيق دردشة على الجهاز لأجهزة iPhone وMac.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AiGoodbye评测：需要iOS 26，模型最大6GB',
    seoTitle: 'AiGoodbye评测：需要iOS 26，模型最大6GB',
    intro: 'AiGoodbye是一款面向iPhone、iPad和Apple芯片Mac的免费本地AI聊天应用，据开发者称，模型在设备上运行且不收集数据。本评测基于2026年12月26日查阅的官网、隐私政策、使用条款和App Store页面；PromptQuorum没有安装或运行该应用。',
    metaDescription: 'AiGoodbye在iPhone、iPad和Mac上运行本地AI，免费无广告。App Store标明最低需要iOS 26；已核对隐私政策和可选功能。',
    twitterDescription: 'AiGoodbye在iPhone、iPad和Mac上运行本地AI，免费无广告。App Store标明最低需要iOS 26；已核对隐私政策和可选功能。',
    audience: '拥有iPhone、iPad或Mac，想了解AiGoodbye需要什么、下载哪些模型、哪些内容会离开设备，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AiGoodbye 评测',
    targetKeywords: [
      'aigoodbye 评测',
      'aigoodbye 应用',
      'aigoodbye 离线 ai 聊天',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye 隐私',
      '离线 ai iphone 应用',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye（版本4.0.2，2026年12月25日更新）是一款免费的本地AI聊天应用，据开发者称，iPhone和iPad需要iOS 26或更高版本，并会下载0.7至6GB的模型。** “不收集数据”的说法来自开发者自己的隐私政策和App Store标签，PromptQuorum没有测试。',
    quickAnswerTop: {
      zh: {
        question: '运行AiGoodbye需要什么？',
        answer: '根据App Store页面，需要运行iOS 26的iPhone、运行iPadOS 26的iPad，或搭载M1或更新芯片且运行macOS 26的Mac。下载的模型在iPhone和iPad上需要0.7至6GB可用空间，页面称Mac上最大的模型最多需要224GB。',
        bullets: [
          '据开发者称，应用免费，没有订阅、内购或广告。',
          '模型通过Apple的MLX框架在设备上运行，在支持的设备上也可使用Apple Intelligence。',
          '模型从Hugging Face下载，在无法访问Hugging Face的地区则从ModelScope下载。',
          '不支持Windows和Android。',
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
        label: '安装AiGoodbye之前',
        anchor: 'before-you-install',
      },
      {
        label: 'AiGoodbye是什么？',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye是一款免费应用，下载模型后可在Apple设备上用本地AI聊天、转写、翻译和阅读文档。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用，选择设备能运行的模型，等待一次性下载，之后据开发者称主要功能无需联网即可使用。',
          },
        ],
        items: [
          '维护：4.0.2版于2026年12月25日更新，商店列出自10月下旬以来超过二十个版本，因此不适用停止维护警告。',
          '要求：据App Store，iPhone和iPad需要iOS 26或iPadOS 26，Mac需要macOS 26和M1或更新芯片。',
          '模型：Qwen3和Qwen3.5 Vision、Gemma 4、Smol Vision和Apple Intelligence，以及来自Hugging Face的自选模型。',
          '开发者：页面署名“Dealer Of Happiness”，称由一位独立开发者制作；未给出地址或国家。',
          '依据：2026年12月26日查阅的官网、隐私政策、条款和商店页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum没有安装、运行或测量AiGoodbye。下文关于速度、回答质量和隐私的说法均为开发者自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装AiGoodbye之前',
        content: '**AiGoodbye需要较新的Apple系统和较大的模型下载，部分可选功能只出现在商店文字中，隐私政策里没有写。**',
        items: [
          '官网没有突出的信息：[App Store页面](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)将iPhone和iPad的最低要求定为iOS 26.0，Mac为macOS 26.0和M1芯片，并说明模型需要0.7至6GB可用空间，Mac最大模型最多224GB。',
          '已知限制：据[官网](https://aigoodbye.ai/)，Qwen3.5 Vision 0.8B这类小模型常常答错事实，9B Pro模型所需内存超过iOS分给单个iPhone应用的内存，因此面向iPad和Mac。',
          '注意：商店文字提到可选的在线查询（维基百科）、iCloud同步以及自己设备之间的连接，但[隐私政策](https://aigoodbye.ai/privacy-policy.html)列出的连接只有模型下载、Apple系统服务和网站托管。[条款](https://aigoodbye.ai/terms.html)称描述周围环境功能只是辅助，不能代替盲杖或导盲犬。',
          '替代选择：[Locally AI](/zh/power-local-llm/locally-ai-review)、[Private LLM](/zh/power-local-llm/private-llm-review)或[fullmoon](/zh/power-local-llm/fullmoon-review)。',
          '本页补充的内容：把要求、数据流向以及商店文字与政策之间的差异集中在一处。',
        ],
        note: '阅读于2026年12月26日；PromptQuorum没有安装或测试AiGoodbye。',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'AiGoodbye是什么？',
        content: [
          '**AiGoodbye是一款面向iPhone、iPad和Mac的应用，据App Store文字，它运行本地AI模型，用于聊天、语音对话、会议转写、翻译、相机提问和文档提问。** 官网提到面向盲人和低视力用户的“描述周围环境”模式、人设、知识库，以及与Siri、快捷指令、小组件和分享菜单的联动。',
          '官网署名开发者为Dealer Of Happiness，并称该应用由一位独立开发者制作。网站为[aigoodbye.ai](https://aigoodbye.ai/)；未给出公司地址、法律声明或国家，因此目录不显示总部旗帜。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**AiGoodbye通过App Store安装；没有Windows或Android版下载。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone和iPad',
            '获取方式': '[App Store页面](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)，iOS或iPadOS 26.0或更高',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面，macOS 26.0或更高，Apple M1或更新芯片',
          },
          {
            '选项': '官网',
            '获取方式': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            '选项': '支持',
            '获取方式': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: '评测版本：4.0.2，据App Store页面于2026年12月25日更新，是核对时的最新上游更新。应用本身46.4MB，模型另行下载。页面显示价格为免费、无内购；PromptQuorum没有下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源给出了模型的存储空间，但没有通用的内存要求；应用只提供它认为你的设备能运行的模型。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'iPhone和iPad',
            '来源的说法': 'iOS或iPadOS 26.0或更高',
          },
          {
            '项目': 'Mac',
            '来源的说法': 'macOS 26.0或更高，Apple M1或更新芯片',
          },
          {
            '项目': '模型存储',
            '来源的说法': 'iPhone和iPad为0.7至6GB；Mac最大模型最多224GB',
          },
          {
            '项目': '内存',
            '来源的说法': '未公布数字；据官网，Gemma 4 E2B适合8GB设备',
          },
          {
            '项目': 'Apple Intelligence',
            '来源的说法': '开启该功能的受支持设备；无需下载模型',
          },
          {
            '项目': '联网',
            '来源的说法': '下载模型时需要；之后据开发者称可离线使用',
          },
        ],
        note: '未公布最低内存，因此哪个模型在你的设备上运行流畅，只能试过才知道。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自开发者的官网或商店文字；均未经测试。**',
        ],
        items: [
          '**聊天。** 带有各自指令、笔记和文件的项目、可编辑的记忆、分支对话，以及离开后即删除的私密对话。',
          '**语音与会议。** 免提语音对话，以及在设备上转写会议，附带摘要，并可导出为Word、Markdown、文本或字幕。',
          '**翻译。** 据开发者称，可离线在13种语言之间进行双向语音翻译。',
          '**视觉与文档。** 对照片、截图和手写笔记提问，扫描文档、PDF，以及知识库。',
          '**模型。** Apple Intelligence、Qwen和Gemma模型以及来自Hugging Face的自选模型；Mac上列出了最大至397B参数的更大Gemma和Qwen模型。',
          '**系统联动。** Siri、快捷指令、聚焦搜索、小组件、控制中心、Face ID锁定和加密备份。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据其隐私政策，AiGoodbye没有自己的服务器，不收集个人数据、分析数据或标识符，聊天、录音、照片和文档都保存在设备上。** 政策列出的连接只有从Hugging Face下载模型（无法访问Hugging Face时用ModelScope）、在Hugging Face上核对自选模型，以及iOS可能从Apple获取的语音或语言资源。',
          '政策于2026年10月20日更新，称应用内的隐私中心会列出每一次连接，App Store标签为“未收集数据”。商店文字还提到可选的在线查询、端到端加密的iCloud同步和本地网络上的设备连接，政策中没有说明。据政策，网站运行在GitHub Pages上，没有Cookie或分析。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用iOS 26的iPhone和iPad用户**，想无需账号、用本地AI聊天、转写和翻译。',
          '**Apple芯片Mac用户**，想试用更大的模型且存储空间充足。',
          '**需要“描述周围环境”辅助的人**，并像条款所说，只把它当作辅助。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 未公布基准测试，PromptQuorum也没有运行任务。',
          '**隐私说法。** “未收集数据”标签和离线说法没有与网络流量对照。',
          '**可选功能。** 在线查询、iCloud同步和设备连接只出现在商店文字中。',
          '**硬件需求。** 未公布最低内存或各设备的模型建议，支持页面也没有Mac模型大小。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '免费／闭源',
            '主要区别': '通过MLX在Apple设备上运行开源模型',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '付费／闭源',
            '主要区别': '面向Apple设备的本地聊天应用；据目录条目为付费',
          },
          {
            '应用': '[fullmoon](/zh/power-local-llm/fullmoon-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '免费／MIT',
            '主要区别': '面向Apple设备的开源本地聊天应用',
          },
          {
            '应用': '[Noema](/zh/power-local-llm/noema-review)',
            '平台': 'iPhone、Mac',
            '价格／许可证': '免费／闭源',
            '主要区别': '面向iPhone和Mac的本地聊天应用',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面确认价格、许可证和平台。均未与AiGoodbye对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'AiGoodbye可以离线使用吗？',
            a: '据开发者称，下载模型后，主要功能无需联网即可使用，飞行模式下也一样。PromptQuorum没有测试。',
          },
          {
            q: 'AiGoodbye免费吗？',
            a: 'App Store显示免费、无内购，官网称没有订阅或广告。核对于2026年12月26日。',
          },
          {
            q: 'AiGoodbye能在Android或Windows上运行吗？',
            a: '不能。官网称目前不支持Windows，来源只列出iPhone、iPad和Mac。',
          },
          {
            q: 'AiGoodbye是谁做的？',
            a: '官网和政策署名Dealer Of Happiness，并称由一位独立开发者制作；未给出地址、法律声明或国家，因此目录不显示总部旗帜。',
          },
          {
            q: 'AiGoodbye的最新版本是多少？',
            a: 'App Store列出的是2026年12月25日更新的4.0.2版。核对于2026年12月26日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'AiGoodbye是一款更新频繁的免费应用，据开发者称，它用本地AI把聊天、转写、翻译和文档提问带到Apple设备上，并且不收集数据。另一方面，它需要iOS 26或macOS 26，模型在iPhone和iPad上最多占6GB，部分可选功能只出现在商店文字中，隐私和速度的说法在这里都没有经过测试。先检查系统和存储空间，再用不敏感的内容试一个小模型。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[AiGoodbye官网](https://aigoodbye.ai/) — 产品概述、模型和限制，核对于2026年12月26日。',
          '[App Store页面](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — 4.0.2版、要求、价格和隐私标签。',
          '[AiGoodbye隐私政策](https://aigoodbye.ai/privacy-policy.html) — 2026年10月20日更新。',
          '[AiGoodbye条款](https://aigoodbye.ai/terms.html) — 免责声明和模型许可，2026年12月8日更新。',
          '[AiGoodbye支持页面](https://aigoodbye.ai/support.html) — 内存和存储说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI评测](/zh/power-local-llm/locally-ai-review) — 面向iPhone、iPad和Mac的本地聊天应用。',
          '[Private LLM评测](/zh/power-local-llm/private-llm-review) — 面向Apple设备的付费本地聊天应用。',
          '[fullmoon评测](/zh/power-local-llm/fullmoon-review) — 面向Apple设备的开源本地聊天应用。',
          '[Noema评测](/zh/power-local-llm/noema-review) — 面向iPhone和Mac的设备端聊天应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'AiGoodbye 리뷰: iOS 26 필요, 모델 최대 6GB',
    seoTitle: 'AiGoodbye 리뷰: iOS 26 필요, 모델 최대 6GB',
    intro: 'AiGoodbye는 iPhone, iPad, 애플 실리콘 Mac용 무료 로컬 AI 채팅 앱으로, 개발사에 따르면 모델을 기기에서 실행하며 데이터를 수집하지 않습니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 웹사이트, 개인정보 처리방침, 이용약관, App Store 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'AiGoodbye는 iPhone, iPad, Mac에서 로컬 AI를 실행하는 무료 앱입니다. 광고 없음. App Store 최소 요건은 iOS 26. 개인정보와 선택 기능을 확인했습니다.',
    twitterDescription: 'AiGoodbye는 iPhone, iPad, Mac에서 로컬 AI를 실행하는 무료 앱입니다. 광고 없음. App Store 최소 요건은 iOS 26. 개인정보와 선택 기능을 확인했습니다.',
    audience: 'iPhone, iPad, Mac에서 AiGoodbye를 고려하며 필요한 환경, 내려받는 모델, 기기 밖으로 나가는 정보, 출처가 확인하지 못한 주장을 알고 싶은 분.',
    readTime: '읽는 시간 약 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AiGoodbye 리뷰',
    targetKeywords: [
      'aigoodbye 리뷰',
      'aigoodbye 앱',
      'aigoodbye 오프라인 ai 채팅',
      'aigoodbye.ai',
      'aigoodbye ios 26',
      'aigoodbye 개인정보',
      '오프라인 ai 아이폰 앱',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AiGoodbye(버전 4.0.2, 2026년 12월 25일 업데이트)는 무료 로컬 AI 채팅 앱으로, 개발사에 따르면 iPhone과 iPad에서 iOS 26 이상이 필요하고 0.7~6GB 크기의 모델을 내려받습니다.** 데이터를 수집하지 않는다는 주장은 개발사 자체의 개인정보 처리방침과 App Store 라벨에서 나온 것으로, PromptQuorum은 검증하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'AiGoodbye를 실행하려면 무엇이 필요한가요?',
        answer: 'App Store 페이지에 따르면 iOS 26이 설치된 iPhone, iPadOS 26이 설치된 iPad, 또는 macOS 26과 M1 칩 이상을 갖춘 Mac입니다. 내려받은 모델은 iPhone과 iPad에서 0.7~6GB의 여유 공간이 필요하고, Mac의 가장 큰 모델은 최대 224GB라고 표시되어 있습니다.',
        bullets: [
          '개발사에 따르면 앱은 무료이며 구독, 인앱 결제, 광고가 없습니다.',
          '모델은 Apple의 MLX 프레임워크로 기기에서 실행되거나, 지원 기기에서는 Apple Intelligence를 사용합니다.',
          '모델은 Hugging Face에서, Hugging Face가 차단된 지역에서는 ModelScope에서 내려받습니다.',
          'Windows와 Android는 지원하지 않습니다.',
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
        label: 'AiGoodbye를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'AiGoodbye란?',
        anchor: 'what-is-aigoodbye',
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
            text: 'AiGoodbye는 모델을 내려받은 뒤 Apple 기기에서 로컬 AI로 채팅, 받아쓰기, 번역, 문서 읽기를 하는 무료 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 기기에서 돌아가는 모델을 골라 한 번 내려받으면, 개발사에 따르면 주요 기능이 연결 없이 작동합니다.',
          },
        ],
        items: [
          '유지보수: 버전 4.0.2는 2026년 12월 25일에 업데이트되었고 스토어에는 10월 말 이후 스무 개가 넘는 버전이 올라와 있어 방치 프로젝트 경고는 해당하지 않습니다.',
          '요건: App Store에 따르면 iPhone과 iPad는 iOS 26 또는 iPadOS 26, Mac은 macOS 26과 M1 칩 이상입니다.',
          '모델: Qwen3와 Qwen3.5 Vision, Gemma 4, Smol Vision, Apple Intelligence, 그리고 Hugging Face의 직접 고른 모델.',
          '개발사: 페이지에는 “Dealer Of Happiness”가 나오며 독립 개발자 한 명이 만든 앱이라고 합니다. 주소나 국가는 없습니다.',
          '근거: 2026년 12월 26일에 확인한 웹사이트, 개인정보 처리방침, 약관, 스토어 페이지이며 직접 사용 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 AiGoodbye를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 답변 품질, 개인정보 관련 내용은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'AiGoodbye를 설치하기 전에',
        content: '**AiGoodbye는 최신 Apple 운영체제와 큰 모델 다운로드가 필요하며, 일부 선택 기능은 개인정보 처리방침이 아닌 스토어 설명에만 적혀 있습니다.**',
        items: [
          '웹사이트가 앞세우지 않는 점: [App Store 페이지](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032)는 iPhone과 iPad의 최소 요건을 iOS 26.0, Mac은 macOS 26.0과 M1 칩으로 명시하고, 모델에 0.7~6GB의 여유 공간이 필요하며 Mac의 가장 큰 모델은 최대 224GB라고 안내합니다.',
          '알려진 한계: [공식 웹사이트](https://aigoodbye.ai/)에 따르면 Qwen3.5 Vision 0.8B 같은 작은 모델은 사실을 자주 틀리고, 9B Pro 모델은 iOS가 iPhone 앱 하나에 주는 메모리를 넘기 때문에 iPad와 Mac용입니다.',
          '주의할 점: 스토어 설명에는 선택형 온라인 검색(Wikipedia), iCloud 동기화, 내 기기끼리의 연결이 나오지만, [개인정보 처리방침](https://aigoodbye.ai/privacy-policy.html)이 연결로 꼽는 것은 모델 다운로드, Apple 시스템 서비스, 웹사이트 호스팅뿐입니다. [약관](https://aigoodbye.ai/terms.html)은 주변 설명 기능이 보조 수단일 뿐이며 지팡이나 안내견을 대신하지 않는다고 밝힙니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review), [fullmoon](/ko/power-local-llm/fullmoon-review).',
          '이 페이지가 더하는 것: 요건, 데이터 흐름, 스토어 설명과 방침 사이의 차이를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 AiGoodbye를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-aigoodbye',
        title: 'AiGoodbye란?',
        content: [
          '**AiGoodbye는 iPhone, iPad, Mac용 앱으로, App Store 설명에 따르면 로컬 AI 모델로 채팅, 음성 대화, 회의 받아쓰기, 번역, 카메라 질문, 문서 질문을 처리합니다.** 웹사이트에는 시각 장애인을 위한 주변 설명 모드, 페르소나, 지식 라이브러리, Siri, 단축어, 위젯, 공유 시트 연동이 소개되어 있습니다.',
          '웹사이트는 개발사를 Dealer Of Happiness로 밝히고 독립 개발자 한 명이 만든 앱이라고 설명합니다. 사이트는 [aigoodbye.ai](https://aigoodbye.ai/)이며 회사 주소, 사업자 정보, 국가는 나와 있지 않아 디렉터리에는 본사 국기를 표시하지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**AiGoodbye는 App Store에서 설치하며 Windows나 Android용 다운로드는 없습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'iPhone과 iPad',
            '입수 방법': '[App Store 페이지](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032), iOS 또는 iPadOS 26.0 이상',
          },
          {
            '옵션': 'Mac',
            '입수 방법': '같은 페이지, macOS 26.0 이상과 Apple M1 칩 이상',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[aigoodbye.ai](https://aigoodbye.ai/)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[aigoodbye.ai/privacy-policy.html](https://aigoodbye.ai/privacy-policy.html)',
          },
          {
            '옵션': '지원',
            '입수 방법': '[aigoodbye.ai/support.html](https://aigoodbye.ai/support.html)',
          },
        ],
        note: '확인한 버전: 4.0.2. App Store 페이지에 따르면 2026년 12월 25일에 업데이트되었으며 확인 시점의 최신 업스트림 업데이트입니다. 앱 자체는 46.4MB이고 모델은 따로 내려받습니다. 페이지에는 가격이 무료이고 인앱 결제가 없다고 표시되며, PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처는 모델의 저장 공간은 알려 주지만 일반적인 RAM 요건은 알려 주지 않으며, 앱은 기기에서 실행할 수 있다고 판단한 모델만 보여 줍니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'iOS 또는 iPadOS 26.0 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 26.0 이상, Apple M1 칩 이상',
          },
          {
            '항목': '모델 저장 공간',
            '출처의 설명': 'iPhone과 iPad는 0.7~6GB, Mac의 가장 큰 모델은 최대 224GB',
          },
          {
            '항목': '메모리',
            '출처의 설명': '수치는 공개되지 않음. 웹사이트에 따르면 Gemma 4 E2B는 8GB 기기용',
          },
          {
            '항목': 'Apple Intelligence',
            '출처의 설명': '기능을 켠 지원 기기. 모델 다운로드 불필요',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '모델을 내려받을 때 필요. 그 후에는 개발사에 따르면 오프라인',
          },
        ],
        note: '최소 RAM이 공개되지 않아 내 기기에서 어떤 모델이 잘 돌아가는지는 직접 써 봐야 알 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 웹사이트나 스토어 설명에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅.** 자체 지침, 메모, 파일을 가진 프로젝트, 편집 가능한 메모리, 가지치기 대화, 나가면 삭제되는 비공개 대화.',
          '**음성과 회의.** 핸즈프리 음성 대화와 기기 안에서의 회의 받아쓰기, 요약, Word, Markdown, 텍스트, 자막으로 내보내기.',
          '**번역.** 개발사에 따르면 13개 언어 사이의 양방향 음성 번역을 오프라인으로 제공합니다.',
          '**비전과 문서.** 사진, 스크린샷, 손글씨 메모에 대한 질문, 문서 스캔, PDF, 지식 라이브러리.',
          '**모델.** Apple Intelligence, Qwen과 Gemma 모델, Hugging Face의 직접 고른 모델. Mac에서는 최대 397B 파라미터의 더 큰 Gemma와 Qwen 모델이 나열되어 있습니다.',
          '**시스템 연동.** Siri, 단축어, Spotlight, 위젯, 제어 센터, Face ID 잠금, 암호화 백업.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 AiGoodbye는 자체 서버가 없고 개인정보, 분석 데이터, 식별자를 수집하지 않으며 대화, 녹음, 사진, 문서를 기기에 보관합니다.** 방침이 꼽는 연결은 Hugging Face에서의 모델 다운로드(Hugging Face가 차단된 곳에서는 ModelScope), Hugging Face에서의 직접 추가 모델 확인, iOS가 Apple에서 받아올 수 있는 음성 및 언어 리소스뿐입니다.',
          '2026년 10월 20일에 갱신된 방침은 앱 안의 개인정보 센터가 모든 연결을 보여 준다고 하고, App Store 라벨은 “데이터 수집 안 함”입니다. 스토어 설명에는 선택형 온라인 검색, 종단간 암호화 iCloud 동기화, 로컬 네트워크의 기기 연결도 나오지만 방침에는 설명이 없습니다. 방침에 따르면 웹사이트는 쿠키와 분석이 없는 GitHub Pages에서 운영됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iOS 26을 쓰는 iPhone과 iPad 사용자**로, 계정 없이 로컬 AI로 채팅, 받아쓰기, 번역을 하고 싶은 분.',
          '**애플 실리콘 Mac 사용자**로, 더 큰 모델을 시험해 보고 싶고 저장 공간이 충분한 분.',
          '**주변 설명 기능이 필요한 분**으로, 약관 그대로 보조 수단으로만 쓸 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 벤치마크가 공개되지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 주장.** “데이터 수집 안 함” 라벨과 오프라인 주장은 네트워크 트래픽과 대조하지 않았습니다.',
          '**선택 기능.** 온라인 검색, iCloud 동기화, 기기 연결은 스토어 설명에만 나옵니다.',
          '**하드웨어 요건.** 최소 RAM이나 기기별 모델 권장은 공개되지 않았고 지원 페이지에도 Mac용 모델 크기가 없습니다.',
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
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '주요 차이': 'MLX로 Apple 기기에서 오픈 모델 실행',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '주요 차이': 'Apple 기기용 로컬 채팅 앱. 디렉터리 항목 기준 유료',
          },
          {
            '앱': '[fullmoon](/ko/power-local-llm/fullmoon-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Apple 기기용 오픈소스 로컬 채팅 앱',
          },
          {
            '앱': '[Noema](/ko/power-local-llm/noema-review)',
            '플랫폼': 'iPhone, Mac',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '주요 차이': 'iPhone과 Mac용 로컬 채팅 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. AiGoodbye와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AiGoodbye는 오프라인에서 작동하나요?',
            a: '개발사에 따르면 모델을 내려받은 뒤에는 비행기 모드에서도 주요 기능이 연결 없이 작동합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
          {
            q: 'AiGoodbye는 무료인가요?',
            a: 'App Store에는 무료이며 인앱 결제 없음으로 표시되고, 웹사이트도 구독과 광고가 없다고 합니다. 2026년 12월 26일에 확인했습니다.',
          },
          {
            q: 'AiGoodbye는 Android나 Windows에서 실행되나요?',
            a: '아니요. 웹사이트는 Windows를 현재 지원하지 않는다고 하며, 출처가 언급하는 것은 iPhone, iPad, Mac뿐입니다.',
          },
          {
            q: 'AiGoodbye는 누가 만드나요?',
            a: '웹사이트와 방침은 Dealer Of Happiness를 밝히고 독립 개발자 한 명이라고 설명합니다. 주소, 사업자 정보, 국가는 나와 있지 않아 디렉터리에는 본사 국기를 표시하지 않습니다.',
          },
          {
            q: 'AiGoodbye의 최신 버전은 무엇인가요?',
            a: 'App Store에는 2026년 12월 25일에 업데이트된 버전 4.0.2가 올라와 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'AiGoodbye는 자주 업데이트되는 무료 앱으로, 개발사에 따르면 데이터를 수집하지 않고 로컬 AI로 채팅, 받아쓰기, 번역, 문서 질문을 Apple 기기에 제공합니다. 반면 iOS 26 또는 macOS 26이 필요하고, iPhone과 iPad에서 모델이 최대 6GB를 차지하며, 일부 선택 기능은 스토어 설명에만 나오고, 개인정보와 속도 관련 주장은 여기서 검증하지 않았습니다. 먼저 운영체제와 저장 공간을 확인한 뒤, 민감하지 않은 내용으로 작은 모델부터 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[AiGoodbye 웹사이트](https://aigoodbye.ai/) — 제품 개요, 모델, 한계. 2026년 12월 26일 확인.',
          '[App Store 페이지](https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032) — 버전 4.0.2, 요건, 가격, 개인정보 라벨.',
          '[AiGoodbye 개인정보 처리방침](https://aigoodbye.ai/privacy-policy.html) — 2026년 10월 20일 갱신.',
          '[AiGoodbye 약관](https://aigoodbye.ai/terms.html) — 면책과 모델 라이선스, 2026년 12월 8일 갱신.',
          '[AiGoodbye 지원 페이지](https://aigoodbye.ai/support.html) — 메모리와 저장 공간 안내.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 로컬 채팅 앱.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — Apple 기기용 유료 로컬 채팅 앱.',
          '[fullmoon 리뷰](/ko/power-local-llm/fullmoon-review) — Apple 기기용 오픈소스 로컬 채팅 앱.',
          '[Noema 리뷰](/ko/power-local-llm/noema-review) — iPhone과 Mac용 기기 내 채팅 앱.',
        ],
      },
    },
  },
}
