// L3M Review: usage events, unlisted unlock price and platforms (FeatureAppPost)
// Slug: l3m-review
// Companion to: locally-ai-review, pocketpal-ai-review, haplo-ai-review, enclave-ai-review
// Sources (all read 2026-12-26, no hands-on testing): cuprbotlabs.com (robots.txt allows all but /signInWithPopup; product page /products/l3m/, privacy policy
// and terms /ios/l3m/ both effective 2026-11-03, company /privacy last updated 2026-08-12), the App Store page and Apple's lookup API for id6827596001
// (v1.0.0, currentVersionReleaseDate 2026-11-06, free, minimum iOS 18.0, 78.6 MB, English only, no in-app purchase list shown, privacy label developer-provided).
// Operator CuprBot Labs Inc.: no postal address, country of incorporation or governing-law country on any page -> no HQ flag. No currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found (store listing is English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://cuprbotlabs.com/products/l3m/',
    nugget: {
      angle: 'always-on usage events and unlisted unlock price',
      fact: 'The privacy policy lists usage events as not optional (screens viewed and features used, with approximate country and city from the IP address), and neither the product page, the terms nor the App Store page states the price of the one-time unlock that follows the 14-day trial.',
      sourceUrl: 'https://cuprbotlabs.com/ios/l3m/privacy/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'L3M Review: Usage Events Are Always On, Unlock Price Not Listed',
    seoTitle: 'L3M Review: Always-On Usage Events, No Listed Price',
    intro: 'L3M (listed on the App Store as Private AI Chat Offline: L3M) is an iPhone and iPad app that, per its maker, runs open language models on the device and answers questions about your own files. This review reflects its product page, privacy policy, terms, App Store page and Apple’s lookup data read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'L3M runs open models on iPhone and iPad, but its policy says anonymous usage events are not optional and no unlock price is listed. Platforms, data flow.',
    twitterDescription: 'L3M runs open models on iPhone and iPad, but its policy says anonymous usage events are not optional and no unlock price is listed. Platforms, data flow.',
    audience: 'People who want to know what L3M costs after the trial, what leaves the phone, which devices it runs on and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'L3M review',
    targetKeywords: [
      'l3m review',
      'l3m app',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone local llm',
      'l3m unlock price',
      'l3m privacy',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M (version 1.0.0, updated on 6 November 2026) is a free-to-download iPhone and iPad app that, per its maker, runs open language models on the device and answers questions about your own files with source citations.** After a 14-day trial it needs a one-time unlock whose price no source lists, and its privacy policy says anonymous usage events are not optional.',
    quickAnswerTop: {
      en: {
        question: 'Does L3M send anything off the phone?',
        answer: 'Yes, but not chats, according to its maker. The privacy policy says anonymous usage events always go to PostHog, models download from Hugging Face, purchases are checked through Apple and RevenueCat, and feedback goes through iCloud only when you send it.',
        bullets: [
          'Per the maker, chats, files, prompts and answers never leave the phone and are never part of the usage events.',
          'Apple’s built-in model works at once on devices with Apple Intelligence; other models are downloaded.',
          'You can add your own GGUF model from Files or a Hugging Face link.',
          'Once a model is on the phone, the maker says L3M works in Airplane Mode.',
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
        label: 'Before You Install L3M',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is L3M?',
        anchor: 'what-is-l3m',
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
            text: 'L3M is a local AI app for iPhone and iPad that runs open or Apple’s built-in language models on the device and chats with your files.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, pick Apple’s built-in model or download one, and ask questions; answers to file questions show the page and passage they came from, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.0.0 was released on 6 November 2026, 50 days before this check, so no stale-project warning applies.',
          'Cost: free download, a 14-day trial, then a one-time unlock with no subscription; no source lists the price.',
          'Analytics: the privacy policy lists usage events as not optional, with approximate country and city taken from the IP address.',
          'Maker: CuprBot Labs Inc.; no address, country or governing-law country is given, so the directory shows no headquarters flag.',
          'Basis: product page, privacy policy, terms, App Store page and Apple lookup data, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked L3M. Speed, answer quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install L3M',
        content: '**L3M asks for a one-time unlock after the trial without listing its price, and its policy says usage analytics are not optional, so read both before you start the trial.**',
        items: [
          'What the website does not lead with: the [product page](https://cuprbotlabs.com/products/l3m/) says “one-time unlock” but gives no amount, and the [App Store page](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) shows no in-app purchase list; the trial starts only when you choose it, per the [terms](https://cuprbotlabs.com/ios/l3m/terms/).',
          'Known limit: the App Store lists iOS 18.0 or later and English only, the app is a first release (1.0.0), and the maker itself says small models on a phone can be wrong.',
          'Be careful: the [privacy policy](https://cuprbotlabs.com/ios/l3m/privacy/) says usage events are not optional and include screens viewed and features used, and it lists Hugging Face, PostHog, RevenueCat and Apple iCloud as the network connections.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review) under MIT, or [Enclave AI](/power-local-llm/enclave-ai-review).',
          'What this page adds: price, analytics and platform facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested L3M.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'What Is L3M?',
        content: [
          '**L3M, short for Local Large Language Models, is a chat app that runs language models on an iPhone or iPad instead of a server.** Per the maker, it offers Apple’s on-device model on devices with Apple Intelligence, downloads from Hugging Face checked against a published fingerprint, and your own GGUF files. It also answers questions about PDF, Word, PowerPoint and Excel files, notebooks, web pages and photos of text, with citation chips.',
          'The app is published by CuprBot Labs Inc. on the App Store as Private AI Chat Offline: L3M, and the [product page](https://cuprbotlabs.com/products/l3m/) sits on the company site. That page still says “Coming soon to the App Store”, while Apple’s lookup data lists version 1.0.0 as released on 6 November 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**L3M is installed from the App Store; no direct download or source repository was found.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            Option: 'Website',
            'How to get it': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'Version reviewed: 1.0.0, released on 6 November 2026 per [Apple’s lookup data](https://itunes.apple.com/lookup?id=6827596001), which is the latest upstream update at the time of checking. The download is 78.6 MB per the store page; models are separate. Free to download with a 14-day trial, then a one-time unlock; PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The store lists iOS 18.0 or iPadOS 18.0 as the minimum; no source publishes RAM needs.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 18.0 or later, iPadOS 18.0 or later',
          },
          {
            Item: 'Other platforms',
            'What the sources say': 'Store also lists macOS 15 with Apple M1 or later and visionOS 2.0; the product page names only iPhone and iPad',
          },
          {
            Item: 'Built-in model',
            'What the sources say': 'Apple’s on-device model, on devices with Apple Intelligence',
          },
          {
            Item: 'Other models',
            'What the sources say': 'Hugging Face downloads or your own GGUF files',
          },
          {
            Item: 'Memory',
            'What the sources say': 'The app shows per model whether it fits; no RAM minimum is published',
          },
          {
            Item: 'Language',
            'What the sources say': 'English only per the store listing',
          },
        ],
        note: 'Whether the Mac and Vision listings work well was not checked, and no hardware minimum is published.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below is the maker’s description from the product page or App Store text; none has been tested.**',
        ],
        items: [
          '**Models.** Apple’s on-device model, Hugging Face downloads with size shown, resumable and fingerprint-checked, and your own GGUF files; each model is labeled as running well, tight on memory, needing a check or not running.',
          '**Compare.** Ask one question to several models and read the answers side by side.',
          '**Your files.** PDF, Word, PowerPoint and Excel files, notebooks, web pages, text and photos of text, filed into sections, with citation chips and search by words or meaning.',
          '**Tools.** Calculator, date and time and file search used by the model, plus multi-step agents, teams of models that review each other, and photo questions.',
          '**Voice and export.** Dictation, read-aloud with Apple voices or a downloadable neural voice, and Markdown or PDF export of a chat or one answer.',
          '**Control.** Delete everything, or open your chats and files, at any time.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy (effective 3 November 2026), questions, answers, files, photos and voice are processed on the device, and “we cannot see them”; the policy lists four separate network connections.** They are PostHog usage events (always on), Hugging Face model downloads (which receive your IP address and the file name), Apple and RevenueCat purchase checks, and iCloud feedback only when you send it.',
          'The policy also says usage events carry a random identifier and include screens viewed and features used, with approximate country and city derived from the IP address by PostHog. The App Store privacy label, which Apple states is developer-provided and not verified, lists purchase history, email address, customer support and user ID as linked data, and coarse location, product interaction and diagnostics as analytics.',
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
          '**iPhone owners on iOS 18 or later** who want to try open models and file questions on the phone and accept the unlock after the trial.',
          '**People who want to compare models** side by side on one device.',
          '**Users who add their own GGUF files** and want size and memory guidance per model.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality and speed.** The maker publishes no benchmark and PromptQuorum ran no tasks; Apple’s lookup data shows no ratings yet.',
          '**Privacy claims.** That chats and files never leave the phone was not checked against network traffic.',
          '**The unlock price.** No source lists it, so the full cost is unknown.',
          '**Mac and Vision use.** The store lists them, the product page does not, and nothing was run.',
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
            'Key difference': 'Runs open models on the device using MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source client for local models',
          },
          {
            App: '[Haplo AI](/power-local-llm/haplo-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Adds image input and image generation',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free download, Pro subscription / closed source',
            'Key difference': 'Offline assistant with local models',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against L3M.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much does L3M cost?',
            a: 'The download is free with a 14-day trial, after which a one-time unlock is needed; the terms say there is no subscription. No source lists the amount, so check the in-app screen before the trial ends.',
          },
          {
            q: 'Does L3M work offline?',
            a: 'The maker says it works in Airplane Mode once a model is on the phone, and that it goes online only for model downloads, purchase checks, usage events and feedback. PromptQuorum has not tested it offline.',
          },
          {
            q: 'Is L3M available for Mac?',
            a: 'The product page names iPhone and iPad only, while the App Store page lists macOS 15 with an Apple M1 chip or later. PromptQuorum did not check how it runs on a Mac.',
          },
          {
            q: 'Who makes L3M?',
            a: 'CuprBot Labs Inc. The policy, terms and company page give no postal address or country of incorporation, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of L3M?',
            a: 'Version 1.0.0, released on 6 November 2026 per Apple’s lookup data. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'L3M is a new iPhone and iPad app that, per its maker, runs Apple’s built-in model or downloaded open models on the device and answers questions about your files with citations. Against that, its unlock price is unlisted, usage analytics are not optional per its policy, the product page and store disagree on release status and platforms, and none of its quality, speed or privacy claims was tested here. Start the trial only after checking the unlock price in the app, and keep sensitive work out of it until you have verified the data flow yourself.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[L3M product page](https://cuprbotlabs.com/products/l3m/) — features, trial and privacy summary, checked 26 December 2026.',
          '[L3M on the App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — compatibility, size, languages and privacy label.',
          '[Apple lookup data for L3M](https://itunes.apple.com/lookup?id=6827596001) — version 1.0.0 and release date 6 November 2026.',
          '[L3M privacy policy](https://cuprbotlabs.com/ios/l3m/privacy/) — effective 3 November 2026.',
          '[L3M terms of use](https://cuprbotlabs.com/ios/l3m/terms/) — trial, unlock and acceptable use, effective 3 November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — an iPhone and Mac app for open models on the device.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an MIT-licensed client for iPhone and Android.',
          '[Haplo AI Review](/power-local-llm/haplo-ai-review) — a paid app with image input and generation.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an offline assistant with a Pro subscription.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'L3M Review: Usage Events Are Always On, Unlock Price Not Listed',
      description: 'L3M review: iPhone and iPad local AI chat app with file questions. Unlisted unlock price, always-on usage events, platforms and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/l3m-review',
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
        audienceType: 'People evaluating a local AI chat app for iPhone and iPad',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'L3M',
          url: 'https://cuprbotlabs.com/products/l3m/',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, iPadOS',
          softwareVersion: '1.0.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/l3m-review',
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
          name: 'L3M Review',
          item: 'https://www.promptquorum.com/power-local-llm/l3m-review',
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
    title: 'L3M-Rezension: Nutzungsdaten immer an, Preis der Freischaltung offen',
    seoTitle: 'L3M-Rezension: Nutzungsdaten immer an, Preis offen',
    intro: 'L3M (im App Store als Private AI Chat Offline: L3M gelistet) ist eine iPhone- und iPad-App, die laut Hersteller Sprachmodelle auf dem Gerät ausführt und Fragen zu Ihren eigenen Dateien beantwortet. Diese Rezension gibt Produktseite, Datenschutzerklärung, Nutzungsbedingungen, App-Store-Seite und Apples Lookup-Daten wieder, gelesen am 26. Dezember 2026; PromptQuorum hat L3M weder installiert noch ausgeführt.',
    metaDescription: 'L3M führt Modelle auf iPhone und iPad aus, doch anonyme Nutzungsdaten sind laut Richtlinie nicht optional, der Freischaltpreis fehlt. Datenfluss.',
    twitterDescription: 'L3M führt Modelle auf iPhone und iPad aus, doch anonyme Nutzungsdaten sind laut Richtlinie nicht optional, der Freischaltpreis fehlt. Datenfluss.',
    audience: 'Menschen, die wissen möchten, was L3M nach der Testphase kostet, was das Telefon verlässt, auf welchen Geräten es läuft und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'L3M Rezension',
    targetKeywords: [
      'l3m rezension',
      'l3m app',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone lokale ki',
      'l3m freischaltung preis',
      'l3m datenschutz',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M (Version 1.0.0, aktualisiert am 6. November 2026) ist eine kostenlos ladbare iPhone- und iPad-App, die laut Hersteller offene Sprachmodelle auf dem Gerät ausführt und Fragen zu Ihren eigenen Dateien mit Quellenangaben beantwortet.** Nach einer 14-tägigen Testphase braucht sie eine einmalige Freischaltung, deren Preis keine Quelle nennt, und laut Datenschutzerklärung sind anonyme Nutzungsereignisse nicht optional.',
    quickAnswerTop: {
      de: {
        question: 'Sendet L3M etwas vom Telefon weg?',
        answer: 'Ja, aber laut Hersteller keine Chats. Laut Datenschutzerklärung gehen anonyme Nutzungsereignisse immer an PostHog, Modelle werden von Hugging Face geladen, Käufe über Apple und RevenueCat geprüft, und Feedback läuft nur über iCloud, wenn Sie es senden.',
        bullets: [
          'Laut Hersteller verlassen Chats, Dateien, Eingaben und Antworten das Telefon nie und sind nie Teil der Nutzungsereignisse.',
          'Apples eingebautes Modell funktioniert auf Geräten mit Apple Intelligence sofort; andere Modelle werden geladen.',
          'Sie können ein eigenes GGUF-Modell aus Dateien oder über einen Hugging-Face-Link hinzufügen.',
          'Ist ein Modell auf dem Telefon, funktioniert L3M laut Hersteller im Flugmodus.',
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
        label: 'Bevor Sie L3M installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist L3M?',
        anchor: 'what-is-l3m',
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
            text: 'L3M ist eine lokale KI-App für iPhone und iPad, die offene oder Apples eingebaute Sprachmodelle auf dem Gerät ausführt und mit Ihren Dateien chattet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie aus dem App Store, wählen Apples eingebautes Modell oder laden eines und stellen Fragen; Antworten zu Dateien zeigen laut Hersteller die Seite und Passage, aus der sie stammen.',
          },
        ],
        items: [
          'Pflege: Version 1.0.0 erschien am 6. November 2026, 50 Tage vor dieser Prüfung; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Kosten: kostenloser Download, 14 Tage Testphase, danach eine einmalige Freischaltung ohne Abo; keine Quelle nennt den Preis.',
          'Analyse: Die Datenschutzerklärung führt Nutzungsereignisse als nicht optional auf, mit ungefährem Land und Ort aus der IP-Adresse.',
          'Hersteller: CuprBot Labs Inc.; weder Adresse noch Land noch Land des anwendbaren Rechts werden genannt, daher zeigt das Verzeichnis keine Länderflagge.',
          'Grundlage: Produktseite, Datenschutzerklärung, Nutzungsbedingungen, App-Store-Seite und Apple-Lookup-Daten, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat L3M weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Antwortqualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie L3M installieren',
        content: '**L3M verlangt nach der Testphase eine einmalige Freischaltung, ohne den Preis zu nennen, und laut Richtlinie ist die Nutzungsanalyse nicht optional; lesen Sie beides, bevor Sie die Testphase starten.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Die [Produktseite](https://cuprbotlabs.com/products/l3m/) spricht von einer „einmaligen Freischaltung“, nennt aber keinen Betrag, und die [App-Store-Seite](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) zeigt keine Liste der In-App-Käufe; die Testphase beginnt laut [Nutzungsbedingungen](https://cuprbotlabs.com/ios/l3m/terms/) erst, wenn Sie sie wählen.',
          'Bekannte Grenze: Der App Store nennt iOS 18.0 oder neuer und nur Englisch, die App ist eine Erstveröffentlichung (1.0.0), und der Hersteller selbst sagt, dass kleine Modelle auf dem Telefon falsch liegen können.',
          'Vorsicht: Laut [Datenschutzerklärung](https://cuprbotlabs.com/ios/l3m/privacy/) sind Nutzungsereignisse nicht optional und enthalten angesehene Bildschirme und genutzte Funktionen; als Netzwerkverbindungen nennt sie Hugging Face, PostHog, RevenueCat und Apple iCloud.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) unter MIT oder [Enclave AI](/de/power-local-llm/enclave-ai-review).',
          'Was diese Seite ergänzt: Preis-, Analyse- und Plattformfakten an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat L3M nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'Was ist L3M?',
        content: [
          '**L3M, kurz für Local Large Language Models, ist eine Chat-App, die Sprachmodelle auf einem iPhone oder iPad statt auf einem Server ausführt.** Laut Hersteller bietet sie Apples Modell auf dem Gerät bei Geräten mit Apple Intelligence, Downloads von Hugging Face mit Abgleich gegen einen veröffentlichten Fingerabdruck und eigene GGUF-Dateien. Sie beantwortet außerdem Fragen zu PDF-, Word-, PowerPoint- und Excel-Dateien, Notebooks, Webseiten und Fotos von Text, mit Quellenhinweisen.',
          'Die App wird von CuprBot Labs Inc. im App Store als Private AI Chat Offline: L3M veröffentlicht, und die [Produktseite](https://cuprbotlabs.com/products/l3m/) liegt auf der Firmenwebsite. Sie trägt noch den Hinweis „Coming soon to the App Store“, während Apples Lookup-Daten Version 1.0.0 als am 6. November 2026 veröffentlicht ausweisen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**L3M wird über den App Store installiert; ein direkter Download oder ein Quellcode-Repository wurde nicht gefunden.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie es': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'Geprüfte Version: 1.0.0, laut [Apples Lookup-Daten](https://itunes.apple.com/lookup?id=6827596001) am 6. November 2026 veröffentlicht und damit das neueste Upstream-Update zum Prüfzeitpunkt. Der Download ist laut Store-Seite 78,6 MB groß; Modelle kommen separat. Kostenloser Download mit 14 Tagen Testphase, danach eine einmalige Freischaltung; PromptQuorum hat die App weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Store nennt iOS 18.0 beziehungsweise iPadOS 18.0 als Minimum; keine Quelle nennt einen RAM-Bedarf.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'iOS 18.0 oder neuer, iPadOS 18.0 oder neuer',
          },
          {
            Punkt: 'Weitere Plattformen',
            'Das sagen die Quellen': 'Store nennt auch macOS 15 mit Apple M1 oder neuer und visionOS 2.0; die Produktseite nur iPhone und iPad',
          },
          {
            Punkt: 'Eingebautes Modell',
            'Das sagen die Quellen': 'Apples Modell auf dem Gerät, bei Geräten mit Apple Intelligence',
          },
          {
            Punkt: 'Andere Modelle',
            'Das sagen die Quellen': 'Hugging-Face-Downloads oder eigene GGUF-Dateien',
          },
          {
            Punkt: 'Speicher',
            'Das sagen die Quellen': 'Die App zeigt je Modell, ob es passt; ein RAM-Minimum wird nicht genannt',
          },
          {
            Punkt: 'Sprache',
            'Das sagen die Quellen': 'Laut Store-Eintrag nur Englisch',
          },
        ],
        note: 'Ob die Mac- und Vision-Einträge gut funktionieren, wurde nicht geprüft, und eine Hardware-Untergrenze wird nicht genannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte sind die Beschreibung des Herstellers auf Produktseite oder App-Store-Text; keiner wurde getestet.**',
        ],
        items: [
          '**Modelle.** Apples Modell auf dem Gerät, Hugging-Face-Downloads mit Größenangabe, fortsetzbar und per Fingerabdruck geprüft, und eigene GGUF-Dateien; jedes Modell ist als „läuft gut“, „knapper Speicher“, „Prüfung nötig“ oder „läuft nicht“ gekennzeichnet.',
          '**Vergleich.** Eine Frage an mehrere Modelle stellen und die Antworten nebeneinander lesen.',
          '**Ihre Dateien.** PDF-, Word-, PowerPoint- und Excel-Dateien, Notebooks, Webseiten, Text und Fotos von Text, in Bereichen abgelegt, mit Quellenhinweisen und Suche nach Wörtern oder Bedeutung.',
          '**Werkzeuge.** Rechner, Datum und Uhrzeit sowie Dateisuche, vom Modell genutzt, dazu mehrstufige Agenten, Modellteams, die einander prüfen, und Fragen zu Fotos.',
          '**Sprache und Export.** Diktat, Vorlesen mit Apple-Stimmen oder einer ladbaren neuronalen Stimme sowie Export eines Chats oder einer Antwort als Markdown oder PDF.',
          '**Kontrolle.** Alles löschen oder Chats und Dateien jederzeit öffnen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (gültig ab 3. November 2026) werden Fragen, Antworten, Dateien, Fotos und Sprache auf dem Gerät verarbeitet und „wir können sie nicht sehen“; die Erklärung führt vier getrennte Netzwerkverbindungen auf.** Das sind Nutzungsereignisse an PostHog (immer an), Modell-Downloads von Hugging Face (das IP-Adresse und Dateinamen erhält), Kaufprüfungen über Apple und RevenueCat sowie Feedback über iCloud, nur wenn Sie es senden.',
          'Die Erklärung sagt außerdem, dass Nutzungsereignisse eine zufällige Kennung tragen und angesehene Bildschirme sowie genutzte Funktionen enthalten, mit ungefährem Land und Ort, die PostHog aus der IP-Adresse ableitet. Das Datenschutzlabel im App Store, das laut Apple vom Entwickler stammt und nicht geprüft ist, nennt Kaufverlauf, E-Mail-Adresse, Kundensupport und Nutzer-ID als verknüpfte Daten sowie grobe Standortangabe, Produktinteraktion und Diagnosedaten als Analysedaten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Auditergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer mit iOS 18 oder neuer,** die offene Modelle und Dateifragen auf dem Telefon ausprobieren möchten und die Freischaltung nach der Testphase akzeptieren.',
          '**Menschen, die Modelle vergleichen möchten,** nebeneinander auf einem Gerät.',
          '**Nutzer eigener GGUF-Dateien,** die Größen- und Speicherhinweise je Modell wünschen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Antwortqualität und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, PromptQuorum hat keine Aufgaben ausgeführt, und Apples Lookup-Daten zeigen noch keine Bewertungen.',
          '**Datenschutzaussagen.** Dass Chats und Dateien das Telefon nie verlassen, wurde nicht mit dem Netzwerkverkehr abgeglichen.',
          '**Preis der Freischaltung.** Keine Quelle nennt ihn, daher sind die Gesamtkosten unbekannt.',
          '**Nutzung auf Mac und Vision.** Der Store nennt sie, die Produktseite nicht, und nichts wurde ausgeführt.',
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
            'Wichtigster Unterschied': 'Führt offene Modelle mit MLX auf dem Gerät aus',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffener Client für lokale Modelle',
          },
          {
            App: '[Haplo AI](/de/power-local-llm/haplo-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Bezahlt / Closed Source',
            'Wichtigster Unterschied': 'Ergänzt Bildeingabe und Bilderzeugung',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenloser Download, Pro-Abo / Closed Source',
            'Wichtigster Unterschied': 'Offline-Assistent mit lokalen Modellen',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite. Keine der Apps wurde im Vergleich mit L3M getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was kostet L3M?',
            a: 'Der Download ist kostenlos mit 14 Tagen Testphase, danach ist eine einmalige Freischaltung nötig; laut Nutzungsbedingungen gibt es kein Abo. Keine Quelle nennt den Betrag, prüfen Sie daher den Bildschirm in der App, bevor die Testphase endet.',
          },
          {
            q: 'Funktioniert L3M offline?',
            a: 'Laut Hersteller funktioniert es im Flugmodus, sobald ein Modell auf dem Telefon ist, und geht nur für Modell-Downloads, Kaufprüfungen, Nutzungsereignisse und Feedback online. PromptQuorum hat es nicht offline getestet.',
          },
          {
            q: 'Gibt es L3M für den Mac?',
            a: 'Die Produktseite nennt nur iPhone und iPad, während die App-Store-Seite macOS 15 mit Apple-M1-Chip oder neuer aufführt. PromptQuorum hat nicht geprüft, wie es auf einem Mac läuft.',
          },
          {
            q: 'Wer steht hinter L3M?',
            a: 'CuprBot Labs Inc. Erklärung, Bedingungen und Firmenseite nennen weder eine Postanschrift noch ein Gründungsland, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Welche Version von L3M ist aktuell?',
            a: 'Version 1.0.0, laut Apples Lookup-Daten am 6. November 2026 veröffentlicht. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'L3M ist eine neue iPhone- und iPad-App, die laut Hersteller Apples eingebautes Modell oder geladene offene Modelle auf dem Gerät ausführt und Fragen zu Ihren Dateien mit Quellenangaben beantwortet. Dagegen ist der Preis der Freischaltung nicht angegeben, die Nutzungsanalyse laut Richtlinie nicht optional, Produktseite und Store widersprechen sich bei Veröffentlichungsstatus und Plattformen, und keine Angabe zu Qualität, Geschwindigkeit oder Datenschutz wurde hier getestet. Starten Sie die Testphase erst, nachdem Sie den Freischaltpreis in der App geprüft haben, und lassen Sie sensible Arbeit aus der App, bis Sie den Datenfluss selbst überprüft haben.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[L3M-Produktseite](https://cuprbotlabs.com/products/l3m/) — Funktionen, Testphase und Datenschutz-Zusammenfassung, geprüft am 26. Dezember 2026.',
          '[L3M im App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — Kompatibilität, Größe, Sprachen und Datenschutzlabel.',
          '[Apple-Lookup-Daten zu L3M](https://itunes.apple.com/lookup?id=6827596001) — Version 1.0.0 und Veröffentlichungsdatum 6. November 2026.',
          '[L3M-Datenschutzerklärung](https://cuprbotlabs.com/ios/l3m/privacy/) — gültig ab 3. November 2026.',
          '[L3M-Nutzungsbedingungen](https://cuprbotlabs.com/ios/l3m/terms/) — Testphase, Freischaltung und zulässige Nutzung, gültig ab 3. November 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine iPhone- und Mac-App für offene Modelle auf dem Gerät.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein MIT-lizenzierter Client für iPhone und Android.',
          '[Haplo-AI-Rezension](/de/power-local-llm/haplo-ai-review) — eine bezahlte App mit Bildeingabe und Bilderzeugung.',
          '[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — ein Offline-Assistent mit Pro-Abo.',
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
    title: 'Reseña de L3M: eventos de uso siempre activos y precio del desbloqueo sin indicar',
    seoTitle: 'Reseña de L3M: uso siempre medido, sin precio indicado',
    intro: 'L3M (en la App Store figura como Private AI Chat Offline: L3M) es una app para iPhone y iPad que, según su desarrollador, ejecuta modelos de lenguaje abiertos en el dispositivo y responde preguntas sobre tus propios archivos. Esta reseña recoge su página de producto, política de privacidad, términos, página de la App Store y los datos de consulta de Apple, leídos el 26 de diciembre de 2026; PromptQuorum no ha instalado ni ejecutado L3M.',
    metaDescription: 'L3M ejecuta modelos en iPhone y iPad, pero su política dice que los eventos de uso anónimos no son opcionales y no se indica el precio del desbloqueo.',
    twitterDescription: 'L3M ejecuta modelos en iPhone y iPad, pero su política dice que los eventos de uso anónimos no son opcionales y no se indica el precio del desbloqueo.',
    audience: 'Personas que quieren saber cuánto cuesta L3M tras la prueba, qué sale del teléfono, en qué dispositivos funciona y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de L3M',
    targetKeywords: [
      'reseña l3m',
      'app l3m',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone ia local',
      'precio desbloqueo l3m',
      'l3m privacidad',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M (versión 1.0.0, actualizada el 6 de noviembre de 2026) es una app para iPhone y iPad de descarga gratuita que, según su desarrollador, ejecuta modelos de lenguaje abiertos en el dispositivo y responde preguntas sobre tus propios archivos citando las fuentes.** Tras una prueba de 14 días pide un desbloqueo único cuyo precio no indica ninguna fuente, y su política de privacidad dice que los eventos de uso anónimos no son opcionales.',
    quickAnswerTop: {
      es: {
        question: '¿L3M envía algo fuera del teléfono?',
        answer: 'Sí, pero no los chats, según su desarrollador. La política de privacidad dice que los eventos de uso anónimos van siempre a PostHog, los modelos se descargan de Hugging Face, las compras se comprueban mediante Apple y RevenueCat, y los comentarios pasan por iCloud solo si los envías.',
        bullets: [
          'Según el desarrollador, los chats, archivos, instrucciones y respuestas nunca salen del teléfono y nunca forman parte de los eventos de uso.',
          'El modelo integrado de Apple funciona al instante en dispositivos con Apple Intelligence; los demás modelos se descargan.',
          'Puedes añadir tu propio modelo GGUF desde Archivos o con un enlace de Hugging Face.',
          'Con un modelo ya en el teléfono, el desarrollador dice que L3M funciona en modo avión.',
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
        label: 'Antes de instalar L3M',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es L3M?',
        anchor: 'what-is-l3m',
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
            text: 'L3M es una app de IA local para iPhone y iPad que ejecuta modelos de lenguaje abiertos o el integrado de Apple en el dispositivo y conversa con tus archivos.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store, eliges el modelo integrado de Apple o descargas uno y haces preguntas; según el desarrollador, las respuestas sobre archivos muestran la página y el pasaje de donde salen.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.0 salió el 6 de noviembre de 2026, 50 días antes de esta comprobación; no se aplica ninguna advertencia de proyecto desactualizado.',
          'Coste: descarga gratuita, prueba de 14 días y luego un desbloqueo único sin suscripción; ninguna fuente indica el precio.',
          'Analítica: la política de privacidad clasifica los eventos de uso como no opcionales, con país y ciudad aproximados tomados de la dirección IP.',
          'Desarrollador: CuprBot Labs Inc.; no se indica dirección, país ni país de la ley aplicable, por lo que el directorio no muestra bandera de sede.',
          'Base: página de producto, política de privacidad, términos, página de la App Store y datos de consulta de Apple, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido L3M. Las afirmaciones sobre velocidad, calidad de las respuestas y privacidad que siguen son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar L3M',
        content: '**Tras la prueba, L3M pide un desbloqueo único sin indicar su precio, y su política dice que la analítica de uso no es opcional; lee ambas cosas antes de empezar la prueba.**',
        items: [
          'Lo que el sitio no destaca: la [página de producto](https://cuprbotlabs.com/products/l3m/) habla de un «desbloqueo único» sin importe, y la [página de la App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) no muestra lista de compras dentro de la app; la prueba solo empieza cuando la eliges, según los [términos](https://cuprbotlabs.com/ios/l3m/terms/).',
          'Límite conocido: la App Store indica iOS 18.0 o posterior y solo inglés, la app es una primera versión (1.0.0) y el propio desarrollador reconoce que los modelos pequeños en un teléfono pueden equivocarse.',
          'Cuidado: según la [política de privacidad](https://cuprbotlabs.com/ios/l3m/privacy/), los eventos de uso no son opcionales e incluyen las pantallas vistas y las funciones usadas; cita Hugging Face, PostHog, RevenueCat y Apple iCloud como conexiones de red.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) con licencia MIT o [Enclave AI](/es/power-local-llm/enclave-ai-review).',
          'Lo que añade esta página: precio, analítica y plataformas en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado L3M.',
      },
      overview: {
        id: 'what-is-l3m',
        title: '¿Qué es L3M?',
        content: [
          '**L3M, siglas de Local Large Language Models, es una app de chat que ejecuta modelos de lenguaje en un iPhone o iPad en lugar de en un servidor.** Según el desarrollador, ofrece el modelo de Apple en el dispositivo para equipos con Apple Intelligence, descargas de Hugging Face comprobadas con una huella publicada y tus propios archivos GGUF. También responde preguntas sobre archivos PDF, Word, PowerPoint y Excel, cuadernos, páginas web y fotos de texto, con indicadores de cita.',
          'La app la publica CuprBot Labs Inc. en la App Store como Private AI Chat Offline: L3M, y la [página de producto](https://cuprbotlabs.com/products/l3m/) está en el sitio de la empresa. Esa página aún dice «Coming soon to the App Store», mientras que los datos de consulta de Apple dan la versión 1.0.0 como publicada el 6 de noviembre de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**L3M se instala desde la App Store; no se encontró descarga directa ni repositorio de código.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            'Opción': 'Términos de uso',
            'Cómo conseguirla': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'Versión revisada: 1.0.0, publicada el 6 de noviembre de 2026 según los [datos de consulta de Apple](https://itunes.apple.com/lookup?id=6827596001), la última actualización original en el momento de la revisión. La descarga ocupa 78.6 MB según la página de la tienda; los modelos van aparte. Descarga gratuita con prueba de 14 días y luego un desbloqueo único; PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La tienda indica iOS 18.0 o iPadOS 18.0 como mínimo; ninguna fuente publica necesidades de RAM.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'iOS 18.0 o posterior, iPadOS 18.0 o posterior',
          },
          {
            Elemento: 'Otras plataformas',
            'Lo que dicen las fuentes': 'La tienda también indica macOS 15 con chip Apple M1 o posterior y visionOS 2.0; la página de producto solo iPhone y iPad',
          },
          {
            Elemento: 'Modelo integrado',
            'Lo que dicen las fuentes': 'Modelo de Apple en el dispositivo, con Apple Intelligence',
          },
          {
            Elemento: 'Otros modelos',
            'Lo que dicen las fuentes': 'Descargas de Hugging Face o tus archivos GGUF',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'La app muestra por modelo si cabe; no se publica un mínimo de RAM',
          },
          {
            Elemento: 'Idioma',
            'Lo que dicen las fuentes': 'Solo inglés según la ficha de la tienda',
          },
        ],
        note: 'No se comprobó si las fichas de Mac y Vision funcionan bien, y no se publica un mínimo de hardware.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue es la descripción del desarrollador en la página de producto o el texto de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Modelos.** Modelo de Apple en el dispositivo, descargas de Hugging Face con el tamaño visible, reanudables y comprobadas con huella, y tus archivos GGUF; cada modelo se etiqueta como «funciona bien», «memoria justa», «requiere comprobación» o «no funciona».',
          '**Comparar.** Hacer una pregunta a varios modelos y leer las respuestas lado a lado.',
          '**Tus archivos.** Archivos PDF, Word, PowerPoint y Excel, cuadernos, páginas web, texto y fotos de texto, organizados en secciones, con indicadores de cita y búsqueda por palabras o por significado.',
          '**Herramientas.** Calculadora, fecha y hora y búsqueda de archivos que usa el modelo, además de agentes de varios pasos, equipos de modelos que se revisan entre sí y preguntas sobre fotos.',
          '**Voz y exportación.** Dictado, lectura en voz alta con voces de Apple o una voz neuronal descargable, y exportación de un chat o de una respuesta en Markdown o PDF.',
          '**Control.** Borrar todo o abrir tus chats y archivos en cualquier momento.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad (vigente desde el 3 de noviembre de 2026), las preguntas, respuestas, archivos, fotos y la voz se procesan en el dispositivo y «no podemos verlos»; la política enumera cuatro conexiones de red distintas.** Son los eventos de uso a PostHog (siempre activos), las descargas de modelos desde Hugging Face (que recibe tu dirección IP y el nombre del archivo), las comprobaciones de compra mediante Apple y RevenueCat, y los comentarios por iCloud solo si los envías.',
          'La política añade que los eventos de uso llevan un identificador aleatorio e incluyen las pantallas vistas y las funciones usadas, con país y ciudad aproximados que PostHog deduce de la dirección IP. La etiqueta de privacidad de la App Store, que según Apple la rellena el desarrollador y no está verificada, cita el historial de compras, el correo electrónico, la atención al cliente y el ID de usuario como datos vinculados, y la ubicación aproximada, la interacción con el producto y los diagnósticos como datos de analítica.',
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
          '**Propietarios de iPhone con iOS 18 o posterior** que quieren probar modelos abiertos y preguntas sobre archivos en el teléfono y aceptan el desbloqueo tras la prueba.',
          '**Personas que quieren comparar modelos** lado a lado en un mismo dispositivo.',
          '**Usuarios de sus propios archivos GGUF** que quieren orientación de tamaño y memoria por modelo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de las respuestas.** El desarrollador no publica ningún benchmark, PromptQuorum no ejecutó tareas y los datos de consulta de Apple aún no muestran valoraciones.',
          '**Afirmaciones de privacidad.** Que los chats y archivos nunca salgan del teléfono no se contrastó con el tráfico de red.',
          '**El precio del desbloqueo.** Ninguna fuente lo indica, así que el coste total se desconoce.',
          '**Uso en Mac y Vision.** La tienda los menciona, la página de producto no, y nada se ejecutó.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia principal': 'Ejecuta modelos abiertos en el dispositivo con MLX',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Cliente de código abierto para modelos locales',
          },
          {
            App: '[Haplo AI](/es/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia principal': 'Añade entrada de imágenes y generación de imágenes',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Descarga gratis, suscripción Pro / código cerrado',
            'Diferencia principal': 'Asistente sin conexión con modelos locales',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a L3M.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto cuesta L3M?',
            a: 'La descarga es gratuita con 14 días de prueba, tras los cuales hace falta un desbloqueo único; según los términos no hay suscripción. Ninguna fuente indica el importe, así que revisa la pantalla de la app antes de que acabe la prueba.',
          },
          {
            q: '¿L3M funciona sin conexión?',
            a: 'Según el desarrollador, funciona en modo avión una vez que hay un modelo en el teléfono y solo se conecta para descargar modelos, comprobar compras, enviar eventos de uso y enviar comentarios. PromptQuorum no la probó sin conexión.',
          },
          {
            q: '¿Hay L3M para Mac?',
            a: 'La página de producto solo menciona iPhone y iPad, mientras que la página de la App Store indica macOS 15 con chip Apple M1 o posterior. PromptQuorum no comprobó cómo funciona en un Mac.',
          },
          {
            q: '¿Quién hace L3M?',
            a: 'CuprBot Labs Inc. La política, los términos y la página de la empresa no indican dirección postal ni país de constitución, por lo que el directorio no muestra bandera de sede.',
          },
          {
            q: '¿Cuál es la última versión de L3M?',
            a: 'La versión 1.0.0, publicada el 6 de noviembre de 2026 según los datos de consulta de Apple. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'L3M es una app nueva para iPhone y iPad que, según su desarrollador, ejecuta el modelo integrado de Apple o modelos abiertos descargados en el dispositivo y responde preguntas sobre tus archivos con citas. En contra, el precio del desbloqueo no consta, la analítica de uso no es opcional según su política, la página de producto y la tienda discrepan sobre el estado de lanzamiento y las plataformas, y aquí no se probó ninguna afirmación de calidad, velocidad o privacidad. Empieza la prueba solo después de comprobar el precio del desbloqueo en la app, y deja el trabajo sensible fuera hasta que hayas verificado tú mismo el flujo de datos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de producto de L3M](https://cuprbotlabs.com/products/l3m/) — funciones, prueba y resumen de privacidad, comprobados el 26 de diciembre de 2026.',
          '[L3M en la App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — compatibilidad, tamaño, idiomas y etiqueta de privacidad.',
          '[Datos de consulta de Apple sobre L3M](https://itunes.apple.com/lookup?id=6827596001) — versión 1.0.0 y fecha de lanzamiento del 6 de noviembre de 2026.',
          '[Política de privacidad de L3M](https://cuprbotlabs.com/ios/l3m/privacy/) — vigente desde el 3 de noviembre de 2026.',
          '[Términos de uso de L3M](https://cuprbotlabs.com/ios/l3m/terms/) — prueba, desbloqueo y uso aceptable, vigentes desde el 3 de noviembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app para iPhone y Mac con modelos abiertos en el dispositivo.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente con licencia MIT para iPhone y Android.',
          '[Reseña de Haplo AI](/es/power-local-llm/haplo-ai-review) — una app de pago con entrada y generación de imágenes.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — un asistente sin conexión con suscripción Pro.',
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
    title: 'Avis sur L3M : événements d’usage toujours actifs, prix du déblocage absent',
    seoTitle: 'Avis sur L3M : usage toujours suivi, prix non indiqué',
    intro: 'L3M (listée sur l’App Store sous le nom Private AI Chat Offline: L3M) est une app pour iPhone et iPad qui, selon son éditeur, exécute des modèles de langage ouverts sur l’appareil et répond à des questions sur vos propres fichiers. Cet avis reprend la page produit, la politique de confidentialité, les conditions d’utilisation, la page App Store et les données de recherche d’Apple lues le 26 décembre 2026 ; PromptQuorum n’a ni installé ni exécuté L3M.',
    metaDescription: 'L3M exécute des modèles sur iPhone et iPad, mais ses événements d’usage anonymes sont obligatoires et le prix du déblocage n’est pas indiqué.',
    twitterDescription: 'L3M exécute des modèles sur iPhone et iPad, mais ses événements d’usage anonymes sont obligatoires et le prix du déblocage n’est pas indiqué.',
    audience: 'Les personnes qui veulent savoir ce que L3M coûte après l’essai, ce qui quitte le téléphone, sur quels appareils elle fonctionne et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis L3M',
    targetKeywords: [
      'avis l3m',
      'app l3m',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone ia locale',
      'prix déblocage l3m',
      'l3m confidentialité',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M (version 1.0.0, mise à jour le 6 novembre 2026) est une app pour iPhone et iPad, gratuite à télécharger, qui, selon son éditeur, exécute des modèles de langage ouverts sur l’appareil et répond à des questions sur vos propres fichiers en citant les sources.** Après un essai de 14 jours, elle demande un déblocage unique dont aucune source n’indique le prix, et sa politique de confidentialité dit que les événements d’usage anonymes ne sont pas facultatifs.',
    quickAnswerTop: {
      fr: {
        question: 'L3M envoie-t-elle quelque chose hors du téléphone ?',
        answer: 'Oui, mais pas les conversations, selon son éditeur. D’après la politique de confidentialité, des événements d’usage anonymes partent toujours vers PostHog, les modèles sont téléchargés depuis Hugging Face, les achats sont vérifiés via Apple et RevenueCat, et les retours passent par iCloud seulement si vous les envoyez.',
        bullets: [
          'Selon l’éditeur, conversations, fichiers, requêtes et réponses ne quittent jamais le téléphone et ne font jamais partie des événements d’usage.',
          'Le modèle intégré d’Apple fonctionne aussitôt sur les appareils avec Apple Intelligence ; les autres modèles sont téléchargés.',
          'Vous pouvez ajouter votre propre modèle GGUF depuis Fichiers ou un lien Hugging Face.',
          'Une fois un modèle sur le téléphone, L3M fonctionne en mode avion, dit l’éditeur.',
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
        label: 'Avant d’installer L3M',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que L3M ?',
        anchor: 'what-is-l3m',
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
            text: 'L3M est une app d’IA locale pour iPhone et iPad qui exécute des modèles de langage ouverts ou intégrés par Apple sur l’appareil et dialogue avec vos fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, choisissez le modèle intégré d’Apple ou en téléchargez un, puis posez vos questions ; selon l’éditeur, les réponses sur les fichiers indiquent la page et le passage d’où elles viennent.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.0 est sortie le 6 novembre 2026, 50 jours avant cette vérification ; aucun avertissement de projet obsolète ne s’applique.',
          'Coût : téléchargement gratuit, essai de 14 jours, puis un déblocage unique sans abonnement ; aucune source n’indique le prix.',
          'Analyse : la politique de confidentialité classe les événements d’usage comme non facultatifs, avec pays et ville approximatifs tirés de l’adresse IP.',
          'Éditeur : CuprBot Labs Inc. ; ni adresse, ni pays, ni droit applicable ne sont indiqués, donc le répertoire n’affiche aucun drapeau de siège.',
          'Base : page produit, politique de confidentialité, conditions, page App Store et données de recherche d’Apple, lues le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré L3M. Les affirmations sur la vitesse, la qualité des réponses et la confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer L3M',
        content: '**Après l’essai, L3M demande un déblocage unique sans en indiquer le prix, et sa politique dit que l’analyse d’usage n’est pas facultative ; lisez les deux avant de lancer l’essai.**',
        items: [
          'Ce que le site ne met pas en avant : la [page produit](https://cuprbotlabs.com/products/l3m/) parle d’un « déblocage unique » sans montant, et la [page App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) n’affiche aucune liste d’achats intégrés ; l’essai ne démarre que si vous le choisissez, selon les [conditions](https://cuprbotlabs.com/ios/l3m/terms/).',
          'Limite connue : l’App Store indique iOS 18.0 ou plus récent et l’anglais seulement, l’app est une première version (1.0.0), et l’éditeur reconnaît que les petits modèles sur téléphone peuvent se tromper.',
          'Prudence : selon la [politique de confidentialité](https://cuprbotlabs.com/ios/l3m/privacy/), les événements d’usage ne sont pas facultatifs et incluent les écrans consultés et les fonctions utilisées ; elle cite Hugging Face, PostHog, RevenueCat et Apple iCloud comme connexions réseau.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) sous MIT ou [Enclave AI](/fr/power-local-llm/enclave-ai-review).',
          'Ce que cette page apporte : prix, analyse d’usage et plateformes au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé L3M.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'Qu’est-ce que L3M ?',
        content: [
          '**L3M, pour Local Large Language Models, est une app de chat qui exécute des modèles de langage sur un iPhone ou un iPad plutôt que sur un serveur.** Selon l’éditeur, elle propose le modèle d’Apple sur l’appareil pour les appareils avec Apple Intelligence, des téléchargements depuis Hugging Face vérifiés par une empreinte publiée, et vos propres fichiers GGUF. Elle répond aussi à des questions sur des fichiers PDF, Word, PowerPoint et Excel, des notebooks, des pages web et des photos de texte, avec des pastilles de citation.',
          'L’app est publiée par CuprBot Labs Inc. sur l’App Store sous le nom Private AI Chat Offline: L3M, et la [page produit](https://cuprbotlabs.com/products/l3m/) se trouve sur le site de l’entreprise. Elle affiche encore « Coming soon to the App Store », alors que les données de recherche d’Apple donnent la version 1.0.0 comme publiée le 6 novembre 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L3M s’installe depuis l’App Store ; aucun téléchargement direct ni dépôt de code source n’a été trouvé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[App Store : Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Comment l’obtenir': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'Version examinée : 1.0.0, publiée le 6 novembre 2026 selon les [données de recherche d’Apple](https://itunes.apple.com/lookup?id=6827596001), soit la dernière mise à jour en amont au moment de la vérification. Le téléchargement fait 78,6 Mo selon la page du store ; les modèles sont à part. Téléchargement gratuit avec essai de 14 jours, puis un déblocage unique ; PromptQuorum n’a ni téléchargé ni exécuté l’app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Le store indique iOS 18.0 ou iPadOS 18.0 comme minimum ; aucune source ne publie de besoin en RAM.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'iOS 18.0 ou plus récent, iPadOS 18.0 ou plus récent',
          },
          {
            'Élément': 'Autres plateformes',
            'Ce que disent les sources': 'Le store cite aussi macOS 15 avec puce Apple M1 ou plus récente et visionOS 2.0 ; la page produit seulement iPhone et iPad',
          },
          {
            'Élément': 'Modèle intégré',
            'Ce que disent les sources': 'Modèle d’Apple sur l’appareil, avec Apple Intelligence',
          },
          {
            'Élément': 'Autres modèles',
            'Ce que disent les sources': 'Téléchargements Hugging Face ou vos fichiers GGUF',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'L’app indique par modèle s’il tient ; aucun minimum de RAM n’est publié',
          },
          {
            'Élément': 'Langue',
            'Ce que disent les sources': 'Anglais seulement selon la fiche du store',
          },
        ],
        note: 'Le bon fonctionnement des fiches Mac et Vision n’a pas été vérifié, et aucun minimum matériel n’est publié.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit est la description de l’éditeur sur la page produit ou le texte de l’App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Modèles.** Modèle d’Apple sur l’appareil, téléchargements Hugging Face avec taille affichée, reprenables et vérifiés par empreinte, et vos fichiers GGUF ; chaque modèle est étiqueté « tourne bien », « mémoire juste », « à vérifier » ou « ne tourne pas ».',
          '**Comparer.** Poser une question à plusieurs modèles et lire les réponses côte à côte.',
          '**Vos fichiers.** Fichiers PDF, Word, PowerPoint et Excel, notebooks, pages web, texte et photos de texte, classés en sections, avec pastilles de citation et recherche par mots ou par sens.',
          '**Outils.** Calculatrice, date et heure et recherche de fichiers utilisées par le modèle, plus des agents en plusieurs étapes, des équipes de modèles qui se relisent et des questions sur des photos.',
          '**Voix et export.** Dictée, lecture à voix haute avec les voix d’Apple ou une voix neuronale à télécharger, et export d’une conversation ou d’une réponse en Markdown ou PDF.',
          '**Contrôle.** Tout supprimer ou ouvrir vos conversations et fichiers à tout moment.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité (en vigueur le 3 novembre 2026), questions, réponses, fichiers, photos et voix sont traités sur l’appareil et « nous ne pouvons pas les voir » ; elle liste quatre connexions réseau distinctes.** Ce sont les événements d’usage vers PostHog (toujours actifs), les téléchargements de modèles depuis Hugging Face (qui reçoit l’adresse IP et le nom du fichier), les vérifications d’achat via Apple et RevenueCat, et les retours via iCloud seulement si vous les envoyez.',
          'La politique ajoute que les événements d’usage portent un identifiant aléatoire et incluent les écrans consultés et les fonctions utilisées, avec pays et ville approximatifs déduits de l’adresse IP par PostHog. L’étiquette de confidentialité de l’App Store, que selon Apple le développeur a renseignée sans vérification, cite l’historique d’achats, l’adresse e-mail, l’assistance client et l’identifiant utilisateur comme données liées, et la localisation approximative, l’interaction avec le produit et les diagnostics comme données d’analyse.',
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
          '**Les propriétaires d’iPhone sous iOS 18 ou plus récent** qui veulent essayer des modèles ouverts et des questions sur fichiers sur le téléphone et acceptent le déblocage après l’essai.',
          '**Les personnes qui veulent comparer des modèles** côte à côte sur un seul appareil.',
          '**Les utilisateurs de leurs propres fichiers GGUF** qui souhaitent des indications de taille et de mémoire par modèle.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse des réponses.** L’éditeur ne publie aucun benchmark, PromptQuorum n’a exécuté aucune tâche et les données de recherche d’Apple ne montrent pas encore de notes.',
          '**Affirmations sur la confidentialité.** Que conversations et fichiers ne quittent jamais le téléphone n’a pas été vérifié sur le trafic réseau.',
          '**Le prix du déblocage.** Aucune source ne l’indique, donc le coût total est inconnu.',
          '**Usage sur Mac et Vision.** Le store les cite, pas la page produit, et rien n’a été exécuté.',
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
          'Différence principale',
        ],
        rows: [
          {
            App: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence principale': 'Exécute des modèles ouverts sur l’appareil avec MLX',
          },
          {
            App: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client open source pour modèles locaux',
          },
          {
            App: '[Haplo AI](/fr/power-local-llm/haplo-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Ajoute l’entrée d’image et la génération d’images',
          },
          {
            App: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Téléchargement gratuit, abonnement Pro / code fermé',
            'Différence principale': 'Assistant hors ligne avec modèles locaux',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque app. Aucune n’a été testée face à L3M.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien coûte L3M ?',
            a: 'Le téléchargement est gratuit avec 14 jours d’essai, puis un déblocage unique est nécessaire ; selon les conditions, il n’y a pas d’abonnement. Aucune source n’indique le montant, vérifiez donc l’écran dans l’app avant la fin de l’essai.',
          },
          {
            q: 'L3M fonctionne-t-elle hors ligne ?',
            a: 'Selon l’éditeur, elle fonctionne en mode avion une fois un modèle sur le téléphone et ne se connecte que pour les téléchargements de modèles, les vérifications d’achat, les événements d’usage et les retours. PromptQuorum ne l’a pas testée hors ligne.',
          },
          {
            q: 'L3M existe-t-elle sur Mac ?',
            a: 'La page produit ne cite que iPhone et iPad, alors que la page App Store indique macOS 15 avec une puce Apple M1 ou plus récente. PromptQuorum n’a pas vérifié son fonctionnement sur un Mac.',
          },
          {
            q: 'Qui fait L3M ?',
            a: 'CuprBot Labs Inc. La politique, les conditions et la page de l’entreprise n’indiquent ni adresse postale ni pays d’immatriculation, donc le répertoire n’affiche aucun drapeau de siège.',
          },
          {
            q: 'Quelle est la dernière version de L3M ?',
            a: 'La version 1.0.0, publiée le 6 novembre 2026 selon les données de recherche d’Apple. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'L3M est une nouvelle app pour iPhone et iPad qui, selon son éditeur, exécute le modèle intégré d’Apple ou des modèles ouverts téléchargés sur l’appareil et répond à des questions sur vos fichiers avec des citations. En face, le prix du déblocage n’est pas indiqué, l’analyse d’usage n’est pas facultative selon sa politique, la page produit et le store divergent sur l’état de sortie et les plateformes, et aucune affirmation sur la qualité, la vitesse ou la confidentialité n’a été testée ici. Ne lancez l’essai qu’après avoir vérifié le prix du déblocage dans l’app, et gardez les travaux sensibles hors de l’app tant que vous n’avez pas vérifié vous-même le flux de données.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit de L3M](https://cuprbotlabs.com/products/l3m/) — fonctions, essai et résumé de confidentialité, vérifiés le 26 décembre 2026.',
          '[L3M sur l’App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — compatibilité, taille, langues et étiquette de confidentialité.',
          '[Données de recherche d’Apple pour L3M](https://itunes.apple.com/lookup?id=6827596001) — version 1.0.0 et date de sortie du 6 novembre 2026.',
          '[Politique de confidentialité de L3M](https://cuprbotlabs.com/ios/l3m/privacy/) — en vigueur le 3 novembre 2026.',
          '[Conditions d’utilisation de L3M](https://cuprbotlabs.com/ios/l3m/terms/) — essai, déblocage et usage acceptable, en vigueur le 3 novembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une app iPhone et Mac pour modèles ouverts sur l’appareil.',
          '[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client sous licence MIT pour iPhone et Android.',
          '[Avis sur Haplo AI](/fr/power-local-llm/haplo-ai-review) — une app payante avec entrée et génération d’images.',
          '[Avis sur Enclave AI](/fr/power-local-llm/enclave-ai-review) — un assistant hors ligne avec abonnement Pro.',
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
    title: 'L3Mレビュー：利用イベントは常時送信、アンロック価格は非公開',
    seoTitle: 'L3Mレビュー：利用イベント常時送信、価格の記載なし',
    intro: 'L3M（App Storeでの掲載名はPrivate AI Chat Offline: L3M）は、開発元によると、オープンな言語モデルを端末上で動かし、自分のファイルについての質問に答えるiPhone・iPad向けアプリです。このレビューは、製品ページ、プライバシーポリシー、利用規約、App Storeのページ、Appleのlookupデータを2026年12月26日に確認した内容に基づいています。PromptQuorumはL3Mをインストールも実行もしていません。',
    metaDescription: 'L3MはiPhoneとiPadでモデルを動かしますが、方針では匿名の利用イベントは任意ではなく、アンロック価格の記載もありません。対応機種とデータの流れ。',
    twitterDescription: 'L3MはiPhoneとiPadでモデルを動かしますが、方針では匿名の利用イベントは任意ではなく、アンロック価格の記載もありません。対応機種とデータの流れ。',
    audience: '体験期間後のL3Mの費用、端末の外に出るデータ、対応機種、情報源が未確認のままにしている点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'L3M レビュー',
    targetKeywords: [
      'l3m レビュー',
      'l3m アプリ',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone ローカルAI',
      'l3m アンロック 価格',
      'l3m プライバシー',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M（バージョン1.0.0、2026年11月6日更新）は、無料でダウンロードできるiPhone・iPad向けアプリで、開発元によると、オープンな言語モデルを端末上で動かし、自分のファイルについての質問に出典付きで答えます。** 14日間の体験後は買い切りのアンロックが必要ですが、価格を載せている情報源はなく、プライバシーポリシーは匿名の利用イベントが任意ではないと述べています。',
    quickAnswerTop: {
      ja: {
        question: 'L3Mは端末の外に何かを送りますか。',
        answer: '開発元によればチャットは送りませんが、送るものはあります。プライバシーポリシーでは、匿名の利用イベントは常にPostHogへ送られ、モデルはHugging Faceからダウンロードされ、購入はAppleとRevenueCat経由で確認され、フィードバックは送信を選んだときだけiCloud経由で送られます。',
        bullets: [
          '開発元によると、チャット、ファイル、プロンプト、回答は端末の外に出ず、利用イベントにも含まれません。',
          'Apple Intelligence対応端末では、Apple内蔵モデルがすぐに使えます。他のモデルはダウンロードが必要です。',
          'ファイルアプリやHugging FaceのリンクからGGUFモデルを自分で追加できます。',
          'モデルが端末に入っていれば、機内モードでも動くと開発元は述べています。',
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
        label: 'L3Mをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'L3Mとは',
        anchor: 'what-is-l3m',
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
            text: 'L3Mは、オープンなモデルやApple内蔵モデルを端末上で動かし、自分のファイルとチャットできるiPhone・iPad向けのローカルAIアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールし、Apple内蔵モデルを使うかモデルをダウンロードして質問します。開発元によると、ファイルへの質問の回答には出典のページと箇所が表示されます。',
          },
        ],
        items: [
          '保守状況：バージョン1.0.0は2026年11月6日に公開され、今回の確認の50日前です。更新停止の警告は該当しません。',
          '費用：ダウンロードは無料、14日間の体験の後は買い切りのアンロックで、サブスクリプションはありません。価格を載せた情報源はありません。',
          '分析：プライバシーポリシーは利用イベントを任意ではないと記し、IPアドレスから国と市区町村のおおよそを取得します。',
          '提供元：CuprBot Labs Inc.。住所、国、準拠法の国は示されていないため、ディレクトリに本社の国旗は表示しません。',
          '根拠：製品ページ、プライバシーポリシー、利用規約、App Storeのページ、Appleのlookupデータ（2026年12月26日に確認）。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはL3Mをインストール、実行、計測していません。以下の速度、回答品質、プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'L3Mをインストールする前に',
        content: '**L3Mは体験後に価格を示さないまま買い切りのアンロックを求め、ポリシーでは利用分析は任意ではないとされています。体験を始める前に両方を確認してください。**',
        items: [
          'サイトが前面に出していない点：[製品ページ](https://cuprbotlabs.com/products/l3m/)は「買い切りのアンロック」と述べるだけで金額がなく、[App Storeのページ](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)にもアプリ内課金の一覧は表示されません。体験は、[利用規約](https://cuprbotlabs.com/ios/l3m/terms/)によれば自分で選んだときだけ始まります。',
          '既知の制約：App StoreはiOS 18.0以降と英語のみを示し、アプリは初版（1.0.0）で、小さなモデルは誤ることがあると開発元自身も述べています。',
          '注意点：[プライバシーポリシー](https://cuprbotlabs.com/ios/l3m/privacy/)によれば利用イベントは任意ではなく、閲覧した画面と使った機能を含みます。ネットワーク接続先としてHugging Face、PostHog、RevenueCat、Apple iCloudが挙げられています。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、MITライセンスの[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)。',
          'このページが加えるもの：価格、分析、対応機種の事実を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはL3Mをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'L3Mとは',
        content: [
          '**L3M（Local Large Language Modelsの略）は、サーバーではなくiPhoneやiPad上で言語モデルを動かすチャットアプリです。** 開発元によると、Apple Intelligence対応端末ではApple内蔵モデル、公開されたフィンガープリントで検証するHugging Faceからのダウンロード、自分のGGUFファイルを使えます。また、PDF、Word、PowerPoint、Excelのファイル、ノートブック、Webページ、文字の写真についての質問に、引用チップ付きで答えます。',
          'アプリはCuprBot Labs Inc.がApp StoreでPrivate AI Chat Offline: L3Mとして公開しており、[製品ページ](https://cuprbotlabs.com/products/l3m/)は同社サイト内にあります。このページには今も「Coming soon to the App Store」とありますが、Appleのlookupデータではバージョン1.0.0が2026年11月6日に公開されたことになっています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**L3MはApp Storeからインストールします。直接ダウンロードやソースコードのリポジトリは見つかりませんでした。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'iPhone・iPad',
            '入手方法': '[App Store：Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            '入手先': 'ウェブサイト',
            '入手方法': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            '入手先': '利用規約',
            '入手方法': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: '確認したバージョン：1.0.0。[Appleのlookupデータ](https://itunes.apple.com/lookup?id=6827596001)では2026年11月6日の公開で、確認時点での最新のアップストリーム更新です。ストアのページによればサイズは78.6 MBで、モデルは別です。ダウンロードは無料で14日間の体験があり、その後は買い切りのアンロックです。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**ストアはiOS 18.0・iPadOS 18.0以降を最低条件としています。RAMの必要量を公表した情報源はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS 18.0以降、iPadOS 18.0以降',
          },
          {
            '項目': 'その他の機種',
            '情報源の記載': 'ストアはApple M1以降のmacOS 15とvisionOS 2.0も記載。製品ページはiPhoneとiPadのみ',
          },
          {
            '項目': '内蔵モデル',
            '情報源の記載': 'Apple Intelligence対応端末でのApple内蔵モデル',
          },
          {
            '項目': 'その他のモデル',
            '情報源の記載': 'Hugging Faceからのダウンロード、または自分のGGUFファイル',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': 'モデルごとに収まるかをアプリが表示。RAMの最低条件は未公表',
          },
          {
            '項目': '言語',
            '情報源の記載': 'ストアの記載では英語のみ',
          },
        ],
        note: 'MacとVisionの掲載で問題なく動くかは確認しておらず、ハードウェアの最低条件も公表されていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて製品ページまたはApp Storeの文面にある開発元の説明で、テストはしていません。**',
        ],
        items: [
          '**モデル。** Apple内蔵モデル、サイズ表示・再開可能・フィンガープリント検証付きのHugging Faceからのダウンロード、自分のGGUFファイル。各モデルには「快適に動く」「メモリが厳しい」「確認が必要」「動かない」の表示があります。',
          '**比較。** 1つの質問を複数のモデルに投げて、回答を並べて読めます。',
          '**自分のファイル。** PDF、Word、PowerPoint、Excel、ノートブック、Webページ、文字の写真を、名前を付けたセクションに整理し、引用チップと、語句または意味での検索が使えます。',
          '**ツール。** モデルが使う電卓、日付と時刻、ファイル検索のほか、複数手順のエージェント、互いの回答を確認するモデルのチーム、写真についての質問。',
          '**音声とエクスポート。** 音声入力、Appleの音声またはダウンロードできるニューラル音声での読み上げ、チャットや1つの回答のMarkdown・PDF書き出し。',
          '**管理。** すべての削除や、チャットとファイルを開くことをいつでもできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシー（2026年11月3日発効）によれば、質問、回答、ファイル、写真、音声は端末上で処理され「私たちには見えません」。ポリシーは4つの個別のネットワーク接続を挙げています。** PostHogへの利用イベント（常時）、Hugging Faceからのモデルのダウンロード（IPアドレスとファイル名を受け取ります）、AppleとRevenueCatによる購入確認、送信したときだけのiCloud経由のフィードバックです。',
          'ポリシーはさらに、利用イベントにはランダムな識別子が付き、閲覧した画面と使った機能を含み、PostHogがIPアドレスから国と市区町村のおおよそを導くと述べています。App Storeのプライバシー表示は、Appleによれば開発者の自己申告で未検証ですが、紐付けられるデータとして購入履歴、メールアドレス、カスタマーサポート、ユーザーID、分析用データとして大まかな位置情報、製品の操作、診断情報を挙げています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の記述であり、監査結果ではありません。PromptQuorumはネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iOS 18以降のiPhoneユーザー**で、端末上でオープンなモデルやファイルへの質問を試したく、体験後のアンロックを受け入れられる方。',
          '**モデルを比較したい方。** 1台の端末で並べて比べられます。',
          '**自分のGGUFファイルを使う方**で、モデルごとのサイズとメモリの目安がほしい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答の品質と速度。** 開発元はベンチマークを公表しておらず、PromptQuorumも課題を実行していません。Appleのlookupデータにはまだ評価がありません。',
          '**プライバシーの主張。** チャットとファイルが端末の外に出ないという点は、ネットワーク通信と照合していません。',
          '**アンロックの価格。** 載せている情報源がなく、総額は不明です。',
          '**MacとVisionでの利用。** ストアには記載がありますが製品ページにはなく、何も実行していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応機種',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応機種': 'iPhone、iPad、Mac',
            '価格・ライセンス': '無料 / クローズドソース',
            '主な違い': 'MLXでオープンなモデルを端末上で実行',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応機種': 'iPhone、Android',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'ローカルモデル向けのオープンソースクライアント',
          },
          {
            'アプリ': '[Haplo AI](/ja/power-local-llm/haplo-ai-review)',
            '対応機種': 'iPhone、iPad、Mac',
            '価格・ライセンス': '有料 / クローズドソース',
            '主な違い': '画像入力と画像生成を追加',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応機種': 'iPhone、iPad、Mac',
            '価格・ライセンス': '無料ダウンロード、Proサブスク / クローズドソース',
            '主な違い': 'ローカルモデルで動くオフラインのアシスタント',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応機種は各アプリの掲載ページで確認してください。いずれもL3Mとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'L3Mの費用はいくらですか。',
            a: 'ダウンロードは無料で14日間の体験があり、その後は買い切りのアンロックが必要です。利用規約ではサブスクリプションはありません。金額を載せた情報源はないため、体験が終わる前にアプリ内の画面で確認してください。',
          },
          {
            q: 'L3Mはオフラインで使えますか。',
            a: '開発元によると、モデルが端末に入っていれば機内モードで動き、オンラインになるのはモデルのダウンロード、購入確認、利用イベント、フィードバックのときだけです。PromptQuorumはオフラインでは試していません。',
          },
          {
            q: 'L3MにMac版はありますか。',
            a: '製品ページはiPhoneとiPadのみですが、App StoreのページにはmacOSの記載があり、Apple M1チップ以降のmacOS 15が必要とされています。Macでの動作はPromptQuorumは確認していません。',
          },
          {
            q: 'L3Mを作っているのは誰ですか。',
            a: 'CuprBot Labs Inc.です。ポリシー、規約、会社のページに郵送先住所や設立国の記載はないため、ディレクトリに本社の国旗は表示しません。',
          },
          {
            q: 'L3Mの最新バージョンはどれですか。',
            a: 'Appleのlookupデータでは、2026年11月6日公開のバージョン1.0.0です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'L3Mは、開発元によると、Apple内蔵モデルまたはダウンロードしたオープンなモデルを端末上で動かし、ファイルへの質問に引用付きで答える新しいiPhone・iPad向けアプリです。一方で、アンロックの価格は示されておらず、ポリシーでは利用分析が任意ではなく、公開状況と対応機種について製品ページとストアの記載が食い違い、品質・速度・プライバシーの主張はいずれもここではテストしていません。体験を始める前にアプリ内でアンロックの価格を確認し、データの流れを自分で確かめるまでは機密性の高い作業を入れないでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[L3Mの製品ページ](https://cuprbotlabs.com/products/l3m/) — 機能、体験期間、プライバシーの要約。2026年12月26日に確認。',
          '[App StoreのL3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — 対応環境、サイズ、言語、プライバシー表示。',
          '[AppleのL3M lookupデータ](https://itunes.apple.com/lookup?id=6827596001) — バージョン1.0.0と2026年11月6日の公開日。',
          '[L3Mのプライバシーポリシー](https://cuprbotlabs.com/ios/l3m/privacy/) — 2026年11月3日発効。',
          '[L3Mの利用規約](https://cuprbotlabs.com/ios/l3m/terms/) — 体験、アンロック、許容される利用。2026年11月3日発効。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — オープンなモデルを端末上で動かすiPhone・Mac向けアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けのMITライセンスのクライアント。',
          '[Haplo AIレビュー](/ja/power-local-llm/haplo-ai-review) — 画像入力と画像生成を備えた有料アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — Proサブスクのあるオフラインのアシスタント。',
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
    title: 'Análise do L3M: eventos de uso sempre ativos e preço do desbloqueio não informado',
    seoTitle: 'Análise do L3M: uso sempre medido, sem preço informado',
    intro: 'O L3M (listado na App Store como Private AI Chat Offline: L3M) é um app para iPhone e iPad que, segundo o desenvolvedor, executa modelos de linguagem abertos no dispositivo e responde a perguntas sobre os seus próprios arquivos. Esta análise reflete a página do produto, a política de privacidade, os termos, a página da App Store e os dados de consulta da Apple, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o L3M.',
    metaDescription: 'O L3M roda modelos no iPhone e iPad, mas a política diz que eventos de uso anônimos não são opcionais e não há preço do desbloqueio informado.',
    twitterDescription: 'O L3M roda modelos no iPhone e iPad, mas a política diz que eventos de uso anônimos não são opcionais e não há preço do desbloqueio informado.',
    audience: 'Pessoas que querem saber quanto o L3M custa após o teste, o que sai do celular, em quais aparelhos funciona e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do L3M',
    targetKeywords: [
      'análise l3m',
      'app l3m',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone ia local',
      'preço desbloqueio l3m',
      'l3m privacidade',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**O L3M (versão 1.0.0, atualizada em 6 de novembro de 2026) é um app para iPhone e iPad de download gratuito que, segundo o desenvolvedor, executa modelos de linguagem abertos no dispositivo e responde a perguntas sobre os seus arquivos citando as fontes.** Após um teste de 14 dias, ele pede um desbloqueio único cujo preço nenhuma fonte informa, e a política de privacidade diz que os eventos de uso anônimos não são opcionais.',
    quickAnswerTop: {
      pt: {
        question: 'O L3M envia algo para fora do celular?',
        answer: 'Sim, mas não os chats, segundo o desenvolvedor. A política de privacidade diz que eventos de uso anônimos vão sempre para o PostHog, os modelos são baixados do Hugging Face, as compras são verificadas via Apple e RevenueCat, e o feedback passa pelo iCloud apenas se você o enviar.',
        bullets: [
          'Segundo o desenvolvedor, chats, arquivos, comandos e respostas nunca saem do celular e nunca fazem parte dos eventos de uso.',
          'O modelo integrado da Apple funciona na hora em aparelhos com Apple Intelligence; os demais modelos são baixados.',
          'Você pode adicionar seu próprio modelo GGUF a partir de Arquivos ou de um link do Hugging Face.',
          'Com um modelo já no celular, o desenvolvedor diz que o L3M funciona em modo avião.',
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
        label: 'Antes de instalar o L3M',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o L3M?',
        anchor: 'what-is-l3m',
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
            text: 'O L3M é um app de IA local para iPhone e iPad que executa modelos de linguagem abertos ou o modelo integrado da Apple no dispositivo e conversa com seus arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala pela App Store, escolhe o modelo integrado da Apple ou baixa um e faz perguntas; segundo o desenvolvedor, as respostas sobre arquivos mostram a página e o trecho de onde vieram.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.0 saiu em 6 de novembro de 2026, 50 dias antes desta verificação; nenhum aviso de projeto desatualizado se aplica.',
          'Custo: download gratuito, teste de 14 dias e depois um desbloqueio único sem assinatura; nenhuma fonte informa o preço.',
          'Análise de uso: a política de privacidade lista os eventos de uso como não opcionais, com país e cidade aproximados obtidos do endereço IP.',
          'Desenvolvedor: CuprBot Labs Inc.; não há endereço, país nem país da lei aplicável, então o diretório não mostra bandeira de sede.',
          'Base: página do produto, política de privacidade, termos, página da App Store e dados de consulta da Apple, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o L3M. As afirmações sobre velocidade, qualidade das respostas e privacidade abaixo são as do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o L3M',
        content: '**Após o teste, o L3M pede um desbloqueio único sem informar o preço, e sua política diz que a análise de uso não é opcional; leia os dois pontos antes de iniciar o teste.**',
        items: [
          'O que o site não destaca: a [página do produto](https://cuprbotlabs.com/products/l3m/) fala em “desbloqueio único” sem valor, e a [página da App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) não mostra lista de compras no app; o teste só começa quando você o escolhe, segundo os [termos](https://cuprbotlabs.com/ios/l3m/terms/).',
          'Limite conhecido: a App Store indica iOS 18.0 ou posterior e apenas inglês, o app é uma primeira versão (1.0.0) e o próprio desenvolvedor reconhece que modelos pequenos no celular podem errar.',
          'Cuidado: segundo a [política de privacidade](https://cuprbotlabs.com/ios/l3m/privacy/), os eventos de uso não são opcionais e incluem telas vistas e recursos usados; ela cita Hugging Face, PostHog, RevenueCat e Apple iCloud como conexões de rede.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) sob MIT ou [Enclave AI](/pt/power-local-llm/enclave-ai-review).',
          'O que esta página acrescenta: preço, análise de uso e plataformas em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o L3M.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'O que é o L3M?',
        content: [
          '**O L3M, sigla de Local Large Language Models, é um app de chat que executa modelos de linguagem em um iPhone ou iPad em vez de em um servidor.** Segundo o desenvolvedor, ele oferece o modelo da Apple no dispositivo para aparelhos com Apple Intelligence, downloads do Hugging Face verificados por uma impressão digital publicada e seus próprios arquivos GGUF. Também responde a perguntas sobre arquivos PDF, Word, PowerPoint e Excel, notebooks, páginas da web e fotos de texto, com indicadores de citação.',
          'O app é publicado pela CuprBot Labs Inc. na App Store como Private AI Chat Offline: L3M, e a [página do produto](https://cuprbotlabs.com/products/l3m/) fica no site da empresa. Ela ainda diz “Coming soon to the App Store”, enquanto os dados de consulta da Apple indicam a versão 1.0.0 como publicada em 6 de novembro de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O L3M é instalado pela App Store; não foi encontrado download direto nem repositório de código.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'Versão analisada: 1.0.0, publicada em 6 de novembro de 2026 segundo os [dados de consulta da Apple](https://itunes.apple.com/lookup?id=6827596001), a atualização mais recente do projeto no momento da verificação. O download tem 78.6 MB segundo a página da loja; os modelos são à parte. Download gratuito com teste de 14 dias e depois um desbloqueio único; a PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A loja indica iOS 18.0 ou iPadOS 18.0 como mínimo; nenhuma fonte publica necessidade de RAM.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'iOS 18.0 ou posterior, iPadOS 18.0 ou posterior',
          },
          {
            Item: 'Outras plataformas',
            'O que dizem as fontes': 'A loja também cita macOS 15 com chip Apple M1 ou posterior e visionOS 2.0; a página do produto só iPhone e iPad',
          },
          {
            Item: 'Modelo integrado',
            'O que dizem as fontes': 'Modelo da Apple no dispositivo, com Apple Intelligence',
          },
          {
            Item: 'Outros modelos',
            'O que dizem as fontes': 'Downloads do Hugging Face ou seus arquivos GGUF',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'O app mostra por modelo se ele cabe; nenhum mínimo de RAM é publicado',
          },
          {
            Item: 'Idioma',
            'O que dizem as fontes': 'Apenas inglês segundo a ficha da loja',
          },
        ],
        note: 'Não foi verificado se as fichas de Mac e Vision funcionam bem, e nenhum mínimo de hardware é publicado.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue é a descrição do desenvolvedor na página do produto ou no texto da App Store; nada foi testado.**',
        ],
        items: [
          '**Modelos.** Modelo da Apple no dispositivo, downloads do Hugging Face com o tamanho exibido, retomáveis e verificados por impressão digital, e seus arquivos GGUF; cada modelo é rotulado como “roda bem”, “memória apertada”, “precisa de verificação” ou “não roda”.',
          '**Comparar.** Fazer uma pergunta a vários modelos e ler as respostas lado a lado.',
          '**Seus arquivos.** Arquivos PDF, Word, PowerPoint e Excel, notebooks, páginas da web, texto e fotos de texto, organizados em seções, com indicadores de citação e busca por palavras ou por significado.',
          '**Ferramentas.** Calculadora, data e hora e busca de arquivos usadas pelo modelo, além de agentes de vários passos, equipes de modelos que revisam uma à outra e perguntas sobre fotos.',
          '**Voz e exportação.** Ditado, leitura em voz alta com vozes da Apple ou uma voz neural baixável, e exportação de um chat ou de uma resposta em Markdown ou PDF.',
          '**Controle.** Apagar tudo ou abrir seus chats e arquivos a qualquer momento.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade (em vigor desde 3 de novembro de 2026), perguntas, respostas, arquivos, fotos e voz são processados no dispositivo e “não podemos vê-los”; a política lista quatro conexões de rede distintas.** São os eventos de uso para o PostHog (sempre ativos), os downloads de modelos do Hugging Face (que recebe seu endereço IP e o nome do arquivo), as verificações de compra via Apple e RevenueCat, e o feedback pelo iCloud apenas se você o enviar.',
          'A política acrescenta que os eventos de uso levam um identificador aleatório e incluem telas vistas e recursos usados, com país e cidade aproximados que o PostHog deduz do endereço IP. O rótulo de privacidade da App Store, que segundo a Apple é informado pelo desenvolvedor e não verificado, cita histórico de compras, e-mail, suporte ao cliente e ID de usuário como dados vinculados, e localização aproximada, interação com o produto e diagnósticos como dados de análise.',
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
          '**Donos de iPhone com iOS 18 ou posterior** que querem testar modelos abertos e perguntas sobre arquivos no celular e aceitam o desbloqueio após o teste.',
          '**Pessoas que querem comparar modelos** lado a lado em um só aparelho.',
          '**Usuários dos próprios arquivos GGUF** que querem orientação de tamanho e memória por modelo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das respostas.** O desenvolvedor não publica benchmark, a PromptQuorum não executou tarefas e os dados de consulta da Apple ainda não mostram avaliações.',
          '**Afirmações de privacidade.** Que chats e arquivos nunca saem do celular não foi conferido com o tráfego de rede.',
          '**O preço do desbloqueio.** Nenhuma fonte o informa, então o custo total é desconhecido.',
          '**Uso em Mac e Vision.** A loja os cita, a página do produto não, e nada foi executado.',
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
            'Principal diferença': 'Roda modelos abertos no dispositivo com MLX',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Cliente de código aberto para modelos locais',
          },
          {
            App: '[Haplo AI](/pt/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'Acrescenta entrada de imagens e geração de imagens',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Download grátis, assinatura Pro / código fechado',
            'Principal diferença': 'Assistente offline com modelos locais',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na ficha de cada app. Nenhum foi testado contra o L3M.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto custa o L3M?',
            a: 'O download é gratuito com 14 dias de teste, depois é preciso um desbloqueio único; segundo os termos, não há assinatura. Nenhuma fonte informa o valor, então confira a tela no app antes de o teste terminar.',
          },
          {
            q: 'O L3M funciona offline?',
            a: 'Segundo o desenvolvedor, funciona em modo avião quando há um modelo no celular e só se conecta para baixar modelos, verificar compras, enviar eventos de uso e enviar feedback. A PromptQuorum não o testou offline.',
          },
          {
            q: 'Existe L3M para Mac?',
            a: 'A página do produto cita apenas iPhone e iPad, enquanto a página da App Store indica macOS 15 com chip Apple M1 ou posterior. A PromptQuorum não verificou como ele roda em um Mac.',
          },
          {
            q: 'Quem faz o L3M?',
            a: 'A CuprBot Labs Inc. A política, os termos e a página da empresa não informam endereço postal nem país de constituição, então o diretório não mostra bandeira de sede.',
          },
          {
            q: 'Qual é a versão mais recente do L3M?',
            a: 'A versão 1.0.0, publicada em 6 de novembro de 2026 segundo os dados de consulta da Apple. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O L3M é um app novo para iPhone e iPad que, segundo o desenvolvedor, executa o modelo integrado da Apple ou modelos abertos baixados no dispositivo e responde a perguntas sobre seus arquivos com citações. Em contrapartida, o preço do desbloqueio não é informado, a análise de uso não é opcional segundo sua política, a página do produto e a loja divergem quanto ao status de lançamento e às plataformas, e nenhuma afirmação de qualidade, velocidade ou privacidade foi testada aqui. Comece o teste só depois de conferir o preço do desbloqueio no app e mantenha trabalhos sensíveis fora dele até verificar o fluxo de dados por conta própria.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto L3M](https://cuprbotlabs.com/products/l3m/) — recursos, teste e resumo de privacidade, verificados em 26 de dezembro de 2026.',
          '[L3M na App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — compatibilidade, tamanho, idiomas e rótulo de privacidade.',
          '[Dados de consulta da Apple sobre o L3M](https://itunes.apple.com/lookup?id=6827596001) — versão 1.0.0 e data de lançamento de 6 de novembro de 2026.',
          '[Política de privacidade do L3M](https://cuprbotlabs.com/ios/l3m/privacy/) — em vigor desde 3 de novembro de 2026.',
          '[Termos de uso do L3M](https://cuprbotlabs.com/ios/l3m/terms/) — teste, desbloqueio e uso aceitável, em vigor desde 3 de novembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app para iPhone e Mac com modelos abertos no dispositivo.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente com licença MIT para iPhone e Android.',
          '[Análise do Haplo AI](/pt/power-local-llm/haplo-ai-review) — um app pago com entrada e geração de imagens.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um assistente offline com assinatura Pro.',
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
    title: 'مراجعة L3M: أحداث الاستخدام دائمة التشغيل وسعر الفتح غير معلن',
    seoTitle: 'مراجعة L3M: أحداث استخدام دائمة وسعر فتح غير معلن',
    intro: 'L3M (يظهر في App Store باسم Private AI Chat Offline: L3M) تطبيق لهاتف iPhone وجهاز iPad يشغّل، بحسب مطوّره، نماذج لغوية مفتوحة على الجهاز نفسه ويجيب عن أسئلة حول ملفاتك. تعرض هذه المراجعة صفحة المنتج وسياسة الخصوصية وشروط الاستخدام وصفحة App Store وبيانات البحث لدى Apple كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يشغّل L3M نماذج على iPhone وiPad، لكن سياسته تقول إن أحداث الاستخدام المجهولة ليست اختيارية ولا يُعلن سعر الفتح. المنصات وتدفق البيانات.',
    twitterDescription: 'يشغّل L3M نماذج على iPhone وiPad، لكن سياسته تقول إن أحداث الاستخدام المجهولة ليست اختيارية ولا يُعلن سعر الفتح. المنصات وتدفق البيانات.',
    audience: 'من يريدون معرفة تكلفة L3M بعد التجربة، وما الذي يغادر الهاتف، وعلى أي أجهزة يعمل، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة L3M',
    targetKeywords: [
      'مراجعة l3m',
      'تطبيق l3m',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone ذكاء اصطناعي محلي',
      'سعر فتح l3m',
      'خصوصية l3m',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M (الإصدار 1.0.0، حُدّث في 6 نوفمبر 2026) تطبيق لهاتف iPhone وجهاز iPad يمكن تنزيله مجانًا ويشغّل، بحسب مطوّره، نماذج لغوية مفتوحة على الجهاز ويجيب عن أسئلة حول ملفاتك مع ذكر المصادر.** بعد تجربة مدتها 14 يومًا يطلب فتحًا لمرة واحدة لا يذكر أي مصدر سعره، وتقول سياسة الخصوصية إن أحداث الاستخدام المجهولة ليست اختيارية.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل L3M شيئًا خارج الهاتف؟',
        answer: 'نعم، لكن ليس المحادثات بحسب مطوّره. تقول سياسة الخصوصية إن أحداث الاستخدام المجهولة تذهب دائمًا إلى PostHog، وتُنزَّل النماذج من Hugging Face، ويُتحقق من المشتريات عبر Apple وRevenueCat، وتمر الملاحظات عبر iCloud فقط إذا أرسلتها.',
        bullets: [
          'بحسب المطوّر، لا تغادر المحادثات والملفات والأوامر والإجابات الهاتف أبدًا ولا تدخل في أحداث الاستخدام.',
          'يعمل نموذج Apple المدمج فورًا على الأجهزة التي تدعم Apple Intelligence؛ أما النماذج الأخرى فتُنزَّل.',
          'يمكنك إضافة نموذج GGUF خاص بك من تطبيق الملفات أو من رابط Hugging Face.',
          'يقول المطوّر إن L3M يعمل في وضع الطيران بمجرد وجود نموذج على الهاتف.',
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
        label: 'قبل تثبيت L3M',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو L3M؟',
        anchor: 'what-is-l3m',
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
            text: 'L3M تطبيق ذكاء اصطناعي محلي لهاتف iPhone وجهاز iPad يشغّل نماذج لغوية مفتوحة أو نموذج Apple المدمج على الجهاز ويتحادث مع ملفاتك.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store وتختار نموذج Apple المدمج أو تنزّل نموذجًا ثم تسأل؛ وبحسب المطوّر تُظهر الإجابات عن الملفات الصفحة والمقطع الذي جاءت منه.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.0.0 في 6 نوفمبر 2026 أي قبل 50 يومًا من هذا الفحص، فلا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: تنزيل مجاني وتجربة 14 يومًا ثم فتح لمرة واحدة دون اشتراك؛ ولا يذكر أي مصدر السعر.',
          'التحليلات: تعدّ سياسة الخصوصية أحداث الاستخدام غير اختيارية، مع تقدير تقريبي للبلد والمدينة من عنوان IP.',
          'المطوّر: CuprBot Labs Inc.؛ لا عنوان ولا بلد ولا بلد القانون المطبق، ولذلك لا يعرض الدليل علم مقر الشركة.',
          'الأساس: صفحة المنتج وسياسة الخصوصية والشروط وصفحة App Store وبيانات البحث لدى Apple، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum التطبيق ولم تشغّله أو تقِس أداءه. العبارات التالية عن السرعة وجودة الإجابات والخصوصية هي عبارات المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت L3M',
        content: '**يطلب L3M بعد التجربة فتحًا لمرة واحدة دون ذكر سعره، وتقول سياسته إن تحليلات الاستخدام ليست اختيارية؛ اقرأ الأمرين قبل بدء التجربة.**',
        items: [
          'ما لا يبرزه الموقع: تذكر [صفحة المنتج](https://cuprbotlabs.com/products/l3m/) «فتحًا لمرة واحدة» دون مبلغ، ولا تعرض [صفحة App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) قائمة مشتريات داخل التطبيق؛ وتبدأ التجربة فقط عندما تختارها بحسب [الشروط](https://cuprbotlabs.com/ios/l3m/terms/).',
          'حد معروف: يذكر App Store نظام iOS 18.0 أو أحدث واللغة الإنجليزية فقط، والتطبيق إصدار أول (1.0.0)، ويقول المطوّر نفسه إن النماذج الصغيرة على الهاتف قد تخطئ.',
          'انتبه: بحسب [سياسة الخصوصية](https://cuprbotlabs.com/ios/l3m/privacy/) أحداث الاستخدام ليست اختيارية وتتضمن الشاشات التي عُرضت والميزات التي استُخدمت، وتذكر السياسة Hugging Face وPostHog وRevenueCat وApple iCloud كاتصالات شبكة.',
          'بدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) بترخيص MIT أو [Enclave AI](/ar/power-local-llm/enclave-ai-review).',
          'ما تضيفه هذه الصفحة: حقائق السعر والتحليلات والمنصات في مكان واحد.',
        ],
        note: 'قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق L3M ولم تختبره.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'ما هو L3M؟',
        content: [
          '**L3M، اختصار Local Large Language Models، تطبيق دردشة يشغّل نماذج لغوية على iPhone أو iPad بدلًا من خادم.** وبحسب المطوّر يقدّم نموذج Apple على الجهاز للأجهزة التي تدعم Apple Intelligence، وتنزيلات من Hugging Face يُتحقق منها ببصمة منشورة، وملفات GGUF الخاصة بك. كما يجيب عن أسئلة حول ملفات PDF وWord وPowerPoint وExcel والدفاتر وصفحات الويب وصور النصوص مع علامات اقتباس.',
          'ينشر التطبيق CuprBot Labs Inc. في App Store باسم Private AI Chat Offline: L3M، وتقع [صفحة المنتج](https://cuprbotlabs.com/products/l3m/) على موقع الشركة. ما زالت الصفحة تقول «Coming soon to the App Store» بينما تذكر بيانات البحث لدى Apple أن الإصدار 1.0.0 صدر في 6 نوفمبر 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت L3M من App Store؛ ولم يُعثر على تنزيل مباشر أو مستودع للشيفرة المصدرية.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيفية الحصول عليه': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            'الخيار': 'الموقع الإلكتروني',
            'كيفية الحصول عليه': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'كيفية الحصول عليه': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.0.0، صدر في 6 نوفمبر 2026 بحسب [بيانات البحث لدى Apple](https://itunes.apple.com/lookup?id=6827596001)، وهو آخر تحديث من المصدر وقت الفحص. حجم التنزيل 78.6 MB بحسب صفحة المتجر؛ والنماذج منفصلة. تنزيل مجاني مع تجربة 14 يومًا ثم فتح لمرة واحدة؛ ولم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يذكر المتجر iOS 18.0 أو iPadOS 18.0 حدًّا أدنى؛ ولا يعلن أي مصدر متطلبات الذاكرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 18.0 أو أحدث، iPadOS 18.0 أو أحدث',
          },
          {
            'البند': 'منصات أخرى',
            'ما تقوله المصادر': 'يذكر المتجر أيضًا macOS 15 مع شريحة Apple M1 أو أحدث وvisionOS 2.0؛ أما صفحة المنتج فتذكر iPhone وiPad فقط',
          },
          {
            'البند': 'النموذج المدمج',
            'ما تقوله المصادر': 'نموذج Apple على الجهاز، على الأجهزة التي تدعم Apple Intelligence',
          },
          {
            'البند': 'نماذج أخرى',
            'ما تقوله المصادر': 'تنزيلات Hugging Face أو ملفات GGUF الخاصة بك',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'يعرض التطبيق لكل نموذج إن كان يناسب جهازك؛ ولا يُنشر حد أدنى للذاكرة',
          },
          {
            'البند': 'اللغة',
            'ما تقوله المصادر': 'الإنجليزية فقط بحسب صفحة المتجر',
          },
        ],
        note: 'لم يُتحقق من جودة عمل إدراجي Mac وVision، ولا يُنشر حد أدنى للعتاد.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي وصف المطوّر في صفحة المنتج أو نص App Store؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**النماذج.** نموذج Apple على الجهاز، وتنزيلات Hugging Face مع عرض الحجم وإمكانية الاستئناف والتحقق بالبصمة، وملفات GGUF الخاصة بك؛ ويوسم كل نموذج بأنه «يعمل جيدًا» أو «ذاكرة ضيقة» أو «يحتاج فحصًا» أو «لن يعمل».',
          '**المقارنة.** اطرح سؤالًا واحدًا على عدة نماذج واقرأ الإجابات جنبًا إلى جنب.',
          '**ملفاتك.** ملفات PDF وWord وPowerPoint وExcel والدفاتر وصفحات الويب والنصوص وصور النصوص، تُصنَّف في أقسام تسمّيها، مع علامات اقتباس وبحث بالكلمات أو بالمعنى.',
          '**الأدوات.** آلة حاسبة والتاريخ والوقت والبحث في الملفات يستخدمها النموذج، إضافة إلى وكلاء متعددي الخطوات وفرق نماذج تراجع إجابات بعضها وأسئلة عن الصور.',
          '**الصوت والتصدير.** إملاء بالصوت وقراءة الإجابات بأصوات Apple أو بصوت عصبي قابل للتنزيل، وتصدير محادثة أو إجابة واحدة بصيغة Markdown أو PDF.',
          '**التحكم.** حذف كل شيء أو فتح محادثاتك وملفاتك في أي وقت.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية (سارية من 3 نوفمبر 2026) تُعالَج الأسئلة والإجابات والملفات والصور والصوت على الجهاز و«لا يمكننا رؤيتها»؛ وتسرد السياسة أربعة اتصالات شبكة منفصلة.** هي أحداث الاستخدام إلى PostHog (دائمة)، وتنزيل النماذج من Hugging Face (التي تتلقى عنوان IP واسم الملف)، والتحقق من المشتريات عبر Apple وRevenueCat، والملاحظات عبر iCloud فقط إذا أرسلتها.',
          'وتضيف السياسة أن أحداث الاستخدام تحمل معرّفًا عشوائيًا وتتضمن الشاشات التي عُرضت والميزات التي استُخدمت، مع بلد ومدينة تقريبيين يستنتجهما PostHog من عنوان IP. أما ملصق الخصوصية في App Store، الذي تقول Apple إن المطوّر يقدّمه وإنه غير موثَّق، فيذكر سجل المشتريات والبريد الإلكتروني ودعم العملاء ومعرّف المستخدم بوصفها بيانات مرتبطة، والموقع التقريبي والتفاعل مع المنتج والتشخيصات بوصفها بيانات تحليلية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone بنظام iOS 18 أو أحدث** ممن يريدون تجربة نماذج مفتوحة وأسئلة الملفات على الهاتف ويقبلون الفتح بعد التجربة.',
          '**من يريدون مقارنة النماذج** جنبًا إلى جنب على جهاز واحد.',
          '**مستخدمو ملفات GGUF الخاصة بهم** ممن يريدون إرشادًا عن الحجم والذاكرة لكل نموذج.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات وسرعتها.** لا ينشر المطوّر اختبار أداء ولم تنفّذ PromptQuorum مهام، ولا تُظهر بيانات البحث لدى Apple تقييمات بعد.',
          '**ادعاءات الخصوصية.** لم يُطابَق ادعاء أن المحادثات والملفات لا تغادر الهاتف مع حركة الشبكة.',
          '**سعر الفتح.** لا يذكره أي مصدر، لذا فالتكلفة الكاملة مجهولة.',
          '**الاستخدام على Mac وVision.** يذكرهما المتجر ولا تذكرهما صفحة المنتج، ولم يُشغَّل شيء.',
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
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة على الجهاز عبر MLX',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل مفتوح المصدر للنماذج المحلية',
          },
          {
            'التطبيق': '[Haplo AI](/ar/power-local-llm/haplo-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'يضيف إدخال الصور وتوليدها',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'تنزيل مجاني واشتراك Pro / مغلق المصدر',
            'الفرق الرئيسي': 'مساعد دون اتصال بنماذج محلية',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل L3M.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم يكلّف L3M؟',
            a: 'التنزيل مجاني مع تجربة 14 يومًا، وبعدها يلزم فتح لمرة واحدة؛ وتقول الشروط إنه لا يوجد اشتراك. لا يذكر أي مصدر المبلغ، فتحقق من الشاشة داخل التطبيق قبل انتهاء التجربة.',
          },
          {
            q: 'هل يعمل L3M دون اتصال؟',
            a: 'يقول المطوّر إنه يعمل في وضع الطيران بمجرد وجود نموذج على الهاتف، وإنه يتصل بالإنترنت فقط لتنزيل النماذج والتحقق من المشتريات وإرسال أحداث الاستخدام والملاحظات. لم تختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'هل يتوفر L3M على Mac؟',
            a: 'تذكر صفحة المنتج iPhone وiPad فقط، بينما تذكر صفحة App Store نظام macOS 15 مع شريحة Apple M1 أو أحدث. لم تتحقق PromptQuorum من عمله على Mac.',
          },
          {
            q: 'من يصنع L3M؟',
            a: 'شركة CuprBot Labs Inc. لا تذكر السياسة والشروط وصفحة الشركة عنوانًا بريديًا ولا بلد التأسيس، ولذلك لا يعرض الدليل علم مقر الشركة.',
          },
          {
            q: 'ما أحدث إصدار من L3M؟',
            a: 'الإصدار 1.0.0 الصادر في 6 نوفمبر 2026 بحسب بيانات البحث لدى Apple. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'L3M تطبيق جديد لهاتف iPhone وجهاز iPad يشغّل، بحسب مطوّره، نموذج Apple المدمج أو نماذج مفتوحة منزّلة على الجهاز ويجيب عن أسئلة حول ملفاتك مع اقتباسات. في المقابل، سعر الفتح غير معلن، وتحليلات الاستخدام غير اختيارية بحسب سياسته، وتتعارض صفحة المنتج والمتجر في حالة الإصدار والمنصات، ولم يُختبر هنا أي ادعاء عن الجودة أو السرعة أو الخصوصية. ابدأ التجربة فقط بعد التحقق من سعر الفتح داخل التطبيق، وأبقِ العمل الحساس خارجه إلى أن تتحقق بنفسك من تدفق البيانات.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج L3M](https://cuprbotlabs.com/products/l3m/) — الميزات والتجربة وملخص الخصوصية، فُحصت في 26 ديسمبر 2026.',
          '[L3M في App Store](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — التوافق والحجم واللغات وملصق الخصوصية.',
          '[بيانات البحث لدى Apple عن L3M](https://itunes.apple.com/lookup?id=6827596001) — الإصدار 1.0.0 وتاريخ الصدور 6 نوفمبر 2026.',
          '[سياسة خصوصية L3M](https://cuprbotlabs.com/ios/l3m/privacy/) — سارية من 3 نوفمبر 2026.',
          '[شروط استخدام L3M](https://cuprbotlabs.com/ios/l3m/terms/) — التجربة والفتح والاستخدام المقبول، سارية من 3 نوفمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق لـ iPhone وMac بنماذج مفتوحة على الجهاز.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل بترخيص MIT لـ iPhone وAndroid.',
          '[مراجعة Haplo AI](/ar/power-local-llm/haplo-ai-review) — تطبيق مدفوع بإدخال الصور وتوليدها.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد دون اتصال باشتراك Pro.',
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
    title: 'L3M 点评：使用事件不可选，解锁价格未公布，附隐私说明',
    seoTitle: 'L3M 点评：使用事件不可选，解锁价格未公布，含隐私',
    intro: 'L3M（App Store 上的名称为 Private AI Chat Offline: L3M）是一款 iPhone 和 iPad 应用，据开发者称，它在设备上运行开放的语言模型，并回答关于你自己文件的问题。本点评依据 2026 年 12 月 26 日读取的产品页、隐私政策、使用条款、App Store 页面和 Apple 查询数据；PromptQuorum 未安装也未运行 L3M。',
    metaDescription: 'L3M 可在 iPhone 和 iPad 上运行模型，但据其政策匿名使用事件不可选，且未公布一次性解锁价格。含适用设备、试用期与数据流向说明。',
    twitterDescription: 'L3M 可在 iPhone 和 iPad 上运行模型，但据其政策匿名使用事件不可选，且未公布一次性解锁价格。含适用设备、试用期与数据流向说明。',
    audience: '想了解 L3M 试用结束后的费用、哪些数据会离开手机、支持哪些设备，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'L3M 点评',
    targetKeywords: [
      'l3m 点评',
      'l3m 应用',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m iphone 本地 AI',
      'l3m 解锁价格',
      'l3m 隐私',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M（版本 1.0.0，2026 年 11 月 6 日更新）是一款可免费下载的 iPhone 和 iPad 应用，据开发者称，它在设备上运行开放的语言模型，并带出处回答关于你自己文件的问题。** 14 天试用后需要一次性解锁，但没有任何来源列出价格，隐私政策称匿名使用事件不可选。',
    quickAnswerTop: {
      zh: {
        question: 'L3M 会把东西发出手机吗？',
        answer: '会，但据开发者称不包括聊天内容。隐私政策称匿名使用事件始终发送到 PostHog，模型从 Hugging Face 下载，购买通过 Apple 和 RevenueCat 验证，反馈仅在你发送时经 iCloud 传出。',
        bullets: [
          '据开发者称，聊天、文件、提示词和回答从不离开手机，也不会出现在使用事件中。',
          '在支持 Apple Intelligence 的设备上，Apple 内置模型可立即使用；其他模型需要下载。',
          '你可以从“文件”或 Hugging Face 链接添加自己的 GGUF 模型。',
          '开发者称，模型下载到手机后，L3M 可在飞行模式下使用。',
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
        label: '安装 L3M 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'L3M 是什么？',
        anchor: 'what-is-l3m',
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
            text: 'L3M 是一款适用于 iPhone 和 iPad 的本地 AI 应用，在设备上运行开放模型或 Apple 内置模型，并与你的文件对话。',
          },
          {
            type: 'plain-terms',
            text: '你从 App Store 安装，选择 Apple 内置模型或下载一个模型，然后提问；据开发者称，关于文件的回答会显示出处的页码和段落。',
          },
        ],
        items: [
          '维护情况：1.0.0 版发布于 2026 年 11 月 6 日，距本次核查 50 天，不适用过期项目警告。',
          '费用：免费下载，14 天试用，之后是一次性解锁，无订阅；没有来源列出价格。',
          '分析：隐私政策将使用事件列为不可选，并根据 IP 地址得出大致的国家和城市。',
          '开发者：CuprBot Labs Inc.；未给出地址、国家或适用法律所属国家，因此目录不显示总部旗帜。',
          '依据：产品页、隐私政策、使用条款、App Store 页面和 Apple 查询数据，读取于 2026 年 12 月 26 日，未做实测。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测试 L3M。以下关于速度、回答质量和隐私的说法均来自开发者本人。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 L3M 之前',
        content: '**试用结束后 L3M 要求一次性解锁却不列出价格，其政策称使用分析不可选；开始试用前请先读懂这两点。**',
        items: [
          '网站没有突出的内容：[产品页](https://cuprbotlabs.com/products/l3m/)只说“一次性解锁”而没有金额，[App Store 页面](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)也没有显示内购列表；根据[使用条款](https://cuprbotlabs.com/ios/l3m/terms/)，试用只在你主动选择时开始。',
          '已知限制：App Store 注明需要 iOS 18.0 或更高版本且仅支持英语，该应用是首个版本（1.0.0），开发者自己也说手机上的小模型可能出错。',
          '需要注意：根据[隐私政策](https://cuprbotlabs.com/ios/l3m/privacy/)，使用事件不可选，包含查看过的屏幕和使用过的功能；政策列出 Hugging Face、PostHog、RevenueCat 和 Apple iCloud 为网络连接。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、采用 MIT 许可的 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)，或 [Enclave AI](/zh/power-local-llm/enclave-ai-review)。',
          '本页的补充：把价格、分析和平台事实放在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 未安装或测试 L3M。',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'L3M 是什么？',
        content: [
          '**L3M 是 Local Large Language Models 的缩写，是一款在 iPhone 或 iPad 上而非服务器上运行语言模型的聊天应用。** 据开发者称，它在支持 Apple Intelligence 的设备上提供 Apple 设备端模型，提供用已公布指纹校验的 Hugging Face 下载，以及你自己的 GGUF 文件。它还能回答关于 PDF、Word、PowerPoint 和 Excel 文件、笔记本、网页和文字照片的问题，并附引用标签。',
          '该应用由 CuprBot Labs Inc. 以 Private AI Chat Offline: L3M 的名称发布在 App Store，[产品页](https://cuprbotlabs.com/products/l3m/)位于公司网站。该页面仍写着“Coming soon to the App Store”，而 Apple 的查询数据显示 1.0.0 版已于 2026 年 11 月 6 日发布。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**L3M 通过 App Store 安装；未找到直接下载或源代码仓库。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'iPhone 和 iPad',
            '获取途径': '[App Store：Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            '方式': '官方网站',
            '获取途径': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            '方式': '使用条款',
            '获取途径': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: '核查版本：1.0.0，据 [Apple 查询数据](https://itunes.apple.com/lookup?id=6827596001)发布于 2026 年 11 月 6 日，是核查时的最新上游更新。商店页面显示大小为 78.6 MB，模型另算。免费下载，14 天试用，之后一次性解锁；PromptQuorum 未下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**商店将 iOS 18.0 或 iPadOS 18.0 列为最低要求；没有来源公布内存需求。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'iOS 18.0 或更高、iPadOS 18.0 或更高',
          },
          {
            '项目': '其他平台',
            '来源所述': '商店还列出需 Apple M1 或更新芯片的 macOS 15 和 visionOS 2.0；产品页只提 iPhone 和 iPad',
          },
          {
            '项目': '内置模型',
            '来源所述': '支持 Apple Intelligence 的设备上的 Apple 设备端模型',
          },
          {
            '项目': '其他模型',
            '来源所述': 'Hugging Face 下载或你自己的 GGUF 文件',
          },
          {
            '项目': '内存',
            '来源所述': '应用会按模型显示能否容纳；未公布 RAM 最低要求',
          },
          {
            '项目': '语言',
            '来源所述': '商店列明仅支持英语',
          },
        ],
        note: '未核实 Mac 和 Vision 版本是否好用，也没有公布硬件最低要求。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均为开发者在产品页或 App Store 文案中的描述；均未经测试。**',
        ],
        items: [
          '**模型。** Apple 设备端模型、显示大小且可续传并经指纹校验的 Hugging Face 下载，以及你自己的 GGUF 文件；每个模型标注为“运行良好”“内存紧张”“需要检查”或“无法运行”。',
          '**对比。** 向多个模型提同一个问题，并排阅读回答。',
          '**你的文件。** PDF、Word、PowerPoint 和 Excel 文件、笔记本、网页、文本和文字照片，可归入自己命名的分区，带引用标签，并支持按词或按语义搜索。',
          '**工具。** 模型会用到的计算器、日期时间和文件搜索，以及多步骤智能体、相互审阅回答的模型团队和图片提问。',
          '**语音与导出。** 语音输入，用 Apple 语音或可下载的神经语音朗读，以及把整段聊天或单条回答导出为 Markdown 或 PDF。',
          '**控制。** 可随时删除全部内容，或打开你的聊天和文件。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策（2026 年 11 月 3 日生效），问题、回答、文件、照片和语音均在设备上处理，“我们看不到”；政策列出四条独立的网络连接。** 它们是发往 PostHog 的使用事件（始终开启）、从 Hugging Face 下载模型（对方会收到你的 IP 地址和文件名）、通过 Apple 和 RevenueCat 验证购买，以及仅在你发送时经 iCloud 传出的反馈。',
          '政策还称，使用事件带有随机标识符，包含查看过的屏幕和使用过的功能，并由 PostHog 根据 IP 地址推算大致的国家和城市。App Store 的隐私标签由开发者自行填写、未经 Apple 验证，其中把购买记录、电子邮件地址、客户支持和用户 ID 列为关联数据，把大致位置、产品交互和诊断信息列为分析数据。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 iOS 18 或更高版本 iPhone 的用户**，想在手机上试用开放模型和文件问答，并接受试用后的解锁。',
          '**想对比模型的人**，可在同一台设备上并排比较。',
          '**使用自己 GGUF 文件的用户**，需要每个模型的大小和内存提示。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量与速度。** 开发者未公布基准测试，PromptQuorum 也未运行任务；Apple 查询数据中尚无评分。',
          '**隐私说法。** 聊天和文件从不离开手机这一点未与网络流量核对。',
          '**解锁价格。** 没有来源列出，因此总费用未知。',
          '**在 Mac 和 Vision 上的使用。** 商店有列出，产品页没有，且未运行任何测试。',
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
            '主要区别': '用 MLX 在设备上运行开放模型',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '面向本地模型的开源客户端',
          },
          {
            '应用': '[Haplo AI](/zh/power-local-llm/haplo-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '付费 / 闭源',
            '主要区别': '增加图像输入和图像生成',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '免费下载，Pro 订阅 / 闭源',
            '主要区别': '使用本地模型的离线助手',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面确认当前价格、许可和平台。以上均未与 L3M 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'L3M 要多少钱？',
            a: '下载免费，有 14 天试用，之后需要一次性解锁；使用条款称没有订阅。没有来源列出金额，请在试用结束前查看应用内的界面。',
          },
          {
            q: 'L3M 能离线使用吗？',
            a: '开发者称，模型下载到手机后可在飞行模式下使用，仅在下载模型、验证购买、发送使用事件和发送反馈时联网。PromptQuorum 未在离线状态下测试。',
          },
          {
            q: 'L3M 有 Mac 版吗？',
            a: '产品页只提 iPhone 和 iPad，而 App Store 页面列出需要 Apple M1 或更新芯片的 macOS 15。PromptQuorum 未核实它在 Mac 上的运行情况。',
          },
          {
            q: 'L3M 是谁做的？',
            a: 'CuprBot Labs Inc.。政策、条款和公司页面均未给出邮寄地址或注册国家，因此目录不显示总部旗帜。',
          },
          {
            q: 'L3M 的最新版本是什么？',
            a: '据 Apple 查询数据，是 2026 年 11 月 6 日发布的 1.0.0 版。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发者称，L3M 是一款新的 iPhone 和 iPad 应用，在设备上运行 Apple 内置模型或下载的开放模型，并带引用回答关于你文件的问题。另一方面，解锁价格未公布，政策称使用分析不可选，产品页与商店在发布状态和平台上说法不一，质量、速度和隐私方面的说法这里均未测试。请先在应用内确认解锁价格再开始试用，并在亲自核实数据流向之前，不要放入敏感工作内容。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[L3M 产品页](https://cuprbotlabs.com/products/l3m/) — 功能、试用和隐私摘要，核查于 2026 年 12 月 26 日。',
          '[App Store 上的 L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — 兼容性、大小、语言和隐私标签。',
          '[Apple 的 L3M 查询数据](https://itunes.apple.com/lookup?id=6827596001) — 1.0.0 版与 2026 年 11 月 6 日的发布日期。',
          '[L3M 隐私政策](https://cuprbotlabs.com/ios/l3m/privacy/) — 2026 年 11 月 3 日生效。',
          '[L3M 使用条款](https://cuprbotlabs.com/ios/l3m/terms/) — 试用、解锁和可接受的使用，2026 年 11 月 3 日生效。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 点评](/zh/power-local-llm/locally-ai-review) — 在设备上运行开放模型的 iPhone 和 Mac 应用。',
          '[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的 MIT 许可客户端。',
          '[Haplo AI 点评](/zh/power-local-llm/haplo-ai-review) — 带图像输入和生成的付费应用。',
          '[Enclave AI 点评](/zh/power-local-llm/enclave-ai-review) — 带 Pro 订阅的离线助手。',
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
    title: 'L3M 리뷰: 사용 이벤트는 항상 켜짐, 해제 가격은 미공개',
    seoTitle: 'L3M 리뷰: 사용 이벤트 항상 켜짐, 가격 미공개',
    intro: 'L3M(App Store 표기는 Private AI Chat Offline: L3M)은 개발사에 따르면 오픈 언어 모델을 기기에서 실행하고 내 파일에 관한 질문에 답하는 iPhone·iPad 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 제품 페이지, 개인정보 처리방침, 이용 약관, App Store 페이지, Apple 조회 데이터를 반영합니다. PromptQuorum은 L3M을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'L3M은 iPhone과 iPad에서 모델을 실행하지만, 방침상 익명 사용 이벤트는 선택이 아니며 잠금 해제 가격도 공개되지 않았습니다. 지원 기기와 데이터 흐름.',
    twitterDescription: 'L3M은 iPhone과 iPad에서 모델을 실행하지만, 방침상 익명 사용 이벤트는 선택이 아니며 잠금 해제 가격도 공개되지 않았습니다. 지원 기기와 데이터 흐름.',
    audience: '체험 기간 이후 L3M의 비용, 휴대폰 밖으로 나가는 데이터, 지원 기기, 출처가 확인하지 못한 주장을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'L3M 리뷰',
    targetKeywords: [
      'l3m 리뷰',
      'l3m 앱',
      'private ai chat offline l3m',
      'cuprbot labs l3m',
      'l3m 아이폰 로컬 AI',
      'l3m 잠금 해제 가격',
      'l3m 개인정보',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Intelligence',
    ],
    leadAnswerBlock: '**L3M(버전 1.0.0, 2026년 11월 6일 업데이트)은 무료로 내려받을 수 있는 iPhone·iPad 앱으로, 개발사에 따르면 오픈 언어 모델을 기기에서 실행하고 내 파일에 관한 질문에 출처와 함께 답합니다.** 14일 체험 뒤에는 일회성 잠금 해제가 필요하지만 가격을 밝힌 출처가 없고, 개인정보 처리방침은 익명 사용 이벤트가 선택 사항이 아니라고 밝힙니다.',
    quickAnswerTop: {
      ko: {
        question: 'L3M은 휴대폰 밖으로 무언가를 보내나요?',
        answer: '개발사에 따르면 채팅은 보내지 않지만 다른 것은 보냅니다. 개인정보 처리방침에 따르면 익명 사용 이벤트는 항상 PostHog로 전송되고, 모델은 Hugging Face에서 내려받으며, 구매는 Apple과 RevenueCat으로 확인하고, 의견은 직접 보낼 때만 iCloud를 통해 전달됩니다.',
        bullets: [
          '개발사에 따르면 채팅, 파일, 프롬프트, 답변은 휴대폰 밖으로 나가지 않으며 사용 이벤트에도 포함되지 않습니다.',
          'Apple Intelligence 지원 기기에서는 Apple 내장 모델을 바로 쓸 수 있고, 다른 모델은 내려받아야 합니다.',
          '파일 앱이나 Hugging Face 링크로 나만의 GGUF 모델을 추가할 수 있습니다.',
          '모델이 휴대폰에 있으면 비행기 모드에서도 동작한다고 개발사는 밝힙니다.',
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
        label: 'L3M을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'L3M이란?',
        anchor: 'what-is-l3m',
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
            text: 'L3M은 오픈 모델이나 Apple 내장 모델을 기기에서 실행하고 내 파일과 대화하는 iPhone·iPad용 로컬 AI 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치하고 Apple 내장 모델을 쓰거나 모델을 내려받아 질문합니다. 개발사에 따르면 파일에 관한 답변에는 근거가 된 페이지와 구절이 표시됩니다.',
          },
        ],
        items: [
          '유지 관리: 버전 1.0.0은 2026년 11월 6일에 나왔으며 이번 확인 50일 전이므로 오래된 프로젝트 경고는 해당하지 않습니다.',
          '비용: 무료 다운로드, 14일 체험, 이후 구독 없는 일회성 잠금 해제이며 가격을 밝힌 출처는 없습니다.',
          '분석: 개인정보 처리방침은 사용 이벤트를 선택 사항이 아닌 것으로 적고, IP 주소로 대략의 국가와 도시를 파악합니다.',
          '개발사: CuprBot Labs Inc.이며 주소, 국가, 준거법 국가가 제시되지 않아 디렉터리에는 본사 국기를 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 제품 페이지, 개인정보 처리방침, 이용 약관, App Store 페이지, Apple 조회 데이터이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 L3M을 설치, 실행, 측정하지 않았습니다. 아래의 속도, 답변 품질, 개인정보 관련 설명은 개발사 자신의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'L3M을 설치하기 전에',
        content: '**L3M은 체험 후 가격을 밝히지 않은 채 일회성 잠금 해제를 요구하고, 방침상 사용 분석은 선택 사항이 아니라고 하므로 체험을 시작하기 전에 둘 다 확인하십시오.**',
        items: [
          '웹사이트가 앞세우지 않는 점: [제품 페이지](https://cuprbotlabs.com/products/l3m/)는 “일회성 잠금 해제”라고만 하고 금액이 없으며, [App Store 페이지](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)에도 인앱 구입 목록이 표시되지 않습니다. [이용 약관](https://cuprbotlabs.com/ios/l3m/terms/)에 따르면 체험은 직접 선택할 때만 시작됩니다.',
          '알려진 한계: App Store는 iOS 18.0 이상과 영어만 지원한다고 표시하고, 앱은 첫 버전(1.0.0)이며, 휴대폰의 작은 모델은 틀릴 수 있다고 개발사도 밝힙니다.',
          '주의: [개인정보 처리방침](https://cuprbotlabs.com/ios/l3m/privacy/)에 따르면 사용 이벤트는 선택 사항이 아니며 본 화면과 사용한 기능이 포함됩니다. 네트워크 연결로 Hugging Face, PostHog, RevenueCat, Apple iCloud를 명시합니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), MIT 라이선스의 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review).',
          '이 페이지가 더하는 것: 가격, 분석, 지원 기기 정보를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 L3M을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-l3m',
        title: 'L3M이란?',
        content: [
          '**L3M은 Local Large Language Models의 약자로, 서버가 아니라 iPhone이나 iPad에서 언어 모델을 실행하는 채팅 앱입니다.** 개발사에 따르면 Apple Intelligence 지원 기기에서는 Apple 기기 내 모델을, 공개된 지문으로 검증하는 Hugging Face 다운로드를, 그리고 내 GGUF 파일을 쓸 수 있습니다. 또한 PDF, Word, PowerPoint, Excel 파일, 노트북, 웹 페이지, 글자 사진에 관한 질문에 인용 표시와 함께 답합니다.',
          '앱은 CuprBot Labs Inc.가 App Store에 Private AI Chat Offline: L3M이라는 이름으로 게시했으며, [제품 페이지](https://cuprbotlabs.com/products/l3m/)는 회사 사이트에 있습니다. 이 페이지에는 아직 “Coming soon to the App Store”라고 적혀 있지만, Apple 조회 데이터는 버전 1.0.0이 2026년 11월 6일에 출시된 것으로 나옵니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**L3M은 App Store에서 설치하며, 직접 내려받는 방법이나 소스 코드 저장소는 찾지 못했습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'iPhone·iPad',
            '입수 방법': '[App Store: Private AI Chat Offline: L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001)',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[cuprbotlabs.com/products/l3m](https://cuprbotlabs.com/products/l3m/)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[cuprbotlabs.com/ios/l3m/privacy](https://cuprbotlabs.com/ios/l3m/privacy/)',
          },
          {
            '방법': '이용 약관',
            '입수 방법': '[cuprbotlabs.com/ios/l3m/terms](https://cuprbotlabs.com/ios/l3m/terms/)',
          },
        ],
        note: '확인한 버전: 1.0.0. [Apple 조회 데이터](https://itunes.apple.com/lookup?id=6827596001)상 2026년 11월 6일에 출시되었으며 확인 시점의 최신 업스트림 업데이트입니다. 스토어 페이지에 따르면 크기는 78.6 MB이고 모델은 별도입니다. 무료로 내려받고 14일간 체험한 뒤 일회성 잠금 해제를 합니다. PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**스토어는 iOS 18.0 또는 iPadOS 18.0을 최소 요건으로 표시하며, RAM 요구량을 공개한 출처는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 18.0 이상, iPadOS 18.0 이상',
          },
          {
            '항목': '다른 플랫폼',
            '출처의 설명': '스토어는 Apple M1 이상의 macOS 15와 visionOS 2.0도 표시하며, 제품 페이지는 iPhone과 iPad만 언급',
          },
          {
            '항목': '내장 모델',
            '출처의 설명': 'Apple Intelligence 지원 기기의 Apple 기기 내 모델',
          },
          {
            '항목': '다른 모델',
            '출처의 설명': 'Hugging Face 다운로드 또는 직접 추가한 GGUF 파일',
          },
          {
            '항목': '메모리',
            '출처의 설명': '모델별로 들어맞는지 앱이 표시하며 RAM 최소 사양은 미공개',
          },
          {
            '항목': '언어',
            '출처의 설명': '스토어 정보상 영어만 지원',
          },
        ],
        note: 'Mac과 Vision 목록이 제대로 동작하는지는 확인하지 않았고, 하드웨어 최소 사양도 공개되지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 제품 페이지나 App Store 설명에 있는 개발사의 설명이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**모델.** Apple 기기 내 모델, 크기가 표시되고 이어받기와 지문 검증이 되는 Hugging Face 다운로드, 그리고 직접 추가하는 GGUF 파일이 있으며, 각 모델에는 “잘 동작”, “메모리 빠듯”, “확인 필요”, “동작 불가” 표시가 붙습니다.',
          '**비교.** 하나의 질문을 여러 모델에 던져 답변을 나란히 읽을 수 있습니다.',
          '**내 파일.** PDF, Word, PowerPoint, Excel 파일, 노트북, 웹 페이지, 텍스트, 글자 사진을 이름 붙인 구역으로 정리하고, 인용 표시와 단어 또는 의미 기반 검색을 쓸 수 있습니다.',
          '**도구.** 모델이 쓰는 계산기, 날짜와 시간, 파일 검색, 그리고 여러 단계를 수행하는 에이전트, 서로 답변을 검토하는 모델 팀, 사진 질문이 있습니다.',
          '**음성과 내보내기.** 음성 받아쓰기, Apple 음성 또는 내려받는 신경망 음성으로 읽어 주기, 채팅이나 답변 하나를 Markdown 또는 PDF로 내보내기가 가능합니다.',
          '**관리.** 언제든 모든 내용을 삭제하거나 채팅과 파일을 열어 볼 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침(2026년 11월 3일 시행)에 따르면 질문, 답변, 파일, 사진, 음성은 기기에서 처리되며 “저희는 볼 수 없습니다.” 방침은 네 가지 별도의 네트워크 연결을 나열합니다.** PostHog로 가는 사용 이벤트(항상 켜짐), Hugging Face의 모델 다운로드(IP 주소와 파일 이름을 받음), Apple과 RevenueCat을 통한 구매 확인, 직접 보낼 때만 iCloud를 거치는 의견입니다.',
          '방침은 또한 사용 이벤트에 임의의 식별자가 붙고 본 화면과 사용한 기능이 포함되며, PostHog가 IP 주소에서 대략의 국가와 도시를 추정한다고 밝힙니다. Apple이 개발자 제공이며 검증되지 않았다고 표시하는 App Store 개인정보 라벨은 구매 내역, 이메일 주소, 고객 지원, 사용자 ID를 연결된 데이터로, 대략적 위치, 제품 상호작용, 진단 정보를 분석용 데이터로 적고 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iOS 18 이상 iPhone 사용자**로, 휴대폰에서 오픈 모델과 파일 질문을 써 보고 싶고 체험 후 잠금 해제를 받아들일 수 있는 분.',
          '**모델을 비교해 보고 싶은 분.** 한 기기에서 나란히 비교할 수 있습니다.',
          '**직접 만든 GGUF 파일을 쓰는 분**으로 모델별 크기와 메모리 안내가 필요한 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질과 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았으며, Apple 조회 데이터에는 아직 평점이 없습니다.',
          '**개인정보 관련 주장.** 채팅과 파일이 휴대폰 밖으로 나가지 않는다는 점은 네트워크 트래픽과 대조하지 않았습니다.',
          '**잠금 해제 가격.** 밝힌 출처가 없어 총비용을 알 수 없습니다.',
          '**Mac과 Vision 사용.** 스토어에는 있으나 제품 페이지에는 없고 실행도 하지 않았습니다.',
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
            '주요 차이': 'MLX로 오픈 모델을 기기에서 실행',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 모델용 오픈소스 클라이언트',
          },
          {
            '앱': '[Haplo AI](/ko/power-local-llm/haplo-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '주요 차이': '이미지 입력과 이미지 생성 추가',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 다운로드, Pro 구독 / 비공개 소스',
            '주요 차이': '로컬 모델로 동작하는 오프라인 어시스턴트',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 목록에서 확인하십시오. 어느 것도 L3M과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'L3M은 얼마인가요?',
            a: '다운로드는 무료이고 14일 체험이 있으며 이후 일회성 잠금 해제가 필요합니다. 이용 약관에 따르면 구독은 없습니다. 금액을 밝힌 출처가 없으니 체험이 끝나기 전에 앱 안의 화면에서 확인하십시오.',
          },
          {
            q: 'L3M은 오프라인에서 동작하나요?',
            a: '개발사에 따르면 모델이 휴대폰에 있으면 비행기 모드에서 동작하며, 모델 다운로드, 구매 확인, 사용 이벤트, 의견 전송 때만 온라인이 됩니다. PromptQuorum은 오프라인에서 테스트하지 않았습니다.',
          },
          {
            q: 'L3M은 Mac에서도 쓸 수 있나요?',
            a: '제품 페이지는 iPhone과 iPad만 언급하지만 App Store 페이지는 Apple M1 칩 이상의 macOS 15를 표시합니다. Mac에서의 동작은 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: 'L3M은 누가 만들었나요?',
            a: 'CuprBot Labs Inc.입니다. 방침, 약관, 회사 페이지에 우편 주소나 설립 국가가 없어 디렉터리에는 본사 국기를 표시하지 않습니다.',
          },
          {
            q: 'L3M의 최신 버전은 무엇인가요?',
            a: 'Apple 조회 데이터상 2026년 11월 6일에 출시된 버전 1.0.0입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'L3M은 개발사에 따르면 Apple 내장 모델이나 내려받은 오픈 모델을 기기에서 실행하고 내 파일에 관한 질문에 인용과 함께 답하는 새로운 iPhone·iPad 앱입니다. 반면 잠금 해제 가격이 공개되지 않았고, 방침상 사용 분석은 선택 사항이 아니며, 출시 상태와 지원 기기에서 제품 페이지와 스토어 설명이 엇갈리고, 품질·속도·개인정보 주장은 여기서 모두 테스트하지 않았습니다. 앱 안에서 잠금 해제 가격을 확인한 뒤에 체험을 시작하고, 데이터 흐름을 직접 확인하기 전까지는 민감한 작업을 맡기지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[L3M 제품 페이지](https://cuprbotlabs.com/products/l3m/) — 기능, 체험, 개인정보 요약. 2026년 12월 26일 확인.',
          '[App Store의 L3M](https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001) — 호환성, 크기, 언어, 개인정보 라벨.',
          '[Apple의 L3M 조회 데이터](https://itunes.apple.com/lookup?id=6827596001) — 버전 1.0.0과 2026년 11월 6일 출시일.',
          '[L3M 개인정보 처리방침](https://cuprbotlabs.com/ios/l3m/privacy/) — 2026년 11월 3일 시행.',
          '[L3M 이용 약관](https://cuprbotlabs.com/ios/l3m/terms/) — 체험, 잠금 해제, 허용되는 사용. 2026년 11월 3일 시행.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — 오픈 모델을 기기에서 실행하는 iPhone·Mac 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 MIT 라이선스 클라이언트.',
          '[Haplo AI 리뷰](/ko/power-local-llm/haplo-ai-review) — 이미지 입력과 생성을 갖춘 유료 앱.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — Pro 구독이 있는 오프라인 어시스턴트.',
        ],
      },
    },
  },
}
