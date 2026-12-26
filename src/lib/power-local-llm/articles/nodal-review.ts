// Nodal Review: iPhone local AI app with a paid unlock (FeatureAppPost)
// Slug: nodal-review
// Companion to: locally-ai-review, pocketpal-ai-review, haplo-ai-review, enclave-ai-review-2026
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6807143481 (US page: description, 24 languages, 18+, 8 US ratings avg 4.8, label "Data Not Collected"),
// Apple iTunes lookup (v1.1.4, currentVersionReleaseDate 2026-12-16T17:29:31Z, first release 2026-09-12, price 0 with in-app purchases Lifetime 16.99 / Monthly 6.99, release notes;
// US DE FR ES JP KR BR GB storefronts all list it), usenodal.app (robots.txt allows all; home, /pricing checked 2026-12-08, /privacy and /terms last updated 2026-12-08, /support).
// Own-voice feature: described only as the maker's privacy policy section 3.1 and terms section 7.1 state it (own voice or a person with clear prior permission); not tested.
// Operator: individual developer based in Romania per privacy policy and terms -> RO flag. Prices are Apple-billed USD plans: canonical fallback note in de/fr/es/pt/ja/ko.
// geo-translation: APPLIED (8 locales). ja/ko local example: the listing names Japanese and Korean among 24 languages and the JP/KR storefronts list the app (lookup 2026-12-26).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://usenodal.app',
    nugget: {
      angle: 'free download, paid use',
      fact: 'The App Store download is free, but there is no free tier: using Nodal needs Nodal Monthly (6.99 USD a month, may start with a 3-day free trial) or Nodal Lifetime (16.99 USD once).',
      sourceUrl: 'https://usenodal.app/pricing/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Nodal Review: Free Download, but Every Feature Needs a Purchase',
    seoTitle: 'Nodal Review: Free Download, Purchase Needed to Use',
    intro: 'Nodal is an iPhone app that, per its maker, runs open-weight AI models on the phone for chat, photo questions, images, music and read-aloud voices. This review reflects the App Store listing, Apple’s lookup data, and the maker’s website, pricing, privacy and terms pages read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Nodal, a local AI app for iPhone with chat, images, music and voices, is free to download but needs a $6.99 monthly or $16.99 lifetime purchase to use.',
    twitterDescription: 'Nodal, a local AI app for iPhone with chat, images, music and voices, is free to download but needs a $6.99 monthly or $16.99 lifetime purchase to use.',
    audience: 'People who want to know what Nodal costs, what it needs to run, what touches the internet, how its own-voice feature is described, and which claims could not be checked.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nodal review',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ai iphone',
      'nodal offline ai app',
      'usenodal',
      'nodal review',
      'nodal local ai iphone price',
      'nodal voice clone iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal (version 1.1.4, listed as updated on 16 December 2026) is a local AI app for iPhone that downloads free from the App Store, but its pricing page says there is no free tier: using it needs a $6.99 monthly plan or a $16.99 one-time Lifetime purchase.** Per its maker, chat, photo questions, images, music and voices then run on the phone with no account.',
    quickAnswerTop: {
      en: {
        question: 'Is Nodal really free?',
        answer: 'The App Store download is free, but per the maker’s pricing page and terms you need either Nodal Monthly at $6.99 a month, which may start with a 3-day free trial, or Nodal Lifetime at $16.99 once. Both unlock every feature and model; the page says there is no free tier.',
        bullets: [
          'Needs iOS 18.0 or later; models are downloaded separately, and the largest need 8 GB of memory.',
          'Per the privacy policy, chats, photos and recordings stay on the iPhone.',
          'Three things use the internet: model downloads and search, purchase checks and support email.',
          'The store rates it 18+, and the listing shows eight US ratings.',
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
        label: 'Before You Install Nodal',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Nodal?',
        anchor: 'what-is-nodal',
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
            text: 'Nodal is an iPhone app that, per its maker, runs open-weight models on the device for chat, photos, images, music and speech, and needs a paid unlock.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, pick a model to download once, and then, per the maker, it works with the network off. The unlock is a monthly subscription or a one-time Lifetime payment.',
          },
        ],
        items: [
          'Maintenance: version 1.1.4 is listed as updated on 16 December 2026, after a first release on 12 September 2026; no stale-project warning applies.',
          'Price: $6.99 a month or $16.99 once, no free tier, per the pricing page checked by the maker on 8 December 2026.',
          'Devices: iOS 18.0 or later; the largest models need 8 GB of memory, per the support page.',
          'Maker: an individual developer based in Romania, per the privacy policy and terms.',
          'Basis: App Store listing, lookup data, website, pricing, privacy and terms pages read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Nodal. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Nodal',
        content: '**Nodal costs money before you can use it, it contains no model until you download one, and a few functions use the internet, so check all three before you rely on it offline.**',
        items: [
          'What the store page does not lead with: the [App Store listing](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) shows a free download, but the [pricing page](https://usenodal.app/pricing/) says one of two paid unlocks is needed and there is no free tier.',
          'Known limit: per the [support page](https://usenodal.app/support/), the largest models need 8 GB of memory, and image prompts are screened on the device with some categories refused and not adjustable; the listing’s age rating is 18+.',
          'Be careful: per the [privacy policy](https://usenodal.app/privacy/), Hugging Face sees your IP address and search terms when you download or search for models, and the purchase service RevenueCat receives an anonymous ID, purchase details and device details.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Haplo AI](/power-local-llm/haplo-ai-review) or [Enclave AI](/power-local-llm/enclave-ai-review).',
          'What this page adds: price, network use, model licences and the own-voice terms in one place, with the maker’s statements attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Nodal.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'What Is Nodal?',
        content: [
          '**Nodal is an iPhone app that, per its maker, runs open-weight models on the phone for chat, questions about photos, image making, short music clips, read-aloud voices and hands-free calls.** The app itself contains no model: you download one, such as Qwen or Gemma, from Hugging Face, or use Apple Intelligence on supported iPhones. Per the listing, every model shows its size and memory need before you download it.',
          'The [privacy policy](https://usenodal.app/privacy/) and [terms](https://usenodal.app/terms/) name an individual developer based in Romania as the operator. The website, [usenodal.app](https://usenodal.app), says there is no Nodal server and no account.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Nodal is installed from the App Store on iPhone, and the unlock is bought inside the app.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[Nodal: Private Offline AI Chat on the App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            Option: 'Website',
            'How to get it': '[usenodal.app](https://usenodal.app)',
          },
          {
            Option: 'Pricing',
            'How to get it': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'Version reviewed: 1.1.4, listed as updated on 16 December 2026 by Apple’s lookup service, which is the latest upstream update at the time of checking; first released on 12 September 2026. Plans: Nodal Monthly $6.99 and Nodal Lifetime $16.99, the US prices on the listing and pricing page; the store shows prices in your local currency. PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The listing asks for iOS 18.0 or later, and the support page says small models run on any such iPhone while the largest need 8 GB of memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 18.0 or later',
          },
          {
            Item: 'App size',
            'What the sources say': 'About 162 MB, models extra',
          },
          {
            Item: 'Models',
            'What the sources say': 'Downloaded from Hugging Face; Qwen2.5 1.5B is about 1.1 GB',
          },
          {
            Item: 'Memory',
            'What the sources say': 'Largest models need 8 GB, checked by the app',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For downloads, model search and purchase checks only',
          },
          {
            Item: 'Age rating',
            'What the sources say': '18+ on the listing',
          },
          {
            Item: 'Languages',
            'What the sources say': '24 interface languages listed, including Japanese and Korean',
          },
        ],
        note: 'Prices are US dollars billed by Apple; PromptQuorum did not research local prices.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing or the maker’s pages; none has been tested.**',
        ],
        items: [
          '**Chat and photos.** Open models in several sizes or Apple Intelligence, an optional thinking mode, and questions about attached pictures with a vision model.',
          '**Images and music.** Text-to-image and sketch-to-image on the phone, and short melodies of 5 or 10 seconds, per the pricing page.',
          '**Voices.** Read-aloud voices, hands-free calls with speech turned into text on the device, and a voice made from your own recording.',
          '**Models.** In-app downloads with pause and resume, Hugging Face search, import of model files and a benchmark screen.',
          '**Chats.** Saved and searchable, deletable, with export to PDF, Markdown or text.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, Nodal has no server, no account, no analytics and no ads, and chats, photos, images, music and recordings are processed and stored on the iPhone.** The policy names three uses of the internet: Hugging Face for model downloads and search, Apple and RevenueCat for purchases, and support email.',
          'On the own-voice feature, the policy says a voice sample is made on the phone from a passage you read or a clip you import, stays in the app, is excluded from backups and can be deleted. The terms allow only your own voice or that of a person who has given clear prior permission, and ban cloning someone else to impersonate or deceive. The store page shows the privacy label “Data Not Collected”, while the policy says the purchase history RevenueCat sees is disclosed on the label, so the two statements do not match.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum did not inspect network traffic or the app’s code and found no public source code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners** who want chat, images and voices on the device and accept paying for the unlock.',
          '**People who travel or work offline** and can download a model first.',
          '**Users who want to choose and import their own open models** on a phone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The sources publish no benchmark for the models and PromptQuorum ran no prompts.',
          '**Privacy statements.** The on-device claims were not checked against network traffic, and the label wording differs between sources.',
          '**Voice quality.** How closely the own-voice feature matches a speaker was not heard.',
          '**Support and track record.** The app is three months old, from one developer, with eight US ratings.',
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
            'Key difference': 'Runs open models on Apple devices with MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source local model client for iPhone and Android',
          },
          {
            App: '[Haplo AI](/power-local-llm/haplo-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Chat and image generation on the device',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free download with optional subscription / closed source',
            'Key difference': 'Local models by default, optional cloud models in Pro',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Nodal.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What does Nodal cost?',
            a: 'The maker lists Nodal Monthly at $6.99 a month and Nodal Lifetime at $16.99 once, with no free tier. The terms say the monthly plan may start with a 3-day free trial. Apple bills in your local currency.',
          },
          {
            q: 'Does Nodal work offline?',
            a: 'Per the maker, yes, once a model is downloaded; downloads, model search and purchase checks need a connection. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Can it copy my voice?',
            a: 'The maker describes an own-voice feature made from one short recording. Its terms allow only your own voice or a person’s with clear prior permission, and PromptQuorum did not test it.',
          },
          {
            q: 'Who makes Nodal?',
            a: 'The privacy policy and terms name an individual developer based in Romania, so the directory shows a Romanian flag.',
          },
          {
            q: 'Which languages does the app list?',
            a: 'The listing names 24 languages, including German, French, Spanish, Portuguese, Japanese, Korean, Chinese and Arabic, and the Japanese and Korean storefronts list the app. The sources do not say how well each model answers in those languages.',
          },
          {
            q: 'What is the latest version of Nodal?',
            a: 'Version 1.1.4, listed as updated on 16 December 2026 by Apple’s lookup service. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nodal is an iPhone app that, per its maker, puts chat, photo questions, images, music and voices on the device with no account and no server. Against that, it needs a paid unlock despite the free download, models must be downloaded and the biggest need 8 GB of memory, the app is rated 18+, and the privacy label wording and every performance claim are unchecked. Read the pricing page first, then decide whether to buy the lifetime unlock or try the monthly plan.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nodal on the App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — listing, privacy label, languages and ratings, checked 26 December 2026.',
          '[Apple lookup data for Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — version 1.1.4, update date, release notes and price.',
          '[Nodal website](https://usenodal.app) — product overview and support page.',
          '[Nodal pricing page](https://usenodal.app/pricing/) — plans and what they unlock.',
          '[Nodal privacy policy](https://usenodal.app/privacy/) — network use, own-voice data and operator.',
          '[Nodal terms of use](https://usenodal.app/terms/) — model licenses, voice rules and governing law.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a free app that runs open models on Apple devices.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local model client for iPhone and Android.',
          '[Haplo AI Review](/power-local-llm/haplo-ai-review) — an offline chat and image app for iPhone and Mac.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an Apple-device assistant with local models and an optional cloud tier.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Nodal Review: Free Download, but Every Feature Needs a Purchase',
      description: 'Nodal review: iPhone local AI app for chat, photos, images, music and voices. Paid unlock, network use, model licenses, own-voice terms and what could not be verified.',
      url: 'https://www.promptquorum.com/power-local-llm/nodal-review',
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
        audienceType: 'iPhone owners evaluating a paid local AI app',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Nodal: Private Offline AI Chat',
          url: 'https://usenodal.app',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.1.4',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nodal-review',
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
          name: 'Nodal Review',
          item: 'https://www.promptquorum.com/power-local-llm/nodal-review',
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
    title: 'Nodal Review: Kostenloser Download, aber jede Funktion kostet',
    seoTitle: 'Nodal Review: Gratis laden, Nutzung nur gegen Bezahlung',
    intro: 'Nodal ist eine iPhone-App, die laut Hersteller Open-Weight-KI-Modelle auf dem Telefon für Chat, Fotofragen, Bilder, Musik und Vorlesestimmen ausführt. Dieser Test beruht auf dem App-Store-Eintrag, den Abfragedaten von Apple sowie den Seiten des Herstellers zu Website, Preisen, Datenschutz und Nutzungsbedingungen, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Nodal, lokale KI-App fürs iPhone mit Chat, Bildern, Musik und Stimmen, ist gratis ladbar, braucht aber 6,99 US-Dollar monatlich oder 16,99 einmalig.',
    twitterDescription: 'Nodal, lokale KI-App fürs iPhone mit Chat, Bildern, Musik und Stimmen, ist gratis ladbar, braucht aber 6,99 US-Dollar monatlich oder 16,99 einmalig.',
    audience: 'Leserinnen und Leser, die wissen wollen, was Nodal kostet, was es zum Laufen braucht, was das Internet berührt, wie die Funktion für die eigene Stimme beschrieben wird und welche Aussagen sich nicht prüfen ließen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nodal Review',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ki iphone',
      'nodal offline ki app',
      'usenodal',
      'nodal test',
      'nodal lokale ki iphone preis',
      'nodal stimme klonen iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal (Version 1.1.4, laut Eintrag am 16. Dezember 2026 aktualisiert) ist eine lokale KI-App fürs iPhone, die gratis aus dem App Store geladen wird, aber laut Preisseite keine kostenlose Stufe hat: Zur Nutzung braucht es ein Monatsabo für 6,99 US-Dollar oder einen einmaligen Kauf von Lifetime für 16,99 US-Dollar.** Danach laufen Chat, Fotofragen, Bilder, Musik und Stimmen laut Hersteller ohne Konto auf dem Telefon.',
    quickAnswerTop: {
      de: {
        question: 'Ist Nodal wirklich kostenlos?',
        answer: 'Der Download aus dem App Store ist kostenlos, aber laut Preisseite und Nutzungsbedingungen des Herstellers brauchen Sie Nodal Monthly für 6,99 US-Dollar pro Monat, das mit einer 3-tägigen Testphase beginnen kann, oder Nodal Lifetime für einmalig 16,99 US-Dollar. Beide schalten alle Funktionen und Modelle frei; eine kostenlose Stufe gibt es laut Seite nicht.',
        bullets: [
          'Braucht iOS 18.0 oder neuer; Modelle werden separat geladen, die größten brauchen 8 GB Speicher.',
          'Laut Datenschutzerklärung bleiben Chats, Fotos und Aufnahmen auf dem iPhone.',
          'Drei Dinge nutzen das Internet: Modell-Downloads und -Suche, Kaufprüfung und Support-E-Mail.',
          'Der Store stuft die App ab 18 Jahren ein, und der Eintrag zeigt acht US-Bewertungen.',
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
        label: 'Vor der Installation von Nodal',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Nodal?',
        anchor: 'what-is-nodal',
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
            text: 'Nodal ist eine iPhone-App, die laut Hersteller Open-Weight-Modelle auf dem Gerät für Chat, Fotos, Bilder, Musik und Sprache ausführt und eine kostenpflichtige Freischaltung braucht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie aus dem App Store, laden einmal ein Modell herunter, und danach läuft sie laut Hersteller ohne Netz. Die Freischaltung ist ein Monatsabo oder eine einmalige Lifetime-Zahlung.',
          },
        ],
        items: [
          'Pflege: Version 1.1.4 wurde laut Eintrag am 16. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 12. September 2026; eine Warnung vor veralteten Projekten entfällt.',
          'Preis: 6,99 US-Dollar pro Monat oder 16,99 US-Dollar einmalig, keine kostenlose Stufe, laut Preisseite, die der Hersteller am 8. Dezember 2026 geprüft hat.',
          'Geräte: iOS 18.0 oder neuer; die größten Modelle brauchen laut Support-Seite 8 GB Speicher.',
          'Hersteller: ein Einzelentwickler mit Sitz in Rumänien, laut Datenschutzerklärung und Nutzungsbedingungen.',
          'Grundlage: App-Store-Eintrag, Abfragedaten, Website, Preis-, Datenschutz- und Nutzungsbedingungen-Seiten, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Nodal weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Nodal',
        content: '**Nodal kostet Geld, bevor Sie es nutzen können, enthält kein Modell, bis Sie eines laden, und einige Funktionen nutzen das Internet; prüfen Sie alle drei Punkte, bevor Sie sich offline darauf verlassen.**',
        items: [
          'Was der Store-Eintrag nicht an den Anfang stellt: Der [App-Store-Eintrag](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) zeigt einen kostenlosen Download, aber die [Preisseite](https://usenodal.app/pricing/) sagt, eine von zwei kostenpflichtigen Freischaltungen sei nötig und es gebe keine kostenlose Stufe.',
          'Bekannte Grenze: Laut [Support-Seite](https://usenodal.app/support/) brauchen die größten Modelle 8 GB Speicher, und Bildanfragen werden auf dem Gerät geprüft, wobei manche Kategorien abgelehnt werden und nicht einstellbar sind; die Altersfreigabe im Eintrag ist 18+.',
          'Vorsicht: Laut [Datenschutzerklärung](https://usenodal.app/privacy/) sieht Hugging Face Ihre IP-Adresse und Suchbegriffe, wenn Sie Modelle laden oder suchen, und der Kaufdienst RevenueCat erhält eine anonyme ID, Kaufdetails und Gerätedetails.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Haplo AI](/de/power-local-llm/haplo-ai-review) oder [Enclave AI](/de/power-local-llm/enclave-ai-review).',
          'Was diese Seite ergänzt: Preis, Netzwerknutzung, Modelllizenzen und die Bedingungen zur eigenen Stimme an einem Ort, mit den Aussagen des Herstellers als solche gekennzeichnet.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Nodal weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'Was ist Nodal?',
        content: [
          '**Nodal ist eine iPhone-App, die laut Hersteller Open-Weight-Modelle auf dem Telefon für Chat, Fragen zu Fotos, Bilderzeugung, kurze Musikstücke, Vorlesestimmen und freihändige Anrufe ausführt.** Die App selbst enthält kein Modell: Sie laden eines, etwa Qwen oder Gemma, von Hugging Face oder nutzen auf unterstützten iPhones Apple Intelligence. Laut Eintrag zeigt jedes Modell vor dem Download Größe und Speicherbedarf.',
          'Die [Datenschutzerklärung](https://usenodal.app/privacy/) und die [Nutzungsbedingungen](https://usenodal.app/terms/) nennen einen Einzelentwickler mit Sitz in Rumänien als Betreiber. Die Website [usenodal.app](https://usenodal.app) sagt, es gebe keinen Nodal-Server und kein Konto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Nodal wird auf dem iPhone aus dem App Store installiert, die Freischaltung kaufen Sie in der App.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone',
            'So bekommen Sie sie': '[Nodal: Private Offline AI Chat im App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            Option: 'Website',
            'So bekommen Sie sie': '[usenodal.app](https://usenodal.app)',
          },
          {
            Option: 'Preise',
            'So bekommen Sie sie': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie sie': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So bekommen Sie sie': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'Geprüfte Version: 1.1.4, laut Apples Abfragedienst am 16. Dezember 2026 aktualisiert; das ist zum Zeitpunkt der Prüfung das letzte Update des Anbieters; Erstveröffentlichung am 12. September 2026. Tarife: Nodal Monthly 6,99 US-Dollar und Nodal Lifetime 16,99 US-Dollar, die US-Preise laut Eintrag und Preisseite; der Store zeigt Preise in Ihrer Landeswährung. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Eintrag verlangt iOS 18.0 oder neuer; laut Support-Seite laufen kleine Modelle auf jedem solchen iPhone, die größten brauchen 8 GB Speicher.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 18.0 oder neuer',
          },
          {
            Punkt: 'App-Größe',
            'Was die Quellen sagen': 'Etwa 162 MB, Modelle zusätzlich',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Von Hugging Face geladen; Qwen2.5 1.5B hat etwa 1,1 GB',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Größte Modelle brauchen 8 GB, die App prüft das',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Nur für Downloads, Modellsuche und Kaufprüfung',
          },
          {
            Punkt: 'Altersfreigabe',
            'Was die Quellen sagen': '18+ laut Eintrag',
          },
          {
            Punkt: 'Sprachen',
            'Was die Quellen sagen': '24 Oberflächensprachen gelistet, darunter Japanisch und Koreanisch',
          },
        ],
        note: 'Preise in US-Dollar; die Preise in Deutschland können abweichen. Apple rechnet ab; PromptQuorum hat keine lokalen Preise recherchiert.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus dem Eintrag oder den Seiten des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Chat und Fotos.** Offene Modelle in mehreren Größen oder Apple Intelligence, ein optionaler Denkmodus und Fragen zu angehängten Bildern mit einem Bildmodell.',
          '**Bilder und Musik.** Text-zu-Bild und Skizze-zu-Bild auf dem Telefon sowie kurze Melodien von 5 oder 10 Sekunden, laut Preisseite.',
          '**Stimmen.** Vorlesestimmen, freihändige Anrufe mit Spracherkennung auf dem Gerät und eine Stimme aus Ihrer eigenen Aufnahme.',
          '**Modelle.** Downloads in der App mit Pause und Fortsetzen, Hugging-Face-Suche, Import von Modelldateien und ein Benchmark-Bildschirm.',
          '**Chats.** Gespeichert und durchsuchbar, löschbar, mit Export als PDF, Markdown oder Text.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung hat Nodal keinen Server, kein Konto, keine Analyse und keine Werbung, und Chats, Fotos, Bilder, Musik und Aufnahmen werden auf dem iPhone verarbeitet und gespeichert.** Die Erklärung nennt drei Internetnutzungen: Hugging Face für Modell-Downloads und Suche, Apple und RevenueCat für Käufe sowie Support-E-Mail.',
          'Zur Funktion für die eigene Stimme sagt die Erklärung, ein Stimmprofil entstehe auf dem Telefon aus einem gelesenen Text oder einem importierten Clip, bleibe in der App, sei von Backups ausgeschlossen und lasse sich löschen. Die Bedingungen erlauben nur Ihre eigene Stimme oder die einer Person mit klarer vorheriger Erlaubnis und verbieten das Klonen einer anderen Person zur Täuschung oder Nachahmung. Die Store-Seite zeigt das Datenschutzlabel „Data Not Collected“, während die Erklärung sagt, der von RevenueCat gesehene Kaufverlauf stehe auf dem Label; beide Angaben passen also nicht zusammen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Code der App untersucht und keinen öffentlichen Quellcode gefunden.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer**, die Chat, Bilder und Stimmen auf dem Gerät möchten und für die Freischaltung zahlen.',
          '**Menschen, die reisen oder offline arbeiten** und vorher ein Modell laden können.',
          '**Nutzer, die eigene offene Modelle wählen und importieren möchten**, auf dem Telefon.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Die Quellen nennen keinen Benchmark für die Modelle, und PromptQuorum hat keine Prompts ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zur Verarbeitung auf dem Gerät wurden nicht am Netzwerkverkehr geprüft, und der Wortlaut des Labels unterscheidet sich je nach Quelle.',
          '**Stimmqualität.** Wie genau die Funktion für die eigene Stimme einen Sprecher trifft, wurde nicht gehört.',
          '**Support und Erfahrungswerte.** Die App ist drei Monate alt, stammt von einem Entwickler und hat acht US-Bewertungen.',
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
            'Wichtigster Unterschied': 'Führt offene Modelle mit MLX auf Apple-Geräten aus',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffener Client für lokale Modelle auf iPhone und Android',
          },
          {
            App: '[Haplo AI](/de/power-local-llm/haplo-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Chat und Bilderzeugung auf dem Gerät',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenloser Download mit optionalem Abo / Closed Source',
            'Wichtigster Unterschied': 'Standardmäßig lokale Modelle, in Pro optional Cloud-Modelle',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie aktuellen Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Nodal getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was kostet Nodal?',
            a: 'Der Hersteller nennt Nodal Monthly für 6,99 US-Dollar pro Monat und Nodal Lifetime für einmalig 16,99 US-Dollar, ohne kostenlose Stufe. Laut Bedingungen kann das Monatsabo mit einer 3-tägigen Testphase beginnen. Apple rechnet in Ihrer Landeswährung ab.',
          },
          {
            q: 'Funktioniert Nodal offline?',
            a: 'Laut Hersteller ja, sobald ein Modell geladen ist; Downloads, Modellsuche und Kaufprüfung brauchen eine Verbindung. PromptQuorum hat es nicht im Flugmodus getestet.',
          },
          {
            q: 'Kann es meine Stimme kopieren?',
            a: 'Der Hersteller beschreibt eine Funktion für die eigene Stimme aus einer kurzen Aufnahme. Seine Bedingungen erlauben nur Ihre eigene Stimme oder die einer Person mit klarer vorheriger Erlaubnis, und PromptQuorum hat sie nicht getestet.',
          },
          {
            q: 'Wer steckt hinter Nodal?',
            a: 'Datenschutzerklärung und Bedingungen nennen einen Einzelentwickler mit Sitz in Rumänien, daher zeigt das Verzeichnis eine rumänische Flagge.',
          },
          {
            q: 'Welche Sprachen nennt die App?',
            a: 'Der Eintrag nennt 24 Sprachen, darunter Deutsch, Französisch, Spanisch, Portugiesisch, Japanisch, Koreanisch, Chinesisch und Arabisch, und die Stores für Japan und Korea führen die App. Wie gut jedes Modell in diesen Sprachen antwortet, sagen die Quellen nicht.',
          },
          {
            q: 'Was ist die aktuelle Version von Nodal?',
            a: 'Version 1.1.4, laut Apples Abfragedienst am 16. Dezember 2026 aktualisiert. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nodal ist eine iPhone-App, die laut Hersteller Chat, Fotofragen, Bilder, Musik und Stimmen ohne Konto und ohne Server auf das Gerät bringt. Dagegen stehen eine kostenpflichtige Freischaltung trotz kostenlosem Download, Modelle, die geladen werden müssen und von denen die größten 8 GB Speicher brauchen, die Einstufung ab 18 Jahren sowie ungeprüfte Angaben zum Datenschutzlabel und zur Leistung. Lesen Sie zuerst die Preisseite und entscheiden Sie dann, ob Sie Lifetime kaufen oder das Monatsabo ausprobieren.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Nodal im App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — Eintrag, Datenschutzlabel, Sprachen und Bewertungen, geprüft am 26. Dezember 2026.',
          '[Apples Abfragedaten zu Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — Version 1.1.4, Update-Datum, Versionshinweise und Preis.',
          '[Nodal-Website](https://usenodal.app) — Produktüberblick und Support-Seite.',
          '[Nodal-Preisseite](https://usenodal.app/pricing/) — Tarife und was sie freischalten.',
          '[Nodal-Datenschutzerklärung](https://usenodal.app/privacy/) — Netzwerknutzung, Daten zur eigenen Stimme und Betreiber.',
          '[Nodal-Nutzungsbedingungen](https://usenodal.app/terms/) — Modelllizenzen, Stimmregeln und anwendbares Recht.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally AI Review](/de/power-local-llm/locally-ai-review) — eine kostenlose App, die offene Modelle auf Apple-Geräten ausführt.',
          '[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — ein quelloffener Client für lokale Modelle auf iPhone und Android.',
          '[Haplo AI Review](/de/power-local-llm/haplo-ai-review) — eine Offline-Chat- und Bild-App für iPhone und Mac.',
          '[Enclave AI Review](/de/power-local-llm/enclave-ai-review) — ein Assistent für Apple-Geräte mit lokalen Modellen und optionaler Cloud-Stufe.',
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
    title: 'Reseña de Nodal: descarga gratuita, pero cada función requiere pago',
    seoTitle: 'Reseña de Nodal: descarga gratis, pago para usarla',
    intro: 'Nodal es una app para iPhone que, según su desarrollador, ejecuta modelos de IA de pesos abiertos en el teléfono para chat, preguntas sobre fotos, imágenes, música y voces de lectura. Esta reseña refleja la ficha de la App Store, los datos de consulta de Apple y las páginas del sitio, los precios, la privacidad y los términos del desarrollador, leídas el 26 de diciembre de 2026; PromptQuorum no ha instalado ni ejecutado la app.',
    metaDescription: 'Nodal, una app de IA local para iPhone con chat, imágenes, música y voces, se descarga gratis pero exige pagar 6,99 dólares al mes o 16,99 una sola vez.',
    twitterDescription: 'Nodal, una app de IA local para iPhone con chat, imágenes, música y voces, se descarga gratis pero exige pagar 6,99 dólares al mes o 16,99 una sola vez.',
    audience: 'Quienes quieren saber cuánto cuesta Nodal, qué necesita para funcionar, qué toca Internet, cómo se describe su función de voz propia y qué afirmaciones no se pudieron comprobar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Nodal',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ia iphone',
      'nodal app ia sin conexión',
      'usenodal',
      'reseña nodal',
      'nodal ia local iphone precio',
      'nodal clonar voz iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal (versión 1.1.4, indicada como actualizada el 16 de diciembre de 2026) es una app de IA local para iPhone que se descarga gratis de la App Store pero, según su página de precios, no tiene nivel gratuito: para usarla hace falta un plan mensual de 6,99 dólares o una compra única Lifetime de 16,99 dólares.** Después, chat, preguntas sobre fotos, imágenes, música y voces funcionan, según el desarrollador, en el teléfono sin cuenta.',
    quickAnswerTop: {
      es: {
        question: '¿Nodal es realmente gratis?',
        answer: 'La descarga de la App Store es gratuita, pero según la página de precios y los términos del desarrollador necesitas Nodal Monthly a 6,99 dólares al mes, que puede empezar con una prueba de 3 días, o Nodal Lifetime a 16,99 dólares una vez. Ambos desbloquean todas las funciones y modelos; la página dice que no hay nivel gratuito.',
        bullets: [
          'Requiere iOS 18.0 o posterior; los modelos se descargan aparte y los más grandes necesitan 8 GB de memoria.',
          'Según la política de privacidad, los chats, las fotos y las grabaciones se quedan en el iPhone.',
          'Tres cosas usan Internet: descarga y búsqueda de modelos, comprobación de compras y correo de soporte.',
          'La tienda la clasifica 18+ y la ficha muestra ocho valoraciones de EE. UU.',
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
        label: 'Antes de instalar Nodal',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Nodal?',
        anchor: 'what-is-nodal',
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
            text: 'Nodal es una app para iPhone que, según su desarrollador, ejecuta modelos de pesos abiertos en el dispositivo para chat, fotos, imágenes, música y voz, y exige un desbloqueo de pago.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store, descargas un modelo una vez y, según el desarrollador, después funciona sin red. El desbloqueo es una suscripción mensual o un pago único Lifetime.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.1.4 figura como actualizada el 16 de diciembre de 2026, tras un primer lanzamiento el 12 de septiembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: 6,99 dólares al mes o 16,99 dólares una vez, sin nivel gratuito, según la página de precios que el desarrollador comprobó el 8 de diciembre de 2026.',
          'Dispositivos: iOS 18.0 o posterior; los modelos más grandes necesitan 8 GB de memoria, según la página de soporte.',
          'Desarrollador: una persona desarrolladora individual con sede en Rumanía, según la política de privacidad y los términos.',
          'Base: ficha de la App Store, datos de consulta, sitio, páginas de precios, privacidad y términos leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Nodal. Las afirmaciones sobre velocidad, calidad y privacidad que siguen son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Nodal',
        content: '**Nodal cuesta dinero antes de poder usarla, no incluye ningún modelo hasta que descargas uno, y algunas funciones usan Internet; revisa los tres puntos antes de contar con ella sin conexión.**',
        items: [
          'Lo que la ficha de la tienda no destaca: la [ficha de la App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) muestra una descarga gratuita, pero la [página de precios](https://usenodal.app/pricing/) dice que hace falta uno de dos desbloqueos de pago y que no hay nivel gratuito.',
          'Límite conocido: según la [página de soporte](https://usenodal.app/support/), los modelos más grandes necesitan 8 GB de memoria, y las peticiones de imágenes se filtran en el dispositivo, con algunas categorías rechazadas y sin ajuste posible; la clasificación por edad de la ficha es 18+.',
          'Cuidado: según la [política de privacidad](https://usenodal.app/privacy/), Hugging Face ve tu dirección IP y tus términos de búsqueda cuando descargas o buscas modelos, y el servicio de compras RevenueCat recibe un identificador anónimo, datos de la compra y del dispositivo.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Haplo AI](/es/power-local-llm/haplo-ai-review) o [Enclave AI](/es/power-local-llm/enclave-ai-review).',
          'Lo que aporta esta página: precio, uso de la red, licencias de los modelos y las condiciones de la voz propia en un solo lugar, con las afirmaciones del desarrollador atribuidas.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nodal.',
      },
      overview: {
        id: 'what-is-nodal',
        title: '¿Qué es Nodal?',
        content: [
          '**Nodal es una app para iPhone que, según su desarrollador, ejecuta modelos de pesos abiertos en el teléfono para chat, preguntas sobre fotos, creación de imágenes, clips de música cortos, voces de lectura y llamadas manos libres.** La app no incluye ningún modelo: descargas uno, como Qwen o Gemma, desde Hugging Face, o usas Apple Intelligence en los iPhone compatibles. Según la ficha, cada modelo muestra su tamaño y su necesidad de memoria antes de la descarga.',
          'La [política de privacidad](https://usenodal.app/privacy/) y los [términos](https://usenodal.app/terms/) nombran como responsable a un desarrollador individual con sede en Rumanía. El sitio [usenodal.app](https://usenodal.app) dice que no hay servidor de Nodal ni cuenta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Nodal se instala desde la App Store en el iPhone y el desbloqueo se compra dentro de la app.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Cómo conseguirla': '[Nodal: Private Offline AI Chat en la App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[usenodal.app](https://usenodal.app)',
          },
          {
            'Opción': 'Precios',
            'Cómo conseguirla': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            'Opción': 'Términos de uso',
            'Cómo conseguirla': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'Versión revisada: 1.1.4, indicada como actualizada el 16 de diciembre de 2026 por el servicio de consulta de Apple, la última actualización del desarrollador en el momento de la comprobación; primer lanzamiento el 12 de septiembre de 2026. Planes: Nodal Monthly 6,99 dólares y Nodal Lifetime 16,99 dólares, los precios de EE. UU. de la ficha y la página de precios; la tienda muestra los precios en tu moneda. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La ficha pide iOS 18.0 o posterior; según la página de soporte, los modelos pequeños funcionan en cualquier iPhone así y los más grandes necesitan 8 GB de memoria.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'iOS 18.0 o posterior',
          },
          {
            Elemento: 'Tamaño de la app',
            'Lo que dicen las fuentes': 'Unos 162 MB, modelos aparte',
          },
          {
            Elemento: 'Modelos',
            'Lo que dicen las fuentes': 'Descargados de Hugging Face; Qwen2.5 1.5B ocupa unos 1,1 GB',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Los modelos más grandes necesitan 8 GB, la app lo comprueba',
          },
          {
            Elemento: 'Internet',
            'Lo que dicen las fuentes': 'Solo para descargas, búsqueda de modelos y comprobación de compras',
          },
          {
            Elemento: 'Clasificación por edad',
            'Lo que dicen las fuentes': '18+ según la ficha',
          },
          {
            Elemento: 'Idiomas',
            'Lo que dicen las fuentes': '24 idiomas de interfaz listados, incluidos japonés y coreano',
          },
        ],
        note: 'Los precios en tu país pueden variar según impuestos locales. Apple factura; PromptQuorum no investigó precios locales.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de la ficha o de las páginas del desarrollador; ninguno se ha probado.**',
        ],
        items: [
          '**Chat y fotos.** Modelos abiertos de varios tamaños o Apple Intelligence, un modo de razonamiento opcional y preguntas sobre imágenes adjuntas con un modelo de visión.',
          '**Imágenes y música.** Texto a imagen y boceto a imagen en el teléfono, y melodías cortas de 5 o 10 segundos, según la página de precios.',
          '**Voces.** Voces de lectura, llamadas manos libres con voz a texto en el dispositivo y una voz creada a partir de tu propia grabación.',
          '**Modelos.** Descargas en la app con pausa y reanudación, búsqueda en Hugging Face, importación de archivos de modelos y una pantalla de benchmark.',
          '**Chats.** Guardados y con búsqueda, borrables, con exportación a PDF, Markdown o texto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, Nodal no tiene servidor, cuenta, analítica ni anuncios, y los chats, fotos, imágenes, música y grabaciones se procesan y almacenan en el iPhone.** La política nombra tres usos de Internet: Hugging Face para descargas y búsqueda de modelos, Apple y RevenueCat para las compras, y el correo de soporte.',
          'Sobre la función de voz propia, la política dice que se crea una muestra de voz en el teléfono a partir de un texto que lees o un clip que importas, se queda en la app, se excluye de las copias de seguridad y se puede borrar. Los términos solo permiten tu propia voz o la de una persona que haya dado un permiso claro y previo, y prohíben clonar a otra persona para suplantarla o engañar. La ficha de la tienda muestra la etiqueta de privacidad «Data Not Collected», mientras que la política dice que el historial de compras que ve RevenueCat figura en la etiqueta; por tanto, ambas afirmaciones no coinciden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red ni el código de la app, y no encontró código fuente público.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de iPhone** que quieren chat, imágenes y voces en el dispositivo y aceptan pagar el desbloqueo.',
          '**Personas que viajan o trabajan sin conexión** y pueden descargar antes un modelo.',
          '**Usuarios que quieren elegir e importar sus propios modelos abiertos** en un teléfono.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** Las fuentes no publican ningún benchmark de los modelos y PromptQuorum no ejecutó ningún prompt.',
          '**Afirmaciones de privacidad.** Las declaraciones sobre el procesamiento en el dispositivo no se contrastaron con el tráfico de red, y el texto de la etiqueta difiere según la fuente.',
          '**Calidad de la voz.** No se escuchó cuánto se parece la función de voz propia a un hablante.',
          '**Soporte y trayectoria.** La app tiene tres meses, procede de un solo desarrollador y tiene ocho valoraciones de EE. UU.',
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
            'Diferencia principal': 'Ejecuta modelos abiertos con MLX en dispositivos Apple',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Cliente de código abierto de modelos locales para iPhone y Android',
          },
          {
            App: '[Haplo AI](/es/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia principal': 'Chat y generación de imágenes en el dispositivo',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Descarga gratuita con suscripción opcional / código cerrado',
            'Diferencia principal': 'Modelos locales por defecto, modelos en la nube opcionales con Pro',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Nodal.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto cuesta Nodal?',
            a: 'El desarrollador indica Nodal Monthly a 6,99 dólares al mes y Nodal Lifetime a 16,99 dólares una vez, sin nivel gratuito. Según los términos, el plan mensual puede empezar con una prueba de 3 días. Apple cobra en tu moneda.',
          },
          {
            q: '¿Nodal funciona sin conexión?',
            a: 'Según el desarrollador, sí, una vez descargado un modelo; las descargas, la búsqueda de modelos y la comprobación de compras necesitan conexión. PromptQuorum no lo probó en modo avión.',
          },
          {
            q: '¿Puede copiar mi voz?',
            a: 'El desarrollador describe una función de voz propia a partir de una grabación corta. Sus términos solo permiten tu propia voz o la de una persona con permiso claro y previo, y PromptQuorum no la probó.',
          },
          {
            q: '¿Quién hace Nodal?',
            a: 'La política de privacidad y los términos nombran a un desarrollador individual con sede en Rumanía, por lo que el directorio muestra una bandera de Rumanía.',
          },
          {
            q: '¿Qué idiomas indica la app?',
            a: 'La ficha nombra 24 idiomas, entre ellos alemán, francés, español, portugués, japonés, coreano, chino y árabe, y las tiendas de Japón y Corea ofrecen la app. Las fuentes no dicen lo bien que responde cada modelo en esos idiomas.',
          },
          {
            q: '¿Cuál es la última versión de Nodal?',
            a: 'La versión 1.1.4, indicada como actualizada el 16 de diciembre de 2026 por el servicio de consulta de Apple. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nodal es una app para iPhone que, según su desarrollador, lleva chat, preguntas sobre fotos, imágenes, música y voces al dispositivo, sin cuenta ni servidor. En contra: un desbloqueo de pago pese a la descarga gratuita, modelos que hay que descargar y cuyos mayores necesitan 8 GB de memoria, una clasificación 18+ y afirmaciones sin comprobar sobre la etiqueta de privacidad y el rendimiento. Lee primero la página de precios y decide después si compras Lifetime o pruebas el plan mensual.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Nodal en la App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — ficha, etiqueta de privacidad, idiomas y valoraciones, consultadas el 26 de diciembre de 2026.',
          '[Datos de consulta de Apple sobre Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — versión 1.1.4, fecha de actualización, notas de la versión y precio.',
          '[Sitio web de Nodal](https://usenodal.app) — presentación del producto y página de soporte.',
          '[Página de precios de Nodal](https://usenodal.app/pricing/) — planes y lo que desbloquean.',
          '[Política de privacidad de Nodal](https://usenodal.app/privacy/) — uso de la red, datos de la voz propia y responsable.',
          '[Términos de uso de Nodal](https://usenodal.app/terms/) — licencias de modelos, reglas de voz y ley aplicable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita que ejecuta modelos abiertos en dispositivos Apple.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de código abierto de modelos locales para iPhone y Android.',
          '[Reseña de Haplo AI](/es/power-local-llm/haplo-ai-review) — una app de chat e imágenes sin conexión para iPhone y Mac.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — un asistente para dispositivos Apple con modelos locales y un nivel en la nube opcional.',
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
    title: 'Avis Nodal : téléchargement gratuit, mais chaque fonction est payante',
    seoTitle: 'Avis Nodal : gratuit à installer, payant pour l’utiliser',
    intro: 'Nodal est une application iPhone qui, selon son éditeur, exécute des modèles d’IA à poids ouverts sur le téléphone pour le chat, les questions sur des photos, les images, la musique et les voix de lecture. Cet avis repose sur la fiche de l’App Store, les données de consultation d’Apple et les pages du site, des tarifs, de la confidentialité et des conditions de l’éditeur, lues le 26 décembre 2026 ; PromptQuorum n’a ni installé ni exécuté l’application.',
    metaDescription: 'Nodal, appli d’IA locale pour iPhone (chat, images, musique, voix), gratuite à installer mais payante : 6,99 dollars par mois ou 16,99 dollars une fois.',
    twitterDescription: 'Nodal, appli d’IA locale pour iPhone (chat, images, musique, voix), gratuite à installer mais payante : 6,99 dollars par mois ou 16,99 dollars une fois.',
    audience: 'Les lecteurs qui veulent savoir ce que coûte Nodal, ce qu’il faut pour le faire tourner, ce qui touche Internet, comment la fonction de voix personnelle est décrite et quelles affirmations n’ont pas pu être vérifiées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Nodal',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ia iphone',
      'nodal appli ia hors ligne',
      'usenodal',
      'avis nodal',
      'nodal ia locale iphone prix',
      'nodal cloner sa voix iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal (version 1.1.4, indiquée comme mise à jour le 16 décembre 2026) est une application d’IA locale pour iPhone qui se télécharge gratuitement sur l’App Store mais, selon sa page de tarifs, n’a pas d’offre gratuite : il faut un abonnement mensuel à 6,99 dollars ou un achat unique Lifetime à 16,99 dollars.** Ensuite, chat, questions sur des photos, images, musique et voix tournent, selon l’éditeur, sur le téléphone sans compte.',
    quickAnswerTop: {
      fr: {
        question: 'Nodal est-il vraiment gratuit ?',
        answer: 'Le téléchargement sur l’App Store est gratuit, mais selon la page de tarifs et les conditions de l’éditeur, il faut soit Nodal Monthly à 6,99 dollars par mois, qui peut commencer par un essai de 3 jours, soit Nodal Lifetime à 16,99 dollars une fois. Les deux débloquent toutes les fonctions et tous les modèles ; la page indique qu’il n’y a pas d’offre gratuite.',
        bullets: [
          'Exige iOS 18.0 ou plus récent ; les modèles se téléchargent à part et les plus gros demandent 8 Go de mémoire.',
          'Selon la politique de confidentialité, les conversations, photos et enregistrements restent sur l’iPhone.',
          'Trois choses utilisent Internet : téléchargement et recherche de modèles, vérification d’achat et courriel d’assistance.',
          'Le store la classe 18+ et la fiche affiche huit notes américaines.',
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
        label: 'Avant d’installer Nodal',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Nodal ?',
        anchor: 'what-is-nodal',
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
            text: 'Nodal est une application iPhone qui, selon son éditeur, exécute des modèles à poids ouverts sur l’appareil pour le chat, les photos, les images, la musique et la parole, et exige un déblocage payant.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, téléchargez un modèle une fois, puis, selon l’éditeur, elle fonctionne sans réseau. Le déblocage est un abonnement mensuel ou un paiement unique Lifetime.',
          },
        ],
        items: [
          'Maintenance : la version 1.1.4 est indiquée comme mise à jour le 16 décembre 2026, après une première sortie le 12 septembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : 6,99 dollars par mois ou 16,99 dollars une fois, sans offre gratuite, selon la page de tarifs vérifiée par l’éditeur le 8 décembre 2026.',
          'Appareils : iOS 18.0 ou plus récent ; les plus gros modèles demandent 8 Go de mémoire, selon la page d’assistance.',
          'Éditeur : un développeur individuel basé en Roumanie, selon la politique de confidentialité et les conditions.',
          'Base : fiche de l’App Store, données de consultation, site, pages de tarifs, de confidentialité et de conditions lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Nodal. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Nodal',
        content: '**Nodal est payant avant de pouvoir servir, ne contient aucun modèle tant que vous n’en téléchargez pas un, et certaines fonctions utilisent Internet ; vérifiez ces trois points avant de compter sur un usage hors ligne.**',
        items: [
          'Ce que la fiche du store ne met pas en avant : la [fiche de l’App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) affiche un téléchargement gratuit, mais la [page de tarifs](https://usenodal.app/pricing/) indique qu’un des deux déblocages payants est nécessaire et qu’il n’y a pas d’offre gratuite.',
          'Limite connue : selon la [page d’assistance](https://usenodal.app/support/), les plus gros modèles demandent 8 Go de mémoire, et les demandes d’images sont filtrées sur l’appareil, certaines catégories étant refusées sans réglage possible ; la classification d’âge de la fiche est 18+.',
          'À surveiller : selon la [politique de confidentialité](https://usenodal.app/privacy/), Hugging Face voit votre adresse IP et vos termes de recherche quand vous téléchargez ou cherchez des modèles, et le service d’achat RevenueCat reçoit un identifiant anonyme, des détails d’achat et des détails sur l’appareil.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Haplo AI](/fr/power-local-llm/haplo-ai-review) ou [Enclave AI](/fr/power-local-llm/enclave-ai-review).',
          'Ce que cette page apporte : le prix, l’usage du réseau, les licences des modèles et les conditions de la voix personnelle au même endroit, avec les affirmations de l’éditeur attribuées.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nodal.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'Qu’est-ce que Nodal ?',
        content: [
          '**Nodal est une application iPhone qui, selon son éditeur, exécute des modèles à poids ouverts sur le téléphone pour le chat, les questions sur des photos, la création d’images, de courts extraits musicaux, des voix de lecture et des appels mains libres.** L’application elle-même ne contient aucun modèle : vous en téléchargez un, comme Qwen ou Gemma, depuis Hugging Face, ou vous utilisez Apple Intelligence sur les iPhone compatibles. Selon la fiche, chaque modèle affiche sa taille et sa mémoire requise avant le téléchargement.',
          'La [politique de confidentialité](https://usenodal.app/privacy/) et les [conditions d’utilisation](https://usenodal.app/terms/) désignent comme exploitant un développeur individuel basé en Roumanie. Le site [usenodal.app](https://usenodal.app) affirme qu’il n’y a ni serveur Nodal ni compte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Nodal s’installe depuis l’App Store sur iPhone, et le déblocage s’achète dans l’application.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Comment l’obtenir': '[Nodal: Private Offline AI Chat sur l’App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[usenodal.app](https://usenodal.app)',
          },
          {
            Option: 'Tarifs',
            'Comment l’obtenir': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Comment l’obtenir': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'Version examinée : 1.1.4, indiquée comme mise à jour le 16 décembre 2026 par le service de consultation d’Apple, soit la dernière mise à jour de l’éditeur au moment de la vérification ; première sortie le 12 septembre 2026. Offres : Nodal Monthly 6,99 dollars et Nodal Lifetime 16,99 dollars, les prix américains de la fiche et de la page de tarifs ; le store affiche les prix dans votre devise. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La fiche demande iOS 18.0 ou plus récent ; selon la page d’assistance, les petits modèles tournent sur tout iPhone de ce type et les plus gros demandent 8 Go de mémoire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 18.0 ou plus récent',
          },
          {
            'Élément': 'Taille de l’app',
            'Ce que disent les sources': 'Environ 162 Mo, modèles en plus',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Téléchargés depuis Hugging Face ; Qwen2.5 1.5B pèse environ 1,1 Go',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Les plus gros modèles demandent 8 Go, vérifié par l’app',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Seulement pour les téléchargements, la recherche de modèles et la vérification d’achat',
          },
          {
            'Élément': 'Classification d’âge',
            'Ce que disent les sources': '18+ selon la fiche',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': '24 langues d’interface listées, dont le japonais et le coréen',
          },
        ],
        note: 'Prix en dollars US ; les prix en France peuvent varier. Apple facture ; PromptQuorum n’a pas recherché de prix locaux.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient de la fiche ou des pages de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat et photos.** Modèles ouverts de plusieurs tailles ou Apple Intelligence, un mode réflexion facultatif et des questions sur des images jointes avec un modèle de vision.',
          '**Images et musique.** Texte vers image et croquis vers image sur le téléphone, et mélodies courtes de 5 ou 10 secondes, selon la page de tarifs.',
          '**Voix.** Voix de lecture, appels mains libres avec reconnaissance vocale sur l’appareil et une voix créée à partir de votre propre enregistrement.',
          '**Modèles.** Téléchargements dans l’app avec pause et reprise, recherche Hugging Face, import de fichiers de modèles et écran de benchmark.',
          '**Conversations.** Enregistrées et consultables, supprimables, avec export en PDF, Markdown ou texte.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, Nodal n’a ni serveur, ni compte, ni analyse, ni publicité, et les conversations, photos, images, musiques et enregistrements sont traités et stockés sur l’iPhone.** La politique nomme trois usages d’Internet : Hugging Face pour les téléchargements et la recherche de modèles, Apple et RevenueCat pour les achats, et le courriel d’assistance.',
          'Pour la voix personnelle, la politique dit qu’un échantillon vocal est créé sur le téléphone à partir d’un texte que vous lisez ou d’un extrait importé, reste dans l’app, est exclu des sauvegardes et peut être supprimé. Les conditions n’autorisent que votre propre voix ou celle d’une personne ayant donné une permission claire et préalable, et interdisent de cloner quelqu’un d’autre pour l’imiter ou tromper. La fiche du store affiche l’étiquette de confidentialité « Data Not Collected », alors que la politique dit que l’historique d’achats vu par RevenueCat figure sur l’étiquette ; les deux déclarations ne concordent donc pas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code de l’application, et n’a trouvé aucun code source public.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone** qui veulent chat, images et voix sur l’appareil et acceptent de payer le déblocage.',
          '**Les personnes qui voyagent ou travaillent hors ligne** et peuvent télécharger un modèle d’abord.',
          '**Les utilisateurs qui veulent choisir et importer leurs propres modèles ouverts** sur un téléphone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Les sources ne publient aucun benchmark des modèles et PromptQuorum n’a exécuté aucun prompt.',
          '**Affirmations de confidentialité.** Les déclarations sur le traitement sur l’appareil n’ont pas été vérifiées par le trafic réseau, et le libellé de l’étiquette diffère selon les sources.',
          '**Qualité de la voix.** La fidélité de la fonction de voix personnelle n’a pas été écoutée.',
          '**Assistance et recul.** L’application a trois mois, vient d’un seul développeur et compte huit notes américaines.',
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
            'Prix / licence': 'Gratuit / code fermé',
            'Différence principale': 'Exécute des modèles ouverts avec MLX sur les appareils Apple',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client open source de modèles locaux pour iPhone et Android',
          },
          {
            Application: '[Haplo AI](/fr/power-local-llm/haplo-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Chat et génération d’images sur l’appareil',
          },
          {
            Application: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Téléchargement gratuit avec abonnement optionnel / code fermé',
            'Différence principale': 'Modèles locaux par défaut, modèles cloud optionnels avec Pro',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes actuels sur chaque fiche. Aucune de ces applications n’a été testée face à Nodal.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien coûte Nodal ?',
            a: 'L’éditeur indique Nodal Monthly à 6,99 dollars par mois et Nodal Lifetime à 16,99 dollars une fois, sans offre gratuite. Selon les conditions, l’abonnement mensuel peut commencer par un essai de 3 jours. Apple facture dans votre devise.',
          },
          {
            q: 'Nodal fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, oui, une fois un modèle téléchargé ; téléchargements, recherche de modèles et vérification d’achat exigent une connexion. PromptQuorum ne l’a pas testé en mode avion.',
          },
          {
            q: 'Peut-il copier ma voix ?',
            a: 'L’éditeur décrit une fonction de voix personnelle créée à partir d’un court enregistrement. Ses conditions n’autorisent que votre propre voix ou celle d’une personne ayant donné une permission claire et préalable, et PromptQuorum ne l’a pas testée.',
          },
          {
            q: 'Qui édite Nodal ?',
            a: 'La politique de confidentialité et les conditions désignent un développeur individuel basé en Roumanie ; l’annuaire affiche donc un drapeau roumain.',
          },
          {
            q: 'Quelles langues l’application indique-t-elle ?',
            a: 'La fiche cite 24 langues, dont l’allemand, le français, l’espagnol, le portugais, le japonais, le coréen, le chinois et l’arabe, et les boutiques du Japon et de la Corée proposent l’application. Les sources ne disent pas dans quelle mesure chaque modèle répond bien dans ces langues.',
          },
          {
            q: 'Quelle est la dernière version de Nodal ?',
            a: 'La version 1.1.4, indiquée comme mise à jour le 16 décembre 2026 par le service de consultation d’Apple. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nodal est une application iPhone qui, selon son éditeur, met chat, questions sur des photos, images, musique et voix sur l’appareil, sans compte ni serveur. En face : un déblocage payant malgré le téléchargement gratuit, des modèles à télécharger dont les plus gros demandent 8 Go de mémoire, une classification 18+, et des affirmations non vérifiées sur l’étiquette de confidentialité et les performances. Lisez d’abord la page de tarifs, puis décidez d’acheter Lifetime ou d’essayer l’abonnement mensuel.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nodal sur l’App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — fiche, étiquette de confidentialité, langues et notes, vérifiées le 26 décembre 2026.',
          '[Données de consultation d’Apple sur Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — version 1.1.4, date de mise à jour, notes de version et prix.',
          '[Site de Nodal](https://usenodal.app) — présentation du produit et page d’assistance.',
          '[Page de tarifs de Nodal](https://usenodal.app/pricing/) — offres et ce qu’elles débloquent.',
          '[Politique de confidentialité de Nodal](https://usenodal.app/privacy/) — usage du réseau, données de la voix personnelle et exploitant.',
          '[Conditions d’utilisation de Nodal](https://usenodal.app/terms/) — licences des modèles, règles sur la voix et droit applicable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une application gratuite qui exécute des modèles ouverts sur les appareils Apple.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client open source de modèles locaux pour iPhone et Android.',
          '[Avis Haplo AI](/fr/power-local-llm/haplo-ai-review) — une application de chat et d’images hors ligne pour iPhone et Mac.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — un assistant pour appareils Apple avec modèles locaux et niveau cloud optionnel.',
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
    title: 'Nodalレビュー：ダウンロードは無料でも、使うには購入が必要',
    seoTitle: 'Nodalレビュー：無料で入手、使うには購入が必要',
    intro: 'Nodalは、開発元によるとオープンウェイトのAIモデルをiPhone上で動かし、チャット、写真への質問、画像、音楽、読み上げ音声に使えるアプリです。本レビューは2026年12月26日に確認したApp Storeの掲載情報、Appleの照会データ、開発元のサイト・料金・プライバシー・利用規約のページに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'チャット・画像・音楽・音声に使えるiPhone向けローカルAIアプリNodalは、ダウンロードは無料ですが、使うには月額6.99ドルか買い切り16.99ドルが必要です。',
    twitterDescription: 'チャット・画像・音楽・音声に使えるiPhone向けローカルAIアプリNodalは、ダウンロードは無料ですが、使うには月額6.99ドルか買い切り16.99ドルが必要です。',
    audience: 'Nodalの料金、動作に必要な条件、インターネットに接続する場面、自分の声の機能の説明、確認できなかった主張を知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nodal レビュー',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ai iphone',
      'nodal オフライン ai アプリ',
      'usenodal',
      'nodal レビュー',
      'nodal ローカルai iphone 料金',
      'nodal 声 クローン iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal（バージョン1.1.4、2026年12月16日更新と表示）はApp Storeから無料でダウンロードできるiPhone向けローカルAIアプリですが、料金ページによると無料の範囲はなく、使うには月額6.99ドルのプランか、16.99ドルの買い切りLifetimeが必要です。** その後は、開発元によるとチャット、写真への質問、画像、音楽、音声がアカウントなしでiPhone上で動きます。',
    quickAnswerTop: {
      ja: {
        question: 'Nodalは本当に無料ですか？',
        answer: 'App Storeからのダウンロードは無料ですが、開発元の料金ページと利用規約によると、月額6.99ドルのNodal Monthly（3日間の無料体験から始まる場合があります）か、16.99ドルの買い切りNodal Lifetimeのどちらかが必要です。どちらも全機能・全モデルを使えるようにし、無料の範囲はないと書かれています。',
        bullets: [
          'iOS 18.0以降が必要で、モデルは別にダウンロードし、最大のものは8GBのメモリを要します。',
          'プライバシーポリシーによると、チャット、写真、録音はiPhoneの外に出ません。',
          'インターネットを使うのは、モデルのダウンロードと検索、購入の確認、サポートへのメールの3つです。',
          'ストアの年齢区分は18+で、掲載情報の米国評価は8件です。',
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
        label: 'Nodalをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Nodalとは',
        anchor: 'what-is-nodal',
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
            text: 'Nodalは、開発元によるとオープンウェイトのモデルを端末上で動かしてチャット、写真、画像、音楽、音声に使えるiPhoneアプリで、有料のアンロックが必要です。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールし、モデルを一度ダウンロードすれば、開発元によるとネットワークなしで動きます。アンロックは月額プランか、買い切りのLifetimeです。',
          },
        ],
        items: [
          '保守状況：バージョン1.1.4は2026年12月16日更新と表示され、初回公開は2026年9月12日です。更新停止の警告は該当しません。',
          '料金：月額6.99ドルまたは買い切り16.99ドル。無料の範囲はなく、開発元が2026年12月8日に確認した料金ページによります。',
          '対応機種：iOS 18.0以降。サポートページによると、最大のモデルは8GBのメモリを要します。',
          '開発元：プライバシーポリシーと利用規約によると、ルーマニアを拠点とする個人開発者です。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、照会データ、サイト、料金・プライバシー・利用規約のページ。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはNodalをインストール・実行・計測していません。以下の速度・品質・プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nodalをインストールする前に',
        content: '**Nodalは使う前にお金がかかり、モデルをダウンロードするまでモデルは入っておらず、一部の機能はインターネットを使います。オフラインで頼る前にこの3点を確認してください。**',
        items: [
          'ストアの掲載情報が前面に出していない点：[App Storeの掲載情報](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)は無料ダウンロードですが、[料金ページ](https://usenodal.app/pricing/)には2つの有料アンロックのどちらかが必要で、無料の範囲はないと書かれています。',
          '既知の制限：[サポートページ](https://usenodal.app/support/)によると、最大のモデルは8GBのメモリを要し、画像のプロンプトは端末上で審査され、一部の分類は拒否されて変更できません。掲載情報の年齢区分は18+です。',
          '注意点：[プライバシーポリシー](https://usenodal.app/privacy/)によると、モデルのダウンロードや検索の際にHugging FaceがIPアドレスと検索語を受け取り、購入管理サービスのRevenueCatは匿名ID、購入情報、端末情報を受け取ります。',
          '代替候補：[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Haplo AI](/ja/power-local-llm/haplo-ai-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)。',
          'このページで分かること：料金、ネットワークの使用、モデルのライセンス、自分の声に関する規約を1か所にまとめ、開発元の説明は開発元のものとして示しています。',
        ],
        note: '2026年12月26日に確認しました。PromptQuorumはNodalをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'Nodalとは',
        content: [
          '**Nodalは、開発元によるとオープンウェイトのモデルをiPhone上で動かし、チャット、写真への質問、画像の作成、短い音楽、読み上げ音声、ハンズフリー通話に使えるアプリです。** アプリ自体にモデルは含まれず、QwenやGemmaなどをHugging Faceからダウンロードするか、対応するiPhoneではApple Intelligenceを使います。掲載情報によると、各モデルはダウンロード前にサイズと必要メモリが表示されます。',
          '[プライバシーポリシー](https://usenodal.app/privacy/)と[利用規約](https://usenodal.app/terms/)は、運営者をルーマニアを拠点とする個人開発者としています。サイト[usenodal.app](https://usenodal.app)には、Nodalのサーバーもアカウントもないと書かれています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**NodalはiPhoneのApp Storeからインストールし、アンロックはアプリ内で購入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '入手方法': '[App StoreのNodal: Private Offline AI Chat](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[usenodal.app](https://usenodal.app)',
          },
          {
            '項目': '料金',
            '入手方法': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: '確認したバージョン：1.1.4。Appleの照会サービスで2026年12月16日更新と表示されており、確認時点での最新のアップストリーム更新です。初回公開は2026年9月12日です。プラン：Nodal Monthly 6.99ドル、Nodal Lifetime 16.99ドル（掲載情報と料金ページの米国価格）。ストアでは現地通貨で表示されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**掲載情報はiOS 18.0以降を求めており、サポートページによると、小型のモデルはそのiPhoneならどれでも動き、最大のモデルは8GBのメモリを要します。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS 18.0以降',
          },
          {
            '項目': 'アプリのサイズ',
            '情報源の記載': '約162MB、モデルは別',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'Hugging Faceからダウンロード。Qwen2.5 1.5Bは約1.1GB',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '最大のモデルは8GB。アプリが確認',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'ダウンロード、モデル検索、購入確認のみ',
          },
          {
            '項目': '年齢区分',
            '情報源の記載': '掲載情報では18+',
          },
          {
            '項目': '言語',
            '情報源の記載': 'インターフェース24言語を掲載（日本語と韓国語を含む）',
          },
        ],
        note: '価格は米ドル表記です。日本での価格は地域や販売店によって異なります。請求はAppleが行い、PromptQuorumは現地価格を調べていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報または開発元のページに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          '**チャットと写真。** 複数サイズのオープンモデルまたはApple Intelligence、任意の思考モード、画像認識モデルによる添付画像への質問。',
          '**画像と音楽。** 端末上でのテキストから画像、スケッチから画像の生成と、料金ページによる5秒または10秒の短いメロディ。',
          '**音声。** 読み上げ音声、端末上の音声認識を使うハンズフリー通話、自分の録音から作る自分の声。',
          '**モデル。** アプリ内での一時停止・再開つきダウンロード、Hugging Face検索、モデルファイルの読み込み、ベンチマーク画面。',
          '**チャット。** 保存・検索・削除ができ、PDF、Markdown、テキストで書き出せます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、Nodalにはサーバー、アカウント、分析、広告がなく、チャット、写真、画像、音楽、録音はiPhone上で処理・保存されます。** ポリシーが挙げるインターネットの用途は3つで、モデルのダウンロードと検索のHugging Face、購入のためのAppleとRevenueCat、サポートへのメールです。',
          '自分の声の機能について、ポリシーは、読み上げた文章または取り込んだ音声クリップから声のサンプルをiPhone上で作成し、アプリ内に保存してバックアップから除外し、削除できると説明しています。規約が認めるのは自分の声か、明確な事前の許可を得た人の声のみで、他人になりすましたりだましたりするためのクローンを禁じています。ストアのページにはプライバシーラベル「Data Not Collected」が表示されていますが、ポリシーはRevenueCatが見る購入履歴がラベルに記載されていると述べており、2つの記述は一致しません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元自身の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信やアプリのコードを調べておらず、公開されたソースコードも見つけられませんでした。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneを持っていて、**チャット、画像、音声を端末上で使いたく、アンロックの費用を払える人。',
          '**旅行やオフライン環境で作業する人**で、事前にモデルをダウンロードできる人。',
          '**自分で選んだオープンモデルを取り込んで使いたい人**（スマートフォン上で）。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 情報源はモデルのベンチマークを公開しておらず、PromptQuorumもプロンプトを実行していません。',
          '**プライバシーの主張。** 端末上での処理に関する説明はネットワーク通信と照合しておらず、ラベルの記述は情報源によって異なります。',
          '**音声の品質。** 自分の声の機能がどれだけ本人に近いかは聞いていません。',
          '**サポートと実績。** 公開から3か月で、開発者は1人、米国の評価は8件です。',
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
            '主な違い': 'MLXでAppleデバイス上のオープンモデルを動かす',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応OS': 'iPhone、Android',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'iPhoneとAndroid向けのオープンソースのローカルモデルクライアント',
          },
          {
            'アプリ': '[Haplo AI](/ja/power-local-llm/haplo-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '有料／クローズドソース',
            '主な違い': '端末上でのチャットと画像生成',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '無料ダウンロード＋任意のサブスクリプション／クローズドソース',
            '主な違い': '標準はローカルモデルで、Proではクラウドモデルも選べる',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の料金・ライセンス・対応OSは各掲載ページで確認してください。いずれもNodalとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Nodalの料金は？',
            a: '開発元は、月額6.99ドルのNodal Monthlyと、16.99ドルの買い切りNodal Lifetimeを挙げており、無料の範囲はありません。規約によると、月額プランは3日間の無料体験から始まる場合があります。請求はAppleが現地通貨で行います。',
          },
          {
            q: 'Nodalはオフラインで使えますか？',
            a: '開発元によると、モデルをダウンロードした後は使えます。ダウンロード、モデル検索、購入確認には接続が必要です。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: '自分の声をコピーできますか？',
            a: '開発元は、短い録音から作る自分の声の機能を説明しています。規約が認めるのは自分の声か、明確な事前の許可を得た人の声のみで、PromptQuorumはこの機能を試していません。',
          },
          {
            q: 'Nodalを作っているのは誰ですか？',
            a: 'プライバシーポリシーと利用規約はルーマニアを拠点とする個人開発者としているため、ディレクトリにはルーマニアの国旗を表示しています。',
          },
          {
            q: '日本語や韓国語に対応していますか？',
            a: '掲載情報には日本語と韓国語を含む24言語が挙がっており、日本と韓国のストアでもアプリが掲載されています。ただし、各モデルがこれらの言語でどの程度うまく答えるかは、情報源に記載がありません。',
          },
          {
            q: 'Nodalの最新バージョンは？',
            a: 'Appleの照会サービスで2026年12月16日更新と表示されているバージョン1.1.4です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Nodalは、開発元によるとチャット、写真への質問、画像、音楽、音声をアカウントもサーバーもなしで端末上に持ち込むiPhoneアプリです。一方で、無料ダウンロードでも使うには有料のアンロックが必要で、モデルのダウンロードが必要で最大のものは8GBのメモリを要し、年齢区分は18+、プライバシーラベルと性能に関する主張は検証していません。まず料金ページを読み、Lifetimeを買うか月額プランを試すかを決めてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのNodal](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — 掲載情報、プライバシーラベル、言語、評価。2026年12月26日に確認。',
          '[AppleのNodal照会データ](https://itunes.apple.com/lookup?id=6807143481&country=us) — バージョン1.1.4、更新日、リリースノート、価格。',
          '[Nodalの公式サイト](https://usenodal.app) — 製品概要とサポートページ。',
          '[Nodalの料金ページ](https://usenodal.app/pricing/) — プランと解放される機能。',
          '[Nodalのプライバシーポリシー](https://usenodal.app/privacy/) — ネットワークの使用、自分の声のデータ、運営者。',
          '[Nodalの利用規約](https://usenodal.app/terms/) — モデルのライセンス、音声のルール、準拠法。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — Appleデバイス上でオープンモデルを動かす無料アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けのオープンソースのローカルモデルクライアント。',
          '[Haplo AIレビュー](/ja/power-local-llm/haplo-ai-review) — iPhoneとMac向けのオフラインのチャット・画像アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — ローカルモデルと任意のクラウド層を備えたApple端末向けアシスタント。',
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
    title: 'Análise do Nodal: download grátis, mas cada recurso exige pagamento',
    seoTitle: 'Análise do Nodal: baixe grátis, mas pague para usar',
    intro: 'O Nodal é um app para iPhone que, segundo o desenvolvedor, executa modelos de IA de pesos abertos no telefone para chat, perguntas sobre fotos, imagens, música e vozes de leitura. Esta análise reflete a página da App Store, os dados de consulta da Apple e as páginas do site, de preços, de privacidade e de termos do desenvolvedor, lidas em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Nodal, app de IA local para iPhone com chat, imagens, música e vozes, é grátis para baixar, mas exige pagar 6,99 dólares por mês ou 16,99 uma única vez.',
    twitterDescription: 'O Nodal, app de IA local para iPhone com chat, imagens, música e vozes, é grátis para baixar, mas exige pagar 6,99 dólares por mês ou 16,99 uma única vez.',
    audience: 'Quem quer saber quanto o Nodal custa, o que ele precisa para rodar, o que usa a internet, como o recurso de voz própria é descrito e quais afirmações não puderam ser conferidas.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Nodal',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ia iphone',
      'nodal app ia offline',
      'usenodal',
      'análise nodal',
      'nodal ia local iphone preço',
      'nodal clonar voz iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**O Nodal (versão 1.1.4, indicada como atualizada em 16 de dezembro de 2026) é um app de IA local para iPhone que se baixa de graça na App Store mas, segundo a página de preços, não tem nível gratuito: para usar é preciso um plano mensal de 6,99 dólares ou uma compra única Lifetime de 16,99 dólares.** Depois, chat, perguntas sobre fotos, imagens, música e vozes rodam, segundo o desenvolvedor, no telefone sem conta.',
    quickAnswerTop: {
      pt: {
        question: 'O Nodal é mesmo grátis?',
        answer: 'O download na App Store é gratuito, mas segundo a página de preços e os termos do desenvolvedor é preciso ter o Nodal Monthly a 6,99 dólares por mês, que pode começar com um teste de 3 dias, ou o Nodal Lifetime a 16,99 dólares uma vez. Ambos liberam todos os recursos e modelos; a página diz que não há nível gratuito.',
        bullets: [
          'Exige iOS 18.0 ou posterior; os modelos são baixados à parte e os maiores precisam de 8 GB de memória.',
          'Segundo a política de privacidade, chats, fotos e gravações ficam no iPhone.',
          'Três coisas usam a internet: download e busca de modelos, verificação de compra e e-mail de suporte.',
          'A loja classifica o app como 18+ e a página mostra oito avaliações dos EUA.',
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
        label: 'Antes de instalar o Nodal',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Nodal?',
        anchor: 'what-is-nodal',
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
            text: 'O Nodal é um app para iPhone que, segundo o desenvolvedor, executa modelos de pesos abertos no aparelho para chat, fotos, imagens, música e fala, e exige um desbloqueio pago.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela App Store, baixa um modelo uma vez e, segundo o desenvolvedor, depois ele funciona sem rede. O desbloqueio é uma assinatura mensal ou um pagamento único Lifetime.',
          },
        ],
        items: [
          'Manutenção: a versão 1.1.4 consta como atualizada em 16 de dezembro de 2026, após o primeiro lançamento em 12 de setembro de 2026; não se aplica aviso de projeto abandonado.',
          'Preço: 6,99 dólares por mês ou 16,99 dólares uma vez, sem nível gratuito, segundo a página de preços que o desenvolvedor conferiu em 8 de dezembro de 2026.',
          'Aparelhos: iOS 18.0 ou posterior; os maiores modelos precisam de 8 GB de memória, segundo a página de suporte.',
          'Desenvolvedor: um desenvolvedor individual sediado na Romênia, segundo a política de privacidade e os termos.',
          'Base: página da App Store, dados de consulta, site, páginas de preços, privacidade e termos lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Nodal. As afirmações sobre velocidade, qualidade e privacidade abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Nodal',
        content: '**O Nodal custa dinheiro antes de poder ser usado, não traz nenhum modelo até você baixar um, e algumas funções usam a internet; confira os três pontos antes de contar com ele offline.**',
        items: [
          'O que a página da loja não destaca: a [página da App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) mostra um download gratuito, mas a [página de preços](https://usenodal.app/pricing/) diz que é preciso um de dois desbloqueios pagos e que não há nível gratuito.',
          'Limite conhecido: segundo a [página de suporte](https://usenodal.app/support/), os maiores modelos precisam de 8 GB de memória, e pedidos de imagem são filtrados no aparelho, com algumas categorias recusadas e sem ajuste possível; a classificação etária da página é 18+.',
          'Cuidado: segundo a [política de privacidade](https://usenodal.app/privacy/), o Hugging Face vê seu endereço IP e seus termos de busca quando você baixa ou procura modelos, e o serviço de compras RevenueCat recebe um ID anônimo, dados da compra e do aparelho.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Haplo AI](/pt/power-local-llm/haplo-ai-review) ou [Enclave AI](/pt/power-local-llm/enclave-ai-review).',
          'O que esta página acrescenta: preço, uso da rede, licenças dos modelos e as condições da voz própria em um só lugar, com as afirmações do desenvolvedor atribuídas.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nodal.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'O que é o Nodal?',
        content: [
          '**O Nodal é um app para iPhone que, segundo o desenvolvedor, executa modelos de pesos abertos no telefone para chat, perguntas sobre fotos, criação de imagens, trechos curtos de música, vozes de leitura e chamadas sem as mãos.** O app em si não contém nenhum modelo: você baixa um, como Qwen ou Gemma, do Hugging Face, ou usa o Apple Intelligence em iPhones compatíveis. Segundo a página, cada modelo mostra tamanho e necessidade de memória antes do download.',
          'A [política de privacidade](https://usenodal.app/privacy/) e os [termos de uso](https://usenodal.app/terms/) apontam como responsável um desenvolvedor individual sediado na Romênia. O site [usenodal.app](https://usenodal.app) diz que não há servidor do Nodal nem conta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Nodal é instalado pela App Store no iPhone e o desbloqueio é comprado dentro do app.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Como obter': '[Nodal: Private Offline AI Chat na App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[usenodal.app](https://usenodal.app)',
          },
          {
            'Opção': 'Preços',
            'Como obter': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'Versão analisada: 1.1.4, indicada como atualizada em 16 de dezembro de 2026 pelo serviço de consulta da Apple, a última atualização do desenvolvedor no momento da verificação; primeiro lançamento em 12 de setembro de 2026. Planos: Nodal Monthly 6,99 dólares e Nodal Lifetime 16,99 dólares, os preços dos EUA na página da loja e na de preços; a loja mostra os preços na sua moeda. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A página da loja pede iOS 18.0 ou posterior; segundo a página de suporte, os modelos pequenos rodam em qualquer iPhone assim e os maiores precisam de 8 GB de memória.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'iOS 18.0 ou posterior',
          },
          {
            Item: 'Tamanho do app',
            'O que as fontes dizem': 'Cerca de 162 MB, modelos à parte',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Baixados do Hugging Face; o Qwen2.5 1.5B tem cerca de 1,1 GB',
          },
          {
            Item: 'Memória',
            'O que as fontes dizem': 'Os maiores modelos precisam de 8 GB, verificado pelo app',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Só para downloads, busca de modelos e verificação de compra',
          },
          {
            Item: 'Classificação etária',
            'O que as fontes dizem': '18+ na página da loja',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': '24 idiomas de interface listados, incluindo japonês e coreano',
          },
        ],
        note: 'Os preços no Brasil podem variar bastante devido a impostos de importação. A Apple cobra; a PromptQuorum não pesquisou preços locais.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página da loja ou das páginas do desenvolvedor; nenhum foi testado.**',
        ],
        items: [
          '**Chat e fotos.** Modelos abertos de vários tamanhos ou Apple Intelligence, um modo de raciocínio opcional e perguntas sobre imagens anexadas com um modelo de visão.',
          '**Imagens e música.** Texto para imagem e esboço para imagem no telefone, e melodias curtas de 5 ou 10 segundos, segundo a página de preços.',
          '**Vozes.** Vozes de leitura, chamadas sem as mãos com fala para texto no aparelho e uma voz criada a partir da sua própria gravação.',
          '**Modelos.** Downloads no app com pausa e retomada, busca no Hugging Face, importação de arquivos de modelo e uma tela de benchmark.',
          '**Chats.** Salvos e pesquisáveis, apagáveis, com exportação em PDF, Markdown ou texto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Nodal não tem servidor, conta, análise nem anúncios, e chats, fotos, imagens, música e gravações são processados e guardados no iPhone.** A política cita três usos da internet: Hugging Face para downloads e busca de modelos, Apple e RevenueCat para compras, e e-mail de suporte.',
          'Sobre o recurso de voz própria, a política diz que uma amostra de voz é criada no telefone a partir de um trecho que você lê ou de um clipe importado, fica no app, é excluída dos backups e pode ser apagada. Os termos permitem apenas a sua própria voz ou a de uma pessoa que tenha dado permissão clara e prévia, e proíbem clonar outra pessoa para se passar por ela ou enganar. A página da loja mostra o rótulo de privacidade “Data Not Collected”, enquanto a política diz que o histórico de compras visto pelo RevenueCat consta do rótulo; portanto, as duas afirmações não coincidem.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código do app e não encontrou código-fonte público.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone** que querem chat, imagens e vozes no aparelho e aceitam pagar o desbloqueio.',
          '**Pessoas que viajam ou trabalham offline** e podem baixar um modelo antes.',
          '**Usuários que querem escolher e importar seus próprios modelos abertos** no telefone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** As fontes não publicam benchmark dos modelos e a PromptQuorum não executou prompts.',
          '**Afirmações de privacidade.** As declarações sobre processamento no aparelho não foram conferidas com o tráfego de rede, e o texto do rótulo difere entre as fontes.',
          '**Qualidade da voz.** Não se ouviu o quanto o recurso de voz própria se parece com quem fala.',
          '**Suporte e histórico.** O app tem três meses, vem de um único desenvolvedor e tem oito avaliações dos EUA.',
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
            'Principal diferença': 'Executa modelos abertos com MLX em aparelhos Apple',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Cliente de código aberto para modelos locais no iPhone e no Android',
          },
          {
            App: '[Haplo AI](/pt/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'Chat e geração de imagens no aparelho',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Download gratuito com assinatura opcional / código fechado',
            'Principal diferença': 'Modelos locais por padrão, modelos na nuvem opcionais no Pro',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Nodal.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto custa o Nodal?',
            a: 'O desenvolvedor lista o Nodal Monthly a 6,99 dólares por mês e o Nodal Lifetime a 16,99 dólares uma vez, sem nível gratuito. Segundo os termos, o plano mensal pode começar com um teste de 3 dias. A Apple cobra na sua moeda.',
          },
          {
            q: 'O Nodal funciona offline?',
            a: 'Segundo o desenvolvedor, sim, depois que um modelo é baixado; downloads, busca de modelos e verificação de compra precisam de conexão. A PromptQuorum não o testou em modo avião.',
          },
          {
            q: 'Ele pode copiar minha voz?',
            a: 'O desenvolvedor descreve um recurso de voz própria feito a partir de uma gravação curta. Os termos permitem apenas a sua própria voz ou a de uma pessoa com permissão clara e prévia, e a PromptQuorum não o testou.',
          },
          {
            q: 'Quem faz o Nodal?',
            a: 'A política de privacidade e os termos apontam um desenvolvedor individual sediado na Romênia, por isso o diretório mostra uma bandeira da Romênia.',
          },
          {
            q: 'Quais idiomas o app lista?',
            a: 'A página lista 24 idiomas, entre eles alemão, francês, espanhol, português, japonês, coreano, chinês e árabe, e as lojas do Japão e da Coreia oferecem o app. As fontes não dizem quão bem cada modelo responde nesses idiomas.',
          },
          {
            q: 'Qual é a última versão do Nodal?',
            a: 'A versão 1.1.4, indicada como atualizada em 16 de dezembro de 2026 pelo serviço de consulta da Apple. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Nodal é um app para iPhone que, segundo o desenvolvedor, leva chat, perguntas sobre fotos, imagens, música e vozes para o aparelho, sem conta nem servidor. Do outro lado: um desbloqueio pago apesar do download gratuito, modelos que precisam ser baixados e cujos maiores exigem 8 GB de memória, classificação 18+ e afirmações não conferidas sobre o rótulo de privacidade e o desempenho. Leia primeiro a página de preços e depois decida entre comprar o Lifetime ou experimentar o plano mensal.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Nodal na App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — página da loja, rótulo de privacidade, idiomas e avaliações, consultados em 26 de dezembro de 2026.',
          '[Dados de consulta da Apple sobre o Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — versão 1.1.4, data da atualização, notas da versão e preço.',
          '[Site do Nodal](https://usenodal.app) — visão geral do produto e página de suporte.',
          '[Página de preços do Nodal](https://usenodal.app/pricing/) — planos e o que eles liberam.',
          '[Política de privacidade do Nodal](https://usenodal.app/privacy/) — uso da rede, dados da voz própria e responsável.',
          '[Termos de uso do Nodal](https://usenodal.app/terms/) — licenças dos modelos, regras de voz e lei aplicável.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app gratuito que executa modelos abertos em aparelhos Apple.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de código aberto para modelos locais no iPhone e no Android.',
          '[Análise do Haplo AI](/pt/power-local-llm/haplo-ai-review) — um app de chat e imagens offline para iPhone e Mac.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um assistente para aparelhos Apple com modelos locais e um nível em nuvem opcional.',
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
    title: 'مراجعة Nodal: تنزيل مجاني لكن كل ميزة تتطلب دفعًا',
    seoTitle: 'مراجعة Nodal: تنزيل مجاني لكن الاستخدام بالدفع فقط',
    intro: 'Nodal تطبيق لهاتف iPhone يشغّل، بحسب مطوّره، نماذج ذكاء اصطناعي مفتوحة الأوزان على الهاتف للمحادثة والأسئلة عن الصور والصور والموسيقى وأصوات القراءة. تعكس هذه المراجعة صفحة App Store وبيانات الاستعلام من Apple وصفحات الموقع والأسعار والخصوصية والشروط لدى المطوّر، وقد قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Nodal تطبيق ذكاء اصطناعي محلي لهاتف iPhone للمحادثة والصور والموسيقى والأصوات، تنزيله مجاني لكن استخدامه يتطلب 6.99 دولارًا شهريًا أو 16.99 مرة واحدة.',
    twitterDescription: 'Nodal تطبيق ذكاء اصطناعي محلي لهاتف iPhone للمحادثة والصور والموسيقى والأصوات، تنزيله مجاني لكن استخدامه يتطلب 6.99 دولارًا شهريًا أو 16.99 مرة واحدة.',
    audience: 'من يريد معرفة تكلفة Nodal وما يحتاجه ليعمل وما الذي يتصل بالإنترنت وكيف توصف ميزة الصوت الخاص وأي ادعاءات تعذّر التحقق منها.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Nodal',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ai iphone',
      'nodal تطبيق ذكاء اصطناعي دون اتصال',
      'usenodal',
      'مراجعة nodal',
      'nodal ذكاء اصطناعي محلي iphone سعر',
      'nodal استنساخ الصوت iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal (الإصدار 1.1.4، المعروض كمحدَّث في 16 ديسمبر 2026) تطبيق ذكاء اصطناعي محلي لهاتف iPhone يُنزَّل مجانًا من App Store، لكن صفحة الأسعار تقول إنه لا يوجد مستوى مجاني: الاستخدام يتطلب اشتراكًا شهريًا بسعر 6.99 دولارًا أو شراء Lifetime لمرة واحدة بسعر 16.99 دولارًا.** وبعد ذلك تعمل المحادثة والأسئلة عن الصور والصور والموسيقى والأصوات، بحسب المطوّر، على الهاتف دون حساب.',
    quickAnswerTop: {
      ar: {
        question: 'هل Nodal مجاني فعلًا؟',
        answer: 'التنزيل من App Store مجاني، لكن بحسب صفحة الأسعار والشروط لدى المطوّر تحتاج إلى Nodal Monthly بسعر 6.99 دولارًا شهريًا، وقد يبدأ بتجربة مجانية لثلاثة أيام، أو Nodal Lifetime بسعر 16.99 دولارًا مرة واحدة. كلاهما يفتح كل الميزات والنماذج؛ وتقول الصفحة إنه لا يوجد مستوى مجاني.',
        bullets: [
          'يتطلب iOS 18.0 أو أحدث؛ تُنزَّل النماذج منفصلة وأكبرها يحتاج إلى 8 غيغابايت من الذاكرة.',
          'بحسب سياسة الخصوصية، تبقى المحادثات والصور والتسجيلات على iPhone.',
          'ثلاثة أمور تستخدم الإنترنت: تنزيل النماذج والبحث عنها، والتحقق من الشراء، وبريد الدعم.',
          'يصنّفه المتجر 18+ وتعرض الصفحة ثمانية تقييمات أمريكية.',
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
        label: 'قبل تثبيت Nodal',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Nodal؟',
        anchor: 'what-is-nodal',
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
            text: 'Nodal تطبيق لهاتف iPhone يشغّل، بحسب مطوّره، نماذج مفتوحة الأوزان على الجهاز للمحادثة والصور والموسيقى والكلام، ويتطلب فتحًا مدفوعًا.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store وتنزّل نموذجًا مرة واحدة، وبعدها يعمل بحسب المطوّر دون شبكة. الفتح اشتراك شهري أو دفعة واحدة لـ Lifetime.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.1.4 معروض كمحدَّث في 16 ديسمبر 2026 بعد أول إصدار في 12 سبتمبر 2026؛ ولا ينطبق تحذير المشروع المتوقف.',
          'السعر: 6.99 دولارًا شهريًا أو 16.99 دولارًا مرة واحدة، دون مستوى مجاني، بحسب صفحة الأسعار التي راجعها المطوّر في 8 ديسمبر 2026.',
          'الأجهزة: iOS 18.0 أو أحدث؛ وأكبر النماذج تحتاج إلى 8 غيغابايت من الذاكرة بحسب صفحة الدعم.',
          'المطوّر: مطوّر فرد مقرّه رومانيا، بحسب سياسة الخصوصية والشروط.',
          'الأساس: صفحة App Store وبيانات الاستعلام والموقع وصفحات الأسعار والخصوصية والشروط، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Nodal ولم تشغّله ولم تقِس أداءه. ما يلي عن السرعة والجودة والخصوصية هو أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Nodal',
        content: '**يكلّف Nodal مالًا قبل أن تستخدمه، ولا يحتوي على أي نموذج حتى تنزّل واحدًا، وبعض وظائفه تستخدم الإنترنت؛ فتحقق من الأمور الثلاثة قبل أن تعتمد عليه دون اتصال.**',
        items: [
          'ما لا تبرزه صفحة المتجر: [صفحة App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) تعرض تنزيلًا مجانيًا، لكن [صفحة الأسعار](https://usenodal.app/pricing/) تقول إن أحد فتحين مدفوعين مطلوب وإنه لا يوجد مستوى مجاني.',
          'حد معروف: بحسب [صفحة الدعم](https://usenodal.app/support/) تحتاج أكبر النماذج إلى 8 غيغابايت من الذاكرة، وتُفحص طلبات الصور على الجهاز فتُرفض بعض الفئات دون إمكانية تعديل؛ والتصنيف العمري في الصفحة هو 18+.',
          'احذر: بحسب [سياسة الخصوصية](https://usenodal.app/privacy/) يرى Hugging Face عنوان IP الخاص بك وعبارات بحثك عند تنزيل النماذج أو البحث عنها، وتتلقى خدمة الشراء RevenueCat معرّفًا مجهولًا وتفاصيل الشراء وتفاصيل الجهاز.',
          'البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Haplo AI](/ar/power-local-llm/haplo-ai-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review).',
          'ما تضيفه هذه الصفحة: السعر واستخدام الشبكة وتراخيص النماذج وشروط الصوت الخاص في مكان واحد، مع نسب أقوال المطوّر إليه.',
        ],
        note: 'قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Nodal ولم تختبره.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'ما هو Nodal؟',
        content: [
          '**Nodal تطبيق لهاتف iPhone يشغّل، بحسب مطوّره، نماذج مفتوحة الأوزان على الهاتف للمحادثة والأسئلة عن الصور وصنع الصور ومقاطع موسيقية قصيرة وأصوات القراءة والمكالمات دون استخدام اليدين.** لا يحتوي التطبيق نفسه على أي نموذج: تنزّل نموذجًا مثل Qwen أو Gemma من Hugging Face، أو تستخدم Apple Intelligence على أجهزة iPhone المدعومة. وبحسب صفحة المتجر يعرض كل نموذج حجمه واحتياجه من الذاكرة قبل التنزيل.',
          'تذكر [سياسة الخصوصية](https://usenodal.app/privacy/) و[الشروط](https://usenodal.app/terms/) أن الجهة المشغّلة مطوّر فرد مقرّه رومانيا. ويقول الموقع [usenodal.app](https://usenodal.app) إنه لا يوجد خادم لـ Nodal ولا حساب.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Nodal من App Store على iPhone ويُشترى الفتح من داخل التطبيق.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'طريقة الحصول عليه': '[Nodal: Private Offline AI Chat على App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[usenodal.app](https://usenodal.app)',
          },
          {
            'الخيار': 'الأسعار',
            'طريقة الحصول عليه': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'طريقة الحصول عليه': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.1.4، المعروض كمحدَّث في 16 ديسمبر 2026 بحسب خدمة الاستعلام من Apple، وهو آخر تحديث من المطوّر وقت التحقق؛ وأول إصدار في 12 سبتمبر 2026. الخطط: Nodal Monthly بسعر 6.99 دولارًا وNodal Lifetime بسعر 16.99 دولارًا، وهما السعران الأمريكيان في صفحة المتجر وصفحة الأسعار؛ ويعرض المتجر الأسعار بعملتك المحلية. لم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تطلب صفحة المتجر iOS 18.0 أو أحدث، وبحسب صفحة الدعم تعمل النماذج الصغيرة على أي iPhone كهذا بينما تحتاج أكبرها إلى 8 غيغابايت من الذاكرة.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 18.0 أو أحدث',
          },
          {
            'العنصر': 'حجم التطبيق',
            'ما تقوله المصادر': 'نحو 162 ميغابايت، والنماذج إضافية',
          },
          {
            'العنصر': 'النماذج',
            'ما تقوله المصادر': 'تُنزَّل من Hugging Face؛ ونموذج Qwen2.5 1.5B نحو 1.1 غيغابايت',
          },
          {
            'العنصر': 'الذاكرة',
            'ما تقوله المصادر': 'أكبر النماذج تحتاج 8 غيغابايت ويتحقق التطبيق من ذلك',
          },
          {
            'العنصر': 'الإنترنت',
            'ما تقوله المصادر': 'للتنزيل وبحث النماذج والتحقق من الشراء فقط',
          },
          {
            'العنصر': 'التصنيف العمري',
            'ما تقوله المصادر': '18+ بحسب صفحة المتجر',
          },
          {
            'العنصر': 'اللغات',
            'ما تقوله المصادر': '24 لغة واجهة مدرجة، منها اليابانية والكورية',
          },
        ],
        note: 'الأسعار بالدولار وتحاسب عليها Apple؛ ولم تبحث PromptQuorum عن أسعار محلية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره صفحة المتجر أو صفحات المطوّر، ولم يُختبر أي منها.**',
        ],
        items: [
          '**المحادثة والصور.** نماذج مفتوحة بأحجام متعددة أو Apple Intelligence، ووضع تفكير اختياري، وأسئلة عن الصور المرفقة بنموذج رؤية.',
          '**الصور والموسيقى.** تحويل النص إلى صورة والرسم التخطيطي إلى صورة على الهاتف، ومقاطع لحنية قصيرة من 5 أو 10 ثوانٍ بحسب صفحة الأسعار.',
          '**الأصوات.** أصوات قراءة ومكالمات دون استخدام اليدين مع تحويل الكلام إلى نص على الجهاز، وصوت مصنوع من تسجيلك الخاص.',
          '**النماذج.** تنزيلات داخل التطبيق مع إيقاف مؤقت واستئناف، وبحث في Hugging Face، واستيراد ملفات النماذج، وشاشة قياس أداء.',
          '**المحادثات.** محفوظة وقابلة للبحث والحذف، مع تصدير بصيغة PDF أو Markdown أو نص.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يملك Nodal خادمًا ولا حسابًا ولا تحليلات ولا إعلانات، وتُعالَج المحادثات والصور والموسيقى والتسجيلات وتُخزَّن على iPhone.** وتذكر السياسة ثلاثة استخدامات للإنترنت: Hugging Face لتنزيل النماذج والبحث عنها، وApple وRevenueCat للمشتريات، وبريد الدعم.',
          'وفي ميزة الصوت الخاص تقول السياسة إن عينة الصوت تُصنع على الهاتف من نص تقرؤه أو مقطع صوتي تستورده، وتبقى داخل التطبيق، وتُستثنى من النسخ الاحتياطية، ويمكن حذفها. وتسمح الشروط بصوتك أنت فقط أو بصوت شخص منح إذنًا واضحًا ومسبقًا، وتمنع استنساخ شخص آخر لانتحال شخصيته أو خداع الآخرين. وتعرض صفحة المتجر ملصق الخصوصية «Data Not Collected»، بينما تقول السياسة إن سجل الشراء الذي تراه RevenueCat مذكور في الملصق، فالقولان غير متطابقين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا شيفرة التطبيق، ولم تجد شيفرة مصدرية عامة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone** الذين يريدون المحادثة والصور والأصوات على الجهاز ولا يمانعون دفع ثمن الفتح.',
          '**من يسافرون أو يعملون دون اتصال** ويمكنهم تنزيل نموذج مسبقًا.',
          '**مستخدمون يريدون اختيار نماذجهم المفتوحة واستيرادها** على الهاتف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا تنشر المصادر أي اختبار أداء للنماذج، ولم تشغّل PromptQuorum أي موجّه.',
          '**ادعاءات الخصوصية.** لم تُقارَن ادعاءات المعالجة على الجهاز بحركة الشبكة، وتختلف صياغة الملصق بين المصادر.',
          '**جودة الصوت.** لم نستمع إلى مدى مطابقة ميزة الصوت الخاص لصوت المتحدث.',
          '**الدعم والسجل.** عمر التطبيق ثلاثة أشهر من مطوّر واحد وله ثمانية تقييمات أمريكية.',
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
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة بواسطة MLX على أجهزة Apple',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل مفتوح المصدر للنماذج المحلية على iPhone وAndroid',
          },
          {
            'التطبيق': '[Haplo AI](/ar/power-local-llm/haplo-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'محادثة وتوليد صور على الجهاز',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'تنزيل مجاني مع اشتراك اختياري / مغلق المصدر',
            'الفرق الرئيسي': 'نماذج محلية افتراضيًا ونماذج سحابية اختيارية في Pro',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ أكّد السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Nodal.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم يكلّف Nodal؟',
            a: 'يذكر المطوّر Nodal Monthly بسعر 6.99 دولارًا شهريًا وNodal Lifetime بسعر 16.99 دولارًا مرة واحدة، دون مستوى مجاني. وبحسب الشروط قد تبدأ الخطة الشهرية بتجربة مجانية لثلاثة أيام. وتحاسب Apple بعملتك المحلية.',
          },
          {
            q: 'هل يعمل Nodal دون اتصال؟',
            a: 'بحسب المطوّر نعم، بعد تنزيل نموذج؛ أما التنزيلات وبحث النماذج والتحقق من الشراء فتحتاج إلى اتصال. ولم تختبره PromptQuorum في وضع الطيران.',
          },
          {
            q: 'هل يستطيع نسخ صوتي؟',
            a: 'يصف المطوّر ميزة صوت خاص تُصنع من تسجيل قصير. وتسمح شروطه بصوتك أنت فقط أو بصوت شخص منح إذنًا واضحًا ومسبقًا، ولم تختبر PromptQuorum الميزة.',
          },
          {
            q: 'من يصنع Nodal؟',
            a: 'تذكر سياسة الخصوصية والشروط مطوّرًا فردًا مقرّه رومانيا، لذا يعرض الدليل علم رومانيا.',
          },
          {
            q: 'ما اللغات التي يذكرها التطبيق؟',
            a: 'تذكر صفحة المتجر 24 لغة، منها الألمانية والفرنسية والإسبانية والبرتغالية واليابانية والكورية والصينية والعربية، وتعرض متاجر اليابان وكوريا التطبيق. ولا تذكر المصادر مدى جودة إجابة كل نموذج بهذه اللغات.',
          },
          {
            q: 'ما أحدث إصدار من Nodal؟',
            a: 'الإصدار 1.1.4، المعروض كمحدَّث في 16 ديسمبر 2026 بحسب خدمة الاستعلام من Apple. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Nodal تطبيق لهاتف iPhone يضع، بحسب مطوّره، المحادثة والأسئلة عن الصور والصور والموسيقى والأصوات على الجهاز دون حساب ودون خادم. في المقابل يتطلب فتحًا مدفوعًا رغم التنزيل المجاني، ويجب تنزيل النماذج وأكبرها يحتاج إلى 8 غيغابايت من الذاكرة، وتصنيفه العمري 18+، ولم يُتحقق من ادعاءات ملصق الخصوصية والأداء. اقرأ صفحة الأسعار أولًا، ثم قرّر هل تشتري Lifetime أم تجرّب الخطة الشهرية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Nodal على App Store](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — صفحة المتجر وملصق الخصوصية واللغات والتقييمات، جرى التحقق في 26 ديسمبر 2026.',
          '[بيانات الاستعلام من Apple عن Nodal](https://itunes.apple.com/lookup?id=6807143481&country=us) — الإصدار 1.1.4 وتاريخ التحديث وملاحظات الإصدار والسعر.',
          '[موقع Nodal](https://usenodal.app) — نظرة عامة على المنتج وصفحة الدعم.',
          '[صفحة أسعار Nodal](https://usenodal.app/pricing/) — الخطط وما تفتحه.',
          '[سياسة خصوصية Nodal](https://usenodal.app/privacy/) — استخدام الشبكة وبيانات الصوت الخاص والجهة المشغّلة.',
          '[شروط استخدام Nodal](https://usenodal.app/terms/) — تراخيص النماذج وقواعد الصوت والقانون الواجب التطبيق.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني يشغّل نماذج مفتوحة على أجهزة Apple.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل مفتوح المصدر للنماذج المحلية على iPhone وAndroid.',
          '[مراجعة Haplo AI](/ar/power-local-llm/haplo-ai-review) — تطبيق محادثة وصور دون اتصال لهاتف iPhone وجهاز Mac.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد لأجهزة Apple بنماذج محلية ومستوى سحابي اختياري.',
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
    title: 'Nodal 评测：免费下载，但使用任何功能都需付费',
    seoTitle: 'Nodal 评测：免费下载，但需付费解锁才能使用',
    intro: 'Nodal 是一款 iPhone 应用，据开发者称，它在手机上运行开放权重的 AI 模型，用于聊天、照片提问、图像、音乐和朗读语音。本评测基于 2026 年 12 月 26 日查阅的 App Store 页面、Apple 查询数据，以及开发者的网站、定价、隐私和条款页面；PromptQuorum 未安装或运行该应用。',
    metaDescription: '支持聊天、图像、音乐和语音的 iPhone 本地 AI 应用 Nodal 可免费下载，但使用需按每月 6.99 美元订阅，或一次性支付 16.99 美元买断。',
    twitterDescription: '支持聊天、图像、音乐和语音的 iPhone 本地 AI 应用 Nodal 可免费下载，但使用需按每月 6.99 美元订阅，或一次性支付 16.99 美元买断。',
    audience: '想了解 Nodal 的价格、运行条件、哪些环节会联网、自有声音功能如何描述，以及哪些说法无法核实的读者。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nodal 评测',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ai iphone',
      'nodal 离线 ai 应用',
      'usenodal',
      'nodal 评测',
      'nodal 本地 ai iphone 价格',
      'nodal 克隆声音 iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal（1.1.4 版，页面显示 2026 年 12 月 16 日更新）是一款可从 App Store 免费下载的 iPhone 本地 AI 应用，但其定价页面称没有免费档：使用需要每月 6.99 美元的订阅，或一次性 16.99 美元的 Lifetime 买断。** 解锁后，据开发者称，聊天、照片提问、图像、音乐和语音都在手机上运行，无需账号。',
    quickAnswerTop: {
      zh: {
        question: 'Nodal 真的免费吗？',
        answer: 'App Store 下载免费，但据开发者的定价页面和条款，你需要每月 6.99 美元的 Nodal Monthly（可能含 3 天免费试用），或一次性 16.99 美元的 Nodal Lifetime。两者都会解锁全部功能和模型；页面称没有免费档。',
        bullets: [
          '需要 iOS 18.0 或更高版本；模型另行下载，最大的模型需要 8 GB 内存。',
          '据隐私政策，聊天、照片和录音都留在 iPhone 上。',
          '有三件事会联网：模型下载与搜索、购买验证和支持邮件。',
          '商店分级为 18+，页面显示 8 条美国区评分。',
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
        label: '安装 Nodal 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Nodal 是什么？',
        anchor: 'what-is-nodal',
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
            text: 'Nodal 是一款 iPhone 应用，据开发者称在设备上运行开放权重模型，用于聊天、照片、图像、音乐和语音，并需要付费解锁。',
          },
          {
            type: 'plain-terms',
            text: '从 App Store 安装，下载一次模型后，据开发者称可在无网络时使用。解锁方式是月度订阅或一次性 Lifetime 付款。',
          },
        ],
        items: [
          '维护状态：1.1.4 版显示为 2026 年 12 月 16 日更新，首次发布于 2026 年 9 月 12 日；不适用停止维护警告。',
          '价格：每月 6.99 美元或一次性 16.99 美元，无免费档，依据开发者于 2026 年 12 月 8 日核对的定价页面。',
          '设备：iOS 18.0 或更高；据支持页面，最大的模型需要 8 GB 内存。',
          '开发者：据隐私政策和条款，为总部设在罗马尼亚的个人开发者。',
          '依据：2026 年 12 月 26 日查阅的 App Store 页面、查询数据、网站以及定价、隐私和条款页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量 Nodal。下文关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Nodal 之前',
        content: '**Nodal 要先付费才能使用，在你下载模型之前应用里没有模型，部分功能还会联网；在指望离线使用之前，请先核对这三点。**',
        items: [
          '商店页面没有突出的信息：[App Store 页面](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)显示免费下载，但[定价页面](https://usenodal.app/pricing/)称需要两种付费解锁之一，且没有免费档。',
          '已知限制：据[支持页面](https://usenodal.app/support/)，最大的模型需要 8 GB 内存，图像提示词会在设备上筛查，部分类别会被拒绝且无法调整；页面的年龄分级为 18+。',
          '需要留意：据[隐私政策](https://usenodal.app/privacy/)，下载或搜索模型时 Hugging Face 能看到你的 IP 地址和搜索词，购买服务 RevenueCat 会收到匿名 ID、购买信息和设备信息。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Haplo AI](/zh/power-local-llm/haplo-ai-review) 或 [Enclave AI](/zh/power-local-llm/enclave-ai-review)。',
          '本页补充的内容：价格、联网情况、模型许可证和自有声音条款集中在一处，开发者的说法均注明出处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 未安装或测试 Nodal。',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'Nodal 是什么？',
        content: [
          '**Nodal 是一款 iPhone 应用，据开发者称在手机上运行开放权重模型，用于聊天、照片提问、图像生成、短音乐片段、朗读语音和免提通话。** 应用本身不含任何模型：你需要从 Hugging Face 下载一个，例如 Qwen 或 Gemma，或在支持的 iPhone 上使用 Apple Intelligence。据商店页面，每个模型在下载前都会显示大小和所需内存。',
          '[隐私政策](https://usenodal.app/privacy/)和[条款](https://usenodal.app/terms/)将运营者表述为总部设在罗马尼亚的个人开发者。网站 [usenodal.app](https://usenodal.app) 称没有 Nodal 服务器，也没有账号。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Nodal 通过 App Store 安装在 iPhone 上，解锁在应用内购买。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone',
            '获取方式': '[App Store 上的 Nodal: Private Offline AI Chat](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            '选项': '网站',
            '获取方式': '[usenodal.app](https://usenodal.app)',
          },
          {
            '选项': '价格',
            '获取方式': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            '选项': '使用条款',
            '获取方式': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: '评测版本：1.1.4，Apple 查询服务显示 2026 年 12 月 16 日更新，是核查时开发者的最新更新；首次发布于 2026 年 9 月 12 日。方案：Nodal Monthly 6.99 美元，Nodal Lifetime 16.99 美元，为商店页面和定价页面上的美国价格；商店会以当地货币显示价格。PromptQuorum 未安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**商店页面要求 iOS 18.0 或更高版本；据支持页面，小型模型可在任何此类 iPhone 上运行，最大的模型需要 8 GB 内存。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'iOS 18.0 或更高',
          },
          {
            '项目': '应用大小',
            '来源的说法': '约 162 MB，模型另计',
          },
          {
            '项目': '模型',
            '来源的说法': '从 Hugging Face 下载；Qwen2.5 1.5B 约 1.1 GB',
          },
          {
            '项目': '内存',
            '来源的说法': '最大的模型需要 8 GB，应用会检查',
          },
          {
            '项目': '网络',
            '来源的说法': '仅用于下载、模型搜索和购买验证',
          },
          {
            '项目': '年龄分级',
            '来源的说法': '商店页面为 18+',
          },
          {
            '项目': '语言',
            '来源的说法': '列出 24 种界面语言，包括日语和韩语',
          },
        ],
        note: '价格为美元，由 Apple 计费；PromptQuorum 未调查当地价格。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面或开发者的页面，均未测试。**',
        ],
        items: [
          '**聊天与照片。** 多种尺寸的开放模型或 Apple Intelligence、可选的思考模式，以及用视觉模型就附加图片提问。',
          '**图像与音乐。** 在手机上文生图和草图生图，以及据定价页面时长 5 秒或 10 秒的短旋律。',
          '**语音。** 朗读语音、使用设备端语音转文字的免提通话，以及用你自己的录音生成的声音。',
          '**模型。** 应用内可暂停和继续的下载、Hugging Face 搜索、导入模型文件和基准测试界面。',
          '**聊天记录。** 可保存、搜索和删除，并可导出为 PDF、Markdown 或文本。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Nodal 没有服务器、账号、分析和广告，聊天、照片、图像、音乐和录音都在 iPhone 上处理和存储。** 政策列出三种联网用途：用 Hugging Face 下载和搜索模型、通过 Apple 和 RevenueCat 完成购买，以及支持邮件。',
          '关于自有声音功能，政策称声音样本由你朗读的一段文字或导入的音频片段在手机上生成，保存在应用内，不进入备份，并且可以删除。条款只允许使用你自己的声音，或获得明确事先许可的他人声音，并禁止克隆他人用于冒充或欺骗。商店页面显示隐私标签“Data Not Collected”，而政策称 RevenueCat 看到的购买记录已披露在标签上，因此两种说法不一致。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 未检查网络流量或应用代码，也未找到公开的源代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**iPhone 用户**，想要在设备上使用聊天、图像和语音，并愿意为解锁付费。',
          '**经常出行或离线工作的人**，可以事先下载模型。',
          '**想在手机上自选并导入开放模型的用户**。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 来源没有公布模型的基准测试，PromptQuorum 也未运行任何提示词。',
          '**隐私说法。** 关于设备端处理的说法没有用网络流量核对，各来源对标签的表述也不同。',
          '**声音质量。** 自有声音功能与真人有多接近，我们没有试听。',
          '**支持与历史记录。** 应用上线约三个月，来自单个开发者，美国区评分 8 条。',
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
            '主要区别': '用 MLX 在 Apple 设备上运行开放模型',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格／许可证': '免费／MIT',
            '主要区别': '面向 iPhone 和 Android 的开源本地模型客户端',
          },
          {
            '应用': '[Haplo AI](/zh/power-local-llm/haplo-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '付费／闭源',
            '主要区别': '在设备上聊天并生成图像',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '免费下载，可选订阅／闭源',
            '主要区别': '默认使用本地模型，Pro 版可选云端模型',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可证和平台。以上均未与 Nodal 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Nodal 多少钱？',
            a: '开发者列出 Nodal Monthly 每月 6.99 美元和 Nodal Lifetime 一次性 16.99 美元，没有免费档。据条款，月度方案可能含 3 天免费试用。Apple 以你所在地的货币计费。',
          },
          {
            q: 'Nodal 可以离线使用吗？',
            a: '据开发者称可以，前提是已下载模型；下载、模型搜索和购买验证需要联网。PromptQuorum 未在飞行模式下测试。',
          },
          {
            q: '它能复制我的声音吗？',
            a: '开发者介绍了一项根据一小段录音生成自己声音的功能。其条款只允许使用你自己的声音，或获得明确事先许可的他人声音，PromptQuorum 未测试该功能。',
          },
          {
            q: 'Nodal 是谁做的？',
            a: '隐私政策和条款称运营者是总部设在罗马尼亚的个人开发者，因此目录中显示罗马尼亚国旗。',
          },
          {
            q: '应用列出了哪些语言？',
            a: '商店页面列出 24 种语言，包括德语、法语、西班牙语、葡萄牙语、日语、韩语、中文和阿拉伯语，日本和韩国商店也上架了该应用。来源没有说明各模型在这些语言中的回答效果如何。',
          },
          {
            q: 'Nodal 的最新版本是什么？',
            a: '1.1.4 版，Apple 查询服务显示 2026 年 12 月 16 日更新。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nodal 是一款 iPhone 应用，据开发者称，它在无账号、无服务器的情况下把聊天、照片提问、图像、音乐和语音放到设备上。另一方面，尽管下载免费，使用仍需付费解锁，模型需要另行下载且最大的需要 8 GB 内存，年龄分级为 18+，隐私标签和性能说法均未核实。请先阅读定价页面，再决定是买断 Lifetime 还是先试用月度方案。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Nodal](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — 页面、隐私标签、语言和评分，核查于 2026 年 12 月 26 日。',
          '[Apple 的 Nodal 查询数据](https://itunes.apple.com/lookup?id=6807143481&country=us) — 1.1.4 版、更新日期、版本说明和价格。',
          '[Nodal 网站](https://usenodal.app) — 产品概览和支持页面。',
          '[Nodal 定价页面](https://usenodal.app/pricing/) — 方案及其解锁的内容。',
          '[Nodal 隐私政策](https://usenodal.app/privacy/) — 联网用途、自有声音数据和运营者。',
          '[Nodal 使用条款](https://usenodal.app/terms/) — 模型许可证、声音规则和适用法律。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 在 Apple 设备上运行开放模型的免费应用。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的开源本地模型客户端。',
          '[Haplo AI 评测](/zh/power-local-llm/haplo-ai-review) — 面向 iPhone 和 Mac 的离线聊天与图像应用。',
          '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 带本地模型和可选云端层级的 Apple 设备助手。',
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
    title: 'Nodal 리뷰: 다운로드는 무료지만 모든 기능에 결제가 필요',
    seoTitle: 'Nodal 리뷰: 무료 다운로드, 사용은 유료 결제',
    intro: 'Nodal은 개발사에 따르면 오픈 웨이트 AI 모델을 iPhone에서 직접 실행해 채팅, 사진 질문, 이미지, 음악, 읽어 주는 음성에 쓰는 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 페이지, Apple 조회 데이터, 개발사의 웹사이트·요금·개인정보·약관 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: '채팅, 이미지, 음악, 음성을 지원하는 iPhone 로컬 AI 앱 Nodal은 다운로드는 무료지만 사용하려면 월 6.99달러 또는 16.99달러 일시불 결제가 필요합니다.',
    twitterDescription: '채팅, 이미지, 음악, 음성을 지원하는 iPhone 로컬 AI 앱 Nodal은 다운로드는 무료지만 사용하려면 월 6.99달러 또는 16.99달러 일시불 결제가 필요합니다.',
    audience: 'Nodal의 가격, 실행 조건, 인터넷을 쓰는 부분, 내 목소리 기능의 설명, 확인하지 못한 주장이 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nodal 리뷰',
    targetKeywords: [
      'nodal private offline ai chat',
      'nodal ai iphone',
      'nodal 오프라인 ai 앱',
      'usenodal',
      'nodal 리뷰',
      'nodal 로컬 ai iphone 가격',
      'nodal 목소리 복제 iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
    ],
    leadAnswerBlock: '**Nodal(버전 1.1.4, 2026년 12월 16일 업데이트로 표시)은 App Store에서 무료로 내려받는 iPhone 로컬 AI 앱이지만, 요금 페이지에 따르면 무료 등급이 없어 사용하려면 월 6.99달러 구독이나 16.99달러 일시불 Lifetime 결제가 필요합니다.** 이후 개발사에 따르면 채팅, 사진 질문, 이미지, 음악, 음성이 계정 없이 iPhone에서 실행됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'Nodal은 정말 무료인가요?',
        answer: 'App Store 다운로드는 무료지만, 개발사의 요금 페이지와 약관에 따르면 월 6.99달러의 Nodal Monthly(3일 무료 체험으로 시작할 수 있음) 또는 16.99달러 일시불의 Nodal Lifetime 중 하나가 필요합니다. 둘 다 모든 기능과 모델을 열어 주며, 페이지는 무료 등급이 없다고 밝힙니다.',
        bullets: [
          'iOS 18.0 이상이 필요하고 모델은 따로 내려받으며, 가장 큰 모델은 8GB 메모리를 요구합니다.',
          '개인정보 처리방침에 따르면 대화, 사진, 녹음은 iPhone 안에 머뭅니다.',
          '인터넷을 쓰는 것은 모델 다운로드와 검색, 구매 확인, 지원 이메일 세 가지입니다.',
          '스토어 연령 등급은 18+이고 페이지에는 미국 평점 8건이 표시됩니다.',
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
        label: 'Nodal을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Nodal이란?',
        anchor: 'what-is-nodal',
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
            text: 'Nodal은 개발사에 따르면 오픈 웨이트 모델을 기기에서 실행해 채팅, 사진, 이미지, 음악, 음성에 쓰는 iPhone 앱이며 유료 잠금 해제가 필요합니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치하고 모델을 한 번 내려받으면, 개발사에 따르면 이후 네트워크 없이 동작합니다. 잠금 해제는 월 구독 또는 일시불 Lifetime 결제입니다.',
          },
        ],
        items: [
          '유지 관리: 버전 1.1.4는 2026년 12월 16일 업데이트로 표시되며 첫 출시는 2026년 9월 12일입니다. 업데이트 중단 경고는 해당하지 않습니다.',
          '가격: 월 6.99달러 또는 일시불 16.99달러, 무료 등급 없음. 개발사가 2026년 12월 8일에 확인한 요금 페이지 기준입니다.',
          '기기: iOS 18.0 이상. 지원 페이지에 따르면 가장 큰 모델은 8GB 메모리를 요구합니다.',
          '개발사: 개인정보 처리방침과 약관에 따르면 루마니아에 기반을 둔 개인 개발자입니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 페이지, 조회 데이터, 웹사이트, 요금·개인정보·약관 페이지이며 직접 사용 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Nodal을 설치, 실행, 측정하지 않았습니다. 아래의 속도·품질·개인정보 관련 설명은 개발사 자체의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nodal을 설치하기 전에',
        content: '**Nodal은 쓰기 전에 돈이 들고, 모델을 내려받기 전에는 모델이 없으며, 일부 기능은 인터넷을 씁니다. 오프라인으로 기대기 전에 이 세 가지를 확인하세요.**',
        items: [
          '스토어 페이지가 앞세우지 않는 점: [App Store 페이지](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)는 무료 다운로드로 표시되지만 [요금 페이지](https://usenodal.app/pricing/)는 두 가지 유료 잠금 해제 중 하나가 필요하며 무료 등급이 없다고 밝힙니다.',
          '알려진 한계: [지원 페이지](https://usenodal.app/support/)에 따르면 가장 큰 모델은 8GB 메모리를 요구하고, 이미지 프롬프트는 기기에서 검사되어 일부 분류는 거부되며 조정할 수 없습니다. 페이지의 연령 등급은 18+입니다.',
          '주의할 점: [개인정보 처리방침](https://usenodal.app/privacy/)에 따르면 모델을 내려받거나 검색할 때 Hugging Face가 IP 주소와 검색어를 확인하고, 구매 관리 서비스 RevenueCat은 익명 ID, 구매 정보, 기기 정보를 받습니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Haplo AI](/ko/power-local-llm/haplo-ai-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review).',
          '이 페이지가 더하는 것: 가격, 네트워크 사용, 모델 라이선스, 내 목소리 관련 약관을 한곳에 모았고 개발사의 주장은 개발사의 말로 표시했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 Nodal을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-nodal',
        title: 'Nodal이란?',
        content: [
          '**Nodal은 개발사에 따르면 오픈 웨이트 모델을 iPhone에서 직접 실행해 채팅, 사진 질문, 이미지 생성, 짧은 음악, 읽어 주는 음성, 핸즈프리 통화에 쓰는 앱입니다.** 앱 자체에는 모델이 들어 있지 않으며, Qwen이나 Gemma 같은 모델을 Hugging Face에서 내려받거나 지원되는 iPhone에서는 Apple Intelligence를 씁니다. 스토어 페이지에 따르면 각 모델은 다운로드 전에 크기와 필요 메모리를 보여 줍니다.',
          '[개인정보 처리방침](https://usenodal.app/privacy/)과 [약관](https://usenodal.app/terms/)은 운영자를 루마니아에 기반을 둔 개인 개발자로 밝힙니다. 웹사이트 [usenodal.app](https://usenodal.app)은 Nodal 서버도 계정도 없다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Nodal은 iPhone의 App Store에서 설치하며 잠금 해제는 앱 안에서 구매합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '입수 방법': '[App Store의 Nodal: Private Offline AI Chat](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[usenodal.app](https://usenodal.app)',
          },
          {
            '항목': '요금',
            '입수 방법': '[usenodal.app/pricing](https://usenodal.app/pricing/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[usenodal.app/privacy](https://usenodal.app/privacy/)',
          },
          {
            '항목': '이용 약관',
            '입수 방법': '[usenodal.app/terms](https://usenodal.app/terms/)',
          },
        ],
        note: '확인한 버전: 1.1.4. Apple 조회 서비스에서 2026년 12월 16일 업데이트로 표시되며, 확인 시점의 최신 개발사 업데이트입니다. 첫 출시는 2026년 9월 12일입니다. 요금제: Nodal Monthly 6.99달러, Nodal Lifetime 16.99달러(스토어 페이지와 요금 페이지의 미국 가격)이며 스토어는 현지 통화로 표시합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**스토어 페이지는 iOS 18.0 이상을 요구하며, 지원 페이지에 따르면 작은 모델은 그런 iPhone 어디서나 돌아가고 가장 큰 모델은 8GB 메모리를 요구합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 18.0 이상',
          },
          {
            '항목': '앱 크기',
            '출처의 설명': '약 162MB, 모델은 별도',
          },
          {
            '항목': '모델',
            '출처의 설명': 'Hugging Face에서 다운로드. Qwen2.5 1.5B는 약 1.1GB',
          },
          {
            '항목': '메모리',
            '출처의 설명': '가장 큰 모델은 8GB, 앱이 확인',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '다운로드, 모델 검색, 구매 확인에만 필요',
          },
          {
            '항목': '연령 등급',
            '출처의 설명': '스토어 페이지 기준 18+',
          },
          {
            '항목': '언어',
            '출처의 설명': '인터페이스 24개 언어 표시(일본어와 한국어 포함)',
          },
        ],
        note: '가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 결제는 Apple이 처리하며 PromptQuorum은 현지 가격을 조사하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 페이지나 개발사 페이지에 근거한 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅과 사진.** 여러 크기의 오픈 모델 또는 Apple Intelligence, 선택형 사고 모드, 비전 모델로 첨부 이미지에 대해 질문.',
          '**이미지와 음악.** 기기에서 텍스트를 이미지로, 스케치를 이미지로 만들고, 요금 페이지에 따르면 5초 또는 10초의 짧은 멜로디도 만듭니다.',
          '**음성.** 읽어 주는 음성, 기기 내 음성 인식을 쓰는 핸즈프리 통화, 내 녹음으로 만든 내 목소리.',
          '**모델.** 일시 정지·재개가 되는 앱 내 다운로드, Hugging Face 검색, 모델 파일 가져오기, 벤치마크 화면.',
          '**대화.** 저장·검색·삭제가 가능하고 PDF, Markdown, 텍스트로 내보낼 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Nodal에는 서버, 계정, 분석, 광고가 없고 대화, 사진, 이미지, 음악, 녹음은 iPhone에서 처리·저장됩니다.** 방침이 밝힌 인터넷 사용은 세 가지로, 모델 다운로드와 검색을 위한 Hugging Face, 구매를 위한 Apple과 RevenueCat, 지원 이메일입니다.',
          '내 목소리 기능에 대해 방침은, 읽은 문장이나 가져온 오디오 클립으로 음성 샘플을 iPhone에서 만들고 앱 안에만 보관하며 백업에서 제외하고 삭제할 수 있다고 설명합니다. 약관은 내 목소리 또는 명확한 사전 허락을 받은 사람의 목소리만 허용하고, 다른 사람을 사칭하거나 속이려는 복제를 금지합니다. 스토어 페이지에는 개인정보 라벨 "Data Not Collected"가 표시되지만 방침은 RevenueCat이 보는 구매 기록이 라벨에 공개되어 있다고 밝혀, 두 설명이 일치하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 앱 코드를 살펴보지 않았고 공개된 소스 코드도 찾지 못했습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone 사용자**로, 기기에서 채팅, 이미지, 음성을 쓰고 싶고 잠금 해제 비용을 낼 수 있는 경우.',
          '**여행하거나 오프라인에서 일하는 사람**으로, 미리 모델을 내려받을 수 있는 경우.',
          '**직접 고른 오픈 모델을 가져와 쓰고 싶은 사용자**(스마트폰에서).',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 출처가 모델 벤치마크를 공개하지 않았고 PromptQuorum도 프롬프트를 실행하지 않았습니다.',
          '**개인정보 주장.** 기기 내 처리에 관한 설명은 네트워크 트래픽과 대조하지 않았고 라벨 표기는 출처마다 다릅니다.',
          '**음성 품질.** 내 목소리 기능이 실제 화자와 얼마나 비슷한지는 들어 보지 않았습니다.',
          '**지원과 실적.** 출시 3개월 된 앱이고 개발자는 한 명이며 미국 평점은 8건입니다.',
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
            '핵심 차이': 'MLX로 Apple 기기에서 오픈 모델을 실행',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'iPhone과 Android용 오픈소스 로컬 모델 클라이언트',
          },
          {
            '앱': '[Haplo AI](/ko/power-local-llm/haplo-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': '기기에서 채팅과 이미지 생성',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 다운로드와 선택형 구독 / 비공개 소스',
            '핵심 차이': '기본은 로컬 모델이며 Pro에서 클라우드 모델 선택 가능',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 각 앱 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요. 어느 것도 Nodal과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Nodal 가격은 얼마인가요?',
            a: '개발사는 월 6.99달러의 Nodal Monthly와 일시불 16.99달러의 Nodal Lifetime을 제시하며 무료 등급은 없습니다. 약관에 따르면 월 구독은 3일 무료 체험으로 시작할 수 있습니다. 결제는 Apple이 현지 통화로 처리합니다.',
          },
          {
            q: 'Nodal은 오프라인에서 작동하나요?',
            a: '개발사에 따르면 모델을 내려받은 뒤에는 작동합니다. 다운로드, 모델 검색, 구매 확인에는 연결이 필요합니다. PromptQuorum은 비행기 모드에서 시험하지 않았습니다.',
          },
          {
            q: '내 목소리를 복제할 수 있나요?',
            a: '개발사는 짧은 녹음으로 만드는 내 목소리 기능을 설명합니다. 약관은 내 목소리 또는 명확한 사전 허락을 받은 사람의 목소리만 허용하며 PromptQuorum은 이 기능을 시험하지 않았습니다.',
          },
          {
            q: 'Nodal은 누가 만드나요?',
            a: '개인정보 처리방침과 약관은 루마니아에 기반을 둔 개인 개발자를 운영자로 밝히므로 디렉터리에는 루마니아 국기를 표시합니다.',
          },
          {
            q: '한국어를 지원하나요? 한국 App Store에서 받을 수 있나요?',
            a: '스토어 페이지에는 한국어와 일본어를 포함한 24개 언어가 표시되고 한국과 일본 스토어에도 앱이 올라와 있습니다. 다만 각 모델이 이 언어들로 얼마나 잘 답하는지는 출처에 나와 있지 않습니다.',
          },
          {
            q: 'Nodal의 최신 버전은 무엇인가요?',
            a: 'Apple 조회 서비스에서 2026년 12월 16일 업데이트로 표시된 버전 1.1.4입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Nodal은 개발사에 따르면 계정도 서버도 없이 채팅, 사진 질문, 이미지, 음악, 음성을 기기로 가져오는 iPhone 앱입니다. 반면 다운로드는 무료여도 사용하려면 유료 잠금 해제가 필요하고, 모델을 내려받아야 하며 가장 큰 모델은 8GB 메모리를 요구하고, 연령 등급은 18+이며, 개인정보 라벨과 성능에 관한 주장은 검증하지 못했습니다. 먼저 요금 페이지를 읽고 Lifetime을 살지 월 구독을 먼저 써 볼지 정하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Nodal](https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481) — 페이지, 개인정보 라벨, 언어, 평점. 2026년 12월 26일 확인.',
          '[Apple의 Nodal 조회 데이터](https://itunes.apple.com/lookup?id=6807143481&country=us) — 버전 1.1.4, 업데이트 날짜, 릴리스 노트, 가격.',
          '[Nodal 웹사이트](https://usenodal.app) — 제품 개요와 지원 페이지.',
          '[Nodal 요금 페이지](https://usenodal.app/pricing/) — 요금제와 열리는 기능.',
          '[Nodal 개인정보 처리방침](https://usenodal.app/privacy/) — 네트워크 사용, 내 목소리 데이터, 운영자.',
          '[Nodal 이용 약관](https://usenodal.app/terms/) — 모델 라이선스, 음성 규칙, 준거법.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — Apple 기기에서 오픈 모델을 실행하는 무료 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 오픈소스 로컬 모델 클라이언트.',
          '[Haplo AI 리뷰](/ko/power-local-llm/haplo-ai-review) — iPhone과 Mac용 오프라인 대화·이미지 앱.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 로컬 모델과 선택형 클라우드 등급을 갖춘 Apple 기기용 어시스턴트.',
        ],
      },
    },
  },
}
