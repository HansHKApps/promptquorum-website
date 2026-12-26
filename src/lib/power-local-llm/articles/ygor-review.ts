// Ygor Review: iOS 26.5 requirement, optional web search and network calls (FeatureAppPost)
// Slug: ygor-review
// Companion to: locally-ai-review, private-llm-review, pocketpal-ai-review, noema-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6812893198 and iTunes lookup (version 1.6, currentVersionReleaseDate
// 2026-12-08, first release 2026-11-04, iOS 26.5 / macOS 26.5 M1+), ygor.app (home), ygor.app/privacy (v1.5, effective 2026-12-07). robots.txt allows all.
// HQ: privacy policy names an independent developer based in Zurich, Switzerland -> CH.
// Currency: App Store storefront prices (de/fr/es 9,99 EUR, ja 1,500 JPY, ko 17,000 KRW, pt-BR 59,90 BRL).
// geo-translation: APPLIED (8 locales). ja/ko local example: Qwen3 1.7B 119-language claim vs English-only store listing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://ygor.app',
    nugget: {
      angle: 'iOS 26.5 requirement and network calls',
      fact: 'The app needs iOS or macOS 26.5 or later, and although chats stay on the device per its policy, web search, weather and model downloads use the internet.',
      sourceUrl: 'https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Ygor Review: iOS 26.5 Needed, Web Search Optional',
    seoTitle: 'Ygor Review: iOS 26.5 Needed, Web Search Optional',
    intro: 'Ygor is an App Store chat app for iPhone, iPad and Mac that, per its maker, runs Apple’s on-device model and downloaded open models as local AI, with no account. This review reflects its App Store listing, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Per its maker, Ygor runs local AI chat on iPhone without an account, but needs iOS 26.5, and its web search, weather and model downloads go online.',
    twitterDescription: 'Per its maker, Ygor runs local AI chat on iPhone without an account, but needs iOS 26.5, and its web search, weather and model downloads go online.',
    audience: 'People who want to know what Ygor needs to run, which parts of it go online, what the free version limits, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ygor review',
    targetKeywords: [
      'ygor review',
      'ygor app',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'ygor lifetime price',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor (version 1.6, listed on the App Store as updated on 8 December 2026) is a free chat app that requires iOS or macOS 26.5 or later and, per its maker, runs every model on the device.** Per its privacy policy, only optional lookups and model downloads use the internet; chats are not sent to any AI provider.',
    quickAnswerTop: {
      en: {
        question: 'What does Ygor need to run?',
        answer: 'The App Store listing requires iOS 26.5 or later, or macOS 26.5 or later on a Mac with an Apple M1 chip or newer. Each downloadable model also lists a memory need, from 4 GB for the smallest to 12 GB for Gemma 4 E2B, per the maker’s site.',
        bullets: [
          'Free download; free use is limited to 20 chats and 2 folders, and a one-time Ygor Lifetime purchase removes those limits.',
          'Models by Qwen, Liquid AI, Google, IBM and others are downloaded once from Hugging Face; Apple’s own on-device model needs no download.',
          'Web search, weather and web pictures are optional lookups that send only a short query or place name, per the policy.',
          'PromptQuorum has not run it; all behavior below is the maker’s statement.',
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
        label: 'Before You Install Ygor',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Ygor?',
        anchor: 'what-is-ygor',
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
            text: 'Ygor is an App Store chat app that, per its maker, runs Apple’s on-device model or open models you download directly on your iPhone, iPad or Mac.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, pick a model (Apple’s needs no download, the others are downloaded once), and chat; per the maker, conversations stay on the device, while optional web search and weather send short lookups.',
          },
        ],
        items: [
          'Maintenance: the App Store lists version 1.6, updated on 8 December 2026, first released on 4 November 2026; no stale-project warning applies.',
          'Price: free with 20 chats and 2 folders; Ygor Lifetime is a one-time in-app purchase, $9.99 in the US storefront.',
          'Local AI: Qwen3, Liquid AI LFM2.5, Gemma 4, IBM Granite 4.1, Ternary Bonsai and Apertus models run on the device after download, per the maker.',
          'Maker: an individual developer, described in the privacy policy as based in Zurich, Switzerland.',
          'Basis: App Store listing, website and privacy policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Ygor. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Ygor',
        content: '**Ygor requires iOS 26.5 or later, and several models need 8 GB of memory or more, so older devices may fit only the smallest models.**',
        items: [
          'What the website does not lead with: the [App Store listing](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) says it requires iOS 26.5 or later (macOS 26.5 or later on a Mac with an M1 or newer), and the [models page](https://ygor.app/) lists 4 GB to 12 GB of memory per model, with Gemma 4 E2B needing an iPhone 17 Pro or iPhone Air.',
          'Known limits: per the listing, small local models are slower and know less than data-centre models and can make mistakes; the listing is English only; free use is capped at 20 chats and 2 folders.',
          'Be careful: per the [privacy policy](https://ygor.app/privacy), web search sends a short query to Parallel Search, weather sends a place name to OpenStreetMap and coordinates to Open-Meteo, and chats from earlier versions may contain cloud-model replies.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [Private LLM](/power-local-llm/private-llm-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
          'What this page adds: requirements, network calls and limits in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Ygor.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'What Is Ygor?',
        content: [
          '**Ygor is a chat app that, per its maker, carries AI models onto your device and runs them there, with no account and no Ygor server.** The [App Store listing](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) lists iPhone, iPad and Mac; the seller is an individual developer, the category is Productivity, and the privacy policy says the app was formerly called Krugozore AI.',
          'The [website](https://ygor.app/) shows built-in Apple Intelligence on iPhone 15 Pro or newer plus open models from Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML and, since version 1.6, the Swiss Apertus. The listing adds Smart Groups that pick which of your models answers each message, photo and document attachments, dictation with on-device speech recognition, and a built-in image model, Bonsai Image 4B, on devices with enough memory.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Ygor is downloaded from the App Store; the website links to the same listing.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 or later)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing (macOS 26.5 or later, Apple M1 or newer)',
          },
          {
            Option: 'Website',
            'How to get it': '[ygor.app](https://ygor.app/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            Option: 'Ygor Lifetime',
            'How to get it': 'In-app purchase, $9.99 in the US storefront',
          },
        ],
        note: 'Version reviewed: 1.6, listed as updated on 8 December 2026 (App Store lookup), which is the latest upstream update at the time of checking. The app is about 38 MB; models are downloaded separately, from 663 MB to 3.58 GB each per the website. Age rating 16+. PromptQuorum did not install or run it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**You need iOS 26.5 or later, and the model you choose decides how much memory is used.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 26.5 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 26.5 or later, Apple M1 or newer',
          },
          {
            Item: 'Apple Intelligence model',
            'What the sources say': 'iPhone 15 Pro or newer with Apple Intelligence on',
          },
          {
            Item: 'Small models',
            'What the sources say': 'Qwen3 1.7B, LFM2.5 1.2B: 4 GB of memory',
          },
          {
            Item: 'Mid models',
            'What the sources say': 'Qwen3 4B, Granite 4.1 3B: 8 GB of memory',
          },
          {
            Item: 'Largest listed',
            'What the sources say': 'Gemma 4 E2B: 12 GB (iPhone 17 Pro or Air)',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Model downloads and optional lookups',
          },
        ],
        note: 'No speed or battery figures are published beyond the maker’s own quality and speed dots, so performance on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or store listing; none has been tested.**',
        ],
        items: [
          '**Chat with local models.** Apple Intelligence plus open models you download once; you see download size and memory need first, and can delete models.',
          '**Smart Groups.** A group decides on the device which of your models answers each message; creating your own groups needs Ygor Lifetime.',
          '**Attachments and dictation.** Photos and documents (PDF, CSV, text, Markdown) can be attached, vision models can read photos, and dictation uses on-device speech recognition.',
          '**Tools.** Weather, graphs, diagrams and optional web search; the listing marks some models “Chat only”, meaning they cannot search the web, make charts or read files.',
          '**Export and data control.** Chats export as Markdown or documents; Delete all my data erases everything the app stored.',
          '**My Flex.** Badges for each feature tried, stored on the device.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, Ygor collects nothing: no telemetry, analytics, crash reporting, advertising or tracking, and prompts and conversations are not sent to any AI provider.** The app goes online to download models from Hugging Face, to check the App Store at most once a day for an update (can be turned off), and for optional weather, web search and Wikimedia Commons picture lookups.',
          'Web search sends a short query the assistant writes to Parallel Search, without your message; weather sends a place name to OpenStreetMap and its coordinates to Open-Meteo. Chats from earlier versions may contain replies from cloud models, and a connection to OpenRouter was removed in version 1.1. The ygor.app website counts page views without cookies and runs an optional email list.',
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
          '**iPhone owners on iOS 26.5 or later** who want a chat app with downloadable open models and no account, if the maker’s statements hold.',
          '**People who want to choose among models** by size, memory need and maker.',
          '**Users who accept limits for a free app:** 20 chats and 2 folders, or a one-time Lifetime purchase.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker publishes only its own rating dots, and PromptQuorum ran no prompts.',
          '**On-device claim.** Network behavior was not inspected; the claims come from the policy, site and listing.',
          '**Mac behavior.** The listing and policy name Mac; the website describes iPhone and iPad only, and PromptQuorum did not run the Mac build.',
          '**Operator.** The policy describes an independent developer; no company registration was checked.',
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
            'Key difference': 'Open models on the device through MLX, per its maker',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'iOS and macOS local AI app',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source client for local models on iOS and Android',
          },
          {
            App: '[Noema](/power-local-llm/noema-review)',
            Platforms: 'iPhone, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Local AI chat app with a limited community source edition',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Ygor.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Ygor free?',
            a: 'Yes to download and use: the listing says free use includes every model, tool, attachment, export and privacy feature, with up to 20 chats and 2 folders. Ygor Lifetime is a one-time in-app purchase ($9.99 in the US storefront) that removes the chat and folder limits and enables your own Smart Groups.',
          },
          {
            q: 'Does Ygor send my chats to the cloud?',
            a: 'Per its privacy policy, no: prompts and conversations are not sent to any AI provider. Optional web search, weather, picture lookups, model downloads and the daily update check do use the internet.',
          },
          {
            q: 'Does Ygor work offline?',
            a: 'Per the listing, once a model is on the device chatting works without an internet connection; web search and weather need a connection.',
          },
          {
            q: 'Who makes Ygor?',
            a: 'The privacy policy names an independent developer based in Zurich, Switzerland. The app was formerly called Krugozore AI and is not related to a Telegram bot of that name, per the policy.',
          },
          {
            q: 'What is the latest version of Ygor?',
            a: 'The App Store lists [version 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), updated on 8 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ygor is a recently updated App Store chat app that, per its maker, runs Apple’s on-device model and downloaded open models locally and keeps conversations on the device. Against that, it needs iOS or macOS 26.5, larger models need 8 to 12 GB of memory, small models know less than cloud models, its web search and weather send short lookups out, and none of its speed, quality or privacy claims was tested here. Check your iOS version and try one small model on a non-sensitive chat first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ygor website](https://ygor.app/) — models and product summary, checked 26 December 2026.',
          '[Ygor on the App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — version, requirements, price and listing text.',
          '[Ygor privacy policy](https://ygor.app/privacy) — version 1.5, effective 7 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a local AI chat app for iPhone, iPad and Mac.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a local AI app for iOS and macOS.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free local AI client for iOS and Android.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ygor Review: iOS 26.5 Needed, Web Search Optional',
      description: 'Ygor review: App Store local AI chat app for iPhone, iPad and Mac. iOS 26.5 requirement, price, model sizes, network calls and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/ygor-review',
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
        audienceType: 'People evaluating a local AI chat app for iPhone and Mac',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Ygor',
          url: 'https://ygor.app',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, iPadOS, macOS',
          softwareVersion: '1.6',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ygor-review',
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
          name: 'Ygor Review',
          item: 'https://www.promptquorum.com/power-local-llm/ygor-review',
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
    title: 'Ygor-Rezension: iOS 26.5 nötig, Websuche optional',
    seoTitle: 'Ygor-Rezension: iOS 26.5 nötig, Websuche optional',
    intro: 'Ygor ist eine Chat-App aus dem App Store für iPhone, iPad und Mac, die laut Hersteller Apples On-Device-Modell und heruntergeladene offene Modelle als lokale KI ausführt, ohne Konto. Diese Rezension gibt App-Store-Eintrag, Website und Datenschutzerklärung wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Laut Hersteller betreibt Ygor lokale KI im Chat auf dem iPhone ohne Konto, braucht aber iOS 26.5; Websuche, Wetter und Downloads gehen online.',
    twitterDescription: 'Laut Hersteller betreibt Ygor lokale KI im Chat auf dem iPhone ohne Konto, braucht aber iOS 26.5; Websuche, Wetter und Downloads gehen online.',
    audience: 'Menschen, die wissen möchten, was Ygor zum Laufen braucht, welche Teile ins Internet gehen, was die kostenlose Version begrenzt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ygor Rezension',
    targetKeywords: [
      'ygor rezension',
      'ygor app',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'ygor lifetime preis',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor (Version 1.6, laut App Store am 8. Dezember 2026 aktualisiert) ist eine kostenlose Chat-App, die iOS oder macOS 26.5 oder neuer voraussetzt und laut Hersteller jedes Modell auf dem Gerät ausführt.** Laut Datenschutzerklärung gehen nur optionale Abfragen und Modell-Downloads ins Internet; Chats werden an keinen KI-Anbieter gesendet.',
    quickAnswerTop: {
      de: {
        question: 'Was braucht Ygor zum Laufen?',
        answer: 'Laut App-Store-Eintrag iOS 26.5 oder neuer, auf dem Mac macOS 26.5 oder neuer mit Apple-M1-Chip oder neuer. Jedes ladbare Modell nennt außerdem einen Speicherbedarf, laut Website von 4 GB beim kleinsten bis 12 GB bei Gemma 4 E2B.',
        bullets: [
          'Kostenloser Download; die freie Nutzung ist auf 20 Chats und 2 Ordner begrenzt, ein einmaliger Kauf von Ygor Lifetime hebt diese Grenzen auf.',
          'Modelle von Qwen, Liquid AI, Google, IBM und anderen werden einmal von Hugging Face geladen; Apples eigenes On-Device-Modell braucht keinen Download.',
          'Websuche, Wetter und Webbilder sind optionale Abfragen, die laut Richtlinie nur eine kurze Suchanfrage oder einen Ortsnamen senden.',
          'PromptQuorum hat die App nicht ausgeführt; alle Angaben unten sind Aussagen des Herstellers.',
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
        label: 'Bevor Sie Ygor installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Ygor?',
        anchor: 'what-is-ygor',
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
            text: 'Ygor ist eine App-Store-Chat-App, die laut Hersteller Apples On-Device-Modell oder heruntergeladene offene Modelle direkt auf iPhone, iPad oder Mac ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, wählen ein Modell (Apples braucht keinen Download, die anderen werden einmal geladen) und chatten; laut Hersteller bleiben Gespräche auf dem Gerät, während optionale Websuche und Wetter kurze Abfragen senden.',
          },
        ],
        items: [
          'Pflege: Der App Store nennt Version 1.6, aktualisiert am 8. Dezember 2026 und erstmals am 4. November 2026 veröffentlicht; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Preis: kostenlos mit 20 Chats und 2 Ordnern; Ygor Lifetime ist ein einmaliger In-App-Kauf für 9,99 € im deutschen Store.',
          'Lokale KI: Modelle von Qwen3, Liquid AI (LFM2.5), Gemma 4, IBM Granite 4.1, Ternary Bonsai und Apertus laufen laut Hersteller nach dem Download auf dem Gerät.',
          'Hersteller: laut Datenschutzerklärung ein unabhängiger Einzelentwickler mit Sitz in Zürich, Schweiz.',
          'Grundlage: App-Store-Eintrag, Website und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Ygor weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Ygor installieren',
        content: '**Ygor setzt iOS 26.5 oder neuer voraus, und mehrere Modelle brauchen 8 GB Speicher oder mehr; ältere Geräte kommen daher womöglich nur mit den kleinsten Modellen zurecht.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [App-Store-Eintrag](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) braucht die App iOS 26.5 oder neuer (auf dem Mac macOS 26.5 oder neuer mit M1 oder neuer), und die [Modellübersicht](https://ygor.app/) nennt 4 GB bis 12 GB Speicher je Modell; Gemma 4 E2B verlangt ein iPhone 17 Pro oder iPhone Air.',
          'Bekannte Grenzen: Laut Eintrag sind kleine lokale Modelle langsamer, wissen weniger als Rechenzentrumsmodelle und können Fehler machen; der Eintrag ist nur auf Englisch; die freie Nutzung ist auf 20 Chats und 2 Ordner begrenzt.',
          'Vorsicht: Laut [Datenschutzerklärung](https://ygor.app/privacy) sendet die Websuche eine kurze Anfrage an Parallel Search, das Wetter einen Ortsnamen an OpenStreetMap und Koordinaten an Open-Meteo, und Chats aus früheren Versionen können Antworten von Cloud-Modellen enthalten.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [Private LLM](/de/power-local-llm/private-llm-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review).',
          'Was diese Seite ergänzt: Voraussetzungen, Netzwerkzugriffe und Grenzen an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Ygor nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'Was ist Ygor?',
        content: [
          '**Ygor ist eine Chat-App, die laut Hersteller KI-Modelle auf Ihr Gerät bringt und dort ausführt, ohne Konto und ohne Ygor-Server.** Der [App-Store-Eintrag](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) nennt iPhone, iPad und Mac; Verkäufer ist ein Einzelentwickler, die Kategorie lautet Produktivität, und laut Datenschutzerklärung hieß die App früher Krugozore AI.',
          'Die [Website](https://ygor.app/) zeigt die eingebaute Apple Intelligence ab dem iPhone 15 Pro sowie offene Modelle von Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML und seit Version 1.6 das Schweizer Apertus. Der Eintrag nennt zudem Smart Groups, die wählen, welches Ihrer Modelle jede Nachricht beantwortet, Foto- und Dokumentanhänge, Diktat mit Spracherkennung auf dem Gerät und ein eingebautes Bildmodell, Bonsai Image 4B, auf Geräten mit genug Speicher.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Ygor wird über den App Store geladen; die Website verlinkt denselben Eintrag.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 oder neuer)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe Eintrag (macOS 26.5 oder neuer, Apple M1 oder neuer)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[ygor.app](https://ygor.app/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            Option: 'Ygor Lifetime',
            'So erhalten Sie es': 'In-App-Kauf, 9,99 € im deutschen Store',
          },
        ],
        note: 'Geprüfte Version: 1.6, laut App-Store-Abfrage am 8. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die App ist etwa 38 MB groß; Modelle werden separat geladen, laut Website je 663 MB bis 3,58 GB. Altersfreigabe 16+. PromptQuorum hat die App weder installiert noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Sie brauchen iOS 26.5 oder neuer, und das gewählte Modell bestimmt den Speicherbedarf.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS 26.5 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 26.5 oder neuer, Apple M1 oder neuer',
          },
          {
            Punkt: 'Apple-Intelligence-Modell',
            'Das sagen die Quellen': 'iPhone 15 Pro oder neuer mit aktivierter Apple Intelligence',
          },
          {
            Punkt: 'Kleine Modelle',
            'Das sagen die Quellen': 'Qwen3 1.7B, LFM2.5 1.2B: 4 GB Speicher',
          },
          {
            Punkt: 'Mittlere Modelle',
            'Das sagen die Quellen': 'Qwen3 4B, Granite 4.1 3B: 8 GB Speicher',
          },
          {
            Punkt: 'Größtes gelistetes',
            'Das sagen die Quellen': 'Gemma 4 E2B: 12 GB (iPhone 17 Pro oder Air)',
          },
          {
            Punkt: 'Internet',
            'Das sagen die Quellen': 'Modell-Downloads und optionale Abfragen',
          },
        ],
        note: 'Außer den eigenen Qualitäts- und Geschwindigkeitspunkten des Herstellers gibt es keine Angaben zu Geschwindigkeit oder Akku; die Leistung auf Ihrem Gerät ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website oder Store-Eintrag des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Chat mit lokalen Modellen.** Apple Intelligence plus offene Modelle, die Sie einmal laden; Downloadgröße und Speicherbedarf sehen Sie vorher, und Modelle lassen sich löschen.',
          '**Smart Groups.** Eine Gruppe entscheidet auf dem Gerät, welches Ihrer Modelle jede Nachricht beantwortet; eigene Gruppen erfordern Ygor Lifetime.',
          '**Anhänge und Diktat.** Fotos und Dokumente (PDF, CSV, Text, Markdown) lassen sich anhängen, Vision-Modelle können Fotos lesen, und das Diktat nutzt Spracherkennung auf dem Gerät.',
          '**Werkzeuge.** Wetter, Diagramme, Schaubilder und optionale Websuche; der Eintrag kennzeichnet manche Modelle als „Chat only“, also ohne Websuche, Diagramme oder Dateien.',
          '**Export und Datenkontrolle.** Chats lassen sich als Markdown oder Dokumente exportieren; „Delete all my data“ löscht alles, was die App gespeichert hat.',
          '**My Flex.** Abzeichen für jede ausprobierte Funktion, gespeichert auf dem Gerät.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt Ygor nichts: keine Telemetrie, Analyse, Absturzberichte, Werbung oder Tracking, und Eingaben und Gespräche werden an keinen KI-Anbieter gesendet.** Die App geht online, um Modelle von Hugging Face zu laden, höchstens einmal täglich beim App Store nach einem Update zu fragen (abschaltbar) und für optionale Abfragen zu Wetter, Websuche und Bildern von Wikimedia Commons.',
          'Die Websuche sendet eine kurze, vom Assistenten formulierte Anfrage an Parallel Search, ohne Ihre Nachricht; das Wetter sendet einen Ortsnamen an OpenStreetMap und dessen Koordinaten an Open-Meteo. Chats aus früheren Versionen können Antworten von Cloud-Modellen enthalten, und eine Anbindung an OpenRouter wurde in Version 1.1 entfernt. Die Website ygor.app zählt Seitenaufrufe ohne Cookies und führt eine optionale E-Mail-Liste.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Auditergebnisse. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer mit iOS 26.5 oder neuer,** die eine Chat-App mit ladbaren offenen Modellen und ohne Konto möchten, sofern die Aussagen des Herstellers zutreffen.',
          '**Menschen, die zwischen Modellen wählen möchten,** nach Größe, Speicherbedarf und Hersteller.',
          '**Nutzer, die für eine kostenlose App Grenzen akzeptieren:** 20 Chats und 2 Ordner oder einen einmaligen Lifetime-Kauf.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Der Hersteller veröffentlicht nur seine eigenen Bewertungspunkte, und PromptQuorum hat keine Eingaben ausgeführt.',
          '**Lokale Verarbeitung.** Der Netzwerkverkehr wurde nicht geprüft; die Angaben stammen aus Richtlinie, Website und Eintrag.',
          '**Verhalten auf dem Mac.** Eintrag und Richtlinie nennen den Mac, die Website beschreibt nur iPhone und iPad, und PromptQuorum hat die Mac-Version nicht ausgeführt.',
          '**Betreiber.** Die Richtlinie beschreibt einen unabhängigen Entwickler; eine Firmenregistrierung wurde nicht geprüft.',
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
            'Wichtigster Unterschied': 'Offene Modelle auf dem Gerät über MLX, laut Hersteller',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Lokale KI-App für iOS und macOS',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffener Client für lokale Modelle auf iOS und Android',
          },
          {
            App: '[Noema](/de/power-local-llm/noema-review)',
            Plattformen: 'iPhone, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            'Wichtigster Unterschied': 'Lokale KI-Chat-App mit begrenzter Community-Quellcode-Ausgabe',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde mit Ygor verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Ygor kostenlos?',
            a: 'Ja zum Laden und Nutzen: Laut Eintrag umfasst die freie Nutzung jedes Modell, jedes Werkzeug, Anhänge, Export und Datenschutzfunktionen, mit bis zu 20 Chats und 2 Ordnern. Ygor Lifetime ist ein einmaliger In-App-Kauf (9,99 € im deutschen Store), der die Grenzen für Chats und Ordner aufhebt und eigene Smart Groups erlaubt.',
          },
          {
            q: 'Sendet Ygor meine Chats in die Cloud?',
            a: 'Laut Datenschutzerklärung nein: Eingaben und Gespräche gehen an keinen KI-Anbieter. Optionale Websuche, Wetter, Bildabfragen, Modell-Downloads und die tägliche Update-Prüfung nutzen das Internet.',
          },
          {
            q: 'Funktioniert Ygor offline?',
            a: 'Laut Eintrag ja, sobald ein Modell auf dem Gerät ist; Websuche und Wetter brauchen eine Verbindung.',
          },
          {
            q: 'Wer steht hinter Ygor?',
            a: 'Die Datenschutzerklärung nennt einen unabhängigen Entwickler mit Sitz in Zürich, Schweiz. Die App hieß früher Krugozore AI und hat laut Richtlinie nichts mit einem gleichnamigen Telegram-Bot zu tun.',
          },
          {
            q: 'Was ist die neueste Version von Ygor?',
            a: 'Der App Store nennt [Version 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), aktualisiert am 8. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ygor ist eine kürzlich aktualisierte App-Store-Chat-App, die laut Hersteller Apples On-Device-Modell und heruntergeladene offene Modelle lokal ausführt und Gespräche auf dem Gerät hält. Dagegen braucht sie iOS oder macOS 26.5, größere Modelle verlangen 8 bis 12 GB Speicher, kleine Modelle wissen weniger als Cloud-Modelle, Websuche und Wetter senden kurze Abfragen nach außen, und keine Aussage zu Geschwindigkeit, Qualität oder Datenschutz wurde hier getestet. Prüfen Sie zuerst Ihre iOS-Version und probieren Sie ein kleines Modell an einem unkritischen Chat.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ygor-Website](https://ygor.app/) — Modelle und Produktübersicht, geprüft am 26. Dezember 2026.',
          '[Ygor im App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — Version, Voraussetzungen, Preis und Eintragstext.',
          '[Ygor-Datenschutzerklärung](https://ygor.app/privacy) — Version 1.5, gültig ab 7. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine lokale KI-Chat-App für iPhone, iPad und Mac.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine lokale KI-App für iOS und macOS.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser Client für lokale KI auf iOS und Android.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    title: 'Reseña de Ygor: requiere iOS 26.5, búsqueda web opcional',
    seoTitle: 'Reseña de Ygor: requiere iOS 26.5, búsqueda web opcional',
    intro: 'Ygor es una app de chat de la App Store para iPhone, iPad y Mac que, según su fabricante, ejecuta el modelo integrado de Apple y modelos abiertos descargados como IA local, sin cuenta. Esta reseña refleja su ficha de la App Store, su web y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Según su fabricante, Ygor ofrece chat de IA local en iPhone sin cuenta, pero exige iOS 26.5, y su búsqueda web, el tiempo y las descargas usan internet.',
    twitterDescription: 'Según su fabricante, Ygor ofrece chat de IA local en iPhone sin cuenta, pero exige iOS 26.5, y su búsqueda web, el tiempo y las descargas usan internet.',
    audience: 'Personas que quieren saber qué necesita Ygor para funcionar, qué partes salen a internet, qué limita la versión gratuita y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Ygor',
    targetKeywords: [
      'reseña ygor',
      'app ygor',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'precio ygor lifetime',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor (versión 1.6, actualizada el 8 de diciembre de 2026 según la App Store) es una app de chat gratuita que exige iOS o macOS 26.5 o posterior y, según su fabricante, ejecuta cada modelo en el dispositivo.** Según su política de privacidad, solo las consultas opcionales y las descargas de modelos usan internet; los chats no se envían a ningún proveedor de IA.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesita Ygor para funcionar?',
        answer: 'Según la ficha de la App Store, iOS 26.5 o posterior, o macOS 26.5 o posterior en un Mac con chip Apple M1 o más reciente. Cada modelo descargable indica además una necesidad de memoria, de 4 GB el más pequeño a 12 GB Gemma 4 E2B, según la web del fabricante.',
        bullets: [
          'Descarga gratuita; el uso gratis se limita a 20 chats y 2 carpetas, y una compra única de Ygor Lifetime quita esos límites.',
          'Modelos de Qwen, Liquid AI, Google, IBM y otros se descargan una vez desde Hugging Face; el modelo integrado de Apple no necesita descarga.',
          'La búsqueda web, el tiempo y las imágenes web son consultas opcionales que, según la política, solo envían una consulta corta o un nombre de lugar.',
          'PromptQuorum no la ha ejecutado; todo el comportamiento descrito abajo es una afirmación del fabricante.',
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
        label: 'Antes de instalar Ygor',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Ygor?',
        anchor: 'what-is-ygor',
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
            text: 'Ygor es una app de chat de la App Store que, según su fabricante, ejecuta el modelo integrado de Apple o modelos abiertos descargados directamente en tu iPhone, iPad o Mac.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, eliges un modelo (el de Apple no necesita descarga, los demás se descargan una vez) y chateas; según el fabricante, las conversaciones se quedan en el dispositivo, mientras que la búsqueda web y el tiempo, opcionales, envían consultas cortas.',
          },
        ],
        items: [
          'Mantenimiento: la App Store indica la versión 1.6, actualizada el 8 de diciembre de 2026 y publicada por primera vez el 4 de noviembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: gratis con 20 chats y 2 carpetas; Ygor Lifetime es una compra única dentro de la app por 9,99 € en la tienda española.',
          'IA local: modelos de Qwen3, Liquid AI (LFM2.5), Gemma 4, IBM Granite 4.1, Ternary Bonsai y Apertus se ejecutan en el dispositivo tras la descarga, según el fabricante.',
          'Fabricante: un desarrollador independiente con sede en Zúrich, Suiza, según la política de privacidad.',
          'Base: ficha de la App Store, web y política de privacidad, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Ygor. Las afirmaciones de abajo sobre velocidad, calidad y privacidad son del fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Ygor',
        content: '**Ygor exige iOS 26.5 o posterior y varios modelos necesitan 8 GB de memoria o más, así que los dispositivos antiguos quizá solo admitan los modelos más pequeños.**',
        items: [
          'Lo que la web no destaca: según la [ficha de la App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), la app exige iOS 26.5 o posterior (macOS 26.5 o posterior en un Mac con M1 o más reciente), y la [lista de modelos](https://ygor.app/) indica de 4 GB a 12 GB de memoria por modelo; Gemma 4 E2B pide un iPhone 17 Pro o un iPhone Air.',
          'Límites conocidos: según la ficha, los modelos locales pequeños son más lentos, saben menos que los de un centro de datos y pueden equivocarse; la ficha está solo en inglés; el uso gratuito se limita a 20 chats y 2 carpetas.',
          'Precaución: según la [política de privacidad](https://ygor.app/privacy), la búsqueda web envía una consulta corta a Parallel Search, el tiempo envía un nombre de lugar a OpenStreetMap y coordenadas a Open-Meteo, y los chats de versiones anteriores pueden contener respuestas de modelos en la nube.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [Private LLM](/es/power-local-llm/private-llm-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
          'Lo que añade esta página: requisitos, accesos a la red y límites en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ygor.',
      },
      overview: {
        id: 'what-is-ygor',
        title: '¿Qué es Ygor?',
        content: [
          '**Ygor es una app de chat que, según su fabricante, lleva modelos de IA a tu dispositivo y los ejecuta allí, sin cuenta y sin servidor de Ygor.** La [ficha de la App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) menciona iPhone, iPad y Mac; el vendedor es un desarrollador individual, la categoría es Productividad y la política de privacidad dice que la app se llamaba antes Krugozore AI.',
          'La [web](https://ygor.app/) muestra Apple Intelligence integrada desde el iPhone 15 Pro y modelos abiertos de Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML y, desde la versión 1.6, el suizo Apertus. La ficha añade Smart Groups que eligen cuál de tus modelos responde cada mensaje, adjuntos de fotos y documentos, dictado con reconocimiento de voz en el dispositivo y un modelo de imagen integrado, Bonsai Image 4B, en dispositivos con memoria suficiente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Ygor se descarga desde la App Store; la web enlaza a la misma ficha.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 o posterior)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha (macOS 26.5 o posterior, Apple M1 o posterior)',
          },
          {
            'Opción': 'Web',
            'Cómo conseguirla': '[ygor.app](https://ygor.app/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            'Opción': 'Ygor Lifetime',
            'Cómo conseguirla': 'Compra dentro de la app, 9,99 € en la tienda española',
          },
        ],
        note: 'Versión revisada: 1.6, actualizada el 8 de diciembre de 2026 según la consulta a la App Store, la última actualización del proyecto en el momento de la revisión. La app pesa unos 38 MB; los modelos se descargan aparte, de 663 MB a 3,58 GB cada uno según la web. Clasificación de edad 16+. PromptQuorum no la instaló ni la ejecutó.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Necesitas iOS 26.5 o posterior, y el modelo que elijas determina la memoria que se usa.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS 26.5 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 26.5 o posterior, Apple M1 o posterior',
          },
          {
            Elemento: 'Modelo de Apple Intelligence',
            'Qué dicen las fuentes': 'iPhone 15 Pro o posterior con Apple Intelligence activada',
          },
          {
            Elemento: 'Modelos pequeños',
            'Qué dicen las fuentes': 'Qwen3 1.7B, LFM2.5 1.2B: 4 GB de memoria',
          },
          {
            Elemento: 'Modelos medios',
            'Qué dicen las fuentes': 'Qwen3 4B, Granite 4.1 3B: 8 GB de memoria',
          },
          {
            Elemento: 'El mayor listado',
            'Qué dicen las fuentes': 'Gemma 4 E2B: 12 GB (iPhone 17 Pro o Air)',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'Descargas de modelos y consultas opcionales',
          },
        ],
        note: 'Aparte de los puntos de calidad y velocidad del propio fabricante, no se publican cifras de velocidad ni de batería, así que el rendimiento en tu dispositivo es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web o la ficha de la tienda del fabricante; nada se ha probado.**',
        ],
        items: [
          '**Chat con modelos locales.** Apple Intelligence y modelos abiertos que descargas una vez; ves antes el tamaño de descarga y la memoria necesaria, y puedes borrar modelos.',
          '**Smart Groups.** Un grupo decide en el dispositivo cuál de tus modelos responde cada mensaje; crear tus propios grupos requiere Ygor Lifetime.',
          '**Adjuntos y dictado.** Se pueden adjuntar fotos y documentos (PDF, CSV, texto, Markdown), los modelos de visión pueden leer fotos y el dictado usa reconocimiento de voz en el dispositivo.',
          '**Herramientas.** Tiempo, gráficos, diagramas y búsqueda web opcional; la ficha marca algunos modelos como «Chat only», es decir, sin búsqueda web, gráficos ni lectura de archivos.',
          '**Exportación y control de datos.** Los chats se exportan como Markdown o documentos; «Delete all my data» borra todo lo que la app guardó.',
          '**My Flex.** Insignias por cada función probada, guardadas en el dispositivo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, Ygor no recopila nada: ni telemetría, ni analítica, ni informes de fallos, ni publicidad, ni seguimiento, y los prompts y conversaciones no se envían a ningún proveedor de IA.** La app se conecta para descargar modelos de Hugging Face, para preguntar a la App Store como máximo una vez al día si hay actualización (se puede desactivar) y para consultas opcionales de tiempo, búsqueda web e imágenes de Wikimedia Commons.',
          'La búsqueda web envía a Parallel Search una consulta corta que redacta el asistente, sin tu mensaje; el tiempo envía un nombre de lugar a OpenStreetMap y sus coordenadas a Open-Meteo. Los chats de versiones anteriores pueden contener respuestas de modelos en la nube, y la conexión con OpenRouter se eliminó en la versión 1.1. La web ygor.app cuenta visitas sin cookies y ofrece una lista de correo opcional.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de iPhone con iOS 26.5 o posterior** que quieren una app de chat con modelos abiertos descargables y sin cuenta, si las afirmaciones del fabricante se cumplen.',
          '**Personas que quieren elegir entre modelos** por tamaño, memoria necesaria y fabricante.',
          '**Usuarios que aceptan límites en una app gratuita:** 20 chats y 2 carpetas, o una compra única Lifetime.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El fabricante solo publica sus propios puntos de valoración y PromptQuorum no ejecutó ningún prompt.',
          '**Procesamiento en el dispositivo.** No se inspeccionó el tráfico de red; las afirmaciones proceden de la política, la web y la ficha.',
          '**Comportamiento en Mac.** La ficha y la política mencionan el Mac, la web solo describe iPhone y iPad, y PromptQuorum no ejecutó la versión de Mac.',
          '**Responsable.** La política describe a un desarrollador independiente; no se comprobó ningún registro de empresa.',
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
            'Diferencia clave': 'Modelos abiertos en el dispositivo con MLX, según su fabricante',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'App de IA local para iOS y macOS',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de código abierto para modelos locales en iOS y Android',
          },
          {
            App: '[Noema](/es/power-local-llm/noema-review)',
            Plataformas: 'iPhone, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'App de chat de IA local con una edición comunitaria de código limitada',
          },
        ],
        note: 'Los datos de los competidores cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a Ygor.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Ygor?',
            a: 'Sí, para descargarla y usarla: según la ficha, el uso gratuito incluye todos los modelos, herramientas, adjuntos, exportaciones y funciones de privacidad, con hasta 20 chats y 2 carpetas. Ygor Lifetime es una compra única dentro de la app (9,99 € en la tienda española) que quita los límites de chats y carpetas y permite crear tus propios Smart Groups.',
          },
          {
            q: '¿Envía Ygor mis chats a la nube?',
            a: 'Según su política de privacidad, no: los prompts y las conversaciones no se envían a ningún proveedor de IA. La búsqueda web opcional, el tiempo, las consultas de imágenes, las descargas de modelos y la comprobación diaria de actualizaciones sí usan internet.',
          },
          {
            q: '¿Funciona Ygor sin conexión?',
            a: 'Según la ficha, sí, una vez que hay un modelo en el dispositivo; la búsqueda web y el tiempo necesitan conexión.',
          },
          {
            q: '¿Quién hace Ygor?',
            a: 'La política de privacidad nombra a un desarrollador independiente con sede en Zúrich, Suiza. La app se llamaba antes Krugozore AI y, según la política, no tiene relación con un bot de Telegram del mismo nombre.',
          },
          {
            q: '¿Cuál es la última versión de Ygor?',
            a: 'La App Store indica la [versión 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), actualizada el 8 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Ygor es una app de chat de la App Store actualizada hace poco que, según su fabricante, ejecuta en local el modelo integrado de Apple y modelos abiertos descargados, y mantiene las conversaciones en el dispositivo. En contra, exige iOS o macOS 26.5, los modelos grandes piden de 8 a 12 GB de memoria, los modelos pequeños saben menos que los de la nube, la búsqueda web y el tiempo envían consultas cortas al exterior y ninguna afirmación de velocidad, calidad o privacidad se probó aquí. Comprueba antes tu versión de iOS y prueba un modelo pequeño con un chat no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Ygor](https://ygor.app/) — modelos y resumen del producto, comprobados el 26 de diciembre de 2026.',
          '[Ygor en la App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — versión, requisitos, precio y texto de la ficha.',
          '[Política de privacidad de Ygor](https://ygor.app/privacy) — versión 1.5, vigente desde el 7 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat de IA local para iPhone, iPad y Mac.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de IA local para iOS y macOS.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente gratuito de IA local para iOS y Android.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Avis Ygor : iOS 26.5 requis, recherche web facultative',
    seoTitle: 'Avis Ygor : iOS 26.5 requis, recherche web facultative',
    intro: 'Ygor est une application de chat de l’App Store pour iPhone, iPad et Mac qui, selon son éditeur, exécute le modèle embarqué d’Apple et des modèles ouverts téléchargés comme IA locale, sans compte. Cet avis reflète la fiche App Store, le site et la politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Selon son éditeur, Ygor propose un chat d’IA locale sur iPhone sans compte, mais exige iOS 26.5 ; web, météo et téléchargements passent par Internet.',
    twitterDescription: 'Selon son éditeur, Ygor propose un chat d’IA locale sur iPhone sans compte, mais exige iOS 26.5 ; web, météo et téléchargements passent par Internet.',
    audience: 'Les personnes qui veulent savoir ce qu’il faut pour faire tourner Ygor, quelles parties passent par Internet, ce que limite la version gratuite et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Ygor',
    targetKeywords: [
      'avis ygor',
      'application ygor',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'prix ygor lifetime',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor (version 1.6, mise à jour le 8 décembre 2026 d’après l’App Store) est une application de chat gratuite qui exige iOS ou macOS 26.5 ou plus récent et, selon son éditeur, exécute chaque modèle sur l’appareil.** D’après sa politique de confidentialité, seuls des requêtes facultatives et les téléchargements de modèles passent par Internet ; les conversations ne sont envoyées à aucun fournisseur d’IA.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi Ygor a-t-il besoin pour fonctionner ?',
        answer: 'La fiche App Store exige iOS 26.5 ou plus récent, ou macOS 26.5 ou plus récent sur un Mac équipé d’une puce Apple M1 ou plus récente. Chaque modèle téléchargeable indique aussi un besoin en mémoire, de 4 Go pour le plus petit à 12 Go pour Gemma 4 E2B, d’après le site de l’éditeur.',
        bullets: [
          'Téléchargement gratuit ; l’usage gratuit est limité à 20 conversations et 2 dossiers, et un achat unique d’Ygor Lifetime lève ces limites.',
          'Des modèles de Qwen, Liquid AI, Google, IBM et d’autres se téléchargent une fois depuis Hugging Face ; le modèle embarqué d’Apple n’exige aucun téléchargement.',
          'La recherche web, la météo et les images web sont des requêtes facultatives qui n’envoient, selon la politique, qu’une courte requête ou un nom de lieu.',
          'PromptQuorum ne l’a pas exécutée ; tout le comportement décrit ci-dessous est une déclaration de l’éditeur.',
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
        label: 'Avant d’installer Ygor',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’Ygor ?',
        anchor: 'what-is-ygor',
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
            text: 'Ygor est une application de chat de l’App Store qui, selon son éditeur, exécute le modèle embarqué d’Apple ou des modèles ouverts téléchargés directement sur votre iPhone, iPad ou Mac.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application, choisissez un modèle (celui d’Apple n’exige aucun téléchargement, les autres se téléchargent une fois) et discutez ; selon l’éditeur, les conversations restent sur l’appareil, tandis que la recherche web et la météo, facultatives, envoient de courtes requêtes.',
          },
        ],
        items: [
          'Maintenance : l’App Store indique la version 1.6, mise à jour le 8 décembre 2026 et publiée pour la première fois le 4 novembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : gratuit avec 20 conversations et 2 dossiers ; Ygor Lifetime est un achat intégré unique à 9,99 € sur l’App Store français.',
          'IA locale : des modèles de Qwen3, Liquid AI (LFM2.5), Gemma 4, IBM Granite 4.1, Ternary Bonsai et Apertus s’exécutent sur l’appareil après téléchargement, selon l’éditeur.',
          'Éditeur : un développeur indépendant basé à Zurich, en Suisse, selon la politique de confidentialité.',
          'Base : fiche App Store, site et politique de confidentialité, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Ygor. Les affirmations ci-dessous sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Ygor',
        content: '**Ygor exige iOS 26.5 ou plus récent, et plusieurs modèles demandent 8 Go de mémoire ou plus ; les appareils plus anciens ne conviendront donc peut-être qu’aux plus petits modèles.**',
        items: [
          'Ce que le site ne met pas en avant : d’après la [fiche App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), l’application exige iOS 26.5 ou plus récent (macOS 26.5 ou plus récent sur un Mac M1 ou plus récent), et la [présentation des modèles](https://ygor.app/) indique de 4 Go à 12 Go de mémoire par modèle, Gemma 4 E2B exigeant un iPhone 17 Pro ou un iPhone Air.',
          'Limites connues : selon la fiche, les petits modèles locaux sont plus lents, en savent moins que les modèles de centre de données et peuvent se tromper ; la fiche n’existe qu’en anglais ; l’usage gratuit est plafonné à 20 conversations et 2 dossiers.',
          'Prudence : d’après la [politique de confidentialité](https://ygor.app/privacy), la recherche web envoie une courte requête à Parallel Search, la météo envoie un nom de lieu à OpenStreetMap et des coordonnées à Open-Meteo, et des conversations de versions antérieures peuvent contenir des réponses de modèles cloud.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [Private LLM](/fr/power-local-llm/private-llm-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
          'Ce que cette page ajoute : prérequis, accès réseau et limites au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ygor.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'Qu’est-ce qu’Ygor ?',
        content: [
          '**Ygor est une application de chat qui, selon son éditeur, amène des modèles d’IA sur votre appareil et les y exécute, sans compte et sans serveur Ygor.** La [fiche App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) cite iPhone, iPad et Mac ; le vendeur est un développeur individuel, la catégorie est Productivité, et la politique de confidentialité précise que l’application s’appelait auparavant Krugozore AI.',
          'Le [site](https://ygor.app/) présente Apple Intelligence intégrée à partir de l’iPhone 15 Pro ainsi que des modèles ouverts d’Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML et, depuis la version 1.6, le modèle suisse Apertus. La fiche ajoute des Smart Groups qui choisissent lequel de vos modèles répond à chaque message, des pièces jointes photo et document, la dictée avec reconnaissance vocale sur l’appareil et un modèle d’image intégré, Bonsai Image 4B, sur les appareils disposant de suffisamment de mémoire.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Ygor se télécharge depuis l’App Store ; le site renvoie à la même fiche.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 ou plus récent)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche (macOS 26.5 ou plus récent, Apple M1 ou plus récent)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ygor.app](https://ygor.app/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            Option: 'Ygor Lifetime',
            'Comment l’obtenir': 'Achat intégré, 9,99 € sur l’App Store français',
          },
        ],
        note: 'Version examinée : 1.6, mise à jour le 8 décembre 2026 d’après la requête App Store, soit la dernière mise à jour en amont au moment de la vérification. L’application pèse environ 38 Mo ; les modèles se téléchargent séparément, de 663 Mo à 3,58 Go chacun d’après le site. Classification 16+. PromptQuorum ne l’a ni installée ni exécutée.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Il faut iOS 26.5 ou plus récent, et le modèle choisi détermine la mémoire utilisée.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 26.5 ou plus récent',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 26.5 ou plus récent, Apple M1 ou plus récent',
          },
          {
            'Élément': 'Modèle Apple Intelligence',
            'Ce que disent les sources': 'iPhone 15 Pro ou plus récent, Apple Intelligence activée',
          },
          {
            'Élément': 'Petits modèles',
            'Ce que disent les sources': 'Qwen3 1.7B, LFM2.5 1.2B : 4 Go de mémoire',
          },
          {
            'Élément': 'Modèles moyens',
            'Ce que disent les sources': 'Qwen3 4B, Granite 4.1 3B : 8 Go de mémoire',
          },
          {
            'Élément': 'Plus gros listé',
            'Ce que disent les sources': 'Gemma 4 E2B : 12 Go (iPhone 17 Pro ou Air)',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Téléchargements de modèles et requêtes facultatives',
          },
        ],
        note: 'Hors les pastilles de qualité et de vitesse de l’éditeur lui-même, aucun chiffre de vitesse ou d’autonomie n’est publié ; les performances sur votre appareil sont donc inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site ou de la fiche du store de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat avec des modèles locaux.** Apple Intelligence et des modèles ouverts téléchargés une fois ; vous voyez d’abord la taille du téléchargement et la mémoire requise, et pouvez supprimer des modèles.',
          '**Smart Groups.** Un groupe décide sur l’appareil lequel de vos modèles répond à chaque message ; créer vos propres groupes exige Ygor Lifetime.',
          '**Pièces jointes et dictée.** Photos et documents (PDF, CSV, texte, Markdown) peuvent être joints, les modèles de vision peuvent lire les photos, et la dictée utilise la reconnaissance vocale de l’appareil.',
          '**Outils.** Météo, graphiques, diagrammes et recherche web facultative ; la fiche marque certains modèles « Chat only », c’est-à-dire sans recherche web, graphiques ni lecture de fichiers.',
          '**Export et maîtrise des données.** Les conversations s’exportent en Markdown ou en documents ; « Delete all my data » efface tout ce que l’application a stocké.',
          '**My Flex.** Des badges pour chaque fonction essayée, conservés sur l’appareil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**D’après sa politique de confidentialité, Ygor ne collecte rien : ni télémétrie, ni analyse, ni rapport de plantage, ni publicité, ni suivi, et les invites et conversations ne sont envoyées à aucun fournisseur d’IA.** L’application se connecte pour télécharger des modèles depuis Hugging Face, pour demander à l’App Store au plus une fois par jour s’il existe une mise à jour (désactivable) et pour des requêtes facultatives de météo, de recherche web et d’images Wikimedia Commons.',
          'La recherche web envoie à Parallel Search une courte requête rédigée par l’assistant, sans votre message ; la météo envoie un nom de lieu à OpenStreetMap et ses coordonnées à Open-Meteo. Des conversations de versions antérieures peuvent contenir des réponses de modèles cloud, et une connexion à OpenRouter a été retirée dans la version 1.1. Le site ygor.app compte les pages vues sans cookies et propose une liste e-mail facultative.',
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
          '**Les propriétaires d’iPhone sous iOS 26.5 ou plus récent** qui veulent une application de chat avec des modèles ouverts téléchargeables et sans compte, si les déclarations de l’éditeur se vérifient.',
          '**Les personnes qui veulent choisir entre plusieurs modèles** selon la taille, la mémoire requise et le fabricant.',
          '**Les utilisateurs qui acceptent des limites pour une application gratuite :** 20 conversations et 2 dossiers, ou un achat unique Lifetime.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** L’éditeur ne publie que ses propres pastilles d’évaluation, et PromptQuorum n’a exécuté aucune invite.',
          '**Traitement sur l’appareil.** Le trafic réseau n’a pas été inspecté ; les affirmations viennent de la politique, du site et de la fiche.',
          '**Comportement sur Mac.** La fiche et la politique citent le Mac, le site ne décrit que l’iPhone et l’iPad, et PromptQuorum n’a pas exécuté la version Mac.',
          '**Exploitant.** La politique décrit un développeur indépendant ; aucune immatriculation d’entreprise n’a été vérifiée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'Modèles ouverts sur l’appareil via MLX, selon son éditeur',
          },
          {
            App: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence clé': 'Application d’IA locale pour iOS et macOS',
          },
          {
            App: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Client open source pour modèles locaux sur iOS et Android',
          },
          {
            App: '[Noema](/fr/power-local-llm/noema-review)',
            Plateformes: 'iPhone, Mac',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'Application de chat d’IA locale avec une édition communautaire à code limité',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à Ygor.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ygor est-il gratuit ?',
            a: 'Oui, pour le télécharger et l’utiliser : selon la fiche, l’usage gratuit comprend chaque modèle, chaque outil, les pièces jointes, l’export et les fonctions de confidentialité, avec jusqu’à 20 conversations et 2 dossiers. Ygor Lifetime est un achat intégré unique (9,99 € sur l’App Store français) qui lève les limites de conversations et de dossiers et permet de créer ses propres Smart Groups.',
          },
          {
            q: 'Ygor envoie-t-il mes conversations dans le cloud ?',
            a: 'D’après sa politique de confidentialité, non : les invites et conversations ne sont envoyées à aucun fournisseur d’IA. La recherche web, la météo, les requêtes d’images, les téléchargements de modèles et la vérification quotidienne des mises à jour, facultatifs ou non, utilisent Internet.',
          },
          {
            q: 'Ygor fonctionne-t-il hors ligne ?',
            a: 'Selon la fiche, oui, dès qu’un modèle est sur l’appareil ; la recherche web et la météo exigent une connexion.',
          },
          {
            q: 'Qui est derrière Ygor ?',
            a: 'La politique de confidentialité cite un développeur indépendant basé à Zurich, en Suisse. L’application s’appelait auparavant Krugozore AI et n’a, selon la politique, aucun lien avec un bot Telegram du même nom.',
          },
          {
            q: 'Quelle est la dernière version d’Ygor ?',
            a: 'L’App Store indique la [version 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), mise à jour le 8 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ygor est une application de chat de l’App Store mise à jour récemment qui, selon son éditeur, exécute localement le modèle embarqué d’Apple et des modèles ouverts téléchargés, et garde les conversations sur l’appareil. En contrepartie, elle exige iOS ou macOS 26.5, les gros modèles demandent de 8 à 12 Go de mémoire, les petits modèles en savent moins que les modèles cloud, la recherche web et la météo envoient de courtes requêtes vers l’extérieur, et aucune affirmation de vitesse, de qualité ou de confidentialité n’a été testée ici. Vérifiez d’abord votre version d’iOS, puis essayez un petit modèle sur une conversation non sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’Ygor](https://ygor.app/) — modèles et présentation, vérifiés le 26 décembre 2026.',
          '[Ygor sur l’App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — version, prérequis, prix et texte de la fiche.',
          '[Politique de confidentialité d’Ygor](https://ygor.app/privacy) — version 1.5, en vigueur le 7 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une application de chat d’IA locale pour iPhone, iPad et Mac.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application d’IA locale pour iOS et macOS.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client d’IA locale gratuit pour iOS et Android.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Ygorレビュー：iOS 26.5が必須、Web検索は任意',
    seoTitle: 'Ygorレビュー：iOS 26.5が必須、Web検索は任意',
    intro: 'Ygorは、iPhone、iPad、Mac向けのApp Storeチャットアプリで、開発元によると、AppleのオンデバイスモデルとダウンロードしたオープンモデルをローカルAIとして実行し、アカウントは不要です。このレビューは2026年12月26日に確認したApp Storeの掲載内容、公式サイト、プライバシーポリシーに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Ygorは開発元によればアカウント不要でiPhone上のローカルAIチャットを動かしますが、iOS 26.5が必要で、Web検索や天気、モデル取得は通信します。価格と制限を解説します。',
    twitterDescription: 'Ygorは開発元によればアカウント不要でiPhone上のローカルAIチャットを動かしますが、iOS 26.5が必要で、Web検索や天気、モデル取得は通信します。価格と制限を解説します。',
    audience: 'Ygorの動作条件、通信が発生する部分、無料版の制限、情報源が確認していない主張を知りたい方向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ygor レビュー',
    targetKeywords: [
      'ygor レビュー',
      'ygor アプリ',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'ygor lifetime 価格',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor（バージョン1.6、App Storeでは2026年12月8日に更新）はiOSまたはmacOS 26.5以降を必要とする無料のチャットアプリで、開発元によるとすべてのモデルを端末上で実行します。** プライバシーポリシーによれば、任意の問い合わせとモデルの取得だけがインターネットを使い、チャットはどのAI事業者にも送られません。',
    quickAnswerTop: {
      ja: {
        question: 'Ygorの動作には何が必要ですか？',
        answer: 'App Storeの掲載では、iOS 26.5以降、またはApple M1以降のチップを搭載したMacでmacOS 26.5以降が必要です。ダウンロードできる各モデルにも必要メモリが示されており、公式サイトでは最小で4 GB、Gemma 4 E2Bで12 GBです。',
        bullets: [
          'ダウンロードは無料で、無料の範囲は20チャットと2フォルダまで、買い切りのYgor Lifetimeでその上限が外れます。',
          'Qwen、Liquid AI、Google、IBMなどのモデルはHugging Faceから一度ダウンロードします。Appleの組み込みモデルはダウンロード不要です。',
          'Web検索、天気、Web画像は任意の問い合わせで、ポリシーによれば短い検索語か地名だけを送ります。',
          'PromptQuorumは実行しておらず、以下の動作はすべて開発元の説明です。',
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
        label: 'Ygorをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Ygorとは？',
        anchor: 'what-is-ygor',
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
            text: 'Ygorは、開発元によるとAppleのオンデバイスモデルまたはダウンロードしたオープンモデルをiPhone、iPad、Mac上で直接実行するApp Storeのチャットアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールしてモデルを選び（Appleのモデルはダウンロード不要、他は一度ダウンロード）、チャットします。開発元によると会話は端末内にとどまり、任意のWeb検索と天気は短い問い合わせを送ります。',
          },
        ],
        items: [
          'メンテナンス：App Storeではバージョン1.6が2026年12月8日に更新され、初公開は2026年11月4日です。更新停止の警告は該当しません。',
          '価格：無料で20チャットと2フォルダまで。Ygor Lifetimeは日本のストアで¥1,500のアプリ内課金（買い切り）です。',
          'ローカルAI：Qwen3、Liquid AIのLFM2.5、Gemma 4、IBM Granite 4.1、Ternary Bonsai、Apertusのモデルが、ダウンロード後に端末上で動くと開発元は説明しています。',
          '開発元：プライバシーポリシーではスイスのチューリッヒを拠点とする個人開発者とされています。',
          '根拠：2026年12月26日に確認したApp Storeの掲載内容、サイト、プライバシーポリシーで、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはYgorをインストールも実行も計測もしていません。以下の速度、品質、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ygorをインストールする前に',
        content: '**YgorはiOS 26.5以降が必要で、複数のモデルが8 GB以上のメモリを要するため、古い端末では最小のモデルしか載らない場合があります。**',
        items: [
          'サイトが前面に出していない点：[App Storeの掲載](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)ではiOS 26.5以降（MacではM1以降でmacOS 26.5以降）が必要とされ、[モデル一覧](https://ygor.app/)にはモデルごとに4 GBから12 GBのメモリが示され、Gemma 4 E2BにはiPhone 17 ProまたはiPhone Airが必要です。',
          '既知の制限：掲載によると、小さなローカルモデルはデータセンターのモデルより遅く、知識も少なく、間違うことがあります。掲載は英語のみで、無料の範囲は20チャットと2フォルダまでです。',
          '注意点：[プライバシーポリシー](https://ygor.app/privacy)によると、Web検索は短い検索語をParallel Searchへ、天気は地名をOpenStreetMapへ、座標をOpen-Meteoへ送り、以前のバージョンのチャットにはクラウドモデルの返信が含まれている場合があります。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)。',
          'このページが加えるもの：動作条件、通信先、制限を一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはYgorをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'Ygorとは？',
        content: [
          '**Ygorは、開発元によるとAIモデルを端末に持ち込んでそこで実行するチャットアプリで、アカウントもYgorのサーバーもありません。** [App Storeの掲載](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)にはiPhone、iPad、Macが挙げられ、販売者は個人開発者、カテゴリは仕事効率化で、プライバシーポリシーによればアプリの旧名はKrugozore AIです。',
          '[公式サイト](https://ygor.app/)には、iPhone 15 Pro以降に組み込まれたApple Intelligenceと、Alibaba Cloud、Liquid AI、Google DeepMind、IBM、Prism MLのオープンモデル、そしてバージョン1.6から加わったスイスのApertusが示されています。掲載には、メッセージごとにどのモデルが答えるかを選ぶSmart Groups、写真や書類の添付、端末上の音声認識による音声入力、十分なメモリがある端末向けの画像モデルBonsai Image 4Bも書かれています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**YgorはApp Storeから入手します。公式サイトも同じ掲載にリンクしています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '入手方法': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)（iOS 26.5以降）',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じ掲載（macOS 26.5以降、Apple M1以降）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[ygor.app](https://ygor.app/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            '項目': 'Ygor Lifetime',
            '入手方法': 'アプリ内課金、日本のストアで¥1,500',
          },
        ],
        note: '確認したバージョン：1.6で、App Storeの照会では2026年12月8日に更新されており、確認時点で最新のアップストリーム更新です。アプリ本体は約38 MBで、モデルは別に取得し、サイトによれば1つあたり663 MBから3.58 GBです。年齢区分は16+です。PromptQuorumはインストールも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**iOS 26.5以降が必要で、選ぶモデルによって使用メモリが決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '情報源の記載': 'iOS 26.5以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 26.5以降、Apple M1以降',
          },
          {
            '項目': 'Apple Intelligenceモデル',
            '情報源の記載': 'Apple IntelligenceをオンにしたiPhone 15 Pro以降',
          },
          {
            '項目': '小型モデル',
            '情報源の記載': 'Qwen3 1.7B、LFM2.5 1.2B：メモリ4 GB',
          },
          {
            '項目': '中型モデル',
            '情報源の記載': 'Qwen3 4B、Granite 4.1 3B：メモリ8 GB',
          },
          {
            '項目': '掲載中で最大',
            '情報源の記載': 'Gemma 4 E2B：12 GB（iPhone 17 ProまたはAir）',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'モデルの取得と任意の問い合わせ',
          },
        ],
        note: '開発元自身の品質・速度の目安以外に速度やバッテリーの数値は公開されておらず、お使いの端末での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のサイトまたはストア掲載に基づく内容で、検証はしていません。**',
        ],
        items: [
          '**ローカルモデルとのチャット。** Apple Intelligenceと、一度ダウンロードするオープンモデルを使えます。ダウンロード前にサイズと必要メモリが表示され、モデルは削除できます。',
          '**Smart Groups。** グループが端末上でメッセージごとにどのモデルが答えるかを決めます。独自のグループにはYgor Lifetimeが必要です。',
          '**添付と音声入力。** 写真や書類（PDF、CSV、テキスト、Markdown）を添付でき、ビジョンモデルは写真を読め、音声入力は端末上の音声認識を使います。',
          '**ツール。** 天気、グラフ、図、任意のWeb検索があり、掲載では一部のモデルに「Chat only」と表示され、Web検索、グラフ作成、ファイル読み取りはできません。',
          '**書き出しとデータ管理。** チャットはMarkdownや書類として書き出せ、「Delete all my data」でアプリが保存した内容をすべて消去します。',
          '**My Flex。** 試した機能ごとのバッジで、端末内に保存されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、Ygorは何も収集せず、テレメトリー、解析、クラッシュレポート、広告、トラッキングはなく、プロンプトや会話はどのAI事業者にも送られません。** アプリが通信するのは、Hugging Faceからのモデル取得、App Storeへの更新確認（1日1回まで、オフにできます）、天気、Web検索、Wikimedia Commonsの画像の任意の問い合わせです。',
          'Web検索はアシスタントが作った短い検索語をあなたのメッセージなしでParallel Searchへ送り、天気は地名をOpenStreetMapへ、その座標をOpen-Meteoへ送ります。以前のバージョンのチャットにはクラウドモデルの返信が含まれている場合があり、OpenRouterへの接続はバージョン1.1で削除されました。ygor.appはCookieなしでページ閲覧数を数え、任意のメールリストを運営しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iOS 26.5以降のiPhoneを持つ人**で、開発元の説明どおりなら、アカウント不要でダウンロード型のオープンモデルを使うチャットアプリがほしい方。',
          '**モデルを選びたい人**で、サイズ、必要メモリ、開発元で選びたい方。',
          '**無料アプリの制限を受け入れられる人**で、20チャットと2フォルダ、または買い切りのLifetimeでよい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 開発元は自前の評価ドットしか公開しておらず、PromptQuorumもプロンプトを実行していません。',
          '**端末上での処理。** ネットワーク通信は検査しておらず、記述はポリシー、サイト、掲載に基づきます。',
          '**Macでの動作。** 掲載とポリシーはMacに触れていますが、サイトの説明はiPhoneとiPadのみで、PromptQuorumはMac版を実行していません。',
          '**運営者。** ポリシーは個人開発者としており、事業者登録は確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '無料／クローズドソース',
            '主な違い': '開発元によるとMLXで端末上にオープンモデルを実行',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応OS': 'iPhone、Mac',
            '料金／ライセンス': '有料／クローズドソース',
            '主な違い': 'iOSとmacOS向けのローカルAIアプリ',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応OS': 'iPhone、Android',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'iOSとAndroidでローカルモデルを使うオープンソースのクライアント',
          },
          {
            'アプリ': '[Noema](/ja/power-local-llm/noema-review)',
            '対応OS': 'iPhone、Mac',
            '料金／ライセンス': '無料／クローズドソース',
            '主な違い': '限定的なコミュニティ版ソースを持つローカルAIチャットアプリ',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の料金、ライセンス、対応OSは各掲載ページでご確認ください。Ygorと比較して検証したものはありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ygorは無料ですか？',
            a: 'はい、ダウンロードも利用も無料です。掲載によれば無料の範囲にもすべてのモデル、ツール、添付、書き出し、プライバシー機能が含まれ、上限は20チャットと2フォルダです。Ygor Lifetimeは日本のストアで¥1,500の買い切りのアプリ内課金で、チャットとフォルダの上限をなくし、独自のSmart Groupsを作れるようにします。',
          },
          {
            q: 'Ygorは私のチャットをクラウドに送りますか？',
            a: 'プライバシーポリシーによれば、いいえ。プロンプトや会話はどのAI事業者にも送られません。任意のWeb検索、天気、画像の問い合わせ、モデルの取得、1日1回の更新確認はインターネットを使います。',
          },
          {
            q: 'Ygorはオフラインで動きますか？',
            a: '掲載によれば、モデルが端末に入ればオフラインでもチャットできます。Web検索と天気には接続が必要です。',
          },
          {
            q: 'Ygorを作っているのは誰ですか？',
            a: 'プライバシーポリシーは、スイスのチューリッヒを拠点とする個人開発者を挙げています。アプリの旧名はKrugozore AIで、ポリシーによれば同名のTelegramボットとは無関係です。',
          },
          {
            q: 'Ygorの最新バージョンは？',
            a: 'App Storeには[バージョン1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)が2026年12月8日に更新と表示されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Ygorは最近更新されたApp Storeのチャットアプリで、開発元によるとAppleのオンデバイスモデルとダウンロードしたオープンモデルをローカルで実行し、会話を端末内にとどめます。一方で、iOSまたはmacOS 26.5が必要で、大きなモデルは8〜12 GBのメモリを要し、小さなモデルはクラウドモデルより知識が少なく、Web検索と天気は短い問い合わせを外部へ送り、速度、品質、プライバシーの主張はここでは検証していません。まずiOSのバージョンを確認し、機密性のないチャットで小さなモデルを試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Ygor公式サイト](https://ygor.app/) — モデルと製品概要、2026年12月26日に確認。',
          '[App StoreのYgor](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — バージョン、要件、価格、掲載文。',
          '[Ygorプライバシーポリシー](https://ygor.app/privacy) — バージョン1.5、2026年12月7日施行。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのローカルAIチャットアプリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iOSとmacOS向けのローカルAIアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料のローカルAIクライアント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Análise do Ygor: exige iOS 26.5, busca na web opcional',
    seoTitle: 'Análise do Ygor: exige iOS 26.5, busca na web opcional',
    intro: 'O Ygor é um app de chat da App Store para iPhone, iPad e Mac que, segundo o fabricante, executa o modelo embutido da Apple e modelos abertos baixados como IA local, sem conta. Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'Segundo o fabricante, o Ygor oferece chat de IA local no iPhone sem conta, mas exige iOS 26.5, e a busca na web, o clima e os downloads usam a internet.',
    twitterDescription: 'Segundo o fabricante, o Ygor oferece chat de IA local no iPhone sem conta, mas exige iOS 26.5, e a busca na web, o clima e os downloads usam a internet.',
    audience: 'Pessoas que querem saber o que o Ygor precisa para rodar, quais partes vão à internet, o que a versão gratuita limita e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Ygor',
    targetKeywords: [
      'análise ygor',
      'app ygor',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'preço ygor lifetime',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Ygor (versão 1.6, atualizada em 8 de dezembro de 2026 segundo a App Store) é um app de chat gratuito que exige iOS ou macOS 26.5 ou mais recente e, segundo o fabricante, executa cada modelo no dispositivo.** Segundo a política de privacidade, só consultas opcionais e downloads de modelos usam a internet; os chats não são enviados a nenhum provedor de IA.',
    quickAnswerTop: {
      pt: {
        question: 'O que o Ygor precisa para rodar?',
        answer: 'Segundo a página da App Store, iOS 26.5 ou mais recente, ou macOS 26.5 ou mais recente em um Mac com chip Apple M1 ou mais novo. Cada modelo baixável também indica uma necessidade de memória, de 4 GB no menor a 12 GB no Gemma 4 E2B, segundo o site do fabricante.',
        bullets: [
          'Download gratuito; o uso grátis é limitado a 20 chats e 2 pastas, e uma compra única do Ygor Lifetime remove esses limites.',
          'Modelos da Qwen, Liquid AI, Google, IBM e outros são baixados uma vez do Hugging Face; o modelo embutido da Apple não precisa de download.',
          'Busca na web, clima e imagens da web são consultas opcionais que, segundo a política, enviam apenas uma consulta curta ou o nome de um lugar.',
          'A PromptQuorum não o executou; todo o comportamento descrito abaixo é declaração do fabricante.',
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
        label: 'Antes de instalar o Ygor',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Ygor?',
        anchor: 'what-is-ygor',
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
            text: 'O Ygor é um app de chat da App Store que, segundo o fabricante, executa o modelo embutido da Apple ou modelos abertos baixados diretamente no seu iPhone, iPad ou Mac.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, escolhe um modelo (o da Apple não precisa de download, os outros são baixados uma vez) e conversa; segundo o fabricante, as conversas ficam no dispositivo, enquanto a busca na web e o clima, opcionais, enviam consultas curtas.',
          },
        ],
        items: [
          'Manutenção: a App Store mostra a versão 1.6, atualizada em 8 de dezembro de 2026 e lançada pela primeira vez em 4 de novembro de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Preço: grátis com 20 chats e 2 pastas; o Ygor Lifetime é uma compra única no app por R$ 59,90 na loja brasileira.',
          'IA local: modelos da Qwen3, Liquid AI (LFM2.5), Gemma 4, IBM Granite 4.1, Ternary Bonsai e Apertus rodam no dispositivo depois do download, segundo o fabricante.',
          'Fabricante: um desenvolvedor independente com sede em Zurique, Suíça, segundo a política de privacidade.',
          'Base: página da App Store, site e política de privacidade, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Ygor. As afirmações abaixo sobre velocidade, qualidade e privacidade são do fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Ygor',
        content: '**O Ygor exige iOS 26.5 ou mais recente, e vários modelos precisam de 8 GB de memória ou mais; dispositivos mais antigos podem comportar só os menores.**',
        items: [
          'O que o site não destaca: segundo a [página da App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), o app exige iOS 26.5 ou mais recente (macOS 26.5 ou mais recente em um Mac com M1 ou mais novo), e a [lista de modelos](https://ygor.app/) indica de 4 GB a 12 GB de memória por modelo; o Gemma 4 E2B pede um iPhone 17 Pro ou iPhone Air.',
          'Limites conhecidos: segundo a página, modelos locais pequenos são mais lentos, sabem menos que os de data centers e podem errar; a página está só em inglês; o uso gratuito é limitado a 20 chats e 2 pastas.',
          'Cuidado: segundo a [política de privacidade](https://ygor.app/privacy), a busca na web envia uma consulta curta ao Parallel Search, o clima envia um nome de lugar ao OpenStreetMap e coordenadas ao Open-Meteo, e chats de versões anteriores podem conter respostas de modelos na nuvem.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [Private LLM](/pt/power-local-llm/private-llm-review) ou [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
          'O que esta página acrescenta: requisitos, acessos à rede e limites em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ygor.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'O que é o Ygor?',
        content: [
          '**O Ygor é um app de chat que, segundo o fabricante, leva modelos de IA para o seu dispositivo e os executa lá, sem conta e sem servidor do Ygor.** A [página da App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) cita iPhone, iPad e Mac; o vendedor é um desenvolvedor individual, a categoria é Produtividade, e a política de privacidade diz que o app antes se chamava Krugozore AI.',
          'O [site](https://ygor.app/) mostra a Apple Intelligence embutida a partir do iPhone 15 Pro e modelos abertos da Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML e, desde a versão 1.6, o suíço Apertus. A página acrescenta Smart Groups que escolhem qual dos seus modelos responde a cada mensagem, anexos de fotos e documentos, ditado com reconhecimento de voz no dispositivo e um modelo de imagem embutido, o Bonsai Image 4B, em dispositivos com memória suficiente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Ygor é baixado pela App Store; o site aponta para a mesma página.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 ou mais recente)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Mesma página (macOS 26.5 ou mais recente, Apple M1 ou mais novo)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[ygor.app](https://ygor.app/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            'Opção': 'Ygor Lifetime',
            'Como obter': 'Compra no app, R$ 59,90 na loja brasileira',
          },
        ],
        note: 'Versão analisada: 1.6, atualizada em 8 de dezembro de 2026 segundo a consulta à App Store, a atualização mais recente do projeto no momento da verificação. O app tem cerca de 38 MB; os modelos são baixados à parte, de 663 MB a 3,58 GB cada, segundo o site. Classificação etária 16+. A PromptQuorum não o instalou nem executou.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**Você precisa de iOS 26.5 ou mais recente, e o modelo escolhido define a memória usada.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS 26.5 ou mais recente',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 26.5 ou mais recente, Apple M1 ou mais novo',
          },
          {
            Item: 'Modelo Apple Intelligence',
            'O que as fontes dizem': 'iPhone 15 Pro ou mais recente com Apple Intelligence ativada',
          },
          {
            Item: 'Modelos pequenos',
            'O que as fontes dizem': 'Qwen3 1.7B, LFM2.5 1.2B: 4 GB de memória',
          },
          {
            Item: 'Modelos médios',
            'O que as fontes dizem': 'Qwen3 4B, Granite 4.1 3B: 8 GB de memória',
          },
          {
            Item: 'O maior listado',
            'O que as fontes dizem': 'Gemma 4 E2B: 12 GB (iPhone 17 Pro ou Air)',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Downloads de modelos e consultas opcionais',
          },
        ],
        note: 'Além dos pontos de qualidade e velocidade do próprio fabricante, não há números publicados de velocidade ou bateria, então o desempenho no seu dispositivo é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da página da loja do fabricante; nenhum foi testado.**',
        ],
        items: [
          '**Chat com modelos locais.** Apple Intelligence e modelos abertos baixados uma vez; você vê antes o tamanho do download e a memória necessária e pode apagar modelos.',
          '**Smart Groups.** Um grupo decide no dispositivo qual dos seus modelos responde a cada mensagem; criar seus próprios grupos exige o Ygor Lifetime.',
          '**Anexos e ditado.** É possível anexar fotos e documentos (PDF, CSV, texto, Markdown), modelos de visão podem ler fotos e o ditado usa reconhecimento de voz no dispositivo.',
          '**Ferramentas.** Clima, gráficos, diagramas e busca na web opcional; a página marca alguns modelos como “Chat only”, ou seja, sem busca na web, gráficos ou leitura de arquivos.',
          '**Exportação e controle de dados.** Os chats são exportados em Markdown ou documentos; “Delete all my data” apaga tudo que o app guardou.',
          '**My Flex.** Selos por cada recurso experimentado, guardados no dispositivo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Ygor não coleta nada: nem telemetria, análise, relatórios de falhas, publicidade ou rastreamento, e prompts e conversas não são enviados a nenhum provedor de IA.** O app se conecta para baixar modelos do Hugging Face, para perguntar à App Store no máximo uma vez por dia se há atualização (pode ser desligado) e para consultas opcionais de clima, busca na web e imagens do Wikimedia Commons.',
          'A busca na web envia ao Parallel Search uma consulta curta escrita pelo assistente, sem a sua mensagem; o clima envia um nome de lugar ao OpenStreetMap e suas coordenadas ao Open-Meteo. Chats de versões anteriores podem conter respostas de modelos na nuvem, e a conexão com o OpenRouter foi removida na versão 1.1. O site ygor.app conta visitas sem cookies e tem uma lista de e-mail opcional.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone com iOS 26.5 ou mais recente** que querem um app de chat com modelos abertos baixáveis e sem conta, se as declarações do fabricante se confirmarem.',
          '**Pessoas que querem escolher entre modelos** por tamanho, memória necessária e fabricante.',
          '**Usuários que aceitam limites em um app gratuito:** 20 chats e 2 pastas, ou uma compra única Lifetime.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O fabricante publica só os próprios pontos de avaliação e a PromptQuorum não executou nenhum prompt.',
          '**Processamento no dispositivo.** O tráfego de rede não foi inspecionado; as afirmações vêm da política, do site e da página.',
          '**Comportamento no Mac.** A página e a política citam o Mac, o site descreve só iPhone e iPad, e a PromptQuorum não executou a versão para Mac.',
          '**Responsável.** A política descreve um desenvolvedor independente; nenhum registro de empresa foi verificado.',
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
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'Modelos abertos no dispositivo via MLX, segundo o fabricante',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'App de IA local para iOS e macOS',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente de código aberto para modelos locais em iOS e Android',
          },
          {
            App: '[Noema](/pt/power-local-llm/noema-review)',
            Plataformas: 'iPhone, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'App de chat de IA local com edição comunitária de código limitada',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o Ygor.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ygor é gratuito?',
            a: 'Sim, para baixar e usar: segundo a página, o uso gratuito inclui todos os modelos, ferramentas, anexos, exportações e recursos de privacidade, com até 20 chats e 2 pastas. O Ygor Lifetime é uma compra única no app (R$ 59,90 na loja brasileira) que remove os limites de chats e pastas e permite criar seus próprios Smart Groups.',
          },
          {
            q: 'O Ygor envia meus chats para a nuvem?',
            a: 'Segundo a política de privacidade, não: prompts e conversas não são enviados a nenhum provedor de IA. A busca opcional na web, o clima, as consultas de imagens, os downloads de modelos e a verificação diária de atualizações usam a internet.',
          },
          {
            q: 'O Ygor funciona offline?',
            a: 'Segundo a página, sim, depois que um modelo está no dispositivo; a busca na web e o clima precisam de conexão.',
          },
          {
            q: 'Quem faz o Ygor?',
            a: 'A política de privacidade cita um desenvolvedor independente com sede em Zurique, Suíça. O app antes se chamava Krugozore AI e, segundo a política, não tem relação com um bot do Telegram de mesmo nome.',
          },
          {
            q: 'Qual é a versão mais recente do Ygor?',
            a: 'A App Store mostra a [versão 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198), atualizada em 8 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Ygor é um app de chat da App Store atualizado há pouco que, segundo o fabricante, executa localmente o modelo embutido da Apple e modelos abertos baixados e mantém as conversas no dispositivo. Em contrapartida, exige iOS ou macOS 26.5, modelos maiores pedem de 8 a 12 GB de memória, modelos pequenos sabem menos que os da nuvem, a busca na web e o clima enviam consultas curtas para fora e nenhuma afirmação de velocidade, qualidade ou privacidade foi testada aqui. Confira antes sua versão do iOS e experimente um modelo pequeno em um chat sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Ygor](https://ygor.app/) — modelos e resumo do produto, verificados em 26 de dezembro de 2026.',
          '[Ygor na App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — versão, requisitos, preço e texto da página.',
          '[Política de privacidade do Ygor](https://ygor.app/privacy) — versão 1.5, em vigor desde 7 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat de IA local para iPhone, iPad e Mac.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app de IA local para iOS e macOS.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente gratuito de IA local para iOS e Android.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Ygor: يتطلب iOS 26.5 والبحث على الويب اختياري',
    seoTitle: 'مراجعة Ygor: يتطلب iOS 26.5 والبحث على الويب اختياري',
    intro: 'Ygor تطبيق دردشة في App Store لأجهزة iPhone وiPad وMac يقول مطوّره إنه يشغّل نموذج Apple على الجهاز ونماذج مفتوحة منزَّلة كذكاء اصطناعي محلي دون حساب. تعكس هذه المراجعة صفحة التطبيق في App Store وموقعه وسياسة الخصوصية كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'بحسب مطوّره، يشغّل Ygor دردشة ذكاء اصطناعي محلي على iPhone دون حساب، لكنه يتطلب iOS 26.5، ويستخدم البحث على الويب والطقس وتنزيل النماذج الإنترنت.',
    twitterDescription: 'بحسب مطوّره، يشغّل Ygor دردشة ذكاء اصطناعي محلي على iPhone دون حساب، لكنه يتطلب iOS 26.5، ويستخدم البحث على الويب والطقس وتنزيل النماذج الإنترنت.',
    audience: 'من يريد معرفة ما يحتاجه Ygor ليعمل، وأي أجزائه تتصل بالإنترنت، وما تقيّده النسخة المجانية، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Ygor',
    targetKeywords: [
      'مراجعة ygor',
      'تطبيق ygor',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'سعر ygor lifetime',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor (الإصدار 1.6، المعروض في App Store كمحدَّث في 8 ديسمبر 2026) تطبيق دردشة مجاني يتطلب iOS أو macOS 26.5 أو أحدث، ويقول مطوّره إنه يشغّل كل نموذج على الجهاز.** وبحسب سياسة الخصوصية، لا يستخدم الإنترنت سوى الاستعلامات الاختيارية وتنزيل النماذج؛ ولا تُرسل المحادثات إلى أي مزوّد ذكاء اصطناعي.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي يحتاجه Ygor ليعمل؟',
        answer: 'بحسب صفحة App Store: iOS 26.5 أو أحدث، أو macOS 26.5 أو أحدث على جهاز Mac بشريحة Apple M1 أو أحدث. ويذكر كل نموذج قابل للتنزيل حاجته من الذاكرة، من 4 GB لأصغرها إلى 12 GB لـ Gemma 4 E2B بحسب موقع المطوّر.',
        bullets: [
          'تنزيل مجاني؛ الاستخدام المجاني محدود بـ 20 محادثة ومجلدين، وشراء Ygor Lifetime لمرة واحدة يزيل هذه الحدود.',
          'تُنزَّل نماذج Qwen وLiquid AI وGoogle وIBM وغيرها مرة واحدة من Hugging Face؛ أما نموذج Apple المدمج فلا يحتاج إلى تنزيل.',
          'البحث على الويب والطقس وصور الويب استعلامات اختيارية ترسل، بحسب السياسة، عبارة بحث قصيرة أو اسم مكان فقط.',
          'لم تشغّله PromptQuorum؛ وكل سلوك موصوف أدناه هو ادعاء المطوّر.',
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
        label: 'قبل تثبيت Ygor',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Ygor؟',
        anchor: 'what-is-ygor',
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
            text: 'Ygor تطبيق دردشة في App Store يشغّل، بحسب مطوّره، نموذج Apple على الجهاز أو نماذج مفتوحة تنزّلها مباشرة على iPhone أو iPad أو Mac.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتختار نموذجًا (نموذج Apple لا يحتاج إلى تنزيل والبقية تُنزَّل مرة واحدة) ثم تدردش؛ وبحسب المطوّر تبقى المحادثات على الجهاز، بينما ترسل ميزتا البحث على الويب والطقس الاختياريتان استعلامات قصيرة.',
          },
        ],
        items: [
          'الصيانة: يعرض App Store الإصدار 1.6 المحدَّث في 8 ديسمبر 2026 والذي صدر أول مرة في 4 نوفمبر 2026؛ ولا ينطبق تحذير المشروع القديم.',
          'السعر: مجاني مع 20 محادثة ومجلدين؛ و Ygor Lifetime عملية شراء داخل التطبيق لمرة واحدة بسعر $9.99 في متجر الولايات المتحدة.',
          'الذكاء الاصطناعي المحلي: تعمل نماذج Qwen3 وLiquid AI LFM2.5 وGemma 4 وIBM Granite 4.1 وTernary Bonsai وApertus على الجهاز بعد التنزيل بحسب المطوّر.',
          'المطوّر: مطوّر مستقل مقره زيورخ في سويسرا، بحسب سياسة الخصوصية.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية كما قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Ygor ولم تشغّله ولم تقِسه. والعبارات الواردة أدناه عن السرعة والجودة والخصوصية هي عبارات المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Ygor',
        content: '**يتطلب Ygor نظام iOS 26.5 أو أحدث، وتحتاج عدة نماذج إلى 8 GB من الذاكرة أو أكثر، لذا قد تتسع الأجهزة الأقدم لأصغر النماذج فقط.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [صفحة App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) يتطلب التطبيق iOS 26.5 أو أحدث (macOS 26.5 أو أحدث على Mac بشريحة M1 أو أحدث)، وتذكر [قائمة النماذج](https://ygor.app/) من 4 GB إلى 12 GB من الذاكرة لكل نموذج، ويحتاج Gemma 4 E2B إلى iPhone 17 Pro أو iPhone Air.',
          'حدود معروفة: بحسب الصفحة، النماذج المحلية الصغيرة أبطأ وتعرف أقل من نماذج مراكز البيانات وقد تخطئ؛ والصفحة بالإنجليزية فقط؛ والاستخدام المجاني محدود بـ 20 محادثة ومجلدين.',
          'تنبيه: بحسب [سياسة الخصوصية](https://ygor.app/privacy)، يرسل البحث على الويب عبارة قصيرة إلى Parallel Search، ويرسل الطقس اسم مكان إلى OpenStreetMap وإحداثيات إلى Open-Meteo، وقد تحتوي محادثات الإصدارات السابقة على ردود من نماذج سحابية.',
          'بدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
          'ما تضيفه هذه الصفحة: المتطلبات والاتصالات بالشبكة والحدود في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Ygor ولم تختبره.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'ما هو Ygor؟',
        content: [
          '**Ygor تطبيق دردشة يحمل، بحسب مطوّره، نماذج ذكاء اصطناعي إلى جهازك ويشغّلها هناك، دون حساب ودون خادم خاص بـ Ygor.** وتذكر [صفحة App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) أجهزة iPhone وiPad وMac؛ والبائع هو مطوّر فرد والفئة هي الإنتاجية، وتقول سياسة الخصوصية إن اسم التطبيق السابق كان Krugozore AI.',
          'يعرض [الموقع](https://ygor.app/) Apple Intelligence المدمج بدءًا من iPhone 15 Pro ونماذج مفتوحة من Alibaba Cloud وLiquid AI وGoogle DeepMind وIBM وPrism ML، ومنذ الإصدار 1.6 نموذج Apertus السويسري. وتضيف الصفحة Smart Groups التي تختار أيّ نماذجك يجيب عن كل رسالة، ومرفقات الصور والمستندات، والإملاء بالتعرف على الكلام على الجهاز، ونموذج صور مدمجًا هو Bonsai Image 4B على الأجهزة ذات الذاكرة الكافية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Ygor من App Store؛ ويربط الموقع بالصفحة نفسها.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول عليه': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 أو أحدث)',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': 'الصفحة نفسها (macOS 26.5 أو أحدث، وApple M1 أو أحدث)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[ygor.app](https://ygor.app/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            'الخيار': 'Ygor Lifetime',
            'طريقة الحصول عليه': 'شراء داخل التطبيق، $9.99 في متجر الولايات المتحدة',
          },
        ],
        note: 'الإصدار المراجَع: 1.6، المعروض كمحدَّث في 8 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث للمشروع وقت الفحص. حجم التطبيق نحو 38 ميغابايت؛ وتُنزَّل النماذج منفصلة، من 663 ميغابايت إلى 3.58 غيغابايت لكل منها بحسب الموقع. التصنيف العمري 16+. لم تثبّته PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تحتاج إلى iOS 26.5 أو أحدث، ويحدد النموذج الذي تختاره حجم الذاكرة المستخدمة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 26.5 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 26.5 أو أحدث، وApple M1 أو أحدث',
          },
          {
            'البند': 'نموذج Apple Intelligence',
            'ما تقوله المصادر': 'iPhone 15 Pro أو أحدث مع تفعيل Apple Intelligence',
          },
          {
            'البند': 'النماذج الصغيرة',
            'ما تقوله المصادر': 'Qwen3 1.7B وLFM2.5 1.2B: ذاكرة 4 GB',
          },
          {
            'البند': 'النماذج المتوسطة',
            'ما تقوله المصادر': 'Qwen3 4B وGranite 4.1 3B: ذاكرة 8 GB',
          },
          {
            'البند': 'أكبر نموذج مدرج',
            'ما تقوله المصادر': 'Gemma 4 E2B: ‏12 GB (iPhone 17 Pro أو Air)',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'تنزيل النماذج والاستعلامات الاختيارية',
          },
        ],
        note: 'باستثناء نقاط الجودة والسرعة التي وضعها المطوّر نفسه، لا تُنشر أرقام للسرعة أو البطارية، لذا فالأداء على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر أو صفحة المتجر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**دردشة مع نماذج محلية.** Apple Intelligence ونماذج مفتوحة تنزّلها مرة واحدة؛ ترى حجم التنزيل والذاكرة المطلوبة أولًا ويمكنك حذف النماذج.',
          '**Smart Groups.** تقرر المجموعة على الجهاز أيّ نماذجك يجيب عن كل رسالة؛ وإنشاء مجموعاتك الخاصة يتطلب Ygor Lifetime.',
          '**المرفقات والإملاء.** يمكن إرفاق صور ومستندات (PDF وCSV ونص وMarkdown)، وتقرأ نماذج الرؤية الصور، ويستخدم الإملاء التعرف على الكلام على الجهاز.',
          '**الأدوات.** الطقس والرسوم البيانية والمخططات والبحث الاختياري على الويب؛ وتصنّف الصفحة بعض النماذج «Chat only» أي لا تبحث على الويب ولا تنشئ رسومًا ولا تقرأ ملفات.',
          '**التصدير والتحكم بالبيانات.** تُصدَّر المحادثات بصيغة Markdown أو مستندات؛ و«Delete all my data» يمحو كل ما خزّنه التطبيق.',
          '**My Flex.** شارات لكل ميزة تجرّبها، محفوظة على الجهاز.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يجمع Ygor شيئًا: لا قياس عن بُعد ولا تحليلات ولا تقارير أعطال ولا إعلانات ولا تتبع، ولا تُرسل الأوامر والمحادثات إلى أي مزوّد ذكاء اصطناعي.** يتصل التطبيق بالإنترنت لتنزيل النماذج من Hugging Face، ولسؤال App Store مرة واحدة يوميًا على الأكثر عن وجود تحديث (يمكن إيقافه)، وللاستعلامات الاختيارية عن الطقس والبحث على الويب وصور Wikimedia Commons.',
          'يرسل البحث على الويب إلى Parallel Search عبارة قصيرة يكتبها المساعد دون رسالتك؛ ويرسل الطقس اسم مكان إلى OpenStreetMap وإحداثياته إلى Open-Meteo. وقد تحتوي محادثات الإصدارات السابقة على ردود من نماذج سحابية، وأُزيل الاتصال بـ OpenRouter في الإصدار 1.1. ويحسب موقع ygor.app مشاهدات الصفحات دون ملفات تعريف ارتباط وله قائمة بريدية اختيارية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ادعاءات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone بنظام iOS 26.5 أو أحدث** ممن يريدون تطبيق دردشة بنماذج مفتوحة قابلة للتنزيل ودون حساب، إذا صحّت ادعاءات المطوّر.',
          '**من يريدون الاختيار بين النماذج** بحسب الحجم والذاكرة المطلوبة والجهة المطوّرة.',
          '**المستخدمون الذين يقبلون حدودًا في تطبيق مجاني:** 20 محادثة ومجلدان، أو شراء Lifetime لمرة واحدة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المطوّر سوى نقاط تقييمه الخاصة، ولم تشغّل PromptQuorum أي أمر.',
          '**المعالجة على الجهاز.** لم تُفحص حركة الشبكة؛ والادعاءات مأخوذة من السياسة والموقع والصفحة.',
          '**السلوك على Mac.** تذكر الصفحة والسياسة جهاز Mac، بينما يصف الموقع iPhone وiPad فقط، ولم تشغّل PromptQuorum نسخة Mac.',
          '**الجهة المشغّلة.** تصفه السياسة بأنه مطوّر مستقل؛ ولم يُتحقق من أي تسجيل شركة.',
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
            'الفرق الرئيسي': 'نماذج مفتوحة على الجهاز عبر MLX بحسب مطوّره',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق ذكاء اصطناعي محلي لـ iOS وmacOS',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل مفتوح المصدر للنماذج المحلية على iOS وAndroid',
          },
          {
            'التطبيق': '[Noema](/ar/power-local-llm/noema-review)',
            'المنصات': 'iPhone وMac',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة ذكاء اصطناعي محلي مع إصدار مجتمعي محدود المصدر',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Ygor.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Ygor مجاني؟',
            a: 'نعم للتنزيل والاستخدام: بحسب الصفحة يشمل الاستخدام المجاني كل النماذج والأدوات والمرفقات والتصدير وميزات الخصوصية، مع حد أقصى 20 محادثة ومجلدين. و Ygor Lifetime عملية شراء داخل التطبيق لمرة واحدة ($9.99 في متجر الولايات المتحدة) تزيل حدود المحادثات والمجلدات وتتيح إنشاء Smart Groups خاصة بك.',
          },
          {
            q: 'هل يرسل Ygor محادثاتي إلى السحابة؟',
            a: 'بحسب سياسة الخصوصية لا: لا تُرسل الأوامر والمحادثات إلى أي مزوّد ذكاء اصطناعي. أما البحث الاختياري على الويب والطقس واستعلامات الصور وتنزيل النماذج والتحقق اليومي من التحديثات فتستخدم الإنترنت.',
          },
          {
            q: 'هل يعمل Ygor دون اتصال؟',
            a: 'بحسب الصفحة نعم بعد وجود نموذج على الجهاز؛ أما البحث على الويب والطقس فيحتاجان إلى اتصال.',
          },
          {
            q: 'من يصنع Ygor؟',
            a: 'تذكر سياسة الخصوصية مطوّرًا مستقلًا مقره زيورخ في سويسرا. وكان اسم التطبيق السابق Krugozore AI، ولا علاقة له بحسب السياسة ببوت تيليغرام يحمل الاسم نفسه.',
          },
          {
            q: 'ما أحدث إصدار من Ygor؟',
            a: 'يعرض App Store [الإصدار 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) المحدَّث في 8 ديسمبر 2026. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Ygor تطبيق دردشة حديث التحديث في App Store يشغّل، بحسب مطوّره، نموذج Apple على الجهاز ونماذج مفتوحة منزَّلة محليًا ويُبقي المحادثات على الجهاز. في المقابل يتطلب iOS أو macOS 26.5، وتحتاج النماذج الكبرى إلى 8 حتى 12 GB من الذاكرة، وتعرف النماذج الصغيرة أقل من السحابية، ويرسل البحث على الويب والطقس استعلامات قصيرة إلى الخارج، ولم يُختبر هنا أي من ادعاءات السرعة أو الجودة أو الخصوصية. تحقّق أولًا من إصدار iOS لديك وجرّب نموذجًا صغيرًا على محادثة غير حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Ygor](https://ygor.app/) — النماذج ونظرة عامة على المنتج، فُحصت في 26 ديسمبر 2026.',
          '[Ygor في App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — الإصدار والمتطلبات والسعر ونص الصفحة.',
          '[سياسة خصوصية Ygor](https://ygor.app/privacy) — الإصدار 1.5، سارية منذ 7 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة ذكاء اصطناعي محلي لـ iPhone وiPad وMac.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق ذكاء اصطناعي محلي لـ iOS وmacOS.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل مجاني للذكاء الاصطناعي المحلي على iOS وAndroid.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Ygor 点评：需 iOS 26.5，联网搜索可选',
    seoTitle: 'Ygor 点评：需 iOS 26.5，联网搜索可选',
    intro: 'Ygor 是面向 iPhone、iPad 和 Mac 的 App Store 聊天应用，据开发者称，它把苹果设备端模型和下载的开源模型作为本地 AI 运行，无需账号。本点评基于 2026 年 12 月 26 日读取的 App Store 页面、官网和隐私政策；PromptQuorum 没有安装或运行过它。',
    metaDescription: '据开发者称，Ygor 无需账号即可在 iPhone 上运行本地 AI 聊天，但需要 iOS 26.5，联网搜索、天气和模型下载会使用网络。本文说明价格与限制。',
    twitterDescription: '据开发者称，Ygor 无需账号即可在 iPhone 上运行本地 AI 聊天，但需要 iOS 26.5，联网搜索、天气和模型下载会使用网络。本文说明价格与限制。',
    audience: '想了解 Ygor 运行需要什么、哪些部分会联网、免费版限制什么，以及哪些说法来源尚未证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ygor 点评',
    targetKeywords: [
      'ygor 点评',
      'ygor 应用',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'ygor lifetime 价格',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor（1.6 版，App Store 显示 2026 年 12 月 8 日更新）是一款免费聊天应用，需要 iOS 或 macOS 26.5 或更高版本，据开发者称，所有模型都在设备上运行。** 据其隐私政策，只有可选的查询和模型下载会使用互联网；聊天不会发送给任何 AI 服务商。',
    quickAnswerTop: {
      zh: {
        question: 'Ygor 运行需要什么？',
        answer: '据 App Store 页面，需要 iOS 26.5 或更高版本，或在搭载 Apple M1 及更新芯片的 Mac 上使用 macOS 26.5 或更高版本。每个可下载模型还标有内存需求，据开发者官网，从最小的 4 GB 到 Gemma 4 E2B 的 12 GB 不等。',
        bullets: [
          '免费下载；免费使用限 20 个聊天和 2 个文件夹，一次性购买 Ygor Lifetime 可取消这些限制。',
          'Qwen、Liquid AI、Google、IBM 等的模型从 Hugging Face 下载一次；苹果自带的设备端模型无需下载。',
          '联网搜索、天气和网页图片是可选查询，据政策只发送简短查询词或地名。',
          'PromptQuorum 没有运行过它；下文所有行为描述均为开发者的说法。',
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
        label: '安装 Ygor 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Ygor 是什么？',
        anchor: 'what-is-ygor',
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
            text: 'Ygor 是一款 App Store 聊天应用，据开发者称，它直接在 iPhone、iPad 或 Mac 上运行苹果设备端模型或你下载的开源模型。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用、选择模型（苹果的无需下载，其他下载一次），然后聊天；据开发者称，对话留在设备上，可选的联网搜索和天气会发送简短查询。',
          },
        ],
        items: [
          '维护情况：App Store 显示 1.6 版，2026 年 12 月 8 日更新，首次发布于 2026 年 11 月 4 日；不适用停止维护警告。',
          '价格：免费，限 20 个聊天和 2 个文件夹；Ygor Lifetime 为一次性应用内购买，美国商店标价 $9.99。',
          '本地 AI：据开发者称，Qwen3、Liquid AI LFM2.5、Gemma 4、IBM Granite 4.1、Ternary Bonsai 和 Apertus 模型在下载后于设备上运行。',
          '开发者：隐私政策称其为常驻瑞士苏黎世的独立开发者。',
          '依据：2026 年 12 月 26 日读取的 App Store 页面、官网和隐私政策，没有实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Ygor。下文关于速度、质量和隐私的说法均为开发者自述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Ygor 之前',
        content: '**Ygor 需要 iOS 26.5 或更高版本，多个模型需要 8 GB 或更多内存，因此较旧的设备可能只能运行最小的模型。**',
        items: [
          '官网没有突出的一点：据 [App Store 页面](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)，应用需要 iOS 26.5 或更高版本（Mac 上需 M1 或更新芯片及 macOS 26.5 或更高版本），[模型列表](https://ygor.app/)标出每个模型 4 GB 到 12 GB 的内存需求，Gemma 4 E2B 需要 iPhone 17 Pro 或 iPhone Air。',
          '已知限制：据页面，小型本地模型比数据中心模型更慢、知道得更少，也可能出错；页面仅有英文；免费使用限 20 个聊天和 2 个文件夹。',
          '需要留意：据[隐私政策](https://ygor.app/privacy)，联网搜索会把简短查询词发给 Parallel Search，天气会把地名发给 OpenStreetMap、把坐标发给 Open-Meteo，旧版本的聊天可能包含云端模型的回复。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[Private LLM](/zh/power-local-llm/private-llm-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
          '本页补充的内容：把运行要求、联网访问和限制放在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Ygor。',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'Ygor 是什么？',
        content: [
          '**Ygor 是一款聊天应用，据开发者称，它把 AI 模型带到你的设备上并在那里运行，没有账号，也没有 Ygor 服务器。** [App Store 页面](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)列出 iPhone、iPad 和 Mac；卖家为个人开发者，类别为“效率”，隐私政策称该应用此前名为 Krugozore AI。',
          '[官网](https://ygor.app/)展示了 iPhone 15 Pro 及更新机型内置的 Apple Intelligence，以及来自 Alibaba Cloud、Liquid AI、Google DeepMind、IBM、Prism ML 的开源模型，以及自 1.6 版起加入的瑞士 Apertus。页面还提到：由 Smart Groups 决定你的哪个模型回答每条消息，可附加照片和文档，用设备端语音识别听写，并在内存足够的设备上提供内置图像模型 Bonsai Image 4B。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Ygor 从 App Store 下载；官网链接到同一页面。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)（iOS 26.5 或更高）',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面（macOS 26.5 或更高，Apple M1 或更新）',
          },
          {
            '选项': '官网',
            '获取方式': '[ygor.app](https://ygor.app/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            '选项': 'Ygor Lifetime',
            '获取方式': '应用内购买，美国商店标价 $9.99',
          },
        ],
        note: '评测版本：1.6，App Store 查询显示 2026 年 12 月 8 日更新，是检查时的最新上游更新。应用本体约 38 MB；模型另行下载，据官网每个 663 MB 到 3.58 GB。年龄分级 16+。PromptQuorum 没有安装或运行它。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**需要 iOS 26.5 或更高版本，所选模型决定占用的内存。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': 'iOS 26.5 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 26.5 或更高，Apple M1 或更新',
          },
          {
            '项目': 'Apple Intelligence 模型',
            '来源所述': '已开启 Apple Intelligence 的 iPhone 15 Pro 或更新',
          },
          {
            '项目': '小型模型',
            '来源所述': 'Qwen3 1.7B、LFM2.5 1.2B：4 GB 内存',
          },
          {
            '项目': '中型模型',
            '来源所述': 'Qwen3 4B、Granite 4.1 3B：8 GB 内存',
          },
          {
            '项目': '已列出的最大者',
            '来源所述': 'Gemma 4 E2B：12 GB（iPhone 17 Pro 或 Air）',
          },
          {
            '项目': '互联网',
            '来源所述': '模型下载和可选查询',
          },
        ],
        note: '除开发者自己的质量和速度评分点之外，没有公布速度或电池数据，因此在你设备上的表现未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发者的官网或商店页面；均未经测试。**',
        ],
        items: [
          '**与本地模型聊天。** Apple Intelligence 加上只需下载一次的开源模型；下载前会显示大小和内存需求，模型可删除。',
          '**Smart Groups。** 由分组在设备上决定你的哪个模型回答每条消息；创建自己的分组需要 Ygor Lifetime。',
          '**附件与听写。** 可附加照片和文档（PDF、CSV、文本、Markdown），视觉模型可读取照片，听写使用设备端语音识别。',
          '**工具。** 天气、图表、示意图和可选的联网搜索；页面把部分模型标为“Chat only”，即不能联网搜索、做图表或读取文件。',
          '**导出与数据控制。** 聊天可导出为 Markdown 或文档；“Delete all my data”会清除应用存储的全部内容。',
          '**My Flex。** 每试用一项功能获得徽章，保存在设备上。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Ygor 不收集任何数据：没有遥测、分析、崩溃报告、广告或跟踪，提示词和对话不会发送给任何 AI 服务商。** 应用联网用于从 Hugging Face 下载模型、每天最多一次向 App Store 询问是否有更新（可关闭），以及可选的天气、联网搜索和 Wikimedia Commons 图片查询。',
          '联网搜索会把助手写的简短查询词发给 Parallel Search，不含你的消息；天气会把地名发给 OpenStreetMap、把其坐标发给 Open-Meteo。旧版本的聊天可能包含云端模型的回复，与 OpenRouter 的连接已在 1.1 版移除。ygor.app 网站不使用 Cookie 统计页面浏览量，并提供可选的邮件列表。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 iOS 26.5 或更高版本 iPhone 的用户，** 如果开发者的说法属实，可获得一款无需账号、可下载开源模型的聊天应用。',
          '**想在多个模型间选择的人，** 可按大小、内存需求和开发方比较。',
          '**愿意为免费应用接受限制的用户：** 20 个聊天和 2 个文件夹，或一次性购买 Lifetime。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 开发者只公布自己的评分点，PromptQuorum 也没有运行任何提示词。',
          '**设备端处理。** 没有检查网络流量；说法来自政策、官网和页面。',
          '**Mac 上的表现。** 页面和政策提到 Mac，官网只描述 iPhone 和 iPad，PromptQuorum 没有运行 Mac 版。',
          '**运营方。** 政策称其为独立开发者；没有核查公司注册信息。',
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
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '免费 / 闭源',
            '主要区别': '据开发者称，用 MLX 在设备上运行开源模型',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、Mac',
            '价格 / 许可': '付费 / 闭源',
            '主要区别': '面向 iOS 和 macOS 的本地 AI 应用',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '在 iOS 和 Android 上使用本地模型的开源客户端',
          },
          {
            '应用': '[Noema](/zh/power-local-llm/noema-review)',
            '平台': 'iPhone、Mac',
            '价格 / 许可': '免费 / 闭源',
            '主要区别': '另有有限社区源码版的本地 AI 聊天应用',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面确认当前价格、许可和平台。其中没有任何一款与 Ygor 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ygor 免费吗？',
            a: '下载和使用都免费：据页面，免费使用包含所有模型、工具、附件、导出和隐私功能，最多 20 个聊天和 2 个文件夹。Ygor Lifetime 是一次性应用内购买（美国商店标价 $9.99），可取消聊天和文件夹限制，并允许创建自己的 Smart Groups。',
          },
          {
            q: 'Ygor 会把我的聊天发到云端吗？',
            a: '据其隐私政策，不会：提示词和对话不会发送给任何 AI 服务商。可选的联网搜索、天气、图片查询、模型下载和每日更新检查会使用互联网。',
          },
          {
            q: 'Ygor 能离线使用吗？',
            a: '据页面，模型下载到设备后即可离线聊天；联网搜索和天气需要联网。',
          },
          {
            q: '谁开发了 Ygor？',
            a: '隐私政策提到了一位常驻瑞士苏黎世的独立开发者。该应用此前名为 Krugozore AI，据政策与同名的 Telegram 机器人无关。',
          },
          {
            q: 'Ygor 的最新版本是什么？',
            a: 'App Store 显示[1.6 版](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)，更新于 2026 年 12 月 8 日。检查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Ygor 是一款近期更新的 App Store 聊天应用，据开发者称，它在本地运行苹果设备端模型和下载的开源模型，并把对话留在设备上。但它需要 iOS 或 macOS 26.5，较大的模型需要 8 到 12 GB 内存，小模型比云端模型知道得少，联网搜索和天气会把简短查询发往外部，其速度、质量和隐私说法在这里都没有测试。请先确认你的 iOS 版本，再用一段不敏感的聊天试试小模型。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ygor 官网](https://ygor.app/) — 模型与产品概述，检查于 2026 年 12 月 26 日。',
          '[App Store 上的 Ygor](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — 版本、要求、价格和页面文字。',
          '[Ygor 隐私政策](https://ygor.app/privacy) — 1.5 版，2026 年 12 月 7 日生效。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 点评](/zh/power-local-llm/locally-ai-review) — 面向 iPhone、iPad 和 Mac 的本地 AI 聊天应用。',
          '[Private LLM 点评](/zh/power-local-llm/private-llm-review) — 面向 iOS 和 macOS 的本地 AI 应用。',
          '[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费本地 AI 客户端。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Ygor 리뷰: iOS 26.5 필요, 웹 검색은 선택',
    seoTitle: 'Ygor 리뷰: iOS 26.5 필요, 웹 검색은 선택',
    intro: 'Ygor는 iPhone, iPad, Mac용 App Store 채팅 앱으로, 개발사에 따르면 Apple의 온디바이스 모델과 내려받은 오픈 모델을 로컬 AI로 실행하며 계정이 필요 없습니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 소개, 공식 웹사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Ygor는 개발사에 따르면 계정 없이 iPhone에서 로컬 AI 채팅을 실행하지만 iOS 26.5가 필요하고, 웹 검색·날씨·모델 내려받기는 인터넷을 씁니다. 가격과 제한을 정리했습니다.',
    twitterDescription: 'Ygor는 개발사에 따르면 계정 없이 iPhone에서 로컬 AI 채팅을 실행하지만 iOS 26.5가 필요하고, 웹 검색·날씨·모델 내려받기는 인터넷을 씁니다. 가격과 제한을 정리했습니다.',
    audience: 'Ygor가 실행되는 데 무엇이 필요한지, 어느 부분이 인터넷에 연결되는지, 무료 버전이 무엇을 제한하는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 분을 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ygor 리뷰',
    targetKeywords: [
      'ygor 리뷰',
      'ygor 앱',
      'ygor private on-device ai',
      'ygor.app',
      'ygor ios 26.5',
      'ygor lifetime 가격',
      'krugozore ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Ygor(버전 1.6, App Store 기준 2026년 12월 8일 업데이트)는 iOS 또는 macOS 26.5 이상이 필요한 무료 채팅 앱이며, 개발사에 따르면 모든 모델을 기기에서 실행합니다.** 개인정보 처리방침에 따르면 선택 사항인 조회와 모델 내려받기만 인터넷을 사용하고, 채팅은 어떤 AI 제공업체에도 전송되지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Ygor가 실행되려면 무엇이 필요한가요?',
        answer: 'App Store 소개에 따르면 iOS 26.5 이상, 또는 Apple M1 이상 칩의 Mac에서 macOS 26.5 이상이 필요합니다. 내려받을 수 있는 모델마다 필요한 메모리도 표시되며, 공식 사이트에서는 가장 작은 모델이 4GB, Gemma 4 E2B가 12GB입니다.',
        bullets: [
          '내려받기는 무료이며 무료 사용은 채팅 20개와 폴더 2개까지이고, 일회성 구매인 Ygor Lifetime으로 제한이 풀립니다.',
          'Qwen, Liquid AI, Google, IBM 등의 모델은 Hugging Face에서 한 번 내려받으며, Apple의 내장 모델은 내려받을 필요가 없습니다.',
          '웹 검색, 날씨, 웹 이미지는 선택적 조회로, 방침에 따르면 짧은 검색어나 지명만 보냅니다.',
          'PromptQuorum은 실행하지 않았으며, 아래의 모든 동작 설명은 개발사의 주장입니다.',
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
        label: 'Ygor를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Ygor란?',
        anchor: 'what-is-ygor',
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
            text: 'Ygor는 개발사에 따르면 Apple의 온디바이스 모델이나 내려받은 오픈 모델을 iPhone, iPad, Mac에서 직접 실행하는 App Store 채팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 고른 뒤(Apple 모델은 내려받기 불필요, 나머지는 한 번 내려받기) 채팅합니다. 개발사에 따르면 대화는 기기에 남고, 선택 사항인 웹 검색과 날씨는 짧은 조회를 보냅니다.',
          },
        ],
        items: [
          '유지보수: App Store에는 버전 1.6이 2026년 12월 8일에 업데이트된 것으로 표시되며 첫 출시는 2026년 11월 4일입니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '가격: 무료이며 채팅 20개와 폴더 2개까지이고, Ygor Lifetime은 한국 스토어에서 ₩17,000인 일회성 앱 내 구입입니다.',
          '로컬 AI: Qwen3, Liquid AI LFM2.5, Gemma 4, IBM Granite 4.1, Ternary Bonsai, Apertus 모델이 내려받은 뒤 기기에서 실행된다고 개발사는 밝힙니다.',
          '개발사: 개인정보 처리방침은 스위스 취리히에 기반을 둔 독립 개발자라고 설명합니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 소개, 사이트, 개인정보 처리방침이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Ygor를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ygor를 설치하기 전에',
        content: '**Ygor는 iOS 26.5 이상이 필요하고 여러 모델이 8GB 이상의 메모리를 요구하므로, 오래된 기기에는 가장 작은 모델만 맞을 수 있습니다.**',
        items: [
          '사이트가 앞세우지 않는 점: [App Store 소개](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)에 따르면 iOS 26.5 이상(Mac은 M1 이상에서 macOS 26.5 이상)이 필요하고, [모델 목록](https://ygor.app/)에는 모델마다 4GB에서 12GB의 메모리가 표시되며 Gemma 4 E2B에는 iPhone 17 Pro 또는 iPhone Air가 필요합니다.',
          '알려진 제한: 소개에 따르면 작은 로컬 모델은 데이터센터 모델보다 느리고 아는 것이 적으며 틀릴 수 있습니다. 소개는 영어로만 제공되고, 무료 사용은 채팅 20개와 폴더 2개로 제한됩니다.',
          '주의할 점: [개인정보 처리방침](https://ygor.app/privacy)에 따르면 웹 검색은 짧은 검색어를 Parallel Search로, 날씨는 지명을 OpenStreetMap으로, 좌표를 Open-Meteo로 보내며, 이전 버전의 채팅에는 클라우드 모델의 답이 포함될 수 있습니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review).',
          '이 페이지가 더하는 것: 요구 사항, 네트워크 접속, 제한을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Ygor를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-ygor',
        title: 'Ygor란?',
        content: [
          '**Ygor는 개발사에 따르면 AI 모델을 기기로 가져와 그곳에서 실행하는 채팅 앱으로, 계정도 Ygor 서버도 없습니다.** [App Store 소개](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)에는 iPhone, iPad, Mac이 나와 있고, 판매자는 개인 개발자, 카테고리는 생산성이며, 개인정보 처리방침은 앱의 이전 이름이 Krugozore AI였다고 밝힙니다.',
          '[공식 사이트](https://ygor.app/)에는 iPhone 15 Pro 이상에 내장된 Apple Intelligence와 Alibaba Cloud, Liquid AI, Google DeepMind, IBM, Prism ML의 오픈 모델, 그리고 버전 1.6부터 추가된 스위스의 Apertus가 나와 있습니다. 소개에는 메시지마다 어느 모델이 답할지 고르는 Smart Groups, 사진과 문서 첨부, 기기 내 음성 인식 받아쓰기, 메모리가 충분한 기기용 이미지 모델 Bonsai Image 4B도 적혀 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Ygor는 App Store에서 내려받으며, 공식 사이트도 같은 소개 페이지로 연결됩니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) (iOS 26.5 이상)',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 소개 페이지 (macOS 26.5 이상, Apple M1 이상)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[ygor.app](https://ygor.app/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[ygor.app/privacy](https://ygor.app/privacy)',
          },
          {
            '항목': 'Ygor Lifetime',
            '입수 방법': '앱 내 구입, 한국 스토어 ₩17,000',
          },
        ],
        note: '확인한 버전: 1.6으로 App Store 조회에서 2026년 12월 8일 업데이트로 표시되며, 확인 시점의 최신 업스트림 업데이트입니다. 앱 자체는 약 38MB이고 모델은 따로 내려받으며, 사이트에 따르면 모델당 663MB에서 3.58GB입니다. 연령 등급은 16+입니다. PromptQuorum은 설치하거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**iOS 26.5 이상이 필요하며, 선택한 모델에 따라 사용하는 메모리가 정해집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'iOS 26.5 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 26.5 이상, Apple M1 이상',
          },
          {
            '항목': 'Apple Intelligence 모델',
            '출처의 설명': 'Apple Intelligence를 켠 iPhone 15 Pro 이상',
          },
          {
            '항목': '소형 모델',
            '출처의 설명': 'Qwen3 1.7B, LFM2.5 1.2B: 메모리 4GB',
          },
          {
            '항목': '중형 모델',
            '출처의 설명': 'Qwen3 4B, Granite 4.1 3B: 메모리 8GB',
          },
          {
            '항목': '목록 중 최대',
            '출처의 설명': 'Gemma 4 E2B: 12GB (iPhone 17 Pro 또는 Air)',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '모델 내려받기와 선택적 조회',
          },
        ],
        note: '개발사 자체의 품질·속도 점수 외에는 속도나 배터리 수치가 공개되어 있지 않아 사용 중인 기기에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 사이트나 스토어 소개에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 모델과 채팅.** Apple Intelligence와 한 번 내려받는 오픈 모델을 씁니다. 내려받기 전에 크기와 필요한 메모리가 표시되고 모델은 삭제할 수 있습니다.',
          '**Smart Groups.** 그룹이 기기에서 메시지마다 어느 모델이 답할지 결정합니다. 직접 그룹을 만들려면 Ygor Lifetime이 필요합니다.',
          '**첨부와 받아쓰기.** 사진과 문서(PDF, CSV, 텍스트, Markdown)를 첨부할 수 있고, 비전 모델은 사진을 읽을 수 있으며, 받아쓰기는 기기 내 음성 인식을 씁니다.',
          '**도구.** 날씨, 그래프, 다이어그램과 선택적 웹 검색이 있으며, 소개는 일부 모델을 “Chat only”로 표시해 웹 검색, 차트 생성, 파일 읽기가 안 된다고 알립니다.',
          '**내보내기와 데이터 관리.** 채팅은 Markdown이나 문서로 내보낼 수 있고, “Delete all my data”는 앱이 저장한 모든 것을 지웁니다.',
          '**My Flex.** 써 본 기능마다 배지를 주며 기기에 저장됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Ygor는 아무것도 수집하지 않으며, 원격 측정, 분석, 충돌 보고, 광고, 추적이 없고 프롬프트와 대화는 어떤 AI 제공업체에도 전송되지 않습니다.** 앱이 인터넷에 접속하는 경우는 Hugging Face에서 모델을 내려받을 때, App Store에 하루 최대 한 번 업데이트를 물을 때(끌 수 있음), 그리고 날씨, 웹 검색, Wikimedia Commons 이미지의 선택적 조회입니다.',
          '웹 검색은 어시스턴트가 작성한 짧은 검색어를 사용자의 메시지 없이 Parallel Search로 보내고, 날씨는 지명을 OpenStreetMap으로, 그 좌표를 Open-Meteo로 보냅니다. 이전 버전의 채팅에는 클라우드 모델의 답이 포함될 수 있으며, OpenRouter 연결은 버전 1.1에서 제거되었습니다. ygor.app 웹사이트는 쿠키 없이 페이지 조회수를 세고 선택적 이메일 목록을 운영합니다.',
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
          '**iOS 26.5 이상의 iPhone 사용자**로, 개발사의 설명이 맞다면 계정 없이 내려받는 오픈 모델을 쓰는 채팅 앱을 원하는 경우.',
          '**모델을 골라 쓰고 싶은 분**으로, 크기, 필요한 메모리, 만든 곳을 기준으로 고르려는 경우.',
          '**무료 앱의 제한을 받아들일 수 있는 분**으로, 채팅 20개와 폴더 2개, 또는 일회성 Lifetime 구매로 충분한 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 개발사는 자체 평가 점수만 공개했고 PromptQuorum도 프롬프트를 실행하지 않았습니다.',
          '**기기 내 처리.** 네트워크 트래픽은 검사하지 않았으며 설명은 방침, 사이트, 소개에 근거합니다.',
          '**Mac에서의 동작.** 소개와 방침은 Mac을 언급하지만 사이트는 iPhone과 iPad만 설명하며, PromptQuorum은 Mac 버전을 실행하지 않았습니다.',
          '**운영자.** 방침은 독립 개발자라고 설명하며 사업자 등록은 확인하지 않았습니다.',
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
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '핵심 차이': '개발사에 따르면 MLX로 기기에서 오픈 모델 실행',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'iOS와 macOS용 로컬 AI 앱',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'iOS와 Android에서 로컬 모델을 쓰는 오픈소스 클라이언트',
          },
          {
            '앱': '[Noema](/ko/power-local-llm/noema-review)',
            '플랫폼': 'iPhone, Mac',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '핵심 차이': '제한적인 커뮤니티 소스 버전이 있는 로컬 AI 채팅 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱 소개 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요. Ygor와 비교해 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ygor는 무료인가요?',
            a: '네, 내려받기와 사용 모두 무료입니다. 소개에 따르면 무료 사용에도 모든 모델, 도구, 첨부, 내보내기, 개인정보 기능이 포함되며 채팅 20개와 폴더 2개까지입니다. Ygor Lifetime은 한국 스토어에서 ₩17,000인 일회성 앱 내 구입으로, 채팅과 폴더 제한을 없애고 직접 Smart Groups를 만들 수 있게 합니다.',
          },
          {
            q: 'Ygor가 채팅을 클라우드로 보내나요?',
            a: '개인정보 처리방침에 따르면 아니요. 프롬프트와 대화는 어떤 AI 제공업체에도 전송되지 않습니다. 선택적 웹 검색, 날씨, 이미지 조회, 모델 내려받기, 하루 한 번의 업데이트 확인은 인터넷을 사용합니다.',
          },
          {
            q: 'Ygor는 오프라인에서 작동하나요?',
            a: '소개에 따르면 모델이 기기에 있으면 오프라인에서도 채팅할 수 있습니다. 웹 검색과 날씨에는 연결이 필요합니다.',
          },
          {
            q: 'Ygor는 누가 만드나요?',
            a: '개인정보 처리방침은 스위스 취리히에 기반을 둔 독립 개발자를 밝힙니다. 앱의 이전 이름은 Krugozore AI였으며, 방침에 따르면 같은 이름의 Telegram 봇과는 무관합니다.',
          },
          {
            q: 'Ygor의 최신 버전은 무엇인가요?',
            a: 'App Store에는 [버전 1.6](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198)이 2026년 12월 8일 업데이트로 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Ygor는 최근 업데이트된 App Store 채팅 앱으로, 개발사에 따르면 Apple의 온디바이스 모델과 내려받은 오픈 모델을 로컬로 실행하고 대화를 기기에 둡니다. 반면 iOS 또는 macOS 26.5가 필요하고, 큰 모델은 8~12GB의 메모리를 요구하며, 작은 모델은 클라우드 모델보다 아는 것이 적고, 웹 검색과 날씨는 짧은 조회를 바깥으로 보내며, 속도, 품질, 개인정보 주장은 여기서 테스트하지 않았습니다. 먼저 iOS 버전을 확인하고 민감하지 않은 채팅으로 작은 모델부터 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ygor 공식 사이트](https://ygor.app/) — 모델과 제품 개요, 2026년 12월 26일 확인.',
          '[App Store의 Ygor](https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198) — 버전, 요구 사항, 가격, 소개 문구.',
          '[Ygor 개인정보 처리방침](https://ygor.app/privacy) — 버전 1.5, 2026년 12월 7일 시행.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 로컬 AI 채팅 앱.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iOS와 macOS용 로컬 AI 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 로컬 AI 클라이언트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
