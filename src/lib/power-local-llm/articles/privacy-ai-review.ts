// Privacy AI Review: iPhone, iPad and Mac chat app for downloaded open models; one model free, the rest paid unlocks (FeatureAppPost)
// Slug: privacy-ai-review
// Companion to: locally-ai-review, pocket-ai-review, private-mind-review, kernelai-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6526463185 and the iTunes lookup API (version 4.2.6, currentVersionReleaseDate 2026-10-12, free with in-app purchases,
// iOS/iPadOS 17.0+, macOS 14.0+ on Apple M1 or later), privacyai.app (home, pricing, FAQ, about, terms, privacy policy last updated 17/08/2024; robots.txt allows these pages).
// Operator is an individual developer; neither the privacy policy nor the terms state a company country (terms only name Bolivian governing law, which does not count): no HQ flag.
// Currency: website prices are USD only; de/es/ja/pt/ko cite the local App Store price of PRO Monthly-Access (read 2026-12-26) and carry the canonical fallback note; fr carries the fallback note.
// geo-translation: APPLIED (8 locales). ja local example: Japan App Store price (¥140, PRO Monthly-Access); ko local example: Korea App Store price (￦3,300, PRO Monthly-Access).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://privacyai.app',
    nugget: {
      angle: 'paid model unlock',
      fact: 'Per its FAQ, Privacy AI comes with one model; all other models need a PRO subscription or a one-time purchase, and the website and the store list different prices.',
      sourceUrl: 'https://privacyai.app/frequently-asked-questions/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Privacy AI Review: One Model Free, the Rest Paid',
    seoTitle: 'Privacy AI Review: One Model Free, the Rest Paid',
    intro: 'Privacy AI is a chat app for iPhone, iPad and Mac that, per its maker, runs downloaded open models on the device. This review reflects its App Store listing, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Privacy AI, a local chat app for iPhone, iPad and Mac, includes one model; the rest need a subscription or a one-time purchase. Prices, policy date.',
    twitterDescription: 'Privacy AI, a local chat app for iPhone, iPad and Mac, includes one model; the rest need a subscription or a one-time purchase. Prices, policy date.',
    audience: 'iPhone, iPad and Mac owners who want to know what Privacy AI includes for free, what the other models cost, what leaves the device, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Privacy AI review',
    targetKeywords: [
      'privacy ai review',
      'privacy ai app',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai pro subscription',
      'privacy ai founders purchase',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI (version 4.2.6, updated 12 October 2026) is a chat app for iPhone, iPad and Mac that, per its website, comes with one language model; unlocking the others needs a subscription or a one-time purchase.** Every behavior described here is the maker’s own statement, because PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Is Privacy AI free?',
        answer: 'Only in part. Downloading the app is free and, per the maker’s FAQ, it comes with one model; access to all other models needs a PRO subscription or a one-time purchase. The store and the website show different price figures.',
        bullets: [
          'The US App Store lists in-app purchases, among them PRO Monthly-Access at $1.99 and PRO Yearly-Access at $19.99.',
          'The website’s pricing page shows $0.99 monthly, $9.99 yearly and a one-time Founders purchase at $14.99 described as a limited-time offer.',
          'The app runs on iPhone and iPad with iOS or iPadOS 17.0 or later, and on a Mac with macOS 14.0 or later and an Apple M1 chip or later.',
          'The privacy policy read is dated 17 August 2024, older than the 2026 app version.',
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
        label: 'Before You Install Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Privacy AI?',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI is a chat app for iPhone, iPad and Mac that, per its maker, runs downloaded open models on the device and collects no data.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, use the one included model, and pay through Apple if you want the other models; according to the maker, no data leaves the device.',
          },
        ],
        items: [
          'Maintenance: App Store version 4.2.6 is dated 12 October 2026, 75 days before this check, and the app was first released on 23 July 2024; the 90-day stale warning is not on yet.',
          'Price: free download with one model; the other models need a subscription or a one-time purchase, and the store and the website list different amounts.',
          'Platforms: iPhone and iPad (iOS or iPadOS 17.0 or later) and Mac (macOS 14.0 or later, Apple M1 or later), per the store.',
          'Maker: an individual developer; the policy and terms give no company country, so no company location is shown.',
          'Basis: App Store listing, website and privacy policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Privacy AI. Privacy, offline and quality statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Privacy AI',
        content: '**Privacy AI includes one model only, so check what the other models cost and how old the privacy policy is before you rely on it.**',
        items: [
          'What the store text does not lead with: per the [FAQ](https://privacyai.app/frequently-asked-questions/), the app “comes by default with one LLM” and all others need a subscription or one-time payment.',
          'Known limit: the website’s [pricing page](https://privacyai.app/our-pricing-plans/) shows $0.99 monthly, $9.99 yearly and $14.99 one-time, while the US store lists PRO Monthly-Access at $1.99 and PRO Yearly-Access at $19.99, so confirm the price in the purchase dialog.',
          'Be careful: the [privacy policy](https://privacyai.app/privacypolicy/) is dated 17 August 2024, and the store rates the app 17+ (profanity or crude humor) while the policy says 13+.',
          'Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [Pocket AI](/power-local-llm/pocket-ai-review), [Private Mind](/power-local-llm/private-mind-review) or [KernelAI](/power-local-llm/kernelai-review).',
          'What this page adds: the paid model unlock, the conflicting price figures and the policy date in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Privacy AI.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'What Is Privacy AI?',
        content: [
          '**Privacy AI is a chat app that, per its maker, downloads open language models and runs them on the iPhone, iPad or Mac itself.** The website names LLaMA, Mistral, Phi3, StableLM and Gemma2 as examples, says the app shows only the models that can run on your device, and lets you set sampling temperature, system prompt and Top-p. PromptQuorum has not seen the current in-app model list.',
          'It is sold on the [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) by an individual developer and described on [privacyai.app](https://privacyai.app). The maker’s [about page](https://privacyai.app/about/) says there are no cloud servers and no data collection, and that one purchase works across your devices. No source code repository was found.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Privacy AI is installed from the App Store; no other download is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone, iPad, Mac',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            Option: 'Website',
            'How to get it': '[privacyai.app](https://privacyai.app)',
          },
          {
            Option: 'Pricing page',
            'How to get it': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            Option: 'Price on the US App Store',
            'How to get it': 'Free download; in-app purchases from $1.99 per the listing',
          },
        ],
        note: 'Version reviewed: 4.2.6, dated 12 October 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The app is about 1 GB per the listing, before any extra model. The store also lists a visionOS version; this review does not cover it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Privacy AI needs iOS or iPadOS 17.0 or later, or macOS 14.0 or later on a Mac with an Apple M1 chip or later.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 17.0 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later, Apple M1 chip or later',
          },
          {
            Item: 'Models',
            'What the sources say': 'Shown only if they can run on your device, per the maker; one included',
          },
          {
            Item: 'Storage',
            'What the sources say': 'The app is about 1 GB, plus each model you download',
          },
          {
            Item: 'Subscription',
            'What the sources say': 'PRO subscription or one-time purchase unlocks the other models; Family Sharing per the maker',
          },
          {
            Item: 'Languages',
            'What the sources say': 'English and Spanish per the store listing',
          },
        ],
        note: 'No speed, memory or battery figures were found, so performance on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing or the maker’s website; none has been tested.**',
        ],
        items: [
          '**Local chat.** Chat with downloaded open models without an internet connection once a model is on the device, per the FAQ.',
          '**Model choice.** A list of open models that depends on the device; the website names LLaMA, Mistral, Phi3, StableLM and Gemma2.',
          '**Settings.** Sampling temperature, system prompt and Top-p value can be changed, per the website.',
          '**One purchase, all devices.** The unlock applies on all compatible devices, and the subscription supports Family Sharing, per the FAQ.',
          '**Privacy screen.** The 4.2.6 release notes say a privacy screen hides your data in the app switcher.',
          '**No account.** The policy says no account or registration is needed.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, dated 17 August 2024, Privacy AI collects no data, needs no account, handles payment only through the App Store and names Lottie, an animation library, as its only third-party component.** The App Store privacy label reads “Data Not Collected”, and the maker says no data leaves the device.',
          'The sources read do not say where model files are downloaded from, so the download step is the part of the data flow they leave open. The policy says the app is for users aged 13 and above, while the store lists 17+. The policy is older than the 2026 app version, so it may not describe everything the current version does.',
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
          '**iPhone, iPad or Mac owners who want a simple chat app** for downloaded open models and are fine with paying for more than one model.',
          '**People who value one purchase across devices,** since the maker says the unlock applies on all compatible devices.',
          '**Users who want a free app with no purchase at all** should compare the alternatives below first, because only one model is included.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Privacy statements.** The no-collection and on-device claims were not checked against network traffic, and the policy predates the current version.',
          '**Model sources and list.** Where models are downloaded from and which models are offered today were not confirmed.',
          '**Prices.** The store and website figures differ; the price in the purchase dialog decides.',
          '**Speed and quality.** No figures were found and none was measured.',
          '**Maker identity.** The seller is an individual developer; the policy gives no address, and no imprint was found.',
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
            'Key difference': 'Runs open models on the device via MLX, no in-app purchases listed when reviewed',
          },
          {
            App: '[Pocket AI](/power-local-llm/pocket-ai-review)',
            Platforms: 'iPhone',
            'Price / license': 'Free tier / closed source',
            'Key difference': 'Local chat app for iOS with a free tier and a model catalogue',
          },
          {
            App: '[Private Mind](/power-local-llm/private-mind-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat app with on-device document questions',
          },
          {
            App: '[KernelAI](/power-local-llm/kernelai-review)',
            Platforms: 'iPhone, iPad, Android',
            'Price / license': 'Free / closed source',
            'Key difference': 'Chat app that downloads open models and runs them on the phone',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Privacy AI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Privacy AI free?',
            a: 'The download is free, and per the maker one model is included. Other models need a PRO subscription or a one-time purchase; the US store lists in-app purchases from $1.99, while the website shows lower monthly and yearly prices.',
          },
          {
            q: 'Does Privacy AI collect my data?',
            a: 'The maker says no: its policy says it collects no data and needs no account, and the store label reads Data Not Collected. PromptQuorum has not verified this, and the policy is dated 17 August 2024.',
          },
          {
            q: 'Which devices does Privacy AI run on?',
            a: 'iPhone and iPad with iOS or iPadOS 17.0 or later, and a Mac with macOS 14.0 or later and an Apple M1 chip or later, per the store listing. The app shows only models that can run on your device, per the maker.',
          },
          {
            q: 'Can I share the subscription with my family?',
            a: 'Per the maker’s FAQ, the subscription supports Family Sharing. The store says some in-app purchases may be shareable with a family group.',
          },
          {
            q: 'What is the latest version of Privacy AI?',
            a: 'The App Store lists version 4.2.6, dated 12 October 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Privacy AI is a chat app for iPhone, iPad and Mac that, per its maker, runs downloaded open models on the device and collects no data. Against that, only one model is included, the store and the website show different prices, the privacy policy is dated 17 August 2024, no source code repository was found, no source for the model downloads was found, and none of its privacy or quality claims was tested here. The last update is 75 days old. Try the included model first and check the price in the purchase dialog before you pay.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Privacy AI on the App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) — version 4.2.6, in-app purchases, requirements and release notes, checked 26 December 2026.',
          '[Privacy AI website](https://privacyai.app) — product summary, checked 26 December 2026.',
          '[Privacy AI pricing page](https://privacyai.app/our-pricing-plans/) — plan prices and FAQ, checked 26 December 2026.',
          '[Privacy AI FAQ](https://privacyai.app/frequently-asked-questions/) — models, devices and Family Sharing.',
          '[Privacy AI privacy policy](https://privacyai.app/privacypolicy/) — last updated 17 August 2024.',
          '[Privacy AI terms and conditions](https://privacyai.app/terms-and-conditions/) — payments and liability.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a free app for open models on iPhone, iPad and Mac.',
          '[Pocket AI Review](/power-local-llm/pocket-ai-review) — a local chat app for iOS.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.',
          '[KernelAI Review](/power-local-llm/kernelai-review) — a chat app that runs open models on the phone.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Privacy AI Review: One Model Free, the Rest Paid',
      description: 'Privacy AI review: local chat app for iPhone, iPad and Mac. One model included, paid unlock for the rest, conflicting prices, 2024 privacy policy and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/privacy-ai-review',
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
        audienceType: 'iPhone, iPad and Mac owners evaluating a chat app that runs downloaded open models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Privacy AI',
          url: 'https://privacyai.app',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS, iPadOS, macOS',
          softwareVersion: '4.2.6',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/privacy-ai-review',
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
          name: 'Privacy AI Review',
          item: 'https://www.promptquorum.com/power-local-llm/privacy-ai-review',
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
    title: 'Privacy-AI-Rezension: Ein Modell gratis, der Rest kostet',
    seoTitle: 'Privacy-AI-Rezension: Ein Modell gratis, der Rest kostet',
    intro: 'Privacy AI ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller heruntergeladene offene Modelle auf dem Gerät ausführt. Diese Rezension beruht auf dem App-Store-Eintrag, der Website und der Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Privacy AI, lokale Chat-App für iPhone, iPad und Mac, enthält ein Modell; die übrigen brauchen ein Abo oder einen Einmalkauf. Preise, Stand der Erklärung.',
    twitterDescription: 'Privacy AI, lokale Chat-App für iPhone, iPad und Mac, enthält ein Modell; die übrigen brauchen ein Abo oder einen Einmalkauf. Preise, Stand der Erklärung.',
    audience: 'Besitzer von iPhone, iPad und Mac, die wissen wollen, was Privacy AI gratis enthält, was die weiteren Modelle kosten, was das Gerät verlässt und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Privacy AI Rezension',
    targetKeywords: [
      'privacy ai rezension',
      'privacy ai app',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai pro abo',
      'privacy ai founders kauf',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI (Version 4.2.6, aktualisiert am 12. Oktober 2026) ist eine Chat-App für iPhone, iPad und Mac, die laut Website mit einem Sprachmodell kommt; für die anderen braucht es ein Abo oder einen Einmalkauf.** Alles hier Beschriebene ist die Aussage des Herstellers, denn PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Ist Privacy AI kostenlos?',
        answer: 'Nur teilweise. Der Download der App ist kostenlos und enthält laut FAQ des Herstellers ein Modell; Zugang zu allen weiteren Modellen braucht ein PRO-Abo oder einen Einmalkauf. Store und Website nennen unterschiedliche Preise.',
        bullets: [
          'Der deutsche App Store listet unter den In-App-Käufen PRO Monthly-Access für 1,49 €.',
          'Die Preisseite der Website nennt $0.99 pro Monat, $9.99 pro Jahr und einen einmaligen Founders-Kauf für $14.99 als zeitlich begrenztes Angebot.',
          'Die App läuft auf iPhone und iPad mit iOS oder iPadOS 17.0 oder neuer sowie auf einem Mac mit macOS 14.0 oder neuer und Apple-M1-Chip oder neuer.',
          'Die gelesene Datenschutzerklärung ist auf den 17. August 2024 datiert und damit älter als die App-Version von 2026.',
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
        label: 'Vor der Installation von Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Privacy AI?',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller heruntergeladene offene Modelle auf dem Gerät ausführt und keine Daten erhebt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, nutzen das enthaltene Modell und zahlen über Apple, wenn Sie die weiteren Modelle wollen; laut Hersteller verlassen keine Daten das Gerät.',
          },
        ],
        items: [
          'Pflege: Die App-Store-Version 4.2.6 stammt vom 12. Oktober 2026, 75 Tage vor dieser Prüfung; die App erschien erstmals am 23. Juli 2024. Die 90-Tage-Warnung ist noch nicht aktiv.',
          'Preis: kostenloser Download mit einem Modell; die übrigen brauchen ein Abo oder einen Einmalkauf, und Store und Website nennen unterschiedliche Beträge.',
          'Plattformen: iPhone und iPad (iOS oder iPadOS 17.0 oder neuer) sowie Mac (macOS 14.0 oder neuer, Apple M1 oder neuer) laut Store.',
          'Hersteller: ein einzelner Entwickler; Erklärung und Bedingungen nennen kein Firmenland, daher wird kein Firmensitz angezeigt.',
          'Grundlage: App-Store-Eintrag, Website und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Privacy AI weder installiert noch ausgeführt oder gemessen. Aussagen zu Datenschutz, Offline-Betrieb und Qualität unten stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Privacy AI',
        content: '**Privacy AI enthält nur ein Modell; prüfen Sie, was die anderen kosten und wie alt die Datenschutzerklärung ist, bevor Sie sich darauf verlassen.**',
        items: [
          'Was der Store-Text nicht voranstellt: Laut [FAQ](https://privacyai.app/frequently-asked-questions/) kommt die App „standardmäßig mit einem LLM“, alle weiteren brauchen ein Abo oder eine Einmalzahlung.',
          'Bekannte Grenze: Die [Preisseite](https://privacyai.app/our-pricing-plans/) der Website nennt $0.99 monatlich, $9.99 jährlich und $14.99 einmalig, während der deutsche Store PRO Monthly-Access für 1,49 € listet; prüfen Sie den Preis daher im Kaufdialog.',
          'Vorsicht: Die [Datenschutzerklärung](https://privacyai.app/privacypolicy/) trägt das Datum 17. August 2024, und der Store stuft die App ab 17 ein (Kraftausdrücke oder derber Humor), während die Erklärung ab 13 sagt.',
          'Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [Pocket AI](/de/power-local-llm/pocket-ai-review), [Private Mind](/de/power-local-llm/private-mind-review) oder [KernelAI](/de/power-local-llm/kernelai-review).',
          'Was diese Seite ergänzt: die bezahlte Modellfreischaltung, die widersprüchlichen Preisangaben und das Datum der Erklärung an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Privacy AI weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'Was ist Privacy AI?',
        content: [
          '**Privacy AI ist eine Chat-App, die laut Hersteller offene Sprachmodelle herunterlädt und auf dem iPhone, iPad oder Mac selbst ausführt.** Die Website nennt LLaMA, Mistral, Phi3, StableLM und Gemma2 als Beispiele, sagt, die App zeige nur Modelle, die auf Ihrem Gerät laufen können, und erlaubt, Sampling-Temperatur, Systemprompt und Top-p einzustellen. Die aktuelle Modellliste in der App hat PromptQuorum nicht gesehen.',
          'Verkauft wird die App im [App Store](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185) von einem einzelnen Entwickler und auf [privacyai.app](https://privacyai.app) beschrieben. Die [Über-uns-Seite](https://privacyai.app/about/) des Herstellers sagt, es gebe keine Cloud-Server und keine Datenerhebung, und ein Kauf gelte auf allen Ihren Geräten. Ein Quellcode-Repository wurde nicht gefunden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Privacy AI wird aus dem App Store installiert; einen anderen Download gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone, iPad, Mac',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[privacyai.app](https://privacyai.app)',
          },
          {
            Option: 'Preisseite',
            'So erhalten Sie sie': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            Option: 'Preis im deutschen App Store',
            'So erhalten Sie sie': 'Kostenloser Download; In-App-Käufe laut Eintrag ab 1,49 €',
          },
        ],
        note: 'Geprüfte Version: 4.2.6, laut App-Store-Abfrage vom 12. Oktober 2026; das ist zum Zeitpunkt der Prüfung das letzte Update des Herstellers. Die App ist laut Eintrag rund 1 GB groß, vor jedem zusätzlichen Modell. Der Store nennt auch eine visionOS-Version; diese Rezension behandelt sie nicht. Preise der Website in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Privacy AI braucht iOS oder iPadOS 17.0 oder neuer, oder macOS 14.0 oder neuer auf einem Mac mit Apple-M1-Chip oder neuer.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Was die Quellen sagen': 'iOS oder iPadOS 17.0 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 14.0 oder neuer, Apple-M1-Chip oder neuer',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Laut Hersteller nur angezeigt, wenn sie auf Ihrem Gerät laufen; eines enthalten',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Die App ist rund 1 GB groß, dazu jedes heruntergeladene Modell',
          },
          {
            Punkt: 'Abo',
            'Was die Quellen sagen': 'PRO-Abo oder Einmalkauf schaltet die anderen Modelle frei; Familienfreigabe laut Hersteller',
          },
          {
            Punkt: 'Sprachen',
            'Was die Quellen sagen': 'Englisch und Spanisch laut Store-Eintrag',
          },
        ],
        note: 'Es wurden keine Angaben zu Tempo, Speicher oder Akku gefunden; die Leistung auf Ihrem Gerät ist unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus dem Eintrag oder von der Website des Herstellers; nichts davon wurde getestet.**',
        ],
        items: [
          '**Lokaler Chat.** Laut FAQ lässt sich mit heruntergeladenen offenen Modellen ohne Internetverbindung chatten, sobald ein Modell auf dem Gerät ist.',
          '**Modellauswahl.** Eine geräteabhängige Liste offener Modelle; die Website nennt LLaMA, Mistral, Phi3, StableLM und Gemma2.',
          '**Einstellungen.** Sampling-Temperatur, Systemprompt und Top-p-Wert lassen sich laut Website ändern.',
          '**Ein Kauf, alle Geräte.** Laut FAQ gilt die Freischaltung auf allen kompatiblen Geräten, und das Abo unterstützt die Familienfreigabe.',
          '**Sichtschutz.** Laut Versionshinweisen zu 4.2.6 verbirgt ein Datenschutz-Bildschirm Ihre Daten in der App-Umschaltung.',
          '**Kein Konto.** Laut Erklärung ist weder Konto noch Registrierung nötig.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung vom 17. August 2024 erhebt Privacy AI keine Daten, braucht kein Konto, wickelt Zahlungen nur über den App Store ab und nennt Lottie, eine Animationsbibliothek, als einzige Drittkomponente.** Das Datenschutzetikett im App Store lautet „Daten nicht erhoben“, und der Hersteller sagt, keine Daten verließen das Gerät.',
          'Wo die Modelldateien heruntergeladen werden, sagen die gelesenen Quellen nicht; der Download-Schritt bleibt daher im Datenfluss offen. Die Erklärung nennt die App für Nutzer ab 13 Jahren, der Store dagegen ab 17. Die Erklärung ist älter als die App-Version von 2026 und beschreibt womöglich nicht alles, was die aktuelle Version tut.',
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
          '**Besitzer von iPhone, iPad oder Mac, die eine einfache Chat-App** für heruntergeladene offene Modelle wollen und bereit sind, für mehr als ein Modell zu zahlen.',
          '**Menschen, denen ein Kauf für alle Geräte wichtig ist,** denn laut Hersteller gilt die Freischaltung auf allen kompatiblen Geräten.',
          '**Wer eine App ganz ohne Kauf will,** sollte zuerst die Alternativen unten vergleichen, denn enthalten ist nur ein Modell.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Datenschutzaussagen.** Die Aussagen zu fehlender Datenerhebung und Betrieb auf dem Gerät wurden nicht am Netzwerkverkehr geprüft, und die Erklärung ist älter als die aktuelle Version.',
          '**Modellquellen und -liste.** Woher die Modelle kommen und welche heute angeboten werden, wurde nicht bestätigt.',
          '**Preise.** Store und Website nennen unterschiedliche Beträge; maßgeblich ist der Preis im Kaufdialog.',
          '**Tempo und Qualität.** Es wurden keine Angaben gefunden und nichts gemessen.',
          '**Identität des Herstellers.** Verkäufer ist ein einzelner Entwickler; die Erklärung nennt keine Adresse, ein Impressum fanden wir nicht.',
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Führt offene Modelle über MLX auf dem Gerät aus, bei der Prüfung keine In-App-Käufe gelistet',
          },
          {
            App: '[Pocket AI](/de/power-local-llm/pocket-ai-review)',
            Plattformen: 'iPhone',
            'Preis / Lizenz': 'Gratis-Stufe / Closed Source',
            Hauptunterschied: 'Lokale Chat-App für iOS mit Gratis-Stufe und Modellkatalog',
          },
          {
            App: '[Private Mind](/de/power-local-llm/private-mind-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Open-Source-Offline-Chat-App mit Dokumentfragen auf dem Gerät',
          },
          {
            App: '[KernelAI](/de/power-local-llm/kernelai-review)',
            Plattformen: 'iPhone, iPad, Android',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Chat-App, die offene Modelle lädt und auf dem Telefon ausführt',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Keine wurde gegen Privacy AI getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Privacy AI kostenlos?',
            a: 'Der Download ist kostenlos, und laut Hersteller ist ein Modell enthalten. Weitere Modelle brauchen ein PRO-Abo oder einen Einmalkauf; der deutsche Store listet In-App-Käufe ab 1,49 €, die Website nennt andere Beträge.',
          },
          {
            q: 'Erhebt Privacy AI meine Daten?',
            a: 'Laut Hersteller nein: Die Erklärung sagt, es würden keine Daten erhoben und kein Konto gebraucht, und das Store-Etikett lautet „Daten nicht erhoben“. PromptQuorum hat das nicht überprüft, und die Erklärung ist auf den 17. August 2024 datiert.',
          },
          {
            q: 'Auf welchen Geräten läuft Privacy AI?',
            a: 'Laut Store-Eintrag auf iPhone und iPad mit iOS oder iPadOS 17.0 oder neuer sowie auf einem Mac mit macOS 14.0 oder neuer und Apple-M1-Chip oder neuer. Laut Hersteller zeigt die App nur Modelle, die auf Ihrem Gerät laufen können.',
          },
          {
            q: 'Kann ich das Abo mit meiner Familie teilen?',
            a: 'Laut FAQ des Herstellers unterstützt das Abo die Familienfreigabe. Der Store sagt, manche In-App-Käufe ließen sich mit einer Familiengruppe teilen.',
          },
          {
            q: 'Was ist die aktuelle Version von Privacy AI?',
            a: 'Der App Store führt Version 4.2.6 vom 12. Oktober 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Privacy AI ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller heruntergeladene offene Modelle auf dem Gerät ausführt und keine Daten erhebt. Dagegen stehen: Enthalten ist nur ein Modell, Store und Website nennen unterschiedliche Preise, die Datenschutzerklärung ist auf den 17. August 2024 datiert, ein Quellcode-Repository wurde nicht gefunden, eine Quelle für die Modell-Downloads wurde nicht gefunden, und keine Datenschutz- oder Qualitätsaussage wurde hier getestet. Das letzte Update ist 75 Tage alt. Probieren Sie zuerst das enthaltene Modell und prüfen Sie den Preis im Kaufdialog, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Privacy AI im App Store](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185) — Version 4.2.6, In-App-Käufe, Anforderungen und Versionshinweise, geprüft am 26. Dezember 2026.',
          '[Privacy-AI-Website](https://privacyai.app) — Produktübersicht, geprüft am 26. Dezember 2026.',
          '[Privacy-AI-Preisseite](https://privacyai.app/our-pricing-plans/) — Tarifpreise und FAQ, geprüft am 26. Dezember 2026.',
          '[Privacy-AI-FAQ](https://privacyai.app/frequently-asked-questions/) — Modelle, Geräte und Familienfreigabe.',
          '[Privacy-AI-Datenschutzerklärung](https://privacyai.app/privacypolicy/) — zuletzt aktualisiert am 17. August 2024.',
          '[Privacy-AI-Nutzungsbedingungen](https://privacyai.app/terms-and-conditions/) — Zahlungen und Haftung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App für offene Modelle auf iPhone, iPad und Mac.',
          '[Pocket-AI-Rezension](/de/power-local-llm/pocket-ai-review) — eine lokale Chat-App für iOS.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine Open-Source-Offline-Chat-App für iPhone und Android.',
          '[KernelAI-Rezension](/de/power-local-llm/kernelai-review) — eine Chat-App, die offene Modelle auf dem Telefon ausführt.',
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
    title: 'Reseña de Privacy AI: un modelo gratis, el resto de pago',
    seoTitle: 'Reseña de Privacy AI: un modelo gratis, el resto de pago',
    intro: 'Privacy AI es una app de chat para iPhone, iPad y Mac que, según su creador, ejecuta modelos abiertos descargados en el propio dispositivo. Esta reseña refleja su ficha de la App Store, su web y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Privacy AI, app de chat local para iPhone, iPad y Mac, incluye un modelo; el resto exige suscripción o compra única. Precios y fecha de la política.',
    twitterDescription: 'Privacy AI, app de chat local para iPhone, iPad y Mac, incluye un modelo; el resto exige suscripción o compra única. Precios y fecha de la política.',
    audience: 'Personas con iPhone, iPad o Mac que quieren saber qué incluye gratis Privacy AI, cuánto cuestan los demás modelos, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Privacy AI',
    targetKeywords: [
      'reseña privacy ai',
      'app privacy ai',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai suscripción pro',
      'privacy ai compra fundador',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI (versión 4.2.6, actualizada el 12 de octubre de 2026) es una app de chat para iPhone, iPad y Mac que, según su web, incluye un modelo de lenguaje; para desbloquear los demás hace falta una suscripción o una compra única.** Todo lo descrito aquí es afirmación del creador, porque PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Es gratis Privacy AI?',
        answer: 'Solo en parte. Descargar la app es gratis y, según las preguntas frecuentes del creador, incluye un modelo; el acceso a todos los demás exige una suscripción PRO o una compra única. La tienda y la web muestran precios distintos.',
        bullets: [
          'La App Store de España lista entre las compras dentro de la app PRO Monthly-Access por 0,99 €.',
          'La página de precios de la web muestra $0.99 al mes, $9.99 al año y una compra única Founders de $14.99 descrita como oferta por tiempo limitado.',
          'La app funciona en iPhone y iPad con iOS o iPadOS 17.0 o posterior, y en un Mac con macOS 14.0 o posterior y chip Apple M1 o posterior.',
          'La política de privacidad leída tiene fecha del 17 de agosto de 2024, anterior a la versión de 2026 de la app.',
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
        label: 'Antes de instalar Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Privacy AI?',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI es una app de chat para iPhone, iPad y Mac que, según su creador, ejecuta modelos abiertos descargados en el dispositivo y no recoge datos.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, usas el modelo incluido y pagas a través de Apple si quieres los demás; según el creador, ningún dato sale del dispositivo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 4.2.6 de la App Store es del 12 de octubre de 2026, 75 días antes de esta comprobación, y la app salió por primera vez el 23 de julio de 2024; el aviso de 90 días aún no está activo.',
          'Precio: descarga gratuita con un modelo; los demás exigen suscripción o compra única, y la tienda y la web indican importes distintos.',
          'Plataformas: iPhone y iPad (iOS o iPadOS 17.0 o posterior) y Mac (macOS 14.0 o posterior, Apple M1 o posterior), según la tienda.',
          'Creador: un desarrollador individual; la política y las condiciones no dan país de empresa, así que no se muestra sede.',
          'Base: ficha de la App Store, web y política de privacidad, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Privacy AI. Las afirmaciones de privacidad, uso sin conexión y calidad de abajo son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Privacy AI',
        content: '**Privacy AI incluye un solo modelo, así que comprueba cuánto cuestan los demás y qué antigüedad tiene la política de privacidad antes de fiarte.**',
        items: [
          'Lo que el texto de la tienda no pone primero: según las [preguntas frecuentes](https://privacyai.app/frequently-asked-questions/), la app «viene por defecto con un LLM» y todos los demás exigen suscripción o pago único.',
          'Límite conocido: la [página de precios](https://privacyai.app/our-pricing-plans/) de la web muestra $0.99 al mes, $9.99 al año y $14.99 único, mientras que la tienda de España lista PRO Monthly-Access por 0,99 €; confirma el precio en el cuadro de compra.',
          'Ten cuidado: la [política de privacidad](https://privacyai.app/privacypolicy/) tiene fecha del 17 de agosto de 2024, y la tienda clasifica la app 17+ (lenguaje soez o humor grosero) mientras que la política dice 13+.',
          'Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [Pocket AI](/es/power-local-llm/pocket-ai-review), [Private Mind](/es/power-local-llm/private-mind-review) o [KernelAI](/es/power-local-llm/kernelai-review).',
          'Lo que añade esta página: el desbloqueo de pago de los modelos, las cifras de precio contradictorias y la fecha de la política en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Privacy AI.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: '¿Qué es Privacy AI?',
        content: [
          '**Privacy AI es una app de chat que, según su creador, descarga modelos de lenguaje abiertos y los ejecuta en el propio iPhone, iPad o Mac.** La web nombra LLaMA, Mistral, Phi3, StableLM y Gemma2 como ejemplos, dice que la app solo muestra los modelos que pueden funcionar en tu dispositivo y permite ajustar la temperatura de muestreo, el prompt de sistema y el valor Top-p. PromptQuorum no ha visto la lista actual de modelos dentro de la app.',
          'Se vende en la [App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185) por un desarrollador individual y se describe en [privacyai.app](https://privacyai.app). La [página «Acerca de»](https://privacyai.app/about/) del creador dice que no hay servidores en la nube ni recogida de datos, y que una compra vale en todos tus dispositivos. No se encontró ningún repositorio de código fuente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Privacy AI se instala desde la App Store; no se ofrece otra descarga.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone, iPad, Mac',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[privacyai.app](https://privacyai.app)',
          },
          {
            'Opción': 'Página de precios',
            'Cómo conseguirla': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            'Opción': 'Precio en la App Store de España',
            'Cómo conseguirla': 'Descarga gratuita; compras dentro de la app desde 0,99 € según la ficha',
          },
        ],
        note: 'Versión revisada: 4.2.6, del 12 de octubre de 2026 según la consulta a la App Store, que es la última actualización del creador en el momento de la comprobación. La app pesa unos 1 GB según la ficha, antes de cualquier modelo adicional. La tienda también lista una versión para visionOS; esta reseña no la cubre. Los precios de la web están en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Privacy AI necesita iOS o iPadOS 17.0 o posterior, o macOS 14.0 o posterior en un Mac con chip Apple M1 o posterior.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 17.0 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.0 o posterior, chip Apple M1 o posterior',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Según el creador, solo se muestran los que funcionan en tu dispositivo; uno incluido',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'La app ocupa unos 1 GB, más cada modelo que descargues',
          },
          {
            Elemento: 'Suscripción',
            'Qué dicen las fuentes': 'Una suscripción PRO o una compra única desbloquea los demás modelos; Compartir en familia según el creador',
          },
          {
            Elemento: 'Idiomas',
            'Qué dicen las fuentes': 'Inglés y español según la ficha de la tienda',
          },
        ],
        note: 'No se encontraron cifras de velocidad, memoria ni batería, así que se desconoce el rendimiento en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la ficha o de la web del creador; nada se ha probado.**',
        ],
        items: [
          '**Chat local.** Según las preguntas frecuentes, se puede chatear con modelos abiertos descargados sin conexión a internet una vez que hay un modelo en el dispositivo.',
          '**Elección de modelo.** Una lista de modelos abiertos que depende del dispositivo; la web nombra LLaMA, Mistral, Phi3, StableLM y Gemma2.',
          '**Ajustes.** La temperatura de muestreo, el prompt de sistema y el valor Top-p se pueden cambiar, según la web.',
          '**Una compra, todos los dispositivos.** Según las preguntas frecuentes, el desbloqueo vale en todos los dispositivos compatibles y la suscripción admite Compartir en familia.',
          '**Pantalla de privacidad.** Las notas de la versión 4.2.6 dicen que una pantalla de privacidad oculta tus datos en el selector de apps.',
          '**Sin cuenta.** La política dice que no hace falta cuenta ni registro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, con fecha del 17 de agosto de 2024, Privacy AI no recoge datos, no necesita cuenta, gestiona los pagos solo a través de la App Store y nombra a Lottie, una biblioteca de animaciones, como su único componente de terceros.** La etiqueta de privacidad de la App Store dice «Datos no recopilados», y el creador afirma que ningún dato sale del dispositivo.',
          'Las fuentes leídas no dicen de dónde se descargan los archivos de los modelos, así que ese paso queda abierto en el flujo de datos. La política indica que la app es para mayores de 13 años, mientras que la tienda indica 17+. La política es anterior a la versión de 2026 de la app, por lo que quizá no describa todo lo que hace la versión actual.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen iPhone, iPad o Mac y quieren una app de chat sencilla** para modelos abiertos descargados y no les importa pagar por más de un modelo.',
          '**Quienes valoran una sola compra para todos los dispositivos,** ya que el creador dice que el desbloqueo vale en todos los compatibles.',
          '**Quien quiera una app sin ninguna compra** debería comparar antes las alternativas de abajo, porque solo se incluye un modelo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Afirmaciones de privacidad.** Que no se recojan datos y que todo ocurra en el dispositivo no se comprobó con el tráfico de red, y la política es anterior a la versión actual.',
          '**Origen y lista de modelos.** No se confirmó de dónde vienen los modelos ni cuáles se ofrecen hoy.',
          '**Precios.** La tienda y la web indican importes distintos; manda el precio del cuadro de compra.',
          '**Velocidad y calidad.** No se encontraron cifras y no se midió nada.',
          '**Identidad del creador.** El vendedor es un desarrollador individual; la política no da dirección y no encontramos aviso legal.',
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
            'Diferencia clave': 'Ejecuta modelos abiertos en el dispositivo con MLX; sin compras dentro de la app listadas al revisarla',
          },
          {
            App: '[Pocket AI](/es/power-local-llm/pocket-ai-review)',
            Plataformas: 'iPhone',
            'Precio / licencia': 'Nivel gratuito / código cerrado',
            'Diferencia clave': 'App de chat local para iOS con nivel gratuito y catálogo de modelos',
          },
          {
            App: '[Private Mind](/es/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat sin conexión y de código abierto con preguntas sobre documentos en el dispositivo',
          },
          {
            App: '[KernelAI](/es/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'App de chat que descarga modelos abiertos y los ejecuta en el teléfono',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Privacy AI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Privacy AI?',
            a: 'La descarga es gratis y, según el creador, incluye un modelo. Los demás exigen una suscripción PRO o una compra única; la tienda de España lista compras dentro de la app desde 0,99 €, mientras que la web muestra otros importes.',
          },
          {
            q: '¿Privacy AI recoge mis datos?',
            a: 'Según el creador no: su política dice que no recoge datos ni necesita cuenta, y la etiqueta de la tienda dice «Datos no recopilados». PromptQuorum no lo ha verificado, y la política tiene fecha del 17 de agosto de 2024.',
          },
          {
            q: '¿En qué dispositivos funciona Privacy AI?',
            a: 'Según la ficha de la tienda, en iPhone y iPad con iOS o iPadOS 17.0 o posterior, y en un Mac con macOS 14.0 o posterior y chip Apple M1 o posterior. Según el creador, la app solo muestra los modelos que pueden funcionar en tu dispositivo.',
          },
          {
            q: '¿Puedo compartir la suscripción con mi familia?',
            a: 'Según las preguntas frecuentes del creador, la suscripción admite Compartir en familia. La tienda dice que algunas compras dentro de la app pueden compartirse con un grupo familiar.',
          },
          {
            q: '¿Cuál es la última versión de Privacy AI?',
            a: 'La App Store indica la versión 4.2.6, del 12 de octubre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Privacy AI es una app de chat para iPhone, iPad y Mac que, según su creador, ejecuta modelos abiertos descargados en el dispositivo y no recoge datos. En contra: incluye un solo modelo, la tienda y la web muestran precios distintos, la política de privacidad tiene fecha del 17 de agosto de 2024, no se encontró un repositorio de código fuente, no se encontró el origen de las descargas de modelos, y ninguna de sus afirmaciones de privacidad o calidad se probó aquí. La última actualización tiene 75 días. Prueba primero el modelo incluido y comprueba el precio en el cuadro de compra antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Privacy AI en la App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185) — versión 4.2.6, compras dentro de la app, requisitos y notas de versión, comprobado el 26 de diciembre de 2026.',
          '[Web de Privacy AI](https://privacyai.app) — resumen del producto, comprobado el 26 de diciembre de 2026.',
          '[Página de precios de Privacy AI](https://privacyai.app/our-pricing-plans/) — precios de los planes y preguntas frecuentes, comprobado el 26 de diciembre de 2026.',
          '[Preguntas frecuentes de Privacy AI](https://privacyai.app/frequently-asked-questions/) — modelos, dispositivos y Compartir en familia.',
          '[Política de privacidad de Privacy AI](https://privacyai.app/privacypolicy/) — última actualización el 17 de agosto de 2024.',
          '[Términos y condiciones de Privacy AI](https://privacyai.app/terms-and-conditions/) — pagos y responsabilidad.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita para modelos abiertos en iPhone, iPad y Mac.',
          '[Reseña de Pocket AI](/es/power-local-llm/pocket-ai-review) — una app de chat local para iOS.',
          '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión y de código abierto para iPhone y Android.',
          '[Reseña de KernelAI](/es/power-local-llm/kernelai-review) — una app de chat que ejecuta modelos abiertos en el teléfono.',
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
    title: 'Avis Privacy AI : un modèle gratuit, les autres payants',
    seoTitle: 'Avis Privacy AI : un modèle gratuit, les autres payants',
    intro: 'Privacy AI est une app de discussion pour iPhone, iPad et Mac qui, selon son créateur, exécute sur l’appareil des modèles ouverts téléchargés. Cet avis reflète sa fiche App Store, son site et sa politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Privacy AI, app de discussion locale pour iPhone, iPad et Mac, inclut un modèle ; les autres exigent abonnement ou achat unique. Prix, date de politique.',
    twitterDescription: 'Privacy AI, app de discussion locale pour iPhone, iPad et Mac, inclut un modèle ; les autres exigent abonnement ou achat unique. Prix, date de politique.',
    audience: 'Les possesseurs d’iPhone, d’iPad ou de Mac qui veulent savoir ce que Privacy AI inclut gratuitement, ce que coûtent les autres modèles, ce qui quitte l’appareil et ce que les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Privacy AI',
    targetKeywords: [
      'avis privacy ai',
      'app privacy ai',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai abonnement pro',
      'privacy ai achat fondateur',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI (version 4.2.6, mise à jour le 12 octobre 2026) est une app de discussion pour iPhone, iPad et Mac qui, selon son site, est livrée avec un modèle de langage ; pour débloquer les autres, il faut un abonnement ou un achat unique.** Tout ce qui est décrit ici est la déclaration du créateur, car PromptQuorum n’a pas testé l’app.',
    quickAnswerTop: {
      fr: {
        question: 'Privacy AI est-elle gratuite ?',
        answer: 'En partie seulement. Le téléchargement est gratuit et, selon la FAQ du créateur, un modèle est inclus ; l’accès à tous les autres exige un abonnement PRO ou un achat unique. Le store et le site affichent des prix différents.',
        bullets: [
          'L’App Store américain liste des achats intégrés, dont PRO Monthly-Access à $1.99 et PRO Yearly-Access à $19.99.',
          'La page de tarifs du site affiche $0.99 par mois, $9.99 par an et un achat unique Founders à $14.99 présenté comme une offre limitée dans le temps.',
          'L’app fonctionne sur iPhone et iPad sous iOS ou iPadOS 17.0 ou ultérieur, et sur un Mac sous macOS 14.0 ou ultérieur avec une puce Apple M1 ou plus récente.',
          'La politique de confidentialité lue est datée du 17 août 2024, donc antérieure à la version 2026 de l’app.',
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
        label: 'Avant d’installer Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Privacy AI ?',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI est une app de discussion pour iPhone, iPad et Mac qui, selon son créateur, exécute sur l’appareil des modèles ouverts téléchargés et ne collecte aucune donnée.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’app, utilisez le modèle inclus et payez via Apple pour les autres ; selon le créateur, aucune donnée ne quitte l’appareil.',
          },
        ],
        items: [
          'Maintenance : la version 4.2.6 de l’App Store date du 12 octobre 2026, soit 75 jours avant cette vérification, et l’app est sortie le 23 juillet 2024 ; l’alerte des 90 jours n’est pas encore active.',
          'Prix : téléchargement gratuit avec un modèle ; les autres exigent un abonnement ou un achat unique, et le store et le site indiquent des montants différents.',
          'Plateformes : iPhone et iPad (iOS ou iPadOS 17.0 ou ultérieur) et Mac (macOS 14.0 ou ultérieur, Apple M1 ou plus récent), selon le store.',
          'Créateur : un développeur individuel ; la politique et les conditions ne donnent pas de pays d’entreprise, donc aucun siège n’est affiché.',
          'Base : fiche App Store, site et politique de confidentialité, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Privacy AI. Les déclarations de confidentialité, de fonctionnement hors ligne et de qualité ci-dessous sont celles du créateur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Privacy AI',
        content: '**Privacy AI n’inclut qu’un seul modèle : vérifiez ce que coûtent les autres et l’ancienneté de la politique de confidentialité avant de vous y fier.**',
        items: [
          'Ce que le texte du store ne met pas en avant : selon la [FAQ](https://privacyai.app/frequently-asked-questions/), l’app « est livrée par défaut avec un LLM » et tous les autres exigent un abonnement ou un paiement unique.',
          'Limite connue : la [page de tarifs](https://privacyai.app/our-pricing-plans/) du site affiche $0.99 par mois, $9.99 par an et $14.99 en une fois, alors que le store américain liste PRO Monthly-Access à $1.99 et PRO Yearly-Access à $19.99 ; confirmez donc le prix dans la fenêtre d’achat.',
          'À surveiller : la [politique de confidentialité](https://privacyai.app/privacypolicy/) est datée du 17 août 2024, et le store classe l’app 17+ (grossièretés ou humour cru) alors que la politique indique 13+.',
          'Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [Pocket AI](/fr/power-local-llm/pocket-ai-review), [Private Mind](/fr/power-local-llm/private-mind-review) ou [KernelAI](/fr/power-local-llm/kernelai-review).',
          'Ce que cette page ajoute : le déblocage payant des modèles, les chiffres de prix contradictoires et la date de la politique au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Privacy AI.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'Qu’est-ce que Privacy AI ?',
        content: [
          '**Privacy AI est une app de discussion qui, selon son créateur, télécharge des modèles de langage ouverts et les exécute sur l’iPhone, l’iPad ou le Mac lui-même.** Le site cite LLaMA, Mistral, Phi3, StableLM et Gemma2 en exemples, dit que l’app n’affiche que les modèles qui peuvent tourner sur votre appareil et permet de régler la température d’échantillonnage, le prompt système et la valeur Top-p. PromptQuorum n’a pas vu la liste actuelle des modèles dans l’app.',
          'Elle est vendue sur l’[App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185) par un développeur individuel et décrite sur [privacyai.app](https://privacyai.app). La [page « À propos »](https://privacyai.app/about/) du créateur dit qu’il n’y a ni serveur cloud ni collecte de données, et qu’un achat vaut sur tous vos appareils. Aucun dépôt de code source n’a été trouvé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Privacy AI s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone, iPad, Mac',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[privacyai.app](https://privacyai.app)',
          },
          {
            Option: 'Page de tarifs',
            'Comment l’obtenir': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            Option: 'Prix sur l’App Store américain',
            'Comment l’obtenir': 'Téléchargement gratuit ; achats intégrés à partir de $1.99 selon la fiche',
          },
        ],
        note: 'Version examinée : 4.2.6, datée du 12 octobre 2026 d’après la requête App Store, soit la dernière mise à jour du créateur au moment de la vérification. L’app fait environ 1 Go selon la fiche, avant tout modèle supplémentaire. Le store liste aussi une version visionOS ; cet avis ne la couvre pas. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Privacy AI demande iOS ou iPadOS 17.0 ou ultérieur, ou macOS 14.0 ou ultérieur sur un Mac avec une puce Apple M1 ou plus récente.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 17.0 ou ultérieur',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou ultérieur, puce Apple M1 ou plus récente',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Selon le créateur, affichés seulement s’ils tournent sur votre appareil ; un inclus',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'L’app fait environ 1 Go, plus chaque modèle téléchargé',
          },
          {
            'Élément': 'Abonnement',
            'Ce que disent les sources': 'Un abonnement PRO ou un achat unique débloque les autres modèles ; Partage familial selon le créateur',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': 'Anglais et espagnol selon la fiche du store',
          },
        ],
        note: 'Aucun chiffre de vitesse, de mémoire ou de batterie n’a été trouvé ; les performances sur votre appareil sont inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient de la fiche ou du site du créateur ; rien n’a été testé.**',
        ],
        items: [
          '**Discussion locale.** Selon la FAQ, on peut discuter avec des modèles ouverts téléchargés sans connexion internet une fois un modèle présent sur l’appareil.',
          '**Choix du modèle.** Une liste de modèles ouverts qui dépend de l’appareil ; le site cite LLaMA, Mistral, Phi3, StableLM et Gemma2.',
          '**Réglages.** La température d’échantillonnage, le prompt système et la valeur Top-p sont modifiables, selon le site.',
          '**Un achat, tous les appareils.** Selon la FAQ, le déblocage vaut sur tous les appareils compatibles et l’abonnement prend en charge le Partage familial.',
          '**Écran de confidentialité.** Les notes de la version 4.2.6 disent qu’un écran de confidentialité masque vos données dans le sélecteur d’apps.',
          '**Pas de compte.** La politique dit qu’aucun compte ni inscription n’est nécessaire.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, datée du 17 août 2024, Privacy AI ne collecte aucune donnée, n’exige pas de compte, traite les paiements uniquement via l’App Store et cite Lottie, une bibliothèque d’animations, comme seul composant tiers.** L’étiquette de confidentialité de l’App Store indique « Données non collectées », et le créateur affirme qu’aucune donnée ne quitte l’appareil.',
          'Les sources lues ne disent pas d’où les fichiers de modèles sont téléchargés ; cette étape reste donc ouverte dans le flux de données. La politique dit que l’app s’adresse aux utilisateurs de 13 ans et plus, alors que le store indique 17+. La politique est antérieure à la version 2026 de l’app et ne décrit peut-être pas tout ce que fait la version actuelle.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du créateur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les possesseurs d’iPhone, d’iPad ou de Mac qui veulent une app de discussion simple** pour des modèles ouverts téléchargés et acceptent de payer pour plus d’un modèle.',
          '**Ceux qui tiennent à un seul achat pour tous leurs appareils,** puisque le créateur dit que le déblocage vaut sur tous les appareils compatibles.',
          '**Ceux qui veulent une app sans aucun achat** devraient d’abord comparer les alternatives ci-dessous, car un seul modèle est inclus.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Déclarations de confidentialité.** L’absence de collecte et le fonctionnement sur l’appareil n’ont pas été vérifiés sur le trafic réseau, et la politique est antérieure à la version actuelle.',
          '**Origine et liste des modèles.** D’où viennent les modèles et lesquels sont proposés aujourd’hui n’ont pas été confirmés.',
          '**Prix.** Le store et le site indiquent des montants différents ; le prix de la fenêtre d’achat fait foi.',
          '**Vitesse et qualité.** Aucun chiffre trouvé, rien de mesuré.',
          '**Identité du créateur.** Le vendeur est un développeur individuel ; la politique ne donne pas d’adresse et nous n’avons trouvé aucune mention légale.',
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
            'Différence clé': 'Exécute des modèles ouverts sur l’appareil via MLX ; aucun achat intégré listé lors de l’examen',
          },
          {
            App: '[Pocket AI](/fr/power-local-llm/pocket-ai-review)',
            Plateformes: 'iPhone',
            'Prix / licence': 'Niveau gratuit / code fermé',
            'Différence clé': 'App de discussion locale pour iOS avec niveau gratuit et catalogue de modèles',
          },
          {
            App: '[Private Mind](/fr/power-local-llm/private-mind-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'App de discussion hors ligne open source avec questions sur documents sur l’appareil',
          },
          {
            App: '[KernelAI](/fr/power-local-llm/kernelai-review)',
            Plateformes: 'iPhone, iPad, Android',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'App de discussion qui télécharge des modèles ouverts et les exécute sur le téléphone',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app. Aucune n’a été testée face à Privacy AI.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Privacy AI est-elle gratuite ?',
            a: 'Le téléchargement est gratuit et, selon le créateur, un modèle est inclus. Les autres exigent un abonnement PRO ou un achat unique ; l’App Store américain liste des achats intégrés à partir de $1.99, tandis que le site affiche des prix mensuels et annuels plus bas.',
          },
          {
            q: 'Privacy AI collecte-t-elle mes données ?',
            a: 'Selon le créateur, non : sa politique dit qu’elle ne collecte aucune donnée et n’exige pas de compte, et l’étiquette du store indique « Données non collectées ». PromptQuorum ne l’a pas vérifié, et la politique est datée du 17 août 2024.',
          },
          {
            q: 'Sur quels appareils Privacy AI fonctionne-t-elle ?',
            a: 'Selon la fiche du store, sur iPhone et iPad sous iOS ou iPadOS 17.0 ou ultérieur, et sur un Mac sous macOS 14.0 ou ultérieur avec une puce Apple M1 ou plus récente. Selon le créateur, l’app n’affiche que les modèles qui peuvent tourner sur votre appareil.',
          },
          {
            q: 'Puis-je partager l’abonnement avec ma famille ?',
            a: 'Selon la FAQ du créateur, l’abonnement prend en charge le Partage familial. Le store dit que certains achats intégrés peuvent être partagés avec un groupe familial.',
          },
          {
            q: 'Quelle est la dernière version de Privacy AI ?',
            a: 'L’App Store indique la version 4.2.6, datée du 12 octobre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Privacy AI est une app de discussion pour iPhone, iPad et Mac qui, selon son créateur, exécute sur l’appareil des modèles ouverts téléchargés et ne collecte aucune donnée. En face : un seul modèle est inclus, le store et le site affichent des prix différents, la politique de confidentialité est datée du 17 août 2024, aucun dépôt de code source n’a été trouvé, aucune source pour les téléchargements de modèles n’a été trouvée, et aucune de ses déclarations de confidentialité ou de qualité n’a été testée ici. La dernière mise à jour date de 75 jours. Essayez d’abord le modèle inclus et vérifiez le prix dans la fenêtre d’achat avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Privacy AI sur l’App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185) — version 4.2.6, achats intégrés, exigences et notes de version, vérifiés le 26 décembre 2026.',
          '[Site de Privacy AI](https://privacyai.app) — présentation du produit, vérifiée le 26 décembre 2026.',
          '[Page de tarifs de Privacy AI](https://privacyai.app/our-pricing-plans/) — prix des formules et FAQ, vérifiés le 26 décembre 2026.',
          '[FAQ de Privacy AI](https://privacyai.app/frequently-asked-questions/) — modèles, appareils et Partage familial.',
          '[Politique de confidentialité de Privacy AI](https://privacyai.app/privacypolicy/) — dernière mise à jour le 17 août 2024.',
          '[Conditions générales de Privacy AI](https://privacyai.app/terms-and-conditions/) — paiements et responsabilité.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une app gratuite pour modèles ouverts sur iPhone, iPad et Mac.',
          '[Avis Pocket AI](/fr/power-local-llm/pocket-ai-review) — une app de discussion locale pour iOS.',
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une app de discussion hors ligne open source pour iPhone et Android.',
          '[Avis KernelAI](/fr/power-local-llm/kernelai-review) — une app de discussion qui exécute des modèles ouverts sur le téléphone.',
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
    title: 'Privacy AI レビュー：無料モデルは1つ、他は有料',
    seoTitle: 'Privacy AI レビュー：無料モデルは1つ、他は有料',
    intro: 'Privacy AI は、開発者によると、ダウンロードしたオープンモデルを端末上で動かすiPhone・iPad・Mac用のチャットアプリです。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づきます。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'ローカルAIチャットアプリ Privacy AI（iPhone・iPad・Mac）が含むモデルは1つで、残りはサブスクか買い切りが必要。価格、ポリシーの日付、制限を解説。',
    twitterDescription: 'ローカルAIチャットアプリ Privacy AI（iPhone・iPad・Mac）が含むモデルは1つで、残りはサブスクか買い切りが必要。価格、ポリシーの日付、制限を解説。',
    audience: 'Privacy AI が無料で何を含むか、他のモデルにいくらかかるか、何が端末の外に出るか、情報源が確認していない点は何かを知りたいiPhone・iPad・Macユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Privacy AI レビュー',
    targetKeywords: [
      'privacy ai レビュー',
      'privacy ai アプリ',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai pro サブスク',
      'privacy ai founders 買い切り',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI（バージョン4.2.6、2026年10月12日更新）は、公式サイトによると、言語モデルを1つ同梱し、他のモデルを使うにはサブスクリプションか買い切りが必要なiPhone・iPad・Mac用のチャットアプリです。** ここに書いた動作はすべて開発者の説明です。PromptQuorumはこのアプリをテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'Privacy AI は無料ですか？',
        answer: '一部のみ無料です。アプリのダウンロードは無料で、開発者のFAQによるとモデルが1つ含まれます。それ以外のモデルを使うにはPROサブスクリプションか買い切りが必要です。ストアと公式サイトの価格は一致していません。',
        bullets: [
          '日本のApp Storeには、アプリ内課金としてPRO Monthly-Accessが¥140で掲載されています。',
          '公式サイトの料金ページには月額$0.99、年額$9.99、期間限定とされる買い切りのFounders $14.99が表示されています。',
          'アプリはiOSまたはiPadOS 17.0以降のiPhone・iPad、およびmacOS 14.0以降でApple M1チップ以降のMacで動きます。',
          '確認したプライバシーポリシーは2024年8月17日付で、2026年のアプリバージョンより古いものです。',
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
        label: 'Privacy AI をインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Privacy AI とは？',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI は、開発者によると、ダウンロードしたオープンモデルを端末上で動かし、データを収集しないiPhone・iPad・Mac用のチャットアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れ、同梱モデルを使い、他のモデルが欲しければAppleを通じて支払います。開発者によると、データは端末の外に出ません。',
          },
        ],
        items: [
          '更新状況：App Storeのバージョン4.2.6は2026年10月12日付で、今回の確認の75日前です。初回リリースは2024年7月23日で、90日の古さ警告はまだ出ていません。',
          '価格：ダウンロードは無料でモデルは1つ付属。他はサブスクか買い切りが必要で、ストアと公式サイトで金額が異なります。',
          '対応環境：iPhoneとiPad（iOSまたはiPadOS 17.0以降）、Mac（macOS 14.0以降、Apple M1以降）。ストアの記載です。',
          '開発者：個人開発者です。ポリシーと利用規約に会社の所在国の記載がないため、所在地は表示しません。',
          '根拠：App Storeの掲載情報、公式サイト、プライバシーポリシー（2026年12月26日確認）。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはPrivacy AIをインストール、実行、計測していません。以下のプライバシー、オフライン、品質に関する記述は開発者の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Privacy AI をインストールする前に',
        content: '**Privacy AI が含むモデルは1つだけです。頼る前に、他のモデルの料金とプライバシーポリシーの古さを確認してください。**',
        items: [
          'ストアの説明が前面に出していない点：[FAQ](https://privacyai.app/frequently-asked-questions/)によると、アプリには標準でLLMが1つ付属し、他のすべてにはサブスクか一括払いが必要です。',
          '既知の制限：公式サイトの[料金ページ](https://privacyai.app/our-pricing-plans/)は月額$0.99、年額$9.99、買い切り$14.99ですが、日本のストアはPRO Monthly-Accessを¥140で掲載しています。購入画面で価格を確認してください。',
          '注意点：[プライバシーポリシー](https://privacyai.app/privacypolicy/)は2024年8月17日付で、ストアの年齢区分は17+（不適切な表現や下品なユーモア）ですが、ポリシーは13歳以上としています。',
          '代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[Pocket AI](/ja/power-local-llm/pocket-ai-review)、[Private Mind](/ja/power-local-llm/private-mind-review)、[KernelAI](/ja/power-local-llm/kernelai-review)。',
          'このページの追加点：モデルの有料解放、食い違う価格表示、ポリシーの日付を1か所にまとめています。',
        ],
        note: '2026年12月26日確認。PromptQuorumはPrivacy AIをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'Privacy AI とは？',
        content: [
          '**Privacy AI は、開発者によるとオープンな言語モデルをダウンロードし、iPhone・iPad・Mac自体の上で動かすチャットアプリです。** 公式サイトはLLaMA、Mistral、Phi3、StableLM、Gemma2を例に挙げ、アプリはお使いの端末で動くモデルだけを表示するとし、サンプリング温度、システムプロンプト、Top-p値を調整できると説明しています。アプリ内の現在のモデル一覧はPromptQuorumでは確認していません。',
          '[App Store](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)で個人開発者が販売し、[privacyai.app](https://privacyai.app)で説明されています。開発者の[概要ページ](https://privacyai.app/about/)は、クラウドサーバーもデータ収集もなく、1回の購入がすべての端末で使えるとしています。ソースコードのリポジトリは見つかりませんでした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Privacy AI はApp Storeからインストールします。ほかのダウンロード方法は案内されていません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad・Mac',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[privacyai.app](https://privacyai.app)',
          },
          {
            '項目': '料金ページ',
            '入手方法': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            '項目': '日本のApp Storeの価格',
            '入手方法': 'ダウンロードは無料、アプリ内課金は掲載情報で¥140から',
          },
        ],
        note: '確認したバージョン：4.2.6。App Storeの照会では2026年10月12日付で、確認時点での開発元の最新アップデートです。アプリ本体は掲載情報で約1 GBで、追加モデルは別です。ストアにはvisionOS版も掲載されていますが、このレビューでは扱いません。公式サイトの価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Privacy AI にはiOSまたはiPadOS 17.0以降、またはApple M1チップ以降のMacでmacOS 14.0以降が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '情報源の記載': 'iOSまたはiPadOS 17.0以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降、Apple M1チップ以降',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '開発者によると端末で動くものだけ表示。1つは同梱',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': 'アプリは約1 GB、ダウンロードするモデルごとに追加',
          },
          {
            '項目': 'サブスク',
            '情報源の記載': 'PROサブスクか買い切りで他のモデルが解放。ファミリー共有は開発者の説明',
          },
          {
            '項目': '言語',
            '情報源の記載': '英語とスペイン語（ストア掲載情報）',
          },
        ],
        note: '速度、メモリ、バッテリーの数値は見つからなかったため、お使いの端末での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報と開発者の公式サイトの記載で、テストはしていません。**',
        ],
        items: [
          '**ローカルチャット。** FAQによると、モデルが端末に入ればインターネット接続なしでダウンロード済みのオープンモデルとチャットできます。',
          '**モデルの選択。** 端末に応じたオープンモデルの一覧で、公式サイトはLLaMA、Mistral、Phi3、StableLM、Gemma2を挙げています。',
          '**設定。** 公式サイトによると、サンプリング温度、システムプロンプト、Top-p値を変更できます。',
          '**1回の購入で全端末。** FAQによると、解放は対応するすべての端末で有効で、サブスクはファミリー共有に対応します。',
          '**プライバシー画面。** 4.2.6のリリースノートによると、アプリスイッチャーでデータを隠すプライバシー画面があります。',
          '**アカウント不要。** ポリシーによると、アカウントも登録も不要です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2024年8月17日付のプライバシーポリシーによると、Privacy AI はデータを収集せず、アカウントも不要で、支払いはApp Store経由のみ、第三者コンポーネントとして挙げるのはアニメーション用ライブラリのLottieだけです。** App Storeのプライバシー表示は「データの収集なし」で、開発者はデータが端末の外に出ないと述べています。',
          '確認した情報源には、モデルファイルのダウンロード元が書かれていません。そのためデータの流れのうちダウンロードの段階は不明のままです。ポリシーは13歳以上向けとしていますが、ストアは17+です。ポリシーは2026年のアプリバージョンより古く、現行バージョンの動作をすべて説明しているとは限りません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhone・iPad・Macを持ち、シンプルなチャットアプリを求める人。** ダウンロードしたオープンモデルを使い、複数のモデルに支払ってもよい人。',
          '**1回の購入を全端末で使いたい人。** 開発者によると、解放は対応するすべての端末で有効です。',
          '**購入なしで使えるアプリを探す人。** モデルが1つしか付属しないので、先に下の代替アプリを比べてください。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**プライバシーの記述。** 収集なし・端末内処理という説明をネットワーク通信で検証しておらず、ポリシーは現行バージョンより古いものです。',
          '**モデルの入手元と一覧。** モデルの入手元と現在提供されているモデルは確認できていません。',
          '**価格。** ストアと公式サイトで金額が異なります。購入画面の価格が正です。',
          '**速度と品質。** 数値は見つからず、計測もしていません。',
          '**開発者の身元。** 販売者は個人開発者で、ポリシーに住所はなく、運営者情報の表記も見つかりませんでした。',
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
            '主な違い': 'MLXでオープンモデルを端末上で実行。確認時にアプリ内課金の掲載なし',
          },
          {
            'アプリ': '[Pocket AI](/ja/power-local-llm/pocket-ai-review)',
            '対応環境': 'iPhone',
            '価格／ライセンス': '無料枠あり／クローズドソース',
            '主な違い': '無料枠とモデルカタログを備えたiOS向けのローカルチャットアプリ',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            '対応環境': 'iPhone、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '端末上で書類に質問できるオープンソースのオフラインチャットアプリ',
          },
          {
            'アプリ': '[KernelAI](/ja/power-local-llm/kernelai-review)',
            '対応環境': 'iPhone、iPad、Android',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'オープンモデルをダウンロードしてスマホ上で動かすチャットアプリ',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応環境は各アプリの掲載ページで確認してください。いずれもPrivacy AIと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Privacy AI は無料ですか？',
            a: 'ダウンロードは無料で、開発者によるとモデルが1つ含まれます。他のモデルにはPROサブスクか買い切りが必要で、日本のストアはアプリ内課金を¥140から掲載していますが、公式サイトは別の金額を示しています。',
          },
          {
            q: 'Privacy AI は私のデータを収集しますか？',
            a: '開発者によると収集しません。ポリシーはデータを収集せずアカウントも不要としており、ストアのラベルは「データの収集なし」です。PromptQuorumは未検証で、ポリシーは2024年8月17日付です。',
          },
          {
            q: 'Privacy AI はどの端末で動きますか？',
            a: 'ストアの掲載情報によると、iOSまたはiPadOS 17.0以降のiPhoneとiPad、およびmacOS 14.0以降でApple M1チップ以降のMacです。開発者によると、アプリは端末で動くモデルだけを表示します。',
          },
          {
            q: 'サブスクを家族と共有できますか？',
            a: '開発者のFAQによると、サブスクはファミリー共有に対応します。ストアには、一部のアプリ内課金はファミリーグループで共有できる場合があると書かれています。',
          },
          {
            q: 'Privacy AI の最新バージョンは？',
            a: 'App Storeではバージョン4.2.6（2026年10月12日付）です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Privacy AI は、開発者によると、ダウンロードしたオープンモデルを端末上で動かし、データを収集しないiPhone・iPad・Mac用のチャットアプリです。一方で、含まれるモデルは1つだけで、ストアと公式サイトの価格が食い違い、プライバシーポリシーは2024年8月17日付、ソースコードのリポジトリは見つからず、モデルのダウンロード元も確認できず、プライバシーや品質の説明はここで検証していません。最終更新は75日前です。まず同梱モデルを試し、支払う前に購入画面で価格を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのPrivacy AI](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)：バージョン4.2.6、アプリ内課金、要件、リリースノート（2026年12月26日確認）。',
          '[Privacy AI公式サイト](https://privacyai.app)：製品概要（2026年12月26日確認）。',
          '[Privacy AIの料金ページ](https://privacyai.app/our-pricing-plans/)：プランの価格とFAQ（2026年12月26日確認）。',
          '[Privacy AIのFAQ](https://privacyai.app/frequently-asked-questions/)：モデル、端末、ファミリー共有。',
          '[Privacy AIのプライバシーポリシー](https://privacyai.app/privacypolicy/)：2024年8月17日更新。',
          '[Privacy AIの利用規約](https://privacyai.app/terms-and-conditions/)：支払いと責任。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Locally AI レビュー](/ja/power-local-llm/locally-ai-review)：iPhone・iPad・Mac向けにオープンモデルを動かす無料アプリ。',
          '[Pocket AI レビュー](/ja/power-local-llm/pocket-ai-review)：iOS向けのローカルチャットアプリ。',
          '[Private Mind レビュー](/ja/power-local-llm/private-mind-review)：iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。',
          '[KernelAI レビュー](/ja/power-local-llm/kernelai-review)：オープンモデルをスマホ上で動かすチャットアプリ。',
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
    title: 'Análise do Privacy AI: um modelo grátis, o resto pago',
    seoTitle: 'Análise do Privacy AI: um modelo grátis, o resto pago',
    intro: 'O Privacy AI é um app de chat para iPhone, iPad e Mac que, segundo o criador, executa no próprio aparelho modelos abertos baixados. Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'Privacy AI, app de chat local para iPhone, iPad e Mac, inclui um modelo; os outros exigem assinatura ou compra única. Preços, data da política e limites.',
    twitterDescription: 'Privacy AI, app de chat local para iPhone, iPad e Mac, inclui um modelo; os outros exigem assinatura ou compra única. Preços, data da política e limites.',
    audience: 'Donos de iPhone, iPad e Mac que querem saber o que o Privacy AI inclui de graça, quanto custam os outros modelos, o que sai do aparelho e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Privacy AI',
    targetKeywords: [
      'análise privacy ai',
      'app privacy ai',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai assinatura pro',
      'privacy ai compra fundador',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Privacy AI (versão 4.2.6, atualizada em 12 de outubro de 2026) é um app de chat para iPhone, iPad e Mac que, segundo o site, vem com um modelo de linguagem; para liberar os outros é preciso assinatura ou compra única.** Tudo o que está descrito aqui é afirmação do criador, porque a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O Privacy AI é grátis?',
        answer: 'Só em parte. Baixar o app é grátis e, segundo o FAQ do criador, ele inclui um modelo; o acesso a todos os outros exige uma assinatura PRO ou uma compra única. A loja e o site mostram preços diferentes.',
        bullets: [
          'A App Store do Brasil lista entre as compras dentro do app o PRO Monthly-Access por R$ 1,90.',
          'A página de preços do site mostra $0.99 por mês, $9.99 por ano e uma compra única Founders de $14.99 descrita como oferta por tempo limitado.',
          'O app roda em iPhone e iPad com iOS ou iPadOS 17.0 ou superior, e em um Mac com macOS 14.0 ou superior e chip Apple M1 ou mais novo.',
          'A política de privacidade lida é datada de 17 de agosto de 2024, anterior à versão de 2026 do app.',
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
        label: 'Antes de instalar o Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Privacy AI?',
        anchor: 'what-is-privacy-ai',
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
            text: 'O Privacy AI é um app de chat para iPhone, iPad e Mac que, segundo o criador, executa modelos abertos baixados no aparelho e não coleta dados.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, usa o modelo incluído e paga pela Apple se quiser os outros; segundo o criador, nenhum dado sai do aparelho.',
          },
        ],
        items: [
          'Manutenção: a versão 4.2.6 da App Store é de 12 de outubro de 2026, 75 dias antes desta verificação, e o app foi lançado em 23 de julho de 2024; o aviso de 90 dias ainda não está ativo.',
          'Preço: download grátis com um modelo; os outros exigem assinatura ou compra única, e a loja e o site indicam valores diferentes.',
          'Plataformas: iPhone e iPad (iOS ou iPadOS 17.0 ou superior) e Mac (macOS 14.0 ou superior, Apple M1 ou mais novo), segundo a loja.',
          'Criador: um desenvolvedor individual; a política e os termos não informam o país da empresa, então nenhuma sede é exibida.',
          'Base: página da App Store, site e política de privacidade, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Privacy AI. As afirmações de privacidade, uso offline e qualidade abaixo são do criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Privacy AI',
        content: '**O Privacy AI inclui só um modelo; confira quanto custam os outros e a idade da política de privacidade antes de confiar nele.**',
        items: [
          'O que o texto da loja não destaca: segundo o [FAQ](https://privacyai.app/frequently-asked-questions/), o app «vem por padrão com um LLM» e todos os outros exigem assinatura ou pagamento único.',
          'Limite conhecido: a [página de preços](https://privacyai.app/our-pricing-plans/) do site mostra $0.99 por mês, $9.99 por ano e $14.99 únicos, enquanto a loja do Brasil lista o PRO Monthly-Access por R$ 1,90; confirme o preço na janela de compra.',
          'Cuidado: a [política de privacidade](https://privacyai.app/privacypolicy/) é datada de 17 de agosto de 2024, e a loja classifica o app como 17+ (palavrões ou humor grosseiro), enquanto a política diz 13+.',
          'Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [Pocket AI](/pt/power-local-llm/pocket-ai-review), [Private Mind](/pt/power-local-llm/private-mind-review) ou [KernelAI](/pt/power-local-llm/kernelai-review).',
          'O que esta página acrescenta: a liberação paga dos modelos, os valores de preço conflitantes e a data da política em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Privacy AI.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'O que é o Privacy AI?',
        content: [
          '**O Privacy AI é um app de chat que, segundo o criador, baixa modelos de linguagem abertos e os executa no próprio iPhone, iPad ou Mac.** O site cita LLaMA, Mistral, Phi3, StableLM e Gemma2 como exemplos, diz que o app mostra só os modelos que podem rodar no seu aparelho e permite ajustar a temperatura de amostragem, o prompt de sistema e o valor Top-p. A PromptQuorum não viu a lista atual de modelos dentro do app.',
          'Ele é vendido na [App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185) por um desenvolvedor individual e descrito em [privacyai.app](https://privacyai.app). A [página «Sobre»](https://privacyai.app/about/) do criador diz que não há servidores na nuvem nem coleta de dados, e que uma compra vale em todos os seus aparelhos. Nenhum repositório de código-fonte foi encontrado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Privacy AI é instalado pela App Store; nenhum outro download é oferecido.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone, iPad, Mac',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[privacyai.app](https://privacyai.app)',
          },
          {
            'Opção': 'Página de preços',
            'Como obter': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            'Opção': 'Preço na App Store do Brasil',
            'Como obter': 'Download grátis; compras dentro do app a partir de R$ 1,90 segundo a página',
          },
        ],
        note: 'Versão analisada: 4.2.6, de 12 de outubro de 2026 segundo a consulta à App Store, que é a última atualização do criador no momento da verificação. O app tem cerca de 1 GB segundo a página, antes de qualquer modelo extra. A loja também lista uma versão para visionOS; esta análise não a cobre. Os preços do site estão em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Privacy AI precisa de iOS ou iPadOS 17.0 ou superior, ou macOS 14.0 ou superior em um Mac com chip Apple M1 ou mais novo.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que dizem as fontes': 'iOS ou iPadOS 17.0 ou superior',
          },
          {
            Item: 'Mac',
            'O que dizem as fontes': 'macOS 14.0 ou superior, chip Apple M1 ou mais novo',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Segundo o criador, só aparecem os que rodam no seu aparelho; um incluído',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': 'O app tem cerca de 1 GB, mais cada modelo baixado',
          },
          {
            Item: 'Assinatura',
            'O que dizem as fontes': 'Assinatura PRO ou compra única libera os outros modelos; Compartilhamento em Família segundo o criador',
          },
          {
            Item: 'Idiomas',
            'O que dizem as fontes': 'Inglês e espanhol segundo a página da loja',
          },
        ],
        note: 'Não foram encontrados números de velocidade, memória ou bateria; o desempenho no seu aparelho é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem da página da loja ou do site do criador; nada foi testado.**',
        ],
        items: [
          '**Chat local.** Segundo o FAQ, dá para conversar com modelos abertos baixados sem conexão com a internet depois que um modelo está no aparelho.',
          '**Escolha de modelo.** Uma lista de modelos abertos que depende do aparelho; o site cita LLaMA, Mistral, Phi3, StableLM e Gemma2.',
          '**Ajustes.** A temperatura de amostragem, o prompt de sistema e o valor Top-p podem ser alterados, segundo o site.',
          '**Uma compra, todos os aparelhos.** Segundo o FAQ, a liberação vale em todos os aparelhos compatíveis e a assinatura aceita o Compartilhamento em Família.',
          '**Tela de privacidade.** As notas da versão 4.2.6 dizem que uma tela de privacidade oculta seus dados no seletor de apps.',
          '**Sem conta.** A política diz que não é preciso conta nem cadastro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, datada de 17 de agosto de 2024, o Privacy AI não coleta dados, não exige conta, processa pagamentos apenas pela App Store e cita o Lottie, uma biblioteca de animações, como único componente de terceiros.** O rótulo de privacidade da App Store diz «Dados não coletados», e o criador afirma que nenhum dado sai do aparelho.',
          'As fontes lidas não dizem de onde os arquivos dos modelos são baixados; essa etapa fica em aberto no fluxo de dados. A política diz que o app é para usuários a partir de 13 anos, enquanto a loja indica 17+. A política é anterior à versão de 2026 do app e talvez não descreva tudo o que a versão atual faz.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone, iPad ou Mac que querem um app de chat simples** para modelos abertos baixados e aceitam pagar por mais de um modelo.',
          '**Quem valoriza uma só compra para todos os aparelhos,** já que o criador diz que a liberação vale em todos os compatíveis.',
          '**Quem quer um app sem nenhuma compra** deve comparar antes as alternativas abaixo, porque só um modelo está incluído.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Afirmações de privacidade.** A ausência de coleta e o funcionamento no aparelho não foram conferidos no tráfego de rede, e a política é anterior à versão atual.',
          '**Origem e lista de modelos.** Não foi confirmado de onde vêm os modelos nem quais são oferecidos hoje.',
          '**Preços.** A loja e o site indicam valores diferentes; vale o preço da janela de compra.',
          '**Velocidade e qualidade.** Nenhum número foi encontrado e nada foi medido.',
          '**Identidade do criador.** O vendedor é um desenvolvedor individual; a política não traz endereço e não encontramos aviso legal.',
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
            'Diferença principal': 'Executa modelos abertos no aparelho via MLX; sem compras dentro do app listadas na análise',
          },
          {
            App: '[Pocket AI](/pt/power-local-llm/pocket-ai-review)',
            Plataformas: 'iPhone',
            'Preço / licença': 'Nível grátis / código fechado',
            'Diferença principal': 'App de chat local para iOS com nível grátis e catálogo de modelos',
          },
          {
            App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de chat offline de código aberto com perguntas sobre documentos no aparelho',
          },
          {
            App: '[KernelAI](/pt/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'App de chat que baixa modelos abertos e os executa no celular',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Privacy AI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Privacy AI é grátis?',
            a: 'O download é grátis e, segundo o criador, um modelo está incluído. Os outros exigem assinatura PRO ou compra única; a loja do Brasil lista compras dentro do app a partir de R$ 1,90, enquanto o site mostra outros valores.',
          },
          {
            q: 'O Privacy AI coleta meus dados?',
            a: 'Segundo o criador, não: a política diz que não coleta dados nem exige conta, e o rótulo da loja diz «Dados não coletados». A PromptQuorum não verificou isso, e a política é datada de 17 de agosto de 2024.',
          },
          {
            q: 'Em quais aparelhos o Privacy AI roda?',
            a: 'Segundo a página da loja, em iPhone e iPad com iOS ou iPadOS 17.0 ou superior, e em um Mac com macOS 14.0 ou superior e chip Apple M1 ou mais novo. Segundo o criador, o app mostra só os modelos que podem rodar no seu aparelho.',
          },
          {
            q: 'Posso compartilhar a assinatura com minha família?',
            a: 'Segundo o FAQ do criador, a assinatura aceita o Compartilhamento em Família. A loja diz que algumas compras dentro do app podem ser compartilhadas com um grupo familiar.',
          },
          {
            q: 'Qual é a versão mais recente do Privacy AI?',
            a: 'A App Store lista a versão 4.2.6, de 12 de outubro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Privacy AI é um app de chat para iPhone, iPad e Mac que, segundo o criador, executa modelos abertos baixados no aparelho e não coleta dados. Em contrapartida, inclui só um modelo, a loja e o site mostram preços diferentes, a política de privacidade é datada de 17 de agosto de 2024, nenhum repositório de código-fonte foi encontrado, não se encontrou a origem dos downloads de modelos, e nenhuma das afirmações de privacidade ou qualidade foi testada aqui. A última atualização tem 75 dias. Experimente primeiro o modelo incluído e confira o preço na janela de compra antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Privacy AI na App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185) — versão 4.2.6, compras dentro do app, requisitos e notas da versão, verificados em 26 de dezembro de 2026.',
          '[Site do Privacy AI](https://privacyai.app) — resumo do produto, verificado em 26 de dezembro de 2026.',
          '[Página de preços do Privacy AI](https://privacyai.app/our-pricing-plans/) — preços dos planos e FAQ, verificados em 26 de dezembro de 2026.',
          '[FAQ do Privacy AI](https://privacyai.app/frequently-asked-questions/) — modelos, aparelhos e Compartilhamento em Família.',
          '[Política de privacidade do Privacy AI](https://privacyai.app/privacypolicy/) — última atualização em 17 de agosto de 2024.',
          '[Termos e condições do Privacy AI](https://privacyai.app/terms-and-conditions/) — pagamentos e responsabilidade.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app grátis para modelos abertos em iPhone, iPad e Mac.',
          '[Análise do Pocket AI](/pt/power-local-llm/pocket-ai-review) — um app de chat local para iOS.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.',
          '[Análise do KernelAI](/pt/power-local-llm/kernelai-review) — um app de chat que executa modelos abertos no celular.',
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
    title: 'مراجعة Privacy AI: نموذج واحد مجاني والبقية مدفوعة',
    seoTitle: 'مراجعة Privacy AI: نموذج واحد مجاني والبقية مدفوعة',
    intro: 'Privacy AI تطبيق دردشة لـ iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة منزَّلة على الجهاز نفسه. تعكس هذه المراجعة صفحة App Store والموقع الرسمي وسياسة الخصوصية كما قرأناها في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Privacy AI تطبيق دردشة محلي لـ iPhone وiPad وMac يضم نموذجاً واحداً، وبقية النماذج تتطلب اشتراكاً أو شراءً لمرة واحدة. الأسعار وتاريخ السياسة والحدود.',
    twitterDescription: 'Privacy AI تطبيق دردشة محلي لـ iPhone وiPad وMac يضم نموذجاً واحداً، وبقية النماذج تتطلب اشتراكاً أو شراءً لمرة واحدة. الأسعار وتاريخ السياسة والحدود.',
    audience: 'أصحاب iPhone وiPad وMac الذين يريدون معرفة ما يتضمنه Privacy AI مجاناً، وكم تكلف النماذج الأخرى، وما الذي يغادر الجهاز، وأي ادعاءات لم تؤكدها المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Privacy AI',
    targetKeywords: [
      'مراجعة privacy ai',
      'تطبيق privacy ai',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'اشتراك privacy ai pro',
      'شراء privacy ai founders',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI (الإصدار 4.2.6، حُدّث في 12 أكتوبر 2026) تطبيق دردشة لـ iPhone وiPad وMac يأتي، بحسب موقعه، بنموذج لغوي واحد؛ ولفتح بقية النماذج يلزم اشتراك أو شراء لمرة واحدة.** كل ما يرد هنا هو أقوال المطوّر نفسه، لأن PromptQuorum لم تختبر التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل Privacy AI مجاني؟',
        answer: 'جزئياً فقط. تنزيل التطبيق مجاني، وبحسب أسئلة المطوّر الشائعة يتضمن نموذجاً واحداً؛ أما الوصول إلى كل النماذج الأخرى فيتطلب اشتراك PRO أو شراءً لمرة واحدة. ويعرض المتجر والموقع أسعاراً مختلفة.',
        bullets: [
          'يسرد App Store الأمريكي مشتريات داخل التطبيق منها PRO Monthly-Access بسعر $1.99 وPRO Yearly-Access بسعر $19.99.',
          'تعرض صفحة الأسعار في الموقع $0.99 شهرياً و$9.99 سنوياً وشراءً لمرة واحدة باسم Founders بسعر $14.99 يوصف بأنه عرض محدود المدة.',
          'يعمل التطبيق على iPhone وiPad مع iOS أو iPadOS 17.0 أو أحدث، وعلى Mac مع macOS 14.0 أو أحدث ومعالج Apple M1 أو أحدث.',
          'سياسة الخصوصية التي قرأناها مؤرخة في 17 أغسطس 2024، أي أقدم من إصدار التطبيق لعام 2026.',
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
        label: 'قبل تثبيت Privacy AI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Privacy AI؟',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI تطبيق دردشة لـ iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة منزَّلة على الجهاز ولا يجمع بيانات.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتستخدم النموذج المرفق وتدفع عبر Apple إن أردت النماذج الأخرى؛ وبحسب المطوّر لا تغادر أي بيانات الجهاز.',
          },
        ],
        items: [
          'الصيانة: إصدار App Store 4.2.6 مؤرخ في 12 أكتوبر 2026، أي قبل 75 يوماً من هذا الفحص، وصدر التطبيق أول مرة في 23 يوليو 2024؛ ولم يُفعَّل بعد تحذير مرور 90 يوماً.',
          'السعر: تنزيل مجاني مع نموذج واحد؛ وبقية النماذج تتطلب اشتراكاً أو شراءً لمرة واحدة، ويذكر المتجر والموقع مبالغ مختلفة.',
          'المنصات: iPhone وiPad (iOS أو iPadOS 17.0 أو أحدث) وMac (macOS 14.0 أو أحدث وApple M1 أو أحدث) بحسب المتجر.',
          'المطوّر: مطوّر فرد؛ ولا تذكر السياسة والشروط بلد شركة، لذلك لا يُعرض مقر.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Privacy AI ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والعمل دون إنترنت والجودة هو أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Privacy AI',
        content: '**يتضمن Privacy AI نموذجاً واحداً فقط، فتحقق من سعر النماذج الأخرى ومن قِدم سياسة الخصوصية قبل الاعتماد عليه.**',
        items: [
          'ما لا يبرزه نص المتجر: بحسب [الأسئلة الشائعة](https://privacyai.app/frequently-asked-questions/) يأتي التطبيق افتراضياً بنموذج LLM واحد، وكل النماذج الأخرى تتطلب اشتراكاً أو دفعة واحدة.',
          'حد معروف: تعرض [صفحة الأسعار](https://privacyai.app/our-pricing-plans/) في الموقع $0.99 شهرياً و$9.99 سنوياً و$14.99 دفعة واحدة، بينما يسرد المتجر الأمريكي PRO Monthly-Access بسعر $1.99 وPRO Yearly-Access بسعر $19.99، فتأكد من السعر في نافذة الشراء.',
          'احذر: [سياسة الخصوصية](https://privacyai.app/privacypolicy/) مؤرخة في 17 أغسطس 2024، ويصنّف المتجر التطبيق بتقييم +17 (ألفاظ نابية أو فكاهة فجة) بينما تقول السياسة +13.',
          'البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Pocket AI](/ar/power-local-llm/pocket-ai-review) أو [Private Mind](/ar/power-local-llm/private-mind-review) أو [KernelAI](/ar/power-local-llm/kernelai-review).',
          'ما تضيفه هذه الصفحة: فتح النماذج المدفوع وأرقام الأسعار المتضاربة وتاريخ السياسة في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Privacy AI ولم تختبره.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'ما هو Privacy AI؟',
        content: [
          '**Privacy AI تطبيق دردشة ينزّل، بحسب مطوّره، نماذج لغوية مفتوحة ويشغّلها على iPhone أو iPad أو Mac نفسه.** يذكر الموقع LLaMA وMistral وPhi3 وStableLM وGemma2 أمثلة، ويقول إن التطبيق يعرض فقط النماذج التي يمكن تشغيلها على جهازك، ويتيح ضبط درجة حرارة العينات وموجّه النظام وقيمة Top-p. ولم تطّلع PromptQuorum على قائمة النماذج الحالية داخل التطبيق.',
          'يُباع في [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) عبر مطوّر فرد ويُشرح في [privacyai.app](https://privacyai.app). وتقول [صفحة «من نحن»](https://privacyai.app/about/) لدى المطوّر إنه لا توجد خوادم سحابية ولا جمع للبيانات، وإن شراءً واحداً يصلح على كل أجهزتك. ولم يُعثر على مستودع للشيفرة المصدرية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Privacy AI من App Store، ولا يُعرض تنزيل آخر.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad وMac',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[privacyai.app](https://privacyai.app)',
          },
          {
            'الخيار': 'صفحة الأسعار',
            'كيف تحصل عليه': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            'الخيار': 'السعر في App Store الأمريكي',
            'كيف تحصل عليه': 'تنزيل مجاني؛ ومشتريات داخل التطبيق تبدأ من $1.99 بحسب الصفحة',
          },
        ],
        note: 'الإصدار الذي روجع: 4.2.6، مؤرخ في 12 أكتوبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المطوّر وقت الفحص. حجم التطبيق نحو 1 GB بحسب الصفحة، قبل أي نموذج إضافي. ويسرد المتجر أيضاً إصداراً لـ visionOS؛ ولا تغطيه هذه المراجعة.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Privacy AI إلى iOS أو iPadOS 17.0 أو أحدث، أو macOS 14.0 أو أحدث على Mac بمعالج Apple M1 أو أحدث.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 17.0 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث، ومعالج Apple M1 أو أحدث',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'بحسب المطوّر تظهر فقط التي تعمل على جهازك؛ واحد مرفق',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'التطبيق نحو 1 GB، إضافة إلى كل نموذج تنزّله',
          },
          {
            'البند': 'الاشتراك',
            'ما تقوله المصادر': 'اشتراك PRO أو شراء لمرة واحدة يفتح النماذج الأخرى؛ والمشاركة العائلية بحسب المطوّر',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': 'الإنجليزية والإسبانية بحسب صفحة المتجر',
          },
        ],
        note: 'لم نجد أرقاماً للسرعة أو الذاكرة أو البطارية، لذلك فالأداء على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحة المتجر أو موقع المطوّر، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**دردشة محلية.** بحسب الأسئلة الشائعة يمكن الدردشة مع النماذج المفتوحة المنزَّلة دون اتصال بالإنترنت متى كان نموذج على الجهاز.',
          '**اختيار النموذج.** قائمة نماذج مفتوحة تعتمد على الجهاز؛ ويذكر الموقع LLaMA وMistral وPhi3 وStableLM وGemma2.',
          '**الإعدادات.** بحسب الموقع يمكن تغيير درجة حرارة العينات وموجّه النظام وقيمة Top-p.',
          '**شراء واحد لكل الأجهزة.** بحسب الأسئلة الشائعة يسري الفتح على كل الأجهزة المتوافقة، ويدعم الاشتراك المشاركة العائلية.',
          '**شاشة الخصوصية.** تقول ملاحظات الإصدار 4.2.6 إن شاشة خصوصية تخفي بياناتك في مبدّل التطبيقات.',
          '**بلا حساب.** تقول السياسة إنه لا حاجة إلى حساب أو تسجيل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية المؤرخة في 17 أغسطس 2024، لا يجمع Privacy AI بيانات، ولا يحتاج إلى حساب، ويعالج المدفوعات عبر App Store فقط، ويذكر Lottie، وهي مكتبة رسوم متحركة، مكوّناً وحيداً من طرف ثالث.** وتسمية الخصوصية في App Store تقول «لا يتم جمع البيانات»، ويقول المطوّر إن لا بيانات تغادر الجهاز.',
          'لا تذكر المصادر التي قرأناها من أين تُنزَّل ملفات النماذج، فتبقى خطوة التنزيل مفتوحة في تدفق البيانات. وتقول السياسة إن التطبيق لمن هم في سن 13 فأكثر، بينما يعرض المتجر +17. والسياسة أقدم من إصدار التطبيق لعام 2026، وقد لا تصف كل ما يفعله الإصدار الحالي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone أو iPad أو Mac الراغبون في تطبيق دردشة بسيط** للنماذج المفتوحة المنزَّلة ولا يمانعون الدفع لأكثر من نموذج.',
          '**من يقدّرون شراءً واحداً لكل الأجهزة،** لأن المطوّر يقول إن الفتح يسري على كل الأجهزة المتوافقة.',
          '**من يريد تطبيقاً دون أي شراء** عليه مقارنة البدائل أدناه أولاً، لأن نموذجاً واحداً فقط مرفق.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات الخصوصية.** لم يُتحقق من عدم جمع البيانات ومن العمل على الجهاز بفحص حركة الشبكة، والسياسة أقدم من الإصدار الحالي.',
          '**مصدر النماذج وقائمتها.** لم يُؤكَّد من أين تأتي النماذج ولا أيها يُعرض اليوم.',
          '**الأسعار.** يذكر المتجر والموقع مبالغ مختلفة؛ والمعتمد هو السعر في نافذة الشراء.',
          '**السرعة والجودة.** لم نجد أرقاماً ولم نقِس شيئاً.',
          '**هوية المطوّر.** البائع مطوّر فرد؛ ولا تذكر السياسة عنواناً ولم نجد بيانات قانونية للموقع.',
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
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة على الجهاز عبر MLX؛ ولم تُسرد مشتريات داخلية وقت المراجعة',
          },
          {
            'التطبيق': '[Pocket AI](/ar/power-local-llm/pocket-ai-review)',
            'المنصات': 'iPhone',
            'السعر / الترخيص': 'مستوى مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة محلي لـ iOS بمستوى مجاني وفهرس نماذج',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق دردشة مفتوح المصدر دون إنترنت مع أسئلة عن المستندات على الجهاز',
          },
          {
            'التطبيق': '[KernelAI](/ar/power-local-llm/kernelai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة ينزّل نماذج مفتوحة ويشغّلها على الهاتف',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Privacy AI.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Privacy AI مجاني؟',
            a: 'التنزيل مجاني، وبحسب المطوّر يتضمن نموذجاً واحداً. أما النماذج الأخرى فتتطلب اشتراك PRO أو شراءً لمرة واحدة؛ ويسرد المتجر الأمريكي مشتريات داخلية تبدأ من $1.99، بينما يعرض الموقع أسعاراً شهرية وسنوية أقل.',
          },
          {
            q: 'هل يجمع Privacy AI بياناتي؟',
            a: 'بحسب المطوّر لا: تقول سياسته إنه لا يجمع بيانات ولا يحتاج إلى حساب، وتسمية المتجر تقول «لا يتم جمع البيانات». لم تتحقق PromptQuorum من ذلك، والسياسة مؤرخة في 17 أغسطس 2024.',
          },
          {
            q: 'على أي أجهزة يعمل Privacy AI؟',
            a: 'بحسب صفحة المتجر، على iPhone وiPad مع iOS أو iPadOS 17.0 أو أحدث، وعلى Mac مع macOS 14.0 أو أحدث ومعالج Apple M1 أو أحدث. وبحسب المطوّر يعرض التطبيق فقط النماذج التي يمكن تشغيلها على جهازك.',
          },
          {
            q: 'هل يمكنني مشاركة الاشتراك مع عائلتي؟',
            a: 'بحسب الأسئلة الشائعة لدى المطوّر يدعم الاشتراك المشاركة العائلية. ويقول المتجر إن بعض المشتريات داخل التطبيق قد تُشارك مع مجموعة العائلة.',
          },
          {
            q: 'ما أحدث إصدار من Privacy AI؟',
            a: 'يعرض App Store الإصدار 4.2.6 المؤرخ في 12 أكتوبر 2026. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Privacy AI تطبيق دردشة لـ iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة منزَّلة على الجهاز ولا يجمع بيانات. في المقابل يتضمن نموذجاً واحداً فقط، ويعرض المتجر والموقع أسعاراً مختلفة، وسياسة الخصوصية مؤرخة في 17 أغسطس 2024، ولم يُعثر على مستودع للشيفرة المصدرية، ولم يُعثر على مصدر لتنزيلات النماذج، ولم تُختبر هنا ادعاءاته عن الخصوصية والجودة. آخر تحديث قبل 75 يوماً. جرّب النموذج المرفق أولاً وتأكد من السعر في نافذة الشراء قبل الدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Privacy AI في App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) — الإصدار 4.2.6 والمشتريات داخل التطبيق والمتطلبات وملاحظات الإصدار، فُحصت في 26 ديسمبر 2026.',
          '[موقع Privacy AI](https://privacyai.app) — ملخص المنتج، فُحص في 26 ديسمبر 2026.',
          '[صفحة أسعار Privacy AI](https://privacyai.app/our-pricing-plans/) — أسعار الخطط والأسئلة الشائعة، فُحصت في 26 ديسمبر 2026.',
          '[الأسئلة الشائعة في Privacy AI](https://privacyai.app/frequently-asked-questions/) — النماذج والأجهزة والمشاركة العائلية.',
          '[سياسة خصوصية Privacy AI](https://privacyai.app/privacypolicy/) — آخر تحديث في 17 أغسطس 2024.',
          '[شروط وأحكام Privacy AI](https://privacyai.app/terms-and-conditions/) — المدفوعات والمسؤولية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني للنماذج المفتوحة على iPhone وiPad وMac.',
          '[مراجعة Pocket AI](/ar/power-local-llm/pocket-ai-review) — تطبيق دردشة محلي لـ iOS.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر دون إنترنت لـ iPhone وAndroid.',
          '[مراجعة KernelAI](/ar/power-local-llm/kernelai-review) — تطبيق دردشة يشغّل نماذج مفتوحة على الهاتف.',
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
    title: 'Privacy AI 评测：免费仅一个模型，其余付费',
    seoTitle: 'Privacy AI 评测：免费仅一个模型，其余付费',
    intro: 'Privacy AI 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据开发者称，它在设备上运行下载的开放模型。本评测基于2026年12月26日查阅的 App Store 页面、官网和隐私政策；PromptQuorum 没有安装或运行过它。',
    metaDescription: '本地聊天应用 Privacy AI（iPhone、iPad、Mac）只附带一个模型，其余需订阅或一次性购买。价格、隐私政策日期与局限一文看清。',
    twitterDescription: '本地聊天应用 Privacy AI（iPhone、iPad、Mac）只附带一个模型，其余需订阅或一次性购买。价格、隐私政策日期与局限一文看清。',
    audience: '想了解 Privacy AI 免费包含什么、其他模型要花多少钱、哪些数据会离开设备，以及哪些说法来源尚未证实的 iPhone、iPad 和 Mac 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Privacy AI 评测',
    targetKeywords: [
      'privacy ai 评测',
      'privacy ai 应用',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai pro 订阅',
      'privacy ai founders 买断',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI（版本4.2.6，2026年10月12日更新）是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据其官网称只附带一个语言模型，解锁其他模型需要订阅或一次性购买。** 这里描述的一切都是开发者自己的说法，因为 PromptQuorum 没有测试过这款应用。',
    quickAnswerTop: {
      zh: {
        question: 'Privacy AI 免费吗？',
        answer: '只有一部分免费。下载应用免费，据开发者的常见问题，附带一个模型；使用其他所有模型需要 PRO 订阅或一次性购买。商店和官网给出的价格并不一致。',
        bullets: [
          '美国 App Store 列出的应用内购买包括 PRO Monthly-Access $1.99 和 PRO Yearly-Access $19.99。',
          '官网价格页显示月付 $0.99、年付 $9.99，以及标为限时优惠的一次性 Founders 购买 $14.99。',
          '应用可在 iOS 或 iPadOS 17.0 及更高版本的 iPhone 和 iPad 上运行，也可在 macOS 14.0 或更高版本且为 Apple M1 芯片或更新的 Mac 上运行。',
          '所查阅的隐私政策日期为2024年8月17日，早于2026年的应用版本。',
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
        label: '安装 Privacy AI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Privacy AI 是什么？',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据开发者称，它在设备上运行下载的开放模型，并且不收集数据。',
          },
          {
            type: 'plain-terms',
            text: '安装应用，使用附带的模型，想用其他模型就通过 Apple 付费；据开发者称，没有数据离开设备。',
          },
        ],
        items: [
          '维护情况：App Store 版本4.2.6的日期是2026年10月12日，距本次核查75天，应用首次发布于2024年7月23日；90天过期警告尚未触发。',
          '价格：免费下载并附带一个模型；其他模型需订阅或一次性购买，商店与官网列出的金额不同。',
          '平台：据商店，iPhone 和 iPad（iOS 或 iPadOS 17.0 及以上）以及 Mac（macOS 14.0 及以上，Apple M1 及更新芯片）。',
          '开发者：个人开发者；政策和条款未给出公司所在国家，因此不显示公司所在地。',
          '依据：App Store 页面、官网和隐私政策，均于2026年12月26日查阅，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 Privacy AI。下文关于隐私、离线和质量的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Privacy AI 之前',
        content: '**Privacy AI 只附带一个模型，所以在依赖它之前，请先看清其他模型的价格和隐私政策有多旧。**',
        items: [
          '商店文字没有放在前面的信息：据[常见问题](https://privacyai.app/frequently-asked-questions/)，应用“默认附带一个 LLM”，其他所有模型都需要订阅或一次性付费。',
          '已知局限：官网的[价格页](https://privacyai.app/our-pricing-plans/)显示月付 $0.99、年付 $9.99、一次性 $14.99，而美国商店列出 PRO Monthly-Access $1.99 和 PRO Yearly-Access $19.99，因此请以购买对话框中的价格为准。',
          '需要留意：[隐私政策](https://privacyai.app/privacypolicy/)的日期是2024年8月17日；商店把应用评为 17+（不雅用语或粗俗幽默），而政策说适合13岁以上。',
          '替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[Pocket AI](/zh/power-local-llm/pocket-ai-review)、[Private Mind](/zh/power-local-llm/private-mind-review) 或 [KernelAI](/zh/power-local-llm/kernelai-review)。',
          '本页补充的内容：模型付费解锁、互相矛盾的价格数字和政策日期，集中在一处。',
        ],
        note: '2026年12月26日查阅；PromptQuorum 没有安装或测试过 Privacy AI。',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'Privacy AI 是什么？',
        content: [
          '**Privacy AI 是一款聊天应用，据开发者称，它下载开放语言模型，并直接在 iPhone、iPad 或 Mac 上运行。** 官网以 LLaMA、Mistral、Phi3、StableLM 和 Gemma2 为例，称应用只显示能在你的设备上运行的模型，并允许调整采样温度、系统提示词和 Top-p 值。PromptQuorum 没有看到应用内当前的模型列表。',
          '它由个人开发者在 [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) 上架，并在 [privacyai.app](https://privacyai.app) 介绍。开发者的[关于页面](https://privacyai.app/about/)称没有云服务器、不收集数据，并且一次购买可在你的所有设备上使用。没有找到源代码仓库。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Privacy AI 通过 App Store 安装；没有提供其他下载方式。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone、iPad、Mac',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            '选项': '官网',
            '获取方式': '[privacyai.app](https://privacyai.app)',
          },
          {
            '选项': '价格页',
            '获取方式': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            '选项': '美国 App Store 价格',
            '获取方式': '免费下载；据页面，应用内购买从 $1.99 起',
          },
        ],
        note: '评测版本：4.2.6，据 App Store 查询日期为2026年10月12日，是核查时开发方的最新更新。据页面，应用约1 GB，额外模型不计在内。商店还列出 visionOS 版本，本评测不涉及。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Privacy AI 需要 iOS 或 iPadOS 17.0 及更高版本，或在 Apple M1 及更新芯片的 Mac 上运行 macOS 14.0 及更高版本。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源的说法': 'iOS 或 iPadOS 17.0 及更高版本',
          },
          {
            '项目': 'Mac',
            '来源的说法': 'macOS 14.0 及更高版本，Apple M1 及更新芯片',
          },
          {
            '项目': '模型',
            '来源的说法': '据开发者称，只显示能在你的设备上运行的；附带一个',
          },
          {
            '项目': '存储',
            '来源的说法': '应用约1 GB，另加每个下载的模型',
          },
          {
            '项目': '订阅',
            '来源的说法': 'PRO 订阅或一次性购买可解锁其他模型；据开发者称支持家人共享',
          },
          {
            '项目': '语言',
            '来源的说法': '商店页面显示英语和西班牙语',
          },
        ],
        note: '没有找到速度、内存或电池的数字，因此你的设备上的性能未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自商店页面或开发者的官网，没有一项经过测试。**',
        ],
        items: [
          '**本地聊天。** 据常见问题，模型存入设备后，无需联网即可与下载的开放模型聊天。',
          '**模型选择。** 开放模型列表因设备而异；官网列出 LLaMA、Mistral、Phi3、StableLM 和 Gemma2。',
          '**设置。** 据官网，可修改采样温度、系统提示词和 Top-p 值。',
          '**一次购买，所有设备。** 据常见问题，解锁在所有兼容设备上有效，订阅支持家人共享。',
          '**隐私屏幕。** 4.2.6 的更新说明称，有一个隐私屏幕会在应用切换器中隐藏你的数据。',
          '**无需账号。** 政策称无需账号或注册。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据2024年8月17日的隐私政策，Privacy AI 不收集数据，无需账号，付款只通过 App Store 处理，并且只把动画库 Lottie 列为第三方组件。** App Store 隐私标签为“未收集数据”，开发者称没有数据离开设备。',
          '所查阅的来源没有说明模型文件从哪里下载，所以下载这一步在数据流向中仍是空白。政策称应用面向13岁以上用户，而商店标注为 17+。政策早于2026年的应用版本，可能没有描述当前版本的全部行为。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 iPhone、iPad 或 Mac、想要简单聊天应用的人**，用于下载的开放模型，并愿意为多个模型付费。',
          '**看重一次购买覆盖所有设备的人**，因为开发者称解锁在所有兼容设备上有效。',
          '**想要完全不用购买的应用的人**，应先对比下面的替代方案，因为只附带一个模型。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**隐私说法。** “不收集数据”和“在设备上运行”没有用网络流量核实，而且政策早于当前版本。',
          '**模型来源与列表。** 模型从哪里下载、现在提供哪些模型，均未得到确认。',
          '**价格。** 商店与官网金额不同，以购买对话框中的价格为准。',
          '**速度与质量。** 没有找到数字，也没有测量。',
          '**开发者身份。** 卖家是个人开发者；政策没有地址，也没有找到法律声明页面。',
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
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '通过 MLX 在设备上运行开放模型；评测时未列出应用内购买',
          },
          {
            '应用': '[Pocket AI](/zh/power-local-llm/pocket-ai-review)',
            '平台': 'iPhone',
            '价格 / 许可证': '免费层 / 闭源',
            '主要区别': '带免费层和模型目录的 iOS 本地聊天应用',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '可在设备上对文档提问的开源离线聊天应用',
          },
          {
            '应用': '[KernelAI](/zh/power-local-llm/kernelai-review)',
            '平台': 'iPhone、iPad、Android',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '下载开放模型并在手机上运行的聊天应用',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面确认当前价格、许可证和平台。它们均未与 Privacy AI 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Privacy AI 免费吗？',
            a: '下载免费，据开发者称附带一个模型。其他模型需要 PRO 订阅或一次性购买；美国商店列出的应用内购买从 $1.99 起，而官网显示的月付和年付价格更低。',
          },
          {
            q: 'Privacy AI 会收集我的数据吗？',
            a: '据开发者称不会：政策称不收集数据也无需账号，商店标签为“未收集数据”。PromptQuorum 尚未核实，且政策日期为2024年8月17日。',
          },
          {
            q: 'Privacy AI 能在哪些设备上运行？',
            a: '据商店页面，可在 iOS 或 iPadOS 17.0 及以上的 iPhone 和 iPad 上运行，也可在 macOS 14.0 及以上且为 Apple M1 及更新芯片的 Mac 上运行。据开发者称，应用只显示能在你的设备上运行的模型。',
          },
          {
            q: '可以和家人共享订阅吗？',
            a: '据开发者的常见问题，订阅支持家人共享。商店称部分应用内购买可与家庭组共享。',
          },
          {
            q: 'Privacy AI 的最新版本是什么？',
            a: 'App Store 显示版本4.2.6，日期为2026年10月12日。2026年12月26日核查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Privacy AI 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据开发者称，它在设备上运行下载的开放模型，并且不收集数据。另一方面，只附带一个模型，商店和官网的价格不一致，隐私政策日期为2024年8月17日，没有找到源代码仓库，也没有找到模型下载的来源，其隐私和质量说法也没有在这里测试。最近一次更新在75天前。建议先试用附带的模型，付款前在购买对话框中确认价格。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Privacy AI](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)：版本4.2.6、应用内购买、要求和更新说明，2026年12月26日查阅。',
          '[Privacy AI 官网](https://privacyai.app)：产品简介，2026年12月26日查阅。',
          '[Privacy AI 价格页](https://privacyai.app/our-pricing-plans/)：套餐价格和常见问题，2026年12月26日查阅。',
          '[Privacy AI 常见问题](https://privacyai.app/frequently-asked-questions/)：模型、设备和家人共享。',
          '[Privacy AI 隐私政策](https://privacyai.app/privacypolicy/)：最后更新于2024年8月17日。',
          '[Privacy AI 条款与条件](https://privacyai.app/terms-and-conditions/)：付款与责任。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Locally AI 评测](/zh/power-local-llm/locally-ai-review)：在 iPhone、iPad 和 Mac 上运行开放模型的免费应用。',
          '[Pocket AI 评测](/zh/power-local-llm/pocket-ai-review)：面向 iOS 的本地聊天应用。',
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review)：面向 iPhone 和 Android 的开源离线聊天应用。',
          '[KernelAI 评测](/zh/power-local-llm/kernelai-review)：在手机上运行开放模型的聊天应用。',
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
    title: 'Privacy AI 리뷰: 무료 모델은 하나, 나머지는 유료',
    seoTitle: 'Privacy AI 리뷰: 무료 모델은 하나, 나머지는 유료',
    intro: 'Privacy AI는 제작자에 따르면 내려받은 오픈 모델을 기기에서 실행하는 iPhone·iPad·Mac용 채팅 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 공식 웹사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: '로컬 AI 채팅 앱 Privacy AI(iPhone·iPad·Mac)는 모델 하나만 포함하고, 나머지는 구독이나 일회성 구매가 필요합니다. 가격과 방침 날짜, 한계.',
    twitterDescription: '로컬 AI 채팅 앱 Privacy AI(iPhone·iPad·Mac)는 모델 하나만 포함하고, 나머지는 구독이나 일회성 구매가 필요합니다. 가격과 방침 날짜, 한계.',
    audience: 'Privacy AI가 무료로 무엇을 포함하는지, 다른 모델은 얼마인지, 무엇이 기기 밖으로 나가는지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 iPhone·iPad·Mac 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Privacy AI 리뷰',
    targetKeywords: [
      'privacy ai 리뷰',
      'privacy ai 앱',
      'privacy ai offline chat bot',
      'privacy ai iphone',
      'privacy ai mac',
      'privacy ai pro 구독',
      'privacy ai founders 구매',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Mac',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Privacy AI(버전 4.2.6, 2026년 10월 12일 업데이트)는 공식 웹사이트에 따르면 언어 모델 하나만 포함하고 나머지를 쓰려면 구독이나 일회성 구매가 필요한 iPhone·iPad·Mac용 채팅 앱입니다.** 여기에 적은 내용은 모두 제작자의 설명이며, PromptQuorum은 이 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Privacy AI는 무료인가요?',
        answer: '일부만 무료입니다. 앱 다운로드는 무료이고 제작자의 FAQ에 따르면 모델 하나가 포함됩니다. 그 밖의 모든 모델을 쓰려면 PRO 구독이나 일회성 구매가 필요합니다. 스토어와 웹사이트의 가격 표시가 서로 다릅니다.',
        bullets: [
          '한국 App Store에는 인앱 구매로 PRO Monthly-Access가 ₩3,300으로 표시되어 있습니다.',
          '웹사이트 가격 페이지에는 월 $0.99, 연 $9.99, 기간 한정으로 소개된 일회성 Founders 구매 $14.99가 표시됩니다.',
          '앱은 iOS 또는 iPadOS 17.0 이상의 iPhone·iPad, 그리고 macOS 14.0 이상에 Apple M1 칩 이상인 Mac에서 실행됩니다.',
          '확인한 개인정보 처리방침은 2024년 8월 17일자로, 2026년 앱 버전보다 오래되었습니다.',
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
        label: 'Privacy AI를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Privacy AI란?',
        anchor: 'what-is-privacy-ai',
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
            text: 'Privacy AI는 제작자에 따르면 내려받은 오픈 모델을 기기에서 실행하고 데이터를 수집하지 않는 iPhone·iPad·Mac용 채팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치해 포함된 모델을 쓰고, 다른 모델이 필요하면 Apple을 통해 결제합니다. 제작자에 따르면 데이터는 기기 밖으로 나가지 않습니다.',
          },
        ],
        items: [
          '유지 관리: App Store 버전 4.2.6은 2026년 10월 12일자로 이번 확인 75일 전이며 첫 출시는 2024년 7월 23일입니다. 90일 경과 경고는 아직 켜지지 않았습니다.',
          '가격: 다운로드는 무료이고 모델 하나가 포함됩니다. 나머지는 구독이나 일회성 구매가 필요하며 스토어와 웹사이트의 금액이 다릅니다.',
          '플랫폼: 스토어 기준으로 iPhone·iPad(iOS 또는 iPadOS 17.0 이상)와 Mac(macOS 14.0 이상, Apple M1 이상).',
          '제작자: 개인 개발자입니다. 방침과 약관에 회사 소재 국가가 없어 소재지는 표시하지 않습니다.',
          '근거: App Store 정보, 웹사이트, 개인정보 처리방침(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Privacy AI를 설치, 실행, 측정하지 않았습니다. 아래의 개인정보, 오프라인, 품질 관련 내용은 제작자의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Privacy AI를 설치하기 전에',
        content: '**Privacy AI에는 모델이 하나만 포함되어 있으므로, 의존하기 전에 다른 모델의 가격과 개인정보 처리방침의 날짜를 확인하십시오.**',
        items: [
          '스토어 설명이 앞세우지 않는 점: [FAQ](https://privacyai.app/frequently-asked-questions/)에 따르면 앱에는 기본으로 LLM 하나가 포함되고, 나머지는 모두 구독이나 일회성 결제가 필요합니다.',
          '알려진 한계: 웹사이트의 [가격 페이지](https://privacyai.app/our-pricing-plans/)는 월 $0.99, 연 $9.99, 일회성 $14.99를 보여 주지만, 한국 스토어는 PRO Monthly-Access를 ₩3,300으로 표시합니다. 구매 창에서 가격을 확인하십시오.',
          '주의할 점: [개인정보 처리방침](https://privacyai.app/privacypolicy/)은 2024년 8월 17일자이고, 스토어는 연령 등급을 17+(비속어 또는 저속한 유머)로 표시하지만 방침은 13세 이상이라고 합니다.',
          '대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [Pocket AI](/ko/power-local-llm/pocket-ai-review), [Private Mind](/ko/power-local-llm/private-mind-review), [KernelAI](/ko/power-local-llm/kernelai-review).',
          '이 페이지가 더하는 것: 모델 유료 해제, 엇갈리는 가격 표시, 방침의 날짜를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일 확인. PromptQuorum은 Privacy AI를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-privacy-ai',
        title: 'Privacy AI란?',
        content: [
          '**Privacy AI는 제작자에 따르면 오픈 언어 모델을 내려받아 iPhone·iPad·Mac 자체에서 실행하는 채팅 앱입니다.** 웹사이트는 LLaMA, Mistral, Phi3, StableLM, Gemma2를 예로 들고, 앱이 사용자의 기기에서 실행 가능한 모델만 보여 주며 샘플링 온도, 시스템 프롬프트, Top-p 값을 조정할 수 있다고 설명합니다. 앱 안의 현재 모델 목록은 PromptQuorum이 확인하지 못했습니다.',
          '개인 개발자가 [App Store](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185)에서 판매하며 [privacyai.app](https://privacyai.app)에서 설명합니다. 제작자의 [소개 페이지](https://privacyai.app/about/)는 클라우드 서버도 데이터 수집도 없고 한 번의 구매가 모든 기기에서 유효하다고 말합니다. 소스 코드 저장소는 찾지 못했습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Privacy AI는 App Store에서 설치하며, 다른 다운로드 경로는 제공되지 않습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad·Mac',
            '입수 방법': '[App Store 페이지](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[privacyai.app](https://privacyai.app)',
          },
          {
            '항목': '가격 페이지',
            '입수 방법': '[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)',
          },
          {
            '항목': '한국 App Store 가격',
            '입수 방법': '다운로드 무료, 인앱 구매는 페이지 기준 ₩3,300부터',
          },
        ],
        note: '확인한 버전: 4.2.6. App Store 조회로 2026년 10월 12일자이며, 확인 시점의 개발 측 최신 업데이트입니다. 앱 자체는 페이지에 따르면 약 1 GB이고 추가 모델은 별도입니다. 스토어에는 visionOS 버전도 표시되지만 이 리뷰에서는 다루지 않습니다. 웹사이트의 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Privacy AI에는 iOS 또는 iPadOS 17.0 이상, 또는 Apple M1 칩 이상의 Mac에서 macOS 14.0 이상이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'iOS 또는 iPadOS 17.0 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상, Apple M1 칩 이상',
          },
          {
            '항목': '모델',
            '출처의 설명': '제작자에 따르면 기기에서 실행 가능한 것만 표시, 하나 포함',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '앱 약 1 GB에 내려받은 모델마다 추가',
          },
          {
            '항목': '구독',
            '출처의 설명': 'PRO 구독이나 일회성 구매로 다른 모델 해제, 가족 공유는 제작자 설명',
          },
          {
            '항목': '언어',
            '출처의 설명': '스토어 정보에 따르면 영어와 스페인어',
          },
        ],
        note: '속도, 메모리, 배터리 수치는 찾지 못했으므로 사용자의 기기에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 페이지와 제작자 웹사이트의 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 채팅.** FAQ에 따르면 모델이 기기에 있으면 인터넷 연결 없이 내려받은 오픈 모델과 채팅할 수 있습니다.',
          '**모델 선택.** 기기에 따라 달라지는 오픈 모델 목록이며 웹사이트는 LLaMA, Mistral, Phi3, StableLM, Gemma2를 언급합니다.',
          '**설정.** 웹사이트에 따르면 샘플링 온도, 시스템 프롬프트, Top-p 값을 바꿀 수 있습니다.',
          '**한 번 구매로 모든 기기.** FAQ에 따르면 해제는 호환되는 모든 기기에서 유효하고 구독은 가족 공유를 지원합니다.',
          '**개인정보 보호 화면.** 4.2.6 릴리스 노트에 따르면 앱 전환 화면에서 데이터를 가리는 보호 화면이 있습니다.',
          '**계정 불필요.** 방침에 따르면 계정이나 가입이 필요하지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2024년 8월 17일자 개인정보 처리방침에 따르면 Privacy AI는 데이터를 수집하지 않고, 계정이 필요 없으며, 결제는 App Store를 통해서만 처리하고, 제3자 구성 요소로는 애니메이션 라이브러리 Lottie만 언급합니다.** App Store 개인정보 라벨은 “데이터 수집 안 함”이며, 제작자는 데이터가 기기 밖으로 나가지 않는다고 말합니다.',
          '확인한 출처에는 모델 파일을 어디서 내려받는지 나와 있지 않아, 데이터 흐름 중 다운로드 단계는 열려 있습니다. 방침은 13세 이상 사용자용이라고 하지만 스토어는 17+로 표시합니다. 방침은 2026년 앱 버전보다 오래되어 현재 버전의 동작을 모두 설명하지 않을 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone·iPad·Mac으로 간단한 채팅 앱을 원하는 분.** 내려받은 오픈 모델을 쓰며 모델 하나 이상에 비용을 낼 수 있는 분.',
          '**한 번 구매로 모든 기기에서 쓰고 싶은 분.** 제작자에 따르면 해제는 호환되는 모든 기기에서 유효합니다.',
          '**구매 없이 쓰는 앱을 찾는 분.** 포함된 모델이 하나뿐이므로 먼저 아래 대안을 비교해 보십시오.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**개인정보 관련 설명.** 데이터를 수집하지 않고 기기에서만 처리한다는 주장은 네트워크 트래픽으로 검증하지 않았고, 방침은 현재 버전보다 오래되었습니다.',
          '**모델 출처와 목록.** 모델을 어디서 내려받는지와 현재 제공되는 모델은 확인하지 못했습니다.',
          '**가격.** 스토어와 웹사이트의 금액이 다르며 구매 창의 가격이 기준입니다.',
          '**속도와 품질.** 수치를 찾지 못했고 측정하지도 않았습니다.',
          '**제작자 신원.** 판매자는 개인 개발자이며, 방침에 주소가 없고 사업자 정보 표기도 찾지 못했습니다.',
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
            '주요 차이': 'MLX로 오픈 모델을 기기에서 실행, 확인 시 인앱 구매 표시 없음',
          },
          {
            '앱': '[Pocket AI](/ko/power-local-llm/pocket-ai-review)',
            '플랫폼': 'iPhone',
            '가격 / 라이선스': '무료 등급 / 비공개 소스',
            '주요 차이': '무료 등급과 모델 카탈로그가 있는 iOS용 로컬 채팅 앱',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '기기 안에서 문서에 질문할 수 있는 오픈소스 오프라인 채팅 앱',
          },
          {
            '앱': '[KernelAI](/ko/power-local-llm/kernelai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '주요 차이': '오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 자체 페이지에서 확인하십시오. 어느 것도 Privacy AI와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Privacy AI는 무료인가요?',
            a: '다운로드는 무료이고 제작자에 따르면 모델 하나가 포함됩니다. 다른 모델에는 PRO 구독이나 일회성 구매가 필요하며, 한국 스토어는 인앱 구매를 ₩3,300부터 표시하고 웹사이트는 다른 금액을 보여 줍니다.',
          },
          {
            q: 'Privacy AI는 내 데이터를 수집하나요?',
            a: '제작자에 따르면 아니요. 방침은 데이터를 수집하지 않고 계정도 필요 없다고 하며 스토어 라벨은 “데이터 수집 안 함”입니다. PromptQuorum은 이를 검증하지 않았고 방침은 2024년 8월 17일자입니다.',
          },
          {
            q: 'Privacy AI는 어떤 기기에서 실행되나요?',
            a: '스토어 정보에 따르면 iOS 또는 iPadOS 17.0 이상의 iPhone·iPad, 그리고 macOS 14.0 이상에 Apple M1 칩 이상인 Mac입니다. 제작자에 따르면 앱은 기기에서 실행 가능한 모델만 표시합니다.',
          },
          {
            q: '구독을 가족과 공유할 수 있나요?',
            a: '제작자의 FAQ에 따르면 구독은 가족 공유를 지원합니다. 스토어에는 일부 인앱 구매를 가족 그룹과 공유할 수 있다고 적혀 있습니다.',
          },
          {
            q: 'Privacy AI의 최신 버전은 무엇인가요?',
            a: 'App Store에는 버전 4.2.6(2026년 10월 12일자)이 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Privacy AI는 제작자에 따르면 내려받은 오픈 모델을 기기에서 실행하고 데이터를 수집하지 않는 iPhone·iPad·Mac용 채팅 앱입니다. 반면 포함된 모델은 하나뿐이고, 스토어와 웹사이트의 가격이 엇갈리며, 개인정보 처리방침은 2024년 8월 17일자이고, 소스 코드 저장소를 찾지 못했고, 모델 다운로드 출처를 찾지 못했고, 개인정보와 품질에 관한 설명은 여기서 테스트하지 않았습니다. 마지막 업데이트는 75일 전입니다. 먼저 포함된 모델을 써 보고 결제 전에 구매 창에서 가격을 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Privacy AI](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185): 버전 4.2.6, 인앱 구매, 요건, 릴리스 노트(2026년 12월 26일 확인).',
          '[Privacy AI 웹사이트](https://privacyai.app): 제품 개요(2026년 12월 26일 확인).',
          '[Privacy AI 가격 페이지](https://privacyai.app/our-pricing-plans/): 요금제 가격과 FAQ(2026년 12월 26일 확인).',
          '[Privacy AI FAQ](https://privacyai.app/frequently-asked-questions/): 모델, 기기, 가족 공유.',
          '[Privacy AI 개인정보 처리방침](https://privacyai.app/privacypolicy/): 2024년 8월 17일 최종 업데이트.',
          '[Privacy AI 이용 약관](https://privacyai.app/terms-and-conditions/): 결제와 책임.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review): iPhone·iPad·Mac에서 오픈 모델을 실행하는 무료 앱.',
          '[Pocket AI 리뷰](/ko/power-local-llm/pocket-ai-review): iOS용 로컬 채팅 앱.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review): iPhone과 Android용 오픈소스 오프라인 채팅 앱.',
          '[KernelAI 리뷰](/ko/power-local-llm/kernelai-review): 오픈 모델을 휴대폰에서 실행하는 채팅 앱.',
        ],
      },
    },
  },
}
