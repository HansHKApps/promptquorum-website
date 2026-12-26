// MetalMind Review: LAN API without a key in v1.4, free Mac app for local chat and LoRA training (FeatureAppPost)
// Slug: metalmind-review
// Companion to: mlx-studio-review, lm-studio-review, jan-review, unsloth-review
// Sources (all read 2026-12-26, no hands-on testing): metalmind.app (home, llms.txt, /privacy "Last updated 2026-12-25", /terms "last updated 2026-12-05", /support),
// robots.txt read first (all crawlers allowed), and the Mac App Store listing id6811072766 (iTunes lookup: v1.4, currentVersionReleaseDate 2026-12-06, 17.2 MB, macOS 26.0, free, version history).
// Conflict stated in the review, not resolved: the store description says the server listens only on this Mac; the privacy policy says v1.4 accepts LAN connections without a key and v1.5 (unreleased) restricts it.
// Free app, no currency figures. HQ CZ from the privacy policy (publisher an individual developer, Czech Republic).
// geo-translation: APPLIED (8 locales). ja/ko local example: none found (listing is English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://metalmind.app',
    nugget: {
      angle: 'network exposure',
      fact: 'The privacy policy says that in version 1.4 the local API server accepts connections from other devices on the network and does not ask for a key (version 1.5, not yet released, limits it to this Mac), while the App Store description says the server listens only on this Mac.',
      sourceUrl: 'https://metalmind.app/privacy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'MetalMind Review: Its Policy Says the API Needs No Key',
    seoTitle: 'MetalMind Review: Policy Says v1.4 API Needs No Key',
    intro: 'MetalMind is a free Mac app that, per its maker, chats with local models and trains a small model on your own examples. This review reflects its website, privacy policy, terms and Mac App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'MetalMind is a free Mac app for local chat and LoRA training, but its privacy policy says version 1.4 serves the API to your network without a key.',
    twitterDescription: 'MetalMind is a free Mac app for local chat and LoRA training. Version 1.4 serves its API to your network without a key, per its policy.',
    audience: 'People with an Apple silicon Mac who want to know what MetalMind does, what it costs, which network behavior its own pages describe, and what the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MetalMind review',
    targetKeywords: [
      'metalmind review',
      'metalmind mac app',
      'metalmind local ai engine',
      'metalmind lora training',
      'metalmind api network',
      'metalmind privacy',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind (version 1.4, released 6 December 2026) is a free Mac app for Apple silicon that, per its maker, chats with local models and trains a small model on your examples; its privacy policy says version 1.4 serves the local API to other devices on your network without a key.** The App Store text says the server listens only on this Mac, so read both before turning the server on.',
    quickAnswerTop: {
      en: {
        question: 'Is MetalMind’s local API reachable from other devices?',
        answer: 'According to the privacy policy (last updated 25 December 2026), in version 1.4 the server accepts connections from other devices on your network and does not ask for a key. The same policy says version 1.5, not yet released, will limit access to your Mac, and the maker says you can stop the server from the sidebar.',
        bullets: [
          'The App Store description says “the server listens only on this Mac”, which conflicts with the policy.',
          'The app is free, with no account, subscription or in-app purchase, per the maker.',
          'It needs macOS 26 or later and an Apple silicon Mac; Intel Macs are not supported.',
          'PromptQuorum did not test the server.',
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
        label: 'Before You Install MetalMind',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MetalMind?',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind is a native Mac app that chats with local MLX models, trains small models with LoRA and offers a local OpenAI-compatible API.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the Mac App Store, pick a model sized for your memory, then chat, ask about documents or train a model on a few examples; the API option lets editors such as Cursor or VS Code use the same models.',
          },
        ],
        items: [
          'Maintenance: version 1.4 was released on 6 December 2026 per the App Store, after 1.0 on 30 September; no stale-project warning applies.',
          'Price: free; version 1.4 made training and custom models free for everyone, per the release notes.',
          'Platforms: macOS 26 or later on Apple silicon only; the download is 17.2 MB and models are fetched separately.',
          'Maker: the privacy policy names an individual developer as publisher in the Czech Republic.',
          'Basis: website, privacy policy, terms, support page and App Store listing, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked MetalMind. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MetalMind',
        content: '**MetalMind is free, but check the network behavior of its local API and the limits of training before you rely on it.**',
        items: [
          'What the store text does not lead with: the [privacy policy](https://metalmind.app/privacy) says that in version 1.4 other devices on your network can use the API while the server runs and no key is needed, and that version 1.5, not yet released, limits access to this Mac.',
          'Known limit: per the [maker’s site](https://metalmind.app), training teaches “how to answer, not what is true”, so it suits tone, a fixed format or a role; per its support page, memory needs grow with model size, roughly 5 GB of free unified memory for a 4-bit 8B model.',
          'Be careful: no public source repository was found and the [terms of use](https://metalmind.app/terms) grant only a license to use one copy, each downloaded model carries its own license, and the policy lists model downloads from Hugging Face and a daily update check.',
          'Alternatives: [MLX Studio](/power-local-llm/mlx-studio-review), [LM Studio](/power-local-llm/lm-studio-review) or [Jan](/power-local-llm/jan-review).',
          'What this page adds: the conflict between store text and policy, plus requirements and limits in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested MetalMind.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'What Is MetalMind?',
        content: [
          '**MetalMind is a native macOS app for Apple silicon that, per its maker, runs open MLX models on your Mac, lets you chat and dictate, and includes a guided wizard that fine-tunes a small model with LoRA from a few examples.** The website adds questions about PDFs, Word files and recordings, proposed file edits and calendar events that apply only after you confirm, English read-aloud, a performance inspector and a local OpenAI-compatible API for editors such as Cursor, VS Code and Zed.',
          'The app is published by an individual developer on [metalmind.app](https://metalmind.app) and on the Mac App Store, where it is listed under Developer Tools. No public source repository was found, and the listing is in English only.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**MetalMind is installed from the Mac App Store.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac (Apple silicon, macOS 26 or later)',
            'How to get it': '[MetalMind on the Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            Option: 'Website',
            'How to get it': '[metalmind.app](https://metalmind.app)',
          },
          {
            Option: 'Support',
            'How to get it': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'Version reviewed: 1.4, released on 6 December 2026 per the App Store version date, which is the latest upstream update at the time of checking. The download is 17.2 MB; models are downloaded separately from about 280 MB to tens of gigabytes. The app is free with no in-app purchases. PromptQuorum did not install or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**MetalMind needs macOS 26 and Apple silicon; the sources give one memory figure for chat and none for training.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS 26.0 or later',
          },
          {
            Item: 'Processor',
            'What the sources say': 'Apple silicon; Intel Macs are not supported',
          },
          {
            Item: 'Memory for chat',
            'What the sources say': 'Roughly 5 GB of free unified memory for a 4-bit 8B model, plus the share macOS needs',
          },
          {
            Item: 'Memory for training',
            'What the sources say': '“Considerably more” than chatting with the same model; no figure given',
          },
          {
            Item: 'Model downloads',
            'What the sources say': 'From Hugging Face; the first download needs a connection',
          },
          {
            Item: 'Language',
            'What the sources say': 'English listing',
          },
        ],
        note: 'No minimum RAM for the app itself is published, so speed on your Mac is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s pages or the App Store text; none has been tested.**',
        ],
        items: [
          '**Training wizard.** A guided LoRA fine-tuning flow with examples you type or import, generated extra examples, duplicate and contradiction checks, version comparison and export to mlx-lm.',
          '**Local chat.** Open MLX models from Hugging Face, plus the Apple Intelligence model for chat, in plain-language tiers: Fast, Balanced and Smartest.',
          '**Documents and voice.** Questions about PDFs, Word files and recordings, local dictation and English read-aloud.',
          '**Confirmed actions.** File edits as diffs, calendar events and shortcuts that apply only after you confirm.',
          '**Local API.** An OpenAI-compatible server on port 8080 by default; trained models appear as custom models.',
          '**Limits.** Trained models only answer and cannot use tools, and the Apple Intelligence model cannot be trained or served through the API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, MetalMind keeps conversations, model weights, trained adapters and settings on your Mac, and the app has no analytics or crash-reporting library.** The policy names two outbound connections: Hugging Face when you search, download a model or first use dictation or read-aloud, and an Apple update lookup once a day that carries only the bundle identifier.',
          'The policy also says that in version 1.4 the API server accepts connections from other devices on your network and does not ask for a key, and that version 1.5 will limit it to your Mac. The App Store description says the server listens only on this Mac. The policy was last updated on 25 December 2026, after the 1.4 release.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic or tested the server.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Apple silicon Mac owners** who want one free app for local chat and a guided way to fine-tune a small model.',
          '**Developers** who want a local OpenAI-compatible endpoint for their editor and understand the network setting.',
          '**People with a repeatable writing style or fixed output format** that a small trained model could learn, per the maker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker’s speed figure (68.0 tokens per second for a 0.5B model on an M4) was not reproduced.',
          '**Network exposure.** Which version actually ships which behavior was not tested.',
          '**License.** The terms grant a license to use one copy and do not mention source code.',
          '**Training memory.** No training minimum is published.',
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
            App: '[MLX Studio](/power-local-llm/mlx-studio-review)',
            Platforms: 'Mac (Apple silicon)',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Mac app with its own MLX engine, image generation and a local API server',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Desktop chat app with a model browser and a server mode',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (variant)',
            'Key difference': 'Open-source offline chat app',
          },
          {
            App: '[Unsloth](/power-local-llm/unsloth-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0 and AGPL-3.0',
            'Key difference': 'Open-source fine-tuning toolkit with a heavier setup',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against MetalMind.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MetalMind free?',
            a: 'Yes, per the maker: the App Store lists it as free with no in-app purchases, and the version 1.4 notes say everything that used to be MetalMind Pro, including training, is now free.',
          },
          {
            q: 'Does MetalMind work offline?',
            a: 'The maker says chat runs offline with local models, but model downloads and the first use of dictation or read-aloud contact Hugging Face. PromptQuorum has not tested it offline.',
          },
          {
            q: 'Can MetalMind teach a model new facts?',
            a: 'Not according to the maker: training teaches how to answer, not what is true, so facts should come from documents attached in chat.',
          },
          {
            q: 'Who makes MetalMind?',
            a: 'The privacy policy and terms name an individual developer as publisher in the Czech Republic, and the terms name Czech law.',
          },
          {
            q: 'What is the latest version of MetalMind?',
            a: 'The Mac App Store lists version 1.4, released on 6 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MetalMind, per its maker, bundles local chat, documents, dictation, confirmed actions, a guided LoRA training wizard and a local OpenAI-compatible API in a small free Mac app. Against that, its privacy policy says version 1.4 opens the API to your network without a key while the store text says otherwise, it needs macOS 26 and Apple silicon, no public source repository was found, and none of its speed or privacy claims was tested here. If you use the API, check the server setting and your network first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MetalMind website](https://metalmind.app) — features, requirements and training limits, checked 26 December 2026.',
          '[MetalMind privacy policy](https://metalmind.app/privacy) — data flow and the network behavior of version 1.4, last updated 25 December 2026.',
          '[MetalMind terms of use](https://metalmind.app/terms) — license, third-party models and governing law.',
          '[MetalMind support](https://metalmind.app/support) — memory figures and troubleshooting.',
          '[MetalMind on the Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — version 1.4, price and privacy label.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[MLX Studio Review](/power-local-llm/mlx-studio-review) — a free Mac app with its own MLX engine and local API.',
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop chat app with a model browser and server mode.',
          '[Jan Review](/power-local-llm/jan-review) — an open-source offline chat app.',
          '[Unsloth Review](/power-local-llm/unsloth-review) — an open-source fine-tuning toolkit.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'MetalMind Review: Its Policy Says the API Needs No Key',
      description: 'MetalMind review: free Mac app for local chat and LoRA training with a local OpenAI-compatible API. Network behavior of version 1.4, requirements, platforms and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/metalmind-review',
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
        audienceType: 'People evaluating a local AI app for Apple silicon Macs',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'MetalMind',
          url: 'https://metalmind.app',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS',
          softwareVersion: '1.4',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/metalmind-review',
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
          name: 'MetalMind Review',
          item: 'https://www.promptquorum.com/power-local-llm/metalmind-review',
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
    theme: 'Easiest Desktop Apps',
    title: 'MetalMind-Rezension: Laut Erklärung braucht die API keinen Schlüssel',
    seoTitle: 'MetalMind-Rezension: API laut Erklärung ohne Schlüssel',
    intro: 'MetalMind ist eine kostenlose Mac-App, die laut Hersteller mit lokalen Modellen chattet und ein kleines Modell mit Ihren eigenen Beispielen trainiert. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen und Mac-App-Store-Eintrag wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'MetalMind ist eine kostenlose Mac-App für lokalen Chat und LoRA-Training, doch laut Datenschutzerklärung bietet Version 1.4 die API ohne Schlüssel an.',
    twitterDescription: 'MetalMind ist eine kostenlose Mac-App für lokalen Chat und LoRA-Training. Version 1.4 bietet die API laut Erklärung ohne Schlüssel im Netzwerk an.',
    audience: 'Menschen mit einem Apple-Silicon-Mac, die wissen möchten, was MetalMind kann, was es kostet, welches Netzwerkverhalten die eigenen Seiten beschreiben und was die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MetalMind Rezension',
    targetKeywords: [
      'metalmind rezension',
      'metalmind mac app',
      'metalmind local ai engine',
      'metalmind lora training',
      'metalmind api netzwerk',
      'metalmind datenschutz',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind (Version 1.4, veröffentlicht am 6. Dezember 2026) ist eine kostenlose Mac-App für Apple Silicon, die laut Hersteller mit lokalen Modellen chattet und ein kleines Modell mit Ihren Beispielen trainiert; laut Datenschutzerklärung stellt Version 1.4 die lokale API anderen Geräten im Netzwerk ohne Schlüssel bereit.** Der App-Store-Text sagt, der Server höre nur auf diesem Mac; lesen Sie beides, bevor Sie den Server einschalten.',
    quickAnswerTop: {
      de: {
        question: 'Ist die lokale API von MetalMind von anderen Geräten erreichbar?',
        answer: 'Laut Datenschutzerklärung (zuletzt aktualisiert am 25. Dezember 2026) nimmt der Server in Version 1.4 Verbindungen anderer Geräte im Netzwerk an und verlangt keinen Schlüssel. Dieselbe Erklärung sagt, Version 1.5, noch nicht erschienen, beschränke den Zugriff auf Ihren Mac, und der Hersteller sagt, Sie könnten den Server in der Seitenleiste stoppen.',
        bullets: [
          'Die App-Store-Beschreibung sagt „the server listens only on this Mac“, was der Erklärung widerspricht.',
          'Die App ist laut Hersteller kostenlos, ohne Konto, Abo oder In-App-Kauf.',
          'Sie braucht macOS 26 oder neuer und einen Apple-Silicon-Mac; Intel-Macs werden nicht unterstützt.',
          'PromptQuorum hat den Server nicht getestet.',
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
        label: 'Bevor Sie MetalMind installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MetalMind?',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind ist eine native Mac-App, die mit lokalen MLX-Modellen chattet, kleine Modelle mit LoRA trainiert und eine lokale OpenAI-kompatible API anbietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie aus dem Mac App Store, wählen ein zum Speicher passendes Modell und chatten, fragen zu Dokumenten oder trainieren ein Modell mit wenigen Beispielen; über die API können Editoren wie Cursor oder VS Code dieselben Modelle nutzen.',
          },
        ],
        items: [
          'Pflege: Version 1.4 erschien laut App Store am 6. Dezember 2026, nach 1.0 am 30. September; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Preis: kostenlos; Version 1.4 machte Training und eigene Modelle laut Versionshinweisen für alle kostenlos.',
          'Plattformen: macOS 26 oder neuer, nur Apple Silicon; der Download ist 17,2 MB groß, Modelle werden separat geladen.',
          'Hersteller: Die Datenschutzerklärung nennt einen Einzelentwickler als Herausgeber in Tschechien.',
          'Grundlage: Website, Datenschutzerklärung, Nutzungsbedingungen, Support-Seite und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat MetalMind weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie MetalMind installieren',
        content: '**MetalMind ist kostenlos, doch prüfen Sie das Netzwerkverhalten der lokalen API und die Grenzen des Trainings, bevor Sie sich darauf verlassen.**',
        items: [
          'Was der Store-Text nicht in den Vordergrund stellt: Die [Datenschutzerklärung](https://metalmind.app/privacy) sagt, dass in Version 1.4 andere Geräte im Netzwerk die API nutzen können, solange der Server läuft, ohne Schlüssel, und dass Version 1.5, noch nicht erschienen, den Zugriff auf diesen Mac beschränkt.',
          'Bekannte Grenze: Laut [Herstellerseite](https://metalmind.app) bringt Training „how to answer, not what is true“ bei, eignet sich also für Tonfall, festes Format oder eine Rolle; laut Support-Seite wächst der Speicherbedarf mit der Modellgröße, grob 5 GB freier einheitlicher Speicher für ein 8B-Modell mit 4 Bit.',
          'Vorsicht: Ein öffentliches Quellcode-Repository wurde nicht gefunden, die [Nutzungsbedingungen](https://metalmind.app/terms) gewähren nur eine Lizenz zur Nutzung einer Kopie, jedes geladene Modell hat eine eigene Lizenz, und die Erklärung nennt Modell-Downloads von Hugging Face sowie eine tägliche Update-Prüfung.',
          'Alternativen: [MLX Studio](/de/power-local-llm/mlx-studio-review), [LM Studio](/de/power-local-llm/lm-studio-review) oder [Jan](/de/power-local-llm/jan-review).',
          'Was diese Seite ergänzt: den Widerspruch zwischen Store-Text und Erklärung sowie Anforderungen und Grenzen an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat MetalMind nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'Was ist MetalMind?',
        content: [
          '**MetalMind ist eine native macOS-App für Apple Silicon, die laut Hersteller offene MLX-Modelle auf Ihrem Mac ausführt, Chat und Diktat bietet und einen geführten Assistenten enthält, der ein kleines Modell aus wenigen Beispielen per LoRA feinabstimmt.** Die Website nennt zusätzlich Fragen zu PDFs, Word-Dateien und Aufnahmen, vorgeschlagene Dateiänderungen und Kalendertermine, die erst nach Ihrer Bestätigung gelten, englisches Vorlesen, einen Leistungsinspektor und eine lokale OpenAI-kompatible API für Editoren wie Cursor, VS Code und Zed.',
          'Die App wird von einem Einzelentwickler auf [metalmind.app](https://metalmind.app) und im Mac App Store veröffentlicht, wo sie unter Entwicklerwerkzeuge steht. Ein öffentliches Quellcode-Repository wurde nicht gefunden, und der Eintrag ist nur auf Englisch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**MetalMind wird aus dem Mac App Store installiert.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, macOS 26 oder neuer)',
            'So erhalten Sie es': '[MetalMind im Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[metalmind.app](https://metalmind.app)',
          },
          {
            Option: 'Support',
            'So erhalten Sie es': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie es': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'Geprüfte Version: 1.4, laut Versionsdatum im App Store am 6. Dezember 2026 veröffentlicht und damit das neueste Upstream-Update zum Prüfzeitpunkt. Der Download ist 17,2 MB groß; Modelle werden separat geladen, von etwa 280 MB bis zu mehreren Dutzend Gigabyte. Die App ist kostenlos und hat keine In-App-Käufe. PromptQuorum hat die App weder installiert noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**MetalMind braucht macOS 26 und Apple Silicon; die Quellen nennen eine Speicherangabe für den Chat und keine für das Training.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'macOS 26.0 oder neuer',
          },
          {
            Punkt: 'Prozessor',
            'Das sagen die Quellen': 'Apple Silicon; Intel-Macs werden nicht unterstützt',
          },
          {
            Punkt: 'Speicher für den Chat',
            'Das sagen die Quellen': 'Grob 5 GB freier einheitlicher Speicher für ein 8B-Modell mit 4 Bit, plus der Anteil für macOS',
          },
          {
            Punkt: 'Speicher für das Training',
            'Das sagen die Quellen': '„Considerably more“ als beim Chat mit demselben Modell; keine Zahl genannt',
          },
          {
            Punkt: 'Modell-Downloads',
            'Das sagen die Quellen': 'Von Hugging Face; der erste Download braucht eine Verbindung',
          },
          {
            Punkt: 'Sprache',
            'Das sagen die Quellen': 'Englischer Eintrag',
          },
        ],
        note: 'Für die App selbst ist kein Mindest-RAM veröffentlicht, daher ist die Geschwindigkeit auf Ihrem Mac unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von den Seiten des Herstellers oder dem App-Store-Text; nichts davon wurde getestet.**',
        ],
        items: [
          '**Trainingsassistent.** Ein geführter LoRA-Feinabstimmungsablauf mit selbst getippten oder importierten Beispielen, erzeugten Zusatzbeispielen, Prüfung auf Duplikate und Widersprüche, Versionsvergleich und Export nach mlx-lm.',
          '**Lokaler Chat.** Offene MLX-Modelle von Hugging Face sowie das Apple-Intelligence-Modell für den Chat, in verständlichen Stufen: Fast, Balanced und Smartest.',
          '**Dokumente und Sprache.** Fragen zu PDFs, Word-Dateien und Aufnahmen, lokales Diktat und englisches Vorlesen.',
          '**Bestätigte Aktionen.** Dateiänderungen als Diffs, Kalendertermine und Kurzbefehle, die erst nach Ihrer Bestätigung greifen.',
          '**Lokale API.** Ein OpenAI-kompatibler Server, standardmäßig auf Port 8080; trainierte Modelle erscheinen als eigene Modelle.',
          '**Grenzen.** Trainierte Modelle antworten nur und können keine Werkzeuge nutzen, und das Apple-Intelligence-Modell lässt sich weder trainieren noch über die API bereitstellen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung bleiben Unterhaltungen, Modellgewichte, trainierte Adapter und Einstellungen auf Ihrem Mac, und die App hat weder Analysen noch eine Absturzberichts-Bibliothek.** Die Erklärung nennt zwei ausgehende Verbindungen: Hugging Face, wenn Sie suchen, ein Modell laden oder erstmals Diktat oder Vorlesen nutzen, und einmal täglich eine Apple-Update-Abfrage, die nur die Bundle-Kennung enthält.',
          'Die Erklärung sagt außerdem, dass der API-Server in Version 1.4 Verbindungen anderer Geräte im Netzwerk annimmt und keinen Schlüssel verlangt und dass Version 1.5 ihn auf Ihren Mac beschränken wird. Die App-Store-Beschreibung sagt, der Server höre nur auf diesem Mac. Die Erklärung wurde am 25. Dezember 2026 aktualisiert, nach dem Release 1.4.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht und den Server nicht getestet.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Besitzer eines Apple-Silicon-Macs**, die eine kostenlose App für lokalen Chat und eine geführte Feinabstimmung eines kleinen Modells wollen.',
          '**Entwickler**, die einen lokalen OpenAI-kompatiblen Endpunkt für ihren Editor möchten und die Netzwerkeinstellung verstehen.',
          '**Menschen mit wiederkehrendem Schreibstil oder festem Ausgabeformat**, den ein kleines trainiertes Modell laut Hersteller lernen könnte.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Die Geschwindigkeitsangabe des Herstellers (68,0 Token pro Sekunde für ein 0,5B-Modell auf einem M4) wurde nicht nachgemessen.',
          '**Netzwerkzugriff.** Welche Version welches Verhalten ausliefert, wurde nicht getestet.',
          '**Lizenz.** Die Bedingungen gewähren eine Lizenz zur Nutzung einer Kopie und erwähnen keinen Quellcode.',
          '**Trainingsspeicher.** Ein Minimum für das Training ist nicht veröffentlicht.',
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
            App: '[MLX Studio](/de/power-local-llm/mlx-studio-review)',
            Plattformen: 'Mac (Apple Silicon)',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Mac-App mit eigener MLX-Engine, Bildgenerierung und lokalem API-Server',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            'Wichtigster Unterschied': 'Desktop-Chat-App mit Modellbrowser und Servermodus',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)',
            'Wichtigster Unterschied': 'Quelloffene Offline-Chat-App',
          },
          {
            App: '[Unsloth](/de/power-local-llm/unsloth-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0 und AGPL-3.0',
            'Wichtigster Unterschied': 'Quelloffenes Feinabstimmungs-Toolkit mit aufwendigerer Einrichtung',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen MetalMind getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist MetalMind kostenlos?',
            a: 'Ja, laut Hersteller: Der App Store führt es kostenlos ohne In-App-Käufe, und die Hinweise zu Version 1.4 sagen, alles, was früher MetalMind Pro war, einschließlich Training, sei jetzt kostenlos.',
          },
          {
            q: 'Funktioniert MetalMind offline?',
            a: 'Der Hersteller sagt, der Chat laufe mit lokalen Modellen offline, doch Modell-Downloads und die erste Nutzung von Diktat oder Vorlesen kontaktieren Hugging Face. PromptQuorum hat es nicht offline getestet.',
          },
          {
            q: 'Kann MetalMind einem Modell neue Fakten beibringen?',
            a: 'Laut Hersteller nicht: Das Training bringt bei, wie geantwortet wird, nicht was wahr ist; Fakten sollten aus im Chat angehängten Dokumenten kommen.',
          },
          {
            q: 'Wer steckt hinter MetalMind?',
            a: 'Datenschutzerklärung und Nutzungsbedingungen nennen einen Einzelentwickler als Herausgeber in Tschechien, und die Bedingungen nennen tschechisches Recht.',
          },
          {
            q: 'Was ist die neueste Version von MetalMind?',
            a: 'Der Mac App Store führt Version 1.4, veröffentlicht am 6. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MetalMind bündelt laut Hersteller lokalen Chat, Dokumente, Diktat, bestätigte Aktionen, einen geführten LoRA-Trainingsassistenten und eine lokale OpenAI-kompatible API in einer kleinen kostenlosen Mac-App. Dagegen sagt die Datenschutzerklärung, Version 1.4 öffne die API ohne Schlüssel im Netzwerk, während der Store-Text anderes sagt; es braucht macOS 26 und Apple Silicon, ein öffentliches Quellcode-Repository wurde nicht gefunden, und weder Geschwindigkeits- noch Datenschutzangaben wurden hier getestet. Wenn Sie die API nutzen, prüfen Sie vorher Servereinstellung und Netzwerk.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MetalMind-Website](https://metalmind.app) — Funktionen, Anforderungen und Trainingsgrenzen, geprüft am 26. Dezember 2026.',
          '[Datenschutzerklärung von MetalMind](https://metalmind.app/privacy) — Datenfluss und Netzwerkverhalten von Version 1.4, zuletzt aktualisiert am 25. Dezember 2026.',
          '[Nutzungsbedingungen von MetalMind](https://metalmind.app/terms) — Lizenz, Modelle Dritter und anwendbares Recht.',
          '[Support von MetalMind](https://metalmind.app/support) — Speicherangaben und Fehlersuche.',
          '[MetalMind im Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — Version 1.4, Preis und Datenschutz-Label.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[MLX-Studio-Rezension](/de/power-local-llm/mlx-studio-review) — eine kostenlose Mac-App mit eigener MLX-Engine und lokaler API.',
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-Chat-App mit Modellbrowser und Servermodus.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine quelloffene Offline-Chat-App.',
          '[Unsloth-Rezension](/de/power-local-llm/unsloth-review) — ein quelloffenes Feinabstimmungs-Toolkit.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Reseña de MetalMind: su política dice que la API no pide clave',
    seoTitle: 'Reseña de MetalMind: según su política, API sin clave',
    intro: 'MetalMind es una app gratuita para Mac que, según su desarrollador, chatea con modelos locales y entrena un modelo pequeño con tus propios ejemplos. Esta reseña recoge su web, su política de privacidad, sus condiciones y su ficha de la Mac App Store, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'MetalMind es una app gratuita para Mac de chat local y entrenamiento LoRA, pero su política dice que la versión 1.4 ofrece la API a tu red sin clave.',
    twitterDescription: 'MetalMind es una app gratuita para Mac de chat local y entrenamiento LoRA. La versión 1.4 ofrece su API a tu red sin clave, según su política.',
    audience: 'Personas con un Mac con Apple Silicon que quieren saber qué hace MetalMind, cuánto cuesta, qué comportamiento de red describen sus propias páginas y qué dejan abierto las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de MetalMind',
    targetKeywords: [
      'reseña metalmind',
      'metalmind app mac',
      'metalmind local ai engine',
      'metalmind entrenamiento lora',
      'metalmind api red',
      'privacidad metalmind',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind (versión 1.4, publicada el 6 de diciembre de 2026) es una app gratuita para Mac con Apple Silicon que, según su desarrollador, chatea con modelos locales y entrena un modelo pequeño con tus ejemplos; su política de privacidad dice que la versión 1.4 ofrece la API local a otros dispositivos de tu red sin clave.** El texto de la App Store dice que el servidor escucha solo en este Mac; lee ambas cosas antes de activar el servidor.',
    quickAnswerTop: {
      es: {
        question: '¿Se puede acceder a la API local de MetalMind desde otros dispositivos?',
        answer: 'Según la política de privacidad (actualizada por última vez el 25 de diciembre de 2026), en la versión 1.4 el servidor acepta conexiones de otros dispositivos de la red y no pide clave. La misma política dice que la versión 1.5, aún no publicada, limitará el acceso a tu Mac, y el desarrollador dice que puedes detener el servidor desde la barra lateral.',
        bullets: [
          'La descripción de la App Store dice «the server listens only on this Mac», lo que contradice la política.',
          'La app es gratuita, sin cuenta, suscripción ni compras dentro de la app, según el desarrollador.',
          'Requiere macOS 26 o posterior y un Mac con Apple Silicon; los Mac Intel no son compatibles.',
          'PromptQuorum no probó el servidor.',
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
        label: 'Antes de instalar MetalMind',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MetalMind?',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind es una app nativa para Mac que chatea con modelos MLX locales, entrena modelos pequeños con LoRA y ofrece una API local compatible con OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde la Mac App Store, eliges un modelo acorde con tu memoria y chateas, preguntas sobre documentos o entrenas un modelo con pocos ejemplos; la API permite que editores como Cursor o VS Code usen los mismos modelos.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.4 salió el 6 de diciembre de 2026 según la App Store, tras la 1.0 del 30 de septiembre; no se aplica aviso de proyecto abandonado.',
          'Precio: gratis; la versión 1.4 hizo gratuitos el entrenamiento y los modelos propios para todos, según las notas de versión.',
          'Plataformas: macOS 26 o posterior solo en Apple Silicon; la descarga pesa 17.2 MB y los modelos se descargan aparte.',
          'Desarrollador: la política de privacidad nombra a un desarrollador individual como editor en la República Checa.',
          'Base: web, política de privacidad, condiciones, página de soporte y ficha de la App Store, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido MetalMind. Las afirmaciones de velocidad, calidad y privacidad que siguen son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MetalMind',
        content: '**MetalMind es gratis, pero revisa el comportamiento de red de su API local y los límites del entrenamiento antes de depender de ella.**',
        items: [
          'Lo que el texto de la tienda no destaca: la [política de privacidad](https://metalmind.app/privacy) dice que en la versión 1.4 otros dispositivos de tu red pueden usar la API mientras el servidor funciona y no hace falta clave, y que la versión 1.5, aún no publicada, limita el acceso a este Mac.',
          'Límite conocido: según la [web del desarrollador](https://metalmind.app), el entrenamiento enseña «how to answer, not what is true», así que sirve para el tono, un formato fijo o un rol; según su página de soporte, la memoria necesaria crece con el tamaño del modelo, unos 5 GB de memoria unificada libre para un modelo 8B de 4 bits.',
          'Ten cuidado: no se encontró un repositorio público de código, las [condiciones de uso](https://metalmind.app/terms) conceden solo una licencia para usar una copia, cada modelo descargado tiene su propia licencia, y la política menciona descargas de modelos desde Hugging Face y una comprobación diaria de actualizaciones.',
          'Alternativas: [MLX Studio](/es/power-local-llm/mlx-studio-review), [LM Studio](/es/power-local-llm/lm-studio-review) o [Jan](/es/power-local-llm/jan-review).',
          'Qué aporta esta página: el conflicto entre el texto de la tienda y la política, más requisitos y límites en un solo sitio.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado MetalMind.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: '¿Qué es MetalMind?',
        content: [
          '**MetalMind es una app nativa de macOS para Apple Silicon que, según su desarrollador, ejecuta modelos MLX abiertos en tu Mac, permite chatear y dictar e incluye un asistente guiado que ajusta un modelo pequeño con LoRA a partir de pocos ejemplos.** La web añade preguntas sobre PDF, archivos de Word y grabaciones, ediciones de archivos y eventos de calendario propuestos que solo se aplican tras tu confirmación, lectura en voz alta en inglés, un inspector de rendimiento y una API local compatible con OpenAI para editores como Cursor, VS Code y Zed.',
          'La app la publica un desarrollador individual en [metalmind.app](https://metalmind.app) y en la Mac App Store, donde figura en Herramientas de desarrollo. No se encontró un repositorio público de código y la ficha solo está en inglés.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**MetalMind se instala desde la Mac App Store.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Mac (Apple Silicon, macOS 26 o posterior)',
            'Cómo conseguirla': '[MetalMind en la Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[metalmind.app](https://metalmind.app)',
          },
          {
            'Opción': 'Soporte',
            'Cómo conseguirla': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            'Opción': 'Condiciones de uso',
            'Cómo conseguirla': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'Versión revisada: 1.4, publicada el 6 de diciembre de 2026 según la fecha de versión de la App Store, la última actualización del proyecto en el momento de la comprobación. La descarga pesa 17.2 MB; los modelos se descargan aparte, desde unos 280 MB hasta decenas de gigabytes. La app es gratuita y sin compras dentro de la app. PromptQuorum no instaló ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**MetalMind necesita macOS 26 y Apple Silicon; las fuentes dan una cifra de memoria para el chat y ninguna para el entrenamiento.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'macOS 26.0 o posterior',
          },
          {
            Elemento: 'Procesador',
            'Qué dicen las fuentes': 'Apple Silicon; los Mac Intel no son compatibles',
          },
          {
            Elemento: 'Memoria para chatear',
            'Qué dicen las fuentes': 'Unos 5 GB de memoria unificada libre para un modelo 8B de 4 bits, más la parte que necesita macOS',
          },
          {
            Elemento: 'Memoria para entrenar',
            'Qué dicen las fuentes': '«Considerably more» que para chatear con el mismo modelo; sin cifra',
          },
          {
            Elemento: 'Descarga de modelos',
            'Qué dicen las fuentes': 'Desde Hugging Face; la primera descarga necesita conexión',
          },
          {
            Elemento: 'Idioma',
            'Qué dicen las fuentes': 'Ficha en inglés',
          },
        ],
        note: 'No se publica RAM mínima para la app en sí, así que la velocidad en tu Mac es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede de las páginas del desarrollador o del texto de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Asistente de entrenamiento.** Un flujo guiado de ajuste con LoRA con ejemplos escritos o importados, ejemplos adicionales generados, revisión de duplicados y contradicciones, comparación de versiones y exportación a mlx-lm.',
          '**Chat local.** Modelos MLX abiertos de Hugging Face y el modelo de Apple Intelligence para el chat, en niveles sencillos: Fast, Balanced y Smartest.',
          '**Documentos y voz.** Preguntas sobre PDF, archivos de Word y grabaciones, dictado local y lectura en voz alta en inglés.',
          '**Acciones confirmadas.** Ediciones de archivos como diffs, eventos de calendario y atajos que se aplican solo tras tu confirmación.',
          '**API local.** Un servidor compatible con OpenAI, por defecto en el puerto 8080; los modelos entrenados aparecen como modelos propios.',
          '**Límites.** Los modelos entrenados solo responden y no pueden usar herramientas, y el modelo de Apple Intelligence no se puede entrenar ni servir por la API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, MetalMind mantiene en tu Mac las conversaciones, los pesos de los modelos, los adaptadores entrenados y los ajustes, y la app no tiene analítica ni biblioteca de informes de fallos.** La política nombra dos conexiones salientes: Hugging Face cuando buscas, descargas un modelo o usas por primera vez el dictado o la lectura en voz alta, y una consulta de actualizaciones de Apple una vez al día que solo lleva el identificador del paquete.',
          'La política también dice que en la versión 1.4 el servidor de la API acepta conexiones de otros dispositivos de la red y no pide clave, y que la versión 1.5 lo limitará a tu Mac. La descripción de la App Store dice que el servidor escucha solo en este Mac. La política se actualizó el 25 de diciembre de 2026, después de la versión 1.4.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni probado el servidor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen un Mac con Apple Silicon** y quieren una app gratuita de chat local y una forma guiada de ajustar un modelo pequeño.',
          '**Desarrolladores** que quieren un endpoint local compatible con OpenAI para su editor y entienden el ajuste de red.',
          '**Personas con un estilo de escritura repetible o un formato de salida fijo** que un modelo pequeño entrenado podría aprender, según el desarrollador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** La cifra de velocidad del desarrollador (68.0 tokens por segundo con un modelo de 0.5B en un M4) no se reprodujo.',
          '**Exposición de red.** No se probó qué versión incluye cada comportamiento.',
          '**Licencia.** Las condiciones conceden una licencia para usar una copia y no mencionan el código fuente.',
          '**Memoria de entrenamiento.** No se publica un mínimo para entrenar.',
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
            App: '[MLX Studio](/es/power-local-llm/mlx-studio-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'App para Mac con motor MLX propio, generación de imágenes y servidor de API local',
          },
          {
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia clave': 'App de chat de escritorio con explorador de modelos y modo servidor',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
            'Diferencia clave': 'App de chat sin conexión de código abierto',
          },
          {
            App: '[Unsloth](/es/power-local-llm/unsloth-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0 y AGPL-3.0',
            'Diferencia clave': 'Kit de ajuste fino de código abierto con una configuración más pesada',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a MetalMind.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MetalMind es gratis?',
            a: 'Sí, según el desarrollador: la App Store la lista como gratuita y sin compras dentro de la app, y las notas de la versión 1.4 dicen que todo lo que antes era MetalMind Pro, incluido el entrenamiento, ahora es gratis.',
          },
          {
            q: '¿Funciona MetalMind sin conexión?',
            a: 'El desarrollador dice que el chat funciona sin conexión con modelos locales, pero las descargas de modelos y el primer uso del dictado o la lectura en voz alta contactan con Hugging Face. PromptQuorum no lo probó sin conexión.',
          },
          {
            q: '¿Puede MetalMind enseñar datos nuevos a un modelo?',
            a: 'Según el desarrollador no: el entrenamiento enseña cómo responder, no qué es verdad, así que los datos deben venir de documentos adjuntos en el chat.',
          },
          {
            q: '¿Quién hace MetalMind?',
            a: 'La política de privacidad y las condiciones nombran a un desarrollador individual como editor en la República Checa, y las condiciones nombran la ley checa.',
          },
          {
            q: '¿Cuál es la última versión de MetalMind?',
            a: 'La Mac App Store lista la versión 1.4, publicada el 6 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MetalMind reúne, según su desarrollador, chat local, documentos, dictado, acciones confirmadas, un asistente guiado de entrenamiento LoRA y una API local compatible con OpenAI en una pequeña app gratuita para Mac. En contra, su política de privacidad dice que la versión 1.4 abre la API a tu red sin clave mientras el texto de la tienda dice otra cosa, requiere macOS 26 y Apple Silicon, no se encontró un repositorio público de código y ninguna de sus afirmaciones de velocidad o privacidad se probó aquí. Si usas la API, revisa antes el ajuste del servidor y tu red.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de MetalMind](https://metalmind.app) — funciones, requisitos y límites del entrenamiento, comprobado el 26 de diciembre de 2026.',
          '[Política de privacidad de MetalMind](https://metalmind.app/privacy) — flujo de datos y comportamiento de red de la versión 1.4, actualizada el 25 de diciembre de 2026.',
          '[Condiciones de uso de MetalMind](https://metalmind.app/terms) — licencia, modelos de terceros y ley aplicable.',
          '[Soporte de MetalMind](https://metalmind.app/support) — cifras de memoria y solución de problemas.',
          '[MetalMind en la Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — versión 1.4, precio y etiqueta de privacidad.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de MLX Studio](/es/power-local-llm/mlx-studio-review) — una app gratuita para Mac con motor MLX propio y API local.',
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de chat de escritorio con explorador de modelos y modo servidor.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat sin conexión de código abierto.',
          '[Reseña de Unsloth](/es/power-local-llm/unsloth-review) — un kit de ajuste fino de código abierto.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Avis MetalMind : sa politique dit que l’API n’exige aucune clé',
    seoTitle: 'Avis MetalMind : selon sa politique, API sans clé',
    intro: 'MetalMind est une application Mac gratuite qui, selon son éditeur, discute avec des modèles locaux et entraîne un petit modèle sur vos propres exemples. Cet avis reprend son site, sa politique de confidentialité, ses conditions et sa fiche Mac App Store, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'MetalMind est une application Mac gratuite de chat local et d’entraînement LoRA, mais sa politique dit que la v1.4 sert l’API au réseau sans clé.',
    twitterDescription: 'MetalMind est une application Mac gratuite de chat local et d’entraînement LoRA. La version 1.4 sert son API à votre réseau sans clé, selon sa politique.',
    audience: 'Les personnes équipées d’un Mac Apple Silicon qui veulent savoir ce que fait MetalMind, ce qu’il coûte, quel comportement réseau décrivent ses propres pages et ce que les sources laissent ouvert.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis MetalMind',
    targetKeywords: [
      'avis metalmind',
      'metalmind application mac',
      'metalmind local ai engine',
      'metalmind entraînement lora',
      'metalmind api réseau',
      'confidentialité metalmind',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind (version 1.4, publiée le 6 décembre 2026) est une application Mac gratuite pour Apple Silicon qui, selon son éditeur, discute avec des modèles locaux et entraîne un petit modèle sur vos exemples ; sa politique de confidentialité indique que la version 1.4 sert l’API locale aux autres appareils de votre réseau sans clé.** Le texte de l’App Store dit que le serveur n’écoute que sur ce Mac ; lisez les deux avant d’activer le serveur.',
    quickAnswerTop: {
      fr: {
        question: 'L’API locale de MetalMind est-elle accessible depuis d’autres appareils ?',
        answer: 'Selon la politique de confidentialité (mise à jour le 25 décembre 2026), le serveur de la version 1.4 accepte les connexions d’autres appareils du réseau et ne demande aucune clé. La même politique indique que la version 1.5, pas encore sortie, limitera l’accès à votre Mac, et l’éditeur dit que vous pouvez arrêter le serveur depuis la barre latérale.',
        bullets: [
          'La description de l’App Store dit « the server listens only on this Mac », ce qui contredit la politique.',
          'L’application est gratuite, sans compte, abonnement ni achat intégré, selon l’éditeur.',
          'Elle exige macOS 26 ou plus récent et un Mac Apple Silicon ; les Mac Intel ne sont pas pris en charge.',
          'PromptQuorum n’a pas testé le serveur.',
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
        label: 'Avant d’installer MetalMind',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MetalMind ?',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind est une application Mac native qui discute avec des modèles MLX locaux, entraîne de petits modèles avec LoRA et propose une API locale compatible OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis le Mac App Store, choisissez un modèle adapté à votre mémoire, puis discutez, interrogez des documents ou entraînez un modèle avec quelques exemples ; l’API permet à des éditeurs comme Cursor ou VS Code d’utiliser les mêmes modèles.',
          },
        ],
        items: [
          'Maintenance : la version 1.4 est sortie le 6 décembre 2026 d’après l’App Store, après la 1.0 du 30 septembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : gratuit ; la version 1.4 a rendu l’entraînement et les modèles personnalisés gratuits pour tous, selon les notes de version.',
          'Plateformes : macOS 26 ou plus récent, Apple Silicon uniquement ; le téléchargement pèse 17.2 Mo et les modèles sont récupérés séparément.',
          'Éditeur : la politique de confidentialité nomme un développeur indépendant comme éditeur en République tchèque.',
          'Base : site, politique de confidentialité, conditions, page d’assistance et fiche App Store, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré MetalMind. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MetalMind',
        content: '**MetalMind est gratuit, mais vérifiez le comportement réseau de son API locale et les limites de l’entraînement avant de vous y fier.**',
        items: [
          'Ce que le texte de la boutique ne met pas en avant : la [politique de confidentialité](https://metalmind.app/privacy) indique que dans la version 1.4 d’autres appareils du réseau peuvent utiliser l’API tant que le serveur tourne, sans clé, et que la version 1.5, pas encore sortie, limite l’accès à ce Mac.',
          'Limite connue : selon le [site de l’éditeur](https://metalmind.app), l’entraînement enseigne « how to answer, not what is true » ; il convient donc au ton, à un format fixe ou à un rôle ; selon sa page d’assistance, la mémoire nécessaire augmente avec la taille du modèle, environ 5 Go de mémoire unifiée libre pour un modèle 8B en 4 bits.',
          'À surveiller : aucun dépôt de code public n’a été trouvé, les [conditions d’utilisation](https://metalmind.app/terms) n’accordent qu’une licence d’utilisation d’une copie, chaque modèle téléchargé a sa propre licence, et la politique mentionne des téléchargements de modèles depuis Hugging Face et une vérification quotidienne des mises à jour.',
          'Alternatives : [MLX Studio](/fr/power-local-llm/mlx-studio-review), [LM Studio](/fr/power-local-llm/lm-studio-review) ou [Jan](/fr/power-local-llm/jan-review).',
          'Ce que cette page apporte : le conflit entre le texte de la boutique et la politique, ainsi que prérequis et limites au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé MetalMind.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'Qu’est-ce que MetalMind ?',
        content: [
          '**MetalMind est une application macOS native pour Apple Silicon qui, selon son éditeur, exécute des modèles MLX ouverts sur votre Mac, permet de discuter et de dicter, et inclut un assistant guidé qui affine un petit modèle avec LoRA à partir de quelques exemples.** Le site ajoute des questions sur des PDF, fichiers Word et enregistrements, des modifications de fichiers et des événements de calendrier proposés qui ne s’appliquent qu’après votre confirmation, la lecture à voix haute en anglais, un inspecteur de performances et une API locale compatible OpenAI pour des éditeurs comme Cursor, VS Code et Zed.',
          'L’application est publiée par un développeur indépendant sur [metalmind.app](https://metalmind.app) et sur le Mac App Store, où elle figure dans Outils de développement. Aucun dépôt de code public n’a été trouvé, et la fiche n’est qu’en anglais.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**MetalMind s’installe depuis le Mac App Store.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, macOS 26 ou plus récent)',
            'Comment l’obtenir': '[MetalMind sur le Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[metalmind.app](https://metalmind.app)',
          },
          {
            Option: 'Assistance',
            'Comment l’obtenir': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Comment l’obtenir': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'Version examinée : 1.4, publiée le 6 décembre 2026 d’après la date de version de l’App Store, dernière mise à jour du projet au moment de la vérification. Le téléchargement pèse 17.2 Mo ; les modèles se téléchargent à part, d’environ 280 Mo à plusieurs dizaines de gigaoctets. L’application est gratuite et sans achat intégré. PromptQuorum n’a ni installé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**MetalMind exige macOS 26 et Apple Silicon ; les sources donnent un chiffre de mémoire pour le chat et aucun pour l’entraînement.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'macOS 26.0 ou plus récent',
          },
          {
            'Élément': 'Processeur',
            'Ce que disent les sources': 'Apple Silicon ; les Mac Intel ne sont pas pris en charge',
          },
          {
            'Élément': 'Mémoire pour le chat',
            'Ce que disent les sources': 'Environ 5 Go de mémoire unifiée libre pour un modèle 8B en 4 bits, plus la part nécessaire à macOS',
          },
          {
            'Élément': 'Mémoire pour l’entraînement',
            'Ce que disent les sources': '« Considerably more » que pour discuter avec le même modèle ; aucun chiffre',
          },
          {
            'Élément': 'Téléchargement des modèles',
            'Ce que disent les sources': 'Depuis Hugging Face ; le premier téléchargement exige une connexion',
          },
          {
            'Élément': 'Langue',
            'Ce que disent les sources': 'Fiche en anglais',
          },
        ],
        note: 'Aucune RAM minimale n’est publiée pour l’application elle-même ; la vitesse sur votre Mac est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient des pages de l’éditeur ou du texte de l’App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Assistant d’entraînement.** Un parcours guidé de réglage LoRA avec des exemples saisis ou importés, des exemples supplémentaires générés, un contrôle des doublons et contradictions, une comparaison de versions et un export vers mlx-lm.',
          '**Chat local.** Des modèles MLX ouverts de Hugging Face et le modèle Apple Intelligence pour le chat, en niveaux simples : Fast, Balanced et Smartest.',
          '**Documents et voix.** Questions sur des PDF, fichiers Word et enregistrements, dictée locale et lecture à voix haute en anglais.',
          '**Actions confirmées.** Modifications de fichiers sous forme de diffs, événements de calendrier et raccourcis qui ne s’appliquent qu’après votre confirmation.',
          '**API locale.** Un serveur compatible OpenAI, par défaut sur le port 8080 ; les modèles entraînés apparaissent comme modèles personnalisés.',
          '**Limites.** Les modèles entraînés ne font que répondre et ne peuvent pas utiliser d’outils, et le modèle Apple Intelligence ne peut être ni entraîné ni servi par l’API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, MetalMind garde sur votre Mac les conversations, les poids des modèles, les adaptateurs entraînés et les réglages, et l’application n’a ni analyse ni bibliothèque de rapports de plantage.** La politique nomme deux connexions sortantes : Hugging Face quand vous cherchez, téléchargez un modèle ou utilisez pour la première fois la dictée ou la lecture à voix haute, et une requête de mise à jour d’Apple une fois par jour qui ne porte que l’identifiant du bundle.',
          'La politique indique aussi que dans la version 1.4 le serveur d’API accepte les connexions d’autres appareils du réseau et ne demande pas de clé, et que la version 1.5 le limitera à votre Mac. La description de l’App Store dit que le serveur n’écoute que sur ce Mac. La politique a été mise à jour le 25 décembre 2026, après la sortie de la version 1.4.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau ni testé le serveur.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’un Mac Apple Silicon** qui veulent une application gratuite de chat local et un moyen guidé d’affiner un petit modèle.',
          '**Les développeurs** qui veulent un point d’accès local compatible OpenAI pour leur éditeur et comprennent le réglage réseau.',
          '**Les personnes ayant un style d’écriture répétable ou un format de sortie fixe** qu’un petit modèle entraîné pourrait apprendre, selon l’éditeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Le chiffre de vitesse de l’éditeur (68.0 jetons par seconde pour un modèle 0.5B sur un M4) n’a pas été reproduit.',
          '**Exposition réseau.** Quelle version fournit quel comportement n’a pas été testé.',
          '**Licence.** Les conditions accordent une licence d’utilisation d’une copie et ne mentionnent pas le code source.',
          '**Mémoire d’entraînement.** Aucun minimum d’entraînement n’est publié.',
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
            Application: '[MLX Studio](/fr/power-local-llm/mlx-studio-review)',
            Plateformes: 'Mac (Apple Silicon)',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Application Mac avec son propre moteur MLX, génération d’images et serveur d’API local',
          },
          {
            Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'Application de chat de bureau avec navigateur de modèles et mode serveur',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (variante)',
            'Différence clé': 'Application de chat hors ligne open source',
          },
          {
            Application: '[Unsloth](/fr/power-local-llm/unsloth-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0 et AGPL-3.0',
            'Différence clé': 'Boîte à outils de fine-tuning open source, installation plus lourde',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à MetalMind.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MetalMind est-il gratuit ?',
            a: 'Oui, selon l’éditeur : l’App Store l’indique gratuit et sans achat intégré, et les notes de la version 1.4 disent que tout ce qui relevait de MetalMind Pro, entraînement compris, est désormais gratuit.',
          },
          {
            q: 'MetalMind fonctionne-t-il hors ligne ?',
            a: 'L’éditeur dit que le chat fonctionne hors ligne avec des modèles locaux, mais les téléchargements de modèles et la première utilisation de la dictée ou de la lecture à voix haute contactent Hugging Face. PromptQuorum ne l’a pas testé hors ligne.',
          },
          {
            q: 'MetalMind peut-il enseigner de nouveaux faits à un modèle ?',
            a: 'Pas selon l’éditeur : l’entraînement enseigne comment répondre, pas ce qui est vrai ; les faits doivent venir de documents joints dans le chat.',
          },
          {
            q: 'Qui édite MetalMind ?',
            a: 'La politique de confidentialité et les conditions nomment un développeur indépendant comme éditeur en République tchèque, et les conditions désignent le droit tchèque.',
          },
          {
            q: 'Quelle est la dernière version de MetalMind ?',
            a: 'Le Mac App Store affiche la version 1.4, publiée le 6 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MetalMind réunit, selon son éditeur, chat local, documents, dictée, actions confirmées, un assistant guidé d’entraînement LoRA et une API locale compatible OpenAI dans une petite application Mac gratuite. En contrepartie, sa politique de confidentialité dit que la version 1.4 ouvre l’API à votre réseau sans clé alors que le texte de la boutique dit autre chose, elle exige macOS 26 et Apple Silicon, aucun dépôt de code public n’a été trouvé, et aucune de ses affirmations de vitesse ou de confidentialité n’a été testée ici. Si vous utilisez l’API, vérifiez d’abord le réglage du serveur et votre réseau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de MetalMind](https://metalmind.app) — fonctions, prérequis et limites de l’entraînement, vérifié le 26 décembre 2026.',
          '[Politique de confidentialité de MetalMind](https://metalmind.app/privacy) — flux de données et comportement réseau de la version 1.4, mise à jour le 25 décembre 2026.',
          '[Conditions d’utilisation de MetalMind](https://metalmind.app/terms) — licence, modèles tiers et droit applicable.',
          '[Assistance MetalMind](https://metalmind.app/support) — chiffres de mémoire et dépannage.',
          '[MetalMind sur le Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — version 1.4, prix et étiquette de confidentialité.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur MLX Studio](/fr/power-local-llm/mlx-studio-review) — une application Mac gratuite avec moteur MLX propre et API locale.',
          '[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une application de chat de bureau avec navigateur de modèles et mode serveur.',
          '[Avis sur Jan](/fr/power-local-llm/jan-review) — une application de chat hors ligne open source.',
          '[Avis sur Unsloth](/fr/power-local-llm/unsloth-review) — une boîte à outils de fine-tuning open source.',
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
    theme: 'Easiest Desktop Apps',
    title: 'MetalMindレビュー：ポリシーによるとAPIはキー不要',
    seoTitle: 'MetalMindレビュー：v1.4のAPIはキー不要とポリシーに記載',
    intro: 'MetalMindは無料のMacアプリで、開発元によるとローカルモデルとチャットし、自分の例で小さなモデルを学習させます。本レビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、Mac App Storeの掲載内容に基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'MetalMindはローカルチャットとLoRA学習ができる無料Macアプリですが、ポリシーによるとバージョン1.4はAPIをキーなしでネットワークに公開します。',
    twitterDescription: 'MetalMindはローカルチャットとLoRA学習ができる無料Macアプリ。ポリシーによるとv1.4のAPIはキーなしでネットワークに公開されます。',
    audience: 'Apple SiliconのMacを使い、MetalMindが何をするか、費用、公式ページが述べるネットワーク動作、情報源が未確認のまま残す点を知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MetalMind レビュー',
    targetKeywords: [
      'metalmind レビュー',
      'metalmind mac アプリ',
      'metalmind local ai engine',
      'metalmind lora 学習',
      'metalmind api ネットワーク',
      'metalmind プライバシー',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind（バージョン1.4、2026年12月6日公開）はApple Silicon向けの無料Macアプリで、開発元によるとローカルモデルとチャットし、自分の例で小さなモデルを学習させます。プライバシーポリシーによると、バージョン1.4はローカルAPIをキーなしでネットワーク上の他の端末に提供します。** App Storeの説明は「このMacでのみ待ち受ける」としているため、サーバーを有効にする前に両方を読んでください。',
    quickAnswerTop: {
      ja: {
        question: 'MetalMindのローカルAPIは他の端末からアクセスできますか？',
        answer: 'プライバシーポリシー（2026年12月25日更新）によると、バージョン1.4のサーバーはネットワーク上の他の端末からの接続を受け付け、キーを求めません。同ポリシーは、未公開のバージョン1.5でアクセスをこのMacに限定するとしており、開発元はサイドバーからサーバーを停止できると述べています。',
        bullets: [
          'App Storeの説明は「the server listens only on this Mac」とあり、ポリシーと食い違っています。',
          '開発元によると、アプリは無料で、アカウント、サブスクリプション、アプリ内課金はありません。',
          'macOS 26以降とApple SiliconのMacが必要で、Intel Macは非対応です。',
          'PromptQuorumはサーバーをテストしていません。',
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
        label: 'MetalMindをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MetalMindとは',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMindはローカルのMLXモデルとチャットし、LoRAで小さなモデルを学習させ、OpenAI互換のローカルAPIを提供するネイティブMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'Mac App Storeからインストールし、メモリに合うモデルを選んで、チャット、書類への質問、少数の例でのモデル学習を行います。APIを使うと、CursorやVS Codeなどのエディタが同じモデルを使えます。',
          },
        ],
        items: [
          '保守状況：バージョン1.4はApp Storeによると2026年12月6日に公開され、1.0は9月30日でした。更新停止の警告は該当しません。',
          '料金：無料。リリースノートによると、バージョン1.4で学習とカスタムモデルが全員に無料になりました。',
          '対応環境：macOS 26以降、Apple Siliconのみ。ダウンロードは17.2MBで、モデルは別途取得します。',
          '開発元：プライバシーポリシーは、チェコ共和国の個人開発者を発行者としています。',
          '根拠：公式サイト、プライバシーポリシー、利用規約、サポートページ、App Storeの掲載内容（2026年12月26日確認）。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMetalMindをインストール・実行・計測していません。以下の速度・品質・プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MetalMindをインストールする前に',
        content: '**MetalMindは無料ですが、頼る前にローカルAPIのネットワーク動作と学習の制限を確認してください。**',
        items: [
          'ストアの説明が前面に出していない点：[プライバシーポリシー](https://metalmind.app/privacy)によると、バージョン1.4ではサーバーの稼働中、ネットワーク上の他の端末がキーなしでAPIを使えます。未公開のバージョン1.5でアクセスはこのMacに限定されます。',
          '既知の制限：[開発元のサイト](https://metalmind.app)によると、学習が教えるのは「how to answer, not what is true」であり、口調、決まった形式、役割に向いています。サポートページによると、必要なメモリはモデルの大きさに応じて増え、4ビットの8Bモデルで空きユニファイドメモリ約5GBです。',
          '注意点：公開ソースリポジトリは見つかっておらず、[利用規約](https://metalmind.app/terms)は1部のコピーを使うライセンスのみを与え、ダウンロードした各モデルには独自のライセンスがあります。ポリシーはHugging Faceからのモデル取得と1日1回の更新確認を挙げています。',
          '代替候補：[MLX Studio](/ja/power-local-llm/mlx-studio-review)、[LM Studio](/ja/power-local-llm/lm-studio-review)、[Jan](/ja/power-local-llm/jan-review)。',
          'このページで分かること：ストアの説明とポリシーの食い違い、必要環境と制限を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認しました。PromptQuorumはMetalMindをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'MetalMindとは',
        content: [
          '**MetalMindはApple Silicon向けのネイティブmacOSアプリで、開発元によるとオープンなMLXモデルをMac上で実行し、チャットと音声入力に対応し、少数の例から小さなモデルをLoRAで微調整するガイド付きウィザードを備えます。** 公式サイトにはさらに、PDF・Wordファイル・録音への質問、確認後にのみ適用されるファイル編集とカレンダー予定の提案、英語の読み上げ、パフォーマンスインスペクタ、Cursor・VS Code・Zedなどのエディタ向けのOpenAI互換ローカルAPIが挙げられています。',
          'アプリは[metalmind.app](https://metalmind.app)とMac App Storeで個人開発者が公開しており、カテゴリは開発者ツールです。公開ソースリポジトリは見つかっておらず、掲載内容は英語のみです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MetalMindはMac App Storeからインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac（Apple Silicon、macOS 26以降）',
            '入手方法': '[Mac App StoreのMetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[metalmind.app](https://metalmind.app)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: '確認したバージョン：1.4。App Storeのバージョン日付によると2026年12月6日に公開されており、確認時点での最新のアップストリーム更新です。ダウンロードは17.2MBで、モデルは約280MBから数十GBまで別途ダウンロードします。アプリは無料でアプリ内課金はありません。PromptQuorumはアプリをインストールも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**MetalMindにはmacOS 26とApple Siliconが必要で、情報源にはチャット用のメモリ目安が1つあり、学習用はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'macOS 26.0以降',
          },
          {
            '項目': 'プロセッサ',
            '情報源の記載': 'Apple Silicon。Intel Macは非対応',
          },
          {
            '項目': 'チャット用メモリ',
            '情報源の記載': '4ビットの8Bモデルで空きユニファイドメモリ約5GB、加えてmacOSが使う分',
          },
          {
            '項目': '学習用メモリ',
            '情報源の記載': '同じモデルでのチャットより「considerably more」。数値の記載なし',
          },
          {
            '項目': 'モデルのダウンロード',
            '情報源の記載': 'Hugging Faceから。最初のダウンロードには接続が必要',
          },
          {
            '項目': '言語',
            '情報源の記載': '掲載は英語',
          },
        ],
        note: 'アプリ自体の最小RAMは公開されていないため、お使いのMacでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のページまたはApp Storeの説明にある内容で、テストはしていません。**',
        ],
        items: [
          '**学習ウィザード。** 入力またはインポートした例、生成された追加例、重複と矛盾のチェック、バージョン比較、mlx-lmへのエクスポートを備えた、ガイド付きLoRA微調整。',
          '**ローカルチャット。** Hugging FaceのオープンなMLXモデルとApple Intelligenceモデルをチャットで利用でき、Fast、Balanced、Smartestの分かりやすい段階で選べます。',
          '**書類と音声。** PDF・Wordファイル・録音への質問、ローカルの音声入力、英語の読み上げ。',
          '**確認付きアクション。** ファイル編集（差分）、カレンダー予定、ショートカットは、確認後にのみ適用されます。',
          '**ローカルAPI。** 既定でポート8080のOpenAI互換サーバー。学習したモデルはカスタムモデルとして表示されます。',
          '**制限。** 学習したモデルは回答するだけでツールは使えず、Apple Intelligenceモデルは学習もAPI経由の提供もできません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、MetalMindは会話、モデルの重み、学習したアダプター、設定をMac上に保持し、アプリには分析機能もクラッシュレポート用ライブラリもありません。** ポリシーが挙げる外部への接続は2つで、検索・モデルのダウンロード・音声入力や読み上げの初回利用時のHugging Faceと、バンドル識別子だけを含む1日1回のAppleの更新確認です。',
          'ポリシーはまた、バージョン1.4ではAPIサーバーがネットワーク上の他の端末からの接続を受け付けてキーを求めず、バージョン1.5でこのMacに限定すると述べています。App Storeの説明は、サーバーはこのMacでのみ待ち受けるとしています。ポリシーの更新は2026年12月25日で、1.4のリリース後です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べておらず、サーバーもテストしていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple SiliconのMacを使う人**で、ローカルチャット用の無料アプリと、小さなモデルを微調整するガイド付きの方法がほしい人。',
          '**開発者**で、エディタ向けのOpenAI互換ローカルエンドポイントがほしく、ネットワーク設定を理解している人。',
          '**繰り返し使う文体や決まった出力形式**があり、開発元によれば小さな学習済みモデルが覚えられる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 開発元の速度値（M4で0.5Bモデルが毎秒68.0トークン）は再現していません。',
          '**ネットワーク公開。** どのバージョンがどの動作で配布されるかはテストしていません。',
          '**ライセンス。** 利用規約は1部のコピーを使うライセンスを与えるとし、ソースコードには触れていません。',
          '**学習時のメモリ。** 学習の最小要件は公開されていません。',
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
            'アプリ': '[MLX Studio](/ja/power-local-llm/mlx-studio-review)',
            '対応環境': 'Mac（Apple Silicon）',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': '独自のMLXエンジン、画像生成、ローカルAPIサーバーを備えたMacアプリ',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／プロプライエタリ',
            '主な違い': 'モデルブラウザとサーバーモードを備えたデスクトップチャットアプリ',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0（派生）',
            '主な違い': 'オープンソースのオフラインチャットアプリ',
          },
          {
            'アプリ': '[Unsloth](/ja/power-local-llm/unsloth-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0とAGPL-3.0',
            '主な違い': 'セットアップが重めのオープンソース微調整ツールキット',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応環境は各アプリの掲載ページで確認してください。MetalMindとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MetalMindは無料ですか？',
            a: '開発元によると無料です。App Storeでは無料でアプリ内課金なしと表示され、バージョン1.4のリリースノートは、以前MetalMind Proだったもの（学習を含む）がすべて無料になったと述べています。',
          },
          {
            q: 'MetalMindはオフラインで使えますか？',
            a: '開発元は、ローカルモデルでのチャットはオフラインで動くとしていますが、モデルのダウンロードと音声入力・読み上げの初回利用はHugging Faceに接続します。オフラインでの動作はPromptQuorumでは確認していません。',
          },
          {
            q: 'MetalMindでモデルに新しい事実を覚えさせられますか？',
            a: '開発元によると覚えさせられません。学習が教えるのは答え方であり何が正しいかではないため、事実はチャットに添付した書類から与えます。',
          },
          {
            q: 'MetalMindを作っているのは誰ですか？',
            a: 'プライバシーポリシーと利用規約は、チェコ共和国の個人開発者を発行者とし、利用規約はチェコ法を準拠法としています。',
          },
          {
            q: 'MetalMindの最新バージョンは？',
            a: 'Mac App Storeに掲載されているのはバージョン1.4で、2026年12月6日に公開されました。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: '開発元によると、MetalMindはローカルチャット、書類、音声入力、確認付きアクション、ガイド付きLoRA学習ウィザード、OpenAI互換のローカルAPIを小さな無料Macアプリにまとめています。一方で、ストアの説明とは異なり、プライバシーポリシーはバージョン1.4がAPIをキーなしでネットワークに公開するとし、macOS 26とApple Siliconが必要で、公開ソースリポジトリは見つかっておらず、速度やプライバシーの主張もここではテストしていません。APIを使う場合は、先にサーバー設定とネットワークを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[MetalMind公式サイト](https://metalmind.app) — 機能、必要環境、学習の制限（2026年12月26日確認）。',
          '[MetalMindのプライバシーポリシー](https://metalmind.app/privacy) — データの流れとバージョン1.4のネットワーク動作（2026年12月25日更新）。',
          '[MetalMindの利用規約](https://metalmind.app/terms) — ライセンス、第三者モデル、準拠法。',
          '[MetalMindサポート](https://metalmind.app/support) — メモリの目安とトラブルシューティング。',
          '[Mac App StoreのMetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — バージョン1.4、価格、プライバシーラベル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[MLX Studioレビュー](/ja/power-local-llm/mlx-studio-review) — 独自のMLXエンジンとローカルAPIを持つ無料Macアプリ。',
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザとサーバーモードを備えたデスクトップチャットアプリ。',
          '[Janレビュー](/ja/power-local-llm/jan-review) — オープンソースのオフラインチャットアプリ。',
          '[Unslothレビュー](/ja/power-local-llm/unsloth-review) — オープンソースの微調整ツールキット。',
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
    theme: 'Easiest Desktop Apps',
    title: 'Review do MetalMind: a política diz que a API dispensa chave',
    seoTitle: 'Review do MetalMind: segundo a política, API sem chave',
    intro: 'O MetalMind é um app gratuito para Mac que, segundo o desenvolvedor, conversa com modelos locais e treina um modelo pequeno com os seus próprios exemplos. Este review reflete o site, a política de privacidade, os termos e a página da Mac App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O MetalMind é um app gratuito para Mac de chat local e treino LoRA, mas a política diz que a versão 1.4 serve a API à sua rede sem chave de acesso.',
    twitterDescription: 'O MetalMind é um app gratuito para Mac de chat local e treino LoRA. A versão 1.4 serve a API à sua rede sem chave, segundo a política.',
    audience: 'Pessoas com um Mac com Apple Silicon que querem saber o que o MetalMind faz, quanto custa, que comportamento de rede as próprias páginas descrevem e o que as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'review do MetalMind',
    targetKeywords: [
      'review metalmind',
      'app metalmind mac',
      'metalmind local ai engine',
      'metalmind treino lora',
      'metalmind api rede',
      'privacidade metalmind',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O MetalMind (versão 1.4, lançada em 6 de dezembro de 2026) é um app gratuito para Mac com Apple Silicon que, segundo o desenvolvedor, conversa com modelos locais e treina um modelo pequeno com os seus exemplos; a política de privacidade diz que a versão 1.4 serve a API local a outros dispositivos da sua rede sem chave.** O texto da App Store diz que o servidor escuta só neste Mac; leia os dois antes de ligar o servidor.',
    quickAnswerTop: {
      pt: {
        question: 'A API local do MetalMind é acessível de outros dispositivos?',
        answer: 'Segundo a política de privacidade (atualizada em 25 de dezembro de 2026), na versão 1.4 o servidor aceita conexões de outros dispositivos da rede e não pede chave. A mesma política diz que a versão 1.5, ainda não lançada, vai limitar o acesso ao seu Mac, e o desenvolvedor diz que você pode parar o servidor pela barra lateral.',
        bullets: [
          'A descrição da App Store diz «the server listens only on this Mac», o que contradiz a política.',
          'O app é gratuito, sem conta, assinatura nem compras dentro do app, segundo o desenvolvedor.',
          'Exige macOS 26 ou superior e um Mac com Apple Silicon; Macs Intel não são compatíveis.',
          'A PromptQuorum não testou o servidor.',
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
        label: 'Antes de instalar o MetalMind',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MetalMind?',
        anchor: 'what-is-metalmind',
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
            text: 'O MetalMind é um app nativo para Mac que conversa com modelos MLX locais, treina modelos pequenos com LoRA e oferece uma API local compatível com a OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela Mac App Store, escolhe um modelo adequado à sua memória e conversa, pergunta sobre documentos ou treina um modelo com poucos exemplos; a API permite que editores como Cursor ou VS Code usem os mesmos modelos.',
          },
        ],
        items: [
          'Manutenção: a versão 1.4 saiu em 6 de dezembro de 2026 segundo a App Store, depois da 1.0 de 30 de setembro; não vale aviso de projeto abandonado.',
          'Preço: grátis; a versão 1.4 tornou o treino e os modelos próprios gratuitos para todos, segundo as notas de versão.',
          'Plataformas: macOS 26 ou superior só em Apple Silicon; o download tem 17.2 MB e os modelos são baixados à parte.',
          'Desenvolvedor: a política de privacidade cita um desenvolvedor individual como publicador na República Tcheca.',
          'Base: site, política de privacidade, termos, página de suporte e página da App Store, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o MetalMind. As afirmações de velocidade, qualidade e privacidade abaixo são as do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MetalMind',
        content: '**O MetalMind é grátis, mas confira o comportamento de rede da API local e os limites do treino antes de depender dele.**',
        items: [
          'O que o texto da loja não destaca: a [política de privacidade](https://metalmind.app/privacy) diz que na versão 1.4 outros dispositivos da rede podem usar a API enquanto o servidor roda, sem chave, e que a versão 1.5, ainda não lançada, limita o acesso a este Mac.',
          'Limite conhecido: segundo o [site do desenvolvedor](https://metalmind.app), o treino ensina «how to answer, not what is true», então serve para tom, formato fixo ou papel; segundo a página de suporte, a memória necessária cresce com o tamanho do modelo, cerca de 5 GB de memória unificada livre para um modelo 8B de 4 bits.',
          'Cuidado: não se encontrou repositório público de código, os [termos de uso](https://metalmind.app/terms) concedem apenas uma licença para usar uma cópia, cada modelo baixado tem a própria licença, e a política cita downloads de modelos do Hugging Face e uma verificação diária de atualizações.',
          'Alternativas: [MLX Studio](/pt/power-local-llm/mlx-studio-review), [LM Studio](/pt/power-local-llm/lm-studio-review) ou [Jan](/pt/power-local-llm/jan-review).',
          'O que esta página acrescenta: o conflito entre o texto da loja e a política, além de requisitos e limites reunidos num só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o MetalMind.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'O que é o MetalMind?',
        content: [
          '**O MetalMind é um app nativo de macOS para Apple Silicon que, segundo o desenvolvedor, executa modelos MLX abertos no seu Mac, permite conversar e ditar e inclui um assistente guiado que ajusta um modelo pequeno com LoRA a partir de poucos exemplos.** O site acrescenta perguntas sobre PDFs, arquivos Word e gravações, edições de arquivos e eventos de calendário propostos que só valem após a sua confirmação, leitura em voz alta em inglês, um inspetor de desempenho e uma API local compatível com a OpenAI para editores como Cursor, VS Code e Zed.',
          'O app é publicado por um desenvolvedor individual em [metalmind.app](https://metalmind.app) e na Mac App Store, onde aparece em Ferramentas de desenvolvedor. Não se encontrou repositório público de código e a página só existe em inglês.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O MetalMind é instalado pela Mac App Store.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac (Apple Silicon, macOS 26 ou superior)',
            'Como obter': '[MetalMind na Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[metalmind.app](https://metalmind.app)',
          },
          {
            'Opção': 'Suporte',
            'Como obter': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'Versão analisada: 1.4, lançada em 6 de dezembro de 2026 segundo a data de versão da App Store, a atualização mais recente do projeto no momento da verificação. O download tem 17.2 MB; os modelos são baixados à parte, de cerca de 280 MB a dezenas de gigabytes. O app é gratuito e sem compras dentro do app. A PromptQuorum não instalou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O MetalMind precisa de macOS 26 e Apple Silicon; as fontes dão um número de memória para o chat e nenhum para o treino.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'macOS 26.0 ou superior',
          },
          {
            Item: 'Processador',
            'O que as fontes dizem': 'Apple Silicon; Macs Intel não são compatíveis',
          },
          {
            Item: 'Memória para o chat',
            'O que as fontes dizem': 'Cerca de 5 GB de memória unificada livre para um modelo 8B de 4 bits, mais a parte de que o macOS precisa',
          },
          {
            Item: 'Memória para o treino',
            'O que as fontes dizem': '«Considerably more» do que para conversar com o mesmo modelo; sem número',
          },
          {
            Item: 'Download de modelos',
            'O que as fontes dizem': 'Do Hugging Face; o primeiro download precisa de conexão',
          },
          {
            Item: 'Idioma',
            'O que as fontes dizem': 'Página em inglês',
          },
        ],
        note: 'Não há RAM mínima publicada para o app em si, então a velocidade no seu Mac é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem das páginas do desenvolvedor ou do texto da App Store; nada foi testado.**',
        ],
        items: [
          '**Assistente de treino.** Um fluxo guiado de ajuste com LoRA com exemplos digitados ou importados, exemplos extras gerados, verificação de duplicatas e contradições, comparação de versões e exportação para o mlx-lm.',
          '**Chat local.** Modelos MLX abertos do Hugging Face e o modelo Apple Intelligence para o chat, em níveis simples: Fast, Balanced e Smartest.',
          '**Documentos e voz.** Perguntas sobre PDFs, arquivos Word e gravações, ditado local e leitura em voz alta em inglês.',
          '**Ações confirmadas.** Edições de arquivos como diffs, eventos de calendário e atalhos que só valem após a sua confirmação.',
          '**API local.** Um servidor compatível com a OpenAI, por padrão na porta 8080; os modelos treinados aparecem como modelos próprios.',
          '**Limites.** Modelos treinados só respondem e não usam ferramentas, e o modelo Apple Intelligence não pode ser treinado nem servido pela API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o MetalMind mantém no seu Mac as conversas, os pesos dos modelos, os adaptadores treinados e as configurações, e o app não tem análises nem biblioteca de relatório de falhas.** A política cita duas conexões de saída: o Hugging Face quando você busca, baixa um modelo ou usa pela primeira vez o ditado ou a leitura em voz alta, e uma consulta de atualização da Apple uma vez por dia que leva só o identificador do pacote.',
          'A política também diz que na versão 1.4 o servidor da API aceita conexões de outros dispositivos da rede e não pede chave, e que a versão 1.5 vai limitá-lo ao seu Mac. A descrição da App Store diz que o servidor escuta só neste Mac. A política foi atualizada em 25 de dezembro de 2026, depois do lançamento da 1.4.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem testou o servidor.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem tem um Mac com Apple Silicon** e quer um app gratuito de chat local e um jeito guiado de ajustar um modelo pequeno.',
          '**Desenvolvedores** que querem um endpoint local compatível com a OpenAI para o editor e entendem a configuração de rede.',
          '**Pessoas com estilo de escrita repetível ou formato de saída fixo** que um modelo pequeno treinado poderia aprender, segundo o desenvolvedor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O número de velocidade do desenvolvedor (68.0 tokens por segundo com um modelo de 0.5B em um M4) não foi reproduzido.',
          '**Exposição de rede.** Não se testou qual versão traz cada comportamento.',
          '**Licença.** Os termos concedem uma licença para usar uma cópia e não mencionam código-fonte.',
          '**Memória de treino.** Não há mínimo publicado para o treino.',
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
            App: '[MLX Studio](/pt/power-local-llm/mlx-studio-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'App para Mac com motor MLX próprio, geração de imagens e servidor de API local',
          },
          {
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / proprietária',
            'Diferença principal': 'App de chat para desktop com navegador de modelos e modo servidor',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (variante)',
            'Diferença principal': 'App de chat offline de código aberto',
          },
          {
            App: '[Unsloth](/pt/power-local-llm/unsloth-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0 e AGPL-3.0',
            'Diferença principal': 'Kit de ajuste fino de código aberto com configuração mais pesada',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o MetalMind.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MetalMind é grátis?',
            a: 'Sim, segundo o desenvolvedor: a App Store o lista como grátis e sem compras dentro do app, e as notas da versão 1.4 dizem que tudo o que era MetalMind Pro, incluindo o treino, agora é gratuito.',
          },
          {
            q: 'O MetalMind funciona offline?',
            a: 'O desenvolvedor diz que o chat roda offline com modelos locais, mas downloads de modelos e o primeiro uso do ditado ou da leitura em voz alta contatam o Hugging Face. A PromptQuorum não testou offline.',
          },
          {
            q: 'O MetalMind consegue ensinar fatos novos a um modelo?',
            a: 'Não, segundo o desenvolvedor: o treino ensina como responder, não o que é verdade; os fatos devem vir de documentos anexados no chat.',
          },
          {
            q: 'Quem faz o MetalMind?',
            a: 'A política de privacidade e os termos citam um desenvolvedor individual como publicador na República Tcheca, e os termos citam a lei tcheca.',
          },
          {
            q: 'Qual é a versão mais recente do MetalMind?',
            a: 'A Mac App Store lista a versão 1.4, lançada em 6 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O MetalMind reúne, segundo o desenvolvedor, chat local, documentos, ditado, ações confirmadas, um assistente guiado de treino LoRA e uma API local compatível com a OpenAI em um pequeno app gratuito para Mac. Em contrapartida, a política de privacidade diz que a versão 1.4 abre a API à sua rede sem chave enquanto o texto da loja diz outra coisa, ele exige macOS 26 e Apple Silicon, não se encontrou repositório público de código e nenhuma afirmação de velocidade ou privacidade foi testada aqui. Se você usar a API, confira antes a configuração do servidor e a sua rede.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do MetalMind](https://metalmind.app) — recursos, requisitos e limites do treino, verificado em 26 de dezembro de 2026.',
          '[Política de privacidade do MetalMind](https://metalmind.app/privacy) — fluxo de dados e comportamento de rede da versão 1.4, atualizada em 25 de dezembro de 2026.',
          '[Termos de uso do MetalMind](https://metalmind.app/terms) — licença, modelos de terceiros e lei aplicável.',
          '[Suporte do MetalMind](https://metalmind.app/support) — números de memória e solução de problemas.',
          '[MetalMind na Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — versão 1.4, preço e selo de privacidade.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Review do MLX Studio](/pt/power-local-llm/mlx-studio-review) — um app gratuito para Mac com motor MLX próprio e API local.',
          '[Review do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de chat para desktop com navegador de modelos e modo servidor.',
          '[Review do Jan](/pt/power-local-llm/jan-review) — um app de chat offline de código aberto.',
          '[Review do Unsloth](/pt/power-local-llm/unsloth-review) — um kit de ajuste fino de código aberto.',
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
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة MetalMind: سياسته تقول إن الواجهة البرمجية لا تحتاج مفتاحًا',
    seoTitle: 'مراجعة MetalMind: بحسب سياسته الواجهة البرمجية بلا مفتاح',
    intro: 'MetalMind تطبيق Mac مجاني يحادث، بحسب مطوّره، نماذج محلية ويدرّب نموذجًا صغيرًا على أمثلتك. تعرض هذه المراجعة موقعه وسياسة الخصوصية والشروط وصفحة Mac App Store كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'MetalMind تطبيق Mac مجاني للمحادثة المحلية وتدريب LoRA، لكن سياسة الخصوصية تقول إن الإصدار 1.4 يتيح الواجهة البرمجية لشبكتك دون مفتاح.',
    twitterDescription: 'MetalMind تطبيق Mac مجاني للمحادثة المحلية وتدريب LoRA. بحسب سياسته، يتيح الإصدار 1.4 واجهته البرمجية لشبكتك دون مفتاح.',
    audience: 'أصحاب أجهزة Mac بشرائح Apple silicon الذين يريدون معرفة ما يفعله MetalMind وكلفته وسلوك الشبكة الذي تصفه صفحاته وما تتركه المصادر مفتوحًا.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MetalMind',
    targetKeywords: [
      'مراجعة metalmind',
      'تطبيق metalmind لـ mac',
      'metalmind local ai engine',
      'تدريب lora في metalmind',
      'واجهة metalmind البرمجية والشبكة',
      'خصوصية metalmind',
      'metalmind apple silicon',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind (الإصدار 1.4، صدر في 6 ديسمبر 2026) تطبيق Mac مجاني لشرائح Apple silicon يحادث، بحسب مطوّره، نماذج محلية ويدرّب نموذجًا صغيرًا على أمثلتك؛ وتقول سياسة الخصوصية إن الإصدار 1.4 يتيح الواجهة البرمجية المحلية لأجهزة أخرى على شبكتك دون مفتاح.** ويقول نص App Store إن الخادم يستمع على هذا الـ Mac فقط؛ فاقرأ الاثنين قبل تشغيل الخادم.',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن الوصول إلى الواجهة البرمجية المحلية في MetalMind من أجهزة أخرى؟',
        answer: 'بحسب سياسة الخصوصية (آخر تحديث 25 ديسمبر 2026)، يقبل الخادم في الإصدار 1.4 اتصالات من أجهزة أخرى على الشبكة ولا يطلب مفتاحًا. وتقول السياسة نفسها إن الإصدار 1.5، الذي لم يصدر بعد، سيقصر الوصول على جهاز Mac، ويقول المطوّر إن بإمكانك إيقاف الخادم من الشريط الجانبي.',
        bullets: [
          'يقول وصف App Store «the server listens only on this Mac»، وهو ما يتعارض مع السياسة.',
          'التطبيق مجاني بلا حساب أو اشتراك أو مشتريات داخل التطبيق، بحسب المطوّر.',
          'يتطلب macOS 26 أو أحدث وجهاز Mac بشريحة Apple silicon؛ ولا تُدعم أجهزة Intel.',
          'لم تختبر PromptQuorum الخادم.',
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
        label: 'قبل تثبيت MetalMind',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MetalMind؟',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind تطبيق Mac أصلي يحادث نماذج MLX محلية ويدرّب نماذج صغيرة بتقنية LoRA ويوفّر واجهة برمجية محلية متوافقة مع OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من Mac App Store وتختار نموذجًا يناسب ذاكرتك ثم تحادث أو تسأل عن مستنداتك أو تدرّب نموذجًا بأمثلة قليلة؛ وتتيح الواجهة البرمجية لمحررات مثل Cursor وVS Code استخدام النماذج نفسها.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.4 في 6 ديسمبر 2026 بحسب App Store بعد الإصدار 1.0 في 30 سبتمبر؛ ولا ينطبق تحذير المشروع المتوقف.',
          'السعر: مجاني؛ وجعل الإصدار 1.4 التدريب والنماذج المخصصة مجانية للجميع، بحسب ملاحظات الإصدار.',
          'المنصات: macOS 26 أو أحدث على Apple silicon فقط؛ حجم التنزيل 17.2 MB وتُجلب النماذج بشكل منفصل.',
          'المطوّر: تذكر سياسة الخصوصية مطوّرًا فردًا ناشرًا في جمهورية التشيك.',
          'الأساس: الموقع وسياسة الخصوصية والشروط وصفحة الدعم وصفحة App Store، قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق MetalMind ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من إفادة المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MetalMind',
        content: '**MetalMind مجاني، لكن تحقّق من سلوك الشبكة في واجهته البرمجية المحلية ومن حدود التدريب قبل الاعتماد عليه.**',
        items: [
          'ما لا يبرزه نص المتجر: تقول [سياسة الخصوصية](https://metalmind.app/privacy) إن أجهزة أخرى على شبكتك تستطيع في الإصدار 1.4 استخدام الواجهة البرمجية طالما الخادم يعمل ودون مفتاح، وإن الإصدار 1.5، الذي لم يصدر بعد، يقصر الوصول على هذا الـ Mac.',
          'حد معروف: بحسب [موقع المطوّر](https://metalmind.app) يعلّم التدريب «how to answer, not what is true»، فيناسب النبرة أو الصيغة الثابتة أو الدور؛ وبحسب صفحة الدعم تزداد الذاكرة المطلوبة بحجم النموذج، نحو 5 GB من الذاكرة الموحدة الحرة لنموذج 8B بدقة 4 بت.',
          'احذر: لم يُعثر على مستودع شيفرة عام، وتمنح [شروط الاستخدام](https://metalmind.app/terms) ترخيصًا لاستخدام نسخة واحدة فقط، ولكل نموذج منزَّل ترخيصه، وتذكر السياسة تنزيل النماذج من Hugging Face وفحصًا يوميًا للتحديثات.',
          'البدائل: [MLX Studio](/ar/power-local-llm/mlx-studio-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) أو [Jan](/ar/power-local-llm/jan-review).',
          'ما تضيفه هذه الصفحة: التعارض بين نص المتجر والسياسة، مع المتطلبات والحدود في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق MetalMind ولم تختبره.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'ما هو MetalMind؟',
        content: [
          '**MetalMind تطبيق macOS أصلي لشرائح Apple silicon يشغّل، بحسب مطوّره، نماذج MLX مفتوحة على جهاز Mac، ويتيح المحادثة والإملاء، ويتضمن معالجًا موجَّهًا يضبط نموذجًا صغيرًا بتقنية LoRA انطلاقًا من أمثلة قليلة.** ويضيف الموقع أسئلة عن ملفات PDF وWord والتسجيلات، وتعديلات ملفات وأحداث تقويم مقترحة لا تُطبَّق إلا بعد تأكيدك، وقراءة بصوت عالٍ بالإنجليزية، ومفتشًا للأداء، وواجهة برمجية محلية متوافقة مع OpenAI لمحررات مثل Cursor وVS Code وZed.',
          'ينشر التطبيق مطوّر فرد على [metalmind.app](https://metalmind.app) وفي Mac App Store حيث يُصنَّف ضمن أدوات المطورين. لم يُعثر على مستودع شيفرة عام، والصفحة بالإنجليزية فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت MetalMind من Mac App Store.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac (Apple silicon، macOS 26 أو أحدث)',
            'طريقة الحصول عليه': '[MetalMind في Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[metalmind.app](https://metalmind.app)',
          },
          {
            'الخيار': 'الدعم',
            'طريقة الحصول عليه': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'طريقة الحصول عليه': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: 'الإصدار الذي روجع: 1.4، صدر في 6 ديسمبر 2026 بحسب تاريخ الإصدار في App Store، وهو أحدث تحديث للمشروع وقت الفحص. حجم التنزيل 17.2 MB، وتُنزَّل النماذج بشكل منفصل من نحو 280 MB إلى عشرات الغيغابايت. التطبيق مجاني دون مشتريات داخل التطبيق. لم تثبّت PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج MetalMind إلى macOS 26 وApple silicon؛ وتذكر المصادر رقمًا واحدًا لذاكرة المحادثة ولا رقمًا للتدريب.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS 26.0 أو أحدث',
          },
          {
            'البند': 'المعالج',
            'ما تقوله المصادر': 'Apple silicon؛ ولا تُدعم أجهزة Intel',
          },
          {
            'البند': 'ذاكرة المحادثة',
            'ما تقوله المصادر': 'نحو 5 GB من الذاكرة الموحدة الحرة لنموذج 8B بدقة 4 بت، إضافة إلى حصة macOS',
          },
          {
            'البند': 'ذاكرة التدريب',
            'ما تقوله المصادر': '«Considerably more» من المحادثة بالنموذج نفسه؛ دون رقم',
          },
          {
            'البند': 'تنزيل النماذج',
            'ما تقوله المصادر': 'من Hugging Face؛ ويحتاج أول تنزيل إلى اتصال',
          },
          {
            'البند': 'اللغة',
            'ما تقوله المصادر': 'الصفحة بالإنجليزية',
          },
        ],
        note: 'لا يُنشر حد أدنى لذاكرة RAM للتطبيق نفسه، لذا فالسرعة على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره صفحات المطوّر أو نص App Store؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**معالج التدريب.** مسار موجَّه لضبط LoRA بأمثلة تكتبها أو تستوردها، وأمثلة إضافية مولَّدة، وفحص للتكرار والتناقض، ومقارنة بين الإصدارات، وتصدير إلى mlx-lm.',
          '**المحادثة المحلية.** نماذج MLX مفتوحة من Hugging Face ونموذج Apple Intelligence للمحادثة، بمستويات مبسطة: Fast وBalanced وSmartest.',
          '**المستندات والصوت.** أسئلة عن ملفات PDF وWord والتسجيلات، وإملاء محلي، وقراءة بصوت عالٍ بالإنجليزية.',
          '**إجراءات مؤكَّدة.** تعديلات الملفات على شكل فروق وأحداث التقويم والاختصارات لا تُطبَّق إلا بعد تأكيدك.',
          '**واجهة برمجية محلية.** خادم متوافق مع OpenAI على المنفذ 8080 افتراضيًا؛ وتظهر النماذج المدرَّبة كنماذج مخصصة.',
          '**الحدود.** النماذج المدرَّبة تجيب فقط ولا تستخدم الأدوات، ولا يمكن تدريب نموذج Apple Intelligence ولا تقديمه عبر الواجهة البرمجية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة خصوصيته، يُبقي MetalMind المحادثات وأوزان النماذج والمحوّلات المدرَّبة والإعدادات على جهاز Mac، ولا يحتوي التطبيق على تحليلات ولا مكتبة للإبلاغ عن الأعطال.** وتذكر السياسة اتصالين صادرين: Hugging Face عند البحث أو تنزيل نموذج أو أول استخدام للإملاء أو القراءة بصوت عالٍ، واستعلام تحديث من Apple مرة يوميًا لا يحمل سوى معرّف الحزمة.',
          'وتقول السياسة أيضًا إن خادم الواجهة البرمجية في الإصدار 1.4 يقبل اتصالات من أجهزة أخرى على الشبكة ولا يطلب مفتاحًا، وإن الإصدار 1.5 سيقصره على جهازك. ويقول وصف App Store إن الخادم يستمع على هذا الـ Mac فقط. حُدِّثت السياسة في 25 ديسمبر 2026، بعد صدور 1.4.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إفادات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولم تختبر الخادم.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب أجهزة Mac بشريحة Apple silicon** الذين يريدون تطبيقًا مجانيًا للمحادثة المحلية وطريقة موجَّهة لضبط نموذج صغير.',
          '**المطورون** الذين يريدون نقطة وصول محلية متوافقة مع OpenAI لمحررهم ويفهمون إعداد الشبكة.',
          '**أصحاب أسلوب كتابة متكرر أو صيغة إخراج ثابتة** يمكن لنموذج صغير مدرَّب أن يتعلمها، بحسب المطوّر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لم يُعَد إنتاج رقم السرعة الذي ذكره المطوّر (68.0 رمزًا في الثانية لنموذج 0.5B على M4).',
          '**انكشاف الشبكة.** لم يُختبر أي الإصدارات يقدّم أي سلوك.',
          '**الترخيص.** تمنح الشروط ترخيصًا لاستخدام نسخة واحدة ولا تذكر الشيفرة المصدرية.',
          '**ذاكرة التدريب.** لا يُنشر حد أدنى للتدريب.',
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
            'التطبيق': '[MLX Studio](/ar/power-local-llm/mlx-studio-review)',
            'المنصات': 'Mac (Apple silicon)',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'تطبيق Mac بمحرك MLX خاص وتوليد صور وخادم واجهة برمجية محلي',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / مملوك',
            'الفرق الرئيسي': 'تطبيق محادثة لسطح المكتب مع متصفح نماذج ووضع خادم',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (نسخة معدّلة)',
            'الفرق الرئيسي': 'تطبيق محادثة دون اتصال مفتوح المصدر',
          },
          {
            'التطبيق': '[Unsloth](/ar/power-local-llm/unsloth-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0 وAGPL-3.0',
            'الفرق الرئيسي': 'عدة ضبط دقيق مفتوحة المصدر بإعداد أثقل',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل MetalMind.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MetalMind مجاني؟',
            a: 'نعم بحسب المطوّر: يدرجه App Store مجانيًا دون مشتريات داخل التطبيق، وتقول ملاحظات الإصدار 1.4 إن كل ما كان في MetalMind Pro، ومنه التدريب، صار مجانيًا.',
          },
          {
            q: 'هل يعمل MetalMind دون اتصال؟',
            a: 'يقول المطوّر إن المحادثة تعمل دون اتصال بنماذج محلية، لكن تنزيل النماذج وأول استخدام للإملاء أو القراءة بصوت عالٍ يتصلان بـ Hugging Face. لم تختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'هل يستطيع MetalMind تعليم نموذج حقائق جديدة؟',
            a: 'ليس بحسب المطوّر: التدريب يعلّم كيفية الإجابة لا ما هو صحيح، فيجب أن تأتي الحقائق من مستندات تُرفق في المحادثة.',
          },
          {
            q: 'من يصنع MetalMind؟',
            a: 'تذكر سياسة الخصوصية وشروط الاستخدام مطوّرًا فردًا ناشرًا في جمهورية التشيك، وتذكر الشروط القانون التشيكي.',
          },
          {
            q: 'ما أحدث إصدار من MetalMind؟',
            a: 'يدرج Mac App Store الإصدار 1.4 الذي صدر في 6 ديسمبر 2026. فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يجمع MetalMind، بحسب مطوّره، المحادثة المحلية والمستندات والإملاء والإجراءات المؤكَّدة ومعالج تدريب LoRA موجَّهًا وواجهة برمجية محلية متوافقة مع OpenAI في تطبيق Mac صغير ومجاني. في المقابل، تقول سياسة الخصوصية إن الإصدار 1.4 يفتح الواجهة البرمجية لشبكتك دون مفتاح بينما يقول نص المتجر خلاف ذلك، ويتطلب macOS 26 وApple silicon، ولم يُعثر على مستودع شيفرة عام، ولم تُختبر هنا أي من ادعاءات السرعة أو الخصوصية. إن كنت ستستخدم الواجهة البرمجية فتحقّق أولًا من إعداد الخادم ومن شبكتك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع MetalMind](https://metalmind.app) — الميزات والمتطلبات وحدود التدريب، فُحصت في 26 ديسمبر 2026.',
          '[سياسة خصوصية MetalMind](https://metalmind.app/privacy) — تدفق البيانات وسلوك الشبكة في الإصدار 1.4، آخر تحديث 25 ديسمبر 2026.',
          '[شروط استخدام MetalMind](https://metalmind.app/terms) — الترخيص والنماذج التابعة لجهات خارجية والقانون الحاكم.',
          '[دعم MetalMind](https://metalmind.app/support) — أرقام الذاكرة واستكشاف الأخطاء.',
          '[MetalMind في Mac App Store](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — الإصدار 1.4 والسعر وبطاقة الخصوصية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة MLX Studio](/ar/power-local-llm/mlx-studio-review) — تطبيق Mac مجاني بمحرك MLX خاص وواجهة برمجية محلية.',
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق محادثة لسطح المكتب مع متصفح نماذج ووضع خادم.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة دون اتصال مفتوح المصدر.',
          '[مراجعة Unsloth](/ar/power-local-llm/unsloth-review) — عدة ضبط دقيق مفتوحة المصدر.',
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
    theme: 'Easiest Desktop Apps',
    title: 'MetalMind 评测：据其政策，API 无需密钥',
    seoTitle: 'MetalMind 评测：据政策，v1.4 API 无需密钥',
    intro: 'MetalMind 是一款免费的 Mac 应用，据开发方称可与本地模型聊天，并用你自己的示例训练小模型。本评测基于 2026 年 12 月 26 日阅读的官网、隐私政策、服务条款和 Mac App Store 页面；PromptQuorum 没有安装或运行该应用。',
    metaDescription: 'MetalMind 是支持本地聊天和 LoRA 训练的免费 Mac 应用，但其隐私政策称 1.4 版会不设密钥地向局域网开放 API，使用前请先了解。',
    twitterDescription: 'MetalMind 是支持本地聊天和 LoRA 训练的免费 Mac 应用。据其政策，1.4 版不设密钥地向局域网开放 API。',
    audience: '使用 Apple 芯片 Mac、想了解 MetalMind 能做什么、费用如何、其自身页面描述了怎样的网络行为，以及来源留下哪些未决问题的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MetalMind 评测',
    targetKeywords: [
      'metalmind 评测',
      'metalmind mac 应用',
      'metalmind local ai engine',
      'metalmind lora 训练',
      'metalmind api 网络',
      'metalmind 隐私',
      'metalmind apple 芯片',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind（版本 1.4，2026 年 12 月 6 日发布）是面向 Apple 芯片的免费 Mac 应用，据开发方称可与本地模型聊天并用你的示例训练小模型；其隐私政策称，1.4 版会不设密钥地向局域网内其他设备提供本地 API。** App Store 的说明称服务器只监听本机；开启服务器前请两者都读一遍。',
    quickAnswerTop: {
      zh: {
        question: '其他设备能访问 MetalMind 的本地 API 吗？',
        answer: '据隐私政策（最近更新于 2026 年 12 月 25 日），1.4 版的服务器会接受网络内其他设备的连接，且不要求密钥。同一政策称尚未发布的 1.5 版会把访问限制在你的 Mac 上，开发方称可以在侧边栏停止服务器。',
        bullets: [
          'App Store 说明称“the server listens only on this Mac”，与政策不一致。',
          '据开发方称，应用免费，无需账号，没有订阅或应用内购买。',
          '需要 macOS 26 或更高版本以及 Apple 芯片 Mac；不支持 Intel Mac。',
          'PromptQuorum 没有测试该服务器。',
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
        label: '安装 MetalMind 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MetalMind 是什么？',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind 是原生 Mac 应用，可与本地 MLX 模型聊天，用 LoRA 训练小模型，并提供兼容 OpenAI 的本地 API。',
          },
          {
            type: 'plain-terms',
            text: '从 Mac App Store 安装，选一个适合内存的模型，即可聊天、询问文档，或用少量示例训练模型；通过 API，Cursor 或 VS Code 等编辑器可以使用同样的模型。',
          },
        ],
        items: [
          '维护情况：据 App Store，1.4 版于 2026 年 12 月 6 日发布，1.0 版于 9 月 30 日发布；不适用停止维护警告。',
          '价格：免费；据版本说明，1.4 版让训练和自定义模型对所有人免费。',
          '平台：macOS 26 或更高版本，仅限 Apple 芯片；下载大小为 17.2 MB，模型另行获取。',
          '开发方：隐私政策将一位个人开发者列为位于捷克的发布者。',
          '依据：官网、隐私政策、服务条款、支持页面和 App Store 页面（2026 年 12 月 26 日阅读），未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 MetalMind。下文关于速度、质量和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 MetalMind 之前',
        content: '**MetalMind 免费，但在依赖它之前，请先确认本地 API 的网络行为和训练的限制。**',
        items: [
          '商店文字没有突出的内容：[隐私政策](https://metalmind.app/privacy)称，在 1.4 版中，服务器运行期间网络内其他设备无需密钥即可使用 API；尚未发布的 1.5 版会把访问限制在这台 Mac。',
          '已知限制：据[开发方网站](https://metalmind.app)，训练教的是“how to answer, not what is true”，因此适合语气、固定格式或角色；据其支持页面，所需内存随模型大小增长，4 位 8B 模型大约需要 5 GB 空闲统一内存。',
          '需留意：未找到公开的源代码仓库，[使用条款](https://metalmind.app/terms)只授予使用一份副本的许可，每个下载的模型都有各自的许可，政策还提到从 Hugging Face 下载模型以及每天一次的更新检查。',
          '替代方案：[MLX Studio](/zh/power-local-llm/mlx-studio-review)、[LM Studio](/zh/power-local-llm/lm-studio-review) 或 [Jan](/zh/power-local-llm/jan-review)。',
          '本页补充的内容：商店文字与政策之间的冲突，以及要求和限制集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 MetalMind。',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'MetalMind 是什么？',
        content: [
          '**MetalMind 是面向 Apple 芯片的原生 macOS 应用，据开发方称在你的 Mac 上运行开放的 MLX 模型，支持聊天和听写，并带有引导式向导，可用少量示例通过 LoRA 微调小模型。** 官网还列出了针对 PDF、Word 文件和录音的提问、需你确认后才生效的文件修改和日历事件建议、英文朗读、性能检查器，以及面向 Cursor、VS Code 和 Zed 等编辑器、兼容 OpenAI 的本地 API。',
          '应用由一位个人开发者在 [metalmind.app](https://metalmind.app) 和 Mac App Store 发布，分类为开发者工具。未找到公开的源代码仓库，应用页面仅有英文。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**MetalMind 通过 Mac App Store 安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac（Apple 芯片，macOS 26 或更高版本）',
            '获取方式': '[Mac App Store 上的 MetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            '选项': '官网',
            '获取方式': '[metalmind.app](https://metalmind.app)',
          },
          {
            '选项': '支持',
            '获取方式': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            '选项': '使用条款',
            '获取方式': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: '评测版本：1.4，据 App Store 版本日期于 2026 年 12 月 6 日发布，为核查时的最新上游更新。下载大小为 17.2 MB；模型另行下载，大小从约 280 MB 到数十 GB。应用免费，无应用内购买。PromptQuorum 没有安装或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**MetalMind 需要 macOS 26 和 Apple 芯片；来源给出了聊天所需内存的一个数字，没有给出训练的数字。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'macOS 26.0 或更高版本',
          },
          {
            '项目': '处理器',
            '来源的说法': 'Apple 芯片；不支持 Intel Mac',
          },
          {
            '项目': '聊天所需内存',
            '来源的说法': '4 位 8B 模型约需 5 GB 空闲统一内存，另加 macOS 自身所需',
          },
          {
            '项目': '训练所需内存',
            '来源的说法': '比用同一模型聊天“considerably more”；未给出数字',
          },
          {
            '项目': '模型下载',
            '来源的说法': '来自 Hugging Face；首次下载需要联网',
          },
          {
            '项目': '语言',
            '来源的说法': '页面为英文',
          },
        ],
        note: '应用本身的最低内存没有公布，因此在你的 Mac 上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发方页面或 App Store 文字，均未经测试。**',
        ],
        items: [
          '**训练向导。** 引导式 LoRA 微调流程，可输入或导入示例、生成补充示例、检查重复与矛盾、对比版本并导出到 mlx-lm。',
          '**本地聊天。** 来自 Hugging Face 的开放 MLX 模型，以及可用于聊天的 Apple Intelligence 模型，分为易懂的档位：Fast、Balanced 和 Smartest。',
          '**文档与语音。** 针对 PDF、Word 文件和录音的提问、本地听写和英文朗读。',
          '**需确认的操作。** 以差异形式显示的文件修改、日历事件和快捷指令，仅在你确认后生效。',
          '**本地 API。** 兼容 OpenAI 的服务器，默认端口 8080；训练好的模型会显示为自定义模型。',
          '**限制。** 训练后的模型只能回答，不能使用工具；Apple Intelligence 模型既不能训练，也不能通过 API 提供。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据其隐私政策，MetalMind 把对话、模型权重、训练好的适配器和设置保留在你的 Mac 上，应用没有分析工具，也没有崩溃报告库。** 政策列出了两类对外连接：搜索、下载模型或首次使用听写或朗读时连接 Hugging Face，以及每天一次的 Apple 更新查询，该查询只携带应用包标识符。',
          '政策还称，在 1.4 版中 API 服务器会接受网络内其他设备的连接且不要求密钥，1.5 版将把它限制在你的 Mac 上。App Store 说明称服务器只监听本机。政策于 2026 年 12 月 25 日更新，晚于 1.4 版的发布。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，不是审计结果。PromptQuorum 没有检查网络流量，也没有测试服务器。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Apple 芯片 Mac 用户**：想要一款免费的本地聊天应用，以及引导式微调小模型的方法。',
          '**开发者**：想为编辑器提供兼容 OpenAI 的本地端点，并理解网络设置。',
          '**有固定写作风格或固定输出格式的人**：据开发方称，小型训练模型可以学会这些。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 开发方给出的速度数字（M4 上 0.5B 模型每秒 68.0 个 token）没有复现。',
          '**网络暴露。** 哪个版本具体提供哪种行为没有经过测试。',
          '**许可。** 条款授予使用一份副本的许可，没有提到源代码。',
          '**训练内存。** 没有公布训练所需的最低内存。',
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
            '应用': '[MLX Studio](/zh/power-local-llm/mlx-studio-review)',
            '平台': 'Mac（Apple 芯片）',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '自带 MLX 引擎、图像生成和本地 API 服务器的 Mac 应用',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / 专有',
            '主要区别': '带模型浏览器和服务器模式的桌面聊天应用',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0（变体）',
            '主要区别': '开源的离线聊天应用',
          },
          {
            '应用': '[Unsloth](/zh/power-local-llm/unsloth-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0 和 AGPL-3.0',
            '主要区别': '配置更复杂的开源微调工具包',
          },
        ],
        note: '竞品信息变化较快；请在各应用自己的页面确认当前价格、许可证和平台。以上应用均未与 MetalMind 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MetalMind 免费吗？',
            a: '据开发方称免费：App Store 显示免费且无应用内购买，1.4 版的版本说明称，原来属于 MetalMind Pro 的一切（包括训练）现在都免费。',
          },
          {
            q: 'MetalMind 能离线使用吗？',
            a: '开发方称使用本地模型的聊天可离线运行，但模型下载以及首次使用听写或朗读时会连接 Hugging Face。PromptQuorum 没有离线测试。',
          },
          {
            q: 'MetalMind 能教模型新的事实吗？',
            a: '据开发方称不能：训练教的是如何回答，而不是什么是真的，所以事实应来自在聊天中附加的文档。',
          },
          {
            q: 'MetalMind 是谁开发的？',
            a: '隐私政策和使用条款将一位个人开发者列为位于捷克的发布者，条款适用捷克法律。',
          },
          {
            q: 'MetalMind 的最新版本是什么？',
            a: 'Mac App Store 列出的版本是 1.4，于 2026 年 12 月 6 日发布。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发方称，MetalMind 把本地聊天、文档、听写、需确认的操作、引导式 LoRA 训练向导和兼容 OpenAI 的本地 API 放进了一款小巧的免费 Mac 应用。但另一方面，其隐私政策称 1.4 版会不设密钥地向网络开放 API，而商店文字的说法不同；它需要 macOS 26 和 Apple 芯片，没有找到公开的源代码仓库，速度和隐私方面的说法也都未在此测试。如果你要用 API，请先检查服务器设置和你的网络。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[MetalMind 官网](https://metalmind.app) — 功能、要求和训练限制，核查于 2026 年 12 月 26 日。',
          '[MetalMind 隐私政策](https://metalmind.app/privacy) — 数据流向和 1.4 版的网络行为，最近更新于 2026 年 12 月 25 日。',
          '[MetalMind 使用条款](https://metalmind.app/terms) — 许可、第三方模型和适用法律。',
          '[MetalMind 支持页面](https://metalmind.app/support) — 内存数字和故障排除。',
          '[Mac App Store 上的 MetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — 版本 1.4、价格和隐私标签。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[MLX Studio 评测](/zh/power-local-llm/mlx-studio-review) — 自带 MLX 引擎和本地 API 的免费 Mac 应用。',
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带模型浏览器和服务器模式的桌面聊天应用。',
          '[Jan 评测](/zh/power-local-llm/jan-review) — 开源的离线聊天应用。',
          '[Unsloth 评测](/zh/power-local-llm/unsloth-review) — 开源微调工具包。',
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
    theme: 'Easiest Desktop Apps',
    title: 'MetalMind 리뷰: 방침상 API는 키 없이 접근 가능',
    seoTitle: 'MetalMind 리뷰: 방침상 v1.4 API는 키 불필요',
    intro: 'MetalMind는 무료 Mac 앱으로, 개발사에 따르면 로컬 모델과 채팅하고 사용자의 예시로 작은 모델을 학습시킵니다. 이 리뷰는 2026년 12월 26일에 읽은 공식 웹사이트, 개인정보 처리방침, 이용약관, Mac App Store 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'MetalMind는 로컬 채팅과 LoRA 학습이 가능한 무료 Mac 앱이지만, 방침에 따르면 버전 1.4는 API를 키 없이 네트워크에 제공합니다.',
    twitterDescription: 'MetalMind는 로컬 채팅과 LoRA 학습이 가능한 무료 Mac 앱입니다. 방침에 따르면 v1.4는 API를 키 없이 네트워크에 제공합니다.',
    audience: 'Apple 실리콘 Mac을 쓰며 MetalMind가 무엇을 하는지, 비용은 얼마인지, 공식 페이지가 설명하는 네트워크 동작은 무엇인지, 출처가 열어 둔 부분은 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MetalMind 리뷰',
    targetKeywords: [
      'metalmind 리뷰',
      'metalmind mac 앱',
      'metalmind local ai engine',
      'metalmind lora 학습',
      'metalmind api 네트워크',
      'metalmind 개인정보',
      'metalmind apple 실리콘',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MetalMind(버전 1.4, 2026년 12월 6일 출시)는 Apple 실리콘용 무료 Mac 앱으로, 개발사에 따르면 로컬 모델과 채팅하고 사용자의 예시로 작은 모델을 학습시킵니다. 개인정보 처리방침에 따르면 버전 1.4는 로컬 API를 네트워크의 다른 기기에 키 없이 제공합니다.** App Store 설명은 서버가 이 Mac에서만 수신한다고 하므로, 서버를 켜기 전에 둘 다 읽어 보세요.',
    quickAnswerTop: {
      ko: {
        question: 'MetalMind의 로컬 API에 다른 기기에서 접근할 수 있나요?',
        answer: '개인정보 처리방침(2026년 12월 25일 갱신)에 따르면 버전 1.4의 서버는 네트워크의 다른 기기 연결을 받아들이며 키를 요구하지 않습니다. 같은 방침은 아직 출시되지 않은 버전 1.5가 접근을 Mac으로 제한한다고 하며, 개발사는 사이드바에서 서버를 중지할 수 있다고 밝힙니다.',
        bullets: [
          'App Store 설명은 “the server listens only on this Mac”이라고 하여 방침과 충돌합니다.',
          '개발사에 따르면 앱은 무료이며 계정, 구독, 앱 내 구매가 없습니다.',
          'macOS 26 이상과 Apple 실리콘 Mac이 필요하며 Intel Mac은 지원되지 않습니다.',
          'PromptQuorum은 서버를 테스트하지 않았습니다.',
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
        label: 'MetalMind를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'MetalMind란?',
        anchor: 'what-is-metalmind',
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
            text: 'MetalMind는 로컬 MLX 모델과 채팅하고, LoRA로 작은 모델을 학습시키며, OpenAI 호환 로컬 API를 제공하는 네이티브 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac App Store에서 설치하고 메모리에 맞는 모델을 골라 채팅하거나 문서에 질문하거나 몇 가지 예시로 모델을 학습시킵니다. API를 쓰면 Cursor나 VS Code 같은 편집기가 같은 모델을 쓸 수 있습니다.',
          },
        ],
        items: [
          '유지보수: App Store 기준 버전 1.4는 2026년 12월 6일에 나왔고 1.0은 9월 30일이었으며 방치 프로젝트 경고는 해당하지 않습니다.',
          '가격: 무료이며, 릴리스 노트에 따르면 버전 1.4에서 학습과 사용자 모델이 모두에게 무료가 되었습니다.',
          '플랫폼: macOS 26 이상, Apple 실리콘 전용이며 다운로드는 17.2MB이고 모델은 따로 받습니다.',
          '개발사: 개인정보 처리방침은 체코에 있는 개인 개발자를 발행자로 밝힙니다.',
          '근거: 공식 웹사이트, 개인정보 처리방침, 이용약관, 지원 페이지, App Store 페이지(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 MetalMind를 설치·실행·측정하지 않았습니다. 아래 속도, 품질, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MetalMind를 설치하기 전에',
        content: '**MetalMind는 무료이지만, 의존하기 전에 로컬 API의 네트워크 동작과 학습의 한계를 확인하세요.**',
        items: [
          '스토어 설명이 앞세우지 않는 점: [개인정보 처리방침](https://metalmind.app/privacy)에 따르면 버전 1.4에서는 서버가 실행되는 동안 네트워크의 다른 기기가 키 없이 API를 쓸 수 있고, 아직 출시되지 않은 버전 1.5는 접근을 이 Mac으로 제한합니다.',
          '알려진 제한: [개발사 사이트](https://metalmind.app)에 따르면 학습이 가르치는 것은 “how to answer, not what is true”이므로 말투, 고정된 형식, 역할에 적합합니다. 지원 페이지에 따르면 필요한 메모리는 모델 크기에 따라 늘어나며 4비트 8B 모델에는 여유 통합 메모리 약 5GB가 필요합니다.',
          '주의할 점: 공개 소스 저장소는 찾지 못했고, [이용약관](https://metalmind.app/terms)은 사본 1개를 사용할 라이선스만 부여하며, 내려받은 각 모델에는 고유한 라이선스가 있습니다. 방침은 Hugging Face에서의 모델 다운로드와 하루 한 번의 업데이트 확인을 언급합니다.',
          '대안: [MLX Studio](/ko/power-local-llm/mlx-studio-review), [LM Studio](/ko/power-local-llm/lm-studio-review), [Jan](/ko/power-local-llm/jan-review).',
          '이 페이지가 더하는 것: 스토어 설명과 방침의 충돌, 요구 사항과 제한을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 MetalMind를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-metalmind',
        title: 'MetalMind란?',
        content: [
          '**MetalMind는 Apple 실리콘용 네이티브 macOS 앱으로, 개발사에 따르면 오픈 MLX 모델을 Mac에서 실행하고 채팅과 받아쓰기를 지원하며, 몇 가지 예시로 작은 모델을 LoRA로 미세 조정하는 안내형 마법사를 포함합니다.** 웹사이트에는 PDF·Word 파일·녹음 질문, 확인 후에만 적용되는 파일 수정과 캘린더 일정 제안, 영어 읽어 주기, 성능 인스펙터, Cursor·VS Code·Zed 같은 편집기용 OpenAI 호환 로컬 API도 나와 있습니다.',
          '앱은 [metalmind.app](https://metalmind.app)과 Mac App Store에서 개인 개발자가 배포하며 개발자 도구로 분류되어 있습니다. 공개 소스 저장소는 찾지 못했고 앱 페이지는 영어뿐입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**MetalMind는 Mac App Store에서 설치합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac(Apple 실리콘, macOS 26 이상)',
            '입수 방법': '[Mac App Store의 MetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[metalmind.app](https://metalmind.app)',
          },
          {
            '항목': '지원',
            '입수 방법': '[metalmind.app/support](https://metalmind.app/support)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[metalmind.app/privacy](https://metalmind.app/privacy)',
          },
          {
            '항목': '이용약관',
            '입수 방법': '[metalmind.app/terms](https://metalmind.app/terms)',
          },
        ],
        note: '확인한 버전: 1.4. App Store 버전 날짜 기준 2026년 12월 6일에 나왔으며, 확인 시점의 최신 업스트림 업데이트입니다. 다운로드 크기는 17.2MB이고 모델은 약 280MB에서 수십 GB까지 따로 받습니다. 앱은 무료이며 앱 내 구매가 없습니다. PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**MetalMind에는 macOS 26과 Apple 실리콘이 필요하며, 출처에는 채팅용 메모리 수치 하나만 있고 학습용 수치는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'macOS 26.0 이상',
          },
          {
            '항목': '프로세서',
            '출처의 설명': 'Apple 실리콘. Intel Mac은 지원되지 않음',
          },
          {
            '항목': '채팅용 메모리',
            '출처의 설명': '4비트 8B 모델에 여유 통합 메모리 약 5GB, 여기에 macOS가 쓰는 몫을 더함',
          },
          {
            '항목': '학습용 메모리',
            '출처의 설명': '같은 모델로 채팅할 때보다 “considerably more”. 수치 없음',
          },
          {
            '항목': '모델 다운로드',
            '출처의 설명': 'Hugging Face에서. 첫 다운로드에는 연결이 필요',
          },
          {
            '항목': '언어',
            '출처의 설명': '영어 페이지',
          },
        ],
        note: '앱 자체의 최소 RAM은 공개되어 있지 않아 Mac에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사 페이지 또는 App Store 설명에서 나온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**학습 마법사.** 직접 입력하거나 가져온 예시, 생성된 추가 예시, 중복과 모순 검사, 버전 비교, mlx-lm 내보내기를 갖춘 안내형 LoRA 미세 조정.',
          '**로컬 채팅.** Hugging Face의 오픈 MLX 모델과 Apple Intelligence 모델을 채팅에 쓸 수 있으며, Fast, Balanced, Smartest의 쉬운 단계로 고릅니다.',
          '**문서와 음성.** PDF·Word 파일·녹음 질문, 로컬 받아쓰기, 영어 읽어 주기.',
          '**확인 후 실행되는 작업.** 파일 수정(diff), 캘린더 일정, 단축어는 사용자가 확인한 뒤에만 적용됩니다.',
          '**로컬 API.** 기본 포트 8080의 OpenAI 호환 서버이며 학습한 모델은 사용자 지정 모델로 표시됩니다.',
          '**제한.** 학습한 모델은 답변만 하고 도구를 쓸 수 없으며, Apple Intelligence 모델은 학습도 API 제공도 되지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 MetalMind는 대화, 모델 가중치, 학습한 어댑터, 설정을 Mac에 보관하며, 앱에는 분석 도구도 충돌 보고 라이브러리도 없습니다.** 방침이 밝히는 외부 연결은 두 가지로, 검색·모델 다운로드·받아쓰기나 읽어 주기 첫 사용 때의 Hugging Face, 그리고 번들 식별자만 담은 하루 한 번의 Apple 업데이트 조회입니다.',
          '방침은 또한 버전 1.4에서 API 서버가 네트워크의 다른 기기 연결을 받아들이고 키를 요구하지 않으며, 버전 1.5가 이를 Mac으로 제한한다고 밝힙니다. App Store 설명은 서버가 이 Mac에서만 수신한다고 합니다. 방침은 1.4 출시 이후인 2026년 12월 25일에 갱신되었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하거나 서버를 테스트하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple 실리콘 Mac 사용자**: 로컬 채팅용 무료 앱과 작은 모델을 미세 조정하는 안내형 방법을 원하는 사람.',
          '**개발자**: 편집기용 OpenAI 호환 로컬 엔드포인트가 필요하고 네트워크 설정을 이해하는 사람.',
          '**반복되는 문체나 고정된 출력 형식**이 있어 개발사에 따르면 작은 학습 모델이 익힐 수 있는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 개발사의 속도 수치(M4에서 0.5B 모델이 초당 68.0토큰)는 재현하지 않았습니다.',
          '**네트워크 노출.** 어느 버전이 어떤 동작으로 배포되는지는 테스트하지 않았습니다.',
          '**라이선스.** 약관은 사본 1개를 사용할 라이선스를 부여하며 소스 코드는 언급하지 않습니다.',
          '**학습 메모리.** 학습의 최소 요구 사항은 공개되어 있지 않습니다.',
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
            '앱': '[MLX Studio](/ko/power-local-llm/mlx-studio-review)',
            '플랫폼': 'Mac(Apple 실리콘)',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '자체 MLX 엔진, 이미지 생성, 로컬 API 서버를 갖춘 Mac 앱',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '핵심 차이': '모델 브라우저와 서버 모드를 갖춘 데스크톱 채팅 앱',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0(변형)',
            '핵심 차이': '오픈소스 오프라인 채팅 앱',
          },
          {
            '앱': '[Unsloth](/ko/power-local-llm/unsloth-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0 및 AGPL-3.0',
            '핵심 차이': '설정이 더 무거운 오픈소스 미세 조정 툴킷',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. 어느 앱도 MetalMind와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MetalMind는 무료인가요?',
            a: '개발사에 따르면 그렇습니다. App Store에는 무료이며 앱 내 구매가 없다고 나와 있고, 버전 1.4 릴리스 노트는 예전에 MetalMind Pro였던 학습을 포함한 모든 것이 이제 무료라고 밝힙니다.',
          },
          {
            q: 'MetalMind는 오프라인에서 작동하나요?',
            a: '개발사는 로컬 모델 채팅이 오프라인으로 실행된다고 하지만, 모델 다운로드와 받아쓰기·읽어 주기의 첫 사용은 Hugging Face에 연결합니다. PromptQuorum은 오프라인에서 테스트하지 않았습니다.',
          },
          {
            q: 'MetalMind로 모델에 새로운 사실을 가르칠 수 있나요?',
            a: '개발사에 따르면 불가능합니다. 학습은 어떻게 답할지를 가르칠 뿐 무엇이 사실인지는 가르치지 않으므로, 사실은 채팅에 첨부한 문서에서 가져와야 합니다.',
          },
          {
            q: 'MetalMind는 누가 만들었나요?',
            a: '개인정보 처리방침과 이용약관은 체코의 개인 개발자를 발행자로 밝히며, 약관은 체코 법을 준거법으로 합니다.',
          },
          {
            q: 'MetalMind의 최신 버전은 무엇인가요?',
            a: 'Mac App Store에는 2026년 12월 6일에 출시된 버전 1.4가 올라 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '개발사에 따르면 MetalMind는 로컬 채팅, 문서, 받아쓰기, 확인 후 실행되는 작업, 안내형 LoRA 학습 마법사, OpenAI 호환 로컬 API를 작은 무료 Mac 앱에 담았습니다. 반면 스토어 설명과 달리 개인정보 처리방침은 버전 1.4가 API를 키 없이 네트워크에 연다고 하고, macOS 26과 Apple 실리콘이 필요하며, 공개 소스 저장소는 찾지 못했고, 속도와 개인정보 주장은 여기서 테스트하지 않았습니다. API를 쓸 계획이라면 먼저 서버 설정과 네트워크를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[MetalMind 웹사이트](https://metalmind.app) — 기능, 요구 사항, 학습 제한(2026년 12월 26일 확인).',
          '[MetalMind 개인정보 처리방침](https://metalmind.app/privacy) — 데이터 흐름과 버전 1.4의 네트워크 동작(2026년 12월 25일 갱신).',
          '[MetalMind 이용약관](https://metalmind.app/terms) — 라이선스, 제3자 모델, 준거법.',
          '[MetalMind 지원](https://metalmind.app/support) — 메모리 수치와 문제 해결.',
          '[Mac App Store의 MetalMind](https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766) — 버전 1.4, 가격, 개인정보 라벨.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[MLX Studio 리뷰](/ko/power-local-llm/mlx-studio-review) — 자체 MLX 엔진과 로컬 API를 갖춘 무료 Mac 앱.',
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저와 서버 모드를 갖춘 데스크톱 채팅 앱.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 오픈소스 오프라인 채팅 앱.',
          '[Unsloth 리뷰](/ko/power-local-llm/unsloth-review) — 오픈소스 미세 조정 툴킷.',
        ],
      },
    },
  },
}
