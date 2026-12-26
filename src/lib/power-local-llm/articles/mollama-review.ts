// Mollama Review: price of the Mac add-on, requirements and data flow (FeatureAppPost)
// Slug: mollama-review
// Companion to: locally-ai-review, pocketpal-ai-review, private-llm-review, enclave-ai-review
// Sources (all read 2026-12-26, no hands-on testing): mollama.appxyz.com (app page, privacy policy updated 2026-12-16, support page; robots.txt read first,
// content signals only), the App Store listing id6736948278 (US storefront: in-app purchases Private Mac Annual $5.99 / Lifetime $19.99, requirements
// iOS 17 / iPadOS 17 / macOS 14) and Apple's lookup API (version 2.0.0, currentVersionReleaseDate 2026-12-16, first release 2024-10-16, about 331 MB).
// Local prices from the DE/FR/ES/JP/BR/KR App Store storefronts read 2026-12-26 (Private Mac annual / lifetime): 6,99 € / 22,99 €, 1,000 yen / 3,000 yen,
// R$ 39,90 / R$ 129,90, 9,900 won / 33,000 won. zh and ar keep USD. No company, address or country is named on the site or in the policy: no HQ flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: store-localized price and the localized site page.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://mollama.appxyz.com/app/en-US',
    nugget: {
      angle: 'paid Mac add-on',
      fact: 'The App Store listing shows Private Mac at $5.99 per year or $19.99 lifetime in the US, while the product page describes Mac access without prices; Mac tasks need an Apple silicon Mac kept awake with Mollama open and a shared local network, and no relay is included.',
      sourceUrl: 'https://apps.apple.com/us/app/mollama/id6736948278',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Mollama Review: What the Paid Mac Add-On Costs',
    seoTitle: 'Mollama Review: Free Local Chat, Paid Mac Add-On',
    intro: 'Mollama is an iPhone, iPad and Mac chat app that, per its maker, runs a built-in text model on the device and can also connect to Ollama or a compatible service. This review reflects its App Store listing, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Mollama, a local AI chat app for iPhone, iPad and Mac, is free but charges for Mac tasks: $5.99 per year or $19.99 once. Requirements, privacy, limits.',
    twitterDescription: 'Mollama, a local AI chat app for iPhone, iPad and Mac, is free but charges for Mac tasks: $5.99 per year or $19.99 once. Requirements, privacy, limits.',
    audience: 'People who want to know what Mollama costs, which devices it needs, what stays on the device, and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mollama review',
    targetKeywords: [
      'mollama review',
      'mollama app',
      'mollama ios',
      'mollama private mac',
      'mollama ollama',
      'mollama offline chat',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama (version 2.0.0, updated 16 December 2026) is a free local AI chat app whose Mac-task features are a paid add-on: $5.99 per year or $19.99 once in the US App Store.** Per its maker the built-in model works offline, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does Mollama cost money?',
        answer: 'The download is free. The Private Mac add-on, which lets your phone or iPad hand tasks to your Mac, costs $5.99 per year or $19.99 once in the US App Store, and pairing plus a connection test are free before you buy.',
        bullets: [
          'Runs on iPhone, iPad and Mac per the App Store listing (iOS 17, iPadOS 17 or macOS 14 or later).',
          'Per the maker, the built-in text model works offline; further models come from Hugging Face.',
          'Running models on a Mac, or taking tasks from other devices, needs a Mac with Apple silicon.',
          'You can connect Ollama or a compatible service, which may be remote.',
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
        label: 'Before You Install Mollama',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mollama?',
        anchor: 'what-is-mollama',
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
            text: 'Mollama is a chat app for iPhone, iPad and Mac that runs a built-in model on the device and can connect to a model service you choose.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store and chat with the built-in model; projects, source links and model comparison are included, while Mac tasks and routines need a paid add-on, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 2.0.0 was updated on 16 December 2026 per Apple’s lookup data and the app was first released on 16 October 2024; no stale-project warning applies.',
          'Cost: free download; Private Mac is $5.99 per year or $19.99 lifetime in the US App Store.',
          'Local use: a built-in text model plus open models from Hugging Face, per the store listing and privacy policy.',
          'Optional network use: an Ollama or compatible service you configure, and a paired Mac on your own network with no relay.',
          'Basis: App Store listing, website, privacy and support pages read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Mollama. Speed, quality, offline and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mollama',
        content: '**Mollama’s Mac tasks are a paid add-on with extra requirements, and a connected model service receives what you send it, so check both before relying on it.**',
        items: [
          'What the website does not lead with: the [App Store listing](https://apps.apple.com/us/app/mollama/id6736948278) shows Private Mac at $5.99 per year or $19.99 lifetime in the US, while the [website](https://mollama.appxyz.com/app/en-US) describes the add-on without prices.',
          'Known limit: Mac tasks need a Mac with Apple silicon that stays awake with Mollama open, and both devices must share a local or private network; per the [support page](https://mollama.appxyz.com/support/en-US), no relay is included.',
          'Be careful: if you connect Ollama or a compatible service, the [privacy policy](https://mollama.appxyz.com/privacy/en-US) says that service receives the request you authorize under its own terms and fees, and may also receive your connection details and credentials when checking models.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private LLM](/power-local-llm/private-llm-review).',
          'What this page adds: price, requirements and data-flow facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Mollama.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'What Is Mollama?',
        content: [
          '**Mollama is a chat app for iPhone, iPad and Mac that, per its store listing, runs a built-in text model on the device and lets you pick where each request goes.** The listing describes projects that group PDFs, notes and images with cited passages, side-by-side model comparison, branching from earlier messages, temporary chats and export to PDF, Markdown or images.',
          'The product page lives on [mollama.appxyz.com](https://mollama.appxyz.com/app/en-US) and names no company, address or country, and the App Store seller line shows a personal name. The sources link no source repository, and they describe no affiliation with the Ollama project, although the app can connect to Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Mollama is installed from the App Store, and the same listing covers iPhone, iPad and Mac.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Mollama on the App Store](https://apps.apple.com/us/app/mollama/id6736948278): iOS 17.0 or later, iPadOS 17.0 or later',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing: macOS 14.0 or later; local models and Mac tasks need a Mac with Apple silicon',
          },
          {
            Option: 'Price',
            'How to get it': 'Free download; Private Mac Annual $5.99 and Private Mac Lifetime $19.99 in the US App Store',
          },
          {
            Option: 'Website',
            'How to get it': '[mollama.appxyz.com](https://mollama.appxyz.com/app/en-US)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[mollama.appxyz.com/privacy/en-US](https://mollama.appxyz.com/privacy/en-US)',
          },
          {
            Option: 'Support',
            'How to get it': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'Version reviewed: 2.0.0, updated on 16 December 2026 per Apple’s [lookup data](https://itunes.apple.com/lookup?id=6736948278), which is the latest upstream update at the time of checking. The app is about 331 MB per the same data. PromptQuorum did not install the app. The annual plan renews automatically per the listing; the lifetime purchase is one payment.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish no minimum RAM and no size for the built-in model, so speed on your device is unknown.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 17.0 or later, iPadOS 17.0 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later; Apple silicon for local models and for Mac tasks',
          },
          {
            Item: 'Network for Mac tasks',
            'What the sources say': 'Same local network or a private network you provide; no relay',
          },
          {
            Item: 'Mac tasks',
            'What the sources say': 'Mac awake with Mollama open',
          },
          {
            Item: 'Models',
            'What the sources say': 'Built-in text model; others downloaded from Hugging Face',
          },
        ],
        note: 'The listing and policy do not name the built-in model or give model sizes.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the store listing, website or privacy policy; none has been tested.**',
        ],
        items: [
          '**Projects.** PDFs, notes and images grouped by project, with cited passages you can open to check an answer.',
          '**Chats.** Compare two models, keep the reply you prefer, branch from an earlier message and use temporary chats that stay out of history.',
          '**Export.** Conversations leave as PDF, Markdown or images.',
          '**Where a request goes.** On-device mode for local work, or a connection to Ollama or a compatible service you configure.',
          '**Private Mac.** Start a task on a phone or iPad, let your Mac run it and pick up the result later, plus local routines on the Mac; pairing and a test are free.',
          '**Input.** Dictation with on-device speech recognition and a camera that scans text or a Mac pairing code, per the privacy policy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, updated 16 December 2026, Mollama stores saved chats, attachments, projects, indexes and settings on your device, has no advertising or tracking SDKs and does not sell your data.** Temporary chats stay in memory, and service keys and pairing keys are kept in the Keychain.',
          'The model catalog and downloads use Hugging Face, and Apple processes purchases; both receive the network information needed for those requests. Paired devices exchange tasks and results directly over your network. Support email passes through Cloudflare and Google, and Cloudflare hosts the site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic or the code (the sources link no repository).',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone and iPad owners** who want a free local AI chat app with a built-in model that the maker says works in airplane mode.',
          '**Ollama users** who want a phone or iPad front end for a model service they already run.',
          '**Mac owners with Apple silicon** who may want to hand tasks from a phone to their own Mac and accept the add-on price.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and quality.** No benchmark is published and PromptQuorum ran no tasks.',
          '**Offline behavior.** The offline claim was not tested.',
          '**Built-in model.** The sources name no model, size or license for it.',
          '**Maker.** No company, address or country is stated, so the directory shows no headquarters flag.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price',
          'Key difference',
        ],
        rows: [
          {
            App: '[Locally AI](/power-local-llm/locally-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            Price: 'Free per our entry',
            'Key difference': 'Runs open models on the device via MLX',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iPhone, Android',
            Price: 'Free, MIT license',
            'Key difference': 'Open-source local model client for iPhone and Android',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iPhone, Mac',
            Price: 'Paid',
            'Key difference': 'Polished iOS and macOS local LLM app',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            Price: 'Free download, optional Pro subscription',
            'Key difference': 'On-device models by default; Pro adds cloud models',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price and platforms on its own listing. None was tested against Mollama.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Mollama work offline?',
            a: 'The listing says the built-in text model works offline and that you can keep working in airplane mode. Other models must be downloaded while online. PromptQuorum has not tested this.',
          },
          {
            q: 'Is Mollama open source?',
            a: 'The sources read link no source repository, so PromptQuorum lists it as closed source.',
          },
          {
            q: 'Do I need a Mac to use Mollama?',
            a: 'No. The iPhone and iPad app runs the built-in model by itself; a Mac with Apple silicon is needed only for running models on a Mac or for Private Mac tasks.',
          },
          {
            q: 'Who makes Mollama?',
            a: 'The website and privacy policy name no company, address or country, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Mollama?',
            a: 'Version 2.0.0, updated on 16 December 2026 per Apple’s lookup data, checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mollama is a free chat app that, per its maker, runs a built-in model offline on iPhone, iPad and Mac and can connect to Ollama or another model service. Against that, Mac tasks cost $5.99 per year or $19.99 once, the maker is not identified, the built-in model is unnamed, and its offline and privacy statements were not tested here. Try the free app with non-sensitive questions first, and read your model service’s own policy before connecting one.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mollama on the App Store](https://apps.apple.com/us/app/mollama/id6736948278) — listing, in-app purchase prices and requirements, checked 26 December 2026.',
          '[Mollama website](https://mollama.appxyz.com/app/en-US) — product summary.',
          '[Mollama privacy policy](https://mollama.appxyz.com/privacy/en-US) — updated 16 December 2026.',
          '[Mollama support page](https://mollama.appxyz.com/support/en-US) — pairing and purchase restore notes.',
          '[Apple lookup data for Mollama](https://itunes.apple.com/lookup?id=6736948278) — version 2.0.0 and its release date.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — an on-device chat app for iPhone, iPad and Mac.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local model client for iPhone and Android.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid local LLM app for iOS and macOS.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — a local assistant with optional cloud models.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mollama Review: What the Paid Mac Add-On Costs',
      description: 'Mollama review: local AI chat app for iPhone, iPad and Mac. Price of the Mac add-on, requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/mollama-review',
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
        audienceType: 'People evaluating a local AI chat app for iPhone, iPad and Mac',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Mollama',
          url: 'https://mollama.appxyz.com/app/en-US',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, iPadOS, macOS',
          softwareVersion: '2.0.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mollama-review',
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
          name: 'Mollama Review',
          item: 'https://www.promptquorum.com/power-local-llm/mollama-review',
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
    title: 'Mollama-Rezension: Was das Mac-Zusatzpaket kostet',
    seoTitle: 'Mollama-Rezension: Gratis-Chat, Mac-Zusatz kostet extra',
    intro: 'Mollama ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller ein eingebautes Textmodell auf dem Gerät ausführt und sich auch mit Ollama oder einem kompatiblen Dienst verbinden lässt. Diese Rezension stützt sich auf den App-Store-Eintrag, die Website und die Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Mollama, lokale KI-Chat-App für iPhone, iPad und Mac, ist gratis; Mac-Aufgaben kosten 6,99 € im Jahr oder 22,99 € einmalig. Anforderungen, Datenschutz.',
    twitterDescription: 'Mollama, lokale KI-Chat-App für iPhone, iPad und Mac, ist gratis; Mac-Aufgaben kosten 6,99 € im Jahr oder 22,99 € einmalig. Anforderungen, Datenschutz.',
    audience: 'Menschen, die wissen möchten, was Mollama kostet, welche Geräte nötig sind, was auf dem Gerät bleibt und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mollama Rezension',
    targetKeywords: [
      'mollama rezension',
      'mollama app',
      'mollama ios',
      'mollama private mac',
      'mollama ollama',
      'mollama offline chat',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama (Version 2.0.0, aktualisiert am 16. Dezember 2026) ist eine kostenlose lokale KI-Chat-App, deren Mac-Aufgaben ein kostenpflichtiges Zusatzpaket sind: 6,99 € pro Jahr oder 22,99 € einmalig im deutschen App Store.** Laut Hersteller funktioniert das eingebaute Modell offline; alle hier beschriebenen Eigenschaften sind Aussagen des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Kostet Mollama Geld?',
        answer: 'Der Download ist kostenlos. Das Zusatzpaket „Privater Mac“, mit dem Ihr iPhone oder iPad Aufgaben an Ihren Mac übergibt, kostet 6,99 € pro Jahr oder 22,99 € einmalig im deutschen App Store; Koppeln und ein Verbindungstest sind vor dem Kauf kostenlos.',
        bullets: [
          'Läuft laut App-Store-Eintrag auf iPhone, iPad und Mac (ab iOS 17, iPadOS 17 bzw. macOS 14).',
          'Laut Hersteller funktioniert das eingebaute Textmodell offline; weitere Modelle kommen von Hugging Face.',
          'Für Modelle auf dem Mac oder Aufgaben von anderen Geräten ist ein Mac mit Apple Silicon nötig.',
          'Sie können Ollama oder einen kompatiblen Dienst anbinden, der auch entfernt laufen kann.',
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
        label: 'Vor der Installation von Mollama',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mollama?',
        anchor: 'what-is-mollama',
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
            text: 'Mollama ist eine Chat-App für iPhone, iPad und Mac, die ein eingebautes Modell auf dem Gerät ausführt und sich mit einem Modelldienst Ihrer Wahl verbinden kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App aus dem App Store und chatten mit dem eingebauten Modell; Projekte, Quellenlinks und Modellvergleich sind dabei, Mac-Aufgaben und Routinen erfordern laut Hersteller ein Zusatzpaket.',
          },
        ],
        items: [
          'Pflege: Version 2.0.0 wurde laut Apples Abfragedaten am 16. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 16. Oktober 2024; es gilt keine Warnung vor einem veralteten Projekt.',
          'Kosten: kostenloser Download; „Privater Mac“ kostet 6,99 € pro Jahr oder 22,99 € einmalig im deutschen App Store.',
          'Lokale Nutzung: ein eingebautes Textmodell plus offene Modelle von Hugging Face, laut Store-Eintrag und Datenschutzerklärung.',
          'Optionale Netzwerknutzung: ein von Ihnen eingerichteter Ollama- oder kompatibler Dienst sowie ein gekoppelter Mac in Ihrem eigenen Netz ohne Relay.',
          'Grundlage: App-Store-Eintrag, Website, Datenschutz- und Support-Seite, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Mollama weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität, Offline-Betrieb und Datenschutz sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Mollama',
        content: '**Mollamas Mac-Aufgaben sind ein kostenpflichtiges Zusatzpaket mit weiteren Voraussetzungen, und ein angebundener Modelldienst erhält, was Sie ihm senden; prüfen Sie beides, bevor Sie sich darauf verlassen.**',
        items: [
          'Was die Website nicht vorn nennt: Der [App-Store-Eintrag](https://apps.apple.com/de/app/mollama/id6736948278) zeigt „Privater Mac“ für 6,99 € pro Jahr oder 22,99 € einmalig, während die [Website](https://mollama.appxyz.com/app/de-DE) das Zusatzpaket ohne Preise beschreibt.',
          'Bekannte Grenze: Mac-Aufgaben brauchen einen Mac mit Apple Silicon, der wach bleibt, während Mollama geöffnet ist, und beide Geräte müssen im selben lokalen oder privaten Netz sein; laut [Support-Seite](https://mollama.appxyz.com/support/en-US) gibt es kein Relay.',
          'Vorsicht: Wenn Sie Ollama oder einen kompatiblen Dienst anbinden, erhält dieser laut [Datenschutzerklärung](https://mollama.appxyz.com/privacy/de-DE) die von Ihnen freigegebene Anfrage nach seinen eigenen Bedingungen und Gebühren und kann beim Prüfen von Modellen auch Verbindungsdaten und Zugangsdaten erhalten.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private LLM](/de/power-local-llm/private-llm-review).',
          'Was diese Seite ergänzt: Preis, Voraussetzungen und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Mollama weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'Was ist Mollama?',
        content: [
          '**Mollama ist eine Chat-App für iPhone, iPad und Mac, die laut Store-Eintrag ein eingebautes Textmodell auf dem Gerät ausführt und Sie wählen lässt, wohin jede Anfrage geht.** Der Eintrag beschreibt Projekte, die PDFs, Notizen und Bilder mit zitierten Textstellen bündeln, einen Modellvergleich nebeneinander, Verzweigungen ab früheren Nachrichten, temporäre Chats und den Export als PDF, Markdown oder Bild.',
          'Die Produktseite liegt auf [mollama.appxyz.com](https://mollama.appxyz.com/app/de-DE) und nennt weder Unternehmen noch Adresse oder Land; in der Verkäuferzeile des App Stores steht ein Personenname. Die Quellen verlinken kein Quellcode-Repository und beschreiben keine Verbindung zum Ollama-Projekt, obwohl die App sich mit Ollama verbinden kann.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mollama wird aus dem App Store installiert, und derselbe Eintrag gilt für iPhone, iPad und Mac.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[Mollama im App Store](https://apps.apple.com/de/app/mollama/id6736948278): iOS 17.0 oder neuer, iPadOS 17.0 oder neuer',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe Eintrag: macOS 14.0 oder neuer; lokale Modelle und Mac-Aufgaben brauchen einen Mac mit Apple Silicon',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenloser Download; „Privater Mac“ jährlich 6,99 € und „Privater Mac“ auf Lebenszeit 22,99 € im deutschen App Store',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[mollama.appxyz.com](https://mollama.appxyz.com/app/de-DE)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[mollama.appxyz.com/privacy/de-DE](https://mollama.appxyz.com/privacy/de-DE)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'Geprüfte Version: 2.0.0, laut Apples [Abfragedaten](https://itunes.apple.com/lookup?id=6736948278) am 16. Dezember 2026 aktualisiert; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Die App ist laut denselben Daten etwa 331 MB groß. PromptQuorum hat die App nicht installiert. Das Jahresabo verlängert sich laut Eintrag automatisch; der Kauf auf Lebenszeit ist eine Einmalzahlung.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen weder einen Mindest-RAM noch die Größe des eingebauten Modells; wie schnell es auf Ihrem Gerät läuft, ist deshalb unbekannt.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS 17.0 oder neuer, iPadOS 17.0 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 14.0 oder neuer; Apple Silicon für lokale Modelle und für Mac-Aufgaben',
          },
          {
            Punkt: 'Netzwerk für Mac-Aufgaben',
            'Das sagen die Quellen': 'Dasselbe lokale Netz oder ein privates Netz, das Sie bereitstellen; kein Relay',
          },
          {
            Punkt: 'Mac-Aufgaben',
            'Das sagen die Quellen': 'Mac wach, Mollama geöffnet',
          },
          {
            Punkt: 'Modelle',
            'Das sagen die Quellen': 'Eingebautes Textmodell; weitere Modelle werden von Hugging Face geladen',
          },
        ],
        note: 'Eintrag und Datenschutzerklärung nennen weder das eingebaute Modell noch Modellgrößen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus Store-Eintrag, Website oder Datenschutzerklärung; nichts davon wurde getestet.**',
        ],
        items: [
          '**Projekte.** PDFs, Notizen und Bilder nach Projekt gruppiert, mit zitierten Textstellen, die Sie zum Prüfen einer Antwort öffnen können.',
          '**Chats.** Zwei Modelle vergleichen, die bessere Antwort behalten, ab einer früheren Nachricht verzweigen und temporäre Chats nutzen, die nicht im Verlauf landen.',
          '**Export.** Unterhaltungen lassen sich als PDF, Markdown oder Bild ausgeben.',
          '**Wohin eine Anfrage geht.** Modus auf dem Gerät für lokale Arbeit oder eine Verbindung zu Ollama oder einem kompatiblen Dienst, den Sie einrichten.',
          '**Privater Mac.** Eine Aufgabe auf dem iPhone oder iPad starten, vom Mac ausführen lassen und das Ergebnis später abholen, dazu lokale Routinen auf dem Mac; Koppeln und ein Test sind kostenlos.',
          '**Eingabe.** Diktat mit Spracherkennung auf dem Gerät und eine Kamera, die Text oder einen Mac-Kopplungscode scannt, laut Datenschutzerklärung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (Stand 16. Dezember 2026) speichert Mollama gespeicherte Chats, Anhänge, Projekte, Indizes und Einstellungen auf Ihrem Gerät, enthält keine Werbe- oder Tracking-SDKs und verkauft Ihre Daten nicht.** Temporäre Chats bleiben im Arbeitsspeicher, Dienst- und Kopplungsschlüssel liegen im Schlüsselbund.',
          'Modellkatalog und Downloads nutzen Hugging Face, Apple wickelt Käufe ab; beide erhalten die für diese Anfragen nötigen Netzwerkinformationen. Gekoppelte Geräte tauschen Aufgaben und Ergebnisse direkt über Ihr Netz aus. Support-E-Mails laufen über Cloudflare und Google, Cloudflare hostet die Website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Code (die Quellen verlinken kein Repository) untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone- und iPad-Besitzer**, die eine kostenlose lokale KI-Chat-App mit eingebautem Modell suchen, das laut Hersteller im Flugmodus funktioniert.',
          '**Ollama-Nutzer**, die für einen bereits betriebenen Modelldienst ein Frontend auf dem Telefon oder iPad möchten.',
          '**Mac-Besitzer mit Apple Silicon**, die Aufgaben vom Telefon an den eigenen Mac übergeben möchten und den Preis des Zusatzpakets akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo und Qualität.** Es gibt keinen veröffentlichten Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Offline-Verhalten.** Die Offline-Angabe wurde nicht getestet.',
          '**Eingebautes Modell.** Die Quellen nennen weder Modell noch Größe oder Lizenz.',
          '**Hersteller.** Weder Unternehmen noch Adresse oder Land sind genannt, deshalb zeigt das Verzeichnis keine Länderflagge.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preis: 'Kostenlos laut unserem Eintrag',
            'Wichtigster Unterschied': 'Führt offene Modelle über MLX auf dem Gerät aus',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iPhone, Android',
            Preis: 'Kostenlos, MIT-Lizenz',
            'Wichtigster Unterschied': 'Quelloffener Client für lokale Modelle auf iPhone und Android',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iPhone, Mac',
            Preis: 'Kostenpflichtig',
            'Wichtigster Unterschied': 'Ausgereifte lokale LLM-App für iOS und macOS',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preis: 'Kostenloser Download, optionales Pro-Abo',
            'Wichtigster Unterschied': 'Standardmäßig Modelle auf dem Gerät; Pro ergänzt Cloud-Modelle',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis und Plattformen im jeweiligen Eintrag. Keine dieser Apps wurde mit Mollama verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Mollama offline?',
            a: 'Laut Eintrag funktioniert das eingebaute Textmodell offline, und Sie können im Flugmodus weiterarbeiten. Weitere Modelle müssen online geladen werden. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Ist Mollama Open Source?',
            a: 'Die gelesenen Quellen verlinken kein Quellcode-Repository, daher führt PromptQuorum die App als Closed Source.',
          },
          {
            q: 'Brauche ich einen Mac, um Mollama zu nutzen?',
            a: 'Nein. Die App auf iPhone und iPad führt das eingebaute Modell allein aus; ein Mac mit Apple Silicon ist nur für Modelle auf dem Mac oder für Aufgaben über „Privater Mac“ nötig.',
          },
          {
            q: 'Wer steckt hinter Mollama?',
            a: 'Website und Datenschutzerklärung nennen weder Unternehmen noch Adresse oder Land, deshalb zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Welche Version von Mollama ist aktuell?',
            a: 'Version 2.0.0, laut Apples Abfragedaten am 16. Dezember 2026 aktualisiert, geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mollama ist eine kostenlose Chat-App, die laut Hersteller ein eingebautes Modell offline auf iPhone, iPad und Mac ausführt und sich mit Ollama oder einem anderen Modelldienst verbinden kann. Dagegen kosten Mac-Aufgaben 6,99 € pro Jahr oder 22,99 € einmalig, der Hersteller bleibt unbekannt, das eingebaute Modell hat keinen Namen, und Offline- sowie Datenschutzangaben wurden hier nicht getestet. Probieren Sie die kostenlose App zuerst mit unkritischen Fragen und lesen Sie die Richtlinien Ihres Modelldienstes, bevor Sie ihn anbinden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mollama im App Store](https://apps.apple.com/de/app/mollama/id6736948278) — Eintrag, Preise der In-App-Käufe und Voraussetzungen, geprüft am 26. Dezember 2026.',
          '[Mollama-Website](https://mollama.appxyz.com/app/de-DE) — Produktbeschreibung.',
          '[Datenschutzerklärung von Mollama](https://mollama.appxyz.com/privacy/de-DE) — Stand 16. Dezember 2026.',
          '[Support-Seite von Mollama](https://mollama.appxyz.com/support/en-US) — Hinweise zu Kopplung und Kaufwiederherstellung.',
          '[Apple-Abfragedaten zu Mollama](https://itunes.apple.com/lookup?id=6736948278) — Version 2.0.0 und ihr Veröffentlichungsdatum.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally AI Review](/de/power-local-llm/locally-ai-review) — eine On-Device-Chat-App für iPhone, iPad und Mac.',
          '[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — ein quelloffener Client für lokale Modelle auf iPhone und Android.',
          '[Private LLM Review](/de/power-local-llm/private-llm-review) — eine kostenpflichtige lokale LLM-App für iOS und macOS.',
          '[Enclave AI Review](/de/power-local-llm/enclave-ai-review) — ein lokaler Assistent mit optionalen Cloud-Modellen.',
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
    title: 'Reseña de Mollama: lo que cuesta el complemento para Mac',
    seoTitle: 'Reseña de Mollama: chat gratis, complemento Mac de pago',
    intro: 'Mollama es una app de chat para iPhone, iPad y Mac que, según su desarrollador, ejecuta un modelo de texto integrado en el dispositivo y también puede conectarse a Ollama o a un servicio compatible. Esta reseña se basa en la ficha de la App Store, el sitio web y la política de privacidad, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Mollama, chat con IA local para iPhone, iPad y Mac, es gratis, pero las tareas en Mac cuestan 6,99 € al año o 22,99 € una vez. Requisitos y privacidad.',
    twitterDescription: 'Mollama, chat con IA local para iPhone, iPad y Mac, es gratis, pero las tareas en Mac cuestan 6,99 € al año o 22,99 € una vez. Requisitos y privacidad.',
    audience: 'Personas que quieren saber cuánto cuesta Mollama, qué dispositivos necesita, qué se queda en el dispositivo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Mollama',
    targetKeywords: [
      'reseña mollama',
      'app mollama',
      'mollama ios',
      'mollama mac privado',
      'mollama ollama',
      'mollama chat sin conexión',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama (versión 2.0.0, actualizada el 16 de diciembre de 2026) es una app de chat con IA local gratuita cuyas tareas en Mac son un complemento de pago: 6,99 € al año o 22,99 € una sola vez en la App Store de España.** Según su desarrollador, el modelo integrado funciona sin conexión; todo lo descrito aquí son afirmaciones del propio desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Cuesta dinero Mollama?',
        answer: 'La descarga es gratuita. El complemento «Mac privado», con el que tu iPhone o iPad pasa tareas a tu Mac, cuesta 6,99 € al año o 22,99 € una sola vez en la App Store de España; emparejar y probar la conexión es gratis antes de comprar.',
        bullets: [
          'Funciona en iPhone, iPad y Mac según la ficha de la App Store (iOS 17, iPadOS 17 o macOS 14 o posterior).',
          'Según el desarrollador, el modelo de texto integrado funciona sin conexión; otros modelos vienen de Hugging Face.',
          'Ejecutar modelos en un Mac, o recibir tareas de otros dispositivos, exige un Mac con Apple silicon.',
          'Puedes conectar Ollama o un servicio compatible, que puede ser remoto.',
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
        label: 'Antes de instalar Mollama',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mollama?',
        anchor: 'what-is-mollama',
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
            text: 'Mollama es una app de chat para iPhone, iPad y Mac que ejecuta un modelo integrado en el dispositivo y puede conectarse a un servicio de modelos que tú elijas.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store y chateas con el modelo integrado; los proyectos, los enlaces a fuentes y la comparación de modelos están incluidos, mientras que las tareas en Mac y las rutinas requieren un complemento de pago, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.0.0 se actualizó el 16 de diciembre de 2026 según los datos de consulta de Apple y la app salió por primera vez el 16 de octubre de 2024; no se aplica ninguna advertencia de proyecto abandonado.',
          'Coste: descarga gratuita; «Mac privado» cuesta 6,99 € al año o 22,99 € de por vida en la App Store de España.',
          'Uso local: un modelo de texto integrado más modelos abiertos de Hugging Face, según la ficha y la política de privacidad.',
          'Uso opcional de red: un servicio Ollama o compatible que configures y un Mac emparejado en tu propia red, sin relé.',
          'Base: ficha de la App Store, sitio web, páginas de privacidad y de soporte leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Mollama. Las afirmaciones sobre velocidad, calidad, funcionamiento sin conexión y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mollama',
        content: '**Las tareas en Mac de Mollama son un complemento de pago con requisitos adicionales, y un servicio de modelos conectado recibe lo que le envías; revisa ambas cosas antes de depender de la app.**',
        items: [
          'Lo que el sitio no destaca: la [ficha de la App Store](https://apps.apple.com/es/app/mollama/id6736948278) muestra «Mac privado» a 6,99 € al año o 22,99 € de por vida, mientras que el [sitio web](https://mollama.appxyz.com/app/es-ES) describe el complemento sin precios.',
          'Límite conocido: las tareas en Mac necesitan un Mac con Apple silicon que se mantenga activo con Mollama abierto, y ambos dispositivos deben compartir una red local o privada; según la [página de soporte](https://mollama.appxyz.com/support/en-US), no se incluye ningún relé.',
          'Precaución: si conectas Ollama o un servicio compatible, la [política de privacidad](https://mollama.appxyz.com/privacy/es-ES) indica que ese servicio recibe la solicitud que autorizas con sus propios términos y tarifas, y que también puede recibir tus datos de conexión y credenciales al comprobar modelos.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private LLM](/es/power-local-llm/private-llm-review).',
          'Lo que añade esta página: precio, requisitos y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mollama.',
      },
      overview: {
        id: 'what-is-mollama',
        title: '¿Qué es Mollama?',
        content: [
          '**Mollama es una app de chat para iPhone, iPad y Mac que, según su ficha, ejecuta un modelo de texto integrado en el dispositivo y te deja elegir adónde va cada solicitud.** La ficha describe proyectos que agrupan PDF, notas e imágenes con pasajes citados, comparación de dos modelos, ramificación desde mensajes anteriores, chats temporales y exportación a PDF, Markdown o imágenes.',
          'La página del producto está en [mollama.appxyz.com](https://mollama.appxyz.com/app/es-ES) y no nombra empresa, dirección ni país; la línea del vendedor en la App Store muestra un nombre de persona. Las fuentes no enlazan ningún repositorio de código y no describen vínculo alguno con el proyecto Ollama, aunque la app puede conectarse a Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Mollama se instala desde la App Store, y la misma ficha cubre iPhone, iPad y Mac.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Mollama en la App Store](https://apps.apple.com/es/app/mollama/id6736948278): iOS 17.0 o posterior, iPadOS 17.0 o posterior',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha: macOS 14.0 o posterior; los modelos locales y las tareas en Mac necesitan un Mac con Apple silicon',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirla': 'Descarga gratuita; «Mac privado» anual 6,99 € y «Mac privado» de por vida 22,99 € en la App Store de España',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[mollama.appxyz.com](https://mollama.appxyz.com/app/es-ES)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[mollama.appxyz.com/privacy/es-ES](https://mollama.appxyz.com/privacy/es-ES)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'Versión revisada: 2.0.0, actualizada el 16 de diciembre de 2026 según los [datos de consulta](https://itunes.apple.com/lookup?id=6736948278) de Apple, que es la última actualización original en el momento de la comprobación. La app ocupa unos 331 MB según los mismos datos. PromptQuorum no instaló la app. La suscripción anual se renueva automáticamente según la ficha; la compra de por vida es un pago único.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes no publican RAM mínima ni el tamaño del modelo integrado, así que se desconoce la velocidad en tu dispositivo.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Lo que dicen las fuentes': 'iOS 17.0 o posterior, iPadOS 17.0 o posterior',
          },
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'macOS 14.0 o posterior; Apple silicon para modelos locales y tareas en Mac',
          },
          {
            Elemento: 'Red para tareas en Mac',
            'Lo que dicen las fuentes': 'La misma red local o una red privada que tú aportes; sin relé',
          },
          {
            Elemento: 'Tareas en Mac',
            'Lo que dicen las fuentes': 'Mac activo con Mollama abierto',
          },
          {
            Elemento: 'Modelos',
            'Lo que dicen las fuentes': 'Modelo de texto integrado; otros modelos se descargan de Hugging Face',
          },
        ],
        note: 'La ficha y la política no nombran el modelo integrado ni dan tamaños de modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede de la ficha, el sitio web o la política de privacidad; nada se ha probado.**',
        ],
        items: [
          '**Proyectos.** PDF, notas e imágenes agrupados por proyecto, con pasajes citados que puedes abrir para comprobar una respuesta.',
          '**Chats.** Comparar dos modelos, quedarte con la respuesta que prefieras, ramificar desde un mensaje anterior y usar chats temporales que no quedan en el historial.',
          '**Exportación.** Las conversaciones salen como PDF, Markdown o imágenes.',
          '**Adónde va una solicitud.** Modo en el dispositivo para el trabajo local, o conexión a Ollama o a un servicio compatible que tú configures.',
          '**Mac privado.** Iniciar una tarea desde el teléfono o el iPad, dejar que el Mac la ejecute y recoger el resultado más tarde, además de rutinas locales en el Mac; emparejar y probar es gratis.',
          '**Entrada.** Dictado con reconocimiento de voz en el dispositivo y una cámara que escanea texto o un código de emparejamiento del Mac, según la política de privacidad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, actualizada el 16 de diciembre de 2026, Mollama guarda en tu dispositivo los chats guardados, adjuntos, proyectos, índices y ajustes, no incluye SDK de publicidad ni de seguimiento y no vende tus datos.** Los chats temporales permanecen en memoria, y las claves de servicio y de emparejamiento se guardan en el llavero.',
          'El catálogo de modelos y las descargas usan Hugging Face, y Apple procesa las compras; ambos reciben la información de red necesaria para esas solicitudes. Los dispositivos emparejados intercambian tareas y resultados directamente por tu red. Los correos de soporte pasan por Cloudflare y Google, y Cloudflare aloja el sitio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código (las fuentes no enlazan ningún repositorio).',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de iPhone y iPad** que quieren una app de chat con IA local gratuita con un modelo integrado que, según el desarrollador, funciona en modo avión.',
          '**Usuarios de Ollama** que quieren una interfaz en el teléfono o el iPad para un servicio de modelos que ya mantienen.',
          '**Propietarios de un Mac con Apple silicon** que quieren pasar tareas del teléfono a su propio Mac y aceptan el precio del complemento.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y calidad.** No se publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Funcionamiento sin conexión.** La afirmación de uso sin conexión no se probó.',
          '**Modelo integrado.** Las fuentes no dan modelo, tamaño ni licencia.',
          '**Desarrollador.** No se indica empresa, dirección ni país, por lo que el directorio no muestra bandera.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            Precio: 'Gratis según nuestra ficha',
            'Diferencia principal': 'Ejecuta modelos abiertos en el dispositivo mediante MLX',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            Precio: 'Gratis, licencia MIT',
            'Diferencia principal': 'Cliente de código abierto para modelos locales en iPhone y Android',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            Precio: 'De pago',
            'Diferencia principal': 'App de LLM local pulida para iOS y macOS',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            Precio: 'Descarga gratuita, suscripción Pro opcional',
            'Diferencia principal': 'Modelos en el dispositivo por defecto; Pro añade modelos en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio y plataformas en la ficha de cada app. Ninguna se probó frente a Mollama.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Mollama sin conexión?',
            a: 'Según la ficha, el modelo de texto integrado funciona sin conexión y puedes seguir trabajando en modo avión. Los demás modelos hay que descargarlos con conexión. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Es Mollama de código abierto?',
            a: 'Las fuentes leídas no enlazan ningún repositorio de código, así que PromptQuorum lo clasifica como código cerrado.',
          },
          {
            q: '¿Necesito un Mac para usar Mollama?',
            a: 'No. La app para iPhone y iPad ejecuta sola el modelo integrado; solo hace falta un Mac con Apple silicon para modelos en el Mac o para las tareas de «Mac privado».',
          },
          {
            q: '¿Quién está detrás de Mollama?',
            a: 'El sitio web y la política de privacidad no nombran empresa, dirección ni país, por lo que el directorio no muestra bandera.',
          },
          {
            q: '¿Cuál es la última versión de Mollama?',
            a: 'La versión 2.0.0, actualizada el 16 de diciembre de 2026 según los datos de consulta de Apple, comprobada el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mollama es una app de chat gratuita que, según su desarrollador, ejecuta un modelo integrado sin conexión en iPhone, iPad y Mac y puede conectarse a Ollama o a otro servicio de modelos. En contra, las tareas en Mac cuestan 6,99 € al año o 22,99 € una vez, el desarrollador no está identificado, el modelo integrado no tiene nombre y sus afirmaciones sobre funcionamiento sin conexión y privacidad no se probaron aquí. Prueba primero la app gratuita con preguntas no sensibles y lee la política de tu servicio de modelos antes de conectarlo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mollama en la App Store](https://apps.apple.com/es/app/mollama/id6736948278) — ficha, precios de las compras integradas y requisitos, comprobados el 26 de diciembre de 2026.',
          '[Sitio web de Mollama](https://mollama.appxyz.com/app/es-ES) — resumen del producto.',
          '[Política de privacidad de Mollama](https://mollama.appxyz.com/privacy/es-ES) — actualizada el 16 de diciembre de 2026.',
          '[Página de soporte de Mollama](https://mollama.appxyz.com/support/en-US) — notas sobre emparejamiento y restauración de compras.',
          '[Datos de consulta de Apple sobre Mollama](https://itunes.apple.com/lookup?id=6736948278) — versión 2.0.0 y su fecha de publicación.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Locally AI Review](/es/power-local-llm/locally-ai-review) — una app de chat en el dispositivo para iPhone, iPad y Mac.',
          '[PocketPal AI Review](/es/power-local-llm/pocketpal-ai-review) — un cliente de código abierto para modelos locales en iPhone y Android.',
          '[Private LLM Review](/es/power-local-llm/private-llm-review) — una app de LLM local de pago para iOS y macOS.',
          '[Enclave AI Review](/es/power-local-llm/enclave-ai-review) — un asistente local con modelos en la nube opcionales.',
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
    title: 'Avis sur Mollama : ce que coûte l’option Mac payante',
    seoTitle: 'Avis sur Mollama : chat gratuit, option Mac payante',
    intro: 'Mollama est une application de chat pour iPhone, iPad et Mac qui, selon son éditeur, exécute un modèle de texte intégré sur l’appareil et peut aussi se connecter à Ollama ou à un service compatible. Cet avis s’appuie sur la fiche App Store, le site et la politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Mollama, chat IA local pour iPhone, iPad et Mac, est gratuit mais les tâches Mac coûtent 6,99 € par an ou 22,99 € une fois. Prérequis, confidentialité.',
    twitterDescription: 'Mollama, chat IA local pour iPhone, iPad et Mac, est gratuit mais les tâches Mac coûtent 6,99 € par an ou 22,99 € une fois. Prérequis, confidentialité.',
    audience: 'Les personnes qui veulent savoir ce que coûte Mollama, quels appareils il faut, ce qui reste sur l’appareil et quelles affirmations les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mollama',
    targetKeywords: [
      'avis mollama',
      'application mollama',
      'mollama ios',
      'mollama mac privé',
      'mollama ollama',
      'mollama chat hors ligne',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama (version 2.0.0, mise à jour le 16 décembre 2026) est une appli de chat IA locale gratuite dont les tâches Mac sont une option payante : 6,99 € par an ou 22,99 € une fois sur l’App Store français.** Selon l’éditeur, le modèle intégré fonctionne hors ligne ; tout ce qui est décrit ici provient de ses propres déclarations.',
    quickAnswerTop: {
      fr: {
        question: 'Mollama est-il payant ?',
        answer: 'Le téléchargement est gratuit. L’option « Mac privé », qui permet à votre iPhone ou iPad de confier des tâches à votre Mac, coûte 6,99 € par an ou 22,99 € une fois sur l’App Store français ; l’appairage et un test de connexion sont gratuits avant l’achat.',
        bullets: [
          'Fonctionne sur iPhone, iPad et Mac d’après la fiche App Store (iOS 17, iPadOS 17 ou macOS 14 minimum).',
          'Selon l’éditeur, le modèle de texte intégré fonctionne hors ligne ; d’autres modèles viennent de Hugging Face.',
          'Exécuter des modèles sur un Mac, ou recevoir des tâches d’autres appareils, exige un Mac Apple silicon.',
          'Vous pouvez connecter Ollama ou un service compatible, éventuellement distant.',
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
        label: 'Avant d’installer Mollama',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mollama ?',
        anchor: 'what-is-mollama',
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
            text: 'Mollama est une appli de chat pour iPhone, iPad et Mac qui exécute un modèle intégré sur l’appareil et peut se connecter à un service de modèles de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store et discutez avec le modèle intégré ; projets, liens vers les sources et comparaison de modèles sont inclus, tandis que les tâches Mac et les routines demandent une option payante, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 2.0.0 a été mise à jour le 16 décembre 2026 d’après les données de consultation d’Apple et l’appli est sortie le 16 octobre 2024 ; aucun avertissement de projet abandonné ne s’applique.',
          'Coût : téléchargement gratuit ; « Mac privé » coûte 6,99 € par an ou 22,99 € à vie sur l’App Store français.',
          'Usage local : un modèle de texte intégré et des modèles ouverts de Hugging Face, selon la fiche et la politique de confidentialité.',
          'Usage réseau optionnel : un service Ollama ou compatible que vous configurez, et un Mac appairé sur votre propre réseau, sans relais.',
          'Base : fiche App Store, site, pages de confidentialité et d’assistance lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Mollama. Les affirmations sur la vitesse, la qualité, le hors ligne et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mollama',
        content: '**Les tâches Mac de Mollama sont une option payante aux prérequis supplémentaires, et un service de modèles connecté reçoit ce que vous lui envoyez : vérifiez les deux avant de vous y fier.**',
        items: [
          'Ce que le site ne met pas en avant : la [fiche App Store](https://apps.apple.com/fr/app/mollama/id6736948278) affiche « Mac privé » à 6,99 € par an ou 22,99 € à vie, alors que le [site](https://mollama.appxyz.com/app/fr-FR) décrit l’option sans prix.',
          'Limite connue : les tâches Mac exigent un Mac Apple silicon qui reste éveillé avec Mollama ouvert, et les deux appareils doivent partager un réseau local ou privé ; selon la [page d’assistance](https://mollama.appxyz.com/support/en-US), aucun relais n’est fourni.',
          'À surveiller : si vous connectez Ollama ou un service compatible, la [politique de confidentialité](https://mollama.appxyz.com/privacy/fr-FR) indique que ce service reçoit la requête que vous autorisez selon ses propres conditions et frais, et peut aussi recevoir vos informations de connexion et identifiants lors de la vérification des modèles.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private LLM](/fr/power-local-llm/private-llm-review).',
          'Ce que cette page ajoute : prix, prérequis et circulation des données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mollama.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'Qu’est-ce que Mollama ?',
        content: [
          '**Mollama est une appli de chat pour iPhone, iPad et Mac qui, selon sa fiche, exécute un modèle de texte intégré sur l’appareil et vous laisse choisir où part chaque requête.** La fiche décrit des projets regroupant PDF, notes et images avec des passages cités, la comparaison de deux modèles, des branches à partir de messages précédents, des discussions temporaires et l’export en PDF, Markdown ou images.',
          'La page produit se trouve sur [mollama.appxyz.com](https://mollama.appxyz.com/app/fr-FR) et ne nomme ni société, ni adresse, ni pays ; la ligne du vendeur sur l’App Store affiche un nom de personne. Les sources ne renvoient à aucun dépôt de code source et ne décrivent aucun lien avec le projet Ollama, bien que l’appli puisse se connecter à Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Mollama s’installe depuis l’App Store, et la même fiche couvre iPhone, iPad et Mac.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Mollama sur l’App Store](https://apps.apple.com/fr/app/mollama/id6736948278) : iOS 17.0 ou ultérieur, iPadOS 17.0 ou ultérieur',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche : macOS 14.0 ou ultérieur ; les modèles locaux et les tâches Mac exigent un Mac Apple silicon',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Téléchargement gratuit ; « Mac privé » annuel 6,99 € et « Mac privé » à vie 22,99 € sur l’App Store français',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[mollama.appxyz.com](https://mollama.appxyz.com/app/fr-FR)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[mollama.appxyz.com/privacy/fr-FR](https://mollama.appxyz.com/privacy/fr-FR)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'Version examinée : 2.0.0, mise à jour le 16 décembre 2026 d’après les [données de consultation](https://itunes.apple.com/lookup?id=6736948278) d’Apple, soit la dernière mise à jour en amont au moment de la vérification. L’appli pèse environ 331 Mo selon les mêmes données. PromptQuorum n’a pas installé l’appli. L’abonnement annuel se renouvelle automatiquement selon la fiche ; l’achat à vie est un paiement unique.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources ne publient ni RAM minimale ni taille du modèle intégré ; la vitesse sur votre appareil est donc inconnue.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 17.0 ou ultérieur, iPadOS 17.0 ou ultérieur',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou ultérieur ; Apple silicon pour les modèles locaux et les tâches Mac',
          },
          {
            'Élément': 'Réseau pour les tâches Mac',
            'Ce que disent les sources': 'Même réseau local ou réseau privé que vous fournissez ; pas de relais',
          },
          {
            'Élément': 'Tâches Mac',
            'Ce que disent les sources': 'Mac éveillé avec Mollama ouvert',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Modèle de texte intégré ; autres modèles téléchargés depuis Hugging Face',
          },
        ],
        note: 'La fiche et la politique ne nomment pas le modèle intégré et ne donnent pas de tailles de modèles.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient de la fiche, du site ou de la politique de confidentialité ; rien n’a été testé.**',
        ],
        items: [
          '**Projets.** PDF, notes et images regroupés par projet, avec des passages cités que vous pouvez ouvrir pour vérifier une réponse.',
          '**Discussions.** Comparer deux modèles, garder la réponse préférée, créer une branche à partir d’un message précédent et utiliser des discussions temporaires hors de l’historique.',
          '**Export.** Les conversations sortent en PDF, Markdown ou images.',
          '**Destination d’une requête.** Mode sur l’appareil pour le travail local, ou connexion à Ollama ou à un service compatible que vous configurez.',
          '**Mac privé.** Lancer une tâche depuis le téléphone ou l’iPad, la faire exécuter par le Mac et récupérer le résultat plus tard, plus des routines locales sur le Mac ; l’appairage et un test sont gratuits.',
          '**Saisie.** Dictée avec reconnaissance vocale sur l’appareil et caméra qui scanne du texte ou un code d’appairage Mac, selon la politique de confidentialité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, mise à jour le 16 décembre 2026, Mollama stocke les discussions enregistrées, pièces jointes, projets, index et réglages sur votre appareil, n’intègre ni SDK publicitaire ni SDK de suivi et ne vend pas vos données.** Les discussions temporaires restent en mémoire, et les clés de service et d’appairage sont conservées dans le trousseau.',
          'Le catalogue de modèles et les téléchargements passent par Hugging Face, et Apple traite les achats ; tous deux reçoivent les informations réseau nécessaires à ces requêtes. Les appareils appairés échangent tâches et résultats directement sur votre réseau. Les e-mails d’assistance transitent par Cloudflare et Google, et Cloudflare héberge le site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code (les sources ne lient aucun dépôt).',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les utilisateurs d’iPhone et d’iPad** qui veulent une appli de chat IA locale gratuite avec un modèle intégré qui, selon l’éditeur, fonctionne en mode avion.',
          '**Les utilisateurs d’Ollama** qui souhaitent une interface sur téléphone ou iPad pour un service de modèles qu’ils exploitent déjà.',
          '**Les propriétaires de Mac Apple silicon** qui veulent confier des tâches de leur téléphone à leur propre Mac et acceptent le prix de l’option.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et qualité.** Aucun benchmark n’est publié et PromptQuorum n’a exécuté aucune tâche.',
          '**Comportement hors ligne.** L’affirmation hors ligne n’a pas été testée.',
          '**Modèle intégré.** Les sources ne donnent ni modèle, ni taille, ni licence.',
          '**Éditeur.** Ni société, ni adresse, ni pays ne sont indiqués ; l’annuaire n’affiche donc pas de drapeau.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            Prix: 'Gratuit selon notre fiche',
            'Différence principale': 'Exécute des modèles ouverts sur l’appareil via MLX',
          },
          {
            Appli: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            Prix: 'Gratuit, licence MIT',
            'Différence principale': 'Client open source de modèles locaux pour iPhone et Android',
          },
          {
            Appli: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iPhone, Mac',
            Prix: 'Payant',
            'Différence principale': 'Appli LLM locale soignée pour iOS et macOS',
          },
          {
            Appli: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            Prix: 'Téléchargement gratuit, abonnement Pro optionnel',
            'Différence principale': 'Modèles sur l’appareil par défaut ; Pro ajoute des modèles cloud',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez prix et plateformes sur chaque fiche. Aucune de ces applis n’a été testée face à Mollama.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mollama fonctionne-t-il hors ligne ?',
            a: 'Selon la fiche, le modèle de texte intégré fonctionne hors ligne et vous pouvez continuer en mode avion. Les autres modèles doivent être téléchargés en ligne. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Mollama est-il open source ?',
            a: 'Les sources lues ne renvoient à aucun dépôt de code ; PromptQuorum le classe donc comme code fermé.',
          },
          {
            q: 'Faut-il un Mac pour utiliser Mollama ?',
            a: 'Non. L’appli iPhone et iPad exécute seule le modèle intégré ; un Mac Apple silicon n’est nécessaire que pour des modèles sur Mac ou pour les tâches « Mac privé ».',
          },
          {
            q: 'Qui édite Mollama ?',
            a: 'Le site et la politique de confidentialité ne nomment ni société, ni adresse, ni pays ; l’annuaire n’affiche donc pas de drapeau.',
          },
          {
            q: 'Quelle est la dernière version de Mollama ?',
            a: 'La version 2.0.0, mise à jour le 16 décembre 2026 d’après les données de consultation d’Apple, vérifiée le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mollama est une appli de chat gratuite qui, selon son éditeur, exécute un modèle intégré hors ligne sur iPhone, iPad et Mac et peut se connecter à Ollama ou à un autre service de modèles. En contrepartie, les tâches Mac coûtent 6,99 € par an ou 22,99 € une fois, l’éditeur n’est pas identifié, le modèle intégré n’est pas nommé et ses déclarations sur le hors ligne et la confidentialité n’ont pas été testées ici. Essayez d’abord l’appli gratuite avec des questions non sensibles et lisez la politique de votre service de modèles avant de le connecter.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mollama sur l’App Store](https://apps.apple.com/fr/app/mollama/id6736948278) — fiche, prix des achats intégrés et prérequis, vérifiés le 26 décembre 2026.',
          '[Site de Mollama](https://mollama.appxyz.com/app/fr-FR) — présentation du produit.',
          '[Politique de confidentialité de Mollama](https://mollama.appxyz.com/privacy/fr-FR) — mise à jour le 16 décembre 2026.',
          '[Page d’assistance de Mollama](https://mollama.appxyz.com/support/en-US) — notes sur l’appairage et la restauration des achats.',
          '[Données de consultation Apple pour Mollama](https://itunes.apple.com/lookup?id=6736948278) — version 2.0.0 et sa date de sortie.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Locally AI Review](/fr/power-local-llm/locally-ai-review) — une appli de chat sur l’appareil pour iPhone, iPad et Mac.',
          '[PocketPal AI Review](/fr/power-local-llm/pocketpal-ai-review) — un client open source de modèles locaux pour iPhone et Android.',
          '[Private LLM Review](/fr/power-local-llm/private-llm-review) — une appli LLM locale payante pour iOS et macOS.',
          '[Enclave AI Review](/fr/power-local-llm/enclave-ai-review) — un assistant local avec modèles cloud optionnels.',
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
    title: 'Mollamaレビュー：Mac連携の有料オプションの料金',
    seoTitle: 'Mollamaレビュー：Mac連携は有料オプション',
    intro: 'Mollamaは、開発元によると内蔵のテキストモデルを端末上で動かし、OllamaやOllama互換サービスにも接続できるiPhone・iPad・Mac向けのチャットアプリです。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'iPhone・iPad・Mac向けのローカルAIチャットアプリMollamaは無料ですが、Macへのタスク連携は年額1,000円または買い切り3,000円です。必要環境とプライバシーを解説します。',
    twitterDescription: 'iPhone・iPad・Mac向けのローカルAIチャットアプリMollamaは無料ですが、Macへのタスク連携は年額1,000円または買い切り3,000円です。必要環境とプライバシーを解説します。',
    audience: 'Mollamaの料金、必要な端末、端末内に残るデータ、情報源では確認できなかった主張を知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mollama レビュー',
    targetKeywords: [
      'mollama レビュー',
      'mollama アプリ',
      'mollama ios',
      'mollama プライベートMac',
      'mollama ollama',
      'mollama オフライン',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama（バージョン2.0.0、2026年12月16日更新）は無料のローカルAIチャットアプリで、Macへのタスク連携は有料オプションです。日本のApp Storeでは年額1,000円または買い切り3,000円です。** 開発元によると内蔵モデルはオフラインで動作し、ここに書いた内容はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Mollamaは有料ですか？',
        answer: 'ダウンロードは無料です。iPhoneやiPadからMacへタスクを渡せる「プライベートMac」オプションは、日本のApp Storeで年額1,000円または買い切り3,000円で、ペアリングと接続テストは購入前でも無料です。',
        bullets: [
          'App Storeの掲載情報によると、iPhone・iPad・Macで動作します（iOS 17、iPadOS 17、macOS 14以降）。',
          '開発元によると、内蔵テキストモデルはオフラインで動作し、追加モデルはHugging Faceから取得します。',
          'Mac上でモデルを動かす場合や他の端末からタスクを受ける場合は、Apple siliconのMacが必要です。',
          'Ollamaや互換サービス（リモートの場合もあります）に接続できます。',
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
        label: 'Mollamaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Mollamaとは？',
        anchor: 'what-is-mollama',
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
            text: 'Mollamaは、内蔵モデルを端末上で動かし、自分で選んだモデルサービスにも接続できるiPhone・iPad・Mac向けチャットアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールして内蔵モデルとチャットでき、プロジェクト、出典リンク、モデル比較は含まれますが、開発元によるとMacタスクとルーチンは有料オプションが必要です。',
          },
        ],
        items: [
          '保守状況：Appleの照会データではバージョン2.0.0が2026年12月16日に更新され、初回リリースは2024年10月16日です。放置プロジェクトの警告は付きません。',
          '費用：ダウンロードは無料。「プライベートMac」は日本のApp Storeで年額1,000円または買い切り3,000円です。',
          'ローカル利用：掲載情報とプライバシーポリシーによると、内蔵テキストモデルとHugging Faceのオープンモデルを使います。',
          '任意のネットワーク利用：自分で設定するOllamaや互換サービス、リレーなしで自分のネットワーク上のMacとペアリングする機能です。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーとサポートのページ。実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMollamaをインストール・実行・計測していません。速度、品質、オフライン動作、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mollamaをインストールする前に',
        content: '**MollamaのMacタスクは追加条件のある有料オプションで、接続したモデルサービスには送信内容が渡ります。頼る前に両方を確認してください。**',
        items: [
          '公式サイトが前面に出さない点：[App Storeの掲載情報](https://apps.apple.com/jp/app/mollama/id6736948278)では「プライベートMac」が年額1,000円または買い切り3,000円と表示されますが、[公式サイト](https://mollama.appxyz.com/app/ja)は価格に触れずにオプションを説明しています。',
          '既知の制限：Macタスクには、Mollamaを開いたままスリープしないApple siliconのMacが必要で、2台は同じローカルネットワークか自分で用意したプライベートネットワークに接続する必要があります。[サポートページ](https://mollama.appxyz.com/support/en-US)によると、リレーは含まれません。',
          '注意点：Ollamaや互換サービスに接続すると、[プライバシーポリシー](https://mollama.appxyz.com/privacy/ja)によれば、そのサービスは承認した内容を自身の規約と料金のもとで受け取り、モデル確認時には接続情報や認証情報も受け取る場合があります。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)。',
          'このページの付加価値：料金、必要環境、データの流れを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはMollamaをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'Mollamaとは？',
        content: [
          '**Mollamaは、掲載情報によると内蔵テキストモデルを端末上で動かし、リクエストの送信先を選べるiPhone・iPad・Mac向けのチャットアプリです。** 掲載情報には、PDF・メモ・画像をプロジェクトにまとめて引用箇所を開いて確認できる機能、2つのモデルの比較、過去のメッセージからの分岐、履歴に残らない一時チャット、PDF・Markdown・画像での書き出しが説明されています。',
          '製品ページは[mollama.appxyz.com](https://mollama.appxyz.com/app/ja)にあり、会社名、住所、国は書かれていません。App Storeの販売元欄には個人名が表示されています。参照した情報源にはソースコードのリポジトリへのリンクがなく、Ollamaに接続できる一方でOllamaプロジェクトとの関係も説明されていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MollamaはApp Storeからインストールし、同じ掲載ページでiPhone・iPad・Macに対応します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App StoreのMollama](https://apps.apple.com/jp/app/mollama/id6736948278)：iOS 17.0以降、iPadOS 17.0以降',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じ掲載ページ：macOS 14.0以降。ローカルモデルとMacタスクにはApple siliconのMacが必要',
          },
          {
            '項目': '価格',
            '入手方法': 'ダウンロード無料。日本のApp Storeで「プライベートMac 年間サブスクリプション」1,000円、「プライベートMac 買い切り」3,000円',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[mollama.appxyz.com](https://mollama.appxyz.com/app/ja)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[mollama.appxyz.com/privacy/ja](https://mollama.appxyz.com/privacy/ja)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: '確認したバージョン：2.0.0。Appleの[照会データ](https://itunes.apple.com/lookup?id=6736948278)で2026年12月16日の更新となっており、確認時点の最新の公式更新です。同データではアプリのサイズは約331 MBです。PromptQuorumはアプリをインストールしていません。年間プランは掲載情報によると自動更新で、買い切りは1回の支払いです。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源には最小RAMも内蔵モデルのサイズも載っておらず、お使いの端末での速度は不明です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': 'iOS 17.0以降、iPadOS 17.0以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降。ローカルモデルとMacタスクにはApple silicon',
          },
          {
            '項目': 'Macタスク用ネットワーク',
            '情報源の記載': '同じローカルネットワークか、自分で用意したプライベートネットワーク。リレーなし',
          },
          {
            '項目': 'Macタスク',
            '情報源の記載': 'Mollamaを開いたままMacをスリープさせない',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '内蔵テキストモデル。追加モデルはHugging Faceから取得',
          },
        ],
        note: '掲載情報とポリシーには、内蔵モデルの名称やモデルのサイズは書かれていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報、公式サイト、プライバシーポリシーの記載で、いずれも検証していません。**',
        ],
        items: [
          '**プロジェクト。** PDF・メモ・画像をプロジェクト単位でまとめ、引用箇所を開いて回答を確認できます。',
          '**チャット。** 2つのモデルを比べて気に入った返信を残し、過去のメッセージから分岐し、履歴に残らない一時チャットも使えます。',
          '**書き出し。** 会話をPDF、Markdown、画像として書き出せます。',
          '**リクエストの送信先。** ローカル作業用の端末内モードか、自分で設定するOllamaや互換サービスへの接続です。',
          '**プライベートMac。** iPhoneやiPadでタスクを開始し、Macに実行させて後で結果を受け取れます。Mac上のローカルルーチンも設定でき、ペアリングとテストは無料です。',
          '**入力。** プライバシーポリシーによると、端末内の音声認識によるディクテーションと、テキストやMacのペアリングコードを読み取るカメラがあります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年12月16日更新のプライバシーポリシーによると、Mollamaは保存したチャット、添付ファイル、プロジェクト、インデックス、設定を端末に保存し、広告やトラッキングのSDKを含まず、データを販売しません。** 一時チャットはメモリ上にのみ残り、サービスキーとペアリングキーはキーチェーンに保管されます。',
          'モデルカタログとダウンロードにはHugging Faceを使い、購入処理はAppleが行います。どちらもそれらのリクエストに必要なネットワーク情報を受け取ります。ペアリングした端末同士は、ネットワーク上で直接タスクと結果をやり取りします。サポートのメールはCloudflareとGoogleを経由し、サイトのホスティングはCloudflareです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信も、コード（参照した情報源にはリポジトリへのリンクがありません）も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneやiPadのユーザー**で、開発元が機内モードでも動くと説明する内蔵モデル付きの無料ローカルAIチャットアプリを探している人。',
          '**Ollamaユーザー**で、すでに運用中のモデルサービス用にスマートフォンやiPadのフロントエンドが欲しい人。',
          '**Apple siliconのMacを持つ人**で、スマートフォンから自分のMacへタスクを渡したく、オプションの料金を受け入れられる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度と品質。** ベンチマークは公開されておらず、PromptQuorumもタスクを実行していません。',
          '**オフライン動作。** オフラインでの動作は検証していません。',
          '**内蔵モデル。** 情報源にはモデル名、サイズ、ライセンスの記載がありません。',
          '**開発元。** 会社名、住所、国の記載がないため、ディレクトリには国旗を表示していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '価格': '当サイトの掲載では無料',
            '主な違い': 'MLXでオープンモデルを端末上で実行',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応OS': 'iPhone、Android',
            '価格': '無料、MITライセンス',
            '主な違い': 'iPhoneとAndroid向けのオープンソースのローカルモデルクライアント',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応OS': 'iPhone、Mac',
            '価格': '有料',
            '主な違い': 'iOSとmacOS向けの完成度の高いローカルLLMアプリ',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '価格': 'ダウンロード無料、任意のProサブスクリプション',
            '主な違い': '標準は端末上のモデルで、Proでクラウドモデルが加わる',
          },
        ],
        note: '競合の情報は変わりやすいため、価格と対応OSは各アプリの掲載ページで確認してください。いずれもMollamaとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Mollamaはオフラインで使えますか？',
            a: '掲載情報によると、内蔵テキストモデルはオフラインで動作し、機内モードでも作業を続けられます。追加モデルはオンラインでダウンロードする必要があります。PromptQuorumは検証していません。',
          },
          {
            q: 'Mollamaはオープンソースですか？',
            a: '参照した情報源にはソースコードのリポジトリへのリンクがないため、PromptQuorumはクローズドソースとして扱っています。',
          },
          {
            q: 'Mollamaを使うのにMacは必要ですか？',
            a: 'いいえ。iPhoneとiPad向けアプリは内蔵モデルを単独で実行します。Apple siliconのMacが必要なのは、Mac上でモデルを動かす場合と「プライベートMac」のタスクを使う場合だけです。',
          },
          {
            q: 'Mollamaを作っているのは誰ですか？',
            a: '公式サイトとプライバシーポリシーには会社名、住所、国の記載がないため、ディレクトリには国旗を表示していません。',
          },
          {
            q: 'Mollamaの最新バージョンは？',
            a: 'Appleの照会データでは2026年12月16日更新のバージョン2.0.0です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Mollamaは、開発元によると内蔵モデルをiPhone・iPad・Macでオフライン実行でき、Ollamaなど他のモデルサービスにも接続できる無料のチャットアプリです。一方で、Macタスクは年額1,000円または買い切り3,000円かかり、開発元は特定されず、内蔵モデルに名前がなく、オフラインとプライバシーの主張はここでは検証していません。まず機密でない質問で無料アプリを試し、モデルサービスを接続する前にそのサービス自身のポリシーを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのMollama](https://apps.apple.com/jp/app/mollama/id6736948278)：掲載情報、アプリ内課金の価格、必要環境（2026年12月26日確認）。',
          '[Mollama公式サイト](https://mollama.appxyz.com/app/ja)：製品の概要。',
          '[Mollamaのプライバシーポリシー](https://mollama.appxyz.com/privacy/ja)：2026年12月16日更新。',
          '[Mollamaのサポートページ](https://mollama.appxyz.com/support/en-US)：ペアリングと購入の復元に関する案内。',
          '[MollamaのApple照会データ](https://itunes.apple.com/lookup?id=6736948278)：バージョン2.0.0とそのリリース日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review)：iPhone・iPad・Mac向けの端末内チャットアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review)：iPhoneとAndroid向けのオープンソースのローカルモデルクライアント。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review)：iOSとmacOS向けの有料ローカルLLMアプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review)：任意でクラウドモデルも使えるローカルアシスタント。',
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
    title: 'Análise do Mollama: o que custa o complemento para Mac',
    seoTitle: 'Análise do Mollama: chat grátis, complemento Mac pago',
    intro: 'O Mollama é um app de chat para iPhone, iPad e Mac que, segundo o desenvolvedor, executa um modelo de texto embutido no aparelho e também pode se conectar ao Ollama ou a um serviço compatível. Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'Mollama, chat com IA local para iPhone, iPad e Mac, é grátis, mas tarefas no Mac custam R$ 39,90 por ano ou R$ 129,90 uma vez. Requisitos e privacidade.',
    twitterDescription: 'Mollama, chat com IA local para iPhone, iPad e Mac, é grátis, mas tarefas no Mac custam R$ 39,90 por ano ou R$ 129,90 uma vez. Requisitos e privacidade.',
    audience: 'Pessoas que querem saber quanto o Mollama custa, quais aparelhos exige, o que fica no aparelho e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mollama',
    targetKeywords: [
      'análise mollama',
      'app mollama',
      'mollama ios',
      'mollama mac privado',
      'mollama ollama',
      'mollama chat offline',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Mollama (versão 2.0.0, atualizada em 16 de dezembro de 2026) é um app de chat com IA local gratuito cujas tarefas no Mac são um complemento pago: R$ 39,90 por ano ou R$ 129,90 uma única vez na App Store brasileira.** Segundo o desenvolvedor, o modelo embutido funciona offline; tudo o que é descrito aqui são afirmações do próprio desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O Mollama custa dinheiro?',
        answer: 'O download é gratuito. O complemento “Mac privado”, que permite ao seu iPhone ou iPad passar tarefas para o seu Mac, custa R$ 39,90 por ano ou R$ 129,90 uma única vez na App Store brasileira; o pareamento e um teste de conexão são gratuitos antes da compra.',
        bullets: [
          'Funciona em iPhone, iPad e Mac segundo a página da App Store (iOS 17, iPadOS 17 ou macOS 14 ou posterior).',
          'Segundo o desenvolvedor, o modelo de texto embutido funciona offline; outros modelos vêm do Hugging Face.',
          'Executar modelos no Mac, ou receber tarefas de outros aparelhos, exige um Mac com Apple silicon.',
          'Você pode conectar o Ollama ou um serviço compatível, que pode ser remoto.',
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
        label: 'Antes de instalar o Mollama',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mollama?',
        anchor: 'what-is-mollama',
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
            text: 'O Mollama é um app de chat para iPhone, iPad e Mac que executa um modelo embutido no aparelho e pode se conectar a um serviço de modelos à sua escolha.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela App Store e conversa com o modelo embutido; projetos, links para fontes e comparação de modelos estão incluídos, enquanto tarefas no Mac e rotinas exigem um complemento pago, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a versão 2.0.0 foi atualizada em 16 de dezembro de 2026 segundo os dados de consulta da Apple e o app foi lançado em 16 de outubro de 2024; nenhum aviso de projeto abandonado se aplica.',
          'Custo: download gratuito; o “Mac privado” custa R$ 39,90 por ano ou R$ 129,90 vitalício na App Store brasileira.',
          'Uso local: um modelo de texto embutido e modelos abertos do Hugging Face, segundo a página da loja e a política de privacidade.',
          'Uso opcional de rede: um serviço Ollama ou compatível que você configura e um Mac pareado na sua própria rede, sem relay.',
          'Base: página da App Store, site, páginas de privacidade e de suporte lidos em 26 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Mollama. As afirmações sobre velocidade, qualidade, uso offline e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mollama',
        content: '**As tarefas no Mac do Mollama são um complemento pago com requisitos extras, e um serviço de modelos conectado recebe o que você envia; confira os dois pontos antes de depender do app.**',
        items: [
          'O que o site não destaca: a [página da App Store](https://apps.apple.com/br/app/mollama/id6736948278) mostra o “Mac privado” a R$ 39,90 por ano ou R$ 129,90 vitalício, enquanto o [site](https://mollama.appxyz.com/app/pt-BR) descreve o complemento sem preços.',
          'Limite conhecido: as tarefas no Mac exigem um Mac com Apple silicon que permaneça ativo com o Mollama aberto, e os dois aparelhos precisam estar na mesma rede local ou privada; segundo a [página de suporte](https://mollama.appxyz.com/support/en-US), nenhum relay é incluído.',
          'Cuidado: se você conectar o Ollama ou um serviço compatível, a [política de privacidade](https://mollama.appxyz.com/privacy/pt-BR) diz que esse serviço recebe a solicitação que você autoriza, sob seus próprios termos e tarifas, e pode receber também seus dados de conexão e credenciais ao verificar modelos.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Private LLM](/pt/power-local-llm/private-llm-review).',
          'O que esta página acrescenta: preço, requisitos e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Mollama.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'O que é o Mollama?',
        content: [
          '**O Mollama é um app de chat para iPhone, iPad e Mac que, segundo a página da loja, executa um modelo de texto embutido no aparelho e deixa você escolher para onde vai cada solicitação.** A página descreve projetos que reúnem PDFs, anotações e imagens com trechos citados, comparação de dois modelos, ramificação a partir de mensagens anteriores, conversas temporárias e exportação em PDF, Markdown ou imagens.',
          'A página do produto fica em [mollama.appxyz.com](https://mollama.appxyz.com/app/pt-BR) e não nomeia empresa, endereço nem país; a linha do vendedor na App Store mostra o nome de uma pessoa. As fontes não linkam nenhum repositório de código-fonte e não descrevem vínculo com o projeto Ollama, embora o app possa se conectar ao Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Mollama é instalado pela App Store, e a mesma página cobre iPhone, iPad e Mac.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Mollama na App Store](https://apps.apple.com/br/app/mollama/id6736948278): iOS 17.0 ou posterior, iPadOS 17.0 ou posterior',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Mesma página: macOS 14.0 ou posterior; modelos locais e tarefas no Mac exigem um Mac com Apple silicon',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Download gratuito; “Mac privado” anual R$ 39,90 e “Mac privado” vitalício R$ 129,90 na App Store brasileira',
          },
          {
            'Opção': 'Site',
            'Como obter': '[mollama.appxyz.com](https://mollama.appxyz.com/app/pt-BR)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[mollama.appxyz.com/privacy/pt-BR](https://mollama.appxyz.com/privacy/pt-BR)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'Versão analisada: 2.0.0, atualizada em 16 de dezembro de 2026 segundo os [dados de consulta](https://itunes.apple.com/lookup?id=6736948278) da Apple, a atualização mais recente do projeto no momento da verificação. O app tem cerca de 331 MB segundo os mesmos dados. A PromptQuorum não instalou o app. A assinatura anual renova automaticamente segundo a página; a compra vitalícia é um pagamento único.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes não publicam RAM mínima nem o tamanho do modelo embutido; por isso a velocidade no seu aparelho é desconhecida.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS 17.0 ou posterior, iPadOS 17.0 ou posterior',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 14.0 ou posterior; Apple silicon para modelos locais e tarefas no Mac',
          },
          {
            Item: 'Rede para tarefas no Mac',
            'O que as fontes dizem': 'Mesma rede local ou uma rede privada fornecida por você; sem relay',
          },
          {
            Item: 'Tarefas no Mac',
            'O que as fontes dizem': 'Mac ativo com o Mollama aberto',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Modelo de texto embutido; outros baixados do Hugging Face',
          },
        ],
        note: 'A página da loja e a política não nomeiam o modelo embutido nem informam tamanhos de modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem da página da loja, do site ou da política de privacidade; nada foi testado.**',
        ],
        items: [
          '**Projetos.** PDFs, anotações e imagens agrupados por projeto, com trechos citados que você pode abrir para conferir uma resposta.',
          '**Conversas.** Comparar dois modelos, manter a resposta de que gostou, ramificar a partir de uma mensagem anterior e usar conversas temporárias que não entram no histórico.',
          '**Exportação.** As conversas saem em PDF, Markdown ou imagens.',
          '**Para onde vai a solicitação.** Modo no aparelho para trabalho local, ou conexão com o Ollama ou um serviço compatível que você configura.',
          '**Mac privado.** Iniciar uma tarefa no iPhone ou iPad, deixar o Mac executá-la e buscar o resultado depois, além de rotinas locais no Mac; o pareamento e um teste são gratuitos.',
          '**Entrada.** Ditado com reconhecimento de voz no aparelho e uma câmera que digitaliza texto ou um código de pareamento do Mac, segundo a política de privacidade.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, atualizada em 16 de dezembro de 2026, o Mollama guarda no aparelho as conversas salvas, anexos, projetos, índices e configurações, não tem SDKs de publicidade nem de rastreamento e não vende seus dados.** Conversas temporárias ficam na memória, e as chaves de serviço e de pareamento ficam no Keychain.',
          'O catálogo de modelos e os downloads usam o Hugging Face, e a Apple processa as compras; ambos recebem as informações de rede necessárias para essas solicitações. Aparelhos pareados trocam tarefas e resultados diretamente pela sua rede. E-mails de suporte passam pela Cloudflare e pelo Google, e a Cloudflare hospeda o site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código (as fontes não indicam nenhum repositório).',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone e iPad** que querem um app de chat com IA local gratuito, com um modelo embutido que, segundo o desenvolvedor, funciona no modo avião.',
          '**Usuários do Ollama** que querem uma interface no celular ou iPad para um serviço de modelos que já mantêm.',
          '**Donos de Mac com Apple silicon** que querem passar tarefas do celular para o próprio Mac e aceitam o preço do complemento.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e qualidade.** Nenhum benchmark é publicado e a PromptQuorum não executou tarefas.',
          '**Comportamento offline.** A afirmação de uso offline não foi testada.',
          '**Modelo embutido.** As fontes não informam modelo, tamanho nem licença.',
          '**Desenvolvedor.** Não há empresa, endereço nem país indicados, por isso o diretório não mostra bandeira.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço': 'Grátis segundo nossa ficha',
            'Principal diferença': 'Executa modelos abertos no aparelho via MLX',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço': 'Grátis, licença MIT',
            'Principal diferença': 'Cliente de código aberto para modelos locais no iPhone e Android',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iPhone, Mac',
            'Preço': 'Pago',
            'Principal diferença': 'App de LLM local refinado para iOS e macOS',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço': 'Download gratuito, assinatura Pro opcional',
            'Principal diferença': 'Modelos no aparelho por padrão; o Pro acrescenta modelos na nuvem',
          },
        ],
        note: 'Dados de concorrentes mudam com frequência; confirme preço e plataformas na página de cada app. Nenhum foi testado contra o Mollama.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Mollama funciona offline?',
            a: 'Segundo a página da loja, o modelo de texto embutido funciona offline e você pode continuar trabalhando no modo avião. Os demais modelos precisam ser baixados online. A PromptQuorum não testou isso.',
          },
          {
            q: 'O Mollama é de código aberto?',
            a: 'As fontes lidas não linkam nenhum repositório de código, por isso a PromptQuorum o classifica como código fechado.',
          },
          {
            q: 'Preciso de um Mac para usar o Mollama?',
            a: 'Não. O app de iPhone e iPad executa sozinho o modelo embutido; um Mac com Apple silicon só é necessário para modelos no Mac ou para as tarefas do “Mac privado”.',
          },
          {
            q: 'Quem faz o Mollama?',
            a: 'O site e a política de privacidade não nomeiam empresa, endereço nem país, por isso o diretório não mostra bandeira.',
          },
          {
            q: 'Qual é a versão mais recente do Mollama?',
            a: 'A versão 2.0.0, atualizada em 16 de dezembro de 2026 segundo os dados de consulta da Apple, verificada em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Mollama é um app de chat gratuito que, segundo o desenvolvedor, executa um modelo embutido offline no iPhone, iPad e Mac e pode se conectar ao Ollama ou a outro serviço de modelos. Em contrapartida, as tarefas no Mac custam R$ 39,90 por ano ou R$ 129,90 uma vez, o desenvolvedor não é identificado, o modelo embutido não tem nome e as afirmações sobre uso offline e privacidade não foram testadas aqui. Experimente primeiro o app gratuito com perguntas não sensíveis e leia a política do seu serviço de modelos antes de conectá-lo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mollama na App Store](https://apps.apple.com/br/app/mollama/id6736948278) — página, preços das compras no app e requisitos, verificados em 26 de dezembro de 2026.',
          '[Site do Mollama](https://mollama.appxyz.com/app/pt-BR) — resumo do produto.',
          '[Política de privacidade do Mollama](https://mollama.appxyz.com/privacy/pt-BR) — atualizada em 16 de dezembro de 2026.',
          '[Página de suporte do Mollama](https://mollama.appxyz.com/support/en-US) — notas sobre pareamento e restauração de compras.',
          '[Dados de consulta da Apple sobre o Mollama](https://itunes.apple.com/lookup?id=6736948278) — versão 2.0.0 e sua data de lançamento.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Locally AI Review](/pt/power-local-llm/locally-ai-review) — um app de chat no aparelho para iPhone, iPad e Mac.',
          '[PocketPal AI Review](/pt/power-local-llm/pocketpal-ai-review) — um cliente de código aberto para modelos locais no iPhone e Android.',
          '[Private LLM Review](/pt/power-local-llm/private-llm-review) — um app de LLM local pago para iOS e macOS.',
          '[Enclave AI Review](/pt/power-local-llm/enclave-ai-review) — um assistente local com modelos na nuvem opcionais.',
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
    title: 'مراجعة Mollama: كم تكلفة إضافة ماك المدفوعة',
    seoTitle: 'مراجعة Mollama: دردشة محلية مجانية وإضافة ماك مدفوعة',
    intro: 'Mollama تطبيق دردشة لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نموذجًا نصيًا مدمجًا على الجهاز ويمكنه أيضًا الاتصال بـ Ollama أو بخدمة متوافقة. تستند هذه المراجعة إلى صفحة App Store والموقع الرسمي وسياسة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت التطبيق أو تشغيله.',
    metaDescription: 'دردشة Mollama بالذكاء الاصطناعي المحلي لأجهزة iPhone وiPad وMac مجانية، لكن مهام ماك تكلّف 5.99 دولارًا سنويًا أو 19.99 مرة. المتطلبات والخصوصية.',
    twitterDescription: 'دردشة Mollama بالذكاء الاصطناعي المحلي لأجهزة iPhone وiPad وMac مجانية، لكن مهام ماك تكلّف 5.99 دولارًا سنويًا أو 19.99 مرة. المتطلبات والخصوصية.',
    audience: 'من يريد معرفة تكلفة Mollama والأجهزة التي يحتاجها وما الذي يبقى على الجهاز وأي ادعاءات تركتها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mollama',
    targetKeywords: [
      'مراجعة mollama',
      'تطبيق mollama',
      'mollama ios',
      'mollama ماك خاص',
      'mollama ollama',
      'mollama دردشة دون اتصال',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama (الإصدار 2.0.0، حُدّث في 16 ديسمبر 2026) تطبيق دردشة مجاني بالذكاء الاصطناعي المحلي، وميزات مهام ماك فيه إضافة مدفوعة: 5.99 دولارًا سنويًا أو 19.99 دولارًا مرة واحدة في App Store الأمريكي.** وبحسب مطوّره يعمل النموذج المدمج دون اتصال، وكل ما يرد هنا هو من أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يكلّف Mollama مالًا؟',
        answer: 'التنزيل مجاني. أما إضافة «ماك خاص» التي تتيح لـ iPhone أو iPad تمرير المهام إلى جهاز Mac لديك فتكلّف 5.99 دولارًا سنويًا أو 19.99 دولارًا مرة واحدة في App Store الأمريكي، والاقتران واختبار الاتصال مجانيان قبل الشراء.',
        bullets: [
          'يعمل على iPhone وiPad وMac بحسب صفحة App Store (iOS 17 أو iPadOS 17 أو macOS 14 فما فوق).',
          'بحسب المطوّر يعمل النموذج النصي المدمج دون اتصال، وتأتي النماذج الأخرى من Hugging Face.',
          'تشغيل النماذج على Mac أو استقبال مهام من أجهزة أخرى يتطلب جهاز Mac بمعالج Apple silicon.',
          'يمكنك ربط Ollama أو خدمة متوافقة قد تكون بعيدة.',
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
        label: 'قبل تثبيت Mollama',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mollama؟',
        anchor: 'what-is-mollama',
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
            text: 'Mollama تطبيق دردشة لأجهزة iPhone وiPad وMac يشغّل نموذجًا مدمجًا على الجهاز ويمكنه الاتصال بخدمة نماذج تختارها.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store وتدردش مع النموذج المدمج؛ المشاريع وروابط المصادر ومقارنة النماذج مضمّنة، أما مهام ماك والروتينات فتحتاج بحسب المطوّر إلى إضافة مدفوعة.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 2.0.0 في 16 ديسمبر 2026 بحسب بيانات الاستعلام من Apple، وصدر التطبيق أول مرة في 16 أكتوبر 2024؛ فلا ينطبق تحذير المشروع المهجور.',
          'التكلفة: التنزيل مجاني؛ «ماك خاص» بسعر 5.99 دولارًا سنويًا أو 19.99 دولارًا مدى الحياة في App Store الأمريكي.',
          'الاستخدام المحلي: نموذج نصي مدمج مع نماذج مفتوحة من Hugging Face بحسب صفحة المتجر وسياسة الخصوصية.',
          'الاستخدام الاختياري للشبكة: خدمة Ollama أو خدمة متوافقة تهيّئها بنفسك، وجهاز Mac مقترن على شبكتك دون وسيط.',
          'الأساس: صفحة App Store والموقع وصفحتا الخصوصية والدعم، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تقم PromptQuorum بتثبيت Mollama أو تشغيله أو قياسه. ما يرد عن السرعة والجودة والعمل دون اتصال والخصوصية هو من أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mollama',
        content: '**مهام ماك في Mollama إضافة مدفوعة لها متطلبات إضافية، والخدمة التي تربطها تتلقى ما ترسله إليها؛ تحقق من الأمرين قبل الاعتماد عليه.**',
        items: [
          'ما لا يبرزه الموقع: تعرض [صفحة App Store](https://apps.apple.com/sa/app/mollama/id6736948278) «ماك خاص» بسعر 5.99 دولارًا سنويًا أو 19.99 دولارًا مدى الحياة، بينما يصف [الموقع](https://mollama.appxyz.com/app/ar-SA) الإضافة دون أسعار.',
          'قيد معروف: تحتاج مهام ماك إلى جهاز Mac بمعالج Apple silicon يبقى مستيقظًا ومعه Mollama مفتوح، ويجب أن يشترك الجهازان في شبكة محلية أو خاصة؛ وبحسب [صفحة الدعم](https://mollama.appxyz.com/support/en-US) لا يوجد وسيط.',
          'تنبيه: إذا ربطت Ollama أو خدمة متوافقة، فبحسب [سياسة الخصوصية](https://mollama.appxyz.com/privacy/ar-SA) تتلقى تلك الخدمة الطلب الذي تأذن به وفق شروطها ورسومها، وقد تتلقى أيضًا بيانات الاتصال وبيانات الاعتماد عند فحص النماذج.',
          'البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review).',
          'ما تضيفه هذه الصفحة: السعر والمتطلبات وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Mollama أو اختباره.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'ما هو Mollama؟',
        content: [
          '**Mollama تطبيق دردشة لأجهزة iPhone وiPad وMac يشغّل، بحسب صفحة المتجر، نموذجًا نصيًا مدمجًا على الجهاز ويتيح لك اختيار وجهة كل طلب.** تصف الصفحة مشاريع تجمع ملفات PDF والملاحظات والصور مع مقاطع مقتبسة يمكنك فتحها للتحقق من الجواب، ومقارنة نموذجين جنبًا إلى جنب، والتفرّع من رسائل سابقة، ومحادثات مؤقتة لا تدخل السجل، والتصدير بصيغة PDF أو Markdown أو صور.',
          'صفحة المنتج على [mollama.appxyz.com](https://mollama.appxyz.com/app/ar-SA) ولا تذكر شركة أو عنوانًا أو بلدًا، ويعرض سطر البائع في App Store اسم شخص. لا تربط المصادر المقروءة بأي مستودع للشيفرة المصدرية، ولا تصف أي صلة بمشروع Ollama مع أن التطبيق يمكنه الاتصال به.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Mollama من App Store، وتشمل الصفحة نفسها iPhone وiPad وMac.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[Mollama على App Store](https://apps.apple.com/sa/app/mollama/id6736948278): iOS 17.0 أو أحدث، iPadOS 17.0 أو أحدث',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': 'الصفحة نفسها: macOS 14.0 أو أحدث؛ النماذج المحلية ومهام ماك تحتاج إلى Mac بمعالج Apple silicon',
          },
          {
            'الخيار': 'السعر',
            'كيف تحصل عليه': 'التنزيل مجاني؛ «ماك خاص» سنويًا 5.99 دولارًا و«ماك خاص» مدى الحياة 19.99 دولارًا في App Store الأمريكي',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيف تحصل عليه': '[mollama.appxyz.com](https://mollama.appxyz.com/app/ar-SA)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[mollama.appxyz.com/privacy/ar-SA](https://mollama.appxyz.com/privacy/ar-SA)',
          },
          {
            'الخيار': 'الدعم',
            'كيف تحصل عليه': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: 'الإصدار المراجَع: 2.0.0، حُدّث في 16 ديسمبر 2026 بحسب [بيانات الاستعلام](https://itunes.apple.com/lookup?id=6736948278) من Apple، وهو أحدث تحديث للمشروع وقت الفحص. يبلغ حجم التطبيق نحو 331 MB بحسب البيانات نفسها. لم تثبّت PromptQuorum التطبيق. يتجدد الاشتراك السنوي تلقائيًا بحسب الصفحة، والشراء مدى الحياة دفعة واحدة.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا تنشر المصادر حدًا أدنى للذاكرة ولا حجم النموذج المدمج، فسرعته على جهازك غير معروفة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 17.0 أو أحدث، iPadOS 17.0 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث؛ Apple silicon للنماذج المحلية ومهام ماك',
          },
          {
            'البند': 'الشبكة لمهام ماك',
            'ما تقوله المصادر': 'الشبكة المحلية نفسها أو شبكة خاصة توفّرها أنت؛ بلا وسيط',
          },
          {
            'البند': 'مهام ماك',
            'ما تقوله المصادر': 'Mac مستيقظ ومعه Mollama مفتوح',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'نموذج نصي مدمج؛ وتُنزَّل النماذج الأخرى من Hugging Face',
          },
        ],
        note: 'لا تسمّي صفحة المتجر ولا السياسة النموذج المدمج ولا تذكر أحجام النماذج.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من صفحة المتجر أو الموقع أو سياسة الخصوصية، ولم يُختبر أي منها.**',
        ],
        items: [
          '**المشاريع.** ملفات PDF وملاحظات وصور مجمّعة حسب المشروع، مع مقاطع مقتبسة يمكنك فتحها للتحقق من الجواب.',
          '**المحادثات.** مقارنة نموذجين والاحتفاظ بالرد الذي تفضّله والتفرّع من رسالة سابقة واستخدام محادثات مؤقتة لا تبقى في السجل.',
          '**التصدير.** تخرج المحادثات بصيغة PDF أو Markdown أو صور.',
          '**وجهة الطلب.** وضع على الجهاز للعمل المحلي، أو اتصال بـ Ollama أو بخدمة متوافقة تهيّئها بنفسك.',
          '**ماك خاص.** ابدأ مهمة على الهاتف أو iPad ودع الـ Mac ينفذها واستلم النتيجة لاحقًا، إضافة إلى روتينات محلية على الـ Mac؛ والاقتران والاختبار مجانيان.',
          '**الإدخال.** إملاء بتعرّف صوتي على الجهاز وكاميرا تمسح نصًا أو رمز اقتران الـ Mac، بحسب سياسة الخصوصية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية المحدّثة في 16 ديسمبر 2026، يخزّن Mollama المحادثات المحفوظة والمرفقات والمشاريع والفهارس والإعدادات على جهازك، ولا يتضمن حزم SDK للإعلانات أو التتبع، ولا يبيع بياناتك.** تبقى المحادثات المؤقتة في الذاكرة، وتُحفظ مفاتيح الخدمة ومفاتيح الاقتران في سلسلة المفاتيح (Keychain).',
          'يستخدم كتالوج النماذج والتنزيلات خدمة Hugging Face، وتعالج Apple عمليات الشراء؛ وكلاهما يتلقى معلومات الشبكة اللازمة لهذه الطلبات. وتتبادل الأجهزة المقترنة المهام والنتائج مباشرة عبر شبكتك. وتمر رسائل الدعم عبر Cloudflare وGoogle، وتستضيف Cloudflare الموقع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة (لا ترتبط المصادر بأي مستودع).',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone وiPad** الذين يريدون تطبيق دردشة محليًا مجانيًا بنموذج مدمج يعمل، بحسب المطوّر، في وضع الطيران.',
          '**مستخدمو Ollama** الذين يريدون واجهة على الهاتف أو iPad لخدمة نماذج يشغّلونها أصلًا.',
          '**أصحاب أجهزة Mac بمعالج Apple silicon** الذين يريدون تمرير المهام من هاتفهم إلى جهازهم ويقبلون سعر الإضافة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والجودة.** لا يوجد اختبار أداء منشور ولم تنفّذ PromptQuorum أي مهام.',
          '**العمل دون اتصال.** لم يُختبر ادعاء العمل دون اتصال.',
          '**النموذج المدمج.** لا تذكر المصادر اسمه ولا حجمه ولا ترخيصه.',
          '**المطوّر.** لا شركة ولا عنوان ولا بلد مذكور، ولذلك لا يعرض الدليل علمًا.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر',
          'الفارق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر': 'مجاني بحسب إدخالنا',
            'الفارق الرئيسي': 'يشغّل نماذج مفتوحة على الجهاز عبر MLX',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر': 'مجاني، ترخيص MIT',
            'الفارق الرئيسي': 'عميل مفتوح المصدر للنماذج المحلية على iPhone وAndroid',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone وMac',
            'السعر': 'مدفوع',
            'الفارق الرئيسي': 'تطبيق LLM محلي متقن لنظامي iOS وmacOS',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر': 'تنزيل مجاني واشتراك Pro اختياري',
            'الفارق الرئيسي': 'نماذج على الجهاز افتراضيًا؛ ويضيف Pro نماذج سحابية',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Mollama.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Mollama دون اتصال؟',
            a: 'بحسب صفحة المتجر يعمل النموذج النصي المدمج دون اتصال ويمكنك مواصلة العمل في وضع الطيران. أما النماذج الأخرى فيجب تنزيلها عبر الإنترنت. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل Mollama مفتوح المصدر؟',
            a: 'لا تربط المصادر المقروءة بأي مستودع للشيفرة، ولذلك تصنّفه PromptQuorum مغلق المصدر.',
          },
          {
            q: 'هل أحتاج إلى Mac لاستخدام Mollama؟',
            a: 'لا. يشغّل تطبيق iPhone وiPad النموذج المدمج بمفرده؛ ولا يلزم Mac بمعالج Apple silicon إلا لتشغيل النماذج على Mac أو لمهام «ماك خاص».',
          },
          {
            q: 'من يصنع Mollama؟',
            a: 'لا يذكر الموقع ولا سياسة الخصوصية شركة أو عنوانًا أو بلدًا، ولذلك لا يعرض الدليل علمًا.',
          },
          {
            q: 'ما أحدث إصدار من Mollama؟',
            a: 'الإصدار 2.0.0 الذي حُدّث في 16 ديسمبر 2026 بحسب بيانات الاستعلام من Apple، وقد فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Mollama تطبيق دردشة مجاني يشغّل، بحسب مطوّره، نموذجًا مدمجًا دون اتصال على iPhone وiPad وMac ويمكنه الاتصال بـ Ollama أو بخدمة نماذج أخرى. في المقابل تكلّف مهام ماك 5.99 دولارًا سنويًا أو 19.99 دولارًا مرة واحدة، والمطوّر غير محدد الهوية، والنموذج المدمج بلا اسم، ولم تُختبر هنا ادعاءاته عن العمل دون اتصال والخصوصية. جرّب التطبيق المجاني أولًا بأسئلة غير حساسة، واقرأ سياسة خدمة النماذج الخاصة بك قبل ربطها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mollama على App Store](https://apps.apple.com/sa/app/mollama/id6736948278) — الصفحة وأسعار المشتريات داخل التطبيق والمتطلبات، فُحصت في 26 ديسمبر 2026.',
          '[موقع Mollama](https://mollama.appxyz.com/app/ar-SA) — ملخص المنتج.',
          '[سياسة خصوصية Mollama](https://mollama.appxyz.com/privacy/ar-SA) — محدّثة في 16 ديسمبر 2026.',
          '[صفحة دعم Mollama](https://mollama.appxyz.com/support/en-US) — ملاحظات الاقتران واستعادة المشتريات.',
          '[بيانات الاستعلام من Apple عن Mollama](https://itunes.apple.com/lookup?id=6736948278) — الإصدار 2.0.0 وتاريخ صدوره.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة على الجهاز لأجهزة iPhone وiPad وMac.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل مفتوح المصدر للنماذج المحلية على iPhone وAndroid.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق LLM محلي مدفوع لنظامي iOS وmacOS.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد محلي بنماذج سحابية اختيارية.',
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
    title: 'Mollama 点评：付费 Mac 附加功能的价格',
    seoTitle: 'Mollama 点评：Mac 联动为付费附加功能',
    intro: 'Mollama 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据开发者介绍，它在设备上运行内置文本模型，也能连接 Ollama 或兼容服务。本点评依据 2026 年 12 月 26 日读取的 App Store 页面、官网和隐私政策；PromptQuorum 没有安装或运行该应用。',
    metaDescription: '本地 AI 聊天应用 Mollama 适用于 iPhone、iPad 和 Mac，免费使用，但 Mac 任务联动每年 $5.99 或一次性 $19.99。含系统要求与隐私说明。',
    twitterDescription: '本地 AI 聊天应用 Mollama 适用于 iPhone、iPad 和 Mac，免费使用，但 Mac 任务联动每年 $5.99 或一次性 $19.99。含系统要求与隐私说明。',
    audience: '想了解 Mollama 价格、所需设备、哪些数据留在设备上，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mollama 点评',
    targetKeywords: [
      'mollama 点评',
      'mollama 应用',
      'mollama ios',
      'mollama 私有 Mac',
      'mollama ollama',
      'mollama 离线聊天',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama（版本 2.0.0，2026 年 12 月 16 日更新）是一款免费的本地 AI 聊天应用，其 Mac 任务功能是付费附加项：美国 App Store 中每年 $5.99 或一次性 $19.99。** 据开发者介绍，内置模型可离线使用；本文所述均为开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Mollama 要花钱吗？',
        answer: '下载免费。让 iPhone 或 iPad 把任务交给你的 Mac 的“私有 Mac”附加项，在美国 App Store 中每年 $5.99 或一次性 $19.99；配对和连接测试在购买前免费。',
        bullets: [
          '据 App Store 页面，可在 iPhone、iPad 和 Mac 上运行（iOS 17、iPadOS 17 或 macOS 14 及以上）。',
          '据开发者介绍，内置文本模型可离线使用，其他模型从 Hugging Face 下载。',
          '在 Mac 上运行模型或接收其他设备的任务，需要搭载 Apple 芯片的 Mac。',
          '可连接 Ollama 或兼容服务，这些服务可能在远程。',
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
        label: '安装 Mollama 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mollama 是什么？',
        anchor: 'what-is-mollama',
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
            text: 'Mollama 是适用于 iPhone、iPad 和 Mac 的聊天应用，在设备上运行内置模型，并可连接你自选的模型服务。',
          },
          {
            type: 'plain-terms',
            text: '从 App Store 安装后即可与内置模型聊天，项目、来源链接和模型对比已包含；据开发者介绍，Mac 任务和例行任务需要付费附加项。',
          },
        ],
        items: [
          '维护情况：据 Apple 查询数据，版本 2.0.0 于 2026 年 12 月 16 日更新，首次发布于 2024 年 10 月 16 日；不触发项目停更警告。',
          '费用：下载免费；“私有 Mac”在美国 App Store 中每年 $5.99 或买断 $19.99。',
          '本地使用：据商店页面和隐私政策，使用内置文本模型以及来自 Hugging Face 的开放模型。',
          '可选的联网使用：你自行配置的 Ollama 或兼容服务，以及在你自己网络中配对的 Mac，不经过中继。',
          '依据：2026 年 12 月 26 日读取的 App Store 页面、官网、隐私和支持页面，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Mollama。以下关于速度、质量、离线和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Mollama 之前',
        content: '**Mollama 的 Mac 任务是附带额外要求的付费附加项，连接的模型服务会收到你发送的内容；依赖它之前请先确认这两点。**',
        items: [
          '官网没有突出的信息：[App Store 页面](https://apps.apple.com/us/app/mollama/id6736948278)显示“私有 Mac”每年 $5.99 或买断 $19.99，而[官网](https://mollama.appxyz.com/app/zh-Hans)介绍该附加项时没有给出价格。',
          '已知限制：Mac 任务需要一台在 Mollama 打开期间保持唤醒的 Apple 芯片 Mac，两台设备必须处于同一局域网或你自备的专用网络；据[支持页面](https://mollama.appxyz.com/support/en-US)，不提供中继。',
          '注意：若连接 Ollama 或兼容服务，据[隐私政策](https://mollama.appxyz.com/privacy/zh-Hans)，该服务会按其自身条款和费用接收你授权的请求，检查模型时也可能收到你的连接信息和凭据。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)或[Private LLM](/zh/power-local-llm/private-llm-review)。',
          '本页补充的内容：价格、系统要求和数据流向集中在一处。',
        ],
        note: '2026 年 12 月 26 日读取；PromptQuorum 没有安装或测试 Mollama。',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'Mollama 是什么？',
        content: [
          '**Mollama 是适用于 iPhone、iPad 和 Mac 的聊天应用，据商店页面，它在设备上运行内置文本模型，并让你选择每个请求发往何处。** 页面介绍了把 PDF、笔记和图片归入项目并可打开引用段落核对答案、并排对比两个模型、从较早消息分叉、不留历史的临时聊天，以及导出为 PDF、Markdown 或图片。',
          '产品页位于 [mollama.appxyz.com](https://mollama.appxyz.com/app/zh-Hans)，没有写明公司、地址或国家，App Store 的卖家栏显示的是个人姓名。所读来源未链接源代码仓库，也没有说明与 Ollama 项目的关系，尽管该应用可连接 Ollama。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mollama 通过 App Store 安装，同一页面涵盖 iPhone、iPad 和 Mac。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 Mollama](https://apps.apple.com/us/app/mollama/id6736948278)：iOS 17.0 或更高，iPadOS 17.0 或更高',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面：macOS 14.0 或更高；本地模型和 Mac 任务需要 Apple 芯片的 Mac',
          },
          {
            '选项': '价格',
            '获取方式': '下载免费；美国 App Store 中“私有 Mac”年付 $5.99，“私有 Mac”买断 $19.99',
          },
          {
            '选项': '官网',
            '获取方式': '[mollama.appxyz.com](https://mollama.appxyz.com/app/zh-Hans)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[mollama.appxyz.com/privacy/zh-Hans](https://mollama.appxyz.com/privacy/zh-Hans)',
          },
          {
            '选项': '支持',
            '获取方式': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: '审阅版本：2.0.0，据 Apple 的[查询数据](https://itunes.apple.com/lookup?id=6736948278)于 2026 年 12 月 16 日更新，是核查时上游的最新更新。同一数据显示应用约 331 MB。PromptQuorum 没有安装该应用。年度订阅据页面会自动续订；买断为一次性付款。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源没有公布最低内存，也没有给出内置模型的大小，因此无法得知它在你设备上的速度。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': 'iOS 17.0 或更高，iPadOS 17.0 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 14.0 或更高；本地模型和 Mac 任务需要 Apple 芯片',
          },
          {
            '项目': 'Mac 任务所需网络',
            '来源所述': '同一局域网或你自备的专用网络；无中继',
          },
          {
            '项目': 'Mac 任务',
            '来源所述': 'Mac 保持唤醒且 Mollama 处于打开状态',
          },
          {
            '项目': '模型',
            '来源所述': '内置文本模型；其他模型从 Hugging Face 下载',
          },
        ],
        note: '商店页面和政策没有给出内置模型的名称，也没有给出模型大小。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面、官网或隐私政策，均未经测试。**',
        ],
        items: [
          '**项目。** 按项目归集 PDF、笔记和图片，可打开引用段落来核对答案。',
          '**聊天。** 对比两个模型、保留你更喜欢的回复、从较早消息分叉，并使用不留在历史中的临时聊天。',
          '**导出。** 对话可导出为 PDF、Markdown 或图片。',
          '**请求去向。** 本地工作用设备端模式，或连接你自行配置的 Ollama 或兼容服务。',
          '**私有 Mac。** 在手机或 iPad 上发起任务，由 Mac 执行，稍后取回结果，另有 Mac 上的本地例行任务；配对和测试免费。',
          '**输入。** 据隐私政策，有使用设备端语音识别的听写，以及可扫描文字或 Mac 配对码的相机。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 2026 年 12 月 16 日更新的隐私政策，Mollama 把保存的聊天、附件、项目、索引和设置存放在你的设备上，不含广告或跟踪 SDK，也不出售你的数据。** 临时聊天只留在内存中，服务密钥和配对密钥保存在钥匙串里。',
          '模型目录和下载使用 Hugging Face，购买由 Apple 处理；两者都会收到这些请求所需的网络信息。配对设备通过你的网络直接交换任务和结果。支持邮件经过 Cloudflare 和 Google，网站由 Cloudflare 托管。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结论。PromptQuorum 没有检查网络流量，也没有检查代码（所述来源未链接任何代码仓库）。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**iPhone 和 iPad 用户**，想要一款自带模型、据开发者称可在飞行模式下使用的免费本地 AI 聊天应用。',
          '**Ollama 用户**，希望为已在运行的模型服务配一个手机或 iPad 前端。',
          '**Apple 芯片 Mac 用户**，想把手机上的任务交给自己的 Mac，并能接受附加项价格。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度与质量。** 没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**离线表现。** 离线说法未经测试。',
          '**内置模型。** 来源没有给出模型名称、大小或许可证。',
          '**开发者。** 没有写明公司、地址或国家，因此目录不显示国旗。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格',
          '主要差异',
        ],
        rows: [
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格': '据本站条目免费',
            '主要差异': '通过 MLX 在设备上运行开放模型',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、Android',
            '价格': '免费，MIT 许可证',
            '主要差异': '面向 iPhone 和 Android 的开源本地模型客户端',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone、Mac',
            '价格': '付费',
            '主要差异': '面向 iOS 和 macOS 的精良本地 LLM 应用',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格': '免费下载，可选 Pro 订阅',
            '主要差异': '默认使用设备端模型；Pro 增加云端模型',
          },
        ],
        note: '竞品信息变化频繁，请在各应用自己的页面确认价格和平台。没有任何一款与 Mollama 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Mollama 能离线使用吗？',
            a: '据商店页面，内置文本模型可离线使用，飞行模式下也能继续工作；其他模型需联网下载。PromptQuorum 没有测试这一点。',
          },
          {
            q: 'Mollama 是开源的吗？',
            a: '所读来源未链接源代码仓库，因此 PromptQuorum 将其列为闭源。',
          },
          {
            q: '使用 Mollama 需要 Mac 吗？',
            a: '不需要。iPhone 和 iPad 版自己就能运行内置模型；只有在 Mac 上运行模型或使用“私有 Mac”任务时才需要 Apple 芯片的 Mac。',
          },
          {
            q: 'Mollama 是谁做的？',
            a: '官网和隐私政策没有写明公司、地址或国家，因此目录不显示国旗。',
          },
          {
            q: 'Mollama 的最新版本是什么？',
            a: '据 Apple 查询数据，是 2026 年 12 月 16 日更新的 2.0.0 版，核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Mollama 是一款免费聊天应用，据开发者介绍，它可在 iPhone、iPad 和 Mac 上离线运行内置模型，并能连接 Ollama 或其他模型服务。但 Mac 任务每年 $5.99 或一次性 $19.99，开发者身份不明，内置模型没有名称，其离线和隐私说法在此也未经测试。建议先用不敏感的问题试用免费版，连接模型服务之前先读该服务自己的政策。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Mollama](https://apps.apple.com/us/app/mollama/id6736948278) — 页面、应用内购买价格和系统要求，2026 年 12 月 26 日核查。',
          '[Mollama 官网](https://mollama.appxyz.com/app/zh-Hans) — 产品简介。',
          '[Mollama 隐私政策](https://mollama.appxyz.com/privacy/zh-Hans) — 2026 年 12 月 16 日更新。',
          '[Mollama 支持页面](https://mollama.appxyz.com/support/en-US) — 配对和恢复购买说明。',
          '[Apple 的 Mollama 查询数据](https://itunes.apple.com/lookup?id=6736948278) — 版本 2.0.0 及其发布日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 点评](/zh/power-local-llm/locally-ai-review) — 适用于 iPhone、iPad 和 Mac 的设备端聊天应用。',
          '[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) — 面向 iPhone 和 Android 的开源本地模型客户端。',
          '[Private LLM 点评](/zh/power-local-llm/private-llm-review) — 面向 iOS 和 macOS 的付费本地 LLM 应用。',
          '[Enclave AI 点评](/zh/power-local-llm/enclave-ai-review) — 带可选云端模型的本地助手。',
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
    title: 'Mollama 리뷰: 유료 Mac 연동 옵션의 가격',
    seoTitle: 'Mollama 리뷰: Mac 연동은 유료 옵션',
    intro: 'Mollama는 개발사에 따르면 내장 텍스트 모델을 기기에서 실행하고 Ollama나 호환 서비스에도 연결할 수 있는 iPhone·iPad·Mac용 채팅 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 공식 사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'iPhone·iPad·Mac용 로컬 AI 채팅 앱 Mollama는 무료이지만 Mac 작업 연동은 연 ₩9,900 또는 평생 ₩33,000입니다. 필요 사양과 개인정보를 정리했습니다.',
    twitterDescription: 'iPhone·iPad·Mac용 로컬 AI 채팅 앱 Mollama는 무료이지만 Mac 작업 연동은 연 ₩9,900 또는 평생 ₩33,000입니다. 필요 사양과 개인정보를 정리했습니다.',
    audience: 'Mollama의 가격, 필요한 기기, 기기에 남는 데이터, 출처로 확인되지 않은 주장을 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mollama 리뷰',
    targetKeywords: [
      'mollama 리뷰',
      'mollama 앱',
      'mollama ios',
      'mollama 프라이빗 Mac',
      'mollama ollama',
      'mollama 오프라인',
      'mollama.appxyz.com',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mollama(버전 2.0.0, 2026년 12월 16일 업데이트)는 무료 로컬 AI 채팅 앱이며 Mac 작업 연동은 유료 옵션입니다. 한국 App Store에서는 연 ₩9,900 또는 평생 이용권 ₩33,000입니다.** 개발사에 따르면 내장 모델은 오프라인에서 동작하며, 여기 적은 내용은 모두 개발사 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mollama는 유료인가요?',
        answer: '다운로드는 무료입니다. iPhone이나 iPad에서 Mac으로 작업을 넘기는 “나의 Mac” 옵션은 한국 App Store에서 연 ₩9,900 또는 평생 이용권 ₩33,000이며, 페어링과 연결 테스트는 구매 전에도 무료입니다.',
        bullets: [
          'App Store 정보에 따르면 iPhone, iPad, Mac에서 동작합니다(iOS 17, iPadOS 17, macOS 14 이상).',
          '개발사에 따르면 내장 텍스트 모델은 오프라인에서 동작하고 추가 모델은 Hugging Face에서 받습니다.',
          'Mac에서 모델을 실행하거나 다른 기기의 작업을 받으려면 Apple silicon Mac이 필요합니다.',
          'Ollama나 호환 서비스에 연결할 수 있으며, 원격 서비스일 수도 있습니다.',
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
        label: 'Mollama 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Mollama란?',
        anchor: 'what-is-mollama',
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
            text: 'Mollama는 내장 모델을 기기에서 실행하고 직접 고른 모델 서비스에도 연결할 수 있는 iPhone·iPad·Mac용 채팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치해 내장 모델과 대화할 수 있고 프로젝트, 출처 링크, 모델 비교가 포함되며, 개발사에 따르면 Mac 작업과 루틴은 유료 옵션이 필요합니다.',
          },
        ],
        items: [
          '유지보수: Apple 조회 데이터에 따르면 버전 2.0.0은 2026년 12월 16일에 업데이트되었고 최초 출시는 2024년 10월 16일입니다. 방치 프로젝트 경고는 적용되지 않습니다.',
          '비용: 다운로드는 무료이며 “나의 Mac”은 한국 App Store에서 연 ₩9,900 또는 평생 ₩33,000입니다.',
          '로컬 사용: 스토어 정보와 개인정보 처리방침에 따르면 내장 텍스트 모델과 Hugging Face의 오픈 모델을 씁니다.',
          '선택적 네트워크 사용: 직접 설정하는 Ollama 또는 호환 서비스와, 릴레이 없이 내 네트워크에서 페어링한 Mac입니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 정보, 공식 사이트, 개인정보 및 지원 페이지이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Mollama를 설치, 실행, 측정하지 않았습니다. 속도, 품질, 오프라인 동작, 개인정보에 관한 서술은 개발사의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mollama 설치 전에 확인할 점',
        content: '**Mollama의 Mac 작업은 추가 조건이 붙는 유료 옵션이고, 연결한 모델 서비스는 보낸 내용을 받습니다. 의존하기 전에 두 가지를 확인하세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [App Store 정보](https://apps.apple.com/kr/app/mollama/id6736948278)에는 “나의 Mac”이 연 ₩9,900 또는 평생 ₩33,000으로 표시되지만 [공식 사이트](https://mollama.appxyz.com/app/ko)는 가격 없이 옵션을 설명합니다.',
          '알려진 제한: Mac 작업에는 Mollama를 켜 둔 채 잠자기에 들어가지 않는 Apple silicon Mac이 필요하고, 두 기기가 같은 로컬 네트워크 또는 직접 마련한 사설 네트워크에 있어야 합니다. [지원 페이지](https://mollama.appxyz.com/support/en-US)에 따르면 릴레이는 포함되지 않습니다.',
          '주의: Ollama나 호환 서비스에 연결하면 [개인정보 처리방침](https://mollama.appxyz.com/privacy/ko)에 따라 그 서비스가 승인한 요청을 자체 약관과 요금 아래 받으며, 모델을 확인할 때 연결 정보와 자격 증명도 받을 수 있습니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review).',
          '이 페이지가 더하는 것: 가격, 필요 사양, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Mollama를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mollama',
        title: 'Mollama란?',
        content: [
          '**Mollama는 스토어 정보에 따르면 내장 텍스트 모델을 기기에서 실행하고 요청이 어디로 갈지 고를 수 있는 iPhone·iPad·Mac용 채팅 앱입니다.** 스토어 정보에는 PDF, 메모, 이미지를 프로젝트로 묶어 인용 구절을 열어 확인하는 기능, 두 모델 비교, 이전 메시지에서 분기, 기록에 남지 않는 임시 채팅, PDF·Markdown·이미지 내보내기가 설명되어 있습니다.',
          '제품 페이지는 [mollama.appxyz.com](https://mollama.appxyz.com/app/ko)에 있으며 회사명, 주소, 국가를 밝히지 않고, App Store 판매자 항목에는 개인 이름이 표시됩니다. 확인한 출처에는 소스 코드 저장소 링크가 없으며, 앱이 Ollama에 연결될 수 있지만 Ollama 프로젝트와의 관계는 설명되어 있지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Mollama는 App Store에서 설치하며, 같은 페이지가 iPhone, iPad, Mac을 모두 다룹니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store의 Mollama](https://apps.apple.com/kr/app/mollama/id6736948278): iOS 17.0 이상, iPadOS 17.0 이상',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 페이지: macOS 14.0 이상. 로컬 모델과 Mac 작업에는 Apple silicon Mac 필요',
          },
          {
            '항목': '가격',
            '입수 방법': '다운로드 무료. 한국 App Store에서 “나의 Mac 연간 구독” ₩9,900, “나의 Mac 평생 이용권” ₩33,000',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[mollama.appxyz.com](https://mollama.appxyz.com/app/ko)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[mollama.appxyz.com/privacy/ko](https://mollama.appxyz.com/privacy/ko)',
          },
          {
            '항목': '지원',
            '입수 방법': '[mollama.appxyz.com/support/en-US](https://mollama.appxyz.com/support/en-US)',
          },
        ],
        note: '확인한 버전: 2.0.0. Apple [조회 데이터](https://itunes.apple.com/lookup?id=6736948278)에 따라 2026년 12월 16일에 업데이트되었으며, 확인 시점의 최신 공식 업데이트입니다. 같은 데이터에서 앱 크기는 약 331 MB입니다. PromptQuorum은 앱을 설치하지 않았습니다. 연간 구독은 스토어 정보에 따라 자동 갱신되고, 평생 이용권은 한 번 결제입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 최소 RAM도 내장 모델 크기도 없어, 사용 중인 기기에서의 속도는 알 수 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': 'iOS 17.0 이상, iPadOS 17.0 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상. 로컬 모델과 Mac 작업에는 Apple silicon',
          },
          {
            '항목': 'Mac 작업용 네트워크',
            '출처의 설명': '같은 로컬 네트워크 또는 직접 마련한 사설 네트워크. 릴레이 없음',
          },
          {
            '항목': 'Mac 작업',
            '출처의 설명': 'Mollama를 켠 채 Mac을 깨워 둠',
          },
          {
            '항목': '모델',
            '출처의 설명': '내장 텍스트 모델. 추가 모델은 Hugging Face에서 다운로드',
          },
        ],
        note: '스토어 정보와 방침에는 내장 모델 이름이나 모델 크기가 나와 있지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 정보, 공식 사이트, 개인정보 처리방침에서 나온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**프로젝트.** PDF, 메모, 이미지를 프로젝트별로 묶고 인용 구절을 열어 답을 확인합니다.',
          '**채팅.** 두 모델을 비교해 마음에 드는 답을 남기고, 이전 메시지에서 분기하며, 기록에 남지 않는 임시 채팅을 씁니다.',
          '**내보내기.** 대화를 PDF, Markdown, 이미지로 내보냅니다.',
          '**요청의 목적지.** 로컬 작업용 기기 내 모드 또는 직접 설정하는 Ollama나 호환 서비스 연결입니다.',
          '**나의 Mac.** iPhone이나 iPad에서 작업을 시작하고 Mac이 실행하게 한 뒤 나중에 결과를 받으며, Mac의 로컬 루틴도 설정합니다. 페어링과 테스트는 무료입니다.',
          '**입력.** 개인정보 처리방침에 따르면 기기 내 음성 인식 받아쓰기와, 텍스트나 Mac 페어링 코드를 스캔하는 카메라를 씁니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 12월 16일 업데이트된 개인정보 처리방침에 따르면 Mollama는 저장된 채팅, 첨부 파일, 프로젝트, 색인, 설정을 기기에 저장하고 광고·추적 SDK가 없으며 데이터를 판매하지 않습니다.** 임시 채팅은 메모리에만 남고 서비스 키와 페어링 키는 키체인에 보관됩니다.',
          '모델 카탈로그와 다운로드는 Hugging Face를 쓰고 구매는 Apple이 처리하며, 두 곳 모두 해당 요청에 필요한 네트워크 정보를 받습니다. 페어링한 기기는 네트워크를 통해 작업과 결과를 직접 주고받습니다. 지원 이메일은 Cloudflare와 Google을 거치고 사이트는 Cloudflare가 호스팅합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽도, 코드(참조한 출처에 저장소 링크가 없음)도 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone·iPad 사용자**로, 개발사가 비행기 모드에서도 동작한다고 설명하는 내장 모델이 있는 무료 로컬 AI 채팅 앱을 찾는 분.',
          '**Ollama 사용자**로, 이미 운영 중인 모델 서비스를 위한 휴대폰·iPad용 프런트엔드가 필요한 분.',
          '**Apple silicon Mac 소유자**로, 휴대폰의 작업을 자기 Mac에 넘기고 싶고 옵션 가격을 받아들일 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 품질.** 공개된 벤치마크가 없고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**오프라인 동작.** 오프라인 주장은 테스트하지 않았습니다.',
          '**내장 모델.** 출처에는 모델 이름, 크기, 라이선스가 없습니다.',
          '**개발사.** 회사명, 주소, 국가가 밝혀져 있지 않아 디렉터리에 국기를 표시하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격': '당사 항목 기준 무료',
            '핵심 차이': 'MLX로 오픈 모델을 기기에서 실행',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, Android',
            '가격': '무료, MIT 라이선스',
            '핵심 차이': 'iPhone과 Android용 오픈소스 로컬 모델 클라이언트',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone, Mac',
            '가격': '유료',
            '핵심 차이': 'iOS와 macOS용 완성도 높은 로컬 LLM 앱',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격': '다운로드 무료, 선택형 Pro 구독',
            '핵심 차이': '기본은 기기 내 모델이며 Pro는 클라우드 모델 추가',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격과 플랫폼은 각 앱의 스토어 페이지에서 확인하세요. 어느 것도 Mollama와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mollama는 오프라인에서 되나요?',
            a: '스토어 정보에 따르면 내장 텍스트 모델은 오프라인에서 동작하며 비행기 모드에서도 작업을 이어갈 수 있습니다. 추가 모델은 온라인에서 다운로드해야 합니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Mollama는 오픈소스인가요?',
            a: '확인한 출처에 소스 코드 저장소 링크가 없어 PromptQuorum은 비공개 소스로 분류합니다.',
          },
          {
            q: 'Mollama를 쓰려면 Mac이 필요한가요?',
            a: '아니요. iPhone·iPad 앱은 내장 모델을 단독으로 실행합니다. Apple silicon Mac은 Mac에서 모델을 실행하거나 “나의 Mac” 작업을 쓸 때만 필요합니다.',
          },
          {
            q: 'Mollama는 누가 만드나요?',
            a: '공식 사이트와 개인정보 처리방침에 회사명, 주소, 국가가 없어 디렉터리에 국기를 표시하지 않았습니다.',
          },
          {
            q: 'Mollama의 최신 버전은?',
            a: 'Apple 조회 데이터 기준 2026년 12월 16일에 업데이트된 버전 2.0.0이며, 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mollama는 개발사에 따르면 내장 모델을 iPhone, iPad, Mac에서 오프라인으로 실행하고 Ollama 등 다른 모델 서비스에도 연결할 수 있는 무료 채팅 앱입니다. 반면 Mac 작업은 연 ₩9,900 또는 평생 ₩33,000이 들고, 개발사는 확인되지 않으며, 내장 모델에는 이름이 없고, 오프라인과 개인정보 주장은 여기서 테스트하지 않았습니다. 먼저 민감하지 않은 질문으로 무료 앱을 써 보고, 모델 서비스를 연결하기 전에 그 서비스의 방침을 읽으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Mollama](https://apps.apple.com/kr/app/mollama/id6736948278) — 스토어 정보, 인앱 구입 가격, 필요 사양(2026년 12월 26일 확인).',
          '[Mollama 공식 사이트](https://mollama.appxyz.com/app/ko) — 제품 개요.',
          '[Mollama 개인정보 처리방침](https://mollama.appxyz.com/privacy/ko) — 2026년 12월 16일 업데이트.',
          '[Mollama 지원 페이지](https://mollama.appxyz.com/support/en-US) — 페어링과 구매 복원 안내.',
          '[Mollama의 Apple 조회 데이터](https://itunes.apple.com/lookup?id=6736948278) — 버전 2.0.0과 출시일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 기기 내 채팅 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 오픈소스 로컬 모델 클라이언트.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iOS와 macOS용 유료 로컬 LLM 앱.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 선택형 클라우드 모델이 있는 로컬 어시스턴트.',
        ],
      },
    },
  },
}
