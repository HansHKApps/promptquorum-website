// LeLau Review: free offline iPhone AI app with knowledge packs; the answer model is a separate download (FeatureAppPost)
// Slug: lelau-review
// Companion to: private-mind-review, kernelai-review, pocket-ai-review, llm-hub-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6782919899 and the iTunes lookup API (version 1.0.4, currentVersionReleaseDate 2026-10-12, free, iOS 16.4+, 502.6 MB),
// lelau.org (home, press kit, support, terms of use effective 2026-08-30, privacy policy effective 2026-10-07; robots.txt allows all). Seller is an individual; the press kit names
// The Hague, Netherlands but the privacy policy gives no address or country and there is no imprint: no HQ flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja local example: JP App Store shows the app as free (無料); ko local example: KR App Store shows 무료.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://lelau.org',
    nugget: {
      angle: 'separate answer-model download',
      fact: 'LeLau includes no answer model: you download one from Hugging Face (the recommended Gemma 4 E2B is 2.8 GB and suits iPhones with 8 GB of memory), and without one it only quotes your packs.',
      sourceUrl: 'https://lelau.org/privacy.html',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'LeLau Review: The Answer Model Is a Separate Download',
    seoTitle: 'LeLau Review: Answer Models Are a Separate Download',
    intro: 'LeLau is a free iPhone app that, per its maker, answers questions offline from knowledge packs stored on the phone, using a local AI model you choose. This review reflects its App Store listing, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'LeLau, per its maker a free offline iPhone AI app, ships without an answer model: you download one, 2.8 GB for the recommended Gemma 4 E2B. Packs, Tor.',
    twitterDescription: 'LeLau, per its maker a free offline iPhone AI app, ships without an answer model: you download one, 2.8 GB for the recommended Gemma 4 E2B. Packs, Tor.',
    audience: 'iPhone owners who want to know what LeLau includes, which local AI model it needs, what can leave the phone, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LeLau review',
    targetKeywords: [
      'lelau review',
      'lelau app',
      'lelau private offline ai',
      'lelau iphone offline ai',
      'lelau knowledge packs',
      'lelau gemma 4',
      'lelau tor look-up',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau (version 1.0.4, updated 12 October 2026) is a free iPhone app that answers questions from knowledge packs on the phone, and per its privacy policy it includes no answer model: you download one yourself.** Every behavior described here is the maker’s own statement, because PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Does LeLau work offline right after install?',
        answer: 'Only partly. Per its privacy policy, LeLau includes no answer model; without one it answers by quoting passages from your packs. The recommended local AI model, Gemma 4 E2B, is a 2.8 GB download from Hugging Face and suits iPhones with 8 GB of memory.',
        bullets: [
          'Six packs ship in the app: Survival Guide, Medicine and first aid, Math and Physics, Chemistry, Food and water, and Legal.',
          'You can build your own packs from PDFs, pasted notes or a Wikipedia topic.',
          'Web look-up is optional, goes over Tor, and can be switched off in Settings.',
          'The app needs iOS 16.4 or later and is free with no in-app purchases, per the store listing.',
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
        label: 'Before You Install LeLau',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LeLau?',
        anchor: 'what-is-lelau',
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
            text: 'LeLau is a free iPhone app that, per its maker, writes answers on the phone from knowledge packs, using a local AI model you download.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, pick a pack, optionally download a model, and ask questions; according to the maker, nothing is sent to a LeLau server because there is none.',
          },
        ],
        items: [
          'Maintenance: App Store version 1.0.4 is dated 12 October 2026, 75 days before this check, and the app was first released on 30 September 2026; the 90-day stale warning is not on yet.',
          'Model: none is included; the recommended Gemma 4 E2B is 2.8 GB, and Granite 4.0 H 1B (0.9 GB) and Qwen 3.5 0.8B (0.5 GB) are smaller choices.',
          'Network: optional web look-up over Tor and optional model downloads, directly from Hugging Face unless you choose Tor.',
          'Maker: the store seller is an individual developer; the privacy policy gives no address or country.',
          'Basis: App Store listing, website and privacy policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked LeLau. Privacy, offline and answer-quality statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LeLau',
        content: '**LeLau does not include its answer model, so check the download size and what a medical or legal pack can and cannot do before relying on it.**',
        items: [
          'What the store text does not lead with: per the [privacy policy](https://lelau.org/privacy.html), LeLau includes no answer model, and the [1.0.4 release notes](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) say the AI is now a download so the app is smaller.',
          'Known limit: the maker’s [support page](https://lelau.org/support.html) says the recommended Gemma 4 E2B needs 2.8 GB and an iPhone with 8 GB of memory, and LeLau only lists models that fit your iPhone.',
          'Be careful: the packs include Medicine and first aid and Legal, but the [terms of use](https://lelau.org/terms.html) say answers may be incorrect and are not professional advice. This review is not medical or legal advice either.',
          'Alternatives: [Private Mind](/power-local-llm/private-mind-review), [KernelAI](/power-local-llm/kernelai-review) or [Pocket AI](/power-local-llm/pocket-ai-review).',
          'What this page adds: the separate model download, the Tor look-up default and the direct Hugging Face route in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested LeLau.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'What Is LeLau?',
        content: [
          '**LeLau is an iPhone app that searches knowledge packs stored on the phone and, per its maker, writes the answer with a local AI model that runs on the phone.** Its website adds Siri (“Hey Siri, ask LeLau”), Home Screen and Lock Screen widgets, and an Ask LeLau action in the Share sheet.',
          'It is sold on the [App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) by an individual developer and described on [lelau.org](https://lelau.org). When your packs cannot answer, the maker says LeLau says so instead of guessing. On iOS 26 and later, the privacy policy adds that Apple’s on-device model is also used for some answers given through Siri, Shortcuts, Control Center, Share or Safari.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**LeLau is installed from the App Store; no other download is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            Option: 'Website',
            'How to get it': '[lelau.org](https://lelau.org)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            Option: 'Price on the US App Store',
            'How to get it': 'Free, no in-app purchases per the maker',
          },
        ],
        note: 'Version reviewed: 1.0.4, dated 12 October 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The app is 502.6 MB per the listing; the answer model is a separate download. The store lists iPhone, iPad and iPod touch as compatible, while the website describes an iPhone app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**LeLau needs iOS 16.4 or later; the recommended Gemma 4 E2B model suits an iPhone with 8 GB of memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 16.4 or later',
          },
          {
            Item: 'Answer model',
            'What the sources say': 'A separate download from Hugging Face after you confirm; Gemma 4 E2B 2.8 GB, Granite 4.0 H 1B 0.9 GB, Qwen 3.5 0.8B 0.5 GB',
          },
          {
            Item: 'Memory',
            'What the sources say': '8 GB iPhone for Gemma 4 E2B; smaller models for older iPhones',
          },
          {
            Item: 'Storage',
            'What the sources say': 'The app (502.6 MB) plus the model you pick',
          },
          {
            Item: 'Search',
            'What the sources say': 'EmbeddingGemma 2 and a reranker are built into the app',
          },
          {
            Item: 'Optional computer',
            'What the sources say': 'LM Studio or Ollama on your Mac or PC for LeLau Link (preview)',
          },
        ],
        note: 'No CPU or battery figures are published, so speed on your iPhone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing or the maker’s website; none has been tested.**',
        ],
        items: [
          '**Knowledge packs.** Six built-in packs, plus your own from PDFs, pasted notes or a Wikipedia topic, which can be shared by AirDrop.',
          '**Choice of model.** Gemma 4 E2B is recommended; Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5 and Bonsai are also offered, each checked against a SHA-256 fingerprint.',
          '**Search without a model.** Without a downloaded model, LeLau still searches your packs offline and quotes what it finds.',
          '**LeLau Link (preview).** Uses LM Studio or Ollama on your own computer over Wi-Fi, falling back to the iPhone when the computer is off.',
          '**Siri, widgets and Share.** Ask by voice, from widgets, or from selected text in other apps.',
          '**Pacing.** The app watches thermal, memory and Low Power Mode signals and slows or pauses heavy work, per the store text.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, effective 7 October 2026, LeLau has no account, analytics, telemetry, advertising or server of its own, and all reasoning happens on the iPhone.** The App Store privacy label reads “Data Not Collected”.',
          'Optional features reach outside services: web look-up sends a shortened, redacted question over Tor to Wikipedia or DuckDuckGo, and only a place, coin or currency pair to Open-Meteo, CoinGecko or Frankfurter; setup shows this with the switch on unless you turn it off. Model downloads go directly to Hugging Face, which then sees your IP address, unless you choose Through Tor. With LeLau Link, your question and the passages found go to your own computer. The policy itself says Tor cannot guarantee anonymity.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic. The press kit says Settings includes an airplane-mode test so you can check the claim yourself.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners who want a free offline helper** for reference questions and are willing to download a model first.',
          '**People with PDFs or notes** who want a private pack on the phone instead of an online chat.',
          '**Users with LM Studio or Ollama on a Mac or PC** who want to try the preview LeLau Link.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality.** The maker warns that small models can be wrong; its own test figures were not reproduced.',
          '**Privacy statements.** The no-server, Tor and fail-closed claims were not checked against network traffic.',
          '**Speed and battery.** No figures are published for any iPhone model.',
          '**Maker identity.** The store seller is an individual; the privacy policy gives no address, and no imprint was found.',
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
            App: '[Private Mind](/power-local-llm/private-mind-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat app with on-device document questions',
          },
          {
            App: '[KernelAI](/power-local-llm/kernelai-review)',
            Platforms: 'iPhone, iPad, Android',
            'Price / license': 'Free / closed source',
            'Key difference': 'Chat app that downloads open models and runs them on the phone, with documents and Shortcuts',
          },
          {
            App: '[Pocket AI](/power-local-llm/pocket-ai-review)',
            Platforms: 'iPhone',
            'Price / license': 'Free tier / closed source',
            'Key difference': 'Local chat app for iOS with a free tier and a catalogue of models',
          },
          {
            App: '[LLM Hub](/power-local-llm/llm-hub-review)',
            Platforms: 'Android, iPhone',
            'Price / license': 'Free to install, in-app purchases / source-available (PolyForm Noncommercial)',
            'Key difference': 'On-device suite with chat, agent, image, music and translation',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against LeLau.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does LeLau include an AI model?',
            a: 'No, per its privacy policy. You choose and download one once from Hugging Face after confirming. Without a model, LeLau answers by quoting passages from your packs.',
          },
          {
            q: 'Does LeLau send my questions to a server?',
            a: 'The maker says there is no LeLau server and answers are written on the iPhone. Optional web look-up sends a shortened, redacted question over Tor to Wikipedia or DuckDuckGo, and you can turn it off. PromptQuorum has not verified this.',
          },
          {
            q: 'Is LeLau free?',
            a: 'Yes on the US App Store: the listing shows Free, and the maker says there are no ads, subscriptions or in-app purchases.',
          },
          {
            q: 'Can I use LeLau for medical or legal questions?',
            a: 'It ships Medicine and first aid and Legal packs, but the maker’s terms say answers can be wrong and are not professional advice. In an emergency, call your local emergency number. This page is not medical or legal advice.',
          },
          {
            q: 'What is the latest version of LeLau?',
            a: 'The App Store lists version 1.0.4, dated 12 October 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LeLau is a free iPhone app that, per its maker, answers from packs on the phone with a local AI model you download and collects no data. Against that, no model is included, the recommended one is 2.8 GB and needs an 8 GB iPhone, the maker itself says small-model answers can be wrong, no source code was found, the last update is 75 days old and none of its privacy or quality claims was tested here. Try it with a small model on non-critical questions first, and use the airplane-mode test it describes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LeLau on the App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) — version 1.0.4, price, requirements and release notes, checked 26 December 2026.',
          '[LeLau website](https://lelau.org) — product summary and FAQ, checked 26 December 2026.',
          '[LeLau privacy policy](https://lelau.org/privacy.html) — effective 7 October 2026.',
          '[LeLau terms of use](https://lelau.org/terms.html) — effective 30 August 2026.',
          '[LeLau support page](https://lelau.org/support.html) — model sizes and memory guidance.',
          '[LeLau press kit](https://lelau.org/press.html) — maker’s fact sheet.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.',
          '[KernelAI Review](/power-local-llm/kernelai-review) — a chat app that runs open models on the phone.',
          '[Pocket AI Review](/power-local-llm/pocket-ai-review) — a local chat app for iOS.',
          '[LLM Hub Review](/power-local-llm/llm-hub-review) — an on-device AI suite for Android and iPhone.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LeLau Review: The Answer Model Is a Separate Download',
      description: 'LeLau review: free offline iPhone AI app with knowledge packs. Separate model download, Tor look-up, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/lelau-review',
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
        audienceType: 'iPhone owners evaluating an offline AI app that uses local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'LeLau',
          url: 'https://lelau.org',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.0.4',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lelau-review',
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
          name: 'LeLau Review',
          item: 'https://www.promptquorum.com/power-local-llm/lelau-review',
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
    title: 'LeLau-Rezension: Das Antwortmodell ist ein separater Download',
    seoTitle: 'LeLau-Rezension: Antwortmodell ist ein extra Download',
    intro: 'LeLau ist eine kostenlose iPhone-App, die laut Hersteller Fragen offline aus Wissenspaketen auf dem Telefon beantwortet, mit einem lokalen KI-Modell Ihrer Wahl. Diese Rezension beruht auf dem App-Store-Eintrag, der Website und der Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'LeLau, laut Hersteller kostenlose Offline-KI-App fürs iPhone, hat kein Antwortmodell an Bord: Sie laden eins herunter (Gemma 4 E2B, 2,8 GB).',
    twitterDescription: 'LeLau, laut Hersteller kostenlose Offline-KI-App fürs iPhone, hat kein Antwortmodell an Bord: Sie laden eins herunter (Gemma 4 E2B, 2,8 GB).',
    audience: 'iPhone-Besitzer, die wissen wollen, was LeLau enthält, welches lokale KI-Modell nötig ist, was das Telefon verlassen kann und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LeLau Rezension',
    targetKeywords: [
      'lelau rezension',
      'lelau app',
      'lelau private offline ai',
      'lelau iphone offline ki',
      'lelau wissenspakete',
      'lelau gemma 4',
      'lelau tor suche',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau (Version 1.0.4, aktualisiert am 12. Oktober 2026) ist eine kostenlose iPhone-App, die Fragen aus Wissenspaketen auf dem Telefon beantwortet; laut Datenschutzerklärung enthält sie kein Antwortmodell, das laden Sie selbst herunter.** Alles hier Beschriebene ist die Aussage des Herstellers, denn PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert LeLau direkt nach der Installation offline?',
        answer: 'Nur teilweise. Laut Datenschutzerklärung enthält LeLau kein Antwortmodell; ohne eines antwortet die App mit Zitaten aus Ihren Paketen. Das empfohlene lokale KI-Modell Gemma 4 E2B ist ein 2,8-GB-Download von Hugging Face und passt zu iPhones mit 8 GB Speicher.',
        bullets: [
          'Sechs Pakete sind in der App: Überlebensratgeber, Medizin und Erste Hilfe, Mathematik und Physik, Chemie, Essen und Wasser sowie Recht.',
          'Eigene Pakete lassen sich aus PDFs, eingefügten Notizen oder einem Wikipedia-Thema bauen.',
          'Die Websuche ist optional, läuft über Tor und lässt sich in den Einstellungen abschalten.',
          'Die App braucht iOS 16.4 oder neuer und ist laut Store-Eintrag kostenlos ohne In-App-Käufe.',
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
        label: 'Vor der Installation von LeLau',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LeLau?',
        anchor: 'what-is-lelau',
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
            text: 'LeLau ist eine kostenlose iPhone-App, die laut Hersteller Antworten auf dem Telefon aus Wissenspaketen schreibt, mit einem lokalen KI-Modell, das Sie herunterladen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, wählen ein Paket, laden optional ein Modell herunter und stellen Fragen; laut Hersteller geht nichts an einen LeLau-Server, weil es keinen gibt.',
          },
        ],
        items: [
          'Pflege: Die App-Store-Version 1.0.4 trägt das Datum 12. Oktober 2026, 75 Tage vor dieser Prüfung, und die App erschien erstmals am 30. September 2026; die 90-Tage-Warnung vor einem veralteten Projekt ist noch nicht aktiv.',
          'Modell: Es ist keines enthalten; das empfohlene Gemma 4 E2B hat 2,8 GB, kleinere Optionen sind Granite 4.0 H 1B (0,9 GB) und Qwen 3.5 0.8B (0,5 GB).',
          'Netzwerk: optionale Websuche über Tor und optionale Modell-Downloads, direkt von Hugging Face, sofern Sie nicht Tor wählen.',
          'Hersteller: Verkäufer im Store ist ein Einzelentwickler; die Datenschutzerklärung nennt weder Adresse noch Land.',
          'Grundlage: App-Store-Eintrag, Website und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat LeLau weder installiert noch ausgeführt oder gemessen. Aussagen zu Datenschutz, Offline-Betrieb und Antwortqualität stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von LeLau',
        content: '**LeLau liefert sein Antwortmodell nicht mit; prüfen Sie Downloadgröße und die Grenzen der Medizin- und Rechtspakete, bevor Sie sich darauf verlassen.**',
        items: [
          'Was der Store-Text nicht vorn nennt: Laut [Datenschutzerklärung](https://lelau.org/privacy.html) enthält LeLau kein Antwortmodell, und die [Release Notes zu 1.0.4](https://apps.apple.com/de/app/lelau-private-offline-ai/id6782919899) sagen, die KI sei jetzt ein Download, damit die App kleiner wird.',
          'Bekannte Grenze: Die [Support-Seite](https://lelau.org/support.html) des Herstellers sagt, das empfohlene Gemma 4 E2B brauche 2,8 GB und ein iPhone mit 8 GB Speicher, und LeLau zeigt nur Modelle, die zu Ihrem iPhone passen.',
          'Vorsicht: Die Pakete enthalten Medizin und Erste Hilfe sowie Recht, doch die [Nutzungsbedingungen](https://lelau.org/terms.html) sagen, Antworten könnten falsch sein und seien keine professionelle Beratung. Diese Rezension ist ebenfalls keine medizinische oder rechtliche Beratung.',
          'Alternativen: [Private Mind](/de/power-local-llm/private-mind-review), [KernelAI](/de/power-local-llm/kernelai-review) oder [Pocket AI](/de/power-local-llm/pocket-ai-review).',
          'Was diese Seite ergänzt: den separaten Modell-Download, die Tor-Suche als Standard und den direkten Hugging-Face-Weg an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat LeLau weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'Was ist LeLau?',
        content: [
          '**LeLau ist eine iPhone-App, die Wissenspakete auf dem Telefon durchsucht und die Antwort laut Hersteller mit einem lokalen KI-Modell schreibt, das auf dem Telefon läuft.** Die Website nennt zusätzlich Siri („Hey Siri, ask LeLau“), Widgets für Home- und Sperrbildschirm sowie eine Aktion „Ask LeLau“ im Teilen-Menü.',
          'Sie wird im [App Store](https://apps.apple.com/de/app/lelau-private-offline-ai/id6782919899) von einem Einzelentwickler verkauft und auf [lelau.org](https://lelau.org) beschrieben. Wenn Ihre Pakete eine Frage nicht beantworten können, sagt LeLau das laut Hersteller, statt zu raten. Ab iOS 26 wird laut Datenschutzerklärung außerdem Apples Modell auf dem Gerät für manche Antworten über Siri, Kurzbefehle, Kontrollzentrum, Teilen oder Safari genutzt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**LeLau wird über den App Store installiert; einen anderen Download gibt es nicht.**',
        ],
        columns: [
          'Möglichkeit',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            'Möglichkeit': 'iPhone',
            'So bekommen Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            'Möglichkeit': 'Website',
            'So bekommen Sie sie': '[lelau.org](https://lelau.org)',
          },
          {
            'Möglichkeit': 'Datenschutzerklärung',
            'So bekommen Sie sie': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            'Möglichkeit': 'Nutzungsbedingungen',
            'So bekommen Sie sie': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            'Möglichkeit': 'Preis im App Store',
            'So bekommen Sie sie': 'Kostenlos, laut Hersteller ohne In-App-Käufe',
          },
        ],
        note: 'Geprüfte Version: 1.0.4, laut App-Store-Abfrage vom 12. Oktober 2026; das ist das neueste Upstream-Update zum Prüfzeitpunkt. Die App umfasst laut Eintrag 502,6 MB; das Antwortmodell ist ein separater Download. Der Store nennt iPhone, iPad und iPod touch als kompatibel, die Website beschreibt eine iPhone-App.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**LeLau braucht iOS 16.4 oder neuer; das empfohlene Modell Gemma 4 E2B passt zu einem iPhone mit 8 GB Speicher.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 16.4 oder neuer',
          },
          {
            Punkt: 'Antwortmodell',
            'Was die Quellen sagen': 'Separater Download von Hugging Face nach Ihrer Bestätigung; Gemma 4 E2B 2,8 GB, Granite 4.0 H 1B 0,9 GB, Qwen 3.5 0.8B 0,5 GB',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Was die Quellen sagen': 'iPhone mit 8 GB für Gemma 4 E2B; kleinere Modelle für ältere iPhones',
          },
          {
            Punkt: 'Speicherplatz',
            'Was die Quellen sagen': 'Die App (502,6 MB) plus das gewählte Modell',
          },
          {
            Punkt: 'Suche',
            'Was die Quellen sagen': 'EmbeddingGemma 2 und ein Reranker sind in die App eingebaut',
          },
          {
            Punkt: 'Optionaler Computer',
            'Was die Quellen sagen': 'LM Studio oder Ollama auf Mac oder PC für LeLau Link (Vorschau)',
          },
        ],
        note: 'Zu CPU oder Akku werden keine Werte veröffentlicht, daher ist die Geschwindigkeit auf Ihrem iPhone unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus dem Store-Eintrag oder der Website des Herstellers; nichts davon wurde getestet.**',
        ],
        items: [
          '**Wissenspakete.** Sechs eingebaute Pakete sowie eigene aus PDFs, eingefügten Notizen oder einem Wikipedia-Thema, teilbar per AirDrop.',
          '**Modellwahl.** Gemma 4 E2B wird empfohlen; angeboten werden auch Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5 und Bonsai, jeweils per SHA-256-Fingerabdruck geprüft.',
          '**Suche ohne Modell.** Ohne heruntergeladenes Modell durchsucht LeLau Ihre Pakete offline und zitiert, was es findet.',
          '**LeLau Link (Vorschau).** Nutzt LM Studio oder Ollama auf Ihrem Computer über WLAN und fällt aufs iPhone zurück, wenn der Computer aus ist.',
          '**Siri, Widgets und Teilen.** Fragen per Sprache, über Widgets oder aus markiertem Text in anderen Apps.',
          '**Taktung.** Die App beobachtet Temperatur-, Speicher- und Stromsparmodus-Signale und bremst oder pausiert schwere Arbeit, laut Store-Text.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung, gültig ab 7. Oktober 2026, hat LeLau kein Konto, keine Analyse, keine Telemetrie, keine Werbung und keinen eigenen Server, und das gesamte Rechnen geschieht auf dem iPhone.** Das Datenschutzlabel im App Store lautet „Daten nicht erfasst“.',
          'Optionale Funktionen erreichen externe Dienste: Die Websuche sendet eine gekürzte, bereinigte Frage über Tor an Wikipedia oder DuckDuckGo und nur einen Ort, eine Münze oder ein Währungspaar an Open-Meteo, CoinGecko oder Frankfurter; die Einrichtung zeigt das mit eingeschaltetem Schalter, sofern Sie ihn nicht ausschalten. Modell-Downloads gehen direkt an Hugging Face, das dann Ihre IP-Adresse sieht, außer Sie wählen „Über Tor“. Bei LeLau Link gehen Ihre Frage und die gefundenen Textstellen an Ihren eigenen Computer. Die Erklärung selbst sagt, Tor könne keine Anonymität garantieren.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Laut Pressemappe enthalten die Einstellungen einen Flugmodus-Test, mit dem Sie die Aussage selbst prüfen können.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer, die einen kostenlosen Offline-Helfer** für Nachschlagefragen wollen und bereit sind, zuerst ein Modell herunterzuladen.',
          '**Menschen mit PDFs oder Notizen**, die ein privates Paket auf dem Telefon statt eines Online-Chats wollen.',
          '**Nutzer mit LM Studio oder Ollama auf Mac oder PC**, die die Vorschau LeLau Link ausprobieren möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Antwortqualität.** Der Hersteller warnt, dass kleine Modelle falsch liegen können; seine eigenen Testzahlen wurden nicht nachgestellt.',
          '**Datenschutzaussagen.** Die Angaben zu fehlendem Server, Tor und Fail-closed wurden nicht am Netzwerkverkehr geprüft.',
          '**Tempo und Akku.** Für keinen iPhone-Typ werden Werte veröffentlicht.',
          '**Herstelleridentität.** Verkäufer im Store ist eine Einzelperson; die Datenschutzerklärung nennt keine Adresse, ein Impressum wurde nicht gefunden.',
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
            App: '[Private Mind](/de/power-local-llm/private-mind-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffene Offline-Chat-App mit Dokumentenfragen auf dem Gerät',
          },
          {
            App: '[KernelAI](/de/power-local-llm/kernelai-review)',
            Plattformen: 'iPhone, iPad, Android',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Chat-App, die offene Modelle lädt und auf dem Telefon ausführt, mit Dokumenten und Kurzbefehlen',
          },
          {
            App: '[Pocket AI](/de/power-local-llm/pocket-ai-review)',
            Plattformen: 'iPhone',
            'Preis / Lizenz': 'Gratisstufe / Closed Source',
            Hauptunterschied: 'Lokale Chat-App für iOS mit Gratisstufe und Modellkatalog',
          },
          {
            App: '[LLM Hub](/de/power-local-llm/llm-hub-review)',
            Plattformen: 'Android, iPhone',
            'Preis / Lizenz': 'Gratis installierbar, In-App-Käufe / Source-available (PolyForm Noncommercial)',
            Hauptunterschied: 'KI-Suite auf dem Gerät mit Chat, Agent, Bild, Musik und Übersetzung',
          },
        ],
        note: 'Wettbewerbsdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Keine wurde gegen LeLau getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Enthält LeLau ein KI-Modell?',
            a: 'Nein, laut Datenschutzerklärung. Sie wählen eines und laden es nach Bestätigung einmal von Hugging Face herunter. Ohne Modell antwortet LeLau mit Zitaten aus Ihren Paketen.',
          },
          {
            q: 'Sendet LeLau meine Fragen an einen Server?',
            a: 'Der Hersteller sagt, es gebe keinen LeLau-Server, und Antworten würden auf dem iPhone geschrieben. Die optionale Websuche sendet eine gekürzte, bereinigte Frage über Tor an Wikipedia oder DuckDuckGo und lässt sich abschalten. PromptQuorum hat das nicht überprüft.',
          },
          {
            q: 'Ist LeLau kostenlos?',
            a: 'Ja im deutschen App Store: Der Eintrag zeigt „Kostenlos“, und laut Hersteller gibt es keine Werbung, Abos oder In-App-Käufe.',
          },
          {
            q: 'Kann ich LeLau für medizinische oder rechtliche Fragen nutzen?',
            a: 'Es bringt Pakete zu Medizin und Erster Hilfe sowie Recht mit, doch die Bedingungen des Herstellers sagen, Antworten könnten falsch sein und seien keine professionelle Beratung. Im Notfall rufen Sie den örtlichen Notruf. Diese Seite ist keine medizinische oder rechtliche Beratung.',
          },
          {
            q: 'Was ist die neueste Version von LeLau?',
            a: 'Der App Store zeigt Version 1.0.4 vom 12. Oktober 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LeLau ist eine kostenlose iPhone-App, die laut Hersteller aus Paketen auf dem Telefon mit einem heruntergeladenen lokalen KI-Modell antwortet und keine Daten erhebt. Dagegen ist kein Modell enthalten, das empfohlene hat 2,8 GB und braucht ein iPhone mit 8 GB, der Hersteller selbst sagt, Antworten kleiner Modelle könnten falsch sein, Quellcode wurde nicht gefunden, das letzte Update ist 75 Tage alt, und keine Aussage zu Datenschutz oder Qualität wurde hier getestet. Probieren Sie es zuerst mit einem kleinen Modell bei unkritischen Fragen und nutzen Sie den beschriebenen Flugmodus-Test.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LeLau im App Store](https://apps.apple.com/de/app/lelau-private-offline-ai/id6782919899) — Version 1.0.4, Preis, Voraussetzungen und Release Notes, geprüft am 26. Dezember 2026.',
          '[LeLau-Website](https://lelau.org) — Produktübersicht und FAQ, geprüft am 26. Dezember 2026.',
          '[LeLau-Datenschutzerklärung](https://lelau.org/privacy.html) — gültig ab 7. Oktober 2026.',
          '[LeLau-Nutzungsbedingungen](https://lelau.org/terms.html) — gültig ab 30. August 2026.',
          '[LeLau-Support-Seite](https://lelau.org/support.html) — Modellgrößen und Speicherhinweise.',
          '[LeLau-Pressemappe](https://lelau.org/press.html) — Faktenblatt des Herstellers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Private Mind Review](/de/power-local-llm/private-mind-review) — eine quelloffene Offline-Chat-App für iPhone und Android.',
          '[KernelAI Review](/de/power-local-llm/kernelai-review) — eine Chat-App, die offene Modelle auf dem Telefon ausführt.',
          '[Pocket AI Review](/de/power-local-llm/pocket-ai-review) — eine lokale Chat-App für iOS.',
          '[LLM Hub Review](/de/power-local-llm/llm-hub-review) — eine KI-Suite auf dem Gerät für Android und iPhone.',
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
    title: 'Reseña de LeLau: el modelo de respuestas se descarga aparte',
    seoTitle: 'Reseña de LeLau: el modelo de respuestas va aparte',
    intro: 'LeLau es una app gratuita para iPhone que, según su creador, responde sin conexión a partir de paquetes de conocimiento guardados en el teléfono, con un modelo de IA local que tú eliges. Esta reseña refleja su ficha de la App Store, su web y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'LeLau, según su creador app gratuita de IA sin conexión para iPhone, no incluye modelo de respuestas: descargas uno, 2,8 GB el Gemma 4 E2B recomendado.',
    twitterDescription: 'LeLau, según su creador app gratuita de IA sin conexión para iPhone, no incluye modelo de respuestas: descargas uno, 2,8 GB el Gemma 4 E2B recomendado.',
    audience: 'Dueños de iPhone que quieren saber qué incluye LeLau, qué modelo de IA local necesita, qué puede salir del teléfono y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de LeLau',
    targetKeywords: [
      'reseña lelau',
      'lelau app',
      'lelau private offline ai',
      'lelau iphone ia sin conexión',
      'lelau paquetes de conocimiento',
      'lelau gemma 4',
      'lelau búsqueda tor',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau (versión 1.0.4, actualizada el 12 de octubre de 2026) es una app gratuita para iPhone que responde a partir de paquetes de conocimiento del teléfono y, según su política de privacidad, no incluye ningún modelo de respuestas: lo descargas tú.** Todo lo descrito aquí es afirmación del creador, porque PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Funciona LeLau sin conexión nada más instalarla?',
        answer: 'Solo en parte. Según su política de privacidad, LeLau no incluye modelo de respuestas; sin uno, responde citando pasajes de tus paquetes. El modelo de IA local recomendado, Gemma 4 E2B, es una descarga de 2,8 GB desde Hugging Face y encaja en iPhone con 8 GB de memoria.',
        bullets: [
          'La app trae seis paquetes: Guía de supervivencia, Medicina y primeros auxilios, Matemáticas y Física, Química, Comida y agua, y Legal.',
          'Puedes crear paquetes propios con PDF, notas pegadas o un tema de Wikipedia.',
          'La búsqueda en la web es opcional, va por Tor y se puede desactivar en Ajustes.',
          'La app requiere iOS 16.4 o posterior y es gratuita sin compras dentro de la app, según la ficha de la tienda.',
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
        label: 'Antes de instalar LeLau',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LeLau?',
        anchor: 'what-is-lelau',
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
            text: 'LeLau es una app gratuita para iPhone que, según su creador, escribe las respuestas en el teléfono a partir de paquetes de conocimiento, con un modelo de IA local que descargas.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, eliges un paquete, descargas un modelo si quieres y preguntas; según el creador, no se envía nada a un servidor de LeLau porque no existe.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.4 de la App Store tiene fecha del 12 de octubre de 2026, 75 días antes de esta comprobación, y la app se publicó por primera vez el 30 de septiembre de 2026; el aviso de 90 días de proyecto inactivo aún no está activo.',
          'Modelo: no se incluye ninguno; el recomendado Gemma 4 E2B ocupa 2,8 GB, y Granite 4.0 H 1B (0,9 GB) y Qwen 3.5 0.8B (0,5 GB) son opciones menores.',
          'Red: búsqueda web opcional por Tor y descargas de modelos opcionales, directamente desde Hugging Face salvo que elijas Tor.',
          'Creador: el vendedor en la tienda es un desarrollador individual; la política de privacidad no da dirección ni país.',
          'Base: ficha de la App Store, web y política de privacidad, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido LeLau. Las afirmaciones sobre privacidad, uso sin conexión y calidad de las respuestas son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LeLau',
        content: '**LeLau no incluye su modelo de respuestas, así que comprueba el tamaño de la descarga y los límites de los paquetes de medicina y legal antes de fiarte de él.**',
        items: [
          'Lo que el texto de la tienda no destaca: según la [política de privacidad](https://lelau.org/privacy.html), LeLau no incluye modelo de respuestas, y las [notas de la versión 1.0.4](https://apps.apple.com/es/app/lelau-private-offline-ai/id6782919899) dicen que la IA ahora es una descarga para que la app sea más pequeña.',
          'Límite conocido: la [página de soporte](https://lelau.org/support.html) del creador dice que el recomendado Gemma 4 E2B necesita 2,8 GB y un iPhone con 8 GB de memoria, y LeLau solo lista los modelos que caben en tu iPhone.',
          'Cuidado: los paquetes incluyen Medicina y primeros auxilios y Legal, pero las [condiciones de uso](https://lelau.org/terms.html) dicen que las respuestas pueden ser incorrectas y no son asesoramiento profesional. Esta reseña tampoco es asesoramiento médico ni legal.',
          'Alternativas: [Private Mind](/es/power-local-llm/private-mind-review), [KernelAI](/es/power-local-llm/kernelai-review) o [Pocket AI](/es/power-local-llm/pocket-ai-review).',
          'Lo que añade esta página: la descarga aparte del modelo, la búsqueda por Tor por defecto y la ruta directa a Hugging Face en un solo sitio.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado LeLau.',
      },
      overview: {
        id: 'what-is-lelau',
        title: '¿Qué es LeLau?',
        content: [
          '**LeLau es una app para iPhone que busca en paquetes de conocimiento guardados en el teléfono y, según su creador, escribe la respuesta con un modelo de IA local que se ejecuta en el teléfono.** Su web añade Siri («Hey Siri, ask LeLau»), widgets de pantalla de inicio y de bloqueo, y una acción Ask LeLau en el menú Compartir.',
          'La vende un desarrollador individual en la [App Store](https://apps.apple.com/es/app/lelau-private-offline-ai/id6782919899) y se describe en [lelau.org](https://lelau.org). Cuando tus paquetes no pueden responder, el creador dice que LeLau lo indica en lugar de adivinar. En iOS 26 y posterior, la política de privacidad añade que el modelo de Apple en el dispositivo también se usa para algunas respuestas dadas a través de Siri, Atajos, Centro de control, Compartir o Safari.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**LeLau se instala desde la App Store; no se ofrece otra descarga.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[lelau.org](https://lelau.org)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            'Opción': 'Condiciones de uso',
            'Cómo conseguirla': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            'Opción': 'Precio en la App Store',
            'Cómo conseguirla': 'Gratis, sin compras dentro de la app según el creador',
          },
        ],
        note: 'Versión revisada: 1.0.4, con fecha del 12 de octubre de 2026 según la consulta a la App Store, que es la última actualización de origen en el momento de la comprobación. La app ocupa 502,6 MB según la ficha; el modelo de respuestas es una descarga aparte. La tienda indica compatibilidad con iPhone, iPad e iPod touch, mientras que la web describe una app para iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**LeLau necesita iOS 16.4 o posterior; el modelo recomendado Gemma 4 E2B encaja en un iPhone con 8 GB de memoria.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS 16.4 o posterior',
          },
          {
            Elemento: 'Modelo de respuestas',
            'Qué dicen las fuentes': 'Descarga aparte desde Hugging Face tras tu confirmación; Gemma 4 E2B 2,8 GB, Granite 4.0 H 1B 0,9 GB, Qwen 3.5 0.8B 0,5 GB',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'iPhone de 8 GB para Gemma 4 E2B; modelos menores para iPhone antiguos',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'La app (502,6 MB) más el modelo que elijas',
          },
          {
            Elemento: 'Búsqueda',
            'Qué dicen las fuentes': 'EmbeddingGemma 2 y un reranker vienen integrados en la app',
          },
          {
            Elemento: 'Ordenador opcional',
            'Qué dicen las fuentes': 'LM Studio u Ollama en tu Mac o PC para LeLau Link (vista previa)',
          },
        ],
        note: 'No se publican cifras de CPU ni de batería, así que se desconoce la velocidad en tu iPhone.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la ficha o de la web del creador; nada se ha probado.**',
        ],
        items: [
          '**Paquetes de conocimiento.** Seis paquetes integrados, más los tuyos creados con PDF, notas pegadas o un tema de Wikipedia, que se pueden compartir por AirDrop.',
          '**Elección de modelo.** Se recomienda Gemma 4 E2B; también se ofrecen Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5 y Bonsai, cada uno comprobado con una huella SHA-256.',
          '**Búsqueda sin modelo.** Sin un modelo descargado, LeLau sigue buscando en tus paquetes sin conexión y cita lo que encuentra.',
          '**LeLau Link (vista previa).** Usa LM Studio u Ollama en tu ordenador por Wi-Fi y vuelve al iPhone cuando el ordenador está apagado.',
          '**Siri, widgets y Compartir.** Pregunta por voz, desde widgets o desde texto seleccionado en otras apps.',
          '**Ritmo de trabajo.** La app vigila señales térmicas, de memoria y de modo de bajo consumo y ralentiza o pausa el trabajo pesado, según el texto de la tienda.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, vigente desde el 7 de octubre de 2026, LeLau no tiene cuenta, analítica, telemetría, publicidad ni servidor propio, y todo el razonamiento ocurre en el iPhone.** La etiqueta de privacidad de la App Store dice «Datos no recopilados».',
          'Las funciones opcionales llegan a servicios externos: la búsqueda web envía una pregunta acortada y depurada por Tor a Wikipedia o DuckDuckGo, y solo un lugar, una moneda o un par de divisas a Open-Meteo, CoinGecko o Frankfurter; la configuración inicial lo muestra con el interruptor activado salvo que lo desactives. Las descargas de modelos van directas a Hugging Face, que entonces ve tu dirección IP, salvo que elijas «A través de Tor». Con LeLau Link, tu pregunta y los pasajes encontrados van a tu propio ordenador. La propia política dice que Tor no puede garantizar el anonimato.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. El dosier de prensa dice que Ajustes incluye una prueba de modo avión para comprobar la afirmación por tu cuenta.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Dueños de iPhone que quieren un ayudante gratuito sin conexión** para consultas de referencia y aceptan descargar primero un modelo.',
          '**Personas con PDF o notas** que quieren un paquete privado en el teléfono en lugar de un chat en línea.',
          '**Usuarios con LM Studio u Ollama en un Mac o PC** que quieren probar la vista previa de LeLau Link.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de las respuestas.** El creador avisa de que los modelos pequeños pueden equivocarse; sus propias cifras de prueba no se reprodujeron.',
          '**Afirmaciones de privacidad.** Las afirmaciones de no servidor, Tor y cierre ante fallos no se contrastaron con el tráfico de red.',
          '**Velocidad y batería.** No se publican cifras para ningún modelo de iPhone.',
          '**Identidad del creador.** El vendedor en la tienda es una persona física; la política de privacidad no da dirección y no se encontró aviso legal.',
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
            App: '[Private Mind](/es/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat sin conexión de código abierto con preguntas sobre documentos en el dispositivo',
          },
          {
            App: '[KernelAI](/es/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'App de chat que descarga modelos abiertos y los ejecuta en el teléfono, con documentos y Atajos',
          },
          {
            App: '[Pocket AI](/es/power-local-llm/pocket-ai-review)',
            Plataformas: 'iPhone',
            'Precio / licencia': 'Nivel gratuito / código cerrado',
            'Diferencia clave': 'App de chat local para iOS con nivel gratuito y catálogo de modelos',
          },
          {
            App: '[LLM Hub](/es/power-local-llm/llm-hub-review)',
            Plataformas: 'Android, iPhone',
            'Precio / licencia': 'Gratis de instalar, compras dentro de la app / código disponible (PolyForm Noncommercial)',
            'Diferencia clave': 'Suite de IA en el dispositivo con chat, agente, imagen, música y traducción',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a LeLau.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Incluye LeLau un modelo de IA?',
            a: 'No, según su política de privacidad. Tú eliges uno y lo descargas una vez desde Hugging Face tras confirmarlo. Sin modelo, LeLau responde citando pasajes de tus paquetes.',
          },
          {
            q: '¿Envía LeLau mis preguntas a un servidor?',
            a: 'El creador dice que no hay servidor de LeLau y que las respuestas se escriben en el iPhone. La búsqueda web opcional envía una pregunta acortada y depurada por Tor a Wikipedia o DuckDuckGo, y se puede desactivar. PromptQuorum no lo ha verificado.',
          },
          {
            q: '¿Es gratis LeLau?',
            a: 'Sí en la App Store de España: la ficha indica Gratis, y el creador dice que no hay anuncios, suscripciones ni compras dentro de la app.',
          },
          {
            q: '¿Puedo usar LeLau para preguntas médicas o legales?',
            a: 'Trae paquetes de Medicina y primeros auxilios y de Legal, pero las condiciones del creador dicen que las respuestas pueden ser incorrectas y no son asesoramiento profesional. En una emergencia, llama a tu número de emergencias local. Esta página no es asesoramiento médico ni legal.',
          },
          {
            q: '¿Cuál es la última versión de LeLau?',
            a: 'La App Store muestra la versión 1.0.4, con fecha del 12 de octubre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LeLau es una app gratuita para iPhone que, según su creador, responde a partir de paquetes del teléfono con un modelo de IA local que descargas y no recoge datos. En contra, no incluye ningún modelo, el recomendado ocupa 2,8 GB y necesita un iPhone de 8 GB, el propio creador dice que las respuestas de los modelos pequeños pueden ser erróneas, no se encontró código fuente, la última actualización tiene 75 días y ninguna afirmación de privacidad o calidad se probó aquí. Pruébala primero con un modelo pequeño y preguntas no críticas, y usa la prueba de modo avión que describe.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[LeLau en la App Store](https://apps.apple.com/es/app/lelau-private-offline-ai/id6782919899) — versión 1.0.4, precio, requisitos y notas de la versión, comprobados el 26 de diciembre de 2026.',
          '[Sitio web de LeLau](https://lelau.org) — resumen del producto y preguntas frecuentes, comprobados el 26 de diciembre de 2026.',
          '[Política de privacidad de LeLau](https://lelau.org/privacy.html) — vigente desde el 7 de octubre de 2026.',
          '[Condiciones de uso de LeLau](https://lelau.org/terms.html) — vigentes desde el 30 de agosto de 2026.',
          '[Página de soporte de LeLau](https://lelau.org/support.html) — tamaños de modelos y orientación sobre memoria.',
          '[Dosier de prensa de LeLau](https://lelau.org/press.html) — ficha de datos del creador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Private Mind Review](/es/power-local-llm/private-mind-review) — una app de chat sin conexión de código abierto para iPhone y Android.',
          '[KernelAI Review](/es/power-local-llm/kernelai-review) — una app de chat que ejecuta modelos abiertos en el teléfono.',
          '[Pocket AI Review](/es/power-local-llm/pocket-ai-review) — una app de chat local para iOS.',
          '[LLM Hub Review](/es/power-local-llm/llm-hub-review) — una suite de IA en el dispositivo para Android e iPhone.',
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
    title: 'Avis sur LeLau : le modèle de réponse se télécharge à part',
    seoTitle: 'Avis sur LeLau : le modèle de réponse est à part',
    intro: 'LeLau est une app gratuite pour iPhone qui, selon son éditeur, répond hors ligne à partir de paquets de connaissances stockés sur le téléphone, avec un modèle d’IA locale que vous choisissez. Cet avis s’appuie sur sa fiche App Store, son site et sa politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'LeLau, selon son éditeur app d’IA hors ligne gratuite pour iPhone, n’inclut pas de modèle de réponse : on en télécharge un, 2,8 Go pour Gemma 4 E2B.',
    twitterDescription: 'LeLau, selon son éditeur app d’IA hors ligne gratuite pour iPhone, n’inclut pas de modèle de réponse : on en télécharge un, 2,8 Go pour Gemma 4 E2B.',
    audience: 'Les propriétaires d’iPhone qui veulent savoir ce que LeLau inclut, quel modèle d’IA locale il exige, ce qui peut quitter le téléphone et quelles affirmations les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis LeLau',
    targetKeywords: [
      'avis lelau',
      'lelau app',
      'lelau private offline ai',
      'lelau iphone ia hors ligne',
      'lelau paquets de connaissances',
      'lelau gemma 4',
      'lelau recherche tor',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau (version 1.0.4, mise à jour le 12 octobre 2026) est une app gratuite pour iPhone qui répond à partir de paquets de connaissances sur le téléphone et, selon sa politique de confidentialité, n’inclut aucun modèle de réponse : vous le téléchargez vous-même.** Tout ce qui est décrit ici est déclaré par l’éditeur, car PromptQuorum n’a pas testé l’app.',
    quickAnswerTop: {
      fr: {
        question: 'LeLau fonctionne-t-il hors ligne dès l’installation ?',
        answer: 'En partie seulement. Selon sa politique de confidentialité, LeLau n’inclut aucun modèle de réponse ; sans modèle, l’app répond en citant des passages de vos paquets. Le modèle d’IA locale conseillé, Gemma 4 E2B, est un téléchargement de 2,8 Go depuis Hugging Face et convient aux iPhone avec 8 Go de mémoire.',
        bullets: [
          'Six paquets sont livrés dans l’app : Guide de survie, Médecine et premiers secours, Maths et Physique, Chimie, Nourriture et eau, et Juridique.',
          'Vous pouvez créer vos propres paquets à partir de PDF, de notes collées ou d’un sujet Wikipédia.',
          'La recherche web est facultative, passe par Tor et peut être désactivée dans les Réglages.',
          'L’app exige iOS 16.4 ou plus et est gratuite sans achat intégré, d’après la fiche de la boutique.',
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
        label: 'Avant d’installer LeLau',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LeLau ?',
        anchor: 'what-is-lelau',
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
            text: 'LeLau est une app gratuite pour iPhone qui, selon son éditeur, écrit les réponses sur le téléphone à partir de paquets de connaissances, avec un modèle d’IA locale que vous téléchargez.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’app, choisissez un paquet, téléchargez au besoin un modèle et posez vos questions ; selon l’éditeur, rien n’est envoyé à un serveur LeLau, puisqu’il n’y en a pas.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.4 de l’App Store date du 12 octobre 2026, 75 jours avant cette vérification, et l’app est sortie le 30 septembre 2026 ; l’avertissement de 90 jours pour projet inactif n’est pas encore actif.',
          'Modèle : aucun n’est inclus ; Gemma 4 E2B, conseillé, pèse 2,8 Go, et Granite 4.0 H 1B (0,9 Go) et Qwen 3.5 0.8B (0,5 Go) sont des choix plus petits.',
          'Réseau : recherche web facultative via Tor et téléchargements de modèles facultatifs, directement depuis Hugging Face sauf si vous choisissez Tor.',
          'Éditeur : le vendeur sur la boutique est un développeur indépendant ; la politique de confidentialité ne donne ni adresse ni pays.',
          'Base : fiche App Store, site et politique de confidentialité, lus le 26 décembre 2026, sans test personnel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré LeLau. Les affirmations sur la confidentialité, l’usage hors ligne et la qualité des réponses sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LeLau',
        content: '**LeLau n’inclut pas son modèle de réponse ; vérifiez la taille du téléchargement et les limites des paquets médecine et juridique avant de vous y fier.**',
        items: [
          'Ce que le texte de la boutique ne met pas en avant : selon la [politique de confidentialité](https://lelau.org/privacy.html), LeLau n’inclut aucun modèle de réponse, et les [notes de la version 1.0.4](https://apps.apple.com/fr/app/lelau-private-offline-ai/id6782919899) disent que l’IA est désormais un téléchargement pour alléger l’app.',
          'Limite connue : la [page d’assistance](https://lelau.org/support.html) de l’éditeur indique que Gemma 4 E2B, conseillé, exige 2,8 Go et un iPhone avec 8 Go de mémoire, et LeLau ne liste que les modèles adaptés à votre iPhone.',
          'Prudence : les paquets incluent Médecine et premiers secours et Juridique, mais les [conditions d’utilisation](https://lelau.org/terms.html) disent que les réponses peuvent être inexactes et ne constituent pas un conseil professionnel. Cet avis ne constitue pas non plus un conseil médical ou juridique.',
          'Alternatives : [Private Mind](/fr/power-local-llm/private-mind-review), [KernelAI](/fr/power-local-llm/kernelai-review) ou [Pocket AI](/fr/power-local-llm/pocket-ai-review).',
          'Ce que cette page ajoute : le téléchargement séparé du modèle, la recherche via Tor par défaut et la voie directe vers Hugging Face au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé LeLau.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'Qu’est-ce que LeLau ?',
        content: [
          '**LeLau est une app pour iPhone qui cherche dans des paquets de connaissances stockés sur le téléphone et, selon son éditeur, écrit la réponse avec un modèle d’IA locale qui tourne sur le téléphone.** Son site ajoute Siri (« Hey Siri, ask LeLau »), des widgets d’écran d’accueil et d’écran verrouillé, et une action Ask LeLau dans la feuille de partage.',
          'Elle est vendue sur l’[App Store](https://apps.apple.com/fr/app/lelau-private-offline-ai/id6782919899) par un développeur indépendant et décrite sur [lelau.org](https://lelau.org). Quand vos paquets ne peuvent pas répondre, l’éditeur dit que LeLau le signale au lieu de deviner. Sous iOS 26 et plus, la politique de confidentialité ajoute que le modèle d’Apple sur l’appareil sert aussi à certaines réponses données via Siri, Raccourcis, le Centre de contrôle, le partage ou Safari.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**LeLau s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[lelau.org](https://lelau.org)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Comment l’obtenir': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            Option: 'Prix sur l’App Store',
            'Comment l’obtenir': 'Gratuit, sans achat intégré selon l’éditeur',
          },
        ],
        note: 'Version examinée : 1.0.4, datée du 12 octobre 2026 d’après la requête App Store, soit la dernière mise à jour en amont au moment de la vérification. L’app pèse 502,6 Mo d’après la fiche ; le modèle de réponse est un téléchargement séparé. La boutique indique la compatibilité avec iPhone, iPad et iPod touch, tandis que le site décrit une app pour iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**LeLau exige iOS 16.4 ou plus ; le modèle conseillé Gemma 4 E2B convient à un iPhone avec 8 Go de mémoire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 16.4 ou plus',
          },
          {
            'Élément': 'Modèle de réponse',
            'Ce que disent les sources': 'Téléchargement séparé depuis Hugging Face après votre confirmation ; Gemma 4 E2B 2,8 Go, Granite 4.0 H 1B 0,9 Go, Qwen 3.5 0.8B 0,5 Go',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'iPhone de 8 Go pour Gemma 4 E2B ; modèles plus petits pour les anciens iPhone',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'L’app (502,6 Mo) plus le modèle choisi',
          },
          {
            'Élément': 'Recherche',
            'Ce que disent les sources': 'EmbeddingGemma 2 et un reranker sont intégrés à l’app',
          },
          {
            'Élément': 'Ordinateur facultatif',
            'Ce que disent les sources': 'LM Studio ou Ollama sur votre Mac ou PC pour LeLau Link (aperçu)',
          },
        ],
        note: 'Aucune valeur de processeur ou de batterie n’est publiée ; la vitesse sur votre iPhone est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit vient de la fiche ou du site de l’éditeur ; rien n’a été testé.**',
        ],
        items: [
          '**Paquets de connaissances.** Six paquets intégrés, plus les vôtres créés à partir de PDF, de notes collées ou d’un sujet Wikipédia, partageables par AirDrop.',
          '**Choix du modèle.** Gemma 4 E2B est conseillé ; Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5 et Bonsai sont aussi proposés, chacun vérifié par une empreinte SHA-256.',
          '**Recherche sans modèle.** Sans modèle téléchargé, LeLau cherche quand même dans vos paquets hors ligne et cite ce qu’il trouve.',
          '**LeLau Link (aperçu).** Utilise LM Studio ou Ollama sur votre ordinateur en Wi-Fi et revient à l’iPhone quand l’ordinateur est éteint.',
          '**Siri, widgets et partage.** Posez vos questions à la voix, depuis des widgets ou depuis du texte sélectionné dans d’autres apps.',
          '**Cadence.** L’app surveille la température, la mémoire et le mode économie d’énergie et ralentit ou met en pause les tâches lourdes, d’après le texte de la boutique.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, en vigueur depuis le 7 octobre 2026, LeLau n’a ni compte, ni analyse, ni télémétrie, ni publicité, ni serveur propre, et tout le raisonnement se fait sur l’iPhone.** L’étiquette de confidentialité de l’App Store indique « Données non collectées ».',
          'Les fonctions facultatives atteignent des services externes : la recherche web envoie une question raccourcie et expurgée via Tor à Wikipédia ou DuckDuckGo, et seulement un lieu, une cryptomonnaie ou une paire de devises à Open-Meteo, CoinGecko ou Frankfurter ; la configuration l’affiche avec l’interrupteur activé sauf si vous le désactivez. Les téléchargements de modèles vont directement à Hugging Face, qui voit alors votre adresse IP, sauf si vous choisissez « Via Tor ». Avec LeLau Link, votre question et les passages trouvés vont vers votre propre ordinateur. La politique dit elle-même que Tor ne peut garantir l’anonymat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, non des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. Le dossier de presse indique que les Réglages comportent un test en mode avion pour vérifier l’affirmation soi-même.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone qui veulent un assistant gratuit hors ligne** pour des questions de référence et acceptent de télécharger d’abord un modèle.',
          '**Les personnes avec des PDF ou des notes** qui veulent un paquet privé sur le téléphone plutôt qu’un chat en ligne.',
          '**Les utilisateurs de LM Studio ou Ollama sur Mac ou PC** qui veulent essayer l’aperçu LeLau Link.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des réponses.** L’éditeur prévient que les petits modèles peuvent se tromper ; ses propres chiffres de test n’ont pas été reproduits.',
          '**Déclarations de confidentialité.** Les affirmations sur l’absence de serveur, Tor et le blocage en cas d’échec n’ont pas été comparées au trafic réseau.',
          '**Vitesse et batterie.** Aucune valeur n’est publiée pour un modèle d’iPhone.',
          '**Identité de l’éditeur.** Le vendeur sur la boutique est une personne physique ; la politique de confidentialité ne donne pas d’adresse et aucune mention légale n’a été trouvée.',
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
            App: '[Private Mind](/fr/power-local-llm/private-mind-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'App de chat hors ligne open source avec questions sur documents sur l’appareil',
          },
          {
            App: '[KernelAI](/fr/power-local-llm/kernelai-review)',
            Plateformes: 'iPhone, iPad, Android',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'App de chat qui télécharge des modèles ouverts et les exécute sur le téléphone, avec documents et Raccourcis',
          },
          {
            App: '[Pocket AI](/fr/power-local-llm/pocket-ai-review)',
            Plateformes: 'iPhone',
            'Prix / licence': 'Offre gratuite / code fermé',
            'Différence clé': 'App de chat locale pour iOS avec offre gratuite et catalogue de modèles',
          },
          {
            App: '[LLM Hub](/fr/power-local-llm/llm-hub-review)',
            Plateformes: 'Android, iPhone',
            'Prix / licence': 'Gratuit à installer, achats intégrés / code disponible (PolyForm Noncommercial)',
            'Différence clé': 'Suite d’IA sur l’appareil avec chat, agent, image, musique et traduction',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app. Aucune n’a été testée face à LeLau.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LeLau inclut-il un modèle d’IA ?',
            a: 'Non, selon sa politique de confidentialité. Vous en choisissez un et le téléchargez une fois depuis Hugging Face après confirmation. Sans modèle, LeLau répond en citant des passages de vos paquets.',
          },
          {
            q: 'LeLau envoie-t-il mes questions à un serveur ?',
            a: 'L’éditeur dit qu’il n’y a pas de serveur LeLau et que les réponses sont écrites sur l’iPhone. La recherche web facultative envoie une question raccourcie et expurgée via Tor à Wikipédia ou DuckDuckGo, et peut être désactivée. PromptQuorum ne l’a pas vérifié.',
          },
          {
            q: 'LeLau est-il gratuit ?',
            a: 'Oui sur l’App Store France : la fiche indique Gratuit, et l’éditeur dit qu’il n’y a ni publicité, ni abonnement, ni achat intégré.',
          },
          {
            q: 'Puis-je utiliser LeLau pour des questions médicales ou juridiques ?',
            a: 'Il fournit des paquets Médecine et premiers secours et Juridique, mais les conditions de l’éditeur disent que les réponses peuvent être inexactes et ne constituent pas un conseil professionnel. En cas d’urgence, appelez votre numéro d’urgence local. Cette page ne constitue pas un conseil médical ou juridique.',
          },
          {
            q: 'Quelle est la dernière version de LeLau ?',
            a: 'L’App Store affiche la version 1.0.4, datée du 12 octobre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LeLau est une app gratuite pour iPhone qui, selon son éditeur, répond à partir de paquets sur le téléphone avec un modèle d’IA locale que vous téléchargez et ne collecte aucune donnée. En revanche, aucun modèle n’est inclus, celui qui est conseillé pèse 2,8 Go et exige un iPhone de 8 Go, l’éditeur dit lui-même que les réponses des petits modèles peuvent être fausses, aucun code source n’a été trouvé, la dernière mise à jour date de 75 jours et aucune affirmation de confidentialité ou de qualité n’a été testée ici. Essayez-la d’abord avec un petit modèle et des questions non critiques, et utilisez le test en mode avion qu’elle décrit.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LeLau sur l’App Store](https://apps.apple.com/fr/app/lelau-private-offline-ai/id6782919899) — version 1.0.4, prix, prérequis et notes de version, vérifiés le 26 décembre 2026.',
          '[Site de LeLau](https://lelau.org) — présentation du produit et FAQ, vérifiées le 26 décembre 2026.',
          '[Politique de confidentialité de LeLau](https://lelau.org/privacy.html) — en vigueur depuis le 7 octobre 2026.',
          '[Conditions d’utilisation de LeLau](https://lelau.org/terms.html) — en vigueur depuis le 30 août 2026.',
          '[Page d’assistance de LeLau](https://lelau.org/support.html) — tailles des modèles et conseils de mémoire.',
          '[Dossier de presse de LeLau](https://lelau.org/press.html) — fiche d’informations de l’éditeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Private Mind Review](/fr/power-local-llm/private-mind-review) — une app de chat hors ligne open source pour iPhone et Android.',
          '[KernelAI Review](/fr/power-local-llm/kernelai-review) — une app de chat qui exécute des modèles ouverts sur le téléphone.',
          '[Pocket AI Review](/fr/power-local-llm/pocket-ai-review) — une app de chat locale pour iOS.',
          '[LLM Hub Review](/fr/power-local-llm/llm-hub-review) — une suite d’IA sur l’appareil pour Android et iPhone.',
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
    title: 'LeLauレビュー：回答用モデルは別ダウンロード',
    seoTitle: 'LeLauレビュー：回答用モデルは別ダウンロード',
    intro: 'LeLauは、メーカーによれば端末内の知識パックからオフラインで質問に答える、無料のiPhoneアプリです。回答にはユーザーが選ぶローカルAIモデルを使います。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: '開発元によると無料のオフラインAIアプリLeLauは回答用モデルを同梱せず、推奨のGemma 4 E2Bは2.8GBを別途ダウンロード。知識パック、Torでの検索、制限を解説。',
    twitterDescription: '開発元によると無料のオフラインAIアプリLeLauは回答用モデルを同梱せず、推奨のGemma 4 E2Bは2.8GBを別途ダウンロード。知識パック、Torでの検索、制限を解説。',
    audience: 'LeLauに何が含まれ、どのローカルAIモデルが必要で、何が端末の外に出るのか、情報源が確認していない主張は何かを知りたいiPhoneユーザー。',
    readTime: '約7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LeLau レビュー',
    targetKeywords: [
      'lelau レビュー',
      'lelau アプリ',
      'lelau private offline ai',
      'lelau iphone オフライン ai',
      'lelau 知識パック',
      'lelau gemma 4',
      'lelau tor 検索',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau（バージョン1.0.4、2026年10月12日更新）は、端末内の知識パックから質問に答える無料のiPhoneアプリで、プライバシーポリシーによれば回答用モデルは同梱されず、自分でダウンロードします。** ここに書いた動作はすべてメーカー自身の説明です。PromptQuorumはアプリをテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'LeLauはインストール直後からオフラインで使えますか？',
        answer: '一部だけです。プライバシーポリシーによれば回答用モデルは含まれておらず、モデルがない場合はパックの該当箇所を引用して答えます。推奨のローカルAIモデルGemma 4 E2BはHugging Faceから2.8GBをダウンロードする必要があり、メモリ8GBのiPhone向けです。',
        bullets: [
          'アプリには6つのパックが入っています：サバイバルガイド、医療と応急処置、数学と物理、化学、食料と水、法律。',
          'PDF、貼り付けたメモ、Wikipediaのトピックから自分のパックを作れます。',
          'Web検索は任意で、Tor経由で行われ、設定でオフにできます。',
          'ストア情報によれば、iOS 16.4以降が必要で、無料・アプリ内課金なしです。',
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
        label: 'LeLauをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LeLauとは？',
        anchor: 'what-is-lelau',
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
            text: 'LeLauは、メーカーによれば知識パックをもとにiPhone上で答えを書く無料アプリで、ダウンロードしたローカルAIモデルを使います。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、パックを選び、必要ならモデルをダウンロードして質問します。メーカーの説明では、LeLauのサーバーは存在しないため、何も送信されません。',
          },
        ],
        items: [
          'メンテナンス：App Storeのバージョン1.0.4は2026年10月12日付で、今回の確認の75日前です。初回公開は2026年9月30日で、90日基準の放置警告はまだ出ていません。',
          'モデル：同梱されていません。推奨のGemma 4 E2Bは2.8GB、小さめの選択肢はGranite 4.0 H 1B（0.9GB）とQwen 3.5 0.8B（0.5GB）です。',
          'ネットワーク：任意のWeb検索はTor経由、任意のモデルダウンロードはTorを選ばない限りHugging Faceへ直接です。',
          'メーカー：ストア上の販売元は個人開発者で、プライバシーポリシーに住所や国の記載はありません。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシー。実機テストは行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはLeLauをインストール・実行・計測していません。プライバシー、オフライン動作、回答品質に関する記述はメーカー自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LeLauをインストールする前に',
        content: '**LeLauは回答用モデルを同梱していません。頼る前に、ダウンロード容量と、医療・法律パックにできること・できないことを確認してください。**',
        items: [
          'ストアの説明で強調されていない点：[プライバシーポリシー](https://lelau.org/privacy.html)によれば回答用モデルは含まれず、[1.0.4のリリースノート](https://apps.apple.com/jp/app/lelau-private-offline-ai/id6782919899)には、アプリを小さくするためAIをダウンロード式にしたとあります。',
          '既知の制限：メーカーの[サポートページ](https://lelau.org/support.html)によれば、推奨のGemma 4 E2Bには2.8GBとメモリ8GBのiPhoneが必要で、LeLauはお使いのiPhoneに収まるモデルだけを表示します。',
          '注意：パックには医療と応急処置、法律が含まれますが、[利用規約](https://lelau.org/terms.html)は、回答は誤りを含む可能性があり専門的な助言ではないとしています。このレビューも医療・法律の助言ではありません。',
          '代替：[Private Mind](/ja/power-local-llm/private-mind-review)、[KernelAI](/ja/power-local-llm/kernelai-review)、[Pocket AI](/ja/power-local-llm/pocket-ai-review)。',
          'このページの付加価値：モデルが別ダウンロードであること、Tor経由の検索が既定であること、Hugging Faceへの直接経路を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはLeLauをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'LeLauとは？',
        content: [
          '**LeLauは、端末内の知識パックを検索し、メーカーによれば端末上で動くローカルAIモデルで答えを書くiPhoneアプリです。** 公式サイトには、Siri（「Hey Siri, ask LeLau」）、ホーム画面とロック画面のウィジェット、共有シートの「Ask LeLau」も挙げられています。',
          '[App Store](https://apps.apple.com/jp/app/lelau-private-offline-ai/id6782919899)で個人開発者が販売し、[lelau.org](https://lelau.org)で説明されています。パックで答えられないときは、推測せずにそう伝えるとメーカーは述べています。iOS 26以降では、SiriやショートカットなどからのAppleの端末内モデルも一部の回答に使われると、プライバシーポリシーにあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LeLauはApp Storeからインストールします。ほかのダウンロード方法はありません。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'iPhone',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            '入手先': '公式サイト',
            '入手方法': '[lelau.org](https://lelau.org)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            '入手先': '利用規約',
            '入手方法': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            '入手先': '日本のApp Storeでの料金',
            '入手方法': '無料（App Storeでは「無料」と表示）、メーカーによればアプリ内課金なし',
          },
        ],
        note: '確認したバージョン：1.0.4。App Storeの照会で2026年10月12日付となっており、確認時点で上流の最新更新です。アプリのサイズは掲載情報で502.6MBで、回答用モデルは別ダウンロードです。ストアはiPhone、iPad、iPod touchに対応と表示しますが、公式サイトはiPhone向けアプリとしています。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**LeLauにはiOS 16.4以降が必要で、推奨のGemma 4 E2Bはメモリ8GBのiPhone向けです。**',
        ],
        columns: [
          '項目',
          '情報源の内容',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の内容': 'iOS 16.4以降',
          },
          {
            '項目': '回答用モデル',
            '情報源の内容': '確認後にHugging Faceから別途ダウンロード。Gemma 4 E2B 2.8GB、Granite 4.0 H 1B 0.9GB、Qwen 3.5 0.8B 0.5GB',
          },
          {
            '項目': 'メモリ',
            '情報源の内容': 'Gemma 4 E2Bはメモリ8GBのiPhone。古いiPhoneには小さいモデル',
          },
          {
            '項目': 'ストレージ',
            '情報源の内容': 'アプリ（502.6MB）と選んだモデル',
          },
          {
            '項目': '検索',
            '情報源の内容': 'EmbeddingGemma 2とリランカーがアプリに内蔵',
          },
          {
            '項目': '任意のパソコン',
            '情報源の内容': 'LeLau Link（プレビュー）用にMacまたはPCのLM StudioかOllama',
          },
        ],
        note: 'CPUやバッテリーの数値は公開されていないため、お使いのiPhoneでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報またはメーカーの公式サイトによる内容で、テストはしていません。**',
        ],
        items: [
          '**知識パック。** 6つの内蔵パックのほか、PDF、貼り付けたメモ、Wikipediaのトピックから自作でき、AirDropで共有できます。',
          '**モデルの選択。** 推奨はGemma 4 E2Bで、Granite 4.0 H 1B、Qwen 3.5 0.8B、Llama 3.2、LFM 2.5、SmolLM 3、Ministral 3、MiniCPM 5、Bonsaiも選べ、それぞれSHA-256のフィンガープリントで検証されます。',
          '**モデルなしの検索。** モデルをダウンロードしていなくても、パックをオフラインで検索し、見つかった箇所を引用します。',
          '**LeLau Link（プレビュー）。** Wi-Fi経由で自分のパソコンのLM StudioやOllamaを使い、パソコンが切れているときはiPhoneで答えます。',
          '**Siri、ウィジェット、共有。** 音声、ウィジェット、他のアプリで選択したテキストから質問できます。',
          '**負荷の調整。** 発熱、メモリ、低電力モードの信号を見て、重い処理を遅くしたり止めたりすると、ストアの説明にあります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年10月7日施行のプライバシーポリシーによれば、LeLauにはアカウント、分析、テレメトリー、広告、独自のサーバーがなく、推論はすべてiPhone上で行われます。** App Storeのプライバシー表示は「データは収集されません」です。',
          '任意の機能は外部サービスに接続します。Web検索は、短縮して個人情報を除いた質問をTor経由でWikipediaやDuckDuckGoに送り、場所、コイン、通貨ペアだけをOpen-Meteo、CoinGecko、Frankfurterに送ります。初期設定ではこれが表示され、オフにしない限りスイッチはオンです。モデルのダウンロードはHugging Faceへ直接行われ、その際IPアドレスが見えますが、「Torを経由」を選べば経由できます。LeLau Linkでは、質問と見つかった該当箇所が自分のパソコンに送られます。ポリシー自身が、Torは匿名性を保証できないと述べています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメーカー自身の説明で、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。プレスキットによれば、設定に機内モードテストがあり、主張を自分で確かめられます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**無料のオフラインの調べもの用アシスタントを求めるiPhoneユーザー**で、先にモデルをダウンロードしてもよい人。',
          '**PDFやメモを持つ人**で、オンラインチャットではなく端末内の非公開パックを使いたい人。',
          '**MacやPCでLM StudioやOllamaを使う人**で、プレビュー版のLeLau Linkを試したい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答の品質。** メーカーは小さなモデルは間違うことがあると警告しており、メーカー自身のテスト数値は再現していません。',
          '**プライバシーの主張。** サーバーなし、Tor、フェイルクローズの主張は、ネットワーク通信で確認していません。',
          '**速度とバッテリー。** どのiPhone機種についても数値は公開されていません。',
          '**メーカーの身元。** ストア上の販売元は個人で、プライバシーポリシーに住所はなく、運営者情報も見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            '対応プラットフォーム': 'iPhone、Android',
            '料金／ライセンス': '無料／MIT',
            '主な違い': '端末内で文書への質問ができるオープンソースのオフラインチャットアプリ',
          },
          {
            'アプリ': '[KernelAI](/ja/power-local-llm/kernelai-review)',
            '対応プラットフォーム': 'iPhone、iPad、Android',
            '料金／ライセンス': '無料／クローズドソース',
            '主な違い': 'オープンモデルをダウンロードして端末上で動かすチャットアプリ。文書とショートカットに対応',
          },
          {
            'アプリ': '[Pocket AI](/ja/power-local-llm/pocket-ai-review)',
            '対応プラットフォーム': 'iPhone',
            '料金／ライセンス': '無料枠あり／クローズドソース',
            '主な違い': '無料枠とモデルカタログを持つiOS向けのローカルチャットアプリ',
          },
          {
            'アプリ': '[LLM Hub](/ja/power-local-llm/llm-hub-review)',
            '対応プラットフォーム': 'Android、iPhone',
            '料金／ライセンス': 'インストール無料・アプリ内課金あり／ソース公開（PolyForm Noncommercial）',
            '主な違い': 'チャット、エージェント、画像、音楽、翻訳を備えた端末上のAIスイート',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の料金、ライセンス、対応プラットフォームはそれぞれの掲載ページで確認してください。LeLauとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LeLauにAIモデルは含まれますか？',
            a: 'プライバシーポリシーによれば含まれません。ユーザーが1つ選び、確認後にHugging Faceから1回ダウンロードします。モデルがないときは、パックの該当箇所を引用して答えます。',
          },
          {
            q: 'LeLauは質問をサーバーに送りますか？',
            a: 'メーカーは、LeLauのサーバーはなく、回答はiPhone上で作られると述べています。任意のWeb検索は、短縮して個人情報を除いた質問をTor経由でWikipediaやDuckDuckGoに送り、オフにできます。PromptQuorumは確認していません。',
          },
          {
            q: 'LeLauは無料ですか？',
            a: 'はい。日本のApp Storeでは「無料」と表示され、メーカーは広告、サブスクリプション、アプリ内課金はないとしています。',
          },
          {
            q: '医療や法律の質問にLeLauを使えますか？',
            a: '医療と応急処置、法律のパックが入っていますが、メーカーの利用規約は、回答が誤りを含む可能性があり専門的な助言ではないとしています。緊急時は現地の緊急通報番号に連絡してください。このページは医療・法律の助言ではありません。',
          },
          {
            q: 'LeLauの最新バージョンは？',
            a: 'App Storeではバージョン1.0.4（2026年10月12日付）です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'LeLauは、メーカーによれば端末内のパックからダウンロードしたローカルAIモデルで答え、データを収集しない無料のiPhoneアプリです。一方で、モデルは同梱されず、推奨モデルは2.8GBでメモリ8GBのiPhoneが必要です。メーカー自身が小さなモデルの回答は誤りうると述べており、ソースコードは見つからず、最終更新は75日前で、プライバシーや品質の主張もここでは検証していません。まず小さなモデルで重要でない質問を試し、アプリが説明する機内モードテストを使ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのLeLau](https://apps.apple.com/jp/app/lelau-private-offline-ai/id6782919899) — バージョン1.0.4、料金、動作要件、リリースノート。2026年12月26日確認。',
          '[LeLau公式サイト](https://lelau.org) — 製品概要とFAQ。2026年12月26日確認。',
          '[LeLauのプライバシーポリシー](https://lelau.org/privacy.html) — 2026年10月7日施行。',
          '[LeLauの利用規約](https://lelau.org/terms.html) — 2026年8月30日施行。',
          '[LeLauのサポートページ](https://lelau.org/support.html) — モデルのサイズとメモリの目安。',
          '[LeLauのプレスキット](https://lelau.org/press.html) — メーカーのファクトシート。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。',
          '[KernelAIレビュー](/ja/power-local-llm/kernelai-review) — オープンモデルを端末上で動かすチャットアプリ。',
          '[Pocket AIレビュー](/ja/power-local-llm/pocket-ai-review) — iOS向けのローカルチャットアプリ。',
          '[LLM Hubレビュー](/ja/power-local-llm/llm-hub-review) — AndroidとiPhone向けの端末上AIスイート。',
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
    title: 'Análise do LeLau: o modelo de respostas é um download à parte',
    seoTitle: 'Análise do LeLau: o modelo de respostas vem à parte',
    intro: 'O LeLau é um app gratuito para iPhone que, segundo o fabricante, responde offline a partir de pacotes de conhecimento guardados no celular, com um modelo de IA local que você escolhe. Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O LeLau, segundo o desenvolvedor app gratuito de IA offline para iPhone, não traz modelo de respostas: você baixa um, 2,8 GB no recomendado Gemma 4 E2B.',
    twitterDescription: 'O LeLau, segundo o desenvolvedor app gratuito de IA offline para iPhone, não traz modelo de respostas: você baixa um, 2,8 GB no recomendado Gemma 4 E2B.',
    audience: 'Donos de iPhone que querem saber o que o LeLau inclui, qual modelo de IA local ele exige, o que pode sair do celular e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LeLau',
    targetKeywords: [
      'análise lelau',
      'lelau app',
      'lelau private offline ai',
      'lelau iphone ia offline',
      'lelau pacotes de conhecimento',
      'lelau gemma 4',
      'lelau busca tor',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O LeLau (versão 1.0.4, atualizada em 12 de outubro de 2026) é um app gratuito para iPhone que responde a partir de pacotes de conhecimento no celular e, segundo a política de privacidade, não inclui modelo de respostas: você baixa o seu.** Tudo o que se descreve aqui é afirmação do fabricante, porque a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O LeLau funciona offline logo após a instalação?',
        answer: 'Só em parte. Segundo a política de privacidade, o LeLau não inclui modelo de respostas; sem um, o app responde citando trechos dos seus pacotes. O modelo de IA local recomendado, o Gemma 4 E2B, é um download de 2,8 GB do Hugging Face e serve para iPhones com 8 GB de memória.',
        bullets: [
          'Seis pacotes vêm no app: Guia de sobrevivência, Medicina e primeiros socorros, Matemática e Física, Química, Comida e água, e Jurídico.',
          'Você pode criar pacotes próprios com PDFs, notas coladas ou um tema da Wikipédia.',
          'A busca na web é opcional, passa pelo Tor e pode ser desligada em Ajustes.',
          'O app exige iOS 16.4 ou superior e é grátis, sem compras no app, segundo a página da loja.',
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
        label: 'Antes de instalar o LeLau',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LeLau?',
        anchor: 'what-is-lelau',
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
            text: 'O LeLau é um app gratuito para iPhone que, segundo o fabricante, escreve as respostas no celular a partir de pacotes de conhecimento, com um modelo de IA local que você baixa.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, escolhe um pacote, baixa um modelo se quiser e faz perguntas; segundo o fabricante, nada vai para um servidor do LeLau, porque não existe nenhum.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.4 da App Store tem data de 12 de outubro de 2026, 75 dias antes desta verificação, e o app foi lançado em 30 de setembro de 2026; o aviso de 90 dias de projeto parado ainda não está ativo.',
          'Modelo: nenhum é incluído; o recomendado Gemma 4 E2B tem 2,8 GB, e Granite 4.0 H 1B (0,9 GB) e Qwen 3.5 0.8B (0,5 GB) são opções menores.',
          'Rede: busca na web opcional pelo Tor e downloads de modelos opcionais, direto do Hugging Face, a menos que você escolha o Tor.',
          'Fabricante: o vendedor na loja é um desenvolvedor individual; a política de privacidade não traz endereço nem país.',
          'Base: página da App Store, site e política de privacidade, lidos em 26 de dezembro de 2026, sem teste próprio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o LeLau. As afirmações sobre privacidade, uso offline e qualidade das respostas são do próprio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LeLau',
        content: '**O LeLau não inclui o modelo de respostas; confira o tamanho do download e os limites dos pacotes de medicina e jurídico antes de confiar nele.**',
        items: [
          'O que o texto da loja não destaca: segundo a [política de privacidade](https://lelau.org/privacy.html), o LeLau não inclui modelo de respostas, e as [notas da versão 1.0.4](https://apps.apple.com/br/app/lelau-private-offline-ai/id6782919899) dizem que a IA agora é um download para o app ficar menor.',
          'Limite conhecido: a [página de suporte](https://lelau.org/support.html) do fabricante diz que o recomendado Gemma 4 E2B precisa de 2,8 GB e de um iPhone com 8 GB de memória, e o LeLau só lista modelos que cabem no seu iPhone.',
          'Cuidado: os pacotes incluem Medicina e primeiros socorros e Jurídico, mas os [termos de uso](https://lelau.org/terms.html) dizem que as respostas podem estar incorretas e não são aconselhamento profissional. Esta análise também não é aconselhamento médico nem jurídico.',
          'Alternativas: [Private Mind](/pt/power-local-llm/private-mind-review), [KernelAI](/pt/power-local-llm/kernelai-review) ou [Pocket AI](/pt/power-local-llm/pocket-ai-review).',
          'O que esta página acrescenta: o download separado do modelo, a busca pelo Tor como padrão e a rota direta ao Hugging Face num só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o LeLau.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'O que é o LeLau?',
        content: [
          '**O LeLau é um app para iPhone que pesquisa pacotes de conhecimento guardados no celular e, segundo o fabricante, escreve a resposta com um modelo de IA local que roda no celular.** O site acrescenta a Siri («Hey Siri, ask LeLau»), widgets da tela de início e da tela bloqueada, e uma ação Ask LeLau na folha de compartilhamento.',
          'Ele é vendido na [App Store](https://apps.apple.com/br/app/lelau-private-offline-ai/id6782919899) por um desenvolvedor individual e descrito em [lelau.org](https://lelau.org). Quando seus pacotes não conseguem responder, o fabricante diz que o LeLau avisa em vez de adivinhar. No iOS 26 e posterior, a política de privacidade acrescenta que o modelo da Apple no aparelho também é usado em algumas respostas dadas pela Siri, Atalhos, Central de Controle, Compartilhar ou Safari.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O LeLau é instalado pela App Store; não há outro download.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[lelau.org](https://lelau.org)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            'Opção': 'Preço na App Store',
            'Como obter': 'Grátis, sem compras no app segundo o fabricante',
          },
        ],
        note: 'Versão analisada: 1.0.4, com data de 12 de outubro de 2026 segundo a consulta à App Store, a atualização mais recente da origem na hora da verificação. O app tem 502,6 MB segundo a página; o modelo de respostas é um download separado. A loja lista iPhone, iPad e iPod touch como compatíveis, enquanto o site descreve um app para iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O LeLau exige iOS 16.4 ou superior; o modelo recomendado Gemma 4 E2B serve para um iPhone com 8 GB de memória.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema',
            'O que as fontes dizem': 'iOS 16.4 ou superior',
          },
          {
            Item: 'Modelo de respostas',
            'O que as fontes dizem': 'Download separado do Hugging Face após sua confirmação; Gemma 4 E2B 2,8 GB, Granite 4.0 H 1B 0,9 GB, Qwen 3.5 0.8B 0,5 GB',
          },
          {
            Item: 'Memória',
            'O que as fontes dizem': 'iPhone de 8 GB para o Gemma 4 E2B; modelos menores para iPhones antigos',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'O app (502,6 MB) mais o modelo escolhido',
          },
          {
            Item: 'Busca',
            'O que as fontes dizem': 'EmbeddingGemma 2 e um reranker vêm embutidos no app',
          },
          {
            Item: 'Computador opcional',
            'O que as fontes dizem': 'LM Studio ou Ollama no seu Mac ou PC para o LeLau Link (prévia)',
          },
        ],
        note: 'Não há valores de CPU ou bateria publicados, então a velocidade no seu iPhone é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem da página da loja ou do site do fabricante; nada foi testado.**',
        ],
        items: [
          '**Pacotes de conhecimento.** Seis pacotes embutidos, mais os seus, criados com PDFs, notas coladas ou um tema da Wikipédia, que podem ser compartilhados por AirDrop.',
          '**Escolha de modelo.** O Gemma 4 E2B é recomendado; também são oferecidos Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5 e Bonsai, cada um verificado por uma impressão digital SHA-256.',
          '**Busca sem modelo.** Sem um modelo baixado, o LeLau ainda pesquisa seus pacotes offline e cita o que encontra.',
          '**LeLau Link (prévia).** Usa LM Studio ou Ollama no seu computador por Wi-Fi e volta ao iPhone quando o computador está desligado.',
          '**Siri, widgets e Compartilhar.** Pergunte por voz, por widgets ou a partir de texto selecionado em outros apps.',
          '**Ritmo de trabalho.** O app observa sinais de temperatura, memória e modo de baixo consumo e desacelera ou pausa tarefas pesadas, segundo o texto da loja.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, em vigor desde 7 de outubro de 2026, o LeLau não tem conta, análise, telemetria, publicidade nem servidor próprio, e todo o raciocínio acontece no iPhone.** O selo de privacidade da App Store diz «Dados não coletados».',
          'Os recursos opcionais alcançam serviços externos: a busca na web envia uma pergunta encurtada e higienizada pelo Tor à Wikipédia ou ao DuckDuckGo, e apenas um lugar, uma moeda ou um par de moedas ao Open-Meteo, CoinGecko ou Frankfurter; a configuração inicial mostra isso com a chave ligada, a menos que você a desligue. Os downloads de modelos vão direto ao Hugging Face, que então vê seu endereço IP, a menos que você escolha «Pelo Tor». Com o LeLau Link, sua pergunta e os trechos encontrados vão para o seu próprio computador. A própria política diz que o Tor não garante anonimato.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. O press kit diz que os Ajustes têm um teste de modo avião para você conferir a afirmação por conta própria.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone que querem um ajudante gratuito offline** para perguntas de consulta e aceitam baixar antes um modelo.',
          '**Quem tem PDFs ou notas** e quer um pacote privado no celular em vez de um chat online.',
          '**Usuários com LM Studio ou Ollama num Mac ou PC** que querem testar a prévia do LeLau Link.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das respostas.** O fabricante avisa que modelos pequenos podem errar; seus próprios números de teste não foram reproduzidos.',
          '**Afirmações de privacidade.** As afirmações de ausência de servidor, Tor e bloqueio em caso de falha não foram conferidas com o tráfego de rede.',
          '**Velocidade e bateria.** Nenhum valor é publicado para qualquer modelo de iPhone.',
          '**Identidade do fabricante.** O vendedor na loja é uma pessoa física; a política de privacidade não traz endereço e não se encontrou aviso legal.',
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
            App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de chat offline de código aberto com perguntas sobre documentos no aparelho',
          },
          {
            App: '[KernelAI](/pt/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'App de chat que baixa modelos abertos e os executa no celular, com documentos e Atalhos',
          },
          {
            App: '[Pocket AI](/pt/power-local-llm/pocket-ai-review)',
            Plataformas: 'iPhone',
            'Preço / licença': 'Plano gratuito / código fechado',
            'Diferença principal': 'App de chat local para iOS com plano gratuito e catálogo de modelos',
          },
          {
            App: '[LLM Hub](/pt/power-local-llm/llm-hub-review)',
            Plataformas: 'Android, iPhone',
            'Preço / licença': 'Grátis para instalar, compras no app / código disponível (PolyForm Noncommercial)',
            'Diferença principal': 'Suíte de IA no aparelho com chat, agente, imagem, música e tradução',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o LeLau.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LeLau inclui um modelo de IA?',
            a: 'Não, segundo a política de privacidade. Você escolhe um e o baixa uma vez do Hugging Face após confirmar. Sem modelo, o LeLau responde citando trechos dos seus pacotes.',
          },
          {
            q: 'O LeLau envia minhas perguntas a um servidor?',
            a: 'O fabricante diz que não há servidor do LeLau e que as respostas são escritas no iPhone. A busca na web opcional envia uma pergunta encurtada e higienizada pelo Tor à Wikipédia ou ao DuckDuckGo, e pode ser desligada. A PromptQuorum não verificou isso.',
          },
          {
            q: 'O LeLau é grátis?',
            a: 'Sim na App Store do Brasil: a página indica Grátis, e o fabricante diz que não há anúncios, assinaturas nem compras no app.',
          },
          {
            q: 'Posso usar o LeLau para perguntas médicas ou jurídicas?',
            a: 'Ele traz pacotes de Medicina e primeiros socorros e de Jurídico, mas os termos do fabricante dizem que as respostas podem estar incorretas e não são aconselhamento profissional. Numa emergência, ligue para o número de emergência local. Esta página não é aconselhamento médico nem jurídico.',
          },
          {
            q: 'Qual é a versão mais recente do LeLau?',
            a: 'A App Store mostra a versão 1.0.4, de 12 de outubro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O LeLau é um app gratuito para iPhone que, segundo o fabricante, responde a partir de pacotes no celular com um modelo de IA local que você baixa e não coleta dados. Em contrapartida, nenhum modelo é incluído, o recomendado tem 2,8 GB e exige um iPhone de 8 GB, o próprio fabricante diz que as respostas de modelos pequenos podem estar erradas, não se encontrou código-fonte, a última atualização tem 75 dias e nenhuma afirmação de privacidade ou qualidade foi testada aqui. Experimente primeiro com um modelo pequeno e perguntas não críticas, e use o teste de modo avião que ele descreve.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[LeLau na App Store](https://apps.apple.com/br/app/lelau-private-offline-ai/id6782919899) — versão 1.0.4, preço, requisitos e notas da versão, verificados em 26 de dezembro de 2026.',
          '[Site do LeLau](https://lelau.org) — resumo do produto e perguntas frequentes, verificados em 26 de dezembro de 2026.',
          '[Política de privacidade do LeLau](https://lelau.org/privacy.html) — em vigor desde 7 de outubro de 2026.',
          '[Termos de uso do LeLau](https://lelau.org/terms.html) — em vigor desde 30 de agosto de 2026.',
          '[Página de suporte do LeLau](https://lelau.org/support.html) — tamanhos de modelos e orientação de memória.',
          '[Press kit do LeLau](https://lelau.org/press.html) — ficha de fatos do fabricante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Private Mind Review](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.',
          '[KernelAI Review](/pt/power-local-llm/kernelai-review) — um app de chat que executa modelos abertos no celular.',
          '[Pocket AI Review](/pt/power-local-llm/pocket-ai-review) — um app de chat local para iOS.',
          '[LLM Hub Review](/pt/power-local-llm/llm-hub-review) — uma suíte de IA no aparelho para Android e iPhone.',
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
    title: 'مراجعة LeLau: نموذج الإجابة تنزيل منفصل',
    seoTitle: 'مراجعة LeLau: نموذج الإجابة يُنزَّل بشكل منفصل عن التطبيق',
    intro: 'LeLau تطبيق مجاني لـ iPhone يجيب، بحسب صانعه، عن الأسئلة دون إنترنت من حزم معرفة محفوظة على الهاتف، بنموذج ذكاء اصطناعي محلي تختاره أنت. تعكس هذه المراجعة صفحة App Store والموقع الرسمي وسياسة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'LeLau تطبيق ذكاء اصطناعي مجاني دون إنترنت لـ iPhone بحسب صانعه، لا يضم نموذج إجابة؛ تنزّل نموذجاً، و2.8 غيغابايت لـ Gemma 4 E2B الموصى به. الحزم وTor.',
    twitterDescription: 'LeLau تطبيق ذكاء اصطناعي مجاني دون إنترنت لـ iPhone بحسب صانعه، لا يضم نموذج إجابة؛ تنزّل نموذجاً، و2.8 غيغابايت لـ Gemma 4 E2B الموصى به. الحزم وTor.',
    audience: 'مستخدمو iPhone الذين يريدون معرفة ما يتضمنه LeLau، وأي نموذج ذكاء اصطناعي محلي يحتاجه، وما الذي قد يغادر الهاتف، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LeLau',
    targetKeywords: [
      'مراجعة lelau',
      'تطبيق lelau',
      'lelau private offline ai',
      'lelau ذكاء اصطناعي iphone دون إنترنت',
      'lelau حزم المعرفة',
      'lelau gemma 4',
      'lelau بحث tor',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau (الإصدار 1.0.4، حُدّث في 12 أكتوبر 2026) تطبيق مجاني لـ iPhone يجيب من حزم معرفة على الهاتف، وبحسب سياسة الخصوصية لا يضم نموذج إجابة: أنت من ينزّله.** كل سلوك موصوف هنا هو كلام الصانع نفسه، لأن PromptQuorum لم تختبر التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل LeLau دون إنترنت فور التثبيت؟',
        answer: 'جزئياً فقط. بحسب سياسة الخصوصية لا يضم LeLau نموذج إجابة؛ وبدونه يجيب بالاقتباس من مقاطع في حزمك. أما نموذج الذكاء الاصطناعي المحلي الموصى به Gemma 4 E2B فتنزيل بحجم 2.8 غيغابايت من Hugging Face ويناسب أجهزة iPhone ذات 8 غيغابايت من الذاكرة.',
        bullets: [
          'تأتي ست حزم داخل التطبيق: دليل البقاء، الطب والإسعافات الأولية، الرياضيات والفيزياء، الكيمياء، الطعام والماء، والقانون.',
          'يمكنك إنشاء حزمك من ملفات PDF أو ملاحظات ملصقة أو موضوع من ويكيبيديا.',
          'البحث على الويب اختياري، ويمر عبر Tor، ويمكن إيقافه من الإعدادات.',
          'بحسب صفحة المتجر يتطلب iOS 16.4 أو أحدث وهو مجاني دون مشتريات داخل التطبيق.',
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
        label: 'قبل تثبيت LeLau',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LeLau؟',
        anchor: 'what-is-lelau',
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
            text: 'LeLau تطبيق مجاني لـ iPhone يكتب الإجابات، بحسب صانعه، على الهاتف من حزم معرفة، بنموذج ذكاء اصطناعي محلي تنزّله.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتختار حزمة وتنزّل نموذجاً إن شئت ثم تسأل؛ وبحسب الصانع لا يُرسل شيء إلى خادم LeLau لأنه غير موجود.',
          },
        ],
        items: [
          'الصيانة: إصدار App Store 1.0.4 مؤرخ في 12 أكتوبر 2026 أي قبل 75 يوماً من هذا الفحص، وصدر التطبيق أول مرة في 30 سبتمبر 2026؛ ولم يُفعَّل بعد تحذير الهجر عند 90 يوماً.',
          'النموذج: لا يوجد نموذج مضمّن؛ وGemma 4 E2B الموصى به حجمه 2.8 غيغابايت، وخياراته الأصغر Granite 4.0 H 1B (0.9 غيغابايت) وQwen 3.5 0.8B (0.5 غيغابايت).',
          'الشبكة: بحث ويب اختياري عبر Tor وتنزيلات نماذج اختيارية مباشرة من Hugging Face ما لم تختر Tor.',
          'الصانع: البائع في المتجر مطوّر فردي؛ ولا تذكر سياسة الخصوصية عنواناً ولا دولة.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية، قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق LeLau ولم تشغّله ولم تقِسه. ما يرد أدناه عن الخصوصية والعمل دون إنترنت وجودة الإجابات هو كلام الصانع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LeLau',
        content: '**لا يضم LeLau نموذج الإجابة، فتحقق من حجم التنزيل ومن حدود حزمتي الطب والقانون قبل الاعتماد عليه.**',
        items: [
          'ما لا يقدّمه نص المتجر في المقدمة: بحسب [سياسة الخصوصية](https://lelau.org/privacy.html) لا يضم LeLau نموذج إجابة، وتقول [ملاحظات الإصدار 1.0.4](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) إن الذكاء الاصطناعي صار تنزيلاً ليصغر حجم التطبيق.',
          'حد معروف: تقول [صفحة الدعم](https://lelau.org/support.html) لدى الصانع إن Gemma 4 E2B الموصى به يحتاج 2.8 غيغابايت وiPhone بذاكرة 8 غيغابايت، ولا يعرض LeLau إلا النماذج التي تناسب جهازك.',
          'احذر: تتضمن الحزم الطب والإسعافات الأولية والقانون، لكن [شروط الاستخدام](https://lelau.org/terms.html) تقول إن الإجابات قد تكون خاطئة وليست نصيحة مهنية. وهذه المراجعة ليست نصيحة طبية أو قانونية أيضاً.',
          'البدائل: [Private Mind](/ar/power-local-llm/private-mind-review) أو [KernelAI](/ar/power-local-llm/kernelai-review) أو [Pocket AI](/ar/power-local-llm/pocket-ai-review).',
          'ما تضيفه هذه الصفحة: التنزيل المنفصل للنموذج، والبحث عبر Tor افتراضياً، والمسار المباشر إلى Hugging Face في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق LeLau ولم تختبره.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'ما هو LeLau؟',
        content: [
          '**LeLau تطبيق لـ iPhone يبحث في حزم معرفة محفوظة على الهاتف ويكتب الإجابة، بحسب صانعه، بنموذج ذكاء اصطناعي محلي يعمل على الهاتف.** ويذكر موقعه أيضاً Siri («Hey Siri, ask LeLau») وأدوات شاشة الرئيسية وشاشة القفل وإجراء Ask LeLau في قائمة المشاركة.',
          'يبيعه مطوّر فردي في [App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) ويُوصف في [lelau.org](https://lelau.org). ويقول الصانع إنه حين لا تستطيع الحزم الإجابة يقول LeLau ذلك بدل التخمين. وفي iOS 26 وما بعده تضيف سياسة الخصوصية أن نموذج Apple على الجهاز يُستخدم أيضاً في بعض الإجابات عبر Siri والاختصارات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت LeLau من App Store ولا يُعرض تنزيل آخر.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[lelau.org](https://lelau.org)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'كيف تحصل عليه': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            'الخيار': 'السعر في App Store الأمريكي',
            'كيف تحصل عليه': 'مجاني، ودون مشتريات داخل التطبيق بحسب الصانع',
          },
        ],
        note: 'الإصدار المفحوص: 1.0.4، مؤرخ في 12 أكتوبر 2026 بحسب استعلام App Store، وهو أحدث تحديث لدى المصدر وقت الفحص. حجم التطبيق 502.6 ميغابايت بحسب الصفحة؛ ونموذج الإجابة تنزيل منفصل. يذكر المتجر توافق iPhone وiPad وiPod touch، بينما يصف الموقع تطبيقاً لـ iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب LeLau نظام iOS 16.4 أو أحدث؛ ويناسب نموذج Gemma 4 E2B الموصى به جهاز iPhone بذاكرة 8 غيغابايت.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 16.4 أو أحدث',
          },
          {
            'البند': 'نموذج الإجابة',
            'ما تقوله المصادر': 'تنزيل منفصل من Hugging Face بعد تأكيدك؛ Gemma 4 E2B بحجم 2.8 غيغابايت وGranite 4.0 H 1B بحجم 0.9 غيغابايت وQwen 3.5 0.8B بحجم 0.5 غيغابايت',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'iPhone بذاكرة 8 غيغابايت لـ Gemma 4 E2B؛ ونماذج أصغر للأجهزة الأقدم',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'التطبيق (502.6 ميغابايت) إضافة إلى النموذج الذي تختاره',
          },
          {
            'البند': 'البحث',
            'ما تقوله المصادر': 'EmbeddingGemma 2 ومعيد ترتيب مدمجان في التطبيق',
          },
          {
            'البند': 'حاسوب اختياري',
            'ما تقوله المصادر': 'LM Studio أو Ollama على Mac أو PC لميزة LeLau Link (معاينة)',
          },
        ],
        note: 'لا توجد أرقام منشورة للمعالج أو البطارية، لذا فالسرعة على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحة المتجر أو موقع الصانع؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**حزم المعرفة.** ست حزم مدمجة، إضافة إلى حزمك من ملفات PDF أو ملاحظات ملصقة أو موضوع من ويكيبيديا، ويمكن مشاركتها عبر AirDrop.',
          '**اختيار النموذج.** يُوصى بـ Gemma 4 E2B؛ ويُعرض أيضاً Granite 4.0 H 1B وQwen 3.5 0.8B وLlama 3.2 وLFM 2.5 وSmolLM 3 وMinistral 3 وMiniCPM 5 وBonsai، ويُتحقق من كل منها ببصمة SHA-256.',
          '**بحث دون نموذج.** من دون نموذج منزَّل يظل LeLau يبحث في حزمك دون إنترنت ويقتبس ما يجده.',
          '**LeLau Link (معاينة).** يستخدم LM Studio أو Ollama على حاسوبك عبر Wi-Fi ويعود إلى الـ iPhone حين يكون الحاسوب مطفأً.',
          '**Siri والأدوات والمشاركة.** اسأل بالصوت أو من الأدوات أو من نص محدد في تطبيقات أخرى.',
          '**ضبط الوتيرة.** يراقب التطبيق إشارات الحرارة والذاكرة ووضع الطاقة المنخفضة ويبطّئ الأعمال الثقيلة أو يوقفها مؤقتاً، بحسب نص المتجر.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية السارية منذ 7 أكتوبر 2026، لا يملك LeLau حساباً ولا تحليلات ولا قياساً عن بعد ولا إعلانات ولا خادماً خاصاً به، ويتم كل الاستدلال على الـ iPhone.** وتقول بطاقة الخصوصية في App Store «لا تُجمع بيانات».',
          'تصل الميزات الاختيارية إلى خدمات خارجية: يرسل البحث على الويب سؤالاً مختصراً ومنقّحاً عبر Tor إلى ويكيبيديا أو DuckDuckGo، ويرسل اسم مكان أو عملة أو زوج عملات فقط إلى Open-Meteo أو CoinGecko أو Frankfurter؛ وتعرض شاشة الإعداد ذلك والمفتاح مفعّل ما لم توقفه. وتذهب تنزيلات النماذج مباشرة إلى Hugging Face الذي يرى حينها عنوان IP لديك، إلا إذا اخترت «عبر Tor». ومع LeLau Link يذهب سؤالك والمقاطع التي وُجدت إلى حاسوبك أنت. وتقول السياسة نفسها إن Tor لا يضمن إخفاء الهوية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. وبحسب المجموعة الصحفية، تتضمن الإعدادات اختبار وضع الطيران لتتحقق من الادعاء بنفسك.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone الذين يريدون مساعداً مجانياً دون إنترنت** لأسئلة المراجع ولا يمانعون تنزيل نموذج أولاً.',
          '**من لديهم ملفات PDF أو ملاحظات** ويريدون حزمة خاصة على الهاتف بدل محادثة عبر الإنترنت.',
          '**مستخدمو LM Studio أو Ollama على Mac أو PC** الذين يريدون تجربة معاينة LeLau Link.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات.** يحذّر الصانع من أن النماذج الصغيرة قد تخطئ؛ ولم نعد إنتاج أرقام اختباره الخاصة.',
          '**ادعاءات الخصوصية.** لم يُتحقق من ادعاءات غياب الخادم وTor والإغلاق عند الفشل عبر حركة الشبكة.',
          '**السرعة والبطارية.** لا توجد أرقام منشورة لأي طراز iPhone.',
          '**هوية الصانع.** البائع في المتجر فرد؛ ولا تذكر سياسة الخصوصية عنواناً ولم يُعثر على بيانات قانونية.',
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
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق محادثة مفتوح المصدر دون إنترنت مع أسئلة عن المستندات على الجهاز',
          },
          {
            'التطبيق': '[KernelAI](/ar/power-local-llm/kernelai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق محادثة ينزّل نماذج مفتوحة ويشغّلها على الهاتف مع المستندات والاختصارات',
          },
          {
            'التطبيق': '[Pocket AI](/ar/power-local-llm/pocket-ai-review)',
            'المنصات': 'iPhone',
            'السعر / الترخيص': 'فئة مجانية / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق محادثة محلي لنظام iOS مع فئة مجانية وفهرس نماذج',
          },
          {
            'التطبيق': '[LLM Hub](/ar/power-local-llm/llm-hub-review)',
            'المنصات': 'Android وiPhone',
            'السعر / الترخيص': 'تثبيت مجاني مع مشتريات داخل التطبيق / مصدر متاح (PolyForm Noncommercial)',
            'الفرق الرئيسي': 'حزمة ذكاء اصطناعي على الجهاز تضم المحادثة والوكيل والصور والموسيقى والترجمة',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل LeLau.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يضم LeLau نموذج ذكاء اصطناعي؟',
            a: 'لا، بحسب سياسة الخصوصية. تختار نموذجاً وتنزّله مرة واحدة من Hugging Face بعد التأكيد. وبدون نموذج يجيب LeLau بالاقتباس من مقاطع في حزمك.',
          },
          {
            q: 'هل يرسل LeLau أسئلتي إلى خادم؟',
            a: 'يقول الصانع إنه لا يوجد خادم لـ LeLau وإن الإجابات تُكتب على الـ iPhone. ويرسل البحث الاختياري على الويب سؤالاً مختصراً ومنقّحاً عبر Tor إلى ويكيبيديا أو DuckDuckGo ويمكن إيقافه. لم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'هل LeLau مجاني؟',
            a: 'نعم. تعرض صفحة App Store الأمريكي أنه مجاني، ويقول الصانع إنه لا توجد إعلانات ولا اشتراكات ولا مشتريات داخل التطبيق.',
          },
          {
            q: 'هل أستخدم LeLau للأسئلة الطبية أو القانونية؟',
            a: 'يضم حزمتي الطب والإسعافات الأولية والقانون، لكن شروط الصانع تقول إن الإجابات قد تكون خاطئة وليست نصيحة مهنية. وفي الطوارئ اتصل برقم الطوارئ المحلي. وهذه الصفحة ليست نصيحة طبية أو قانونية.',
          },
          {
            q: 'ما أحدث إصدار من LeLau؟',
            a: 'يعرض App Store الإصدار 1.0.4 المؤرخ في 12 أكتوبر 2026. فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'LeLau تطبيق مجاني لـ iPhone يجيب، بحسب صانعه، من حزم على الهاتف بنموذج ذكاء اصطناعي محلي تنزّله ولا يجمع بيانات. في المقابل لا يضم أي نموذج، والنموذج الموصى به حجمه 2.8 غيغابايت ويحتاج iPhone بذاكرة 8 غيغابايت، ويقول الصانع نفسه إن إجابات النماذج الصغيرة قد تكون خاطئة، ولم يُعثر على الشيفرة المصدرية، وآخر تحديث مضى عليه 75 يوماً، ولم يُختبر هنا أي ادعاء عن الخصوصية أو الجودة. جرّبه أولاً بنموذج صغير وأسئلة غير حرجة، واستخدم اختبار وضع الطيران الذي يصفه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[LeLau في App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) — الإصدار 1.0.4 والسعر والمتطلبات وملاحظات الإصدار، فُحصت في 26 ديسمبر 2026.',
          '[موقع LeLau](https://lelau.org) — ملخص المنتج والأسئلة الشائعة، فُحصا في 26 ديسمبر 2026.',
          '[سياسة خصوصية LeLau](https://lelau.org/privacy.html) — سارية منذ 7 أكتوبر 2026.',
          '[شروط استخدام LeLau](https://lelau.org/terms.html) — سارية منذ 30 أغسطس 2026.',
          '[صفحة دعم LeLau](https://lelau.org/support.html) — أحجام النماذج وإرشادات الذاكرة.',
          '[المجموعة الصحفية لـ LeLau](https://lelau.org/press.html) — صحيفة حقائق من الصانع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق محادثة مفتوح المصدر دون إنترنت لـ iPhone وAndroid.',
          '[مراجعة KernelAI](/ar/power-local-llm/kernelai-review) — تطبيق محادثة يشغّل نماذج مفتوحة على الهاتف.',
          '[مراجعة Pocket AI](/ar/power-local-llm/pocket-ai-review) — تطبيق محادثة محلي لنظام iOS.',
          '[مراجعة LLM Hub](/ar/power-local-llm/llm-hub-review) — حزمة ذكاء اصطناعي على الجهاز لنظامي Android وiPhone.',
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
    title: 'LeLau 点评：回答模型需要另行下载',
    seoTitle: 'LeLau 点评：回答模型需另行下载，含隐私说明',
    intro: 'LeLau 是一款免费的 iPhone 应用，据其开发者称，它依据手机上的知识包离线回答问题，并使用你自己选择的本地 AI 模型。本点评依据 2026 年 12 月 26 日阅读的 App Store 页面、官网和隐私政策；PromptQuorum 没有安装或运行这款应用。',
    metaDescription: '据开发者称，免费的离线 AI 应用 LeLau 不内置回答模型，推荐的 Gemma 4 E2B 需另行下载 2.8 GB。介绍知识包、Tor 联网搜索与限制。',
    twitterDescription: '据开发者称，免费的离线 AI 应用 LeLau 不内置回答模型，推荐的 Gemma 4 E2B 需另行下载 2.8 GB。介绍知识包、Tor 联网搜索与限制。',
    audience: '想知道 LeLau 包含什么、需要哪种本地 AI 模型、哪些内容可能离开手机，以及哪些说法来源尚未证实的 iPhone 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LeLau 点评',
    targetKeywords: [
      'lelau 点评',
      'lelau 应用',
      'lelau private offline ai',
      'lelau iphone 离线 ai',
      'lelau 知识包',
      'lelau gemma 4',
      'lelau tor 搜索',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau（1.0.4 版，2026 年 10 月 12 日更新）是一款免费的 iPhone 应用，依据手机上的知识包回答问题；据隐私政策，它不内置回答模型，需要你自己下载。** 这里描述的所有行为都是开发者自己的说法，因为 PromptQuorum 没有测试过这款应用。',
    quickAnswerTop: {
      zh: {
        question: 'LeLau 装好后马上就能离线使用吗？',
        answer: '只能部分使用。据隐私政策，LeLau 不内置回答模型；没有模型时，它会引用你的知识包中的段落作答。推荐的本地 AI 模型 Gemma 4 E2B 需要从 Hugging Face 下载 2.8 GB，适合 8 GB 内存的 iPhone。',
        bullets: [
          '应用内置六个知识包：生存指南、医药与急救、数学与物理、化学、食物与水、法律。',
          '你可以用 PDF、粘贴的笔记或维基百科主题创建自己的知识包。',
          '联网搜索为可选项，走 Tor，可在设置中关闭。',
          '据商店页面，需要 iOS 16.4 或更高版本，免费且没有应用内购买。',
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
        label: '安装 LeLau 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'LeLau 是什么？',
        anchor: 'what-is-lelau',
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
            text: '据开发者称，LeLau 是一款免费的 iPhone 应用，依据知识包在手机上写出答案，并使用你下载的本地 AI 模型。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用、选一个知识包、按需下载模型，然后提问；据开发者称，不会向 LeLau 服务器发送任何内容，因为根本没有这个服务器。',
          },
        ],
        items: [
          '维护情况：App Store 1.0.4 版的日期为 2026 年 10 月 12 日，距本次核查 75 天，应用首发于 2026 年 9 月 30 日；90 天“停更”警告尚未触发。',
          '模型：不内置；推荐的 Gemma 4 E2B 为 2.8 GB，较小的选择有 Granite 4.0 H 1B（0.9 GB）和 Qwen 3.5 0.8B（0.5 GB）。',
          '网络：可选的联网搜索走 Tor，可选的模型下载除非你选 Tor，否则直连 Hugging Face。',
          '开发者：商店卖家是个人开发者；隐私政策没有给出地址或国家。',
          '依据：2026 年 12 月 26 日阅读的 App Store 页面、官网和隐私政策，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测试 LeLau。下文关于隐私、离线和回答质量的说法都是开发者自己的。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 LeLau 之前',
        content: '**LeLau 不内置回答模型，所以在依赖它之前，先确认下载大小，以及医药和法律知识包能做什么、不能做什么。**',
        items: [
          '商店文字没有突出的一点：据[隐私政策](https://lelau.org/privacy.html)，LeLau 不内置回答模型，[1.0.4 版发行说明](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899)称，为了让应用更小，AI 现在改为下载。',
          '已知限制：开发者的[支持页面](https://lelau.org/support.html)称，推荐的 Gemma 4 E2B 需要 2.8 GB 和 8 GB 内存的 iPhone，LeLau 只列出适合你 iPhone 的模型。',
          '请谨慎：知识包包含医药与急救和法律，但[使用条款](https://lelau.org/terms.html)称回答可能有误，不构成专业建议。本点评同样不构成医疗或法律建议。',
          '替代方案：[Private Mind](/zh/power-local-llm/private-mind-review)、[KernelAI](/zh/power-local-llm/kernelai-review)或 [Pocket AI](/zh/power-local-llm/pocket-ai-review)。',
          '本页的补充：把模型需另行下载、默认走 Tor 的联网搜索和直连 Hugging Face 的路径放在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 LeLau。',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'LeLau 是什么？',
        content: [
          '**LeLau 是一款 iPhone 应用，它搜索手机上的知识包，据开发者称，再用在手机上运行的本地 AI 模型写出答案。** 官网还提到 Siri（“Hey Siri, ask LeLau”）、主屏幕和锁屏小组件，以及分享菜单里的 Ask LeLau。',
          '它由一名个人开发者在 [App Store](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) 销售，并在 [lelau.org](https://lelau.org) 介绍。开发者称，当知识包回答不了时，LeLau 会如实说明而不是猜测。隐私政策还提到，在 iOS 26 及更高版本上，通过 Siri、快捷指令等给出的部分回答也会使用 Apple 的设备端模型。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**LeLau 通过 App Store 安装，没有其他下载渠道。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'iPhone',
            '获取方法': '[App Store 页面](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            '方式': '官网',
            '获取方法': '[lelau.org](https://lelau.org)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            '方式': '使用条款',
            '获取方法': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            '方式': '美国 App Store 价格',
            '获取方法': '免费，据开发者称没有应用内购买',
          },
        ],
        note: '核查的版本：1.0.4，据 App Store 查询日期为 2026 年 10 月 12 日，是核查时上游的最新更新。页面显示应用大小为 502.6 MB；回答模型需另行下载。商店标注兼容 iPhone、iPad 和 iPod touch，而官网描述的是 iPhone 应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**LeLau 需要 iOS 16.4 或更高版本；推荐的 Gemma 4 E2B 适合 8 GB 内存的 iPhone。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'iOS 16.4 或更高',
          },
          {
            '项目': '回答模型',
            '来源所述': '确认后另行从 Hugging Face 下载；Gemma 4 E2B 2.8 GB、Granite 4.0 H 1B 0.9 GB、Qwen 3.5 0.8B 0.5 GB',
          },
          {
            '项目': '内存',
            '来源所述': 'Gemma 4 E2B 需要 8 GB 的 iPhone；较旧的 iPhone 用较小的模型',
          },
          {
            '项目': '存储',
            '来源所述': '应用（502.6 MB）加上你选的模型',
          },
          {
            '项目': '搜索',
            '来源所述': 'EmbeddingGemma 2 和重排序模型内置于应用',
          },
          {
            '项目': '可选的电脑',
            '来源所述': 'Mac 或 PC 上的 LM Studio 或 Ollama，用于 LeLau Link（预览版）',
          },
        ],
        note: '未公布 CPU 或电池数据，因此在你的 iPhone 上速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面或开发者官网；均未经测试。**',
        ],
        items: [
          '**知识包。** 六个内置知识包，另可用 PDF、粘贴的笔记或维基百科主题自建，并通过 AirDrop 分享。',
          '**模型选择。** 推荐 Gemma 4 E2B；也提供 Granite 4.0 H 1B、Qwen 3.5 0.8B、Llama 3.2、LFM 2.5、SmolLM 3、Ministral 3、MiniCPM 5 和 Bonsai，均用 SHA-256 指纹校验。',
          '**无模型搜索。** 没有下载模型时，LeLau 仍会离线搜索你的知识包并引用找到的内容。',
          '**LeLau Link（预览版）。** 通过 Wi-Fi 使用你电脑上的 LM Studio 或 Ollama，电脑关机时由 iPhone 作答。',
          '**Siri、小组件和分享。** 可通过语音、小组件或其他应用中选中的文字提问。',
          '**负载调节。** 据商店文字，应用会观察温度、内存和低电量模式信号，并放慢或暂停繁重的工作。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 2026 年 10 月 7 日生效的隐私政策，LeLau 没有账户、分析、遥测、广告，也没有自己的服务器，所有推理都在 iPhone 上完成。** App Store 隐私标签为“未收集数据”。',
          '可选功能会访问外部服务：联网搜索把缩短并去除隐私信息的问题经 Tor 发给维基百科或 DuckDuckGo，只把地点、币种或货币对发给 Open-Meteo、CoinGecko 或 Frankfurter；初始设置会显示这一点，除非你关闭，否则开关为开。模型下载直连 Hugging Face，此时它能看到你的 IP 地址，除非你选择“经由 Tor”。使用 LeLau Link 时，你的问题和找到的段落会发到你自己的电脑。政策本身也说明，Tor 不能保证匿名。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。据新闻资料，设置中有飞行模式测试，可以自己验证这一说法。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想要免费离线查询助手的 iPhone 用户**，愿意先下载一个模型。',
          '**手上有 PDF 或笔记的人**，想在手机上建私人知识包，而不是用在线聊天。',
          '**在 Mac 或 PC 上用 LM Studio 或 Ollama 的用户**，想试用预览版的 LeLau Link。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量。** 开发者提醒小模型可能出错；其自己的测试数字我们没有复现。',
          '**隐私说法。** 无服务器、Tor 和失败即断开的说法没有用网络流量核实。',
          '**速度与电池。** 没有公布任何 iPhone 型号的数据。',
          '**开发者身份。** 商店卖家是个人；隐私政策没有地址，也没有找到法律声明。',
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
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '在设备上对文档提问的开源离线聊天应用',
          },
          {
            '应用': '[KernelAI](/zh/power-local-llm/kernelai-review)',
            '平台': 'iPhone、iPad、Android',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '下载开放模型并在手机上运行的聊天应用，支持文档和快捷指令',
          },
          {
            '应用': '[Pocket AI](/zh/power-local-llm/pocket-ai-review)',
            '平台': 'iPhone',
            '价格 / 许可证': '有免费版 / 闭源',
            '主要区别': '带免费版和模型目录的 iOS 本地聊天应用',
          },
          {
            '应用': '[LLM Hub](/zh/power-local-llm/llm-hub-review)',
            '平台': 'Android、iPhone',
            '价格 / 许可证': '免费安装，含应用内购买 / 源码可见（PolyForm Noncommercial）',
            '主要区别': '含聊天、智能体、图像、音乐和翻译的设备端 AI 套件',
          },
        ],
        note: '竞品信息变化频繁；请到各应用自己的页面确认当前价格、许可证和平台。没有任何一款与 LeLau 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LeLau 内置 AI 模型吗？',
            a: '据隐私政策，不内置。你自己选一个，确认后从 Hugging Face 下载一次。没有模型时，LeLau 会引用你知识包里的段落作答。',
          },
          {
            q: 'LeLau 会把我的问题发到服务器吗？',
            a: '开发者称没有 LeLau 服务器，答案在 iPhone 上生成。可选的联网搜索会把缩短并去除隐私信息的问题经 Tor 发给维基百科或 DuckDuckGo，可以关闭。PromptQuorum 没有核实。',
          },
          {
            q: 'LeLau 免费吗？',
            a: '是的。在美国 App Store 页面显示免费，开发者称没有广告、订阅或应用内购买。',
          },
          {
            q: '可以用 LeLau 问医疗或法律问题吗？',
            a: '它带有医药与急救和法律知识包，但开发者的条款称回答可能有误，不构成专业建议。紧急情况请拨打当地急救电话。本页不构成医疗或法律建议。',
          },
          {
            q: 'LeLau 的最新版本是什么？',
            a: 'App Store 显示 1.0.4 版，日期为 2026 年 10 月 12 日。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发者称，LeLau 是一款免费的 iPhone 应用，依据手机上的知识包，用你下载的本地 AI 模型作答，并且不收集数据。另一方面，它不内置模型，推荐模型为 2.8 GB 且需要 8 GB 内存的 iPhone，开发者自己也说小模型的回答可能有误，没有找到源代码，上次更新已过 75 天，其隐私和质量的说法也都没有在这里测试。建议先用小模型问一些不重要的问题，并使用它所介绍的飞行模式测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 LeLau](https://apps.apple.com/us/app/lelau-private-offline-ai/id6782919899) — 1.0.4 版、价格、系统要求和发行说明，核查于 2026 年 12 月 26 日。',
          '[LeLau 官网](https://lelau.org) — 产品简介和常见问题，核查于 2026 年 12 月 26 日。',
          '[LeLau 隐私政策](https://lelau.org/privacy.html) — 2026 年 10 月 7 日生效。',
          '[LeLau 使用条款](https://lelau.org/terms.html) — 2026 年 8 月 30 日生效。',
          '[LeLau 支持页面](https://lelau.org/support.html) — 模型大小和内存指引。',
          '[LeLau 新闻资料](https://lelau.org/press.html) — 开发者提供的情况说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private Mind 点评](/zh/power-local-llm/private-mind-review) — 面向 iPhone 和 Android 的开源离线聊天应用。',
          '[KernelAI 点评](/zh/power-local-llm/kernelai-review) — 在手机上运行开放模型的聊天应用。',
          '[Pocket AI 点评](/zh/power-local-llm/pocket-ai-review) — 面向 iOS 的本地聊天应用。',
          '[LLM Hub 点评](/zh/power-local-llm/llm-hub-review) — 面向 Android 和 iPhone 的设备端 AI 套件。',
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
    title: 'LeLau 리뷰: 답변 모델은 따로 내려받아야 함',
    seoTitle: 'LeLau 리뷰: 답변 모델은 별도 다운로드',
    intro: 'LeLau는 제작사에 따르면 휴대폰에 저장된 지식 팩으로 오프라인에서 질문에 답하는 무료 iPhone 앱으로, 사용자가 고른 로컬 AI 모델을 씁니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 웹사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: '제작사에 따르면 무료 오프라인 AI 앱 LeLau는 답변 모델을 포함하지 않으며 추천 Gemma 4 E2B는 2.8GB를 따로 받아야 합니다. 지식 팩, Tor 검색, 제한을 정리했습니다.',
    twitterDescription: '제작사에 따르면 무료 오프라인 AI 앱 LeLau는 답변 모델을 포함하지 않으며 추천 Gemma 4 E2B는 2.8GB를 따로 받아야 합니다. 지식 팩, Tor 검색, 제한을 정리했습니다.',
    audience: 'LeLau에 무엇이 들어 있는지, 어떤 로컬 AI 모델이 필요한지, 무엇이 휴대폰 밖으로 나갈 수 있는지, 출처가 확인해 주지 않은 주장이 무엇인지 알고 싶은 iPhone 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LeLau 리뷰',
    targetKeywords: [
      'lelau 리뷰',
      'lelau 앱',
      'lelau private offline ai',
      'lelau 아이폰 오프라인 ai',
      'lelau 지식 팩',
      'lelau gemma 4',
      'lelau tor 검색',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**LeLau(버전 1.0.4, 2026년 10월 12일 업데이트)는 휴대폰 안의 지식 팩으로 질문에 답하는 무료 iPhone 앱이며, 개인정보 처리방침에 따르면 답변 모델은 포함되어 있지 않아 직접 내려받아야 합니다.** 여기 적은 동작은 모두 제작사의 설명이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LeLau는 설치 직후부터 오프라인으로 쓸 수 있나요?',
        answer: '일부만 그렇습니다. 개인정보 처리방침에 따르면 답변 모델은 포함되어 있지 않으며, 모델이 없으면 팩의 구절을 인용해 답합니다. 추천 로컬 AI 모델 Gemma 4 E2B는 Hugging Face에서 2.8GB를 내려받아야 하고 메모리 8GB iPhone에 맞습니다.',
        bullets: [
          '앱에는 생존 가이드, 의학과 응급처치, 수학과 물리, 화학, 음식과 물, 법률의 6개 팩이 들어 있습니다.',
          'PDF, 붙여넣은 메모, Wikipedia 주제로 나만의 팩을 만들 수 있습니다.',
          '웹 검색은 선택 사항이며 Tor를 거치고 설정에서 끌 수 있습니다.',
          '스토어 정보에 따르면 iOS 16.4 이상이 필요하고 무료이며 앱 내 구입은 없습니다.',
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
        label: 'LeLau 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'LeLau란?',
        anchor: 'what-is-lelau',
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
            text: 'LeLau는 제작사에 따르면 지식 팩을 바탕으로 iPhone 안에서 답을 쓰는 무료 앱이며, 내려받은 로컬 AI 모델을 사용합니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 팩을 고른 뒤 필요하면 모델을 내려받아 질문합니다. 제작사 설명으로는 LeLau 서버가 없으므로 그쪽으로 보내지는 것이 없습니다.',
          },
        ],
        items: [
          '유지 관리: App Store 버전 1.0.4는 2026년 10월 12일자로 이번 확인보다 75일 앞서며 앱은 2026년 9월 30일에 처음 출시되었습니다. 90일 방치 경고는 아직 켜지지 않습니다.',
          '모델: 포함되어 있지 않습니다. 추천 Gemma 4 E2B는 2.8GB이고, 더 작은 선택지는 Granite 4.0 H 1B(0.9GB)와 Qwen 3.5 0.8B(0.5GB)입니다.',
          '네트워크: 선택 사항인 웹 검색은 Tor를 거치고, 선택 사항인 모델 다운로드는 Tor를 고르지 않으면 Hugging Face로 직접 연결됩니다.',
          '제작사: 스토어 판매자는 개인 개발자이며 개인정보 처리방침에 주소나 국가가 없습니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 정보, 웹사이트, 개인정보 처리방침이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 LeLau를 설치, 실행, 측정하지 않았습니다. 개인정보, 오프라인 작동, 답변 품질에 관한 아래 설명은 제작사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LeLau 설치 전에 확인할 점',
        content: '**LeLau는 답변 모델을 포함하지 않으므로, 의지하기 전에 다운로드 크기와 의학·법률 팩이 할 수 있는 일과 할 수 없는 일을 확인하세요.**',
        items: [
          '스토어 설명이 앞세우지 않는 점: [개인정보 처리방침](https://lelau.org/privacy.html)에 따르면 답변 모델은 포함되어 있지 않고, [1.0.4 릴리스 노트](https://apps.apple.com/kr/app/lelau-private-offline-ai/id6782919899)는 앱을 작게 하려고 AI를 다운로드 방식으로 바꿨다고 밝힙니다.',
          '알려진 제한: 제작사의 [지원 페이지](https://lelau.org/support.html)는 추천 Gemma 4 E2B에 2.8GB와 메모리 8GB iPhone이 필요하다고 하며, LeLau는 내 iPhone에 맞는 모델만 보여 줍니다.',
          '주의: 팩에는 의학과 응급처치, 법률이 포함되지만 [이용 약관](https://lelau.org/terms.html)은 답변이 틀릴 수 있고 전문적인 조언이 아니라고 합니다. 이 리뷰 역시 의학·법률 조언이 아닙니다.',
          '대안: [Private Mind](/ko/power-local-llm/private-mind-review), [KernelAI](/ko/power-local-llm/kernelai-review), [Pocket AI](/ko/power-local-llm/pocket-ai-review).',
          '이 페이지가 더하는 것: 모델이 별도 다운로드라는 점, Tor 검색이 기본이라는 점, Hugging Face 직접 경로를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 LeLau를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-lelau',
        title: 'LeLau란?',
        content: [
          '**LeLau는 휴대폰에 저장된 지식 팩을 검색하고, 제작사에 따르면 휴대폰에서 실행되는 로컬 AI 모델로 답을 쓰는 iPhone 앱입니다.** 웹사이트는 Siri("Hey Siri, ask LeLau"), 홈 화면과 잠금 화면 위젯, 공유 시트의 Ask LeLau도 소개합니다.',
          '개인 개발자가 [App Store](https://apps.apple.com/kr/app/lelau-private-offline-ai/id6782919899)에서 판매하며 [lelau.org](https://lelau.org)에서 소개합니다. 팩으로 답할 수 없을 때는 추측하지 않고 그렇다고 알려 준다고 제작사는 말합니다. iOS 26 이상에서는 Siri, 단축어 등을 통한 일부 답변에 Apple의 기기 내 모델도 쓰인다고 개인정보 처리방침에 나옵니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**LeLau는 App Store에서 설치하며 다른 다운로드는 제공되지 않습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'iPhone',
            '입수 방법': '[App Store 정보 페이지](https://apps.apple.com/kr/app/lelau-private-offline-ai/id6782919899)',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[lelau.org](https://lelau.org)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[lelau.org/privacy.html](https://lelau.org/privacy.html)',
          },
          {
            '방법': '이용 약관',
            '입수 방법': '[lelau.org/terms.html](https://lelau.org/terms.html)',
          },
          {
            '방법': '한국 App Store 가격',
            '입수 방법': '무료(App Store에 "무료"로 표시), 제작사에 따르면 앱 내 구입 없음',
          },
        ],
        note: '검토한 버전: 1.0.4. App Store 조회에서 2026년 10월 12일자로 확인되며, 확인 시점의 최신 업스트림 업데이트입니다. 앱 크기는 스토어 정보 기준 502.6MB이고 답변 모델은 별도 다운로드입니다. 스토어는 iPhone, iPad, iPod touch 호환으로 표시하지만 웹사이트는 iPhone용 앱으로 소개합니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**LeLau에는 iOS 16.4 이상이 필요하고, 추천 모델 Gemma 4 E2B는 메모리 8GB iPhone에 맞습니다.**',
        ],
        columns: [
          '항목',
          '출처가 말하는 내용',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처가 말하는 내용': 'iOS 16.4 이상',
          },
          {
            '항목': '답변 모델',
            '출처가 말하는 내용': '확인 후 Hugging Face에서 별도 다운로드. Gemma 4 E2B 2.8GB, Granite 4.0 H 1B 0.9GB, Qwen 3.5 0.8B 0.5GB',
          },
          {
            '항목': '메모리',
            '출처가 말하는 내용': 'Gemma 4 E2B는 8GB iPhone, 오래된 iPhone에는 더 작은 모델',
          },
          {
            '항목': '저장 공간',
            '출처가 말하는 내용': '앱(502.6MB)과 고른 모델',
          },
          {
            '항목': '검색',
            '출처가 말하는 내용': 'EmbeddingGemma 2와 리랭커가 앱에 내장',
          },
          {
            '항목': '선택 사항인 컴퓨터',
            '출처가 말하는 내용': 'LeLau Link(미리보기)용 Mac 또는 PC의 LM Studio나 Ollama',
          },
        ],
        note: 'CPU나 배터리 수치는 공개되어 있지 않아 내 iPhone에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 스토어 정보나 제작사 웹사이트에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**지식 팩.** 내장 팩 6개와, PDF·붙여넣은 메모·Wikipedia 주제로 만든 내 팩을 AirDrop으로 공유할 수 있습니다.',
          '**모델 선택.** Gemma 4 E2B가 추천이며 Granite 4.0 H 1B, Qwen 3.5 0.8B, Llama 3.2, LFM 2.5, SmolLM 3, Ministral 3, MiniCPM 5, Bonsai도 제공되고 각각 SHA-256 지문으로 검증됩니다.',
          '**모델 없이 검색.** 내려받은 모델이 없어도 LeLau는 팩을 오프라인으로 검색해 찾은 내용을 인용합니다.',
          '**LeLau Link(미리보기).** Wi-Fi로 내 컴퓨터의 LM Studio나 Ollama를 쓰고, 컴퓨터가 꺼져 있으면 iPhone이 답합니다.',
          '**Siri, 위젯, 공유.** 음성, 위젯, 다른 앱에서 선택한 텍스트로 질문할 수 있습니다.',
          '**부하 조절.** 앱이 발열, 메모리, 저전력 모드 신호를 보고 무거운 작업을 늦추거나 멈춘다고 스토어 설명에 나옵니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 10월 7일 시행된 개인정보 처리방침에 따르면 LeLau에는 계정, 분석, 원격 측정, 광고, 자체 서버가 없고 모든 추론은 iPhone에서 이루어집니다.** App Store 개인정보 라벨은 "수집된 데이터 없음"입니다.',
          '선택 기능은 외부 서비스에 접속합니다. 웹 검색은 줄이고 개인정보를 제거한 질문을 Tor를 거쳐 Wikipedia나 DuckDuckGo로 보내고, 장소, 코인, 통화 쌍만 Open-Meteo, CoinGecko, Frankfurter로 보냅니다. 초기 설정에서 이를 보여 주며 끄지 않으면 스위치가 켜져 있습니다. 모델 다운로드는 Hugging Face로 직접 가며 이때 IP 주소가 보이고, "Tor 경유"를 고르면 Tor를 거칩니다. LeLau Link를 쓰면 질문과 찾은 구절이 내 컴퓨터로 갑니다. 방침 자체도 Tor가 익명성을 보장하지 못한다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다. 보도 자료집에 따르면 설정에 비행기 모드 테스트가 있어 주장을 직접 확인할 수 있습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**무료 오프라인 참고용 도우미를 원하는 iPhone 사용자**로 먼저 모델을 내려받아도 괜찮은 분.',
          '**PDF나 메모가 있는 분**으로 온라인 채팅 대신 휴대폰 안의 비공개 팩을 쓰고 싶은 분.',
          '**Mac이나 PC에서 LM Studio 또는 Ollama를 쓰는 분**으로 미리보기인 LeLau Link를 시험해 보고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질.** 제작사는 작은 모델이 틀릴 수 있다고 경고하며, 제작사 자체의 테스트 수치는 재현하지 않았습니다.',
          '**개인정보 주장.** 서버 없음, Tor, 실패 시 차단 주장은 네트워크 트래픽으로 확인하지 않았습니다.',
          '**속도와 배터리.** 어떤 iPhone 모델에 대해서도 수치가 공개되어 있지 않습니다.',
          '**제작사 신원.** 스토어 판매자는 개인이며 개인정보 처리방침에 주소가 없고 사업자 정보도 찾지 못했습니다.',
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
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '기기 안에서 문서 질문을 할 수 있는 오픈소스 오프라인 채팅 앱',
          },
          {
            '앱': '[KernelAI](/ko/power-local-llm/kernelai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '핵심 차이': '오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱으로 문서와 단축어 지원',
          },
          {
            '앱': '[Pocket AI](/ko/power-local-llm/pocket-ai-review)',
            '플랫폼': 'iPhone',
            '가격 / 라이선스': '무료 등급 / 비공개 소스',
            '핵심 차이': '무료 등급과 모델 목록을 갖춘 iOS용 로컬 채팅 앱',
          },
          {
            '앱': '[LLM Hub](/ko/power-local-llm/llm-hub-review)',
            '플랫폼': 'Android, iPhone',
            '가격 / 라이선스': '설치 무료, 앱 내 구입 / 소스 공개(PolyForm Noncommercial)',
            '핵심 차이': '채팅, 에이전트, 이미지, 음악, 번역을 갖춘 기기 내 AI 모음',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하세요. LeLau와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LeLau에 AI 모델이 포함되어 있나요?',
            a: '개인정보 처리방침에 따르면 포함되어 있지 않습니다. 하나를 골라 확인 후 Hugging Face에서 한 번 내려받습니다. 모델이 없으면 팩의 구절을 인용해 답합니다.',
          },
          {
            q: 'LeLau는 내 질문을 서버로 보내나요?',
            a: '제작사는 LeLau 서버가 없고 답변은 iPhone에서 만들어진다고 말합니다. 선택 사항인 웹 검색은 줄이고 개인정보를 제거한 질문을 Tor를 거쳐 Wikipedia나 DuckDuckGo로 보내며 끌 수 있습니다. PromptQuorum은 이를 확인하지 않았습니다.',
          },
          {
            q: 'LeLau는 무료인가요?',
            a: '네. 한국 App Store에는 "무료"로 표시되고, 제작사는 광고, 구독, 앱 내 구입이 없다고 합니다.',
          },
          {
            q: '의학이나 법률 질문에 LeLau를 써도 되나요?',
            a: '의학과 응급처치, 법률 팩이 들어 있지만 제작사의 약관은 답변이 틀릴 수 있고 전문적인 조언이 아니라고 합니다. 응급 상황에서는 현지 응급 번호로 연락하세요. 이 페이지는 의학·법률 조언이 아닙니다.',
          },
          {
            q: 'LeLau의 최신 버전은 무엇인가요?',
            a: 'App Store에는 2026년 10월 12일자 버전 1.0.4가 올라 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LeLau는 제작사에 따르면 휴대폰 안의 팩으로 내려받은 로컬 AI 모델을 써서 답하고 데이터를 수집하지 않는 무료 iPhone 앱입니다. 반면 모델이 포함되어 있지 않고, 추천 모델은 2.8GB이며 메모리 8GB iPhone이 필요하고, 제작사 스스로 작은 모델의 답변이 틀릴 수 있다고 하며, 소스 코드는 찾지 못했고, 마지막 업데이트는 75일 전이며, 개인정보나 품질 주장도 여기서 테스트하지 않았습니다. 먼저 작은 모델로 중요하지 않은 질문을 해 보고, 앱이 설명하는 비행기 모드 테스트를 활용하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 LeLau](https://apps.apple.com/kr/app/lelau-private-offline-ai/id6782919899) — 버전 1.0.4, 가격, 요구 사항, 릴리스 노트. 2026년 12월 26일 확인.',
          '[LeLau 웹사이트](https://lelau.org) — 제품 개요와 FAQ. 2026년 12월 26일 확인.',
          '[LeLau 개인정보 처리방침](https://lelau.org/privacy.html) — 2026년 10월 7일 시행.',
          '[LeLau 이용 약관](https://lelau.org/terms.html) — 2026년 8월 30일 시행.',
          '[LeLau 지원 페이지](https://lelau.org/support.html) — 모델 크기와 메모리 안내.',
          '[LeLau 보도 자료집](https://lelau.org/press.html) — 제작사의 팩트 시트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone과 Android용 오픈소스 오프라인 채팅 앱.',
          '[KernelAI 리뷰](/ko/power-local-llm/kernelai-review) — 오픈 모델을 휴대폰에서 실행하는 채팅 앱.',
          '[Pocket AI 리뷰](/ko/power-local-llm/pocket-ai-review) — iOS용 로컬 채팅 앱.',
          '[LLM Hub 리뷰](/ko/power-local-llm/llm-hub-review) — Android와 iPhone용 기기 내 AI 모음.',
        ],
      },
    },
  },
}
