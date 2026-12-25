// Cogitae Review: local MLX models need Apple silicon, license and data flow (FeatureAppPost)
// Slug: cogitae-review
// Companion to: boltai-review, msty-review, osaurus-ai-review
// Sources (all read 2026-12-26, no hands-on testing): cogitae.ai (home, documentation, changelog 1.1.24 dated 2026-12-14, download page,
// privacy policy last updated 2026-09-28, license terms EULA last updated 2026-10-28). robots.txt allows all crawlers.
// Operator BitArts Ltd, Overland Park, Kansas (privacy policy and EULA governing law): HQ US. No imprint page exists.
// Prices ($25 one time, relay $5/$50) are vendor-billed USD: canonical fallback note in de/fr/es/pt/ja/ko.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://cogitae.ai',
    nugget: {
      angle: 'Apple silicon requirement for in-app local models',
      fact: 'The documentation says MLX local models run inside the app and require Apple silicon, although the app also installs on Intel Macs (macOS 14.6 or later).',
      sourceUrl: 'https://cogitae.ai/documentation/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'Cogitae Review: MLX Local Models Need Apple Silicon',
    seoTitle: 'Cogitae Review: MLX Local Models Need Apple Silicon',
    intro: 'Cogitae is a native Mac app that, per its maker BitArts, combines chat, work on local files and scheduled agents, with local models or your own API keys. This review reflects its website, documentation, changelog, privacy policy and license terms read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Cogitae is a Mac AI workspace with a free tier. Its MLX local models need Apple silicon, while Intel Macs need a llama.cpp server. Price, privacy, limits.',
    twitterDescription: 'Cogitae is a Mac AI workspace with a free tier. Its MLX local models need Apple silicon, while Intel Macs need a llama.cpp server. Price, privacy, limits.',
    audience: 'Mac users who want to know whether Cogitae can run local models on their machine, what the free tier and the $25 license cover, what leaves the Mac, and which claims the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cogitae review',
    targetKeywords: [
      'cogitae review',
      'cogitae mac app',
      'cogitae ai workspace',
      'cogitae.ai',
      'cogitae mlx local models',
      'cogitae llama.cpp',
      'cogitae price license',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae (version 1.1.24, released 14 December 2026) is a Mac AI workspace with a free tier and a $25 one-time license, and it can run local models through MLX on Apple silicon or through a llama.cpp server.** Per its documentation, MLX needs Apple silicon even though the app also installs on Intel Macs; every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Can Cogitae run local models on any Mac?',
        answer: 'Not by the in-app route. According to its documentation, MLX models run inside the app and need Apple silicon. The app also lists llama.cpp, which runs as a local server you start yourself, and Intel Macs can install the app, so cloud keys or a llama.cpp server are the documented alternatives there.',
        bullets: [
          'The Mac app needs macOS 14.6 or later on Apple silicon or Intel.',
          'Per the documentation, local models count as free under its agent pricing limits; cloud providers need your own API keys.',
          'Per the privacy policy, most app data, including conversations, stays on your devices and prompts go only to the provider you configured.',
          'The free iPhone and iPad app is a remote for your Mac; the documentation says no AI runs on the iOS device.',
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
        label: 'Before You Install Cogitae',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Cogitae?',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae is a macOS app for chat, file work and scheduled agents that can use local models (MLX, llama.cpp) or cloud models with your own keys.',
          },
          {
            type: 'plain-terms',
            text: 'You install one Mac app, pick a local model or add an API key, and chat, branch conversations or let agents work on a schedule, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.1.24 was published on 14 December 2026 per the changelog, which lists six releases between 16 November and 14 December; no stale-project warning applies.',
          'Local models: MLX runs in the app on Apple silicon; llama.cpp needs a local server; Ollama is named as an example server in onboarding text; LM Studio is not mentioned.',
          'Price: a free tier, a 14-day trial and a $25 one-time license for up to three Macs, per the maker’s site.',
          'Maker: BitArts Ltd, Overland Park, Kansas, USA, named in the privacy policy and license terms.',
          'Basis: website, documentation, changelog, privacy policy and license terms, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Cogitae. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Cogitae',
        content: '**Cogitae’s in-app local models need Apple silicon, and its research tools need a paid license or trial, so check both before you buy.**',
        items: [
          'What the home page does not lead with: the [documentation](https://cogitae.ai/documentation/) says MLX requires Apple silicon, while the [site](https://cogitae.ai) says the app runs on Apple silicon and Intel Macs.',
          'Known limit: the documentation lists the research tools, memory and six specialized agents as paid features, and the [license terms](https://cogitae.ai/eula/) give the free version one Mac and the paid license up to three.',
          'Be careful: per the [privacy policy](https://cogitae.ai/privacy/), prompts, chat history and chosen files go to the cloud provider you configure, and the app contacts BitArts for license checks, news and plugin updates with a license key and hardware ID.',
          'Alternatives: [BoltAI](/power-local-llm/boltai-review), [Msty](/power-local-llm/msty-review) or [Osaurus](/power-local-llm/osaurus-ai-review).',
          'What this page adds: the local-versus-cloud split, price and license limits in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Cogitae.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'What Is Cogitae?',
        content: [
          '**Cogitae is a native macOS app that, per its website, gives you one workspace for chatting with models, working with local files and automating tasks.** The site lists branching conversations, agents you schedule or trigger on file changes, a second-model review it calls Socratic reasoning, and tools for files, code, web and Mac apps such as Calendar and Reminders.',
          'It is made by BitArts Ltd and published on [cogitae.ai](https://cogitae.ai), which links a changelog, documentation, a privacy policy and license terms. No source repository is linked, and the license terms say they give no right to the source code, so treat it as closed-source software.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Cogitae is downloaded from its own website, and the iPhone and iPad companion comes from the App Store.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac app',
            'How to get it': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            Option: 'Free version',
            'How to get it': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            Option: '14-day trial',
            'How to get it': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            Option: 'iPhone and iPad companion',
            'How to get it': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            Option: 'Website',
            'How to get it': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            Option: 'Changelog',
            'How to get it': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'Version reviewed: 1.1.24, published on 14 December 2026 per the maker’s changelog, which is the latest upstream update at the time of checking. Per the website, the paid license costs $25 one time for the current major version and up to three Macs; remote access is included for the trial and 30 days after purchase, then $5 per month or $50 per year. Prices are US dollars billed by the vendor; prices in your country may differ. PromptQuorum did not download or run the app; on the day of reading the download page showed a Preparing button.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish an operating-system minimum but no RAM, disk or GPU figure; what you need depends mostly on the model you run.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS 14.6 or later, on Apple silicon or Intel',
          },
          {
            Item: 'Local models (in app)',
            'What the sources say': 'MLX, Apple silicon only',
          },
          {
            Item: 'Local models (server)',
            'What the sources say': 'llama.cpp server; Ollama named as an example server',
          },
          {
            Item: 'Cloud models',
            'What the sources say': 'Your own API keys: Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter or a custom endpoint',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Accessibility and Screen Recording, only for the features that need them',
          },
          {
            Item: 'iPhone and iPad app',
            'What the sources say': 'Needs a Mac to connect to; no AI runs on the iOS device',
          },
        ],
        note: 'No hardware minimum is published for local models, so speed on your Mac is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or documentation; none has been tested.**',
        ],
        items: [
          '**Conversations.** Branch a chat to try another prompt, move between paths on a conversation map and bookmark results.',
          '**Agents.** Describe a recurring job, choose its tools and token budget, and run it on a schedule or when a file changes; per the documentation, local models count as free under agent pricing limits.',
          '**Models.** Cloud providers with your own keys, MLX models downloaded from Hugging Face and run in the app (since version 1.1.0, 28 March 2026), and llama.cpp servers.',
          '**Tools.** File, code, web and ssh tools, Mac tools such as Calendar, Reminders and AppleScript, and MCP servers; the research tools and the AppleScript plugin need a paid license or trial.',
          '**Socratic reasoning.** A second model reviews a plan and points out gaps.',
          '**Mac and phone.** A free iPhone and iPad app works with every license over your local network, or through the paid relay away from home.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, most app data, including conversations, summaries and settings, is stored on your devices, and prompts, chat history and files you choose go only to the provider you configured.** API keys are kept in the macOS Keychain and sent only to their own provider, according to the documentation.',
          'The policy, last updated 28 September 2026, says the app contains no analytics, crash reporting or advertising code, but it calls BitArts for license checks, news and plugin updates with a license key and hardware ID. Relayed iPhone traffic is encrypted on your device and BitArts says it cannot decrypt it, except in demo mode, where a BitArts server acts as the Mac and can read what you send. The website uses Umami analytics without cookies, and Stripe handles payments.',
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
          '**Apple silicon Mac owners** who want one workspace for chat, files and scheduled agents and may run MLX models.',
          '**People who bring their own API keys** and want branching conversations and agents on the Mac.',
          '**Users who run a llama.cpp server** and want a Mac app on top of it.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker publishes no benchmark and PromptQuorum ran no tasks.',
          '**Offline use.** The documentation does not say whether the app works fully offline or which features need a cloud provider.',
          '**Privacy statements.** The no-analytics and encryption claims were not checked against the app or network traffic.',
          '**Hardware needs.** No minimum RAM or disk is published for local models.',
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
            App: '[BoltAI](/power-local-llm/boltai-review)',
            Platforms: 'Mac',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Mac chat client for cloud and local models',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Desktop client with a local model runtime and cloud providers',
          },
          {
            App: '[Osaurus](/power-local-llm/osaurus-ai-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local-first app that runs models on your device',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Cogitae.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Cogitae work with Ollama?',
            a: 'The documentation names Ollama only as an example local server in its onboarding text; its supported local engines are MLX and llama.cpp, and LM Studio is not mentioned. PromptQuorum has not tested it.',
          },
          {
            q: 'Does Cogitae work offline?',
            a: 'The sources do not say. Local models may keep your data on your own hardware per the privacy policy, but license checks and updates contact BitArts, and PromptQuorum has not tested the app with the network off.',
          },
          {
            q: 'Is Cogitae free?',
            a: 'There is a free version and a 14-day trial. The paid license is $25 one time for the current major version and up to three Macs, per the maker; the research tools and the AppleScript plugin need the paid license or trial.',
          },
          {
            q: 'Does the iPhone app run models?',
            a: 'No. The documentation says the iOS companion needs a Mac and that no AI runs on the iOS device.',
          },
          {
            q: 'What is the latest version of Cogitae?',
            a: 'The changelog lists [1.1.24](https://cogitae.ai/changelog/), published on 14 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cogitae is a fast-updated Mac workspace that, per its maker, combines branching chat, scheduled agents and Mac tools with MLX or llama.cpp local models and your own API keys. Against that, in-app local models need Apple silicon, the research tools are paid, the source is closed, offline use is not documented, and none of its privacy or speed claims was tested here. Try the free version with a small local model before you buy.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cogitae website](https://cogitae.ai) — product summary, platforms and prices, checked 26 December 2026.',
          '[Cogitae documentation](https://cogitae.ai/documentation/) — providers, local models and free versus paid tools.',
          '[Cogitae changelog](https://cogitae.ai/changelog/) — version 1.1.24 and the MLX and llama.cpp entries.',
          '[Cogitae privacy policy](https://cogitae.ai/privacy/) — last updated 28 September 2026.',
          '[Cogitae license terms](https://cogitae.ai/eula/) — license grant, Mac limits and governing law.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[BoltAI Review](/power-local-llm/boltai-review) — a Mac chat client for cloud and local models.',
          '[Msty Review](/power-local-llm/msty-review) — a desktop client with a local model runtime.',
          '[Osaurus Review](/power-local-llm/osaurus-ai-review) — a local-first app with an MIT license.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Cogitae Review: MLX Local Models Need Apple Silicon',
      description: 'Cogitae review: Mac AI workspace with MLX and llama.cpp local models or your own API keys. Apple silicon limit, price, license and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/cogitae-review',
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
        audienceType: 'Mac users evaluating an AI workspace that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Cogitae',
          url: 'https://cogitae.ai',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'macOS',
          softwareVersion: '1.1.24',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/cogitae-review',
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
          name: 'Cogitae Review',
          item: 'https://www.promptquorum.com/power-local-llm/cogitae-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Cogitae-Rezension: MLX-Modelle brauchen Apple Silicon',
    seoTitle: 'Cogitae-Rezension: MLX-Modelle brauchen Apple Silicon',
    intro: 'Cogitae ist eine native Mac-App, die laut Hersteller BitArts Chat, Arbeit mit lokalen Dateien und geplante Agenten verbindet, mit lokalen Modellen oder eigenen API-Schlüsseln. Diese Rezension gibt Website, Dokumentation, Änderungsprotokoll, Datenschutzerklärung und Lizenzbedingungen wieder, gelesen am 26. Dezember 2026; PromptQuorum hat Cogitae weder installiert noch ausgeführt.',
    metaDescription: 'Cogitae ist ein Mac-Arbeitsplatz für lokale KI mit Gratisstufe. MLX-Modelle brauchen Apple Silicon, Intel-Macs einen llama.cpp-Server. Preis, Datenschutz.',
    twitterDescription: 'Cogitae ist ein Mac-Arbeitsplatz für lokale KI mit Gratisstufe. MLX-Modelle brauchen Apple Silicon, Intel-Macs einen llama.cpp-Server. Preis, Datenschutz.',
    audience: 'Mac-Nutzer, die wissen möchten, ob Cogitae lokale Modelle auf ihrem Gerät ausführen kann, was die kostenlose Stufe und die Lizenz für 25 $ abdecken, was den Mac verlässt und welche Angaben die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cogitae Rezension',
    targetKeywords: [
      'cogitae rezension',
      'cogitae mac app',
      'cogitae ki arbeitsplatz',
      'cogitae.ai',
      'cogitae mlx lokale modelle',
      'cogitae llama.cpp',
      'cogitae preis lizenz',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae (Version 1.1.24, veröffentlicht am 14. Dezember 2026) ist ein KI-Arbeitsplatz für den Mac mit kostenloser Stufe und einmaliger Lizenz für 25 $, der lokale Modelle über MLX auf Apple Silicon oder über einen llama.cpp-Server ausführen kann.** Laut Dokumentation braucht MLX Apple Silicon, obwohl sich die App auch auf Intel-Macs installieren lässt; alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Kann Cogitae lokale Modelle auf jedem Mac ausführen?',
        answer: 'Nicht über den Weg in der App. Laut Dokumentation laufen MLX-Modelle in der App und brauchen Apple Silicon. Die App nennt außerdem llama.cpp, das als lokaler Server läuft, den Sie selbst starten; Intel-Macs können die App installieren, dort sind Cloud-Schlüssel oder ein llama.cpp-Server die dokumentierten Alternativen.',
        bullets: [
          'Die Mac-App braucht macOS 14.6 oder neuer, auf Apple Silicon oder Intel.',
          'Laut Dokumentation zählen lokale Modelle bei den Agenten-Preisgrenzen als kostenlos; Cloud-Anbieter brauchen eigene API-Schlüssel.',
          'Laut Datenschutzerklärung bleiben die meisten App-Daten, auch Gespräche, auf Ihren Geräten, Eingaben gehen nur an den konfigurierten Anbieter.',
          'Die kostenlose iPhone- und iPad-App ist eine Fernbedienung für den Mac; laut Dokumentation läuft auf dem iOS-Gerät keine KI.',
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
        label: 'Bevor Sie Cogitae installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Cogitae?',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae ist eine macOS-App für Chat, Dateiarbeit und geplante Agenten, die lokale Modelle (MLX, llama.cpp) oder Cloud-Modelle mit eigenen Schlüsseln nutzen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine Mac-App, wählen ein lokales Modell oder tragen einen API-Schlüssel ein und chatten, verzweigen Gespräche oder lassen Agenten nach Zeitplan arbeiten, so der Hersteller.',
          },
        ],
        items: [
          'Pflege: Version 1.1.24 erschien laut Änderungsprotokoll am 14. Dezember 2026, das sechs Veröffentlichungen zwischen dem 16. November und dem 14. Dezember listet; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Lokale Modelle: MLX läuft in der App auf Apple Silicon; llama.cpp braucht einen lokalen Server; Ollama wird im Einführungstext als Beispielserver genannt; LM Studio wird nicht erwähnt.',
          'Preis: laut Herstellerseite eine kostenlose Stufe, eine 14-tägige Testphase und eine einmalige Lizenz für 25 $ für bis zu drei Macs.',
          'Hersteller: BitArts Ltd, Overland Park, Kansas, USA, genannt in Datenschutzerklärung und Lizenzbedingungen.',
          'Grundlage: Website, Dokumentation, Änderungsprotokoll, Datenschutzerklärung und Lizenzbedingungen, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Cogitae weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Cogitae installieren',
        content: '**Die lokalen Modelle in Cogitae brauchen Apple Silicon, und die Recherche-Werkzeuge erfordern Lizenz oder Testphase. Prüfen Sie beides vor dem Kauf.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Laut [Dokumentation](https://cogitae.ai/documentation/) braucht MLX Apple Silicon, während die [Website](https://cogitae.ai) angibt, dass die App auf Apple Silicon und Intel-Macs läuft.',
          'Bekannte Grenze: Die Dokumentation führt die Recherche-Werkzeuge, das Gedächtnis und sechs spezialisierte Agenten als kostenpflichtige Funktionen auf, und die [Lizenzbedingungen](https://cogitae.ai/eula/) erlauben der kostenlosen Version einen Mac und der bezahlten Lizenz bis zu drei.',
          'Vorsicht: Laut [Datenschutzerklärung](https://cogitae.ai/privacy/) gehen Eingaben, Chatverlauf und gewählte Dateien an den konfigurierten Cloud-Anbieter, und die App kontaktiert BitArts für Lizenzprüfungen, Neuigkeiten und Plugin-Updates mit Lizenzschlüssel und Hardware-Kennung.',
          'Alternativen: [BoltAI](/de/power-local-llm/boltai-review), [Msty](/de/power-local-llm/msty-review) oder [Osaurus](/de/power-local-llm/osaurus-ai-review).',
          'Was diese Seite ergänzt: die Trennung von lokal und Cloud sowie Preis- und Lizenzgrenzen an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Cogitae nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'Was ist Cogitae?',
        content: [
          '**Cogitae ist eine native macOS-App, die laut Website einen Arbeitsplatz zum Chatten mit Modellen, zur Arbeit mit lokalen Dateien und zur Automatisierung von Aufgaben bietet.** Die Website nennt verzweigende Gespräche, Agenten, die nach Zeitplan oder bei Dateiänderungen starten, eine Prüfung durch ein zweites Modell namens Sokratisches Denken sowie Werkzeuge für Dateien, Code, Web und Mac-Apps wie Kalender und Erinnerungen.',
          'Sie stammt von BitArts Ltd und erscheint auf [cogitae.ai](https://cogitae.ai), das Änderungsprotokoll, Dokumentation, Datenschutzerklärung und Lizenzbedingungen verlinkt. Ein Quellcode-Repository ist nicht verlinkt, und die Lizenzbedingungen räumen kein Recht auf den Quellcode ein; behandeln Sie die App daher als Closed-Source-Software.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Cogitae laden Sie von der eigenen Website; die Begleit-App für iPhone und iPad kommt aus dem App Store.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Mac-App',
            Bezugsquelle: '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            Option: 'Kostenlose Version',
            Bezugsquelle: '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            Option: '14 Tage testen',
            Bezugsquelle: '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            Option: 'Begleit-App für iPhone und iPad',
            Bezugsquelle: '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[cogitae.ai](https://cogitae.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            Option: 'Änderungsprotokoll',
            Bezugsquelle: '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'Geprüfte Version: 1.1.24, laut Änderungsprotokoll des Herstellers am 14. Dezember 2026 veröffentlicht und damit zum Prüfzeitpunkt das jüngste Update. Laut Website kostet die bezahlte Lizenz 25 $ einmalig für die aktuelle Hauptversion und bis zu drei Macs; der Fernzugriff ist in der Testphase und 30 Tage nach dem Kauf enthalten, danach 5 $ pro Monat oder 50 $ pro Jahr. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die App nicht heruntergeladen oder ausgeführt; am Lesetag zeigte die Download-Seite eine Schaltfläche „Preparing“.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen eine Betriebssystem-Mindestversion, aber keine Angaben zu RAM, Speicher oder GPU; was Sie brauchen, hängt vor allem vom ausgeführten Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'macOS 14.6 oder neuer, auf Apple Silicon oder Intel',
          },
          {
            Punkt: 'Lokale Modelle (in der App)',
            'Was die Quellen sagen': 'MLX, nur Apple Silicon',
          },
          {
            Punkt: 'Lokale Modelle (Server)',
            'Was die Quellen sagen': 'llama.cpp-Server; Ollama als Beispielserver genannt',
          },
          {
            Punkt: 'Cloud-Modelle',
            'Was die Quellen sagen': 'Eigene API-Schlüssel: Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter oder ein eigener Endpunkt',
          },
          {
            Punkt: 'Berechtigungen',
            'Was die Quellen sagen': 'Bedienungshilfen und Bildschirmaufnahme, nur für Funktionen, die sie brauchen',
          },
          {
            Punkt: 'iPhone- und iPad-App',
            'Was die Quellen sagen': 'Braucht einen Mac zur Verbindung; auf dem iOS-Gerät läuft keine KI',
          },
        ],
        note: 'Für lokale Modelle ist keine Mindestausstattung veröffentlicht, daher ist die Geschwindigkeit auf Ihrem Mac unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website oder Dokumentation des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Gespräche.** Einen Chat verzweigen, um eine andere Eingabe auszuprobieren, auf einer Gesprächskarte zwischen Pfaden wechseln und Ergebnisse markieren.',
          '**Agenten.** Eine wiederkehrende Aufgabe beschreiben, Werkzeuge und Token-Budget wählen und sie nach Zeitplan oder bei einer Dateiänderung ausführen; laut Dokumentation zählen lokale Modelle bei den Agenten-Preisgrenzen als kostenlos.',
          '**Modelle.** Cloud-Anbieter mit eigenen Schlüsseln, MLX-Modelle, die von Hugging Face geladen und in der App ausgeführt werden (seit Version 1.1.0 vom 28. März 2026), sowie llama.cpp-Server.',
          '**Werkzeuge.** Datei-, Code-, Web- und ssh-Werkzeuge, Mac-Werkzeuge wie Kalender, Erinnerungen und AppleScript sowie MCP-Server; die Recherche-Werkzeuge und das AppleScript-Plugin erfordern Lizenz oder Testphase.',
          '**Sokratisches Denken.** Ein zweites Modell prüft einen Plan und zeigt Lücken auf.',
          '**Mac und Telefon.** Eine kostenlose iPhone- und iPad-App funktioniert mit jeder Lizenz im lokalen Netz oder über das kostenpflichtige Relay von unterwegs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung liegen die meisten App-Daten, darunter Gespräche, Zusammenfassungen und Einstellungen, auf Ihren Geräten, und Eingaben, Chatverlauf und gewählte Dateien gehen nur an den konfigurierten Anbieter.** API-Schlüssel liegen laut Dokumentation im macOS-Schlüsselbund und werden nur an den jeweiligen Anbieter gesendet.',
          'Die Erklärung, zuletzt aktualisiert am 28. September 2026, besagt, dass die App keinen Code für Analyse, Absturzberichte oder Werbung enthält, aber BitArts für Lizenzprüfungen, Neuigkeiten und Plugin-Updates mit Lizenzschlüssel und Hardware-Kennung kontaktiert. Über das Relay übertragene iPhone-Daten werden auf Ihrem Gerät verschlüsselt, und BitArts gibt an, sie nicht entschlüsseln zu können, außer im Demo-Modus, in dem ein BitArts-Server den Mac ersetzt und mitlesen kann. Die Website nutzt Umami-Analyse ohne Cookies, Zahlungen laufen über Stripe.',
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
          '**Besitzer eines Macs mit Apple Silicon**, die einen Arbeitsplatz für Chat, Dateien und geplante Agenten wollen und MLX-Modelle ausführen möchten.',
          '**Menschen mit eigenen API-Schlüsseln**, die verzweigende Gespräche und Agenten auf dem Mac wollen.',
          '**Nutzer eines llama.cpp-Servers**, die eine Mac-App darüber setzen möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Offline-Betrieb.** Die Dokumentation sagt nicht, ob die App vollständig offline funktioniert oder welche Funktionen einen Cloud-Anbieter brauchen.',
          '**Datenschutzangaben.** Die Aussagen zu fehlender Analyse und zur Verschlüsselung wurden weder an der App noch am Netzwerkverkehr geprüft.',
          '**Hardwarebedarf.** Für lokale Modelle sind keine Mindestwerte für RAM oder Speicher veröffentlicht.',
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
            App: '[BoltAI](/de/power-local-llm/boltai-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Freemium / Closed Source',
            'Wichtigster Unterschied': 'Chat-Client für den Mac mit Cloud- und lokalen Modellen',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Closed Source',
            'Wichtigster Unterschied': 'Desktop-Client mit lokaler Modell-Laufzeit und Cloud-Anbietern',
          },
          {
            App: '[Osaurus](/de/power-local-llm/osaurus-ai-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Lokal-zuerst-App, die Modelle auf Ihrem Gerät ausführt',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite. Keine wurde gegen Cogitae getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Cogitae mit Ollama?',
            a: 'Die Dokumentation nennt Ollama nur als Beispielserver im Einführungstext; unterstützte lokale Engines sind MLX und llama.cpp, LM Studio wird nicht erwähnt. PromptQuorum hat es nicht getestet.',
          },
          {
            q: 'Funktioniert Cogitae offline?',
            a: 'Die Quellen sagen es nicht. Lokale Modelle können Ihre Daten laut Datenschutzerklärung auf Ihrer eigenen Hardware halten, aber Lizenzprüfungen und Updates kontaktieren BitArts, und PromptQuorum hat die App nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Ist Cogitae kostenlos?',
            a: 'Es gibt eine kostenlose Version und eine 14-tägige Testphase. Die bezahlte Lizenz kostet laut Hersteller 25 $ einmalig für die aktuelle Hauptversion und bis zu drei Macs; die Recherche-Werkzeuge und das AppleScript-Plugin erfordern Lizenz oder Testphase.',
          },
          {
            q: 'Führt die iPhone-App Modelle aus?',
            a: 'Nein. Laut Dokumentation braucht die iOS-Begleit-App einen Mac, und auf dem iOS-Gerät läuft keine KI.',
          },
          {
            q: 'Welche Version von Cogitae ist die aktuelle?',
            a: 'Das Änderungsprotokoll nennt [1.1.24](https://cogitae.ai/changelog/), veröffentlicht am 14. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Cogitae ist ein häufig aktualisierter Mac-Arbeitsplatz, der laut Hersteller verzweigenden Chat, geplante Agenten und Mac-Werkzeuge mit lokalen MLX- oder llama.cpp-Modellen und eigenen API-Schlüsseln verbindet. Dagegen brauchen lokale Modelle in der App Apple Silicon, die Recherche-Werkzeuge sind kostenpflichtig, der Quellcode ist geschlossen, der Offline-Betrieb ist nicht dokumentiert, und keine Angabe zu Datenschutz oder Geschwindigkeit wurde hier getestet. Probieren Sie die kostenlose Version mit einem kleinen lokalen Modell, bevor Sie kaufen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cogitae-Website](https://cogitae.ai) — Produktüberblick, Plattformen und Preise, geprüft am 26. Dezember 2026.',
          '[Cogitae-Dokumentation](https://cogitae.ai/documentation/) — Anbieter, lokale Modelle und kostenlose gegenüber bezahlten Werkzeugen.',
          '[Cogitae-Änderungsprotokoll](https://cogitae.ai/changelog/) — Version 1.1.24 und die Einträge zu MLX und llama.cpp.',
          '[Cogitae-Datenschutzerklärung](https://cogitae.ai/privacy/) — zuletzt aktualisiert am 28. September 2026.',
          '[Cogitae-Lizenzbedingungen](https://cogitae.ai/eula/) — Lizenzumfang, Mac-Grenzen und anwendbares Recht.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[BoltAI Rezension](/de/power-local-llm/boltai-review) — ein Mac-Chat-Client für Cloud- und lokale Modelle.',
          '[Msty Rezension](/de/power-local-llm/msty-review) — ein Desktop-Client mit lokaler Modell-Laufzeit.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Reseña de Cogitae: los modelos MLX exigen Apple Silicon',
    seoTitle: 'Reseña de Cogitae: MLX local exige Apple Silicon',
    intro: 'Cogitae es una aplicación nativa para Mac que, según su desarrollador BitArts, reúne chat, trabajo con archivos locales y agentes programados, con modelos locales o tus propias claves API. Esta reseña recoge su sitio web, documentación, registro de cambios, política de privacidad y condiciones de licencia, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Cogitae es un espacio de IA local para Mac gratis. Los modelos MLX exigen Apple Silicon; los Mac Intel, un servidor llama.cpp. Precio y privacidad.',
    twitterDescription: 'Cogitae es un espacio de IA local para Mac gratis. Los modelos MLX exigen Apple Silicon; los Mac Intel, un servidor llama.cpp. Precio y privacidad.',
    audience: 'Usuarios de Mac que quieren saber si Cogitae puede ejecutar modelos locales en su equipo, qué cubren la versión gratuita y la licencia de 25 $, qué sale del Mac y qué dejan abierto las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Cogitae',
    targetKeywords: [
      'reseña cogitae',
      'cogitae mac',
      'cogitae espacio de trabajo ia',
      'cogitae.ai',
      'cogitae mlx modelos locales',
      'cogitae llama.cpp',
      'cogitae precio licencia',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae (versión 1.1.24, publicada el 14 de diciembre de 2026) es un espacio de trabajo de IA para Mac con versión gratuita y licencia única de 25 $, que puede ejecutar modelos locales con MLX en Apple Silicon o mediante un servidor llama.cpp.** Según su documentación, MLX exige Apple Silicon aunque la aplicación también se instala en Mac Intel; todo el comportamiento descrito aquí son afirmaciones del desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Puede Cogitae ejecutar modelos locales en cualquier Mac?',
        answer: 'No por la vía integrada en la aplicación. Según su documentación, los modelos MLX se ejecutan dentro de la aplicación y exigen Apple Silicon. También menciona llama.cpp, que funciona como servidor local que arrancas tú mismo; los Mac Intel pueden instalar la aplicación y allí las claves de nube o un servidor llama.cpp son las alternativas documentadas.',
        bullets: [
          'La aplicación para Mac exige macOS 14.6 o posterior, en Apple Silicon o Intel.',
          'Según la documentación, los modelos locales cuentan como gratuitos en los límites de precio de los agentes; los proveedores en la nube necesitan tus propias claves API.',
          'Según la política de privacidad, la mayoría de los datos de la aplicación, incluidas las conversaciones, se quedan en tus dispositivos y las peticiones solo van al proveedor configurado.',
          'La aplicación gratuita para iPhone y iPad es un mando a distancia de tu Mac; la documentación dice que no se ejecuta IA en el dispositivo iOS.',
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
        label: 'Antes de instalar Cogitae',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Cogitae?',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae es una aplicación de macOS para chat, trabajo con archivos y agentes programados que puede usar modelos locales (MLX, llama.cpp) o en la nube con tus claves.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una aplicación para Mac, eliges un modelo local o añades una clave API y chateas, ramificas conversaciones o dejas que los agentes trabajen según un calendario, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.1.24 se publicó el 14 de diciembre de 2026 según el registro de cambios, que lista seis versiones entre el 16 de noviembre y el 14 de diciembre; no se aplica ninguna advertencia de proyecto abandonado.',
          'Modelos locales: MLX se ejecuta en la aplicación en Apple Silicon; llama.cpp necesita un servidor local; Ollama aparece como servidor de ejemplo en el texto de bienvenida; LM Studio no se menciona.',
          'Precio: según el sitio del desarrollador, una versión gratuita, una prueba de 14 días y una licencia única de 25 $ para hasta tres Mac.',
          'Desarrollador: BitArts Ltd, Overland Park, Kansas, EE. UU., nombrado en la política de privacidad y las condiciones de licencia.',
          'Base: sitio web, documentación, registro de cambios, política de privacidad y condiciones de licencia, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Cogitae. Las afirmaciones de abajo sobre velocidad, calidad y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Cogitae',
        content: '**Los modelos locales integrados en Cogitae exigen Apple Silicon y sus herramientas de investigación requieren licencia o prueba; comprueba ambas cosas antes de comprar.**',
        items: [
          'Lo que la página de inicio no destaca: la [documentación](https://cogitae.ai/documentation/) dice que MLX exige Apple Silicon, mientras que el [sitio](https://cogitae.ai) indica que la aplicación funciona en Apple Silicon y en Mac Intel.',
          'Límite conocido: la documentación incluye las herramientas de investigación, la memoria y seis agentes especializados entre las funciones de pago, y las [condiciones de licencia](https://cogitae.ai/eula/) dan un Mac a la versión gratuita y hasta tres a la licencia de pago.',
          'Cuidado: según la [política de privacidad](https://cogitae.ai/privacy/), las peticiones, el historial y los archivos elegidos van al proveedor en la nube configurado, y la aplicación contacta con BitArts para comprobar la licencia, recibir noticias y actualizar complementos con una clave de licencia y un identificador de hardware.',
          'Alternativas: [BoltAI](/es/power-local-llm/boltai-review), [Msty](/es/power-local-llm/msty-review) u [Osaurus](/es/power-local-llm/osaurus-ai-review).',
          'Lo que añade esta página: la separación entre local y nube, y los límites de precio y licencia en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Cogitae.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: '¿Qué es Cogitae?',
        content: [
          '**Cogitae es una aplicación nativa de macOS que, según su sitio web, ofrece un espacio de trabajo para chatear con modelos, trabajar con archivos locales y automatizar tareas.** El sitio menciona conversaciones ramificables, agentes que se lanzan por calendario o al cambiar un archivo, una revisión por un segundo modelo llamada razonamiento socrático y herramientas para archivos, código, web y aplicaciones del Mac como Calendario y Recordatorios.',
          'La desarrolla BitArts Ltd y se publica en [cogitae.ai](https://cogitae.ai), que enlaza un registro de cambios, documentación, política de privacidad y condiciones de licencia. No se enlaza ningún repositorio de código fuente y las condiciones de licencia no dan derecho al código fuente; trátala como software de código cerrado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Cogitae se descarga desde su propio sitio, y la aplicación complementaria para iPhone y iPad viene de la App Store.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'Aplicación para Mac',
            'Dónde conseguirla': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            'Opción': 'Versión gratuita',
            'Dónde conseguirla': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            'Opción': 'Prueba de 14 días',
            'Dónde conseguirla': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            'Opción': 'Aplicación complementaria para iPhone y iPad',
            'Dónde conseguirla': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            'Opción': 'Política de privacidad',
            'Dónde conseguirla': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            'Opción': 'Registro de cambios',
            'Dónde conseguirla': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'Versión revisada: 1.1.24, publicada el 14 de diciembre de 2026 según el registro de cambios del desarrollador, la última actualización original en el momento de la comprobación. Según el sitio, la licencia de pago cuesta 25 $ una sola vez para la versión mayor actual y hasta tres Mac; el acceso remoto está incluido durante la prueba y 30 días tras la compra, y después cuesta 5 $ al mes o 50 $ al año. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no descargó ni ejecutó la aplicación; el día de la lectura la página de descarga mostraba un botón «Preparing».',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes publican una versión mínima del sistema operativo, pero ninguna cifra de RAM, disco o GPU; lo que necesitas depende sobre todo del modelo que ejecutes.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'macOS 14.6 o posterior, en Apple Silicon o Intel',
          },
          {
            Elemento: 'Modelos locales (en la aplicación)',
            'Lo que dicen las fuentes': 'MLX, solo Apple Silicon',
          },
          {
            Elemento: 'Modelos locales (servidor)',
            'Lo que dicen las fuentes': 'Servidor llama.cpp; Ollama citado como servidor de ejemplo',
          },
          {
            Elemento: 'Modelos en la nube',
            'Lo que dicen las fuentes': 'Tus propias claves API: Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter o un punto de acceso personalizado',
          },
          {
            Elemento: 'Permisos',
            'Lo que dicen las fuentes': 'Accesibilidad y grabación de pantalla, solo para las funciones que los necesitan',
          },
          {
            Elemento: 'Aplicación para iPhone y iPad',
            'Lo que dicen las fuentes': 'Necesita un Mac al que conectarse; no se ejecuta IA en el dispositivo iOS',
          },
        ],
        note: 'No se publica un mínimo de hardware para los modelos locales, así que la velocidad en tu Mac es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede del sitio web o de la documentación del desarrollador; ninguno se ha probado.**',
        ],
        items: [
          '**Conversaciones.** Ramificar un chat para probar otra petición, moverse entre caminos en un mapa de conversaciones y marcar resultados.',
          '**Agentes.** Describir una tarea recurrente, elegir sus herramientas y su presupuesto de tokens, y ejecutarla por calendario o al cambiar un archivo; según la documentación, los modelos locales cuentan como gratuitos en los límites de precio de los agentes.',
          '**Modelos.** Proveedores en la nube con tus claves, modelos MLX descargados de Hugging Face y ejecutados en la aplicación (desde la versión 1.1.0 del 28 de marzo de 2026) y servidores llama.cpp.',
          '**Herramientas.** Herramientas de archivos, código, web y ssh, herramientas del Mac como Calendario, Recordatorios y AppleScript, y servidores MCP; las herramientas de investigación y el complemento de AppleScript requieren licencia de pago o prueba.',
          '**Razonamiento socrático.** Un segundo modelo revisa un plan y señala sus lagunas.',
          '**Mac y teléfono.** Una aplicación gratuita para iPhone y iPad funciona con cualquier licencia en tu red local, o mediante el relé de pago fuera de casa.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, la mayoría de los datos de la aplicación, incluidas conversaciones, resúmenes y ajustes, se guardan en tus dispositivos, y las peticiones, el historial y los archivos elegidos solo van al proveedor configurado.** Según la documentación, las claves API se guardan en el llavero de macOS y solo se envían a su proveedor.',
          'La política, actualizada por última vez el 28 de septiembre de 2026, dice que la aplicación no contiene código de analítica, informes de fallos ni publicidad, pero que contacta con BitArts para comprobar la licencia, recibir noticias y actualizar complementos con una clave de licencia y un identificador de hardware. El tráfico retransmitido desde el iPhone se cifra en tu dispositivo y BitArts afirma que no puede descifrarlo, salvo en el modo de demostración, en el que un servidor de BitArts hace de Mac y puede leer lo que envías. El sitio usa analítica Umami sin cookies y Stripe gestiona los pagos.',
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
          '**Propietarios de un Mac con Apple Silicon** que quieren un espacio de trabajo para chat, archivos y agentes programados y pueden ejecutar modelos MLX.',
          '**Personas que aportan sus propias claves API** y quieren conversaciones ramificables y agentes en el Mac.',
          '**Usuarios de un servidor llama.cpp** que quieren una aplicación de Mac encima.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El desarrollador no publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Uso sin conexión.** La documentación no dice si la aplicación funciona totalmente sin conexión ni qué funciones necesitan un proveedor en la nube.',
          '**Declaraciones de privacidad.** Las afirmaciones sobre la ausencia de analítica y el cifrado no se comprobaron en la aplicación ni en el tráfico de red.',
          '**Necesidades de hardware.** No se publica un mínimo de RAM o disco para los modelos locales.',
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
            'Aplicación': '[BoltAI](/es/power-local-llm/boltai-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia principal': 'Cliente de chat para Mac con modelos en la nube y locales',
          },
          {
            'Aplicación': '[Msty](/es/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia principal': 'Cliente de escritorio con motor de modelos local y proveedores en la nube',
          },
          {
            'Aplicación': '[Osaurus](/es/power-local-llm/osaurus-ai-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Aplicación local primero que ejecuta los modelos en tu dispositivo',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas de cada aplicación en su propia ficha. Ninguna se probó frente a Cogitae.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Cogitae con Ollama?',
            a: 'La documentación solo cita Ollama como servidor local de ejemplo en su texto de bienvenida; los motores locales admitidos son MLX y llama.cpp, y LM Studio no se menciona. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Funciona Cogitae sin conexión?',
            a: 'Las fuentes no lo dicen. Según la política de privacidad, los modelos locales pueden mantener tus datos en tu propio hardware, pero la comprobación de licencia y las actualizaciones contactan con BitArts, y PromptQuorum no probó la aplicación sin red.',
          },
          {
            q: '¿Es gratis Cogitae?',
            a: 'Hay una versión gratuita y una prueba de 14 días. Según el desarrollador, la licencia de pago cuesta 25 $ una sola vez para la versión mayor actual y hasta tres Mac; las herramientas de investigación y el complemento de AppleScript requieren la licencia de pago o la prueba.',
          },
          {
            q: '¿Ejecuta modelos la aplicación de iPhone?',
            a: 'No. Según la documentación, la aplicación complementaria de iOS necesita un Mac y no se ejecuta IA en el dispositivo iOS.',
          },
          {
            q: '¿Cuál es la última versión de Cogitae?',
            a: 'El registro de cambios indica la [1.1.24](https://cogitae.ai/changelog/), publicada el 14 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Cogitae es un espacio de trabajo para Mac que se actualiza a menudo y que, según su desarrollador, combina chat ramificable, agentes programados y herramientas del Mac con modelos locales MLX o llama.cpp y tus propias claves API. En contra, los modelos locales integrados exigen Apple Silicon, las herramientas de investigación son de pago, el código es cerrado, el uso sin conexión no está documentado y ninguna de sus afirmaciones sobre privacidad o velocidad se probó aquí. Prueba la versión gratuita con un modelo local pequeño antes de comprar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Cogitae](https://cogitae.ai) — resumen del producto, plataformas y precios, comprobados el 26 de diciembre de 2026.',
          '[Documentación de Cogitae](https://cogitae.ai/documentation/) — proveedores, modelos locales y herramientas gratuitas frente a de pago.',
          '[Registro de cambios de Cogitae](https://cogitae.ai/changelog/) — versión 1.1.24 y las entradas sobre MLX y llama.cpp.',
          '[Política de privacidad de Cogitae](https://cogitae.ai/privacy/) — actualizada el 28 de septiembre de 2026.',
          '[Condiciones de licencia de Cogitae](https://cogitae.ai/eula/) — concesión de licencia, límites por Mac y ley aplicable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de BoltAI](/es/power-local-llm/boltai-review) — un cliente de chat para Mac con modelos en la nube y locales.',
          '[Reseña de Msty](/es/power-local-llm/msty-review) — un cliente de escritorio con motor de modelos local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Avis Cogitae : les modèles MLX exigent Apple Silicon',
    seoTitle: 'Avis Cogitae : les modèles MLX exigent Apple Silicon',
    intro: 'Cogitae est une application native pour Mac qui, selon son éditeur BitArts, réunit chat, travail sur des fichiers locaux et agents planifiés, avec des modèles locaux ou vos propres clés API. Cet avis reprend son site, sa documentation, son journal des modifications, sa politique de confidentialité et ses conditions de licence, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Cogitae est un espace d’IA locale pour Mac, version gratuite. Les modèles MLX exigent Apple Silicon ; Mac Intel : llama.cpp. Prix, vie privée.',
    twitterDescription: 'Cogitae est un espace d’IA locale pour Mac, version gratuite. Les modèles MLX exigent Apple Silicon ; Mac Intel : llama.cpp. Prix, vie privée.',
    audience: 'Les utilisateurs de Mac qui veulent savoir si Cogitae peut exécuter des modèles locaux sur leur machine, ce que couvrent la version gratuite et la licence à 25 $, ce qui quitte le Mac et ce que les sources laissent ouvert.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Cogitae',
    targetKeywords: [
      'avis cogitae',
      'cogitae mac',
      'cogitae espace de travail ia',
      'cogitae.ai',
      'cogitae mlx modèles locaux',
      'cogitae llama.cpp',
      'cogitae prix licence',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae (version 1.1.24, publiée le 14 décembre 2026) est un espace de travail IA pour Mac avec une version gratuite et une licence unique à 25 $, qui peut exécuter des modèles locaux via MLX sur Apple Silicon ou via un serveur llama.cpp.** Selon la documentation, MLX exige Apple Silicon bien que l’application s’installe aussi sur les Mac Intel ; tous les comportements décrits ici sont des déclarations de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'Cogitae peut-il exécuter des modèles locaux sur n’importe quel Mac ?',
        answer: 'Pas par la voie intégrée à l’application. Selon sa documentation, les modèles MLX tournent dans l’application et exigent Apple Silicon. Elle mentionne aussi llama.cpp, qui fonctionne comme serveur local que vous lancez vous-même ; les Mac Intel peuvent installer l’application, et les clés cloud ou un serveur llama.cpp y sont les alternatives documentées.',
        bullets: [
          'L’application Mac exige macOS 14.6 ou plus récent, sur Apple Silicon ou Intel.',
          'Selon la documentation, les modèles locaux comptent comme gratuits dans les limites tarifaires des agents ; les fournisseurs cloud demandent vos propres clés API.',
          'Selon la politique de confidentialité, la plupart des données de l’application, dont les conversations, restent sur vos appareils et les requêtes ne vont qu’au fournisseur configuré.',
          'L’application gratuite pour iPhone et iPad sert de télécommande pour votre Mac ; la documentation indique qu’aucune IA ne tourne sur l’appareil iOS.',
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
        label: 'Avant d’installer Cogitae',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Cogitae ?',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae est une application macOS de chat, de travail sur fichiers et d’agents planifiés, qui peut utiliser des modèles locaux (MLX, llama.cpp) ou cloud avec vos propres clés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application Mac, choisissez un modèle local ou ajoutez une clé API, puis vous discutez, ramifiez les conversations ou laissez des agents travailler selon un calendrier, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 1.1.24 a été publiée le 14 décembre 2026 d’après le journal des modifications, qui liste six versions entre le 16 novembre et le 14 décembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Modèles locaux : MLX tourne dans l’application sur Apple Silicon ; llama.cpp demande un serveur local ; Ollama est cité comme exemple de serveur dans le texte d’accueil ; LM Studio n’est pas mentionné.',
          'Prix : selon le site de l’éditeur, une version gratuite, un essai de 14 jours et une licence unique à 25 $ pour jusqu’à trois Mac.',
          'Éditeur : BitArts Ltd, Overland Park, Kansas, États-Unis, nommé dans la politique de confidentialité et les conditions de licence.',
          'Base : site, documentation, journal des modifications, politique de confidentialité et conditions de licence, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Cogitae. Les affirmations ci-dessous sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Cogitae',
        content: '**Les modèles locaux intégrés à Cogitae exigent Apple Silicon et ses outils de recherche demandent une licence ou un essai ; vérifiez les deux avant d’acheter.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : la [documentation](https://cogitae.ai/documentation/) indique que MLX exige Apple Silicon, alors que le [site](https://cogitae.ai) dit que l’application fonctionne sur Apple Silicon et sur Mac Intel.',
          'Limite connue : la documentation classe les outils de recherche, la mémoire et six agents spécialisés parmi les fonctions payantes, et les [conditions de licence](https://cogitae.ai/eula/) accordent un Mac à la version gratuite et jusqu’à trois à la licence payante.',
          'Prudence : selon la [politique de confidentialité](https://cogitae.ai/privacy/), les requêtes, l’historique et les fichiers choisis vont au fournisseur cloud configuré, et l’application contacte BitArts pour les vérifications de licence, les actualités et les mises à jour de plugins avec une clé de licence et un identifiant matériel.',
          'Alternatives : [BoltAI](/fr/power-local-llm/boltai-review), [Msty](/fr/power-local-llm/msty-review) ou [Osaurus](/fr/power-local-llm/osaurus-ai-review).',
          'Ce que cette page apporte : la séparation local et cloud, ainsi que les limites de prix et de licence au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Cogitae.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'Qu’est-ce que Cogitae ?',
        content: [
          '**Cogitae est une application macOS native qui, selon son site, offre un espace de travail pour discuter avec des modèles, travailler sur des fichiers locaux et automatiser des tâches.** Le site cite des conversations ramifiables, des agents lancés selon un calendrier ou lors d’une modification de fichier, une relecture par un second modèle appelée raisonnement socratique, et des outils pour les fichiers, le code, le web et les applications Mac comme Calendrier et Rappels.',
          'Elle est éditée par BitArts Ltd et publiée sur [cogitae.ai](https://cogitae.ai), qui renvoie vers un journal des modifications, une documentation, une politique de confidentialité et des conditions de licence. Aucun dépôt de code source n’est lié, et les conditions de licence ne donnent aucun droit sur le code source ; considérez-la donc comme un logiciel à code fermé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Cogitae se télécharge sur son propre site, et l’application compagnon pour iPhone et iPad vient de l’App Store.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'Application Mac',
            'Où l’obtenir': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            Option: 'Version gratuite',
            'Où l’obtenir': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            Option: 'Essai de 14 jours',
            'Où l’obtenir': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            Option: 'Application compagnon iPhone et iPad',
            'Où l’obtenir': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            Option: 'Journal des modifications',
            'Où l’obtenir': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'Version examinée : 1.1.24, publiée le 14 décembre 2026 d’après le journal des modifications de l’éditeur, soit la dernière mise à jour en amont au moment de la vérification. Selon le site, la licence payante coûte 25 $ en une fois pour la version majeure actuelle et jusqu’à trois Mac ; l’accès à distance est inclus pendant l’essai et 30 jours après l’achat, puis 5 $ par mois ou 50 $ par an. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a pas téléchargé ni exécuté l’application ; le jour de la lecture, la page de téléchargement affichait un bouton « Preparing ».',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources indiquent une version minimale du système, mais aucun chiffre de RAM, de disque ou de GPU ; ce qu’il vous faut dépend surtout du modèle exécuté.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'macOS 14.6 ou plus récent, sur Apple Silicon ou Intel',
          },
          {
            'Élément': 'Modèles locaux (dans l’application)',
            'Ce que disent les sources': 'MLX, Apple Silicon uniquement',
          },
          {
            'Élément': 'Modèles locaux (serveur)',
            'Ce que disent les sources': 'Serveur llama.cpp ; Ollama cité comme exemple de serveur',
          },
          {
            'Élément': 'Modèles cloud',
            'Ce que disent les sources': 'Vos propres clés API : Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter ou un point d’accès personnalisé',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Accessibilité et enregistrement de l’écran, seulement pour les fonctions qui en ont besoin',
          },
          {
            'Élément': 'Application iPhone et iPad',
            'Ce que disent les sources': 'Nécessite un Mac auquel se connecter ; aucune IA ne tourne sur l’appareil iOS',
          },
        ],
        note: 'Aucune configuration minimale n’est publiée pour les modèles locaux ; la vitesse sur votre Mac est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site ou de la documentation de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Conversations.** Ramifier un chat pour essayer une autre requête, passer d’un chemin à l’autre sur une carte des conversations et mettre des résultats en favoris.',
          '**Agents.** Décrire une tâche récurrente, choisir ses outils et son budget de jetons, et l’exécuter selon un calendrier ou lors d’une modification de fichier ; selon la documentation, les modèles locaux comptent comme gratuits dans les limites tarifaires des agents.',
          '**Modèles.** Fournisseurs cloud avec vos clés, modèles MLX téléchargés depuis Hugging Face et exécutés dans l’application (depuis la version 1.1.0 du 28 mars 2026), et serveurs llama.cpp.',
          '**Outils.** Outils de fichiers, de code, de web et ssh, outils Mac comme Calendrier, Rappels et AppleScript, et serveurs MCP ; les outils de recherche et le plugin AppleScript demandent une licence payante ou l’essai.',
          '**Raisonnement socratique.** Un second modèle relit un plan et en signale les lacunes.',
          '**Mac et téléphone.** Une application gratuite pour iPhone et iPad fonctionne avec toute licence sur votre réseau local, ou via le relais payant hors de chez vous.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, la plupart des données de l’application, dont les conversations, les résumés et les réglages, sont stockées sur vos appareils, et les requêtes, l’historique et les fichiers choisis ne vont qu’au fournisseur configuré.** Selon la documentation, les clés API sont conservées dans le trousseau macOS et envoyées uniquement au fournisseur concerné.',
          'La politique, mise à jour pour la dernière fois le 28 septembre 2026, indique que l’application ne contient aucun code d’analyse, de rapport de plantage ou de publicité, mais qu’elle contacte BitArts pour les vérifications de licence, les actualités et les mises à jour de plugins avec une clé de licence et un identifiant matériel. Le trafic relayé depuis l’iPhone est chiffré sur votre appareil et BitArts affirme ne pas pouvoir le déchiffrer, sauf en mode démo, où un serveur BitArts joue le rôle du Mac et peut lire ce que vous envoyez. Le site utilise l’analyse Umami sans cookies, et Stripe traite les paiements.',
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
          '**Les propriétaires de Mac Apple Silicon** qui veulent un espace de travail pour le chat, les fichiers et les agents planifiés et peuvent exécuter des modèles MLX.',
          '**Les personnes qui apportent leurs clés API** et veulent des conversations ramifiables et des agents sur le Mac.',
          '**Les utilisateurs d’un serveur llama.cpp** qui veulent une application Mac par-dessus.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Usage hors ligne.** La documentation ne dit pas si l’application fonctionne entièrement hors ligne ni quelles fonctions exigent un fournisseur cloud.',
          '**Déclarations de confidentialité.** Les affirmations sur l’absence d’analyse et le chiffrement n’ont été vérifiées ni sur l’application ni sur le trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM ou de disque n’est publié pour les modèles locaux.',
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
            Application: '[BoltAI](/fr/power-local-llm/boltai-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Freemium / code fermé',
            'Différence principale': 'Client de chat pour Mac avec modèles cloud et locaux',
          },
          {
            Application: '[Msty](/fr/power-local-llm/msty-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence principale': 'Client de bureau avec moteur de modèles local et fournisseurs cloud',
          },
          {
            Application: '[Osaurus](/fr/power-local-llm/osaurus-ai-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application locale d’abord, qui exécute les modèles sur votre appareil',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes de chaque application sur sa propre fiche. Aucune n’a été testée face à Cogitae.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Cogitae fonctionne-t-il avec Ollama ?',
            a: 'La documentation ne cite Ollama que comme exemple de serveur local dans son texte d’accueil ; les moteurs locaux pris en charge sont MLX et llama.cpp, et LM Studio n’est pas mentionné. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Cogitae fonctionne-t-il hors ligne ?',
            a: 'Les sources ne le disent pas. Selon la politique de confidentialité, les modèles locaux peuvent garder vos données sur votre propre matériel, mais les vérifications de licence et les mises à jour contactent BitArts, et PromptQuorum n’a pas testé l’application sans réseau.',
          },
          {
            q: 'Cogitae est-il gratuit ?',
            a: 'Il existe une version gratuite et un essai de 14 jours. Selon l’éditeur, la licence payante coûte 25 $ en une fois pour la version majeure actuelle et jusqu’à trois Mac ; les outils de recherche et le plugin AppleScript demandent la licence payante ou l’essai.',
          },
          {
            q: 'L’application iPhone exécute-t-elle des modèles ?',
            a: 'Non. Selon la documentation, l’application compagnon iOS nécessite un Mac et aucune IA ne tourne sur l’appareil iOS.',
          },
          {
            q: 'Quelle est la dernière version de Cogitae ?',
            a: 'Le journal des modifications indique la [1.1.24](https://cogitae.ai/changelog/), publiée le 14 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cogitae est un espace de travail Mac mis à jour fréquemment qui, selon son éditeur, associe chat ramifiable, agents planifiés et outils Mac à des modèles locaux MLX ou llama.cpp et à vos propres clés API. En contrepartie, les modèles locaux intégrés exigent Apple Silicon, les outils de recherche sont payants, le code est fermé, l’usage hors ligne n’est pas documenté, et aucune de ses affirmations sur la confidentialité ou la vitesse n’a été testée ici. Essayez la version gratuite avec un petit modèle local avant d’acheter.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Cogitae](https://cogitae.ai) — présentation du produit, plateformes et prix, vérifiés le 26 décembre 2026.',
          '[Documentation de Cogitae](https://cogitae.ai/documentation/) — fournisseurs, modèles locaux et outils gratuits ou payants.',
          '[Journal des modifications de Cogitae](https://cogitae.ai/changelog/) — version 1.1.24 et entrées sur MLX et llama.cpp.',
          '[Politique de confidentialité de Cogitae](https://cogitae.ai/privacy/) — mise à jour le 28 septembre 2026.',
          '[Conditions de licence de Cogitae](https://cogitae.ai/eula/) — octroi de licence, limites par Mac et droit applicable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis BoltAI](/fr/power-local-llm/boltai-review) — un client de chat Mac pour modèles cloud et locaux.',
          '[Avis Msty](/fr/power-local-llm/msty-review) — un client de bureau avec moteur de modèles local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Cogitaeレビュー：MLXローカルモデルはApple Silicon必須',
    seoTitle: 'Cogitaeレビュー：MLXローカルモデルはApple Silicon必須',
    intro: 'Cogitaeは、開発元BitArtsによれば、チャット、ローカルファイルの作業、スケジュール実行のエージェントをローカルモデルまたは自分のAPIキーで使えるMac向けネイティブアプリです。このレビューは2026年12月26日に確認した公式サイト、ドキュメント、変更履歴、プライバシーポリシー、ライセンス条件に基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'CogitaeはMac向けのローカルAIワークスペースで無料版あり。アプリ内のMLXモデルはApple Silicon専用で、Intel Macはllama.cppサーバーが必要です。価格とデータの扱いも解説。',
    twitterDescription: 'CogitaeはMac向けのローカルAIワークスペースで無料版あり。アプリ内のMLXモデルはApple Silicon専用で、Intel Macはllama.cppサーバーが必要です。価格とデータの扱いも解説。',
    audience: 'Cogitaeが手元のMacでローカルモデルを動かせるか、無料版と$25ライセンスの範囲、Macの外に出るデータ、情報源が未確認のままにしている点を知りたいMacユーザー。',
    readTime: '7分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cogitae レビュー',
    targetKeywords: [
      'cogitae レビュー',
      'cogitae mac',
      'cogitae ローカルAI ワークスペース',
      'cogitae.ai',
      'cogitae mlx ローカルモデル',
      'cogitae llama.cpp',
      'cogitae 価格 ライセンス',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae（バージョン1.1.24、2026年12月14日公開）は、無料版と$25の買い切りライセンスを持つMac向けワークスペースで、Apple SiliconではMLX、またはllama.cppサーバー経由でローカルモデルを動かせます。** ドキュメントによればMLXはApple Silicon専用で、アプリ自体はIntel Macにもインストールできます。ここに書く動作はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Cogitaeはどのmacでもローカルモデルを動かせますか？',
        answer: 'アプリ内蔵の方法ではできません。ドキュメントによれば、MLXモデルはアプリ内で動作しApple Siliconが必要です。ほかにllama.cppにも対応しますが、これは自分で起動するローカルサーバーとして動きます。Intel Macにもアプリは入りますが、文書化されている選択肢はクラウドのキーかllama.cppサーバーです。',
        bullets: [
          'MacアプリにはApple SiliconまたはIntelのmacOS 14.6以降が必要です。',
          'ドキュメントによれば、ローカルモデルはエージェントの料金上限では無料扱いで、クラウドは自分のAPIキーが必要です。',
          'プライバシーポリシーによれば、会話を含むアプリのデータの大半は端末内に保存され、プロンプトは設定したプロバイダーにのみ送られます。',
          '無料のiPhone・iPadアプリはMacのリモコンで、ドキュメントによればiOS端末ではAIは動きません。',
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
        label: 'Cogitaeを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Cogitaeとは？',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitaeは、チャット、ファイル作業、スケジュール実行のエージェントを備えたmacOSアプリで、ローカルモデル（MLX、llama.cpp）や自分のキーによるクラウドモデルを使えます。',
          },
          {
            type: 'plain-terms',
            text: '開発元によれば、Macアプリを1つインストールし、ローカルモデルを選ぶかAPIキーを追加して、チャットや会話の分岐、スケジュール実行のエージェントを使います。',
          },
        ],
        items: [
          '保守状況：変更履歴によればバージョン1.1.24は2026年12月14日に公開され、11月16日から12月14日までに6回のリリースがあります。放置プロジェクトの警告は該当しません。',
          'ローカルモデル：MLXはApple Silicon上でアプリ内で動作し、llama.cppにはローカルサーバーが必要です。Ollamaは導入文で例のサーバーとして挙げられ、LM Studioには触れられていません。',
          '価格：開発元のサイトによれば、無料版、14日間の試用、最大3台のMac向け$25の買い切りライセンスがあります。',
          '開発元：BitArts Ltd（米国カンザス州オーバーランドパーク）。プライバシーポリシーとライセンス条件に記載があります。',
          '根拠：2026年12月26日に確認したサイト、ドキュメント、変更履歴、プライバシーポリシー、ライセンス条件。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはCogitaeをインストール、実行、測定していません。以下の速度、品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cogitaeを入れる前に',
        content: '**Cogitaeのアプリ内ローカルモデルはApple Siliconが必須で、リサーチ系ツールには有料ライセンスか試用が必要です。購入前に両方を確認してください。**',
        items: [
          'トップページで強調されていない点：[ドキュメント](https://cogitae.ai/documentation/)はMLXにApple Siliconが必要としていますが、[サイト](https://cogitae.ai)はアプリがApple SiliconとIntel Macで動くと説明しています。',
          '既知の制限：ドキュメントはリサーチ系ツール、メモリー、6つの専用エージェントを有料機能に挙げており、[ライセンス条件](https://cogitae.ai/eula/)では無料版は1台、有料ライセンスは最大3台のMacです。',
          '注意：[プライバシーポリシー](https://cogitae.ai/privacy/)によれば、プロンプト、会話履歴、選んだファイルは設定したクラウドプロバイダーに送られ、アプリはライセンス確認、お知らせ、プラグイン更新のためライセンスキーとハードウェアIDを添えてBitArtsに接続します。',
          '代替：[BoltAI](/ja/power-local-llm/boltai-review)、[Msty](/ja/power-local-llm/msty-review)、[Osaurus](/ja/power-local-llm/osaurus-ai-review)。',
          'このページの付加価値：ローカルとクラウドの切り分け、価格とライセンスの制限を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはCogitaeをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'Cogitaeとは？',
        content: [
          '**Cogitaeは、公式サイトによれば、モデルとのチャット、ローカルファイルの作業、タスクの自動化を1つのワークスペースで行えるmacOSネイティブアプリです。** サイトでは、分岐できる会話、スケジュールやファイル変更で動くエージェント、第2のモデルが計画を点検するソクラテス式推論、ファイル・コード・Web・カレンダーやリマインダーなどMacアプリ向けのツールが紹介されています。',
          '開発元はBitArts Ltdで、[cogitae.ai](https://cogitae.ai)に変更履歴、ドキュメント、プライバシーポリシー、ライセンス条件がリンクされています。ソースコードのリポジトリはリンクされておらず、ライセンス条件もソースコードへの権利を与えないと定めているため、クローズドソースのソフトとして扱ってください。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Cogitaeは公式サイトからダウンロードし、iPhone・iPad用の補助アプリはApp Storeから入手します。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'Macアプリ',
            '入手方法': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            '入手先': '無料版',
            '入手方法': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            '入手先': '14日間の試用',
            '入手方法': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            '入手先': 'iPhone・iPad用補助アプリ',
            '入手方法': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            '入手先': '公式サイト',
            '入手方法': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            '入手先': '変更履歴',
            '入手方法': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: '確認したバージョンは1.1.24で、開発元の変更履歴によれば2026年12月14日に公開され、確認時点で最新の更新です。サイトによれば、有料ライセンスは現行メジャーバージョン・最大3台のMac向けに$25の買い切りで、リモートアクセスは試用期間中と購入後30日間は含まれ、その後は月$5または年$50です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをダウンロードも実行もしておらず、確認当日のダウンロードページには「Preparing」ボタンが表示されていました。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源はOSの最低バージョンを示していますが、RAM、ディスク、GPUの数値は示していません。必要な環境は主に動かすモデルで決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'macOS 14.6以降（Apple SiliconまたはIntel）',
          },
          {
            '項目': 'ローカルモデル（アプリ内）',
            '情報源の記載': 'MLX、Apple Silicon専用',
          },
          {
            '項目': 'ローカルモデル（サーバー）',
            '情報源の記載': 'llama.cppサーバー。Ollamaは例のサーバーとして記載',
          },
          {
            '項目': 'クラウドモデル',
            '情報源の記載': '自分のAPIキー：Anthropic、OpenAI、Google、xAI、DeepSeek、Mistral、OpenRouter、またはカスタムエンドポイント',
          },
          {
            '項目': '権限',
            '情報源の記載': 'アクセシビリティと画面収録（必要な機能のみ）',
          },
          {
            '項目': 'iPhone・iPadアプリ',
            '情報源の記載': '接続先のMacが必要で、iOS端末ではAIは動作しない',
          },
        ],
        note: 'ローカルモデル向けの最小ハードウェア要件は公開されていないため、お使いのMacでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて開発元のサイトまたはドキュメントに基づくもので、いずれも検証していません。**',
        ],
        items: [
          '**会話。** チャットを分岐して別のプロンプトを試し、会話マップで経路を行き来し、結果にブックマークを付けられます。',
          '**エージェント。** 定期的な作業を説明し、ツールとトークン予算を選んで、スケジュールまたはファイル変更時に実行します。ドキュメントによれば、ローカルモデルはエージェントの料金上限では無料扱いです。',
          '**モデル。** 自分のキーによるクラウドプロバイダー、Hugging Faceから取得してアプリ内で動かすMLXモデル（2026年3月28日のバージョン1.1.0以降）、llama.cppサーバー。',
          '**ツール。** ファイル、コード、Web、sshのツール、カレンダー、リマインダー、AppleScriptなどのMacツール、MCPサーバー。リサーチ系ツールとAppleScriptプラグインには有料ライセンスか試用が必要です。',
          '**ソクラテス式推論。** 第2のモデルが計画を点検して抜けを指摘します。',
          '**Macとスマートフォン。** 無料のiPhone・iPadアプリはどのライセンスでもローカルネットワーク経由で使え、外出先では有料のリレー経由になります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、会話、要約、設定を含むアプリのデータの大半は端末内に保存され、プロンプト、会話履歴、選んだファイルは設定したプロバイダーにのみ送られます。** ドキュメントによれば、APIキーはmacOSのキーチェーンに保存され、対応するプロバイダーにのみ送信されます。',
          '2026年9月28日更新のポリシーは、アプリに分析、クラッシュ報告、広告のコードは含まれないとしつつ、ライセンス確認、お知らせ、プラグイン更新のためライセンスキーとハードウェアIDを添えてBitArtsに接続するとしています。iPhoneからのリレー通信は端末側で暗号化され、BitArtsは復号できないと述べていますが、デモモードではBitArtsのサーバーがMacの役を担い、送った内容を読めます。サイトはCookieを使わないUmami解析を使い、決済はStripeが処理します。',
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
          '**Apple Siliconを搭載したMacの所有者**で、チャット、ファイル、スケジュール実行のエージェントを1つの場で使い、MLXモデルを動かしたい人。',
          '**自分のAPIキーを持ち込む人**で、Mac上で分岐できる会話とエージェントを使いたい人。',
          '**llama.cppサーバーを使っている人**で、その上にMacアプリを載せたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 開発元はベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**オフライン利用。** アプリが完全にオフラインで動くか、どの機能にクラウドプロバイダーが必要かはドキュメントに書かれていません。',
          '**プライバシーの記述。** 分析なしや暗号化の主張は、アプリやネットワーク通信で確認していません。',
          '**必要なハードウェア。** ローカルモデル向けのRAMやディスクの最小値は公開されていません。',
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
            'アプリ': '[BoltAI](/ja/power-local-llm/boltai-review)',
            '対応OS': 'Mac',
            '価格・ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': 'クラウドとローカルのモデルに対応するMac向けチャットクライアント',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': 'ローカルモデルの実行環境とクラウドを備えたデスクトップクライアント',
          },
          {
            'アプリ': '[Osaurus](/ja/power-local-llm/osaurus-ai-review)',
            '対応OS': 'Mac、Windows',
            '価格・ライセンス': '無料／MIT',
            '主な違い': 'モデルを端末上で動かすローカル優先のアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応OSは各アプリの公式ページで確認してください。Cogitaeとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'CogitaeはOllamaで使えますか？',
            a: 'ドキュメントはOllamaを導入文の例のローカルサーバーとして挙げるだけで、対応ローカルエンジンはMLXとllama.cppです。LM Studioには触れていません。PromptQuorumは検証していません。',
          },
          {
            q: 'Cogitaeはオフラインで動きますか？',
            a: '情報源には記載がありません。プライバシーポリシーによればローカルモデルならデータを自分のハードウェア内にとどめられますが、ライセンス確認や更新はBitArtsに接続します。PromptQuorumはネットワークを切った状態を試していません。',
          },
          {
            q: 'Cogitaeは無料ですか？',
            a: '無料版と14日間の試用があります。開発元によれば有料ライセンスは現行メジャーバージョン・最大3台のMac向けに$25の買い切りで、リサーチ系ツールとAppleScriptプラグインには有料ライセンスか試用が必要です。',
          },
          {
            q: 'iPhoneアプリはモデルを動かしますか？',
            a: 'いいえ。ドキュメントによれば、iOSの補助アプリは接続先のMacが必要で、iOS端末ではAIは動作しません。',
          },
          {
            q: 'Cogitaeの最新バージョンは？',
            a: '変更履歴には[1.1.24](https://cogitae.ai/changelog/)が2026年12月14日公開と記載されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Cogitaeは更新頻度の高いMac向けワークスペースで、開発元によれば、分岐するチャット、スケジュール実行のエージェント、Macツールを、MLXやllama.cppのローカルモデルと自分のAPIキーで使えます。一方で、アプリ内のローカルモデルはApple Silicon専用で、リサーチ系ツールは有料、ソースは非公開、オフライン利用は文書化されておらず、プライバシーや速度の主張も今回は検証していません。購入前に、無料版で小さなローカルモデルを試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Cogitae公式サイト](https://cogitae.ai) — 製品概要、対応環境、価格。2026年12月26日確認。',
          '[Cogitaeドキュメント](https://cogitae.ai/documentation/) — プロバイダー、ローカルモデル、無料と有料のツール。',
          '[Cogitae変更履歴](https://cogitae.ai/changelog/) — バージョン1.1.24とMLX・llama.cppの項目。',
          '[Cogitaeプライバシーポリシー](https://cogitae.ai/privacy/) — 2026年9月28日更新。',
          '[Cogitaeライセンス条件](https://cogitae.ai/eula/) — ライセンスの範囲、Mac台数の上限、準拠法。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[BoltAIレビュー](/ja/power-local-llm/boltai-review) — クラウドとローカルのモデルに対応するMac向けチャットクライアント。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルモデルの実行環境を備えたデスクトップクライアント。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Análise do Cogitae: modelos MLX exigem Apple Silicon',
    seoTitle: 'Análise do Cogitae: modelos MLX exigem Apple Silicon',
    intro: 'O Cogitae é um aplicativo nativo para Mac que, segundo a desenvolvedora BitArts, reúne chat, trabalho com arquivos locais e agentes agendados, com modelos locais ou suas próprias chaves de API. Esta análise reflete o site, a documentação, o registro de alterações, a política de privacidade e os termos de licença, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Cogitae é um espaço de IA local para Mac, com versão grátis. Modelos MLX exigem Apple Silicon; Macs Intel usam um servidor llama.cpp. Preço, privacidade.',
    twitterDescription: 'O Cogitae é um espaço de IA local para Mac, com versão grátis. Modelos MLX exigem Apple Silicon; Macs Intel usam um servidor llama.cpp. Preço, privacidade.',
    audience: 'Usuários de Mac que querem saber se o Cogitae roda modelos locais na sua máquina, o que a versão gratuita e a licença de US$ 25 cobrem, o que sai do Mac e o que as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Cogitae',
    targetKeywords: [
      'análise cogitae',
      'cogitae mac',
      'cogitae espaço de trabalho ia',
      'cogitae.ai',
      'cogitae mlx modelos locais',
      'cogitae llama.cpp',
      'cogitae preço licença',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Cogitae (versão 1.1.24, publicada em 14 de dezembro de 2026) é um espaço de trabalho de IA para Mac com versão gratuita e licença única de US$ 25, que pode rodar modelos locais via MLX no Apple Silicon ou por um servidor llama.cpp.** Segundo a documentação, o MLX exige Apple Silicon, embora o aplicativo também se instale em Macs Intel; todo o comportamento descrito aqui são declarações da desenvolvedora.',
    quickAnswerTop: {
      pt: {
        question: 'O Cogitae roda modelos locais em qualquer Mac?',
        answer: 'Não pelo caminho integrado ao aplicativo. Segundo a documentação, os modelos MLX rodam dentro do aplicativo e exigem Apple Silicon. Ela também cita o llama.cpp, que funciona como servidor local iniciado por você; Macs Intel podem instalar o aplicativo e, neles, chaves de nuvem ou um servidor llama.cpp são as alternativas documentadas.',
        bullets: [
          'O aplicativo para Mac exige macOS 14.6 ou posterior, em Apple Silicon ou Intel.',
          'Segundo a documentação, os modelos locais contam como gratuitos nos limites de preço dos agentes; provedores de nuvem exigem suas próprias chaves de API.',
          'Segundo a política de privacidade, a maior parte dos dados do aplicativo, incluindo as conversas, fica nos seus dispositivos e os pedidos vão só ao provedor configurado.',
          'O aplicativo gratuito para iPhone e iPad é um controle remoto do seu Mac; a documentação diz que nenhuma IA roda no dispositivo iOS.',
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
        label: 'Antes de instalar o Cogitae',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Cogitae?',
        anchor: 'what-is-cogitae',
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
            text: 'O Cogitae é um aplicativo de macOS para chat, trabalho com arquivos e agentes agendados que pode usar modelos locais (MLX, llama.cpp) ou de nuvem com suas chaves.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um aplicativo para Mac, escolhe um modelo local ou adiciona uma chave de API e conversa, ramifica conversas ou deixa agentes trabalharem em horários definidos, segundo a desenvolvedora.',
          },
        ],
        items: [
          'Manutenção: a versão 1.1.24 foi publicada em 14 de dezembro de 2026 conforme o registro de alterações, que lista seis versões entre 16 de novembro e 14 de dezembro; nenhum aviso de projeto abandonado se aplica.',
          'Modelos locais: o MLX roda no aplicativo em Apple Silicon; o llama.cpp precisa de um servidor local; o Ollama aparece como servidor de exemplo no texto de boas-vindas; o LM Studio não é mencionado.',
          'Preço: segundo o site da desenvolvedora, uma versão gratuita, um teste de 14 dias e uma licença única de US$ 25 para até três Macs.',
          'Desenvolvedora: BitArts Ltd, Overland Park, Kansas, EUA, citada na política de privacidade e nos termos de licença.',
          'Base: site, documentação, registro de alterações, política de privacidade e termos de licença, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Cogitae. As afirmações abaixo sobre velocidade, qualidade e privacidade são da desenvolvedora.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Cogitae',
        content: '**Os modelos locais integrados do Cogitae exigem Apple Silicon e suas ferramentas de pesquisa pedem licença ou teste; confira os dois pontos antes de comprar.**',
        items: [
          'O que a página inicial não destaca: a [documentação](https://cogitae.ai/documentation/) diz que o MLX exige Apple Silicon, enquanto o [site](https://cogitae.ai) informa que o aplicativo roda em Apple Silicon e em Macs Intel.',
          'Limite conhecido: a documentação lista as ferramentas de pesquisa, a memória e seis agentes especializados como funções pagas, e os [termos de licença](https://cogitae.ai/eula/) dão um Mac à versão gratuita e até três à licença paga.',
          'Cuidado: segundo a [política de privacidade](https://cogitae.ai/privacy/), pedidos, histórico e arquivos escolhidos vão ao provedor de nuvem configurado, e o aplicativo contata a BitArts para verificar a licença, receber novidades e atualizar plugins com uma chave de licença e um identificador de hardware.',
          'Alternativas: [BoltAI](/pt/power-local-llm/boltai-review), [Msty](/pt/power-local-llm/msty-review) ou [Osaurus](/pt/power-local-llm/osaurus-ai-review).',
          'O que esta página acrescenta: a divisão entre local e nuvem e os limites de preço e licença em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Cogitae.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'O que é o Cogitae?',
        content: [
          '**O Cogitae é um aplicativo nativo de macOS que, segundo o site, oferece um espaço de trabalho para conversar com modelos, trabalhar com arquivos locais e automatizar tarefas.** O site cita conversas ramificáveis, agentes que rodam por agenda ou quando um arquivo muda, uma revisão por um segundo modelo chamada raciocínio socrático e ferramentas para arquivos, código, web e aplicativos do Mac, como Calendário e Lembretes.',
          'Ele é feito pela BitArts Ltd e publicado em [cogitae.ai](https://cogitae.ai), que aponta para um registro de alterações, documentação, política de privacidade e termos de licença. Nenhum repositório de código-fonte é indicado e os termos de licença não dão direito ao código-fonte; trate-o como software de código fechado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Cogitae é baixado do próprio site, e o aplicativo complementar para iPhone e iPad vem da App Store.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'Aplicativo para Mac',
            'Onde obter': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            'Opção': 'Versão gratuita',
            'Onde obter': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            'Opção': 'Teste de 14 dias',
            'Onde obter': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            'Opção': 'Aplicativo complementar para iPhone e iPad',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            'Opção': 'Registro de alterações',
            'Onde obter': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'Versão analisada: 1.1.24, publicada em 14 de dezembro de 2026 conforme o registro de alterações da desenvolvedora, a atualização mais recente da origem no momento da checagem. Segundo o site, a licença paga custa US$ 25 uma única vez para a versão principal atual e até três Macs; o acesso remoto está incluído no teste e por 30 dias após a compra, depois custa US$ 5 por mês ou US$ 50 por ano. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não baixou nem executou o aplicativo; no dia da leitura a página de download mostrava um botão «Preparing».',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes publicam uma versão mínima do sistema, mas nenhum valor de RAM, disco ou GPU; o que você precisa depende sobretudo do modelo que rodar.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'macOS 14.6 ou posterior, em Apple Silicon ou Intel',
          },
          {
            Item: 'Modelos locais (no aplicativo)',
            'O que as fontes dizem': 'MLX, somente Apple Silicon',
          },
          {
            Item: 'Modelos locais (servidor)',
            'O que as fontes dizem': 'Servidor llama.cpp; Ollama citado como servidor de exemplo',
          },
          {
            Item: 'Modelos de nuvem',
            'O que as fontes dizem': 'Suas próprias chaves de API: Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter ou um endpoint personalizado',
          },
          {
            Item: 'Permissões',
            'O que as fontes dizem': 'Acessibilidade e gravação de tela, só para as funções que precisam delas',
          },
          {
            Item: 'Aplicativo para iPhone e iPad',
            'O que as fontes dizem': 'Precisa de um Mac para se conectar; nenhuma IA roda no dispositivo iOS',
          },
        ],
        note: 'Nenhum mínimo de hardware é publicado para modelos locais, então a velocidade no seu Mac é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da documentação da desenvolvedora; nenhum foi testado.**',
        ],
        items: [
          '**Conversas.** Ramificar um chat para tentar outro pedido, alternar entre caminhos em um mapa de conversas e marcar resultados.',
          '**Agentes.** Descrever uma tarefa recorrente, escolher suas ferramentas e o orçamento de tokens e executá-la por agenda ou quando um arquivo muda; segundo a documentação, os modelos locais contam como gratuitos nos limites de preço dos agentes.',
          '**Modelos.** Provedores de nuvem com suas chaves, modelos MLX baixados do Hugging Face e executados no aplicativo (desde a versão 1.1.0, de 28 de março de 2026) e servidores llama.cpp.',
          '**Ferramentas.** Ferramentas de arquivos, código, web e ssh, ferramentas do Mac como Calendário, Lembretes e AppleScript e servidores MCP; as ferramentas de pesquisa e o plugin de AppleScript exigem licença paga ou teste.',
          '**Raciocínio socrático.** Um segundo modelo revisa um plano e aponta lacunas.',
          '**Mac e celular.** Um aplicativo gratuito para iPhone e iPad funciona com qualquer licença na sua rede local, ou pelo relay pago fora de casa.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, a maior parte dos dados do aplicativo, incluindo conversas, resumos e configurações, fica nos seus dispositivos, e pedidos, histórico e arquivos escolhidos vão apenas ao provedor configurado.** Segundo a documentação, as chaves de API ficam no Chaveiro do macOS e são enviadas só ao seu provedor.',
          'A política, atualizada pela última vez em 28 de setembro de 2026, diz que o aplicativo não contém código de análise, relatórios de falhas ou publicidade, mas contata a BitArts para verificar a licença, receber novidades e atualizar plugins com uma chave de licença e um identificador de hardware. O tráfego retransmitido do iPhone é criptografado no seu dispositivo e a BitArts afirma não conseguir descriptografá-lo, exceto no modo de demonstração, em que um servidor da BitArts faz o papel do Mac e pode ler o que você envia. O site usa análise Umami sem cookies e a Stripe processa os pagamentos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da desenvolvedora, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o aplicativo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac com Apple Silicon** que querem um espaço de trabalho para chat, arquivos e agentes agendados e podem rodar modelos MLX.',
          '**Pessoas que trazem suas próprias chaves de API** e querem conversas ramificáveis e agentes no Mac.',
          '**Usuários de um servidor llama.cpp** que querem um aplicativo de Mac por cima.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** A desenvolvedora não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Uso offline.** A documentação não diz se o aplicativo funciona totalmente offline nem quais funções exigem um provedor de nuvem.',
          '**Declarações de privacidade.** As afirmações sobre ausência de análise e criptografia não foram checadas no aplicativo nem no tráfego de rede.',
          '**Necessidades de hardware.** Nenhum mínimo de RAM ou disco é publicado para modelos locais.',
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
            Aplicativo: '[BoltAI](/pt/power-local-llm/boltai-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Cliente de chat para Mac com modelos de nuvem e locais',
          },
          {
            Aplicativo: '[Msty](/pt/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Cliente de desktop com motor de modelos local e provedores de nuvem',
          },
          {
            Aplicativo: '[Osaurus](/pt/power-local-llm/osaurus-ai-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Aplicativo local primeiro que roda os modelos no seu dispositivo',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada aplicativo na própria página. Nenhum foi testado contra o Cogitae.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Cogitae funciona com o Ollama?',
            a: 'A documentação cita o Ollama apenas como servidor local de exemplo no texto de boas-vindas; os motores locais compatíveis são MLX e llama.cpp, e o LM Studio não é mencionado. A PromptQuorum não testou.',
          },
          {
            q: 'O Cogitae funciona offline?',
            a: 'As fontes não dizem. Segundo a política de privacidade, modelos locais podem manter seus dados no seu próprio hardware, mas verificações de licença e atualizações contatam a BitArts, e a PromptQuorum não testou o aplicativo sem rede.',
          },
          {
            q: 'O Cogitae é gratuito?',
            a: 'Há uma versão gratuita e um teste de 14 dias. Segundo a desenvolvedora, a licença paga custa US$ 25 uma única vez para a versão principal atual e até três Macs; as ferramentas de pesquisa e o plugin de AppleScript exigem a licença paga ou o teste.',
          },
          {
            q: 'O aplicativo de iPhone roda modelos?',
            a: 'Não. Segundo a documentação, o aplicativo complementar de iOS precisa de um Mac e nenhuma IA roda no dispositivo iOS.',
          },
          {
            q: 'Qual é a versão mais recente do Cogitae?',
            a: 'O registro de alterações lista a [1.1.24](https://cogitae.ai/changelog/), publicada em 14 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Cogitae é um espaço de trabalho para Mac atualizado com frequência que, segundo a desenvolvedora, combina chat ramificável, agentes agendados e ferramentas do Mac com modelos locais MLX ou llama.cpp e suas próprias chaves de API. Em contrapartida, os modelos locais integrados exigem Apple Silicon, as ferramentas de pesquisa são pagas, o código é fechado, o uso offline não está documentado e nenhuma de suas afirmações de privacidade ou velocidade foi testada aqui. Experimente a versão gratuita com um modelo local pequeno antes de comprar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Cogitae](https://cogitae.ai) — resumo do produto, plataformas e preços, conferidos em 26 de dezembro de 2026.',
          '[Documentação do Cogitae](https://cogitae.ai/documentation/) — provedores, modelos locais e ferramentas gratuitas versus pagas.',
          '[Registro de alterações do Cogitae](https://cogitae.ai/changelog/) — versão 1.1.24 e as entradas sobre MLX e llama.cpp.',
          '[Política de privacidade do Cogitae](https://cogitae.ai/privacy/) — atualizada em 28 de setembro de 2026.',
          '[Termos de licença do Cogitae](https://cogitae.ai/eula/) — concessão de licença, limites por Mac e lei aplicável.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do BoltAI](/pt/power-local-llm/boltai-review) — um cliente de chat para Mac com modelos de nuvem e locais.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um cliente de desktop com motor de modelos local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Cogitae: نماذج MLX المحلية تتطلب Apple Silicon',
    seoTitle: 'مراجعة Cogitae: نماذج MLX المحلية تتطلب Apple Silicon',
    intro: 'Cogitae تطبيق أصلي لنظام Mac يجمع، بحسب مطوّره BitArts، بين المحادثة والعمل على الملفات المحلية والوكلاء المجدولين، مع نماذج محلية أو مفاتيح API الخاصة بك. تعكس هذه المراجعة موقعه ووثائقه وسجل التغييرات وسياسة الخصوصية وشروط الترخيص كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'Cogitae مساحة عمل للذكاء المحلي على Mac بنسخة مجانية. نماذج MLX تتطلب Apple Silicon، وأجهزة Intel تحتاج خادم llama.cpp. السعر والخصوصية.',
    twitterDescription: 'Cogitae مساحة عمل للذكاء المحلي على Mac بنسخة مجانية. نماذج MLX تتطلب Apple Silicon، وأجهزة Intel تحتاج خادم llama.cpp. السعر والخصوصية.',
    audience: 'مستخدمو Mac الذين يريدون معرفة هل يستطيع Cogitae تشغيل نماذج محلية على أجهزتهم، وما الذي تغطيه النسخة المجانية ورخصة 25 دولارًا، وما الذي يغادر الجهاز، وما الذي تتركه المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Cogitae',
    targetKeywords: [
      'مراجعة cogitae',
      'cogitae mac',
      'cogitae مساحة عمل ذكاء اصطناعي محلي',
      'cogitae.ai',
      'cogitae mlx نماذج محلية',
      'cogitae llama.cpp',
      'cogitae السعر الترخيص',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae (الإصدار 1.1.24، نُشر في 14 ديسمبر 2026) مساحة عمل لنظام Mac بنسخة مجانية ورخصة لمرة واحدة بسعر 25 دولارًا، ويمكنها تشغيل نماذج محلية عبر MLX على Apple Silicon أو عبر خادم llama.cpp.** بحسب الوثائق يتطلب MLX معالج Apple Silicon رغم أن التطبيق يُثبَّت أيضًا على أجهزة Mac بمعالج Intel؛ وكل ما يُوصف هنا هو أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع Cogitae تشغيل نماذج محلية على أي جهاز Mac؟',
        answer: 'ليس بالطريقة المدمجة في التطبيق. بحسب وثائقه تعمل نماذج MLX داخل التطبيق وتتطلب Apple Silicon. كما يذكر llama.cpp الذي يعمل كخادم محلي تشغّله بنفسك؛ ويمكن تثبيت التطبيق على أجهزة Intel، والبديلان الموثّقان هناك هما مفاتيح السحابة أو خادم llama.cpp.',
        bullets: [
          'يتطلب تطبيق Mac نظام macOS 14.6 أو أحدث على Apple Silicon أو Intel.',
          'بحسب الوثائق تُحتسب النماذج المحلية مجانية ضمن حدود تسعير الوكلاء؛ ويحتاج مزوّدو السحابة إلى مفاتيح API الخاصة بك.',
          'بحسب سياسة الخصوصية تبقى معظم بيانات التطبيق، ومنها المحادثات، على أجهزتك ولا تُرسل الطلبات إلا إلى المزوّد الذي ضبطته.',
          'تطبيق iPhone وiPad المجاني بمثابة جهاز تحكم عن بعد بجهاز Mac؛ وتقول الوثائق إنه لا يعمل أي ذكاء اصطناعي على جهاز iOS.',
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
        label: 'قبل تثبيت Cogitae',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Cogitae؟',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae تطبيق macOS للمحادثة والعمل على الملفات والوكلاء المجدولين، ويمكنه استخدام نماذج محلية (MLX وllama.cpp) أو نماذج سحابية بمفاتيحك.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب المطوّر تثبّت تطبيق Mac واحدًا، وتختار نموذجًا محليًا أو تضيف مفتاح API، ثم تحادث وتفرّع المحادثات أو تترك الوكلاء يعملون وفق جدول.',
          },
        ],
        items: [
          'الصيانة: نُشر الإصدار 1.1.24 في 14 ديسمبر 2026 بحسب سجل التغييرات الذي يسرد ستة إصدارات بين 16 نوفمبر و14 ديسمبر؛ ولا ينطبق تحذير المشروع المهجور.',
          'النماذج المحلية: يعمل MLX داخل التطبيق على Apple Silicon؛ ويحتاج llama.cpp إلى خادم محلي؛ ويُذكر Ollama مثالًا لخادم في نص الترحيب؛ ولا يُذكر LM Studio.',
          'السعر: بحسب موقع المطوّر نسخة مجانية وتجربة 14 يومًا ورخصة لمرة واحدة بسعر 25 دولارًا لما يصل إلى ثلاثة أجهزة Mac.',
          'المطوّر: شركة BitArts Ltd في أوفرلاند بارك بولاية كانساس في الولايات المتحدة، المذكورة في سياسة الخصوصية وشروط الترخيص.',
          'الأساس: الموقع والوثائق وسجل التغييرات وسياسة الخصوصية وشروط الترخيص كما قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Cogitae ولم تشغّله ولم تقِس أداءه. الأقوال أدناه عن السرعة والجودة والخصوصية هي أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Cogitae',
        content: '**نماذج Cogitae المحلية داخل التطبيق تتطلب Apple Silicon، وأدوات البحث فيه تتطلب ترخيصًا مدفوعًا أو تجربة، فتحقق من الأمرين قبل الشراء.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تقول [الوثائق](https://cogitae.ai/documentation/) إن MLX يتطلب Apple Silicon، بينما يذكر [الموقع](https://cogitae.ai) أن التطبيق يعمل على Apple Silicon وعلى أجهزة Intel.',
          'قيد معروف: تدرج الوثائق أدوات البحث والذاكرة وستة وكلاء متخصصين ضمن الميزات المدفوعة، وتمنح [شروط الترخيص](https://cogitae.ai/eula/) النسخة المجانية جهاز Mac واحدًا والرخصة المدفوعة حتى ثلاثة.',
          'تنبيه: بحسب [سياسة الخصوصية](https://cogitae.ai/privacy/) تُرسل الطلبات وسجل المحادثة والملفات المختارة إلى مزوّد السحابة الذي ضبطته، ويتصل التطبيق بـ BitArts للتحقق من الترخيص والأخبار وتحديثات الإضافات مع مفتاح ترخيص ومعرّف عتاد.',
          'البدائل: [BoltAI](/ar/power-local-llm/boltai-review) أو [Msty](/ar/power-local-llm/msty-review) أو [Osaurus](/ar/power-local-llm/osaurus-ai-review).',
          'ما تضيفه هذه الصفحة: التفريق بين المحلي والسحابي وقيود السعر والترخيص في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Cogitae ولم تختبره.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'ما هو Cogitae؟',
        content: [
          '**Cogitae تطبيق أصلي لنظام macOS يوفر، بحسب موقعه، مساحة عمل واحدة للمحادثة مع النماذج والعمل على الملفات المحلية وأتمتة المهام.** يذكر الموقع محادثات قابلة للتفرّع، ووكلاء يعملون وفق جدول أو عند تغيّر ملف، ومراجعة من نموذج ثانٍ تسمى الاستدلال السقراطي، وأدوات للملفات والشيفرة والويب وتطبيقات Mac مثل التقويم والتذكيرات.',
          'يطوّره BitArts Ltd وينشر على [cogitae.ai](https://cogitae.ai) الذي يربط بسجل تغييرات ووثائق وسياسة خصوصية وشروط ترخيص. لا يوجد مستودع شيفرة مصدرية مرتبط، وتنص شروط الترخيص على أنها لا تمنح أي حق في الشيفرة المصدرية؛ لذا تعامل معه كبرنامج مغلق المصدر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Cogitae من موقعه الخاص، ويأتي تطبيق iPhone وiPad المرافق من App Store.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'تطبيق Mac',
            'كيف تحصل عليه': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            'الخيار': 'النسخة المجانية',
            'كيف تحصل عليه': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            'الخيار': 'تجربة 14 يومًا',
            'كيف تحصل عليه': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            'الخيار': 'تطبيق iPhone وiPad المرافق',
            'كيف تحصل عليه': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            'الخيار': 'سجل التغييرات',
            'كيف تحصل عليه': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: 'الإصدار المراجَع: 1.1.24، نُشر في 14 ديسمبر 2026 بحسب سجل تغييرات المطوّر، وهو أحدث تحديث من المصدر وقت التحقق. بحسب الموقع تكلّف الرخصة المدفوعة 25 دولارًا لمرة واحدة للإصدار الرئيسي الحالي ولما يصل إلى ثلاثة أجهزة Mac؛ والوصول عن بُعد مشمول أثناء التجربة و30 يومًا بعد الشراء، ثم 5 دولارات شهريًا أو 50 دولارًا سنويًا. الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية بحسب السوق. لم تنزّل PromptQuorum التطبيق ولم تشغّله؛ وفي يوم القراءة عرضت صفحة التنزيل زر «Preparing».',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تنشر المصادر حدًا أدنى لنظام التشغيل لكنها لا تنشر أرقامًا للذاكرة أو القرص أو وحدة الرسوميات؛ وما تحتاجه يعتمد أساسًا على النموذج الذي تشغّله.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS 14.6 أو أحدث، على Apple Silicon أو Intel',
          },
          {
            'البند': 'النماذج المحلية (داخل التطبيق)',
            'ما تقوله المصادر': 'MLX، على Apple Silicon فقط',
          },
          {
            'البند': 'النماذج المحلية (خادم)',
            'ما تقوله المصادر': 'خادم llama.cpp؛ ويُذكر Ollama مثالًا لخادم',
          },
          {
            'البند': 'النماذج السحابية',
            'ما تقوله المصادر': 'مفاتيح API الخاصة بك: Anthropic وOpenAI وGoogle وxAI وDeepSeek وMistral وOpenRouter أو نقطة وصول مخصصة',
          },
          {
            'البند': 'الأذونات',
            'ما تقوله المصادر': 'إمكانية الوصول وتسجيل الشاشة، للميزات التي تحتاجها فقط',
          },
          {
            'البند': 'تطبيق iPhone وiPad',
            'ما تقوله المصادر': 'يحتاج إلى جهاز Mac للاتصال؛ ولا يعمل ذكاء اصطناعي على جهاز iOS',
          },
        ],
        note: 'لا يُنشر حد أدنى للعتاد للنماذج المحلية، لذا فالسرعة على جهاز Mac الخاص بك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر أو وثائقه؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**المحادثات.** تفريع محادثة لتجربة طلب آخر، والتنقل بين المسارات على خريطة المحادثات، ووضع إشارات مرجعية على النتائج.',
          '**الوكلاء.** صف مهمة متكررة، واختر أدواتها وميزانية الرموز، وشغّلها وفق جدول أو عند تغيّر ملف؛ وبحسب الوثائق تُحتسب النماذج المحلية مجانية ضمن حدود تسعير الوكلاء.',
          '**النماذج.** مزوّدو سحابة بمفاتيحك، ونماذج MLX تُنزَّل من Hugging Face وتعمل داخل التطبيق (منذ الإصدار 1.1.0 في 28 مارس 2026)، وخوادم llama.cpp.',
          '**الأدوات.** أدوات الملفات والشيفرة والويب وssh، وأدوات Mac مثل التقويم والتذكيرات وAppleScript، وخوادم MCP؛ وتتطلب أدوات البحث وإضافة AppleScript ترخيصًا مدفوعًا أو تجربة.',
          '**الاستدلال السقراطي.** نموذج ثانٍ يراجع خطة ويشير إلى الثغرات.',
          '**Mac والهاتف.** يعمل تطبيق iPhone وiPad المجاني مع أي ترخيص عبر شبكتك المحلية، أو عبر المرحّل المدفوع خارج المنزل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية تُخزَّن معظم بيانات التطبيق، ومنها المحادثات والملخصات والإعدادات، على أجهزتك، ولا تُرسل الطلبات وسجل المحادثة والملفات المختارة إلا إلى المزوّد الذي ضبطته.** وبحسب الوثائق تُحفظ مفاتيح API في سلسلة مفاتيح macOS وتُرسل إلى مزوّدها فقط.',
          'تقول السياسة، المحدّثة آخر مرة في 28 سبتمبر 2026، إن التطبيق لا يحتوي على شيفرة تحليلات أو تقارير أعطال أو إعلانات، لكنه يتصل بـ BitArts للتحقق من الترخيص والأخبار وتحديثات الإضافات مع مفتاح ترخيص ومعرّف عتاد. وتُشفَّر بيانات المرحّل القادمة من iPhone على جهازك وتقول BitArts إنها لا تستطيع فك تشفيرها، باستثناء وضع العرض التجريبي حيث يقوم خادم لدى BitArts مقام جهاز Mac ويمكنه قراءة ما ترسله. ويستخدم الموقع تحليلات Umami دون ملفات تعريف ارتباط، وتتولى Stripe معالجة المدفوعات.',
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
          '**مالكو أجهزة Mac بمعالج Apple Silicon** الذين يريدون مساحة عمل واحدة للمحادثة والملفات والوكلاء المجدولين ويمكنهم تشغيل نماذج MLX.',
          '**من يستخدمون مفاتيح API الخاصة بهم** ويريدون محادثات قابلة للتفرّع ووكلاء على Mac.',
          '**مستخدمو خادم llama.cpp** الذين يريدون تطبيق Mac فوقه.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المطوّر أي اختبار أداء، ولم تنفّذ PromptQuorum أي مهام.',
          '**الاستخدام دون اتصال.** لا تقول الوثائق هل يعمل التطبيق دون اتصال كليًا ولا أي الميزات تحتاج إلى مزوّد سحابة.',
          '**أقوال الخصوصية.** لم يُتحقق من أقوال غياب التحليلات والتشفير على التطبيق أو حركة الشبكة.',
          '**احتياجات العتاد.** لا يُنشر حد أدنى للذاكرة أو القرص للنماذج المحلية.',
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
            'التطبيق': '[BoltAI](/ar/power-local-llm/boltai-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفارق الأهم': 'عميل محادثة لنظام Mac للنماذج السحابية والمحلية',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفارق الأهم': 'عميل سطح مكتب مع بيئة تشغيل نماذج محلية ومزوّدي سحابة',
          },
          {
            'التطبيق': '[Osaurus](/ar/power-local-llm/osaurus-ai-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفارق الأهم': 'تطبيق محلي أولًا يشغّل النماذج على جهازك',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Cogitae.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Cogitae مع Ollama؟',
            a: 'تذكر الوثائق Ollama مثالًا لخادم محلي في نص الترحيب فقط؛ والمحركات المحلية المدعومة هي MLX وllama.cpp، ولا يُذكر LM Studio. لم تختبره PromptQuorum.',
          },
          {
            q: 'هل يعمل Cogitae دون اتصال بالإنترنت؟',
            a: 'لا تقول المصادر ذلك. بحسب سياسة الخصوصية قد تُبقي النماذج المحلية بياناتك على عتادك، لكن التحقق من الترخيص والتحديثات يتصلان بـ BitArts، ولم تختبر PromptQuorum التطبيق دون شبكة.',
          },
          {
            q: 'هل Cogitae مجاني؟',
            a: 'توجد نسخة مجانية وتجربة 14 يومًا. بحسب المطوّر تكلّف الرخصة المدفوعة 25 دولارًا لمرة واحدة للإصدار الرئيسي الحالي ولما يصل إلى ثلاثة أجهزة Mac؛ وتتطلب أدوات البحث وإضافة AppleScript الرخصة المدفوعة أو التجربة.',
          },
          {
            q: 'هل يشغّل تطبيق iPhone نماذج؟',
            a: 'لا. بحسب الوثائق يحتاج تطبيق iOS المرافق إلى جهاز Mac ولا يعمل أي ذكاء اصطناعي على جهاز iOS.',
          },
          {
            q: 'ما أحدث إصدار من Cogitae؟',
            a: 'يسرد سجل التغييرات [1.1.24](https://cogitae.ai/changelog/)، نُشر في 14 ديسمبر 2026. تم التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Cogitae مساحة عمل لنظام Mac تُحدَّث كثيرًا، وبحسب مطوّرها تجمع بين محادثة قابلة للتفرّع ووكلاء مجدولين وأدوات Mac ونماذج محلية عبر MLX أو llama.cpp ومفاتيح API الخاصة بك. في المقابل تتطلب النماذج المحلية داخل التطبيق Apple Silicon، وأدوات البحث مدفوعة، والشيفرة مغلقة، والاستخدام دون اتصال غير موثّق، ولم تُختبر هنا أقواله عن الخصوصية أو السرعة. جرّب النسخة المجانية مع نموذج محلي صغير قبل الشراء.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Cogitae](https://cogitae.ai) — ملخص المنتج والمنصات والأسعار، تم التحقق في 26 ديسمبر 2026.',
          '[وثائق Cogitae](https://cogitae.ai/documentation/) — المزوّدون والنماذج المحلية والأدوات المجانية مقابل المدفوعة.',
          '[سجل تغييرات Cogitae](https://cogitae.ai/changelog/) — الإصدار 1.1.24 والمدخلات الخاصة بـ MLX وllama.cpp.',
          '[سياسة خصوصية Cogitae](https://cogitae.ai/privacy/) — محدّثة في 28 سبتمبر 2026.',
          '[شروط ترخيص Cogitae](https://cogitae.ai/eula/) — نطاق الترخيص وحدود أجهزة Mac والقانون الواجب التطبيق.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — عميل محادثة لنظام Mac للنماذج السحابية والمحلية.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل سطح مكتب مع بيئة تشغيل نماذج محلية.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Cogitae 评测：MLX 本地模型需要 Apple 芯片',
    seoTitle: 'Cogitae 评测：MLX 本地模型需要 Apple 芯片',
    intro: 'Cogitae 是一款 Mac 原生应用，据开发方 BitArts 介绍，它把聊天、本地文件处理和定时代理结合在一起，可使用本地模型或你自己的 API 密钥。本评测基于 2026 年 12 月 26 日读取的官网、文档、更新日志、隐私政策和许可条款；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Cogitae 是带免费版的 Mac 本地 AI 工作区。应用内的 MLX 本地模型需要 Apple 芯片，Intel Mac 需另配 llama.cpp 服务器。含价格、隐私与限制。',
    twitterDescription: 'Cogitae 是带免费版的 Mac 本地 AI 工作区。应用内的 MLX 本地模型需要 Apple 芯片，Intel Mac 需另配 llama.cpp 服务器。含价格、隐私与限制。',
    audience: '想了解 Cogitae 能否在自己的 Mac 上运行本地模型、免费版与 25 美元许可各包含什么、哪些数据会离开 Mac，以及哪些说法来源尚未证实的 Mac 用户。',
    readTime: '7 分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cogitae 评测',
    targetKeywords: [
      'cogitae 评测',
      'cogitae mac',
      'cogitae 本地 ai 工作区',
      'cogitae.ai',
      'cogitae mlx 本地模型',
      'cogitae llama.cpp',
      'cogitae 价格 许可',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae（版本 1.1.24，2026 年 12 月 14 日发布）是一款带免费版和 25 美元一次性许可的 Mac 工作区，可在 Apple 芯片上通过 MLX，或通过 llama.cpp 服务器运行本地模型。** 据其文档，MLX 需要 Apple 芯片，尽管应用本身也能安装在 Intel Mac 上；这里描述的所有行为都是开发方自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Cogitae 能在任何 Mac 上运行本地模型吗？',
        answer: '应用内置的方式不行。据其文档，MLX 模型在应用内运行，需要 Apple 芯片。它还支持 llama.cpp，这是需要你自己启动的本地服务器；Intel Mac 可以安装该应用，那里有文档记载的替代方案是云端密钥或 llama.cpp 服务器。',
        bullets: [
          'Mac 应用需要 macOS 14.6 或更高版本，支持 Apple 芯片和 Intel。',
          '据文档，本地模型在代理的计费上限内按免费计算；云端提供商需要你自己的 API 密钥。',
          '据隐私政策，包括对话在内的大部分应用数据保存在你的设备上，提示词只发送给你配置的提供商。',
          '免费的 iPhone 和 iPad 应用是 Mac 的遥控器；文档称 iOS 设备上不运行 AI。',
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
        label: '安装 Cogitae 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Cogitae 是什么？',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae 是一款用于聊天、文件处理和定时代理的 macOS 应用，可使用本地模型（MLX、llama.cpp）或配上你自己密钥的云端模型。',
          },
          {
            type: 'plain-terms',
            text: '据开发方介绍，你安装一个 Mac 应用，选择本地模型或添加 API 密钥，然后聊天、分支对话，或让代理按计划工作。',
          },
        ],
        items: [
          '维护情况：据更新日志，版本 1.1.24 于 2026 年 12 月 14 日发布，11 月 16 日至 12 月 14 日间共列出六个版本；不适用停止维护警告。',
          '本地模型：MLX 在 Apple 芯片上于应用内运行；llama.cpp 需要本地服务器；引导文字以 Ollama 作为示例服务器；未提及 LM Studio。',
          '价格：据开发方官网，有免费版、14 天试用，以及最多三台 Mac 的 25 美元一次性许可。',
          '开发方：BitArts Ltd，美国堪萨斯州奥弗兰帕克，见隐私政策和许可条款。',
          '依据：2026 年 12 月 26 日读取的官网、文档、更新日志、隐私政策和许可条款，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Cogitae。以下关于速度、质量和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Cogitae 之前',
        content: '**Cogitae 的应用内本地模型需要 Apple 芯片，其研究类工具需要付费许可或试用，购买前请先核对这两点。**',
        items: [
          '首页没有突出的一点：[文档](https://cogitae.ai/documentation/)称 MLX 需要 Apple 芯片，而[官网](https://cogitae.ai)称应用可在 Apple 芯片和 Intel Mac 上运行。',
          '已知限制：文档把研究类工具、记忆功能和六个专用代理列为付费功能，[许可条款](https://cogitae.ai/eula/)规定免费版限一台 Mac，付费许可最多三台。',
          '注意：据[隐私政策](https://cogitae.ai/privacy/)，提示词、聊天记录和你选择的文件会发送给你配置的云端提供商；应用还会为许可检查、消息和插件更新联系 BitArts，并附带许可密钥和硬件标识。',
          '替代方案：[BoltAI](/zh/power-local-llm/boltai-review)、[Msty](/zh/power-local-llm/msty-review) 或 [Osaurus](/zh/power-local-llm/osaurus-ai-review)。',
          '本页的补充：把本地与云端的区分、价格和许可限制集中在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Cogitae。',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'Cogitae 是什么？',
        content: [
          '**据其官网，Cogitae 是一款 macOS 原生应用，在同一个工作区里提供与模型聊天、处理本地文件和自动化任务的功能。** 官网列出可分支的对话、按计划或在文件变化时运行的代理、由第二个模型审查计划的苏格拉底式推理，以及面向文件、代码、网页和日历、提醒事项等 Mac 应用的工具。',
          '它由 BitArts Ltd 开发，发布于 [cogitae.ai](https://cogitae.ai)，网站链接了更新日志、文档、隐私政策和许可条款。网站没有链接源代码仓库，许可条款也明确不授予源代码权利，因此请把它视为闭源软件。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Cogitae 从自家官网下载，iPhone 和 iPad 的配套应用来自 App Store。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac 应用',
            '获取方式': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            '选项': '免费版',
            '获取方式': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            '选项': '14 天试用',
            '获取方式': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            '选项': 'iPhone 和 iPad 配套应用',
            '获取方式': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            '选项': '官网',
            '获取方式': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            '选项': '更新日志',
            '获取方式': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: '评测版本：1.1.24，据开发方更新日志于 2026 年 12 月 14 日发布，是检查时的最新上游更新。据官网，付费许可为当前大版本、最多三台 Mac 一次性 $25；远程访问在试用期和购买后 30 天内包含，之后每月 $5 或每年 $50。价格为美元，所在地区的价格可能不同。PromptQuorum 没有下载或运行该应用；读取当天下载页显示的是“Preparing”按钮。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源给出了操作系统最低版本，但没有给出内存、磁盘或显卡数据；你需要什么主要取决于运行的模型。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'macOS 14.6 或更高，Apple 芯片或 Intel',
          },
          {
            '项目': '本地模型（应用内）',
            '来源所述': 'MLX，仅限 Apple 芯片',
          },
          {
            '项目': '本地模型（服务器）',
            '来源所述': 'llama.cpp 服务器；Ollama 作为示例服务器提及',
          },
          {
            '项目': '云端模型',
            '来源所述': '你自己的 API 密钥：Anthropic、OpenAI、Google、xAI、DeepSeek、Mistral、OpenRouter 或自定义端点',
          },
          {
            '项目': '权限',
            '来源所述': '辅助功能和屏幕录制，仅在对应功能需要时',
          },
          {
            '项目': 'iPhone 和 iPad 应用',
            '来源所述': '需要一台 Mac 来连接；iOS 设备上不运行 AI',
          },
        ],
        note: '本地模型没有公布最低硬件要求，因此在你的 Mac 上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发方的官网或文档，均未经测试。**',
        ],
        items: [
          '**对话。** 可把聊天分支出去尝试另一种提示词，在对话地图上切换路径，并为结果加书签。',
          '**代理。** 描述一项周期性任务，选择工具和令牌预算，按计划或在文件变化时运行；据文档，本地模型在代理的计费上限内按免费计算。',
          '**模型。** 配上你自己密钥的云端提供商、从 Hugging Face 下载并在应用内运行的 MLX 模型（自 2026 年 3 月 28 日的 1.1.0 版起），以及 llama.cpp 服务器。',
          '**工具。** 文件、代码、网页和 ssh 工具，日历、提醒事项和 AppleScript 等 Mac 工具，以及 MCP 服务器；研究类工具和 AppleScript 插件需要付费许可或试用。',
          '**苏格拉底式推理。** 由第二个模型审查计划并指出缺口。',
          '**Mac 与手机。** 免费的 iPhone 和 iPad 应用在任何许可下都可通过本地网络使用，在外则通过付费中继。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，应用的大部分数据，包括对话、摘要和设置，都存放在你的设备上，提示词、聊天记录和你选择的文件只发送给你配置的提供商。** 据文档，API 密钥保存在 macOS 钥匙串中，只发送给对应的提供商。',
          '该政策最后更新于 2026 年 9 月 28 日，称应用不含分析、崩溃报告或广告代码，但会为许可检查、消息和插件更新联系 BitArts，并附带许可密钥和硬件标识。来自 iPhone 的中继流量在你的设备上加密，BitArts 称自己无法解密，演示模式除外：在该模式下由 BitArts 的服务器充当 Mac，可以读取你发送的内容。网站使用不设 Cookie 的 Umami 统计，付款由 Stripe 处理。',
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
          '**使用 Apple 芯片 Mac 的用户**，想要一个集聊天、文件和定时代理于一体的工作区，并愿意运行 MLX 模型。',
          '**自带 API 密钥的人**，想在 Mac 上使用可分支的对话和代理。',
          '**已在运行 llama.cpp 服务器的用户**，想在其上加一个 Mac 应用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 开发方没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**离线使用。** 文档没有说明应用能否完全离线工作，也没有说明哪些功能需要云端提供商。',
          '**隐私说法。** 无分析和加密的说法没有通过应用或网络流量核实。',
          '**硬件需求。** 本地模型没有公布最低内存或磁盘要求。',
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
            '应用': '[BoltAI](/zh/power-local-llm/boltai-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '支持云端和本地模型的 Mac 聊天客户端',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '带本地模型运行环境和云端提供商的桌面客户端',
          },
          {
            '应用': '[Osaurus](/zh/power-local-llm/osaurus-ai-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '在你的设备上运行模型的本地优先应用',
          },
        ],
        note: '竞品信息变化很快；请在各应用自己的页面确认当前价格、许可和平台。均未与 Cogitae 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Cogitae 能配合 Ollama 使用吗？',
            a: '文档只在引导文字里把 Ollama 作为示例本地服务器；支持的本地引擎是 MLX 和 llama.cpp，未提及 LM Studio。PromptQuorum 没有测试过。',
          },
          {
            q: 'Cogitae 能离线使用吗？',
            a: '来源没有说明。据隐私政策，本地模型可以把数据留在你自己的硬件上，但许可检查和更新会联系 BitArts，PromptQuorum 也没有在断网状态下测试过该应用。',
          },
          {
            q: 'Cogitae 免费吗？',
            a: '有免费版和 14 天试用。据开发方，付费许可为当前大版本、最多三台 Mac 一次性 $25；研究类工具和 AppleScript 插件需要付费许可或试用。',
          },
          {
            q: 'iPhone 应用会运行模型吗？',
            a: '不会。据文档，iOS 配套应用需要一台 Mac，iOS 设备上不运行 AI。',
          },
          {
            q: 'Cogitae 的最新版本是什么？',
            a: '更新日志列出 [1.1.24](https://cogitae.ai/changelog/)，发布于 2026 年 12 月 14 日。核对于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Cogitae 是一款更新频繁的 Mac 工作区，据开发方介绍，它把可分支的聊天、定时代理和 Mac 工具，与 MLX 或 llama.cpp 本地模型及你自己的 API 密钥结合在一起。不过，应用内本地模型需要 Apple 芯片，研究类工具收费，源码闭源，离线使用没有文档说明，其隐私和速度的说法也未在此测试。购买前，请先用免费版配一个小型本地模型试一试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Cogitae 官网](https://cogitae.ai) — 产品概述、平台和价格，核对于 2026 年 12 月 26 日。',
          '[Cogitae 文档](https://cogitae.ai/documentation/) — 提供商、本地模型以及免费与付费工具。',
          '[Cogitae 更新日志](https://cogitae.ai/changelog/) — 版本 1.1.24 以及 MLX 和 llama.cpp 相关条目。',
          '[Cogitae 隐私政策](https://cogitae.ai/privacy/) — 最后更新于 2026 年 9 月 28 日。',
          '[Cogitae 许可条款](https://cogitae.ai/eula/) — 许可范围、Mac 数量限制和适用法律。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[BoltAI 评测](/zh/power-local-llm/boltai-review) — 支持云端和本地模型的 Mac 聊天客户端。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 带本地模型运行环境的桌面客户端。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Cogitae 리뷰: MLX 로컬 모델은 Apple 실리콘 필수',
    seoTitle: 'Cogitae 리뷰: MLX 로컬 모델은 Apple 실리콘 필수',
    intro: 'Cogitae는 개발사 BitArts에 따르면 채팅, 로컬 파일 작업, 예약 실행 에이전트를 로컬 모델이나 직접 입력한 API 키로 쓰게 해 주는 Mac용 네이티브 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 문서, 변경 내역, 개인정보 처리방침, 라이선스 약관을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Cogitae는 무료 버전이 있는 Mac용 로컬 AI 워크스페이스입니다. 앱 내 MLX 로컬 모델은 Apple 실리콘 전용이며 Intel Mac은 llama.cpp 서버가 필요합니다.',
    twitterDescription: 'Cogitae는 무료 버전이 있는 Mac용 로컬 AI 워크스페이스입니다. 앱 내 MLX 로컬 모델은 Apple 실리콘 전용이며 Intel Mac은 llama.cpp 서버가 필요합니다.',
    audience: 'Cogitae가 내 Mac에서 로컬 모델을 실행할 수 있는지, 무료 버전과 $25 라이선스가 무엇을 포함하는지, 무엇이 Mac 밖으로 나가는지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 Mac 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Cogitae 리뷰',
    targetKeywords: [
      'cogitae 리뷰',
      'cogitae mac',
      'cogitae 로컬 ai 워크스페이스',
      'cogitae.ai',
      'cogitae mlx 로컬 모델',
      'cogitae llama.cpp',
      'cogitae 가격 라이선스',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cogitae(버전 1.1.24, 2026년 12월 14일 공개)는 무료 버전과 $25 일회성 라이선스를 갖춘 Mac용 워크스페이스로, Apple 실리콘에서는 MLX로, 그 밖에는 llama.cpp 서버로 로컬 모델을 실행할 수 있습니다.** 문서에 따르면 MLX는 Apple 실리콘이 필요하지만 앱 자체는 Intel Mac에도 설치됩니다. 여기에 적은 동작은 모두 개발사 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Cogitae는 어떤 Mac에서든 로컬 모델을 실행할 수 있나요?',
        answer: '앱에 내장된 방식으로는 그렇지 않습니다. 문서에 따르면 MLX 모델은 앱 안에서 실행되며 Apple 실리콘이 필요합니다. llama.cpp도 지원하지만 직접 띄우는 로컬 서버로 동작하며, Intel Mac에도 앱은 설치할 수 있으나 문서에 나온 대안은 클라우드 키나 llama.cpp 서버입니다.',
        bullets: [
          'Mac 앱은 Apple 실리콘 또는 Intel의 macOS 14.6 이상이 필요합니다.',
          '문서에 따르면 로컬 모델은 에이전트 요금 한도에서 무료로 계산되며, 클라우드 제공업체는 직접 입력한 API 키가 필요합니다.',
          '개인정보 처리방침에 따르면 대화를 포함한 앱 데이터 대부분은 기기에 저장되고 프롬프트는 설정한 제공업체로만 전송됩니다.',
          '무료 iPhone·iPad 앱은 Mac의 원격 제어용이며, 문서에 따르면 iOS 기기에서는 AI가 실행되지 않습니다.',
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
        label: 'Cogitae를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Cogitae란 무엇인가요?',
        anchor: 'what-is-cogitae',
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
            text: 'Cogitae는 채팅, 파일 작업, 예약 에이전트를 위한 macOS 앱으로, 로컬 모델(MLX, llama.cpp)이나 직접 입력한 키의 클라우드 모델을 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '개발사에 따르면 Mac 앱 하나를 설치하고 로컬 모델을 고르거나 API 키를 추가한 뒤, 채팅하고 대화를 분기하거나 에이전트를 일정에 따라 실행합니다.',
          },
        ],
        items: [
          '유지 관리: 변경 내역에 따르면 버전 1.1.24는 2026년 12월 14일에 공개되었고, 11월 16일부터 12월 14일까지 여섯 차례 릴리스가 나열되어 있어 방치된 프로젝트 경고는 해당되지 않습니다.',
          '로컬 모델: MLX는 Apple 실리콘의 앱 안에서 실행되고, llama.cpp는 로컬 서버가 필요하며, Ollama는 안내 문구에서 예시 서버로 언급되고 LM Studio는 언급되지 않습니다.',
          '가격: 개발사 사이트에 따르면 무료 버전, 14일 체험, 최대 Mac 3대용 $25 일회성 라이선스가 있습니다.',
          '개발사: BitArts Ltd(미국 캔자스주 오버랜드파크), 개인정보 처리방침과 라이선스 약관에 명시되어 있습니다.',
          '근거: 2026년 12월 26일에 확인한 사이트, 문서, 변경 내역, 개인정보 처리방침, 라이선스 약관이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Cogitae를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cogitae를 설치하기 전에',
        content: '**Cogitae의 앱 내 로컬 모델은 Apple 실리콘이 필수이고 리서치 도구는 유료 라이선스나 체험이 필요하므로, 구매 전에 두 가지를 확인하십시오.**',
        items: [
          '홈페이지가 앞세우지 않는 점: [문서](https://cogitae.ai/documentation/)는 MLX에 Apple 실리콘이 필요하다고 밝히지만, [사이트](https://cogitae.ai)는 앱이 Apple 실리콘과 Intel Mac에서 실행된다고 안내합니다.',
          '알려진 한계: 문서는 리서치 도구, 메모리, 전문 에이전트 6종을 유료 기능으로 분류하며, [라이선스 약관](https://cogitae.ai/eula/)상 무료 버전은 Mac 1대, 유료 라이선스는 최대 3대입니다.',
          '주의: [개인정보 처리방침](https://cogitae.ai/privacy/)에 따르면 프롬프트, 대화 기록, 선택한 파일은 설정한 클라우드 제공업체로 전송되며, 앱은 라이선스 확인, 소식, 플러그인 업데이트를 위해 라이선스 키와 하드웨어 ID를 담아 BitArts에 접속합니다.',
          '대안: [BoltAI](/ko/power-local-llm/boltai-review), [Msty](/ko/power-local-llm/msty-review), [Osaurus](/ko/power-local-llm/osaurus-ai-review).',
          '이 페이지가 더하는 것: 로컬과 클라우드의 구분, 가격과 라이선스 한계를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Cogitae를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-cogitae',
        title: 'Cogitae란 무엇인가요?',
        content: [
          '**Cogitae는 공식 사이트에 따르면 모델과의 채팅, 로컬 파일 작업, 작업 자동화를 하나의 워크스페이스에서 제공하는 macOS 네이티브 앱입니다.** 사이트는 분기 가능한 대화, 일정이나 파일 변경 시 실행되는 에이전트, 두 번째 모델이 계획을 검토하는 소크라테스식 추론, 파일·코드·웹 도구와 캘린더, 미리 알림 같은 Mac 앱 도구를 소개합니다.',
          '개발사는 BitArts Ltd이며 [cogitae.ai](https://cogitae.ai)에 변경 내역, 문서, 개인정보 처리방침, 라이선스 약관이 링크되어 있습니다. 소스 코드 저장소는 링크되어 있지 않고 라이선스 약관도 소스 코드에 대한 권리를 주지 않는다고 밝히므로, 비공개 소스 소프트웨어로 보아야 합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Cogitae는 공식 사이트에서 내려받고, iPhone·iPad용 동반 앱은 App Store에서 받습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac 앱',
            '입수 방법': '[cogitae.ai/download](https://cogitae.ai/download/)',
          },
          {
            '항목': '무료 버전',
            '입수 방법': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=free)',
          },
          {
            '항목': '14일 체험',
            '입수 방법': '[cogitae.ai/get-cogitae](https://cogitae.ai/get-cogitae/?flow=trial)',
          },
          {
            '항목': 'iPhone·iPad 동반 앱',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/cogitae/id6760565426)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[cogitae.ai](https://cogitae.ai)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[cogitae.ai/privacy](https://cogitae.ai/privacy/)',
          },
          {
            '항목': '변경 내역',
            '입수 방법': '[cogitae.ai/changelog](https://cogitae.ai/changelog/)',
          },
        ],
        note: '확인한 버전은 1.1.24이며, 개발사의 변경 내역에 따르면 2026년 12월 14일에 공개되어 확인 시점의 최신 업스트림 업데이트입니다. 사이트에 따르면 유료 라이선스는 현재 메이저 버전, 최대 Mac 3대용 $25 일회성이고, 원격 접속은 체험 기간과 구매 후 30일간 포함되며 이후 월 $5 또는 연 $50입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 내려받거나 실행하지 않았으며, 확인 당일 다운로드 페이지에는 "Preparing" 버튼이 표시되어 있었습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처는 운영체제 최소 버전은 밝히지만 RAM, 디스크, GPU 수치는 밝히지 않으며, 필요한 사양은 주로 실행하는 모델에 달려 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'macOS 14.6 이상, Apple 실리콘 또는 Intel',
          },
          {
            '항목': '로컬 모델(앱 내)',
            '출처의 설명': 'MLX, Apple 실리콘 전용',
          },
          {
            '항목': '로컬 모델(서버)',
            '출처의 설명': 'llama.cpp 서버, Ollama는 예시 서버로 언급',
          },
          {
            '항목': '클라우드 모델',
            '출처의 설명': '직접 입력한 API 키: Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, OpenRouter 또는 사용자 지정 엔드포인트',
          },
          {
            '항목': '권한',
            '출처의 설명': '손쉬운 사용과 화면 기록, 해당 기능에만 필요',
          },
          {
            '항목': 'iPhone·iPad 앱',
            '출처의 설명': '연결할 Mac이 필요하며 iOS 기기에서는 AI가 실행되지 않음',
          },
        ],
        note: '로컬 모델의 최소 하드웨어 사양은 공개되어 있지 않아 내 Mac에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 사이트나 문서에서 가져온 것이며 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**대화.** 채팅을 분기해 다른 프롬프트를 시도하고, 대화 지도에서 경로를 오가며, 결과에 북마크를 붙일 수 있습니다.',
          '**에이전트.** 반복 작업을 설명하고 도구와 토큰 예산을 정해 일정에 따라 또는 파일이 바뀔 때 실행합니다. 문서에 따르면 로컬 모델은 에이전트 요금 한도에서 무료로 계산됩니다.',
          '**모델.** 직접 입력한 키의 클라우드 제공업체, Hugging Face에서 받아 앱 안에서 실행하는 MLX 모델(2026년 3월 28일 버전 1.1.0부터), llama.cpp 서버.',
          '**도구.** 파일, 코드, 웹, ssh 도구, 캘린더·미리 알림·AppleScript 같은 Mac 도구, MCP 서버. 리서치 도구와 AppleScript 플러그인은 유료 라이선스나 체험이 필요합니다.',
          '**소크라테스식 추론.** 두 번째 모델이 계획을 검토해 빈틈을 짚어 줍니다.',
          '**Mac과 휴대폰.** 무료 iPhone·iPad 앱은 어떤 라이선스에서도 로컬 네트워크로 쓸 수 있고, 외출 중에는 유료 릴레이를 통해 연결합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 대화, 요약, 설정을 포함한 앱 데이터 대부분은 기기에 저장되고, 프롬프트, 대화 기록, 선택한 파일은 설정한 제공업체로만 전송됩니다.** 문서에 따르면 API 키는 macOS 키체인에 저장되며 해당 제공업체로만 전송됩니다.',
          '2026년 9월 28일에 갱신된 이 방침은 앱에 분석, 충돌 보고, 광고 코드가 없다고 밝히면서도, 라이선스 확인, 소식, 플러그인 업데이트를 위해 라이선스 키와 하드웨어 ID를 담아 BitArts에 접속한다고 설명합니다. iPhone에서 중계되는 데이터는 기기에서 암호화되며 BitArts는 복호화할 수 없다고 밝히지만, 데모 모드에서는 BitArts 서버가 Mac 역할을 하므로 보낸 내용을 읽을 수 있습니다. 사이트는 쿠키를 쓰지 않는 Umami 분석을 사용하고 결제는 Stripe가 처리합니다.',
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
          '**Apple 실리콘 Mac 사용자**로서 채팅, 파일, 예약 에이전트를 한곳에서 쓰고 MLX 모델을 실행하려는 분.',
          '**자신의 API 키를 가져오는 분**으로서 Mac에서 분기 가능한 대화와 에이전트를 원하는 분.',
          '**llama.cpp 서버를 운영하는 분**으로서 그 위에 Mac 앱을 얹으려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**오프라인 사용.** 앱이 완전히 오프라인으로 동작하는지, 어떤 기능에 클라우드 제공업체가 필요한지 문서에 나와 있지 않습니다.',
          '**개인정보 관련 설명.** 분석 코드 없음과 암호화 주장은 앱이나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**하드웨어 요구.** 로컬 모델의 최소 RAM이나 디스크는 공개되어 있지 않습니다.',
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
            '앱': '[BoltAI](/ko/power-local-llm/boltai-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '프리미엄 / 비공개 소스',
            '주요 차이점': '클라우드와 로컬 모델을 지원하는 Mac용 채팅 클라이언트',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / 비공개 소스',
            '주요 차이점': '로컬 모델 런타임과 클라우드 제공업체를 갖춘 데스크톱 클라이언트',
          },
          {
            '앱': '[Osaurus](/ko/power-local-llm/osaurus-ai-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이점': '모델을 내 기기에서 실행하는 로컬 우선 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오. Cogitae와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Cogitae는 Ollama와 함께 쓸 수 있나요?',
            a: '문서는 Ollama를 안내 문구의 예시 로컬 서버로만 언급하며, 지원하는 로컬 엔진은 MLX와 llama.cpp이고 LM Studio는 언급되지 않습니다. PromptQuorum은 테스트하지 않았습니다.',
          },
          {
            q: 'Cogitae는 오프라인에서 동작하나요?',
            a: '출처에는 나와 있지 않습니다. 개인정보 처리방침에 따르면 로컬 모델은 데이터를 내 하드웨어에 둘 수 있지만, 라이선스 확인과 업데이트는 BitArts에 접속하며 PromptQuorum은 네트워크를 끊고 테스트하지 않았습니다.',
          },
          {
            q: 'Cogitae는 무료인가요?',
            a: '무료 버전과 14일 체험이 있습니다. 개발사에 따르면 유료 라이선스는 현재 메이저 버전, 최대 Mac 3대용 $25 일회성이며, 리서치 도구와 AppleScript 플러그인은 유료 라이선스나 체험이 필요합니다.',
          },
          {
            q: 'iPhone 앱은 모델을 실행하나요?',
            a: '아니요. 문서에 따르면 iOS 동반 앱은 연결할 Mac이 필요하며 iOS 기기에서는 AI가 실행되지 않습니다.',
          },
          {
            q: 'Cogitae의 최신 버전은 무엇인가요?',
            a: '변경 내역에는 [1.1.24](https://cogitae.ai/changelog/)가 2026년 12월 14일 공개로 나와 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Cogitae는 업데이트가 잦은 Mac용 워크스페이스로, 개발사에 따르면 분기되는 채팅, 예약 에이전트, Mac 도구를 MLX나 llama.cpp 로컬 모델 및 직접 입력한 API 키와 함께 쓸 수 있습니다. 반면 앱 내 로컬 모델은 Apple 실리콘이 필요하고, 리서치 도구는 유료이며, 소스는 비공개이고, 오프라인 사용은 문서화되어 있지 않으며, 개인정보와 속도에 관한 주장도 여기서 테스트하지 않았습니다. 구매 전에 무료 버전으로 작은 로컬 모델을 먼저 써 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cogitae 웹사이트](https://cogitae.ai) — 제품 개요, 플랫폼, 가격, 2026년 12월 26일 확인.',
          '[Cogitae 문서](https://cogitae.ai/documentation/) — 제공업체, 로컬 모델, 무료와 유료 도구.',
          '[Cogitae 변경 내역](https://cogitae.ai/changelog/) — 버전 1.1.24와 MLX, llama.cpp 항목.',
          '[Cogitae 개인정보 처리방침](https://cogitae.ai/privacy/) — 2026년 9월 28일 갱신.',
          '[Cogitae 라이선스 약관](https://cogitae.ai/eula/) — 라이선스 범위, Mac 대수 한도, 준거법.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — 클라우드와 로컬 모델을 지원하는 Mac용 채팅 클라이언트.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬 모델 런타임을 갖춘 데스크톱 클라이언트.',
          '[Osaurus 리뷰](/ko/power-local-llm/osaurus-ai-review) — MIT 라이선스의 로컬 우선 앱.',
        ],
      },
    },
  },
}
