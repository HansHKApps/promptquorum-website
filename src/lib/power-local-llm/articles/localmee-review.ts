// Localmee Review: free-use limit, Pro prices and data flow (FeatureAppPost)
// Slug: localmee-review
// Companion to: private-llm-review, locally-ai-review, pocketpal-ai-review, fullmoon-review
// Sources (all read 2026-12-26, no hands-on testing): localmee.com (home, /privacy "Last updated: November 2026", /terms, /support), the App Store
// listing id6759240157 (iTunes lookup: v1.8.1, currentVersionReleaseDate 2026-12-02, 111.4 MB, iOS 18.6 / macOS 14.0, US prices) and its version history.
// Prices are US App Store USD (vendor-billed), so de/fr/es/pt/ja/ko keep USD with the canonical fallback note. Terms name Turkish governing law; HQ flag TR.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found (listing is English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.localmee.com',
    nugget: {
      angle: 'free-use limit',
      fact: 'The App Store text says the app and models are free to download but only the first 10 uses are free (a use is one chat of up to 20 messages, one voice chat, one lesson, one study deck or one completed action); Localmee Pro is $2.99 a month, $24.99 a year or $49.99 once.',
      sourceUrl: 'https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Localmee Review: 10 Free Uses, Then a Pro Plan',
    seoTitle: 'Localmee Review: Free Download, Only 10 Free Uses',
    intro: 'Localmee is a chat app for iPhone, iPad and Mac that, per its maker, runs open models on the device with no account. This review reflects its website, privacy policy, terms and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Localmee runs open models on iPhone, iPad and Mac, but only 10 uses are free; Pro costs $2.99 a month or $49.99 once. Privacy, limits and Mac details.',
    twitterDescription: 'Localmee runs open models on iPhone, iPad and Mac, but only 10 uses are free. Pro pricing, privacy and limits.',
    audience: 'People who want to know whether Localmee really works offline on Apple devices, what is free, what Pro costs, and what still leaves the device.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Localmee review',
    targetKeywords: [
      'localmee review',
      'localmee app',
      'localmee local ai chat',
      'localmee pro price',
      'localmee offline ai iphone',
      'localmee privacy',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee (version 1.8.1, updated 2 December 2026) is a free-to-download chat app for iPhone, iPad and Mac that, per its maker, runs open models on the device; the free tier covers only 10 uses before Pro is required.** Every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Is Localmee free and does it work offline?',
        answer: 'Downloading Localmee and its models is free, but per the maker only your first 10 uses are free; after that Localmee Pro is required. After a model is downloaded, the maker says chats need no internet connection.',
        bullets: [
          'Pro costs $2.99 a month, $24.99 a year or $49.99 once on the US App Store.',
          'Model downloads, purchases and weather need a connection, per the FAQ.',
          'Voice input may use Apple’s servers while online, per the privacy policy.',
          'The listing is English only; the support page says answers depend on the model.',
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
        label: 'Before You Install Localmee',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Localmee?',
        anchor: 'what-is-localmee',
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
            text: 'Localmee is a chat and study app for iPhone, iPad and Mac that runs downloaded open models on the device.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, download a model that fits your device’s memory, and chat, ask about your documents or run lessons; after 10 free uses you need a Pro plan, per the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.8.1 was released on 2 December 2026 per the App Store, and 1.8 followed on 23 November; no stale-project warning applies.',
          'Price: free to download, 10 free uses, then Pro at $2.99 a month, $24.99 a year or $49.99 once.',
          'Platforms: iPhone and iPad on iOS 18.6 or later, Mac on macOS 14.0 or later, per the support page.',
          'Maker: the terms name “Alplantis” and Turkish law; the App Store lists a Turkish limited company as seller.',
          'Basis: website, privacy policy, terms and App Store listing, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Localmee. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Localmee',
        content: '**Localmee is free to download, but only 10 uses are free, and a few features still contact outside services, so check both before relying on it.**',
        items: [
          'What the store title does not lead with: per the [App Store listing](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157), “your first 10 uses are free”, and a use is one chat of up to 20 messages, one voice chat, one lesson, one study deck or one completed action; then Localmee Pro is needed.',
          'Known limit: on a Mac, the [support page](https://www.localmee.com/support) says your own Ollama models require Pro, and the bigger Mac-only models go up to about 20 GB.',
          'Be careful: per the [privacy policy](https://www.localmee.com/privacy), voice dictation may use Apple’s servers when online, weather requests go to Apple Weather, purchases go through RevenueCat, and model files come from HuggingFace.',
          'Alternatives: [Private LLM](/power-local-llm/private-llm-review), [Locally AI](/power-local-llm/locally-ai-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
          'What this page adds: the free-use limit, the Pro prices and the data-flow facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Localmee.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'What Is Localmee?',
        content: [
          '**Localmee is a local chat and assistant app for iPhone, iPad and Mac that, per its maker, runs open-source language models on the device and needs no account.** Beyond chat, the website lists lessons and quizzes, questions about PDFs, EPUBs and Word files, photo questions, voice chat, reminders and calendar actions you confirm with a tap, home screen widgets and 280+ ready-made prompts.',
          'The maker lists models from Google (Gemma), Alibaba (Qwen), Meta (Llama), Liquid AI, Microsoft (Phi), PrismML and others, and a “Smart” setting that picks one for each message. The app is published by Alplantis on [localmee.com](https://www.localmee.com); there is no public source repository, and the listing is in English only.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Localmee is installed from the App Store, one download for iPhone, iPad and Mac.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Localmee on the App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS and iPadOS 18.6 or later)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same App Store listing (macOS 14.0 or later, per the support page)',
          },
          {
            Option: 'Website',
            'How to get it': '[localmee.com](https://www.localmee.com)',
          },
          {
            Option: 'Support',
            'How to get it': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            Option: 'Terms',
            'How to get it': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'Version reviewed: 1.8.1, released on 2 December 2026 per the App Store version date, which is the latest upstream update at the time of checking. The download is 111.4 MB; models are downloaded separately, about 0.6 GB to 5 GB on iPhone and iPad, per the support page. Pro: $2.99 a month, $24.99 a year or $49.99 once on the US App Store. PromptQuorum did not install or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources give OS versions but no minimum memory; the app shows the models that fit your device.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 18.6 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later; Apple silicon is not mentioned in the sources read',
          },
          {
            Item: 'Lessons and quizzes',
            'What the sources say': 'An iPhone with 6 GB of memory or more, an iPad or a Mac, per the website',
          },
          {
            Item: 'First model download',
            'What the sources say': 'Needs Wi-Fi or another connection, per the store text',
          },
          {
            Item: 'Storage',
            'What the sources say': 'About 0.6 GB to 5 GB per model on iPhone and iPad; Mac-only models up to about 20 GB',
          },
          {
            Item: 'Language',
            'What the sources say': 'English listing; best results in English, per the FAQ',
          },
        ],
        note: 'No minimum RAM for chat is published, so speed on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, support page or store text; none has been tested.**',
        ],
        items: [
          '**Chat.** Text or voice chat with a downloaded model, with live captions on voice chat on iPhone and iPad.',
          '**Documents and photos.** Questions about PDFs, EPUBs and Word files, photo questions and text reading from photos on iPhone and iPad.',
          '**Learn and Study.** Lessons at your level, a short test, quizzes, flashcards and slides saved as PDF.',
          '**Actions.** Calendar events, reminders, drafted emails and similar items shown as a card first; per the maker nothing is added without your tap.',
          '**Smart model choice.** The app checks your device and picks a model per message, or you choose one yourself.',
          '**Prompts and widgets.** 280+ prompts, eight ready-made packages and Home Screen widgets.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, Localmee runs chat processing 100% on your device with Apple’s MLX framework, and prompts and responses never reach the maker’s servers.** The policy lists no analytics, and the App Store label says the developer does not collect any data from the app.',
          'The same policy names what still leaves the device: voice transcription may use Apple’s servers while online, weather requests send your location or the place you name to Apple Weather, RevenueCat receives a device identifier and the Apple purchase receipt, and HuggingFace receives only model file requests. The policy was last updated in November 2026 and names no country.',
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
          '**iPhone and iPad owners** who want a chat assistant that, per the maker, runs on the device, with documents, lessons and reminders, and accept a free-use limit.',
          '**People studying** who want lessons, quizzes and flashcards from their own files, per the maker.',
          '**Users who want one purchase across Apple devices**, since one Pro plan covers iPhone, iPad and Mac, per the maker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker publishes no benchmark and PromptQuorum ran no tasks.',
          '**Privacy statements.** The on-device and no-collection claims were not checked against network traffic.',
          '**Mac details.** The sources do not say whether the app needs Apple silicon on a Mac.',
          '**Model list per device.** Which models appear on a given device was not confirmed.',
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
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Local-model chat app for Apple devices',
          },
          {
            App: '[Locally AI](/power-local-llm/locally-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Runs open models on the device through MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source local client on both phone platforms',
          },
          {
            App: '[fullmoon](/power-local-llm/fullmoon-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Simple open-source MLX chat app; no release since early 2025',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Localmee.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How many free uses does Localmee give?',
            a: 'Per the maker, your first 10 uses are free; a use is one chat of up to 20 messages, one voice chat, one lesson, one study deck or one completed action. People who installed before version 1.8 keep free chats with Llama 3.2 (1B) and Apple Intelligence, per the support page.',
          },
          {
            q: 'Does Localmee work without internet?',
            a: 'Per the maker, after models are downloaded, chats need no connection. Model downloads, purchases and weather need one, and voice input may use Apple’s servers while online. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'What does Localmee Pro cost?',
            a: 'On the US App Store, Pro is $2.99 a month, $24.99 a year or $49.99 as a one-time purchase. Prices in your country may differ; the app shows them before you buy.',
          },
          {
            q: 'Who makes Localmee?',
            a: 'The terms name “Alplantis” as service provider and Turkish law as governing law, and the App Store lists a Turkish limited company as seller. The privacy policy names no country.',
          },
          {
            q: 'What is the latest version of Localmee?',
            a: 'The App Store lists version 1.8.1, released on 2 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Localmee, per its maker, packs on-device chat, document questions, lessons and confirmed actions into one Apple-device app with one Pro plan. Against that, only 10 uses are free, Mac Ollama models need Pro, voice, weather and purchases still contact outside services, and no hardware minimum or benchmark is published. Try the free uses on a small model first, and read the privacy policy before turning on dictation.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Localmee website](https://www.localmee.com) — features, models and prices, checked 26 December 2026.',
          '[Localmee privacy policy](https://www.localmee.com/privacy) — what stays on the device and what does not.',
          '[Localmee terms](https://www.localmee.com/terms) — provider, governing law and subscription terms.',
          '[Localmee support](https://www.localmee.com/support) — devices, model sizes and limits.',
          '[Localmee on the App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — version 1.8.1, prices and privacy label.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid local chat app for iPhone, iPad and Mac.',
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a free app that runs open models on Apple devices.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local client for iPhone and Android.',
          '[fullmoon Review](/power-local-llm/fullmoon-review) — a simple MIT-licensed MLX chat app.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Localmee Review: 10 Free Uses, Then a Pro Plan',
      description: 'Localmee review: chat app for iPhone, iPad and Mac that runs open models on the device. Free-use limit, Pro prices, platforms and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/localmee-review',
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
        audienceType: 'People evaluating a local AI chat app for Apple devices',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Localmee',
          url: 'https://www.localmee.com',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS, iPadOS, macOS',
          softwareVersion: '1.8.1',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/localmee-review',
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
          name: 'Localmee Review',
          item: 'https://www.promptquorum.com/power-local-llm/localmee-review',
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
    title: 'Localmee-Rezension: 10 Gratisnutzungen, dann Pro-Tarif',
    seoTitle: 'Localmee-Rezension: Gratis laden, 10 Gratisnutzungen',
    intro: 'Localmee ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller offene Modelle auf dem Gerät ausführt, ganz ohne Konto. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen und App-Store-Eintrag wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Localmee führt offene Modelle auf iPhone, iPad und Mac aus, doch nur 10 Nutzungen sind gratis; Pro kostet 2,99 $ im Monat. Datenschutz und Grenzen.',
    twitterDescription: 'Localmee führt offene Modelle auf iPhone, iPad und Mac aus, doch nur 10 Nutzungen sind gratis. Pro-Preise, Datenschutz, Grenzen.',
    audience: 'Menschen, die wissen möchten, ob Localmee auf Apple-Geräten wirklich offline läuft, was gratis ist, was Pro kostet und was das Gerät dennoch verlässt.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Localmee Rezension',
    targetKeywords: [
      'localmee rezension',
      'localmee app',
      'localmee local ai chat',
      'localmee pro preis',
      'localmee offline ki iphone',
      'localmee datenschutz',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee (Version 1.8.1, aktualisiert am 2. Dezember 2026) ist eine gratis ladbare Chat-App für iPhone, iPad und Mac, die laut Hersteller offene Modelle auf dem Gerät ausführt; die kostenlose Stufe umfasst nur 10 Nutzungen, danach ist Pro nötig.** Alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Ist Localmee kostenlos und funktioniert es offline?',
        answer: 'Das Laden von Localmee und seinen Modellen ist kostenlos, doch laut Hersteller sind nur Ihre ersten 10 Nutzungen gratis; danach ist Localmee Pro erforderlich. Nach dem Download eines Modells braucht der Chat laut Hersteller keine Internetverbindung.',
        bullets: [
          'Pro kostet im US-App-Store 2,99 $ im Monat, 24,99 $ im Jahr oder einmalig 49,99 $.',
          'Modell-Downloads, Käufe und Wetter brauchen laut FAQ eine Verbindung.',
          'Spracheingabe kann laut Datenschutzerklärung online Apple-Server nutzen.',
          'Der Eintrag ist nur auf Englisch; die Support-Seite sagt, die Antworten hingen vom Modell ab.',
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
        label: 'Bevor Sie Localmee installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Localmee?',
        anchor: 'what-is-localmee',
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
            text: 'Localmee ist eine Chat- und Lern-App für iPhone, iPad und Mac, die geladene offene Modelle auf dem Gerät ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App aus dem App Store, laden ein Modell, das zum Speicher Ihres Geräts passt, und chatten, fragen zu Dokumenten oder starten Lektionen; nach 10 Gratisnutzungen brauchen Sie laut Hersteller einen Pro-Tarif.',
          },
        ],
        items: [
          'Pflege: Version 1.8.1 erschien laut App Store am 2. Dezember 2026, 1.8 am 23. November; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Preis: gratis laden, 10 Gratisnutzungen, dann Pro für 2,99 $ im Monat, 24,99 $ im Jahr oder 49,99 $ einmalig.',
          'Plattformen: iPhone und iPad ab iOS 18.6, Mac ab macOS 14.0, laut Support-Seite.',
          'Hersteller: Die Nutzungsbedingungen nennen „Alplantis“ und türkisches Recht; der App Store führt eine türkische Gesellschaft mit beschränkter Haftung als Anbieter.',
          'Grundlage: Website, Datenschutzerklärung, Nutzungsbedingungen und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Localmee weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Localmee installieren',
        content: '**Localmee lässt sich gratis laden, doch nur 10 Nutzungen sind kostenlos, und einige Funktionen kontaktieren weiterhin externe Dienste. Prüfen Sie beides, bevor Sie sich darauf verlassen.**',
        items: [
          'Was der Store-Titel nicht in den Vordergrund stellt: Laut [App-Store-Eintrag](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) sind „your first 10 uses“ gratis, und eine Nutzung ist ein Chat mit bis zu 20 Nachrichten, ein Sprachchat, eine Lektion, ein Lernset oder eine abgeschlossene Aktion; danach ist Localmee Pro nötig.',
          'Bekannte Grenze: Auf dem Mac setzen laut [Support-Seite](https://www.localmee.com/support) eigene Ollama-Modelle Pro voraus, und die größeren Mac-Modelle umfassen bis zu etwa 20 GB.',
          'Vorsicht: Laut [Datenschutzerklärung](https://www.localmee.com/privacy) kann Diktat online Apple-Server nutzen, Wetteranfragen gehen an Apple Weather, Käufe laufen über RevenueCat, und Modelldateien kommen von HuggingFace.',
          'Alternativen: [Private LLM](/de/power-local-llm/private-llm-review), [Locally AI](/de/power-local-llm/locally-ai-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review).',
          'Was diese Seite ergänzt: Gratis-Limit, Pro-Preise und Datenfluss-Fakten an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Localmee nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'Was ist Localmee?',
        content: [
          '**Localmee ist eine lokale Chat- und Assistenten-App für iPhone, iPad und Mac, die laut Hersteller quelloffene Sprachmodelle auf dem Gerät ausführt und kein Konto braucht.** Über den Chat hinaus nennt die Website Lektionen und Quizze, Fragen zu PDFs, EPUBs und Word-Dateien, Fotofragen, Sprachchat, Erinnerungen und Kalenderaktionen, die Sie per Tipp bestätigen, Widgets für den Home-Bildschirm und mehr als 280 fertige Prompts.',
          'Der Hersteller nennt Modelle von Google (Gemma), Alibaba (Qwen), Meta (Llama), Liquid AI, Microsoft (Phi), PrismML und anderen sowie eine Einstellung „Smart“, die pro Nachricht ein Modell wählt. Die App wird von Alplantis auf [localmee.com](https://www.localmee.com) angeboten; ein öffentliches Quellcode-Repository gibt es nicht, und der Eintrag ist nur auf Englisch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Localmee wird aus dem App Store installiert, ein Download für iPhone, iPad und Mac.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[Localmee im App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS und iPadOS 18.6 oder neuer)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe App-Store-Eintrag (macOS 14.0 oder neuer, laut Support-Seite)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[localmee.com](https://www.localmee.com)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie es': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'Geprüfte Version: 1.8.1, laut Versionsdatum im App Store am 2. Dezember 2026 veröffentlicht und damit das neueste Upstream-Update zum Prüfzeitpunkt. Der Download ist 111,4 MB groß; Modelle werden separat geladen, laut Support-Seite etwa 0,6 GB bis 5 GB auf iPhone und iPad. Pro: 2,99 $ im Monat, 24,99 $ im Jahr oder einmalig 49,99 $ im US-App-Store. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die App weder installiert noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen Betriebssystemversionen, aber keinen Mindestspeicher; die App zeigt die Modelle, die auf Ihr Gerät passen.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS oder iPadOS 18.6 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 14.0 oder neuer; Apple Silicon wird in den gelesenen Quellen nicht erwähnt',
          },
          {
            Punkt: 'Lektionen und Quizze',
            'Das sagen die Quellen': 'Laut Website ein iPhone mit mindestens 6 GB Speicher, ein iPad oder ein Mac',
          },
          {
            Punkt: 'Erster Modell-Download',
            'Das sagen die Quellen': 'Laut Store-Text ist WLAN oder eine andere Verbindung nötig',
          },
          {
            Punkt: 'Speicherplatz',
            'Das sagen die Quellen': 'Etwa 0,6 GB bis 5 GB pro Modell auf iPhone und iPad; reine Mac-Modelle bis etwa 20 GB',
          },
          {
            Punkt: 'Sprache',
            'Das sagen die Quellen': 'Englischer Eintrag; laut FAQ beste Ergebnisse auf Englisch',
          },
        ],
        note: 'Für den Chat ist kein Mindest-RAM veröffentlicht, daher ist die Geschwindigkeit auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von Website, Support-Seite oder Store-Text; nichts davon wurde getestet.**',
        ],
        items: [
          '**Chat.** Text- oder Sprachchat mit einem geladenen Modell, auf iPhone und iPad mit Live-Untertiteln im Sprachchat.',
          '**Dokumente und Fotos.** Fragen zu PDFs, EPUBs und Word-Dateien, Fotofragen und Texterkennung in Fotos auf iPhone und iPad.',
          '**Lernen und Studium.** Lektionen auf Ihrem Niveau, ein kurzer Test, Quizze, Karteikarten und Folien als PDF.',
          '**Aktionen.** Kalendereinträge, Erinnerungen, entworfene E-Mails und Ähnliches erscheinen zuerst als Karte; laut Hersteller wird nichts ohne Ihren Tipp hinzugefügt.',
          '**Smarte Modellwahl.** Die App prüft Ihr Gerät und wählt pro Nachricht ein Modell, oder Sie wählen selbst.',
          '**Prompts und Widgets.** Über 280 Prompts, acht fertige Pakete und Widgets für den Home-Bildschirm.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung läuft die Chat-Verarbeitung von Localmee zu 100 % auf Ihrem Gerät mit Apples MLX-Framework, und Eingaben und Antworten erreichen nie die Server des Herstellers.** Die Erklärung nennt keine Analysen, und das App-Store-Label sagt, der Entwickler erhebe über die App keine Daten.',
          'Dieselbe Erklärung nennt, was das Gerät dennoch verlässt: Sprachtranskription kann online Apple-Server nutzen, Wetteranfragen senden Ihren Standort oder den genannten Ort an Apple Weather, RevenueCat erhält eine Gerätekennung und den Apple-Kaufbeleg, und HuggingFace erhält nur Anfragen nach Modelldateien. Die Erklärung wurde zuletzt im November 2026 aktualisiert und nennt kein Land.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone- und iPad-Besitzer**, die einen Chat-Assistenten mit Dokumenten, Lektionen und Erinnerungen wollen, der laut Hersteller auf dem Gerät läuft, und ein Gratis-Limit akzeptieren.',
          '**Lernende**, die laut Hersteller Lektionen, Quizze und Karteikarten aus eigenen Dateien möchten.',
          '**Nutzer, die einen Kauf für alle Apple-Geräte wollen**, da laut Hersteller ein Pro-Tarif iPhone, iPad und Mac abdeckt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zur Verarbeitung auf dem Gerät und zur fehlenden Datenerhebung wurden nicht am Netzwerkverkehr geprüft.',
          '**Mac-Details.** Die Quellen sagen nicht, ob die App auf dem Mac Apple Silicon braucht.',
          '**Modellliste pro Gerät.** Welche Modelle auf einem bestimmten Gerät erscheinen, wurde nicht bestätigt.',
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
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Chat-App für lokale Modelle auf Apple-Geräten',
          },
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            'Wichtigster Unterschied': 'Führt offene Modelle über MLX auf dem Gerät aus',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffener lokaler Client für beide Smartphone-Plattformen',
          },
          {
            App: '[fullmoon](/de/power-local-llm/fullmoon-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Schlichte quelloffene MLX-Chat-App; seit Anfang 2025 ohne Release',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Localmee getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viele Gratisnutzungen bietet Localmee?',
            a: 'Laut Hersteller sind Ihre ersten 10 Nutzungen gratis; eine Nutzung ist ein Chat mit bis zu 20 Nachrichten, ein Sprachchat, eine Lektion, ein Lernset oder eine abgeschlossene Aktion. Wer vor Version 1.8 installiert hat, behält laut Support-Seite kostenlose Chats mit Llama 3.2 (1B) und Apple Intelligence.',
          },
          {
            q: 'Funktioniert Localmee ohne Internet?',
            a: 'Laut Hersteller braucht der Chat nach dem Laden der Modelle keine Verbindung. Modell-Downloads, Käufe und Wetter brauchen eine, und Spracheingabe kann online Apple-Server nutzen. PromptQuorum hat den Flugmodus nicht getestet.',
          },
          {
            q: 'Was kostet Localmee Pro?',
            a: 'Im US-App-Store kostet Pro 2,99 $ im Monat, 24,99 $ im Jahr oder 49,99 $ als Einmalkauf. Preise in Ihrem Land können abweichen; die App zeigt sie vor dem Kauf.',
          },
          {
            q: 'Wer steckt hinter Localmee?',
            a: 'Die Nutzungsbedingungen nennen „Alplantis“ als Anbieter und türkisches Recht als anwendbares Recht, und der App Store führt eine türkische Gesellschaft mit beschränkter Haftung als Verkäufer. Die Datenschutzerklärung nennt kein Land.',
          },
          {
            q: 'Was ist die neueste Version von Localmee?',
            a: 'Der App Store führt Version 1.8.1, veröffentlicht am 2. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Localmee bündelt laut Hersteller Chat auf dem Gerät, Dokumentfragen, Lektionen und bestätigte Aktionen in einer App für Apple-Geräte mit einem Pro-Tarif. Dagegen sind nur 10 Nutzungen gratis, Ollama-Modelle auf dem Mac brauchen Pro, Sprache, Wetter und Käufe kontaktieren weiterhin externe Dienste, und weder Hardware-Minimum noch Benchmark sind veröffentlicht. Testen Sie die Gratisnutzungen zuerst mit einem kleinen Modell und lesen Sie die Datenschutzerklärung, bevor Sie das Diktat einschalten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Localmee-Website](https://www.localmee.com) — Funktionen, Modelle und Preise, geprüft am 26. Dezember 2026.',
          '[Datenschutzerklärung von Localmee](https://www.localmee.com/privacy) — was auf dem Gerät bleibt und was nicht.',
          '[Nutzungsbedingungen von Localmee](https://www.localmee.com/terms) — Anbieter, anwendbares Recht und Abo-Bedingungen.',
          '[Support von Localmee](https://www.localmee.com/support) — Geräte, Modellgrößen und Grenzen.',
          '[Localmee im App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — Version 1.8.1, Preise und Datenschutz-Label.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige lokale Chat-App für iPhone, iPad und Mac.',
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App, die offene Modelle auf Apple-Geräten ausführt.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein quelloffener lokaler Client für iPhone und Android.',
          '[fullmoon-Rezension](/de/power-local-llm/fullmoon-review) — eine schlichte MLX-Chat-App unter MIT-Lizenz.',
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
    title: 'Reseña de Localmee: 10 usos gratis y luego plan Pro',
    seoTitle: 'Reseña de Localmee: descarga gratis, 10 usos gratis',
    intro: 'Localmee es una app de chat para iPhone, iPad y Mac que, según su desarrollador, ejecuta modelos abiertos en el dispositivo y sin cuenta. Esta reseña recoge su web, su política de privacidad, sus condiciones y su ficha de la App Store, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Localmee ejecuta modelos abiertos en iPhone, iPad y Mac, pero solo 10 usos son gratis; Pro cuesta $2.99 al mes o $49.99 una vez. Privacidad y límites.',
    twitterDescription: 'Localmee ejecuta modelos abiertos en iPhone, iPad y Mac, pero solo 10 usos son gratis. Precios Pro, privacidad y límites.',
    audience: 'Personas que quieren saber si Localmee funciona de verdad sin conexión en dispositivos Apple, qué es gratis, cuánto cuesta Pro y qué sigue saliendo del dispositivo.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Localmee',
    targetKeywords: [
      'reseña localmee',
      'app localmee',
      'localmee local ai chat',
      'precio localmee pro',
      'localmee ia sin conexión iphone',
      'privacidad localmee',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee (versión 1.8.1, actualizada el 2 de diciembre de 2026) es una app de chat gratuita de descargar para iPhone, iPad y Mac que, según su desarrollador, ejecuta modelos abiertos en el dispositivo; el nivel gratuito cubre solo 10 usos antes de exigir Pro.** Todo lo que se describe aquí es declaración del propio desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Localmee es gratis y funciona sin conexión?',
        answer: 'Descargar Localmee y sus modelos es gratis, pero según el desarrollador solo tus primeros 10 usos son gratuitos; después hace falta Localmee Pro. Una vez descargado un modelo, el desarrollador dice que el chat no necesita internet.',
        bullets: [
          'Pro cuesta $2.99 al mes, $24.99 al año o $49.99 una vez en la App Store de EE. UU.',
          'Las descargas de modelos, las compras y el tiempo necesitan conexión, según las preguntas frecuentes.',
          'La entrada por voz puede usar los servidores de Apple con conexión, según la política de privacidad.',
          'La ficha solo está en inglés; la página de soporte dice que las respuestas dependen del modelo.',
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
        label: 'Antes de instalar Localmee',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Localmee?',
        anchor: 'what-is-localmee',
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
            text: 'Localmee es una app de chat y estudio para iPhone, iPad y Mac que ejecuta en el dispositivo modelos abiertos descargados.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store, descargas un modelo que quepa en la memoria de tu dispositivo y chateas, preguntas sobre tus documentos o sigues lecciones; tras 10 usos gratis necesitas un plan Pro, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.8.1 salió el 2 de diciembre de 2026 según la App Store y la 1.8 el 23 de noviembre; no se aplica aviso de proyecto abandonado.',
          'Precio: descarga gratis, 10 usos gratis y luego Pro a $2.99 al mes, $24.99 al año o $49.99 una vez.',
          'Plataformas: iPhone y iPad con iOS 18.6 o posterior, Mac con macOS 14.0 o posterior, según la página de soporte.',
          'Desarrollador: las condiciones nombran a «Alplantis» y la ley turca; la App Store lista como vendedor a una sociedad limitada turca.',
          'Base: web, política de privacidad, condiciones y ficha de la App Store, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Localmee. Las afirmaciones de velocidad, calidad y privacidad que siguen son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Localmee',
        content: '**Localmee se descarga gratis, pero solo 10 usos son gratuitos y algunas funciones siguen contactando servicios externos; revisa ambas cosas antes de depender de ella.**',
        items: [
          'Lo que el título de la tienda no destaca: según la [ficha de la App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157), «your first 10 uses» son gratis, y un uso es un chat de hasta 20 mensajes, un chat de voz, una lección, un mazo de estudio o una acción completada; después hace falta Localmee Pro.',
          'Límite conocido: en Mac, la [página de soporte](https://www.localmee.com/support) dice que tus propios modelos de Ollama requieren Pro, y los modelos más grandes solo para Mac llegan a unos 20 GB.',
          'Ten cuidado: según la [política de privacidad](https://www.localmee.com/privacy), el dictado puede usar los servidores de Apple con conexión, las consultas del tiempo van a Apple Weather, las compras pasan por RevenueCat y los archivos de modelos vienen de HuggingFace.',
          'Alternativas: [Private LLM](/es/power-local-llm/private-llm-review), [Locally AI](/es/power-local-llm/locally-ai-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
          'Qué aporta esta página: el límite de usos gratis, los precios Pro y los datos del flujo de información en un solo sitio.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Localmee.',
      },
      overview: {
        id: 'what-is-localmee',
        title: '¿Qué es Localmee?',
        content: [
          '**Localmee es una app local de chat y asistente para iPhone, iPad y Mac que, según su desarrollador, ejecuta modelos de lenguaje de código abierto en el dispositivo y no necesita cuenta.** Además del chat, la web enumera lecciones y cuestionarios, preguntas sobre PDF, EPUB y archivos de Word, preguntas sobre fotos, chat de voz, recordatorios y acciones de calendario que confirmas con un toque, widgets de pantalla de inicio y más de 280 prompts listos.',
          'El desarrollador cita modelos de Google (Gemma), Alibaba (Qwen), Meta (Llama), Liquid AI, Microsoft (Phi), PrismML y otros, y un ajuste «Smart» que elige uno para cada mensaje. La app la publica Alplantis en [localmee.com](https://www.localmee.com); no hay repositorio público de código y la ficha solo está en inglés.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Localmee se instala desde la App Store, con una sola descarga para iPhone, iPad y Mac.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Localmee en la App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS y iPadOS 18.6 o posterior)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha de la App Store (macOS 14.0 o posterior, según la página de soporte)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[localmee.com](https://www.localmee.com)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            'Opción': 'Condiciones',
            'Cómo conseguirla': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'Versión revisada: 1.8.1, publicada el 2 de diciembre de 2026 según la fecha de versión de la App Store, la última actualización del proyecto en el momento de la comprobación. La descarga pesa 111.4 MB; los modelos se descargan aparte, de unos 0.6 GB a 5 GB en iPhone y iPad según la página de soporte. Pro: $2.99 al mes, $24.99 al año o $49.99 una vez en la App Store de EE. UU. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no instaló ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes dan versiones de sistema pero no memoria mínima; la app muestra los modelos que caben en tu dispositivo.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 18.6 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.0 o posterior; las fuentes leídas no mencionan Apple Silicon',
          },
          {
            Elemento: 'Lecciones y cuestionarios',
            'Qué dicen las fuentes': 'Un iPhone con 6 GB de memoria o más, un iPad o un Mac, según la web',
          },
          {
            Elemento: 'Primera descarga de modelo',
            'Qué dicen las fuentes': 'Necesita Wi-Fi u otra conexión, según el texto de la tienda',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'De unos 0.6 GB a 5 GB por modelo en iPhone y iPad; modelos solo para Mac de hasta unos 20 GB',
          },
          {
            Elemento: 'Idioma',
            'Qué dicen las fuentes': 'Ficha en inglés; mejores resultados en inglés, según las preguntas frecuentes',
          },
        ],
        note: 'No se publica RAM mínima para el chat, así que la velocidad en tu dispositivo es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede de la web, la página de soporte o el texto de la tienda; nada se ha probado.**',
        ],
        items: [
          '**Chat.** Chat de texto o voz con un modelo descargado, con subtítulos en vivo en el chat de voz en iPhone y iPad.',
          '**Documentos y fotos.** Preguntas sobre PDF, EPUB y archivos de Word, preguntas sobre fotos y lectura de texto en fotos en iPhone y iPad.',
          '**Aprender y estudiar.** Lecciones a tu nivel, una prueba corta, cuestionarios, tarjetas de estudio y diapositivas guardables como PDF.',
          '**Acciones.** Eventos de calendario, recordatorios, correos redactados y similares aparecen primero como tarjeta; según el desarrollador no se añade nada sin tu toque.',
          '**Elección inteligente de modelo.** La app revisa tu dispositivo y elige un modelo por mensaje, o lo eliges tú.',
          '**Prompts y widgets.** Más de 280 prompts, ocho paquetes listos y widgets de pantalla de inicio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, Localmee procesa el chat al 100 % en tu dispositivo con el marco MLX de Apple, y los prompts y respuestas nunca llegan a los servidores del desarrollador.** La política no lista analítica, y la etiqueta de la App Store dice que el desarrollador no recopila ningún dato de la app.',
          'La misma política indica qué sale aun así del dispositivo: la transcripción de voz puede usar los servidores de Apple con conexión, las consultas del tiempo envían tu ubicación o el lugar que nombras a Apple Weather, RevenueCat recibe un identificador de dispositivo y el recibo de compra de Apple, y HuggingFace solo recibe peticiones de archivos de modelo. La política se actualizó por última vez en noviembre de 2026 y no nombra ningún país.',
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
          '**Quienes tienen iPhone o iPad** y quieren un asistente de chat que, según el desarrollador, funciona en el dispositivo, con documentos, lecciones y recordatorios, y aceptan un límite de usos gratis.',
          '**Personas que estudian** y quieren lecciones, cuestionarios y tarjetas a partir de sus propios archivos, según el desarrollador.',
          '**Quien quiere una sola compra para todos sus dispositivos Apple**, ya que según el desarrollador un plan Pro cubre iPhone, iPad y Mac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El desarrollador no publica ninguna medición y PromptQuorum no ejecutó tareas.',
          '**Afirmaciones de privacidad.** Lo del procesamiento en el dispositivo y la ausencia de recopilación no se contrastó con el tráfico de red.',
          '**Detalles en Mac.** Las fuentes no dicen si la app necesita Apple Silicon en Mac.',
          '**Lista de modelos por dispositivo.** No se confirmó qué modelos aparecen en un dispositivo concreto.',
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
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'App de chat con modelos locales para dispositivos Apple',
          },
          {
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'Ejecuta modelos abiertos en el dispositivo con MLX',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente local de código abierto en las dos plataformas móviles',
          },
          {
            App: '[fullmoon](/es/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat MLX sencilla y de código abierto; sin versiones desde principios de 2025',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a Localmee.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuántos usos gratis ofrece Localmee?',
            a: 'Según el desarrollador, tus primeros 10 usos son gratis; un uso es un chat de hasta 20 mensajes, un chat de voz, una lección, un mazo de estudio o una acción completada. Quien instaló antes de la versión 1.8 conserva chats gratis con Llama 3.2 (1B) y Apple Intelligence, según la página de soporte.',
          },
          {
            q: '¿Funciona Localmee sin internet?',
            a: 'Según el desarrollador, una vez descargados los modelos el chat no necesita conexión. Las descargas de modelos, las compras y el tiempo sí la necesitan, y la entrada por voz puede usar los servidores de Apple con conexión. PromptQuorum no lo probó en modo avión.',
          },
          {
            q: '¿Cuánto cuesta Localmee Pro?',
            a: 'En la App Store de EE. UU., Pro cuesta $2.99 al mes, $24.99 al año o $49.99 como compra única. Los precios en tu país pueden variar; la app los muestra antes de comprar.',
          },
          {
            q: '¿Quién hace Localmee?',
            a: 'Las condiciones nombran a «Alplantis» como proveedor y la ley turca como ley aplicable, y la App Store lista como vendedor a una sociedad limitada turca. La política de privacidad no nombra ningún país.',
          },
          {
            q: '¿Cuál es la última versión de Localmee?',
            a: 'La App Store lista la versión 1.8.1, publicada el 2 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Localmee reúne, según su desarrollador, chat en el dispositivo, preguntas sobre documentos, lecciones y acciones confirmadas en una app para dispositivos Apple con un solo plan Pro. En contra, solo 10 usos son gratis, los modelos de Ollama en Mac exigen Pro, la voz, el tiempo y las compras siguen contactando servicios externos y no se publica ni requisito de hardware ni medición. Prueba los usos gratis con un modelo pequeño y lee la política de privacidad antes de activar el dictado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Localmee](https://www.localmee.com) — funciones, modelos y precios, comprobado el 26 de diciembre de 2026.',
          '[Política de privacidad de Localmee](https://www.localmee.com/privacy) — qué se queda en el dispositivo y qué no.',
          '[Condiciones de Localmee](https://www.localmee.com/terms) — proveedor, ley aplicable y condiciones de suscripción.',
          '[Soporte de Localmee](https://www.localmee.com/support) — dispositivos, tamaños de modelo y límites.',
          '[Localmee en la App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — versión 1.8.1, precios y etiqueta de privacidad.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de chat local de pago para iPhone, iPad y Mac.',
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita que ejecuta modelos abiertos en dispositivos Apple.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente local de código abierto para iPhone y Android.',
          '[Reseña de fullmoon](/es/power-local-llm/fullmoon-review) — una app de chat MLX sencilla con licencia MIT.',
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
    title: 'Avis Localmee : 10 usages gratuits, puis abonnement Pro',
    seoTitle: 'Avis Localmee : gratuit à installer, 10 usages gratuits',
    intro: 'Localmee est une application de chat pour iPhone, iPad et Mac qui, selon son éditeur, exécute des modèles ouverts sur l’appareil, sans compte. Cet avis reprend son site, sa politique de confidentialité, ses conditions et sa fiche App Store, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Localmee exécute des modèles ouverts sur iPhone, iPad et Mac, mais seuls 10 usages sont gratuits ; Pro coûte $2.99 par mois. Confidentialité et limites.',
    twitterDescription: 'Localmee exécute des modèles ouverts sur iPhone, iPad et Mac, mais seuls 10 usages sont gratuits. Tarifs Pro, confidentialité, limites.',
    audience: 'Les personnes qui veulent savoir si Localmee fonctionne vraiment hors ligne sur les appareils Apple, ce qui est gratuit, ce que coûte Pro et ce qui quitte tout de même l’appareil.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Localmee',
    targetKeywords: [
      'avis localmee',
      'application localmee',
      'localmee local ai chat',
      'prix localmee pro',
      'localmee ia hors ligne iphone',
      'confidentialité localmee',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee (version 1.8.1, mise à jour le 2 décembre 2026) est une application de chat gratuite à télécharger pour iPhone, iPad et Mac qui, selon son éditeur, exécute des modèles ouverts sur l’appareil ; l’offre gratuite ne couvre que 10 usages avant de réclamer Pro.** Tout ce qui est décrit ici est une déclaration de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'Localmee est-elle gratuite et fonctionne-t-elle hors ligne ?',
        answer: 'Télécharger Localmee et ses modèles est gratuit, mais selon l’éditeur seuls vos 10 premiers usages sont gratuits ; ensuite, Localmee Pro est nécessaire. Une fois un modèle téléchargé, l’éditeur affirme que le chat n’a pas besoin d’Internet.',
        bullets: [
          'Pro coûte $2.99 par mois, $24.99 par an ou $49.99 en une fois sur l’App Store américain.',
          'Les téléchargements de modèles, les achats et la météo exigent une connexion, d’après la FAQ.',
          'La saisie vocale peut utiliser les serveurs d’Apple en ligne, d’après la politique de confidentialité.',
          'La fiche n’existe qu’en anglais ; la page d’assistance précise que les réponses dépendent du modèle.',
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
        label: 'Avant d’installer Localmee',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Localmee ?',
        anchor: 'what-is-localmee',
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
            text: 'Localmee est une application de chat et d’étude pour iPhone, iPad et Mac qui exécute sur l’appareil des modèles ouverts téléchargés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, téléchargez un modèle adapté à la mémoire de votre appareil, puis discutez, interrogez vos documents ou suivez des leçons ; après 10 usages gratuits, un abonnement Pro est nécessaire, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 1.8.1 est sortie le 2 décembre 2026 d’après l’App Store et la 1.8 le 23 novembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : gratuit à télécharger, 10 usages gratuits, puis Pro à $2.99 par mois, $24.99 par an ou $49.99 en une fois.',
          'Plateformes : iPhone et iPad sous iOS 18.6 ou plus récent, Mac sous macOS 14.0 ou plus récent, d’après la page d’assistance.',
          'Éditeur : les conditions nomment « Alplantis » et le droit turc ; l’App Store indique une société à responsabilité limitée turque comme vendeur.',
          'Base : site, politique de confidentialité, conditions et fiche App Store, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Localmee. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Localmee',
        content: '**Localmee se télécharge gratuitement, mais seuls 10 usages sont gratuits et certaines fonctions contactent encore des services externes ; vérifiez les deux avant de vous y fier.**',
        items: [
          'Ce que le titre de la boutique ne met pas en avant : selon la [fiche App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157), « your first 10 uses » sont gratuits, et un usage correspond à un chat de 20 messages au plus, un chat vocal, une leçon, un jeu de révision ou une action terminée ; ensuite, Localmee Pro est nécessaire.',
          'Limite connue : sur Mac, la [page d’assistance](https://www.localmee.com/support) indique que vos propres modèles Ollama exigent Pro, et que les plus gros modèles réservés au Mac atteignent environ 20 Go.',
          'À surveiller : selon la [politique de confidentialité](https://www.localmee.com/privacy), la dictée peut utiliser les serveurs d’Apple en ligne, les requêtes météo vont à Apple Weather, les achats passent par RevenueCat et les fichiers de modèles viennent de HuggingFace.',
          'Alternatives : [Private LLM](/fr/power-local-llm/private-llm-review), [Locally AI](/fr/power-local-llm/locally-ai-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
          'Ce que cette page apporte : la limite d’usages gratuits, les prix Pro et les flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Localmee.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'Qu’est-ce que Localmee ?',
        content: [
          '**Localmee est une application locale de chat et d’assistant pour iPhone, iPad et Mac qui, selon son éditeur, exécute des modèles de langage open source sur l’appareil et ne demande aucun compte.** Outre le chat, le site énumère des leçons et quiz, des questions sur des PDF, EPUB et fichiers Word, des questions sur des photos, un chat vocal, des rappels et actions de calendrier que vous confirmez d’un toucher, des widgets d’écran d’accueil et plus de 280 prompts prêts à l’emploi.',
          'L’éditeur cite des modèles de Google (Gemma), Alibaba (Qwen), Meta (Llama), Liquid AI, Microsoft (Phi), PrismML et d’autres, ainsi qu’un réglage « Smart » qui en choisit un pour chaque message. L’application est publiée par Alplantis sur [localmee.com](https://www.localmee.com) ; il n’existe pas de dépôt de code public et la fiche n’est qu’en anglais.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Localmee s’installe depuis l’App Store, avec un seul téléchargement pour iPhone, iPad et Mac.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Localmee sur l’App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS et iPadOS 18.6 ou plus récent)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'La même fiche App Store (macOS 14.0 ou plus récent, d’après la page d’assistance)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[localmee.com](https://www.localmee.com)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'Version examinée : 1.8.1, publiée le 2 décembre 2026 d’après la date de version de l’App Store, dernière mise à jour du projet au moment de la vérification. Le téléchargement pèse 111.4 Mo ; les modèles se téléchargent à part, d’environ 0.6 Go à 5 Go sur iPhone et iPad d’après la page d’assistance. Pro : $2.99 par mois, $24.99 par an ou $49.99 en une fois sur l’App Store américain. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a ni installé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources donnent des versions de système mais pas de mémoire minimale ; l’application affiche les modèles adaptés à votre appareil.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 18.6 ou plus récent',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou plus récent ; Apple Silicon n’est pas mentionné dans les sources lues',
          },
          {
            'Élément': 'Leçons et quiz',
            'Ce que disent les sources': 'Un iPhone avec 6 Go de mémoire ou plus, un iPad ou un Mac, selon le site',
          },
          {
            'Élément': 'Premier téléchargement de modèle',
            'Ce que disent les sources': 'Nécessite le Wi-Fi ou une autre connexion, selon le texte de la boutique',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'D’environ 0.6 Go à 5 Go par modèle sur iPhone et iPad ; modèles réservés au Mac jusqu’à environ 20 Go',
          },
          {
            'Élément': 'Langue',
            'Ce que disent les sources': 'Fiche en anglais ; meilleurs résultats en anglais, d’après la FAQ',
          },
        ],
        note: 'Aucune RAM minimale n’est publiée pour le chat ; la vitesse sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient du site, de la page d’assistance ou du texte de la boutique ; rien n’a été testé.**',
        ],
        items: [
          '**Chat.** Chat texte ou vocal avec un modèle téléchargé, avec sous-titres en direct pour le chat vocal sur iPhone et iPad.',
          '**Documents et photos.** Questions sur des PDF, EPUB et fichiers Word, questions sur des photos et lecture de texte dans les photos sur iPhone et iPad.',
          '**Apprendre et étudier.** Leçons à votre niveau, un court test, des quiz, des fiches et des diapositives enregistrables en PDF.',
          '**Actions.** Événements de calendrier, rappels, e-mails rédigés et éléments similaires s’affichent d’abord sous forme de carte ; selon l’éditeur, rien n’est ajouté sans votre appui.',
          '**Choix intelligent du modèle.** L’application examine votre appareil et choisit un modèle par message, ou vous le choisissez vous-même.',
          '**Prompts et widgets.** Plus de 280 prompts, huit packs prêts à l’emploi et widgets d’écran d’accueil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, Localmee traite le chat à 100 % sur votre appareil avec le framework MLX d’Apple, et les prompts et réponses n’atteignent jamais les serveurs de l’éditeur.** La politique ne mentionne aucune analyse, et l’étiquette de l’App Store indique que le développeur ne collecte aucune donnée via l’application.',
          'La même politique précise ce qui quitte tout de même l’appareil : la transcription vocale peut utiliser les serveurs d’Apple en ligne, les requêtes météo envoient votre position ou le lieu que vous nommez à Apple Weather, RevenueCat reçoit un identifiant d’appareil et le reçu d’achat Apple, et HuggingFace ne reçoit que des demandes de fichiers de modèle. La politique a été mise à jour pour la dernière fois en novembre 2026 et ne nomme aucun pays.',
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
          '**Les utilisateurs d’iPhone et d’iPad** qui veulent un assistant de chat qui, selon l’éditeur, fonctionne sur l’appareil, avec documents, leçons et rappels, et acceptent une limite d’usages gratuits.',
          '**Les personnes qui étudient** et veulent des leçons, quiz et fiches à partir de leurs propres fichiers, selon l’éditeur.',
          '**Ceux qui veulent un seul achat pour tous leurs appareils Apple**, puisque selon l’éditeur un abonnement Pro couvre iPhone, iPad et Mac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Déclarations de confidentialité.** Le traitement sur l’appareil et l’absence de collecte n’ont pas été vérifiés sur le trafic réseau.',
          '**Détails sur Mac.** Les sources ne disent pas si l’application exige Apple Silicon sur Mac.',
          '**Liste de modèles par appareil.** Les modèles proposés sur un appareil donné n’ont pas été confirmés.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence clé': 'Application de chat à modèles locaux pour appareils Apple',
          },
          {
            Application: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'Exécute des modèles ouverts sur l’appareil via MLX',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Client local open source sur les deux plateformes mobiles',
          },
          {
            Application: '[fullmoon](/fr/power-local-llm/fullmoon-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Application de chat MLX simple et open source ; aucune version depuis début 2025',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à Localmee.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien d’usages gratuits Localmee offre-t-elle ?',
            a: 'Selon l’éditeur, vos 10 premiers usages sont gratuits ; un usage correspond à un chat de 20 messages au plus, un chat vocal, une leçon, un jeu de révision ou une action terminée. Ceux qui ont installé avant la version 1.8 gardent des chats gratuits avec Llama 3.2 (1B) et Apple Intelligence, d’après la page d’assistance.',
          },
          {
            q: 'Localmee fonctionne-t-elle sans Internet ?',
            a: 'Selon l’éditeur, une fois les modèles téléchargés, le chat n’exige aucune connexion. Les téléchargements de modèles, les achats et la météo en exigent une, et la saisie vocale peut utiliser les serveurs d’Apple en ligne. PromptQuorum ne l’a pas testée en mode avion.',
          },
          {
            q: 'Combien coûte Localmee Pro ?',
            a: 'Sur l’App Store américain, Pro coûte $2.99 par mois, $24.99 par an ou $49.99 en achat unique. Les prix dans votre pays peuvent différer ; l’application les affiche avant l’achat.',
          },
          {
            q: 'Qui édite Localmee ?',
            a: 'Les conditions nomment « Alplantis » comme prestataire et le droit turc comme droit applicable, et l’App Store indique une société à responsabilité limitée turque comme vendeur. La politique de confidentialité ne nomme aucun pays.',
          },
          {
            q: 'Quelle est la dernière version de Localmee ?',
            a: 'L’App Store affiche la version 1.8.1, publiée le 2 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Localmee réunit, selon son éditeur, chat sur l’appareil, questions sur documents, leçons et actions confirmées dans une application pour appareils Apple avec un seul abonnement Pro. En contrepartie, seuls 10 usages sont gratuits, les modèles Ollama sur Mac exigent Pro, la voix, la météo et les achats contactent encore des services externes, et ni configuration minimale ni benchmark ne sont publiés. Essayez les usages gratuits avec un petit modèle et lisez la politique de confidentialité avant d’activer la dictée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Localmee](https://www.localmee.com) — fonctions, modèles et prix, vérifié le 26 décembre 2026.',
          '[Politique de confidentialité de Localmee](https://www.localmee.com/privacy) — ce qui reste sur l’appareil et ce qui en sort.',
          '[Conditions de Localmee](https://www.localmee.com/terms) — prestataire, droit applicable et conditions d’abonnement.',
          '[Assistance Localmee](https://www.localmee.com/support) — appareils, tailles de modèles et limites.',
          '[Localmee sur l’App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — version 1.8.1, prix et étiquette de confidentialité.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Private LLM](/fr/power-local-llm/private-llm-review) — une application de chat local payante pour iPhone, iPad et Mac.',
          '[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une application gratuite qui exécute des modèles ouverts sur appareils Apple.',
          '[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client local open source pour iPhone et Android.',
          '[Avis sur fullmoon](/fr/power-local-llm/fullmoon-review) — une application de chat MLX simple sous licence MIT.',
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
    title: 'Localmeeレビュー：無料は10回まで、その後はProプラン',
    seoTitle: 'Localmeeレビュー：無料は10回まで、その後はPro',
    intro: 'LocalmeeはiPhone・iPad・Mac向けのチャットアプリで、開発元によるとアカウント不要でオープンモデルを端末上で実行します。本レビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、App Storeの掲載内容に基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'LocalmeeはiPhone・iPad・Macでオープンモデルを実行しますが、無料は10回まで。Proは月$2.99または買い切り$49.99。プライバシーと制限を解説します。',
    twitterDescription: 'LocalmeeはiPhone・iPad・Macでオープンモデルを実行しますが、無料は10回まで。Proの価格、プライバシー、制限を解説します。',
    audience: 'AppleデバイスでLocalmeeが本当にオフラインで動くか、何が無料か、Proはいくらか、それでも端末の外へ出るものは何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Localmee レビュー',
    targetKeywords: [
      'localmee レビュー',
      'localmee アプリ',
      'localmee local ai chat',
      'localmee pro 料金',
      'localmee オフライン ai iphone',
      'localmee プライバシー',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee（バージョン1.8.1、2026年12月2日更新）は、無料でダウンロードできるiPhone・iPad・Mac向けチャットアプリで、開発元によるとオープンモデルを端末上で実行します。無料枠は10回までで、その後はProが必要です。** ここに書いた動作はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Localmeeは無料で、オフラインで使えますか？',
        answer: 'Localmeeとモデルのダウンロードは無料ですが、開発元によると無料なのは最初の10回の利用だけで、その後はLocalmee Proが必要です。モデルをダウンロードした後は、開発元によればチャットにインターネット接続は不要です。',
        bullets: [
          'ProはUS App Storeで月額$2.99、年額$24.99、買い切り$49.99です。',
          'モデルのダウンロード、購入、天気にはFAQによると接続が必要です。',
          '音声入力は、プライバシーポリシーによるとオンライン時にAppleのサーバーを使うことがあります。',
          '掲載内容は英語のみで、サポートページは回答の質がモデルによると述べています。',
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
        label: 'Localmeeをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Localmeeとは',
        anchor: 'what-is-localmee',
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
            text: 'LocalmeeはiPhone・iPad・Mac向けのチャット・学習アプリで、ダウンロードしたオープンモデルを端末上で実行します。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールし、端末のメモリに合うモデルをダウンロードして、チャット、書類への質問、レッスンに使います。開発元によると、無料の10回を超えるとProプランが必要です。',
          },
        ],
        items: [
          '保守状況：バージョン1.8.1はApp Storeによると2026年12月2日、1.8は11月23日に公開されており、更新停止の警告は該当しません。',
          '料金：ダウンロード無料、無料利用10回、その後のProは月額$2.99、年額$24.99、買い切り$49.99です。',
          '対応環境：サポートページによると、iPhoneとiPadはiOS 18.6以降、MacはmacOS 14.0以降です。',
          '開発元：利用規約は「Alplantis」とトルコ法を挙げ、App Storeはトルコの有限会社を販売者としています。',
          '根拠：公式サイト、プライバシーポリシー、利用規約、App Storeの掲載内容（2026年12月26日確認）。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはLocalmeeをインストール・実行・計測していません。以下の速度・品質・プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Localmeeをインストールする前に',
        content: '**Localmeeはダウンロード無料ですが、無料なのは10回の利用だけで、一部の機能は今も外部サービスに接続します。頼る前に両方を確認してください。**',
        items: [
          'ストアの名称が前面に出していない点：[App Storeの掲載](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157)によると「your first 10 uses」が無料で、1回の利用とは20メッセージまでのチャット1回、音声チャット1回、レッスン1回、学習デッキ1つ、または完了したアクション1つです。その後はLocalmee Proが必要です。',
          '既知の制限：Macでは、[サポートページ](https://www.localmee.com/support)によると自分のOllamaモデルの利用にProが必要で、Mac専用の大きなモデルは約20GBに達します。',
          '注意点：[プライバシーポリシー](https://www.localmee.com/privacy)によると、音声入力はオンライン時にAppleのサーバーを使うことがあり、天気の取得はApple Weatherへ、購入はRevenueCatを通り、モデルファイルはHuggingFaceから届きます。',
          '代替候補：[Private LLM](/ja/power-local-llm/private-llm-review)、[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)。',
          'このページで分かること：無料利用の上限、Proの料金、データの流れを1か所にまとめています。',
        ],
        note: '2026年12月26日に確認しました。PromptQuorumはLocalmeeをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'Localmeeとは',
        content: [
          '**LocalmeeはiPhone・iPad・Mac向けのローカルチャット・アシスタントアプリで、開発元によるとオープンソースの言語モデルを端末上で実行し、アカウントは不要です。** チャットのほか、公式サイトにはレッスンとクイズ、PDF・EPUB・Wordファイルへの質問、写真への質問、音声チャット、タップで確定するリマインダーとカレンダー操作、ホーム画面ウィジェット、280以上のプロンプトが挙げられています。',
          '開発元はGoogle（Gemma）、Alibaba（Qwen）、Meta（Llama）、Liquid AI、Microsoft（Phi）、PrismMLなどのモデルと、メッセージごとにモデルを選ぶ「Smart」設定を挙げています。アプリは[localmee.com](https://www.localmee.com)でAlplantisが公開しており、公開ソースリポジトリはなく、掲載内容は英語のみです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LocalmeeはApp Storeからインストールします。iPhone・iPad・Mac共通のダウンロードです。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App StoreのLocalmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157)（iOS・iPadOS 18.6以降）',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じApp Storeの掲載（サポートページによるとmacOS 14.0以降）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[localmee.com](https://www.localmee.com)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: '確認したバージョン：1.8.1。App Storeのバージョン日付によると2026年12月2日に公開されており、確認時点での最新のアップストリーム更新です。ダウンロードサイズは111.4MBで、モデルは別途ダウンロードします（サポートページによるとiPhone・iPadで約0.6〜5GB）。Pro：US App Storeで月額$2.99、年額$24.99、買い切り$49.99。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをインストールも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源にはOSのバージョンはありますが最小メモリの記載はなく、アプリが端末に合うモデルを表示します。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': 'iOSまたはiPadOS 18.6以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降。確認した情報源にApple Siliconへの言及はありません',
          },
          {
            '項目': 'レッスンとクイズ',
            '情報源の記載': '公式サイトによると、メモリ6GB以上のiPhone、iPad、またはMac',
          },
          {
            '項目': '最初のモデルダウンロード',
            '情報源の記載': 'ストアの説明によるとWi-Fiなどの接続が必要',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': 'iPhone・iPadでは1モデルあたり約0.6〜5GB、Mac専用モデルは最大約20GB',
          },
          {
            '項目': '言語',
            '情報源の記載': '掲載は英語。FAQによると英語で最も良い結果',
          },
        ],
        note: 'チャットに必要な最小RAMは公開されていないため、お使いの端末での速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、サポートページ、ストアの説明にある内容で、テストはしていません。**',
        ],
        items: [
          '**チャット。** ダウンロードしたモデルとのテキストまたは音声チャット。iPhoneとiPadの音声チャットにはライブ字幕があります。',
          '**書類と写真。** PDF・EPUB・Wordファイルへの質問、写真への質問、iPhoneとiPadでの写真内テキストの読み取り。',
          '**学習。** 自分のレベルに合わせたレッスン、短いテスト、クイズ、フラッシュカード、PDFで保存できるスライド。',
          '**アクション。** カレンダーの予定、リマインダー、メール下書きなどはまずカードで表示され、開発元によるとタップするまで何も追加されません。',
          '**スマートなモデル選択。** 端末を確認してメッセージごとにモデルを選びます。自分で選ぶこともできます。',
          '**プロンプトとウィジェット。** 280以上のプロンプト、8つのパッケージ、ホーム画面ウィジェット。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、LocalmeeはチャットをAppleのMLXフレームワークで端末上100%処理し、プロンプトと回答が開発元のサーバーに届くことはありません。** ポリシーに分析の記載はなく、App Storeのラベルは開発元がアプリからデータを収集しないとしています。',
          '同じポリシーは、それでも端末の外へ出るものを挙げています。音声の文字起こしはオンライン時にAppleのサーバーを使うことがあり、天気の取得では位置情報または指定した場所がApple Weatherに送られ、RevenueCatは端末識別子とAppleの購入レシートを受け取り、HuggingFaceが受け取るのはモデルファイルの要求だけです。ポリシーの最終更新は2026年11月で、国名は記載されていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneやiPadを使う人**で、書類、レッスン、リマインダーに対応し、開発元によると端末上で動作するチャットアシスタントがほしく、無料枠の上限を受け入れられる人。',
          '**学習中の人**で、開発元によると自分のファイルからレッスン、クイズ、フラッシュカードを作りたい人。',
          '**Apple機器でまとめて1回の購入にしたい人**。開発元によると、Proプラン1つでiPhone・iPad・Macをカバーします。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 開発元はベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの記述。** 端末内処理とデータ非収集の主張は、ネットワーク通信と照合していません。',
          '**Macの詳細。** 情報源には、MacでApple Siliconが必要かどうかの記載がありません。',
          '**端末ごとのモデル一覧。** 特定の端末でどのモデルが表示されるかは確認していません。',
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
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': 'Apple機器向けのローカルモデル対応チャットアプリ',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'MLXでオープンモデルを端末上で実行',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応環境': 'iPhone、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '両方のスマホ向けのオープンソースのローカルクライアント',
          },
          {
            'アプリ': '[fullmoon](/ja/power-local-llm/fullmoon-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'シンプルなオープンソースのMLXチャットアプリ。2025年初頭以降リリースなし',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応環境は各アプリの掲載ページで確認してください。Localmeeとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Localmeeの無料利用は何回ですか？',
            a: '開発元によると最初の10回が無料で、1回とは20メッセージまでのチャット1回、音声チャット1回、レッスン1回、学習デッキ1つ、または完了したアクション1つです。バージョン1.8より前にインストールした人は、サポートページによるとLlama 3.2（1B）とApple Intelligenceでの無料チャットを引き続き使えます。',
          },
          {
            q: 'Localmeeはインターネットなしで使えますか？',
            a: '開発元によると、モデルをダウンロードした後はチャットに接続が不要です。モデルのダウンロード、購入、天気には接続が必要で、音声入力はオンライン時にAppleのサーバーを使うことがあります。機内モードでの動作はPromptQuorumでは確認していません。',
          },
          {
            q: 'Localmee Proの料金は？',
            a: 'US App Storeでは、Proは月額$2.99、年額$24.99、買い切り$49.99です。お住まいの国の価格は異なる場合があり、アプリが購入前に表示します。',
          },
          {
            q: 'Localmeeを作っているのは誰ですか？',
            a: '利用規約は「Alplantis」をサービス提供者、準拠法をトルコ法としており、App Storeはトルコの有限会社を販売者としています。プライバシーポリシーに国名の記載はありません。',
          },
          {
            q: 'Localmeeの最新バージョンは？',
            a: 'App Storeに掲載されているのはバージョン1.8.1で、2026年12月2日に公開されました。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: '開発元によると、Localmeeは端末内チャット、書類への質問、レッスン、確認付きアクションを、Proプラン1つのAppleデバイス向けアプリにまとめています。一方で、無料は10回まで、MacのOllamaモデルにはPro、音声・天気・購入は外部サービスに接続し、必要ハードウェアもベンチマークも公開されていません。まず小さなモデルで無料枠を試し、音声入力を有効にする前にプライバシーポリシーを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Localmee公式サイト](https://www.localmee.com) — 機能、モデル、価格（2026年12月26日確認）。',
          '[Localmeeのプライバシーポリシー](https://www.localmee.com/privacy) — 端末に残るものと残らないもの。',
          '[Localmeeの利用規約](https://www.localmee.com/terms) — 提供者、準拠法、サブスクリプション条件。',
          '[Localmeeサポート](https://www.localmee.com/support) — 対応端末、モデルサイズ、制限。',
          '[App StoreのLocalmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — バージョン1.8.1、価格、プライバシーラベル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iPhone・iPad・Mac向けの有料ローカルチャットアプリ。',
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — Apple機器でオープンモデルを実行する無料アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けのオープンソースのローカルクライアント。',
          '[fullmoonレビュー](/ja/power-local-llm/fullmoon-review) — MITライセンスのシンプルなMLXチャットアプリ。',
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
    title: 'Review do Localmee: 10 usos grátis e depois plano Pro',
    seoTitle: 'Review do Localmee: baixe grátis, 10 usos grátis',
    intro: 'O Localmee é um app de chat para iPhone, iPad e Mac que, segundo o desenvolvedor, executa modelos abertos no próprio aparelho, sem conta. Este review reflete o site, a política de privacidade, os termos e a página da App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Localmee executa modelos abertos no iPhone, iPad e Mac, mas só 10 usos são grátis; o Pro custa $2.99 por mês. Privacidade, limites e detalhes do Mac.',
    twitterDescription: 'O Localmee executa modelos abertos no iPhone, iPad e Mac, mas só 10 usos são grátis. Preços do Pro, privacidade e limites.',
    audience: 'Pessoas que querem saber se o Localmee funciona mesmo offline em aparelhos Apple, o que é grátis, quanto custa o Pro e o que ainda sai do aparelho.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'review do Localmee',
    targetKeywords: [
      'review localmee',
      'app localmee',
      'localmee local ai chat',
      'preço localmee pro',
      'localmee ia offline iphone',
      'privacidade localmee',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**O Localmee (versão 1.8.1, atualizada em 2 de dezembro de 2026) é um app de chat gratuito para baixar no iPhone, iPad e Mac que, segundo o desenvolvedor, executa modelos abertos no aparelho; o nível grátis cobre só 10 usos antes de exigir o Pro.** Tudo o que se descreve aqui é declaração do próprio desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O Localmee é grátis e funciona offline?',
        answer: 'Baixar o Localmee e seus modelos é grátis, mas, segundo o desenvolvedor, só os seus primeiros 10 usos são gratuitos; depois é preciso o Localmee Pro. Com um modelo baixado, o desenvolvedor diz que o chat não precisa de internet.',
        bullets: [
          'O Pro custa $2.99 por mês, $24.99 por ano ou $49.99 uma vez na App Store dos EUA.',
          'Downloads de modelos, compras e previsão do tempo precisam de conexão, segundo a FAQ.',
          'A entrada de voz pode usar os servidores da Apple quando online, segundo a política de privacidade.',
          'A página só existe em inglês; a página de suporte diz que as respostas dependem do modelo.',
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
        label: 'Antes de instalar o Localmee',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Localmee?',
        anchor: 'what-is-localmee',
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
            text: 'O Localmee é um app de chat e estudo para iPhone, iPad e Mac que executa no aparelho modelos abertos baixados.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela App Store, baixa um modelo que caiba na memória do aparelho e conversa, pergunta sobre seus documentos ou faz lições; depois de 10 usos grátis, precisa de um plano Pro, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a versão 1.8.1 saiu em 2 de dezembro de 2026 segundo a App Store e a 1.8 em 23 de novembro; não vale aviso de projeto abandonado.',
          'Preço: download grátis, 10 usos grátis e depois Pro a $2.99 por mês, $24.99 por ano ou $49.99 uma vez.',
          'Plataformas: iPhone e iPad com iOS 18.6 ou superior, Mac com macOS 14.0 ou superior, segundo a página de suporte.',
          'Desenvolvedor: os termos citam a «Alplantis» e a lei turca; a App Store lista uma sociedade limitada turca como vendedora.',
          'Base: site, política de privacidade, termos e página da App Store, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Localmee. As afirmações de velocidade, qualidade e privacidade abaixo são as do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Localmee',
        content: '**O Localmee é grátis para baixar, mas só 10 usos são gratuitos e alguns recursos ainda contatam serviços externos; confira os dois pontos antes de depender dele.**',
        items: [
          'O que o título da loja não destaca: segundo a [página da App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157), «your first 10 uses» são grátis, e um uso é um chat de até 20 mensagens, um chat de voz, uma lição, um baralho de estudo ou uma ação concluída; depois é preciso o Localmee Pro.',
          'Limite conhecido: no Mac, a [página de suporte](https://www.localmee.com/support) diz que seus próprios modelos do Ollama exigem o Pro, e os modelos maiores só para Mac chegam a cerca de 20 GB.',
          'Cuidado: segundo a [política de privacidade](https://www.localmee.com/privacy), o ditado pode usar servidores da Apple quando online, as consultas de previsão do tempo vão para o Apple Weather, as compras passam pelo RevenueCat e os arquivos de modelo vêm do HuggingFace.',
          'Alternativas: [Private LLM](/pt/power-local-llm/private-llm-review), [Locally AI](/pt/power-local-llm/locally-ai-review) ou [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
          'O que esta página acrescenta: o limite de usos grátis, os preços do Pro e o fluxo de dados reunidos num só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Localmee.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'O que é o Localmee?',
        content: [
          '**O Localmee é um app local de chat e assistente para iPhone, iPad e Mac que, segundo o desenvolvedor, executa modelos de linguagem de código aberto no aparelho e dispensa conta.** Além do chat, o site lista lições e quizzes, perguntas sobre PDFs, EPUBs e arquivos Word, perguntas sobre fotos, chat de voz, lembretes e ações de calendário que você confirma com um toque, widgets da tela inicial e mais de 280 prompts prontos.',
          'O desenvolvedor cita modelos do Google (Gemma), Alibaba (Qwen), Meta (Llama), Liquid AI, Microsoft (Phi), PrismML e outros, e um ajuste «Smart» que escolhe um para cada mensagem. O app é publicado pela Alplantis em [localmee.com](https://www.localmee.com); não há repositório público de código e a página só existe em inglês.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Localmee é instalado pela App Store, com um único download para iPhone, iPad e Mac.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Localmee na App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS e iPadOS 18.6 ou superior)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'A mesma página da App Store (macOS 14.0 ou superior, segundo a página de suporte)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[localmee.com](https://www.localmee.com)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            'Opção': 'Termos',
            'Como obter': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'Versão analisada: 1.8.1, publicada em 2 de dezembro de 2026 segundo a data de versão da App Store, a atualização mais recente do projeto no momento da verificação. O download tem 111.4 MB; os modelos são baixados à parte, de cerca de 0.6 GB a 5 GB no iPhone e iPad segundo a página de suporte. Pro: $2.99 por mês, $24.99 por ano ou $49.99 uma vez na App Store dos EUA. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não instalou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes dão versões de sistema, mas não memória mínima; o app mostra os modelos que cabem no seu aparelho.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS ou iPadOS 18.6 ou superior',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 14.0 ou superior; as fontes lidas não mencionam Apple Silicon',
          },
          {
            Item: 'Lições e quizzes',
            'O que as fontes dizem': 'Um iPhone com 6 GB de memória ou mais, um iPad ou um Mac, segundo o site',
          },
          {
            Item: 'Primeiro download de modelo',
            'O que as fontes dizem': 'Precisa de Wi-Fi ou outra conexão, segundo o texto da loja',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'De cerca de 0.6 GB a 5 GB por modelo no iPhone e iPad; modelos só para Mac de até cerca de 20 GB',
          },
          {
            Item: 'Idioma',
            'O que as fontes dizem': 'Página em inglês; melhores resultados em inglês, segundo a FAQ',
          },
        ],
        note: 'Não há RAM mínima publicada para o chat, então a velocidade no seu aparelho é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, da página de suporte ou do texto da loja; nada foi testado.**',
        ],
        items: [
          '**Chat.** Chat de texto ou voz com um modelo baixado, com legendas ao vivo no chat de voz no iPhone e iPad.',
          '**Documentos e fotos.** Perguntas sobre PDFs, EPUBs e arquivos Word, perguntas sobre fotos e leitura de texto em fotos no iPhone e iPad.',
          '**Aprender e estudar.** Lições no seu nível, um teste curto, quizzes, flashcards e slides que podem ser salvos em PDF.',
          '**Ações.** Eventos de calendário, lembretes, e-mails redigidos e itens parecidos aparecem primeiro como cartão; segundo o desenvolvedor, nada é adicionado sem o seu toque.',
          '**Escolha inteligente de modelo.** O app verifica seu aparelho e escolhe um modelo por mensagem, ou você escolhe.',
          '**Prompts e widgets.** Mais de 280 prompts, oito pacotes prontos e widgets da tela inicial.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo sua política de privacidade, o Localmee processa o chat 100% no seu aparelho com o framework MLX da Apple, e prompts e respostas nunca chegam aos servidores do desenvolvedor.** A política não lista análises, e o selo da App Store diz que o desenvolvedor não coleta nenhum dado do app.',
          'A mesma política diz o que ainda sai do aparelho: a transcrição de voz pode usar servidores da Apple quando online, as consultas de previsão do tempo enviam sua localização ou o local que você cita ao Apple Weather, o RevenueCat recebe um identificador de dispositivo e o recibo de compra da Apple, e o HuggingFace recebe apenas pedidos de arquivos de modelo. A política foi atualizada pela última vez em novembro de 2026 e não cita nenhum país.',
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
          '**Quem tem iPhone ou iPad** e quer um assistente de chat que, segundo o desenvolvedor, roda no dispositivo, com documentos, lições e lembretes, e aceita um limite de usos grátis.',
          '**Pessoas que estudam** e querem lições, quizzes e flashcards a partir dos próprios arquivos, segundo o desenvolvedor.',
          '**Quem quer uma única compra para todos os aparelhos Apple**, já que, segundo o desenvolvedor, um plano Pro cobre iPhone, iPad e Mac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O desenvolvedor não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Afirmações de privacidade.** O processamento no aparelho e a ausência de coleta não foram conferidos no tráfego de rede.',
          '**Detalhes no Mac.** As fontes não dizem se o app exige Apple Silicon no Mac.',
          '**Lista de modelos por aparelho.** Não foi confirmado quais modelos aparecem em um aparelho específico.',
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
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'App de chat com modelos locais para aparelhos Apple',
          },
          {
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'Executa modelos abertos no aparelho via MLX',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente local de código aberto nas duas plataformas móveis',
          },
          {
            App: '[fullmoon](/pt/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de chat MLX simples e de código aberto; sem lançamentos desde o início de 2025',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o Localmee.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quantos usos grátis o Localmee oferece?',
            a: 'Segundo o desenvolvedor, seus primeiros 10 usos são grátis; um uso é um chat de até 20 mensagens, um chat de voz, uma lição, um baralho de estudo ou uma ação concluída. Quem instalou antes da versão 1.8 mantém chats grátis com o Llama 3.2 (1B) e o Apple Intelligence, segundo a página de suporte.',
          },
          {
            q: 'O Localmee funciona sem internet?',
            a: 'Segundo o desenvolvedor, depois de baixados os modelos o chat não precisa de conexão. Downloads de modelos, compras e previsão do tempo precisam, e a entrada de voz pode usar servidores da Apple quando online. A PromptQuorum não testou no modo avião.',
          },
          {
            q: 'Quanto custa o Localmee Pro?',
            a: 'Na App Store dos EUA, o Pro custa $2.99 por mês, $24.99 por ano ou $49.99 em compra única. Os preços no seu país podem variar; o app os mostra antes da compra.',
          },
          {
            q: 'Quem faz o Localmee?',
            a: 'Os termos citam a «Alplantis» como prestadora e a lei turca como lei aplicável, e a App Store lista uma sociedade limitada turca como vendedora. A política de privacidade não cita nenhum país.',
          },
          {
            q: 'Qual é a versão mais recente do Localmee?',
            a: 'A App Store lista a versão 1.8.1, publicada em 2 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Localmee reúne, segundo o desenvolvedor, chat no aparelho, perguntas sobre documentos, lições e ações confirmadas em um app para aparelhos Apple com um único plano Pro. Em contrapartida, só 10 usos são grátis, modelos do Ollama no Mac exigem o Pro, voz, previsão do tempo e compras ainda contatam serviços externos, e não há requisito de hardware nem benchmark publicado. Teste os usos grátis com um modelo pequeno e leia a política de privacidade antes de ativar o ditado.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Localmee](https://www.localmee.com) — recursos, modelos e preços, verificado em 26 de dezembro de 2026.',
          '[Política de privacidade do Localmee](https://www.localmee.com/privacy) — o que fica no aparelho e o que não fica.',
          '[Termos do Localmee](https://www.localmee.com/terms) — prestadora, lei aplicável e condições de assinatura.',
          '[Suporte do Localmee](https://www.localmee.com/support) — aparelhos, tamanhos de modelo e limites.',
          '[Localmee na App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — versão 1.8.1, preços e selo de privacidade.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Review do Private LLM](/pt/power-local-llm/private-llm-review) — um app de chat local pago para iPhone, iPad e Mac.',
          '[Review do Locally AI](/pt/power-local-llm/locally-ai-review) — um app grátis que executa modelos abertos em aparelhos Apple.',
          '[Review do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente local de código aberto para iPhone e Android.',
          '[Review do fullmoon](/pt/power-local-llm/fullmoon-review) — um app de chat MLX simples com licença MIT.',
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
    title: 'مراجعة Localmee: 10 استخدامات مجانية ثم خطة Pro',
    seoTitle: 'مراجعة Localmee: تنزيل مجاني و10 استخدامات مجانية فقط',
    intro: 'Localmee تطبيق محادثة لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة على الجهاز دون حساب. تعرض هذه المراجعة موقعه وسياسة الخصوصية والشروط وصفحة App Store كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يشغّل Localmee نماذج مفتوحة على iPhone وiPad وMac، لكن 10 استخدامات فقط مجانية؛ وPro بسعر $2.99 شهريًا. الخصوصية والحدود.',
    twitterDescription: 'يشغّل Localmee نماذج مفتوحة على iPhone وiPad وMac، لكن 10 استخدامات فقط مجانية. أسعار Pro والخصوصية والحدود.',
    audience: 'من يريد معرفة هل يعمل Localmee فعلًا دون اتصال على أجهزة Apple، وما المجاني، وكم يكلّف Pro، وما الذي يغادر الجهاز مع ذلك.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Localmee',
    targetKeywords: [
      'مراجعة localmee',
      'تطبيق localmee',
      'localmee local ai chat',
      'سعر localmee pro',
      'localmee ذكاء اصطناعي دون اتصال iphone',
      'خصوصية localmee',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee (الإصدار 1.8.1، حُدِّث في 2 ديسمبر 2026) تطبيق محادثة مجاني التنزيل لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة على الجهاز؛ وتغطي الفئة المجانية 10 استخدامات فقط قبل أن يلزم Pro.** كل سلوك مذكور هنا هو من إفادة المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل Localmee مجاني ويعمل دون اتصال؟',
        answer: 'تنزيل Localmee ونماذجه مجاني، لكن بحسب المطوّر أول 10 استخدامات فقط مجانية؛ وبعدها يلزم Localmee Pro. وبعد تنزيل النموذج يقول المطوّر إن المحادثة لا تحتاج إلى إنترنت.',
        bullets: [
          'يكلّف Pro مبلغ $2.99 شهريًا أو $24.99 سنويًا أو $49.99 مرة واحدة في App Store الأمريكي.',
          'تحتاج تنزيلات النماذج والمشتريات والطقس إلى اتصال، بحسب الأسئلة الشائعة.',
          'قد يستخدم الإدخال الصوتي خوادم Apple عند الاتصال، بحسب سياسة الخصوصية.',
          'الصفحة بالإنجليزية فقط، وتقول صفحة الدعم إن الإجابات تعتمد على النموذج.',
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
        label: 'قبل تثبيت Localmee',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Localmee؟',
        anchor: 'what-is-localmee',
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
            text: 'Localmee تطبيق محادثة ودراسة لأجهزة iPhone وiPad وMac يشغّل على الجهاز نماذج مفتوحة تم تنزيلها.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store وتنزّل نموذجًا يناسب ذاكرة جهازك، ثم تحادث أو تسأل عن مستنداتك أو تتابع دروسًا؛ وبعد 10 استخدامات مجانية تحتاج إلى خطة Pro بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.8.1 في 2 ديسمبر 2026 بحسب App Store وصدر 1.8 في 23 نوفمبر؛ ولا ينطبق تحذير المشروع المتوقف.',
          'السعر: تنزيل مجاني و10 استخدامات مجانية ثم Pro بسعر $2.99 شهريًا أو $24.99 سنويًا أو $49.99 مرة واحدة.',
          'المنصات: iPhone وiPad بنظام iOS 18.6 أو أحدث، وMac بنظام macOS 14.0 أو أحدث، بحسب صفحة الدعم.',
          'المطوّر: تذكر الشروط «Alplantis» والقانون التركي، ويدرج App Store شركة تركية ذات مسؤولية محدودة بائعًا.',
          'الأساس: الموقع وسياسة الخصوصية والشروط وصفحة App Store، قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Localmee ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من إفادة المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Localmee',
        content: '**تنزيل Localmee مجاني، لكن 10 استخدامات فقط مجانية، وبعض الميزات ما زالت تتصل بخدمات خارجية؛ تحقّق من الأمرين قبل الاعتماد عليه.**',
        items: [
          'ما لا يبرزه عنوان المتجر: بحسب [صفحة App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) فإن «your first 10 uses» مجانية، والاستخدام الواحد هو محادثة حتى 20 رسالة أو محادثة صوتية أو درس أو مجموعة دراسة أو إجراء مكتمل؛ وبعدها يلزم Localmee Pro.',
          'حد معروف: على Mac تقول [صفحة الدعم](https://www.localmee.com/support) إن نماذج Ollama الخاصة بك تتطلب Pro، وإن النماذج الأكبر الخاصة بـ Mac تصل إلى نحو 20 GB.',
          'احذر: بحسب [سياسة الخصوصية](https://www.localmee.com/privacy) قد يستخدم الإملاء خوادم Apple عند الاتصال، وتذهب طلبات الطقس إلى Apple Weather، وتمر المشتريات عبر RevenueCat، وتأتي ملفات النماذج من HuggingFace.',
          'البدائل: [Private LLM](/ar/power-local-llm/private-llm-review) أو [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
          'ما تضيفه هذه الصفحة: حد الاستخدام المجاني وأسعار Pro وحقائق تدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Localmee ولم تختبره.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'ما هو Localmee؟',
        content: [
          '**Localmee تطبيق محادثة ومساعد محلي لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج لغوية مفتوحة المصدر على الجهاز ولا يحتاج إلى حساب.** وإلى جانب المحادثة يذكر الموقع دروسًا واختبارات وأسئلة عن ملفات PDF وEPUB وWord وأسئلة عن الصور ومحادثة صوتية وتذكيرات وإجراءات تقويم تؤكدها بلمسة وأدوات على الشاشة الرئيسية وأكثر من 280 موجّهًا جاهزًا.',
          'يذكر المطوّر نماذج من Google (Gemma) وAlibaba (Qwen) وMeta (Llama) وLiquid AI وMicrosoft (Phi) وPrismML وغيرها، وإعدادًا باسم «Smart» يختار نموذجًا لكل رسالة. ينشر التطبيق Alplantis عبر [localmee.com](https://www.localmee.com)؛ ولا يوجد مستودع شيفرة عام، والصفحة بالإنجليزية فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Localmee من App Store بتنزيل واحد لأجهزة iPhone وiPad وMac.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول عليه': '[Localmee في App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS وiPadOS 18.6 أو أحدث)',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': 'صفحة App Store نفسها (macOS 14.0 أو أحدث بحسب صفحة الدعم)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[localmee.com](https://www.localmee.com)',
          },
          {
            'الخيار': 'الدعم',
            'طريقة الحصول عليه': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            'الخيار': 'الشروط',
            'طريقة الحصول عليه': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: 'الإصدار الذي روجع: 1.8.1، صدر في 2 ديسمبر 2026 بحسب تاريخ الإصدار في App Store، وهو أحدث تحديث للمشروع وقت الفحص. حجم التنزيل 111.4 MB، وتُنزَّل النماذج بشكل منفصل، من نحو 0.6 GB إلى 5 GB على iPhone وiPad بحسب صفحة الدعم. Pro: $2.99 شهريًا أو $24.99 سنويًا أو $49.99 مرة واحدة في App Store الأمريكي. لم تثبّت PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر المصادر إصدارات النظام دون حد أدنى للذاكرة؛ ويعرض التطبيق النماذج التي تناسب جهازك.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 18.6 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث؛ ولا تذكر المصادر المقروءة شرائح Apple silicon',
          },
          {
            'البند': 'الدروس والاختبارات',
            'ما تقوله المصادر': 'iPhone بذاكرة 6 GB أو أكثر أو iPad أو Mac، بحسب الموقع',
          },
          {
            'البند': 'أول تنزيل لنموذج',
            'ما تقوله المصادر': 'يحتاج إلى Wi-Fi أو اتصال آخر، بحسب نص المتجر',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'من نحو 0.6 GB إلى 5 GB لكل نموذج على iPhone وiPad؛ ونماذج Mac فقط حتى نحو 20 GB',
          },
          {
            'البند': 'اللغة',
            'ما تقوله المصادر': 'الصفحة بالإنجليزية؛ وأفضل النتائج بالإنجليزية بحسب الأسئلة الشائعة',
          },
        ],
        note: 'لا يُنشر حد أدنى لذاكرة RAM للمحادثة، لذا فسرعة التطبيق على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع أو صفحة الدعم أو نص المتجر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**المحادثة.** محادثة نصية أو صوتية مع نموذج منزَّل، مع ترجمة فورية على الشاشة في المحادثة الصوتية على iPhone وiPad.',
          '**المستندات والصور.** أسئلة عن ملفات PDF وEPUB وWord وأسئلة عن الصور وقراءة النصوص من الصور على iPhone وiPad.',
          '**التعلّم والدراسة.** دروس بمستواك واختبار قصير وأسئلة اختبارية وبطاقات تعليمية وشرائح تُحفظ بصيغة PDF.',
          '**الإجراءات.** أحداث التقويم والتذكيرات ورسائل البريد المصاغة وما شابهها تظهر أولًا كبطاقة؛ وبحسب المطوّر لا يُضاف شيء دون لمستك.',
          '**الاختيار الذكي للنموذج.** يفحص التطبيق جهازك ويختار نموذجًا لكل رسالة، أو تختار بنفسك.',
          '**الموجّهات والأدوات.** أكثر من 280 موجّهًا وثماني حزم جاهزة وأدوات للشاشة الرئيسية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة خصوصيته، يعالج Localmee المحادثة بنسبة 100% على جهازك عبر إطار MLX من Apple، ولا تصل الموجّهات والردود إلى خوادم المطوّر.** ولا تذكر السياسة أي تحليلات، وتقول بطاقة App Store إن المطوّر لا يجمع أي بيانات من التطبيق.',
          'وتذكر السياسة نفسها ما يغادر الجهاز مع ذلك: قد يستخدم تحويل الكلام إلى نص خوادم Apple عند الاتصال، وترسل طلبات الطقس موقعك أو المكان الذي تذكره إلى Apple Weather، ويتلقى RevenueCat معرّف الجهاز وإيصال الشراء من Apple، ولا يتلقى HuggingFace سوى طلبات ملفات النماذج. آخر تحديث للسياسة كان في نوفمبر 2026، ولا تذكر أي دولة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إفادات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone وiPad** الذين يريدون مساعد محادثة يعمل على الجهاز بحسب المطوّر، مع المستندات والدروس والتذكيرات، ويقبلون حدًّا للاستخدام المجاني.',
          '**الدارسون** الذين يريدون، بحسب المطوّر، دروسًا واختبارات وبطاقات من ملفاتهم الخاصة.',
          '**من يريد عملية شراء واحدة لكل أجهزة Apple**، إذ تغطي خطة Pro واحدة، بحسب المطوّر، أجهزة iPhone وiPad وMac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المطوّر أي اختبار أداء ولم تشغّل PromptQuorum أي مهام.',
          '**إفادات الخصوصية.** لم تُقارَن المعالجة على الجهاز وعدم جمع البيانات بحركة الشبكة.',
          '**تفاصيل Mac.** لا تذكر المصادر هل يحتاج التطبيق إلى شريحة Apple silicon على Mac.',
          '**قائمة النماذج لكل جهاز.** لم يُؤكَّد أي النماذج تظهر على جهاز بعينه.',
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
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق محادثة بنماذج محلية لأجهزة Apple',
          },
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
            'الفرق الرئيسي': 'عميل محلي مفتوح المصدر لمنصتي الهاتف',
          },
          {
            'التطبيق': '[fullmoon](/ar/power-local-llm/fullmoon-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق محادثة MLX بسيط ومفتوح المصدر؛ دون إصدار منذ مطلع 2025',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Localmee.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم استخدامًا مجانيًا يقدّم Localmee؟',
            a: 'بحسب المطوّر أول 10 استخدامات مجانية؛ والاستخدام هو محادثة حتى 20 رسالة أو محادثة صوتية أو درس أو مجموعة دراسة أو إجراء مكتمل. ومن ثبّت التطبيق قبل الإصدار 1.8 يحتفظ بمحادثات مجانية مع Llama 3.2 (1B) وApple Intelligence، بحسب صفحة الدعم.',
          },
          {
            q: 'هل يعمل Localmee دون إنترنت؟',
            a: 'بحسب المطوّر، بعد تنزيل النماذج لا تحتاج المحادثة إلى اتصال. أما تنزيلات النماذج والمشتريات والطقس فتحتاج إليه، وقد يستخدم الإدخال الصوتي خوادم Apple عند الاتصال. لم تختبر PromptQuorum التطبيق في وضع الطيران.',
          },
          {
            q: 'كم يكلّف Localmee Pro؟',
            a: 'في App Store الأمريكي يكلّف Pro مبلغ $2.99 شهريًا أو $24.99 سنويًا أو $49.99 كشراء لمرة واحدة. قد تختلف الأسعار في بلدك؛ ويعرضها التطبيق قبل الشراء.',
          },
          {
            q: 'من يصنع Localmee؟',
            a: 'تذكر الشروط «Alplantis» مزوّدًا للخدمة والقانون التركي قانونًا حاكمًا، ويدرج App Store شركة تركية ذات مسؤولية محدودة بائعًا. ولا تذكر سياسة الخصوصية أي دولة.',
          },
          {
            q: 'ما أحدث إصدار من Localmee؟',
            a: 'يدرج App Store الإصدار 1.8.1 الذي صدر في 2 ديسمبر 2026. فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يجمع Localmee، بحسب مطوّره، المحادثة على الجهاز وأسئلة المستندات والدروس والإجراءات المؤكَّدة في تطبيق واحد لأجهزة Apple بخطة Pro واحدة. في المقابل، 10 استخدامات فقط مجانية، ونماذج Ollama على Mac تتطلب Pro، وما زال الصوت والطقس والمشتريات تتصل بخدمات خارجية، ولا يُنشر حد أدنى للعتاد ولا اختبار أداء. جرّب الاستخدامات المجانية مع نموذج صغير أولًا، واقرأ سياسة الخصوصية قبل تفعيل الإملاء.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Localmee](https://www.localmee.com) — الميزات والنماذج والأسعار، فُحصت في 26 ديسمبر 2026.',
          '[سياسة خصوصية Localmee](https://www.localmee.com/privacy) — ما يبقى على الجهاز وما لا يبقى.',
          '[شروط Localmee](https://www.localmee.com/terms) — مزوّد الخدمة والقانون الحاكم وشروط الاشتراك.',
          '[دعم Localmee](https://www.localmee.com/support) — الأجهزة وأحجام النماذج والحدود.',
          '[Localmee في App Store](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — الإصدار 1.8.1 والأسعار وبطاقة الخصوصية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق محادثة محلي مدفوع لأجهزة iPhone وiPad وMac.',
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني يشغّل نماذج مفتوحة على أجهزة Apple.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل محلي مفتوح المصدر لـ iPhone وAndroid.',
          '[مراجعة fullmoon](/ar/power-local-llm/fullmoon-review) — تطبيق محادثة MLX بسيط بترخيص MIT.',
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
    title: 'Localmee 评测：10 次免费使用，之后需订阅 Pro',
    seoTitle: 'Localmee 评测：免费下载，仅 10 次免费使用',
    intro: 'Localmee 是面向 iPhone、iPad 和 Mac 的聊天应用，据开发方称，无需账号即可在设备上运行开放模型。本评测基于 2026 年 12 月 26 日阅读的官网、隐私政策、服务条款和 App Store 页面；PromptQuorum 没有安装或运行该应用。',
    metaDescription: 'Localmee 在 iPhone、iPad 和 Mac 上运行开放模型，但仅 10 次使用免费；Pro 每月 $2.99 或一次性 $49.99。隐私与限制一览。',
    twitterDescription: 'Localmee 在 iPhone、iPad 和 Mac 上运行开放模型，但仅 10 次使用免费。Pro 价格、隐私与限制。',
    audience: '想知道 Localmee 能否在苹果设备上真正离线运行、哪些免费、Pro 多少钱，以及仍有哪些数据会离开设备的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Localmee 评测',
    targetKeywords: [
      'localmee 评测',
      'localmee 应用',
      'localmee local ai chat',
      'localmee pro 价格',
      'localmee 离线 ai iphone',
      'localmee 隐私',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee（版本 1.8.1，2026 年 12 月 2 日更新）是一款可免费下载的 iPhone、iPad 和 Mac 聊天应用，据开发方称在设备上运行开放模型；免费额度只有 10 次使用，之后需要 Pro。** 这里描述的所有行为都是开发方自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Localmee 免费吗？能离线使用吗？',
        answer: '下载 Localmee 及其模型是免费的，但据开发方称只有前 10 次使用免费，之后需要 Localmee Pro。模型下载完成后，开发方称聊天不需要联网。',
        bullets: [
          'Pro 在美国 App Store 为每月 $2.99、每年 $24.99 或一次性 $49.99。',
          '据常见问题，模型下载、购买和天气需要联网。',
          '据隐私政策，语音输入联网时可能使用 Apple 的服务器。',
          '应用页面仅有英文；支持页面称回答质量取决于所用模型。',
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
        label: '安装 Localmee 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Localmee 是什么？',
        anchor: 'what-is-localmee',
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
            text: 'Localmee 是面向 iPhone、iPad 和 Mac 的聊天与学习应用，在设备上运行已下载的开放模型。',
          },
          {
            type: 'plain-terms',
            text: '从 App Store 安装，下载一个适合设备内存的模型，即可聊天、询问自己的文档或学习课程；据开发方称，10 次免费使用之后需要 Pro 订阅。',
          },
        ],
        items: [
          '维护情况：据 App Store，1.8.1 版于 2026 年 12 月 2 日发布，1.8 版于 11 月 23 日发布；不适用停止维护警告。',
          '价格：免费下载，10 次免费使用，之后 Pro 为每月 $2.99、每年 $24.99 或一次性 $49.99。',
          '平台：据支持页面，iPhone 和 iPad 需 iOS 18.6 或更高版本，Mac 需 macOS 14.0 或更高版本。',
          '开发方：服务条款提到“Alplantis”和土耳其法律；App Store 将一家土耳其有限公司列为销售方。',
          '依据：官网、隐私政策、服务条款和 App Store 页面（2026 年 12 月 26 日阅读），未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 Localmee。下文关于速度、质量和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Localmee 之前',
        content: '**Localmee 可免费下载，但只有 10 次使用免费，部分功能仍会联系外部服务；依赖它之前请先确认这两点。**',
        items: [
          '商店标题没有突出的内容：据 [App Store 页面](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157)，“your first 10 uses”免费，一次使用指最多 20 条消息的一次聊天、一次语音聊天、一节课程、一套学习卡或一次完成的操作；之后需要 Localmee Pro。',
          '已知限制：在 Mac 上，[支持页面](https://www.localmee.com/support)称使用自己的 Ollama 模型需要 Pro，较大的 Mac 专用模型最大约 20 GB。',
          '需留意：据[隐私政策](https://www.localmee.com/privacy)，听写联网时可能使用 Apple 的服务器，天气请求发往 Apple Weather，购买经由 RevenueCat，模型文件来自 HuggingFace。',
          '替代方案：[Private LLM](/zh/power-local-llm/private-llm-review)、[Locally AI](/zh/power-local-llm/locally-ai-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
          '本页补充的内容：免费使用上限、Pro 价格和数据流向集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Localmee。',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'Localmee 是什么？',
        content: [
          '**Localmee 是面向 iPhone、iPad 和 Mac 的本地聊天与助手应用，据开发方称在设备上运行开源语言模型，无需账号。** 除聊天外，官网列出了课程与测验、针对 PDF、EPUB 和 Word 文件的提问、照片提问、语音聊天、点一下即确认的提醒和日历操作、主屏幕小组件，以及 280 多个现成提示词。',
          '开发方列出了来自 Google（Gemma）、阿里巴巴（Qwen）、Meta（Llama）、Liquid AI、微软（Phi）、PrismML 等的模型，以及为每条消息选择模型的“Smart”设置。应用由 Alplantis 在 [localmee.com](https://www.localmee.com) 发布；没有公开的源代码仓库，应用页面仅有英文。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Localmee 通过 App Store 安装，iPhone、iPad 和 Mac 共用一次下载。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 Localmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157)（iOS 和 iPadOS 18.6 或更高版本）',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一个 App Store 页面（据支持页面需 macOS 14.0 或更高版本）',
          },
          {
            '选项': '官网',
            '获取方式': '[localmee.com](https://www.localmee.com)',
          },
          {
            '选项': '支持',
            '获取方式': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            '选项': '服务条款',
            '获取方式': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: '评测版本：1.8.1，据 App Store 版本日期于 2026 年 12 月 2 日发布，为核查时的最新上游更新。下载大小为 111.4 MB；模型另行下载，据支持页面在 iPhone 和 iPad 上约 0.6 GB 至 5 GB。Pro：美国 App Store 每月 $2.99、每年 $24.99 或一次性 $49.99。PromptQuorum 没有安装或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源给出了系统版本，但没有最低内存；应用会显示适合你设备的模型。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源的说法': 'iOS 或 iPadOS 18.6 或更高版本',
          },
          {
            '项目': 'Mac',
            '来源的说法': 'macOS 14.0 或更高版本；已阅读的来源未提及 Apple 芯片',
          },
          {
            '项目': '课程与测验',
            '来源的说法': '据官网，需配备 6 GB 或更多内存的 iPhone、iPad 或 Mac',
          },
          {
            '项目': '首次下载模型',
            '来源的说法': '据商店文字需要 Wi-Fi 或其他网络连接',
          },
          {
            '项目': '存储空间',
            '来源的说法': 'iPhone 和 iPad 上每个模型约 0.6 GB 至 5 GB；Mac 专用模型最大约 20 GB',
          },
          {
            '项目': '语言',
            '来源的说法': '页面为英文；据常见问题，英文效果最佳',
          },
        ],
        note: '聊天所需的最低内存没有公布，因此在你设备上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官网、支持页面或商店文字，均未经测试。**',
        ],
        items: [
          '**聊天。** 与已下载模型进行文字或语音聊天，iPhone 和 iPad 的语音聊天带实时字幕。',
          '**文档与照片。** 针对 PDF、EPUB 和 Word 文件提问、照片提问，以及在 iPhone 和 iPad 上读取照片中的文字。',
          '**学习。** 按你的水平安排课程、简短测试、测验、闪卡，以及可存为 PDF 的幻灯片。',
          '**操作。** 日历事件、提醒、起草的邮件等先以卡片显示；据开发方称，未经你点按不会添加任何内容。',
          '**智能选模型。** 应用检查你的设备并为每条消息选择模型，你也可以自己选择。',
          '**提示词与小组件。** 280 多个提示词、八个现成套装和主屏幕小组件。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据其隐私政策，Localmee 使用 Apple 的 MLX 框架在设备上 100% 完成聊天处理，提示词和回复从不会到达开发方的服务器。** 政策未列出分析工具，App Store 标签称开发者不会从该应用收集任何数据。',
          '同一政策也说明了仍会离开设备的内容：语音转写联网时可能使用 Apple 的服务器，天气请求会把你的位置或你指定的地点发送给 Apple Weather，RevenueCat 会收到设备标识符和 Apple 购买凭证，HuggingFace 只收到模型文件请求。政策最近一次更新是在 2026 年 11 月，未写明国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，不是审计结果。PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**iPhone 和 iPad 用户**：想要支持文档、课程和提醒、据开发方称在设备上运行的聊天助手，并能接受免费次数限制。',
          '**学习者**：据开发方称，可用自己的文件生成课程、测验和闪卡。',
          '**想一次购买覆盖所有苹果设备的用户**：据开发方称，一个 Pro 订阅涵盖 iPhone、iPad 和 Mac。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 开发方没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**隐私说法。** 设备端处理和不收集数据的说法未对照网络流量核实。',
          '**Mac 细节。** 来源没有说明该应用在 Mac 上是否需要 Apple 芯片。',
          '**各设备的模型列表。** 特定设备上会出现哪些模型未经确认。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可证': '付费 / 闭源',
            '主要区别': '面向苹果设备的本地模型聊天应用',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '通过 MLX 在设备上运行开放模型',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '覆盖两大手机平台的开源本地客户端',
          },
          {
            '应用': '[fullmoon](/zh/power-local-llm/fullmoon-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '简洁的开源 MLX 聊天应用；2025 年初以来无新版本',
          },
        ],
        note: '竞品信息变化较快；请在各应用自己的页面确认当前价格、许可证和平台。以上应用均未与 Localmee 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Localmee 提供多少次免费使用？',
            a: '据开发方称，前 10 次使用免费；一次使用指最多 20 条消息的一次聊天、一次语音聊天、一节课程、一套学习卡或一次完成的操作。据支持页面，在 1.8 版之前安装的用户可继续免费使用 Llama 3.2（1B）和 Apple Intelligence 聊天。',
          },
          {
            q: 'Localmee 没有网络也能用吗？',
            a: '据开发方称，模型下载完成后，聊天不需要联网。模型下载、购买和天气需要联网，语音输入联网时可能使用 Apple 的服务器。PromptQuorum 没有在飞行模式下测试。',
          },
          {
            q: 'Localmee Pro 多少钱？',
            a: '在美国 App Store，Pro 为每月 $2.99、每年 $24.99 或一次性 $49.99。你所在国家的价格可能不同；应用会在购买前显示。',
          },
          {
            q: 'Localmee 是谁开发的？',
            a: '服务条款将“Alplantis”列为服务提供方，并以土耳其法律为适用法律，App Store 将一家土耳其有限公司列为销售方。隐私政策没有写明国家。',
          },
          {
            q: 'Localmee 的最新版本是什么？',
            a: 'App Store 列出的版本是 1.8.1，于 2026 年 12 月 2 日发布。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发方称，Localmee 把设备端聊天、文档提问、课程和需确认的操作整合进一款苹果设备应用，并只有一个 Pro 订阅。但另一方面，免费只有 10 次，Mac 上的 Ollama 模型需要 Pro，语音、天气和购买仍会联系外部服务，也没有公布硬件要求或基准测试。建议先用小模型试用免费次数，并在开启听写前阅读隐私政策。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Localmee 官网](https://www.localmee.com) — 功能、模型和价格，核查于 2026 年 12 月 26 日。',
          '[Localmee 隐私政策](https://www.localmee.com/privacy) — 哪些数据留在设备上，哪些不会。',
          '[Localmee 服务条款](https://www.localmee.com/terms) — 服务提供方、适用法律和订阅条款。',
          '[Localmee 支持页面](https://www.localmee.com/support) — 设备、模型大小和限制。',
          '[App Store 上的 Localmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — 版本 1.8.1、价格和隐私标签。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private LLM 评测](/zh/power-local-llm/private-llm-review) — 面向 iPhone、iPad 和 Mac 的付费本地聊天应用。',
          '[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 在苹果设备上运行开放模型的免费应用。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的开源本地客户端。',
          '[fullmoon 评测](/zh/power-local-llm/fullmoon-review) — 采用 MIT 许可证的简洁 MLX 聊天应用。',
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
    title: 'Localmee 리뷰: 무료 10회 이후 Pro 요금제',
    seoTitle: 'Localmee 리뷰: 무료 다운로드, 무료 10회',
    intro: 'Localmee는 iPhone, iPad, Mac용 채팅 앱으로, 개발사에 따르면 계정 없이 오픈 모델을 기기에서 실행합니다. 이 리뷰는 2026년 12월 26일에 읽은 공식 웹사이트, 개인정보 처리방침, 이용약관, App Store 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Localmee는 iPhone·iPad·Mac에서 오픈 모델을 실행하지만 무료는 10회뿐이며, Pro는 월 $2.99입니다. 개인정보와 제한을 정리했습니다.',
    twitterDescription: 'Localmee는 iPhone·iPad·Mac에서 오픈 모델을 실행하지만 무료는 10회뿐입니다. Pro 가격, 개인정보, 제한을 정리했습니다.',
    audience: 'Localmee가 Apple 기기에서 정말 오프라인으로 동작하는지, 무엇이 무료인지, Pro는 얼마인지, 그래도 기기 밖으로 나가는 것은 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Localmee 리뷰',
    targetKeywords: [
      'localmee 리뷰',
      'localmee 앱',
      'localmee local ai chat',
      'localmee pro 가격',
      'localmee 오프라인 ai iphone',
      'localmee 개인정보',
      'localmee mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
    ],
    leadAnswerBlock: '**Localmee(버전 1.8.1, 2026년 12월 2일 업데이트)는 무료로 내려받을 수 있는 iPhone·iPad·Mac용 채팅 앱으로, 개발사에 따르면 오픈 모델을 기기에서 실행합니다. 무료 사용은 10회까지이며 그 뒤에는 Pro가 필요합니다.** 여기에 적은 동작은 모두 개발사 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Localmee는 무료이고 오프라인에서 작동하나요?',
        answer: 'Localmee와 모델 다운로드는 무료이지만, 개발사에 따르면 처음 10회 사용만 무료이고 그 뒤에는 Localmee Pro가 필요합니다. 모델을 내려받은 뒤에는 개발사 설명상 채팅에 인터넷 연결이 필요하지 않습니다.',
        bullets: [
          'Pro는 미국 App Store에서 월 $2.99, 연 $24.99, 평생 $49.99입니다.',
          'FAQ에 따르면 모델 다운로드, 구매, 날씨에는 연결이 필요합니다.',
          '개인정보 처리방침에 따르면 음성 입력은 온라인일 때 Apple 서버를 쓸 수 있습니다.',
          '앱 페이지는 영어뿐이며, 지원 페이지는 답변이 모델에 따라 달라진다고 밝힙니다.',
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
        label: 'Localmee를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Localmee란?',
        anchor: 'what-is-localmee',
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
            text: 'Localmee는 내려받은 오픈 모델을 기기에서 실행하는 iPhone·iPad·Mac용 채팅·학습 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치하고 기기 메모리에 맞는 모델을 내려받아 채팅하거나 문서에 질문하거나 수업을 받습니다. 개발사에 따르면 무료 10회 이후에는 Pro 요금제가 필요합니다.',
          },
        ],
        items: [
          '유지보수: App Store 기준 1.8.1 버전은 2026년 12월 2일, 1.8은 11월 23일에 나왔으며 방치 프로젝트 경고는 해당하지 않습니다.',
          '가격: 다운로드 무료, 무료 10회, 이후 Pro는 월 $2.99, 연 $24.99, 평생 $49.99입니다.',
          '플랫폼: 지원 페이지에 따르면 iPhone·iPad는 iOS 18.6 이상, Mac은 macOS 14.0 이상입니다.',
          '개발사: 이용약관은 “Alplantis”와 튀르키예 법을 언급하며, App Store는 튀르키예 유한회사를 판매자로 표시합니다.',
          '근거: 공식 웹사이트, 개인정보 처리방침, 이용약관, App Store 페이지(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Localmee를 설치·실행·측정하지 않았습니다. 아래 속도, 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Localmee를 설치하기 전에',
        content: '**Localmee는 무료로 내려받을 수 있지만 무료 사용은 10회뿐이고, 일부 기능은 여전히 외부 서비스에 연결합니다. 의존하기 전에 두 가지를 확인하세요.**',
        items: [
          '스토어 제목이 앞세우지 않는 점: [App Store 페이지](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157)에 따르면 “your first 10 uses”가 무료이며, 1회 사용은 최대 20개 메시지의 채팅 1회, 음성 채팅 1회, 수업 1회, 학습 덱 1개 또는 완료된 작업 1건입니다. 이후에는 Localmee Pro가 필요합니다.',
          '알려진 제한: Mac에서는 [지원 페이지](https://www.localmee.com/support)에 따라 자신의 Ollama 모델을 쓰려면 Pro가 필요하고, Mac 전용 큰 모델은 약 20GB까지 갑니다.',
          '주의할 점: [개인정보 처리방침](https://www.localmee.com/privacy)에 따르면 받아쓰기는 온라인일 때 Apple 서버를 쓸 수 있고, 날씨 요청은 Apple Weather로, 구매는 RevenueCat을 거치며, 모델 파일은 HuggingFace에서 옵니다.',
          '대안: [Private LLM](/ko/power-local-llm/private-llm-review), [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review).',
          '이 페이지가 더하는 것: 무료 사용 한도, Pro 가격, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Localmee를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-localmee',
        title: 'Localmee란?',
        content: [
          '**Localmee는 iPhone, iPad, Mac용 로컬 채팅·어시스턴트 앱으로, 개발사에 따르면 오픈소스 언어 모델을 기기에서 실행하며 계정이 필요 없습니다.** 채팅 외에도 웹사이트에는 수업과 퀴즈, PDF·EPUB·Word 파일 질문, 사진 질문, 음성 채팅, 탭으로 확정하는 알림과 캘린더 작업, 홈 화면 위젯, 280개 이상의 준비된 프롬프트가 나열되어 있습니다.',
          '개발사는 Google(Gemma), Alibaba(Qwen), Meta(Llama), Liquid AI, Microsoft(Phi), PrismML 등의 모델과, 메시지마다 모델을 고르는 “Smart” 설정을 소개합니다. 앱은 [localmee.com](https://www.localmee.com)에서 Alplantis가 배포하며, 공개 소스 저장소는 없고 앱 페이지는 영어뿐입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Localmee는 App Store에서 설치하며, iPhone·iPad·Mac이 하나의 다운로드를 공유합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store의 Localmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) (iOS·iPadOS 18.6 이상)',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 App Store 페이지(지원 페이지 기준 macOS 14.0 이상)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[localmee.com](https://www.localmee.com)',
          },
          {
            '항목': '지원',
            '입수 방법': '[localmee.com/support](https://www.localmee.com/support)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[localmee.com/privacy](https://www.localmee.com/privacy)',
          },
          {
            '항목': '이용약관',
            '입수 방법': '[localmee.com/terms](https://www.localmee.com/terms)',
          },
        ],
        note: '확인한 버전: 1.8.1. App Store 버전 날짜 기준 2026년 12월 2일에 나왔으며, 확인 시점의 최신 업스트림 업데이트입니다. 다운로드 크기는 111.4MB이고 모델은 따로 받으며, 지원 페이지에 따르면 iPhone·iPad에서 약 0.6GB~5GB입니다. Pro: 미국 App Store 기준 월 $2.99, 연 $24.99, 평생 $49.99. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 OS 버전은 있지만 최소 메모리는 없으며, 앱이 기기에 맞는 모델을 보여 줍니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': 'iOS 또는 iPadOS 18.6 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상. 읽은 출처에는 Apple 실리콘 언급이 없습니다',
          },
          {
            '항목': '수업과 퀴즈',
            '출처의 설명': '웹사이트에 따르면 메모리 6GB 이상의 iPhone, iPad 또는 Mac',
          },
          {
            '항목': '첫 모델 다운로드',
            '출처의 설명': '스토어 설명에 따르면 Wi-Fi 등 연결이 필요',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': 'iPhone·iPad에서 모델당 약 0.6GB~5GB, Mac 전용 모델은 최대 약 20GB',
          },
          {
            '항목': '언어',
            '출처의 설명': '영어 페이지. FAQ에 따르면 영어에서 결과가 가장 좋음',
          },
        ],
        note: '채팅에 필요한 최소 RAM은 공개되어 있지 않아 기기에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 웹사이트, 지원 페이지 또는 스토어 설명에서 나온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅.** 내려받은 모델과의 텍스트 또는 음성 채팅이며, iPhone·iPad의 음성 채팅에는 실시간 자막이 있습니다.',
          '**문서와 사진.** PDF·EPUB·Word 파일 질문, 사진 질문, iPhone·iPad에서의 사진 속 텍스트 읽기.',
          '**학습.** 수준에 맞춘 수업, 짧은 테스트, 퀴즈, 플래시카드, PDF로 저장하는 슬라이드.',
          '**작업.** 캘린더 일정, 알림, 이메일 초안 등이 먼저 카드로 표시되며, 개발사에 따르면 탭하기 전에는 아무것도 추가되지 않습니다.',
          '**스마트 모델 선택.** 앱이 기기를 확인해 메시지마다 모델을 고르거나 직접 고를 수 있습니다.',
          '**프롬프트와 위젯.** 280개 이상의 프롬프트, 준비된 패키지 8개, 홈 화면 위젯.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Localmee는 채팅 처리를 Apple의 MLX 프레임워크로 기기에서 100% 수행하며, 프롬프트와 응답은 개발사 서버에 도달하지 않습니다.** 방침에는 분석 도구가 나와 있지 않고, App Store 라벨은 개발자가 앱에서 어떤 데이터도 수집하지 않는다고 표시합니다.',
          '같은 방침은 그래도 기기 밖으로 나가는 것을 밝힙니다. 음성 전사는 온라인일 때 Apple 서버를 쓸 수 있고, 날씨 요청은 위치 또는 입력한 장소를 Apple Weather로 보내며, RevenueCat은 기기 식별자와 Apple 구매 영수증을 받고, HuggingFace는 모델 파일 요청만 받습니다. 방침은 2026년 11월에 마지막으로 갱신되었고 국가는 적혀 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone·iPad 사용자**: 문서, 수업, 알림을 지원하며 개발사에 따르면 기기에서 실행되는 채팅 어시스턴트를 원하며 무료 한도를 받아들일 수 있는 사람.',
          '**학습하는 사람**: 개발사에 따르면 자신의 파일로 수업, 퀴즈, 플래시카드를 만들고 싶은 사람.',
          '**Apple 기기 전체를 한 번에 결제하고 싶은 사람**: 개발사에 따르면 Pro 요금제 하나가 iPhone, iPad, Mac을 모두 포함합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 주장.** 기기 내 처리와 데이터 비수집 주장은 네트워크 트래픽과 대조하지 않았습니다.',
          '**Mac 세부 사항.** 출처에는 Mac에서 Apple 실리콘이 필요한지 나와 있지 않습니다.',
          '**기기별 모델 목록.** 특정 기기에 어떤 모델이 표시되는지는 확인하지 않았습니다.',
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
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'Apple 기기용 로컬 모델 채팅 앱',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '핵심 차이': 'MLX로 오픈 모델을 기기에서 실행',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '두 모바일 플랫폼용 오픈소스 로컬 클라이언트',
          },
          {
            '앱': '[fullmoon](/ko/power-local-llm/fullmoon-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '간단한 오픈소스 MLX 채팅 앱. 2025년 초 이후 릴리스 없음',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. 어느 앱도 Localmee와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Localmee는 무료 사용을 몇 회 제공하나요?',
            a: '개발사에 따르면 처음 10회 사용이 무료이며, 1회 사용은 최대 20개 메시지의 채팅 1회, 음성 채팅 1회, 수업 1회, 학습 덱 1개 또는 완료된 작업 1건입니다. 지원 페이지에 따르면 1.8 이전에 설치한 사용자는 Llama 3.2(1B)와 Apple Intelligence 채팅을 계속 무료로 쓸 수 있습니다.',
          },
          {
            q: 'Localmee는 인터넷 없이 쓸 수 있나요?',
            a: '개발사에 따르면 모델을 내려받은 뒤에는 채팅에 연결이 필요하지 않습니다. 모델 다운로드, 구매, 날씨에는 연결이 필요하며 음성 입력은 온라인일 때 Apple 서버를 쓸 수 있습니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: 'Localmee Pro는 얼마인가요?',
            a: '미국 App Store에서 Pro는 월 $2.99, 연 $24.99, 평생 $49.99(일회성 구매)입니다. 사용 중인 국가의 가격은 다를 수 있으며, 앱이 구매 전에 표시합니다.',
          },
          {
            q: 'Localmee는 누가 만들었나요?',
            a: '이용약관은 “Alplantis”를 서비스 제공자로, 튀르키예 법을 준거법으로 밝히며, App Store는 튀르키예 유한회사를 판매자로 표시합니다. 개인정보 처리방침에는 국가가 없습니다.',
          },
          {
            q: 'Localmee의 최신 버전은 무엇인가요?',
            a: 'App Store에는 2026년 12월 2일에 나온 버전 1.8.1이 올라 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '개발사에 따르면 Localmee는 기기 내 채팅, 문서 질문, 수업, 확인 후 실행되는 작업을 Pro 요금제 하나로 Apple 기기용 앱에 묶었습니다. 반면 무료는 10회뿐이고, Mac의 Ollama 모델에는 Pro가 필요하며, 음성·날씨·구매는 여전히 외부 서비스에 연결되고, 하드웨어 요건이나 벤치마크도 공개되어 있지 않습니다. 작은 모델로 무료 사용을 먼저 해 보고, 받아쓰기를 켜기 전에 개인정보 처리방침을 읽으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Localmee 웹사이트](https://www.localmee.com) — 기능, 모델, 가격(2026년 12월 26일 확인).',
          '[Localmee 개인정보 처리방침](https://www.localmee.com/privacy) — 기기에 남는 것과 남지 않는 것.',
          '[Localmee 이용약관](https://www.localmee.com/terms) — 제공자, 준거법, 구독 조건.',
          '[Localmee 지원](https://www.localmee.com/support) — 기기, 모델 크기, 제한.',
          '[App Store의 Localmee](https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157) — 버전 1.8.1, 가격, 개인정보 라벨.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iPhone, iPad, Mac용 유료 로컬 채팅 앱.',
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — Apple 기기에서 오픈 모델을 실행하는 무료 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 오픈소스 로컬 클라이언트.',
          '[fullmoon 리뷰](/ko/power-local-llm/fullmoon-review) — MIT 라이선스의 간단한 MLX 채팅 앱.',
        ],
      },
    },
  },
}
