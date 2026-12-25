// Inferencer Review: free versus Professional plan, system minimums and data flow (FeatureAppPost)
// Slug: inferencer-review
// Companion to: lm-studio-review, omlx-review, osaurus-ai-review
// Sources (all read 2026-12-26, no hands-on testing): inferencer.com (home and plan list, download page, updates page, privacy policy, terms,
// about), Mac App Store version history (2.5.9 dated Dec 15, 2.5.10 shown as 3d ago; day-dated, year implied). robots.txt allows all crawlers.
// Operator named only as "Inferencer" (no entity, address or country in privacy, terms or about): no HQ flag.
// Prices ($9.99/month, $99.99/year) are vendor-billed USD via Apple: canonical fallback note in de/fr/es/pt/ja/ko.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://inferencer.com',
    nugget: {
      angle: 'headline token controls are in the paid plan',
      fact: 'Token probabilities, token entropy, token exclusions, Mixture-of-Experts control and prompt prefilling are listed under the Professional plan at $9.99 per month or $99.99 per year, while the home page leads with them.',
      sourceUrl: 'https://inferencer.com/#features',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Inferencer Review: Token Inspection Is a Paid Feature',
    seoTitle: 'Inferencer Review: Token Inspection Is a Paid Feature',
    intro: 'Inferencer is an app for running and controlling local AI models on Apple devices that, per its maker, lets you inspect token probabilities and serve models over a network. This review reflects its website, privacy policy, terms and Mac App Store version history read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Inferencer runs local AI models on Mac. Token probabilities and expert control need the paid Professional plan; free covers private on-device chat.',
    twitterDescription: 'Inferencer runs local AI models on Mac. Token probabilities and expert control need the paid Professional plan; free covers private on-device chat.',
    audience: 'Mac users who want to know what the free Inferencer plan includes, which headline features need the Professional plan, what the system minimums are, and which claims the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inferencer review',
    targetKeywords: [
      'inferencer review',
      'inferencer app mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer token probabilities',
      'inferencer professional price',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer (latest dated release 2.5.9, 15 December 2026) is a Mac, iPhone and iPad app for running local AI models, and its token probabilities, entropy and expert controls are listed under the paid Professional plan at $9.99 a month.** The free Personal plan covers private on-device use; every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'What does the free Inferencer plan include?',
        answer: 'According to the maker, the free Personal plan covers private on-device AI, multimodal and document inference, markdown rendering, 20GB of prompt caching and a trial of Professional features with token limits or timeouts. Token probabilities, token entropy, expert control and prompt prefilling are listed under Professional.',
        bullets: [
          'The download page lists macOS 15.7 or later with an M1-class chip or newer.',
          'Professional costs $9.99 per month or $99.99 per year, and Apple converts the price at checkout.',
          'Per the privacy policy, AI processing runs offline on the device by default.',
          'A Windows build is only a feature-limited early preview on the Microsoft Store, per the download page.',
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
        label: 'Before You Install Inferencer',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Inferencer?',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer is an app for running local AI models on Apple devices with controls such as token probabilities, expert settings and a private network server.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, download a model, and chat on the device; deeper controls and the encrypted server need a paid plan, according to the maker.',
          },
        ],
        items: [
          'Maintenance: the Mac App Store version history lists 2.5.9 on 15 December 2026 and 2.5.10 as three days old on 26 December; no stale-project warning applies.',
          'Free plan: private on-device use, 20GB prompt caching and a trial of paid features, per the maker’s plan list.',
          'Paid plan: Professional at $9.99 per month or $99.99 per year adds token inspection, multi-node clustering and an encrypted server, per the maker’s plan list.',
          'Maker: named only as “Inferencer”, with no company, address or country on the site.',
          'Basis: website, privacy policy, terms and Mac App Store version history, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Inferencer. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Inferencer',
        content: '**Inferencer’s headline token controls sit in a paid plan, and the site states no software license, version or release date, so check both before you rely on it.**',
        items: [
          'What the home page does not lead with: the [feature list](https://inferencer.com/#features) places token probabilities, token entropy, prompt prefilling and Mixture-of-Experts control under Professional, at $9.99 per month or $99.99 per year.',
          'Known limit: the [download page](https://inferencer.com/download/) lists macOS 15.7 with an M1-class chip or newer and gives no RAM figure, and model compression needs macOS 26.1 or later.',
          'Be careful: the [privacy policy](https://inferencer.com/privacy/) says processing is offline by default, but the optional server sends data to the devices you choose, and the website uses Google Analytics.',
          'Alternatives: [LM Studio](/power-local-llm/lm-studio-review), [oMLX](/power-local-llm/omlx-review) or [Osaurus](/power-local-llm/osaurus-ai-review).',
          'What this page adds: the free versus paid split, system minimums and data flow in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Inferencer.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'What Is Inferencer?',
        content: [
          '**Inferencer is an app that, per its website, lets you download, run and control local AI models on your own device instead of treating them as a black box.** The site lists token inspection, control over how many experts a Mixture-of-Experts model uses, prompt prefilling, custom tool calls, a private server with OpenAI, Anthropic and Ollama compatible APIs, persistent prompt caching, distributed inference across computers and model streaming.',
          'The maker is named only as “Inferencer” on [inferencer.com](https://inferencer.com), which links an updates page, a privacy policy, terms of service and a public roadmap on GitHub. No source repository or software license is linked, and the site calls its inferencing technology patent pending, which is the maker’s own claim.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Inferencer is installed from the App Store, with a link list on the maker’s download page.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac app',
            'How to get it': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            Option: 'Windows (early preview)',
            'How to get it': 'Microsoft Store, linked from [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            Option: 'Website',
            'How to get it': '[inferencer.com](https://inferencer.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            Option: 'Updates',
            'How to get it': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            Option: 'Roadmap and feedback',
            'How to get it': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'Version reviewed: 2.5.10 per the Mac App Store, which dated 2.5.9 to 15 December 2026 and showed 2.5.10 as three days old on 26 December 2026, the latest upstream update at the time of checking. The store shows release days without a year; PromptQuorum reads them as 2026. Per the maker, the Personal plan is free and Professional costs $9.99 per month or $99.99 per year, converted to local currency by Apple at checkout. Prices are US dollars billed by the vendor; prices in your country may differ. PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The download page publishes operating-system minimums but no RAM or disk figure; what you need depends mostly on the model you run.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'macOS 15.7 or later with an M1-class chip or newer',
          },
          {
            Item: 'iPhone, iPad, Vision Pro',
            'What the sources say': 'iOS 18.7, iPadOS 18.7 or visionOS 26 or later',
          },
          {
            Item: 'Model compression',
            'What the sources say': 'macOS 26.1 or later',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Feature-limited early preview on the Microsoft Store',
          },
          {
            Item: 'Models',
            'What the sources say': 'Downloaded in the app; the site links a Hugging Face collection',
          },
          {
            Item: 'Network server',
            'What the sources say': 'Optional, with SSL and IP settings; encrypted server is Professional',
          },
        ],
        note: 'No memory or storage minimum is published, so which models fit on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website; none has been tested.**',
        ],
        items: [
          '**Token inspection.** View token probabilities, entropy and token selection or exclusion; listed under Professional.',
          '**Expert control.** Adjust how many experts a Mixture-of-Experts model uses; listed under Professional.',
          '**Prompt prefilling and tools.** Seed the assistant message to steer output, and enable built-in or custom tool calls.',
          '**Private server.** Serve models over a local network or the internet with OpenAI, Anthropic and Ollama compatible APIs; the encrypted server and advanced controls are Professional.',
          '**Speed and memory.** Persistent prompt caching, batching, distributed inference across Macs, model streaming from storage and model and context compression.',
          '**Rendering.** Markdown with LaTeX, plus HTML and Python code previews.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, AI processing runs offline on your device by default, and no data is sent to online servers for it.** If you turn on the server feature, data goes only to devices you own or trust, according to the policy.',
          'The app states that it does not track or log usage, and anonymised crash logs are sent only if you enable that in your device settings. The policy says the website uses Google Analytics and logs visitor IP addresses. If device backups such as iCloud are on, your local data may be copied to your account. The policy shows no update date and names no legal entity or country.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic or the app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Apple silicon Mac owners** who want to run local AI models and see how a model picks its tokens.',
          '**Users who want a private server** on their network with OpenAI-compatible APIs and who accept a paid plan for the encrypted server.',
          '**People with several Macs** who are curious about distributed inference.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker’s speed claims, such as the faster streaming described on its updates page, were not measured by PromptQuorum.',
          '**Release dates.** The website gives no version or day; the App Store shows no calendar date for 2.5.10, and a store lookup returned an older 1.0.1 record, so which build each platform runs was not confirmed.',
          '**License and maker.** No software license, company name or country is stated.',
          '**Hardware needs.** No RAM or storage minimum is published.',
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
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Desktop app for downloading and chatting with local models',
          },
          {
            App: '[oMLX](/power-local-llm/omlx-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'MLX-based inference server with a menu-bar app',
          },
          {
            App: '[Osaurus](/power-local-llm/osaurus-ai-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local-first app that runs models on your device',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Inferencer.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Inferencer free?',
            a: 'The Personal plan is free. Professional costs $9.99 per month or $99.99 per year, per the maker, and adds token inspection, clustering and an encrypted server.',
          },
          {
            q: 'Does Inferencer work offline?',
            a: 'The privacy policy says AI processing runs offline on the device by default. PromptQuorum has not tested the app with the network off, and models are downloaded first.',
          },
          {
            q: 'Which Macs does Inferencer run on?',
            a: 'The download page lists macOS 15.7 or later with an M1-class chip or newer. Model compression needs macOS 26.1 or later.',
          },
          {
            q: 'Is there a Windows version?',
            a: 'The download page links a feature-limited early preview on the Microsoft Store. PromptQuorum has not tested it.',
          },
          {
            q: 'What is the latest version of Inferencer?',
            a: 'The Mac App Store version history lists 2.5.9 on 15 December 2026 and 2.5.10 as three days old on 26 December 2026. The [store page](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) shows no calendar date for 2.5.10.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inferencer is an actively updated app that, per its maker, runs local AI models on Apple devices with token-level controls, expert settings and a private server. Against that, its headline token features are in a $9.99 monthly plan, the site states no license, maker entity or release dates, the Windows build is an early preview, and none of its speed or privacy claims was tested here. Try the free plan with a small model before you pay.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Inferencer website](https://inferencer.com) — product summary and plan list, checked 26 December 2026.',
          '[Inferencer download page](https://inferencer.com/download/) — system minimums and store links.',
          '[Inferencer privacy policy](https://inferencer.com/privacy/) — data flow and telemetry.',
          '[Inferencer terms of service](https://inferencer.com/terms/) — warranty and liability terms.',
          '[Mac App Store listing](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — version history with day-dated releases.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app for downloading and chatting with local models.',
          '[oMLX Review](/power-local-llm/omlx-review) — an MLX-based inference server for Mac.',
          '[Osaurus Review](/power-local-llm/osaurus-ai-review) — a local-first app with an MIT license.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Inferencer Review: Token Inspection Is a Paid Feature',
      description: 'Inferencer review: app for running local AI models on Mac, iPhone and iPad. Free versus Professional plan, system minimums and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/inferencer-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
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
        audienceType: 'Mac users evaluating an app for running local AI models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Inferencer',
          url: 'https://inferencer.com',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, iOS, iPadOS, visionOS',
          softwareVersion: '2.5.10',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/inferencer-review',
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
          name: 'Inferencer Review',
          item: 'https://www.promptquorum.com/power-local-llm/inferencer-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Inferencer-Rezension: Token-Analyse im Bezahlplan',
    seoTitle: 'Inferencer-Rezension: Token-Analyse im Bezahlplan',
    intro: 'Inferencer ist eine App zum Ausführen und Steuern lokaler KI-Modelle auf Apple-Geräten, die laut Hersteller Token-Wahrscheinlichkeiten anzeigt und Modelle über ein Netzwerk bereitstellt. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen und Versionsverlauf im Mac App Store wieder, gelesen am 26. Dezember 2026; PromptQuorum hat Inferencer weder installiert noch ausgeführt.',
    metaDescription: 'Inferencer führt lokale KI-Modelle auf dem Mac aus. Token-Wahrscheinlichkeiten und Experten-Steuerung stehen im Bezahlplan; gratis: privates Chatten.',
    twitterDescription: 'Inferencer führt lokale KI-Modelle auf dem Mac aus. Token-Wahrscheinlichkeiten und Experten-Steuerung stehen im Bezahlplan; gratis: privates Chatten.',
    audience: 'Mac-Nutzer, die wissen möchten, was der kostenlose Inferencer-Plan enthält, welche Hauptfunktionen den Professional-Plan brauchen, welche Systemvoraussetzungen gelten und welche Angaben die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inferencer Rezension',
    targetKeywords: [
      'inferencer rezension',
      'inferencer app mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer token wahrscheinlichkeiten',
      'inferencer professional preis',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer (jüngste datierte Version 2.5.9 vom 15. Dezember 2026) ist eine Mac-, iPhone- und iPad-App zum Ausführen lokaler KI-Modelle, deren Token-Wahrscheinlichkeiten, Entropie und Experten-Steuerung im kostenpflichtigen Professional-Plan für 9,99 $ im Monat aufgeführt sind.** Der kostenlose Personal-Plan deckt die private Nutzung auf dem Gerät ab; alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Was enthält der kostenlose Inferencer-Plan?',
        answer: 'Laut Hersteller deckt der kostenlose Personal-Plan private KI auf dem Gerät, multimodale und Dokument-Inferenz, Markdown-Darstellung, 20 GB Prompt-Cache und eine Testphase der Professional-Funktionen mit Token- oder Zeitlimits ab. Token-Wahrscheinlichkeiten, Token-Entropie, Experten-Steuerung und Prompt-Vorbelegung stehen unter Professional.',
        bullets: [
          'Die Download-Seite nennt macOS 15.7 oder neuer mit einem Chip der M1-Klasse oder neuer.',
          'Professional kostet 9,99 $ pro Monat oder 99,99 $ pro Jahr; Apple rechnet den Preis beim Kauf um.',
          'Laut Datenschutzerklärung läuft die KI-Verarbeitung standardmäßig offline auf dem Gerät.',
          'Laut Download-Seite ist eine Windows-Version nur eine funktionsbeschränkte frühe Vorschau im Microsoft Store.',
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
        label: 'Bevor Sie Inferencer installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Inferencer?',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer ist eine App zum Ausführen lokaler KI-Modelle auf Apple-Geräten mit Funktionen wie Token-Wahrscheinlichkeiten, Experten-Einstellungen und einem privaten Netzwerkserver.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie aus dem App Store, laden ein Modell und chatten auf dem Gerät; tiefere Steuerung und der verschlüsselte Server brauchen laut Hersteller einen Bezahlplan.',
          },
        ],
        items: [
          'Pflege: Der Versionsverlauf im Mac App Store nennt 2.5.9 am 15. Dezember 2026 und 2.5.10 am 26. Dezember als drei Tage alt; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Gratisplan: private Nutzung auf dem Gerät, 20 GB Prompt-Cache und eine Testphase der Bezahlfunktionen, laut Plan-Liste des Herstellers.',
          'Bezahlplan: Professional für 9,99 $ pro Monat oder 99,99 $ pro Jahr ergänzt Token-Analyse, Multi-Node-Cluster und einen verschlüsselten Server, laut Plan-Liste des Herstellers.',
          'Hersteller: nur als „Inferencer“ genannt, ohne Firma, Adresse oder Land auf der Website.',
          'Grundlage: Website, Datenschutzerklärung, Nutzungsbedingungen und Versionsverlauf im Mac App Store, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Inferencer weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Inferencer installieren',
        content: '**Die zentralen Token-Funktionen von Inferencer stecken in einem Bezahlplan, und die Website nennt weder Softwarelizenz noch Version oder Veröffentlichungsdatum. Prüfen Sie das, bevor Sie sich darauf verlassen.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die [Funktionsliste](https://inferencer.com/#features) führt Token-Wahrscheinlichkeiten, Token-Entropie, Prompt-Vorbelegung und Experten-Steuerung unter Professional auf, für 9,99 $ pro Monat oder 99,99 $ pro Jahr.',
          'Bekannte Grenze: Die [Download-Seite](https://inferencer.com/download/) nennt macOS 15.7 mit einem Chip der M1-Klasse oder neuer und keine RAM-Angabe; die Modellkomprimierung braucht macOS 26.1 oder neuer.',
          'Vorsicht: Laut [Datenschutzerklärung](https://inferencer.com/privacy/) läuft die Verarbeitung standardmäßig offline, aber der optionale Server sendet Daten an die von Ihnen gewählten Geräte, und die Website nutzt Google Analytics.',
          'Alternativen: [LM Studio](/de/power-local-llm/lm-studio-review), [oMLX](/de/power-local-llm/omlx-review) oder [Osaurus](/de/power-local-llm/osaurus-ai-review).',
          'Was diese Seite ergänzt: die Trennung von kostenlos und bezahlt, Systemvoraussetzungen und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Inferencer nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'Was ist Inferencer?',
        content: [
          '**Inferencer ist laut Website eine App, mit der Sie lokale KI-Modelle auf Ihrem eigenen Gerät herunterladen, ausführen und steuern, statt sie als Blackbox zu behandeln.** Die Website nennt Token-Analyse, Steuerung der Expertenzahl bei Mixture-of-Experts-Modellen, Prompt-Vorbelegung, eigene Tool-Aufrufe, einen privaten Server mit OpenAI-, Anthropic- und Ollama-kompatiblen Schnittstellen, dauerhaften Prompt-Cache, verteilte Inferenz über mehrere Computer und Modell-Streaming.',
          'Der Hersteller ist auf [inferencer.com](https://inferencer.com) nur als „Inferencer“ genannt; die Seite verlinkt eine Update-Seite, eine Datenschutzerklärung, Nutzungsbedingungen und eine öffentliche Roadmap auf GitHub. Ein Quellcode-Repository oder eine Softwarelizenz ist nicht verlinkt, und die Website bezeichnet ihre Inferenz-Technik als zum Patent angemeldet, was eine Aussage des Herstellers ist.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Inferencer installieren Sie aus dem App Store; die Download-Seite des Herstellers listet die Links.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Mac-App',
            Bezugsquelle: '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            Option: 'iPhone und iPad',
            Bezugsquelle: '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            Option: 'Windows (frühe Vorschau)',
            Bezugsquelle: 'Microsoft Store, verlinkt von [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[inferencer.com](https://inferencer.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            Option: 'Updates',
            Bezugsquelle: '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            Option: 'Roadmap und Feedback',
            Bezugsquelle: '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'Geprüfte Version: 2.5.10 laut Mac App Store, der 2.5.9 auf den 15. Dezember 2026 datiert und 2.5.10 am 26. Dezember 2026 als drei Tage alt anzeigte, also zum Prüfzeitpunkt das jüngste Update. Der Store nennt Veröffentlichungstage ohne Jahr; PromptQuorum liest sie als 2026. Laut Hersteller ist der Personal-Plan kostenlos und Professional kostet 9,99 $ pro Monat oder 99,99 $ pro Jahr, von Apple beim Kauf in die Landeswährung umgerechnet. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die App nicht heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Download-Seite nennt Mindestversionen des Betriebssystems, aber keine Angabe zu RAM oder Speicher; was Sie brauchen, hängt vor allem vom ausgeführten Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 15.7 oder neuer mit einem Chip der M1-Klasse oder neuer',
          },
          {
            Punkt: 'iPhone, iPad, Vision Pro',
            'Was die Quellen sagen': 'iOS 18.7, iPadOS 18.7 oder visionOS 26 oder neuer',
          },
          {
            Punkt: 'Modellkomprimierung',
            'Was die Quellen sagen': 'macOS 26.1 oder neuer',
          },
          {
            Punkt: 'Windows',
            'Was die Quellen sagen': 'Funktionsbeschränkte frühe Vorschau im Microsoft Store',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'In der App geladen; die Website verlinkt eine Hugging-Face-Sammlung',
          },
          {
            Punkt: 'Netzwerkserver',
            'Was die Quellen sagen': 'Optional, mit SSL- und IP-Einstellungen; der verschlüsselte Server gehört zu Professional',
          },
        ],
        note: 'Es ist kein Speicher- oder RAM-Minimum veröffentlicht, daher ist unbekannt, welche Modelle auf Ihr Gerät passen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Token-Analyse.** Token-Wahrscheinlichkeiten, Entropie sowie Auswahl oder Ausschluss von Tokens ansehen; unter Professional aufgeführt.',
          '**Experten-Steuerung.** Einstellen, wie viele Experten ein Mixture-of-Experts-Modell nutzt; unter Professional aufgeführt.',
          '**Prompt-Vorbelegung und Werkzeuge.** Die Assistenten-Nachricht vorgeben, um die Ausgabe zu steuern, sowie eingebaute oder eigene Tool-Aufrufe aktivieren.',
          '**Privater Server.** Modelle im lokalen Netz oder über das Internet mit OpenAI-, Anthropic- und Ollama-kompatiblen Schnittstellen bereitstellen; der verschlüsselte Server und erweiterte Steuerung gehören zu Professional.',
          '**Tempo und Speicher.** Dauerhafter Prompt-Cache, Batching, verteilte Inferenz über mehrere Macs, Modell-Streaming vom Speicher sowie Modell- und Kontextkomprimierung.',
          '**Darstellung.** Markdown mit LaTeX sowie Code-Vorschau für HTML und Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung läuft die KI-Verarbeitung standardmäßig offline auf Ihrem Gerät, und dafür werden keine Daten an Online-Server gesendet.** Wenn Sie die Serverfunktion einschalten, gehen Daten laut Erklärung nur an Geräte, die Ihnen gehören oder denen Sie vertrauen.',
          'Die App gibt an, keine Nutzung zu verfolgen oder zu protokollieren; anonymisierte Absturzprotokolle werden nur gesendet, wenn Sie das in den Geräteeinstellungen aktivieren. Laut Erklärung nutzt die Website Google Analytics und protokolliert IP-Adressen von Besuchern. Sind Geräte-Backups wie iCloud aktiv, können Ihre lokalen Daten in Ihr Konto kopiert werden. Die Erklärung nennt kein Aktualisierungsdatum, keine juristische Person und kein Land.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder Netzwerkverkehr noch die App untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Besitzer eines Macs mit Apple Silicon**, die lokale KI-Modelle ausführen und sehen möchten, wie ein Modell seine Tokens wählt.',
          '**Nutzer, die einen privaten Server** im eigenen Netz mit OpenAI-kompatiblen Schnittstellen wollen und für den verschlüsselten Server einen Bezahlplan akzeptieren.',
          '**Menschen mit mehreren Macs**, die sich für verteilte Inferenz interessieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Die Tempoangaben des Herstellers, etwa zum schnelleren Streaming auf der Update-Seite, hat PromptQuorum nicht gemessen.',
          '**Veröffentlichungsdaten.** Die Website nennt weder Version noch Tag; der App Store zeigt für 2.5.10 kein Kalenderdatum, und eine Store-Abfrage lieferte einen älteren Eintrag 1.0.1, daher blieb offen, welchen Stand jede Plattform hat.',
          '**Lizenz und Hersteller.** Weder Softwarelizenz noch Firmenname oder Land werden genannt.',
          '**Hardwarebedarf.** Es ist kein RAM- oder Speicher-Minimum veröffentlicht.',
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
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            'Wichtigster Unterschied': 'Desktop-App zum Laden und Chatten mit lokalen Modellen',
          },
          {
            App: '[oMLX](/de/power-local-llm/omlx-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'MLX-basierter Inferenzserver mit Menüleisten-App',
          },
          {
            App: '[Osaurus](/de/power-local-llm/osaurus-ai-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Lokal-zuerst-App, die Modelle auf Ihrem Gerät ausführt',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite. Keine wurde gegen Inferencer getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Inferencer kostenlos?',
            a: 'Der Personal-Plan ist kostenlos. Professional kostet laut Hersteller 9,99 $ pro Monat oder 99,99 $ pro Jahr und ergänzt Token-Analyse, Cluster und einen verschlüsselten Server.',
          },
          {
            q: 'Funktioniert Inferencer offline?',
            a: 'Laut Datenschutzerklärung läuft die KI-Verarbeitung standardmäßig offline auf dem Gerät. PromptQuorum hat die App nicht ohne Netzwerk getestet, und Modelle müssen zuerst geladen werden.',
          },
          {
            q: 'Auf welchen Macs läuft Inferencer?',
            a: 'Die Download-Seite nennt macOS 15.7 oder neuer mit einem Chip der M1-Klasse oder neuer. Die Modellkomprimierung braucht macOS 26.1 oder neuer.',
          },
          {
            q: 'Gibt es eine Windows-Version?',
            a: 'Die Download-Seite verlinkt eine funktionsbeschränkte frühe Vorschau im Microsoft Store. PromptQuorum hat sie nicht getestet.',
          },
          {
            q: 'Welche Version von Inferencer ist die aktuelle?',
            a: 'Der Versionsverlauf im Mac App Store nennt 2.5.9 am 15. Dezember 2026 und 2.5.10 am 26. Dezember 2026 als drei Tage alt. Die [Store-Seite](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) zeigt für 2.5.10 kein Kalenderdatum.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Inferencer ist eine aktiv aktualisierte App, die laut Hersteller lokale KI-Modelle auf Apple-Geräten mit Token-Steuerung, Experten-Einstellungen und privatem Server ausführt. Dagegen stecken die zentralen Token-Funktionen in einem Monatsplan für 9,99 $, die Website nennt weder Lizenz noch Herstellerfirma oder Veröffentlichungsdaten, die Windows-Version ist eine frühe Vorschau, und keine Angabe zu Tempo oder Datenschutz wurde hier getestet. Probieren Sie den Gratisplan mit einem kleinen Modell, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Inferencer-Website](https://inferencer.com) — Produktüberblick und Planliste, geprüft am 26. Dezember 2026.',
          '[Inferencer-Download-Seite](https://inferencer.com/download/) — Systemvoraussetzungen und Store-Links.',
          '[Inferencer-Datenschutzerklärung](https://inferencer.com/privacy/) — Datenfluss und Telemetrie.',
          '[Inferencer-Nutzungsbedingungen](https://inferencer.com/terms/) — Gewährleistungs- und Haftungsbedingungen.',
          '[Mac-App-Store-Eintrag](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — Versionsverlauf mit tagesgenauen Veröffentlichungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LM Studio Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-App zum Laden und Chatten mit lokalen Modellen.',
          '[oMLX Rezension](/de/power-local-llm/omlx-review) — ein MLX-basierter Inferenzserver für den Mac.',
          '[Osaurus Rezension](/de/power-local-llm/osaurus-ai-review) — eine Lokal-zuerst-App unter MIT-Lizenz.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Reseña de Inferencer: el análisis de tokens es de pago',
    seoTitle: 'Reseña de Inferencer: análisis de tokens de pago',
    intro: 'Inferencer es una aplicación para ejecutar y controlar modelos de IA local en dispositivos Apple que, según su desarrollador, muestra las probabilidades de los tokens y sirve modelos por red. Esta reseña recoge su sitio web, política de privacidad, condiciones y el historial de versiones de la Mac App Store, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Inferencer ejecuta modelos de IA local en Mac. Las probabilidades de tokens y el control de expertos van en el plan de pago; gratis: chat privado.',
    twitterDescription: 'Inferencer ejecuta modelos de IA local en Mac. Las probabilidades de tokens y el control de expertos van en el plan de pago; gratis: chat privado.',
    audience: 'Usuarios de Mac que quieren saber qué incluye el plan gratuito de Inferencer, qué funciones principales exigen el plan Professional, cuáles son los requisitos del sistema y qué dejan abierto las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Inferencer',
    targetKeywords: [
      'reseña inferencer',
      'inferencer app mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer probabilidades de tokens',
      'inferencer professional precio',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer (última versión con fecha 2.5.9, 15 de diciembre de 2026) es una aplicación para Mac, iPhone e iPad que ejecuta modelos de IA local, y sus probabilidades de tokens, entropía y control de expertos figuran en el plan de pago Professional a 9,99 $ al mes.** El plan gratuito Personal cubre el uso privado en el dispositivo; todo el comportamiento descrito aquí son afirmaciones del desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Qué incluye el plan gratuito de Inferencer?',
        answer: 'Según el desarrollador, el plan gratuito Personal cubre IA privada en el dispositivo, inferencia multimodal y de documentos, Markdown, 20 GB de caché de prompts y una prueba de las funciones Professional con límites de tokens o de tiempo. Las probabilidades de tokens, la entropía, el control de expertos y el prerrelleno del prompt figuran en Professional.',
        bullets: [
          'La página de descarga indica macOS 15.7 o posterior con un chip de clase M1 o superior.',
          'Professional cuesta 9,99 $ al mes o 99,99 $ al año, y Apple convierte el precio al pagar.',
          'Según la política de privacidad, el procesamiento de IA se ejecuta sin conexión en el dispositivo por defecto.',
          'Según la página de descarga, una versión para Windows es solo una vista previa temprana con funciones limitadas en la Microsoft Store.',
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
        label: 'Antes de instalar Inferencer',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Inferencer?',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer es una aplicación para ejecutar modelos de IA local en dispositivos Apple, con funciones como probabilidades de tokens, ajustes de expertos y un servidor de red privado.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la App Store, descargas un modelo y chateas en el dispositivo; el control más fino y el servidor cifrado exigen un plan de pago, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: el historial de versiones de la Mac App Store lista la 2.5.9 el 15 de diciembre de 2026 y la 2.5.10 como de hace tres días el 26 de diciembre; no se aplica ninguna advertencia de proyecto abandonado.',
          'Plan gratuito: uso privado en el dispositivo, 20 GB de caché de prompts y una prueba de las funciones de pago, según la lista de planes del desarrollador.',
          'Plan de pago: Professional a 9,99 $ al mes o 99,99 $ al año añade análisis de tokens, clústeres multinodo y un servidor cifrado, según la lista de planes del desarrollador.',
          'Desarrollador: nombrado solo como «Inferencer», sin empresa, dirección ni país en el sitio.',
          'Base: sitio web, política de privacidad, condiciones e historial de versiones de la Mac App Store, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Inferencer. Las afirmaciones de abajo sobre velocidad, calidad y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Inferencer',
        content: '**Los controles de tokens más destacados de Inferencer están en un plan de pago, y el sitio no indica licencia de software, versión ni fecha de lanzamiento; compruébalo antes de depender de él.**',
        items: [
          'Lo que la página de inicio no destaca: la [lista de funciones](https://inferencer.com/#features) coloca las probabilidades de tokens, la entropía, el prerrelleno del prompt y el control de expertos en Professional, a 9,99 $ al mes o 99,99 $ al año.',
          'Límite conocido: la [página de descarga](https://inferencer.com/download/) indica macOS 15.7 con un chip de clase M1 o superior y ninguna cifra de RAM; la compresión de modelos exige macOS 26.1 o posterior.',
          'Cuidado: según la [política de privacidad](https://inferencer.com/privacy/), el procesamiento es sin conexión por defecto, pero el servidor opcional envía datos a los dispositivos que elijas, y el sitio usa Google Analytics.',
          'Alternativas: [LM Studio](/es/power-local-llm/lm-studio-review), [oMLX](/es/power-local-llm/omlx-review) u [Osaurus](/es/power-local-llm/osaurus-ai-review).',
          'Lo que añade esta página: la separación entre gratis y de pago, los requisitos del sistema y el flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Inferencer.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: '¿Qué es Inferencer?',
        content: [
          '**Inferencer es, según su sitio web, una aplicación que permite descargar, ejecutar y controlar modelos de IA local en tu propio dispositivo en lugar de tratarlos como una caja negra.** El sitio menciona análisis de tokens, control del número de expertos de un modelo Mixture-of-Experts, prerrelleno del prompt, llamadas a herramientas personalizadas, un servidor privado con API compatibles con OpenAI, Anthropic y Ollama, caché de prompts persistente, inferencia distribuida entre ordenadores y streaming de modelos.',
          'El desarrollador figura solo como «Inferencer» en [inferencer.com](https://inferencer.com), que enlaza una página de actualizaciones, una política de privacidad, condiciones de servicio y una hoja de ruta pública en GitHub. No se enlaza ningún repositorio de código fuente ni licencia de software, y el sitio califica su tecnología de inferencia como patente en trámite, lo que es una afirmación del desarrollador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Inferencer se instala desde la App Store, y la página de descarga del desarrollador lista los enlaces.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'Aplicación para Mac',
            'Dónde conseguirla': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            'Opción': 'iPhone y iPad',
            'Dónde conseguirla': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            'Opción': 'Windows (vista previa temprana)',
            'Dónde conseguirla': 'Microsoft Store, enlazada desde [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[inferencer.com](https://inferencer.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Dónde conseguirla': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            'Opción': 'Actualizaciones',
            'Dónde conseguirla': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            'Opción': 'Hoja de ruta y comentarios',
            'Dónde conseguirla': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'Versión revisada: 2.5.10 según la Mac App Store, que fecha la 2.5.9 el 15 de diciembre de 2026 y mostraba la 2.5.10 como de hace tres días el 26 de diciembre de 2026, la última actualización original en el momento de la comprobación. La tienda muestra los días de lanzamiento sin año; PromptQuorum los lee como 2026. Según el desarrollador, el plan Personal es gratuito y Professional cuesta 9,99 $ al mes o 99,99 $ al año, convertido a moneda local por Apple al pagar. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no descargó ni ejecutó la aplicación.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La página de descarga publica versiones mínimas del sistema, pero ninguna cifra de RAM o almacenamiento; lo que necesitas depende sobre todo del modelo que ejecutes.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'macOS 15.7 o posterior con un chip de clase M1 o superior',
          },
          {
            Elemento: 'iPhone, iPad, Vision Pro',
            'Lo que dicen las fuentes': 'iOS 18.7, iPadOS 18.7 o visionOS 26 o posterior',
          },
          {
            Elemento: 'Compresión de modelos',
            'Lo que dicen las fuentes': 'macOS 26.1 o posterior',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'Vista previa temprana con funciones limitadas en la Microsoft Store',
          },
          {
            Elemento: 'Modelos',
            'Lo que dicen las fuentes': 'Se descargan en la aplicación; el sitio enlaza una colección de Hugging Face',
          },
          {
            Elemento: 'Servidor de red',
            'Lo que dicen las fuentes': 'Opcional, con ajustes SSL e IP; el servidor cifrado es de Professional',
          },
        ],
        note: 'No se publica un mínimo de memoria o almacenamiento, así que se desconoce qué modelos caben en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del sitio web del desarrollador; ninguno se ha probado.**',
        ],
        items: [
          '**Análisis de tokens.** Ver probabilidades de tokens, entropía y la selección o exclusión de tokens; figura en Professional.',
          '**Control de expertos.** Ajustar cuántos expertos usa un modelo Mixture-of-Experts; figura en Professional.',
          '**Prerrelleno y herramientas.** Sembrar el mensaje del asistente para orientar la salida y activar llamadas a herramientas integradas o personalizadas.',
          '**Servidor privado.** Servir modelos por red local o por Internet con API compatibles con OpenAI, Anthropic y Ollama; el servidor cifrado y los controles avanzados son de Professional.',
          '**Velocidad y memoria.** Caché de prompts persistente, procesamiento por lotes, inferencia distribuida entre Mac, streaming de modelos desde el almacenamiento y compresión de modelos y de contexto.',
          '**Visualización.** Markdown con LaTeX y vistas previas de código HTML y Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, el procesamiento de IA se ejecuta sin conexión en tu dispositivo por defecto, y para ello no se envían datos a servidores en línea.** Si activas la función de servidor, los datos solo van a dispositivos que son tuyos o de confianza, según la política.',
          'La aplicación afirma que no rastrea ni registra el uso; los registros de fallos anonimizados solo se envían si lo activas en los ajustes del dispositivo. Según la política, el sitio usa Google Analytics y registra las direcciones IP de los visitantes. Si las copias de seguridad como iCloud están activas, tus datos locales pueden copiarse a tu cuenta. La política no muestra fecha de actualización ni entidad jurídica ni país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni la aplicación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de un Mac con Apple Silicon** que quieren ejecutar modelos de IA local y ver cómo un modelo elige sus tokens.',
          '**Usuarios que quieren un servidor privado** en su red con API compatibles con OpenAI y aceptan un plan de pago para el servidor cifrado.',
          '**Personas con varios Mac** interesadas en la inferencia distribuida.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** Las afirmaciones de velocidad del desarrollador, como el streaming más rápido descrito en su página de actualizaciones, no las midió PromptQuorum.',
          '**Fechas de lanzamiento.** El sitio no da versión ni día; la App Store no muestra fecha para la 2.5.10, y una consulta a la tienda devolvió un registro más antiguo 1.0.1, así que no se confirmó qué compilación usa cada plataforma.',
          '**Licencia y desarrollador.** No se indica licencia de software, empresa ni país.',
          '**Necesidades de hardware.** No se publica un mínimo de RAM o almacenamiento.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia principal': 'Aplicación de escritorio para descargar modelos locales y chatear con ellos',
          },
          {
            'Aplicación': '[oMLX](/es/power-local-llm/omlx-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Servidor de inferencia basado en MLX con aplicación en la barra de menús',
          },
          {
            'Aplicación': '[Osaurus](/es/power-local-llm/osaurus-ai-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Aplicación local primero que ejecuta los modelos en tu dispositivo',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas de cada aplicación en su propia ficha. Ninguna se probó frente a Inferencer.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Inferencer?',
            a: 'El plan Personal es gratuito. Según el desarrollador, Professional cuesta 9,99 $ al mes o 99,99 $ al año y añade análisis de tokens, clústeres y un servidor cifrado.',
          },
          {
            q: '¿Funciona Inferencer sin conexión?',
            a: 'Según la política de privacidad, el procesamiento de IA se ejecuta sin conexión en el dispositivo por defecto. PromptQuorum no probó la aplicación sin red, y los modelos se descargan primero.',
          },
          {
            q: '¿En qué Mac funciona Inferencer?',
            a: 'La página de descarga indica macOS 15.7 o posterior con un chip de clase M1 o superior. La compresión de modelos exige macOS 26.1 o posterior.',
          },
          {
            q: '¿Hay versión para Windows?',
            a: 'La página de descarga enlaza una vista previa temprana con funciones limitadas en la Microsoft Store. PromptQuorum no la ha probado.',
          },
          {
            q: '¿Cuál es la última versión de Inferencer?',
            a: 'El historial de versiones de la Mac App Store lista la 2.5.9 el 15 de diciembre de 2026 y la 2.5.10 como de hace tres días el 26 de diciembre de 2026. La [página de la tienda](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) no muestra fecha para la 2.5.10.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Inferencer es una aplicación actualizada activamente que, según su desarrollador, ejecuta modelos de IA local en dispositivos Apple con control de tokens, ajustes de expertos y servidor privado. En contra, sus controles de tokens más destacados están en un plan mensual de 9,99 $, el sitio no indica licencia, empresa ni fechas de lanzamiento, la versión para Windows es una vista previa temprana y ninguna de sus afirmaciones sobre velocidad o privacidad se probó aquí. Prueba el plan gratuito con un modelo pequeño antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Inferencer](https://inferencer.com) — resumen del producto y lista de planes, comprobados el 26 de diciembre de 2026.',
          '[Página de descarga de Inferencer](https://inferencer.com/download/) — requisitos del sistema y enlaces de tiendas.',
          '[Política de privacidad de Inferencer](https://inferencer.com/privacy/) — flujo de datos y telemetría.',
          '[Condiciones de servicio de Inferencer](https://inferencer.com/terms/) — garantía y responsabilidad.',
          '[Ficha de la Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — historial de versiones con lanzamientos fechados al día.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una aplicación de escritorio para descargar modelos locales y chatear con ellos.',
          '[Reseña de oMLX](/es/power-local-llm/omlx-review) — un servidor de inferencia basado en MLX para Mac.',
          '[Reseña de Osaurus](/es/power-local-llm/osaurus-ai-review) — una aplicación local primero con licencia MIT.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Avis Inferencer : l’analyse des jetons est payante',
    seoTitle: 'Avis Inferencer : l’analyse des jetons est payante',
    intro: 'Inferencer est une application pour exécuter et piloter des modèles d’IA locale sur les appareils Apple qui, selon son éditeur, affiche les probabilités des jetons et sert des modèles sur un réseau. Cet avis reprend son site, sa politique de confidentialité, ses conditions et l’historique des versions du Mac App Store, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Inferencer exécute des modèles d’IA locale sur Mac. Probabilités des jetons et contrôle des experts : offre payante ; l’offre gratuite : chat privé.',
    twitterDescription: 'Inferencer exécute des modèles d’IA locale sur Mac. Probabilités des jetons et contrôle des experts : offre payante ; l’offre gratuite : chat privé.',
    audience: 'Les utilisateurs de Mac qui veulent savoir ce que contient l’offre gratuite d’Inferencer, quelles fonctions phares exigent l’offre Professional, quelles sont les configurations minimales et ce que les sources laissent ouvert.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Inferencer',
    targetKeywords: [
      'avis inferencer',
      'inferencer app mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer probabilités des jetons',
      'inferencer professional prix',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer (dernière version datée 2.5.9, 15 décembre 2026) est une application Mac, iPhone et iPad pour exécuter des modèles d’IA locale, dont les probabilités des jetons, l’entropie et le contrôle des experts figurent dans l’offre payante Professional à 9,99 $ par mois.** L’offre gratuite Personal couvre l’usage privé sur l’appareil ; tous les comportements décrits ici sont des déclarations de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'Que contient l’offre gratuite d’Inferencer ?',
        answer: 'Selon l’éditeur, l’offre gratuite Personal couvre l’IA privée sur l’appareil, l’inférence multimodale et documentaire, l’affichage Markdown, 20 Go de cache de prompts et un essai des fonctions Professional avec limites de jetons ou de durée. Les probabilités des jetons, l’entropie, le contrôle des experts et le préremplissage du prompt figurent sous Professional.',
        bullets: [
          'La page de téléchargement indique macOS 15.7 ou plus récent avec une puce de classe M1 ou plus récente.',
          'Professional coûte 9,99 $ par mois ou 99,99 $ par an, et Apple convertit le prix au paiement.',
          'Selon la politique de confidentialité, le traitement IA s’exécute hors ligne sur l’appareil par défaut.',
          'Selon la page de téléchargement, une version Windows n’est qu’un aperçu précoce à fonctions limitées sur le Microsoft Store.',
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
        label: 'Avant d’installer Inferencer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’Inferencer ?',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer est une application pour exécuter des modèles d’IA locale sur les appareils Apple, avec des fonctions comme les probabilités des jetons, des réglages d’experts et un serveur réseau privé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, téléchargez un modèle et discutez sur l’appareil ; le contrôle plus fin et le serveur chiffré exigent une offre payante, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : l’historique des versions du Mac App Store indique la 2.5.9 le 15 décembre 2026 et la 2.5.10 comme vieille de trois jours le 26 décembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Offre gratuite : usage privé sur l’appareil, 20 Go de cache de prompts et un essai des fonctions payantes, selon la liste d’offres de l’éditeur.',
          'Offre payante : Professional à 9,99 $ par mois ou 99,99 $ par an ajoute l’analyse des jetons, le cluster multi-nœuds et un serveur chiffré, selon la liste des offres de l’éditeur.',
          'Éditeur : nommé seulement « Inferencer », sans société, adresse ni pays sur le site.',
          'Base : site, politique de confidentialité, conditions et historique des versions du Mac App Store, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Inferencer. Les affirmations ci-dessous sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Inferencer',
        content: '**Les contrôles de jetons phares d’Inferencer sont dans une offre payante, et le site n’indique ni licence logicielle, ni version, ni date de sortie ; vérifiez-le avant de vous y fier.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : la [liste des fonctions](https://inferencer.com/#features) place les probabilités des jetons, l’entropie, le préremplissage du prompt et le contrôle des experts sous Professional, à 9,99 $ par mois ou 99,99 $ par an.',
          'Limite connue : la [page de téléchargement](https://inferencer.com/download/) indique macOS 15.7 avec une puce de classe M1 ou plus récente et aucun chiffre de RAM ; la compression des modèles exige macOS 26.1 ou plus récent.',
          'Prudence : selon la [politique de confidentialité](https://inferencer.com/privacy/), le traitement est hors ligne par défaut, mais le serveur optionnel envoie des données aux appareils que vous choisissez, et le site utilise Google Analytics.',
          'Alternatives : [LM Studio](/fr/power-local-llm/lm-studio-review), [oMLX](/fr/power-local-llm/omlx-review) ou [Osaurus](/fr/power-local-llm/osaurus-ai-review).',
          'Ce que cette page apporte : la séparation gratuit et payant, les configurations minimales et le flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Inferencer.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'Qu’est-ce qu’Inferencer ?',
        content: [
          '**Inferencer est, selon son site, une application qui permet de télécharger, exécuter et piloter des modèles d’IA locale sur votre propre appareil au lieu de les traiter comme une boîte noire.** Le site cite l’analyse des jetons, le réglage du nombre d’experts d’un modèle Mixture-of-Experts, le préremplissage du prompt, des appels d’outils personnalisés, un serveur privé aux API compatibles OpenAI, Anthropic et Ollama, un cache de prompts persistant, l’inférence distribuée entre ordinateurs et le streaming de modèles.',
          'L’éditeur n’est nommé que « Inferencer » sur [inferencer.com](https://inferencer.com), qui renvoie vers une page de mises à jour, une politique de confidentialité, des conditions d’utilisation et une feuille de route publique sur GitHub. Aucun dépôt de code source ni licence logicielle n’est lié, et le site déclare sa technologie d’inférence en attente de brevet, ce qui est une affirmation de l’éditeur.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Inferencer s’installe depuis l’App Store, et la page de téléchargement de l’éditeur liste les liens.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'Application Mac',
            'Où l’obtenir': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            Option: 'iPhone et iPad',
            'Où l’obtenir': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            Option: 'Windows (aperçu précoce)',
            'Où l’obtenir': 'Microsoft Store, lié depuis [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[inferencer.com](https://inferencer.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            Option: 'Mises à jour',
            'Où l’obtenir': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            Option: 'Feuille de route et retours',
            'Où l’obtenir': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'Version examinée : 2.5.10 selon le Mac App Store, qui date la 2.5.9 du 15 décembre 2026 et montrait la 2.5.10 comme vieille de trois jours le 26 décembre 2026, soit la dernière mise à jour en amont au moment de la vérification. Le store affiche les jours de sortie sans année ; PromptQuorum les lit comme 2026. Selon l’éditeur, l’offre Personal est gratuite et Professional coûte 9,99 $ par mois ou 99,99 $ par an, converti en monnaie locale par Apple au paiement. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a pas téléchargé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La page de téléchargement publie des versions minimales du système, mais aucun chiffre de RAM ou de stockage ; ce qu’il vous faut dépend surtout du modèle exécuté.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 15.7 ou plus récent avec une puce de classe M1 ou plus récente',
          },
          {
            'Élément': 'iPhone, iPad, Vision Pro',
            'Ce que disent les sources': 'iOS 18.7, iPadOS 18.7 ou visionOS 26 ou plus récent',
          },
          {
            'Élément': 'Compression des modèles',
            'Ce que disent les sources': 'macOS 26.1 ou plus récent',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Aperçu précoce à fonctions limitées sur le Microsoft Store',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Téléchargés dans l’application ; le site renvoie vers une collection Hugging Face',
          },
          {
            'Élément': 'Serveur réseau',
            'Ce que disent les sources': 'Optionnel, avec réglages SSL et IP ; le serveur chiffré relève de Professional',
          },
        ],
        note: 'Aucun minimum de mémoire ou de stockage n’est publié ; on ignore donc quels modèles tiennent sur votre appareil.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Analyse des jetons.** Voir les probabilités des jetons, l’entropie et la sélection ou l’exclusion de jetons ; indiqué sous Professional.',
          '**Contrôle des experts.** Régler le nombre d’experts utilisés par un modèle Mixture-of-Experts ; indiqué sous Professional.',
          '**Préremplissage et outils.** Amorcer le message de l’assistant pour orienter la sortie, et activer des appels d’outils intégrés ou personnalisés.',
          '**Serveur privé.** Servir des modèles sur un réseau local ou sur Internet avec des API compatibles OpenAI, Anthropic et Ollama ; le serveur chiffré et les contrôles avancés relèvent de Professional.',
          '**Vitesse et mémoire.** Cache de prompts persistant, traitement par lots, inférence distribuée entre Mac, streaming de modèles depuis le stockage et compression des modèles et du contexte.',
          '**Affichage.** Markdown avec LaTeX, et aperçus de code HTML et Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, le traitement IA s’exécute hors ligne sur votre appareil par défaut, et aucune donnée n’est envoyée à des serveurs en ligne pour cela.** Si vous activez la fonction serveur, les données ne vont qu’aux appareils qui vous appartiennent ou auxquels vous faites confiance, selon la politique.',
          'L’application déclare ne pas suivre ni journaliser l’usage ; des journaux de plantage anonymisés ne sont envoyés que si vous l’activez dans les réglages de l’appareil. Selon la politique, le site utilise Google Analytics et enregistre les adresses IP des visiteurs. Si des sauvegardes comme iCloud sont actives, vos données locales peuvent être copiées vers votre compte. La politique n’indique ni date de mise à jour, ni entité juridique, ni pays.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires de Mac Apple Silicon** qui veulent exécuter des modèles d’IA locale et voir comment un modèle choisit ses jetons.',
          '**Les utilisateurs qui veulent un serveur privé** sur leur réseau avec des API compatibles OpenAI et acceptent une offre payante pour le serveur chiffré.',
          '**Les personnes qui ont plusieurs Mac** et s’intéressent à l’inférence distribuée.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Les affirmations de vitesse de l’éditeur, comme le streaming plus rapide décrit sur sa page de mises à jour, n’ont pas été mesurées par PromptQuorum.',
          '**Dates de sortie.** Le site ne donne ni version ni jour ; l’App Store n’affiche aucune date pour la 2.5.10, et une interrogation du store a renvoyé un enregistrement plus ancien 1.0.1, si bien que la version de chaque plateforme n’a pas été confirmée.',
          '**Licence et éditeur.** Aucune licence logicielle, société ni pays n’est indiqué.',
          '**Besoins matériels.** Aucun minimum de RAM ou de stockage n’est publié.',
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
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence principale': 'Application de bureau pour télécharger des modèles locaux et discuter avec eux',
          },
          {
            Application: '[oMLX](/fr/power-local-llm/omlx-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Serveur d’inférence basé sur MLX avec application dans la barre des menus',
          },
          {
            Application: '[Osaurus](/fr/power-local-llm/osaurus-ai-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application locale d’abord, qui exécute les modèles sur votre appareil',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes de chaque application sur sa propre fiche. Aucune n’a été testée face à Inferencer.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Inferencer est-il gratuit ?',
            a: 'L’offre Personal est gratuite. Selon l’éditeur, Professional coûte 9,99 $ par mois ou 99,99 $ par an et ajoute l’analyse des jetons, le cluster et un serveur chiffré.',
          },
          {
            q: 'Inferencer fonctionne-t-il hors ligne ?',
            a: 'Selon la politique de confidentialité, le traitement IA s’exécute hors ligne sur l’appareil par défaut. PromptQuorum n’a pas testé l’application sans réseau, et les modèles se téléchargent d’abord.',
          },
          {
            q: 'Sur quels Mac Inferencer fonctionne-t-il ?',
            a: 'La page de téléchargement indique macOS 15.7 ou plus récent avec une puce de classe M1 ou plus récente. La compression des modèles exige macOS 26.1 ou plus récent.',
          },
          {
            q: 'Existe-t-il une version Windows ?',
            a: 'La page de téléchargement renvoie vers un aperçu précoce à fonctions limitées sur le Microsoft Store. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Quelle est la dernière version d’Inferencer ?',
            a: 'L’historique des versions du Mac App Store indique la 2.5.9 le 15 décembre 2026 et la 2.5.10 comme vieille de trois jours le 26 décembre 2026. La [page du store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) n’affiche aucune date pour la 2.5.10.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inferencer est une application activement mise à jour qui, selon son éditeur, exécute des modèles d’IA locale sur les appareils Apple avec contrôle des jetons, réglages d’experts et serveur privé. En contrepartie, ses contrôles de jetons phares sont dans une offre mensuelle à 9,99 $, le site n’indique ni licence, ni société éditrice, ni dates de sortie, la version Windows est un aperçu précoce, et aucune de ses affirmations sur la vitesse ou la confidentialité n’a été testée ici. Essayez l’offre gratuite avec un petit modèle avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’Inferencer](https://inferencer.com) — présentation du produit et liste des offres, vérifiées le 26 décembre 2026.',
          '[Page de téléchargement d’Inferencer](https://inferencer.com/download/) — configurations minimales et liens des stores.',
          '[Politique de confidentialité d’Inferencer](https://inferencer.com/privacy/) — flux de données et télémétrie.',
          '[Conditions d’utilisation d’Inferencer](https://inferencer.com/terms/) — garantie et responsabilité.',
          '[Fiche du Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — historique des versions avec sorties datées au jour.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis LM Studio](/fr/power-local-llm/lm-studio-review) — une application de bureau pour télécharger des modèles locaux et discuter avec eux.',
          '[Avis oMLX](/fr/power-local-llm/omlx-review) — un serveur d’inférence basé sur MLX pour Mac.',
          '[Avis Osaurus](/fr/power-local-llm/osaurus-ai-review) — une application locale d’abord sous licence MIT.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Inferencerレビュー：トークン分析は有料プランの機能',
    seoTitle: 'Inferencerレビュー：トークン分析は有料プランの機能',
    intro: 'Inferencerは、開発元によれば、Apple端末でローカルAIモデルを実行・制御し、トークン確率の表示やネットワーク越しのモデル提供ができるアプリです。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、Mac App Storeのバージョン履歴に基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'InferencerはMacでローカルAIモデルを動かすアプリ。トークン確率やエキスパート制御は有料のProfessionalプランで、無料プランは端末内の非公開チャットが対象です。',
    twitterDescription: 'InferencerはMacでローカルAIモデルを動かすアプリ。トークン確率やエキスパート制御は有料のProfessionalプランで、無料プランは端末内の非公開チャットが対象です。',
    audience: 'Inferencerの無料プランの内容、主要機能のうちProfessionalが必要なもの、システム要件、情報源が未確認のままにしている点を知りたいMacユーザー。',
    readTime: '7分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inferencer レビュー',
    targetKeywords: [
      'inferencer レビュー',
      'inferencer mac アプリ',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer トークン確率',
      'inferencer professional 価格',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer（日付が確認できる最新版は2.5.9、2026年12月15日）はローカルAIモデルを動かすMac・iPhone・iPad向けアプリで、トークン確率、エントロピー、エキスパート制御は月額$9.99の有料Professionalプランに載っています。** 無料のPersonalプランは端末内での非公開利用が対象で、ここに書く動作はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Inferencerの無料プランには何が含まれますか？',
        answer: '開発元によれば、無料のPersonalプランは端末内のプライベートAI、マルチモーダルと文書の推論、Markdown表示、20GBのプロンプトキャッシュ、トークン数や時間に制限のあるProfessional機能の試用を含みます。トークン確率、トークンエントロピー、エキスパート制御、プロンプトの事前入力はProfessionalに載っています。',
        bullets: [
          'ダウンロードページにはM1クラス以降のチップを搭載したmacOS 15.7以降と記載されています。',
          'Professionalは月額$9.99または年額$99.99で、Appleが購入時に現地通貨へ換算します。',
          'プライバシーポリシーによれば、AI処理は既定で端末上のオフラインで行われます。',
          'ダウンロードページによれば、Windows版はMicrosoft Storeの機能限定の早期プレビューにとどまります。',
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
        label: 'Inferencerを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferencerとは？',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencerは、トークン確率、エキスパート設定、非公開のネットワークサーバーなどを備え、Apple端末でローカルAIモデルを動かすアプリです。',
          },
          {
            type: 'plain-terms',
            text: '開発元によれば、App Storeからインストールしてモデルを入れ、端末上でチャットします。より細かい制御や暗号化サーバーは有料プランが必要です。',
          },
        ],
        items: [
          '保守状況：Mac App Storeのバージョン履歴では2.5.9が2026年12月15日、2.5.10が12月26日時点で3日前と表示されており、放置プロジェクトの警告は該当しません。',
          '無料プラン：開発元のプラン一覧によれば、端末内の非公開利用、20GBのプロンプトキャッシュ、有料機能の試用が含まれます。',
          '有料プラン：月額$9.99または年額$99.99のProfessionalでトークン分析、マルチノードのクラスタリング、暗号化サーバーが加わります（開発元のプラン一覧による）。',
          '開発元：サイト上は「Inferencer」とだけ記載され、会社名、住所、国は示されていません。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、Mac App Storeのバージョン履歴。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはInferencerをインストール、実行、測定していません。以下の速度、品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inferencerを入れる前に',
        content: '**Inferencerの目玉であるトークン制御は有料プランにあり、サイトにはソフトウェアのライセンス、バージョン、リリース日の記載がありません。頼る前に確認してください。**',
        items: [
          'トップページで強調されていない点：[機能一覧](https://inferencer.com/#features)では、トークン確率、トークンエントロピー、プロンプトの事前入力、エキスパート制御がProfessional（月額$9.99、年額$99.99）に分類されています。',
          '既知の制限：[ダウンロードページ](https://inferencer.com/download/)にはM1クラス以降のチップのmacOS 15.7とあるだけでRAMの数値はなく、モデル圧縮にはmacOS 26.1以降が必要です。',
          '注意：[プライバシーポリシー](https://inferencer.com/privacy/)は処理が既定でオフラインだとしますが、任意のサーバー機能は選んだ端末にデータを送り、サイトはGoogleアナリティクスを使っています。',
          '代替：[LM Studio](/ja/power-local-llm/lm-studio-review)、[oMLX](/ja/power-local-llm/omlx-review)、[Osaurus](/ja/power-local-llm/osaurus-ai-review)。',
          'このページの付加価値：無料と有料の切り分け、システム要件、データの流れを1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはInferencerをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'Inferencerとは？',
        content: [
          '**Inferencerは、公式サイトによれば、ローカルAIモデルをブラックボックスとして扱わず、自分の端末でダウンロード・実行・制御できるアプリです。** サイトでは、トークン分析、Mixture-of-Expertsモデルが使うエキスパート数の調整、プロンプトの事前入力、カスタムのツール呼び出し、OpenAI・Anthropic・Ollama互換APIを備えた非公開サーバー、永続的なプロンプトキャッシュ、複数コンピュータにまたがる分散推論、モデルのストリーミングが紹介されています。',
          '開発元は[inferencer.com](https://inferencer.com)では「Inferencer」とだけ記載され、更新ページ、プライバシーポリシー、利用規約、GitHub上の公開ロードマップがリンクされています。ソースコードのリポジトリやソフトウェアのライセンスはリンクされておらず、推論技術を特許出願中としていますが、これは開発元自身の主張です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**InferencerはApp Storeからインストールし、開発元のダウンロードページにリンクが一覧されています。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'Macアプリ',
            '入手方法': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            '入手先': 'iPhone・iPad',
            '入手方法': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            '入手先': 'Windows（早期プレビュー）',
            '入手方法': 'Microsoft Store、[inferencer.com/download](https://inferencer.com/download/)からリンク',
          },
          {
            '入手先': '公式サイト',
            '入手方法': '[inferencer.com](https://inferencer.com)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            '入手先': '更新情報',
            '入手方法': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            '入手先': 'ロードマップとフィードバック',
            '入手方法': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: '確認したバージョンはMac App Storeの2.5.10で、同ストアは2.5.9を2026年12月15日と日付表示し、2.5.10は2026年12月26日時点で3日前と表示していました。確認時点で最新の更新です。ストアは日付を年なしで表示しており、PromptQuorumは2026年として読んでいます。開発元によれば、Personalプランは無料で、Professionalは月額$9.99または年額$99.99、購入時にAppleが現地通貨へ換算します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**ダウンロードページはOSの最低バージョンを示していますが、RAMやストレージの数値は示していません。必要な環境は主に動かすモデルで決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'M1クラス以降のチップを搭載したmacOS 15.7以降',
          },
          {
            '項目': 'iPhone、iPad、Vision Pro',
            '情報源の記載': 'iOS 18.7、iPadOS 18.7、visionOS 26以降',
          },
          {
            '項目': 'モデル圧縮',
            '情報源の記載': 'macOS 26.1以降',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'Microsoft Storeの機能限定の早期プレビュー',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'アプリ内でダウンロード。サイトはHugging Faceのコレクションにリンク',
          },
          {
            '項目': 'ネットワークサーバー',
            '情報源の記載': '任意。SSLとIPの設定あり。暗号化サーバーはProfessional',
          },
        ],
        note: 'メモリやストレージの最小要件は公開されていないため、どのモデルが端末に収まるかは不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて開発元のサイトに基づくもので、いずれも検証していません。**',
        ],
        items: [
          '**トークン分析。** トークン確率、エントロピー、トークンの選択・除外を確認できます。Professionalに分類されています。',
          '**エキスパート制御。** Mixture-of-Expertsモデルが使うエキスパート数を調整できます。Professionalに分類されています。',
          '**事前入力とツール。** アシスタントのメッセージを先に入れて出力を誘導でき、組み込みまたはカスタムのツール呼び出しを有効にできます。',
          '**非公開サーバー。** OpenAI・Anthropic・Ollama互換APIで、ローカルネットワークまたはインターネット経由でモデルを提供します。暗号化サーバーと高度な制御はProfessionalです。',
          '**速度とメモリ。** 永続的なプロンプトキャッシュ、バッチ処理、複数のMacにまたがる分散推論、ストレージからのモデルストリーミング、モデルとコンテキストの圧縮。',
          '**表示。** LaTeX対応のMarkdownと、HTMLおよびPythonのコードプレビュー。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、AI処理は既定で端末上のオフラインで行われ、そのためにオンラインのサーバーへデータが送られることはありません。** サーバー機能を有効にした場合、データは自分が所有する端末か信頼する端末にのみ送られるとポリシーは述べています。',
          'アプリは利用状況を追跡も記録もしないとしており、匿名化されたクラッシュログは端末の設定で有効にした場合のみ送信されます。ポリシーによれば、サイトはGoogleアナリティクスを使い、訪問者のIPアドレスを記録します。iCloudなどの端末バックアップが有効なら、ローカルデータがアカウントにコピーされる可能性があります。ポリシーには更新日、法人名、国の記載がありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。PromptQuorumはネットワーク通信もアプリも検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple Siliconを搭載したMacの所有者**で、ローカルAIモデルを動かし、モデルがどうトークンを選ぶかを見たい人。',
          '**ネットワーク上に非公開サーバーを置きたい人**で、OpenAI互換APIを使い、暗号化サーバーのために有料プランを受け入れられる人。',
          '**複数のMacを持つ人**で、分散推論に関心がある人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 更新ページで説明されている高速なストリーミングなど、開発元の速度に関する主張はPromptQuorumでは測定していません。',
          '**リリース日。** サイトにはバージョンも日付もなく、App Storeは2.5.10に暦日を示さず、ストア照会では古い1.0.1の記録が返ったため、各プラットフォームのビルドは確認できていません。',
          '**ライセンスと開発元。** ソフトウェアのライセンス、会社名、国は示されていません。',
          '**必要なハードウェア。** RAMやストレージの最小値は公開されていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／プロプライエタリ',
            '主な違い': 'ローカルモデルをダウンロードしてチャットするデスクトップアプリ',
          },
          {
            'アプリ': '[oMLX](/ja/power-local-llm/omlx-review)',
            '対応OS': 'Mac',
            '価格・ライセンス': '無料／Apache-2.0',
            '主な違い': 'メニューバーアプリを備えたMLXベースの推論サーバー',
          },
          {
            'アプリ': '[Osaurus](/ja/power-local-llm/osaurus-ai-review)',
            '対応OS': 'Mac、Windows',
            '価格・ライセンス': '無料／MIT',
            '主な違い': 'モデルを端末上で動かすローカル優先のアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応OSは各アプリの公式ページで確認してください。Inferencerとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Inferencerは無料ですか？',
            a: 'Personalプランは無料です。開発元によれば、Professionalは月額$9.99または年額$99.99で、トークン分析、クラスタリング、暗号化サーバーが加わります。',
          },
          {
            q: 'Inferencerはオフラインで動きますか？',
            a: 'プライバシーポリシーによれば、AI処理は既定で端末上のオフラインで行われます。PromptQuorumはネットワークを切った状態を試しておらず、モデルは先にダウンロードが必要です。',
          },
          {
            q: 'InferencerはどのMacで動きますか？',
            a: 'ダウンロードページにはM1クラス以降のチップを搭載したmacOS 15.7以降とあります。モデル圧縮にはmacOS 26.1以降が必要です。',
          },
          {
            q: 'Windows版はありますか？',
            a: 'ダウンロードページはMicrosoft Storeの機能限定の早期プレビューにリンクしています。PromptQuorumは検証していません。',
          },
          {
            q: 'Inferencerの最新バージョンは？',
            a: 'Mac App Storeのバージョン履歴では2.5.9が2026年12月15日、2.5.10が2026年12月26日時点で3日前と表示されています。[ストアのページ](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)に2.5.10の暦日はありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Inferencerは更新が活発なアプリで、開発元によれば、Apple端末でローカルAIモデルをトークン制御、エキスパート設定、非公開サーバー付きで動かせます。一方で、目玉のトークン機能は月額$9.99のプランにあり、サイトにはライセンス、運営主体、リリース日の記載がなく、Windows版は早期プレビューで、速度やプライバシーの主張も今回は検証していません。支払う前に、無料プランで小さなモデルを試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Inferencer公式サイト](https://inferencer.com) — 製品概要とプラン一覧。2026年12月26日確認。',
          '[Inferencerのダウンロードページ](https://inferencer.com/download/) — システム要件とストアへのリンク。',
          '[Inferencerのプライバシーポリシー](https://inferencer.com/privacy/) — データの流れとテレメトリ。',
          '[Inferencerの利用規約](https://inferencer.com/terms/) — 保証と責任に関する条項。',
          '[Mac App Storeのページ](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — 日付つきリリースを含むバージョン履歴。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — ローカルモデルをダウンロードしてチャットするデスクトップアプリ。',
          '[oMLXレビュー](/ja/power-local-llm/omlx-review) — Mac向けのMLXベースの推論サーバー。',
          '[Osaurusレビュー](/ja/power-local-llm/osaurus-ai-review) — MITライセンスのローカル優先アプリ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Análise do Inferencer: a análise de tokens é paga',
    seoTitle: 'Análise do Inferencer: a análise de tokens é paga',
    intro: 'O Inferencer é um aplicativo para executar e controlar modelos de IA local em dispositivos Apple que, segundo o desenvolvedor, mostra probabilidades de tokens e serve modelos por rede. Esta análise reflete o site, a política de privacidade, os termos e o histórico de versões da Mac App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Inferencer roda modelos de IA local no Mac. Probabilidades de tokens e controle de especialistas ficam no plano pago; o grátis cobre o chat privado.',
    twitterDescription: 'O Inferencer roda modelos de IA local no Mac. Probabilidades de tokens e controle de especialistas ficam no plano pago; o grátis cobre o chat privado.',
    audience: 'Usuários de Mac que querem saber o que o plano gratuito do Inferencer inclui, quais recursos principais exigem o plano Professional, quais são os requisitos do sistema e o que as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Inferencer',
    targetKeywords: [
      'análise inferencer',
      'inferencer app mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer probabilidades de tokens',
      'inferencer professional preço',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O Inferencer (última versão datada 2.5.9, de 15 de dezembro de 2026) é um aplicativo para Mac, iPhone e iPad que executa modelos de IA local, e suas probabilidades de tokens, entropia e controle de especialistas estão listados no plano pago Professional, a US$ 9,99 por mês.** O plano gratuito Personal cobre o uso privado no dispositivo; todo o comportamento descrito aqui são declarações do desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O que o plano gratuito do Inferencer inclui?',
        answer: 'Segundo o desenvolvedor, o plano gratuito Personal cobre IA privada no dispositivo, inferência multimodal e de documentos, Markdown, 20 GB de cache de prompts e um teste dos recursos Professional com limites de tokens ou de tempo. Probabilidades de tokens, entropia, controle de especialistas e preenchimento prévio do prompt estão listados no Professional.',
        bullets: [
          'A página de download indica macOS 15.7 ou posterior com um chip da classe M1 ou mais recente.',
          'O Professional custa US$ 9,99 por mês ou US$ 99,99 por ano, e a Apple converte o preço no pagamento.',
          'Segundo a política de privacidade, o processamento de IA roda offline no dispositivo por padrão.',
          'Segundo a página de download, uma versão para Windows é apenas uma prévia inicial com funções limitadas na Microsoft Store.',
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
        label: 'Antes de instalar o Inferencer',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Inferencer?',
        anchor: 'what-is-inferencer',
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
            text: 'O Inferencer é um aplicativo para executar modelos de IA local em dispositivos Apple, com recursos como probabilidades de tokens, ajustes de especialistas e um servidor de rede privado.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala pela App Store, baixa um modelo e conversa no dispositivo; o controle mais fino e o servidor criptografado exigem um plano pago, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: o histórico de versões da Mac App Store lista a 2.5.9 em 15 de dezembro de 2026 e a 2.5.10 como de três dias atrás em 26 de dezembro; nenhum aviso de projeto abandonado se aplica.',
          'Plano gratuito: uso privado no dispositivo, 20 GB de cache de prompts e um teste dos recursos pagos, conforme a lista de planos do desenvolvedor.',
          'Plano pago: o Professional, a US$ 9,99 por mês ou US$ 99,99 por ano, acrescenta análise de tokens, cluster multinó e um servidor criptografado, segundo a lista de planos do desenvolvedor.',
          'Desenvolvedor: citado apenas como «Inferencer», sem empresa, endereço ou país no site.',
          'Base: site, política de privacidade, termos e histórico de versões da Mac App Store, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Inferencer. As afirmações abaixo sobre velocidade, qualidade e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Inferencer',
        content: '**Os controles de tokens de destaque do Inferencer ficam em um plano pago, e o site não informa licença de software, versão nem data de lançamento; confira isso antes de depender dele.**',
        items: [
          'O que a página inicial não destaca: a [lista de recursos](https://inferencer.com/#features) coloca probabilidades de tokens, entropia, preenchimento prévio do prompt e controle de especialistas no Professional, a US$ 9,99 por mês ou US$ 99,99 por ano.',
          'Limite conhecido: a [página de download](https://inferencer.com/download/) indica macOS 15.7 com um chip da classe M1 ou mais recente e nenhum valor de RAM; a compressão de modelos exige macOS 26.1 ou posterior.',
          'Cuidado: segundo a [política de privacidade](https://inferencer.com/privacy/), o processamento é offline por padrão, mas o servidor opcional envia dados aos dispositivos que você escolher, e o site usa o Google Analytics.',
          'Alternativas: [LM Studio](/pt/power-local-llm/lm-studio-review), [oMLX](/pt/power-local-llm/omlx-review) ou [Osaurus](/pt/power-local-llm/osaurus-ai-review).',
          'O que esta página acrescenta: a divisão entre grátis e pago, os requisitos do sistema e o fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Inferencer.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'O que é o Inferencer?',
        content: [
          '**O Inferencer é, segundo o site, um aplicativo que permite baixar, executar e controlar modelos de IA local no seu próprio dispositivo, em vez de tratá-los como uma caixa-preta.** O site cita análise de tokens, controle do número de especialistas de um modelo Mixture-of-Experts, preenchimento prévio do prompt, chamadas de ferramentas personalizadas, um servidor privado com APIs compatíveis com OpenAI, Anthropic e Ollama, cache de prompts persistente, inferência distribuída entre computadores e streaming de modelos.',
          'O desenvolvedor aparece apenas como «Inferencer» em [inferencer.com](https://inferencer.com), que aponta para uma página de atualizações, uma política de privacidade, termos de serviço e um roteiro público no GitHub. Nenhum repositório de código-fonte nem licença de software é indicado, e o site chama sua tecnologia de inferência de patente pendente, o que é uma afirmação do desenvolvedor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Inferencer é instalado pela App Store, e a página de download do desenvolvedor lista os links.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'Aplicativo para Mac',
            'Onde obter': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            'Opção': 'iPhone e iPad',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            'Opção': 'Windows (prévia inicial)',
            'Onde obter': 'Microsoft Store, indicada em [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[inferencer.com](https://inferencer.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            'Opção': 'Atualizações',
            'Onde obter': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            'Opção': 'Roteiro e feedback',
            'Onde obter': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'Versão analisada: 2.5.10 conforme a Mac App Store, que data a 2.5.9 em 15 de dezembro de 2026 e mostrava a 2.5.10 como de três dias atrás em 26 de dezembro de 2026, a atualização mais recente da origem no momento da checagem. A loja mostra os dias de lançamento sem ano; a PromptQuorum os lê como 2026. Segundo o desenvolvedor, o plano Personal é gratuito e o Professional custa US$ 9,99 por mês ou US$ 99,99 por ano, convertido para a moeda local pela Apple no pagamento. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não baixou nem executou o aplicativo.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A página de download publica versões mínimas do sistema, mas nenhum valor de RAM ou armazenamento; o que você precisa depende sobretudo do modelo que rodar.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 15.7 ou posterior com um chip da classe M1 ou mais recente',
          },
          {
            Item: 'iPhone, iPad, Vision Pro',
            'O que as fontes dizem': 'iOS 18.7, iPadOS 18.7 ou visionOS 26 ou posterior',
          },
          {
            Item: 'Compressão de modelos',
            'O que as fontes dizem': 'macOS 26.1 ou posterior',
          },
          {
            Item: 'Windows',
            'O que as fontes dizem': 'Prévia inicial com funções limitadas na Microsoft Store',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Baixados no aplicativo; o site indica uma coleção do Hugging Face',
          },
          {
            Item: 'Servidor de rede',
            'O que as fontes dizem': 'Opcional, com ajustes de SSL e IP; o servidor criptografado é do Professional',
          },
        ],
        note: 'Nenhum mínimo de memória ou armazenamento é publicado, então não se sabe quais modelos cabem no seu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site do desenvolvedor; nenhum foi testado.**',
        ],
        items: [
          '**Análise de tokens.** Ver probabilidades de tokens, entropia e a seleção ou exclusão de tokens; listada no Professional.',
          '**Controle de especialistas.** Ajustar quantos especialistas um modelo Mixture-of-Experts usa; listado no Professional.',
          '**Preenchimento prévio e ferramentas.** Semear a mensagem do assistente para orientar a saída e ativar chamadas de ferramentas integradas ou personalizadas.',
          '**Servidor privado.** Servir modelos em rede local ou pela internet com APIs compatíveis com OpenAI, Anthropic e Ollama; o servidor criptografado e os controles avançados são do Professional.',
          '**Velocidade e memória.** Cache de prompts persistente, processamento em lote, inferência distribuída entre Macs, streaming de modelos a partir do armazenamento e compressão de modelo e de contexto.',
          '**Exibição.** Markdown com LaTeX e pré-visualização de código HTML e Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o processamento de IA roda offline no seu dispositivo por padrão, e nenhum dado é enviado a servidores online para isso.** Se você ativar o recurso de servidor, os dados vão apenas a dispositivos seus ou de confiança, segundo a política.',
          'O aplicativo afirma não rastrear nem registrar o uso; registros de falhas anonimizados só são enviados se você ativar isso nos ajustes do dispositivo. Segundo a política, o site usa o Google Analytics e registra endereços IP de visitantes. Se backups como o iCloud estiverem ativos, seus dados locais podem ser copiados para sua conta. A política não mostra data de atualização, entidade jurídica nem país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o aplicativo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac com Apple Silicon** que querem rodar modelos de IA local e ver como um modelo escolhe seus tokens.',
          '**Usuários que querem um servidor privado** na própria rede com APIs compatíveis com OpenAI e aceitam um plano pago para o servidor criptografado.',
          '**Pessoas com vários Macs** interessadas em inferência distribuída.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** As afirmações de velocidade do desenvolvedor, como o streaming mais rápido descrito na página de atualizações, não foram medidas pela PromptQuorum.',
          '**Datas de lançamento.** O site não informa versão nem dia; a App Store não mostra data para a 2.5.10, e uma consulta à loja retornou um registro mais antigo 1.0.1, então não se confirmou qual compilação cada plataforma usa.',
          '**Licença e desenvolvedor.** Nenhuma licença de software, empresa ou país é informada.',
          '**Necessidades de hardware.** Nenhum mínimo de RAM ou armazenamento é publicado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            Aplicativo: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / proprietária',
            'Diferença principal': 'Aplicativo de desktop para baixar modelos locais e conversar com eles',
          },
          {
            Aplicativo: '[oMLX](/pt/power-local-llm/omlx-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Servidor de inferência baseado em MLX com aplicativo na barra de menus',
          },
          {
            Aplicativo: '[Osaurus](/pt/power-local-llm/osaurus-ai-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Aplicativo local primeiro que roda os modelos no seu dispositivo',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada aplicativo na própria página. Nenhum foi testado contra o Inferencer.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Inferencer é gratuito?',
            a: 'O plano Personal é gratuito. Segundo o desenvolvedor, o Professional custa US$ 9,99 por mês ou US$ 99,99 por ano e acrescenta análise de tokens, cluster e um servidor criptografado.',
          },
          {
            q: 'O Inferencer funciona offline?',
            a: 'Segundo a política de privacidade, o processamento de IA roda offline no dispositivo por padrão. A PromptQuorum não testou o aplicativo sem rede, e os modelos precisam ser baixados antes.',
          },
          {
            q: 'Em quais Macs o Inferencer roda?',
            a: 'A página de download indica macOS 15.7 ou posterior com um chip da classe M1 ou mais recente. A compressão de modelos exige macOS 26.1 ou posterior.',
          },
          {
            q: 'Existe versão para Windows?',
            a: 'A página de download indica uma prévia inicial com funções limitadas na Microsoft Store. A PromptQuorum não a testou.',
          },
          {
            q: 'Qual é a versão mais recente do Inferencer?',
            a: 'O histórico de versões da Mac App Store lista a 2.5.9 em 15 de dezembro de 2026 e a 2.5.10 como de três dias atrás em 26 de dezembro de 2026. A [página da loja](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) não mostra data para a 2.5.10.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Inferencer é um aplicativo atualizado ativamente que, segundo o desenvolvedor, executa modelos de IA local em dispositivos Apple com controle de tokens, ajustes de especialistas e servidor privado. Em contrapartida, seus controles de tokens de destaque estão em um plano mensal de US$ 9,99, o site não informa licença, empresa nem datas de lançamento, a versão para Windows é uma prévia inicial e nenhuma de suas afirmações de velocidade ou privacidade foi testada aqui. Experimente o plano gratuito com um modelo pequeno antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Inferencer](https://inferencer.com) — resumo do produto e lista de planos, conferidos em 26 de dezembro de 2026.',
          '[Página de download do Inferencer](https://inferencer.com/download/) — requisitos do sistema e links das lojas.',
          '[Política de privacidade do Inferencer](https://inferencer.com/privacy/) — fluxo de dados e telemetria.',
          '[Termos de serviço do Inferencer](https://inferencer.com/terms/) — garantia e responsabilidade.',
          '[Página da Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — histórico de versões com lançamentos datados por dia.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um aplicativo de desktop para baixar modelos locais e conversar com eles.',
          '[Análise do oMLX](/pt/power-local-llm/omlx-review) — um servidor de inferência baseado em MLX para Mac.',
          '[Análise do Osaurus](/pt/power-local-llm/osaurus-ai-review) — um aplicativo local primeiro com licença MIT.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة Inferencer: تحليل الرموز ميزة في الخطة المدفوعة',
    seoTitle: 'مراجعة Inferencer: تحليل الرموز ميزة في الخطة المدفوعة',
    intro: 'Inferencer تطبيق لتشغيل نماذج الذكاء الاصطناعي المحلي والتحكم فيها على أجهزة Apple، ويعرض بحسب مطوّره احتمالات الرموز ويقدّم النماذج عبر الشبكة. تعكس هذه المراجعة موقعه وسياسة الخصوصية وشروط الاستخدام وسجل إصدارات Mac App Store كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'Inferencer يشغّل نماذج ذكاء محلية على Mac. احتمالات الرموز والتحكم بالخبراء في الخطة المدفوعة، والخطة المجانية تغطي محادثة خاصة على الجهاز.',
    twitterDescription: 'Inferencer يشغّل نماذج ذكاء محلية على Mac. احتمالات الرموز والتحكم بالخبراء في الخطة المدفوعة، والخطة المجانية تغطي محادثة خاصة على الجهاز.',
    audience: 'مستخدمو Mac الذين يريدون معرفة ما تتضمنه خطة Inferencer المجانية، وأي الميزات الرئيسية تتطلب خطة Professional، وما الحد الأدنى للنظام، وما الذي تتركه المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Inferencer',
    targetKeywords: [
      'مراجعة inferencer',
      'inferencer تطبيق mac',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer احتمالات الرموز',
      'inferencer professional السعر',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer (أحدث إصدار مؤرَّخ 2.5.9 بتاريخ 15 ديسمبر 2026) تطبيق لأجهزة Mac وiPhone وiPad لتشغيل نماذج الذكاء الاصطناعي المحلي، وتُدرج احتمالات الرموز والإنتروبيا والتحكم بالخبراء ضمن خطة Professional المدفوعة بسعر 9.99 دولارًا شهريًا.** تغطي خطة Personal المجانية الاستخدام الخاص على الجهاز؛ وكل ما يُوصف هنا هو أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'ماذا تتضمن خطة Inferencer المجانية؟',
        answer: 'بحسب المطوّر تغطي خطة Personal المجانية الذكاء الاصطناعي الخاص على الجهاز والاستدلال متعدد الوسائط وعلى المستندات وعرض Markdown و20 غيغابايت من ذاكرة المطالبات المؤقتة وتجربة لميزات Professional بحدود للرموز أو المهلة. وتُدرج احتمالات الرموز وإنتروبيا الرموز والتحكم بالخبراء والتعبئة المسبقة للمطالبة ضمن Professional.',
        bullets: [
          'تذكر صفحة التنزيل macOS 15.7 أو أحدث مع شريحة من فئة M1 أو أحدث.',
          'تكلّف Professional 9.99 دولارًا شهريًا أو 99.99 دولارًا سنويًا، وتحوّل Apple السعر عند الدفع.',
          'بحسب سياسة الخصوصية تعمل معالجة الذكاء الاصطناعي دون اتصال على الجهاز افتراضيًا.',
          'بحسب صفحة التنزيل، نسخة Windows مجرد معاينة مبكرة محدودة الميزات على Microsoft Store.',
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
        label: 'قبل تثبيت Inferencer',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Inferencer؟',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer تطبيق لتشغيل نماذج الذكاء الاصطناعي المحلي على أجهزة Apple مع ميزات مثل احتمالات الرموز وإعدادات الخبراء وخادم شبكة خاص.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر تثبّته من App Store وتنزّل نموذجًا وتحادث على الجهاز؛ أما التحكم الأعمق والخادم المشفّر فيتطلبان خطة مدفوعة.',
          },
        ],
        items: [
          'الصيانة: يسرد سجل إصدارات Mac App Store الإصدار 2.5.9 في 15 ديسمبر 2026 ويعرض 2.5.10 قبل ثلاثة أيام في 26 ديسمبر؛ ولا ينطبق تحذير المشروع المهجور.',
          'الخطة المجانية: الاستخدام الخاص على الجهاز و20 غيغابايت ذاكرة مطالبات وتجربة للميزات المدفوعة، بحسب قائمة خطط المطوّر.',
          'الخطة المدفوعة: تضيف Professional بسعر 9.99 دولارًا شهريًا أو 99.99 دولارًا سنويًا تحليل الرموز والتجميع متعدد العقد وخادمًا مشفّرًا، بحسب قائمة خطط المطوّر.',
          'المطوّر: يُذكر باسم «Inferencer» فقط، دون شركة أو عنوان أو بلد على الموقع.',
          'الأساس: الموقع وسياسة الخصوصية وشروط الاستخدام وسجل إصدارات Mac App Store كما قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Inferencer ولم تشغّله ولم تقِس أداءه. الأقوال أدناه عن السرعة والجودة والخصوصية هي أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Inferencer',
        content: '**عناصر التحكم البارزة في الرموز داخل Inferencer تقع في خطة مدفوعة، ولا يذكر الموقع ترخيص البرنامج ولا الإصدار ولا تاريخ الإطلاق، فتحقق من ذلك قبل الاعتماد عليه.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تضع [قائمة الميزات](https://inferencer.com/#features) احتمالات الرموز وإنتروبيا الرموز والتعبئة المسبقة للمطالبة والتحكم بالخبراء ضمن Professional، بسعر 9.99 دولارًا شهريًا أو 99.99 دولارًا سنويًا.',
          'قيد معروف: تذكر [صفحة التنزيل](https://inferencer.com/download/) نظام macOS 15.7 مع شريحة من فئة M1 أو أحدث دون رقم للذاكرة، ويتطلب ضغط النماذج macOS 26.1 أو أحدث.',
          'تنبيه: بحسب [سياسة الخصوصية](https://inferencer.com/privacy/) تكون المعالجة دون اتصال افتراضيًا، لكن الخادم الاختياري يرسل البيانات إلى الأجهزة التي تختارها، ويستخدم الموقع Google Analytics.',
          'البدائل: [LM Studio](/ar/power-local-llm/lm-studio-review) أو [oMLX](/ar/power-local-llm/omlx-review) أو [Osaurus](/ar/power-local-llm/osaurus-ai-review).',
          'ما تضيفه هذه الصفحة: التفريق بين المجاني والمدفوع ومتطلبات النظام وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Inferencer ولم تختبره.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'ما هو Inferencer؟',
        content: [
          '**Inferencer تطبيق يتيح، بحسب موقعه، تنزيل نماذج الذكاء الاصطناعي المحلي وتشغيلها والتحكم فيها على جهازك بدل التعامل معها كصندوق أسود.** يذكر الموقع تحليل الرموز، والتحكم في عدد الخبراء الذين يستخدمهم نموذج مزيج الخبراء، والتعبئة المسبقة للمطالبة، واستدعاءات أدوات مخصصة، وخادمًا خاصًا بواجهات متوافقة مع OpenAI وAnthropic وOllama، وذاكرة مطالبات دائمة، واستدلالًا موزعًا عبر عدة حواسيب، وبثًا للنماذج.',
          'يُذكر المطوّر على [inferencer.com](https://inferencer.com) باسم «Inferencer» فقط، ويربط الموقع بصفحة تحديثات وسياسة خصوصية وشروط استخدام وخارطة طريق عامة على GitHub. لا يوجد مستودع شيفرة مصدرية ولا ترخيص برمجي مرتبط، ويصف الموقع تقنية الاستدلال بأنها قيد طلب براءة اختراع، وهذا قول المطوّر نفسه.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Inferencer من App Store، وتسرد صفحة التنزيل لدى المطوّر الروابط.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'تطبيق Mac',
            'كيف تحصل عليه': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            'الخيار': 'Windows (معاينة مبكرة)',
            'كيف تحصل عليه': 'Microsoft Store، مرتبط من [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[inferencer.com](https://inferencer.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            'الخيار': 'التحديثات',
            'كيف تحصل عليه': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            'الخيار': 'خارطة الطريق والملاحظات',
            'كيف تحصل عليه': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: 'الإصدار المراجَع: 2.5.10 بحسب Mac App Store الذي يؤرخ 2.5.9 في 15 ديسمبر 2026 وعرض 2.5.10 قبل ثلاثة أيام في 26 ديسمبر 2026، وهو أحدث تحديث من المصدر وقت التحقق. يعرض المتجر أيام الإصدار دون سنة، وتقرؤها PromptQuorum على أنها 2026. بحسب المطوّر خطة Personal مجانية وتكلّف Professional 9.99 دولارًا شهريًا أو 99.99 دولارًا سنويًا، وتحوّلها Apple إلى العملة المحلية عند الدفع. الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية بحسب السوق. لم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تنشر صفحة التنزيل حدودًا دنيا لنظام التشغيل دون أرقام للذاكرة أو التخزين؛ وما تحتاجه يعتمد أساسًا على النموذج الذي تشغّله.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 15.7 أو أحدث مع شريحة من فئة M1 أو أحدث',
          },
          {
            'البند': 'iPhone وiPad وVision Pro',
            'ما تقوله المصادر': 'iOS 18.7 أو iPadOS 18.7 أو visionOS 26 أو أحدث',
          },
          {
            'البند': 'ضغط النماذج',
            'ما تقوله المصادر': 'macOS 26.1 أو أحدث',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'معاينة مبكرة محدودة الميزات على Microsoft Store',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'تُنزَّل داخل التطبيق؛ ويربط الموقع بمجموعة على Hugging Face',
          },
          {
            'البند': 'خادم الشبكة',
            'ما تقوله المصادر': 'اختياري، مع إعدادات SSL وIP؛ والخادم المشفّر ضمن Professional',
          },
        ],
        note: 'لا يُنشر حد أدنى للذاكرة أو التخزين، لذا لا يُعرف أي النماذج تتسع في جهازك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**تحليل الرموز.** عرض احتمالات الرموز والإنتروبيا واختيار الرموز أو استبعادها؛ مدرج ضمن Professional.',
          '**التحكم بالخبراء.** ضبط عدد الخبراء الذين يستخدمهم نموذج مزيج الخبراء؛ مدرج ضمن Professional.',
          '**التعبئة المسبقة والأدوات.** تهيئة رسالة المساعد لتوجيه المخرجات، وتفعيل استدعاءات أدوات مدمجة أو مخصصة.',
          '**الخادم الخاص.** تقديم النماذج عبر شبكة محلية أو الإنترنت بواجهات متوافقة مع OpenAI وAnthropic وOllama؛ والخادم المشفّر وعناصر التحكم المتقدمة ضمن Professional.',
          '**السرعة والذاكرة.** ذاكرة مطالبات دائمة ومعالجة دفعات واستدلال موزع عبر عدة أجهزة Mac وبث النماذج من التخزين وضغط النموذج والسياق.',
          '**العرض.** Markdown مع LaTeX ومعاينات لشيفرة HTML وPython.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية تعمل معالجة الذكاء الاصطناعي دون اتصال على جهازك افتراضيًا، ولا تُرسل أي بيانات إلى خوادم على الإنترنت لذلك.** وإذا فعّلت ميزة الخادم فإن البيانات تذهب بحسب السياسة إلى أجهزة تملكها أو تثق بها فقط.',
          'يذكر التطبيق أنه لا يتتبع الاستخدام ولا يسجّله؛ ولا تُرسل سجلات الأعطال المجهولة الهوية إلا إذا فعّلت ذلك في إعدادات الجهاز. وبحسب السياسة يستخدم الموقع Google Analytics ويسجّل عناوين IP للزوار. وإذا كانت النسخ الاحتياطية للجهاز مثل iCloud مفعّلة فقد تُنسخ بياناتك المحلية إلى حسابك. ولا تعرض السياسة تاريخ تحديث ولا كيانًا قانونيًا ولا بلدًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا التطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مالكو أجهزة Mac بمعالج Apple Silicon** الذين يريدون تشغيل نماذج ذكاء اصطناعي محلي ومعرفة كيف يختار النموذج رموزه.',
          '**من يريدون خادمًا خاصًا** على شبكتهم بواجهات متوافقة مع OpenAI ويقبلون خطة مدفوعة للخادم المشفّر.',
          '**من يملكون عدة أجهزة Mac** ويهتمون بالاستدلال الموزع.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لم تقِس PromptQuorum أقوال المطوّر عن السرعة، مثل البث الأسرع الموصوف في صفحة التحديثات.',
          '**تواريخ الإطلاق.** لا يذكر الموقع إصدارًا ولا يومًا؛ ولا يعرض App Store تاريخًا للإصدار 2.5.10، وأعاد استعلام المتجر سجلًا أقدم 1.0.1، فلم يتأكد أي بناء تستخدمه كل منصة.',
          '**الترخيص والمطوّر.** لا يُذكر ترخيص برمجي ولا اسم شركة ولا بلد.',
          '**احتياجات العتاد.** لا يُنشر حد أدنى للذاكرة أو التخزين.',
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
          'الفارق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / مملوك',
            'الفارق الأهم': 'تطبيق سطح مكتب لتنزيل النماذج المحلية ومحادثتها',
          },
          {
            'التطبيق': '[oMLX](/ar/power-local-llm/omlx-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفارق الأهم': 'خادم استدلال قائم على MLX مع تطبيق في شريط القوائم',
          },
          {
            'التطبيق': '[Osaurus](/ar/power-local-llm/osaurus-ai-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفارق الأهم': 'تطبيق محلي أولًا يشغّل النماذج على جهازك',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Inferencer.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Inferencer مجاني؟',
            a: 'خطة Personal مجانية. بحسب المطوّر تكلّف Professional 9.99 دولارًا شهريًا أو 99.99 دولارًا سنويًا وتضيف تحليل الرموز والتجميع وخادمًا مشفّرًا.',
          },
          {
            q: 'هل يعمل Inferencer دون اتصال بالإنترنت؟',
            a: 'بحسب سياسة الخصوصية تعمل معالجة الذكاء الاصطناعي دون اتصال على الجهاز افتراضيًا. لم تختبر PromptQuorum التطبيق دون شبكة، وتُنزَّل النماذج أولًا.',
          },
          {
            q: 'على أي أجهزة Mac يعمل Inferencer؟',
            a: 'تذكر صفحة التنزيل macOS 15.7 أو أحدث مع شريحة من فئة M1 أو أحدث. ويتطلب ضغط النماذج macOS 26.1 أو أحدث.',
          },
          {
            q: 'هل توجد نسخة لنظام Windows؟',
            a: 'تربط صفحة التنزيل بمعاينة مبكرة محدودة الميزات على Microsoft Store. لم تختبرها PromptQuorum.',
          },
          {
            q: 'ما أحدث إصدار من Inferencer؟',
            a: 'يسرد سجل إصدارات Mac App Store الإصدار 2.5.9 في 15 ديسمبر 2026 والإصدار 2.5.10 قبل ثلاثة أيام في 26 ديسمبر 2026. ولا تعرض [صفحة المتجر](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) تاريخًا للإصدار 2.5.10.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Inferencer تطبيق يُحدَّث بنشاط، وبحسب مطوّره يشغّل نماذج ذكاء اصطناعي محلي على أجهزة Apple مع تحكم بالرموز وإعدادات للخبراء وخادم خاص. في المقابل، ميزات الرموز البارزة في خطة شهرية بسعر 9.99 دولارًا، ولا يذكر الموقع ترخيصًا ولا شركة مطوّرة ولا تواريخ إطلاق، ونسخة Windows معاينة مبكرة، ولم تُختبر هنا أقواله عن السرعة أو الخصوصية. جرّب الخطة المجانية مع نموذج صغير قبل أن تدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Inferencer](https://inferencer.com) — ملخص المنتج وقائمة الخطط، تم التحقق في 26 ديسمبر 2026.',
          '[صفحة تنزيل Inferencer](https://inferencer.com/download/) — متطلبات النظام وروابط المتاجر.',
          '[سياسة خصوصية Inferencer](https://inferencer.com/privacy/) — تدفق البيانات والقياس عن بُعد.',
          '[شروط استخدام Inferencer](https://inferencer.com/terms/) — شروط الضمان والمسؤولية.',
          '[صفحة Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — سجل الإصدارات مع إصدارات مؤرَّخة باليوم.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب لتنزيل النماذج المحلية ومحادثتها.',
          '[مراجعة oMLX](/ar/power-local-llm/omlx-review) — خادم استدلال قائم على MLX لنظام Mac.',
          '[مراجعة Osaurus](/ar/power-local-llm/osaurus-ai-review) — تطبيق محلي أولًا بترخيص MIT.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Inferencer 评测：词元分析属于付费计划',
    seoTitle: 'Inferencer 评测：词元分析属于付费计划',
    intro: 'Inferencer 是一款在 Apple 设备上运行和控制本地 AI 模型的应用，据开发方介绍，它能显示词元概率并通过网络提供模型。本评测基于 2026 年 12 月 26 日读取的官网、隐私政策、服务条款和 Mac App Store 版本历史；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Inferencer 可在 Mac 上运行本地 AI 模型。词元概率和专家控制属于付费 Professional 计划，免费计划则覆盖设备上的私密聊天。含价格与隐私说明。',
    twitterDescription: 'Inferencer 可在 Mac 上运行本地 AI 模型。词元概率和专家控制属于付费 Professional 计划，免费计划则覆盖设备上的私密聊天。含价格与隐私说明。',
    audience: '想了解 Inferencer 免费计划包含什么、哪些主打功能需要 Professional 计划、系统最低要求是什么，以及哪些说法来源尚未证实的 Mac 用户。',
    readTime: '7 分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inferencer 评测',
    targetKeywords: [
      'inferencer 评测',
      'inferencer mac 应用',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer 词元概率',
      'inferencer professional 价格',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer（有日期的最新版本为 2.5.9，2026 年 12 月 15 日）是一款在 Mac、iPhone 和 iPad 上运行本地 AI 模型的应用，其词元概率、熵和专家控制列在每月 9.99 美元的付费 Professional 计划之下。** 免费的 Personal 计划覆盖设备上的私密使用；这里描述的所有行为都是开发方自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Inferencer 的免费计划包含什么？',
        answer: '据开发方，免费的 Personal 计划包含设备上的私密 AI、多模态和文档推理、Markdown 渲染、20GB 提示缓存，以及带词元或超时限制的 Professional 功能试用。词元概率、词元熵、专家控制和提示预填列在 Professional 之下。',
        bullets: [
          '下载页写明需要 macOS 15.7 或更高版本，以及 M1 级或更新的芯片。',
          'Professional 每月 9.99 美元或每年 99.99 美元，由 Apple 在结账时换算价格。',
          '据隐私政策，AI 处理默认在设备上离线运行。',
          '据下载页，Windows 版只是 Microsoft Store 上功能受限的早期预览。',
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
        label: '安装 Inferencer 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferencer 是什么？',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer 是一款在 Apple 设备上运行本地 AI 模型的应用，带有词元概率、专家设置和私有网络服务器等功能。',
          },
          {
            type: 'plain-terms',
            text: '据开发方介绍，你从 App Store 安装它，下载一个模型，在设备上聊天；更细的控制和加密服务器需要付费计划。',
          },
        ],
        items: [
          '维护情况：Mac App Store 版本历史列出 2.5.9 发布于 2026 年 12 月 15 日，2.5.10 在 12 月 26 日显示为三天前；不适用停止维护警告。',
          '免费计划：据开发方的计划列表，包含设备上的私密使用、20GB 提示缓存和付费功能试用。',
          '付费计划：Professional 每月 9.99 美元或每年 99.99 美元，增加词元分析、多节点集群和加密服务器，据开发方的计划列表。',
          '开发方：网站上只称“Inferencer”，没有公司、地址或国家。',
          '依据：2026 年 12 月 26 日读取的官网、隐私政策、服务条款和 Mac App Store 版本历史，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Inferencer。以下关于速度、质量和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Inferencer 之前',
        content: '**Inferencer 主打的词元控制在付费计划里，网站也没有给出软件许可、版本或发布日期，依赖它之前请先核对。**',
        items: [
          '首页没有突出的一点：[功能列表](https://inferencer.com/#features)把词元概率、词元熵、提示预填和专家控制放在 Professional 之下，每月 9.99 美元或每年 99.99 美元。',
          '已知限制：[下载页](https://inferencer.com/download/)写明 macOS 15.7 及 M1 级或更新的芯片，没有给出内存数字；模型压缩需要 macOS 26.1 或更高版本。',
          '注意：据[隐私政策](https://inferencer.com/privacy/)，处理默认离线进行，但可选的服务器功能会把数据发送到你选定的设备，网站还使用 Google Analytics。',
          '替代方案：[LM Studio](/zh/power-local-llm/lm-studio-review)、[oMLX](/zh/power-local-llm/omlx-review) 或 [Osaurus](/zh/power-local-llm/osaurus-ai-review)。',
          '本页的补充：把免费与付费的区分、系统要求和数据流向集中在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Inferencer。',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'Inferencer 是什么？',
        content: [
          '**据其官网，Inferencer 是一款让你在自己的设备上下载、运行和控制本地 AI 模型的应用，而不是把模型当作黑箱。** 官网列出词元分析、调整混合专家模型使用的专家数量、提示预填、自定义工具调用、带有 OpenAI、Anthropic 和 Ollama 兼容接口的私有服务器、持久提示缓存、跨多台电脑的分布式推理和模型流式加载。',
          '在 [inferencer.com](https://inferencer.com) 上，开发方只称“Inferencer”，网站链接了更新页、隐私政策、服务条款和 GitHub 上的公开路线图。没有链接源代码仓库或软件许可，网站称其推理技术为专利申请中，这是开发方自己的说法。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Inferencer 从 App Store 安装，开发方的下载页列出了各链接。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac 应用',
            '获取方式': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            '选项': 'Windows（早期预览）',
            '获取方式': 'Microsoft Store，链接自 [inferencer.com/download](https://inferencer.com/download/)',
          },
          {
            '选项': '官网',
            '获取方式': '[inferencer.com](https://inferencer.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            '选项': '更新',
            '获取方式': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            '选项': '路线图与反馈',
            '获取方式': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: '评测版本：Mac App Store 上的 2.5.10；该商店把 2.5.9 标注为 2026 年 12 月 15 日，并在 2026 年 12 月 26 日显示 2.5.10 为三天前，是检查时的最新上游更新。商店只显示发布日而不带年份，PromptQuorum 按 2026 年解读。据开发方，Personal 计划免费，Professional 每月 $9.99 或每年 $99.99，结账时由 Apple 换算为当地货币。价格为美元，所在地区的价格可能不同。PromptQuorum 没有下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**下载页给出了操作系统最低版本，但没有内存或存储数字；你需要什么主要取决于运行的模型。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源所述': 'macOS 15.7 或更高，M1 级或更新的芯片',
          },
          {
            '项目': 'iPhone、iPad、Vision Pro',
            '来源所述': 'iOS 18.7、iPadOS 18.7 或 visionOS 26 及更高',
          },
          {
            '项目': '模型压缩',
            '来源所述': 'macOS 26.1 或更高',
          },
          {
            '项目': 'Windows',
            '来源所述': 'Microsoft Store 上功能受限的早期预览',
          },
          {
            '项目': '模型',
            '来源所述': '在应用内下载；官网链接了 Hugging Face 集合',
          },
          {
            '项目': '网络服务器',
            '来源所述': '可选，带 SSL 和 IP 设置；加密服务器属于 Professional',
          },
        ],
        note: '没有公布最低内存或存储要求，因此不清楚哪些模型能放进你的设备。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发方官网，均未经测试。**',
        ],
        items: [
          '**词元分析。** 查看词元概率、熵以及词元的选择或排除；列在 Professional 之下。',
          '**专家控制。** 调整混合专家模型使用的专家数量；列在 Professional 之下。',
          '**预填与工具。** 预先写入助手消息来引导输出，并启用内置或自定义的工具调用。',
          '**私有服务器。** 通过局域网或互联网提供模型，接口兼容 OpenAI、Anthropic 和 Ollama；加密服务器和高级控制属于 Professional。',
          '**速度与内存。** 持久提示缓存、批处理、跨多台 Mac 的分布式推理、从存储流式加载模型，以及模型和上下文压缩。',
          '**渲染。** 支持 LaTeX 的 Markdown，以及 HTML 和 Python 的代码预览。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，AI 处理默认在你的设备上离线运行，为此不会向在线服务器发送数据。** 如果你开启服务器功能，据该政策，数据只会发送到你拥有或信任的设备。',
          '应用称不会跟踪或记录使用情况；匿名崩溃日志只有在你于设备设置中开启后才会发送。据该政策，网站使用 Google Analytics 并记录访客 IP 地址。如果开启了 iCloud 等设备备份，你的本地数据可能被复制到你的账户。该政策没有给出更新日期，也没有法人实体或国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，而非审计结果。PromptQuorum 没有检查网络流量或应用本身。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 Apple 芯片 Mac 的用户**，想运行本地 AI 模型并查看模型如何选择词元。',
          '**想在自己的网络里搭建私有服务器的用户**，使用兼容 OpenAI 的接口，并愿意为加密服务器购买付费计划。',
          '**拥有多台 Mac 的人**，对分布式推理感兴趣。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 开发方的速度说法，例如更新页上描述的更快的流式加载，PromptQuorum 没有测量。',
          '**发布日期。** 网站没有给出版本或日期；App Store 没有为 2.5.10 显示日历日期，商店查询还返回了较旧的 1.0.1 记录，因此各平台实际使用的版本未能确认。',
          '**许可与开发方。** 没有说明软件许可、公司名称或国家。',
          '**硬件需求。** 没有公布最低内存或存储要求。',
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
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / 专有',
            '主要区别': '用于下载本地模型并与之聊天的桌面应用',
          },
          {
            '应用': '[oMLX](/zh/power-local-llm/omlx-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '带菜单栏应用的 MLX 推理服务器',
          },
          {
            '应用': '[Osaurus](/zh/power-local-llm/osaurus-ai-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '在你的设备上运行模型的本地优先应用',
          },
        ],
        note: '竞品信息变化很快；请在各应用自己的页面确认当前价格、许可和平台。均未与 Inferencer 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Inferencer 免费吗？',
            a: 'Personal 计划免费。据开发方，Professional 每月 $9.99 或每年 $99.99，增加词元分析、集群和加密服务器。',
          },
          {
            q: 'Inferencer 能离线使用吗？',
            a: '据隐私政策，AI 处理默认在设备上离线运行。PromptQuorum 没有在断网状态下测试过该应用，模型需要先下载。',
          },
          {
            q: 'Inferencer 能在哪些 Mac 上运行？',
            a: '下载页写明 macOS 15.7 或更高，以及 M1 级或更新的芯片。模型压缩需要 macOS 26.1 或更高版本。',
          },
          {
            q: '有 Windows 版吗？',
            a: '下载页链接了 Microsoft Store 上功能受限的早期预览。PromptQuorum 没有测试过。',
          },
          {
            q: 'Inferencer 的最新版本是什么？',
            a: 'Mac App Store 版本历史列出 2.5.9 发布于 2026 年 12 月 15 日，2.5.10 在 2026 年 12 月 26 日显示为三天前。[商店页面](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)没有给出 2.5.10 的日历日期。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Inferencer 是一款更新活跃的应用，据开发方介绍，它可在 Apple 设备上运行本地 AI 模型，并提供词元控制、专家设置和私有服务器。不过，其主打的词元功能在每月 $9.99 的计划里，网站没有说明许可、运营主体或发布日期，Windows 版只是早期预览，其速度和隐私的说法也未在此测试。付费之前，请先用免费计划配一个小模型试一试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Inferencer 官网](https://inferencer.com) — 产品概述和计划列表，核对于 2026 年 12 月 26 日。',
          '[Inferencer 下载页](https://inferencer.com/download/) — 系统最低要求和商店链接。',
          '[Inferencer 隐私政策](https://inferencer.com/privacy/) — 数据流向和遥测。',
          '[Inferencer 服务条款](https://inferencer.com/terms/) — 担保和责任条款。',
          '[Mac App Store 页面](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — 带日期发布记录的版本历史。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 用于下载本地模型并与之聊天的桌面应用。',
          '[oMLX 评测](/zh/power-local-llm/omlx-review) — 面向 Mac 的 MLX 推理服务器。',
          '[Osaurus 评测](/zh/power-local-llm/osaurus-ai-review) — MIT 许可的本地优先应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'Inferencer 리뷰: 토큰 분석은 유료 플랜 기능',
    seoTitle: 'Inferencer 리뷰: 토큰 분석은 유료 플랜 기능',
    intro: 'Inferencer는 개발사에 따르면 Apple 기기에서 로컬 AI 모델을 실행·제어하고 토큰 확률을 보여 주며 네트워크로 모델을 제공하는 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, 이용 약관, Mac App Store 버전 기록을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Inferencer는 Mac에서 로컬 AI 모델을 실행합니다. 토큰 확률과 전문가 제어는 유료 Professional 플랜이고 무료 플랜은 기기 내 비공개 채팅을 지원합니다.',
    twitterDescription: 'Inferencer는 Mac에서 로컬 AI 모델을 실행합니다. 토큰 확률과 전문가 제어는 유료 Professional 플랜이고 무료 플랜은 기기 내 비공개 채팅을 지원합니다.',
    audience: 'Inferencer 무료 플랜에 무엇이 들어 있는지, 주요 기능 중 어느 것이 Professional 플랜을 요구하는지, 시스템 최소 사양이 무엇인지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 Mac 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inferencer 리뷰',
    targetKeywords: [
      'inferencer 리뷰',
      'inferencer mac 앱',
      'inferencer local ai studio',
      'inferencer.com',
      'inferencer 토큰 확률',
      'inferencer professional 가격',
      'inferencer mlx',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Inferencer(날짜가 확인되는 최신 버전은 2.5.9, 2026년 12월 15일)는 로컬 AI 모델을 실행하는 Mac·iPhone·iPad용 앱이며, 토큰 확률, 엔트로피, 전문가 제어는 월 $9.99의 유료 Professional 플랜에 나열되어 있습니다.** 무료 Personal 플랜은 기기 내 비공개 사용을 지원하며, 여기에 적은 동작은 모두 개발사 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Inferencer 무료 플랜에는 무엇이 포함되나요?',
        answer: '개발사에 따르면 무료 Personal 플랜은 기기 내 비공개 AI, 멀티모달·문서 추론, 마크다운 표시, 20GB 프롬프트 캐시, 토큰이나 시간 제한이 있는 Professional 기능 체험을 포함합니다. 토큰 확률, 토큰 엔트로피, 전문가 제어, 프롬프트 사전 입력은 Professional에 나열되어 있습니다.',
        bullets: [
          '다운로드 페이지에는 M1급 이상 칩이 탑재된 macOS 15.7 이상이라고 적혀 있습니다.',
          'Professional은 월 $9.99 또는 연 $99.99이며 Apple이 결제 시 가격을 환산합니다.',
          '개인정보 처리방침에 따르면 AI 처리는 기본적으로 기기에서 오프라인으로 실행됩니다.',
          '다운로드 페이지에 따르면 Windows 버전은 Microsoft Store의 기능이 제한된 초기 미리보기일 뿐입니다.',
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
        label: 'Inferencer를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Inferencer란 무엇인가요?',
        anchor: 'what-is-inferencer',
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
            text: 'Inferencer는 토큰 확률, 전문가 설정, 비공개 네트워크 서버 등을 갖추고 Apple 기기에서 로컬 AI 모델을 실행하는 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '개발사에 따르면 App Store에서 설치해 모델을 내려받고 기기에서 채팅하며, 더 세밀한 제어와 암호화 서버는 유료 플랜이 필요합니다.',
          },
        ],
        items: [
          '유지 관리: Mac App Store 버전 기록에는 2.5.9가 2026년 12월 15일, 2.5.10이 12월 26일 기준 3일 전으로 표시되어 있어 방치된 프로젝트 경고는 해당되지 않습니다.',
          '무료 플랜: 개발사의 플랜 목록에 따르면 기기 내 비공개 사용, 20GB 프롬프트 캐시, 유료 기능 체험이 포함됩니다.',
          '유료 플랜: 월 $9.99 또는 연 $99.99의 Professional은 토큰 분석, 멀티 노드 클러스터링, 암호화 서버를 더합니다(개발사의 플랜 목록 기준).',
          '개발사: 사이트에는 "Inferencer"로만 표기되어 있고 회사, 주소, 국가는 나와 있지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, 이용 약관, Mac App Store 버전 기록이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Inferencer를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Inferencer를 설치하기 전에',
        content: '**Inferencer의 대표 토큰 제어 기능은 유료 플랜에 있고 사이트에는 소프트웨어 라이선스, 버전, 출시일이 적혀 있지 않으므로, 의존하기 전에 확인하십시오.**',
        items: [
          '홈페이지가 앞세우지 않는 점: [기능 목록](https://inferencer.com/#features)은 토큰 확률, 토큰 엔트로피, 프롬프트 사전 입력, 전문가 제어를 월 $9.99 또는 연 $99.99인 Professional에 분류합니다.',
          '알려진 한계: [다운로드 페이지](https://inferencer.com/download/)에는 M1급 이상 칩의 macOS 15.7이라고만 있고 RAM 수치는 없으며, 모델 압축에는 macOS 26.1 이상이 필요합니다.',
          '주의: [개인정보 처리방침](https://inferencer.com/privacy/)은 처리가 기본적으로 오프라인이라고 하지만, 선택 사항인 서버 기능은 사용자가 고른 기기로 데이터를 보내며 사이트는 Google Analytics를 사용합니다.',
          '대안: [LM Studio](/ko/power-local-llm/lm-studio-review), [oMLX](/ko/power-local-llm/omlx-review), [Osaurus](/ko/power-local-llm/osaurus-ai-review).',
          '이 페이지가 더하는 것: 무료와 유료의 구분, 시스템 최소 사양, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Inferencer를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-inferencer',
        title: 'Inferencer란 무엇인가요?',
        content: [
          '**Inferencer는 공식 사이트에 따르면 로컬 AI 모델을 블랙박스로 두지 않고 내 기기에서 내려받고 실행하고 제어하게 해 주는 앱입니다.** 사이트는 토큰 분석, Mixture-of-Experts 모델이 쓰는 전문가 수 조절, 프롬프트 사전 입력, 사용자 지정 도구 호출, OpenAI·Anthropic·Ollama 호환 API를 갖춘 비공개 서버, 지속형 프롬프트 캐시, 여러 컴퓨터에 걸친 분산 추론, 모델 스트리밍을 소개합니다.',
          '개발사는 [inferencer.com](https://inferencer.com)에 "Inferencer"로만 표기되어 있으며, 업데이트 페이지, 개인정보 처리방침, 이용 약관, GitHub의 공개 로드맵이 링크되어 있습니다. 소스 코드 저장소나 소프트웨어 라이선스는 링크되어 있지 않고, 사이트는 추론 기술을 특허 출원 중이라고 밝히는데 이는 개발사 자신의 주장입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Inferencer는 App Store에서 설치하며, 개발사의 다운로드 페이지에 링크가 정리되어 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac 앱',
            '입수 방법': '[Mac App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)',
          },
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443)',
          },
          {
            '항목': 'Windows(초기 미리보기)',
            '입수 방법': 'Microsoft Store, [inferencer.com/download](https://inferencer.com/download/)에서 링크',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[inferencer.com](https://inferencer.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[inferencer.com/privacy](https://inferencer.com/privacy/)',
          },
          {
            '항목': '업데이트',
            '입수 방법': '[inferencer.com/updates](https://inferencer.com/updates/)',
          },
          {
            '항목': '로드맵과 피드백',
            '입수 방법': '[GitHub](https://github.com/inferencerlabs/inferencer-feedback)',
          },
        ],
        note: '확인한 버전은 Mac App Store의 2.5.10이며, 이 스토어는 2.5.9를 2026년 12월 15일로 표시하고 2.5.10을 2026년 12월 26일 기준 3일 전으로 표시했습니다. 확인 시점의 최신 업스트림 업데이트입니다. 스토어는 출시일을 연도 없이 표시하며 PromptQuorum은 이를 2026년으로 해석했습니다. 개발사에 따르면 Personal 플랜은 무료이고 Professional은 월 $9.99 또는 연 $99.99이며 결제 시 Apple이 현지 통화로 환산합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**다운로드 페이지는 운영체제 최소 버전은 밝히지만 RAM이나 저장 공간 수치는 밝히지 않으며, 필요한 사양은 주로 실행하는 모델에 달려 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'M1급 이상 칩이 탑재된 macOS 15.7 이상',
          },
          {
            '항목': 'iPhone, iPad, Vision Pro',
            '출처의 설명': 'iOS 18.7, iPadOS 18.7 또는 visionOS 26 이상',
          },
          {
            '항목': '모델 압축',
            '출처의 설명': 'macOS 26.1 이상',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Microsoft Store의 기능이 제한된 초기 미리보기',
          },
          {
            '항목': '모델',
            '출처의 설명': '앱에서 내려받음, 사이트는 Hugging Face 컬렉션을 링크',
          },
          {
            '항목': '네트워크 서버',
            '출처의 설명': '선택 사항, SSL·IP 설정 제공, 암호화 서버는 Professional',
          },
        ],
        note: '최소 메모리나 저장 공간은 공개되어 있지 않아 어떤 모델이 내 기기에 들어가는지는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사 사이트에서 가져온 것이며 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**토큰 분석.** 토큰 확률, 엔트로피, 토큰 선택·제외를 볼 수 있으며 Professional에 나열되어 있습니다.',
          '**전문가 제어.** Mixture-of-Experts 모델이 쓰는 전문가 수를 조절하며 Professional에 나열되어 있습니다.',
          '**사전 입력과 도구.** 어시스턴트 메시지를 미리 채워 출력을 유도하고, 내장 또는 사용자 지정 도구 호출을 켤 수 있습니다.',
          '**비공개 서버.** OpenAI·Anthropic·Ollama 호환 API로 로컬 네트워크나 인터넷에 모델을 제공하며, 암호화 서버와 고급 제어는 Professional입니다.',
          '**속도와 메모리.** 지속형 프롬프트 캐시, 배치 처리, 여러 Mac에 걸친 분산 추론, 저장 공간에서의 모델 스트리밍, 모델과 컨텍스트 압축.',
          '**표시.** LaTeX를 지원하는 마크다운과 HTML·Python 코드 미리보기.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 AI 처리는 기본적으로 내 기기에서 오프라인으로 실행되며, 이를 위해 온라인 서버로 데이터가 전송되지 않습니다.** 서버 기능을 켜면 방침상 데이터는 내가 소유했거나 신뢰하는 기기로만 전송됩니다.',
          '앱은 사용 현황을 추적하거나 기록하지 않는다고 밝히며, 익명 처리된 충돌 로그는 기기 설정에서 켠 경우에만 전송됩니다. 방침에 따르면 사이트는 Google Analytics를 사용하고 방문자 IP 주소를 기록합니다. iCloud 같은 기기 백업이 켜져 있으면 로컬 데이터가 내 계정에 복사될 수 있습니다. 방침에는 갱신일, 법인명, 국가가 나와 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 앱을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple 실리콘 Mac 사용자**로서 로컬 AI 모델을 실행하고 모델이 토큰을 고르는 방식을 보고 싶은 분.',
          '**자기 네트워크에 비공개 서버를 두려는 분**으로서 OpenAI 호환 API를 쓰고 암호화 서버를 위해 유료 플랜을 받아들일 수 있는 분.',
          '**Mac을 여러 대 가진 분**으로서 분산 추론에 관심이 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 업데이트 페이지에 설명된 더 빠른 스트리밍 등 개발사의 속도 주장은 PromptQuorum이 측정하지 않았습니다.',
          '**출시일.** 사이트에는 버전도 날짜도 없고, App Store는 2.5.10의 달력 날짜를 보여 주지 않으며, 스토어 조회에서는 더 오래된 1.0.1 기록이 반환되어 플랫폼별 빌드를 확인하지 못했습니다.',
          '**라이선스와 개발사.** 소프트웨어 라이선스, 회사명, 국가가 나와 있지 않습니다.',
          '**하드웨어 요구.** 최소 RAM이나 저장 공간은 공개되어 있지 않습니다.',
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
          '주요 차이점',
        ],
        rows: [
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '주요 차이점': '로컬 모델을 내려받아 채팅하는 데스크톱 앱',
          },
          {
            '앱': '[oMLX](/ko/power-local-llm/omlx-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이점': '메뉴 막대 앱을 갖춘 MLX 기반 추론 서버',
          },
          {
            '앱': '[Osaurus](/ko/power-local-llm/osaurus-ai-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이점': '모델을 내 기기에서 실행하는 로컬 우선 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오. Inferencer와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Inferencer는 무료인가요?',
            a: 'Personal 플랜은 무료입니다. 개발사에 따르면 Professional은 월 $9.99 또는 연 $99.99이며 토큰 분석, 클러스터링, 암호화 서버를 더합니다.',
          },
          {
            q: 'Inferencer는 오프라인에서 동작하나요?',
            a: '개인정보 처리방침에 따르면 AI 처리는 기본적으로 기기에서 오프라인으로 실행됩니다. PromptQuorum은 네트워크를 끊고 테스트하지 않았으며 모델은 먼저 내려받아야 합니다.',
          },
          {
            q: 'Inferencer는 어떤 Mac에서 실행되나요?',
            a: '다운로드 페이지에는 M1급 이상 칩이 탑재된 macOS 15.7 이상이라고 나와 있습니다. 모델 압축에는 macOS 26.1 이상이 필요합니다.',
          },
          {
            q: 'Windows 버전이 있나요?',
            a: '다운로드 페이지는 Microsoft Store의 기능이 제한된 초기 미리보기를 링크합니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Inferencer의 최신 버전은 무엇인가요?',
            a: 'Mac App Store 버전 기록에는 2.5.9가 2026년 12월 15일, 2.5.10이 2026년 12월 26일 기준 3일 전으로 나와 있습니다. [스토어 페이지](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac)에는 2.5.10의 달력 날짜가 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Inferencer는 업데이트가 활발한 앱으로, 개발사에 따르면 Apple 기기에서 로컬 AI 모델을 토큰 제어, 전문가 설정, 비공개 서버와 함께 실행합니다. 반면 대표 토큰 기능은 월 $9.99 플랜에 있고, 사이트에는 라이선스, 운영 주체, 출시일이 없으며, Windows 버전은 초기 미리보기이고, 속도와 개인정보에 관한 주장도 여기서 테스트하지 않았습니다. 결제하기 전에 무료 플랜으로 작은 모델을 먼저 써 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Inferencer 웹사이트](https://inferencer.com) — 제품 개요와 플랜 목록, 2026년 12월 26일 확인.',
          '[Inferencer 다운로드 페이지](https://inferencer.com/download/) — 시스템 최소 사양과 스토어 링크.',
          '[Inferencer 개인정보 처리방침](https://inferencer.com/privacy/) — 데이터 흐름과 텔레메트리.',
          '[Inferencer 이용 약관](https://inferencer.com/terms/) — 보증과 책임 조항.',
          '[Mac App Store 페이지](https://apps.apple.com/us/app/inferencer-local-ai-studio/id6749861443?platform=mac) — 날짜가 표시된 릴리스를 담은 버전 기록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 로컬 모델을 내려받아 채팅하는 데스크톱 앱.',
          '[oMLX 리뷰](/ko/power-local-llm/omlx-review) — Mac용 MLX 기반 추론 서버.',
          '[Osaurus 리뷰](/ko/power-local-llm/osaurus-ai-review) — MIT 라이선스의 로컬 우선 앱.',
        ],
      },
    },
  },
}
