// Cabin AI Review: iOS 26 and iPhone requirements, models and data flow (FeatureAppPost)
// Slug: cabin-ai-review
// Companion to: locally-ai-review, pocketpal-ai-review, private-llm-review
// Sources (all read 2026-12-26, no hands-on testing): getcabinai.com (home, /support, /privacy last updated 2026-09-24, /guides/offline-ai-iphone,
// /guides/cabin-ai-vs-chatgpt) and the App Store listing id6815649499 via the iTunes lookup API (v1.6, currentVersionReleaseDate 2026-12-07,
// first release 2026-10-09, free, iOS 26.0 or later, 27 MB). Privacy policy states "a company registered in Portugal" -> HQ PT.
// Free app, no currency figures, so no currency localisation. geo-translation: APPLIED (8 locales). ja/ko local example: none found (listing is English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://getcabinai.com',
    nugget: {"angle": "free offline AI chat on iPhone with Apple's on-device model or downloaded open models", "fact": "The app offers local AI chat on iPhone with Apple's built-in model or downloaded Qwen, Gemma and Ministral models; it needs iOS 26 or later, and the downloaded models need an iPhone 15 Pro or later.", "sourceUrl": "https://getcabinai.com/support", "readDate": "2026-12-26"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Cabin AI Review: Free Offline AI Chat for iPhone',
    seoTitle: 'Cabin AI Review: Free Offline AI Chat for iPhone',
    intro: 'Cabin AI is a free iPhone chat app that, per its maker, runs Apple’s built-in model or downloaded open models on the phone, even in Airplane Mode. This review reflects its website, privacy policy and App Store data read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Cabin AI is a free iPhone app for offline AI chat with Apple’s on-device model or downloaded Qwen, Gemma and Ministral models. It needs iOS 26 or later.',
    twitterDescription: 'Cabin AI is a free iPhone app for offline AI chat with Apple’s on-device model or downloaded Qwen, Gemma and Ministral models. It needs iOS 26 or later.',
    audience: 'People with an iPhone who want to know whether Cabin AI will run on it, which models and offline packs it offers, what leaves the phone, and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cabin AI review',
    targetKeywords: [
      'cabin ai review',
      'cabin ai iphone',
      'cabin ai offline',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai local ai app',
      'offline ai iphone app',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI (version 1.6, updated on 7 December 2026) is a free iPhone app for local AI chat that needs iOS 26 and, per its maker, an iPhone 12 Pro, 13 Pro or any 14 or newer.** The built-in Apple model needs Apple Intelligence, larger downloaded models need an iPhone 15 Pro or later, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Will Cabin AI run on my iPhone?',
        answer: 'Only if it runs iOS 26 or later and is an iPhone 12 Pro, 13 Pro or 14 or newer. The maker says you also need Apple Intelligence or about 6 GB of memory, and that Qwen, Gemma and Ministral need an iPhone 15 Pro or later.',
        bullets: [
          'The app is free, with no subscription, in-app purchases or ads, per the maker.',
          'It starts with Apple’s built-in model, or downloads Qwen Mini (about 1.75 GB) first if Apple Intelligence is off.',
          'Extra models are 2.15 to 2.7 GB each and download from Hugging Face.',
          'It is iPhone only, with no Android version.',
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
        label: 'Before You Install Cabin AI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Cabin AI?',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI is a free iPhone app that chats with local AI models on the phone and downloads offline knowledge packs.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, chat with Apple’s built-in model right away, and can add open models and packs that then work without a connection, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.6 was listed on the App Store on 7 December 2026 and the app first appeared on 9 October 2026, so no stale-project warning applies.',
          'Requirements: iOS 26 or later, an iPhone 12 Pro, 13 Pro or 14 and newer, and Apple Intelligence or about 6 GB of memory, per the maker.',
          'Models: Apple’s built-in model plus Qwen, Gemma and Ministral downloads; Gemma is the one listed as able to read photos.',
          'Maker: Polen Works, Unipessoal, LDA, which the privacy policy calls a company registered in Portugal.',
          'Basis: the website, privacy policy and App Store data read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Cabin AI. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Cabin AI',
        content: '**Cabin AI needs a recent iPhone on iOS 26, and its larger models need an iPhone 15 Pro or later, so check your device before you download.**',
        items: [
          'What the App Store page does not lead with: the [support page](https://getcabinai.com/support) says you need Apple Intelligence or at least 6 GB of memory, and that without Apple Intelligence the app first downloads Qwen Mini, about 1.75 GB.',
          'Known limits: per the maker’s [guide](https://getcabinai.com/guides/offline-ai-iphone), the app has no current news, weather or scores, is smaller than data-centre AI, and its answers should be checked when they matter. The listing is in English only.',
          'Be careful: models and packs download from Hugging Face, which per the [privacy policy](https://getcabinai.com/privacy) can see your IP address and which files you fetch. Chats may also sit in your own iCloud or computer backups.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private LLM](/power-local-llm/private-llm-review).',
          'What this page adds: device requirements, model sizes and data flow in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Cabin AI.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'What Is Cabin AI?',
        content: [
          '**Cabin AI is an iPhone chat app whose maker says all answers are generated on the phone’s own chip and nothing you type leaves the device.** Per the website it starts with Apple’s built-in on-device model, lets you add Qwen (about 2.7 GB), Gemma (about 2.49 GB, able to read photos) and Ministral (about 2.15 GB), and lets you switch models mid-chat.',
          'It also offers small offline “packs” that give the models a speciality, such as 50,000 Wikipedia articles (61 MB), travel basics for 240 countries, 82 outdoor and home emergency guides, and city guides for London, New York and San Francisco. The App Store release notes for version 1.6 add Cook, Stargazer and three more city packs; the website listed six packs when read. The maker is Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Cabin AI is installed from the App Store; there is no Android, Mac or desktop version on the sources.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[Cabin AI: Offline & Private on the App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            Option: 'Website',
            'How to get it': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            Option: 'Support',
            'How to get it': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free per the App Store; no in-app purchases or subscription per the maker',
          },
        ],
        note: 'Version reviewed: 1.6, listed as updated on 7 December 2026 per the App Store data, which is the latest upstream update at the time of checking. The app itself is about 27 MB; models are downloaded separately. PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The maker publishes a device list and a memory rule; it publishes no speed or battery figures.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 26 or later',
          },
          {
            Item: 'Devices',
            'What the sources say': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 or later',
          },
          {
            Item: 'Memory',
            'What the sources say': 'Apple Intelligence or at least 6 GB of memory',
          },
          {
            Item: 'Larger models',
            'What the sources say': 'Qwen, Gemma and Ministral need an iPhone 15 Pro or later',
          },
          {
            Item: 'Storage',
            'What the sources say': 'Each extra model is about 2.15 to 2.7 GB; most packs are under 1 MB, Wikipedia 61 MB',
          },
          {
            Item: 'Account',
            'What the sources say': 'None needed; internet only to download models and packs',
          },
        ],
        note: 'No measured speed is published, so how fast it feels on your iPhone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, support pages or App Store listing; none has been tested.**',
        ],
        items: [
          '**Offline chat.** Replies come from the on-device model, also in Airplane Mode, per the maker.',
          '**Several models.** Apple’s built-in model, Qwen, Gemma and Ministral, switchable even mid-conversation; the app shows only models your iPhone can run, with a setting to show all.',
          '**Photos.** You can photograph a plant, menu or sign and ask about it; Gemma is the model listed as able to see photos.',
          '**Offline packs.** Wikipedia, country travel basics, emergency guidance and city transit guides, with replies showing which pack they used.',
          '**Your data.** Export chats at any time, delete single chats or all, or set automatic deletion after 7 or 30 days.',
          '**Download control.** Downloads run in the background, can be limited to Wi-Fi and are shown in the Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, Cabin AI collects no personal data, has no accounts, analytics or crash reporting, and keeps chats and photos in the app’s private storage on the phone.** Photos are resized and saved without metadata, and deleting a chat deletes its photos.',
          'The policy, last updated 24 September 2026, says the app goes online only to download a model you choose from Hugging Face, which can see your IP address, standard iOS request details and the files you download. The Built-in model is Apple’s on-device model, and per the policy conversations are not sent to Apple’s servers. The app asks for camera and photo-picker access only, and chats and settings may be included in your own iCloud or computer backups.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic, and found no public source code for it.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners with a recent model** who want a free offline chat app for everyday questions, drafts and planning.',
          '**Travellers and hikers** who want reference packs, such as transit routes and emergency numbers, that work without signal.',
          '**People who care where their text goes** and accept the maker’s own privacy statements.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker publishes no benchmark and PromptQuorum ran no tasks.',
          '**Privacy claims.** “No data collected” was not checked against the code or network traffic.',
          '**Pack accuracy.** The maker says packs do not include live delays, visas or exchange rates; the survival pack is practical guidance, not medical care.',
          '**Longevity.** The app is under three months old, with one maker and no public source code found.',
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
            'Key difference': 'Free chat app that runs open models on-device through MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'MIT-licensed local AI client that also covers Android',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Paid local AI app for iOS and macOS',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Cabin AI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Cabin AI work offline?',
            a: 'The maker says it works in Airplane Mode and goes online only to download models and packs you choose. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Is Cabin AI free?',
            a: 'The App Store lists it as free, and the maker says there is no subscription, no in-app purchase and no ads.',
          },
          {
            q: 'Does Cabin AI work on Android or Mac?',
            a: 'Its FAQ says there is no Android version, and neither the website nor the App Store listing mentions a Mac version.',
          },
          {
            q: 'Who makes Cabin AI?',
            a: 'The privacy policy names Polen Works, Unipessoal, LDA, a company registered in Portugal, and gives no street address.',
          },
          {
            q: 'What is the latest version of Cabin AI?',
            a: 'The App Store lists [version 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499), updated on 7 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cabin AI is a young, free iPhone app that, per its maker, chats with on-device models and offline packs and keeps your text on the phone. Against that, it needs iOS 26 and a recent iPhone, bigger models need an iPhone 15 Pro or later, it is iPhone only and PromptQuorum found no public source code, and none of its speed or privacy claims was tested here. Check your iPhone against the requirements first, then try it with the built-in model before downloading gigabytes of models.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cabin AI website](https://getcabinai.com) — product summary, models and packs, checked 26 December 2026.',
          '[Cabin AI support](https://getcabinai.com/support) — requirements and FAQ.',
          '[Cabin AI privacy policy](https://getcabinai.com/privacy) — last updated 24 September 2026.',
          '[Offline AI on iPhone guide](https://getcabinai.com/guides/offline-ai-iphone) — devices, model sizes and limits.',
          '[Cabin AI on the App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — version 1.6, free, iOS 26 or later.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — an on-device chat app for iPhone, iPad and Mac.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local AI client for iOS and Android.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid on-device app for iOS and macOS.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Cabin AI Review: Free Offline AI Chat for iPhone',
      description: 'Cabin AI review: free iPhone chat app with on-device models and offline packs. iOS 26 and iPhone requirements, models, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/cabin-ai-review',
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
        audienceType: 'iPhone owners evaluating a local AI chat app',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Cabin AI',
          url: 'https://getcabinai.com',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/cabin-ai-review',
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
          name: 'Cabin AI Review',
          item: 'https://www.promptquorum.com/power-local-llm/cabin-ai-review',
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
    title: 'Cabin AI im Check: Kostenloser Offline-KI-Chat fürs iPhone',
    seoTitle: 'Cabin AI im Check: Kostenloser Offline-KI-Chat fürs iPhone',
    intro: 'Cabin AI ist eine kostenlose iPhone-Chat-App, die laut Hersteller das in iOS integrierte Apple-Modell oder geladene offene Modelle auf dem Telefon ausführt, auch im Flugmodus. Diese Rezension gibt Website, Datenschutzerklärung und App-Store-Daten wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Cabin AI ist eine kostenlose iPhone-App für KI-Chat ohne Internet mit Apples On-Device-Modell oder geladenen Modellen wie Qwen, Gemma, Ministral.',
    twitterDescription: 'Cabin AI ist eine kostenlose iPhone-App für KI-Chat ohne Internet mit Apples On-Device-Modell oder geladenen Modellen wie Qwen, Gemma, Ministral.',
    audience: 'iPhone-Besitzer, die wissen möchten, ob Cabin AI auf ihrem Gerät läuft, welche Modelle und Offline-Pakete es gibt, was das Telefon verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cabin AI Rezension',
    targetKeywords: [
      'cabin ai rezension',
      'cabin ai iphone',
      'cabin ai offline',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai lokale ki app',
      'offline ki iphone app',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI (Version 1.6, aktualisiert am 7. Dezember 2026) ist eine kostenlose iPhone-App für lokale KI-Chats, die iOS 26 und laut Hersteller ein iPhone 12 Pro, 13 Pro oder ein 14 oder neuer voraussetzt.** Das integrierte Apple-Modell braucht Apple Intelligence, größere geladene Modelle ein iPhone 15 Pro oder neuer, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers selbst.',
    quickAnswerTop: {
      de: {
        question: 'Läuft Cabin AI auf meinem iPhone?',
        answer: 'Nur mit iOS 26 oder neuer auf einem iPhone 12 Pro, 13 Pro oder 14 und neuer. Laut Hersteller brauchen Sie außerdem Apple Intelligence oder etwa 6 GB Arbeitsspeicher, und Qwen, Gemma und Ministral setzen ein iPhone 15 Pro oder neuer voraus.',
        bullets: [
          'Die App ist laut Hersteller kostenlos, ohne Abo, In-App-Käufe oder Werbung.',
          'Sie startet mit Apples integriertem Modell oder lädt zuerst Qwen Mini (etwa 1,75 GB), wenn Apple Intelligence aus ist.',
          'Zusätzliche Modelle sind je 2,15 bis 2,7 GB groß und kommen von Hugging Face.',
          'Es gibt nur eine iPhone-Version, keine für Android.',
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
        label: 'Bevor Sie Cabin AI installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Cabin AI?',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI ist eine kostenlose iPhone-App, die mit lokalen KI-Modellen auf dem Telefon chattet und Offline-Wissenspakete lädt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie aus dem App Store, chatten sofort mit Apples integriertem Modell und können offene Modelle und Pakete hinzufügen, die laut Hersteller ohne Verbindung funktionieren.',
          },
        ],
        items: [
          'Pflege: Version 1.6 wurde am 7. Dezember 2026 im App Store geführt, die App erschien erstmals am 9. Oktober 2026; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Voraussetzungen: iOS 26 oder neuer, ein iPhone 12 Pro, 13 Pro oder 14 und neuer sowie Apple Intelligence oder etwa 6 GB Arbeitsspeicher, laut Hersteller.',
          'Modelle: Apples integriertes Modell sowie Downloads von Qwen, Gemma und Ministral; Gemma ist das Modell, das Fotos lesen kann.',
          'Hersteller: Polen Works, Unipessoal, LDA, laut Datenschutzerklärung ein in Portugal eingetragenes Unternehmen.',
          'Grundlage: Website, Datenschutzerklärung und App-Store-Daten, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Cabin AI weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Cabin AI installieren',
        content: '**Cabin AI braucht ein aktuelles iPhone mit iOS 26, und die größeren Modelle verlangen ein iPhone 15 Pro oder neuer. Prüfen Sie Ihr Gerät, bevor Sie etwas laden.**',
        items: [
          'Was die App-Store-Seite nicht in den Vordergrund stellt: Laut [Support-Seite](https://getcabinai.com/support) brauchen Sie Apple Intelligence oder mindestens 6 GB Arbeitsspeicher; ohne Apple Intelligence lädt die App zuerst Qwen Mini mit etwa 1,75 GB.',
          'Bekannte Grenzen: Laut dem [Leitfaden](https://getcabinai.com/guides/offline-ai-iphone) des Herstellers kennt die App keine aktuellen Nachrichten, kein Wetter und keine Ergebnisse, ist kleiner als KI im Rechenzentrum, und wichtige Antworten sollten geprüft werden. Die Store-Seite ist nur auf Englisch.',
          'Vorsicht: Modelle und Pakete kommen von Hugging Face, das laut [Datenschutzerklärung](https://getcabinai.com/privacy) Ihre IP-Adresse und die geladenen Dateien sehen kann. Chats können außerdem in Ihren eigenen iCloud- oder Computer-Backups liegen.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private LLM](/de/power-local-llm/private-llm-review).',
          'Was diese Seite ergänzt: Geräteanforderungen, Modellgrößen und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Cabin AI nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'Was ist Cabin AI?',
        content: [
          '**Cabin AI ist eine iPhone-Chat-App, deren Hersteller sagt, alle Antworten entstünden auf dem Chip des Telefons und nichts, was Sie tippen, verlasse das Gerät.** Laut Website startet sie mit Apples integriertem On-Device-Modell, lässt Sie Qwen (etwa 2,7 GB), Gemma (etwa 2,49 GB, kann Fotos lesen) und Ministral (etwa 2,15 GB) hinzufügen und mitten im Chat das Modell wechseln.',
          'Dazu gibt es kleine Offline-„Pakete“, die den Modellen eine Spezialität geben, etwa 50.000 Wikipedia-Artikel (61 MB), Reisegrundlagen für 240 Länder, 82 Ratgeber für Notfälle draußen und zu Hause sowie Stadtführer für London, New York und San Francisco. Die App-Store-Hinweise zu Version 1.6 nennen zusätzlich Cook, Stargazer und drei weitere Stadtpakete; die Website führte beim Lesen sechs Pakete auf. Hersteller ist Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Cabin AI wird aus dem App Store installiert; Quellen zu einer Android-, Mac- oder Desktop-Version gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone',
            'So erhalten Sie es': '[Cabin AI: Offline & Private im App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Laut App Store kostenlos; laut Hersteller keine In-App-Käufe oder Abos',
          },
        ],
        note: 'Geprüfte Version: 1.6, laut App-Store-Daten am 7. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die App selbst ist etwa 27 MB groß; Modelle werden separat geladen. PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Hersteller nennt eine Geräteliste und eine Speicherregel, aber keine Angaben zu Geschwindigkeit oder Akkuverbrauch.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'iOS 26 oder neuer',
          },
          {
            Punkt: 'Geräte',
            'Das sagen die Quellen': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 oder neuer',
          },
          {
            Punkt: 'Speicher',
            'Das sagen die Quellen': 'Apple Intelligence oder mindestens 6 GB Arbeitsspeicher',
          },
          {
            Punkt: 'Größere Modelle',
            'Das sagen die Quellen': 'Qwen, Gemma und Ministral brauchen ein iPhone 15 Pro oder neuer',
          },
          {
            Punkt: 'Speicherplatz',
            'Das sagen die Quellen': 'Jedes zusätzliche Modell hat etwa 2,15 bis 2,7 GB; die meisten Pakete unter 1 MB, Wikipedia 61 MB',
          },
          {
            Punkt: 'Konto',
            'Das sagen die Quellen': 'Keines nötig; Internet nur zum Laden von Modellen und Paketen',
          },
        ],
        note: 'Es gibt keine gemessene Geschwindigkeit, daher ist das Tempo auf Ihrem iPhone unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von Website, Support-Seiten oder App-Store-Eintrag; nichts davon wurde getestet.**',
        ],
        items: [
          '**Offline-Chat.** Antworten kommen laut Hersteller vom Modell auf dem Gerät, auch im Flugmodus.',
          '**Mehrere Modelle.** Apples integriertes Modell, Qwen, Gemma und Ministral, auch mitten im Gespräch umschaltbar; die App zeigt nur Modelle, die Ihr iPhone ausführen kann, mit einer Einstellung für alle.',
          '**Fotos.** Sie können eine Pflanze, eine Speisekarte oder ein Schild fotografieren und danach fragen; Gemma ist das Modell, das Fotos sehen kann.',
          '**Offline-Pakete.** Wikipedia, Reisegrundlagen für Länder, Notfallratgeber und Nahverkehrsführer für Städte; Antworten zeigen, welches Paket sie genutzt haben.',
          '**Ihre Daten.** Chats jederzeit exportieren, einzeln oder alle löschen oder nach 7 oder 30 Tagen automatisch löschen lassen.',
          '**Download-Steuerung.** Downloads laufen im Hintergrund, lassen sich auf WLAN beschränken und erscheinen in der Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt Cabin AI keine personenbezogenen Daten, hat keine Konten, keine Analyse und keine Absturzberichte und hält Chats und Fotos im privaten Speicher der App auf dem Telefon.** Fotos werden verkleinert und ohne Metadaten gespeichert, und beim Löschen eines Chats verschwinden auch seine Fotos.',
          'Die Erklärung, zuletzt am 24. September 2026 aktualisiert, sagt, die App gehe nur online, um ein gewähltes Modell von Hugging Face zu laden; dort sind IP-Adresse, übliche iOS-Anfragedaten und die geladenen Dateien sichtbar. Das integrierte Modell ist Apples On-Device-Modell, und laut Erklärung gehen Gespräche nicht an Apples Server. Die App verlangt nur Kamerazugriff und die Foto-Auswahl, und Chats und Einstellungen können in Ihren eigenen iCloud- oder Computer-Backups enthalten sein.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht, und es fand keinen öffentlichen Quellcode der App.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer mit einem aktuellen Modell**, die eine kostenlose Offline-Chat-App für Alltagsfragen, Entwürfe und Planung möchten.',
          '**Reisende und Wanderer**, die Nachschlagepakete wie Verkehrsverbindungen und Notrufnummern ohne Netz nutzen möchten.',
          '**Menschen, denen wichtig ist, wohin ihr Text geht**, und die den Datenschutzangaben des Herstellers folgen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzangaben.** „Keine Daten erhoben“ wurde nicht am Code oder am Netzwerkverkehr geprüft.',
          '**Genauigkeit der Pakete.** Laut Hersteller enthalten sie keine Live-Verspätungen, Visa oder Wechselkurse; das Survival-Paket ist praktische Anleitung, keine medizinische Versorgung.',
          '**Beständigkeit.** Die App ist keine drei Monate alt, hat einen Hersteller und keinen gefundenen öffentlichen Quellcode.',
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
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            'Wesentlicher Unterschied': 'Kostenlose Chat-App, die offene Modelle über MLX auf dem Gerät ausführt',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Lokaler KI-Client unter MIT-Lizenz, der auch Android abdeckt',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wesentlicher Unterschied': 'Kostenpflichtige lokale KI-App für iOS und macOS',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Cabin AI getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Cabin AI offline?',
            a: 'Der Hersteller sagt, sie funktioniere im Flugmodus und gehe nur zum Laden gewählter Modelle und Pakete online. PromptQuorum hat sie nicht ohne Netz getestet.',
          },
          {
            q: 'Ist Cabin AI kostenlos?',
            a: 'Der App Store führt sie als kostenlos, und der Hersteller sagt, es gebe kein Abo, keine In-App-Käufe und keine Werbung.',
          },
          {
            q: 'Gibt es Cabin AI für Android oder Mac?',
            a: 'Laut FAQ gibt es keine Android-Version, und weder Website noch App-Store-Eintrag erwähnen eine Mac-Version.',
          },
          {
            q: 'Wer steckt hinter Cabin AI?',
            a: 'Die Datenschutzerklärung nennt Polen Works, Unipessoal, LDA, ein in Portugal eingetragenes Unternehmen, ohne Straßenadresse.',
          },
          {
            q: 'Welche Version von Cabin AI ist aktuell?',
            a: 'Der App Store führt [Version 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499), aktualisiert am 7. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Cabin AI ist eine junge, kostenlose iPhone-App, die laut Hersteller mit Modellen auf dem Gerät und Offline-Paketen chattet und Ihren Text auf dem Telefon hält. Dagegen stehen: iOS 26 und ein aktuelles iPhone sind nötig, größere Modelle brauchen ein iPhone 15 Pro oder neuer, die App gibt es nur für iPhone und PromptQuorum fand keinen öffentlichen Quellcode, und weder Geschwindigkeits- noch Datenschutzangaben wurden hier getestet. Prüfen Sie zuerst Ihr iPhone gegen die Voraussetzungen und probieren Sie dann das integrierte Modell, bevor Sie Gigabyte an Modellen laden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cabin-AI-Website](https://getcabinai.com) — Produktübersicht, Modelle und Pakete, geprüft am 26. Dezember 2026.',
          '[Cabin-AI-Support](https://getcabinai.com/support) — Voraussetzungen und FAQ.',
          '[Cabin-AI-Datenschutzerklärung](https://getcabinai.com/privacy) — zuletzt am 24. September 2026 aktualisiert.',
          '[Leitfaden Offline-KI auf dem iPhone](https://getcabinai.com/guides/offline-ai-iphone) — Geräte, Modellgrößen und Grenzen.',
          '[Cabin AI im App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — Version 1.6, kostenlos, iOS 26 oder neuer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine On-Device-Chat-App für iPhone, iPad und Mac.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein Open-Source-Client für lokale KI auf iOS und Android.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige On-Device-App für iOS und macOS.',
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
    title: 'Cabin AI: chat de IA gratis y sin conexión en iPhone',
    seoTitle: 'Cabin AI: chat de IA gratis y sin conexión en iPhone',
    intro: 'Cabin AI es una app de chat gratuita para iPhone que, según su fabricante, ejecuta el modelo integrado de Apple o modelos abiertos descargados en el teléfono, incluso en modo avión. Esta reseña recoge su web, su política de privacidad y los datos de la App Store leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Cabin AI es una app gratuita de chat con IA sin conexión para iPhone: usa el modelo de Apple o Qwen, Gemma y Ministral descargados. Requiere iOS 26.',
    twitterDescription: 'Cabin AI es una app gratuita de chat con IA sin conexión para iPhone: usa el modelo de Apple o Qwen, Gemma y Ministral descargados. Requiere iOS 26.',
    audience: 'Personas con iPhone que quieren saber si Cabin AI funcionará en su móvil, qué modelos y paquetes sin conexión ofrece, qué sale del teléfono y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Cabin AI',
    targetKeywords: [
      'reseña cabin ai',
      'cabin ai iphone',
      'cabin ai sin conexión',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai app de ia local',
      'ia sin conexión iphone',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI (versión 1.6, actualizada el 7 de diciembre de 2026) es una app gratuita de IA local para iPhone que requiere iOS 26 y, según su fabricante, un iPhone 12 Pro, 13 Pro o 14 o posterior.** El modelo integrado de Apple necesita Apple Intelligence, los modelos descargados más grandes un iPhone 15 Pro o posterior, y todo lo descrito aquí es afirmación del propio fabricante.',
    quickAnswerTop: {
      es: {
        question: '¿Funcionará Cabin AI en mi iPhone?',
        answer: 'Solo con iOS 26 o posterior en un iPhone 12 Pro, 13 Pro o 14 o posterior. Según el fabricante, también hace falta Apple Intelligence o unos 6 GB de memoria, y Qwen, Gemma y Ministral requieren un iPhone 15 Pro o posterior.',
        bullets: [
          'La app es gratuita, sin suscripción, compras integradas ni anuncios, según el fabricante.',
          'Arranca con el modelo integrado de Apple, o descarga primero Qwen Mini (unos 1,75 GB) si Apple Intelligence está desactivada.',
          'Los modelos adicionales pesan de 2,15 a 2,7 GB cada uno y se descargan de Hugging Face.',
          'Solo existe para iPhone, sin versión de Android.',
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
        label: 'Antes de instalar Cabin AI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Cabin AI?',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI es una app gratuita para iPhone que conversa con modelos de IA locales en el teléfono y descarga paquetes de conocimiento sin conexión.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store, chateas enseguida con el modelo integrado de Apple y puedes añadir modelos abiertos y paquetes que, según el fabricante, funcionan sin conexión.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.6 figuraba en la App Store el 7 de diciembre de 2026 y la app apareció el 9 de octubre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Requisitos: iOS 26 o posterior, un iPhone 12 Pro, 13 Pro o 14 o posterior, y Apple Intelligence o unos 6 GB de memoria, según el fabricante.',
          'Modelos: el modelo integrado de Apple y descargas de Qwen, Gemma y Ministral; Gemma es el que puede leer fotos.',
          'Fabricante: Polen Works, Unipessoal, LDA, que la política de privacidad describe como empresa registrada en Portugal.',
          'Base: web, política de privacidad y datos de la App Store leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Cabin AI. Las afirmaciones sobre velocidad, calidad y privacidad de abajo son del fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Cabin AI',
        content: '**Cabin AI necesita un iPhone reciente con iOS 26 y sus modelos más grandes un iPhone 15 Pro o posterior: comprueba tu dispositivo antes de descargar nada.**',
        items: [
          'Lo que la ficha de la App Store no destaca: según la [página de soporte](https://getcabinai.com/support), hace falta Apple Intelligence o al menos 6 GB de memoria; sin Apple Intelligence, la app descarga primero Qwen Mini, de unos 1,75 GB.',
          'Límites conocidos: según la [guía](https://getcabinai.com/guides/offline-ai-iphone) del fabricante, la app no conoce noticias, tiempo ni resultados actuales, es más pequeña que la IA de un centro de datos y conviene revisar sus respuestas cuando importan. La ficha solo está en inglés.',
          'Precaución: los modelos y paquetes se descargan de Hugging Face, que según la [política de privacidad](https://getcabinai.com/privacy) puede ver tu dirección IP y los archivos que descargas. Los chats también pueden estar en tus propias copias de seguridad de iCloud u ordenador.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private LLM](/es/power-local-llm/private-llm-review).',
          'Lo que añade esta página: requisitos del dispositivo, tamaños de modelos y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Cabin AI.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: '¿Qué es Cabin AI?',
        content: [
          '**Cabin AI es una app de chat para iPhone cuyo fabricante dice que todas las respuestas se generan en el chip del teléfono y que nada de lo que escribes sale del dispositivo.** Según la web, arranca con el modelo integrado de Apple en el dispositivo, permite añadir Qwen (unos 2,7 GB), Gemma (unos 2,49 GB, capaz de leer fotos) y Ministral (unos 2,15 GB) y cambiar de modelo a mitad de conversación.',
          'También ofrece pequeños «paquetes» sin conexión que dan una especialidad a los modelos: 50 000 artículos de Wikipedia (61 MB), datos básicos de viaje de 240 países, 82 guías de emergencia al aire libre y en casa, y guías de ciudad de Londres, Nueva York y San Francisco. Las notas de la versión 1.6 en la App Store añaden Cook, Stargazer y tres paquetes de ciudades más; la web mostraba seis paquetes al leerla. El fabricante es Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Cabin AI se instala desde la App Store; las fuentes no indican versión para Android, Mac ni escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Cómo conseguirla': '[Cabin AI: Offline & Private en la App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirla': 'Gratuita según la App Store; sin compras integradas ni suscripción según el fabricante',
          },
        ],
        note: 'Versión revisada: 1.6, actualizada el 7 de diciembre de 2026 según los datos de la App Store, la última actualización de origen en el momento de la comprobación. La app ocupa unos 27 MB; los modelos se descargan aparte. PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**El fabricante publica una lista de dispositivos y una regla de memoria, pero ninguna cifra de velocidad ni de batería.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS 26 o posterior',
          },
          {
            Elemento: 'Dispositivos',
            'Qué dicen las fuentes': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 o posterior',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'Apple Intelligence o al menos 6 GB de memoria',
          },
          {
            Elemento: 'Modelos grandes',
            'Qué dicen las fuentes': 'Qwen, Gemma y Ministral requieren un iPhone 15 Pro o posterior',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'Cada modelo adicional pesa unos 2,15 a 2,7 GB; la mayoría de los paquetes menos de 1 MB, Wikipedia 61 MB',
          },
          {
            Elemento: 'Cuenta',
            'Qué dicen las fuentes': 'Ninguna; internet solo para descargar modelos y paquetes',
          },
        ],
        note: 'No hay velocidad medida publicada, así que se desconoce lo fluida que irá en tu iPhone.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, las páginas de soporte o la ficha de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Chat sin conexión.** Las respuestas vienen del modelo en el dispositivo, también en modo avión, según el fabricante.',
          '**Varios modelos.** El modelo integrado de Apple, Qwen, Gemma y Ministral, intercambiables a mitad de conversación; la app solo muestra los modelos que tu iPhone puede ejecutar, con un ajuste para verlos todos.',
          '**Fotos.** Puedes fotografiar una planta, una carta o un cartel y preguntar; Gemma es el modelo indicado como capaz de ver fotos.',
          '**Paquetes sin conexión.** Wikipedia, datos básicos de viaje por país, guías de emergencia y de transporte urbano, y las respuestas indican qué paquete usaron.',
          '**Tus datos.** Exporta los chats cuando quieras, borra uno o todos, o programa el borrado automático a los 7 o 30 días.',
          '**Control de descargas.** Se hacen en segundo plano, pueden limitarse al Wi-Fi y aparecen en la Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, Cabin AI no recopila datos personales, no tiene cuentas, analítica ni informes de fallos, y guarda chats y fotos en el almacenamiento privado de la app en el teléfono.** Las fotos se reducen y se guardan sin metadatos, y al borrar un chat se borran sus fotos.',
          'La política, actualizada por última vez el 24 de septiembre de 2026, dice que la app solo se conecta para descargar un modelo que elijas desde Hugging Face, que puede ver tu dirección IP, datos habituales de solicitud de iOS y los archivos descargados. El modelo integrado es el modelo de Apple en el dispositivo y, según la política, las conversaciones no se envían a los servidores de Apple. La app solo pide acceso a la cámara y al selector de fotos, y chats y ajustes pueden incluirse en tus propias copias de seguridad de iCloud u ordenador.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red y no encontró código fuente público de la app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con un iPhone reciente** que quieren una app de chat sin conexión gratuita para preguntas cotidianas, borradores y planificación.',
          '**Viajeros y senderistas** que quieren paquetes de consulta, como rutas de transporte y números de emergencia, que funcionen sin cobertura.',
          '**Quienes quieren saber adónde va su texto** y aceptan las declaraciones de privacidad del fabricante.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El fabricante no publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Declaraciones de privacidad.** «No se recopilan datos» no se comprobó con el código ni con el tráfico de red.',
          '**Exactitud de los paquetes.** Según el fabricante, no incluyen retrasos en directo, visados ni tipos de cambio; el paquete de supervivencia es orientación práctica, no atención médica.',
          '**Continuidad.** La app tiene menos de tres meses, un solo fabricante y no se encontró código fuente público.',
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
            'Precio / licencia': 'Gratuita / código cerrado',
            'Diferencia principal': 'App de chat gratuita que ejecuta modelos abiertos en el dispositivo con MLX',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratuita / MIT',
            'Diferencia principal': 'Cliente de IA local con licencia MIT que también cubre Android',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia principal': 'App de IA local de pago para iOS y macOS',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha. Ninguna se probó frente a Cabin AI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Cabin AI sin conexión?',
            a: 'El fabricante dice que funciona en modo avión y que solo se conecta para descargar los modelos y paquetes que eliges. PromptQuorum no la probó sin red.',
          },
          {
            q: '¿Es gratuita Cabin AI?',
            a: 'La App Store la lista como gratuita y el fabricante dice que no hay suscripción, compras integradas ni anuncios.',
          },
          {
            q: '¿Hay Cabin AI para Android o Mac?',
            a: 'Su FAQ dice que no hay versión de Android, y ni la web ni la ficha de la App Store mencionan una versión para Mac.',
          },
          {
            q: '¿Quién hace Cabin AI?',
            a: 'La política de privacidad nombra a Polen Works, Unipessoal, LDA, empresa registrada en Portugal, sin dirección postal.',
          },
          {
            q: '¿Cuál es la última versión de Cabin AI?',
            a: 'La App Store lista la [versión 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499), actualizada el 7 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Cabin AI es una app gratuita y joven para iPhone que, según su fabricante, conversa con modelos en el dispositivo y paquetes sin conexión y mantiene tu texto en el teléfono. En contra: requiere iOS 26 y un iPhone reciente, los modelos grandes un iPhone 15 Pro o posterior, solo existe para iPhone y PromptQuorum no encontró código fuente público, y ni sus afirmaciones de velocidad ni de privacidad se probaron aquí. Comprueba primero tu iPhone con los requisitos y prueba después el modelo integrado antes de descargar gigabytes de modelos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Cabin AI](https://getcabinai.com) — resumen del producto, modelos y paquetes, consultada el 26 de diciembre de 2026.',
          '[Soporte de Cabin AI](https://getcabinai.com/support) — requisitos y FAQ.',
          '[Política de privacidad de Cabin AI](https://getcabinai.com/privacy) — actualizada el 24 de septiembre de 2026.',
          '[Guía de IA sin conexión en iPhone](https://getcabinai.com/guides/offline-ai-iphone) — dispositivos, tamaños de modelos y límites.',
          '[Cabin AI en la App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — versión 1.6, gratuita, iOS 26 o posterior.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat en el dispositivo para iPhone, iPad y Mac.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de IA local de código abierto para iOS y Android.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de pago en el dispositivo para iOS y macOS.',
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
    title: 'Cabin AI : chat IA gratuit hors ligne sur iPhone',
    seoTitle: 'Cabin AI : chat IA gratuit hors ligne sur iPhone',
    intro: 'Cabin AI est une application de chat gratuite pour iPhone qui, selon son éditeur, exécute le modèle intégré d’Apple ou des modèles ouverts téléchargés sur le téléphone, même en mode avion. Cet avis reprend le site, la politique de confidentialité et les données de l’App Store lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Cabin AI est une appli iPhone gratuite de chat IA hors ligne avec le modèle Apple sur l’appareil ou Qwen, Gemma et Ministral téléchargés. Exige iOS 26.',
    twitterDescription: 'Cabin AI est une appli iPhone gratuite de chat IA hors ligne avec le modèle Apple sur l’appareil ou Qwen, Gemma et Ministral téléchargés. Exige iOS 26.',
    audience: 'Les possesseurs d’iPhone qui veulent savoir si Cabin AI fonctionnera chez eux, quels modèles et packs hors ligne elle propose, ce qui quitte le téléphone et quelles affirmations les sources laissent non confirmées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Cabin AI',
    targetKeywords: [
      'avis cabin ai',
      'cabin ai iphone',
      'cabin ai hors ligne',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai application ia locale',
      'ia hors ligne iphone',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI (version 1.6, mise à jour le 7 décembre 2026) est une application gratuite d’IA locale pour iPhone qui exige iOS 26 et, selon son éditeur, un iPhone 12 Pro, 13 Pro ou 14 et plus récent.** Le modèle intégré d’Apple demande Apple Intelligence, les gros modèles téléchargés un iPhone 15 Pro ou plus récent, et tout comportement décrit ici est une affirmation de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'Cabin AI fonctionnera-t-elle sur mon iPhone ?',
        answer: 'Seulement avec iOS 26 ou plus récent sur un iPhone 12 Pro, 13 Pro ou 14 et plus récent. Selon l’éditeur, il faut aussi Apple Intelligence ou environ 6 Go de mémoire, et Qwen, Gemma et Ministral demandent un iPhone 15 Pro ou plus récent.',
        bullets: [
          'L’application est gratuite, sans abonnement, achat intégré ni publicité, selon l’éditeur.',
          'Elle démarre avec le modèle intégré d’Apple, ou télécharge d’abord Qwen Mini (environ 1,75 Go) si Apple Intelligence est désactivée.',
          'Les modèles supplémentaires pèsent de 2,15 à 2,7 Go chacun et viennent de Hugging Face.',
          'Elle n’existe que sur iPhone, sans version Android.',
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
        label: 'Avant d’installer Cabin AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Cabin AI ?',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI est une application gratuite pour iPhone qui discute avec des modèles d’IA locaux sur le téléphone et télécharge des packs de connaissances hors ligne.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, discutez tout de suite avec le modèle intégré d’Apple et pouvez ajouter des modèles ouverts et des packs qui, selon l’éditeur, fonctionnent sans connexion.',
          },
        ],
        items: [
          'Maintenance : la version 1.6 figurait sur l’App Store le 7 décembre 2026 et l’application est apparue le 9 octobre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prérequis : iOS 26 ou plus récent, un iPhone 12 Pro, 13 Pro ou 14 et plus récent, et Apple Intelligence ou environ 6 Go de mémoire, selon l’éditeur.',
          'Modèles : le modèle intégré d’Apple et des téléchargements Qwen, Gemma et Ministral ; Gemma est celui qui peut lire des photos.',
          'Éditeur : Polen Works, Unipessoal, LDA, que la politique de confidentialité décrit comme une société enregistrée au Portugal.',
          'Base : site, politique de confidentialité et données de l’App Store lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Cabin AI. Les affirmations sur la vitesse, la qualité et la confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Cabin AI',
        content: '**Cabin AI exige un iPhone récent sous iOS 26 et ses gros modèles un iPhone 15 Pro ou plus récent : vérifiez votre appareil avant de télécharger.**',
        items: [
          'Ce que la fiche App Store ne met pas en avant : selon la [page d’assistance](https://getcabinai.com/support), il faut Apple Intelligence ou au moins 6 Go de mémoire ; sans Apple Intelligence, l’application télécharge d’abord Qwen Mini, environ 1,75 Go.',
          'Limites connues : d’après le [guide](https://getcabinai.com/guides/offline-ai-iphone) de l’éditeur, l’application ignore l’actualité, la météo et les scores, est plus petite qu’une IA de centre de données, et ses réponses importantes sont à vérifier. La fiche est en anglais uniquement.',
          'Prudence : les modèles et packs viennent de Hugging Face, qui peut, selon la [politique de confidentialité](https://getcabinai.com/privacy), voir votre adresse IP et les fichiers téléchargés. Les discussions peuvent aussi figurer dans vos propres sauvegardes iCloud ou ordinateur.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private LLM](/fr/power-local-llm/private-llm-review).',
          'Ce que cette page apporte : prérequis d’appareil, tailles de modèles et flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Cabin AI.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'Qu’est-ce que Cabin AI ?',
        content: [
          '**Cabin AI est une application de chat pour iPhone dont l’éditeur affirme que toutes les réponses sont générées par la puce du téléphone et que rien de ce que vous saisissez ne quitte l’appareil.** Selon le site, elle démarre avec le modèle intégré d’Apple, permet d’ajouter Qwen (environ 2,7 Go), Gemma (environ 2,49 Go, capable de lire des photos) et Ministral (environ 2,15 Go) et de changer de modèle en pleine conversation.',
          'Elle propose aussi de petits « packs » hors ligne qui donnent une spécialité aux modèles : 50 000 articles Wikipédia (61 Mo), l’essentiel pour voyager dans 240 pays, 82 guides d’urgence en plein air et à la maison, et des guides de ville pour Londres, New York et San Francisco. Les notes de version 1.6 de l’App Store ajoutent Cook, Stargazer et trois autres packs de villes ; le site en listait six à la lecture. L’éditeur est Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Cabin AI s’installe depuis l’App Store ; les sources n’indiquent aucune version Android, Mac ou bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Comment l’obtenir': '[Cabin AI: Offline & Private sur l’App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuite selon l’App Store ; ni achat intégré ni abonnement selon l’éditeur',
          },
        ],
        note: 'Version examinée : 1.6, mise à jour le 7 décembre 2026 selon les données de l’App Store, soit la dernière mise à jour en amont au moment de la vérification. L’application pèse environ 27 Mo ; les modèles se téléchargent séparément. PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’éditeur publie une liste d’appareils et une règle de mémoire, mais aucune donnée de vitesse ou de batterie.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 26 ou plus récent',
          },
          {
            'Élément': 'Appareils',
            'Ce que disent les sources': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 ou plus récent',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Apple Intelligence ou au moins 6 Go de mémoire',
          },
          {
            'Élément': 'Gros modèles',
            'Ce que disent les sources': 'Qwen, Gemma et Ministral demandent un iPhone 15 Pro ou plus récent',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Chaque modèle supplémentaire pèse environ 2,15 à 2,7 Go ; la plupart des packs moins de 1 Mo, Wikipédia 61 Mo',
          },
          {
            'Élément': 'Compte',
            'Ce que disent les sources': 'Aucun ; Internet seulement pour télécharger modèles et packs',
          },
        ],
        note: 'Aucune vitesse mesurée n’est publiée : la fluidité sur votre iPhone est inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, des pages d’assistance ou de la fiche App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Chat hors ligne.** Les réponses viennent du modèle sur l’appareil, aussi en mode avion, selon l’éditeur.',
          '**Plusieurs modèles.** Le modèle intégré d’Apple, Qwen, Gemma et Ministral, interchangeables en pleine conversation ; l’application n’affiche que les modèles que votre iPhone peut exécuter, avec un réglage pour tout voir.',
          '**Photos.** Vous pouvez photographier une plante, un menu ou un panneau et poser une question ; Gemma est le modèle indiqué comme capable de voir les photos.',
          '**Packs hors ligne.** Wikipédia, essentiel de voyage par pays, conseils d’urgence et guides de transports urbains, les réponses indiquant le pack utilisé.',
          '**Vos données.** Exportez les discussions à tout moment, supprimez-en une ou toutes, ou programmez une suppression automatique après 7 ou 30 jours.',
          '**Contrôle des téléchargements.** Ils se font en arrière-plan, peuvent être limités au Wi-Fi et s’affichent dans la Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, Cabin AI ne collecte aucune donnée personnelle, n’a ni compte, ni analyse, ni rapport de plantage, et conserve discussions et photos dans le stockage privé de l’application sur le téléphone.** Les photos sont redimensionnées et enregistrées sans métadonnées, et supprimer une discussion supprime ses photos.',
          'La politique, mise à jour le 24 septembre 2026, indique que l’application ne se connecte que pour télécharger un modèle choisi depuis Hugging Face, qui peut voir votre adresse IP, les informations de requête iOS courantes et les fichiers téléchargés. Le modèle intégré est le modèle sur appareil d’Apple et, selon la politique, les conversations ne sont pas envoyées aux serveurs d’Apple. L’application ne demande que l’appareil photo et le sélecteur de photos, et discussions et réglages peuvent figurer dans vos propres sauvegardes iCloud ou ordinateur.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des affirmations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau, et n’a trouvé aucun code source public de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les possesseurs d’un iPhone récent** qui veulent une application de chat hors ligne gratuite pour les questions courantes, les brouillons et la planification.',
          '**Les voyageurs et randonneurs** qui veulent des packs de référence, comme les itinéraires de transport et les numéros d’urgence, sans réseau.',
          '**Ceux qui veulent savoir où va leur texte** et acceptent les déclarations de confidentialité de l’éditeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Déclarations de confidentialité.** « Aucune donnée collectée » n’a été vérifié ni dans le code ni dans le trafic réseau.',
          '**Exactitude des packs.** Selon l’éditeur, ils n’incluent ni retards en direct, ni visas, ni taux de change ; le pack de survie est un conseil pratique, pas un soin médical.',
          '**Pérennité.** L’application a moins de trois mois, un seul éditeur et aucun code source public trouvé.',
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
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence principale': 'Application de chat gratuite qui exécute des modèles ouverts sur l’appareil via MLX',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client d’IA locale sous licence MIT qui couvre aussi Android',
          },
          {
            Application: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / propriétaire',
            'Différence principale': 'Application d’IA locale payante pour iOS et macOS',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune n’a été testée face à Cabin AI.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Cabin AI fonctionne-t-elle hors ligne ?',
            a: 'L’éditeur affirme qu’elle fonctionne en mode avion et ne se connecte que pour télécharger les modèles et packs choisis. PromptQuorum ne l’a pas testée sans réseau.',
          },
          {
            q: 'Cabin AI est-elle gratuite ?',
            a: 'L’App Store l’indique gratuite, et l’éditeur dit n’avoir ni abonnement, ni achat intégré, ni publicité.',
          },
          {
            q: 'Cabin AI existe-t-elle sur Android ou Mac ?',
            a: 'Sa FAQ indique qu’il n’y a pas de version Android, et ni le site ni la fiche App Store ne mentionnent de version Mac.',
          },
          {
            q: 'Qui édite Cabin AI ?',
            a: 'La politique de confidentialité nomme Polen Works, Unipessoal, LDA, société enregistrée au Portugal, sans adresse postale.',
          },
          {
            q: 'Quelle est la dernière version de Cabin AI ?',
            a: 'L’App Store indique la [version 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499), mise à jour le 7 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cabin AI est une application gratuite et récente pour iPhone qui, selon son éditeur, discute avec des modèles sur l’appareil et des packs hors ligne et garde votre texte sur le téléphone. En face : iOS 26 et un iPhone récent sont requis, les gros modèles demandent un iPhone 15 Pro ou plus récent, elle n’existe que sur iPhone et PromptQuorum n’a trouvé aucun code source public, et ni ses affirmations de vitesse ni de confidentialité n’ont été testées ici. Vérifiez d’abord votre iPhone par rapport aux prérequis, puis essayez le modèle intégré avant de télécharger des gigaoctets de modèles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Cabin AI](https://getcabinai.com) — présentation, modèles et packs, consulté le 26 décembre 2026.',
          '[Assistance Cabin AI](https://getcabinai.com/support) — prérequis et FAQ.',
          '[Politique de confidentialité de Cabin AI](https://getcabinai.com/privacy) — mise à jour le 24 septembre 2026.',
          '[Guide de l’IA hors ligne sur iPhone](https://getcabinai.com/guides/offline-ai-iphone) — appareils, tailles de modèles et limites.',
          '[Cabin AI sur l’App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — version 1.6, gratuite, iOS 26 ou plus récent.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une application de chat sur appareil pour iPhone, iPad et Mac.',
          '[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client d’IA locale open source pour iOS et Android.',
          '[Avis sur Private LLM](/fr/power-local-llm/private-llm-review) — une application payante sur appareil pour iOS et macOS.',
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
    title: 'Cabin AI：iPhoneの無料オフラインAIチャット',
    seoTitle: 'Cabin AI：iPhoneの無料オフラインAIチャット',
    intro: 'Cabin AIは、開発元によればAppleの内蔵モデルやダウンロードした公開モデルをiPhone上で、機内モードでも実行する無料のチャットアプリです。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeのデータに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Cabin AIはiPhone向けの無料オフラインAIチャットアプリです。AppleのオンデバイスモデルやダウンロードしたQwen、Gemma、Ministralが使えます。iOS 26が必要です。',
    twitterDescription: 'Cabin AIはiPhone向けの無料オフラインAIチャットアプリです。AppleのオンデバイスモデルやダウンロードしたQwen、Gemma、Ministralが使えます。iOS 26が必要です。',
    audience: 'Cabin AIが自分のiPhoneで動くか、どんなモデルとオフラインパックがあるか、何が端末の外に出るか、情報源が確認できていない点は何かを知りたいiPhoneユーザー。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cabin AI レビュー',
    targetKeywords: [
      'cabin ai レビュー',
      'cabin ai iphone',
      'cabin ai オフライン',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai ローカルAIアプリ',
      'オフラインAI iPhone',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI（バージョン1.6、2026年12月7日更新）は、iOS 26が必要で、開発元によればiPhone 12 Pro、13 Pro、または14以降で動く、無料のローカルAIチャット用iPhoneアプリです。**内蔵のAppleモデルにはApple Intelligenceが必要で、ダウンロードする大きなモデルにはiPhone 15 Pro以降が必要です。ここに書く動作はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Cabin AIは自分のiPhoneで動きますか？',
        answer: 'iOS 26以降を搭載したiPhone 12 Pro、13 Pro、または14以降でのみ動きます。開発元によれば、Apple Intelligenceまたは約6GBのメモリも必要で、Qwen、Gemma、MinistralにはiPhone 15 Pro以降が必要です。',
        bullets: [
          '開発元によれば、アプリは無料で、サブスクリプション、アプリ内課金、広告はありません。',
          'Appleの内蔵モデルで始まり、Apple Intelligenceがオフの場合は先にQwen Mini（約1.75GB）をダウンロードします。',
          '追加モデルは1つあたり2.15〜2.7GBで、Hugging Faceから取得します。',
          'iPhone専用で、Android版はありません。',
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
        label: 'Cabin AIをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Cabin AIとは？',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AIは、iPhone上のローカルAIモデルとチャットし、オフラインの知識パックを取得できる無料のiPhoneアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールすれば、すぐにAppleの内蔵モデルとチャットでき、開発元によれば通信なしで動く公開モデルやパックを追加できます。',
          },
        ],
        items: [
          '保守状況：バージョン1.6は2026年12月7日にApp Storeに掲載され、アプリの初公開は2026年10月9日です。更新停止の警告は該当しません。',
          '要件：開発元によれば、iOS 26以降、iPhone 12 Pro・13 Pro・14以降、そしてApple Intelligenceまたは約6GBのメモリ。',
          'モデル：Appleの内蔵モデルと、Qwen・Gemma・Ministralのダウンロード。写真を読めるのはGemmaです。',
          '開発元：Polen Works, Unipessoal, LDA。プライバシーポリシーはポルトガルで登記された会社としています。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeのデータ。実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはCabin AIをインストール、実行、計測していません。以下の速度、品質、プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cabin AIをインストールする前に',
        content: '**Cabin AIにはiOS 26搭載の比較的新しいiPhoneが必要で、大きなモデルにはiPhone 15 Pro以降が必要です。ダウンロードする前に端末を確認してください。**',
        items: [
          'App Storeのページが前面に出していない点：[サポートページ](https://getcabinai.com/support)によれば、Apple Intelligenceまたは6GB以上のメモリが必要で、Apple Intelligenceがない場合はまず約1.75GBのQwen Miniをダウンロードします。',
          '既知の制限：開発元の[ガイド](https://getcabinai.com/guides/offline-ai-iphone)によれば、最新のニュース、天気、試合結果は扱えず、データセンターのAIより小さく、重要な回答は確認が必要です。ストアの掲載は英語のみです。',
          '注意点：モデルとパックはHugging Faceから取得され、[プライバシーポリシー](https://getcabinai.com/privacy)によればIPアドレスと取得ファイルが見られる可能性があります。チャットはご自身のiCloudやパソコンのバックアップに含まれる場合があります。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)。',
          'このページが加えるもの：端末要件、モデルサイズ、データの流れを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはCabin AIをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'Cabin AIとは？',
        content: [
          '**Cabin AIは、開発元によればすべての回答をiPhone自身のチップで生成し、入力した内容が端末の外に出ないとされるチャットアプリです。**公式サイトによれば、Appleの内蔵オンデバイスモデルで始まり、Qwen（約2.7GB）、Gemma（約2.49GB、写真を読める）、Ministral（約2.15GB）を追加でき、会話の途中でもモデルを切り替えられます。',
          'モデルに得意分野を与える小さなオフライン「パック」もあります。例として、Wikipediaの記事5万件（61MB）、240か国の旅行の基本情報、屋外と自宅の緊急時ガイド82件、ロンドン・ニューヨーク・サンフランシスコの都市ガイドがあります。バージョン1.6のApp Storeリリースノートにはさらに、Cook、Stargazer、都市パック3つが追加されています。公式サイトは確認時点で6つのパックを掲載していました。開発元はPolen Works, Unipessoal, LDAです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Cabin AIはApp Storeからインストールします。情報源にはAndroid版、Mac版、デスクトップ版の記載はありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'iPhone',
            '入手先': '[App Storeの「Cabin AI: Offline & Private」](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            '方法': 'サポート',
            '入手先': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            '方法': '価格',
            '入手先': 'App Storeでは無料。開発元によればアプリ内課金やサブスクリプションなし',
          },
        ],
        note: '確認したバージョン：1.6。App Storeのデータでは2026年12月7日に更新されており、確認時点での最新のアップストリーム更新です。アプリ本体は約27MBで、モデルは別途ダウンロードします。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**開発元は対応機種の一覧とメモリの条件を公開していますが、速度やバッテリーの数値は公開していません。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記述': 'iOS 26以降',
          },
          {
            '項目': '対応機種',
            '情報源の記述': 'iPhone 12 Pro、iPhone 13 Pro、iPhone 14以降',
          },
          {
            '項目': 'メモリ',
            '情報源の記述': 'Apple Intelligenceまたは6GB以上のメモリ',
          },
          {
            '項目': '大きなモデル',
            '情報源の記述': 'Qwen、Gemma、MinistralにはiPhone 15 Pro以降が必要',
          },
          {
            '項目': 'ストレージ',
            '情報源の記述': '追加モデルは1つ約2.15〜2.7GB。ほとんどのパックは1MB未満、Wikipediaは61MB',
          },
          {
            '項目': 'アカウント',
            '情報源の記述': '不要。インターネットはモデルとパックの取得時のみ',
          },
        ],
        note: '実測の速度は公開されていないため、お使いのiPhoneでの動作の速さは不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、サポートページ、App Storeの掲載内容に基づくもので、テストはしていません。**',
        ],
        items: [
          '**オフラインチャット。**開発元によれば、回答は機内モードでも端末上のモデルが生成します。',
          '**複数のモデル。**Appleの内蔵モデル、Qwen、Gemma、Ministralを会話の途中でも切り替えられます。アプリはiPhoneで動くモデルだけを表示し、設定ですべて表示できます。',
          '**写真。**植物、メニュー、看板を撮影して質問できます。写真を見られるモデルとして挙げられているのはGemmaです。',
          '**オフラインパック。**Wikipedia、国別の旅行の基本情報、緊急時ガイド、都市の交通ガイドがあり、回答にはどのパックを使ったかが表示されます。',
          '**データの管理。**チャットはいつでも書き出せ、1件または全件を削除でき、7日または30日後の自動削除も設定できます。',
          '**ダウンロードの制御。**バックグラウンドで進み、Wi-Fiのみに制限でき、Dynamic Islandに表示されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、Cabin AIは個人データを収集せず、アカウント、分析、クラッシュレポートもなく、チャットと写真は端末内のアプリ専用ストレージに保存されます。**写真は縮小してメタデータなしで保存され、チャットを削除すると写真も削除されます。',
          '2026年9月24日に更新されたポリシーによれば、アプリがオンラインになるのは選んだモデルをHugging Faceから取得するときだけで、Hugging FaceはIPアドレス、iOSの標準的なリクエスト情報、取得したファイルを確認できます。内蔵モデルはAppleのオンデバイスモデルで、会話はAppleのサーバーに送られないとされています。アプリが求めるのはカメラと写真ピッカーへのアクセスだけで、チャットと設定はご自身のiCloudやパソコンのバックアップに含まれる場合があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を調べておらず、アプリの公開ソースコードも見つかりませんでした。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**比較的新しいiPhoneをお持ちの方**で、日常の質問、下書き、計画に使える無料のオフラインチャットアプリがほしい人。',
          '**旅行者やハイカー**で、交通ルートや緊急番号などの参照パックを電波なしで使いたい人。',
          '**入力した文章の行き先を気にする方**で、開発元のプライバシーに関する説明を受け入れられる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。**開発元はベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの主張。**「データを収集しない」という点は、コードやネットワーク通信で確認していません。',
          '**パックの正確さ。**開発元によれば、リアルタイムの遅延、ビザ、為替レートは含まれません。サバイバルパックは実用的な案内であり、医療ではありません。',
          '**継続性。**公開から3か月未満で、開発元は1社、公開されたソースコードは見つかりませんでした。',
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
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'MLXで公開モデルを端末上で動かす無料のチャットアプリ',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応環境': 'iOS、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Androidにも対応するMITライセンスのローカルAIクライアント',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': 'iOSとmacOS向けの有料ローカルAIアプリ',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応環境は各アプリの掲載ページで確認してください。いずれもCabin AIとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Cabin AIはオフラインで動きますか？',
            a: '開発元によれば機内モードで動き、選んだモデルとパックをダウンロードするときだけオンラインになります。PromptQuorumはネットワークなしでは試していません。',
          },
          {
            q: 'Cabin AIは無料ですか？',
            a: 'App Storeでは無料と表示され、開発元はサブスクリプション、アプリ内課金、広告はないとしています。',
          },
          {
            q: 'AndroidやMac版はありますか？',
            a: 'FAQによればAndroid版はなく、公式サイトとApp Storeの掲載にもMac版の記載はありません。',
          },
          {
            q: 'Cabin AIを作っているのは誰ですか？',
            a: 'プライバシーポリシーは、ポルトガルで登記された会社Polen Works, Unipessoal, LDAを挙げており、住所は記載されていません。',
          },
          {
            q: 'Cabin AIの最新バージョンは？',
            a: 'App Storeでは[バージョン1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)が2026年12月7日に更新されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Cabin AIは、開発元によれば端末上のモデルとオフラインパックでチャットし、文章をiPhoneの中にとどめる、新しい無料のiPhoneアプリです。一方で、iOS 26と比較的新しいiPhoneが必要で、大きなモデルにはiPhone 15 Pro以降が必要です。iPhone専用で、PromptQuorumは公開ソースコードを見つけられず、速度やプライバシーの主張はここでは検証していません。まずお使いのiPhoneが要件を満たすか確認し、数GBのモデルをダウンロードする前に内蔵モデルで試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Cabin AI公式サイト](https://getcabinai.com) — 製品概要、モデルとパック。2026年12月26日に確認。',
          '[Cabin AIサポート](https://getcabinai.com/support) — 要件とFAQ。',
          '[Cabin AIプライバシーポリシー](https://getcabinai.com/privacy) — 2026年9月24日更新。',
          '[iPhoneのオフラインAIガイド](https://getcabinai.com/guides/offline-ai-iphone) — 対応機種、モデルサイズ、制限。',
          '[App StoreのCabin AI](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — バージョン1.6、無料、iOS 26以降。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone・iPad・Mac向けのオンデバイスチャットアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けのオープンソースのローカルAIクライアント。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iOSとmacOS向けの有料オンデバイスアプリ。',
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
    title: 'Cabin AI: chat de IA grátis e offline no iPhone',
    seoTitle: 'Cabin AI: chat de IA grátis e offline no iPhone',
    intro: 'O Cabin AI é um app de chat gratuito para iPhone que, segundo o fabricante, executa o modelo integrado da Apple ou modelos abertos baixados no próprio telefone, até no modo avião. Esta análise reflete o site, a política de privacidade e os dados da App Store lidos em 26 de dezembro de 2026; o PromptQuorum não o instalou nem executou.',
    metaDescription: 'Cabin AI é um app gratuito de chat com IA offline para iPhone: usa o modelo da Apple ou Qwen, Gemma e Ministral baixados. Exige iOS 26 ou superior.',
    twitterDescription: 'Cabin AI é um app gratuito de chat com IA offline para iPhone: usa o modelo da Apple ou Qwen, Gemma e Ministral baixados. Exige iOS 26 ou superior.',
    audience: 'Pessoas com iPhone que querem saber se o Cabin AI roda no aparelho, quais modelos e pacotes offline ele oferece, o que sai do telefone e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Cabin AI',
    targetKeywords: [
      'análise cabin ai',
      'cabin ai iphone',
      'cabin ai offline',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai app de ia local',
      'ia offline iphone',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**O Cabin AI (versão 1.6, atualizada em 7 de dezembro de 2026) é um app gratuito de IA local para iPhone que exige iOS 26 e, segundo o fabricante, um iPhone 12 Pro, 13 Pro ou 14 ou mais novo.** O modelo integrado da Apple precisa do Apple Intelligence, os modelos baixados maiores pedem um iPhone 15 Pro ou mais novo, e tudo o que se descreve aqui é afirmação do próprio fabricante.',
    quickAnswerTop: {
      pt: {
        question: 'O Cabin AI roda no meu iPhone?',
        answer: 'Só com iOS 26 ou mais novo em um iPhone 12 Pro, 13 Pro ou 14 ou mais novo. Segundo o fabricante, também é preciso Apple Intelligence ou cerca de 6 GB de memória, e Qwen, Gemma e Ministral exigem um iPhone 15 Pro ou mais novo.',
        bullets: [
          'O app é gratuito, sem assinatura, compras no app nem anúncios, segundo o fabricante.',
          'Começa com o modelo integrado da Apple, ou baixa antes o Qwen Mini (cerca de 1,75 GB) se o Apple Intelligence estiver desligado.',
          'Os modelos extras têm de 2,15 a 2,7 GB cada e vêm do Hugging Face.',
          'Existe só para iPhone, sem versão para Android.',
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
        label: 'Antes de instalar o Cabin AI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Cabin AI?',
        anchor: 'what-is-cabin-ai',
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
            text: 'O Cabin AI é um app gratuito para iPhone que conversa com modelos de IA locais no telefone e baixa pacotes de conhecimento offline.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala pela App Store, conversa logo com o modelo integrado da Apple e pode adicionar modelos abertos e pacotes que, segundo o fabricante, funcionam sem conexão.',
          },
        ],
        items: [
          'Manutenção: a versão 1.6 constava na App Store em 7 de dezembro de 2026 e o app surgiu em 9 de outubro de 2026; não se aplica aviso de projeto abandonado.',
          'Requisitos: iOS 26 ou mais novo, um iPhone 12 Pro, 13 Pro ou 14 ou mais novo, e Apple Intelligence ou cerca de 6 GB de memória, segundo o fabricante.',
          'Modelos: o modelo integrado da Apple e downloads de Qwen, Gemma e Ministral; o Gemma é o que consegue ler fotos.',
          'Fabricante: Polen Works, Unipessoal, LDA, que a política de privacidade descreve como empresa registrada em Portugal.',
          'Base: site, política de privacidade e dados da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem mediu o Cabin AI. As afirmações abaixo sobre velocidade, qualidade e privacidade são do fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Cabin AI',
        content: '**O Cabin AI precisa de um iPhone recente com iOS 26 e seus modelos maiores de um iPhone 15 Pro ou mais novo: confira o aparelho antes de baixar.**',
        items: [
          'O que a página da App Store não destaca: segundo a [página de suporte](https://getcabinai.com/support), é preciso Apple Intelligence ou pelo menos 6 GB de memória; sem Apple Intelligence, o app baixa primeiro o Qwen Mini, de cerca de 1,75 GB.',
          'Limites conhecidos: de acordo com o [guia](https://getcabinai.com/guides/offline-ai-iphone) do fabricante, o app não tem notícias, clima nem placares atuais, é menor que a IA de um data center e suas respostas devem ser conferidas quando importam. A página está só em inglês.',
          'Cuidado: modelos e pacotes vêm do Hugging Face, que, segundo a [política de privacidade](https://getcabinai.com/privacy), pode ver seu endereço IP e os arquivos baixados. Os chats também podem estar em seus próprios backups do iCloud ou do computador.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Private LLM](/pt/power-local-llm/private-llm-review).',
          'O que esta página acrescenta: requisitos do aparelho, tamanhos de modelos e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; o PromptQuorum não instalou nem testou o Cabin AI.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'O que é o Cabin AI?',
        content: [
          '**O Cabin AI é um app de chat para iPhone cujo fabricante diz que todas as respostas são geradas no chip do telefone e que nada do que você digita sai do aparelho.** Segundo o site, começa com o modelo integrado da Apple no dispositivo, permite adicionar Qwen (cerca de 2,7 GB), Gemma (cerca de 2,49 GB, capaz de ler fotos) e Ministral (cerca de 2,15 GB) e trocar de modelo no meio da conversa.',
          'Também oferece pequenos “pacotes” offline que dão uma especialidade aos modelos: 50.000 artigos da Wikipédia (61 MB), noções de viagem de 240 países, 82 guias de emergência ao ar livre e em casa e guias de cidade de Londres, Nova York e São Francisco. As notas da versão 1.6 na App Store acrescentam Cook, Stargazer e mais três pacotes de cidades; o site listava seis pacotes na leitura. O fabricante é a Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Cabin AI é instalado pela App Store; as fontes não indicam versão para Android, Mac ou desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Como obter': '[Cabin AI: Offline & Private na App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito segundo a App Store; sem compras no app nem assinatura segundo o fabricante',
          },
        ],
        note: 'Versão analisada: 1.6, atualizada em 7 de dezembro de 2026 segundo os dados da App Store, a atualização de origem mais recente no momento da verificação. O app tem cerca de 27 MB; os modelos são baixados à parte. O PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O fabricante publica uma lista de aparelhos e uma regra de memória, mas nenhum dado de velocidade ou bateria.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'O que dizem as fontes': 'iOS 26 ou mais novo',
          },
          {
            Item: 'Aparelhos',
            'O que dizem as fontes': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 ou mais novo',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Apple Intelligence ou pelo menos 6 GB de memória',
          },
          {
            Item: 'Modelos maiores',
            'O que dizem as fontes': 'Qwen, Gemma e Ministral exigem um iPhone 15 Pro ou mais novo',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': 'Cada modelo extra tem cerca de 2,15 a 2,7 GB; a maioria dos pacotes menos de 1 MB, Wikipédia 61 MB',
          },
          {
            Item: 'Conta',
            'O que dizem as fontes': 'Nenhuma; internet só para baixar modelos e pacotes',
          },
        ],
        note: 'Não há velocidade medida publicada, então não se sabe quão fluido será no seu iPhone.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem do site, das páginas de suporte ou da página da App Store; nada foi testado.**',
        ],
        items: [
          '**Chat offline.** As respostas vêm do modelo no aparelho, também no modo avião, segundo o fabricante.',
          '**Vários modelos.** O modelo integrado da Apple, Qwen, Gemma e Ministral, intercambiáveis no meio da conversa; o app mostra só os modelos que seu iPhone consegue rodar, com uma opção para ver todos.',
          '**Fotos.** Você pode fotografar uma planta, um cardápio ou uma placa e perguntar; o Gemma é o modelo indicado como capaz de ver fotos.',
          '**Pacotes offline.** Wikipédia, noções de viagem por país, orientações de emergência e guias de transporte urbano, e as respostas mostram qual pacote usaram.',
          '**Seus dados.** Exporte os chats quando quiser, apague um ou todos, ou defina exclusão automática após 7 ou 30 dias.',
          '**Controle de downloads.** Rodam em segundo plano, podem ser limitados ao Wi-Fi e aparecem na Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Cabin AI não coleta dados pessoais, não tem contas, análise nem relatórios de falhas e guarda chats e fotos no armazenamento privado do app no telefone.** As fotos são reduzidas e salvas sem metadados, e apagar um chat apaga suas fotos.',
          'A política, atualizada em 24 de setembro de 2026, diz que o app só fica online para baixar um modelo escolhido do Hugging Face, que pode ver seu endereço IP, dados comuns de requisição do iOS e os arquivos baixados. O modelo integrado é o modelo da Apple no dispositivo e, segundo a política, as conversas não vão para os servidores da Apple. O app pede apenas acesso à câmera e ao seletor de fotos, e chats e ajustes podem entrar em seus próprios backups do iCloud ou do computador.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do fabricante, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede e não encontrou código-fonte público do app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas com um iPhone recente** que querem um app de chat offline gratuito para perguntas do dia a dia, rascunhos e planejamento.',
          '**Viajantes e trilheiros** que querem pacotes de consulta, como rotas de transporte e números de emergência, sem sinal.',
          '**Quem quer saber para onde vai seu texto** e aceita as declarações de privacidade do fabricante.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O fabricante não publica benchmark e o PromptQuorum não executou tarefas.',
          '**Declarações de privacidade.** “Nenhum dado coletado” não foi conferido no código nem no tráfego de rede.',
          '**Precisão dos pacotes.** Segundo o fabricante, não incluem atrasos ao vivo, vistos nem câmbio; o pacote de sobrevivência é orientação prática, não atendimento médico.',
          '**Continuidade.** O app tem menos de três meses, um fabricante e nenhum código-fonte público encontrado.',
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
            'Preço / licença': 'Gratuito / código fechado',
            'Principal diferença': 'App de chat gratuito que executa modelos abertos no dispositivo com MLX',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Cliente de IA local com licença MIT que também cobre Android',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'App de IA local pago para iOS e macOS',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas em cada página. Nenhum foi testado contra o Cabin AI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Cabin AI funciona offline?',
            a: 'O fabricante diz que funciona no modo avião e só fica online para baixar os modelos e pacotes escolhidos. O PromptQuorum não o testou sem rede.',
          },
          {
            q: 'O Cabin AI é gratuito?',
            a: 'A App Store o lista como gratuito e o fabricante diz que não há assinatura, compras no app nem anúncios.',
          },
          {
            q: 'Existe Cabin AI para Android ou Mac?',
            a: 'Seu FAQ diz que não há versão para Android, e nem o site nem a página da App Store mencionam uma versão para Mac.',
          },
          {
            q: 'Quem faz o Cabin AI?',
            a: 'A política de privacidade cita a Polen Works, Unipessoal, LDA, empresa registrada em Portugal, sem endereço postal.',
          },
          {
            q: 'Qual é a versão mais recente do Cabin AI?',
            a: 'A App Store lista a [versão 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499), atualizada em 7 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Cabin AI é um app gratuito e recente para iPhone que, segundo o fabricante, conversa com modelos no aparelho e pacotes offline e mantém seu texto no telefone. Em contrapartida, exige iOS 26 e um iPhone recente, os modelos maiores pedem um iPhone 15 Pro ou mais novo, existe só para iPhone e o PromptQuorum não encontrou código-fonte público, e nem as afirmações de velocidade nem as de privacidade foram testadas aqui. Confira primeiro seu iPhone com os requisitos e teste o modelo integrado antes de baixar gigabytes de modelos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Cabin AI](https://getcabinai.com) — resumo do produto, modelos e pacotes, consultado em 26 de dezembro de 2026.',
          '[Suporte do Cabin AI](https://getcabinai.com/support) — requisitos e FAQ.',
          '[Política de privacidade do Cabin AI](https://getcabinai.com/privacy) — atualizada em 24 de setembro de 2026.',
          '[Guia de IA offline no iPhone](https://getcabinai.com/guides/offline-ai-iphone) — aparelhos, tamanhos de modelos e limites.',
          '[Cabin AI na App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — versão 1.6, gratuito, iOS 26 ou mais novo.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat no dispositivo para iPhone, iPad e Mac.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de IA local de código aberto para iOS e Android.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app pago no dispositivo para iOS e macOS.',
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
    title: 'Cabin AI: دردشة ذكاء اصطناعي مجانية دون إنترنت',
    seoTitle: 'Cabin AI: دردشة ذكاء اصطناعي مجانية دون إنترنت',
    intro: 'Cabin AI تطبيق دردشة مجاني لجهاز iPhone يشغّل، بحسب الشركة المطوّرة، نموذج Apple المدمج أو نماذج مفتوحة منزّلة على الهاتف نفسه، حتى في وضع الطيران. تعكس هذه المراجعة الموقع وسياسة الخصوصية وبيانات App Store التي قُرئت في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يشغّله.',
    metaDescription: 'Cabin AI تطبيق مجاني للآيفون للدردشة مع الذكاء الاصطناعي دون إنترنت، بنموذج آبل على الجهاز أو بنماذج Qwen وGemma وMinistral المنزّلة. يتطلب iOS 26.',
    twitterDescription: 'Cabin AI تطبيق مجاني للآيفون للدردشة مع الذكاء الاصطناعي دون إنترنت، بنموذج آبل على الجهاز أو بنماذج Qwen وGemma وMinistral المنزّلة. يتطلب iOS 26.',
    audience: 'مستخدمو iPhone الذين يريدون معرفة هل يعمل Cabin AI على أجهزتهم، وما النماذج والحزم المتاحة دون اتصال، وما الذي يغادر الهاتف، وما الادعاءات التي تركتها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Cabin AI',
    targetKeywords: [
      'مراجعة cabin ai',
      'cabin ai iphone',
      'cabin ai دون اتصال',
      'getcabinai.com',
      'cabin ai ios 26',
      'تطبيق ذكاء اصطناعي محلي cabin ai',
      'ذكاء اصطناعي دون اتصال iphone',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI (الإصدار 1.6، حُدّث في 7 ديسمبر 2026) تطبيق مجاني لدردشة الذكاء الاصطناعي المحلي على iPhone، يتطلب iOS 26 ويعمل بحسب الشركة المطوّرة على iPhone 12 Pro أو 13 Pro أو 14 وما بعده.** يحتاج نموذج Apple المدمج إلى Apple Intelligence، وتحتاج النماذج الأكبر المنزّلة إلى iPhone 15 Pro أو أحدث، وكل سلوك يُوصف هنا هو من كلام الشركة نفسها.',
    quickAnswerTop: {
      ar: {
        question: 'هل سيعمل Cabin AI على جهاز iPhone لديّ؟',
        answer: 'فقط إذا كان جهازك يعمل بنظام iOS 26 أو أحدث وهو iPhone 12 Pro أو 13 Pro أو 14 وما بعده. وتقول الشركة إنك تحتاج أيضًا إلى Apple Intelligence أو نحو 6 غيغابايت من الذاكرة، وإن Qwen وGemma وMinistral تحتاج إلى iPhone 15 Pro أو أحدث.',
        bullets: [
          'التطبيق مجاني، دون اشتراك أو مشتريات داخل التطبيق أو إعلانات، بحسب الشركة.',
          'يبدأ بنموذج Apple المدمج، أو ينزّل Qwen Mini أولًا (نحو 1.75 غيغابايت) إذا كان Apple Intelligence متوقفًا.',
          'النماذج الإضافية بحجم 2.15 إلى 2.7 غيغابايت لكل منها وتُنزَّل من Hugging Face.',
          'التطبيق لـ iPhone فقط، ولا توجد نسخة لنظام Android.',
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
        label: 'قبل تثبيت Cabin AI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Cabin AI؟',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI تطبيق مجاني لـ iPhone يدردش مع نماذج ذكاء اصطناعي محلية على الهاتف وينزّل حزم معرفة تعمل دون اتصال.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store وتدردش فورًا مع نموذج Apple المدمج، ويمكنك إضافة نماذج مفتوحة وحزم تعمل، بحسب الشركة، دون اتصال.',
          },
        ],
        items: [
          'الصيانة: ظهر الإصدار 1.6 في App Store بتاريخ 7 ديسمبر 2026 وصدر التطبيق أول مرة في 9 أكتوبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'المتطلبات: iOS 26 أو أحدث، وiPhone 12 Pro أو 13 Pro أو 14 وما بعده، وApple Intelligence أو نحو 6 غيغابايت من الذاكرة، بحسب الشركة.',
          'النماذج: نموذج Apple المدمج مع تنزيلات Qwen وGemma وMinistral؛ وGemma هو النموذج القادر على قراءة الصور.',
          'الشركة المطوّرة: Polen Works, Unipessoal, LDA، وتصفها سياسة الخصوصية بأنها شركة مسجلة في البرتغال.',
          'الأساس: الموقع وسياسة الخصوصية وبيانات App Store التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق Cabin AI ولم يشغّله ولم يقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من كلام الشركة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Cabin AI',
        content: '**يحتاج Cabin AI إلى iPhone حديث بنظام iOS 26، وتحتاج نماذجه الأكبر إلى iPhone 15 Pro أو أحدث، فتحقق من جهازك قبل التنزيل.**',
        items: [
          'ما لا تبرزه صفحة App Store: بحسب [صفحة الدعم](https://getcabinai.com/support) تحتاج إلى Apple Intelligence أو 6 غيغابايت من الذاكرة على الأقل، وبدون Apple Intelligence ينزّل التطبيق أولًا Qwen Mini بنحو 1.75 غيغابايت.',
          'حدود معروفة: بحسب [دليل](https://getcabinai.com/guides/offline-ai-iphone) الشركة، لا يملك التطبيق أخبارًا أو طقسًا أو نتائج حالية، وهو أصغر من ذكاء اصطناعي مراكز البيانات، ويجب التحقق من الإجابات المهمة. صفحة المتجر بالإنجليزية فقط.',
          'احتياط: تأتي النماذج والحزم من Hugging Face، التي بحسب [سياسة الخصوصية](https://getcabinai.com/privacy) يمكنها رؤية عنوان IP والملفات التي تنزّلها. وقد تكون المحادثات أيضًا ضمن نسخك الاحتياطية في iCloud أو على الحاسوب.',
          'البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review).',
          'ما تضيفه هذه الصفحة: متطلبات الجهاز وأحجام النماذج وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Cabin AI ولم يختبره.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'ما هو Cabin AI؟',
        content: [
          '**Cabin AI تطبيق دردشة لـ iPhone تقول شركته إن كل الإجابات تُولَّد على شريحة الهاتف نفسه وإن شيئًا مما تكتبه لا يغادر الجهاز.** بحسب الموقع يبدأ بنموذج Apple المدمج على الجهاز، ويتيح إضافة Qwen (نحو 2.7 غيغابايت) وGemma (نحو 2.49 غيغابايت، يقرأ الصور) وMinistral (نحو 2.15 غيغابايت) وتبديل النموذج في منتصف المحادثة.',
          'ويقدّم أيضًا «حزمًا» صغيرة تعمل دون اتصال وتمنح النماذج تخصصًا، مثل 50 ألف مقالة من ويكيبيديا (61 ميغابايت)، وأساسيات السفر لـ 240 دولة، و82 دليل طوارئ للأماكن المفتوحة والمنزل، وأدلة مدن للندن ونيويورك وسان فرانسيسكو. وتضيف ملاحظات الإصدار 1.6 في App Store حزم Cook وStargazer وثلاث حزم مدن أخرى؛ وكان الموقع يعرض ست حزم وقت القراءة. الشركة المطوّرة هي Polen Works, Unipessoal, LDA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Cabin AI من App Store؛ ولا تذكر المصادر نسخة لـ Android أو Mac أو سطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'كيف تحصل عليه': '[Cabin AI: Offline & Private في App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            'الخيار': 'الدعم',
            'كيف تحصل عليه': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            'الخيار': 'السعر',
            'كيف تحصل عليه': 'مجاني بحسب App Store؛ ولا مشتريات داخل التطبيق أو اشتراك بحسب الشركة',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.6، حُدّث في 7 ديسمبر 2026 بحسب بيانات App Store، وهو أحدث تحديث من المصدر وقت التحقق. حجم التطبيق نحو 27 ميغابايت، وتُنزَّل النماذج على حدة. لم يثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تنشر الشركة قائمة أجهزة وقاعدة للذاكرة، لكنها لا تنشر أرقامًا للسرعة أو البطارية.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 26 أو أحدث',
          },
          {
            'البند': 'الأجهزة',
            'ما تقوله المصادر': 'iPhone 12 Pro وiPhone 13 Pro وiPhone 14 وما بعده',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'Apple Intelligence أو 6 غيغابايت من الذاكرة على الأقل',
          },
          {
            'البند': 'النماذج الأكبر',
            'ما تقوله المصادر': 'Qwen وGemma وMinistral تحتاج إلى iPhone 15 Pro أو أحدث',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'كل نموذج إضافي نحو 2.15 إلى 2.7 غيغابايت؛ ومعظم الحزم أقل من 1 ميغابايت، وويكيبيديا 61 ميغابايت',
          },
          {
            'البند': 'الحساب',
            'ما تقوله المصادر': 'لا حاجة إلى حساب؛ الإنترنت لتنزيل النماذج والحزم فقط',
          },
        ],
        note: 'لا توجد سرعة مقيسة منشورة، فلا يُعرف مدى سلاسته على جهازك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع وصفحات الدعم وصفحة App Store؛ ولم يُختبر شيء منه.**',
        ],
        items: [
          '**دردشة دون اتصال.** تأتي الإجابات من النموذج على الجهاز، وفي وضع الطيران أيضًا، بحسب الشركة.',
          '**عدة نماذج.** نموذج Apple المدمج وQwen وGemma وMinistral، ويمكن التبديل بينها حتى في منتصف المحادثة؛ ويعرض التطبيق النماذج التي يستطيع جهازك تشغيلها فقط، مع إعداد لإظهار الكل.',
          '**الصور.** يمكنك تصوير نبات أو قائمة طعام أو لافتة والسؤال عنها؛ والنموذج المذكور بأنه يرى الصور هو Gemma.',
          '**حزم دون اتصال.** ويكيبيديا وأساسيات السفر لكل دولة وإرشادات الطوارئ وأدلة النقل في المدن، وتبيّن الإجابات الحزمة التي استخدمتها.',
          '**بياناتك.** صدّر المحادثات في أي وقت، واحذف محادثة أو كلها، أو فعّل الحذف التلقائي بعد 7 أو 30 يومًا.',
          '**التحكم في التنزيل.** تعمل التنزيلات في الخلفية ويمكن حصرها في Wi-Fi وتظهر في Dynamic Island.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية لا يجمع Cabin AI بيانات شخصية، وليس فيه حسابات أو تحليلات أو تقارير أعطال، ويحتفظ بالمحادثات والصور في التخزين الخاص للتطبيق على الهاتف.** وتُصغَّر الصور وتُحفظ دون بيانات وصفية، وحذف المحادثة يحذف صورها.',
          'تقول السياسة، التي حُدّثت آخر مرة في 24 سبتمبر 2026، إن التطبيق لا يتصل بالإنترنت إلا لتنزيل نموذج تختاره من Hugging Face، التي يمكنها رؤية عنوان IP وبيانات طلبات iOS المعتادة والملفات التي تنزّلها. والنموذج المدمج هو نموذج Apple على الجهاز، وبحسب السياسة لا تُرسل المحادثات إلى خوادم Apple. ويطلب التطبيق الوصول إلى الكاميرا ومنتقي الصور فقط، وقد تدخل المحادثات والإعدادات ضمن نسخك الاحتياطية في iCloud أو على الحاسوب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الشركة وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة، ولم يجد شيفرة مصدرية عامة للتطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone حديث** الراغبون في تطبيق دردشة مجاني دون اتصال للأسئلة اليومية والمسودات والتخطيط.',
          '**المسافرون والمتنزهون** الذين يريدون حزم مراجع، مثل مسارات النقل وأرقام الطوارئ، تعمل دون إشارة.',
          '**من يهمهم وجهة نصوصهم** ويقبلون تصريحات الخصوصية الصادرة عن الشركة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا تنشر الشركة أي اختبار أداء، ولم ينفذ PromptQuorum أي مهام.',
          '**ادعاءات الخصوصية.** لم يُتحقق من «لا تُجمع بيانات» عبر الشيفرة أو حركة الشبكة.',
          '**دقة الحزم.** تقول الشركة إنها لا تشمل التأخيرات المباشرة أو التأشيرات أو أسعار الصرف؛ وحزمة النجاة إرشاد عملي وليست رعاية طبية.',
          '**الاستمرارية.** عمر التطبيق أقل من ثلاثة أشهر، وله شركة واحدة، ولم تُعثر على شيفرة مصدرية عامة.',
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
            'الفرق الرئيسي': 'تطبيق دردشة مجاني يشغّل نماذج مفتوحة على الجهاز عبر MLX',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل ذكاء اصطناعي محلي بترخيص MIT يغطي Android أيضًا',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق ذكاء اصطناعي محلي مدفوع لنظامي iOS وmacOS',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Cabin AI.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Cabin AI دون اتصال؟',
            a: 'تقول الشركة إنه يعمل في وضع الطيران ولا يتصل إلا لتنزيل النماذج والحزم التي تختارها. ولم يختبره PromptQuorum دون شبكة.',
          },
          {
            q: 'هل Cabin AI مجاني؟',
            a: 'يدرجه App Store مجانيًا، وتقول الشركة إنه لا اشتراك ولا مشتريات داخل التطبيق ولا إعلانات.',
          },
          {
            q: 'هل يوجد Cabin AI لنظام Android أو Mac؟',
            a: 'تقول الأسئلة الشائعة فيه إنه لا توجد نسخة لـ Android، ولا يذكر الموقع ولا صفحة App Store نسخة لـ Mac.',
          },
          {
            q: 'من يصنع Cabin AI؟',
            a: 'تذكر سياسة الخصوصية شركة Polen Works, Unipessoal, LDA، وهي شركة مسجلة في البرتغال، دون عنوان بريدي.',
          },
          {
            q: 'ما أحدث إصدار من Cabin AI؟',
            a: 'يدرج App Store [الإصدار 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) المحدّث في 7 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Cabin AI تطبيق iPhone مجاني وحديث يدردش، بحسب شركته، مع نماذج على الجهاز وحزم دون اتصال ويُبقي نصوصك على الهاتف. في المقابل يتطلب iOS 26 وiPhone حديثًا، وتحتاج نماذجه الأكبر إلى iPhone 15 Pro أو أحدث، وهو لـ iPhone فقط ولم يجد PromptQuorum شيفرة مصدرية عامة له، ولم تُختبر هنا ادعاءات السرعة ولا الخصوصية. تحقق أولًا من جهازك مقابل المتطلبات، ثم جرّب النموذج المدمج قبل تنزيل غيغابايتات من النماذج.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Cabin AI](https://getcabinai.com) — ملخص المنتج والنماذج والحزم، رُوجع في 26 ديسمبر 2026.',
          '[دعم Cabin AI](https://getcabinai.com/support) — المتطلبات والأسئلة الشائعة.',
          '[سياسة خصوصية Cabin AI](https://getcabinai.com/privacy) — حُدّثت آخر مرة في 24 سبتمبر 2026.',
          '[دليل الذكاء الاصطناعي دون اتصال على iPhone](https://getcabinai.com/guides/offline-ai-iphone) — الأجهزة وأحجام النماذج والحدود.',
          '[Cabin AI في App Store](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — الإصدار 1.6، مجاني، iOS 26 أو أحدث.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة على الجهاز لأجهزة iPhone وiPad وMac.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل ذكاء اصطناعي محلي مفتوح المصدر لنظامي iOS وAndroid.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق مدفوع على الجهاز لنظامي iOS وmacOS.',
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
    title: 'Cabin AI：iPhone 免费离线 AI 聊天',
    seoTitle: 'Cabin AI：iPhone 免费离线 AI 聊天',
    intro: 'Cabin AI 是一款免费的 iPhone 聊天应用，据开发者称，它在手机上运行苹果内置模型或下载的开源模型，开启飞行模式也能用。本点评基于 2026 年 12 月 26 日查阅的官网、隐私政策和 App Store 数据；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Cabin AI 是适用于 iPhone 的免费离线 AI 聊天应用，可使用苹果的设备端模型，或下载 Qwen、Gemma、Ministral 等模型。需要 iOS 26 或更高版本。',
    twitterDescription: 'Cabin AI 是适用于 iPhone 的免费离线 AI 聊天应用，可使用苹果的设备端模型，或下载 Qwen、Gemma、Ministral 等模型。需要 iOS 26 或更高版本。',
    audience: '想知道 Cabin AI 能否在自己的 iPhone 上运行、提供哪些模型和离线包、哪些数据会离开手机，以及哪些说法来源未能证实的 iPhone 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cabin AI 点评',
    targetKeywords: [
      'cabin ai 点评',
      'cabin ai iphone',
      'cabin ai 离线',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai 本地 AI 应用',
      'iphone 离线 AI 应用',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI（1.6 版，2026 年 12 月 7 日更新）是一款免费的 iPhone 本地 AI 聊天应用，需要 iOS 26，据开发者称支持 iPhone 12 Pro、13 Pro 或 14 及以上机型。**内置的苹果模型需要 Apple Intelligence，下载的较大模型需要 iPhone 15 Pro 及以上，这里描述的所有行为都是开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Cabin AI 能在我的 iPhone 上运行吗？',
        answer: '只有运行 iOS 26 或更高版本，并且是 iPhone 12 Pro、13 Pro 或 14 及以上机型才行。据开发者称，还需要 Apple Intelligence 或约 6 GB 内存，而 Qwen、Gemma 和 Ministral 需要 iPhone 15 Pro 及以上。',
        bullets: [
          '据开发者称，应用免费，没有订阅、内购或广告。',
          '它默认使用苹果内置模型；若 Apple Intelligence 关闭，则先下载 Qwen Mini（约 1.75 GB）。',
          '额外模型每个约 2.15 至 2.7 GB，从 Hugging Face 下载。',
          '仅有 iPhone 版，没有 Android 版。',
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
        label: '安装 Cabin AI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Cabin AI 是什么？',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI 是一款免费的 iPhone 应用，在手机上与本地 AI 模型聊天，并可下载离线知识包。',
          },
          {
            type: 'plain-terms',
            text: '你从 App Store 安装，马上就能与苹果内置模型聊天，还可以添加据开发者称无需联网即可使用的开源模型和知识包。',
          },
        ],
        items: [
          '维护情况：1.6 版于 2026 年 12 月 7 日在 App Store 上架，应用首次发布于 2026 年 10 月 9 日，因此不适用停止维护警告。',
          '要求：据开发者称，需要 iOS 26 或更高版本、iPhone 12 Pro、13 Pro 或 14 及以上，以及 Apple Intelligence 或约 6 GB 内存。',
          '模型：苹果内置模型，加上可下载的 Qwen、Gemma 和 Ministral；能读取照片的是 Gemma。',
          '开发者：Polen Works, Unipessoal, LDA，隐私政策称其为在葡萄牙注册的公司。',
          '依据：2026 年 12 月 26 日查阅的官网、隐私政策和 App Store 数据，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 Cabin AI。下文关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Cabin AI 之前',
        content: '**Cabin AI 需要运行 iOS 26 的较新 iPhone，较大的模型需要 iPhone 15 Pro 及以上，下载前请先确认你的设备。**',
        items: [
          'App Store 页面没有突出的一点：据[支持页面](https://getcabinai.com/support)，需要 Apple Intelligence 或至少 6 GB 内存；没有 Apple Intelligence 时，应用会先下载约 1.75 GB 的 Qwen Mini。',
          '已知限制：据开发者的[指南](https://getcabinai.com/guides/offline-ai-iphone)，应用没有最新新闻、天气或比分，比数据中心里的 AI 小，重要的回答需要自行核对。商店页面仅有英文。',
          '注意：模型和知识包从 Hugging Face 下载，据[隐私政策](https://getcabinai.com/privacy)，它能看到你的 IP 地址和所下载的文件。聊天记录也可能包含在你自己的 iCloud 或电脑备份中。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Private LLM](/zh/power-local-llm/private-llm-review)。',
          '本页的补充：把设备要求、模型大小和数据流向集中在一处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 没有安装或测试 Cabin AI。',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'Cabin AI 是什么？',
        content: [
          '**Cabin AI 是一款 iPhone 聊天应用，开发者称所有回答都在手机自己的芯片上生成，你输入的内容不会离开设备。**据官网，它默认使用苹果内置的设备端模型，可以添加 Qwen（约 2.7 GB）、Gemma（约 2.49 GB，能读取照片）和 Ministral（约 2.15 GB），并且可以在对话中途切换模型。',
          '它还提供小型离线“包”，让模型具备某方面专长：5 万篇维基百科文章（61 MB）、240 个国家的旅行常识、82 份户外与居家应急指南，以及伦敦、纽约和旧金山的城市指南。1.6 版的 App Store 更新说明又增加了 Cook、Stargazer 和另外三个城市包；官网在查阅时列出了六个包。开发者是 Polen Works, Unipessoal, LDA。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Cabin AI 通过 App Store 安装；来源中没有 Android、Mac 或桌面版。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'iPhone',
            '获取方法': '[App Store 上的 Cabin AI: Offline & Private](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            '方式': '官网',
            '获取方法': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            '方式': '支持',
            '获取方法': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            '方式': '价格',
            '获取方法': 'App Store 显示免费；据开发者称无内购或订阅',
          },
        ],
        note: '核查的版本：1.6，据 App Store 数据于 2026 年 12 月 7 日更新，是核查时的最新上游更新。应用本身约 27 MB，模型需另外下载。PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**开发者公布了机型清单和内存规则，但没有公布速度或耗电数据。**',
        ],
        columns: [
          '项目',
          '来源中的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源中的说法': 'iOS 26 或更高版本',
          },
          {
            '项目': '机型',
            '来源中的说法': 'iPhone 12 Pro、iPhone 13 Pro、iPhone 14 及以上',
          },
          {
            '项目': '内存',
            '来源中的说法': 'Apple Intelligence 或至少 6 GB 内存',
          },
          {
            '项目': '较大模型',
            '来源中的说法': 'Qwen、Gemma 和 Ministral 需要 iPhone 15 Pro 及以上',
          },
          {
            '项目': '存储空间',
            '来源中的说法': '每个额外模型约 2.15 至 2.7 GB；多数知识包不到 1 MB，维基百科包 61 MB',
          },
          {
            '项目': '账号',
            '来源中的说法': '无需账号；仅在下载模型和知识包时联网',
          },
        ],
        note: '没有公布实测速度，因此在你的 iPhone 上用起来多快并不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下全部来自官网、支持页面或 App Store 页面，未经测试。**',
        ],
        items: [
          '**离线聊天。**据开发者称，回答由设备上的模型生成，飞行模式下也可使用。',
          '**多个模型。**苹果内置模型、Qwen、Gemma 和 Ministral，可在对话中途切换；应用只显示你的 iPhone 能运行的模型，设置中可选择显示全部。',
          '**照片。**可以拍摄植物、菜单或标牌并提问；被列为能看照片的模型是 Gemma。',
          '**离线包。**维基百科、各国旅行常识、应急指南和城市交通指南，回答会显示用了哪个包。',
          '**你的数据。**随时导出聊天，删除单条或全部，或设置 7 天或 30 天后自动删除。',
          '**下载控制。**下载在后台进行，可限制为仅 Wi-Fi，并显示在灵动岛上。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Cabin AI 不收集个人数据，没有账号、分析或崩溃报告，聊天和照片保存在手机上应用的私有存储中。**照片会缩小并去除元数据后保存，删除聊天时其照片也会一并删除。',
          '该政策最近更新于 2026 年 9 月 24 日，称应用仅在从 Hugging Face 下载你选择的模型时联网，而 Hugging Face 能看到你的 IP 地址、常规 iOS 请求信息和所下载的文件。内置模型是苹果的设备端模型，据政策，对话不会发送到苹果服务器。应用只请求相机和照片选择器的访问权限，聊天和设置可能包含在你自己的 iCloud 或电脑备份中。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量，也没有找到该应用的公开源代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有较新 iPhone 的用户**，想要一款免费的离线聊天应用，用于日常问答、起草和规划。',
          '**旅行者和徒步者**，想在没有信号时使用交通路线、紧急号码等参考包。',
          '**在意文字去向的人**，并且愿意接受开发者自己的隐私说明。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。**开发者没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**隐私说法。**“不收集数据”没有对照代码或网络流量核实。',
          '**知识包的准确性。**据开发者称，它们不含实时延误、签证或汇率信息；生存包是实用指引，不是医疗服务。',
          '**持续性。**应用上线不足三个月，只有一个开发者，也没有找到公开源代码。',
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
            '主要区别': '通过 MLX 在设备上运行开源模型的免费聊天应用',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格／许可证': '免费／MIT',
            '主要区别': '同样覆盖 Android 的 MIT 许可本地 AI 客户端',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '付费／闭源',
            '主要区别': '面向 iOS 和 macOS 的付费本地 AI 应用',
          },
        ],
        note: '竞品信息变化频繁，请在各应用自己的页面上确认当前价格、许可证和平台。以上应用均未与 Cabin AI 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Cabin AI 能离线使用吗？',
            a: '开发者称它可在飞行模式下使用，仅在下载你选择的模型和知识包时联网。PromptQuorum 没有在断网状态下测试过。',
          },
          {
            q: 'Cabin AI 免费吗？',
            a: 'App Store 标为免费，开发者称没有订阅、内购或广告。',
          },
          {
            q: '有 Android 或 Mac 版吗？',
            a: '其常见问题称没有 Android 版，官网和 App Store 页面也都没有提到 Mac 版。',
          },
          {
            q: 'Cabin AI 是谁开发的？',
            a: '隐私政策提到 Polen Works, Unipessoal, LDA，一家在葡萄牙注册的公司，没有给出街道地址。',
          },
          {
            q: 'Cabin AI 的最新版本是什么？',
            a: 'App Store 列出的是[1.6 版](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)，更新于 2026 年 12 月 7 日。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Cabin AI 是一款新的免费 iPhone 应用，据开发者称，它用设备上的模型和离线包聊天，并把你的文字留在手机里。另一方面，它需要 iOS 26 和较新的 iPhone，较大的模型需要 iPhone 15 Pro 及以上，仅有 iPhone 版，PromptQuorum 也没有找到公开源代码，其速度和隐私说法在此均未测试。请先对照要求检查你的 iPhone，再先试用内置模型，然后再下载数 GB 的模型。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Cabin AI 官网](https://getcabinai.com) — 产品概述、模型和知识包，2026 年 12 月 26 日查阅。',
          '[Cabin AI 支持页面](https://getcabinai.com/support) — 要求与常见问题。',
          '[Cabin AI 隐私政策](https://getcabinai.com/privacy) — 最近更新于 2026 年 9 月 24 日。',
          '[iPhone 离线 AI 指南](https://getcabinai.com/guides/offline-ai-iphone) — 机型、模型大小与限制。',
          '[App Store 上的 Cabin AI](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — 1.6 版，免费，需要 iOS 26 或更高版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 点评](/zh/power-local-llm/locally-ai-review) — 适用于 iPhone、iPad 和 Mac 的设备端聊天应用。',
          '[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) — 适用于 iOS 和 Android 的开源本地 AI 客户端。',
          '[Private LLM 点评](/zh/power-local-llm/private-llm-review) — 适用于 iOS 和 macOS 的付费设备端应用。',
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
    title: 'Cabin AI: 아이폰용 무료 오프라인 AI 채팅',
    seoTitle: 'Cabin AI: 아이폰용 무료 오프라인 AI 채팅',
    intro: 'Cabin AI는 개발사에 따르면 Apple 내장 모델이나 내려받은 공개 모델을 iPhone 안에서, 비행기 모드에서도 실행하는 무료 채팅 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 데이터를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Cabin AI는 아이폰용 무료 오프라인 AI 채팅 앱입니다. 애플의 온디바이스 모델이나 내려받은 Qwen, Gemma, Ministral을 쓸 수 있으며 iOS 26이 필요합니다.',
    twitterDescription: 'Cabin AI는 아이폰용 무료 오프라인 AI 채팅 앱입니다. 애플의 온디바이스 모델이나 내려받은 Qwen, Gemma, Ministral을 쓸 수 있으며 iOS 26이 필요합니다.',
    audience: 'Cabin AI가 내 iPhone에서 돌아가는지, 어떤 모델과 오프라인 팩이 있는지, 무엇이 기기 밖으로 나가는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 iPhone 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cabin AI 리뷰',
    targetKeywords: [
      'cabin ai 리뷰',
      'cabin ai iphone',
      'cabin ai 오프라인',
      'getcabinai.com',
      'cabin ai ios 26',
      'cabin ai 로컬 AI 앱',
      '오프라인 AI iphone 앱',
    ],
    current_hardware_mentioned: [
      'iPhone 12 Pro',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**Cabin AI(버전 1.6, 2026년 12월 7일 업데이트)는 iOS 26이 필요하고, 개발사에 따르면 iPhone 12 Pro, 13 Pro 또는 14 이상에서 쓸 수 있는 무료 로컬 AI 채팅 iPhone 앱입니다.** 내장 Apple 모델에는 Apple Intelligence가 필요하고, 내려받는 큰 모델에는 iPhone 15 Pro 이상이 필요하며, 여기서 설명하는 동작은 모두 개발사 자신의 주장입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Cabin AI가 내 iPhone에서 돌아갈까요?',
        answer: 'iOS 26 이상을 쓰는 iPhone 12 Pro, 13 Pro 또는 14 이상에서만 돌아갑니다. 개발사에 따르면 Apple Intelligence 또는 약 6GB의 메모리도 필요하며, Qwen, Gemma, Ministral에는 iPhone 15 Pro 이상이 필요합니다.',
        bullets: [
          '개발사에 따르면 앱은 무료이며 구독, 인앱 결제, 광고가 없습니다.',
          'Apple 내장 모델로 시작하고, Apple Intelligence가 꺼져 있으면 먼저 Qwen Mini(약 1.75GB)를 내려받습니다.',
          '추가 모델은 하나당 2.15~2.7GB이며 Hugging Face에서 내려받습니다.',
          'iPhone 전용이며 Android 버전은 없습니다.',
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
        label: 'Cabin AI를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Cabin AI란?',
        anchor: 'what-is-cabin-ai',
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
            text: 'Cabin AI는 iPhone 안의 로컬 AI 모델과 대화하고 오프라인 지식 팩을 내려받을 수 있는 무료 iPhone 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치하면 바로 Apple 내장 모델과 대화할 수 있고, 개발사에 따르면 연결 없이 동작하는 공개 모델과 팩을 추가할 수 있습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.6은 2026년 12월 7일에 App Store에 올라 있었고 앱은 2026년 10월 9일에 처음 나왔으므로 업데이트 중단 경고는 해당되지 않습니다.',
          '요구 사양: 개발사에 따르면 iOS 26 이상, iPhone 12 Pro·13 Pro·14 이상, 그리고 Apple Intelligence 또는 약 6GB 메모리.',
          '모델: Apple 내장 모델과 내려받는 Qwen, Gemma, Ministral. 사진을 읽을 수 있는 모델은 Gemma입니다.',
          '개발사: Polen Works, Unipessoal, LDA이며, 개인정보 처리방침은 포르투갈에 등록된 회사라고 설명합니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 데이터이며 직접 테스트는 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Cabin AI를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 진술은 개발사의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cabin AI를 설치하기 전에',
        content: '**Cabin AI에는 iOS 26을 쓰는 비교적 최신 iPhone이 필요하고 큰 모델에는 iPhone 15 Pro 이상이 필요하므로, 내려받기 전에 기기를 확인하세요.**',
        items: [
          'App Store 페이지가 앞세우지 않는 점: [지원 페이지](https://getcabinai.com/support)에 따르면 Apple Intelligence 또는 최소 6GB 메모리가 필요하며, Apple Intelligence가 없으면 앱이 먼저 약 1.75GB의 Qwen Mini를 내려받습니다.',
          '알려진 한계: 개발사의 [가이드](https://getcabinai.com/guides/offline-ai-iphone)에 따르면 최신 뉴스, 날씨, 경기 결과는 알지 못하고, 데이터센터 AI보다 작으며, 중요한 답변은 확인해야 합니다. 스토어 설명은 영어뿐입니다.',
          '주의점: 모델과 팩은 Hugging Face에서 내려받으며, [개인정보 처리방침](https://getcabinai.com/privacy)에 따르면 IP 주소와 내려받은 파일을 볼 수 있습니다. 대화는 본인의 iCloud나 컴퓨터 백업에 포함될 수도 있습니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review).',
          '이 페이지가 더하는 것: 기기 요구 사양, 모델 크기, 데이터 흐름을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Cabin AI를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-cabin-ai',
        title: 'Cabin AI란?',
        content: [
          '**Cabin AI는 개발사가 모든 답변을 휴대폰 자체 칩에서 생성하고 입력한 내용이 기기 밖으로 나가지 않는다고 말하는 iPhone 채팅 앱입니다.** 공식 사이트에 따르면 Apple의 내장 온디바이스 모델로 시작하고, Qwen(약 2.7GB), Gemma(약 2.49GB, 사진을 읽을 수 있음), Ministral(약 2.15GB)을 추가할 수 있으며 대화 도중에도 모델을 바꿀 수 있습니다.',
          '모델에 전문 분야를 주는 작은 오프라인 “팩”도 있습니다. Wikipedia 문서 5만 개(61MB), 240개국 여행 기본 정보, 야외와 집에서의 비상 가이드 82개, 런던·뉴욕·샌프란시스코 도시 가이드가 그 예입니다. 버전 1.6의 App Store 릴리스 노트에는 Cook, Stargazer, 도시 팩 3개가 더 추가되어 있고, 공식 사이트는 확인 당시 팩 6개를 나열했습니다. 개발사는 Polen Works, Unipessoal, LDA입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Cabin AI는 App Store에서 설치하며, 출처에는 Android, Mac, 데스크톱 버전이 나와 있지 않습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'iPhone',
            '입수 방법': '[App Store의 Cabin AI: Offline & Private](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[getcabinai.com](https://getcabinai.com)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[getcabinai.com/privacy](https://getcabinai.com/privacy)',
          },
          {
            '방법': '지원',
            '입수 방법': '[getcabinai.com/support](https://getcabinai.com/support)',
          },
          {
            '방법': '가격',
            '입수 방법': 'App Store에서 무료. 개발사에 따르면 인앱 결제나 구독 없음',
          },
        ],
        note: '확인한 버전: 1.6. App Store 데이터상 2026년 12월 7일에 업데이트되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 앱 자체는 약 27MB이고 모델은 따로 내려받습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**개발사는 지원 기기 목록과 메모리 기준을 공개하지만 속도나 배터리 수치는 공개하지 않습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 26 이상',
          },
          {
            '항목': '기기',
            '출처의 설명': 'iPhone 12 Pro, iPhone 13 Pro, iPhone 14 이상',
          },
          {
            '항목': '메모리',
            '출처의 설명': 'Apple Intelligence 또는 최소 6GB 메모리',
          },
          {
            '항목': '큰 모델',
            '출처의 설명': 'Qwen, Gemma, Ministral은 iPhone 15 Pro 이상 필요',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '추가 모델은 하나당 약 2.15~2.7GB. 대부분의 팩은 1MB 미만, Wikipedia는 61MB',
          },
          {
            '항목': '계정',
            '출처의 설명': '불필요. 인터넷은 모델과 팩을 내려받을 때만 필요',
          },
        ],
        note: '실측 속도가 공개되지 않아 내 iPhone에서 얼마나 빠를지는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 공식 사이트, 지원 페이지, App Store 설명에서 가져왔으며 테스트하지 않았습니다.**',
        ],
        items: [
          '**오프라인 채팅.** 개발사에 따르면 답변은 비행기 모드에서도 기기 안의 모델이 생성합니다.',
          '**여러 모델.** Apple 내장 모델, Qwen, Gemma, Ministral을 대화 도중에도 바꿀 수 있으며, 앱은 iPhone이 실행할 수 있는 모델만 보여 주고 설정에서 전체를 볼 수 있습니다.',
          '**사진.** 식물, 메뉴, 표지판을 찍어 물어볼 수 있으며, 사진을 볼 수 있다고 나열된 모델은 Gemma입니다.',
          '**오프라인 팩.** Wikipedia, 국가별 여행 기본 정보, 비상 가이드, 도시 교통 가이드가 있고 답변에는 어떤 팩을 썼는지 표시됩니다.',
          '**내 데이터.** 대화를 언제든 내보내고, 하나 또는 전체를 삭제하거나 7일 또는 30일 뒤 자동 삭제를 설정할 수 있습니다.',
          '**다운로드 제어.** 백그라운드에서 진행되고 Wi-Fi로만 제한할 수 있으며 Dynamic Island에 표시됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Cabin AI는 개인 데이터를 수집하지 않고, 계정, 분석, 충돌 보고가 없으며, 대화와 사진을 휴대폰 안의 앱 전용 저장소에 보관합니다.** 사진은 축소되어 메타데이터 없이 저장되고, 대화를 삭제하면 사진도 삭제됩니다.',
          '2026년 9월 24일에 마지막으로 업데이트된 방침은 앱이 선택한 모델을 Hugging Face에서 내려받을 때만 온라인에 접속한다고 하며, Hugging Face는 IP 주소, 일반적인 iOS 요청 정보, 내려받은 파일을 볼 수 있습니다. 내장 모델은 Apple의 온디바이스 모델이며 방침에 따르면 대화는 Apple 서버로 전송되지 않습니다. 앱은 카메라와 사진 선택기 접근만 요청하며, 대화와 설정은 본인의 iCloud나 컴퓨터 백업에 포함될 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 진술이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았고 앱의 공개 소스 코드도 찾지 못했습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**비교적 최신 iPhone을 가진 사람**으로, 일상 질문, 초안, 계획에 쓸 무료 오프라인 채팅 앱을 원하는 경우.',
          '**여행자와 하이커**로, 교통 노선과 비상 연락처 같은 참고 팩을 신호 없이 쓰고 싶은 경우.',
          '**내 글이 어디로 가는지 신경 쓰는 사람**으로, 개발사의 개인정보 관련 설명을 받아들일 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 주장.** “데이터를 수집하지 않음”은 코드나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**팩의 정확성.** 개발사에 따르면 실시간 지연, 비자, 환율은 포함되지 않으며, 생존 팩은 실용적 안내일 뿐 의료가 아닙니다.',
          '**지속성.** 출시 3개월이 안 됐고 개발사는 한 곳이며 공개된 소스 코드는 찾지 못했습니다.',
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
            '주요 차이': 'MLX로 공개 모델을 기기에서 실행하는 무료 채팅 앱',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Android도 지원하는 MIT 라이선스 로컬 AI 클라이언트',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '주요 차이': 'iOS와 macOS용 유료 로컬 AI 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱 페이지에서 확인하세요. 어느 것도 Cabin AI와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Cabin AI는 오프라인에서 동작하나요?',
            a: '개발사는 비행기 모드에서 동작하며 선택한 모델과 팩을 내려받을 때만 온라인에 접속한다고 말합니다. PromptQuorum은 네트워크 없이 시험하지 않았습니다.',
          },
          {
            q: 'Cabin AI는 무료인가요?',
            a: 'App Store에는 무료로 표시되며 개발사는 구독, 인앱 결제, 광고가 없다고 말합니다.',
          },
          {
            q: 'Android나 Mac 버전이 있나요?',
            a: 'FAQ에 따르면 Android 버전은 없으며, 공식 사이트와 App Store 설명에도 Mac 버전 언급이 없습니다.',
          },
          {
            q: 'Cabin AI는 누가 만드나요?',
            a: '개인정보 처리방침은 포르투갈에 등록된 회사 Polen Works, Unipessoal, LDA를 밝히며 거리 주소는 없습니다.',
          },
          {
            q: 'Cabin AI의 최신 버전은 무엇인가요?',
            a: 'App Store에는 [버전 1.6](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499)이 2026년 12월 7일에 업데이트된 것으로 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Cabin AI는 개발사에 따르면 기기 안의 모델과 오프라인 팩으로 대화하고 글을 휴대폰 안에 두는, 새로운 무료 iPhone 앱입니다. 반면 iOS 26과 비교적 최신 iPhone이 필요하고 큰 모델에는 iPhone 15 Pro 이상이 필요하며, iPhone 전용이며 PromptQuorum은 공개 소스 코드를 찾지 못했고 속도와 개인정보 주장은 여기서 검증하지 않았습니다. 먼저 내 iPhone이 요구 사양을 충족하는지 확인하고, 수 GB의 모델을 내려받기 전에 내장 모델로 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cabin AI 웹사이트](https://getcabinai.com) — 제품 개요, 모델, 팩. 2026년 12월 26일 확인.',
          '[Cabin AI 지원](https://getcabinai.com/support) — 요구 사양과 FAQ.',
          '[Cabin AI 개인정보 처리방침](https://getcabinai.com/privacy) — 2026년 9월 24일 업데이트.',
          '[iPhone 오프라인 AI 가이드](https://getcabinai.com/guides/offline-ai-iphone) — 기기, 모델 크기, 한계.',
          '[App Store의 Cabin AI](https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499) — 버전 1.6, 무료, iOS 26 이상.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 온디바이스 채팅 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 오픈소스 로컬 AI 클라이언트.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iOS와 macOS용 유료 온디바이스 앱.',
        ],
      },
    },
  },
}
