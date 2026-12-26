// Mortise Review: iOS 26 requirement, one-time price and data flow (FeatureAppPost)
// Slug: mortise-review
// Companion to: locally-ai-review, pocketpal-ai-review, private-llm-review, enclave-ai-review
// Sources (all read 2026-12-26, no hands-on testing): mortiseapp.com (home, models, terms updated 2026-07-22, privacy updated 2026-11-02, support;
// robots.txt read first: only /admin/ disallowed), the App Store listing id6802067148 (US $4.99; iOS/iPadOS 26.0, macOS 14.0 + M1) and Apple's lookup API
// (version 1.32.1, currentVersionReleaseDate 2026-12-14, first release 2026-09-10, about 1.07 GB). Storefront prices read 2026-12-26: DE/FR/ES 5,99 EUR,
// JP 800 yen, BR R$ 29,90, KR 7,700 won. zh and ar keep USD. HQ US: privacy policy places the publisher in Seattle, Washington; terms: laws of the State of Washington, United States.
// geo-translation: APPLIED (8 locales). ja/ko local example: storefront price from the Japanese/Korean App Store.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.mortiseapp.com/',
    nugget: {
      angle: 'iOS 26 requirement',
      fact: 'The App Store listing requires iOS 26.0 or iPadOS 26.0 on iPhone and iPad (macOS 14.0 and an M1 chip on Mac); the home page leads with pay-once pricing and states the iOS 26 requirement only in its FAQ.',
      sourceUrl: 'https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Mortise Review: Needs iOS 26 on iPhone and iPad',
    seoTitle: 'Mortise Review: iOS 26 Needed on iPhone and iPad',
    intro: 'Mortise is an iPhone, iPad and Mac app that, per its maker, runs open language models on the device with no account and no server of its own. This review reflects its App Store listing, website, models page, terms and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Mortise, a local AI app for documents on iPhone, iPad and Mac, costs $4.99 once but needs iOS 26 on iPhone and iPad. Requirements, models, data flow.',
    twitterDescription: 'Mortise, a local AI app for documents on iPhone, iPad and Mac, costs $4.99 once but needs iOS 26 on iPhone and iPad. Requirements, models, data flow.',
    audience: 'People who want to know whether Mortise runs on their device, what the one-time price covers, what can leave the device, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mortise review',
    targetKeywords: [
      'mortise review',
      'mortise app',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone local ai',
      'mortiseapp.com',
      'mortise document chat',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise (version 1.32.1, updated 14 December 2026) is a $4.99 one-time local AI app for iPhone, iPad and Mac that needs iOS or iPadOS 26 on iPhone and iPad.** Per its maker a small model is built in and nothing is sent to a server of its own, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Will Mortise run on my iPhone?',
        answer: 'Only if it runs iOS 26 or later, or your iPad runs iPadOS 26 or later; the App Store listing requires it. Macs need macOS 14 or later and an Apple M1 chip or newer, and the maker also states that Apple silicon is required.',
        bullets: [
          'Price: $4.99 once in the US App Store, with Family Sharing for up to six people per the website.',
          'Per the maker, the built-in LFM3 1.7B model works offline on devices it fits; other models are downloaded.',
          'Documents (PDF, Word, PowerPoint, Excel, CSV) are indexed on the device, per the maker.',
          'Six optional or user-triggered cases can send data off the device, listed in the privacy policy.',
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
        label: 'Before You Install Mortise',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mortise?',
        anchor: 'what-is-mortise',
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
            text: 'Mortise is a one-time-purchase app that runs open language models and document chat on an iPhone, iPad or Mac with no account.',
          },
          {
            type: 'plain-terms',
            text: 'You buy it once on the App Store, chat with the built-in model or download others, and attach files to ask about them, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.32.1 was updated on 14 December 2026 per Apple’s lookup data and the app was first released on 10 September 2026; no stale-project warning applies.',
          'Requirements: iOS 26.0 or iPadOS 26.0 on iPhone and iPad; macOS 14.0 and an M1 chip or newer on Mac.',
          'Models: 13 curated open models, with LFM3 1.7B built in, per the maker’s models page.',
          'Maker: Exception To Policy in Seattle, Washington, with terms governed by Washington State law, United States.',
          'Basis: App Store listing, website, models, terms and privacy pages read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Mortise. Speed, quality, privacy and the model ratings below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mortise',
        content: '**Mortise needs iOS or iPadOS 26 on iPhone and iPad, and its models are small, so check your device and your expectations before buying.**',
        items: [
          'What the website does not lead with: the [App Store listing](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148) requires iOS 26.0 or iPadOS 26.0 on iPhone and iPad, and the [home page](https://www.mortiseapp.com/) leads with the pay-once deal and states the iOS 26 requirement only in its FAQ.',
          'Known limits: per the maker, the models are smaller than the largest cloud models, can be confidently wrong, and are not filtered; the [terms](https://www.mortiseapp.com/terms/) say the output is not professional advice.',
          'Be careful: the [privacy policy](https://www.mortiseapp.com/privacy/) lists six cases where data can leave the device, among them model downloads from Hugging Face, Wikipedia and Wikidata lookups, opened web pages and emailed reports; the lookups and page opening are off by default.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private LLM](/power-local-llm/private-llm-review).',
          'What this page adds: requirements, price and data-flow facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Mortise.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'What Is Mortise?',
        content: [
          '**Mortise is a local AI app for iPhone, iPad and Mac that, per its maker, runs open language models on the device and answers questions about your own files with cited sources.** The maker describes a built-in model, a catalog of 13 downloadable models, a searchable library of documents, optional photo and recording input, read-aloud replies and optional syncing between your own devices.',
          'The app is published by Exception To Policy, which the [privacy policy](https://www.mortiseapp.com/privacy/) places in Seattle, Washington; the [terms](https://www.mortiseapp.com/terms/) name the laws of the State of Washington, United States. The sources link no source repository. The maker’s [models page](https://www.mortiseapp.com/models/) rates each model on a 72-task test it ran itself.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Mortise is installed from the App Store, and one purchase covers iPhone, iPad and Mac.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Mortise on the App Store](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 or later, iPadOS 26.0 or later',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing: macOS 14.0 or later with an Apple M1 chip or newer',
          },
          {
            Option: 'Price',
            'How to get it': '$4.99 once in the US App Store; Family Sharing per the website',
          },
          {
            Option: 'Website',
            'How to get it': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            Option: 'Model catalog',
            'How to get it': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            Option: 'Support',
            'How to get it': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'Version reviewed: 1.32.1, updated on 14 December 2026 per Apple’s [lookup data](https://itunes.apple.com/lookup?id=6802067148), which is the latest upstream update at the time of checking. The app is about 1.07 GB per the same data. PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The App Store listing sets the operating system floor; model memory needs are listed per model on the maker’s models page.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 26.0 or later',
          },
          {
            Item: 'iPad',
            'What the sources say': 'iPadOS 26.0 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later, Apple M1 chip or newer',
          },
          {
            Item: 'Built-in model',
            'What the sources say': 'LFM3 1.7B; the maker says it fits most iPhones',
          },
          {
            Item: 'Other models',
            'What the sources say': 'Download from Hugging Face; size and memory per model on the models page',
          },
          {
            Item: 'iPhone and iPad memory',
            'What the sources say': 'The models page cites a budget of about 5 GB per app',
          },
        ],
        note: 'Large model downloads wait for Wi-Fi on iPhone and iPad unless you allow cellular, per the store text.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the store listing, website, models page or privacy policy; none has been tested.**',
        ],
        items: [
          '**Documents.** PDF, Word, PowerPoint, Excel, CSV and TSV files are indexed on the device, with answers that cite the page or slide, and scanned pages are read with Apple’s Vision framework.',
          '**Knowledge bases.** Group files into a library, ask across all of them and use Find in files to list every file that mentions a phrase.',
          '**Spreadsheets.** Figures are read from the table itself, not estimated by the model, per the maker.',
          '**Models.** 13 curated open models from Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI and Microsoft, most under Apache 2.0 or MIT, with switching mid-conversation.',
          '**Photos and recordings.** An optional on-device model, LFM3 Omni, reads a photo or recording you add.',
          '**Device Sync.** Off by default; pairs your own devices over the local network with no server in between.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, updated 2 November 2026, Mortise collects nothing, has no account, analytics or advertising, and keeps conversations and documents in a database encrypted on the device.** The policy lists exactly six cases where data can leave the device: model downloads from Hugging Face, Wikipedia and Wikidata lookups, opening a link you send, letting the model open pages, reports you send by email, and Device Sync over your local network.',
          'The lookup, link and page-opening switches are off by default, and the site you reach sees your IP address. The policy says the app has no server of its own in those paths. The maker also states that Mortise does not filter model output.',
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
          '**Owners of recent iPhones, iPads and Macs** who want a paid-once local AI app for questions about their own documents.',
          '**People who dislike subscriptions and accounts** and accept compact models.',
          '**Families** who can use one purchase through Family Sharing, per the website.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and quality.** PromptQuorum ran no tasks; the model ratings come from the maker’s own 72-task test.',
          '**Privacy claims.** The no-server and encryption statements were not checked against traffic or code.',
          '**Older devices.** iPhone and iPad models below iOS 26 or iPadOS 26 cannot install it per the listing.',
          '**Source code.** No source repository is linked.',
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
        note: 'Competitor details change often; confirm each app’s current price and platforms on its own listing. None was tested against Mortise.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a subscription for Mortise?',
            a: 'The maker says no: one purchase covers iPhone, iPad and Mac, updates are included and there are no per-message fees. The US price is $4.99.',
          },
          {
            q: 'Does Mortise work offline?',
            a: 'Per the maker, the built-in LFM3 1.7B model works offline on devices it fits; other models must be downloaded first. PromptQuorum has not tested this.',
          },
          {
            q: 'Can I use Mortise on an older iPhone?',
            a: 'Only if it can run iOS 26 or later, because the App Store listing requires iOS 26.0 for iPhone.',
          },
          {
            q: 'Who makes Mortise?',
            a: 'Exception To Policy, which the privacy policy places in Seattle, Washington; the terms are governed by Washington State law, United States.',
          },
          {
            q: 'What is the latest version of Mortise?',
            a: 'Version 1.32.1, updated on 14 December 2026 per Apple’s lookup data, checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mortise is a one-time-purchase app that, per its maker, runs 13 curated open models and answers questions about your documents on iPhone, iPad and Mac with no account. Against that, iPhone and iPad need iOS or iPadOS 26, the models are compact, the model ratings come from the maker’s own test, and its privacy and offline statements were not tested here. Check your operating system version first, then try it on non-sensitive files.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mortise on the App Store](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148) — listing, price and requirements, checked 26 December 2026.',
          '[Mortise website](https://www.mortiseapp.com/) — product summary and FAQ.',
          '[Mortise privacy policy](https://www.mortiseapp.com/privacy/) — updated 2 November 2026.',
          '[Mortise terms of use](https://www.mortiseapp.com/terms/) — updated 22 July 2026.',
          '[Mortise model catalog](https://www.mortiseapp.com/models/) — the maker’s model list and its own ratings.',
          '[Apple lookup data for Mortise](https://itunes.apple.com/lookup?id=6802067148) — version 1.32.1 and its release date.',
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
      headline: 'Mortise Review: Needs iOS 26 on iPhone and iPad',
      description: 'Mortise review: local AI app for documents on iPhone, iPad and Mac. iOS 26 requirement, one-time price, models, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/mortise-review',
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
        audienceType: 'People evaluating a local AI app for documents on iPhone, iPad and Mac',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Mortise',
          url: 'https://www.mortiseapp.com/',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS 26, iPadOS 26, macOS 14',
          softwareVersion: '1.32.1',
          offers: {
            '@type': 'Offer',
            price: 4.99,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mortise-review',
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
          name: 'Mortise Review',
          item: 'https://www.promptquorum.com/power-local-llm/mortise-review',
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
    title: 'Mortise-Rezension: Braucht iOS 26 auf iPhone und iPad',
    seoTitle: 'Mortise-Rezension: iOS 26 auf iPhone und iPad nötig',
    intro: 'Mortise ist eine App für iPhone, iPad und Mac, die laut Hersteller offene Sprachmodelle auf dem Gerät ausführt, ohne Konto und ohne eigenen Server. Diese Rezension stützt sich auf App-Store-Eintrag, Website, Modellseite, Nutzungsbedingungen und Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Mortise, eine lokale KI-App für Dokumente auf iPhone, iPad und Mac, kostet 5,99 € einmalig, braucht aber iOS 26 auf iPhone und iPad. Modelle, Datenfluss.',
    twitterDescription: 'Mortise, eine lokale KI-App für Dokumente auf iPhone, iPad und Mac, kostet 5,99 € einmalig, braucht aber iOS 26 auf iPhone und iPad. Modelle, Datenfluss.',
    audience: 'Menschen, die wissen möchten, ob Mortise auf ihrem Gerät läuft, was der Einmalpreis abdeckt, was das Gerät verlassen kann und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mortise Rezension',
    targetKeywords: [
      'mortise rezension',
      'mortise app',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone lokale ki',
      'mortiseapp.com',
      'mortise dokumenten-chat',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise (Version 1.32.1, aktualisiert am 14. Dezember 2026) ist eine lokale KI-App für iPhone, iPad und Mac mit Einmalpreis von 5,99 € im deutschen App Store, die auf iPhone und iPad iOS oder iPadOS 26 voraussetzt.** Laut Hersteller steckt ein kleines Modell in der App und nichts geht an einen eigenen Server; alle hier beschriebenen Eigenschaften sind Aussagen des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Läuft Mortise auf meinem iPhone?',
        answer: 'Nur mit iOS 26 oder neuer, beim iPad mit iPadOS 26 oder neuer; so verlangt es der App-Store-Eintrag. Macs brauchen macOS 14 oder neuer und mindestens einen Apple-M1-Chip, und der Hersteller nennt Apple Silicon als Voraussetzung.',
        bullets: [
          'Preis: 5,99 € einmalig im deutschen App Store, laut Website mit Familienfreigabe für bis zu sechs Personen.',
          'Laut Hersteller läuft das eingebaute Modell LFM3 1.7B offline auf Geräten, für die es passt; andere Modelle werden geladen.',
          'Dokumente (PDF, Word, PowerPoint, Excel, CSV) werden laut Hersteller auf dem Gerät indiziert.',
          'Sechs optionale oder von Ihnen ausgelöste Fälle können Daten vom Gerät senden; die Datenschutzerklärung listet sie auf.',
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
        label: 'Vor der Installation von Mortise',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mortise?',
        anchor: 'what-is-mortise',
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
            text: 'Mortise ist eine App mit Einmalkauf, die offene Sprachmodelle und Dokumenten-Chat ohne Konto auf iPhone, iPad oder Mac ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie kaufen sie einmal im App Store, chatten mit dem eingebauten Modell oder laden weitere und hängen Dateien an, um Fragen dazu zu stellen, laut Hersteller.',
          },
        ],
        items: [
          'Pflege: Version 1.32.1 wurde laut Apples Abfragedaten am 14. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 10. September 2026; es gilt keine Warnung vor einem veralteten Projekt.',
          'Voraussetzungen: iOS 26.0 oder iPadOS 26.0 auf iPhone und iPad; macOS 14.0 und ein M1-Chip oder neuer auf dem Mac.',
          'Modelle: 13 ausgewählte offene Modelle, LFM3 1.7B eingebaut, laut Modellseite des Herstellers.',
          'Hersteller: Exception To Policy in Seattle, Washington; die Bedingungen unterliegen dem Recht des Bundesstaats Washington, USA.',
          'Grundlage: App-Store-Eintrag, Website, Modell-, Bedingungs- und Datenschutzseite, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Mortise weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität, Datenschutz und die Modellbewertungen unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Mortise',
        content: '**Mortise braucht auf iPhone und iPad iOS oder iPadOS 26, und seine Modelle sind klein; prüfen Sie Gerät und Erwartungen, bevor Sie kaufen.**',
        items: [
          'Was die Website nicht vorn nennt: Der [App-Store-Eintrag](https://apps.apple.com/de/app/mortise-private-on-device-ai/id6802067148) verlangt auf iPhone und iPad iOS 26.0 bzw. iPadOS 26.0, während die [Startseite](https://www.mortiseapp.com/) mit dem Einmalkauf wirbt und die iOS-26-Voraussetzung nur in den FAQ nennt.',
          'Bekannte Grenzen: Laut Hersteller sind die Modelle kleiner als die größten Cloud-Modelle, können selbstsicher falsch liegen und werden nicht gefiltert; die [Bedingungen](https://www.mortiseapp.com/terms/) sagen, die Ausgabe sei keine professionelle Beratung.',
          'Vorsicht: Die [Datenschutzerklärung](https://www.mortiseapp.com/privacy/) nennt sechs Fälle, in denen Daten das Gerät verlassen können, darunter Modell-Downloads von Hugging Face, Abfragen bei Wikipedia und Wikidata, geöffnete Webseiten und per E-Mail gesendete Berichte; Abfragen und das Öffnen von Seiten sind standardmäßig aus.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private LLM](/de/power-local-llm/private-llm-review).',
          'Was diese Seite ergänzt: Voraussetzungen, Preis und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Mortise weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'Was ist Mortise?',
        content: [
          '**Mortise ist eine lokale KI-App für iPhone, iPad und Mac, die laut Hersteller offene Sprachmodelle auf dem Gerät ausführt und Fragen zu Ihren eigenen Dateien mit Quellenangaben beantwortet.** Der Hersteller beschreibt ein eingebautes Modell, einen Katalog mit 13 ladbaren Modellen, eine durchsuchbare Dokumentenbibliothek, optionale Foto- und Aufnahmeeingabe, vorgelesene Antworten und optionalen Abgleich zwischen Ihren eigenen Geräten.',
          'Herausgeber ist Exception To Policy, das die [Datenschutzerklärung](https://www.mortiseapp.com/privacy/) in Seattle, Washington verortet; die [Bedingungen](https://www.mortiseapp.com/terms/) nennen das Recht des Bundesstaats Washington, USA. Die Quellen verlinken kein Quellcode-Repository. Die [Modellseite](https://www.mortiseapp.com/models/) bewertet jedes Modell mit einem Test aus 72 Aufgaben, den der Hersteller selbst durchgeführt hat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mortise wird aus dem App Store installiert, und ein Kauf gilt für iPhone, iPad und Mac.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[Mortise im App Store](https://apps.apple.com/de/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 oder neuer, iPadOS 26.0 oder neuer',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe Eintrag: macOS 14.0 oder neuer mit Apple-M1-Chip oder neuer',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': '5,99 € einmalig im deutschen App Store; Familienfreigabe laut Website',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            Option: 'Modellkatalog',
            'So erhalten Sie es': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'Geprüfte Version: 1.32.1, laut Apples [Abfragedaten](https://itunes.apple.com/lookup?id=6802067148) am 14. Dezember 2026 aktualisiert; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Die App ist laut denselben Daten etwa 1,07 GB groß. PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der App-Store-Eintrag legt die Untergrenze des Betriebssystems fest; der Speicherbedarf steht pro Modell auf der Modellseite des Herstellers.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            'Das sagen die Quellen': 'iOS 26.0 oder neuer',
          },
          {
            Punkt: 'iPad',
            'Das sagen die Quellen': 'iPadOS 26.0 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 14.0 oder neuer, Apple-M1-Chip oder neuer',
          },
          {
            Punkt: 'Eingebautes Modell',
            'Das sagen die Quellen': 'LFM3 1.7B; laut Hersteller passt es auf die meisten iPhones',
          },
          {
            Punkt: 'Weitere Modelle',
            'Das sagen die Quellen': 'Download von Hugging Face; Größe und Speicher pro Modell auf der Modellseite',
          },
          {
            Punkt: 'Speicher auf iPhone und iPad',
            'Das sagen die Quellen': 'Die Modellseite nennt ein Budget von etwa 5 GB pro App',
          },
        ],
        note: 'Große Modell-Downloads warten auf iPhone und iPad auf WLAN, sofern Sie Mobilfunk nicht erlauben, laut Store-Text.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus Store-Eintrag, Website, Modellseite oder Datenschutzerklärung; nichts davon wurde getestet.**',
        ],
        items: [
          '**Dokumente.** PDF-, Word-, PowerPoint-, Excel-, CSV- und TSV-Dateien werden auf dem Gerät indiziert, Antworten nennen Seite oder Folie, gescannte Seiten liest Apples Vision-Framework.',
          '**Wissensdatenbanken.** Dateien zu einer Bibliothek bündeln, über alle fragen und mit „Find in files“ jede Datei auflisten, die eine Wendung enthält.',
          '**Tabellen.** Zahlen werden laut Hersteller aus der Tabelle selbst gelesen, nicht vom Modell geschätzt.',
          '**Modelle.** 13 ausgewählte offene Modelle von Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI und Microsoft, die meisten unter Apache 2.0 oder MIT, mit Modellwechsel mitten im Gespräch.',
          '**Fotos und Aufnahmen.** Ein optionales Modell auf dem Gerät, LFM3 Omni, liest ein Foto oder eine Aufnahme, die Sie hinzufügen.',
          '**Geräteabgleich.** Standardmäßig aus; koppelt Ihre eigenen Geräte über das lokale Netz ohne Server dazwischen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (Stand 2. November 2026) erhebt Mortise nichts, hat kein Konto, keine Analyse und keine Werbung und hält Unterhaltungen und Dokumente in einer auf dem Gerät verschlüsselten Datenbank.** Die Erklärung nennt genau sechs Fälle, in denen Daten das Gerät verlassen können: Modell-Downloads von Hugging Face, Abfragen bei Wikipedia und Wikidata, das Öffnen eines von Ihnen gesendeten Links, das Öffnen von Seiten durch das Modell, per E-Mail gesendete Berichte und der Geräteabgleich im lokalen Netz.',
          'Die Schalter für Abfragen, Links und Seitenöffnung sind standardmäßig aus, und die erreichte Seite sieht Ihre IP-Adresse. Laut Erklärung hat die App auf diesen Wegen keinen eigenen Server. Der Hersteller gibt außerdem an, dass Mortise die Modellausgabe nicht filtert.',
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
          '**Besitzer aktueller iPhones, iPads und Macs**, die eine einmal bezahlte lokale KI-App für Fragen zu eigenen Dokumenten suchen.',
          '**Menschen, die Abos und Konten meiden** und kompakte Modelle akzeptieren.',
          '**Familien**, die laut Website einen Kauf per Familienfreigabe gemeinsam nutzen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo und Qualität.** PromptQuorum hat keine Aufgaben ausgeführt; die Modellbewertungen stammen aus dem eigenen 72-Aufgaben-Test des Herstellers.',
          '**Datenschutzangaben.** Die Aussagen zu fehlendem Server und Verschlüsselung wurden nicht anhand von Verkehr oder Code geprüft.',
          '**Ältere Geräte.** iPhones und iPads unterhalb von iOS 26 bzw. iPadOS 26 können die App laut Eintrag nicht installieren.',
          '**Quellcode.** Es ist kein Quellcode-Repository verlinkt.',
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
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis und Plattformen im jeweiligen Eintrag. Keine dieser Apps wurde mit Mortise verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es bei Mortise ein Abo?',
            a: 'Laut Hersteller nein: Ein Kauf gilt für iPhone, iPad und Mac, Updates sind inbegriffen, und es gibt keine Gebühren pro Nachricht. Der Preis im deutschen App Store beträgt 5,99 €.',
          },
          {
            q: 'Funktioniert Mortise offline?',
            a: 'Laut Hersteller läuft das eingebaute Modell LFM3 1.7B auf passenden Geräten offline; andere Modelle müssen zuerst geladen werden. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Kann ich Mortise auf einem älteren iPhone nutzen?',
            a: 'Nur wenn es iOS 26 oder neuer ausführen kann, denn der App-Store-Eintrag verlangt für das iPhone iOS 26.0.',
          },
          {
            q: 'Wer steckt hinter Mortise?',
            a: 'Exception To Policy, das die Datenschutzerklärung in Seattle, Washington verortet; die Bedingungen unterliegen dem Recht des Bundesstaats Washington, USA.',
          },
          {
            q: 'Welche Version von Mortise ist aktuell?',
            a: 'Version 1.32.1, laut Apples Abfragedaten am 14. Dezember 2026 aktualisiert, geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mortise ist eine App mit Einmalkauf, die laut Hersteller 13 ausgewählte offene Modelle ausführt und Fragen zu Ihren Dokumenten auf iPhone, iPad und Mac ohne Konto beantwortet. Dagegen brauchen iPhone und iPad iOS bzw. iPadOS 26, die Modelle sind kompakt, die Modellbewertungen stammen aus dem eigenen Test des Herstellers, und Datenschutz- und Offline-Angaben wurden hier nicht getestet. Prüfen Sie zuerst Ihre Betriebssystemversion und probieren Sie die App dann mit unkritischen Dateien.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mortise im App Store](https://apps.apple.com/de/app/mortise-private-on-device-ai/id6802067148) — Eintrag, Preis und Voraussetzungen, geprüft am 26. Dezember 2026.',
          '[Mortise-Website](https://www.mortiseapp.com/) — Produktbeschreibung und FAQ.',
          '[Datenschutzerklärung von Mortise](https://www.mortiseapp.com/privacy/) — Stand 2. November 2026.',
          '[Nutzungsbedingungen von Mortise](https://www.mortiseapp.com/terms/) — Stand 22. Juli 2026.',
          '[Modellkatalog von Mortise](https://www.mortiseapp.com/models/) — Modellliste und eigene Bewertungen des Herstellers.',
          '[Apple-Abfragedaten zu Mortise](https://itunes.apple.com/lookup?id=6802067148) — Version 1.32.1 und ihr Veröffentlichungsdatum.',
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
    title: 'Reseña de Mortise: exige iOS 26 en iPhone y iPad',
    seoTitle: 'Reseña de Mortise: exige iOS 26 en iPhone y iPad',
    intro: 'Mortise es una app para iPhone, iPad y Mac que, según su desarrollador, ejecuta modelos de lenguaje abiertos en el dispositivo, sin cuenta y sin servidor propio. Esta reseña se basa en la ficha de la App Store, el sitio web, la página de modelos, los términos y la política de privacidad, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Mortise, app de IA local para documentos en iPhone, iPad y Mac, cuesta 5,99 € una vez, pero exige iOS 26 en iPhone y iPad. Modelos y flujo de datos.',
    twitterDescription: 'Mortise, app de IA local para documentos en iPhone, iPad y Mac, cuesta 5,99 € una vez, pero exige iOS 26 en iPhone y iPad. Modelos y flujo de datos.',
    audience: 'Personas que quieren saber si Mortise funciona en su dispositivo, qué cubre el pago único, qué puede salir del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Mortise',
    targetKeywords: [
      'reseña mortise',
      'app mortise',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone ia local',
      'mortiseapp.com',
      'mortise chat con documentos',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise (versión 1.32.1, actualizada el 14 de diciembre de 2026) es una app de IA local para iPhone, iPad y Mac con pago único de 5,99 € en la App Store de España, que exige iOS o iPadOS 26 en iPhone y iPad.** Según su desarrollador, incluye un modelo pequeño y no envía nada a un servidor propio; todo lo descrito aquí son afirmaciones del desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Funcionará Mortise en mi iPhone?',
        answer: 'Solo con iOS 26 o posterior, o iPadOS 26 o posterior en el iPad; la ficha de la App Store lo exige. Los Mac necesitan macOS 14 o posterior y un chip Apple M1 o más reciente, y el desarrollador indica además que se requiere Apple silicon.',
        bullets: [
          'Precio: 5,99 € una vez en la App Store de España, con Compartir en familia para hasta seis personas según el sitio web.',
          'Según el desarrollador, el modelo integrado LFM3 1.7B funciona sin conexión en los dispositivos a los que se adapta; los demás modelos se descargan.',
          'Los documentos (PDF, Word, PowerPoint, Excel, CSV) se indexan en el dispositivo, según el desarrollador.',
          'Seis casos opcionales o iniciados por ti pueden enviar datos fuera del dispositivo; la política de privacidad los enumera.',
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
        label: 'Antes de instalar Mortise',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mortise?',
        anchor: 'what-is-mortise',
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
            text: 'Mortise es una app de pago único que ejecuta modelos de lenguaje abiertos y chat con documentos, sin cuenta, en iPhone, iPad o Mac.',
          },
          {
            type: 'plain-terms',
            text: 'La compras una vez en la App Store, chateas con el modelo integrado o descargas otros, y adjuntas archivos para preguntar sobre ellos, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.32.1 se actualizó el 14 de diciembre de 2026 según los datos de consulta de Apple y la app salió el 10 de septiembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Requisitos: iOS 26.0 o iPadOS 26.0 en iPhone y iPad; macOS 14.0 y un chip M1 o más reciente en Mac.',
          'Modelos: 13 modelos abiertos seleccionados, con LFM3 1.7B integrado, según la página de modelos del desarrollador.',
          'Desarrollador: Exception To Policy en Seattle, Washington, con términos regidos por la ley del estado de Washington, Estados Unidos.',
          'Base: ficha de la App Store, sitio web, páginas de modelos, términos y privacidad leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Mortise. Las afirmaciones sobre velocidad, calidad, privacidad y las valoraciones de modelos de abajo son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mortise',
        content: '**Mortise exige iOS o iPadOS 26 en iPhone y iPad, y sus modelos son pequeños; revisa tu dispositivo y tus expectativas antes de comprar.**',
        items: [
          'Lo que el sitio no destaca: la [ficha de la App Store](https://apps.apple.com/es/app/mortise-private-on-device-ai/id6802067148) exige iOS 26.0 o iPadOS 26.0 en iPhone y iPad, mientras que la [página de inicio](https://www.mortiseapp.com/) destaca el pago único y solo menciona el requisito de iOS 26 en sus preguntas frecuentes.',
          'Límites conocidos: según el desarrollador, los modelos son más pequeños que los mayores modelos en la nube, pueden equivocarse con seguridad y no se filtran; los [términos](https://www.mortiseapp.com/terms/) indican que la salida no es asesoramiento profesional.',
          'Precaución: la [política de privacidad](https://www.mortiseapp.com/privacy/) enumera seis casos en los que los datos pueden salir del dispositivo, entre ellos descargas de modelos desde Hugging Face, consultas a Wikipedia y Wikidata, páginas web abiertas e informes enviados por correo; las consultas y la apertura de páginas están desactivadas por defecto.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private LLM](/es/power-local-llm/private-llm-review).',
          'Lo que añade esta página: requisitos, precio y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mortise.',
      },
      overview: {
        id: 'what-is-mortise',
        title: '¿Qué es Mortise?',
        content: [
          '**Mortise es una app de IA local para iPhone, iPad y Mac que, según su desarrollador, ejecuta modelos de lenguaje abiertos en el dispositivo y responde preguntas sobre tus propios archivos citando las fuentes.** El desarrollador describe un modelo integrado, un catálogo de 13 modelos descargables, una biblioteca de documentos con búsqueda, entrada opcional de fotos y grabaciones, respuestas leídas en voz alta y sincronización opcional entre tus propios dispositivos.',
          'La app la publica Exception To Policy, a la que la [política de privacidad](https://www.mortiseapp.com/privacy/) sitúa en Seattle, Washington; los [términos](https://www.mortiseapp.com/terms/) citan las leyes del estado de Washington, Estados Unidos. Las fuentes no enlazan ningún repositorio de código. La [página de modelos](https://www.mortiseapp.com/models/) valora cada modelo con una prueba de 72 tareas que el propio desarrollador realizó.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Mortise se instala desde la App Store, y una sola compra cubre iPhone, iPad y Mac.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Mortise en la App Store](https://apps.apple.com/es/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 o posterior, iPadOS 26.0 o posterior',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha: macOS 14.0 o posterior con chip Apple M1 o más reciente',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirla': '5,99 € una vez en la App Store de España; Compartir en familia según el sitio web',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            'Opción': 'Catálogo de modelos',
            'Cómo conseguirla': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'Versión revisada: 1.32.1, actualizada el 14 de diciembre de 2026 según los [datos de consulta](https://itunes.apple.com/lookup?id=6802067148) de Apple, que es la última actualización original en el momento de la comprobación. La app ocupa unos 1,07 GB según los mismos datos. PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La ficha de la App Store fija el mínimo del sistema operativo; la memoria necesaria figura modelo por modelo en la página de modelos del desarrollador.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone',
            'Lo que dicen las fuentes': 'iOS 26.0 o posterior',
          },
          {
            Elemento: 'iPad',
            'Lo que dicen las fuentes': 'iPadOS 26.0 o posterior',
          },
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'macOS 14.0 o posterior, chip Apple M1 o más reciente',
          },
          {
            Elemento: 'Modelo integrado',
            'Lo que dicen las fuentes': 'LFM3 1.7B; según el desarrollador, cabe en la mayoría de los iPhone',
          },
          {
            Elemento: 'Otros modelos',
            'Lo que dicen las fuentes': 'Descarga desde Hugging Face; tamaño y memoria por modelo en la página de modelos',
          },
          {
            Elemento: 'Memoria en iPhone y iPad',
            'Lo que dicen las fuentes': 'La página de modelos cita un presupuesto de unos 5 GB por app',
          },
        ],
        note: 'En iPhone y iPad, las descargas grandes esperan al Wi-Fi salvo que permitas datos móviles, según el texto de la tienda.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede de la ficha, el sitio web, la página de modelos o la política de privacidad; nada se ha probado.**',
        ],
        items: [
          '**Documentos.** Los archivos PDF, Word, PowerPoint, Excel, CSV y TSV se indexan en el dispositivo, las respuestas citan la página o la diapositiva y las páginas escaneadas se leen con el framework Vision de Apple.',
          '**Bases de conocimiento.** Agrupar archivos en una biblioteca, preguntar sobre todos y usar «Find in files» para listar cada archivo que mencione una frase.',
          '**Hojas de cálculo.** Según el desarrollador, las cifras se leen de la propia tabla y no las estima el modelo.',
          '**Modelos.** 13 modelos abiertos seleccionados de Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI y Microsoft, la mayoría con Apache 2.0 o MIT, con cambio de modelo en plena conversación.',
          '**Fotos y grabaciones.** Un modelo opcional en el dispositivo, LFM3 Omni, lee una foto o grabación que añadas.',
          '**Sincronización de dispositivos.** Desactivada por defecto; empareja tus propios dispositivos por la red local sin servidor intermedio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, actualizada el 2 de noviembre de 2026, Mortise no recopila nada, no tiene cuenta, analítica ni publicidad y guarda conversaciones y documentos en una base de datos cifrada en el dispositivo.** La política enumera exactamente seis casos en los que los datos pueden salir del dispositivo: descargas de modelos desde Hugging Face, consultas a Wikipedia y Wikidata, apertura de un enlace que envías, apertura de páginas por el modelo, informes enviados por correo y sincronización de dispositivos en tu red local.',
          'Los interruptores de consultas, enlaces y apertura de páginas están desactivados por defecto, y el sitio al que se accede ve tu dirección IP. Según la política, la app no tiene servidor propio en esos caminos. El desarrollador también afirma que Mortise no filtra la salida de los modelos.',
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
          '**Propietarios de iPhone, iPad y Mac recientes** que quieren una app de IA local de pago único para preguntar sobre sus propios documentos.',
          '**Personas que evitan suscripciones y cuentas** y aceptan modelos compactos.',
          '**Familias**, que según el sitio web pueden compartir una compra con Compartir en familia.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y calidad.** PromptQuorum no ejecutó tareas; las valoraciones de modelos proceden de la prueba de 72 tareas del propio desarrollador.',
          '**Privacidad.** Las afirmaciones sobre ausencia de servidor y cifrado no se comprobaron con tráfico ni código.',
          '**Dispositivos antiguos.** Los iPhone y iPad por debajo de iOS 26 o iPadOS 26 no pueden instalarla según la ficha.',
          '**Código fuente.** No se enlaza ningún repositorio de código.',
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
        note: 'Los datos de la competencia cambian a menudo; confirma precio y plataformas en la ficha de cada app. Ninguna se probó frente a Mortise.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Tiene Mortise suscripción?',
            a: 'Según el desarrollador, no: una compra cubre iPhone, iPad y Mac, las actualizaciones están incluidas y no hay cargos por mensaje. El precio en la App Store de España es de 5,99 €.',
          },
          {
            q: '¿Funciona Mortise sin conexión?',
            a: 'Según el desarrollador, el modelo integrado LFM3 1.7B funciona sin conexión en los dispositivos a los que se adapta; los demás modelos deben descargarse antes. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Puedo usar Mortise en un iPhone antiguo?',
            a: 'Solo si puede ejecutar iOS 26 o posterior, porque la ficha de la App Store exige iOS 26.0 para iPhone.',
          },
          {
            q: '¿Quién hace Mortise?',
            a: 'Exception To Policy, a la que la política de privacidad sitúa en Seattle, Washington; los términos se rigen por la ley del estado de Washington, Estados Unidos.',
          },
          {
            q: '¿Cuál es la última versión de Mortise?',
            a: 'La versión 1.32.1, actualizada el 14 de diciembre de 2026 según los datos de consulta de Apple, comprobada el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mortise es una app de pago único que, según su desarrollador, ejecuta 13 modelos abiertos seleccionados y responde preguntas sobre tus documentos en iPhone, iPad y Mac sin cuenta. En contra, iPhone y iPad exigen iOS o iPadOS 26, los modelos son compactos, las valoraciones de modelos proceden de la prueba del propio desarrollador y sus afirmaciones sobre privacidad y funcionamiento sin conexión no se probaron aquí. Comprueba primero la versión de tu sistema y luego prueba la app con archivos no sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mortise en la App Store](https://apps.apple.com/es/app/mortise-private-on-device-ai/id6802067148) — ficha, precio y requisitos, comprobados el 26 de diciembre de 2026.',
          '[Sitio web de Mortise](https://www.mortiseapp.com/) — resumen del producto y preguntas frecuentes.',
          '[Política de privacidad de Mortise](https://www.mortiseapp.com/privacy/) — actualizada el 2 de noviembre de 2026.',
          '[Términos de uso de Mortise](https://www.mortiseapp.com/terms/) — actualizados el 22 de julio de 2026.',
          '[Catálogo de modelos de Mortise](https://www.mortiseapp.com/models/) — lista de modelos y valoraciones propias del desarrollador.',
          '[Datos de consulta de Apple sobre Mortise](https://itunes.apple.com/lookup?id=6802067148) — versión 1.32.1 y su fecha de publicación.',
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
    title: 'Avis sur Mortise : iOS 26 requis sur iPhone et iPad',
    seoTitle: 'Avis sur Mortise : iOS 26 requis sur iPhone et iPad',
    intro: 'Mortise est une application pour iPhone, iPad et Mac qui, selon son éditeur, exécute des modèles de langage ouverts sur l’appareil, sans compte et sans serveur propre. Cet avis s’appuie sur la fiche App Store, le site, la page des modèles, les conditions et la politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Mortise, appli d’IA locale pour documents sur iPhone, iPad et Mac, coûte 5,99 € une fois mais exige iOS 26 sur iPhone et iPad. Modèles, flux de données.',
    twitterDescription: 'Mortise, appli d’IA locale pour documents sur iPhone, iPad et Mac, coûte 5,99 € une fois mais exige iOS 26 sur iPhone et iPad. Modèles, flux de données.',
    audience: 'Les personnes qui veulent savoir si Mortise tourne sur leur appareil, ce que couvre le prix unique, ce qui peut quitter l’appareil et quelles affirmations les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mortise',
    targetKeywords: [
      'avis mortise',
      'application mortise',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone ia locale',
      'mortiseapp.com',
      'mortise chat de documents',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise (version 1.32.1, mise à jour le 14 décembre 2026) est une appli d’IA locale pour iPhone, iPad et Mac, à 5,99 € en achat unique sur l’App Store français, qui exige iOS ou iPadOS 26 sur iPhone et iPad.** Selon l’éditeur, un petit modèle est intégré et rien n’est envoyé à un serveur propre ; tout ce qui est décrit ici provient de ses déclarations.',
    quickAnswerTop: {
      fr: {
        question: 'Mortise fonctionne-t-il sur mon iPhone ?',
        answer: 'Seulement avec iOS 26 ou ultérieur, ou iPadOS 26 ou ultérieur sur iPad ; la fiche App Store l’exige. Les Mac demandent macOS 14 ou ultérieur et une puce Apple M1 ou plus récente, et l’éditeur indique aussi qu’Apple silicon est requis.',
        bullets: [
          'Prix : 5,99 € une fois sur l’App Store français, avec Partage familial jusqu’à six personnes selon le site.',
          'Selon l’éditeur, le modèle intégré LFM3 1.7B fonctionne hors ligne sur les appareils qu’il convient ; les autres modèles se téléchargent.',
          'Les documents (PDF, Word, PowerPoint, Excel, CSV) sont indexés sur l’appareil, selon l’éditeur.',
          'Six cas facultatifs ou déclenchés par vous peuvent envoyer des données hors de l’appareil ; la politique de confidentialité les liste.',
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
        label: 'Avant d’installer Mortise',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mortise ?',
        anchor: 'what-is-mortise',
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
            text: 'Mortise est une appli en achat unique qui exécute des modèles de langage ouverts et la discussion avec des documents, sans compte, sur iPhone, iPad ou Mac.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’achetez une fois sur l’App Store, discutez avec le modèle intégré ou en téléchargez d’autres, et joignez des fichiers pour les interroger, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 1.32.1 a été mise à jour le 14 décembre 2026 d’après les données de consultation d’Apple et l’appli est sortie le 10 septembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prérequis : iOS 26.0 ou iPadOS 26.0 sur iPhone et iPad ; macOS 14.0 et une puce M1 ou plus récente sur Mac.',
          'Modèles : 13 modèles ouverts sélectionnés, dont LFM3 1.7B intégré, selon la page des modèles de l’éditeur.',
          'Éditeur : Exception To Policy à Seattle, Washington, avec des conditions régies par le droit de l’État de Washington, États-Unis.',
          'Base : fiche App Store, site, pages des modèles, des conditions et de la confidentialité lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Mortise. Les affirmations sur la vitesse, la qualité, la confidentialité et les notes des modèles ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mortise',
        content: '**Mortise exige iOS ou iPadOS 26 sur iPhone et iPad, et ses modèles sont petits ; vérifiez votre appareil et vos attentes avant d’acheter.**',
        items: [
          'Ce que le site ne met pas en avant : la [fiche App Store](https://apps.apple.com/fr/app/mortise-private-on-device-ai/id6802067148) exige iOS 26.0 ou iPadOS 26.0 sur iPhone et iPad, alors que la [page d’accueil](https://www.mortiseapp.com/) met en avant l’achat unique et n’indique l’exigence iOS 26 que dans sa FAQ.',
          'Limites connues : selon l’éditeur, les modèles sont plus petits que les plus grands modèles cloud, peuvent se tromper avec assurance et ne sont pas filtrés ; les [conditions](https://www.mortiseapp.com/terms/) précisent que la sortie n’est pas un conseil professionnel.',
          'À surveiller : la [politique de confidentialité](https://www.mortiseapp.com/privacy/) liste six cas où des données peuvent quitter l’appareil, dont les téléchargements de modèles depuis Hugging Face, les recherches sur Wikipédia et Wikidata, les pages web ouvertes et les rapports envoyés par e-mail ; les recherches et l’ouverture de pages sont désactivées par défaut.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private LLM](/fr/power-local-llm/private-llm-review).',
          'Ce que cette page ajoute : prérequis, prix et circulation des données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mortise.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'Qu’est-ce que Mortise ?',
        content: [
          '**Mortise est une appli d’IA locale pour iPhone, iPad et Mac qui, selon son éditeur, exécute des modèles de langage ouverts sur l’appareil et répond à des questions sur vos propres fichiers avec des sources citées.** L’éditeur décrit un modèle intégré, un catalogue de 13 modèles téléchargeables, une bibliothèque de documents consultable, une saisie facultative de photos et d’enregistrements, des réponses lues à voix haute et une synchronisation facultative entre vos propres appareils.',
          'L’appli est publiée par Exception To Policy, que la [politique de confidentialité](https://www.mortiseapp.com/privacy/) situe à Seattle, Washington ; les [conditions](https://www.mortiseapp.com/terms/) citent le droit de l’État de Washington, États-Unis. Les sources ne renvoient à aucun dépôt de code source. La [page des modèles](https://www.mortiseapp.com/models/) note chaque modèle sur un test de 72 tâches que l’éditeur a mené lui-même.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Mortise s’installe depuis l’App Store, et un seul achat couvre iPhone, iPad et Mac.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Mortise sur l’App Store](https://apps.apple.com/fr/app/mortise-private-on-device-ai/id6802067148) : iOS 26.0 ou ultérieur, iPadOS 26.0 ou ultérieur',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche : macOS 14.0 ou ultérieur avec une puce Apple M1 ou plus récente',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': '5,99 € une fois sur l’App Store français ; Partage familial selon le site',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            Option: 'Catalogue de modèles',
            'Comment l’obtenir': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'Version examinée : 1.32.1, mise à jour le 14 décembre 2026 d’après les [données de consultation](https://itunes.apple.com/lookup?id=6802067148) d’Apple, soit la dernière mise à jour en amont au moment de la vérification. L’appli pèse environ 1,07 Go selon les mêmes données. PromptQuorum n’a pas installé l’appli.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La fiche App Store fixe le plancher du système ; les besoins en mémoire figurent modèle par modèle sur la page des modèles de l’éditeur.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 26.0 ou ultérieur',
          },
          {
            'Élément': 'iPad',
            'Ce que disent les sources': 'iPadOS 26.0 ou ultérieur',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou ultérieur, puce Apple M1 ou plus récente',
          },
          {
            'Élément': 'Modèle intégré',
            'Ce que disent les sources': 'LFM3 1.7B ; selon l’éditeur, il convient à la plupart des iPhone',
          },
          {
            'Élément': 'Autres modèles',
            'Ce que disent les sources': 'Téléchargement depuis Hugging Face ; taille et mémoire par modèle sur la page des modèles',
          },
          {
            'Élément': 'Mémoire sur iPhone et iPad',
            'Ce que disent les sources': 'La page des modèles cite un budget d’environ 5 Go par appli',
          },
        ],
        note: 'Sur iPhone et iPad, les gros téléchargements attendent le Wi-Fi sauf si vous autorisez le cellulaire, selon le texte du store.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient de la fiche, du site, de la page des modèles ou de la politique de confidentialité ; rien n’a été testé.**',
        ],
        items: [
          '**Documents.** Les fichiers PDF, Word, PowerPoint, Excel, CSV et TSV sont indexés sur l’appareil, les réponses citent la page ou la diapositive et les pages scannées sont lues avec le framework Vision d’Apple.',
          '**Bases de connaissances.** Regrouper des fichiers en bibliothèque, interroger l’ensemble et lister avec « Find in files » chaque fichier qui mentionne une expression.',
          '**Tableurs.** Selon l’éditeur, les chiffres sont lus dans le tableau lui-même, pas estimés par le modèle.',
          '**Modèles.** 13 modèles ouverts sélectionnés de Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI et Microsoft, pour la plupart sous Apache 2.0 ou MIT, avec changement de modèle en pleine conversation.',
          '**Photos et enregistrements.** Un modèle facultatif sur l’appareil, LFM3 Omni, lit une photo ou un enregistrement que vous ajoutez.',
          '**Synchronisation d’appareils.** Désactivée par défaut ; appaire vos propres appareils sur le réseau local sans serveur intermédiaire.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, mise à jour le 2 novembre 2026, Mortise ne collecte rien, n’a ni compte, ni analyse, ni publicité, et conserve conversations et documents dans une base chiffrée sur l’appareil.** La politique liste exactement six cas où des données peuvent quitter l’appareil : téléchargements de modèles depuis Hugging Face, recherches sur Wikipédia et Wikidata, ouverture d’un lien que vous envoyez, ouverture de pages par le modèle, rapports envoyés par e-mail et synchronisation d’appareils sur votre réseau local.',
          'Les commutateurs pour les recherches, les liens et l’ouverture de pages sont désactivés par défaut, et le site atteint voit votre adresse IP. Selon la politique, l’appli n’a pas de serveur propre sur ces chemins. L’éditeur précise aussi que Mortise ne filtre pas la sortie des modèles.',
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
          '**Les propriétaires d’iPhone, d’iPad et de Mac récents** qui veulent une appli d’IA locale payée une fois pour interroger leurs propres documents.',
          '**Les personnes qui évitent abonnements et comptes** et acceptent des modèles compacts.',
          '**Les familles**, qui peuvent partager un achat via le Partage familial, selon le site.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et qualité.** PromptQuorum n’a exécuté aucune tâche ; les notes des modèles viennent du test de 72 tâches de l’éditeur.',
          '**Confidentialité.** Les affirmations sur l’absence de serveur et le chiffrement n’ont pas été vérifiées sur le trafic ou le code.',
          '**Appareils anciens.** Les iPhone et iPad sous iOS 26 ou iPadOS 26 ne peuvent pas l’installer selon la fiche.',
          '**Code source.** Aucun dépôt de code source n’est indiqué.',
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
        note: 'Les informations sur les concurrents changent souvent ; vérifiez prix et plateformes sur chaque fiche. Aucune de ces applis n’a été testée face à Mortise.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mortise fonctionne-t-il par abonnement ?',
            a: 'Selon l’éditeur, non : un achat couvre iPhone, iPad et Mac, les mises à jour sont incluses et il n’y a pas de frais par message. Le prix sur l’App Store français est de 5,99 €.',
          },
          {
            q: 'Mortise fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, le modèle intégré LFM3 1.7B fonctionne hors ligne sur les appareils qu’il convient ; les autres modèles doivent d’abord être téléchargés. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Puis-je utiliser Mortise sur un iPhone ancien ?',
            a: 'Seulement s’il peut exécuter iOS 26 ou ultérieur, car la fiche App Store exige iOS 26.0 pour l’iPhone.',
          },
          {
            q: 'Qui édite Mortise ?',
            a: 'Exception To Policy, que la politique de confidentialité situe à Seattle, Washington ; les conditions sont régies par le droit de l’État de Washington, États-Unis.',
          },
          {
            q: 'Quelle est la dernière version de Mortise ?',
            a: 'La version 1.32.1, mise à jour le 14 décembre 2026 d’après les données de consultation d’Apple, vérifiée le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mortise est une appli en achat unique qui, selon son éditeur, exécute 13 modèles ouverts sélectionnés et répond à des questions sur vos documents sur iPhone, iPad et Mac sans compte. En contrepartie, iPhone et iPad exigent iOS ou iPadOS 26, les modèles sont compacts, les notes des modèles viennent du test de l’éditeur et ses déclarations sur la confidentialité et le hors ligne n’ont pas été testées ici. Vérifiez d’abord la version de votre système, puis essayez l’appli avec des fichiers non sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mortise sur l’App Store](https://apps.apple.com/fr/app/mortise-private-on-device-ai/id6802067148) — fiche, prix et prérequis, vérifiés le 26 décembre 2026.',
          '[Site de Mortise](https://www.mortiseapp.com/) — présentation du produit et FAQ.',
          '[Politique de confidentialité de Mortise](https://www.mortiseapp.com/privacy/) — mise à jour le 2 novembre 2026.',
          '[Conditions d’utilisation de Mortise](https://www.mortiseapp.com/terms/) — mises à jour le 22 juillet 2026.',
          '[Catalogue de modèles de Mortise](https://www.mortiseapp.com/models/) — liste des modèles et notes propres à l’éditeur.',
          '[Données de consultation Apple pour Mortise](https://itunes.apple.com/lookup?id=6802067148) — version 1.32.1 et sa date de sortie.',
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
    title: 'Mortiseレビュー：iPhoneとiPadはiOS 26が必要',
    seoTitle: 'Mortiseレビュー：iPhoneとiPadはiOS 26が必要',
    intro: 'Mortiseは、開発元によるとアカウントも専用サーバーもなしでオープンな言語モデルを端末上で動かすiPhone・iPad・Mac向けアプリです。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、モデルページ、利用規約、プライバシーポリシーに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'iPhone・iPad・Mac向けのローカルAI書類アプリMortiseは買い切り800円ですが、iPhoneとiPadではiOS 26が必要です。対応モデルとデータの流れを解説します。',
    twitterDescription: 'iPhone・iPad・Mac向けのローカルAI書類アプリMortiseは買い切り800円ですが、iPhoneとiPadではiOS 26が必要です。対応モデルとデータの流れを解説します。',
    audience: 'Mortiseが自分の端末で動くか、買い切り価格に何が含まれるか、端末の外に出得るデータ、情報源では確認できなかった主張を知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mortise レビュー',
    targetKeywords: [
      'mortise レビュー',
      'mortise アプリ',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone ローカルAI',
      'mortiseapp.com',
      'mortise 書類チャット',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise（バージョン1.32.1、2026年12月14日更新）は、日本のApp Storeで買い切り800円のiPhone・iPad・Mac向けローカルAIアプリで、iPhoneとiPadではiOSまたはiPadOS 26が必要です。** 開発元によると小型モデルを内蔵し、専用サーバーには何も送らず、ここに書いた内容はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'MortiseはiPhoneで動きますか？',
        answer: 'iOS 26以降、iPadならiPadOS 26以降が必要で、App Storeの掲載情報がそう定めています。MacにはmacOS 14以降とApple M1チップ以降が必要で、開発元もApple siliconが必須と述べています。',
        bullets: [
          '価格：日本のApp Storeで買い切り800円。公式サイトによると「ファミリー共有」で最大6人まで使えます。',
          '開発元によると、内蔵のLFM3 1.7Bモデルは対応端末ではオフラインで動作し、他のモデルはダウンロードします。',
          '開発元によると、書類（PDF、Word、PowerPoint、Excel、CSV）は端末上でインデックス化されます。',
          '端末の外にデータが出得る任意またはユーザー操作のケースが6つあり、プライバシーポリシーに列挙されています。',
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
        label: 'Mortiseをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Mortiseとは？',
        anchor: 'what-is-mortise',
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
            text: 'Mortiseは、アカウントなしでオープンな言語モデルと書類チャットをiPhone・iPad・Macで動かす買い切りアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeで一度購入し、内蔵モデルとチャットするか他のモデルをダウンロードし、ファイルを添付して内容を質問できると、開発元は説明しています。',
          },
        ],
        items: [
          '保守状況：Appleの照会データではバージョン1.32.1が2026年12月14日に更新され、初回リリースは2026年9月10日です。放置プロジェクトの警告は付きません。',
          '必要環境：iPhoneとiPadはiOS 26.0またはiPadOS 26.0、MacはmacOS 14.0とM1チップ以降です。',
          'モデル：開発元のモデルページによると、LFM3 1.7B内蔵を含む厳選した13のオープンモデルです。',
          '開発元：ワシントン州シアトルのException To Policy。利用規約は米国ワシントン州法に従います。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、公式サイト、モデル・規約・プライバシーのページ。実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMortiseをインストール・実行・計測していません。速度、品質、プライバシー、下記のモデル評価は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mortiseをインストールする前に',
        content: '**MortiseはiPhoneとiPadでiOSまたはiPadOS 26が必要で、モデルも小型です。購入前に端末と期待値を確認してください。**',
        items: [
          '公式サイトが前面に出さない点：[App Storeの掲載情報](https://apps.apple.com/jp/app/mortise-private-on-device-ai/id6802067148)ではiPhoneとiPadにiOS 26.0またはiPadOS 26.0が必須ですが、[トップページ](https://www.mortiseapp.com/)は買い切りを前面に出し、iOS 26の要件はFAQにしか書かれていません。',
          '既知の制限：開発元によると、モデルは最大級のクラウドモデルより小さく、自信たっぷりに誤ることがあり、出力はフィルタされません。[利用規約](https://www.mortiseapp.com/terms/)は、出力が専門的な助言ではないと述べています。',
          '注意点：[プライバシーポリシー](https://www.mortiseapp.com/privacy/)は、端末の外にデータが出得る6つのケースを挙げています。Hugging Faceからのモデルダウンロード、WikipediaとWikidataの検索、開いたウェブページ、メールで送るレポートなどで、検索とページ表示は初期状態でオフです。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)。',
          'このページの付加価値：必要環境、価格、データの流れを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはMortiseをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'Mortiseとは？',
        content: [
          '**Mortiseは、開発元によるとオープンな言語モデルを端末上で動かし、手元のファイルについて出典付きで質問に答えるiPhone・iPad・Mac向けのローカルAIアプリです。** 開発元は、内蔵モデル、ダウンロードできる13モデルのカタログ、検索できる書類ライブラリ、写真や録音の任意入力、返信の読み上げ、自分の端末同士の任意の同期を説明しています。',
          '発行元はException To Policyで、[プライバシーポリシー](https://www.mortiseapp.com/privacy/)はワシントン州シアトルとしており、[利用規約](https://www.mortiseapp.com/terms/)は米国ワシントン州法を指定しています。参照した情報源にソースコードのリポジトリへのリンクはありません。[モデルページ](https://www.mortiseapp.com/models/)は、開発元自身が行った72タスクのテストで各モデルを評価しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MortiseはApp Storeからインストールし、1回の購入でiPhone・iPad・Macの全部で使えます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App StoreのMortise](https://apps.apple.com/jp/app/mortise-private-on-device-ai/id6802067148)：iOS 26.0以降、iPadOS 26.0以降',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じ掲載ページ：macOS 14.0以降、Apple M1チップ以降',
          },
          {
            '項目': '価格',
            '入手方法': '日本のApp Storeで買い切り800円。ファミリー共有は公式サイトの記載',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            '項目': 'モデルカタログ',
            '入手方法': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: '確認したバージョン：1.32.1。Appleの[照会データ](https://itunes.apple.com/lookup?id=6802067148)で2026年12月14日の更新となっており、確認時点の最新の公式更新です。同データではアプリのサイズは約1.07 GBです。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**OSの下限はApp Storeの掲載情報で決まり、必要なメモリはモデルごとに開発元のモデルページに載っています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '情報源の記載': 'iOS 26.0以降',
          },
          {
            '項目': 'iPad',
            '情報源の記載': 'iPadOS 26.0以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降、Apple M1チップ以降',
          },
          {
            '項目': '内蔵モデル',
            '情報源の記載': 'LFM3 1.7B。開発元によるとほとんどのiPhoneに収まる',
          },
          {
            '項目': 'その他のモデル',
            '情報源の記載': 'Hugging Faceからダウンロード。サイズとメモリはモデルページに記載',
          },
          {
            '項目': 'iPhone・iPadのメモリ',
            '情報源の記載': 'モデルページはアプリあたり約5 GBの枠に言及',
          },
        ],
        note: 'ストアの説明によると、iPhoneとiPadでは大きなダウンロードはモバイル通信を許可しない限りWi-Fi接続を待ちます。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報、公式サイト、モデルページ、プライバシーポリシーの記載で、いずれも検証していません。**',
        ],
        items: [
          '**書類。** PDF、Word、PowerPoint、Excel、CSV、TSVを端末上でインデックス化し、回答はページやスライドを示し、スキャンしたページはAppleのVisionフレームワークで読み取ります。',
          '**ナレッジベース。** ファイルをライブラリにまとめて全体に質問でき、「Find in files」で特定の語句を含む全ファイルを一覧できます。',
          '**表計算。** 開発元によると、数値はモデルの推定ではなく表そのものから読み取ります。',
          '**モデル。** Qwen、Liquid AI、SmolLM、NVIDIA、Mistral AI、Microsoftの厳選13モデルで、多くはApache 2.0またはMIT。会話の途中でモデルを切り替えられます。',
          '**写真と録音。** 任意の端末内モデルLFM3 Omniが、追加した写真や録音を読み取ります。',
          '**デバイス同期。** 初期状態ではオフで、間にサーバーを挟まずローカルネットワークで自分の端末同士をペアリングします。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年11月2日更新のプライバシーポリシーによると、Mortiseは何も収集せず、アカウント、分析、広告がなく、会話と書類を端末上で暗号化したデータベースに保存します。** ポリシーは、端末の外にデータが出得るケースをちょうど6つ挙げています。Hugging Faceからのモデルダウンロード、WikipediaとWikidataの検索、送信したリンクを開くこと、モデルによるページ表示、メールで送るレポート、ローカルネットワーク上のデバイス同期です。',
          '検索、リンク、ページ表示のスイッチは初期状態でオフで、アクセス先のサイトにはIPアドレスが見えます。ポリシーによると、これらの経路にアプリ側のサーバーはありません。開発元はまた、Mortiseがモデルの出力をフィルタしないと述べています。',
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
          '**最近のiPhone・iPad・Macの持ち主**で、手元の書類について質問できる買い切りのローカルAIアプリを探している人。',
          '**サブスクリプションやアカウントを避けたい人**で、コンパクトなモデルで足りる人。',
          '**家族**で、公式サイトによるとファミリー共有で1回の購入を共有できます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度と品質。** PromptQuorumはタスクを実行しておらず、モデル評価は開発元自身の72タスクのテストによるものです。',
          '**プライバシーの主張。** サーバーなし・暗号化の記述は、通信やコードで確認していません。',
          '**古い端末。** 掲載情報によると、iOS 26またはiPadOS 26未満のiPhoneとiPadにはインストールできません。',
          '**ソースコード。** リポジトリへのリンクはありません。',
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
        note: '競合の情報は変わりやすいため、価格と対応OSは各アプリの掲載ページで確認してください。いずれもMortiseとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Mortiseにサブスクリプションはありますか？',
            a: '開発元によるとありません。1回の購入でiPhone・iPad・Macに使え、アップデートも含まれ、メッセージごとの料金もありません。日本のApp Storeでは800円です。',
          },
          {
            q: 'Mortiseはオフラインで使えますか？',
            a: '開発元によると、内蔵のLFM3 1.7Bモデルは対応端末でオフライン動作し、他のモデルは先にダウンロードが必要です。PromptQuorumは検証していません。',
          },
          {
            q: '古いiPhoneでMortiseを使えますか？',
            a: 'iOS 26以降を実行できる場合のみです。App StoreはiPhoneにiOS 26.0を必須としています。',
          },
          {
            q: 'Mortiseを作っているのは誰ですか？',
            a: 'Exception To Policyで、プライバシーポリシーはワシントン州シアトルとしています。利用規約は米国ワシントン州法に従います。',
          },
          {
            q: 'Mortiseの最新バージョンは？',
            a: 'Appleの照会データでは2026年12月14日更新のバージョン1.32.1です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Mortiseは、開発元によると厳選した13のオープンモデルを動かし、アカウントなしでiPhone・iPad・Mac上の書類について質問に答える買い切りアプリです。一方で、iPhoneとiPadにはiOSまたはiPadOS 26が必要で、モデルは小型であり、モデル評価は開発元自身のテストによるもので、プライバシーとオフラインの主張はここでは検証していません。まずOSのバージョンを確認し、機密でないファイルで試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのMortise](https://apps.apple.com/jp/app/mortise-private-on-device-ai/id6802067148)：掲載情報、価格、必要環境（2026年12月26日確認）。',
          '[Mortise公式サイト](https://www.mortiseapp.com/)：製品の概要とFAQ。',
          '[Mortiseのプライバシーポリシー](https://www.mortiseapp.com/privacy/)：2026年11月2日更新。',
          '[Mortiseの利用規約](https://www.mortiseapp.com/terms/)：2026年7月22日更新。',
          '[Mortiseのモデルカタログ](https://www.mortiseapp.com/models/)：開発元のモデル一覧と独自の評価。',
          '[MortiseのApple照会データ](https://itunes.apple.com/lookup?id=6802067148)：バージョン1.32.1とそのリリース日。',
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
    title: 'Análise do Mortise: exige iOS 26 no iPhone e iPad',
    seoTitle: 'Análise do Mortise: exige iOS 26 no iPhone e iPad',
    intro: 'O Mortise é um app para iPhone, iPad e Mac que, segundo o desenvolvedor, executa modelos de linguagem abertos no aparelho, sem conta e sem servidor próprio. Esta análise reflete a página da App Store, o site, a página de modelos, os termos e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Mortise, app de IA local para documentos no iPhone, iPad e Mac, custa R$ 29,90 uma vez, mas exige iOS 26 no iPhone e iPad. Modelos e fluxo de dados.',
    twitterDescription: 'O Mortise, app de IA local para documentos no iPhone, iPad e Mac, custa R$ 29,90 uma vez, mas exige iOS 26 no iPhone e iPad. Modelos e fluxo de dados.',
    audience: 'Pessoas que querem saber se o Mortise roda no seu aparelho, o que o preço único cobre, o que pode sair do aparelho e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mortise',
    targetKeywords: [
      'análise mortise',
      'app mortise',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone ia local',
      'mortiseapp.com',
      'mortise chat com documentos',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Mortise (versão 1.32.1, atualizada em 14 de dezembro de 2026) é um app de IA local para iPhone, iPad e Mac por R$ 29,90 em compra única na App Store brasileira, e exige iOS ou iPadOS 26 no iPhone e iPad.** Segundo o desenvolvedor, há um modelo pequeno embutido e nada é enviado a um servidor próprio; tudo o que é descrito aqui são afirmações do desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O Mortise vai rodar no meu iPhone?',
        answer: 'Só com iOS 26 ou posterior, ou iPadOS 26 ou posterior no iPad; a página da App Store exige isso. Os Macs precisam de macOS 14 ou posterior e de um chip Apple M1 ou mais recente, e o desenvolvedor também afirma que Apple silicon é obrigatório.',
        bullets: [
          'Preço: R$ 29,90 uma vez na App Store brasileira, com Compartilhamento Familiar para até seis pessoas segundo o site.',
          'Segundo o desenvolvedor, o modelo embutido LFM3 1.7B funciona offline nos aparelhos em que cabe; outros modelos são baixados.',
          'Documentos (PDF, Word, PowerPoint, Excel, CSV) são indexados no aparelho, segundo o desenvolvedor.',
          'Seis casos opcionais ou acionados por você podem enviar dados para fora do aparelho; a política de privacidade os lista.',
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
        label: 'Antes de instalar o Mortise',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mortise?',
        anchor: 'what-is-mortise',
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
            text: 'O Mortise é um app de compra única que executa modelos de linguagem abertos e chat com documentos, sem conta, no iPhone, iPad ou Mac.',
          },
          {
            type: 'plain-terms',
            text: 'Você compra uma vez na App Store, conversa com o modelo embutido ou baixa outros e anexa arquivos para fazer perguntas sobre eles, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a versão 1.32.1 foi atualizada em 14 de dezembro de 2026 segundo os dados de consulta da Apple e o app foi lançado em 10 de setembro de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Requisitos: iOS 26.0 ou iPadOS 26.0 no iPhone e iPad; macOS 14.0 e chip M1 ou mais recente no Mac.',
          'Modelos: 13 modelos abertos selecionados, com o LFM3 1.7B embutido, segundo a página de modelos do desenvolvedor.',
          'Desenvolvedor: Exception To Policy em Seattle, Washington, com termos regidos pela lei do estado de Washington, Estados Unidos.',
          'Base: página da App Store, site, páginas de modelos, termos e privacidade lidos em 26 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Mortise. As afirmações sobre velocidade, qualidade, privacidade e as avaliações de modelos abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mortise',
        content: '**O Mortise exige iOS ou iPadOS 26 no iPhone e iPad, e seus modelos são pequenos; confira seu aparelho e suas expectativas antes de comprar.**',
        items: [
          'O que o site não destaca: a [página da App Store](https://apps.apple.com/br/app/mortise-private-on-device-ai/id6802067148) exige iOS 26.0 ou iPadOS 26.0 no iPhone e iPad, enquanto a [página inicial](https://www.mortiseapp.com/) destaca a compra única e só cita o requisito de iOS 26 nas perguntas frequentes.',
          'Limites conhecidos: segundo o desenvolvedor, os modelos são menores que os maiores modelos na nuvem, podem errar com confiança e não são filtrados; os [termos](https://www.mortiseapp.com/terms/) dizem que a saída não é aconselhamento profissional.',
          'Cuidado: a [política de privacidade](https://www.mortiseapp.com/privacy/) lista seis casos em que dados podem sair do aparelho, entre eles downloads de modelos do Hugging Face, consultas à Wikipédia e ao Wikidata, páginas web abertas e relatórios enviados por e-mail; consultas e abertura de páginas vêm desativadas.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Private LLM](/pt/power-local-llm/private-llm-review).',
          'O que esta página acrescenta: requisitos, preço e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Mortise.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'O que é o Mortise?',
        content: [
          '**O Mortise é um app de IA local para iPhone, iPad e Mac que, segundo o desenvolvedor, executa modelos de linguagem abertos no aparelho e responde a perguntas sobre seus próprios arquivos citando as fontes.** O desenvolvedor descreve um modelo embutido, um catálogo de 13 modelos para baixar, uma biblioteca de documentos pesquisável, entrada opcional de fotos e gravações, respostas lidas em voz alta e sincronização opcional entre seus próprios aparelhos.',
          'O app é publicado pela Exception To Policy, que a [política de privacidade](https://www.mortiseapp.com/privacy/) situa em Seattle, Washington; os [termos](https://www.mortiseapp.com/terms/) citam as leis do estado de Washington, Estados Unidos. As fontes não linkam nenhum repositório de código-fonte. A [página de modelos](https://www.mortiseapp.com/models/) avalia cada modelo em um teste de 72 tarefas que o próprio desenvolvedor executou.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Mortise é instalado pela App Store, e uma compra cobre iPhone, iPad e Mac.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Mortise na App Store](https://apps.apple.com/br/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 ou posterior, iPadOS 26.0 ou posterior',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Mesma página: macOS 14.0 ou posterior com chip Apple M1 ou mais recente',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'R$ 29,90 uma vez na App Store brasileira; Compartilhamento Familiar segundo o site',
          },
          {
            'Opção': 'Site',
            'Como obter': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            'Opção': 'Catálogo de modelos',
            'Como obter': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'Versão analisada: 1.32.1, atualizada em 14 de dezembro de 2026 segundo os [dados de consulta](https://itunes.apple.com/lookup?id=6802067148) da Apple, a atualização mais recente do projeto no momento da verificação. O app tem cerca de 1,07 GB segundo os mesmos dados. A PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A página da App Store define o piso do sistema; a memória necessária aparece modelo a modelo na página de modelos do desenvolvedor.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone',
            'O que as fontes dizem': 'iOS 26.0 ou posterior',
          },
          {
            Item: 'iPad',
            'O que as fontes dizem': 'iPadOS 26.0 ou posterior',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 14.0 ou posterior, chip Apple M1 ou mais recente',
          },
          {
            Item: 'Modelo embutido',
            'O que as fontes dizem': 'LFM3 1.7B; segundo o desenvolvedor, cabe na maioria dos iPhones',
          },
          {
            Item: 'Outros modelos',
            'O que as fontes dizem': 'Download do Hugging Face; tamanho e memória por modelo na página de modelos',
          },
          {
            Item: 'Memória no iPhone e iPad',
            'O que as fontes dizem': 'A página de modelos cita um orçamento de cerca de 5 GB por app',
          },
        ],
        note: 'No iPhone e iPad, downloads grandes esperam o Wi-Fi, a menos que você permita dados móveis, segundo o texto da loja.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem da página da loja, do site, da página de modelos ou da política de privacidade; nada foi testado.**',
        ],
        items: [
          '**Documentos.** Arquivos PDF, Word, PowerPoint, Excel, CSV e TSV são indexados no aparelho, as respostas citam a página ou o slide e páginas digitalizadas são lidas com o framework Vision da Apple.',
          '**Bases de conhecimento.** Agrupar arquivos em uma biblioteca, perguntar sobre todos e usar “Find in files” para listar cada arquivo que mencione uma expressão.',
          '**Planilhas.** Segundo o desenvolvedor, os números são lidos da própria tabela, não estimados pelo modelo.',
          '**Modelos.** 13 modelos abertos selecionados de Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI e Microsoft, a maioria com Apache 2.0 ou MIT, com troca de modelo no meio da conversa.',
          '**Fotos e gravações.** Um modelo opcional no aparelho, o LFM3 Omni, lê uma foto ou gravação que você adiciona.',
          '**Sincronização de aparelhos.** Desativada por padrão; pareia seus próprios aparelhos pela rede local sem servidor no meio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, atualizada em 2 de novembro de 2026, o Mortise não coleta nada, não tem conta, análise nem publicidade e guarda conversas e documentos em um banco de dados criptografado no aparelho.** A política lista exatamente seis casos em que dados podem sair do aparelho: downloads de modelos do Hugging Face, consultas à Wikipédia e ao Wikidata, abertura de um link que você envia, abertura de páginas pelo modelo, relatórios enviados por e-mail e sincronização de aparelhos na sua rede local.',
          'As chaves de consultas, links e abertura de páginas vêm desativadas, e o site acessado vê seu endereço IP. Segundo a política, o app não tem servidor próprio nesses caminhos. O desenvolvedor também afirma que o Mortise não filtra a saída dos modelos.',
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
          '**Donos de iPhone, iPad e Mac recentes** que querem um app de IA local pago uma vez para perguntar sobre seus próprios documentos.',
          '**Pessoas que evitam assinaturas e contas** e aceitam modelos compactos.',
          '**Famílias**, que segundo o site podem compartilhar uma compra pelo Compartilhamento Familiar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e qualidade.** A PromptQuorum não executou tarefas; as avaliações dos modelos vêm do teste de 72 tarefas do próprio desenvolvedor.',
          '**Privacidade.** As afirmações sobre ausência de servidor e criptografia não foram conferidas com tráfego ou código.',
          '**Aparelhos antigos.** iPhones e iPads abaixo de iOS 26 ou iPadOS 26 não conseguem instalá-lo segundo a página.',
          '**Código-fonte.** Nenhum repositório de código é linkado.',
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
        note: 'Dados de concorrentes mudam com frequência; confirme preço e plataformas na página de cada app. Nenhum foi testado contra o Mortise.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Mortise tem assinatura?',
            a: 'Segundo o desenvolvedor, não: uma compra cobre iPhone, iPad e Mac, as atualizações estão incluídas e não há cobrança por mensagem. O preço na App Store brasileira é R$ 29,90.',
          },
          {
            q: 'O Mortise funciona offline?',
            a: 'Segundo o desenvolvedor, o modelo embutido LFM3 1.7B funciona offline nos aparelhos em que cabe; outros modelos precisam ser baixados antes. A PromptQuorum não testou isso.',
          },
          {
            q: 'Posso usar o Mortise em um iPhone antigo?',
            a: 'Só se ele puder executar iOS 26 ou posterior, pois a página da App Store exige iOS 26.0 para iPhone.',
          },
          {
            q: 'Quem faz o Mortise?',
            a: 'A Exception To Policy, que a política de privacidade situa em Seattle, Washington; os termos são regidos pela lei do estado de Washington, Estados Unidos.',
          },
          {
            q: 'Qual é a versão mais recente do Mortise?',
            a: 'A versão 1.32.1, atualizada em 14 de dezembro de 2026 segundo os dados de consulta da Apple, verificada em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Mortise é um app de compra única que, segundo o desenvolvedor, executa 13 modelos abertos selecionados e responde a perguntas sobre seus documentos no iPhone, iPad e Mac sem conta. Em contrapartida, iPhone e iPad exigem iOS ou iPadOS 26, os modelos são compactos, as avaliações vêm do teste do próprio desenvolvedor e as afirmações sobre privacidade e uso offline não foram testadas aqui. Confira primeiro a versão do seu sistema e depois experimente o app com arquivos não sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mortise na App Store](https://apps.apple.com/br/app/mortise-private-on-device-ai/id6802067148) — página, preço e requisitos, verificados em 26 de dezembro de 2026.',
          '[Site do Mortise](https://www.mortiseapp.com/) — resumo do produto e perguntas frequentes.',
          '[Política de privacidade do Mortise](https://www.mortiseapp.com/privacy/) — atualizada em 2 de novembro de 2026.',
          '[Termos de uso do Mortise](https://www.mortiseapp.com/terms/) — atualizados em 22 de julho de 2026.',
          '[Catálogo de modelos do Mortise](https://www.mortiseapp.com/models/) — lista de modelos e avaliações próprias do desenvolvedor.',
          '[Dados de consulta da Apple sobre o Mortise](https://itunes.apple.com/lookup?id=6802067148) — versão 1.32.1 e sua data de lançamento.',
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
    title: 'مراجعة Mortise: يتطلب iOS 26 على iPhone وiPad',
    seoTitle: 'مراجعة Mortise: يتطلب iOS 26 على iPhone وiPad للتثبيت',
    intro: 'Mortise تطبيق لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج لغوية مفتوحة على الجهاز دون حساب ودون خادم خاص به. تستند هذه المراجعة إلى صفحة App Store والموقع الرسمي وصفحة النماذج وشروط الاستخدام وسياسة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت التطبيق أو تشغيله.',
    metaDescription: 'Mortise تطبيق ذكاء اصطناعي محلي للمستندات بسعر 4.99 دولارًا مرة واحدة، لكنه يتطلب iOS 26 على iPhone وiPad. النماذج وتدفق البيانات.',
    twitterDescription: 'Mortise تطبيق ذكاء اصطناعي محلي للمستندات بسعر 4.99 دولارًا مرة واحدة، لكنه يتطلب iOS 26 على iPhone وiPad. النماذج وتدفق البيانات.',
    audience: 'من يريد معرفة هل يعمل Mortise على جهازه وماذا يغطي السعر الواحد وما الذي قد يغادر الجهاز وأي ادعاءات تركتها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mortise',
    targetKeywords: [
      'مراجعة mortise',
      'تطبيق mortise',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone ذكاء اصطناعي محلي',
      'mortiseapp.com',
      'mortise دردشة المستندات',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise (الإصدار 1.32.1، حُدّث في 14 ديسمبر 2026) تطبيق ذكاء اصطناعي محلي لأجهزة iPhone وiPad وMac بسعر 4.99 دولارًا مرة واحدة في App Store الأمريكي، ويتطلب iOS أو iPadOS 26 على iPhone وiPad.** وبحسب مطوّره فإن فيه نموذجًا صغيرًا مدمجًا ولا يُرسل شيء إلى خادم خاص به، وكل ما يرد هنا هو من أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل سيعمل Mortise على جهاز iPhone لديّ؟',
        answer: 'فقط إذا كان يعمل بنظام iOS 26 أو أحدث، أو iPadOS 26 أو أحدث على iPad؛ فصفحة App Store تشترط ذلك. ويحتاج Mac إلى macOS 14 أو أحدث ورقاقة Apple M1 أو أحدث، ويذكر المطوّر أيضًا أن Apple silicon مطلوب.',
        bullets: [
          'السعر: 4.99 دولارًا مرة واحدة في App Store الأمريكي، مع المشاركة العائلية لما يصل إلى ستة أشخاص بحسب الموقع.',
          'بحسب المطوّر يعمل النموذج المدمج LFM3 1.7B دون اتصال على الأجهزة التي يناسبها، وتُنزَّل النماذج الأخرى.',
          'بحسب المطوّر تُفهرس المستندات (PDF وWord وPowerPoint وExcel وCSV) على الجهاز.',
          'هناك ست حالات اختيارية أو تبدأها أنت قد تُخرج البيانات من الجهاز، وتسردها سياسة الخصوصية.',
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
        label: 'قبل تثبيت Mortise',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mortise؟',
        anchor: 'what-is-mortise',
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
            text: 'Mortise تطبيق بشراء لمرة واحدة يشغّل نماذج لغوية مفتوحة ودردشة المستندات دون حساب على iPhone أو iPad أو Mac.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر تشتريه مرة واحدة من App Store وتدردش مع النموذج المدمج أو تنزّل نماذج أخرى وترفق ملفات لتسأل عنها.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 1.32.1 في 14 ديسمبر 2026 بحسب بيانات الاستعلام من Apple، وصدر التطبيق أول مرة في 10 سبتمبر 2026؛ فلا ينطبق تحذير المشروع المهجور.',
          'المتطلبات: iOS 26.0 أو iPadOS 26.0 على iPhone وiPad؛ وmacOS 14.0 مع رقاقة M1 أو أحدث على Mac.',
          'النماذج: 13 نموذجًا مفتوحًا مختارًا مع LFM3 1.7B مدمجًا بحسب صفحة النماذج لدى المطوّر.',
          'المطوّر: Exception To Policy في سياتل بولاية واشنطن، وشروطه تخضع لقانون ولاية واشنطن بالولايات المتحدة.',
          'الأساس: صفحة App Store والموقع وصفحات النماذج والشروط والخصوصية، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تقم PromptQuorum بتثبيت Mortise أو تشغيله أو قياسه. ما يرد عن السرعة والجودة والخصوصية وتقييمات النماذج هو من أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mortise',
        content: '**يتطلب Mortise نظام iOS أو iPadOS 26 على iPhone وiPad ونماذجه صغيرة؛ تحقق من جهازك وتوقعاتك قبل الشراء.**',
        items: [
          'ما لا يبرزه الموقع: تشترط [صفحة App Store](https://apps.apple.com/sa/app/mortise-private-on-device-ai/id6802067148) نظام iOS 26.0 أو iPadOS 26.0 على iPhone وiPad، بينما تبرز [الصفحة الرئيسية](https://www.mortiseapp.com/) الشراء لمرة واحدة ولا تذكر شرط iOS 26 إلا في الأسئلة الشائعة.',
          'قيود معروفة: بحسب المطوّر النماذج أصغر من أكبر النماذج السحابية وقد تخطئ بثقة ولا تُرشَّح مخرجاتها؛ وتقول [الشروط](https://www.mortiseapp.com/terms/) إن المخرجات ليست مشورة مهنية.',
          'تنبيه: تسرد [سياسة الخصوصية](https://www.mortiseapp.com/privacy/) ست حالات قد تغادر فيها البيانات الجهاز، منها تنزيل النماذج من Hugging Face والاستعلام من Wikipedia وWikidata وفتح صفحات الويب والتقارير المرسلة بالبريد؛ والاستعلامات وفتح الصفحات معطّلة افتراضيًا.',
          'البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review).',
          'ما تضيفه هذه الصفحة: المتطلبات والسعر وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Mortise أو اختباره.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'ما هو Mortise؟',
        content: [
          '**Mortise تطبيق ذكاء اصطناعي محلي لأجهزة iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج لغوية مفتوحة على الجهاز ويجيب عن الأسئلة حول ملفاتك مع ذكر المصادر.** يصف المطوّر نموذجًا مدمجًا وكتالوجًا من 13 نموذجًا قابلًا للتنزيل ومكتبة مستندات قابلة للبحث وإدخالًا اختياريًا للصور والتسجيلات وقراءة الردود بصوت عالٍ ومزامنة اختيارية بين أجهزتك.',
          'الناشر هو Exception To Policy الذي تضعه [سياسة الخصوصية](https://www.mortiseapp.com/privacy/) في سياتل بولاية واشنطن، وتنص [الشروط](https://www.mortiseapp.com/terms/) على قوانين ولاية واشنطن بالولايات المتحدة. لا تربط المصادر المقروءة بمستودع للشيفرة المصدرية. وتقيّم [صفحة النماذج](https://www.mortiseapp.com/models/) كل نموذج باختبار من 72 مهمة أجراه المطوّر بنفسه.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Mortise من App Store، وتغطي عملية شراء واحدة أجهزة iPhone وiPad وMac.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[Mortise على App Store](https://apps.apple.com/sa/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 أو أحدث، iPadOS 26.0 أو أحدث',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': 'الصفحة نفسها: macOS 14.0 أو أحدث مع رقاقة Apple M1 أو أحدث',
          },
          {
            'الخيار': 'السعر',
            'كيف تحصل عليه': '4.99 دولارًا مرة واحدة في App Store الأمريكي؛ المشاركة العائلية بحسب الموقع',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيف تحصل عليه': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            'الخيار': 'كتالوج النماذج',
            'كيف تحصل عليه': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            'الخيار': 'الدعم',
            'كيف تحصل عليه': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: 'الإصدار المراجَع: 1.32.1، حُدّث في 14 ديسمبر 2026 بحسب [بيانات الاستعلام](https://itunes.apple.com/lookup?id=6802067148) من Apple، وهو أحدث تحديث للمشروع وقت الفحص. يبلغ حجم التطبيق نحو 1.07 GB بحسب البيانات نفسها. لم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تحدد صفحة App Store الحد الأدنى لنظام التشغيل؛ وتظهر الذاكرة اللازمة لكل نموذج في صفحة النماذج لدى المطوّر.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': 'iOS 26.0 أو أحدث',
          },
          {
            'البند': 'iPad',
            'ما تقوله المصادر': 'iPadOS 26.0 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث، رقاقة Apple M1 أو أحدث',
          },
          {
            'البند': 'النموذج المدمج',
            'ما تقوله المصادر': 'LFM3 1.7B؛ ويقول المطوّر إنه يناسب معظم أجهزة iPhone',
          },
          {
            'البند': 'نماذج أخرى',
            'ما تقوله المصادر': 'تنزيل من Hugging Face؛ الحجم والذاكرة لكل نموذج في صفحة النماذج',
          },
          {
            'البند': 'ذاكرة iPhone وiPad',
            'ما تقوله المصادر': 'تذكر صفحة النماذج ميزانية نحو 5 GB لكل تطبيق',
          },
        ],
        note: 'بحسب نص المتجر، تنتظر التنزيلات الكبيرة على iPhone وiPad شبكة Wi-Fi ما لم تسمح بالبيانات الخلوية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من صفحة المتجر أو الموقع أو صفحة النماذج أو سياسة الخصوصية، ولم يُختبر أي منها.**',
        ],
        items: [
          '**المستندات.** تُفهرس ملفات PDF وWord وPowerPoint وExcel وCSV وTSV على الجهاز، وتذكر الإجابات الصفحة أو الشريحة، وتُقرأ الصفحات الممسوحة بإطار Vision من Apple.',
          '**قواعد المعرفة.** جمع الملفات في مكتبة والسؤال عنها كلها واستخدام «Find in files» لسرد كل ملف يذكر عبارة ما.',
          '**جداول البيانات.** بحسب المطوّر تُقرأ الأرقام من الجدول نفسه ولا يقدّرها النموذج.',
          '**النماذج.** 13 نموذجًا مفتوحًا مختارًا من Qwen وLiquid AI وSmolLM وNVIDIA وMistral AI وMicrosoft، معظمها بترخيص Apache 2.0 أو MIT، مع تبديل النموذج في منتصف المحادثة.',
          '**الصور والتسجيلات.** نموذج اختياري على الجهاز هو LFM3 Omni يقرأ صورة أو تسجيلًا تضيفه.',
          '**مزامنة الأجهزة.** معطّلة افتراضيًا؛ تقرن أجهزتك عبر الشبكة المحلية دون خادم وسيط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية المحدّثة في 2 نوفمبر 2026، لا يجمع Mortise أي شيء، ولا حساب فيه ولا تحليلات ولا إعلانات، ويحتفظ بالمحادثات والمستندات في قاعدة بيانات مشفّرة على الجهاز.** وتسرد السياسة ست حالات بالضبط قد تغادر فيها البيانات الجهاز: تنزيل النماذج من Hugging Face، والاستعلام من Wikipedia وWikidata، وفتح رابط ترسله، وفتح النموذج لصفحات، والتقارير المرسلة بالبريد، ومزامنة الأجهزة على شبكتك المحلية.',
          'مفاتيح الاستعلام والروابط وفتح الصفحات معطّلة افتراضيًا، ويرى الموقع الذي يُتصل به عنوان IP الخاص بك. وبحسب السياسة لا يملك التطبيق خادمًا خاصًا في هذه المسارات. ويذكر المطوّر أيضًا أن Mortise لا يرشّح مخرجات النماذج.',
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
          '**أصحاب أجهزة iPhone وiPad وMac الحديثة** الذين يريدون تطبيق ذكاء اصطناعي محليًا بدفعة واحدة للسؤال عن مستنداتهم.',
          '**من يتجنبون الاشتراكات والحسابات** ويقبلون نماذج مضغوطة.',
          '**العائلات** التي يمكنها بحسب الموقع مشاركة عملية شراء واحدة عبر المشاركة العائلية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والجودة.** لم تنفّذ PromptQuorum أي مهام؛ وتقييمات النماذج من اختبار المطوّر نفسه المكوّن من 72 مهمة.',
          '**ادعاءات الخصوصية.** لم يُتحقق من عبارتي عدم وجود خادم والتشفير بحركة الشبكة أو الشيفرة.',
          '**الأجهزة القديمة.** لا يمكن تثبيته على iPhone وiPad دون iOS 26 أو iPadOS 26 بحسب الصفحة.',
          '**الشيفرة المصدرية.** لا يوجد مستودع مرتبط.',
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
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Mortise.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل لدى Mortise اشتراك؟',
            a: 'بحسب المطوّر لا: عملية شراء واحدة تغطي iPhone وiPad وMac، والتحديثات مشمولة ولا رسوم لكل رسالة. والسعر الأمريكي 4.99 دولارًا.',
          },
          {
            q: 'هل يعمل Mortise دون اتصال؟',
            a: 'بحسب المطوّر يعمل النموذج المدمج LFM3 1.7B دون اتصال على الأجهزة التي يناسبها، أما النماذج الأخرى فتُنزَّل أولًا. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل يمكنني استخدام Mortise على iPhone قديم؟',
            a: 'فقط إذا كان يستطيع تشغيل iOS 26 أو أحدث، لأن صفحة App Store تشترط iOS 26.0 لجهاز iPhone.',
          },
          {
            q: 'من يصنع Mortise؟',
            a: 'Exception To Policy التي تضعها سياسة الخصوصية في سياتل بولاية واشنطن؛ وتخضع الشروط لقانون ولاية واشنطن بالولايات المتحدة.',
          },
          {
            q: 'ما أحدث إصدار من Mortise؟',
            a: 'الإصدار 1.32.1 الذي حُدّث في 14 ديسمبر 2026 بحسب بيانات الاستعلام من Apple، وقد فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Mortise تطبيق بشراء لمرة واحدة يشغّل، بحسب مطوّره، 13 نموذجًا مفتوحًا مختارًا ويجيب عن الأسئلة حول مستنداتك على iPhone وiPad وMac دون حساب. في المقابل يتطلب iPhone وiPad نظام iOS أو iPadOS 26، والنماذج مضغوطة، وتقييماتها من اختبار المطوّر نفسه، ولم تُختبر هنا ادعاءاته عن الخصوصية والعمل دون اتصال. تحقق أولًا من إصدار نظامك ثم جرّبه بملفات غير حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mortise على App Store](https://apps.apple.com/sa/app/mortise-private-on-device-ai/id6802067148) — الصفحة والسعر والمتطلبات، فُحصت في 26 ديسمبر 2026.',
          '[موقع Mortise](https://www.mortiseapp.com/) — ملخص المنتج والأسئلة الشائعة.',
          '[سياسة خصوصية Mortise](https://www.mortiseapp.com/privacy/) — محدّثة في 2 نوفمبر 2026.',
          '[شروط استخدام Mortise](https://www.mortiseapp.com/terms/) — محدّثة في 22 يوليو 2026.',
          '[كتالوج نماذج Mortise](https://www.mortiseapp.com/models/) — قائمة نماذج المطوّر وتقييماته الذاتية.',
          '[بيانات الاستعلام من Apple عن Mortise](https://itunes.apple.com/lookup?id=6802067148) — الإصدار 1.32.1 وتاريخ صدوره.',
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
    title: 'Mortise 点评：iPhone 和 iPad 需要 iOS 26',
    seoTitle: 'Mortise 点评：iPhone、iPad 需 iOS 26',
    intro: 'Mortise 是一款适用于 iPhone、iPad 和 Mac 的应用，据开发者介绍，它无需账号、没有自己的服务器，直接在设备上运行开放语言模型。本点评依据 2026 年 12 月 26 日读取的 App Store 页面、官网、模型页面、使用条款和隐私政策；PromptQuorum 没有安装或运行该应用。',
    metaDescription: '适用于 iPhone、iPad 和 Mac 的本地 AI 文档应用 Mortise 一次性 $4.99，但 iPhone 和 iPad 需要 iOS 26。含所用模型与数据流向说明。',
    twitterDescription: '适用于 iPhone、iPad 和 Mac 的本地 AI 文档应用 Mortise 一次性 $4.99，但 iPhone 和 iPad 需要 iOS 26。含所用模型与数据流向说明。',
    audience: '想知道 Mortise 能否在自己设备上运行、一次性价格包含什么、哪些数据可能离开设备，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mortise 点评',
    targetKeywords: [
      'mortise 点评',
      'mortise 应用',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone 本地 AI',
      'mortiseapp.com',
      'mortise 文档对话',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise（版本 1.32.1，2026 年 12 月 14 日更新）是适用于 iPhone、iPad 和 Mac 的本地 AI 应用，美国 App Store 一次性 $4.99，iPhone 和 iPad 需要 iOS 或 iPadOS 26。** 据开发者介绍，应用内置一个小模型，不向自家服务器发送任何内容；本文所述均为开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Mortise 能在我的 iPhone 上运行吗？',
        answer: '只有运行 iOS 26 或更高版本（iPad 为 iPadOS 26 或更高）才行，App Store 页面有此要求。Mac 需要 macOS 14 或更高以及 Apple M1 或更新的芯片，开发者也说明需要 Apple 芯片。',
        bullets: [
          '价格：美国 App Store 一次性 $4.99，据官网支持家人共享，最多六人。',
          '据开发者介绍，内置的 LFM3 1.7B 模型在能容纳它的设备上可离线运行，其他模型需下载。',
          '据开发者介绍，文档（PDF、Word、PowerPoint、Excel、CSV）在设备上建立索引。',
          '有六种可选或由你触发的情形可能让数据离开设备，隐私政策逐一列出。',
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
        label: '安装 Mortise 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mortise 是什么？',
        anchor: 'what-is-mortise',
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
            text: 'Mortise 是一款一次性买断的应用，无需账号即可在 iPhone、iPad 或 Mac 上运行开放语言模型和文档对话。',
          },
          {
            type: 'plain-terms',
            text: '据开发者介绍，你在 App Store 买断一次，与内置模型聊天或下载其他模型，并附上文件对其提问。',
          },
        ],
        items: [
          '维护情况：据 Apple 查询数据，版本 1.32.1 于 2026 年 12 月 14 日更新，首次发布于 2026 年 9 月 10 日；不触发项目停更警告。',
          '系统要求：iPhone 和 iPad 需要 iOS 26.0 或 iPadOS 26.0；Mac 需要 macOS 14.0 和 M1 或更新的芯片。',
          '模型：据开发者的模型页面，有 13 个精选开放模型，内置 LFM3 1.7B。',
          '开发者：Exception To Policy，位于华盛顿州西雅图，条款适用美国华盛顿州法律。',
          '依据：2026 年 12 月 26 日读取的 App Store 页面、官网、模型、条款和隐私页面，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Mortise。以下关于速度、质量、隐私和模型评级的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Mortise 之前',
        content: '**Mortise 在 iPhone 和 iPad 上需要 iOS 或 iPadOS 26，而且模型较小；购买前请确认你的设备和预期。**',
        items: [
          '官网没有突出的信息：[App Store 页面](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148)要求 iPhone 和 iPad 运行 iOS 26.0 或 iPadOS 26.0，而[首页](https://www.mortiseapp.com/)主打一次性买断，只在 FAQ 中提到 iOS 26 的要求。',
          '已知限制：据开发者介绍，这些模型比最大的云端模型小，可能自信地出错，且不做过滤；[使用条款](https://www.mortiseapp.com/terms/)称输出不构成专业建议。',
          '注意：[隐私政策](https://www.mortiseapp.com/privacy/)列出六种数据可能离开设备的情形，包括从 Hugging Face 下载模型、查询 Wikipedia 和 Wikidata、打开网页以及通过邮件发送的报告；查询和打开页面默认关闭。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)或[Private LLM](/zh/power-local-llm/private-llm-review)。',
          '本页补充的内容：系统要求、价格和数据流向集中在一处。',
        ],
        note: '2026 年 12 月 26 日读取；PromptQuorum 没有安装或测试 Mortise。',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'Mortise 是什么？',
        content: [
          '**Mortise 是适用于 iPhone、iPad 和 Mac 的本地 AI 应用，据开发者介绍，它在设备上运行开放语言模型，并针对你自己的文件回答问题且注明来源。** 开发者描述了一个内置模型、13 个可下载模型的目录、可搜索的文档库、可选的照片和录音输入、语音朗读回复，以及你自己设备之间的可选同步。',
          '发布者是 Exception To Policy，[隐私政策](https://www.mortiseapp.com/privacy/)将其置于华盛顿州西雅图，[使用条款](https://www.mortiseapp.com/terms/)指定适用美国华盛顿州法律。所读来源未链接源代码仓库。[模型页面](https://www.mortiseapp.com/models/)用开发者自己运行的 72 项任务测试为每个模型评级。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mortise 通过 App Store 安装，一次购买即可用于 iPhone、iPad 和 Mac。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 Mortise](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148)：iOS 26.0 或更高，iPadOS 26.0 或更高',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面：macOS 14.0 或更高，Apple M1 或更新的芯片',
          },
          {
            '选项': '价格',
            '获取方式': '美国 App Store 一次性 $4.99；家人共享以官网说明为准',
          },
          {
            '选项': '官网',
            '获取方式': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            '选项': '模型目录',
            '获取方式': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            '选项': '支持',
            '获取方式': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: '审阅版本：1.32.1，据 Apple 的[查询数据](https://itunes.apple.com/lookup?id=6802067148)于 2026 年 12 月 14 日更新，是核查时上游的最新更新。同一数据显示应用约 1.07 GB。PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**系统下限由 App Store 页面规定；各模型所需内存列在开发者的模型页面上。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '来源所述': 'iOS 26.0 或更高',
          },
          {
            '项目': 'iPad',
            '来源所述': 'iPadOS 26.0 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 14.0 或更高，Apple M1 或更新的芯片',
          },
          {
            '项目': '内置模型',
            '来源所述': 'LFM3 1.7B；据开发者称适配大多数 iPhone',
          },
          {
            '项目': '其他模型',
            '来源所述': '从 Hugging Face 下载；大小和内存见模型页面',
          },
          {
            '项目': 'iPhone 和 iPad 内存',
            '来源所述': '模型页面提到每个应用约 5 GB 的预算',
          },
        ],
        note: '据商店文字，在 iPhone 和 iPad 上，除非允许蜂窝数据，大型下载会等待 Wi-Fi。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面、官网、模型页面或隐私政策，均未经测试。**',
        ],
        items: [
          '**文档。** PDF、Word、PowerPoint、Excel、CSV 和 TSV 在设备上建立索引，回答会标明页码或幻灯片，扫描页由 Apple 的 Vision 框架读取。',
          '**知识库。** 把文件归入文库，对全部文件提问，并用“Find in files”列出提到某个短语的所有文件。',
          '**电子表格。** 据开发者介绍，数字取自表格本身，而不是由模型估算。',
          '**模型。** 来自 Qwen、Liquid AI、SmolLM、NVIDIA、Mistral AI 和 Microsoft 的 13 个精选开放模型，多数为 Apache 2.0 或 MIT，可在对话中途切换。',
          '**照片和录音。** 可选的设备端模型 LFM3 Omni 可读取你添加的照片或录音。',
          '**设备同步。** 默认关闭；通过局域网配对你自己的设备，中间没有服务器。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 2026 年 11 月 2 日更新的隐私政策，Mortise 不收集任何数据，没有账号、分析或广告，对话和文档存放在设备上加密的数据库中。** 政策恰好列出六种数据可能离开设备的情形：从 Hugging Face 下载模型、查询 Wikipedia 和 Wikidata、打开你发送的链接、让模型打开网页、通过邮件发送的报告，以及局域网内的设备同步。',
          '查询、链接和页面打开的开关默认关闭，被访问的网站能看到你的 IP 地址。据政策，这些路径上应用没有自己的服务器。开发者还说明 Mortise 不过滤模型输出。',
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
          '**近年 iPhone、iPad 和 Mac 的用户**，想要一款买断一次、可对自己文档提问的本地 AI 应用。',
          '**不喜欢订阅和账号的人**，并且接受紧凑的模型。',
          '**家庭用户**，据官网可通过家人共享共用一次购买。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度与质量。** PromptQuorum 没有运行任务；模型评级来自开发者自己的 72 项任务测试。',
          '**隐私说法。** “无服务器”和加密的说法没有用流量或代码核实。',
          '**旧设备。** 据页面，低于 iOS 26 或 iPadOS 26 的 iPhone 和 iPad 无法安装。',
          '**源代码。** 未链接任何源代码仓库。',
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
        note: '竞品信息变化频繁，请在各应用自己的页面确认价格和平台。没有任何一款与 Mortise 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Mortise 有订阅吗？',
            a: '据开发者介绍没有：一次购买即可用于 iPhone、iPad 和 Mac，更新已包含，也没有按消息计费。美国价格为 $4.99。',
          },
          {
            q: 'Mortise 能离线使用吗？',
            a: '据开发者介绍，内置的 LFM3 1.7B 模型在能容纳它的设备上可离线运行；其他模型需先下载。PromptQuorum 没有测试这一点。',
          },
          {
            q: '旧 iPhone 能用 Mortise 吗？',
            a: '只有能运行 iOS 26 或更高版本才行，因为 App Store 页面要求 iPhone 使用 iOS 26.0。',
          },
          {
            q: 'Mortise 是谁做的？',
            a: 'Exception To Policy，隐私政策将其置于华盛顿州西雅图；条款适用美国华盛顿州法律。',
          },
          {
            q: 'Mortise 的最新版本是什么？',
            a: '据 Apple 查询数据，是 2026 年 12 月 14 日更新的 1.32.1 版，核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Mortise 是一款买断制应用，据开发者介绍，它运行 13 个精选开放模型，无需账号即可在 iPhone、iPad 和 Mac 上回答关于你文档的问题。但 iPhone 和 iPad 需要 iOS 或 iPadOS 26，模型较为紧凑，模型评级来自开发者自己的测试，其隐私和离线说法在此也未经测试。请先确认系统版本，再用不敏感的文件试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Mortise](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148) — 页面、价格和系统要求，2026 年 12 月 26 日核查。',
          '[Mortise 官网](https://www.mortiseapp.com/) — 产品简介和 FAQ。',
          '[Mortise 隐私政策](https://www.mortiseapp.com/privacy/) — 2026 年 11 月 2 日更新。',
          '[Mortise 使用条款](https://www.mortiseapp.com/terms/) — 2026 年 7 月 22 日更新。',
          '[Mortise 模型目录](https://www.mortiseapp.com/models/) — 开发者的模型列表及其自评。',
          '[Apple 的 Mortise 查询数据](https://itunes.apple.com/lookup?id=6802067148) — 版本 1.32.1 及其发布日期。',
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
    title: 'Mortise 리뷰: iPhone·iPad는 iOS 26 필요',
    seoTitle: 'Mortise 리뷰: iPhone·iPad는 iOS 26 필요',
    intro: 'Mortise는 개발사에 따르면 계정과 자체 서버 없이 오픈 언어 모델을 기기에서 실행하는 iPhone·iPad·Mac용 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 공식 사이트, 모델 페이지, 이용약관, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'iPhone·iPad·Mac용 로컬 AI 문서 앱 Mortise는 한 번 결제 ₩7,700이지만 iPhone과 iPad에서는 iOS 26이 필요합니다. 모델과 데이터 흐름을 정리했습니다.',
    twitterDescription: 'iPhone·iPad·Mac용 로컬 AI 문서 앱 Mortise는 한 번 결제 ₩7,700이지만 iPhone과 iPad에서는 iOS 26이 필요합니다. 모델과 데이터 흐름을 정리했습니다.',
    audience: 'Mortise가 내 기기에서 동작하는지, 일회성 가격에 무엇이 포함되는지, 기기 밖으로 나갈 수 있는 데이터, 출처로 확인되지 않은 주장을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mortise 리뷰',
    targetKeywords: [
      'mortise 리뷰',
      'mortise 앱',
      'mortise private on-device ai',
      'mortise ios 26',
      'mortise iphone 로컬 AI',
      'mortiseapp.com',
      'mortise 문서 채팅',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Mortise(버전 1.32.1, 2026년 12월 14일 업데이트)는 한국 App Store에서 한 번 결제 ₩7,700인 iPhone·iPad·Mac용 로컬 AI 앱이며, iPhone과 iPad에서는 iOS 또는 iPadOS 26이 필요합니다.** 개발사에 따르면 작은 모델이 내장되어 있고 자체 서버로는 아무것도 보내지 않으며, 여기 적은 내용은 모두 개발사 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mortise가 내 iPhone에서 동작하나요?',
        answer: 'iOS 26 이상이어야 하고 iPad는 iPadOS 26 이상이어야 하며, App Store 정보가 이를 요구합니다. Mac은 macOS 14 이상과 Apple M1 칩 이상이 필요하고, 개발사도 Apple silicon이 필수라고 밝힙니다.',
        bullets: [
          '가격: 한국 App Store에서 한 번 결제 ₩7,700이며, 공식 사이트에 따르면 가족 공유로 최대 6명까지 쓸 수 있습니다.',
          '개발사에 따르면 내장 LFM3 1.7B 모델은 맞는 기기에서 오프라인으로 동작하고 다른 모델은 다운로드합니다.',
          '개발사에 따르면 문서(PDF, Word, PowerPoint, Excel, CSV)는 기기에서 색인됩니다.',
          '데이터가 기기 밖으로 나갈 수 있는 선택적 또는 사용자 실행 경우가 6가지이며 개인정보 처리방침에 나열되어 있습니다.',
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
        label: 'Mortise 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Mortise란?',
        anchor: 'what-is-mortise',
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
            text: 'Mortise는 계정 없이 오픈 언어 모델과 문서 채팅을 iPhone, iPad, Mac에서 실행하는 한 번 결제 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 한 번 구매해 내장 모델과 대화하거나 다른 모델을 내려받고, 파일을 첨부해 질문할 수 있다고 개발사는 설명합니다.',
          },
        ],
        items: [
          '유지보수: Apple 조회 데이터에 따르면 버전 1.32.1은 2026년 12월 14일에 업데이트되었고 최초 출시는 2026년 9월 10일입니다. 방치 프로젝트 경고는 적용되지 않습니다.',
          '필요 사양: iPhone과 iPad는 iOS 26.0 또는 iPadOS 26.0, Mac은 macOS 14.0과 M1 칩 이상입니다.',
          '모델: 개발사의 모델 페이지에 따르면 LFM3 1.7B 내장을 포함한 엄선된 오픈 모델 13개입니다.',
          '개발사: 워싱턴주 시애틀의 Exception To Policy이며 이용약관은 미국 워싱턴주 법을 따릅니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 정보, 공식 사이트, 모델·약관·개인정보 페이지이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Mortise를 설치, 실행, 측정하지 않았습니다. 속도, 품질, 개인정보와 아래의 모델 평가는 개발사의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mortise 설치 전에 확인할 점',
        content: '**Mortise는 iPhone과 iPad에서 iOS 또는 iPadOS 26이 필요하고 모델도 작습니다. 구매 전에 기기와 기대치를 확인하세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [App Store 정보](https://apps.apple.com/kr/app/mortise-private-on-device-ai/id6802067148)는 iPhone과 iPad에 iOS 26.0 또는 iPadOS 26.0을 요구하지만, [홈페이지](https://www.mortiseapp.com/)는 한 번 결제를 앞세우고 iOS 26 요건은 FAQ에만 적고 있습니다.',
          '알려진 제한: 개발사에 따르면 모델은 가장 큰 클라우드 모델보다 작고 자신 있게 틀릴 수 있으며 필터링되지 않습니다. [이용약관](https://www.mortiseapp.com/terms/)은 출력이 전문적 조언이 아니라고 밝힙니다.',
          '주의: [개인정보 처리방침](https://www.mortiseapp.com/privacy/)은 데이터가 기기 밖으로 나갈 수 있는 6가지 경우를 나열합니다. Hugging Face의 모델 다운로드, Wikipedia와 Wikidata 조회, 열린 웹 페이지, 이메일로 보내는 보고서 등이며, 조회와 페이지 열기는 기본값이 꺼짐입니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review).',
          '이 페이지가 더하는 것: 필요 사양, 가격, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Mortise를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mortise',
        title: 'Mortise란?',
        content: [
          '**Mortise는 개발사에 따르면 오픈 언어 모델을 기기에서 실행하고 내 파일에 대한 질문에 출처를 달아 답하는 iPhone·iPad·Mac용 로컬 AI 앱입니다.** 개발사는 내장 모델, 내려받을 수 있는 13개 모델 카탈로그, 검색 가능한 문서 라이브러리, 선택적 사진·녹음 입력, 답변 읽어 주기, 내 기기 간 선택적 동기화를 설명합니다.',
          '게시자는 Exception To Policy이며 [개인정보 처리방침](https://www.mortiseapp.com/privacy/)은 워싱턴주 시애틀로 밝히고 [이용약관](https://www.mortiseapp.com/terms/)은 미국 워싱턴주 법을 지정합니다. 확인한 출처에는 소스 코드 저장소 링크가 없습니다. [모델 페이지](https://www.mortiseapp.com/models/)는 개발사가 직접 수행한 72개 과제 테스트로 각 모델을 평가합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Mortise는 App Store에서 설치하며, 한 번 구매로 iPhone, iPad, Mac 모두에서 쓸 수 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store의 Mortise](https://apps.apple.com/kr/app/mortise-private-on-device-ai/id6802067148): iOS 26.0 이상, iPadOS 26.0 이상',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 페이지: macOS 14.0 이상, Apple M1 칩 이상',
          },
          {
            '항목': '가격',
            '입수 방법': '한국 App Store에서 한 번 결제 ₩7,700. 가족 공유는 공식 사이트 기준',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[mortiseapp.com](https://www.mortiseapp.com/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[mortiseapp.com/privacy](https://www.mortiseapp.com/privacy/)',
          },
          {
            '항목': '모델 카탈로그',
            '입수 방법': '[mortiseapp.com/models](https://www.mortiseapp.com/models/)',
          },
          {
            '항목': '지원',
            '입수 방법': '[mortiseapp.com/support](https://www.mortiseapp.com/support/)',
          },
        ],
        note: '확인한 버전: 1.32.1. Apple [조회 데이터](https://itunes.apple.com/lookup?id=6802067148)에 따라 2026년 12월 14일에 업데이트되었으며, 확인 시점의 최신 공식 업데이트입니다. 같은 데이터에서 앱 크기는 약 1.07 GB입니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**운영체제 하한은 App Store 정보가 정하며, 필요한 메모리는 개발사 모델 페이지에 모델별로 나와 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '출처의 설명': 'iOS 26.0 이상',
          },
          {
            '항목': 'iPad',
            '출처의 설명': 'iPadOS 26.0 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상, Apple M1 칩 이상',
          },
          {
            '항목': '내장 모델',
            '출처의 설명': 'LFM3 1.7B. 개발사에 따르면 대부분의 iPhone에 맞음',
          },
          {
            '항목': '기타 모델',
            '출처의 설명': 'Hugging Face에서 다운로드. 크기와 메모리는 모델 페이지에 모델별로 기재',
          },
          {
            '항목': 'iPhone·iPad 메모리',
            '출처의 설명': '모델 페이지는 앱당 약 5 GB 한도를 언급',
          },
        ],
        note: '스토어 설명에 따르면 iPhone과 iPad에서 큰 다운로드는 셀룰러를 허용하지 않는 한 Wi-Fi를 기다립니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 정보, 공식 사이트, 모델 페이지, 개인정보 처리방침에서 나온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**문서.** PDF, Word, PowerPoint, Excel, CSV, TSV를 기기에서 색인하고 답변에 페이지나 슬라이드를 표시하며 스캔한 페이지는 Apple의 Vision 프레임워크로 읽습니다.',
          '**지식 베이스.** 파일을 라이브러리로 묶어 전체에 질문하고 “Find in files”로 특정 구절이 들어 있는 모든 파일을 나열합니다.',
          '**스프레드시트.** 개발사에 따르면 수치는 모델이 추정하지 않고 표에서 직접 읽습니다.',
          '**모델.** Qwen, Liquid AI, SmolLM, NVIDIA, Mistral AI, Microsoft의 엄선된 오픈 모델 13개로 대부분 Apache 2.0 또는 MIT이며 대화 중에 모델을 바꿀 수 있습니다.',
          '**사진과 녹음.** 선택적 기기 내 모델 LFM3 Omni가 추가한 사진이나 녹음을 읽습니다.',
          '**기기 동기화.** 기본값은 꺼짐이며 중간 서버 없이 로컬 네트워크에서 내 기기끼리 페어링합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 11월 2일 업데이트된 개인정보 처리방침에 따르면 Mortise는 아무것도 수집하지 않고 계정, 분석, 광고가 없으며 대화와 문서를 기기에서 암호화된 데이터베이스에 보관합니다.** 방침은 데이터가 기기 밖으로 나갈 수 있는 경우를 정확히 6가지로 나열합니다. Hugging Face의 모델 다운로드, Wikipedia와 Wikidata 조회, 사용자가 보낸 링크 열기, 모델의 페이지 열기, 이메일로 보내는 보고서, 로컬 네트워크의 기기 동기화입니다.',
          '조회, 링크, 페이지 열기 스위치는 기본값이 꺼짐이며 접속한 사이트는 IP 주소를 볼 수 있습니다. 방침에 따르면 이 경로에는 앱 자체 서버가 없습니다. 개발사는 또한 Mortise가 모델 출력을 필터링하지 않는다고 밝힙니다.',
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
          '**최신 iPhone, iPad, Mac 소유자**로, 내 문서에 질문할 수 있는 한 번 결제 로컬 AI 앱을 찾는 분.',
          '**구독과 계정을 피하고 싶은 분**으로, 컴팩트한 모델이면 충분한 분.',
          '**가족**으로, 공식 사이트에 따르면 가족 공유로 한 번의 구매를 함께 쓸 수 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 품질.** PromptQuorum은 작업을 실행하지 않았으며 모델 평가는 개발사가 직접 한 72개 과제 테스트에서 나온 것입니다.',
          '**개인정보 주장.** 서버 없음과 암호화 설명은 트래픽이나 코드로 확인하지 않았습니다.',
          '**오래된 기기.** App Store 정보에 따르면 iOS 26 또는 iPadOS 26 미만의 iPhone과 iPad에는 설치할 수 없습니다.',
          '**소스 코드.** 연결된 저장소가 없습니다.',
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
        note: '경쟁 앱 정보는 자주 바뀌므로 가격과 플랫폼은 각 앱의 스토어 페이지에서 확인하세요. 어느 것도 Mortise와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mortise에 구독이 있나요?',
            a: '개발사에 따르면 없습니다. 한 번 구매로 iPhone, iPad, Mac에서 쓸 수 있고 업데이트가 포함되며 메시지당 요금도 없습니다. 한국 App Store 가격은 ₩7,700입니다.',
          },
          {
            q: 'Mortise는 오프라인에서 되나요?',
            a: '개발사에 따르면 내장 LFM3 1.7B 모델은 맞는 기기에서 오프라인으로 동작하고 다른 모델은 먼저 다운로드해야 합니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: '오래된 iPhone에서 Mortise를 쓸 수 있나요?',
            a: 'iOS 26 이상을 실행할 수 있어야 합니다. App Store 정보가 iPhone에 iOS 26.0을 요구합니다.',
          },
          {
            q: 'Mortise는 누가 만드나요?',
            a: 'Exception To Policy이며 개인정보 처리방침은 워싱턴주 시애틀로 밝히고 이용약관은 미국 워싱턴주 법을 따릅니다.',
          },
          {
            q: 'Mortise의 최신 버전은?',
            a: 'Apple 조회 데이터 기준 2026년 12월 14일에 업데이트된 버전 1.32.1이며, 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mortise는 개발사에 따르면 엄선한 오픈 모델 13개를 실행하고 계정 없이 iPhone, iPad, Mac에서 내 문서에 대한 질문에 답하는 한 번 결제 앱입니다. 반면 iPhone과 iPad에는 iOS 또는 iPadOS 26이 필요하고, 모델은 작으며, 모델 평가는 개발사 자체 테스트에서 나왔고, 개인정보와 오프라인 주장은 여기서 테스트하지 않았습니다. 먼저 운영체제 버전을 확인하고 민감하지 않은 파일로 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Mortise](https://apps.apple.com/kr/app/mortise-private-on-device-ai/id6802067148) — 스토어 정보, 가격, 필요 사양(2026년 12월 26일 확인).',
          '[Mortise 공식 사이트](https://www.mortiseapp.com/) — 제품 개요와 FAQ.',
          '[Mortise 개인정보 처리방침](https://www.mortiseapp.com/privacy/) — 2026년 11월 2일 업데이트.',
          '[Mortise 이용약관](https://www.mortiseapp.com/terms/) — 2026년 7월 22일 업데이트.',
          '[Mortise 모델 카탈로그](https://www.mortiseapp.com/models/) — 개발사의 모델 목록과 자체 평가.',
          '[Mortise의 Apple 조회 데이터](https://itunes.apple.com/lookup?id=6802067148) — 버전 1.32.1과 출시일.',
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
