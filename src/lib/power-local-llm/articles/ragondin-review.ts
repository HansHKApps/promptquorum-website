// Ragondin Review: price, models and what leaves the phone when a Core is linked (FeatureAppPost)
// Slug: ragondin-review
// Companion to: pocketpal-ai-review, private-llm-review, off-grid-ai-review
// Sources (all read 2026-12-26, no hands-on testing): ragondin.ai (home, /privacy-policy updated 2026-11-01, /terms updated 2026-05-20, /support, /whats-new),
// App Store listing id6769707577 (iTunes lookup: v1.0.9, currentVersionReleaseDate 2026-12-22, 155.1 MB; in-app purchase "Ragondin Assistant Premium Lifetime" $29.99; privacy label
// "Data Linked to You: User Content"), Google Play ai listing assistant.ragondin.ai (v1.0.9, Updated on Dec 22, 2026). Free trial one month, then $29.99 once (website).
// Terms: governing law Delaware only; privacy policy names no address or country: no HQ flag. Only USD price is the store IAP: fallback note in de/fr/es/pt/ja/ko.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://ragondin.ai',
    nugget: {
      angle: 'what leaves the phone',
      fact: 'The privacy policy says a linked Core, including a hosted Core that runs on Ragondin servers, receives your conversations, while the home page says there is no Ragondin backend to leak, breach or hand over; the App Store privacy label lists user content as data linked to you.',
      sourceUrl: 'https://ragondin.ai/privacy-policy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Ragondin Review: What Leaves the Phone When You Link a Core',
    seoTitle: 'Ragondin Review: Price, Models and What Leaves the Phone',
    intro: 'Ragondin Assistant is an iPhone and Android app that, per its maker, runs open models on the phone and works offline. This review reflects its website, privacy policy, terms, App Store listing and Google Play page read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Ragondin Assistant runs open models on iPhone and Android, offline. A linked Core can receive your chats. Price, models and the store privacy label.',
    twitterDescription: 'Ragondin Assistant runs open models on iPhone and Android, offline. A linked Core can receive your chats. Price, models and the store privacy label.',
    audience: 'People who want to know whether Ragondin runs local AI models on the phone, what it costs after the trial, what can leave the device, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ragondin review',
    targetKeywords: [
      'ragondin review',
      'ragondin assistant',
      'ragondin offline ai chat',
      'ragondin.ai',
      'ragondin core',
      'ragondin privacy',
      'ragondin iphone local ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant (version 1.0.9, updated on 22 December 2026) is an iPhone and Android app that runs open models on the phone, with a one-month free trial and then a one-time $29.99 purchase.** Per its privacy policy, chats stay on the device unless you link a Ragondin Core, which receives them.',
    quickAnswerTop: {
      en: {
        question: 'Does Ragondin keep my chats on the phone?',
        answer: 'By default, per the maker. The privacy policy says all AI processing happens on the device unless you choose a model on a Ragondin Core you linked. Three optional features send data out: Web Search through DuckDuckGo, Web Scraping and a linked Core, including a hosted Core that Ragondin runs.',
        bullets: [
          'Per the website, the app costs $29.99 once after a one-month free trial, bought separately on iPhone and Android.',
          'The first launch downloads one model of about 0.5 to 1.6 GB, per the App Store text.',
          'The App Store privacy label, completed by the developer and not verified by Apple, lists user content as data linked to you.',
          'A free browser version runs at [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai), per the website.',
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
        label: 'Before You Install Ragondin',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Ragondin?',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant is a phone app that downloads an open model and answers questions, summaries and drafts on the device, with optional web search and an optional home server called Core.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, let it download one model and chat without an account; the maker says nothing is sent out unless you switch on web search, page reading or a Core.',
          },
        ],
        items: [
          'Maintenance: version 1.0.9 is listed as updated on 22 December 2026 on both the App Store and Google Play; no stale-project warning applies.',
          'Price: one month free, then a one-time $29.99 per store, per the website; the App Store lists the purchase as Ragondin Assistant Premium Lifetime.',
          'Models: seven open-weight models from 530 MB to a 27-billion-parameter one, per the maker; bigger ones need more phone memory.',
          'Maker: the App Store seller is Ragondin Dev Inc and no policy states a company address or country, so no headquarters flag is shown.',
          'Basis: website, privacy policy, terms and store pages read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Ragondin. Speed, answer quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Ragondin',
        content: '**Ragondin keeps chats on the phone by default, but a linked Core receives them, and the app is a paid purchase once the one-month trial ends.**',
        items: [
          'What the website does not lead with: the [privacy policy](https://ragondin.ai/privacy-policy) says a linked Core receives your conversations and a hosted Core, which runs on Ragondin’s servers, stores them there, while the home page says there is no Ragondin backend to leak, breach or hand over. PromptQuorum found no hosted Core plan on the pages it read.',
          'Known limits: the App Store text says a phone-sized model knows less than a large cloud chatbot, and the store lists English only although the text mentions English, French and Chinese.',
          'Be careful: the App Store privacy label, completed by the developer and not verified by Apple, lists user content (photos or videos and other user content) as data linked to you for app functionality; the policy ties data leaving the phone to Web Search, Web Scraping and a linked Core.',
          'Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Private LLM](/power-local-llm/private-llm-review) or [Off Grid](/power-local-llm/off-grid-ai-review).',
          'What this page adds: price, data-flow and platform facts from the store pages and the policy in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Ragondin.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'What Is Ragondin?',
        content: [
          '**Ragondin Assistant is a chat app for iPhone and Android, made by Ragondin Dev, that downloads an open-weight model and answers on the device.** Per the website, it also reads photos and PDFs, takes dictation, remembers facts you can review and, on iPhones with 8 GB of memory, makes pictures offline. A free browser version runs smaller models on your computer.',
          'Ragondin AI also publishes two products this review does not cover: Ragondin Core, a free server for a Mac or Linux computer, and Ragondin Recall, a paid meeting recorder. No source repository or app license was found; the site lists the models it uses, such as Qwen, Gemma and MiniCPM, as Apache 2.0 licensed. The store name is “Ragondin: Offline AI Chat”, and assistant.ragondin.ai redirects to the website at ragondin.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Ragondin Assistant is installed from the App Store or Google Play, or opened free in a browser.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            Option: 'Android',
            'How to get it': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            Option: 'Browser (free)',
            'How to get it': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            Option: 'Website',
            'How to get it': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            Option: 'Optional home server',
            'How to get it': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'Version reviewed: 1.0.9, listed as updated on 22 December 2026 on the App Store (Apple’s lookup data) and on Google Play, the latest upstream update at the time of checking. The App Store file is 155.1 MB; models download separately. Price per the website: one month free, then $29.99 once, bought separately in each store. PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The app needs a recent phone, and the largest models need more memory than most phones have.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 16.4 or later; the website says an A14 chip or later (iPhone 12 and newer)',
          },
          {
            Item: 'Android',
            'What the sources say': 'At least 4 GB of RAM, per the website',
          },
          {
            Item: 'Storage',
            'What the sources say': 'The first model is about 0.5 to 1.6 GB, bigger ones up to about 4 GB each, and about 6 GB more for pictures made on the phone',
          },
          {
            Item: 'Memory for big models',
            'What the sources say': 'The 27-billion-parameter model needs 8 GB; pictures on the phone need an iPhone 15 Pro, iPhone 16 or newer',
          },
          {
            Item: 'Mac and Apple Vision',
            'What the sources say': 'The App Store lists compatibility with Macs with an Apple M1 chip or later and with Apple Vision; whether this is a native build is not stated',
          },
          {
            Item: 'Age',
            'What the sources say': 'The terms say the app is intended for users aged 16 and older',
          },
        ],
        note: 'No benchmark or speed figure was found; the store text says answers are quick on recent iPhones and slower on older ones.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or store text; none has been tested.**',
        ],
        items: [
          '**Chat and writing.** Questions, summaries of text, notes and PDFs, and drafts of emails and messages.',
          '**Models.** Seven open-weight models listed on the site, from Qwen 3.5 0.8B (530 MB) to Bonsai 27B (3.8 GB, which the maker describes as compressed to 1 bit); the app names its presets Fastest, Quick, Everyday and Best.',
          '**Photos.** Questions about a photo such as a menu or receipt, using an optional vision model of about 4 GB.',
          '**Voice.** Dictation, which the store text says runs on the phone.',
          '**Pictures.** On iPhones with 8 GB of memory, after a one-time download of about 6 GB; the store text says a 512-pixel picture takes a few minutes.',
          '**Memory and instructions.** Saved instructions and remembered facts you can read, edit or delete, and a Brain feature that writes pages from your chats, per the 1.0.9 notes.',
          '**Optional extras.** Web Search through DuckDuckGo, Web Scraping and a linked Ragondin Core for larger models, per the privacy policy and website.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, all AI processing happens on the device unless you choose a model on a Ragondin Core you linked, and the app has no analytics, advertising SDKs or telemetry.** Three optional features send data out and are off by default: Web Search sends your query to DuckDuckGo, Web Scraping opens pages from your phone, and a linked Core receives your conversations.',
          'The policy, last updated on 1 November 2026, says a Core can be your own computer, a team’s computer, or a hosted Core that Ragondin runs for subscribers. On a hosted Core, conversations are stored on a Ragondin server, and a team’s owner can read the chats kept on its Core. Away from the home network the app reaches a Core through an end-to-end encrypted tunnel whose relays are run by iroh (number0). The websites count visits with the maker’s own tools and no cookies. The App Store privacy label, completed by the developer and not verified by Apple, lists user content as data linked to you for app functionality.',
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
          '**People who want an offline chat app on iPhone or Android** and prefer a one-time purchase to a subscription.',
          '**Travelers and commuters** who want answers without a connection once a model is downloaded.',
          '**People who already run a home computer** and may want to link it as an optional server for larger models.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality and speed.** The maker publishes no benchmark and PromptQuorum ran no prompts.',
          '**Privacy statements.** The no-telemetry and offline claims were not checked against network traffic.',
          '**Hosted Core.** The policy mentions a hosted Core for subscribers; no plan or price for one was found on the pages read.',
          '**Mac build.** The store lists Mac compatibility, but whether it is a native app was not stated.',
          '**Source and license.** No source repository or app license text was found.',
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
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source chat client that downloads or imports models',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Native app for iPhone and Mac',
          },
          {
            App: '[Off Grid](/power-local-llm/off-grid-ai-review)',
            Platforms: 'iPhone, Android, Mac, Windows, Linux',
            'Price / license': 'Free core with paid Pro tier / MIT (mobile), AGPL-3.0 (desktop)',
            'Key difference': 'Open-core local AI across phone and desktop',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Ragondin.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Ragondin work offline?',
            a: 'The maker says it does after the one-time model download, including in airplane mode. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Is Ragondin free?',
            a: 'The website says one month is free, then a one-time $29.99 purchase, bought separately on iPhone and Android; the browser version is free. The App Store lists the purchase as Ragondin Assistant Premium Lifetime at $29.99.',
          },
          {
            q: 'Does Ragondin send my chats to a server?',
            a: 'Per the privacy policy, not unless you link a Ragondin Core or turn on web search or page reading. A linked Core receives your conversations, and a hosted Core stores them on a Ragondin server.',
          },
          {
            q: 'Who makes Ragondin?',
            a: 'The App Store seller is Ragondin Dev Inc and the website footer says Ragondin Dev. The terms are governed by Delaware law, but no privacy policy or imprint states a company address or country, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Ragondin?',
            a: 'Version 1.0.9, listed as updated on 22 December 2026 on both stores. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ragondin Assistant is a recent phone app that, per its maker, runs open models offline with no account and a one-time price after a one-month trial. Against that, a linked or hosted Core receives chats, the store privacy label lists user content as linked data, no source or license was found, and none of its speed, quality or privacy claims was tested here. Read the privacy policy first; then try the free browser version or the trial with a small model before paying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ragondin website](https://ragondin.ai) — product, models and pricing, read 26 December 2026.',
          '[Ragondin privacy policy](https://ragondin.ai/privacy-policy) — last updated 1 November 2026.',
          '[Ragondin terms](https://ragondin.ai/terms) — last updated 20 May 2026.',
          '[App Store listing](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — version 1.0.9, in-app purchase and privacy label.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — version 1.0.9, updated on 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free open-source local chat client for iPhone and Android.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid local AI app for iPhone and Mac.',
          '[Off Grid Review](/power-local-llm/off-grid-ai-review) — an open-core local AI app across phone and desktop.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ragondin Review: What Leaves the Phone When You Link a Core',
      description: 'Ragondin review: iPhone and Android app that runs open models on the phone. Price, models, data flow, the privacy label and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/ragondin-review',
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
        audienceType: 'People evaluating a phone app that can run local AI models offline',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Ragondin',
          url: 'https://ragondin.ai',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, Android',
          softwareVersion: '1.0.9',
          offers: {
            '@type': 'Offer',
            price: 29.99,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ragondin-review',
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
          name: 'Ragondin Review',
          item: 'https://www.promptquorum.com/power-local-llm/ragondin-review',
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
    title: 'Ragondin-Rezension: Was das Handy verlässt, wenn Sie einen Core koppeln',
    seoTitle: 'Ragondin-Rezension: Preis, Modelle und Datenfluss',
    intro: 'Ragondin Assistant ist eine iPhone- und Android-App, die laut Hersteller offene Modelle auf dem Handy ausführt und offline funktioniert. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen, App-Store-Eintrag und Google-Play-Seite wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Ragondin Assistant führt offene Modelle auf iPhone und Android offline aus. Ein gekoppelter Core kann Chats empfangen. Preis, Modelle, Datenschutzlabel.',
    twitterDescription: 'Ragondin Assistant führt offene Modelle auf iPhone und Android offline aus. Ein gekoppelter Core kann Chats empfangen. Preis, Modelle, Datenschutzlabel.',
    audience: 'Menschen, die wissen möchten, ob Ragondin lokale KI-Modelle auf dem Handy ausführt, was die App nach der Testphase kostet, was das Gerät verlassen kann und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ragondin Rezension',
    targetKeywords: [
      'ragondin rezension',
      'ragondin assistant',
      'ragondin offline ki chat',
      'ragondin.ai',
      'ragondin core',
      'ragondin datenschutz',
      'ragondin iphone lokale ki',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant (Version 1.0.9, aktualisiert am 22. Dezember 2026) ist eine iPhone- und Android-App, die offene Modelle auf dem Handy ausführt, mit einem Gratismonat und danach einem einmaligen Kauf für 29,99 US-Dollar.** Laut Datenschutzerklärung bleiben Chats auf dem Gerät, solange Sie keinen Ragondin Core koppeln, der sie empfängt.',
    quickAnswerTop: {
      de: {
        question: 'Bleiben meine Chats bei Ragondin auf dem Handy?',
        answer: 'Standardmäßig laut Hersteller schon. Die Datenschutzerklärung sagt, dass die gesamte KI-Verarbeitung auf dem Gerät stattfindet, außer Sie wählen ein Modell auf einem gekoppelten Ragondin Core. Drei optionale Funktionen senden Daten nach außen: Websuche über DuckDuckGo, Web Scraping und ein gekoppelter Core, auch ein von Ragondin betriebener Hosted Core.',
        bullets: [
          'Laut Website kostet die App einmalig 29,99 US-Dollar nach einem Gratismonat, getrennt für iPhone und Android.',
          'Der erste Start lädt laut App-Store-Text ein Modell von etwa 0,5 bis 1,6 GB herunter.',
          'Das Datenschutzlabel im App Store, vom Entwickler ausgefüllt und von Apple nicht geprüft, führt Nutzerinhalte als mit Ihnen verknüpfte Daten auf.',
          'Laut Website läuft eine kostenlose Browserversion unter [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai).',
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
        label: 'Bevor Sie Ragondin installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Ragondin?',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant ist eine Handy-App, die ein offenes Modell herunterlädt und Fragen, Zusammenfassungen und Entwürfe auf dem Gerät beantwortet, mit optionaler Websuche und einem optionalen Heimserver namens Core.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, lassen ein Modell herunterladen und chatten ohne Konto; laut Hersteller wird nichts gesendet, solange Sie Websuche, Seitenlesen oder einen Core nicht einschalten.',
          },
        ],
        items: [
          'Pflege: Version 1.0.9 ist am 22. Dezember 2026 im App Store und bei Google Play als aktualisiert aufgeführt; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Preis: ein Monat gratis, danach laut Website einmalig 29,99 US-Dollar pro Store; der App Store führt den Kauf als Ragondin Assistant Premium Lifetime.',
          'Modelle: laut Hersteller sieben offene Modelle von 530 MB bis zu einem mit 27 Milliarden Parametern; größere brauchen mehr Handyspeicher.',
          'Hersteller: Verkäufer im App Store ist Ragondin Dev Inc, und keine Erklärung nennt Firmenadresse oder Land, daher gibt es keine Länderflagge.',
          'Grundlage: Website, Datenschutzerklärung, Bedingungen und Store-Seiten, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Ragondin weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Antwortqualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Ragondin installieren',
        content: '**Ragondin hält Chats standardmäßig auf dem Handy, aber ein gekoppelter Core empfängt sie, und nach dem Gratismonat ist die App ein Kauf.**',
        items: [
          'Was die Website nicht vorn nennt: Die [Datenschutzerklärung](https://ragondin.ai/privacy-policy) sagt, dass ein gekoppelter Core Ihre Gespräche empfängt und ein Hosted Core, der auf Servern von Ragondin läuft, sie dort speichert, während die Startseite sagt, es gebe kein Ragondin-Backend, das Daten verlieren oder herausgeben könne. Einen Tarif für einen Hosted Core fand PromptQuorum auf den gelesenen Seiten nicht.',
          'Bekannte Grenzen: Laut App-Store-Text weiß ein handytaugliches Modell weniger als ein großer Cloud-Chatbot, und der Store nennt nur Englisch, obwohl der Text Englisch, Französisch und Chinesisch erwähnt.',
          'Vorsicht: Das Datenschutzlabel im App Store, vom Entwickler ausgefüllt und von Apple nicht geprüft, führt Nutzerinhalte (Fotos oder Videos und sonstige Nutzerinhalte) als mit Ihnen verknüpfte Daten für die App-Funktion auf; die Erklärung bindet das Verlassen des Handys an Websuche, Web Scraping und einen gekoppelten Core.',
          'Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Private LLM](/de/power-local-llm/private-llm-review) oder [Off Grid](/de/power-local-llm/off-grid-ai-review).',
          'Was diese Seite ergänzt: Preis, Datenfluss und Plattformen aus den Store-Seiten und der Erklärung an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Ragondin weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'Was ist Ragondin?',
        content: [
          '**Ragondin Assistant ist eine Chat-App für iPhone und Android von Ragondin Dev, die ein offenes Modell herunterlädt und auf dem Gerät antwortet.** Laut Website liest sie außerdem Fotos und PDFs, nimmt Diktate auf, merkt sich Fakten, die Sie einsehen können, und erzeugt auf iPhones mit 8 GB Speicher offline Bilder. Eine kostenlose Browserversion führt kleinere Modelle auf Ihrem Computer aus.',
          'Ragondin AI bietet zwei weitere Produkte an, die diese Rezension nicht behandelt: Ragondin Core, einen kostenlosen Server für einen Mac oder Linux-Rechner, und Ragondin Recall, einen kostenpflichtigen Besprechungsrekorder. Ein Quell-Repository oder eine App-Lizenz wurde nicht gefunden; die Website führt die genutzten Modelle wie Qwen, Gemma und MiniCPM als Apache-2.0-lizenziert auf. Der Store-Name lautet „Ragondin: Offline AI Chat“, und assistant.ragondin.ai leitet auf die Website ragondin.ai weiter.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Ragondin Assistant wird aus dem App Store oder von Google Play installiert oder kostenlos im Browser geöffnet.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone',
            'So bekommen Sie sie': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            Option: 'Android',
            'So bekommen Sie sie': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            Option: 'Browser (kostenlos)',
            'So bekommen Sie sie': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            Option: 'Website',
            'So bekommen Sie sie': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie sie': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            Option: 'Optionaler Heimserver',
            'So bekommen Sie sie': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'Geprüfte Version: 1.0.9, am 22. Dezember 2026 im App Store (Apples Lookup-Daten) und bei Google Play als aktualisiert aufgeführt, das neueste Upstream-Update zum Prüfzeitpunkt. Die App-Store-Datei ist 155,1 MB groß; Modelle werden getrennt geladen. Preis laut Website: ein Monat gratis, danach einmalig 29,99 US-Dollar, in jedem Store separat. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die App braucht ein aktuelles Handy, und die größten Modelle brauchen mehr Speicher, als die meisten Handys haben.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            'Was die Quellen sagen': 'iOS 16.4 oder neuer; laut Website ein A14-Chip oder neuer (iPhone 12 und neuer)',
          },
          {
            Punkt: 'Android',
            'Was die Quellen sagen': 'Mindestens 4 GB RAM, laut Website',
          },
          {
            Punkt: 'Speicherplatz',
            'Was die Quellen sagen': 'Das erste Modell hat etwa 0,5 bis 1,6 GB, größere bis etwa 4 GB je Modell, dazu etwa 6 GB für Bilder, die auf dem Handy entstehen',
          },
          {
            Punkt: 'Speicher für große Modelle',
            'Was die Quellen sagen': 'Das Modell mit 27 Milliarden Parametern braucht 8 GB; Bilder auf dem Handy brauchen ein iPhone 15 Pro, iPhone 16 oder neuer',
          },
          {
            Punkt: 'Mac und Apple Vision',
            'Was die Quellen sagen': 'Der App Store nennt Kompatibilität mit Macs mit Apple-M1-Chip oder neuer und mit Apple Vision; ob es ein natives Build ist, steht nicht dort',
          },
          {
            Punkt: 'Alter',
            'Was die Quellen sagen': 'Laut Bedingungen richtet sich die App an Nutzer ab 16 Jahren',
          },
        ],
        note: 'Ein Benchmark oder eine Geschwindigkeitsangabe wurde nicht gefunden; laut Store-Text antwortet die App auf neueren iPhones schnell und auf älteren langsamer.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von der Website oder dem Store-Text des Herstellers; nichts davon wurde getestet.**',
        ],
        items: [
          '**Chat und Schreiben.** Fragen, Zusammenfassungen von Texten, Notizen und PDFs sowie Entwürfe für E-Mails und Nachrichten.',
          '**Modelle.** Sieben offene Modelle laut Website, von Qwen 3.5 0.8B (530 MB) bis Bonsai 27B (3,8 GB, vom Hersteller als auf 1 Bit komprimiert beschrieben); die Voreinstellungen heißen in der App Fastest, Quick, Everyday und Best.',
          '**Fotos.** Fragen zu einem Foto, etwa einer Speisekarte oder einem Beleg, mit einem optionalen Bildmodell von etwa 4 GB.',
          '**Sprache.** Diktat, das laut Store-Text auf dem Handy läuft.',
          '**Bilder.** Auf iPhones mit 8 GB Speicher nach einem einmaligen Download von etwa 6 GB; laut Store-Text dauert ein Bild mit 512 Pixeln einige Minuten.',
          '**Gedächtnis und Anweisungen.** Gespeicherte Anweisungen und gemerkte Fakten, die Sie lesen, bearbeiten oder löschen können, sowie eine Brain-Funktion, die laut den 1.0.9-Notizen Seiten aus Ihren Chats schreibt.',
          '**Optionale Extras.** Websuche über DuckDuckGo, Web Scraping und ein gekoppelter Ragondin Core für größere Modelle, laut Datenschutzerklärung und Website.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung findet die gesamte KI-Verarbeitung auf dem Gerät statt, außer Sie wählen ein Modell auf einem gekoppelten Ragondin Core, und die App enthält keine Analyse-, Werbe-SDKs oder Telemetrie.** Drei optionale Funktionen senden Daten nach außen und sind standardmäßig aus: Die Websuche schickt Ihre Anfrage an DuckDuckGo, Web Scraping öffnet Seiten von Ihrem Handy aus, und ein gekoppelter Core empfängt Ihre Gespräche.',
          'Die Erklärung, zuletzt aktualisiert am 1. November 2026, sagt, ein Core könne Ihr eigener Rechner, der Rechner eines Teams oder ein Hosted Core sein, den Ragondin für Abonnenten betreibt. Auf einem Hosted Core liegen Gespräche auf einem Server von Ragondin, und der Eigentümer eines Team-Cores kann die dort gespeicherten Chats lesen. Außerhalb des Heimnetzes erreicht die App einen Core über einen Ende-zu-Ende-verschlüsselten Tunnel, dessen Relays iroh (number0) betreibt. Die Websites zählen Besuche mit eigenen Werkzeugen und ohne Cookies. Das Datenschutzlabel im App Store, vom Entwickler ausgefüllt und von Apple nicht geprüft, führt Nutzerinhalte als mit Ihnen verknüpfte Daten für die App-Funktion auf.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die eine Offline-Chat-App auf iPhone oder Android wollen** und einen Einmalkauf einem Abo vorziehen.',
          '**Reisende und Pendler**, die nach dem Modell-Download Antworten ohne Verbindung wollen.',
          '**Menschen, die schon einen Heimrechner betreiben** und ihn als optionalen Server für größere Modelle koppeln möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Antwortqualität und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Prompts ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zu keiner Telemetrie und zum Offlinebetrieb wurden nicht am Netzwerkverkehr geprüft.',
          '**Hosted Core.** Die Erklärung nennt einen Hosted Core für Abonnenten; einen Tarif oder Preis dafür fand PromptQuorum auf den gelesenen Seiten nicht.',
          '**Mac-Build.** Der Store nennt Mac-Kompatibilität, ob es eine native App ist, steht dort nicht.',
          '**Quelltext und Lizenz.** Ein Quell-Repository oder ein Lizenztext der App wurde nicht gefunden.',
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
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Open-Source-Chat-Client, der Modelle herunterlädt oder importiert',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Native App für iPhone und Mac',
          },
          {
            App: '[Off Grid](/de/power-local-llm/off-grid-ai-review)',
            Plattformen: 'iPhone, Android, Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenloser Kern mit kostenpflichtiger Pro-Stufe / MIT (mobil), AGPL-3.0 (Desktop)',
            'Wichtigster Unterschied': 'Open-Core-Plattform für lokale KI auf Handy und Desktop',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Ragondin getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Ragondin offline?',
            a: 'Laut Hersteller ja, nach dem einmaligen Modell-Download, auch im Flugmodus. PromptQuorum hat die App nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Ist Ragondin kostenlos?',
            a: 'Laut Website ist ein Monat gratis, danach folgt ein einmaliger Kauf für 29,99 US-Dollar, getrennt für iPhone und Android; die Browserversion ist kostenlos. Der App Store führt den Kauf als Ragondin Assistant Premium Lifetime für 29,99 US-Dollar.',
          },
          {
            q: 'Sendet Ragondin meine Chats an einen Server?',
            a: 'Laut Datenschutzerklärung nicht, solange Sie keinen Ragondin Core koppeln oder Websuche beziehungsweise Seitenlesen einschalten. Ein gekoppelter Core empfängt Ihre Gespräche, und ein Hosted Core speichert sie auf einem Server von Ragondin.',
          },
          {
            q: 'Wer steckt hinter Ragondin?',
            a: 'Verkäufer im App Store ist Ragondin Dev Inc, im Website-Fuß steht Ragondin Dev. Die Bedingungen unterliegen dem Recht von Delaware, doch keine Datenschutzerklärung und kein Impressum nennt Firmenadresse oder Land, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Was ist die neueste Version von Ragondin?',
            a: 'Version 1.0.9, in beiden Stores als am 22. Dezember 2026 aktualisiert aufgeführt. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ragondin Assistant ist eine junge Handy-App, die laut Hersteller offene Modelle offline ausführt, ohne Konto und mit einem Einmalpreis nach einem Gratismonat. Dagegen steht: Ein gekoppelter oder gehosteter Core empfängt Chats, das Datenschutzlabel im Store führt Nutzerinhalte als verknüpfte Daten, Quelltext und Lizenz wurden nicht gefunden, und keine Angabe zu Tempo, Qualität oder Datenschutz wurde hier getestet. Lesen Sie zuerst die Datenschutzerklärung und probieren Sie dann die kostenlose Browserversion oder die Testphase mit einem kleinen Modell, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ragondin-Website](https://ragondin.ai) — Produkt, Modelle und Preise, gelesen am 26. Dezember 2026.',
          '[Ragondin-Datenschutzerklärung](https://ragondin.ai/privacy-policy) — zuletzt aktualisiert am 1. November 2026.',
          '[Ragondin-Bedingungen](https://ragondin.ai/terms) — zuletzt aktualisiert am 20. Mai 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — Version 1.0.9, In-App-Kauf und Datenschutzlabel.',
          '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — Version 1.0.9, aktualisiert am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser Open-Source-Client für lokale KI auf iPhone und Android.',
          '[Private LLM Review](/de/power-local-llm/private-llm-review) — eine kostenpflichtige App für lokale KI auf iPhone und Mac.',
          '[Off Grid Review](/de/power-local-llm/off-grid-ai-review) — eine Open-Core-App für lokale KI auf Handy und Desktop.',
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
    title: 'Reseña de Ragondin: qué sale del teléfono si enlazas un Core',
    seoTitle: 'Reseña de Ragondin: precio, modelos y qué sale del móvil',
    intro: 'Ragondin Assistant es una app para iPhone y Android que, según su creador, ejecuta modelos abiertos en el teléfono y funciona sin conexión. Esta reseña recoge su sitio web, su política de privacidad, sus términos, su ficha de App Store y su página de Google Play, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Ragondin Assistant ejecuta modelos abiertos en iPhone y Android sin conexión. Un Core enlazado puede recibir tus chats. Precio, modelos y privacidad.',
    twitterDescription: 'Ragondin Assistant ejecuta modelos abiertos en iPhone y Android sin conexión. Un Core enlazado puede recibir tus chats. Precio, modelos y privacidad.',
    audience: 'Personas que quieren saber si Ragondin ejecuta modelos de IA local en el teléfono, cuánto cuesta tras la prueba, qué puede salir del dispositivo y qué afirmaciones las fuentes no confirman.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Ragondin',
    targetKeywords: [
      'reseña ragondin',
      'ragondin assistant',
      'ragondin chat ia sin conexión',
      'ragondin.ai',
      'ragondin core',
      'ragondin privacidad',
      'ragondin iphone ia local',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant (versión 1.0.9, actualizada el 22 de diciembre de 2026) es una app para iPhone y Android que ejecuta modelos abiertos en el teléfono, con un mes de prueba gratis y después una compra única de 29,99 dólares estadounidenses.** Según su política de privacidad, los chats se quedan en el dispositivo salvo que enlaces un Ragondin Core, que los recibe.',
    quickAnswerTop: {
      es: {
        question: '¿Ragondin mantiene mis chats en el teléfono?',
        answer: 'Por defecto, según el creador. La política de privacidad dice que todo el procesamiento de IA ocurre en el dispositivo, salvo que elijas un modelo en un Ragondin Core enlazado. Tres funciones opcionales envían datos: la búsqueda web mediante DuckDuckGo, el Web Scraping y un Core enlazado, incluido un Core alojado que gestiona Ragondin.',
        bullets: [
          'Según el sitio web, la app cuesta 29,99 dólares estadounidenses una sola vez tras un mes de prueba gratis, comprada por separado en iPhone y Android.',
          'El primer arranque descarga un modelo de unos 0,5 a 1,6 GB, según el texto de App Store.',
          'La etiqueta de privacidad de App Store, rellenada por el desarrollador y no verificada por Apple, incluye el contenido del usuario entre los datos vinculados a ti.',
          'Según el sitio web, una versión gratuita para navegador funciona en [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai).',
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
        label: 'Antes de instalar Ragondin',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Ragondin?',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant es una app móvil que descarga un modelo abierto y responde preguntas, resúmenes y borradores en el dispositivo, con búsqueda web opcional y un servidor doméstico opcional llamado Core.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, dejas que descargue un modelo y chateas sin cuenta; según el creador, no se envía nada salvo que actives la búsqueda web, la lectura de páginas o un Core.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.9 figura como actualizada el 22 de diciembre de 2026 en App Store y Google Play; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: un mes gratis y luego una compra única de 29,99 dólares estadounidenses por tienda, según el sitio web; App Store muestra la compra como Ragondin Assistant Premium Lifetime.',
          'Modelos: según el creador, siete modelos abiertos, desde 530 MB hasta uno de 27.000 millones de parámetros; los más grandes necesitan más memoria.',
          'Creador: el vendedor en App Store es Ragondin Dev Inc y ninguna política indica dirección ni país, así que no se muestra bandera de sede.',
          'Base: sitio web, política de privacidad, términos y páginas de las tiendas, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Ragondin. Las afirmaciones de velocidad, calidad y privacidad que siguen son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Ragondin',
        content: '**Ragondin mantiene los chats en el teléfono por defecto, pero un Core enlazado los recibe, y la app es de pago cuando termina el mes de prueba.**',
        items: [
          'Lo que el sitio web no destaca: la [política de privacidad](https://ragondin.ai/privacy-policy) dice que un Core enlazado recibe tus conversaciones y que un Core alojado, que funciona en servidores de Ragondin, las guarda allí, mientras que la página de inicio dice que no existe un backend de Ragondin que pueda filtrar, vulnerarse o entregar datos. PromptQuorum no encontró ningún plan de Core alojado en las páginas leídas.',
          'Límites conocidos: el texto de App Store dice que un modelo del tamaño de un teléfono sabe menos que un gran chatbot en la nube, y la tienda lista solo inglés aunque el texto menciona inglés, francés y chino.',
          'Cuidado: la etiqueta de privacidad de App Store, rellenada por el desarrollador y no verificada por Apple, incluye el contenido del usuario (fotos o vídeos y otro contenido del usuario) entre los datos vinculados a ti para el funcionamiento de la app; la política asocia la salida de datos del teléfono con la búsqueda web, el Web Scraping y un Core enlazado.',
          'Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Private LLM](/es/power-local-llm/private-llm-review) u [Off Grid](/es/power-local-llm/off-grid-ai-review).',
          'Lo que añade esta página: precio, flujo de datos y plataformas de las páginas de las tiendas y de la política, en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ragondin.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: '¿Qué es Ragondin?',
        content: [
          '**Ragondin Assistant es una app de chat para iPhone y Android, creada por Ragondin Dev, que descarga un modelo de pesos abiertos y responde en el dispositivo.** Según el sitio web, también lee fotos y PDF, admite dictado, recuerda datos que puedes revisar y, en iPhone con 8 GB de memoria, crea imágenes sin conexión. Una versión gratuita para navegador ejecuta modelos más pequeños en tu ordenador.',
          'Ragondin AI publica además dos productos que esta reseña no cubre: Ragondin Core, un servidor gratuito para un Mac o un equipo Linux, y Ragondin Recall, una grabadora de reuniones de pago. No se encontró repositorio de código ni licencia de la app; el sitio presenta los modelos que usa, como Qwen, Gemma y MiniCPM, con licencia Apache 2.0. El nombre en la tienda es «Ragondin: Offline AI Chat» y assistant.ragondin.ai redirige al sitio ragondin.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Ragondin Assistant se instala desde App Store o Google Play, o se abre gratis en un navegador.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Dónde conseguirla': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            'Opción': 'Android',
            'Dónde conseguirla': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            'Opción': 'Navegador (gratis)',
            'Dónde conseguirla': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            'Opción': 'Política de privacidad',
            'Dónde conseguirla': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            'Opción': 'Servidor doméstico opcional',
            'Dónde conseguirla': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'Versión revisada: 1.0.9, figura como actualizada el 22 de diciembre de 2026 en App Store (datos de consulta de Apple) y en Google Play, la última actualización del proyecto en el momento de la comprobación. El archivo de App Store pesa 155,1 MB; los modelos se descargan aparte. Precio según el sitio web: un mes gratis y luego 29,99 dólares estadounidenses una sola vez, comprados por separado en cada tienda. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La app necesita un teléfono reciente, y los modelos más grandes exigen más memoria de la que tienen la mayoría de los teléfonos.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone',
            'Qué dicen las fuentes': 'iOS 16.4 o posterior; según el sitio web, un chip A14 o posterior (iPhone 12 y más nuevos)',
          },
          {
            Elemento: 'Android',
            'Qué dicen las fuentes': 'Al menos 4 GB de RAM, según el sitio web',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'El primer modelo ocupa unos 0,5 a 1,6 GB, los mayores hasta unos 4 GB cada uno, más unos 6 GB para las imágenes creadas en el teléfono',
          },
          {
            Elemento: 'Memoria para modelos grandes',
            'Qué dicen las fuentes': 'El modelo de 27.000 millones de parámetros necesita 8 GB; las imágenes en el teléfono requieren un iPhone 15 Pro, iPhone 16 o posterior',
          },
          {
            Elemento: 'Mac y Apple Vision',
            'Qué dicen las fuentes': 'App Store indica compatibilidad con Mac con chip Apple M1 o posterior y con Apple Vision; no dice si es una versión nativa',
          },
          {
            Elemento: 'Edad',
            'Qué dicen las fuentes': 'Según los términos, la app está pensada para usuarios de 16 años o más',
          },
        ],
        note: 'No se encontró ningún benchmark ni cifra de velocidad; según el texto de la tienda, las respuestas son rápidas en iPhone recientes y más lentas en los antiguos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede del sitio web o del texto de la tienda del creador; nada se ha probado.**',
        ],
        items: [
          '**Chat y escritura.** Preguntas, resúmenes de textos, notas y PDF, y borradores de correos y mensajes.',
          '**Modelos.** Siete modelos abiertos que lista el sitio, desde Qwen 3.5 0.8B (530 MB) hasta Bonsai 27B (3,8 GB, que el creador describe como comprimido a 1 bit); la app nombra sus ajustes Fastest, Quick, Everyday y Best.',
          '**Fotos.** Preguntas sobre una foto, como un menú o un recibo, con un modelo de visión opcional de unos 4 GB.',
          '**Voz.** Dictado, que según el texto de la tienda se ejecuta en el teléfono.',
          '**Imágenes.** En iPhone con 8 GB de memoria, tras una descarga única de unos 6 GB; según el texto de la tienda, una imagen de 512 píxeles tarda unos minutos.',
          '**Memoria e instrucciones.** Instrucciones guardadas y datos recordados que puedes leer, editar o borrar, y una función Brain que escribe páginas a partir de tus chats, según las notas de la versión 1.0.9.',
          '**Extras opcionales.** Búsqueda web mediante DuckDuckGo, Web Scraping y un Ragondin Core enlazado para modelos mayores, según la política de privacidad y el sitio web.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, todo el procesamiento de IA ocurre en el dispositivo salvo que elijas un modelo en un Ragondin Core enlazado, y la app no usa analítica, SDK publicitarios ni telemetría.** Tres funciones opcionales envían datos y están desactivadas por defecto: la búsqueda web envía tu consulta a DuckDuckGo, el Web Scraping abre páginas desde tu teléfono y un Core enlazado recibe tus conversaciones.',
          'La política, actualizada el 1 de noviembre de 2026, dice que un Core puede ser tu propio ordenador, el de un equipo o un Core alojado que Ragondin gestiona para suscriptores. En un Core alojado, las conversaciones se guardan en un servidor de Ragondin, y el propietario de un Core de equipo puede leer los chats que contiene. Fuera de la red doméstica, la app llega a un Core mediante un túnel cifrado de extremo a extremo cuyos relés gestiona iroh (number0). Los sitios web cuentan visitas con herramientas del creador y sin cookies. La etiqueta de privacidad de App Store, rellenada por el desarrollador y no verificada por Apple, incluye el contenido del usuario entre los datos vinculados a ti para el funcionamiento de la app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren una app de chat sin conexión en iPhone o Android** y prefieren una compra única a una suscripción.',
          '**Viajeros y personas que se desplazan a diario** que quieren respuestas sin conexión una vez descargado un modelo.',
          '**Personas que ya tienen un ordenador en casa** y quizá quieran enlazarlo como servidor opcional para modelos mayores.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de las respuestas.** El creador no publica ningún benchmark y PromptQuorum no ejecutó ningún prompt.',
          '**Declaraciones de privacidad.** Las afirmaciones de ausencia de telemetría y de uso sin conexión no se contrastaron con el tráfico de red.',
          '**Core alojado.** La política menciona un Core alojado para suscriptores; en las páginas leídas no se encontró ningún plan ni precio.',
          '**Versión para Mac.** La tienda indica compatibilidad con Mac, pero no si es una app nativa.',
          '**Código y licencia.** No se encontró repositorio de código ni texto de licencia de la app.',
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
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat de código abierto que descarga o importa modelos',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'App nativa para iPhone y Mac',
          },
          {
            App: '[Off Grid](/es/power-local-llm/off-grid-ai-review)',
            Plataformas: 'iPhone, Android, Mac, Windows, Linux',
            'Precio / licencia': 'Núcleo gratis con nivel Pro de pago / MIT (móvil), AGPL-3.0 (escritorio)',
            'Diferencia clave': 'IA local de núcleo abierto en teléfono y escritorio',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Ragondin.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ragondin funciona sin conexión?',
            a: 'Según el creador, sí, tras la descarga única del modelo, también en modo avión. PromptQuorum no lo ha probado sin red.',
          },
          {
            q: '¿Ragondin es gratis?',
            a: 'Según el sitio web, un mes es gratis y después hay una compra única de 29,99 dólares estadounidenses, comprada por separado en iPhone y Android; la versión para navegador es gratuita. App Store muestra la compra como Ragondin Assistant Premium Lifetime a 29,99 dólares estadounidenses.',
          },
          {
            q: '¿Ragondin envía mis chats a un servidor?',
            a: 'Según la política de privacidad, no, salvo que enlaces un Ragondin Core o actives la búsqueda web o la lectura de páginas. Un Core enlazado recibe tus conversaciones y un Core alojado las guarda en un servidor de Ragondin.',
          },
          {
            q: '¿Quién crea Ragondin?',
            a: 'El vendedor en App Store es Ragondin Dev Inc y el pie del sitio dice Ragondin Dev. Los términos se rigen por la ley de Delaware, pero ninguna política de privacidad ni aviso legal indica dirección ni país, así que el directorio no muestra bandera.',
          },
          {
            q: '¿Cuál es la última versión de Ragondin?',
            a: 'La versión 1.0.9, que figura como actualizada el 22 de diciembre de 2026 en ambas tiendas. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Ragondin Assistant es una app móvil reciente que, según su creador, ejecuta modelos abiertos sin conexión, sin cuenta y con un precio único tras un mes de prueba. En contra: un Core enlazado o alojado recibe los chats, la etiqueta de privacidad de la tienda incluye el contenido del usuario entre los datos vinculados, no se encontró código ni licencia, y ninguna afirmación de velocidad, calidad o privacidad se probó aquí. Lee primero la política de privacidad; después prueba la versión gratuita para navegador o la prueba con un modelo pequeño antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Ragondin](https://ragondin.ai) — producto, modelos y precios, leído el 26 de diciembre de 2026.',
          '[Política de privacidad de Ragondin](https://ragondin.ai/privacy-policy) — actualizada el 1 de noviembre de 2026.',
          '[Términos de Ragondin](https://ragondin.ai/terms) — actualizados el 20 de mayo de 2026.',
          '[Ficha de App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — versión 1.0.9, compra integrada y etiqueta de privacidad.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — versión 1.0.9, actualizada el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de IA local gratuito y de código abierto para iPhone y Android.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de IA local de pago para iPhone y Mac.',
          '[Reseña de Off Grid](/es/power-local-llm/off-grid-ai-review) — una app de IA local de núcleo abierto para teléfono y escritorio.',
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
    title: 'Avis Ragondin : ce qui quitte le téléphone si vous liez un Core',
    seoTitle: 'Avis Ragondin : prix, modèles et ce qui quitte le mobile',
    intro: 'Ragondin Assistant est une application iPhone et Android qui, selon son éditeur, exécute des modèles ouverts sur le téléphone et fonctionne hors ligne. Cet avis reprend son site, sa politique de confidentialité, ses conditions, sa fiche App Store et sa page Google Play, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Ragondin Assistant exécute des modèles ouverts sur iPhone et Android, hors ligne. Un Core lié peut recevoir vos chats. Prix, modèles, confidentialité.',
    twitterDescription: 'Ragondin Assistant exécute des modèles ouverts sur iPhone et Android, hors ligne. Un Core lié peut recevoir vos chats. Prix, modèles, confidentialité.',
    audience: 'Les personnes qui veulent savoir si Ragondin exécute des modèles d’IA locale sur le téléphone, ce qu’il coûte après l’essai, ce qui peut quitter l’appareil et quelles affirmations les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Ragondin',
    targetKeywords: [
      'avis ragondin',
      'ragondin assistant',
      'ragondin chat ia hors ligne',
      'ragondin.ai',
      'ragondin core',
      'ragondin confidentialité',
      'ragondin iphone ia locale',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant (version 1.0.9, mise à jour le 22 décembre 2026) est une application iPhone et Android qui exécute des modèles ouverts sur le téléphone, avec un mois d’essai gratuit puis un achat unique de 29,99 dollars US.** Selon sa politique de confidentialité, les chats restent sur l’appareil, sauf si vous liez un Ragondin Core, qui les reçoit.',
    quickAnswerTop: {
      fr: {
        question: 'Ragondin garde-t-il mes chats sur le téléphone ?',
        answer: 'Par défaut, selon l’éditeur. La politique de confidentialité indique que tout le traitement par l’IA se fait sur l’appareil, sauf si vous choisissez un modèle sur un Ragondin Core lié. Trois fonctions facultatives envoient des données : la recherche web via DuckDuckGo, le Web Scraping et un Core lié, y compris un Core hébergé que Ragondin exploite.',
        bullets: [
          'Selon le site, l’application coûte 29,99 dollars US une fois après un mois d’essai gratuit, achetée séparément sur iPhone et Android.',
          'Le premier lancement télécharge un modèle d’environ 0,5 à 1,6 Go, selon le texte de l’App Store.',
          'L’étiquette de confidentialité de l’App Store, remplie par le développeur et non vérifiée par Apple, classe le contenu utilisateur parmi les données liées à vous.',
          'Une version gratuite pour navigateur fonctionne sur [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai), selon le site.',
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
        label: 'Avant d’installer Ragondin',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Ragondin ?',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant est une application mobile qui télécharge un modèle ouvert et répond aux questions, résumés et brouillons sur l’appareil, avec une recherche web facultative et un serveur domestique facultatif appelé Core.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application, laissez un modèle se télécharger et discutez sans compte ; selon l’éditeur, rien n’est envoyé tant que vous n’activez pas la recherche web, la lecture de pages ou un Core.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.9 est indiquée comme mise à jour le 22 décembre 2026 sur l’App Store et Google Play ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : un mois gratuit, puis un achat unique de 29,99 dollars US par boutique, selon le site ; l’App Store nomme l’achat Ragondin Assistant Premium Lifetime.',
          'Modèles : selon l’éditeur, sept modèles ouverts de 530 Mo à un modèle de 27 milliards de paramètres ; les plus gros demandent plus de mémoire.',
          'Éditeur : le vendeur sur l’App Store est Ragondin Dev Inc et aucune politique n’indique d’adresse ni de pays, donc aucun drapeau de siège n’est affiché.',
          'Base : site, politique de confidentialité, conditions et pages des boutiques, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Ragondin. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Ragondin',
        content: '**Ragondin garde les chats sur le téléphone par défaut, mais un Core lié les reçoit, et l’application devient payante après le mois d’essai.**',
        items: [
          'Ce que le site ne met pas en avant : la [politique de confidentialité](https://ragondin.ai/privacy-policy) indique qu’un Core lié reçoit vos conversations et qu’un Core hébergé, qui tourne sur des serveurs de Ragondin, les y stocke, alors que la page d’accueil affirme qu’aucun serveur Ragondin ne peut fuiter, être piraté ou livrer vos données. PromptQuorum n’a trouvé aucune offre de Core hébergé sur les pages lues.',
          'Limites connues : le texte de l’App Store dit qu’un modèle de taille téléphone en sait moins qu’un grand chatbot cloud, et la boutique n’indique que l’anglais alors que le texte mentionne l’anglais, le français et le chinois.',
          'Prudence : l’étiquette de confidentialité de l’App Store, remplie par le développeur et non vérifiée par Apple, classe le contenu utilisateur (photos ou vidéos et autre contenu utilisateur) parmi les données liées à vous pour le fonctionnement de l’application ; la politique rattache la sortie de données du téléphone à la recherche web, au Web Scraping et à un Core lié.',
          'Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Private LLM](/fr/power-local-llm/private-llm-review) ou [Off Grid](/fr/power-local-llm/off-grid-ai-review).',
          'Ce que cette page ajoute : prix, flux de données et plateformes tirés des pages des boutiques et de la politique, au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ragondin.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'Qu’est-ce que Ragondin ?',
        content: [
          '**Ragondin Assistant est une application de chat pour iPhone et Android, éditée par Ragondin Dev, qui télécharge un modèle ouvert et répond sur l’appareil.** Selon le site, elle lit aussi des photos et des PDF, prend la dictée, retient des faits que vous pouvez consulter et, sur les iPhone dotés de 8 Go de mémoire, crée des images hors ligne. Une version gratuite pour navigateur exécute de plus petits modèles sur votre ordinateur.',
          'Ragondin AI publie aussi deux produits que cet avis ne couvre pas : Ragondin Core, un serveur gratuit pour un Mac ou un ordinateur Linux, et Ragondin Recall, un enregistreur de réunions payant. Aucun dépôt de code source ni licence de l’application n’a été trouvé ; le site présente les modèles utilisés, comme Qwen, Gemma et MiniCPM, comme sous licence Apache 2.0. Le nom dans la boutique est « Ragondin: Offline AI Chat », et assistant.ragondin.ai redirige vers le site ragondin.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Ragondin Assistant s’installe depuis l’App Store ou Google Play, ou s’ouvre gratuitement dans un navigateur.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Où l’obtenir': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            Option: 'Android',
            'Où l’obtenir': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            Option: 'Navigateur (gratuit)',
            'Où l’obtenir': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            Option: 'Serveur domestique facultatif',
            'Où l’obtenir': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'Version examinée : 1.0.9, indiquée comme mise à jour le 22 décembre 2026 sur l’App Store (données de recherche d’Apple) et sur Google Play, dernière mise à jour en amont au moment de la vérification. Le fichier App Store pèse 155,1 Mo ; les modèles se téléchargent séparément. Prix selon le site : un mois gratuit, puis 29,99 dollars US une fois, achetés séparément dans chaque boutique. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’application demande un téléphone récent, et les plus gros modèles exigent plus de mémoire que la plupart des téléphones n’en ont.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 16.4 ou ultérieur ; selon le site, une puce A14 ou plus récente (iPhone 12 et suivants)',
          },
          {
            'Élément': 'Android',
            'Ce que disent les sources': 'Au moins 4 Go de RAM, selon le site',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Le premier modèle fait environ 0,5 à 1,6 Go, les plus gros jusqu’à environ 4 Go chacun, plus environ 6 Go pour les images créées sur le téléphone',
          },
          {
            'Élément': 'Mémoire pour les gros modèles',
            'Ce que disent les sources': 'Le modèle de 27 milliards de paramètres demande 8 Go ; les images sur le téléphone demandent un iPhone 15 Pro, un iPhone 16 ou plus récent',
          },
          {
            'Élément': 'Mac et Apple Vision',
            'Ce que disent les sources': 'L’App Store indique une compatibilité avec les Mac dotés d’une puce Apple M1 ou plus récente et avec Apple Vision ; il ne dit pas s’il s’agit d’une version native',
          },
          {
            'Élément': 'Âge',
            'Ce que disent les sources': 'Selon les conditions, l’application s’adresse aux utilisateurs de 16 ans et plus',
          },
        ],
        note: 'Aucun benchmark ni chiffre de vitesse n’a été trouvé ; selon le texte de la boutique, les réponses sont rapides sur les iPhone récents et plus lentes sur les anciens.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous vient du site ou du texte de la boutique de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat et rédaction.** Questions, résumés de textes, de notes et de PDF, et brouillons d’e-mails et de messages.',
          '**Modèles.** Sept modèles ouverts présentés sur le site, de Qwen 3.5 0.8B (530 Mo) à Bonsai 27B (3,8 Go, que l’éditeur décrit comme compressé à 1 bit) ; l’application nomme ses préréglages Fastest, Quick, Everyday et Best.',
          '**Photos.** Questions sur une photo, par exemple un menu ou un reçu, avec un modèle de vision facultatif d’environ 4 Go.',
          '**Voix.** Dictée, qui, selon le texte de la boutique, s’exécute sur le téléphone.',
          '**Images.** Sur les iPhone dotés de 8 Go de mémoire, après un téléchargement unique d’environ 6 Go ; selon le texte de la boutique, une image de 512 pixels prend quelques minutes.',
          '**Mémoire et consignes.** Consignes enregistrées et faits retenus que vous pouvez lire, modifier ou supprimer, et une fonction Brain qui rédige des pages à partir de vos chats, selon les notes de la version 1.0.9.',
          '**Extras facultatifs.** Recherche web via DuckDuckGo, Web Scraping et un Ragondin Core lié pour de plus gros modèles, selon la politique de confidentialité et le site.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, tout le traitement par l’IA se fait sur l’appareil, sauf si vous choisissez un modèle sur un Ragondin Core lié, et l’application n’utilise ni analyse, ni SDK publicitaire, ni télémétrie.** Trois fonctions facultatives envoient des données et sont désactivées par défaut : la recherche web envoie votre requête à DuckDuckGo, le Web Scraping ouvre des pages depuis votre téléphone, et un Core lié reçoit vos conversations.',
          'La politique, mise à jour le 1er novembre 2026, indique qu’un Core peut être votre propre ordinateur, celui d’une équipe, ou un Core hébergé que Ragondin exploite pour ses abonnés. Sur un Core hébergé, les conversations sont stockées sur un serveur de Ragondin, et le propriétaire d’un Core d’équipe peut lire les chats qui y sont conservés. Hors du réseau domestique, l’application joint un Core par un tunnel chiffré de bout en bout dont les relais sont exploités par iroh (number0). Les sites comptent les visites avec les outils de l’éditeur et sans cookies. L’étiquette de confidentialité de l’App Store, remplie par le développeur et non vérifiée par Apple, classe le contenu utilisateur parmi les données liées à vous pour le fonctionnement de l’application.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, non des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent une application de chat hors ligne sur iPhone ou Android** et préfèrent un achat unique à un abonnement.',
          '**Les voyageurs et les navetteurs** qui veulent des réponses sans connexion une fois un modèle téléchargé.',
          '**Les personnes qui font déjà tourner un ordinateur à la maison** et voudraient le lier comme serveur facultatif pour de plus gros modèles.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse des réponses.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a exécuté aucune requête.',
          '**Déclarations de confidentialité.** Les affirmations sur l’absence de télémétrie et le mode hors ligne n’ont pas été vérifiées sur le trafic réseau.',
          '**Core hébergé.** La politique mentionne un Core hébergé pour les abonnés ; aucune offre ni aucun prix n’a été trouvé sur les pages lues.',
          '**Version Mac.** La boutique indique une compatibilité Mac, sans préciser s’il s’agit d’une application native.',
          '**Code source et licence.** Aucun dépôt de code source ni texte de licence de l’application n’a été trouvé.',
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
            App: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client de chat open source qui télécharge ou importe des modèles',
          },
          {
            App: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Application native pour iPhone et Mac',
          },
          {
            App: '[Off Grid](/fr/power-local-llm/off-grid-ai-review)',
            Plateformes: 'iPhone, Android, Mac, Windows, Linux',
            'Prix / licence': 'Noyau gratuit avec niveau Pro payant / MIT (mobile), AGPL-3.0 (bureau)',
            'Différence principale': 'IA locale open core sur téléphone et ordinateur',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque application. Aucune n’a été testée face à Ragondin.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ragondin fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, oui, après le téléchargement unique du modèle, y compris en mode avion. PromptQuorum ne l’a pas testé sans réseau.',
          },
          {
            q: 'Ragondin est-il gratuit ?',
            a: 'Selon le site, un mois est gratuit, puis il faut un achat unique de 29,99 dollars US, acheté séparément sur iPhone et Android ; la version pour navigateur est gratuite. L’App Store nomme l’achat Ragondin Assistant Premium Lifetime à 29,99 dollars US.',
          },
          {
            q: 'Ragondin envoie-t-il mes chats à un serveur ?',
            a: 'Selon la politique de confidentialité, non, sauf si vous liez un Ragondin Core ou activez la recherche web ou la lecture de pages. Un Core lié reçoit vos conversations, et un Core hébergé les stocke sur un serveur de Ragondin.',
          },
          {
            q: 'Qui édite Ragondin ?',
            a: 'Le vendeur sur l’App Store est Ragondin Dev Inc et le pied de page du site indique Ragondin Dev. Les conditions relèvent du droit du Delaware, mais aucune politique de confidentialité ni mention légale n’indique d’adresse ni de pays, donc l’annuaire n’affiche aucun drapeau.',
          },
          {
            q: 'Quelle est la dernière version de Ragondin ?',
            a: 'La version 1.0.9, indiquée comme mise à jour le 22 décembre 2026 sur les deux boutiques. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ragondin Assistant est une application mobile récente qui, selon son éditeur, exécute des modèles ouverts hors ligne, sans compte et avec un prix unique après un mois d’essai. En face : un Core lié ou hébergé reçoit les chats, l’étiquette de confidentialité de la boutique classe le contenu utilisateur parmi les données liées, aucun code source ni licence n’a été trouvé, et aucune affirmation de vitesse, de qualité ou de confidentialité n’a été testée ici. Lisez d’abord la politique de confidentialité, puis essayez la version gratuite pour navigateur ou l’essai avec un petit modèle avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Ragondin](https://ragondin.ai) — produit, modèles et prix, lu le 26 décembre 2026.',
          '[Politique de confidentialité de Ragondin](https://ragondin.ai/privacy-policy) — mise à jour le 1er novembre 2026.',
          '[Conditions de Ragondin](https://ragondin.ai/terms) — mises à jour le 20 mai 2026.',
          '[Fiche App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — version 1.0.9, achat intégré et étiquette de confidentialité.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — version 1.0.9, mise à jour le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client open source gratuit d’IA locale pour iPhone et Android.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application d’IA locale payante pour iPhone et Mac.',
          '[Avis Off Grid](/fr/power-local-llm/off-grid-ai-review) — une application d’IA locale open core pour téléphone et ordinateur.',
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
    title: 'Ragondinレビュー：Coreをつなぐと端末の外へ出るもの',
    seoTitle: 'Ragondinレビュー：料金・モデル・端末の外へ出るデータ',
    intro: 'Ragondin Assistantは、開発元によるとオープンなモデルをスマートフォン上で動かし、オフラインでも使えるiPhone・Android向けアプリです。このレビューは、2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、App Storeの掲載ページ、Google Playのページに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'Ragondin Assistantはオープンなモデルをオフラインで動かすiPhone・Androidアプリ。連携したCoreはチャットを受け取ります。料金、モデル、ストアのプライバシーラベル。',
    twitterDescription: 'Ragondin Assistantはオープンなモデルをオフラインで動かすiPhone・Androidアプリ。連携したCoreはチャットを受け取ります。料金、モデル、ストアのプライバシーラベル。',
    audience: 'RagondinがローカルAIモデルをスマートフォン上で動かすのか、無料期間のあとの料金、端末の外へ出うるデータ、出典で確認できなかった点を知りたい人。',
    readTime: '約7分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ragondin レビュー',
    targetKeywords: [
      'ragondin レビュー',
      'ragondin assistant',
      'ragondin オフライン ai チャット',
      'ragondin.ai',
      'ragondin core',
      'ragondin プライバシー',
      'ragondin iphone ローカルai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant（バージョン1.0.9、2026年12月22日更新）は、オープンなモデルをスマートフォン上で動かすiPhone・Android向けアプリで、1か月の無料体験のあとは29.99米ドルの買い切りです。** プライバシーポリシーによると、Ragondin Coreを連携しない限りチャットは端末内にとどまり、連携するとCoreが受け取ります。',
    quickAnswerTop: {
      ja: {
        question: 'Ragondinはチャットをスマートフォンの中にとどめますか？',
        answer: '開発元によれば、初期設定ではとどめます。プライバシーポリシーは、連携したRagondin Core上のモデルを選ばない限り、AI処理はすべて端末内で行われると述べています。データを外へ送る機能は3つの任意機能で、DuckDuckGoによるウェブ検索、Web Scraping、そしてRagondinが運用するホスト型Coreを含む連携したCoreです。',
        bullets: [
          '公式サイトによると、価格は1か月の無料体験のあと29.99米ドルの買い切りで、iPhone版とAndroid版は別々に購入します。',
          'App Storeの説明によると、初回起動時に約0.5〜1.6GBのモデルを1つダウンロードします。',
          'App Storeのプライバシーラベルは開発元が記入したもので、Appleは確認していません。そこではユーザコンテンツが「ユーザにリンクされるデータ」に挙げられています。',
          '公式サイトによると、無料のブラウザ版が[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)で動きます。',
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
        label: 'Ragondinをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Ragondinとは？',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistantは、オープンなモデルをダウンロードして質問・要約・下書きを端末上で処理するスマートフォンアプリで、任意のウェブ検索と、Coreと呼ばれる任意のホームサーバーがあります。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れてモデルを1つダウンロードすれば、アカウントなしでチャットできます。開発元によれば、ウェブ検索・ページ読み取り・Coreをオンにしない限り何も送信されません。',
          },
        ],
        items: [
          'メンテナンス：バージョン1.0.9は、App StoreとGoogle Playの両方で2026年12月22日の更新と表示されており、放置プロジェクトの警告は該当しません。',
          '価格：公式サイトによると1か月無料、その後は各ストアで29.99米ドルの買い切り。App Storeでは購入項目が「Ragondin Assistant Premium Lifetime」と表示されます。',
          'モデル：開発元によると、530MBのものから270億パラメータのものまでオープンなモデルが7つあり、大きいモデルほどスマートフォンのメモリが必要です。',
          '開発元：App Storeの販売元はRagondin Dev Incで、住所や国を記したポリシーは見つからなかったため、所在国の旗は表示しません。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、ストアのページ。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはRagondinをインストール・実行・計測していません。以下の速度、回答品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ragondinをインストールする前に',
        content: '**Ragondinは初期設定ではチャットを端末内にとどめますが、連携したCoreはチャットを受け取り、1か月の無料体験のあとは有料になります。**',
        items: [
          '公式サイトが前面に出していない点：[プライバシーポリシー](https://ragondin.ai/privacy-policy)によると、連携したCoreは会話を受け取り、Ragondinのサーバー上で動くホスト型Coreは会話をそこに保存します。一方トップページには「漏えいや侵害、引き渡しの対象になるRagondinのバックエンドはない」とあります。確認したページにホスト型Coreのプランは見つかりませんでした。',
          '既知の制約：App Storeの説明は、スマートフォン向けの小さなモデルは大規模なクラウドのチャットボットより知識が少ないと述べています。また、説明文は英語・フランス語・中国語に触れていますが、ストアの対応言語は英語のみです。',
          '注意点：App Storeのプライバシーラベルは開発元が記入したもので、Appleは確認していません。そこではユーザコンテンツ（写真または動画、その他のユーザコンテンツ）がアプリ機能のために「ユーザにリンクされるデータ」に挙げられています。ポリシーは、端末の外へデータが出るのをウェブ検索、Web Scraping、連携したCoreに結びつけています。',
          '代替：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)、[Off Grid](/ja/power-local-llm/off-grid-ai-review)。',
          'このページの付加価値：ストアのページとポリシーから、価格・データの流れ・対応プラットフォームを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはRagondinをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'Ragondinとは？',
        content: [
          '**Ragondin Assistantは、Ragondin Devが提供するiPhone・Android向けのチャットアプリで、オープンウェイトのモデルをダウンロードして端末上で回答します。** 公式サイトによると、写真やPDFの読み取り、音声入力、確認できる形での記憶、メモリ8GBのiPhoneでのオフライン画像生成にも対応します。無料のブラウザ版では、より小さなモデルをお使いのパソコン上で動かします。',
          'Ragondin AIは、このレビューが扱わない製品をほかに2つ公開しています。MacまたはLinuxパソコン向けの無料サーバーRagondin Coreと、有料の会議レコーダーRagondin Recallです。アプリのソースリポジトリやライセンスは見つかりませんでした。サイトは、使用するQwen、Gemma、MiniCPMなどのモデルをApache 2.0ライセンスと記しています。ストア上の名称は「Ragondin: Offline AI Chat」で、assistant.ragondin.aiは公式サイトのragondin.aiへ転送されます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Ragondin AssistantはApp StoreまたはGoogle Playから入手するか、ブラウザで無料で開けます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '入手方法': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            '項目': 'Android',
            '入手方法': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            '項目': 'ブラウザ（無料）',
            '入手方法': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            '項目': '任意のホームサーバー',
            '入手方法': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: '確認したバージョン：1.0.9。App Store（Appleの照会データ）とGoogle Playで2026年12月22日の更新と表示されており、確認時点での最新のアップストリーム更新です。App Storeのファイルサイズは155.1MBで、モデルは別途ダウンロードします。公式サイトによる価格は、1か月無料のあと各ストアで別々に29.99米ドルの買い切りです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**比較的新しいスマートフォンが必要で、最大級のモデルは多くのスマートフォンが持つメモリを上回ります。**',
        ],
        columns: [
          '項目',
          '出典の記述',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '出典の記述': 'iOS 16.4以降。公式サイトによるとA14チップ以降（iPhone 12以降）',
          },
          {
            '項目': 'Android',
            '出典の記述': '公式サイトによるとRAM 4GB以上',
          },
          {
            '項目': 'ストレージ',
            '出典の記述': '最初のモデルは約0.5〜1.6GB、大きいモデルは1つあたり最大約4GB、端末上で画像を作る場合はさらに約6GB',
          },
          {
            '項目': '大きなモデルに必要なメモリ',
            '出典の記述': '270億パラメータのモデルは8GBが必要。端末上の画像生成にはiPhone 15 Pro、iPhone 16以降が必要',
          },
          {
            '項目': 'MacとApple Vision',
            '出典の記述': 'App StoreはApple M1チップ以降のMacとApple Visionとの互換性を表示。ネイティブ版かどうかは記載なし',
          },
          {
            '項目': '年齢',
            '出典の記述': '利用規約によると、16歳以上のユーザ向け',
          },
        ],
        note: 'ベンチマークや速度の数値は見つかりませんでした。ストアの説明では、新しいiPhoneでは速く、古いiPhoneでは遅くなるとされています。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元の公式サイトまたはストアの説明に基づくもので、どれも検証していません。**',
        ],
        items: [
          '**チャットと文章作成。** 質問、テキスト・メモ・PDFの要約、メールやメッセージの下書き。',
          '**モデル。** サイトに掲載された7つのオープンなモデル。Qwen 3.5 0.8B（530MB）からBonsai 27B（3.8GB、開発元は1ビットに圧縮したと説明）まであり、アプリ内のプリセット名はFastest、Quick、Everyday、Bestです。',
          '**写真。** メニューやレシートなどの写真について質問できます。約4GBの任意のビジョンモデルを使います。',
          '**音声。** 音声入力。ストアの説明によると端末上で動作します。',
          '**画像生成。** メモリ8GBのiPhoneで、約6GBの初回ダウンロードのあとに利用可能。ストアの説明によると、512ピクセルの画像に数分かかります。',
          '**記憶と指示。** 保存した指示や、閲覧・編集・削除できる記憶。1.0.9のリリースノートによると、チャットからページを書き出すBrain機能もあります。',
          '**任意の追加機能。** DuckDuckGoによるウェブ検索、Web Scraping、より大きなモデルのための連携したRagondin Core。プライバシーポリシーと公式サイトによります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、連携したRagondin Core上のモデルを選ばない限りAI処理はすべて端末内で行われ、アプリには分析、広告SDK、テレメトリがありません。** データを外へ送る機能は3つの任意機能で、初期設定ではオフです。ウェブ検索は検索語をDuckDuckGoへ送り、Web Scrapingはスマートフォンからページを開き、連携したCoreは会話を受け取ります。',
          '2026年11月1日更新のポリシーによると、Coreはご自身のパソコン、チームのパソコン、または購読者向けにRagondinが運用するホスト型Coreのいずれかです。ホスト型Coreでは会話がRagondinのサーバーに保存され、チームのCoreではその所有者が保存されたチャットを読めます。自宅ネットワークの外では、iroh（number0）が運用するリレーを使ったエンドツーエンド暗号化トンネル経由でCoreに接続します。ウェブサイトの訪問数は開発元自身のツールでCookieなしに集計されます。App Storeのプライバシーラベルは開発元が記入したもので、Appleは確認していません。そこではユーザコンテンツがアプリ機能のために「ユーザにリンクされるデータ」に挙げられています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneやAndroidで、オフラインチャットアプリを使いたい人**で、サブスクリプションより買い切りを好む人。',
          '**旅行者や通勤者**で、モデルをダウンロードしたあとは接続なしで回答を得たい人。',
          '**すでに自宅でパソコンを動かしている人**で、より大きなモデル用の任意のサーバーとして連携したい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答の品質と速度。** 開発元はベンチマークを公開しておらず、PromptQuorumもプロンプトを実行していません。',
          '**プライバシーに関する記述。** テレメトリなし・オフライン動作の主張は、ネットワーク通信で確認していません。',
          '**ホスト型Core。** ポリシーは購読者向けのホスト型Coreに触れていますが、確認したページにプランや価格は見つかりませんでした。',
          '**Mac版。** ストアはMacとの互換性を表示していますが、ネイティブアプリかどうかは記載がありません。',
          '**ソースとライセンス。** ソースリポジトリやアプリのライセンス文は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応プラットフォーム': 'iPhone、Android',
            '価格・ライセンス': '無料／MIT',
            '主な違い': 'モデルをダウンロードまたはインポートするオープンソースのチャットクライアント',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応プラットフォーム': 'iPhone、Mac',
            '価格・ライセンス': '有料／クローズドソース',
            '主な違い': 'iPhoneとMac向けのネイティブアプリ',
          },
          {
            'アプリ': '[Off Grid](/ja/power-local-llm/off-grid-ai-review)',
            '対応プラットフォーム': 'iPhone、Android、Mac、Windows、Linux',
            '価格・ライセンス': '無料のコア＋有料のProプラン／MIT（モバイル）、AGPL-3.0（デスクトップ）',
            '主な違い': 'スマートフォンとデスクトップにまたがるオープンコアのローカルAI',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリのページで最新情報をご確認ください。いずれもRagondinと比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ragondinはオフラインで動きますか？',
            a: '開発元によれば、モデルを一度ダウンロードしたあとは機内モードでも動きます。PromptQuorumはネットワークを切った状態では試していません。',
          },
          {
            q: 'Ragondinは無料ですか？',
            a: '公式サイトによると1か月は無料で、そのあとは29.99米ドルの買い切りです。iPhone版とAndroid版は別々に購入します。ブラウザ版は無料です。App Storeでは購入項目が「Ragondin Assistant Premium Lifetime」29.99米ドルと表示されます。',
          },
          {
            q: 'Ragondinはチャットをサーバーに送りますか？',
            a: 'プライバシーポリシーによると、Ragondin Coreを連携するか、ウェブ検索やページ読み取りをオンにしない限り送りません。連携したCoreは会話を受け取り、ホスト型CoreはRagondinのサーバーに保存します。',
          },
          {
            q: 'Ragondinは誰が作っていますか？',
            a: 'App Storeの販売元はRagondin Dev Incで、サイトのフッターにはRagondin Devとあります。利用規約の準拠法はデラウェア州法ですが、プライバシーポリシーや運営者情報に会社の住所や国の記載はないため、ディレクトリには旗を表示していません。',
          },
          {
            q: 'Ragondinの最新バージョンは？',
            a: 'バージョン1.0.9で、両ストアで2026年12月22日の更新と表示されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Ragondin Assistantは、開発元によればオープンなモデルをオフラインで動かし、アカウント不要で、1か月の無料体験のあとは買い切りという新しいスマートフォンアプリです。一方で、連携したCoreやホスト型Coreはチャットを受け取り、ストアのプライバシーラベルはユーザコンテンツをリンクされるデータに挙げ、ソースやライセンスは見つからず、速度・品質・プライバシーの主張はここでは検証していません。まずプライバシーポリシーを読み、支払う前に無料のブラウザ版か、小さなモデルでの無料体験を試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Ragondin公式サイト](https://ragondin.ai) — 製品、モデル、価格。2026年12月26日に確認。',
          '[Ragondinのプライバシーポリシー](https://ragondin.ai/privacy-policy) — 2026年11月1日更新。',
          '[Ragondinの利用規約](https://ragondin.ai/terms) — 2026年5月20日更新。',
          '[App Storeの掲載ページ](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — バージョン1.0.9、アプリ内課金、プライバシーラベル。',
          '[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — バージョン1.0.9、2026年12月22日更新。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けの無料のオープンソース ローカルAIクライアント。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iPhoneとMac向けの有料ローカルAIアプリ。',
          '[Off Gridレビュー](/ja/power-local-llm/off-grid-ai-review) — スマートフォンとデスクトップ向けのオープンコアのローカルAIアプリ。',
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
    title: 'Análise do Ragondin: o que sai do celular quando você liga um Core',
    seoTitle: 'Análise do Ragondin: preço, modelos e o que sai do celular',
    intro: 'O Ragondin Assistant é um app para iPhone e Android que, segundo o fabricante, executa modelos abertos no celular e funciona offline. Esta análise reflete o site, a política de privacidade, os termos, a página da App Store e a página do Google Play, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Ragondin Assistant executa modelos abertos no iPhone e no Android, offline. Um Core ligado pode receber seus chats. Preço, modelos e privacidade.',
    twitterDescription: 'O Ragondin Assistant executa modelos abertos no iPhone e no Android, offline. Um Core ligado pode receber seus chats. Preço, modelos e privacidade.',
    audience: 'Pessoas que querem saber se o Ragondin executa modelos de IA local no celular, quanto custa depois do teste, o que pode sair do aparelho e quais afirmações as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Ragondin',
    targetKeywords: [
      'análise ragondin',
      'ragondin assistant',
      'ragondin chat ia offline',
      'ragondin.ai',
      'ragondin core',
      'ragondin privacidade',
      'ragondin iphone ia local',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**O Ragondin Assistant (versão 1.0.9, atualizada em 22 de dezembro de 2026) é um app para iPhone e Android que executa modelos abertos no celular, com um mês de teste grátis e depois uma compra única de 29,99 dólares americanos.** Segundo a política de privacidade, os chats ficam no aparelho, a menos que você ligue um Ragondin Core, que os recebe.',
    quickAnswerTop: {
      pt: {
        question: 'O Ragondin mantém meus chats no celular?',
        answer: 'Por padrão, segundo o fabricante. A política de privacidade diz que todo o processamento de IA acontece no aparelho, a menos que você escolha um modelo em um Ragondin Core ligado. Três recursos opcionais enviam dados: a busca na web pelo DuckDuckGo, o Web Scraping e um Core ligado, inclusive um Core hospedado que a Ragondin opera.',
        bullets: [
          'Segundo o site, o app custa 29,99 dólares americanos uma vez depois de um mês de teste grátis, comprado separadamente no iPhone e no Android.',
          'A primeira abertura baixa um modelo de cerca de 0,5 a 1,6 GB, segundo o texto da App Store.',
          'O rótulo de privacidade da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, lista o conteúdo do usuário entre os dados vinculados a você.',
          'Segundo o site, uma versão gratuita para navegador roda em [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai).',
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
        label: 'Antes de instalar o Ragondin',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Ragondin?',
        anchor: 'what-is-ragondin',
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
            text: 'O Ragondin Assistant é um app de celular que baixa um modelo aberto e responde perguntas, resumos e rascunhos no aparelho, com busca na web opcional e um servidor doméstico opcional chamado Core.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, deixa um modelo baixar e conversa sem conta; segundo o fabricante, nada é enviado enquanto você não ligar a busca na web, a leitura de páginas ou um Core.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.9 aparece como atualizada em 22 de dezembro de 2026 na App Store e no Google Play; nenhum aviso de projeto abandonado se aplica.',
          'Preço: um mês grátis e depois uma compra única de 29,99 dólares americanos por loja, segundo o site; a App Store lista a compra como Ragondin Assistant Premium Lifetime.',
          'Modelos: segundo o fabricante, sete modelos abertos, de 530 MB até um de 27 bilhões de parâmetros; os maiores exigem mais memória.',
          'Fabricante: o vendedor na App Store é a Ragondin Dev Inc e nenhuma política informa endereço ou país, então nenhuma bandeira de sede é exibida.',
          'Base: site, política de privacidade, termos e páginas das lojas, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Ragondin. As afirmações de velocidade, qualidade e privacidade abaixo são do fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Ragondin',
        content: '**O Ragondin mantém os chats no celular por padrão, mas um Core ligado os recebe, e o app é pago depois do mês de teste.**',
        items: [
          'O que o site não destaca: a [política de privacidade](https://ragondin.ai/privacy-policy) diz que um Core ligado recebe suas conversas e que um Core hospedado, que roda em servidores da Ragondin, as guarda lá, enquanto a página inicial diz que não há um backend da Ragondin que possa vazar, ser invadido ou entregar dados. A PromptQuorum não encontrou plano de Core hospedado nas páginas lidas.',
          'Limites conhecidos: o texto da App Store diz que um modelo do tamanho de um celular sabe menos que um grande chatbot na nuvem, e a loja lista só inglês, embora o texto mencione inglês, francês e chinês.',
          'Cuidado: o rótulo de privacidade da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, lista o conteúdo do usuário (fotos ou vídeos e outro conteúdo do usuário) entre os dados vinculados a você para o funcionamento do app; a política associa a saída de dados do celular à busca na web, ao Web Scraping e a um Core ligado.',
          'Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Private LLM](/pt/power-local-llm/private-llm-review) ou [Off Grid](/pt/power-local-llm/off-grid-ai-review).',
          'O que esta página acrescenta: preço, fluxo de dados e plataformas das páginas das lojas e da política em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ragondin.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'O que é o Ragondin?',
        content: [
          '**O Ragondin Assistant é um app de chat para iPhone e Android, da Ragondin Dev, que baixa um modelo de pesos abertos e responde no aparelho.** Segundo o site, ele também lê fotos e PDFs, aceita ditado, lembra fatos que você pode revisar e, em iPhones com 8 GB de memória, cria imagens offline. Uma versão gratuita para navegador executa modelos menores no seu computador.',
          'A Ragondin AI publica ainda dois produtos que esta análise não cobre: o Ragondin Core, um servidor gratuito para um Mac ou um computador Linux, e o Ragondin Recall, um gravador de reuniões pago. Não foi encontrado repositório de código nem licença do app; o site lista os modelos usados, como Qwen, Gemma e MiniCPM, como licenciados sob Apache 2.0. O nome na loja é “Ragondin: Offline AI Chat”, e assistant.ragondin.ai redireciona para o site ragondin.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Ragondin Assistant é instalado pela App Store ou pelo Google Play, ou aberto de graça em um navegador.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            'Opção': 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            'Opção': 'Navegador (grátis)',
            'Onde obter': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            'Opção': 'Servidor doméstico opcional',
            'Onde obter': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'Versão analisada: 1.0.9, listada como atualizada em 22 de dezembro de 2026 na App Store (dados de consulta da Apple) e no Google Play, a atualização mais recente do projeto na data da verificação. O arquivo da App Store tem 155,1 MB; os modelos são baixados separadamente. Preço segundo o site: um mês grátis e depois 29,99 dólares americanos uma vez, comprados separadamente em cada loja. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O app exige um celular recente, e os maiores modelos pedem mais memória do que a maioria dos celulares tem.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone',
            'O que as fontes dizem': 'iOS 16.4 ou posterior; segundo o site, um chip A14 ou mais novo (iPhone 12 e posteriores)',
          },
          {
            Item: 'Android',
            'O que as fontes dizem': 'Pelo menos 4 GB de RAM, segundo o site',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'O primeiro modelo tem cerca de 0,5 a 1,6 GB, os maiores até cerca de 4 GB cada, mais cerca de 6 GB para imagens criadas no celular',
          },
          {
            Item: 'Memória para modelos grandes',
            'O que as fontes dizem': 'O modelo de 27 bilhões de parâmetros precisa de 8 GB; imagens no celular exigem um iPhone 15 Pro, iPhone 16 ou mais novo',
          },
          {
            Item: 'Mac e Apple Vision',
            'O que as fontes dizem': 'A App Store indica compatibilidade com Macs com chip Apple M1 ou mais novo e com o Apple Vision; não diz se é uma versão nativa',
          },
          {
            Item: 'Idade',
            'O que as fontes dizem': 'Segundo os termos, o app se destina a usuários de 16 anos ou mais',
          },
        ],
        note: 'Não foi encontrado benchmark nem número de velocidade; segundo o texto da loja, as respostas são rápidas em iPhones recentes e mais lentas nos antigos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site ou do texto da loja do fabricante; nada foi testado.**',
        ],
        items: [
          '**Chat e escrita.** Perguntas, resumos de textos, anotações e PDFs, e rascunhos de e-mails e mensagens.',
          '**Modelos.** Sete modelos abertos listados no site, do Qwen 3.5 0.8B (530 MB) ao Bonsai 27B (3,8 GB, que o fabricante descreve como comprimido a 1 bit); o app chama suas predefinições de Fastest, Quick, Everyday e Best.',
          '**Fotos.** Perguntas sobre uma foto, como um cardápio ou um recibo, com um modelo de visão opcional de cerca de 4 GB.',
          '**Voz.** Ditado, que segundo o texto da loja roda no celular.',
          '**Imagens.** Em iPhones com 8 GB de memória, após um download único de cerca de 6 GB; segundo o texto da loja, uma imagem de 512 pixels leva alguns minutos.',
          '**Memória e instruções.** Instruções salvas e fatos lembrados que você pode ler, editar ou apagar, e um recurso Brain que escreve páginas a partir dos seus chats, segundo as notas da versão 1.0.9.',
          '**Extras opcionais.** Busca na web pelo DuckDuckGo, Web Scraping e um Ragondin Core ligado para modelos maiores, segundo a política de privacidade e o site.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, todo o processamento de IA acontece no aparelho, a menos que você escolha um modelo em um Ragondin Core ligado, e o app não usa análise, SDKs de publicidade nem telemetria.** Três recursos opcionais enviam dados e vêm desligados: a busca na web envia sua consulta ao DuckDuckGo, o Web Scraping abre páginas a partir do seu celular, e um Core ligado recebe suas conversas.',
          'A política, atualizada em 1º de novembro de 2026, diz que um Core pode ser o seu computador, o de uma equipe ou um Core hospedado que a Ragondin opera para assinantes. Em um Core hospedado, as conversas ficam em um servidor da Ragondin, e o dono de um Core de equipe pode ler os chats ali guardados. Fora da rede doméstica, o app chega a um Core por um túnel criptografado de ponta a ponta cujos relés são operados pela iroh (number0). Os sites contam visitas com ferramentas do próprio fabricante e sem cookies. O rótulo de privacidade da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, lista o conteúdo do usuário entre os dados vinculados a você para o funcionamento do app.',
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
          '**Pessoas que querem um app de chat offline no iPhone ou Android** e preferem uma compra única a uma assinatura.',
          '**Viajantes e quem se desloca todo dia** e quer respostas sem conexão depois de baixar um modelo.',
          '**Pessoas que já mantêm um computador em casa** e talvez queiram ligá-lo como servidor opcional para modelos maiores.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das respostas.** O fabricante não publica benchmark e a PromptQuorum não executou nenhum prompt.',
          '**Declarações de privacidade.** As afirmações de ausência de telemetria e de uso offline não foram conferidas com o tráfego de rede.',
          '**Core hospedado.** A política menciona um Core hospedado para assinantes; nas páginas lidas não se encontrou plano nem preço.',
          '**Versão para Mac.** A loja indica compatibilidade com Mac, mas não diz se é um app nativo.',
          '**Código e licença.** Não foi encontrado repositório de código nem texto de licença do app.',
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
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente de chat de código aberto que baixa ou importa modelos',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'App nativo para iPhone e Mac',
          },
          {
            App: '[Off Grid](/pt/power-local-llm/off-grid-ai-review)',
            Plataformas: 'iPhone, Android, Mac, Windows, Linux',
            'Preço / licença': 'Núcleo grátis com nível Pro pago / MIT (celular), AGPL-3.0 (desktop)',
            'Diferença principal': 'IA local de núcleo aberto em celular e desktop',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado diante do Ragondin.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ragondin funciona offline?',
            a: 'Segundo o fabricante, sim, depois do download único do modelo, inclusive no modo avião. A PromptQuorum não o testou sem rede.',
          },
          {
            q: 'O Ragondin é gratuito?',
            a: 'Segundo o site, um mês é grátis e depois há uma compra única de 29,99 dólares americanos, comprada separadamente no iPhone e no Android; a versão para navegador é gratuita. A App Store lista a compra como Ragondin Assistant Premium Lifetime por 29,99 dólares americanos.',
          },
          {
            q: 'O Ragondin envia meus chats a um servidor?',
            a: 'Segundo a política de privacidade, não, a menos que você ligue um Ragondin Core ou ative a busca na web ou a leitura de páginas. Um Core ligado recebe suas conversas, e um Core hospedado as guarda em um servidor da Ragondin.',
          },
          {
            q: 'Quem faz o Ragondin?',
            a: 'O vendedor na App Store é a Ragondin Dev Inc e o rodapé do site diz Ragondin Dev. Os termos seguem a lei de Delaware, mas nenhuma política de privacidade ou aviso legal informa endereço ou país, então o diretório não mostra bandeira.',
          },
          {
            q: 'Qual é a versão mais recente do Ragondin?',
            a: 'A versão 1.0.9, listada como atualizada em 22 de dezembro de 2026 nas duas lojas. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Ragondin Assistant é um app de celular recente que, segundo o fabricante, executa modelos abertos offline, sem conta e com preço único depois de um mês de teste. Em contrapartida: um Core ligado ou hospedado recebe os chats, o rótulo de privacidade da loja lista o conteúdo do usuário entre os dados vinculados, não foi encontrado código nem licença, e nenhuma afirmação de velocidade, qualidade ou privacidade foi testada aqui. Leia primeiro a política de privacidade; depois experimente a versão gratuita para navegador ou o teste com um modelo pequeno antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Ragondin](https://ragondin.ai) — produto, modelos e preços, lido em 26 de dezembro de 2026.',
          '[Política de privacidade do Ragondin](https://ragondin.ai/privacy-policy) — atualizada em 1º de novembro de 2026.',
          '[Termos do Ragondin](https://ragondin.ai/terms) — atualizados em 20 de maio de 2026.',
          '[Página da App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — versão 1.0.9, compra no app e rótulo de privacidade.',
          '[Página do Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — versão 1.0.9, atualizada em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de IA local gratuito e de código aberto para iPhone e Android.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app de IA local pago para iPhone e Mac.',
          '[Análise do Off Grid](/pt/power-local-llm/off-grid-ai-review) — um app de IA local de núcleo aberto para celular e desktop.',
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
    title: 'مراجعة Ragondin: ما الذي يغادر الهاتف عند ربط Core',
    seoTitle: 'مراجعة Ragondin: السعر والنماذج وما يغادر الهاتف',
    intro: 'Ragondin Assistant تطبيق لهواتف iPhone وAndroid يشغّل، بحسب مطوّره، نماذج مفتوحة على الهاتف ويعمل دون اتصال. تعتمد هذه المراجعة على موقعه الرسمي وسياسة الخصوصية والشروط وصفحة App Store وصفحة Google Play، التي قُرئت في 26 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يشغّل Ragondin Assistant نماذج مفتوحة على iPhone وAndroid دون اتصال. Core المرتبط يتلقى محادثاتك. السعر والنماذج وملصق الخصوصية في المتجر.',
    twitterDescription: 'يشغّل Ragondin Assistant نماذج مفتوحة على iPhone وAndroid دون اتصال. Core المرتبط يتلقى محادثاتك. السعر والنماذج وملصق الخصوصية في المتجر.',
    audience: 'من يريد معرفة ما إذا كان Ragondin يشغّل نماذج ذكاء اصطناعي محلية على الهاتف، وكم يكلّف بعد الفترة التجريبية، وما الذي قد يغادر الجهاز، وما لم تؤكده المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Ragondin',
    targetKeywords: [
      'مراجعة ragondin',
      'ragondin assistant',
      'ragondin دردشة ذكاء اصطناعي دون اتصال',
      'ragondin.ai',
      'ragondin core',
      'خصوصية ragondin',
      'ragondin iphone ذكاء اصطناعي محلي',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant (الإصدار 1.0.9، المحدَّث في 22 ديسمبر 2026) تطبيق لهواتف iPhone وAndroid يشغّل نماذج مفتوحة على الهاتف، بشهر تجريبي مجاني ثم شراء لمرة واحدة بسعر 29.99 دولارًا أمريكيًا.** بحسب سياسة الخصوصية، تبقى المحادثات على الجهاز ما لم تربط Ragondin Core، الذي يتلقاها.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Ragondin محادثاتي على الهاتف؟',
        answer: 'افتراضيًا نعم بحسب المطوّر. تقول سياسة الخصوصية إن كل معالجة الذكاء الاصطناعي تتم على الجهاز ما لم تختر نموذجًا على Ragondin Core مرتبط. ثلاث ميزات اختيارية ترسل بيانات إلى الخارج: البحث على الويب عبر DuckDuckGo وWeb Scraping وCore مرتبط، بما في ذلك Core مستضاف تشغّله Ragondin.',
        bullets: [
          'بحسب الموقع، يكلّف التطبيق 29.99 دولارًا أمريكيًا لمرة واحدة بعد شهر تجريبي مجاني، ويُشترى بشكل منفصل على iPhone وAndroid.',
          'بحسب نص App Store، يحمّل أول تشغيل نموذجًا واحدًا بحجم نحو 0.5 إلى 1.6 غيغابايت.',
          'ملصق الخصوصية في App Store، الذي يملؤه المطوّر ولا تتحقق منه Apple، يدرج محتوى المستخدم ضمن البيانات المرتبطة بك.',
          'بحسب الموقع، تعمل نسخة مجانية للمتصفح على [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai).',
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
        label: 'قبل تثبيت Ragondin',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Ragondin؟',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant تطبيق هاتف يحمّل نموذجًا مفتوحًا ويجيب عن الأسئلة ويلخّص ويكتب المسودات على الجهاز، مع بحث اختياري على الويب وخادم منزلي اختياري اسمه Core.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتدع نموذجًا يُحمَّل ثم تحادثه دون حساب؛ وبحسب المطوّر لا يُرسَل شيء ما لم تفعّل البحث على الويب أو قراءة الصفحات أو Core.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.0.9 مدرج كمحدَّث في 22 ديسمبر 2026 على App Store وGoogle Play، فلا ينطبق تحذير المشروع المهجور.',
          'السعر: شهر مجاني ثم شراء لمرة واحدة بسعر 29.99 دولارًا أمريكيًا لكل متجر بحسب الموقع، ويدرج App Store عملية الشراء باسم Ragondin Assistant Premium Lifetime.',
          'النماذج: بحسب المطوّر، سبعة نماذج مفتوحة الأوزان من 530 ميغابايت إلى نموذج بـ27 مليار معامل، وتحتاج الأكبر منها إلى ذاكرة أكبر في الهاتف.',
          'المطوّر: البائع في App Store هو Ragondin Dev Inc، ولا تذكر أي سياسة عنوان شركة أو دولة، لذلك لا يظهر علم المقر.',
          'الأساس: الموقع وسياسة الخصوصية والشروط وصفحات المتجرين، المقروءة في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Ragondin ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة وجودة الإجابات والخصوصية هو أقوال المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Ragondin',
        content: '**يُبقي Ragondin المحادثات على الهاتف افتراضيًا، لكن Core المرتبط يتلقاها، ويصبح التطبيق مدفوعًا بعد انتهاء الشهر التجريبي.**',
        items: [
          'ما لا يبرزه الموقع: تقول [سياسة الخصوصية](https://ragondin.ai/privacy-policy) إن Core المرتبط يتلقى محادثاتك وإن Core المستضاف، الذي يعمل على خوادم Ragondin، يخزّنها هناك، بينما تقول الصفحة الرئيسية إنه لا يوجد خادم خلفي لـRagondin قد يسرّب البيانات أو يُخترق أو يسلّمها. لم تجد PromptQuorum خطة Core مستضاف في الصفحات التي قرأتها.',
          'قيود معروفة: يقول نص App Store إن النموذج بحجم الهاتف يعرف أقل من روبوت دردشة سحابي كبير، ويدرج المتجر الإنجليزية فقط مع أن النص يذكر الإنجليزية والفرنسية والصينية.',
          'احذر: ملصق الخصوصية في App Store، الذي يملؤه المطوّر ولا تتحقق منه Apple، يدرج محتوى المستخدم (الصور أو مقاطع الفيديو ومحتوى المستخدم الآخر) ضمن البيانات المرتبطة بك لوظائف التطبيق؛ وتربط السياسة خروج البيانات من الهاتف بالبحث على الويب وWeb Scraping وCore المرتبط.',
          'البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review) أو [Off Grid](/ar/power-local-llm/off-grid-ai-review).',
          'ما تضيفه هذه الصفحة: السعر وتدفق البيانات والمنصات من صفحات المتجرين والسياسة في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Ragondin ولم تختبره.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'ما هو Ragondin؟',
        content: [
          '**Ragondin Assistant تطبيق دردشة لهواتف iPhone وAndroid من Ragondin Dev، يحمّل نموذجًا مفتوح الأوزان ويجيب على الجهاز.** بحسب الموقع، يقرأ أيضًا الصور وملفات PDF ويدعم الإملاء ويتذكر معلومات يمكنك مراجعتها، وعلى هواتف iPhone بذاكرة 8 غيغابايت ينشئ الصور دون اتصال. وتشغّل نسخة المتصفح المجانية نماذج أصغر على حاسوبك.',
          'تنشر Ragondin AI أيضًا منتجين لا تغطيهما هذه المراجعة: Ragondin Core، خادم مجاني لحاسوب Mac أو Linux، وRagondin Recall، مسجّل اجتماعات مدفوع. لم يُعثر على مستودع مصدر أو ترخيص للتطبيق؛ ويذكر الموقع أن النماذج التي يستخدمها، مثل Qwen وGemma وMiniCPM، مرخّصة بموجب Apache 2.0. اسم التطبيق في المتجر «Ragondin: Offline AI Chat»، ويحوّل assistant.ragondin.ai إلى الموقع ragondin.ai.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Ragondin Assistant من App Store أو Google Play، أو يُفتح مجانًا في المتصفح.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            'الخيار': 'Android',
            'كيف تحصل عليه': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            'الخيار': 'المتصفح (مجانًا)',
            'كيف تحصل عليه': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيف تحصل عليه': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            'الخيار': 'خادم منزلي اختياري',
            'كيف تحصل عليه': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.0.9، المدرج كمحدَّث في 22 ديسمبر 2026 على App Store (بيانات البحث من Apple) وعلى Google Play، وهو آخر تحديث للمشروع وقت التحقق. حجم ملف App Store هو 155.1 ميغابايت؛ وتُنزَّل النماذج بشكل منفصل. السعر بحسب الموقع: شهر مجاني ثم 29.99 دولارًا أمريكيًا لمرة واحدة، تُشترى بشكل منفصل في كل متجر. لم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج التطبيق إلى هاتف حديث، وتتطلب أكبر النماذج ذاكرة أكبر مما تملكه معظم الهواتف.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': 'iOS 16.4 أو أحدث؛ وبحسب الموقع شريحة A14 أو أحدث (iPhone 12 وما بعده)',
          },
          {
            'البند': 'Android',
            'ما تقوله المصادر': '4 غيغابايت من الذاكرة العشوائية على الأقل بحسب الموقع',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'النموذج الأول نحو 0.5 إلى 1.6 غيغابايت، والنماذج الأكبر حتى نحو 4 غيغابايت لكل منها، إضافة إلى نحو 6 غيغابايت للصور المنشأة على الهاتف',
          },
          {
            'البند': 'الذاكرة للنماذج الكبيرة',
            'ما تقوله المصادر': 'النموذج بـ27 مليار معامل يحتاج 8 غيغابايت؛ وإنشاء الصور على الهاتف يتطلب iPhone 15 Pro أو iPhone 16 أو أحدث',
          },
          {
            'البند': 'Mac وApple Vision',
            'ما تقوله المصادر': 'يذكر App Store توافقه مع أجهزة Mac بشريحة Apple M1 أو أحدث ومع Apple Vision؛ ولا يذكر هل هو إصدار أصلي',
          },
          {
            'البند': 'العمر',
            'ما تقوله المصادر': 'تقول الشروط إن التطبيق موجّه للمستخدمين بعمر 16 عامًا فأكثر',
          },
        ],
        note: 'لم يُعثر على اختبار أداء أو رقم للسرعة؛ ويقول نص المتجر إن الإجابات سريعة على هواتف iPhone الحديثة وأبطأ على الأقدم.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر أو نص المتجر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**الدردشة والكتابة.** أسئلة وتلخيص النصوص والملاحظات وملفات PDF، وصياغة مسودات الرسائل والبريد.',
          '**النماذج.** سبعة نماذج مفتوحة الأوزان يعرضها الموقع، من Qwen 3.5 0.8B (530 ميغابايت) إلى Bonsai 27B (3.8 غيغابايت، ويصفه المطوّر بأنه مضغوط إلى 1 بت)؛ ويسمّي التطبيق إعداداته Fastest وQuick وEveryday وBest.',
          '**الصور الفوتوغرافية.** أسئلة عن صورة مثل قائمة طعام أو إيصال، بنموذج رؤية اختياري بحجم نحو 4 غيغابايت.',
          '**الصوت.** الإملاء، الذي يقول نص المتجر إنه يعمل على الهاتف.',
          '**إنشاء الصور.** على هواتف iPhone بذاكرة 8 غيغابايت بعد تنزيل لمرة واحدة بحجم نحو 6 غيغابايت؛ ويقول نص المتجر إن صورة بحجم 512 بكسل تستغرق بضع دقائق.',
          '**الذاكرة والتعليمات.** تعليمات محفوظة ومعلومات متذكَّرة يمكنك قراءتها وتعديلها وحذفها، وميزة Brain التي تكتب صفحات من محادثاتك بحسب ملاحظات الإصدار 1.0.9.',
          '**إضافات اختيارية.** البحث على الويب عبر DuckDuckGo وWeb Scraping وRagondin Core مرتبط لنماذج أكبر، بحسب سياسة الخصوصية والموقع.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، تتم كل معالجة الذكاء الاصطناعي على الجهاز ما لم تختر نموذجًا على Ragondin Core مرتبط، ولا يستخدم التطبيق أدوات تحليل أو حزم SDK إعلانية أو قياسًا عن بُعد.** ثلاث ميزات اختيارية ترسل بيانات إلى الخارج وهي معطّلة افتراضيًا: البحث على الويب يرسل استعلامك إلى DuckDuckGo، وWeb Scraping يفتح صفحات من هاتفك، وCore المرتبط يتلقى محادثاتك.',
          'تقول السياسة، المحدَّثة في 1 نوفمبر 2026، إن Core قد يكون حاسوبك أو حاسوب فريق أو Core مستضافًا تشغّله Ragondin للمشتركين. وفي Core المستضاف تُخزَّن المحادثات على خادم تشغّله Ragondin، ويستطيع مالك Core فريق قراءة المحادثات المحفوظة فيه. وخارج الشبكة المنزلية يصل التطبيق إلى Core عبر نفق مشفّر من طرف إلى طرف تشغّل iroh (number0) مرحّلاته. وتحصي المواقع الزيارات بأدوات المطوّر نفسه ودون ملفات تعريف ارتباط. وملصق الخصوصية في App Store، الذي يملؤه المطوّر ولا تتحقق منه Apple، يدرج محتوى المستخدم ضمن البيانات المرتبطة بك لوظائف التطبيق.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر لا نتائج تدقيق. ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد تطبيق دردشة يعمل دون اتصال على iPhone أو Android** ويفضّل الشراء لمرة واحدة على الاشتراك.',
          '**المسافرون ومن يتنقلون يوميًا** ممن يريدون إجابات دون اتصال بعد تنزيل نموذج.',
          '**من يشغّل حاسوبًا في المنزل أصلًا** وقد يرغب في ربطه كخادم اختياري لنماذج أكبر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات وسرعتها.** لا ينشر المطوّر أي اختبار أداء، ولم تشغّل PromptQuorum أي مطالبات.',
          '**أقوال الخصوصية.** لم يُتحقق من ادعاءات عدم وجود قياس عن بُعد والعمل دون اتصال بحركة الشبكة.',
          '**Core المستضاف.** تذكر السياسة Core مستضافًا للمشتركين؛ ولم يُعثر على خطة أو سعر له في الصفحات المقروءة.',
          '**إصدار Mac.** يذكر المتجر التوافق مع Mac، لكنه لا يذكر هل هو تطبيق أصلي.',
          '**المصدر والترخيص.** لم يُعثر على مستودع مصدر أو نص ترخيص للتطبيق.',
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
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر يحمّل النماذج أو يستوردها',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق أصلي لـiPhone وMac',
          },
          {
            'التطبيق': '[Off Grid](/ar/power-local-llm/off-grid-ai-review)',
            'المنصات': 'iPhone وAndroid وMac وWindows وLinux',
            'السعر / الترخيص': 'نواة مجانية مع فئة Pro مدفوعة / MIT (الجوال) وAGPL-3.0 (سطح المكتب)',
            'الفرق الرئيسي': 'ذكاء اصطناعي محلي بنواة مفتوحة على الهاتف وسطح المكتب',
          },
        ],
        note: 'تفاصيل المنافسين تتغير كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Ragondin.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Ragondin دون اتصال؟',
            a: 'بحسب المطوّر نعم، بعد تنزيل النموذج لمرة واحدة، بما في ذلك في وضع الطيران. ولم تختبره PromptQuorum والشبكة مقطوعة.',
          },
          {
            q: 'هل Ragondin مجاني؟',
            a: 'بحسب الموقع، شهر واحد مجاني ثم شراء لمرة واحدة بسعر 29.99 دولارًا أمريكيًا، يُشترى بشكل منفصل على iPhone وAndroid؛ ونسخة المتصفح مجانية. ويدرج App Store عملية الشراء باسم Ragondin Assistant Premium Lifetime بسعر 29.99 دولارًا أمريكيًا.',
          },
          {
            q: 'هل يرسل Ragondin محادثاتي إلى خادم؟',
            a: 'بحسب سياسة الخصوصية، لا، ما لم تربط Ragondin Core أو تفعّل البحث على الويب أو قراءة الصفحات. وCore المرتبط يتلقى محادثاتك، وCore المستضاف يخزّنها على خادم تابع لـRagondin.',
          },
          {
            q: 'من يصنع Ragondin؟',
            a: 'البائع في App Store هو Ragondin Dev Inc وتذيّل الموقع يذكر Ragondin Dev. تخضع الشروط لقانون ولاية ديلاوير، لكن لا سياسة خصوصية ولا بيانات شركة تذكر عنوانًا أو دولة، لذلك لا يعرض الدليل علمًا.',
          },
          {
            q: 'ما أحدث إصدار من Ragondin؟',
            a: 'الإصدار 1.0.9، المدرج كمحدَّث في 22 ديسمبر 2026 على المتجرين. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Ragondin Assistant تطبيق هاتف حديث يشغّل، بحسب مطوّره، نماذج مفتوحة دون اتصال ودون حساب وبسعر لمرة واحدة بعد شهر تجريبي. في المقابل: Core المرتبط أو المستضاف يتلقى المحادثات، وملصق الخصوصية في المتجر يدرج محتوى المستخدم ضمن البيانات المرتبطة، ولم يُعثر على مصدر أو ترخيص، ولم يُختبر هنا أي ادعاء عن السرعة أو الجودة أو الخصوصية. اقرأ سياسة الخصوصية أولًا، ثم جرّب نسخة المتصفح المجانية أو الفترة التجريبية بنموذج صغير قبل الدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Ragondin](https://ragondin.ai) — المنتج والنماذج والأسعار، قُرئ في 26 ديسمبر 2026.',
          '[سياسة خصوصية Ragondin](https://ragondin.ai/privacy-policy) — محدَّثة في 1 نوفمبر 2026.',
          '[شروط Ragondin](https://ragondin.ai/terms) — محدَّثة في 20 مايو 2026.',
          '[صفحة App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — الإصدار 1.0.9 والشراء داخل التطبيق وملصق الخصوصية.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — الإصدار 1.0.9، المحدَّث في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل ذكاء اصطناعي محلي مجاني ومفتوح المصدر لـiPhone وAndroid.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق ذكاء اصطناعي محلي مدفوع لـiPhone وMac.',
          '[مراجعة Off Grid](/ar/power-local-llm/off-grid-ai-review) — تطبيق ذكاء اصطناعي محلي بنواة مفتوحة للهاتف وسطح المكتب.',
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
    title: 'Ragondin 评测：链接 Core 后哪些内容会离开手机',
    seoTitle: 'Ragondin 评测：价格、模型与离开手机的数据',
    intro: 'Ragondin Assistant 是一款 iPhone 和 Android 应用，据其开发者介绍，它在手机上运行开放模型并可离线使用。本评测基于 2026 年 12 月 26 日阅读的官网、隐私政策、服务条款、App Store 页面和 Google Play 页面；PromptQuorum 没有安装或运行该应用。',
    metaDescription: 'Ragondin Assistant 在 iPhone 和 Android 上离线运行开放模型。已链接的 Core 会接收聊天内容。价格、模型与商店隐私标签。',
    twitterDescription: 'Ragondin Assistant 在 iPhone 和 Android 上离线运行开放模型。已链接的 Core 会接收聊天内容。价格、模型与商店隐私标签。',
    audience: '想了解 Ragondin 是否在手机上运行本地 AI 模型、试用期后的价格、哪些数据可能离开设备，以及哪些说法来源未能确认的读者。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ragondin 评测',
    targetKeywords: [
      'ragondin 评测',
      'ragondin assistant',
      'ragondin 离线 ai 聊天',
      'ragondin.ai',
      'ragondin core',
      'ragondin 隐私',
      'ragondin iphone 本地 ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant（1.0.9 版，2026 年 12 月 22 日更新）是一款在手机上运行开放模型的 iPhone 和 Android 应用，提供一个月免费试用，之后一次性购买价为 29.99 美元。** 据其隐私政策，除非链接 Ragondin Core，聊天内容都留在设备上；链接后，Core 会接收这些内容。',
    quickAnswerTop: {
      zh: {
        question: 'Ragondin 会把聊天内容留在手机上吗？',
        answer: '据开发者称，默认如此。隐私政策称，除非选择已链接的 Ragondin Core 上的模型，所有 AI 处理都在设备上完成。三项可选功能会向外发送数据：通过 DuckDuckGo 的网页搜索、Web Scraping，以及已链接的 Core（包括 Ragondin 运营的托管 Core）。',
        bullets: [
          '据官网，应用在一个月免费试用后一次性收费 29.99 美元，iPhone 和 Android 版分别购买。',
          '据 App Store 文字，首次启动会下载一个约 0.5 至 1.6 GB 的模型。',
          'App Store 隐私标签由开发者填写，未经 Apple 验证，其中把用户内容列为与你关联的数据。',
          '据官网，另有免费的浏览器版，地址为 [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)。',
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
        label: '安装 Ragondin 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Ragondin 是什么？',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant 是一款手机应用，下载开放模型后在设备上回答问题、做摘要和写草稿，另有可选的网页搜索和名为 Core 的可选家用服务器。',
          },
          {
            type: 'plain-terms',
            text: '安装应用、让它下载一个模型，即可无需账号聊天；据开发者称，除非开启网页搜索、网页读取或 Core，否则不会发送任何内容。',
          },
        ],
        items: [
          '维护情况：1.0.9 版在 App Store 和 Google Play 上均显示为 2026 年 12 月 22 日更新，不适用停止维护警告。',
          '价格：据官网，免费试用一个月，之后每个商店一次性 29.99 美元；App Store 将该购买项目列为 Ragondin Assistant Premium Lifetime。',
          '模型：据开发者称，共七个开放权重模型，从 530 MB 到一个 270 亿参数的模型；较大的模型需要更多手机内存。',
          '开发者：App Store 的卖家为 Ragondin Dev Inc，没有任何政策注明公司地址或国家，因此不显示总部旗帜。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私政策、条款和商店页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测试 Ragondin。下文关于速度、回答质量和隐私的说法均为开发者自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Ragondin 之前',
        content: '**Ragondin 默认把聊天留在手机上，但已链接的 Core 会接收聊天内容，并且一个月试用结束后需要付费购买。**',
        items: [
          '官网没有突出的内容：[隐私政策](https://ragondin.ai/privacy-policy)称，已链接的 Core 会接收你的对话，而运行在 Ragondin 服务器上的托管 Core 会把对话存放在那里；而首页则称没有可供泄露、入侵或交出数据的 Ragondin 后端。PromptQuorum 在所读页面中没有找到托管 Core 的套餐。',
          '已知限制：App Store 文字称，适合手机的小模型知道的比大型云端聊天机器人少；商店仅列出英语，而文字提到英语、法语和中文。',
          '需要留意：App Store 隐私标签由开发者填写，未经 Apple 验证，其中把用户内容（照片或视频以及其他用户内容）列为用于应用功能、与你关联的数据；政策则把数据离开手机与网页搜索、Web Scraping 和已链接的 Core 联系在一起。',
          '替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Private LLM](/zh/power-local-llm/private-llm-review) 或 [Off Grid](/zh/power-local-llm/off-grid-ai-review)。',
          '本页补充的内容：把商店页面和政策中的价格、数据流向和平台信息集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Ragondin。',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'Ragondin 是什么？',
        content: [
          '**Ragondin Assistant 是 Ragondin Dev 开发的 iPhone 和 Android 聊天应用，下载一个开放权重模型并在设备上回答。** 据官网，它还能读取照片和 PDF、支持语音听写、记住你可以查看的信息，并在 8 GB 内存的 iPhone 上离线生成图片。免费的浏览器版则在你的电脑上运行较小的模型。',
          'Ragondin AI 还发布了本评测未涵盖的两款产品：面向 Mac 或 Linux 电脑的免费服务器 Ragondin Core，以及付费的会议录音工具 Ragondin Recall。没有找到该应用的源码仓库或许可证；官网把所用模型（如 Qwen、Gemma 和 MiniCPM）标注为 Apache 2.0 许可。商店名称为“Ragondin: Offline AI Chat”，assistant.ragondin.ai 会跳转到官网 ragondin.ai。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Ragondin Assistant 可从 App Store 或 Google Play 安装，也可在浏览器中免费打开。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone',
            '获取方式': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            '选项': 'Android',
            '获取方式': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            '选项': '浏览器（免费）',
            '获取方式': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            '选项': '官网',
            '获取方式': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            '选项': '可选家用服务器',
            '获取方式': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: '评测版本：1.0.9，在 App Store（Apple 的查询数据）和 Google Play 上均显示为 2026 年 12 月 22 日更新，是核查时的最新上游更新。App Store 文件大小为 155.1 MB；模型需另行下载。据官网，价格为一个月免费，之后一次性 29.99 美元，每个商店分别购买。PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**应用需要较新的手机，最大的模型所需内存超过大多数手机。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '来源所述': 'iOS 16.4 或更高；据官网，需要 A14 芯片或更新（iPhone 12 及之后机型）',
          },
          {
            '项目': 'Android',
            '来源所述': '据官网，至少 4 GB 内存',
          },
          {
            '项目': '存储空间',
            '来源所述': '首个模型约 0.5 至 1.6 GB，较大的模型每个最多约 4 GB，在手机上生成图片还需约 6 GB',
          },
          {
            '项目': '大模型所需内存',
            '来源所述': '270 亿参数的模型需要 8 GB；在手机上生成图片需要 iPhone 15 Pro、iPhone 16 或更新机型',
          },
          {
            '项目': 'Mac 和 Apple Vision',
            '来源所述': 'App Store 显示兼容搭载 Apple M1 或更新芯片的 Mac 以及 Apple Vision；未说明是否为原生版本',
          },
          {
            '项目': '年龄',
            '来源所述': '据条款，应用面向 16 岁及以上用户',
          },
        ],
        note: '没有找到基准测试或速度数据；据商店文字，应用在较新的 iPhone 上回答较快，在较旧的机型上较慢。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发者的官网或商店文字，均未经测试。**',
        ],
        items: [
          '**聊天与写作。** 提问、总结文本、笔记和 PDF，以及起草邮件和消息。',
          '**模型。** 官网列出七个开放权重模型，从 Qwen 3.5 0.8B（530 MB）到 Bonsai 27B（3.8 GB，开发者称其压缩到 1 比特）；应用把预设命名为 Fastest、Quick、Everyday 和 Best。',
          '**照片。** 针对菜单或收据等照片提问，使用约 4 GB 的可选视觉模型。',
          '**语音。** 语音听写，据商店文字在手机上运行。',
          '**图片。** 在 8 GB 内存的 iPhone 上，一次性下载约 6 GB 后使用；据商店文字，生成一张 512 像素的图片需要几分钟。',
          '**记忆与指令。** 已保存的指令和可以查看、编辑或删除的记忆；据 1.0.9 版更新说明，还有根据聊天生成页面的 Brain 功能。',
          '**可选附加功能。** 通过 DuckDuckGo 的网页搜索、Web Scraping，以及为更大模型链接的 Ragondin Core，均据隐私政策和官网。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，除非选择已链接的 Ragondin Core 上的模型，所有 AI 处理都在设备上完成，应用没有分析、广告 SDK 或遥测。** 三项可选功能会向外发送数据，默认关闭：网页搜索把你的查询发给 DuckDuckGo，Web Scraping 从你的手机打开网页，已链接的 Core 接收你的对话。',
          '政策最近更新于 2026 年 11 月 1 日，称 Core 可以是你自己的电脑、团队的电脑，或 Ragondin 为订阅者运营的托管 Core。在托管 Core 上，对话存放在 Ragondin 的服务器上；团队 Core 的所有者可以读取其中保存的聊天。离开家庭网络后，应用通过端到端加密隧道连接 Core，中继由 iroh（number0）运营。官网用开发者自己的工具统计访问，不使用 Cookie。App Store 隐私标签由开发者填写，未经 Apple 验证，其中把用户内容列为用于应用功能、与你关联的数据。',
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
          '**想要在 iPhone 或 Android 上使用离线聊天应用的人**，且更喜欢一次性购买而不是订阅。',
          '**旅行者和通勤者**，希望下载模型后无需联网也能得到回答。',
          '**家里已经有电脑在运行的人**，可能想把它作为更大模型的可选服务器链接起来。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量和速度。** 开发者没有公布基准测试，PromptQuorum 也没有运行任何提示。',
          '**隐私说法。** 无遥测和离线使用的说法没有用网络流量核实。',
          '**托管 Core。** 政策提到面向订阅者的托管 Core；在所读页面中没有找到相关套餐或价格。',
          '**Mac 版本。** 商店显示兼容 Mac，但未说明是否为原生应用。',
          '**源码与许可证。** 没有找到源码仓库或应用的许可证文本。',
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
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '下载或导入模型的开源聊天客户端',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、Mac',
            '价格 / 许可证': '付费 / 闭源',
            '主要区别': '面向 iPhone 和 Mac 的原生应用',
          },
          {
            '应用': '[Off Grid](/zh/power-local-llm/off-grid-ai-review)',
            '平台': 'iPhone、Android、Mac、Windows、Linux',
            '价格 / 许可证': '免费核心加付费 Pro 档 / MIT（移动端）、AGPL-3.0（桌面端）',
            '主要区别': '覆盖手机和桌面的开放核心本地 AI',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面确认当前价格、许可证和平台。没有任何一款与 Ragondin 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ragondin 可以离线使用吗？',
            a: '据开发者称，一次性下载模型之后可以，包括飞行模式下。PromptQuorum 没有在断网状态下测试。',
          },
          {
            q: 'Ragondin 免费吗？',
            a: '据官网，一个月免费，之后一次性购买 29.99 美元，iPhone 和 Android 版分别购买；浏览器版免费。App Store 把该购买项目列为 Ragondin Assistant Premium Lifetime，价格 29.99 美元。',
          },
          {
            q: 'Ragondin 会把我的聊天发到服务器吗？',
            a: '据隐私政策，除非你链接 Ragondin Core，或开启网页搜索或网页读取，否则不会。已链接的 Core 接收你的对话，托管 Core 则把它们存放在 Ragondin 的服务器上。',
          },
          {
            q: '谁开发了 Ragondin？',
            a: 'App Store 的卖家是 Ragondin Dev Inc，官网页脚写的是 Ragondin Dev。条款适用特拉华州法律，但隐私政策和公司信息中都没有注明公司地址或国家，因此目录不显示旗帜。',
          },
          {
            q: 'Ragondin 的最新版本是什么？',
            a: '1.0.9 版，两个商店均显示为 2026 年 12 月 22 日更新。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Ragondin Assistant 是一款较新的手机应用，据开发者称，它离线运行开放模型、无需账号，并在一个月试用后一次性收费。另一面是：已链接的 Core 或托管 Core 会接收聊天，商店隐私标签把用户内容列为关联数据，没有找到源码或许可证，而速度、质量和隐私方面的说法在这里都没有测试。请先读隐私政策，再在付费前试用免费的浏览器版，或用小模型试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ragondin 官网](https://ragondin.ai) — 产品、模型和价格，阅读于 2026 年 12 月 26 日。',
          '[Ragondin 隐私政策](https://ragondin.ai/privacy-policy) — 最近更新于 2026 年 11 月 1 日。',
          '[Ragondin 条款](https://ragondin.ai/terms) — 最近更新于 2026 年 5 月 20 日。',
          '[App Store 页面](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — 1.0.9 版、应用内购买和隐私标签。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — 1.0.9 版，2026 年 12 月 22 日更新。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的免费开源本地 AI 客户端。',
          '[Private LLM 评测](/zh/power-local-llm/private-llm-review) — 面向 iPhone 和 Mac 的付费本地 AI 应用。',
          '[Off Grid 评测](/zh/power-local-llm/off-grid-ai-review) — 覆盖手机和桌面的开放核心本地 AI 应用。',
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
    title: 'Ragondin 리뷰: Core를 연결하면 휴대폰 밖으로 나가는 것',
    seoTitle: 'Ragondin 리뷰: 가격, 모델, 휴대폰 밖으로 나가는 데이터',
    intro: 'Ragondin Assistant는 제작사에 따르면 오픈 모델을 휴대폰에서 실행하고 오프라인에서도 동작하는 iPhone·Android 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보처리방침, 이용약관, App Store 페이지, Google Play 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Ragondin Assistant는 iPhone·Android에서 오픈 모델을 오프라인으로 실행합니다. 연결한 Core는 채팅을 받습니다. 가격, 모델, 스토어 개인정보 라벨.',
    twitterDescription: 'Ragondin Assistant는 iPhone·Android에서 오픈 모델을 오프라인으로 실행합니다. 연결한 Core는 채팅을 받습니다. 가격, 모델, 스토어 개인정보 라벨.',
    audience: 'Ragondin이 로컬 AI 모델을 휴대폰에서 실행하는지, 무료 체험 뒤 가격은 얼마인지, 기기 밖으로 나갈 수 있는 데이터는 무엇인지, 출처가 확인해 주지 않은 주장은 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ragondin 리뷰',
    targetKeywords: [
      'ragondin 리뷰',
      'ragondin assistant',
      'ragondin 오프라인 ai 채팅',
      'ragondin.ai',
      'ragondin core',
      'ragondin 개인정보',
      'ragondin 아이폰 로컬 ai',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**Ragondin Assistant(버전 1.0.9, 2026년 12월 22일 업데이트)는 오픈 모델을 휴대폰에서 실행하는 iPhone·Android 앱으로, 한 달 무료 체험 뒤 29.99달러를 한 번 결제하는 방식입니다.** 개인정보처리방침에 따르면 Ragondin Core를 연결하지 않는 한 채팅은 기기에 남고, 연결하면 Core가 채팅을 받습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Ragondin은 채팅을 휴대폰에만 보관하나요?',
        answer: '제작사에 따르면 기본 설정에서는 그렇습니다. 개인정보처리방침은 연결한 Ragondin Core의 모델을 고르지 않는 한 모든 AI 처리가 기기에서 이루어진다고 밝힙니다. 데이터를 밖으로 보내는 기능은 선택 사항 세 가지로, DuckDuckGo를 통한 웹 검색, Web Scraping, 그리고 Ragondin이 운영하는 호스팅 Core를 포함한 연결된 Core입니다.',
        bullets: [
          '공식 사이트에 따르면 앱은 한 달 무료 체험 뒤 29.99달러를 한 번 결제하며, iPhone과 Android는 따로 구매합니다.',
          'App Store 설명에 따르면 첫 실행 때 약 0.5~1.6GB 크기의 모델 하나를 내려받습니다.',
          'App Store 개인정보 라벨은 개발자가 작성한 것으로 Apple이 검증하지 않았으며, 사용자 콘텐츠를 사용자와 연결된 데이터로 표시합니다.',
          '공식 사이트에 따르면 무료 브라우저 버전은 [web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)에서 실행됩니다.',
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
        label: 'Ragondin을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Ragondin이란?',
        anchor: 'what-is-ragondin',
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
            text: 'Ragondin Assistant는 오픈 모델을 내려받아 질문, 요약, 초안 작성을 기기에서 처리하는 휴대폰 앱으로, 선택 사항인 웹 검색과 Core라는 선택형 홈 서버가 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델 하나를 내려받으면 계정 없이 채팅할 수 있습니다. 제작사에 따르면 웹 검색, 페이지 읽기, Core를 켜지 않는 한 아무것도 전송되지 않습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.0.9는 App Store와 Google Play 모두에서 2026년 12월 22일 업데이트로 표시되며, 방치된 프로젝트 경고는 적용되지 않습니다.',
          '가격: 공식 사이트에 따르면 한 달 무료, 이후 스토어별로 29.99달러 일회성 결제입니다. App Store는 이 구매 항목을 Ragondin Assistant Premium Lifetime으로 표시합니다.',
          '모델: 제작사에 따르면 530MB부터 270억 파라미터 모델까지 오픈 가중치 모델 7개이며, 큰 모델일수록 휴대폰 메모리가 더 필요합니다.',
          '제작사: App Store 판매자는 Ragondin Dev Inc이고, 회사 주소나 국가를 밝힌 방침이 없어 본사 국기는 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보처리방침, 약관, 스토어 페이지이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Ragondin을 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 답변 품질, 개인정보 관련 설명은 제작사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ragondin을 설치하기 전에',
        content: '**Ragondin은 기본적으로 채팅을 휴대폰에 두지만 연결된 Core는 채팅을 받으며, 한 달 체험이 끝나면 유료 구매가 필요합니다.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [개인정보처리방침](https://ragondin.ai/privacy-policy)은 연결된 Core가 대화를 받고, Ragondin 서버에서 실행되는 호스팅 Core는 대화를 그곳에 저장한다고 밝히는 반면, 첫 페이지는 유출·침해·제출의 대상이 될 Ragondin 백엔드가 없다고 말합니다. PromptQuorum이 읽은 페이지에서는 호스팅 Core 요금제를 찾지 못했습니다.',
          '알려진 한계: App Store 설명은 휴대폰용 모델이 대형 클라우드 챗봇보다 아는 것이 적다고 말하며, 설명문은 영어·프랑스어·중국어를 언급하지만 스토어는 영어만 표시합니다.',
          '주의할 점: App Store 개인정보 라벨은 개발자가 작성한 것으로 Apple이 검증하지 않았으며, 사용자 콘텐츠(사진 또는 동영상과 기타 사용자 콘텐츠)를 앱 기능을 위해 사용자와 연결된 데이터로 표시합니다. 방침은 휴대폰 밖으로의 데이터 이동을 웹 검색, Web Scraping, 연결된 Core와 연결해 설명합니다.',
          '대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review), [Off Grid](/ko/power-local-llm/off-grid-ai-review).',
          '이 페이지가 더하는 것: 스토어 페이지와 방침에서 가져온 가격, 데이터 흐름, 지원 플랫폼을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Ragondin을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-ragondin',
        title: 'Ragondin이란?',
        content: [
          '**Ragondin Assistant는 Ragondin Dev가 만든 iPhone·Android용 채팅 앱으로, 오픈 가중치 모델을 내려받아 기기에서 답합니다.** 공식 사이트에 따르면 사진과 PDF를 읽고, 음성 받아쓰기를 지원하며, 확인할 수 있는 정보를 기억하고, 메모리 8GB iPhone에서는 오프라인으로 이미지를 만듭니다. 무료 브라우저 버전은 더 작은 모델을 컴퓨터에서 실행합니다.',
          'Ragondin AI는 이 리뷰가 다루지 않는 제품도 두 가지 내놓았습니다. Mac이나 Linux 컴퓨터용 무료 서버 Ragondin Core와 유료 회의 녹음기 Ragondin Recall입니다. 앱의 소스 저장소나 라이선스는 찾지 못했으며, 사이트는 사용하는 Qwen, Gemma, MiniCPM 등의 모델을 Apache 2.0 라이선스로 표시합니다. 스토어 이름은 “Ragondin: Offline AI Chat”이고 assistant.ragondin.ai는 공식 사이트 ragondin.ai로 연결됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Ragondin Assistant는 App Store 또는 Google Play에서 설치하거나 브라우저에서 무료로 열 수 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577)',
          },
          {
            '항목': 'Android',
            '입수 방법': '[Google Play](https://play.google.com/store/apps/details?id=assistant.ragondin.ai)',
          },
          {
            '항목': '브라우저(무료)',
            '입수 방법': '[web.assistant.ragondin.ai](https://web.assistant.ragondin.ai)',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[ragondin.ai](https://ragondin.ai)',
          },
          {
            '항목': '개인정보처리방침',
            '입수 방법': '[ragondin.ai/privacy-policy](https://ragondin.ai/privacy-policy)',
          },
          {
            '항목': '선택형 홈 서버',
            '입수 방법': '[Ragondin Core](https://core.ragondin.ai)',
          },
        ],
        note: '확인한 버전: 1.0.9. App Store(Apple 조회 데이터)와 Google Play에서 2026년 12월 22일 업데이트로 표시되며, 확인 시점의 최신 업스트림 업데이트입니다. App Store 파일 크기는 155.1MB이고 모델은 따로 내려받습니다. 공식 사이트 기준 가격은 한 달 무료 뒤 스토어마다 따로 29.99달러 일회성 결제입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**비교적 최신 휴대폰이 필요하며, 가장 큰 모델은 대부분의 휴대폰보다 많은 메모리를 요구합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '출처의 설명': 'iOS 16.4 이상이며, 공식 사이트에 따르면 A14 칩 이상(iPhone 12 이후)',
          },
          {
            '항목': 'Android',
            '출처의 설명': '공식 사이트에 따르면 RAM 4GB 이상',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '첫 모델은 약 0.5~1.6GB, 큰 모델은 하나당 최대 약 4GB, 휴대폰에서 이미지를 만들려면 약 6GB가 더 필요',
          },
          {
            '항목': '큰 모델에 필요한 메모리',
            '출처의 설명': '270억 파라미터 모델은 8GB가 필요하며, 휴대폰 이미지 생성에는 iPhone 15 Pro, iPhone 16 이후 모델이 필요',
          },
          {
            '항목': 'Mac과 Apple Vision',
            '출처의 설명': 'App Store는 Apple M1 칩 이상의 Mac 및 Apple Vision과의 호환을 표시하지만 네이티브 빌드인지는 밝히지 않음',
          },
          {
            '항목': '연령',
            '출처의 설명': '약관은 앱이 16세 이상 사용자를 대상으로 한다고 밝힘',
          },
        ],
        note: '벤치마크나 속도 수치는 찾지 못했습니다. 스토어 설명은 최신 iPhone에서는 빠르고 오래된 기종에서는 느리다고 말합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 제작사의 공식 사이트나 스토어 설명에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅과 글쓰기.** 질문, 텍스트·메모·PDF 요약, 이메일과 메시지 초안 작성.',
          '**모델.** 사이트에 소개된 오픈 가중치 모델 7개로, Qwen 3.5 0.8B(530MB)부터 Bonsai 27B(3.8GB, 제작사는 1비트로 압축했다고 설명)까지 있으며 앱은 프리셋을 Fastest, Quick, Everyday, Best로 부릅니다.',
          '**사진.** 메뉴나 영수증 같은 사진에 대해 질문할 수 있으며, 약 4GB의 선택형 비전 모델을 사용합니다.',
          '**음성.** 음성 받아쓰기이며, 스토어 설명에 따르면 휴대폰에서 실행됩니다.',
          '**이미지 생성.** 메모리 8GB iPhone에서 약 6GB를 한 번 내려받은 뒤 사용할 수 있고, 스토어 설명에 따르면 512픽셀 이미지에 몇 분이 걸립니다.',
          '**기억과 지침.** 저장한 지침과 읽고 편집하고 삭제할 수 있는 기억, 그리고 1.0.9 릴리스 노트에 따르면 채팅에서 페이지를 만들어 주는 Brain 기능이 있습니다.',
          '**선택 기능.** DuckDuckGo를 통한 웹 검색, Web Scraping, 더 큰 모델을 위한 연결된 Ragondin Core이며, 개인정보처리방침과 공식 사이트에 따릅니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보처리방침에 따르면 연결한 Ragondin Core의 모델을 고르지 않는 한 모든 AI 처리는 기기에서 이루어지며, 앱에는 분석 도구, 광고 SDK, 원격 측정이 없습니다.** 데이터를 밖으로 보내는 선택 기능은 세 가지이고 기본값은 꺼짐입니다. 웹 검색은 검색어를 DuckDuckGo로 보내고, Web Scraping은 휴대폰에서 페이지를 열며, 연결된 Core는 대화를 받습니다.',
          '2026년 11월 1일에 갱신된 방침은 Core가 본인 컴퓨터, 팀의 컴퓨터, 또는 Ragondin이 구독자에게 운영해 주는 호스팅 Core일 수 있다고 밝힙니다. 호스팅 Core에서는 대화가 Ragondin 서버에 저장되며, 팀 Core의 소유자는 거기에 보관된 채팅을 읽을 수 있습니다. 집 네트워크 밖에서는 iroh(number0)가 운영하는 릴레이를 거치는 종단 간 암호화 터널로 Core에 접속합니다. 웹사이트 방문은 제작사 자체 도구로 쿠키 없이 집계합니다. App Store 개인정보 라벨은 개발자가 작성한 것으로 Apple이 검증하지 않았으며, 사용자 콘텐츠를 앱 기능을 위해 사용자와 연결된 데이터로 표시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone이나 Android에서 오프라인 채팅 앱을 원하는 사람**으로, 구독보다 일회성 결제를 선호하는 사람.',
          '**여행자와 통근자**로, 모델을 내려받은 뒤에는 연결 없이 답을 얻고 싶은 사람.',
          '**이미 집에서 컴퓨터를 운영하는 사람**으로, 더 큰 모델을 위한 선택형 서버로 연결해 보고 싶은 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질과 속도.** 제작사는 벤치마크를 공개하지 않았고 PromptQuorum도 프롬프트를 실행하지 않았습니다.',
          '**개인정보 관련 주장.** 원격 측정이 없다는 주장과 오프라인 동작은 네트워크 트래픽으로 확인하지 않았습니다.',
          '**호스팅 Core.** 방침은 구독자용 호스팅 Core를 언급하지만, 읽은 페이지에서 요금제나 가격은 찾지 못했습니다.',
          '**Mac 빌드.** 스토어는 Mac 호환을 표시하지만 네이티브 앱인지는 밝히지 않습니다.',
          '**소스와 라이선스.** 소스 저장소나 앱 라이선스 문서를 찾지 못했습니다.',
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
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '모델을 내려받거나 가져오는 오픈소스 채팅 클라이언트',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'iPhone과 Mac용 네이티브 앱',
          },
          {
            '앱': '[Off Grid](/ko/power-local-llm/off-grid-ai-review)',
            '플랫폼': 'iPhone, Android, Mac, Windows, Linux',
            '가격 / 라이선스': '무료 코어와 유료 Pro 등급 / MIT(모바일), AGPL-3.0(데스크톱)',
            '핵심 차이': '휴대폰과 데스크톱을 아우르는 오픈코어 로컬 AI',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. 어느 앱도 Ragondin과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ragondin은 오프라인에서 동작하나요?',
            a: '제작사에 따르면 모델을 한 번 내려받은 뒤에는 비행기 모드에서도 동작합니다. PromptQuorum은 네트워크를 끈 상태로는 테스트하지 않았습니다.',
          },
          {
            q: 'Ragondin은 무료인가요?',
            a: '공식 사이트에 따르면 한 달은 무료이고 이후 29.99달러를 한 번 결제하며, iPhone과 Android는 따로 구매합니다. 브라우저 버전은 무료입니다. App Store는 이 구매 항목을 Ragondin Assistant Premium Lifetime, 29.99달러로 표시합니다.',
          },
          {
            q: 'Ragondin은 채팅을 서버로 보내나요?',
            a: '개인정보처리방침에 따르면 Ragondin Core를 연결하거나 웹 검색 또는 페이지 읽기를 켜지 않는 한 보내지 않습니다. 연결된 Core는 대화를 받고, 호스팅 Core는 Ragondin 서버에 저장합니다.',
          },
          {
            q: 'Ragondin은 누가 만드나요?',
            a: 'App Store 판매자는 Ragondin Dev Inc이고 사이트 하단에는 Ragondin Dev라고 적혀 있습니다. 약관의 준거법은 델라웨어주법이지만 개인정보처리방침이나 회사 정보에 회사 주소나 국가가 없어 디렉터리에는 국기를 표시하지 않습니다.',
          },
          {
            q: 'Ragondin의 최신 버전은 무엇인가요?',
            a: '버전 1.0.9로, 두 스토어 모두 2026년 12월 22일 업데이트로 표시합니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Ragondin Assistant는 제작사에 따르면 오픈 모델을 오프라인으로 실행하고, 계정이 필요 없으며, 한 달 체험 뒤 일회성 가격으로 쓰는 최신 휴대폰 앱입니다. 반면 연결된 Core나 호스팅 Core는 채팅을 받고, 스토어 개인정보 라벨은 사용자 콘텐츠를 연결된 데이터로 표시하며, 소스나 라이선스는 찾지 못했고, 속도·품질·개인정보 주장은 여기서 테스트하지 않았습니다. 먼저 개인정보처리방침을 읽고, 결제 전에 무료 브라우저 버전이나 작은 모델로 체험해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ragondin 공식 사이트](https://ragondin.ai) — 제품, 모델, 가격. 2026년 12월 26일에 확인.',
          '[Ragondin 개인정보처리방침](https://ragondin.ai/privacy-policy) — 2026년 11월 1일 갱신.',
          '[Ragondin 약관](https://ragondin.ai/terms) — 2026년 5월 20일 갱신.',
          '[App Store 페이지](https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577) — 버전 1.0.9, 앱 내 구매, 개인정보 라벨.',
          '[Google Play 페이지](https://play.google.com/store/apps/details?id=assistant.ragondin.ai) — 버전 1.0.9, 2026년 12월 22일 업데이트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 무료 오픈소스 로컬 AI 클라이언트.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iPhone과 Mac용 유료 로컬 AI 앱.',
          '[Off Grid 리뷰](/ko/power-local-llm/off-grid-ai-review) — 휴대폰과 데스크톱용 오픈코어 로컬 AI 앱.',
        ],
      },
    },
  },
}
