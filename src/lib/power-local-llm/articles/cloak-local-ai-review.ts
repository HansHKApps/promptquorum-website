// Cloak AI Review (Polyaura Cloak: Offline AI, formerly Cloak: Local AI)
// Slug: cloak-local-ai-review
// Companion to: locally-ai-review, pocketpal-ai-review, private-llm-review, enclave-ai-review, compass-local-ai-review, best-local-llm-apps-iphone-2026
// Sources: App Store listing id6781878402 (incl. privacy label), Apple iTunes lookup API (US/DE/ES/FR/JP/KR/BR/CN/SA price checks),
// polyaura.com/cloak, /changelog, /privacy (last updated 2026-12-19), /offline/best-offline-ai-apps-iphone — read 2026-12-20.
// Mac listing id6821064382: not found in any checked storefront on 2026-12-20; polyaura.com/cloak/mac/ forwards to the iPhone page.
// No hands-on use, no network inspection. The request came from the site owner, not from the developer: no maker comment exists.
// Last upstream update 2026-12-17 (1.2.17) => no stale warning.
// geo-translation: APPLIED (docs/geo-translation.md applied to the 8 non-EN blocks).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-en.webp',
      title: 'Cloak AI Review: Polyaura Cloak, Offline AI on iPhone',
      seoTitle: 'Cloak AI Review: Polyaura Cloak, Offline AI on iPhone',
      intro: 'Polyaura Cloak: Offline AI, formerly listed as Cloak: Local AI, is a paid-once chat app for iPhone and iPad from Polyaura LLC. According to the developer, the AI runs on the device after a one-time model download, with no account. This review reflects the App Store listing, Polyaura\'s website and its privacy policy as checked on 20 December 2026.',
      metaDescription: 'Polyaura Cloak (formerly Cloak: Local AI) review: a paid-once offline AI chat app for iPhone and iPad. Price, privacy, version and open questions.',
      twitterDescription: 'Cloak AI review: what Polyaura Cloak runs on iPhone and iPad, what it costs, what the privacy policy says it sends out and what is unverified.',
      audience: 'iPhone and iPad owners who want to know what Polyaura Cloak runs on the device, what it sends to the developer and what the sources confirm and do not.',
      readTime: '6 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Cloak AI review',
      targetKeywords: [
        'cloak ai review',
        'polyaura cloak',
        'cloak ai app',
        'cloak local ai',
        'offline ai chat iphone',
        'cloak mac app',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI (formerly Cloak: Local AI) is a paid-once iPhone and iPad chat app that, according to its developer, runs the AI on the device.** **It costs $19.99 in the US store, and the privacy policy says Polyaura never receives your conversations.**',
      quickAnswerTop: {
        en: {
          question: 'Does Cloak keep my chats on my device?',
          answer: 'According to the developer, yes: after a one-time model download the AI runs on the device and Polyaura never receives conversations. This review did not try the app or inspect its network traffic.',
          bullets: [
            'One-time purchase of $19.99 in the US [App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402), with no subscription (checked 20 December 2026).',
            'The model is downloaded from Hugging Face during setup; the policy says the AI works without internet afterwards.',
            'The listing shows English as the only language.',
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
          label: 'What Is Cloak: Local AI?',
          anchor: 'what-is-cloak',
        },
        {
          label: 'Where Your Chats Run',
          anchor: 'where-it-runs',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Features Listed by the Developer',
          anchor: 'key-features',
        },
        {
          label: 'Privacy Policy and Data Flow',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI is a paid-once iPhone and iPad chat app that, according to its developer, answers on the device without an account once its model has downloaded.' },
            { type: 'plain-terms', text: 'You buy the app once, open it and chat; there is no model to pick. To test the claim, turn on airplane mode after the model has downloaded and send a message.' },
          ],
          items: [
            'Developer: Polyaura LLC publishes the app, and its website structured data names Alex Sahinidis as founder.',
            'Requirements: iOS or iPadOS 18.0 or later. The listing is rated 18+.',
            'Updates: version 1.2.17 was released on 17 December 2026.',
            'Code: closed source, so the privacy claims cannot be checked in code.',
          ],
          callouts: [{ type: 'note', text: 'This review is based on the App Store listing, Apple\'s lookup data, Polyaura\'s website and its privacy policy, checked on 20 December 2026. It involved no hands-on use, network inspection or benchmarking.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'What Is Cloak: Local AI?',
          content: [
            '**Polyaura Cloak: Offline AI is a chat assistant with the subtitle "Unmetered AI you own."** You open the app, a recommended model is prepared for you and you chat, without picking a model or setting anything up. It also offers Voice Memos and a weekly look back called Recap.',
            'The developer\'s story starts with a trip to a Greek island without phone coverage, which led to the idea of an AI that works offline. Other products share the Cloak name; this review covers only the app published by Polyaura.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Where Your Chats Run',
          content: [
            '**According to the developer, the model runs on the device after a one-time download; apart from that download, only two optional items on iPhone and iPad leave it.**',
          ],
          items: [
            '**Model download.** During setup Cloak downloads its AI model over HTTPS from Hugging Face, which, per the policy, sees the device\'s IP address and request information. The sources name neither the model nor its size.',
            '**Chat.** Once the model is on the device, the policy says the AI works without an internet connection. The app description says that on devices with Apple Intelligence you can start without downloading a separate AI model.',
            '**Voice Memos and Recap (iPhone and iPad).** The policy says memos are transcribed by Apple\'s on-device speech recognition. Recap rebuilds the last seven days from Photos, Location and Voice Memos, each optional, and photo understanding downloads an additional model.',
            '**Storage.** Conversations are stored in the device\'s own storage, and the policy notes that iCloud or computer backups can include them. On iPhone and iPad, Recap data, attached documents and downloaded models are kept out of backups.',
          ],
          note: 'A separate Mac version, Cloak: Local AI Chat, was not found in the App Store on 20 December 2026, and Polyaura\'s former Mac page forwards to the iPhone page.',
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          columns: [
            'Platform',
            'Where to get it',
          ],
          rows: [
            {
              'Platform': 'iPhone and iPad',
              'Where to get it': '[App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) ("Polyaura Cloak: Offline AI", paid download, iOS or iPadOS 18.0 or later)',
            },
            {
              'Platform': 'Website',
              'Where to get it': '[polyaura.com/cloak](https://polyaura.com/cloak/) (official product page, plus the [changelog](https://polyaura.com/changelog/))',
            },
            {
              'Platform': 'Privacy policy',
              'Where to get it': '[Polyaura privacy policy](https://polyaura.com/privacy) (covers iPhone and iPad; last updated 19 December 2026)',
            },
            {
              'Platform': 'Source code',
              'Where to get it': 'No public repository found',
            },
          ],
          note: 'Version reviewed: 1.2.17 of 17 December 2026 (release note "Bug fixes and improvements"). The app is a one-time purchase of $19.99 in the US store, with no subscription and no in-app purchases according to Polyaura. Version 1.1 (30 September 2026) added Voice Memos and removed message and memo limits, and 1.2 (5 October 2026) added Recap.',
        },
        features: {
          id: 'key-features',
          title: 'Features Listed by the Developer',
          content: [
            '**Everything below comes from the App Store listings, Polyaura\'s website and its changelog; none of it was tested.**',
          ],
          items: [
            '**Chat.** Multiple chat threads stored locally and a customizable system prompt.',
            '**No setup.** No account and no model picking; the recommended model is downloaded and prepared automatically.',
            '**Voice Memos (iPhone and iPad).** Recordings become notes, next steps or a new chat, with editable transcripts and a Trash for deleted chats and memos. Since version 1.2 a thought can be recorded from Siri, Shortcuts, Control Center, the Lock Screen or the Action button.',
            '**Recap (iPhone and iPad).** A summary of the last seven days built from any mix of Photos, Location and Voice Memos.',
            '**No usage limits.** Version 1.1 removed message and memo limits.',
          ],
          note: 'The installed build is the final authority on what works.',
        },
        privacy: {
          id: 'privacy',
          title: 'Privacy Policy and Data Flow',
          content: [
            '**The privacy policy says Polyaura never receives conversations, prompts, replies, voice recordings, transcripts, recaps, photos, location history or documents, and that Cloak has no accounts, advertising or tracking.** It also names no third-party analytics or advertising SDKs.',
            'The app sends Polyaura two optional things. One is an answer to a setup question ("What will you use Cloak for?"), with an optional text of up to 300 characters and a random ID per answer. The other, only if you switch on "Share feature-use counts" (off by default, with confirmation that you are 18 or older), is daily counts of six events, such as onboarding started or a recap started. The policy says neither includes a device identifier. The App Store privacy label, filled in by the developer and not verified by Apple, lists Analytics, User Content and Usage Data as data not linked to you.',
            'Hugging Face serves model downloads under its own policy. Netlify hosts polyaura.com and, per the policy, stores survey answers and daily totals in its US East region; answers are deleted after 12 months.',
          ],
          callouts: [{ type: 'note', text: 'The policy and label are the developer\'s statements. No network traffic was inspected, and there is no source code to read.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**iPhone or iPad owners** who want a simple, paid-once chat app with no account and no model to choose.',
            '**Readers who prefer a specific policy:** it lists what is sent and when, and the airplane-mode test can check the core claim.',
            '**People who want voice memos or a weekly look back processed on the phone itself.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Hands-on behavior.** This review did not time answers, test offline use or judge answer quality, battery use or device heat.',
            '**The model.** No source names it or gives its download size, and how the Apple Intelligence handoff works was not tested.',
            '**Source and licence.** No public repository was found, so the data-handling claims cannot be checked in code.',
            '**Network traffic.** The policy and privacy label are the developer\'s statements; neither was compared with the app\'s actual requests.',
            '**A Mac version.** No Mac listing was found on 20 December 2026, and the sources give no reason.',
            '**Reputation.** Only the US listing showed a rating summary at the time of checking, with four ratings.',
            '**Maker input.** The request came from the site owner; Polyaura was not contacted and gave no comment.',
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
              'App': '[Locally AI](/power-local-llm/locally-ai-review)',
              'Platforms': 'iOS, macOS',
              'Price / license': 'Free / Closed source',
              'Key difference': 'Runs open models on-device via MLX',
            },
            {
              'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
              'Platforms': 'iOS, Android',
              'Price / license': 'Free / MIT',
              'Key difference': 'Open-source chat that downloads models you choose',
            },
            {
              'App': '[Private LLM](/power-local-llm/private-llm-review)',
              'Platforms': 'iOS, macOS',
              'Price / license': '$4.99 once / Closed source',
              'Key difference': 'Curated model library with Siri and Shortcuts integration',
            },
            {
              'App': '[Enclave AI](/power-local-llm/enclave-ai-review)',
              'Platforms': 'iOS, macOS',
              'Price / license': 'Freemium / Closed source',
              'Key difference': 'On-device models by default, optional Pro cloud models',
            },
          ],
          note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Which AI model does Cloak use?',
              a: 'None of the sources name it. The privacy policy says Cloak downloads its models from Hugging Face, and Polyaura\'s own app comparison says there is one recommended model, chosen by Cloak.',
            },
            {
              q: 'Is there a Mac version of Cloak?',
              a: 'Not found. On 20 December 2026 the App Store had no listing for Cloak: Local AI Chat for Mac, Polyaura\'s Mac page forwarded to the iPhone page and the privacy policy covered iPhone and iPad only.',
            },
            {
              q: 'Does Cloak run on Android or Windows?',
              a: 'No. The listing and Polyaura\'s site cover iPhone and iPad.',
            },
            {
              q: 'How can I check the offline claim myself?',
              a: 'Polyaura\'s product page says Cloak answers in airplane mode after a one-time model download. Turn on airplane mode after the download and send a message. This review did not run that test.',
            },
            {
              q: 'Is there a cheaper or free alternative to Cloak?',
              a: 'Yes. Locally AI is free in the App Store, and Private LLM is a one-time purchase of $4.99 in the US store, against $19.99 for Cloak (checked 20 December 2026).',
            },
            {
              q: 'Which languages does Cloak support?',
              a: 'The App Store listing shows English only. The sources do not say how well the model answers in other languages. Locally AI lists several languages in its listing.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Polyaura Cloak: Offline AI is a small, paid-once chat app that, according to its developer, prepares one recommended model and answers on the device, with Voice Memos and Recap. Its privacy policy is specific about what is sent, but the model is not named, the code is closed and nothing was tested here. It suits readers who want setup-free on-device chat and accept $19.99 for it; anyone who wants a free app or wants to choose models should compare [Locally AI](/power-local-llm/locally-ai-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Polyaura Cloak: Offline AI on the App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) — description, price, privacy label, requirements and ratings, checked 20 December 2026.',
            '[Apple lookup data for Cloak](https://itunes.apple.com/lookup?id=6781878402&country=us) — version, release dates, price and file size, checked 20 December 2026.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/) and its [changelog](https://polyaura.com/changelog/) — product page, feature list and release history, checked 20 December 2026.',
            '[Polyaura privacy policy](https://polyaura.com/privacy) — data flow, survey, feature-use counts and processors, last updated 19 December 2026.',
            '[Polyaura\'s offline app comparison](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — the maker\'s own statements on the model and cloud use, checked 20 December 2026.',
            '[Polyaura\'s former Mac page](https://polyaura.com/cloak/mac/) — forwards to the iPhone page, checked 20 December 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Locally AI Review](/power-local-llm/locally-ai-review) — a free, closed-source app that runs open models on iPhone and Mac.',
            '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
            '[Private LLM Review](/power-local-llm/private-llm-review) — a paid iPhone and Mac app with a curated model library.',
            '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an on-device assistant app for iPhone, iPad and Mac with an optional Pro tier.',
            '[Compass - Local AI Review](/power-local-llm/compass-local-ai-review) — a free iPhone chat app that used Apple Intelligence; no longer in the App Store (checked 20 December 2026).',
            '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
          ],
        },
      },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Cloak AI Review: Polyaura Cloak, Offline AI on iPhone',
      description: 'Cloak AI review: what Polyaura Cloak runs on iPhone and iPad, what it costs, what the privacy policy says it sends out and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/cloak-local-ai-review',
      inLanguage: 'en',
      datePublished: '2026-10-30',
      dateModified: '2026-12-20',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'iPhone and iPad users evaluating an offline AI chat app',
      },
      about: [
        { '@type': 'Thing', name: 'Polyaura Cloak: Offline AI' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'iPhone' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/cloak-local-ai-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Cloak AI Review', item: 'https://www.promptquorum.com/power-local-llm/cloak-local-ai-review' },
      ],
    },
    },
    de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-de.webp',
      title: 'Cloak AI Test: Polyaura Cloak, Offline-KI auf dem iPhone',
      seoTitle: 'Cloak AI Test: Polyaura Cloak, Offline-KI auf dem iPhone',
      intro: 'Polyaura Cloak: Offline AI, zuvor als Cloak: Local AI gelistet, ist eine Chat-App zum Einmalkauf für iPhone und iPad von Polyaura LLC. Laut Entwickler läuft die KI nach einem einmaligen Modell-Download auf dem Gerät, ohne Konto. Dieser Test stützt sich auf den App-Store-Eintrag, die Website von Polyaura und die Datenschutzerklärung, geprüft am 20. Dezember 2026.',
      metaDescription: 'Polyaura Cloak (ehemals Cloak: Local AI) im Test: Offline-KI-Chat für iPhone und iPad zum Einmalkauf. Preis, Datenschutz, Version und offene Fragen.',
      twitterDescription: 'Cloak AI Test: was Polyaura Cloak auf iPhone und iPad ausführt, was es kostet, was laut Datenschutzerklärung gesendet wird und was unbelegt ist.',
      audience: 'Menschen mit iPhone oder iPad, die wissen wollen, was Polyaura Cloak auf dem Gerät ausführt, was es an den Entwickler sendet und was die Quellen belegen und was nicht.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Cloak AI Test',
      targetKeywords: [
        'cloak ai test',
        'polyaura cloak',
        'cloak ai app',
        'cloak local ai',
        'offline ki chat iphone',
        'cloak mac app',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI (ehemals Cloak: Local AI) ist eine Chat-App zum Einmalkauf für iPhone und iPad, die laut Entwickler die KI auf dem Gerät ausführt.** **Sie kostet 22,99 € im deutschen Store, und laut Datenschutzerklärung erhält Polyaura Ihre Gespräche nie.**',
      quickAnswerTop: {
        de: {
          question: 'Bleiben meine Chats in Cloak auf meinem Gerät?',
          answer: 'Laut Entwickler ja: Nach einem einmaligen Modell-Download läuft die KI auf dem Gerät, und Polyaura erhält nie Gespräche. Dieser Test hat die App weder ausprobiert noch ihren Netzwerkverkehr untersucht.',
          bullets: [
            'Einmalkauf für 22,99 € im deutschen [App Store](https://apps.apple.com/de/app/polyaura-cloak-offline-ai/id6781878402), ohne Abo (geprüft am 20. Dezember 2026).',
            'Das Modell wird bei der Einrichtung von Hugging Face geladen; danach arbeitet die KI laut Richtlinie ohne Internet.',
            'Der Eintrag nennt Englisch als einzige Sprache.',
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
          label: 'Was ist Cloak: Local AI?',
          anchor: 'what-is-cloak',
        },
        {
          label: 'Wo Ihre Chats laufen',
          anchor: 'where-it-runs',
        },
        {
          label: 'Bezugsquellen',
          anchor: 'get-it',
        },
        {
          label: 'Vom Entwickler genannte Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Datenschutzerklärung und Datenfluss',
          anchor: 'privacy',
        },
        {
          label: 'Für wen geeignet',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Konkurrenz und Alternativen',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI ist eine Chat-App zum Einmalkauf für iPhone und iPad, die laut Entwickler nach dem Modell-Download ohne Konto auf dem Gerät antwortet.' },
            { type: 'plain-terms', text: 'Sie kaufen die App einmal, öffnen sie und chatten; ein Modell müssen Sie nicht wählen. Zum Prüfen der Aussage aktivieren Sie nach dem Modell-Download den Flugmodus und senden eine Nachricht.' },
          ],
          items: [
            'Entwickler: Polyaura LLC veröffentlicht die App; die strukturierten Daten der Website nennen Alex Sahinidis als Gründer.',
            'Voraussetzungen: iOS oder iPadOS 18.0 oder neuer. Der Eintrag ist ab 18 Jahren freigegeben.',
            'Updates: Version 1.2.17 erschien am 17. Dezember 2026.',
            'Code: Closed Source, die Datenschutzaussagen lassen sich also nicht im Code prüfen.',
          ],
          callouts: [{ type: 'note', text: 'Dieser Test beruht auf dem App-Store-Eintrag, den Lookup-Daten von Apple, der Website von Polyaura und der Datenschutzerklärung, geprüft am 20. Dezember 2026. Es gab keine praktische Nutzung, keine Netzwerkanalyse und keinen Benchmark.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'Was ist Cloak: Local AI?',
          content: [
            '**Polyaura Cloak: Offline AI ist ein Chat-Assistent mit dem Untertitel „Unmetered AI you own.“** Sie öffnen die App, ein empfohlenes Modell wird für Sie vorbereitet, und Sie chatten, ohne ein Modell zu wählen oder etwas einzurichten. Dazu kommen Sprachmemos und ein Wochenrückblick namens Recap.',
            'Die Geschichte des Entwicklers beginnt mit einer Reise auf eine griechische Insel ohne Mobilfunk, aus der die Idee einer offline nutzbaren KI entstand. Auch andere Produkte heißen Cloak; dieser Test behandelt nur die App von Polyaura.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Wo Ihre Chats laufen',
          content: [
            '**Laut Entwickler läuft das Modell nach einem einmaligen Download auf dem Gerät; außer diesem Download verlassen es nur zwei optionale Dinge auf iPhone und iPad.**',
          ],
          items: [
            '**Modell-Download.** Bei der Einrichtung lädt Cloak sein KI-Modell per HTTPS von Hugging Face, das laut Richtlinie die IP-Adresse des Geräts und Anfragedaten sieht. Die Quellen nennen weder das Modell noch seine Größe.',
            '**Chat.** Ist das Modell auf dem Gerät, funktioniert die KI laut Richtlinie ohne Internetverbindung. Laut App-Beschreibung können Sie auf Geräten mit Apple Intelligence loslegen, ohne ein separates KI-Modell zu laden.',
            '**Sprachmemos und Recap (iPhone und iPad).** Laut Richtlinie werden Memos mit der Spracherkennung von Apple auf dem Gerät transkribiert. Recap baut die letzten sieben Tage aus Fotos, Standort und Sprachmemos auf, jeweils optional, und für das Verstehen von Fotos wird ein zusätzliches Modell geladen.',
            '**Speicherung.** Gespräche liegen im geräteeigenen Speicher; laut Richtlinie können iCloud- oder Computer-Backups sie enthalten. Auf iPhone und iPad bleiben Recap-Daten, angehängte Dokumente und heruntergeladene Modelle außerhalb der Backups.',
          ],
          note: 'Eine separate Mac-Version, Cloak: Local AI Chat, wurde am 20. Dezember 2026 im App Store nicht gefunden, und die frühere Mac-Seite von Polyaura leitet auf die iPhone-Seite weiter.',
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquellen',
          columns: [
            'Plattform',
            'Bezugsquelle',
          ],
          rows: [
            {
              'Plattform': 'iPhone und iPad',
              'Bezugsquelle': '[App Store](https://apps.apple.com/de/app/polyaura-cloak-offline-ai/id6781878402) („Polyaura Cloak: Offline AI“, kostenpflichtiger Download, ab iOS oder iPadOS 18.0)',
            },
            {
              'Plattform': 'Website',
              'Bezugsquelle': '[polyaura.com/cloak](https://polyaura.com/cloak/) (offizielle Produktseite, dazu das [Changelog](https://polyaura.com/changelog/))',
            },
            {
              'Plattform': 'Datenschutzerklärung',
              'Bezugsquelle': '[Datenschutzerklärung von Polyaura](https://polyaura.com/privacy) (gilt für iPhone und iPad; zuletzt aktualisiert am 19. Dezember 2026)',
            },
            {
              'Plattform': 'Quellcode',
              'Bezugsquelle': 'Kein öffentliches Repository gefunden',
            },
          ],
          note: 'Geprüfte Version: 1.2.17 vom 17. Dezember 2026 (Versionshinweis „Bug fixes and improvements“). Die App ist ein Einmalkauf für 22,99 € im deutschen Store, laut Polyaura ohne Abo und ohne In-App-Käufe. Version 1.1 (30. September 2026) brachte Sprachmemos und hob die Grenzen für Nachrichten und Memos auf, Version 1.2 (5. Oktober 2026) ergänzte Recap.',
        },
        features: {
          id: 'key-features',
          title: 'Vom Entwickler genannte Funktionen',
          content: [
            '**Alles Folgende stammt aus den App-Store-Einträgen, der Website von Polyaura und ihrem Changelog; nichts davon wurde getestet.**',
          ],
          items: [
            '**Chat.** Mehrere lokal gespeicherte Chat-Verläufe und ein anpassbarer System-Prompt.',
            '**Keine Einrichtung.** Kein Konto und keine Modellauswahl; das empfohlene Modell wird automatisch geladen und vorbereitet.',
            '**Sprachmemos (iPhone und iPad).** Aufnahmen werden zu Notizen, nächsten Schritten oder einem neuen Chat, mit bearbeitbaren Transkripten und einem Papierkorb für gelöschte Chats und Memos. Seit Version 1.2 lässt sich ein Gedanke über Siri, Kurzbefehle, das Kontrollzentrum, den Sperrbildschirm oder die Aktionstaste aufnehmen.',
            '**Recap (iPhone und iPad).** Eine Zusammenfassung der letzten sieben Tage aus beliebiger Kombination von Fotos, Standort und Sprachmemos.',
            '**Keine Nutzungsgrenzen.** Version 1.1 hat die Grenzen für Nachrichten und Memos entfernt.',
          ],
          note: 'Maßgeblich ist, was die installierte Version tatsächlich kann.',
        },
        privacy: {
          id: 'privacy',
          title: 'Datenschutzerklärung und Datenfluss',
          content: [
            '**Laut Datenschutzerklärung erhält Polyaura nie Gespräche, Prompts, Antworten, Sprachaufnahmen, Transkripte, Recaps, Fotos, Standortverlauf oder Dokumente, und Cloak hat weder Konten noch Werbung oder Tracking.** Außerdem nennt sie keine Analyse- oder Werbe-SDKs von Drittanbietern.',
            'Die App sendet Polyaura zwei optionale Dinge. Erstens die Antwort auf eine Frage bei der Einrichtung („What will you use Cloak for?“), auf Wunsch mit Text von bis zu 300 Zeichen und einer zufälligen Kennung je Antwort. Zweitens, nur wenn Sie „Share feature-use counts“ einschalten (standardmäßig aus, mit Bestätigung, dass Sie mindestens 18 sind), tägliche Zähler zu sechs Ereignissen, etwa „Onboarding gestartet“ oder „Recap gestartet“. Laut Richtlinie enthält keines von beiden eine Geräte-ID. Das App-Store-Datenschutzlabel, vom Entwickler ausgefüllt und von Apple nicht geprüft, führt Analytics, User Content und Usage Data als nicht mit Ihnen verknüpfte Daten auf.',
            'Hugging Face liefert die Modell-Downloads nach eigener Richtlinie aus. Netlify hostet polyaura.com und speichert laut Richtlinie Umfrageantworten und Tagessummen in der Region US East; Antworten werden nach 12 Monaten gelöscht.',
          ],
          callouts: [{ type: 'note', text: 'Richtlinie und Label sind Angaben des Entwicklers. Der Netzwerkverkehr wurde nicht geprüft, und es gibt keinen Quellcode zum Nachlesen.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen geeignet',
          items: [
            '**Besitzer von iPhone oder iPad,** die eine einfache Chat-App zum Einmalkauf ohne Konto und ohne Modellauswahl möchten.',
            '**Leser, die eine konkrete Richtlinie bevorzugen:** Sie nennt, was wann gesendet wird, und der Flugmodus-Test kann die Kernaussage prüfen.',
            '**Menschen, die Sprachmemos oder einen Wochenrückblick auf dem Telefon selbst verarbeiten möchten.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Praktisches Verhalten.** Dieser Test hat weder Antwortzeiten gemessen noch die Offline-Nutzung ausprobiert oder Antwortqualität, Akkuverbrauch und Erwärmung bewertet.',
            '**Das Modell.** Keine Quelle nennt es oder seine Download-Größe, und die Übergabe von Apple Intelligence wurde nicht getestet.',
            '**Quelle und Lizenz.** Es wurde kein öffentliches Repository gefunden, die Aussagen zum Umgang mit Daten lassen sich daher nicht im Code prüfen.',
            '**Netzwerkverkehr.** Richtlinie und Datenschutzlabel sind Aussagen des Entwicklers; keine wurde mit den tatsächlichen Anfragen der App verglichen.',
            '**Eine Mac-Version.** Am 20. Dezember 2026 wurde kein Mac-Eintrag gefunden, und die Quellen nennen keinen Grund.',
            '**Reputation.** Zum Prüfzeitpunkt hatte nur der US-Eintrag eine Bewertungsübersicht, mit vier Bewertungen.',
            '**Angaben des Herstellers.** Die Anfrage kam vom Betreiber der Website; Polyaura wurde nicht kontaktiert und hat sich nicht geäußert.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Konkurrenz und Alternativen',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Hauptunterschied',
          ],
          rows: [
            {
              'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
              'Plattformen': 'iOS, macOS',
              'Preis / Lizenz': 'Gratis / Closed Source',
              'Hauptunterschied': 'Führt offene Modelle per MLX auf dem Gerät aus',
            },
            {
              'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
              'Plattformen': 'iOS, Android',
              'Preis / Lizenz': 'Gratis / MIT',
              'Hauptunterschied': 'Quelloffener Chat, der von Ihnen gewählte Modelle lädt',
            },
            {
              'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
              'Plattformen': 'iOS, macOS',
              'Preis / Lizenz': '5,99 € einmalig / Closed Source',
              'Hauptunterschied': 'Kuratierte Modellbibliothek mit Siri- und Kurzbefehle-Anbindung',
            },
            {
              'App': '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
              'Plattformen': 'iOS, macOS',
              'Preis / Lizenz': 'Freemium / Closed Source',
              'Hauptunterschied': 'Standardmäßig Modelle auf dem Gerät, optional Cloud-Modelle in Pro',
            },
          ],
          note: 'Angaben zur Konkurrenz ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Welches KI-Modell nutzt Cloak?',
              a: 'Keine der Quellen nennt es. Laut Datenschutzerklärung lädt Cloak seine Modelle von Hugging Face, und der App-Vergleich von Polyaura spricht von einem empfohlenen Modell, das Cloak auswählt.',
            },
            {
              q: 'Gibt es eine Mac-Version von Cloak?',
              a: 'Nicht gefunden. Am 20. Dezember 2026 gab es im App Store keinen Eintrag für Cloak: Local AI Chat für den Mac, die Mac-Seite von Polyaura leitete auf die iPhone-Seite weiter, und die Datenschutzerklärung nannte nur iPhone und iPad.',
            },
            {
              q: 'Läuft Cloak auf Android oder Windows?',
              a: 'Nein. Der Eintrag und die Website von Polyaura decken iPhone und iPad ab.',
            },
            {
              q: 'Wie kann ich die Offline-Aussage selbst prüfen?',
              a: 'Laut Produktseite von Polyaura antwortet Cloak nach einem einmaligen Modell-Download auch im Flugmodus. Aktivieren Sie nach dem Download den Flugmodus und senden Sie eine Nachricht. Dieser Test hat das nicht durchgeführt.',
            },
            {
              q: 'Gibt es eine günstigere oder kostenlose Alternative zu Cloak?',
              a: 'Ja. Locally AI ist im App Store kostenlos, und Private LLM kostet einmalig 5,99 € im deutschen Store, Cloak dagegen 22,99 € (geprüft am 20. Dezember 2026).',
            },
            {
              q: 'Kann Cloak Deutsch?',
              a: 'Der App-Store-Eintrag nennt nur Englisch. Wie gut das Modell auf Deutsch antwortet, sagen die Quellen nicht. Locally AI führt in seinem Eintrag auch Deutsch auf.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'Polyaura Cloak: Offline AI ist eine kleine Chat-App zum Einmalkauf, die laut Entwickler ein empfohlenes Modell vorbereitet und auf dem Gerät antwortet, mit Sprachmemos und Recap. Die Datenschutzerklärung ist konkret darin, was gesendet wird, doch das Modell wird nicht genannt, der Code ist geschlossen, und hier wurde nichts getestet. Die App passt zu Lesern, die einen Chat auf dem Gerät ohne Einrichtung wollen und dafür 22,99 € ausgeben; wer eine kostenlose App oder eigene Modellwahl sucht, vergleicht [Locally AI](/de/power-local-llm/locally-ai-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Polyaura Cloak: Offline AI im App Store](https://apps.apple.com/de/app/polyaura-cloak-offline-ai/id6781878402) — Beschreibung, Preis, Datenschutzlabel, Voraussetzungen und Bewertungen, geprüft am 20. Dezember 2026.',
            '[Apple-Lookup-Daten zu Cloak](https://itunes.apple.com/lookup?id=6781878402&country=de) — Version, Veröffentlichungsdaten, Preis und Dateigröße, geprüft am 20. Dezember 2026.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/) und das [Changelog](https://polyaura.com/changelog/) — Produktseite, Funktionsliste und Versionsverlauf, geprüft am 20. Dezember 2026.',
            '[Datenschutzerklärung von Polyaura](https://polyaura.com/privacy) — Datenfluss, Umfrage, Nutzungszähler und Auftragsverarbeiter, zuletzt aktualisiert am 19. Dezember 2026.',
            '[App-Vergleich von Polyaura](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — Angaben des Herstellers zu Modell und Cloud-Nutzung, geprüft am 20. Dezember 2026.',
            '[Frühere Mac-Seite von Polyaura](https://polyaura.com/cloak/mac/) — leitet auf die iPhone-Seite weiter, geprüft am 20. Dezember 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Locally-AI-Test](/de/power-local-llm/locally-ai-review) — eine kostenlose Closed-Source-App, die offene Modelle auf iPhone und Mac ausführt.',
            '[PocketPal-AI-Test](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client auf dem Gerät für iOS und Android.',
            '[Private-LLM-Test](/de/power-local-llm/private-llm-review) — eine kostenpflichtige iPhone- und Mac-App mit kuratierter Modellbibliothek.',
            '[Enclave-AI-Test](/de/power-local-llm/enclave-ai-review) — eine Assistenten-App auf dem Gerät für iPhone, iPad und Mac mit optionaler Pro-Stufe.',
            '[Compass-Local-AI-Test](/de/power-local-llm/compass-local-ai-review) — eine kostenlose iPhone-Chat-App, die Apple Intelligence nutzte; nicht mehr im App Store (geprüft am 20. Dezember 2026).',
            '[Die besten lokalen LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere Übersicht für das iPhone.',
          ],
        },
      },
    },
    es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-es.webp',
      title: 'Reseña de Cloak AI: IA sin conexión de Polyaura en iPhone',
      seoTitle: 'Reseña de Cloak AI: IA sin conexión de Polyaura en iPhone',
      intro: 'Polyaura Cloak: Offline AI, antes publicada como Cloak: Local AI, es una app de chat de pago único para iPhone y iPad de Polyaura LLC. Según el desarrollador, la IA se ejecuta en el dispositivo tras una única descarga del modelo, sin cuenta. Esta reseña refleja la ficha de la App Store, el sitio web de Polyaura y su política de privacidad, comprobados el 20 de diciembre de 2026.',
      metaDescription: 'Reseña de Polyaura Cloak (antes Cloak: Local AI): chat de IA sin conexión de pago único para iPhone y iPad. Precio, privacidad, versión y dudas.',
      twitterDescription: 'Reseña de Cloak AI: qué ejecuta Polyaura Cloak en iPhone y iPad, cuánto cuesta, qué envía según la política de privacidad y qué está sin verificar.',
      audience: 'Personas con iPhone o iPad que quieren saber qué ejecuta Polyaura Cloak en el dispositivo, qué envía al desarrollador y qué confirman y qué no confirman las fuentes.',
      readTime: '6 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de Cloak AI',
      targetKeywords: [
        'cloak ia',
        'reseña cloak ai',
        'polyaura cloak',
        'cloak local ai',
        'chat ia sin conexión iphone',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI (antes Cloak: Local AI) es una app de chat de pago único para iPhone y iPad que, según su desarrollador, ejecuta la IA en el dispositivo.** **Cuesta 22,99 € en la tienda de España y la política de privacidad dice que Polyaura nunca recibe tus conversaciones.**',
      quickAnswerTop: {
        es: {
          question: '¿Cloak mantiene mis chats en mi dispositivo?',
          answer: 'Según el desarrollador, sí: tras una única descarga del modelo, la IA se ejecuta en el dispositivo y Polyaura nunca recibe las conversaciones. Esta reseña no probó la app ni inspeccionó su tráfico de red.',
          bullets: [
            'Compra única de 22,99 € en la [App Store](https://apps.apple.com/es/app/polyaura-cloak-offline-ai/id6781878402) de España, sin suscripción (comprobado el 20 de diciembre de 2026).',
            'El modelo se descarga de Hugging Face durante la configuración; después, según la política, la IA funciona sin internet.',
            'La ficha muestra el inglés como único idioma.',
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
          label: '¿Qué es Cloak: Local AI?',
          anchor: 'what-is-cloak',
        },
        {
          label: 'Dónde se ejecutan tus chats',
          anchor: 'where-it-runs',
        },
        {
          label: 'Cómo conseguirla',
          anchor: 'get-it',
        },
        {
          label: 'Funciones indicadas por el desarrollador',
          anchor: 'key-features',
        },
        {
          label: 'Política de privacidad y flujo de datos',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI es una app de chat de pago único para iPhone y iPad que, según su desarrollador, responde en el dispositivo y sin cuenta una vez descargado el modelo.' },
            { type: 'plain-terms', text: 'Compras la app una vez, la abres y chateas; no hay que elegir un modelo. Para comprobar la afirmación, activa el modo avión tras descargar el modelo y envía un mensaje.' },
          ],
          items: [
            'Desarrollador: Polyaura LLC publica la app, y los datos estructurados de su web nombran a Alex Sahinidis como fundador.',
            'Requisitos: iOS o iPadOS 18.0 o posterior. La ficha tiene clasificación 18+.',
            'Actualizaciones: la versión 1.2.17 se publicó el 17 de diciembre de 2026.',
            'Código: cerrado, así que las afirmaciones de privacidad no se pueden comprobar en el código.',
          ],
          callouts: [{ type: 'note', text: 'Esta reseña se basa en la ficha de la App Store, los datos de consulta de Apple, el sitio web de Polyaura y su política de privacidad, comprobados el 20 de diciembre de 2026. No hubo uso práctico, inspección de red ni pruebas de rendimiento.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: '¿Qué es Cloak: Local AI?',
          content: [
            '**Polyaura Cloak: Offline AI es un asistente de chat con el subtítulo «Unmetered AI you own.»** Abres la app, se prepara un modelo recomendado y chateas, sin elegir modelo ni configurar nada. También ofrece notas de voz y un resumen semanal llamado Recap.',
            'La historia del desarrollador parte de un viaje a una isla griega sin cobertura móvil, que le llevó a la idea de una IA que funcione sin conexión. Otros productos comparten el nombre Cloak; esta reseña trata solo la app publicada por Polyaura.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Dónde se ejecutan tus chats',
          content: [
            '**Según el desarrollador, el modelo se ejecuta en el dispositivo tras una única descarga; aparte de esa descarga, solo dos elementos opcionales salen del dispositivo en iPhone y iPad.**',
          ],
          items: [
            '**Descarga del modelo.** Durante la configuración, Cloak descarga su modelo de IA por HTTPS desde Hugging Face, que, según la política, ve la dirección IP del dispositivo y los datos de la solicitud. Las fuentes no nombran el modelo ni indican su tamaño.',
            '**Chat.** Cuando el modelo está en el dispositivo, la política dice que la IA funciona sin conexión a internet. La descripción de la app indica que en dispositivos con Apple Intelligence puedes empezar sin descargar un modelo de IA aparte.',
            '**Notas de voz y Recap (iPhone y iPad).** La política dice que las notas se transcriben con el reconocimiento de voz de Apple en el dispositivo. Recap reconstruye los últimos siete días a partir de Fotos, Ubicación y Notas de voz, cada una opcional, y la comprensión de fotos descarga un modelo adicional.',
            '**Almacenamiento.** Las conversaciones se guardan en el almacenamiento del propio dispositivo, y la política señala que las copias de seguridad de iCloud o del ordenador pueden incluirlas. En iPhone y iPad, los datos de Recap, los documentos adjuntos y los modelos descargados quedan fuera de las copias.',
          ],
          note: 'El 20 de diciembre de 2026 no se encontró en la App Store una versión aparte para Mac, Cloak: Local AI Chat, y la antigua página de Mac de Polyaura redirige a la de iPhone.',
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirla',
          columns: [
            'Plataforma',
            'Dónde conseguirla',
          ],
          rows: [
            {
              'Plataforma': 'iPhone y iPad',
              'Dónde conseguirla': '[App Store](https://apps.apple.com/es/app/polyaura-cloak-offline-ai/id6781878402) («Polyaura Cloak: Offline AI», descarga de pago, iOS o iPadOS 18.0 o posterior)',
            },
            {
              'Plataforma': 'Sitio web',
              'Dónde conseguirla': '[polyaura.com/cloak](https://polyaura.com/cloak/) (página oficial del producto y [registro de cambios](https://polyaura.com/changelog/))',
            },
            {
              'Plataforma': 'Política de privacidad',
              'Dónde conseguirla': '[Política de privacidad de Polyaura](https://polyaura.com/privacy) (cubre iPhone y iPad; última actualización el 19 de diciembre de 2026)',
            },
            {
              'Plataforma': 'Código fuente',
              'Dónde conseguirla': 'No se encontró ningún repositorio público',
            },
          ],
          note: 'Versión revisada: 1.2.17, del 17 de diciembre de 2026 (nota de versión «Bug fixes and improvements»). La app es una compra única de 22,99 € en la tienda de España, sin suscripción ni compras dentro de la app según Polyaura. La versión 1.1 (30 de septiembre de 2026) añadió Notas de voz y eliminó los límites de mensajes y notas, y la 1.2 (5 de octubre de 2026) añadió Recap.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones indicadas por el desarrollador',
          content: [
            '**Todo lo siguiente procede de las fichas de la App Store, el sitio web de Polyaura y su registro de cambios; nada se probó.**',
          ],
          items: [
            '**Chat.** Varios hilos de chat guardados en local y un prompt de sistema personalizable.',
            '**Sin configuración.** Sin cuenta ni selección de modelo; el modelo recomendado se descarga y se prepara automáticamente.',
            '**Notas de voz (iPhone y iPad).** Las grabaciones se convierten en notas, próximos pasos o un chat nuevo, con transcripciones editables y una papelera para chats y notas eliminados. Desde la versión 1.2 se puede grabar una idea desde Siri, Atajos, el Centro de control, la pantalla de bloqueo o el botón de acción.',
            '**Recap (iPhone y iPad).** Un resumen de los últimos siete días a partir de cualquier combinación de Fotos, Ubicación y Notas de voz.',
            '**Sin límites de uso.** La versión 1.1 eliminó los límites de mensajes y notas.',
          ],
          note: 'La versión instalada es la que decide qué funciona realmente.',
        },
        privacy: {
          id: 'privacy',
          title: 'Política de privacidad y flujo de datos',
          content: [
            '**La política de privacidad dice que Polyaura nunca recibe conversaciones, prompts, respuestas, grabaciones de voz, transcripciones, recaps, fotos, historial de ubicación ni documentos, y que Cloak no tiene cuentas, publicidad ni rastreo.** Tampoco nombra SDK de analítica o publicidad de terceros.',
            'La app envía a Polyaura dos elementos opcionales. Uno es la respuesta a una pregunta de configuración («What will you use Cloak for?»), con un texto opcional de hasta 300 caracteres y un identificador aleatorio por respuesta. El otro, solo si activas «Share feature-use counts» (desactivado por defecto, confirmando que tienes 18 años o más), son recuentos diarios de seis eventos, como el inicio de la configuración o el inicio de un recap. Según la política, ninguno incluye un identificador del dispositivo. La etiqueta de privacidad de la App Store, rellenada por el desarrollador y no verificada por Apple, enumera Analytics, User Content y Usage Data como datos no vinculados contigo.',
            'Hugging Face sirve las descargas de modelos según su propia política. Netlify aloja polyaura.com y, según la política, guarda las respuestas de la encuesta y los totales diarios en su región US East; las respuestas se eliminan a los 12 meses.',
          ],
          callouts: [{ type: 'note', text: 'La política y la etiqueta son declaraciones del desarrollador. No se inspeccionó el tráfico de red y no hay código fuente que leer.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Personas con iPhone o iPad** que quieren una app de chat sencilla de pago único, sin cuenta y sin modelo que elegir.',
            '**Quienes prefieren una política concreta:** indica qué se envía y cuándo, y la prueba del modo avión puede comprobar la afirmación central.',
            '**Quienes quieren procesar notas de voz o un resumen semanal en el propio teléfono.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Comportamiento real.** Esta reseña no cronometró respuestas, no probó el uso sin conexión ni valoró la calidad de las respuestas, el consumo de batería o el calentamiento.',
            '**El modelo.** Ninguna fuente lo nombra ni indica su tamaño de descarga, y no se probó cómo funciona el relevo con Apple Intelligence.',
            '**Código y licencia.** No se encontró ningún repositorio público, así que las afirmaciones sobre el tratamiento de datos no se pueden comprobar en el código.',
            '**Tráfico de red.** La política y la etiqueta de privacidad son declaraciones del desarrollador; ninguna se contrastó con las solicitudes reales de la app.',
            '**Una versión de Mac.** El 20 de diciembre de 2026 no se encontró ninguna ficha para Mac y las fuentes no dan ningún motivo.',
            '**Reputación.** En la comprobación, solo la ficha de EE. UU. mostraba valoraciones: cuatro.',
            '**Aportación del creador.** La petición vino del propietario del sitio; no se contactó con Polyaura y no hizo ningún comentario.',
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
              'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
              'Plataformas': 'iOS, macOS',
              'Precio / licencia': 'Gratis / Código cerrado',
              'Diferencia principal': 'Ejecuta modelos abiertos en el dispositivo con MLX',
            },
            {
              'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
              'Plataformas': 'iOS, Android',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia principal': 'Chat de código abierto que descarga los modelos que elijas',
            },
            {
              'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
              'Plataformas': 'iOS, macOS',
              'Precio / licencia': '5,99 € una vez / Código cerrado',
              'Diferencia principal': 'Biblioteca de modelos seleccionada, con integración con Siri y Atajos',
            },
            {
              'App': '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
              'Plataformas': 'iOS, macOS',
              'Precio / licencia': 'Freemium / Código cerrado',
              'Diferencia principal': 'Modelos en el dispositivo por defecto, modelos en la nube opcionales con Pro',
            },
          ],
          note: 'Los datos de la competencia cambian a menudo; comprueba el precio, la licencia y las plataformas de cada app en su propia ficha.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Qué modelo de IA usa Cloak?',
              a: 'Ninguna fuente lo nombra. La política de privacidad dice que Cloak descarga sus modelos de Hugging Face, y la comparativa de apps de Polyaura habla de un modelo recomendado que elige Cloak.',
            },
            {
              q: '¿Hay una versión de Cloak para Mac?',
              a: 'No se encontró. El 20 de diciembre de 2026 la App Store no tenía ficha de Cloak: Local AI Chat para Mac, la página de Mac de Polyaura redirigía a la de iPhone y la política de privacidad solo cubría iPhone y iPad.',
            },
            {
              q: '¿Funciona Cloak en Android o Windows?',
              a: 'No. La ficha y el sitio de Polyaura cubren iPhone y iPad.',
            },
            {
              q: '¿Cómo puedo comprobar yo mismo que funciona sin conexión?',
              a: 'La página del producto de Polyaura dice que Cloak responde en modo avión tras una única descarga del modelo. Activa el modo avión después de la descarga y envía un mensaje. Esta reseña no hizo esa prueba.',
            },
            {
              q: '¿Hay una alternativa más barata o gratuita a Cloak?',
              a: 'Sí. Locally AI es gratis en la App Store y Private LLM cuesta 5,99 € en un pago único en la tienda de España, frente a los 22,99 € de Cloak (comprobado el 20 de diciembre de 2026).',
            },
            {
              q: '¿Cloak funciona en español?',
              a: 'La ficha de la App Store solo indica inglés. Las fuentes no dicen qué tal responde el modelo en español. Locally AI incluye el español en su ficha.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'Polyaura Cloak: Offline AI es una app de chat pequeña y de pago único que, según su desarrollador, prepara un modelo recomendado y responde en el dispositivo, con Notas de voz y Recap. Su política de privacidad es concreta sobre lo que se envía, pero el modelo no se nombra, el código es cerrado y aquí no se probó nada. Encaja con quien quiera un chat en el dispositivo sin configuración y acepte pagar 22,99 €; quien busque una app gratuita o quiera elegir modelos debería comparar [Locally AI](/es/power-local-llm/locally-ai-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Polyaura Cloak: Offline AI en la App Store](https://apps.apple.com/es/app/polyaura-cloak-offline-ai/id6781878402) — descripción, precio, etiqueta de privacidad, requisitos y valoraciones, comprobados el 20 de diciembre de 2026.',
            '[Datos de consulta de Apple sobre Cloak](https://itunes.apple.com/lookup?id=6781878402&country=es) — versión, fechas de lanzamiento, precio y tamaño del archivo, comprobados el 20 de diciembre de 2026.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/) y su [registro de cambios](https://polyaura.com/changelog/) — página del producto, funciones e historial de versiones, comprobados el 20 de diciembre de 2026.',
            '[Política de privacidad de Polyaura](https://polyaura.com/privacy) — flujo de datos, encuesta, recuentos de uso y encargados del tratamiento, última actualización el 19 de diciembre de 2026.',
            '[Comparativa de apps de Polyaura](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — declaraciones del fabricante sobre el modelo y el uso de la nube, comprobadas el 20 de diciembre de 2026.',
            '[Antigua página de Mac de Polyaura](https://polyaura.com/cloak/mac/) — redirige a la página de iPhone, comprobado el 20 de diciembre de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita de código cerrado que ejecuta modelos abiertos en iPhone y Mac.',
            '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.',
            '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de pago para iPhone y Mac con una biblioteca de modelos seleccionada.',
            '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — una app de asistente en el dispositivo para iPhone, iPad y Mac con un nivel Pro opcional.',
            '[Reseña de Compass - Local AI](/es/power-local-llm/compass-local-ai-review) — una app de chat gratuita para iPhone que usaba Apple Intelligence; ya no está en la App Store (comprobado el 20 de diciembre de 2026).',
            '[Las mejores apps de LLM local para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — la guía más amplia para iPhone.',
          ],
        },
      },
    },
    fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-fr.webp',
      title: 'Test de Cloak AI : l’IA hors ligne de Polyaura sur iPhone',
      seoTitle: 'Test de Cloak AI : l’IA hors ligne de Polyaura sur iPhone',
      intro: 'Polyaura Cloak: Offline AI, auparavant publiée sous le nom Cloak: Local AI, est une application de chat à achat unique pour iPhone et iPad, éditée par Polyaura LLC. Selon le développeur, l’IA tourne sur l’appareil après un seul téléchargement du modèle, sans compte. Ce test reflète la fiche de l’App Store, le site de Polyaura et sa politique de confidentialité, consultés le 20 décembre 2026.',
      metaDescription: 'Test de Polyaura Cloak (ex-Cloak: Local AI) : chat IA hors ligne à achat unique sur iPhone et iPad. Prix, confidentialité, version et questions.',
      twitterDescription: 'Test de Cloak AI : ce que Polyaura Cloak exécute sur iPhone et iPad, son prix, ce qu’il envoie selon la politique de confidentialité et ce qui reste à vérifier.',
      audience: 'Les utilisateurs d’iPhone ou d’iPad qui veulent savoir ce que Polyaura Cloak exécute sur l’appareil, ce qu’il envoie au développeur, et ce que les sources confirment ou non.',
      readTime: '6 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'test de Cloak AI',
      targetKeywords: [
        'test cloak ai',
        'polyaura cloak',
        'cloak ai appli',
        'cloak local ai',
        'chat ia hors ligne iphone',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI (ex-Cloak: Local AI) est une appli de chat à achat unique pour iPhone et iPad qui, selon son développeur, exécute l’IA sur l’appareil.** **Elle coûte 22,99 € sur l’App Store français et, selon sa politique, Polyaura ne reçoit jamais vos conversations.**',
      quickAnswerTop: {
        fr: {
          question: 'Cloak garde-t-il mes conversations sur mon appareil ?',
          answer: 'Selon le développeur, oui : après un téléchargement unique du modèle, l’IA tourne sur l’appareil et Polyaura ne reçoit jamais les conversations. Ce test n’a ni essayé l’appli ni inspecté son trafic réseau.',
          bullets: [
            'Achat unique à 22,99 € sur l’[App Store](https://apps.apple.com/fr/app/polyaura-cloak-offline-ai/id6781878402) français, sans abonnement (vérifié le 20 décembre 2026).',
            'Le modèle est téléchargé depuis Hugging Face pendant la configuration ; ensuite, selon la politique, l’IA fonctionne sans internet.',
            'La fiche indique l’anglais comme seule langue.',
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
          label: 'Qu’est-ce que Cloak: Local AI ?',
          anchor: 'what-is-cloak',
        },
        {
          label: 'Où tournent vos conversations',
          anchor: 'where-it-runs',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions annoncées par le développeur',
          anchor: 'key-features',
        },
        {
          label: 'Politique de confidentialité et flux de données',
          anchor: 'privacy',
        },
        {
          label: 'À qui s’adresse-t-elle',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI est une appli de chat à achat unique pour iPhone et iPad qui, selon son développeur, répond sur l’appareil sans compte une fois le modèle téléchargé.' },
            { type: 'plain-terms', text: 'Vous achetez l’appli une fois, vous l’ouvrez et vous discutez ; aucun modèle à choisir. Pour vérifier l’affirmation, activez le mode avion après le téléchargement du modèle et envoyez un message.' },
          ],
          items: [
            'Éditeur : Polyaura LLC publie l’appli, et les données structurées de son site nomment Alex Sahinidis comme fondateur.',
            'Prérequis : iOS ou iPadOS 18.0 ou version ultérieure. La fiche est classée 18+.',
            'Mises à jour : la version 1.2.17 est sortie le 17 décembre 2026.',
            'Code : source fermée, les affirmations sur la confidentialité ne peuvent donc pas être vérifiées dans le code.',
          ],
          callouts: [{ type: 'note', text: 'Ce test repose sur la fiche de l’App Store, les données de recherche d’Apple, le site de Polyaura et sa politique de confidentialité, consultés le 20 décembre 2026. Il n’y a eu ni utilisation pratique, ni inspection du réseau, ni mesure de performances.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'Qu’est-ce que Cloak: Local AI ?',
          content: [
            '**Polyaura Cloak: Offline AI est un assistant de chat sous-titré « Unmetered AI you own. »** Vous ouvrez l’appli, un modèle recommandé est préparé et vous discutez, sans choisir de modèle ni rien configurer. Elle propose aussi des mémos vocaux et un récapitulatif hebdomadaire nommé Recap.',
            'L’histoire du développeur part d’un séjour sur une île grecque sans réseau mobile, qui lui a donné l’idée d’une IA fonctionnant hors ligne. D’autres produits portent le nom Cloak ; ce test ne traite que l’appli publiée par Polyaura.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Où tournent vos conversations',
          content: [
            '**Selon le développeur, le modèle tourne sur l’appareil après un téléchargement unique ; hormis ce téléchargement, seuls deux éléments facultatifs quittent l’appareil sur iPhone et iPad.**',
          ],
          items: [
            '**Téléchargement du modèle.** Lors de la configuration, Cloak télécharge son modèle d’IA en HTTPS depuis Hugging Face, qui, selon la politique, voit l’adresse IP de l’appareil et les informations de requête. Les sources ne nomment pas le modèle et n’en donnent pas la taille.',
            '**Chat.** Une fois le modèle sur l’appareil, la politique indique que l’IA fonctionne sans connexion internet. La description de l’appli précise que, sur les appareils avec Apple Intelligence, vous pouvez commencer sans télécharger de modèle d’IA séparé.',
            '**Mémos vocaux et Recap (iPhone et iPad).** La politique indique que les mémos sont transcrits par la reconnaissance vocale d’Apple, sur l’appareil. Recap reconstitue les sept derniers jours à partir de Photos, de la localisation et des mémos vocaux, chacun facultatif, et la compréhension des photos télécharge un modèle supplémentaire.',
            '**Stockage.** Les conversations sont conservées dans le stockage de l’appareil, et la politique précise que les sauvegardes iCloud ou sur ordinateur peuvent les inclure. Sur iPhone et iPad, les données de Recap, les documents joints et les modèles téléchargés sont exclus des sauvegardes.',
          ],
          note: 'Le 20 décembre 2026, aucune version Mac distincte, Cloak: Local AI Chat, n’a été trouvée sur l’App Store, et l’ancienne page Mac de Polyaura renvoie vers la page iPhone.',
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          columns: [
            'Plateforme',
            'Où l’obtenir',
          ],
          rows: [
            {
              'Plateforme': 'iPhone et iPad',
              'Où l’obtenir': '[App Store](https://apps.apple.com/fr/app/polyaura-cloak-offline-ai/id6781878402) (« Polyaura Cloak: Offline AI », téléchargement payant, iOS ou iPadOS 18.0 ou version ultérieure)',
            },
            {
              'Plateforme': 'Site web',
              'Où l’obtenir': '[polyaura.com/cloak](https://polyaura.com/cloak/) (page produit officielle et [journal des modifications](https://polyaura.com/changelog/))',
            },
            {
              'Plateforme': 'Politique de confidentialité',
              'Où l’obtenir': '[Politique de confidentialité de Polyaura](https://polyaura.com/privacy) (iPhone et iPad ; dernière mise à jour le 19 décembre 2026)',
            },
            {
              'Plateforme': 'Code source',
              'Où l’obtenir': 'Aucun dépôt public trouvé',
            },
          ],
          note: 'Version examinée : 1.2.17 du 17 décembre 2026 (note de version « Bug fixes and improvements »). L’appli est un achat unique à 22,99 € sur l’App Store français, sans abonnement ni achat intégré selon Polyaura. La version 1.1 (30 septembre 2026) a ajouté les mémos vocaux et supprimé les limites de messages et de mémos, et la version 1.2 (5 octobre 2026) a ajouté Recap.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions annoncées par le développeur',
          content: [
            '**Tout ce qui suit provient des fiches de l’App Store, du site de Polyaura et de son journal des modifications ; rien n’a été testé.**',
          ],
          items: [
            '**Chat.** Plusieurs fils de discussion stockés en local et un prompt système personnalisable.',
            '**Aucune configuration.** Ni compte ni choix de modèle ; le modèle recommandé est téléchargé et préparé automatiquement.',
            '**Mémos vocaux (iPhone et iPad).** Les enregistrements deviennent des notes, des prochaines étapes ou une nouvelle conversation, avec des transcriptions modifiables et une corbeille pour les conversations et mémos supprimés. Depuis la version 1.2, une idée peut être enregistrée depuis Siri, Raccourcis, le Centre de contrôle, l’écran verrouillé ou le bouton Action.',
            '**Recap (iPhone et iPad).** Un résumé des sept derniers jours à partir de n’importe quelle combinaison de Photos, de localisation et de mémos vocaux.',
            '**Aucune limite d’usage.** La version 1.1 a supprimé les limites de messages et de mémos.',
          ],
          note: 'La version installée fait foi pour ce qui fonctionne réellement.',
        },
        privacy: {
          id: 'privacy',
          title: 'Politique de confidentialité et flux de données',
          content: [
            '**La politique de confidentialité indique que Polyaura ne reçoit jamais les conversations, prompts, réponses, enregistrements vocaux, transcriptions, récapitulatifs, photos, historique de localisation ni documents, et que Cloak n’a ni compte, ni publicité, ni suivi.** Elle ne mentionne aucun SDK tiers d’analyse ou de publicité.',
            'L’appli envoie à Polyaura deux éléments facultatifs. D’abord la réponse à une question de configuration (« What will you use Cloak for? »), avec un texte facultatif de 300 caractères au plus et un identifiant aléatoire par réponse. Ensuite, uniquement si vous activez « Share feature-use counts » (désactivé par défaut, avec confirmation que vous avez 18 ans ou plus), des compteurs quotidiens de six événements, comme le début de la configuration ou d’un récapitulatif. Selon la politique, aucun ne contient d’identifiant d’appareil. L’étiquette de confidentialité de l’App Store, remplie par le développeur et non vérifiée par Apple, classe Analytics, User Content et Usage Data parmi les données non liées à vous.',
            'Hugging Face diffuse les téléchargements de modèles selon sa propre politique. Netlify héberge polyaura.com et, selon la politique, stocke les réponses au sondage et les totaux quotidiens dans sa région US East ; les réponses sont supprimées au bout de 12 mois.',
          ],
          callouts: [{ type: 'note', text: 'La politique et l’étiquette sont des déclarations du développeur. Le trafic réseau n’a pas été inspecté, et il n’existe pas de code source à lire.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'À qui s’adresse-t-elle',
          items: [
            '**Les possesseurs d’iPhone ou d’iPad** qui veulent une appli de chat simple, à achat unique, sans compte ni modèle à choisir.',
            '**Les lecteurs qui préfèrent une politique précise :** elle indique ce qui est envoyé et quand, et le test du mode avion permet de vérifier l’affirmation centrale.',
            '**Ceux qui veulent traiter des mémos vocaux ou un récapitulatif hebdomadaire sur le téléphone lui-même.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Le comportement en pratique.** Ce test n’a ni chronométré les réponses, ni essayé l’usage hors ligne, ni jugé la qualité des réponses, la consommation de batterie ou l’échauffement.',
            '**Le modèle.** Aucune source ne le nomme ni n’en donne la taille de téléchargement, et le relais avec Apple Intelligence n’a pas été testé.',
            '**Code source et licence.** Aucun dépôt public n’a été trouvé, donc les affirmations sur le traitement des données ne peuvent pas être vérifiées dans le code.',
            '**Trafic réseau.** La politique et l’étiquette de confidentialité sont des déclarations du développeur ; aucune n’a été comparée aux requêtes réelles de l’appli.',
            '**Une version Mac.** Aucune fiche Mac n’a été trouvée le 20 décembre 2026, et les sources n’en donnent pas la raison.',
            '**Réputation.** Au moment de la vérification, seule la fiche américaine affichait des évaluations : quatre.',
            '**Avis de l’éditeur.** La demande vient du propriétaire du site ; Polyaura n’a pas été contacté et n’a fait aucun commentaire.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Concurrents et alternatives',
          columns: [
            'Appli',
            'Plateformes',
            'Prix / licence',
            'Différence principale',
          ],
          rows: [
            {
              'Appli': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
              'Plateformes': 'iOS, macOS',
              'Prix / licence': 'Gratuit / Source fermée',
              'Différence principale': 'Exécute des modèles ouverts sur l’appareil via MLX',
            },
            {
              'Appli': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
              'Plateformes': 'iOS, Android',
              'Prix / licence': 'Gratuit / MIT',
              'Différence principale': 'Chat open source qui télécharge les modèles que vous choisissez',
            },
            {
              'Appli': '[Private LLM](/fr/power-local-llm/private-llm-review)',
              'Plateformes': 'iOS, macOS',
              'Prix / licence': '5,99 € une fois / Source fermée',
              'Différence principale': 'Bibliothèque de modèles sélectionnés, avec intégration à Siri et Raccourcis',
            },
            {
              'Appli': '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
              'Plateformes': 'iOS, macOS',
              'Prix / licence': 'Freemium / Source fermée',
              'Différence principale': 'Modèles sur l’appareil par défaut, modèles cloud facultatifs avec Pro',
            },
          ],
          note: 'Les informations sur la concurrence changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quel modèle d’IA Cloak utilise-t-il ?',
              a: 'Aucune source ne le nomme. La politique de confidentialité indique que Cloak télécharge ses modèles depuis Hugging Face, et le comparatif d’applis de Polyaura évoque un modèle recommandé, choisi par Cloak.',
            },
            {
              q: 'Existe-t-il une version Mac de Cloak ?',
              a: 'Aucune n’a été trouvée. Le 20 décembre 2026, l’App Store n’avait pas de fiche Cloak: Local AI Chat pour Mac, la page Mac de Polyaura renvoyait vers la page iPhone et la politique de confidentialité ne couvrait que l’iPhone et l’iPad.',
            },
            {
              q: 'Cloak fonctionne-t-il sur Android ou Windows ?',
              a: 'Non. La fiche et le site de Polyaura couvrent l’iPhone et l’iPad.',
            },
            {
              q: 'Comment vérifier moi-même l’affirmation du hors ligne ?',
              a: 'La page produit de Polyaura indique que Cloak répond en mode avion après un téléchargement unique du modèle. Activez le mode avion après le téléchargement puis envoyez un message. Ce test n’a pas été réalisé ici.',
            },
            {
              q: 'Existe-t-il une alternative moins chère ou gratuite à Cloak ?',
              a: 'Oui. Locally AI est gratuit sur l’App Store et Private LLM coûte 5,99 € en une fois sur l’App Store français, contre 22,99 € pour Cloak (vérifié le 20 décembre 2026).',
            },
            {
              q: 'Cloak parle-t-il français ?',
              a: 'La fiche de l’App Store n’indique que l’anglais. Les sources ne disent pas si le modèle répond bien en français. Locally AI mentionne le français dans sa fiche.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Polyaura Cloak: Offline AI est une petite appli de chat à achat unique qui, selon son développeur, prépare un modèle recommandé et répond sur l’appareil, avec les mémos vocaux et Recap. Sa politique de confidentialité est précise sur ce qui est envoyé, mais le modèle n’est pas nommé, le code est fermé et rien n’a été testé ici. Elle convient aux lecteurs qui veulent un chat sur l’appareil sans configuration et acceptent de payer 22,99 € ; ceux qui cherchent une appli gratuite ou veulent choisir leurs modèles comparent [Locally AI](/fr/power-local-llm/locally-ai-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Polyaura Cloak: Offline AI sur l’App Store](https://apps.apple.com/fr/app/polyaura-cloak-offline-ai/id6781878402) — description, prix, étiquette de confidentialité, prérequis et évaluations, consultés le 20 décembre 2026.',
            '[Données de recherche d’Apple sur Cloak](https://itunes.apple.com/lookup?id=6781878402&country=fr) — version, dates de sortie, prix et taille du fichier, consultés le 20 décembre 2026.',
            '[Polyaura : Cloak](https://polyaura.com/cloak/) et son [journal des modifications](https://polyaura.com/changelog/) — page produit, fonctions et historique des versions, consultés le 20 décembre 2026.',
            '[Politique de confidentialité de Polyaura](https://polyaura.com/privacy) — flux de données, sondage, compteurs d’usage et sous-traitants, dernière mise à jour le 19 décembre 2026.',
            '[Comparatif d’applis de Polyaura](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — déclarations de l’éditeur sur le modèle et le cloud, consultées le 20 décembre 2026.',
            '[Ancienne page Mac de Polyaura](https://polyaura.com/cloak/mac/) — renvoie vers la page iPhone, vérifié le 20 décembre 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures associées',
          items: [
            '[Test de Locally AI](/fr/power-local-llm/locally-ai-review) — une appli gratuite à source fermée qui exécute des modèles ouverts sur iPhone et Mac.',
            '[Test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l’appareil pour iOS et Android.',
            '[Test de Private LLM](/fr/power-local-llm/private-llm-review) — une appli payante pour iPhone et Mac avec une bibliothèque de modèles sélectionnés.',
            '[Test d’Enclave AI](/fr/power-local-llm/enclave-ai-review) — une appli d’assistant sur l’appareil pour iPhone, iPad et Mac, avec un niveau Pro facultatif.',
            '[Test de Compass - Local AI](/fr/power-local-llm/compass-local-ai-review) — une appli de chat gratuite pour iPhone qui utilisait Apple Intelligence ; elle n’est plus sur l’App Store (vérifié le 20 décembre 2026).',
            '[Les meilleures applis LLM locales pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le guide plus large pour iPhone.',
          ],
        },
      },
    },
    ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-ja.webp',
      title: 'Cloak AIレビュー：iPhone向けオフラインAI',
      seoTitle: 'Cloak AIレビュー：iPhone向けオフラインAI',
      intro: 'Polyaura Cloak: Offline AI（旧掲載名Cloak: Local AI）は、Polyaura LLCが提供する買い切り型のiPhone・iPad向けチャットアプリです。開発者によれば、モデルを一度ダウンロードした後はAIが端末上で動作し、アカウントは不要です。このレビューは、2026年12月20日に確認したApp Storeの掲載情報、Polyauraの公式サイト、プライバシーポリシーに基づきます。',
      metaDescription: 'Cloak AI（Polyaura Cloak、旧Cloak: Local AI）のレビュー。買い切りのiPhone・iPad向けオフラインAIチャットアプリの価格、プライバシー、最新版、未確認の点を整理しました。',
      twitterDescription: 'Cloak AIのレビュー。Polyaura CloakがiPhone・iPadで何を実行するか、価格、ポリシー上の送信情報、未確認の点をまとめました。',
      audience: 'Polyaura Cloakが端末上で何を実行し、開発者に何を送るのか、情報源が何を確認していて何を確認していないのかを知りたいiPhone・iPadユーザー。',
      readTime: '6分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Cloak AI レビュー',
      targetKeywords: [
        'cloak ai',
        'cloak アプリ',
        'polyaura cloak',
        'cloak local ai レビュー',
        'オフライン ai チャット iphone',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI（旧Cloak: Local AI）は、開発者によればAIを端末上で実行する、買い切り型のiPhone・iPad向けチャットアプリです。** **日本のストアでの価格は¥3,000で、ポリシーによればPolyauraが会話を受け取ることはありません。**',
      quickAnswerTop: {
        ja: {
          question: 'Cloakは会話を端末内にとどめますか？',
          answer: '開発者によれば、はい。モデルを一度ダウンロードした後はAIが端末上で動作し、Polyauraが会話を受け取ることはありません。このレビューでは、アプリの動作確認も通信の検査も行っていません。',
          bullets: [
            '日本の[App Store](https://apps.apple.com/jp/app/polyaura-cloak-offline-ai/id6781878402)では¥3,000の買い切りで、サブスクリプションはありません（2026年12月20日確認）。',
            'モデルは初期設定中にHugging Faceからダウンロードされ、その後はポリシー上、インターネットなしで動作します。',
            '掲載ページの対応言語は英語のみです。',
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
          label: 'Cloak: Local AIとは',
          anchor: 'what-is-cloak',
        },
        {
          label: 'チャットが動作する場所',
          anchor: 'where-it-runs',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '開発者が挙げる機能',
          anchor: 'key-features',
        },
        {
          label: 'プライバシーポリシーとデータの流れ',
          anchor: 'privacy',
        },
        {
          label: 'おすすめの人',
          anchor: 'who-should-use',
        },
        {
          label: '確認できなかった点',
          anchor: 'who-should-not-use',
        },
        {
          label: '競合と代替アプリ',
          anchor: 'vs-alternatives',
        },
        {
          label: 'よくある質問',
          anchor: 'faq',
        },
        {
          label: '結論',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AIは、開発者によればモデルをダウンロードした後、アカウントなしで端末上で回答する、買い切り型のiPhone・iPad向けチャットアプリです。' },
            { type: 'plain-terms', text: 'アプリを一度購入して開き、そのままチャットします。モデルを選ぶ必要はありません。主張を確かめるには、モデルのダウンロード後に機内モードをオンにしてメッセージを送ります。' },
          ],
          items: [
            '開発元：Polyaura LLCが公開しており、サイトの構造化データは創業者としてAlex Sahinidisの名前を挙げています。',
            '動作条件：iOS／iPadOS 18.0以降。掲載ページの年齢区分は18+です。',
            '更新：バージョン1.2.17は2026年12月17日にリリースされました。',
            'ソース：クローズドソースのため、プライバシーに関する主張をコードで確認することはできません。',
          ],
          callouts: [{ type: 'note', text: 'このレビューは、2026年12月20日に確認したApp Storeの掲載情報、Appleのルックアップデータ、Polyauraの公式サイト、プライバシーポリシーに基づきます。実機での使用、通信の検査、ベンチマークは行っていません。' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'Cloak: Local AIとは',
          content: [
            '**Polyaura Cloak: Offline AIは、「Unmetered AI you own.」というサブタイトルを持つチャットアシスタントです。** アプリを開くと推奨モデルが準備され、モデルを選んだり設定したりせずにチャットできます。ボイスメモと、Recapという週次の振り返りもあります。',
            '開発者の話は、携帯電波のないギリシャの島での出来事から始まり、オフラインで使えるAIという発想につながったというものです。Cloakという名前の製品は他にもあります。このレビューが扱うのはPolyauraが公開するアプリだけです。',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'チャットが動作する場所',
          content: [
            '**開発者によれば、モデルは一度ダウンロードした後は端末上で動作します。このダウンロードのほかに端末の外へ出るのは、iPhone・iPadでは任意の2点だけです。**',
          ],
          items: [
            '**モデルのダウンロード。** 初期設定中、CloakはHTTPSでHugging FaceからAIモデルをダウンロードします。ポリシーによれば、Hugging Faceは端末のIPアドレスとリクエスト情報を受け取ります。モデル名もサイズも、情報源には記載がありません。',
            '**チャット。** モデルが端末に入った後は、ポリシー上、AIはインターネット接続なしで動作します。アプリの説明によると、Apple Intelligence対応端末では、別のAIモデルをダウンロードしなくても使い始められます。',
            '**ボイスメモとRecap（iPhone・iPad）。** ポリシーによれば、メモはAppleのオンデバイス音声認識で文字起こしされます。Recapは直近7日間を写真、位置情報、ボイスメモ（いずれも任意）から再構成し、写真の理解には追加モデルがダウンロードされます。',
            '**保存。** 会話は端末自身のストレージに保存され、ポリシーによればiCloudやパソコンのバックアップに含まれることがあります。iPhone・iPadでは、Recapのデータ、添付した書類、ダウンロード済みモデルはバックアップから除外されます。',
          ],
          note: 'Mac向けの別アプリCloak: Local AI Chatは、2026年12月20日の時点でApp Storeに見つからず、PolyauraのかつてのMac向けページはiPhone向けページに転送されます。',
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          columns: [
            'プラットフォーム',
            '入手先',
          ],
          rows: [
            {
              'プラットフォーム': 'iPhone・iPad',
              '入手先': '[App Store](https://apps.apple.com/jp/app/polyaura-cloak-offline-ai/id6781878402)（「Polyaura Cloak: Offline AI」、有料ダウンロード、iOS／iPadOS 18.0以降）',
            },
            {
              'プラットフォーム': 'Webサイト',
              '入手先': '[polyaura.com/cloak](https://polyaura.com/cloak/)（公式製品ページと[更新履歴](https://polyaura.com/changelog/)）',
            },
            {
              'プラットフォーム': 'プライバシーポリシー',
              '入手先': '[Polyauraのプライバシーポリシー](https://polyaura.com/privacy)（iPhoneとiPadが対象。最終更新は2026年12月19日）',
            },
            {
              'プラットフォーム': 'ソースコード',
              '入手先': '公開リポジトリは見つかりませんでした',
            },
          ],
          note: '確認したバージョンは2026年12月17日の1.2.17です（リリースノートは「Bug fixes and improvements」）。日本のストアでは¥3,000の買い切りで、Polyauraによればサブスクリプションもアプリ内課金もありません。バージョン1.1（2026年9月30日）でボイスメモが加わりメッセージとメモの上限がなくなり、バージョン1.2（2026年10月5日）でRecapが加わりました。',
        },
        features: {
          id: 'key-features',
          title: '開発者が挙げる機能',
          content: [
            '**以下はすべてApp Storeの掲載情報、Polyauraのサイト、更新履歴に基づくもので、動作確認は行っていません。**',
          ],
          items: [
            '**チャット。** 端末内に保存される複数のチャットスレッドと、カスタマイズできるシステムプロンプト。',
            '**セットアップ不要。** アカウントもモデル選択も不要で、推奨モデルが自動でダウンロードされ準備されます。',
            '**ボイスメモ（iPhone・iPad）。** 録音をメモ、次のステップ、新しいチャットに変換でき、編集できる文字起こしと、削除したチャットやメモ用のゴミ箱があります。バージョン1.2以降は、Siri、ショートカット、コントロールセンター、ロック画面、アクションボタンから思いつきを録音できます。',
            '**Recap（iPhone・iPad）。** 写真、位置情報、ボイスメモを自由に組み合わせて、直近7日間の要約を作ります。',
            '**利用上限なし。** バージョン1.1でメッセージとメモの上限がなくなりました。',
          ],
          note: '実際に何ができるかは、インストールしたビルドが最終的な判断材料です。',
        },
        privacy: {
          id: 'privacy',
          title: 'プライバシーポリシーとデータの流れ',
          content: [
            '**プライバシーポリシーによれば、Polyauraは会話、プロンプト、回答、音声録音、文字起こし、Recap、写真、位置情報履歴、書類を一切受け取らず、Cloakにはアカウント、広告、トラッキングがありません。** サードパーティの分析SDKや広告SDKも挙げられていません。',
            'アプリがPolyauraに送るのは任意の2点です。1つは初期設定の質問（「What will you use Cloak for?」）への回答で、任意の300字以内の文章と回答ごとのランダムなIDが付きます。もう1つは、「Share feature-use counts」をオンにした場合のみ（初期状態はオフで、18歳以上であることの確認が必要）送られる、オンボーディング開始やRecap開始など6種類のイベントの日次カウントです。ポリシーによれば、どちらにも端末識別子は含まれません。App Storeのプライバシーラベルは開発者自身の記入で、Appleは検証していません。そこではAnalytics、User Content、Usage Dataが「ユーザーに関連付けられないデータ」とされています。',
            'モデルのダウンロードはHugging Faceが自社のポリシーに基づいて配信します。Netlifyはpolyaura.comをホストしており、ポリシーによればアンケート回答と日次合計を米国東部リージョンに保存し、回答は12か月後に削除されます。',
          ],
          callouts: [{ type: 'note', text: 'ポリシーとラベルは開発者の申告です。通信の検査は行っておらず、読めるソースコードもありません。' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'おすすめの人',
          items: [
            '**iPhoneやiPadをお持ちで、** アカウント不要・モデル選択不要の買い切り型チャットアプリを求める人。',
            '**具体的なポリシーを好む人。** 何がいつ送られるかが書かれており、機内モードのテストで中心的な主張を確かめられます。',
            '**ボイスメモや週次の振り返りを端末内で処理したい人。**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかった点',
          items: [
            '**実際の動作。** このレビューでは、回答時間の計測、オフライン動作の確認、回答品質・電池消費・発熱の評価を行っていません。',
            '**モデル。** どの情報源もモデル名やダウンロードサイズを示しておらず、Apple Intelligenceへの切り替えの挙動も検証していません。',
            '**ソースとライセンス。** 公開リポジトリが見つからないため、データの扱いに関する主張をコードで確認できません。',
            '**通信。** ポリシーとプライバシーラベルは開発者の申告であり、アプリの実際のリクエストとは照合していません。',
            '**Mac版。** 2026年12月20日の時点でMac向けの掲載は見つからず、情報源は理由を示していません。',
            '**評判。** 確認時点で評価が表示されていたのは米国ストアの掲載ページのみで、4件でした。',
            '**開発者のコメント。** 依頼はサイト運営者からのもので、Polyauraには連絡しておらず、コメントもありません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替アプリ',
          columns: [
            'アプリ',
            '対応',
            '価格/ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
              '対応': 'iOS、macOS',
              '価格/ライセンス': '無料 / クローズドソース',
              '主な違い': 'MLXでオープンモデルを端末上で実行',
            },
            {
              'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
              '対応': 'iOS、Android',
              '価格/ライセンス': '無料 / MIT',
              '主な違い': '選んだモデルをダウンロードするオープンソースのチャット',
            },
            {
              'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
              '対応': 'iOS、macOS',
              '価格/ライセンス': '¥800買い切り / クローズドソース',
              '主な違い': 'Siriやショートカットと連携する厳選モデルライブラリ',
            },
            {
              'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
              '対応': 'iOS、macOS',
              '価格/ライセンス': 'フリーミアム / クローズドソース',
              '主な違い': '標準は端末内モデル、Proではクラウドモデルも任意で利用可',
            },
          ],
          note: '競合アプリの情報は変わりやすいため、各アプリの掲載ページで最新の価格、ライセンス、対応プラットフォームをご確認ください。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'CloakはどのAIモデルを使っていますか？',
              a: 'どの情報源もモデル名を挙げていません。プライバシーポリシーによればCloakはHugging Faceからモデルをダウンロードし、Polyauraのアプリ比較ページは、Cloakが選ぶ推奨モデルが1つあるとしています。',
            },
            {
              q: 'CloakにMac版はありますか？',
              a: '見つかりませんでした。2026年12月20日の時点で、App StoreにMac向けCloak: Local AI Chatの掲載はなく、PolyauraのMac向けページはiPhone向けページに転送され、プライバシーポリシーの対象はiPhoneとiPadだけでした。',
            },
            {
              q: 'CloakはAndroidやWindowsで動きますか？',
              a: 'いいえ。掲載ページもPolyauraのサイトも、対象はiPhoneとiPadです。',
            },
            {
              q: 'オフラインで動くという主張を自分で確かめるには？',
              a: 'Polyauraの製品ページは、モデルを一度ダウンロードすれば機内モードでも回答するとしています。ダウンロード後に機内モードをオンにしてメッセージを送ってください。このレビューではそのテストを行っていません。',
            },
            {
              q: 'Cloakより安い、または無料の代替アプリはありますか？',
              a: 'あります。Locally AIはApp Storeで無料、Private LLMは日本のストアで¥800の買い切りです。Cloakは¥3,000です（2026年12月20日確認）。',
            },
            {
              q: 'Cloakは日本語に対応していますか？',
              a: 'App Storeの掲載ページにある言語は英語のみです。モデルが日本語でどの程度回答できるかは、情報源に記載がありません。Locally AIの掲載ページには日本語が含まれます。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'Polyaura Cloak: Offline AIは、開発者によれば推奨モデルを準備して端末上で回答する小さな買い切り型チャットアプリで、ボイスメモとRecapもあります。プライバシーポリシーは何が送られるかを具体的に書いていますが、モデル名は示されず、コードは非公開で、ここでは何もテストしていません。設定不要の端末内チャットを求め、¥3,000を支払える人に向いています。無料アプリを探している人やモデルを自分で選びたい人は、[Locally AI](/ja/power-local-llm/locally-ai-review)や[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)と比べてください。',
        },
        sources: {
          id: 'sources',
          title: '情報源',
          items: [
            '[App StoreのPolyaura Cloak: Offline AI](https://apps.apple.com/jp/app/polyaura-cloak-offline-ai/id6781878402) — 説明、価格、プライバシーラベル、動作条件、評価。2026年12月20日確認。',
            '[CloakのAppleルックアップデータ](https://itunes.apple.com/lookup?id=6781878402&country=jp) — バージョン、リリース日、価格、ファイルサイズ。2026年12月20日確認。',
            '[Polyaura: Cloak](https://polyaura.com/cloak/)と[更新履歴](https://polyaura.com/changelog/) — 製品ページ、機能一覧、リリース履歴。2026年12月20日確認。',
            '[Polyauraのプライバシーポリシー](https://polyaura.com/privacy) — データの流れ、アンケート、機能利用カウント、委託先。最終更新は2026年12月19日。',
            '[Polyauraのアプリ比較ページ](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — モデルとクラウド利用に関する開発元の記述。2026年12月20日確認。',
            '[Polyauraの旧Mac向けページ](https://polyaura.com/cloak/mac/) — iPhone向けページに転送されます。2026年12月20日確認。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — オープンモデルをiPhoneとMacで動かす、無料のクローズドソースアプリ。',
            '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの、無料でオープンソースの端末内チャットクライアント。',
            '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — 厳選モデルライブラリを備えた、iPhoneとMac向けの有料アプリ。',
            '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — iPhone、iPad、Mac向けで、任意のProプランがある端末内アシスタントアプリ。',
            '[Compass - Local AIレビュー](/ja/power-local-llm/compass-local-ai-review) — Apple Intelligenceを使っていた無料のiPhoneチャットアプリ。現在はApp Storeにありません（2026年12月20日確認）。',
            '[2026年版 iPhone向けローカルLLMアプリ比較](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較記事。',
          ],
        },
      },
    },
    pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-pt.webp',
      title: 'Análise do Cloak AI: IA offline da Polyaura no iPhone',
      seoTitle: 'Análise do Cloak AI: IA offline da Polyaura no iPhone',
      intro: 'O Polyaura Cloak: Offline AI, antes listado como Cloak: Local AI, é um app de chat de pagamento único para iPhone e iPad, da Polyaura LLC. Segundo o desenvolvedor, a IA roda no aparelho depois de um único download do modelo, sem conta. Esta análise reflete a página da App Store, o site da Polyaura e a política de privacidade, verificados em 20 de dezembro de 2026.',
      metaDescription: 'Análise do Polyaura Cloak (antes Cloak: Local AI): chat de IA offline de pagamento único no iPhone e iPad. Preço, privacidade, versão e dúvidas.',
      twitterDescription: 'Análise do Cloak AI: o que o Polyaura Cloak executa no iPhone e no iPad, quanto custa, o que envia segundo a política de privacidade e o que falta verificar.',
      audience: 'Quem tem iPhone ou iPad e quer saber o que o Polyaura Cloak executa no aparelho, o que envia ao desenvolvedor e o que as fontes confirmam e não confirmam.',
      readTime: '6 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'análise do Cloak AI',
      targetKeywords: [
        'análise cloak ai',
        'cloak',
        'polyaura cloak',
        'cloak local ai',
        'chat de ia offline iphone',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**O Polyaura Cloak: Offline AI (antes Cloak: Local AI) é um app de chat de pagamento único para iPhone e iPad que, segundo o desenvolvedor, executa a IA no aparelho.** **Custa R$ 129,90 na loja brasileira, e a política diz que a Polyaura nunca recebe suas conversas.**',
      quickAnswerTop: {
        pt: {
          question: 'O Cloak mantém meus chats no meu aparelho?',
          answer: 'Segundo o desenvolvedor, sim: depois de um único download do modelo, a IA roda no aparelho e a Polyaura nunca recebe as conversas. Esta análise não testou o app nem inspecionou o tráfego de rede dele.',
          bullets: [
            'Compra única de R$ 129,90 na [App Store](https://apps.apple.com/br/app/polyaura-cloak-offline-ai/id6781878402) do Brasil, sem assinatura (verificado em 20 de dezembro de 2026).',
            'O modelo é baixado do Hugging Face durante a configuração; depois, segundo a política, a IA funciona sem internet.',
            'A página mostra o inglês como único idioma.',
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
          label: 'O que é o Cloak: Local AI?',
          anchor: 'what-is-cloak',
        },
        {
          label: 'Onde seus chats rodam',
          anchor: 'where-it-runs',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Recursos listados pelo desenvolvedor',
          anchor: 'key-features',
        },
        {
          label: 'Política de privacidade e fluxo de dados',
          anchor: 'privacy',
        },
        {
          label: 'Para quem é',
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
          label: 'Veredito',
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
            { type: 'one-sentence', text: 'O Polyaura Cloak: Offline AI é um app de chat de pagamento único para iPhone e iPad que, segundo o desenvolvedor, responde no aparelho e sem conta depois de baixar o modelo.' },
            { type: 'plain-terms', text: 'Você compra o app uma vez, abre e conversa; não há modelo para escolher. Para testar a afirmação, ative o modo avião depois de baixar o modelo e envie uma mensagem.' },
          ],
          items: [
            'Desenvolvedor: a Polyaura LLC publica o app, e os dados estruturados do site citam Alex Sahinidis como fundador.',
            'Requisitos: iOS ou iPadOS 18.0 ou posterior. A página tem classificação 18+.',
            'Atualizações: a versão 1.2.17 saiu em 17 de dezembro de 2026.',
            'Código: fechado, então as afirmações de privacidade não podem ser conferidas no código.',
          ],
          callouts: [{ type: 'note', text: 'Esta análise se baseia na página da App Store, nos dados de consulta da Apple, no site da Polyaura e na política de privacidade, verificados em 20 de dezembro de 2026. Não houve uso prático, inspeção de rede nem benchmark.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'O que é o Cloak: Local AI?',
          content: [
            '**O Polyaura Cloak: Offline AI é um assistente de chat com o subtítulo "Unmetered AI you own."** Você abre o app, um modelo recomendado é preparado e você conversa, sem escolher modelo nem configurar nada. Ele também oferece Notas de Voz e um resumo semanal chamado Recap.',
            'A história do desenvolvedor começa com uma viagem a uma ilha grega sem sinal de celular, que o levou à ideia de uma IA que funcione offline. Outros produtos usam o nome Cloak; esta análise trata apenas do app publicado pela Polyaura.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Onde seus chats rodam',
          content: [
            '**Segundo o desenvolvedor, o modelo roda no aparelho depois de um único download; além desse download, só dois itens opcionais saem do aparelho no iPhone e no iPad.**',
          ],
          items: [
            '**Download do modelo.** Durante a configuração, o Cloak baixa seu modelo de IA por HTTPS do Hugging Face, que, segundo a política, vê o endereço IP do aparelho e as informações da requisição. As fontes não nomeiam o modelo nem informam o tamanho dele.',
            '**Chat.** Com o modelo no aparelho, a política diz que a IA funciona sem conexão com a internet. A descrição do app informa que, em aparelhos com Apple Intelligence, dá para começar sem baixar um modelo de IA separado.',
            '**Notas de Voz e Recap (iPhone e iPad).** A política diz que as notas são transcritas pelo reconhecimento de fala da Apple no aparelho. O Recap reconstrói os últimos sete dias a partir de Fotos, Localização e Notas de Voz, cada um opcional, e o entendimento de fotos baixa um modelo adicional.',
            '**Armazenamento.** As conversas ficam no armazenamento do próprio aparelho, e a política observa que backups do iCloud ou do computador podem incluí-las. No iPhone e no iPad, os dados do Recap, os documentos anexados e os modelos baixados ficam fora dos backups.',
          ],
          note: 'Em 20 de dezembro de 2026, uma versão separada para Mac, Cloak: Local AI Chat, não foi encontrada na App Store, e a antiga página do Mac da Polyaura redireciona para a do iPhone.',
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          columns: [
            'Plataforma',
            'Onde obter',
          ],
          rows: [
            {
              'Plataforma': 'iPhone e iPad',
              'Onde obter': '[App Store](https://apps.apple.com/br/app/polyaura-cloak-offline-ai/id6781878402) ("Polyaura Cloak: Offline AI", download pago, iOS ou iPadOS 18.0 ou posterior)',
            },
            {
              'Plataforma': 'Site',
              'Onde obter': '[polyaura.com/cloak](https://polyaura.com/cloak/) (página oficial do produto e [registro de alterações](https://polyaura.com/changelog/))',
            },
            {
              'Plataforma': 'Política de privacidade',
              'Onde obter': '[Política de privacidade da Polyaura](https://polyaura.com/privacy) (cobre iPhone e iPad; última atualização em 19 de dezembro de 2026)',
            },
            {
              'Plataforma': 'Código-fonte',
              'Onde obter': 'Nenhum repositório público encontrado',
            },
          ],
          note: 'Versão analisada: 1.2.17, de 17 de dezembro de 2026 (nota de versão "Bug fixes and improvements"). O app é uma compra única de R$ 129,90 na loja brasileira, sem assinatura nem compras dentro do app segundo a Polyaura. A versão 1.1 (30 de setembro de 2026) trouxe as Notas de Voz e removeu os limites de mensagens e de notas, e a 1.2 (5 de outubro de 2026) acrescentou o Recap.',
        },
        features: {
          id: 'key-features',
          title: 'Recursos listados pelo desenvolvedor',
          content: [
            '**Tudo o que segue vem das páginas da App Store, do site da Polyaura e do registro de alterações; nada foi testado.**',
          ],
          items: [
            '**Chat.** Várias conversas guardadas localmente e um prompt de sistema personalizável.',
            '**Sem configuração.** Sem conta e sem escolha de modelo; o modelo recomendado é baixado e preparado automaticamente.',
            '**Notas de Voz (iPhone e iPad).** As gravações viram anotações, próximos passos ou um novo chat, com transcrições editáveis e uma Lixeira para chats e notas excluídos. Desde a versão 1.2, é possível gravar um pensamento pela Siri, pelos Atalhos, pela Central de Controle, pela tela de bloqueio ou pelo botão de ação.',
            '**Recap (iPhone e iPad).** Um resumo dos últimos sete dias feito a partir de qualquer combinação de Fotos, Localização e Notas de Voz.',
            '**Sem limites de uso.** A versão 1.1 removeu os limites de mensagens e de notas.',
          ],
          note: 'O que vale é o que a versão instalada realmente faz.',
        },
        privacy: {
          id: 'privacy',
          title: 'Política de privacidade e fluxo de dados',
          content: [
            '**A política de privacidade diz que a Polyaura nunca recebe conversas, prompts, respostas, gravações de voz, transcrições, recaps, fotos, histórico de localização nem documentos, e que o Cloak não tem contas, publicidade nem rastreamento.** Ela também não cita SDKs de terceiros para análise ou publicidade.',
            'O app envia à Polyaura dois itens opcionais. Um é a resposta a uma pergunta de configuração ("What will you use Cloak for?"), com um texto opcional de até 300 caracteres e um identificador aleatório por resposta. O outro, só se você ativar "Share feature-use counts" (desativado por padrão, com confirmação de que você tem 18 anos ou mais), são contagens diárias de seis eventos, como a configuração iniciada ou um recap iniciado. Segundo a política, nenhum dos dois traz um identificador do aparelho. O selo de privacidade da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, lista Analytics, User Content e Usage Data como dados não vinculados a você.',
            'O Hugging Face entrega os downloads de modelos sob a própria política. A Netlify hospeda polyaura.com e, segundo a política, guarda as respostas da pesquisa e os totais diários na região US East; as respostas são excluídas após 12 meses.',
          ],
          callouts: [{ type: 'note', text: 'A política e o selo são declarações do desenvolvedor. O tráfego de rede não foi inspecionado e não há código-fonte para ler.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            '**Donos de iPhone ou iPad** que querem um app de chat simples, de compra única, sem conta e sem modelo para escolher.',
            '**Quem prefere uma política específica:** ela diz o que é enviado e quando, e o teste do modo avião pode conferir a afirmação central.',
            '**Quem quer tratar notas de voz ou um resumo semanal no próprio celular.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Comportamento na prática.** Esta análise não cronometrou respostas, não testou o uso offline nem avaliou a qualidade das respostas, o consumo de bateria ou o aquecimento.',
            '**O modelo.** Nenhuma fonte o nomeia nem informa o tamanho do download, e a transferência para o Apple Intelligence não foi testada.',
            '**Código e licença.** Nenhum repositório público foi encontrado, então as afirmações sobre o tratamento de dados não podem ser conferidas no código.',
            '**Tráfego de rede.** A política e o selo de privacidade são declarações do desenvolvedor; nenhum foi comparado com as requisições reais do app.',
            '**Uma versão para Mac.** Em 20 de dezembro de 2026 não foi encontrada página para Mac, e as fontes não dão o motivo.',
            '**Reputação.** Na verificação, só a página dos EUA mostrava avaliações: quatro.',
            '**Posição do criador.** O pedido veio do dono do site; a Polyaura não foi contatada e não fez comentários.',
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
              'App': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
              'Plataformas': 'iOS, macOS',
              'Preço / licença': 'Grátis / Código fechado',
              'Principal diferença': 'Executa modelos abertos no aparelho com MLX',
            },
            {
              'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
              'Plataformas': 'iOS, Android',
              'Preço / licença': 'Grátis / MIT',
              'Principal diferença': 'Chat de código aberto que baixa os modelos que você escolher',
            },
            {
              'App': '[Private LLM](/pt/power-local-llm/private-llm-review)',
              'Plataformas': 'iOS, macOS',
              'Preço / licença': 'R$ 29,90 uma vez / Código fechado',
              'Principal diferença': 'Biblioteca de modelos selecionados, com integração à Siri e aos Atalhos',
            },
            {
              'App': '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
              'Plataformas': 'iOS, macOS',
              'Preço / licença': 'Freemium / Código fechado',
              'Principal diferença': 'Modelos no aparelho por padrão, modelos na nuvem opcionais no Pro',
            },
          ],
          note: 'Os dados dos concorrentes mudam com frequência; confira preço, licença e plataformas de cada app na página dele.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Qual modelo de IA o Cloak usa?',
              a: 'Nenhuma das fontes o nomeia. A política de privacidade diz que o Cloak baixa seus modelos do Hugging Face, e o comparativo de apps da Polyaura fala de um modelo recomendado, escolhido pelo Cloak.',
            },
            {
              q: 'Existe uma versão do Cloak para Mac?',
              a: 'Não foi encontrada. Em 20 de dezembro de 2026, a App Store não tinha página do Cloak: Local AI Chat para Mac, a página do Mac da Polyaura redirecionava para a do iPhone e a política de privacidade cobria só iPhone e iPad.',
            },
            {
              q: 'O Cloak funciona no Android ou no Windows?',
              a: 'Não. A página e o site da Polyaura cobrem iPhone e iPad.',
            },
            {
              q: 'Como posso conferir sozinho a afirmação de funcionar offline?',
              a: 'A página do produto da Polyaura diz que o Cloak responde em modo avião depois de um único download do modelo. Ative o modo avião após o download e envie uma mensagem. Esta análise não fez esse teste.',
            },
            {
              q: 'Há uma alternativa mais barata ou gratuita ao Cloak?',
              a: 'Sim. O Locally AI é gratuito na App Store, e o Private LLM custa R$ 29,90 em pagamento único na loja brasileira, contra R$ 129,90 do Cloak (verificado em 20 de dezembro de 2026).',
            },
            {
              q: 'O Cloak funciona em português?',
              a: 'A página da App Store indica apenas inglês. As fontes não dizem como o modelo responde em português. O Locally AI inclui o português na página dele.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O Polyaura Cloak: Offline AI é um app de chat pequeno e de pagamento único que, segundo o desenvolvedor, prepara um modelo recomendado e responde no aparelho, com Notas de Voz e Recap. A política de privacidade é específica sobre o que é enviado, mas o modelo não é nomeado, o código é fechado e nada foi testado aqui. Serve a quem quer um chat no aparelho sem configuração e aceita pagar R$ 129,90; quem procura um app gratuito ou quer escolher modelos deve comparar o [Locally AI](/pt/power-local-llm/locally-ai-review) ou o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Polyaura Cloak: Offline AI na App Store](https://apps.apple.com/br/app/polyaura-cloak-offline-ai/id6781878402) — descrição, preço, selo de privacidade, requisitos e avaliações, verificados em 20 de dezembro de 2026.',
            '[Dados de consulta da Apple sobre o Cloak](https://itunes.apple.com/lookup?id=6781878402&country=br) — versão, datas de lançamento, preço e tamanho do arquivo, verificados em 20 de dezembro de 2026.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/) e o [registro de alterações](https://polyaura.com/changelog/) — página do produto, recursos e histórico de versões, verificados em 20 de dezembro de 2026.',
            '[Política de privacidade da Polyaura](https://polyaura.com/privacy) — fluxo de dados, pesquisa, contagens de uso e operadores, última atualização em 19 de dezembro de 2026.',
            '[Comparativo de apps da Polyaura](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — declarações do fabricante sobre o modelo e o uso da nuvem, verificadas em 20 de dezembro de 2026.',
            '[Antiga página do Mac da Polyaura](https://polyaura.com/cloak/mac/) — redireciona para a página do iPhone, verificado em 20 de dezembro de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app gratuito de código fechado que executa modelos abertos no iPhone e no Mac.',
            '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no aparelho para iOS e Android.',
            '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app pago para iPhone e Mac com uma biblioteca de modelos selecionados.',
            '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um app assistente no aparelho para iPhone, iPad e Mac com um nível Pro opcional.',
            '[Análise do Compass - Local AI](/pt/power-local-llm/compass-local-ai-review) — um app de chat gratuito para iPhone que usava o Apple Intelligence; não está mais na App Store (verificado em 20 de dezembro de 2026).',
            '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o guia mais amplo para iPhone.',
          ],
        },
      },
    },
    ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-ar.webp',
      title: 'مراجعة Cloak AI: دردشة دون اتصال على iPhone',
      seoTitle: 'مراجعة Cloak AI: دردشة دون اتصال على iPhone',
      intro: 'Polyaura Cloak: Offline AI، الذي كان معروضًا سابقًا باسم Cloak: Local AI، تطبيق دردشة يُشترى مرة واحدة لأجهزة iPhone وiPad من Polyaura LLC. بحسب المطوّر، يعمل الذكاء الاصطناعي على الجهاز بعد تنزيل النموذج مرة واحدة دون حساب. تستند هذه المراجعة إلى صفحة App Store وموقع Polyaura وسياسة الخصوصية، وقد رُوجعت في 20 ديسمبر 2026.',
      metaDescription: 'مراجعة Polyaura Cloak (سابقًا Cloak: Local AI): دردشة دون اتصال بشراء لمرة واحدة على iPhone وiPad. السعر والخصوصية والإصدار وما لم يُتحقق منه.',
      twitterDescription: 'مراجعة Cloak AI: ما الذي يشغّله Polyaura Cloak على iPhone وiPad، وكم يكلّف، وما الذي يرسله بحسب سياسة الخصوصية، وما الذي لم يُتحقق منه.',
      audience: 'مستخدمو iPhone وiPad الذين يريدون معرفة ما يشغّله Polyaura Cloak على الجهاز، وما يرسله إلى المطوّر، وما تؤكده المصادر وما لا تؤكده.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة Cloak AI',
      targetKeywords: [
        'مراجعة cloak ai',
        'polyaura cloak',
        'تطبيق cloak ai',
        'cloak local ai',
        'دردشة ذكاء اصطناعي دون اتصال iphone',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI (سابقًا Cloak: Local AI) تطبيق دردشة لأجهزة iPhone وiPad يُشترى مرة واحدة، ويشغّل بحسب مطوّره الذكاء الاصطناعي على الجهاز.** **سعره $19.99 في المتجر الأمريكي، وتقول سياسة الخصوصية إن Polyaura لا تتلقى محادثاتك أبدًا.**',
      quickAnswerTop: {
        ar: {
          question: 'هل يُبقي Cloak محادثاتي على جهازي؟',
          answer: 'بحسب المطوّر، نعم: بعد تنزيل النموذج مرة واحدة يعمل الذكاء الاصطناعي على الجهاز ولا تتلقى Polyaura المحادثات أبدًا. لم تجرّب هذه المراجعة التطبيق ولم تفحص حركة الشبكة الخاصة به.',
          bullets: [
            'شراء لمرة واحدة بسعر $19.99 في [App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) الأمريكي دون اشتراك (رُوجع في 20 ديسمبر 2026).',
            'يُنزَّل النموذج من Hugging Face أثناء الإعداد؛ وبعد ذلك يعمل الذكاء الاصطناعي دون إنترنت بحسب السياسة.',
            'تعرض الصفحة اللغة الإنجليزية لغةً وحيدة.',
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
          label: 'ما هو Cloak: Local AI؟',
          anchor: 'what-is-cloak',
        },
        {
          label: 'أين تعمل محادثاتك',
          anchor: 'where-it-runs',
        },
        {
          label: 'كيف تحصل عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات التي يذكرها المطوّر',
          anchor: 'key-features',
        },
        {
          label: 'سياسة الخصوصية وتدفق البيانات',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI تطبيق دردشة يُشترى مرة واحدة لأجهزة iPhone وiPad، ويجيب بحسب مطوّره على الجهاز دون حساب بعد تنزيل النموذج.' },
            { type: 'plain-terms', text: 'تشتري التطبيق مرة واحدة ثم تفتحه وتبدأ الدردشة؛ لا يوجد نموذج تختاره. لاختبار الادعاء، فعّل وضع الطيران بعد تنزيل النموذج ثم أرسل رسالة.' },
          ],
          items: [
            'المطوّر: تنشر Polyaura LLC التطبيق، وتذكر البيانات المنظّمة في موقعها Alex Sahinidis مؤسسًا.',
            'المتطلبات: iOS أو iPadOS 18.0 أو أحدث. التصنيف العمري في الصفحة 18+.',
            'التحديثات: صدرت النسخة 1.2.17 في 17 ديسمبر 2026.',
            'المصدر: مغلق المصدر، لذا لا يمكن التحقق من ادعاءات الخصوصية في الشيفرة.',
          ],
          callouts: [{ type: 'note', text: 'تستند هذه المراجعة إلى صفحة App Store وبيانات البحث من Apple وموقع Polyaura وسياسة الخصوصية، وقد رُوجعت في 20 ديسمبر 2026. لم يُجرَ استخدام عملي ولا فحص للشبكة ولا اختبارات أداء.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'ما هو Cloak: Local AI؟',
          content: [
            '**Polyaura Cloak: Offline AI مساعد دردشة عنوانه الفرعي "Unmetered AI you own."** تفتح التطبيق فيُجهَّز نموذج موصى به وتبدأ الدردشة دون اختيار نموذج أو ضبط أي شيء. ويقدّم أيضًا المذكرات الصوتية وملخصًا أسبوعيًا باسم Recap.',
            'تبدأ قصة المطوّر برحلة إلى جزيرة يونانية بلا تغطية للهاتف، دفعته إلى فكرة ذكاء اصطناعي يعمل دون اتصال. وتحمل منتجات أخرى اسم Cloak؛ وتتناول هذه المراجعة التطبيق الذي تنشره Polyaura وحده.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'أين تعمل محادثاتك',
          content: [
            '**بحسب المطوّر، يعمل النموذج على الجهاز بعد تنزيل واحد؛ وبخلاف هذا التنزيل لا يغادر الجهاز سوى عنصرين اختياريين في iPhone وiPad.**',
          ],
          items: [
            '**تنزيل النموذج.** أثناء الإعداد ينزّل Cloak نموذج الذكاء الاصطناعي عبر HTTPS من Hugging Face، الذي يرى بحسب السياسة عنوان IP للجهاز ومعلومات الطلب. لا تذكر المصادر اسم النموذج ولا حجمه.',
            '**الدردشة.** بعد وصول النموذج إلى الجهاز، تقول السياسة إن الذكاء الاصطناعي يعمل دون اتصال بالإنترنت. ويذكر وصف التطبيق أنه يمكنك على الأجهزة المزودة بـ Apple Intelligence البدء دون تنزيل نموذج منفصل.',
            '**المذكرات الصوتية وRecap (iPhone وiPad).** تقول السياسة إن المذكرات تُفرَّغ نصيًا بالتعرف على الكلام من Apple على الجهاز. ويعيد Recap بناء الأيام السبعة الماضية من الصور والموقع والمذكرات الصوتية، وكل منها اختياري، ويُنزَّل نموذج إضافي لفهم الصور.',
            '**التخزين.** تُحفظ المحادثات في مساحة تخزين الجهاز نفسه، وتشير السياسة إلى أن نسخ iCloud الاحتياطية أو نسخ الحاسوب قد تتضمنها. وفي iPhone وiPad تبقى بيانات Recap والمستندات المرفقة والنماذج المنزّلة خارج النسخ الاحتياطية.',
          ],
          note: 'لم يُعثر في 20 ديسمبر 2026 في App Store على نسخة منفصلة لـ Mac باسم Cloak: Local AI Chat، وصفحة Mac السابقة لدى Polyaura تحوّل إلى صفحة iPhone.',
        },
        getIt: {
          id: 'get-it',
          title: 'كيف تحصل عليه',
          columns: [
            'المنصة',
            'مصدر الحصول عليه',
          ],
          rows: [
            {
              'المنصة': 'iPhone وiPad',
              'مصدر الحصول عليه': '[App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) ("Polyaura Cloak: Offline AI"، تنزيل مدفوع، iOS أو iPadOS 18.0 أو أحدث)',
            },
            {
              'المنصة': 'الموقع',
              'مصدر الحصول عليه': '[polyaura.com/cloak](https://polyaura.com/cloak/) (صفحة المنتج الرسمية، إضافة إلى [سجل التغييرات](https://polyaura.com/changelog/))',
            },
            {
              'المنصة': 'سياسة الخصوصية',
              'مصدر الحصول عليه': '[سياسة خصوصية Polyaura](https://polyaura.com/privacy) (تشمل iPhone وiPad؛ آخر تحديث في 19 ديسمبر 2026)',
            },
            {
              'المنصة': 'الشيفرة المصدرية',
              'مصدر الحصول عليه': 'لم يُعثر على مستودع عام',
            },
          ],
          note: 'النسخة التي رُوجعت: 1.2.17 بتاريخ 17 ديسمبر 2026 (ملاحظة الإصدار "Bug fixes and improvements"). يُشترى التطبيق مرة واحدة بسعر $19.99 في المتجر الأمريكي، دون اشتراك أو مشتريات داخل التطبيق بحسب Polyaura. أضافت النسخة 1.1 (30 سبتمبر 2026) المذكرات الصوتية وأزالت حدود الرسائل والمذكرات، وأضافت النسخة 1.2 (5 أكتوبر 2026) ميزة Recap.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات التي يذكرها المطوّر',
          content: [
            '**كل ما يلي مأخوذ من صفحات App Store وموقع Polyaura وسجل تغييراتها؛ ولم يُختبر أي منه.**',
          ],
          items: [
            '**الدردشة.** عدة سلاسل دردشة محفوظة محليًا ومطالبة نظام قابلة للتخصيص.',
            '**بلا إعداد.** لا حساب ولا اختيار نموذج؛ يُنزَّل النموذج الموصى به ويُجهَّز تلقائيًا.',
            '**المذكرات الصوتية (iPhone وiPad).** تتحول التسجيلات إلى ملاحظات أو خطوات تالية أو محادثة جديدة، مع نصوص قابلة للتحرير وسلة محذوفات للمحادثات والمذكرات المحذوفة. ومنذ النسخة 1.2 يمكن تسجيل فكرة عبر Siri أو الاختصارات أو مركز التحكم أو شاشة القفل أو زر الإجراء.',
            '**Recap (iPhone وiPad).** ملخص للأيام السبعة الماضية يُبنى من أي مزيج من الصور والموقع والمذكرات الصوتية.',
            '**بلا حدود للاستخدام.** أزالت النسخة 1.1 حدود الرسائل والمذكرات.',
          ],
          note: 'النسخة المثبّتة هي الحَكَم الأخير فيما يعمل فعلًا.',
        },
        privacy: {
          id: 'privacy',
          title: 'سياسة الخصوصية وتدفق البيانات',
          content: [
            '**تقول سياسة الخصوصية إن Polyaura لا تتلقى أبدًا المحادثات أو المطالبات أو الردود أو التسجيلات الصوتية أو النصوص المفرَّغة أو ملخصات Recap أو الصور أو سجل المواقع أو المستندات، وإن Cloak بلا حسابات ولا إعلانات ولا تتبّع.** كما أنها لا تذكر أي حزم SDK تحليلية أو إعلانية من أطراف ثالثة.',
            'يرسل التطبيق إلى Polyaura عنصرين اختياريين. الأول إجابة عن سؤال أثناء الإعداد ("What will you use Cloak for?")، مع نص اختياري لا يتجاوز 300 حرف ومعرّف عشوائي لكل إجابة. والثاني، فقط إذا فعّلت "Share feature-use counts" (معطّل افتراضيًا، مع تأكيد أن عمرك 18 عامًا أو أكثر)، عدّادات يومية لستة أحداث، مثل بدء الإعداد أو بدء Recap. وبحسب السياسة لا يحمل أيٌّ منهما معرّف جهاز. أما بطاقة الخصوصية في App Store، التي يملؤها المطوّر ولا تتحقق منها Apple، فتدرج Analytics وUser Content وUsage Data ضمن بيانات غير مرتبطة بك.',
            'تقدّم Hugging Face تنزيلات النماذج وفق سياستها الخاصة. وتستضيف Netlify الموقع polyaura.com، وتحفظ بحسب السياسة إجابات الاستبيان والمجاميع اليومية في منطقة US East، وتُحذف الإجابات بعد 12 شهرًا.',
          ],
          callouts: [{ type: 'note', text: 'السياسة والبطاقة إفادات من المطوّر. لم تُفحص حركة الشبكة، ولا توجد شيفرة مصدرية يمكن قراءتها.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**أصحاب iPhone أو iPad** الذين يريدون تطبيق دردشة بسيطًا يُشترى مرة واحدة، بلا حساب وبلا نموذج يختارونه.',
            '**القرّاء الذين يفضّلون سياسة محددة:** فهي تذكر ما يُرسل ومتى، ويمكن لاختبار وضع الطيران أن يتحقق من الادعاء الأساسي.',
            '**من يريدون معالجة المذكرات الصوتية أو ملخص أسبوعي على الهاتف نفسه.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            '**السلوك العملي.** لم تقِس هذه المراجعة زمن الإجابة، ولم تختبر الاستخدام دون اتصال، ولم تقيّم جودة الإجابات أو استهلاك البطارية أو حرارة الجهاز.',
            '**النموذج.** لا يسمّيه أي مصدر ولا يذكر حجم تنزيله، ولم يُختبر كيف يجري التسليم إلى Apple Intelligence.',
            '**المصدر والترخيص.** لم يُعثر على مستودع عام، لذا لا يمكن التحقق من ادعاءات التعامل مع البيانات في الشيفرة.',
            '**حركة الشبكة.** السياسة وبطاقة الخصوصية إفادات من المطوّر؛ ولم تُقارن أي منهما بالطلبات الفعلية للتطبيق.',
            '**نسخة Mac.** لم يُعثر على صفحة لـ Mac في 20 ديسمبر 2026، ولا تذكر المصادر سببًا.',
            '**السمعة.** وقت الفحص لم تظهر التقييمات إلا في صفحة المتجر الأمريكي، وعددها أربعة.',
            '**رأي الجهة المصنِّعة.** جاء الطلب من مالك الموقع؛ ولم يُتواصل مع Polyaura ولم يصدر عنها أي تعليق.',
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
              'المنصات': 'iOS وmacOS',
              'السعر / الترخيص': 'مجاني / مغلق المصدر',
              'الفرق الرئيسي': 'يشغّل نماذج مفتوحة على الجهاز عبر MLX',
            },
            {
              'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
              'المنصات': 'iOS وAndroid',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الرئيسي': 'تطبيق دردشة مفتوح المصدر ينزّل النماذج التي تختارها',
            },
            {
              'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
              'المنصات': 'iOS وmacOS',
              'السعر / الترخيص': '$4.99 مرة واحدة / مغلق المصدر',
              'الفرق الرئيسي': 'مكتبة نماذج منتقاة مع تكامل مع Siri والاختصارات',
            },
            {
              'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
              'المنصات': 'iOS وmacOS',
              'السعر / الترخيص': 'مجاني بميزات مدفوعة / مغلق المصدر',
              'الفرق الرئيسي': 'نماذج على الجهاز افتراضيًا، ونماذج سحابية اختيارية في Pro',
            },
          ],
          note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'أي نموذج ذكاء اصطناعي يستخدمه Cloak؟',
              a: 'لا يسمّيه أي من المصادر. تقول سياسة الخصوصية إن Cloak ينزّل نماذجه من Hugging Face، وتتحدث مقارنة التطبيقات لدى Polyaura عن نموذج موصى به يختاره Cloak.',
            },
            {
              q: 'هل توجد نسخة Cloak لـ Mac؟',
              a: 'لم يُعثر عليها. في 20 ديسمبر 2026 لم تكن في App Store صفحة لتطبيق Cloak: Local AI Chat لـ Mac، وكانت صفحة Mac لدى Polyaura تحوّل إلى صفحة iPhone، ولم تشمل سياسة الخصوصية سوى iPhone وiPad.',
            },
            {
              q: 'هل يعمل Cloak على Android أو Windows؟',
              a: 'لا. تغطي الصفحة وموقع Polyaura أجهزة iPhone وiPad.',
            },
            {
              q: 'كيف أتحقق بنفسي من ادعاء العمل دون اتصال؟',
              a: 'تقول صفحة المنتج لدى Polyaura إن Cloak يجيب في وضع الطيران بعد تنزيل النموذج مرة واحدة. فعّل وضع الطيران بعد التنزيل ثم أرسل رسالة. لم تُجرِ هذه المراجعة ذلك الاختبار.',
            },
            {
              q: 'هل يوجد بديل أرخص أو مجاني لتطبيق Cloak؟',
              a: 'نعم. Locally AI مجاني في App Store، وPrivate LLM يُشترى مرة واحدة بسعر $4.99 في المتجر الأمريكي، مقابل $19.99 لتطبيق Cloak (رُوجع في 20 ديسمبر 2026).',
            },
            {
              q: 'هل يدعم Cloak اللغة العربية؟',
              a: 'لا تعرض صفحة App Store سوى الإنجليزية. ولا تذكر المصادر مدى جودة إجابات النموذج بالعربية.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content: 'Polyaura Cloak: Offline AI تطبيق دردشة صغير يُشترى مرة واحدة، يجهّز بحسب مطوّره نموذجًا موصى به ويجيب على الجهاز، مع المذكرات الصوتية وRecap. وسياسة خصوصيته محددة فيما يُرسل، لكن النموذج غير مسمّى والشيفرة مغلقة ولم يُختبر شيء هنا. يناسب من يريدون دردشة على الجهاز بلا إعداد ويقبلون دفع $19.99؛ ومن يبحث عن تطبيق مجاني أو يريد اختيار النماذج فليقارن بين [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[Polyaura Cloak: Offline AI على App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) — الوصف والسعر وبطاقة الخصوصية والمتطلبات والتقييمات، رُوجعت في 20 ديسمبر 2026.',
            '[بيانات البحث من Apple عن Cloak](https://itunes.apple.com/lookup?id=6781878402&country=us) — النسخة وتواريخ الإصدار والسعر وحجم الملف، رُوجعت في 20 ديسمبر 2026.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/) و[سجل التغييرات](https://polyaura.com/changelog/) — صفحة المنتج وقائمة الميزات وتاريخ الإصدارات، رُوجعت في 20 ديسمبر 2026.',
            '[سياسة خصوصية Polyaura](https://polyaura.com/privacy) — تدفق البيانات والاستبيان وعدّادات الاستخدام ومزوّدو الخدمة، آخر تحديث في 19 ديسمبر 2026.',
            '[مقارنة التطبيقات لدى Polyaura](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — إفادات المطوّر عن النموذج واستخدام السحابة، رُوجعت في 20 ديسمبر 2026.',
            '[صفحة Mac السابقة لدى Polyaura](https://polyaura.com/cloak/mac/) — تحوّل إلى صفحة iPhone، رُوجعت في 20 ديسمبر 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني مغلق المصدر يشغّل نماذج مفتوحة على iPhone وMac.',
            '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر يعمل على الجهاز لنظامي iOS وAndroid.',
            '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق مدفوع لـ iPhone وMac مع مكتبة نماذج منتقاة.',
            '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — تطبيق مساعد يعمل على الجهاز لأجهزة iPhone وiPad وMac مع مستوى Pro اختياري.',
            '[مراجعة Compass - Local AI](/ar/power-local-llm/compass-local-ai-review) — تطبيق دردشة مجاني لـ iPhone كان يستخدم Apple Intelligence؛ لم يعد في App Store (رُوجع في 20 ديسمبر 2026).',
            '[أفضل تطبيقات النماذج اللغوية المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الدليل الأوسع لـ iPhone.',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-zh.webp',
      title: 'Cloak AI 评测：iPhone 离线 AI 聊天应用',
      seoTitle: 'Cloak AI 评测：iPhone 离线 AI 聊天应用',
      intro: 'Polyaura Cloak: Offline AI（此前的商店名称为 Cloak: Local AI）是 Polyaura LLC 推出的一次性付费 iPhone 和 iPad 聊天应用。据开发者介绍，模型一次性下载完成后，AI 在设备上运行，无需账号。本评测基于 2026年12月20日核对的 App Store 页面、Polyaura 官网及其隐私政策。',
      metaDescription: 'Cloak AI（Polyaura Cloak，原 Cloak: Local AI）评测：一次性付费的 iPhone 和 iPad 离线 AI 聊天应用。整理价格、隐私政策、最新版本，以及尚未验证的内容。',
      twitterDescription: 'Cloak AI 评测：Polyaura Cloak 在 iPhone 和 iPad 上运行什么、售价多少、按隐私政策会发送什么，以及哪些内容尚未验证。',
      audience: '想了解 Polyaura Cloak 在设备上运行什么、会向开发者发送什么，以及资料来源哪些已确认、哪些未确认的 iPhone 和 iPad 用户。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Cloak AI 评测',
      targetKeywords: [
        'cloak ai',
        'cloak app',
        'polyaura cloak',
        'cloak local ai 评测',
        'iphone 离线 ai 聊天',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI（原 Cloak: Local AI）是一款一次性付费的 iPhone 和 iPad 聊天应用，据开发者介绍，AI 在设备上运行。** **它在美国商店售价 $19.99，隐私政策称 Polyaura 从不接收你的对话。**',
      quickAnswerTop: {
        zh: {
          question: 'Cloak 会把我的聊天留在设备上吗？',
          answer: '据开发者介绍，会：一次性下载模型后，AI 在设备上运行，Polyaura 不会收到对话内容。本评测没有试用该应用，也没有检查它的网络流量。',
          bullets: [
            '在美国 [App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) 中一次性购买 $19.99，没有订阅（2026年12月20日核对）。',
            '模型在设置过程中从 Hugging Face 下载；此后按政策所述，AI 无需联网即可运行。',
            '商店页面只显示英语一种语言。',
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
          label: 'Cloak: Local AI 是什么',
          anchor: 'what-is-cloak',
        },
        {
          label: '聊天在哪里运行',
          anchor: 'where-it-runs',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '开发者列出的功能',
          anchor: 'key-features',
        },
        {
          label: '隐私政策与数据流向',
          anchor: 'privacy',
        },
        {
          label: '适合谁用',
          anchor: 'who-should-use',
        },
        {
          label: '我们未能验证的内容',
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
          label: '资料来源',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI 是一款一次性付费的 iPhone 和 iPad 聊天应用，据开发者介绍，模型下载后即在设备上作答，无需账号。' },
            { type: 'plain-terms', text: '购买一次，打开就能聊天，不用挑选模型。要验证这一说法，可在模型下载完成后开启飞行模式，再发送一条消息。' },
          ],
          items: [
            '开发者：应用由 Polyaura LLC 发布，官网的结构化数据将 Alex Sahinidis 列为创始人。',
            '系统要求：iOS 或 iPadOS 18.0 及以上。商店页面的年龄分级为 18+。',
            '更新：版本 1.2.17 于 2026年12月17日发布。',
            '源代码：闭源，因此隐私方面的说法无法通过代码核实。',
          ],
          callouts: [{ type: 'note', text: '本评测基于 2026年12月20日核对的 App Store 页面、Apple 查询数据、Polyaura 官网及其隐私政策，没有实际上手使用、网络流量检查或基准测试。' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'Cloak: Local AI 是什么',
          content: [
            '**Polyaura Cloak: Offline AI 是一款副标题为“Unmetered AI you own.”的聊天助手。** 打开应用后，推荐模型会为你准备好，你可以直接聊天，无需选择模型或做任何配置。它还提供语音备忘录和名为 Recap 的每周回顾。',
            '开发者的故事始于一次在没有手机信号的希腊小岛上的经历，由此萌生了离线可用的 AI 这一想法。名为 Cloak 的产品不止一个，本评测只涉及 Polyaura 发布的应用。',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: '聊天在哪里运行',
          content: [
            '**据开发者介绍，模型在一次性下载后即在设备上运行；除了这次下载，iPhone 和 iPad 上只有两项可选内容会离开设备。**',
          ],
          items: [
            '**模型下载。** 设置过程中，Cloak 通过 HTTPS 从 Hugging Face 下载其 AI 模型；按政策所述，Hugging Face 会看到设备的 IP 地址和请求信息。资料来源既没有给出模型名称，也没有给出模型大小。',
            '**聊天。** 模型到设备后，政策称 AI 无需联网即可运行。应用描述称，在支持 Apple Intelligence 的设备上，无需另外下载 AI 模型即可开始使用。',
            '**语音备忘录和 Recap（iPhone 和 iPad）。** 政策称备忘录由 Apple 的设备端语音识别转写。Recap 会用照片、位置和语音备忘录（均为可选）重建过去七天，照片理解功能会额外下载一个模型。',
            '**存储。** 对话保存在设备自身的存储中，政策指出 iCloud 或电脑备份可能包含它们。在 iPhone 和 iPad 上，Recap 数据、附加的文档和已下载的模型不会进入备份。',
          ],
          note: '2026年12月20日在 App Store 中未找到单独的 Mac 版 Cloak: Local AI Chat，Polyaura 原来的 Mac 页面会跳转到 iPhone 页面。',
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          columns: [
            '平台',
            '获取渠道',
          ],
          rows: [
            {
              '平台': 'iPhone 和 iPad',
              '获取渠道': '[App Store](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402)（“Polyaura Cloak: Offline AI”，付费下载，iOS 或 iPadOS 18.0 及以上）',
            },
            {
              '平台': '网站',
              '获取渠道': '[polyaura.com/cloak](https://polyaura.com/cloak/)（官方产品页，另有[更新日志](https://polyaura.com/changelog/)）',
            },
            {
              '平台': '隐私政策',
              '获取渠道': '[Polyaura 隐私政策](https://polyaura.com/privacy)（涵盖 iPhone 和 iPad；最后更新于 2026年12月19日）',
            },
            {
              '平台': '源代码',
              '获取渠道': '未找到公开仓库',
            },
          ],
          note: '评测版本：2026年12月17日发布的 1.2.17（版本说明为“Bug fixes and improvements”）。在美国商店为一次性购买 $19.99，据 Polyaura 介绍没有订阅，也没有应用内购买。版本 1.1（2026年9月30日）加入语音备忘录并取消了消息和备忘录数量限制，版本 1.2（2026年10月5日）加入 Recap。',
        },
        features: {
          id: 'key-features',
          title: '开发者列出的功能',
          content: [
            '**以下内容均来自 App Store 页面、Polyaura 官网及其更新日志，没有一项经过测试。**',
          ],
          items: [
            '**聊天。** 多个保存在本地的聊天线程，以及可自定义的系统提示词。',
            '**无需设置。** 没有账号，也不用选模型；推荐模型会自动下载并准备好。',
            '**语音备忘录（iPhone 和 iPad）。** 录音可转为笔记、后续步骤或新的聊天，转写文本可编辑，已删除的聊天和备忘录会进入废纸篓。自版本 1.2 起，可通过 Siri、快捷指令、控制中心、锁定屏幕或操作按钮录下一个想法。',
            '**Recap（iPhone 和 iPad）。** 用照片、位置和语音备忘录的任意组合生成过去七天的回顾。',
            '**没有使用限制。** 版本 1.1 取消了消息和备忘录数量限制。',
          ],
          note: '实际能做什么，以安装的版本为准。',
        },
        privacy: {
          id: 'privacy',
          title: '隐私政策与数据流向',
          content: [
            '**隐私政策称，Polyaura 从不接收对话、提示词、回复、语音录音、转写文本、回顾、照片、位置历史或文档，Cloak 也没有账号、广告或跟踪。** 政策中也没有提到第三方分析或广告 SDK。',
            '应用会向 Polyaura 发送两项可选内容。一是设置时问题（“What will you use Cloak for?”）的回答，可附加不超过 300 个字符的文字，每条回答带一个随机 ID。二是仅在你开启“Share feature-use counts”后（默认关闭，需确认你已年满 18 岁）发送的六类事件每日计数，例如引导开始或 Recap 开始。政策称两者都不含设备标识符。App Store 的隐私标签由开发者自行填写，未经 Apple 验证，其中将 Analytics、User Content 和 Usage Data 列为“未与你关联的数据”。',
            'Hugging Face 按其自身政策提供模型下载。Netlify 托管 polyaura.com，政策称问卷答案和每日汇总存放在其美国东部区域，答案在 12 个月后删除。',
          ],
          callouts: [{ type: 'note', text: '政策和标签都是开发者的自述。未检查网络流量，也没有可供阅读的源代码。' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁用',
          items: [
            '**拥有 iPhone 或 iPad 的用户**，想要一款无需账号、无需挑选模型、一次性购买的简单聊天应用。',
            '**偏好具体政策的读者：** 政策写明了发送什么、何时发送，用飞行模式测试即可检验核心说法。',
            '**想在手机本机处理语音备忘录或每周回顾的人。**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能验证的内容',
          items: [
            '**实际表现。** 本评测没有测量响应时间，没有测试离线使用，也没有评估回答质量、耗电或发热。',
            '**模型。** 没有任何资料来源给出模型名称或下载大小，Apple Intelligence 的交接方式也未经测试。',
            '**源代码与许可证。** 未找到公开仓库，因此数据处理方面的说法无法通过代码核实。',
            '**网络流量。** 政策和隐私标签均为开发者的自述，没有与应用的实际请求进行比对。',
            '**Mac 版。** 2026年12月20日未找到 Mac 版商店页面，资料来源也没有说明原因。',
            '**口碑。** 核对时只有美国商店页面显示评分，共四条。',
            '**开发者意见。** 此次请求来自网站所有者；我们没有联系 Polyaura，对方也未发表任何意见。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '竞品与替代方案',
          columns: [
            '应用',
            '平台',
            '价格/许可证',
            '主要区别',
          ],
          rows: [
            {
              '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
              '平台': 'iOS、macOS',
              '价格/许可证': '免费 / 闭源',
              '主要区别': '通过 MLX 在设备上运行开源模型',
            },
            {
              '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
              '平台': 'iOS、Android',
              '价格/许可证': '免费 / MIT',
              '主要区别': '开源聊天应用，可下载你自选的模型',
            },
            {
              '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
              '平台': 'iOS、macOS',
              '价格/许可证': '$4.99 一次性 / 闭源',
              '主要区别': '精选模型库，集成 Siri 和快捷指令',
            },
            {
              '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
              '平台': 'iOS、macOS',
              '价格/许可证': '免费增值 / 闭源',
              '主要区别': '默认使用设备端模型，Pro 可选云端模型',
            },
          ],
          note: '竞品信息变化较快，请在各应用自己的商店页面确认最新的价格、许可证和平台。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Cloak 用的是哪个 AI 模型？',
              a: '资料来源都没有给出模型名称。隐私政策称 Cloak 从 Hugging Face 下载模型，Polyaura 的应用对比页称有一个由 Cloak 选定的推荐模型。',
            },
            {
              q: 'Cloak 有 Mac 版吗？',
              a: '未找到。2026年12月20日，App Store 中没有面向 Mac 的 Cloak: Local AI Chat 页面，Polyaura 的 Mac 页面跳转到 iPhone 页面，隐私政策也只涵盖 iPhone 和 iPad。',
            },
            {
              q: 'Cloak 能在 Android 或 Windows 上运行吗？',
              a: '不能。商店页面和 Polyaura 官网只涉及 iPhone 和 iPad。',
            },
            {
              q: '我怎样自己验证它能离线运行？',
              a: 'Polyaura 的产品页称，模型一次性下载后，Cloak 在飞行模式下也能作答。下载完成后开启飞行模式并发送一条消息即可。本评测没有做这项测试。',
            },
            {
              q: '有比 Cloak 更便宜或免费的替代应用吗？',
              a: '有。Locally AI 在 App Store 免费，Private LLM 在美国商店一次性购买 $4.99，而 Cloak 为 $19.99（2026年12月20日核对）。',
            },
            {
              q: 'Cloak 支持中文吗？',
              a: 'App Store 页面只列出英语。资料来源没有说明模型用中文回答的效果。Locally AI 的商店页面列出了中文。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'Polyaura Cloak: Offline AI 是一款小巧的一次性付费聊天应用，据开发者介绍，它准备一个推荐模型并在设备上作答，带有语音备忘录和 Recap。其隐私政策对发送的内容写得很具体，但模型没有公开名称，代码闭源，本评测也没有实际测试。它适合想要免设置的设备端聊天、并愿意支付 $19.99 的读者；想找免费应用或自己选择模型的用户，可以对比 [Locally AI](/zh/power-local-llm/locally-ai-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
        },
        sources: {
          id: 'sources',
          title: '资料来源',
          items: [
            '[App Store 上的 Polyaura Cloak: Offline AI](https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402) — 描述、价格、隐私标签、系统要求和评分，2026年12月20日核对。',
            '[Apple 对 Cloak 的查询数据](https://itunes.apple.com/lookup?id=6781878402&country=us) — 版本、发布日期、价格和文件大小，2026年12月20日核对。',
            '[Polyaura：Cloak](https://polyaura.com/cloak/) 及其[更新日志](https://polyaura.com/changelog/) — 产品页、功能列表和发布历史，2026年12月20日核对。',
            '[Polyaura 隐私政策](https://polyaura.com/privacy) — 数据流向、问卷、功能使用计数和服务提供方，最后更新于 2026年12月19日。',
            '[Polyaura 的应用对比页](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — 开发者关于模型和云端使用的说法，2026年12月20日核对。',
            '[Polyaura 原 Mac 页面](https://polyaura.com/cloak/mac/) — 跳转到 iPhone 页面，2026年12月20日核对。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 一款免费闭源应用，可在 iPhone 和 Mac 上运行开源模型。',
            '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 一款免费开源的设备端聊天客户端，支持 iOS 和 Android。',
            '[Private LLM 评测](/zh/power-local-llm/private-llm-review) — 一款付费的 iPhone 和 Mac 应用，带有精选模型库。',
            '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 一款适用于 iPhone、iPad 和 Mac 的设备端助手应用，另有可选 Pro 档。',
            '[Compass - Local AI 评测](/zh/power-local-llm/compass-local-ai-review) — 一款曾使用 Apple Intelligence 的免费 iPhone 聊天应用，现已不在 App Store（2026年12月20日核对）。',
            '[2026年 iPhone 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的 iPhone 应用汇总。',
          ],
        },
      },
    },
    ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-30',
      dateModified: '2026-12-20',
      next_refresh_due: '2027-04-30',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/cloak-local-ai-review-hero-ko.webp',
      title: 'Cloak AI 리뷰: iPhone용 오프라인 AI 채팅 앱',
      seoTitle: 'Cloak AI 리뷰: iPhone용 오프라인 AI 채팅 앱',
      intro: 'Polyaura Cloak: Offline AI(이전 등록명 Cloak: Local AI)는 Polyaura LLC가 만든 1회 구매형 iPhone·iPad 채팅 앱입니다. 개발자에 따르면 모델을 한 번 내려받은 뒤에는 AI가 기기에서 실행되며 계정이 필요 없습니다. 이 리뷰는 2026년 12월 20일에 확인한 App Store 페이지, Polyaura 웹사이트, 개인정보 처리방침을 바탕으로 합니다.',
      metaDescription: 'Cloak AI(구 Cloak: Local AI) 리뷰. 1회 구매형 iPhone·iPad 오프라인 AI 채팅 앱의 가격, 개인정보 처리방침, 최신 버전과 확인하지 못한 점.',
      twitterDescription: 'Cloak AI 리뷰. Polyaura Cloak가 iPhone·iPad에서 무엇을 실행하는지, 가격, 방침상 전송하는 정보, 확인하지 못한 점을 정리했습니다.',
      audience: 'Polyaura Cloak가 기기에서 무엇을 실행하는지, 개발자에게 무엇을 보내는지, 출처가 무엇을 확인해 주고 무엇을 확인해 주지 않는지 알고 싶은 iPhone·iPad 사용자.',
      readTime: '6분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Cloak AI 리뷰',
      targetKeywords: [
        'cloak ai',
        'cloak 앱',
        'polyaura cloak',
        'cloak local ai 리뷰',
        'iphone 오프라인 ai 채팅',
        'cloak mac',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
      ],
      leadAnswerBlock: '**Polyaura Cloak: Offline AI(구 Cloak: Local AI)는 개발자에 따르면 AI를 기기에서 실행하는 1회 구매형 iPhone·iPad 채팅 앱입니다.** **한국 스토어 가격은 ₩33,000이며, 방침에 따르면 Polyaura는 대화를 받지 않습니다.**',
      quickAnswerTop: {
        ko: {
          question: 'Cloak는 채팅을 내 기기에 남겨 두나요?',
          answer: '개발자에 따르면 그렇습니다. 모델을 한 번 내려받은 뒤에는 AI가 기기에서 실행되며 Polyaura는 대화를 받지 않습니다. 이 리뷰는 앱을 직접 사용해 보지 않았고 네트워크 트래픽도 검사하지 않았습니다.',
          bullets: [
            '한국 [App Store](https://apps.apple.com/kr/app/polyaura-cloak-offline-ai/id6781878402)에서 ₩33,000의 1회 구매이며 구독은 없습니다(2026년 12월 20일 확인).',
            '모델은 초기 설정 중 Hugging Face에서 내려받으며, 이후에는 방침상 인터넷 없이 AI가 작동합니다.',
            '페이지의 지원 언어는 영어뿐입니다.',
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
          label: 'Cloak: Local AI란',
          anchor: 'what-is-cloak',
        },
        {
          label: '채팅이 실행되는 곳',
          anchor: 'where-it-runs',
        },
        {
          label: '받는 방법',
          anchor: 'get-it',
        },
        {
          label: '개발자가 밝힌 기능',
          anchor: 'key-features',
        },
        {
          label: '개인정보 처리방침과 데이터 흐름',
          anchor: 'privacy',
        },
        {
          label: '이런 분께 적합합니다',
          anchor: 'who-should-use',
        },
        {
          label: '확인하지 못한 점',
          anchor: 'who-should-not-use',
        },
        {
          label: '경쟁 앱과 대안',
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
            { type: 'one-sentence', text: 'Polyaura Cloak: Offline AI는 개발자에 따르면 모델을 내려받은 뒤 계정 없이 기기에서 답하는 1회 구매형 iPhone·iPad 채팅 앱입니다.' },
            { type: 'plain-terms', text: '앱을 한 번 구매해 열고 바로 채팅하면 되며, 모델을 고를 필요가 없습니다. 주장을 확인하려면 모델을 내려받은 뒤 비행기 모드를 켜고 메시지를 보내 보십시오.' },
          ],
          items: [
            '개발사: Polyaura LLC가 앱을 공개하며, 웹사이트의 구조화 데이터는 Alex Sahinidis를 창업자로 명시합니다.',
            '요구 사항: iOS 또는 iPadOS 18.0 이상. 페이지의 연령 등급은 18+입니다.',
            '업데이트: 버전 1.2.17은 2026년 12월 17일에 출시되었습니다.',
            '소스: 비공개 소스여서 개인정보 보호 관련 주장을 코드로 확인할 수 없습니다.',
          ],
          callouts: [{ type: 'note', text: '이 리뷰는 2026년 12월 20일에 확인한 App Store 페이지, Apple 조회 데이터, Polyaura 웹사이트, 개인정보 처리방침을 바탕으로 합니다. 직접 사용, 네트워크 검사, 벤치마크는 하지 않았습니다.' }],
        },
        overview: {
          id: 'what-is-cloak',
          title: 'Cloak: Local AI란',
          content: [
            '**Polyaura Cloak: Offline AI는 "Unmetered AI you own."이라는 부제를 단 채팅 어시스턴트입니다.** 앱을 열면 추천 모델이 준비되고, 모델을 고르거나 설정하지 않고도 채팅할 수 있습니다. 음성 메모와 Recap이라는 주간 리캡도 제공합니다.',
            '개발자의 이야기는 휴대전화 신호가 없는 그리스의 섬에서 시작되며, 그 경험이 오프라인에서 작동하는 AI라는 아이디어로 이어졌다고 합니다. Cloak라는 이름의 다른 제품도 있으며, 이 리뷰는 Polyaura가 공개한 앱만 다룹니다.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: '채팅이 실행되는 곳',
          content: [
            '**개발자에 따르면 모델은 한 번 내려받은 뒤 기기에서 실행되며, 이 다운로드를 제외하면 iPhone·iPad에서 기기 밖으로 나가는 것은 선택 사항 두 가지뿐입니다.**',
          ],
          items: [
            '**모델 다운로드.** 초기 설정 중 Cloak는 HTTPS로 Hugging Face에서 AI 모델을 내려받으며, 방침에 따르면 Hugging Face는 기기의 IP 주소와 요청 정보를 확인합니다. 출처에는 모델 이름도 크기도 나와 있지 않습니다.',
            '**채팅.** 모델이 기기에 들어온 뒤에는 방침상 AI가 인터넷 연결 없이 작동합니다. 앱 설명에 따르면 Apple Intelligence를 지원하는 기기에서는 별도의 AI 모델을 내려받지 않고도 시작할 수 있습니다.',
            '**음성 메모와 Recap(iPhone·iPad).** 방침에 따르면 메모는 Apple의 기기 내 음성 인식으로 텍스트로 변환됩니다. Recap은 사진, 위치, 음성 메모(모두 선택 사항)로 지난 7일을 재구성하며, 사진 이해 기능은 추가 모델을 내려받습니다.',
            '**저장.** 대화는 기기 자체 저장소에 보관되며, 방침에 따르면 iCloud나 컴퓨터 백업에 포함될 수 있습니다. iPhone·iPad에서는 Recap 데이터, 첨부한 문서, 내려받은 모델이 백업에서 제외됩니다.',
          ],
          note: 'Mac용 별도 앱인 Cloak: Local AI Chat은 2026년 12월 20일 App Store에서 찾을 수 없었고, Polyaura의 이전 Mac 페이지는 iPhone 페이지로 연결됩니다.',
        },
        getIt: {
          id: 'get-it',
          title: '받는 방법',
          columns: [
            '플랫폼',
            '받는 곳',
          ],
          rows: [
            {
              '플랫폼': 'iPhone·iPad',
              '받는 곳': '[App Store](https://apps.apple.com/kr/app/polyaura-cloak-offline-ai/id6781878402) ("Polyaura Cloak: Offline AI", 유료 다운로드, iOS 또는 iPadOS 18.0 이상)',
            },
            {
              '플랫폼': '웹사이트',
              '받는 곳': '[polyaura.com/cloak](https://polyaura.com/cloak/) (공식 제품 페이지와 [변경 내역](https://polyaura.com/changelog/))',
            },
            {
              '플랫폼': '개인정보 처리방침',
              '받는 곳': '[Polyaura 개인정보 처리방침](https://polyaura.com/privacy) (iPhone, iPad 적용, 마지막 업데이트 2026년 12월 19일)',
            },
            {
              '플랫폼': '소스 코드',
              '받는 곳': '공개 저장소를 찾지 못했습니다',
            },
          ],
          note: '확인한 버전은 2026년 12월 17일의 1.2.17입니다(릴리스 노트 "Bug fixes and improvements"). 한국 스토어에서 ₩33,000의 1회 구매이며, Polyaura에 따르면 구독과 앱 내 구입이 없습니다. 버전 1.1(2026년 9월 30일)에서 음성 메모가 추가되고 메시지와 메모 제한이 사라졌으며, 버전 1.2(2026년 10월 5일)에서 Recap이 추가되었습니다.',
        },
        features: {
          id: 'key-features',
          title: '개발자가 밝힌 기능',
          content: [
            '**아래 내용은 모두 App Store 페이지, Polyaura 웹사이트, 변경 내역에서 가져온 것이며 어느 것도 직접 테스트하지 않았습니다.**',
          ],
          items: [
            '**채팅.** 기기에 저장되는 여러 채팅 스레드와 사용자 지정 시스템 프롬프트.',
            '**설정 불필요.** 계정도 모델 선택도 없으며, 추천 모델이 자동으로 내려받아져 준비됩니다.',
            '**음성 메모(iPhone·iPad).** 녹음을 메모, 다음 단계, 새 채팅으로 바꿀 수 있고, 편집 가능한 텍스트 변환본과 삭제한 채팅·메모용 휴지통이 있습니다. 버전 1.2부터는 Siri, 단축어, 제어 센터, 잠금 화면, 동작 버튼에서 생각을 녹음할 수 있습니다.',
            '**Recap(iPhone·iPad).** 사진, 위치, 음성 메모를 자유롭게 조합해 지난 7일의 요약을 만듭니다.',
            '**사용 제한 없음.** 버전 1.1에서 메시지와 메모 제한이 사라졌습니다.',
          ],
          note: '실제로 무엇이 작동하는지는 설치한 빌드가 최종 기준입니다.',
        },
        privacy: {
          id: 'privacy',
          title: '개인정보 처리방침과 데이터 흐름',
          content: [
            '**개인정보 처리방침에 따르면 Polyaura는 대화, 프롬프트, 답변, 음성 녹음, 텍스트 변환본, 리캡, 사진, 위치 기록, 문서를 전혀 받지 않으며, Cloak에는 계정, 광고, 추적이 없습니다.** 제3자 분석·광고 SDK도 명시되어 있지 않습니다.',
            '앱은 Polyaura에 선택 사항 두 가지를 보냅니다. 하나는 초기 설정 질문("What will you use Cloak for?")에 대한 응답으로, 선택적으로 300자 이내의 글을 덧붙일 수 있고 응답마다 무작위 ID가 붙습니다. 다른 하나는 "Share feature-use counts"를 켠 경우에만(기본값은 꺼짐, 18세 이상 확인 필요) 보내는, 온보딩 시작이나 리캡 시작 같은 이벤트 여섯 가지의 일별 횟수입니다. 방침에 따르면 둘 다 기기 식별자를 포함하지 않습니다. App Store 개인정보 라벨은 개발자가 직접 작성한 것으로 Apple이 검증하지 않았으며, Analytics, User Content, Usage Data를 사용자와 연결되지 않은 데이터로 나열합니다.',
            '모델 다운로드는 Hugging Face가 자체 방침에 따라 제공합니다. Netlify는 polyaura.com을 호스팅하며, 방침에 따르면 설문 응답과 일별 합계를 US East 리전에 저장하고 응답은 12개월 뒤 삭제됩니다.',
          ],
          callouts: [{ type: 'note', text: '방침과 라벨은 개발자의 진술입니다. 네트워크 트래픽은 검사하지 않았고 읽어 볼 소스 코드도 없습니다.' }],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '이런 분께 적합합니다',
          items: [
            '**iPhone이나 iPad 사용자 중** 계정과 모델 선택 없이 쓸 수 있는 간단한 1회 구매형 채팅 앱을 원하는 분.',
            '**구체적인 방침을 선호하는 분.** 무엇이 언제 전송되는지 적혀 있고, 비행기 모드 테스트로 핵심 주장을 확인할 수 있습니다.',
            '**음성 메모나 주간 요약을 휴대전화 안에서 처리하고 싶은 분.**',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 점',
          items: [
            '**실제 동작.** 이 리뷰는 응답 시간을 재거나 오프라인 사용을 시험하지 않았고, 답변 품질, 배터리 소모, 발열도 평가하지 않았습니다.',
            '**모델.** 어떤 출처도 모델 이름이나 다운로드 크기를 밝히지 않으며, Apple Intelligence로의 전환 방식도 시험하지 않았습니다.',
            '**소스와 라이선스.** 공개 저장소를 찾지 못해 데이터 처리에 관한 주장을 코드로 확인할 수 없습니다.',
            '**네트워크 트래픽.** 방침과 개인정보 라벨은 개발자의 진술이며, 앱의 실제 요청과 대조하지 않았습니다.',
            '**Mac 버전.** 2026년 12월 20일에 Mac용 페이지를 찾을 수 없었고, 출처에는 이유가 나와 있지 않습니다.',
            '**평판.** 확인 시점에 평점이 표시된 곳은 미국 스토어 페이지뿐이었고 4개였습니다.',
            '**제작자 의견.** 요청은 사이트 운영자가 한 것이며 Polyaura에는 연락하지 않았고 별도 의견도 없습니다.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '경쟁 앱과 대안',
          columns: [
            '앱',
            '플랫폼',
            '가격/라이선스',
            '주요 차이',
          ],
          rows: [
            {
              '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
              '플랫폼': 'iOS, macOS',
              '가격/라이선스': '무료 / 비공개 소스',
              '주요 차이': 'MLX로 오픈 모델을 기기에서 실행',
            },
            {
              '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
              '플랫폼': 'iOS, Android',
              '가격/라이선스': '무료 / MIT',
              '주요 차이': '사용자가 고른 모델을 내려받는 오픈소스 채팅',
            },
            {
              '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
              '플랫폼': 'iOS, macOS',
              '가격/라이선스': '₩7,700 1회 / 비공개 소스',
              '주요 차이': 'Siri·단축어와 연동되는 엄선된 모델 라이브러리',
            },
            {
              '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
              '플랫폼': 'iOS, macOS',
              '가격/라이선스': '부분 유료 / 비공개 소스',
              '주요 차이': '기본은 기기 내 모델, Pro에서 선택적으로 클라우드 모델',
            },
          ],
          note: '경쟁 앱 정보는 자주 바뀌므로 각 앱 페이지에서 최신 가격, 라이선스, 플랫폼을 확인하십시오.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Cloak는 어떤 AI 모델을 사용하나요?',
              a: '어떤 출처도 모델 이름을 밝히지 않습니다. 개인정보 처리방침에 따르면 Cloak는 Hugging Face에서 모델을 내려받으며, Polyaura의 앱 비교 페이지는 Cloak가 고른 추천 모델 하나가 있다고 설명합니다.',
            },
            {
              q: 'Cloak의 Mac 버전이 있나요?',
              a: '찾지 못했습니다. 2026년 12월 20일 App Store에는 Mac용 Cloak: Local AI Chat 페이지가 없었고, Polyaura의 Mac 페이지는 iPhone 페이지로 연결되었으며, 개인정보 처리방침은 iPhone과 iPad만 다루었습니다.',
            },
            {
              q: 'Cloak는 Android나 Windows에서 작동하나요?',
              a: '아니요. 페이지와 Polyaura 사이트는 iPhone과 iPad만 다룹니다.',
            },
            {
              q: '오프라인 작동 주장을 직접 확인하려면 어떻게 하나요?',
              a: 'Polyaura 제품 페이지는 모델을 한 번 내려받으면 비행기 모드에서도 답한다고 설명합니다. 내려받은 뒤 비행기 모드를 켜고 메시지를 보내 보십시오. 이 리뷰는 그 테스트를 하지 않았습니다.',
            },
            {
              q: 'Cloak보다 저렴하거나 무료인 대안이 있나요?',
              a: '있습니다. Locally AI는 App Store에서 무료이고 Private LLM은 한국 스토어에서 ₩7,700의 1회 구매이며, Cloak는 ₩33,000입니다(2026년 12월 20일 확인).',
            },
            {
              q: 'Cloak는 한국어를 지원하나요?',
              a: 'App Store 페이지에는 영어만 표시되어 있습니다. 모델이 한국어로 얼마나 잘 답하는지는 출처에 나와 있지 않습니다. Locally AI 페이지에는 한국어가 포함되어 있습니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'Polyaura Cloak: Offline AI는 개발자에 따르면 추천 모델을 준비해 기기에서 답하는 작은 1회 구매형 채팅 앱으로, 음성 메모와 Recap이 있습니다. 개인정보 처리방침은 무엇이 전송되는지 구체적으로 밝히지만, 모델은 공개되지 않았고 코드는 비공개이며 여기서는 아무것도 테스트하지 않았습니다. 설정 없는 기기 내 채팅을 원하고 ₩33,000을 낼 수 있는 분께 맞습니다. 무료 앱을 찾거나 모델을 직접 고르고 싶다면 [Locally AI](/ko/power-local-llm/locally-ai-review)나 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를 비교해 보십시오.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[App Store의 Polyaura Cloak: Offline AI](https://apps.apple.com/kr/app/polyaura-cloak-offline-ai/id6781878402) — 설명, 가격, 개인정보 라벨, 요구 사항, 평점. 2026년 12월 20일 확인.',
            '[Cloak의 Apple 조회 데이터](https://itunes.apple.com/lookup?id=6781878402&country=kr) — 버전, 출시일, 가격, 파일 크기. 2026년 12월 20일 확인.',
            '[Polyaura: Cloak](https://polyaura.com/cloak/)과 [변경 내역](https://polyaura.com/changelog/) — 제품 페이지, 기능 목록, 릴리스 이력. 2026년 12월 20일 확인.',
            '[Polyaura 개인정보 처리방침](https://polyaura.com/privacy) — 데이터 흐름, 설문, 기능 사용 횟수, 수탁 업체. 마지막 업데이트 2026년 12월 19일.',
            '[Polyaura의 앱 비교 페이지](https://polyaura.com/offline/best-offline-ai-apps-iphone/) — 모델과 클라우드 사용에 관한 개발사의 설명. 2026년 12월 20일 확인.',
            '[Polyaura의 이전 Mac 페이지](https://polyaura.com/cloak/mac/) — iPhone 페이지로 연결됩니다. 2026년 12월 20일 확인.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — 오픈 모델을 iPhone과 Mac에서 실행하는 무료 비공개 소스 앱.',
            '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 기기 내 채팅 클라이언트.',
            '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 엄선된 모델 라이브러리를 갖춘 유료 iPhone·Mac 앱.',
            '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 선택형 Pro 등급이 있는 iPhone, iPad, Mac용 기기 내 어시스턴트 앱.',
            '[Compass - Local AI 리뷰](/ko/power-local-llm/compass-local-ai-review) — Apple Intelligence를 사용하던 무료 iPhone 채팅 앱으로, 현재는 App Store에 없습니다(2026년 12월 20일 확인).',
            '[2026년 iPhone용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 더 폭넓은 비교 글.',
          ],
        },
      },
    },
}
