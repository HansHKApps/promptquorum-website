// NobodyWho Chat Review: free offline chat app for iPhone and Android ("Local AI by NobodyWho")
// Slug: nobodywho-chat-review
// Sources (all read 2026-12-25, no hands-on testing): App Store and Google Play listings, github.com/nobodywho-ooo/NobodyWho-Chat,
// nobodywho.ai (post, privacy policies). Fact file: docs/name-search-facts/nobodywho-chat.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Mobile & Edge LLMs',
    originalSource: 'https://www.nobodywho.ai/posts/nobodywho-chat-app',
    nugget: {
      angle: 'Offline chat that still sends crash data',
      fact: 'The privacy policy says the app sends crash reports, and performance measurements for a sample of sessions, to Sentry.',
      sourceUrl: 'https://www.nobodywho.ai/privacy-policies/nobodywho-chat/',
      readDate: '2026-12-25',
    },
    title: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data',
    seoTitle: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data',
    intro: 'NobodyWho Chat, listed in the stores as Local AI by NobodyWho, is a free app that runs a language model on your phone. The App Store shows [version 1.6.2, released on 21 December 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). This review is based on the store listings, repository, privacy policy and maker post, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'NobodyWho Chat runs AI models on your phone without an account, but it sends crash reports to Sentry. Models, web search, languages and alternatives.',
    twitterDescription: 'NobodyWho Chat review: free offline chat on iPhone and Android that still sends crash diagnostics.',
    audience: 'People who want a free chat app that runs on their phone and need to know which data still leaves the device.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NobodyWho Chat review',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat review',
      'local ai by nobodywho',
      'offline ai chat iphone',
      'offline ai chat android',
      'nobodywho privacy',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat is a free, open-source chat app for iPhone and Android that runs models on the device.** **Offline does not mean nothing is ever sent: the privacy policy says anonymous crash reports and sampled performance data go to the diagnostics service Sentry.**',
    quickAnswerTop: {
      en: {
        question: 'Does NobodyWho Chat work without internet?',
        answer: 'Yes, after a model has been downloaded, according to the maker. Web search and some built-in lookups need a connection, and diagnostic reports are sent the next time the device is online.',
        bullets: [
          'No account or subscription.',
          'Models are downloaded inside the app.',
          'Web search is off until you switch it on.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is NobodyWho Chat?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
        anchor: 'who-should-use',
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
            text: 'NobodyWho Chat is a mobile app that runs a downloaded language model on your own phone.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a model, wait for the download and then chat by text or voice without sending the conversation to a server.',
          },
        ],
        items: [
          'Data: the maker says prompts and answers stay on the device.',
          'Diagnostics: the policy describes no switch for Sentry reports.',
          'Languages: the App Store lists English, Danish, French, Portuguese and Spanish.',
          'Licence: the app code is published under EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the store listings, repository and privacy policy, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install NobodyWho Chat',
        content: '**Check what leaves the phone and whether it has enough memory.**',
        items: [
          'The [privacy policy](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) says crash and performance reports include the error type, app and OS version, device model and the name of the model in use, not your messages.',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) lists app information and performance data as collected and possibly shared.',
          'With web search on, short search queries go to DuckDuckGo, Brave Search or Mojeek, and the app then loads result pages from those websites.',
          'The app [filters models by device memory](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts), so phones with less memory are offered fewer choices.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'What Is NobodyWho Chat?',
        content: [
          '**It is the chat app of NobodyWho, a company that builds an open-source engine for running models on devices.** The engine uses llama.cpp. The [maker post](https://www.nobodywho.ai/posts/nobodywho-chat-app) names Gemma 4, Ministral, Granite, LFM and Qwen among the downloadable models.',
          'The [NobodyWho privacy page](https://www.nobodywho.ai/privacy/) places the company in Copenhagen, Denmark; Google Play names NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install it from the stores; no terminal is needed.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone, iPad',
            'How to get it': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            Option: 'Android',
            'How to get it': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            Option: 'Website',
            'How to get it': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'The App Store lists iOS 16.4 or later and also Macs with Apple M1 or later. The price is free.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Features and Local Models',
        content: [
          '**The features below are described by the maker and were not tested here.**',
        ],
        items: [
          '**Chat and reasoning.** Answers are streamed; some models show their thinking.',
          '**Images and audio.** Multimodal models can take a picture or a sound clip.',
          '**Voice.** A voice assistant and dictation were added in later releases.',
          '**Tools.** Selected models can call functions such as unit conversion, weather or encyclopedia lookups; the online ones send only the item looked up, according to the policy.',
          '**Model sizes.** The model list the app reads offered chat models of roughly 0.5 to 3.8 GB when checked.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the policy, conversations are processed and stored on the phone and the maker runs no servers for them.** Model files come from Hugging Face and the model list from GitHub, which see your IP address as with any download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum has not analysed the app’s network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** people who want a free offline chat app without setup.',
          '**Suits:** users who need chat in one of the five listed languages.',
          '**Skip:** anyone who does not accept diagnostic reports.',
          '**Skip:** users who want to load their own model files; the README and store listings mention no such import.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Choose it when',
        ],
        rows: [
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iOS, Android',
            License: 'MIT',
            'Choose it when': 'you want to import your own model files',
          },
          {
            App: '[Private Mind](/power-local-llm/private-mind-review)',
            Platforms: 'iOS, Android',
            License: 'MIT',
            'Choose it when': 'you want on-device document questions and answers',
          },
          {
            App: '[Off Grid](/power-local-llm/off-grid-ai-review)',
            Platforms: 'iOS, Android, desktop',
            License: 'MIT / AGPL-3.0',
            'Choose it when': 'you also want a desktop version',
          },
        ],
        note: 'Licence and platforms come from each directory entry; none was compared hands-on.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is NobodyWho Chat free?',
            a: 'Yes, the stores list it as free and the maker says there are no subscriptions.',
          },
          {
            q: 'Is it open source?',
            a: 'The app repository is public under EUPL-1.2.',
          },
          {
            q: 'Why is it called Local AI in the store?',
            a: 'The listing title is Local AI by NobodyWho; the maker’s post calls it NobodyWho Chat.',
          },
          {
            q: 'Which phone do I need?',
            a: 'It depends on the model. Android requirements are not stated on the pages read.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'A simple, free way to try on-device models on a phone, updated on 21 December 2026 and published with its source code. Check that you accept the Sentry diagnostics and remember that web search goes online.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[App Store listing](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) and [Google Play listing](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), read 25 December 2026.',
          '[Privacy policy](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), dated 25 November 2026.',
          '[Repository](https://github.com/nobodywho-ooo/NobodyWho-Chat) and [memory filter](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[Maker post](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[NobodyWho privacy page](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI](/power-local-llm/pocketpal-ai-review) — load your own models on a phone.',
          '[Private Mind](/power-local-llm/private-mind-review) — offline chat with documents.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'NobodyWho Chat: Offline Chat That Still Sends Crash Data',
      description: 'NobodyWho Chat runs AI models on your phone without an account, but it sends crash reports to Sentry. Models, web search, languages and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/nobodywho-chat-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want a free chat app that runs on their phone and need to know which data still leaves the device.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'NobodyWho Chat',
        },
        {
          '@type': 'Thing',
          name: 'Offline AI chat app',
        },
        {
          '@type': 'Thing',
          name: 'On-device LLM',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nobodywho-chat-review',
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
          name: 'NobodyWho Chat Review',
          item: 'https://www.promptquorum.com/power-local-llm/nobodywho-chat-review',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat: offline, sendet aber Absturzberichte',
    seoTitle: 'NobodyWho Chat: offline, sendet aber Absturzberichte',
    intro: 'NobodyWho Chat, in den Stores als Local AI by NobodyWho geführt, ist eine kostenlose App, die ein Sprachmodell auf dem Smartphone ausführt. Der App Store zeigt [Version 1.6.2 vom 21. Dezember 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). Grundlage sind Store-Einträge, Repository, Datenschutzerklärung und Herstellerbeitrag, gelesen am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.',
    metaDescription: 'NobodyWho Chat führt KI-Modelle ohne Konto auf dem Handy aus, sendet aber Absturzberichte an Sentry. Modelle, Websuche, Sprachen und Alternativen.',
    twitterDescription: 'NobodyWho Chat im Test: kostenloser Offline-Chat für iPhone und Android, der dennoch Diagnosedaten sendet.',
    audience: 'Wer eine kostenlose Chat-App will, die auf dem Smartphone läuft, und wissen muss, welche Daten das Gerät trotzdem verlassen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NobodyWho Chat Test',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat test',
      'local ai by nobodywho',
      'offline ki chat iphone',
      'offline ki chat android',
      'nobodywho datenschutz',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat ist eine kostenlose Open-Source-Chat-App für iPhone und Android, die Modelle auf dem Gerät ausführt.** **Offline heißt nicht, dass nie etwas gesendet wird: Laut Datenschutzerklärung gehen anonyme Absturzberichte und stichprobenartige Leistungsdaten an den Diagnosedienst Sentry.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert NobodyWho Chat ohne Internet?',
        answer: 'Laut Hersteller ja, sobald ein Modell geladen ist. Websuche und einige eingebaute Abfragen brauchen eine Verbindung; Diagnoseberichte werden bei der nächsten Verbindung gesendet.',
        bullets: [
          'Kein Konto und kein Abo.',
          'Modelle werden in der App heruntergeladen.',
          'Die Websuche ist aus, bis Sie sie einschalten.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist NobodyWho Chat?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternativen im Vergleich',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'NobodyWho Chat ist eine Smartphone-App, die ein heruntergeladenes Sprachmodell auf Ihrem Gerät ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Modell, warten den Download ab und chatten per Text oder Stimme, ohne das Gespräch an einen Server zu schicken.',
          },
        ],
        items: [
          'Daten: Laut Hersteller bleiben Eingaben und Antworten auf dem Gerät.',
          'Diagnose: Die Erklärung beschreibt keinen Schalter für die Sentry-Berichte.',
          'Sprachen: Der App Store nennt Englisch, Dänisch, Französisch, Portugiesisch und Spanisch, kein Deutsch.',
          'Lizenz: Der App-Code steht unter EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Store-Einträge, Repository und Datenschutzerklärung, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von NobodyWho Chat',
        content: '**Prüfen Sie, was das Handy verlässt und ob sein Speicher reicht.**',
        items: [
          'Laut [Datenschutzerklärung](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) enthalten die Berichte Fehlerart, App- und Systemversion, Gerätemodell und den Namen des Modells, nicht Ihre Nachrichten.',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) führt App-Informationen und Leistungsdaten als erhoben und möglicherweise weitergegeben auf.',
          'Bei aktiver Websuche gehen kurze Suchanfragen an DuckDuckGo, Brave Search oder Mojeek, danach lädt die App Ergebnisseiten dieser Websites.',
          'Die App [filtert Modelle nach Gerätespeicher](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts), Handys mit wenig Speicher bekommen weniger Auswahl.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'Was ist NobodyWho Chat?',
        content: [
          '**Es ist die Chat-App von NobodyWho, einem Unternehmen, das eine Open-Source-Engine für Modelle auf Endgeräten entwickelt.** Die Engine nutzt llama.cpp. Der [Herstellerbeitrag](https://www.nobodywho.ai/posts/nobodywho-chat-app) nennt unter anderem Gemma 4, Ministral, Granite, LFM und Qwen.',
          'Die [Datenschutzseite von NobodyWho](https://www.nobodywho.ai/privacy/) verortet das Unternehmen in Kopenhagen, Dänemark; Google Play nennt NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Die Installation läuft über die Stores, ganz ohne Terminal.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone, iPad',
            'So erhalten Sie es': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            Option: 'Android',
            'So erhalten Sie es': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'Der App Store nennt iOS 16.4 oder neuer sowie Macs ab Apple M1. Die App ist kostenlos.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Die folgenden Funktionen beschreibt der Hersteller; hier wurden sie nicht getestet.**',
        ],
        items: [
          '**Chat und Denken.** Antworten erscheinen fortlaufend; manche Modelle zeigen ihre Überlegungen.',
          '**Bilder und Audio.** Multimodale Modelle nehmen ein Foto oder eine Tonaufnahme an.',
          '**Sprache.** Sprachassistent und Diktat kamen in späteren Versionen dazu.',
          '**Werkzeuge.** Ausgewählte Modelle rufen Funktionen wie Einheitenumrechnung, Wetter oder Lexikonabfragen auf; die Online-Funktionen senden laut Erklärung nur den gesuchten Begriff.',
          '**Modellgrößen.** Die Modellliste der App bot beim Lesen Chatmodelle von rund 0,5 bis 3,8 GB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Erklärung werden Gespräche auf dem Handy verarbeitet und gespeichert, und der Hersteller betreibt dafür keine Server.** Modelldateien kommen von Hugging Face, die Modellliste von GitHub; beide sehen wie bei jedem Download Ihre IP-Adresse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr der App nicht analysiert.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt:** wer eine kostenlose Offline-Chat-App ohne Einrichtung sucht.',
          '**Passt:** wem eine der fünf genannten Sprachen für die Oberfläche genügt.',
          '**Weniger:** wer keine Diagnoseberichte akzeptiert.',
          '**Weniger:** wer eigene Modelldateien laden will; README und Store-Einträge nennen keinen solchen Import.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Passend, wenn',
        ],
        rows: [
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iOS, Android',
            Lizenz: 'MIT',
            'Passend, wenn': 'Sie eigene Modelldateien importieren wollen',
          },
          {
            App: '[Private Mind](/de/power-local-llm/private-mind-review)',
            Plattformen: 'iOS, Android',
            Lizenz: 'MIT',
            'Passend, wenn': 'Sie Fragen zu Dokumenten auf dem Gerät stellen wollen',
          },
          {
            App: '[Off Grid](/de/power-local-llm/off-grid-ai-review)',
            Plattformen: 'iOS, Android, desktop',
            Lizenz: 'MIT / AGPL-3.0',
            'Passend, wenn': 'Sie auch eine Desktop-Version wollen',
          },
        ],
        note: 'Lizenz und Plattformen stammen aus den Verzeichniseinträgen; keine wurde praktisch verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist NobodyWho Chat kostenlos?',
            a: 'Ja, die Stores führen sie als kostenlos, und laut Hersteller gibt es kein Abo.',
          },
          {
            q: 'Ist sie Open Source?',
            a: 'Das Repository der App ist öffentlich unter EUPL-1.2.',
          },
          {
            q: 'Warum heißt sie im Store Local AI?',
            a: 'Der Store-Titel lautet Local AI by NobodyWho; der Herstellerbeitrag nennt sie NobodyWho Chat.',
          },
          {
            q: 'Welches Handy brauche ich?',
            a: 'Das hängt vom Modell ab. Android-Anforderungen stehen auf den gelesenen Seiten nicht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ein einfacher, kostenloser Weg, Modelle auf dem Handy auszuprobieren, am 21. Dezember 2026 aktualisiert und mit offenem Quellcode. Prüfen Sie, ob Sie die Sentry-Diagnose akzeptieren, und denken Sie daran, dass die Websuche online geht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[App-Store-Eintrag](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) und [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) mit Stand 25. November 2026.',
          '[Repository](https://github.com/nobodywho-ooo/NobodyWho-Chat) und [Speicherfilter](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[Herstellerbeitrag](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[Datenschutzseite von NobodyWho](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review) — eigene Modelle auf dem Handy laden.',
          '[Private Mind](/de/power-local-llm/private-mind-review) — Offline-Chat mit Dokumenten.',
          '[Verzeichnis für lokale KI](/de/directory) — weitere Apps für lokale KI.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat: chat sin red que envía informes de fallo',
    seoTitle: 'NobodyWho Chat: chat sin red que envía informes de fallo',
    intro: 'NobodyWho Chat, que figura en las tiendas como Local AI by NobodyWho, es una aplicación gratuita que ejecuta un modelo de lenguaje en el teléfono. La App Store muestra la [versión 1.6.2, del 21 de diciembre de 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). Esta reseña se basa en las fichas de las tiendas, el repositorio, la política de privacidad y la entrada del autor, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'NobodyWho Chat ejecuta modelos de IA en el móvil sin cuenta, pero envía informes de fallo a Sentry. Modelos, búsqueda web, idiomas y alternativas.',
    twitterDescription: 'Reseña de NobodyWho Chat: chat sin conexión y gratis para iPhone y Android que aun así envía diagnósticos.',
    audience: 'Quien quiere una aplicación de chat gratuita que funcione en el teléfono y necesita saber qué datos salen igualmente del dispositivo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña NobodyWho Chat',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat reseña',
      'local ai by nobodywho',
      'chat ia sin conexión iphone',
      'chat ia sin conexión android',
      'nobodywho privacidad',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat es una aplicación de chat gratuita y de código abierto para iPhone y Android que ejecuta los modelos en el dispositivo.** **Sin conexión no significa que nunca se envíe nada: la política de privacidad dice que informes anónimos de fallos y datos de rendimiento por muestreo van al servicio de diagnóstico Sentry.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona NobodyWho Chat sin internet?',
        answer: 'Sí, una vez descargado un modelo, según el autor. La búsqueda web y algunas consultas integradas necesitan conexión, y los diagnósticos se envían la próxima vez que haya red.',
        bullets: [
          'Sin cuenta ni suscripción.',
          'Los modelos se descargan dentro de la app.',
          'La búsqueda web está apagada hasta que la actives.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es NobodyWho Chat?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
        anchor: 'who-should-use',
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
            text: 'NobodyWho Chat es una aplicación móvil que ejecuta en tu teléfono un modelo de lenguaje descargado.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un modelo, esperas la descarga y chateas por texto o voz sin enviar la conversación a un servidor.',
          },
        ],
        items: [
          'Datos: según el autor, los mensajes y respuestas se quedan en el dispositivo.',
          'Diagnósticos: la política no describe ningún interruptor para los informes de Sentry.',
          'Idiomas: la App Store indica inglés, danés, francés, portugués y español.',
          'Licencia: el código de la app se publica bajo EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las fichas de las tiendas, el repositorio y la política de privacidad, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la aplicación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar NobodyWho Chat',
        content: '**Comprueba qué sale del teléfono y si tiene memoria suficiente.**',
        items: [
          'La [política de privacidad](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) dice que los informes incluyen tipo de error, versión de la app y del sistema, modelo del dispositivo y nombre del modelo de IA, no tus mensajes.',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) indica que se recogen, y pueden compartirse, datos de información y rendimiento de la app.',
          'Con la búsqueda web activada, se envían consultas breves a DuckDuckGo, Brave Search o Mojeek y la app carga después páginas de resultados de esas webs.',
          'La app [filtra los modelos según la memoria](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts), así que los teléfonos con menos memoria ven menos opciones.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: '¿Qué es NobodyWho Chat?',
        content: [
          '**Es la app de chat de NobodyWho, una empresa que desarrolla un motor de código abierto para ejecutar modelos en dispositivos.** El motor usa llama.cpp. La [entrada del autor](https://www.nobodywho.ai/posts/nobodywho-chat-app) cita Gemma 4, Ministral, Granite, LFM y Qwen entre los modelos descargables.',
          'La [página de privacidad de NobodyWho](https://www.nobodywho.ai/privacy/) sitúa la empresa en Copenhague, Dinamarca; Google Play nombra a NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala desde las tiendas, sin terminal.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'iPhone, iPad',
            'Cómo conseguirlo': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirlo': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'La App Store indica iOS 16.4 o posterior y también Mac con Apple M1 o superior. Es gratuita.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funciones y modelos locales',
        content: [
          '**Las funciones siguientes las describe el autor y aquí no se han probado.**',
        ],
        items: [
          '**Chat y razonamiento.** Las respuestas llegan en directo; algunos modelos muestran su razonamiento.',
          '**Imágenes y audio.** Los modelos multimodales admiten una foto o un clip de sonido.',
          '**Voz.** El asistente de voz y el dictado llegaron en versiones posteriores.',
          '**Herramientas.** Algunos modelos llaman a funciones como conversión de unidades, tiempo o consultas enciclopédicas; las que usan la red envían solo lo consultado, según la política.',
          '**Tamaño de los modelos.** La lista que lee la app ofrecía modelos de chat de unos 0,5 a 3,8 GB al consultarla.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política, las conversaciones se procesan y guardan en el teléfono y el autor no mantiene servidores para ellas.** Los archivos de modelo vienen de Hugging Face y la lista de GitHub, que ven tu dirección IP como en cualquier descarga.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del autor. PromptQuorum no ha analizado el tráfico de red de la app.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con quien quiere un chat gratuito sin conexión y sin configuración.',
          '**Encaja:** con quien se maneja en alguno de los cinco idiomas indicados.',
          '**Descártala:** si no aceptas informes de diagnóstico.',
          '**Descártala:** si quieres cargar tus propios archivos de modelo; ni el README ni las fichas mencionan esa importación.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Elígelo cuando',
        ],
        rows: [
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            Licencia: 'MIT',
            'Elígelo cuando': 'quieres importar tus propios archivos de modelo',
          },
          {
            App: '[Private Mind](/es/power-local-llm/private-mind-review)',
            Plataformas: 'iOS, Android',
            Licencia: 'MIT',
            'Elígelo cuando': 'quieres preguntar sobre documentos en el dispositivo',
          },
          {
            App: '[Off Grid](/es/power-local-llm/off-grid-ai-review)',
            Plataformas: 'iOS, Android, desktop',
            Licencia: 'MIT / AGPL-3.0',
            'Elígelo cuando': 'quieres además una versión de escritorio',
          },
        ],
        note: 'Licencia y plataformas proceden de cada ficha del directorio; ninguna se ha comparado en la práctica.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿NobodyWho Chat es gratis?',
            a: 'Sí, las tiendas la listan como gratuita y el autor dice que no hay suscripciones.',
          },
          {
            q: '¿Es de código abierto?',
            a: 'El repositorio de la app es público bajo EUPL-1.2.',
          },
          {
            q: '¿Por qué en la tienda se llama Local AI?',
            a: 'El título de la ficha es Local AI by NobodyWho; la entrada del autor la llama NobodyWho Chat.',
          },
          {
            q: '¿Qué teléfono necesito?',
            a: 'Depende del modelo. En las páginas leídas no constan requisitos de Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Una forma sencilla y gratuita de probar modelos en el teléfono, actualizada el 21 de diciembre de 2026 y con código publicado. Decide si aceptas los diagnósticos de Sentry y recuerda que la búsqueda web sale a internet.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha de la App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) y [ficha de Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), leídas el 25 de diciembre de 2026.',
          '[Política de privacidad](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), fechada el 25 de noviembre de 2026.',
          '[Repositorio](https://github.com/nobodywho-ooo/NobodyWho-Chat) y [filtro de memoria](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[Entrada del autor](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[Página de privacidad de NobodyWho](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — carga tus propios modelos en el móvil.',
          '[Private Mind](/es/power-local-llm/private-mind-review) — chat sin conexión con documentos.',
          '[Directorio de IA local](/es/directory) — más aplicaciones de IA local.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat : hors ligne, mais envoie les plantages',
    seoTitle: 'NobodyWho Chat : hors ligne, mais envoie les plantages',
    intro: 'NobodyWho Chat, proposée dans les boutiques sous le nom Local AI by NobodyWho, est une application gratuite qui exécute un modèle de langage sur le téléphone. L’App Store affiche la [version 1.6.2 du 21 décembre 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). Cet avis repose sur les fiches des boutiques, le dépôt, la politique de confidentialité et le billet de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'NobodyWho Chat exécute des modèles d’IA sur le téléphone sans compte, mais envoie les plantages à Sentry. Modèles, recherche web et alternatives.',
    twitterDescription: 'Avis sur NobodyWho Chat : un chat hors ligne gratuit sur iPhone et Android qui envoie tout de même des diagnostics.',
    audience: 'Ceux qui veulent une application de chat gratuite tournant sur leur téléphone et doivent savoir quelles données quittent quand même l’appareil.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis NobodyWho Chat',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat avis',
      'local ai by nobodywho',
      'chat ia hors ligne iphone',
      'chat ia hors ligne android',
      'nobodywho confidentialité',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat est une application de chat gratuite et open source pour iPhone et Android qui exécute les modèles sur l’appareil.** **Hors ligne ne veut pas dire que rien n’est jamais envoyé : selon la politique de confidentialité, des rapports de plantage anonymes et des mesures de performance échantillonnées vont au service Sentry.**',
    quickAnswerTop: {
      fr: {
        question: 'NobodyWho Chat fonctionne-t-elle sans internet ?',
        answer: 'Oui, une fois un modèle téléchargé, selon l’éditeur. La recherche web et certaines consultations intégrées exigent une connexion, et les diagnostics partent au prochain accès au réseau.',
        bullets: [
          'Ni compte ni abonnement.',
          'Les modèles se téléchargent dans l’application.',
          'La recherche web est désactivée tant que vous ne l’activez pas.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que NobodyWho Chat ?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui pas',
        anchor: 'who-should-use',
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
        label: 'À lire aussi',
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
            text: 'NobodyWho Chat est une application mobile qui exécute sur votre téléphone un modèle de langage téléchargé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un modèle, attendez le téléchargement puis discutez par texte ou à la voix sans envoyer la conversation à un serveur.',
          },
        ],
        items: [
          'Données : selon l’éditeur, messages et réponses restent sur l’appareil.',
          'Diagnostics : la politique ne décrit aucun interrupteur pour les rapports Sentry.',
          'Langues : l’App Store indique anglais, danois, français, portugais et espagnol.',
          'Licence : le code de l’application est publié sous EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur les fiches des boutiques, le dépôt et la politique de confidentialité, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’application.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer NobodyWho Chat',
        content: '**Vérifiez ce qui quitte le téléphone et s’il a assez de mémoire.**',
        items: [
          'La [politique de confidentialité](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) indique que les rapports contiennent le type d’erreur, les versions de l’app et du système, le modèle d’appareil et le nom du modèle d’IA, pas vos messages.',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) déclare la collecte, et le partage possible, d’informations et de données de performance de l’application.',
          'Recherche web activée, de courtes requêtes partent vers DuckDuckGo, Brave Search ou Mojeek, puis l’app charge des pages de ces sites.',
          'L’application [filtre les modèles selon la mémoire](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts) : les téléphones avec moins de mémoire en voient moins.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'Qu’est-ce que NobodyWho Chat ?',
        content: [
          '**C’est l’application de chat de NobodyWho, une société qui développe un moteur open source pour exécuter des modèles sur des appareils.** Le moteur s’appuie sur llama.cpp. Le [billet de l’éditeur](https://www.nobodywho.ai/posts/nobodywho-chat-app) cite Gemma 4, Ministral, Granite, LFM et Qwen parmi les modèles téléchargeables.',
          'La [page de confidentialité de NobodyWho](https://www.nobodywho.ai/privacy/) situe l’entreprise à Copenhague, au Danemark ; Google Play mentionne NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’installation passe par les boutiques, sans terminal.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone, iPad',
            'Comment l’obtenir': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'L’App Store indique iOS 16.4 ou plus récent ainsi que les Mac Apple M1 ou ultérieurs. L’application est gratuite.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Fonctions et modèles locaux',
        content: [
          '**Les fonctions ci-dessous sont décrites par l’éditeur et n’ont pas été testées ici.**',
        ],
        items: [
          '**Chat et raisonnement.** Les réponses s’affichent en continu ; certains modèles montrent leur raisonnement.',
          '**Images et audio.** Les modèles multimodaux acceptent une photo ou un extrait sonore.',
          '**Voix.** L’assistant vocal et la dictée sont arrivés dans des versions ultérieures.',
          '**Outils.** Certains modèles appellent des fonctions comme la conversion d’unités, la météo ou des recherches encyclopédiques ; celles en ligne n’envoient que l’élément cherché, selon la politique.',
          '**Taille des modèles.** La liste lue par l’application proposait, à la consultation, des modèles de chat d’environ 0,5 à 3,8 Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique, les conversations sont traitées et conservées sur le téléphone et l’éditeur n’exploite aucun serveur pour elles.** Les fichiers de modèle viennent de Hugging Face et la liste de GitHub, qui voient votre adresse IP comme pour tout téléchargement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a pas analysé le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Convient :** à qui veut un chat hors ligne gratuit sans configuration.',
          '**Convient :** à qui utilise l’une des cinq langues indiquées.',
          '**À éviter :** si vous refusez les rapports de diagnostic.',
          '**À éviter :** si vous voulez charger vos propres fichiers de modèle ; ni le README ni les fiches ne mentionnent cet import.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iOS, Android',
            Licence: 'MIT',
            'À choisir si': 'vous voulez importer vos propres fichiers de modèle',
          },
          {
            Application: '[Private Mind](/fr/power-local-llm/private-mind-review)',
            Plateformes: 'iOS, Android',
            Licence: 'MIT',
            'À choisir si': 'vous voulez interroger des documents sur l’appareil',
          },
          {
            Application: '[Off Grid](/fr/power-local-llm/off-grid-ai-review)',
            Plateformes: 'iOS, Android, desktop',
            Licence: 'MIT / AGPL-3.0',
            'À choisir si': 'vous voulez aussi une version de bureau',
          },
        ],
        note: 'Licences et plateformes viennent des fiches de l’annuaire ; aucune n’a été comparée en pratique.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'NobodyWho Chat est-elle gratuite ?',
            a: 'Oui, les boutiques la présentent comme gratuite et l’éditeur dit qu’il n’y a pas d’abonnement.',
          },
          {
            q: 'Est-elle open source ?',
            a: 'Le dépôt de l’application est public sous EUPL-1.2.',
          },
          {
            q: 'Pourquoi s’appelle-t-elle Local AI en boutique ?',
            a: 'Le titre de la fiche est Local AI by NobodyWho ; le billet de l’éditeur l’appelle NobodyWho Chat.',
          },
          {
            q: 'Quel téléphone faut-il ?',
            a: 'Cela dépend du modèle. Les pages lues n’indiquent pas d’exigences Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Une façon simple et gratuite d’essayer des modèles sur un téléphone, mise à jour le 21 décembre 2026 et au code publié. Décidez si vous acceptez les diagnostics Sentry et gardez en tête que la recherche web passe en ligne.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fiche App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) et [fiche Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), lues le 25 décembre 2026.',
          '[Politique de confidentialité](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) datée du 25 novembre 2026.',
          '[Dépôt](https://github.com/nobodywho-ooo/NobodyWho-Chat) et [filtre mémoire](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[Billet de l’éditeur](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[Page de confidentialité de NobodyWho](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — charger ses propres modèles sur mobile.',
          '[Private Mind](/fr/power-local-llm/private-mind-review) — chat hors ligne avec documents.',
          '[Annuaire de l’IA locale](/fr/directory) — d’autres applications d’IA locale.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chatレビュー：オフラインでもエラー情報は送信',
    seoTitle: 'NobodyWho Chatレビュー：オフラインでもエラー情報は送信',
    intro: 'NobodyWho Chatは、ストアではLocal AI by NobodyWhoという名前で公開されている、スマートフォン上で言語モデルを動かす無料アプリです。App Storeには[2026年12月21日公開のバージョン1.6.2](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)が掲載されています。本記事は2026年12月25日に読んだストア掲載情報、リポジトリ、プライバシーポリシー、開発元の記事に基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'NobodyWho Chatはアカウント不要でAIモデルを端末上で動かしますが、クラッシュ情報はSentryに送られます。モデル、ウェブ検索、対応言語、代替アプリを解説します。',
    twitterDescription: 'NobodyWho Chatレビュー：iPhoneとAndroidの無料オフラインチャット。ただし診断情報は送信されます。',
    audience: 'スマートフォンで動く無料チャットアプリを探し、それでも端末外に出るデータを知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NobodyWho Chat レビュー',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat レビュー',
      'local ai by nobodywho',
      'オフライン AI チャット iphone',
      'オフライン AI チャット android',
      'nobodywho プライバシー',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chatは、モデルを端末上で実行するiPhone・Android向けの無料オープンソースチャットアプリです。** **オフラインでも何も送られないわけではありません。プライバシーポリシーによると、匿名のクラッシュ報告と一部セッションの性能データは診断サービスのSentryに送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'NobodyWho Chatはインターネットなしで使えますか？',
        answer: '開発元によれば、モデルをダウンロードした後は使えます。ウェブ検索や一部の内蔵参照機能は接続が必要で、診断情報は次に接続したときに送られます。',
        bullets: [
          'アカウントもサブスクリプションも不要です。',
          'モデルはアプリ内でダウンロードします。',
          'ウェブ検索は有効にするまでオフです。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'NobodyWho Chatとは',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人・向かない人',
        anchor: 'who-should-use',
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
        label: '評価',
        anchor: 'verdict',
      },
      {
        label: '出典',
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
            text: 'NobodyWho Chatは、ダウンロードした言語モデルを自分のスマートフォンで動かすモバイルアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを選んでダウンロードを待てば、会話をサーバーに送らずに文字や音声でチャットできます。',
          },
        ],
        items: [
          'データ：開発元は、入力と回答は端末内にとどまるとしています。',
          '診断：ポリシーにはSentryへの報告を切る設定の説明がありません。',
          '言語：App Storeの掲載は英語、デンマーク語、フランス語、ポルトガル語、スペイン語で、日本語はありません。',
          'ライセンス：アプリのコードはEUPL-1.2で公開されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだストア情報、リポジトリ、プライバシーポリシーに基づきます。PromptQuorumはアプリを導入、実行、計測していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'NobodyWho Chatをインストールする前に',
        content: '**端末の外に出る情報と、メモリが足りるかを確認してください。**',
        items: [
          '[プライバシーポリシー](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)によると、報告にはエラーの種類、アプリとOSのバージョン、端末の機種、使用中のモデル名が含まれ、メッセージは含まれません。',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)は、アプリの情報とパフォーマンスのデータを収集し、共有する場合があるとしています。',
          'ウェブ検索を有効にすると、短い検索語がDuckDuckGo、Brave Search、Mojeekに送られ、アプリは結果のページを読み込みます。',
          'アプリは[端末メモリに応じてモデルを絞り込む](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)ため、メモリが少ない機種では選択肢が減ります。',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'NobodyWho Chatとは',
        content: [
          '**端末上でモデルを動かすオープンソースのエンジンを開発するNobodyWhoのチャットアプリです。** エンジンはllama.cppを使います。[開発元の記事](https://www.nobodywho.ai/posts/nobodywho-chat-app)はダウンロードできるモデルとしてGemma 4、Ministral、Granite、LFM、Qwenなどを挙げています。',
          '[NobodyWhoのプライバシーページ](https://www.nobodywho.ai/privacy/)は会社の所在地をデンマークのコペンハーゲンとし、Google PlayはNobodyWho ApSと記しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ストアからインストールでき、ターミナルは不要です。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'iPhone、iPad',
            '入手先': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            '方法': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            '方法': 'プライバシー',
            '入手先': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'App StoreはiOS 16.4以降と、Apple M1以降のMacにも対応と記載しています。無料です。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '機能とローカルモデル',
        content: [
          '**以下の機能は開発元の説明で、ここでは検証していません。**',
        ],
        items: [
          '**チャットと推論。** 回答は順次表示され、一部のモデルは考える過程を示します。',
          '**画像と音声。** マルチモーダルモデルには写真や音声を渡せます。',
          '**音声操作。** 音声アシスタントと音声入力は後のバージョンで追加されました。',
          '**ツール。** 一部のモデルは単位換算、天気、事典検索などを呼び出せます。オンラインの機能はポリシーによると調べる項目だけを送ります。',
          '**モデルの大きさ。** 確認時点でアプリが読むモデル一覧のチャットモデルは約0.5～3.8GBでした。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ポリシーによると会話は端末内で処理・保存され、開発元は会話用のサーバーを持ちません。** モデルはHugging Face、モデル一覧はGitHubから取得するため、通常のダウンロードと同じくIPアドレスが相手に伝わります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発元の説明です。PromptQuorumはアプリの通信を解析していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人・向かない人',
        items: [
          '**向いている：** 設定不要の無料オフラインチャットが欲しい人。',
          '**向いている：** 掲載された5言語のいずれかの画面表示で困らない人。',
          '**向かない：** 診断情報の送信を受け入れられない人。',
          '**向かない：** 自分のモデルファイルを読み込みたい人。READMEやストア情報にその機能の記載はありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '向いている場合',
        ],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応環境': 'iOS, Android',
            'ライセンス': 'MIT',
            '向いている場合': '自分のモデルファイルを読み込みたい場合',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            '対応環境': 'iOS, Android',
            'ライセンス': 'MIT',
            '向いている場合': '端末上で文書について質問したい場合',
          },
          {
            'アプリ': '[Off Grid](/ja/power-local-llm/off-grid-ai-review)',
            '対応環境': 'iOS, Android, desktop',
            'ライセンス': 'MIT / AGPL-3.0',
            '向いている場合': 'デスクトップ版も使いたい場合',
          },
        ],
        note: 'ライセンスと対応環境は各ディレクトリ項目によるもので、実機での比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'NobodyWho Chatは無料ですか？',
            a: 'はい。ストアでは無料で、開発元はサブスクリプションもないとしています。',
          },
          {
            q: 'オープンソースですか？',
            a: 'アプリのリポジトリはEUPL-1.2で公開されています。',
          },
          {
            q: 'ストアでLocal AIという名前なのはなぜですか？',
            a: '掲載名はLocal AI by NobodyWhoで、開発元の記事はNobodyWho Chatと呼んでいます。',
          },
          {
            q: 'どの端末が必要ですか？',
            a: 'モデルによります。確認したページにAndroidの要件は記載されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '評価',
        content: '端末上のモデルを手軽に無料で試せるアプリで、2026年12月21日に更新され、ソースも公開されています。Sentryへの診断送信を受け入れられるか確認し、ウェブ検索は通信することを覚えておいてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App Store掲載情報](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)と[Google Play掲載情報](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)（2026年12月25日に確認）',
          '[プライバシーポリシー](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)（2026年11月25日付）',
          '[リポジトリ](https://github.com/nobodywho-ooo/NobodyWho-Chat)と[メモリによる絞り込み](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)',
          '[開発元の記事](https://www.nobodywho.ai/posts/nobodywho-chat-app)',
          '[NobodyWhoのプライバシーページ](https://www.nobodywho.ai/privacy/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review) — 自分のモデルをスマホで使います。',
          '[Private Mind](/ja/power-local-llm/private-mind-review) — 文書も扱えるオフラインチャット。',
          '[ローカルAIディレクトリ](/ja/directory) — ほかのローカルAIアプリ。',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat 评测：离线聊天，但仍会发送崩溃报告',
    seoTitle: 'NobodyWho Chat 评测：离线聊天，但仍会发送崩溃报告',
    intro: 'NobodyWho Chat 在应用商店中名为 Local AI by NobodyWho，是一款在手机上运行语言模型的免费应用。App Store 显示[2026年12月21日发布的 1.6.2 版本](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)。本文依据 2026年12月25日查阅的商店页面、代码仓库、隐私政策和开发者文章撰写；PromptQuorum 未安装也未测试过它。',
    metaDescription: 'NobodyWho Chat 无需账号即可在手机上运行 AI 模型，但会把崩溃报告发给 Sentry。本文介绍可下载的模型、联网搜索、界面语言，以及可替代的应用。',
    twitterDescription: 'NobodyWho Chat 评测：iPhone 与 Android 上的免费离线聊天，但仍会发送诊断数据。',
    audience: '想要在手机上运行的免费聊天应用，并希望了解仍有哪些数据会离开设备的人。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NobodyWho Chat 评测',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat 评测',
      'local ai by nobodywho',
      '离线 ai 聊天 iphone',
      '离线 ai 聊天 安卓',
      'nobodywho 隐私',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat 是一款在设备上运行模型的免费开源聊天应用，支持 iPhone 和 Android。** **离线并不代表什么都不发送：隐私政策称匿名的崩溃报告和抽样的性能数据会发给诊断服务 Sentry。**',
    quickAnswerTop: {
      zh: {
        question: 'NobodyWho Chat 不联网能用吗？',
        answer: '开发者称下载模型后即可使用。联网搜索和部分内置查询需要网络，诊断报告会在设备下次联网时发送。',
        bullets: [
          '无需账号或订阅。',
          '模型在应用内下载。',
          '联网搜索默认关闭。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'NobodyWho Chat 是什么？',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'how-it-works',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁，不适合谁',
        anchor: 'who-should-use',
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
        label: '延伸阅读',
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
            text: 'NobodyWho Chat 是一款在你自己的手机上运行已下载语言模型的移动应用。',
          },
          {
            type: 'plain-terms',
            text: '选一个模型，等下载完成，即可用文字或语音聊天，对话不会发送到服务器。',
          },
        ],
        items: [
          '数据：开发者称提问和回答保留在设备上。',
          '诊断：隐私政策未描述关闭 Sentry 报告的开关。',
          '语言：App Store 列出英语、丹麦语、法语、葡萄牙语和西班牙语，没有中文。',
          '许可证：应用代码以 EUPL-1.2 发布。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的商店页面、仓库和隐私政策。PromptQuorum 未安装、运行或测量过该应用。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 NobodyWho Chat 之前',
        content: '**先确认哪些信息会离开手机，以及内存是否够用。**',
        items: [
          '[隐私政策](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)称报告包含错误类型、应用和系统版本、设备型号以及所用模型名称，不含你的消息。',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) 标明收集应用信息与性能数据，并可能分享。',
          '开启联网搜索后，简短的搜索词会发给 DuckDuckGo、Brave Search 或 Mojeek，应用随后加载这些结果网页。',
          '应用会[按设备内存筛选模型](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)，内存较小的手机可选的模型更少。',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'NobodyWho Chat 是什么？',
        content: [
          '**这是 NobodyWho 的聊天应用，该公司开发用于在设备端运行模型的开源引擎。** 引擎使用 llama.cpp。[开发者文章](https://www.nobodywho.ai/posts/nobodywho-chat-app)提到可下载 Gemma 4、Ministral、Granite、LFM 和 Qwen 等模型。',
          '[NobodyWho 隐私页面](https://www.nobodywho.ai/privacy/)称公司位于丹麦哥本哈根；Google Play 列出的主体是 NobodyWho ApS。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从应用商店安装，无需终端。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'iPhone、iPad',
            '如何获取': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            '方式': 'Android',
            '如何获取': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            '方式': '官网',
            '如何获取': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            '方式': '源代码',
            '如何获取': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'App Store 标明需要 iOS 16.4 或更高版本，也支持搭载 Apple M1 及以上的 Mac。应用免费。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '功能与本地模型',
        content: [
          '**以下功能为开发者的描述，本文未做测试。**',
        ],
        items: [
          '**聊天与推理。** 回答逐步输出，部分模型会显示思考过程。',
          '**图片与音频。** 多模态模型可以接收照片或音频片段。',
          '**语音。** 语音助手和听写功能在较新版本中加入。',
          '**工具。** 部分模型可调用单位换算、天气或百科查询等功能；据隐私政策，联网工具只发送要查询的内容。',
          '**模型大小。** 查阅时应用读取的模型清单中，聊天模型约为 0.5 到 3.8 GB。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，对话在手机上处理和保存，开发者没有用于对话的服务器。** 模型文件来自 Hugging Face，模型清单来自 GitHub，和任何下载一样，它们能看到你的 IP 地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法。PromptQuorum 未分析该应用的网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：** 想要免配置、免费离线聊天的人。',
          '**适合：** 能接受所列五种界面语言之一的人。',
          '**不适合：** 不接受诊断报告的人。',
          '**不适合：** 想加载自己模型文件的人；README 和商店页面未提到这种导入功能。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '适用情况',
        ],
        rows: [
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS, Android',
            '许可证': 'MIT',
            '适用情况': '想导入自己的模型文件',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS, Android',
            '许可证': 'MIT',
            '适用情况': '想在设备上针对文档提问',
          },
          {
            '应用': '[Off Grid](/zh/power-local-llm/off-grid-ai-review)',
            '平台': 'iOS, Android, desktop',
            '许可证': 'MIT / AGPL-3.0',
            '适用情况': '还需要桌面版',
          },
        ],
        note: '许可证和平台来自各目录条目，均未实际对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'NobodyWho Chat 免费吗？',
            a: '是的，商店标为免费，开发者称没有订阅。',
          },
          {
            q: '它是开源的吗？',
            a: '应用仓库以 EUPL-1.2 公开。',
          },
          {
            q: '为什么商店里叫 Local AI？',
            a: '商店名称是 Local AI by NobodyWho，开发者文章称它为 NobodyWho Chat。',
          },
          {
            q: '需要什么手机？',
            a: '取决于模型。查阅的页面没有列出 Android 要求。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '在手机上免费试用端侧模型的简单方式，2026年12月21日有更新且公开源代码。请确认能否接受 Sentry 诊断，并记住联网搜索会访问网络。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 页面](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)和 [Google Play 页面](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)，2026年12月25日查阅。',
          '[隐私政策](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)，日期为 2026年11月25日。',
          '[代码仓库](https://github.com/nobodywho-ooo/NobodyWho-Chat)和[内存筛选代码](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)。',
          '[开发者文章](https://www.nobodywho.ai/posts/nobodywho-chat-app)。',
          '[NobodyWho 隐私页面](https://www.nobodywho.ai/privacy/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) — 在手机上加载自己的模型。',
          '[Private Mind](/zh/power-local-llm/private-mind-review) — 支持文档的离线聊天。',
          '[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat: offline, mas envia relatórios de falha',
    seoTitle: 'NobodyWho Chat: offline, mas envia relatórios de falha',
    intro: 'O NobodyWho Chat, listado nas lojas como Local AI by NobodyWho, é um aplicativo gratuito que roda um modelo de linguagem no celular. A App Store mostra a [versão 1.6.2, de 21 de dezembro de 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). Esta análise se baseia nas páginas das lojas, no repositório, na política de privacidade e no texto do autor, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.',
    metaDescription: 'O NobodyWho Chat roda modelos de IA no celular sem conta, mas envia relatórios de falha ao Sentry. Modelos, busca na web, idiomas e alternativas.',
    twitterDescription: 'Análise do NobodyWho Chat: chat offline gratuito para iPhone e Android que ainda envia diagnósticos.',
    audience: 'Quem quer um app de chat gratuito que rode no celular e precisa saber quais dados mesmo assim saem do aparelho.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise NobodyWho Chat',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat análise',
      'local ai by nobodywho',
      'chat ia offline iphone',
      'chat ia offline android',
      'nobodywho privacidade',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O NobodyWho Chat é um app de chat gratuito e de código aberto para iPhone e Android que roda os modelos no aparelho.** **Offline não quer dizer que nada é enviado: a política de privacidade diz que relatórios anônimos de falha e dados de desempenho por amostragem vão para o serviço de diagnóstico Sentry.**',
    quickAnswerTop: {
      pt: {
        question: 'O NobodyWho Chat funciona sem internet?',
        answer: 'Sim, depois de baixar um modelo, segundo o autor. A busca na web e algumas consultas embutidas precisam de conexão, e os diagnósticos são enviados na próxima vez que houver rede.',
        bullets: [
          'Sem conta nem assinatura.',
          'Os modelos são baixados dentro do app.',
          'A busca na web fica desligada até você ativar.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o NobodyWho Chat?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
        anchor: 'who-should-use',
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
        label: 'Leitura relacionada',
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
            text: 'O NobodyWho Chat é um aplicativo móvel que roda no seu celular um modelo de linguagem baixado.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um modelo, espera o download e conversa por texto ou voz sem enviar a conversa a um servidor.',
          },
        ],
        items: [
          'Dados: segundo o autor, mensagens e respostas ficam no aparelho.',
          'Diagnósticos: a política não descreve um botão para desligar os relatórios do Sentry.',
          'Idiomas: a App Store indica inglês, dinamarquês, francês, português e espanhol.',
          'Licença: o código do app é publicado sob EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas das lojas, no repositório e na política de privacidade, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o app.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o NobodyWho Chat',
        content: '**Veja o que sai do celular e se ele tem memória suficiente.**',
        items: [
          'A [política de privacidade](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) diz que os relatórios trazem tipo de erro, versão do app e do sistema, modelo do aparelho e nome do modelo de IA, não as suas mensagens.',
          'O [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) informa coleta, e possível compartilhamento, de informações e desempenho do app.',
          'Com a busca na web ligada, consultas curtas vão para DuckDuckGo, Brave Search ou Mojeek, e o app carrega páginas desses sites.',
          'O app [filtra os modelos pela memória do aparelho](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts), então celulares com menos memória veem menos opções.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'O que é o NobodyWho Chat?',
        content: [
          '**É o app de chat da NobodyWho, empresa que desenvolve um motor de código aberto para rodar modelos em dispositivos.** O motor usa llama.cpp. O [texto do autor](https://www.nobodywho.ai/posts/nobodywho-chat-app) cita Gemma 4, Ministral, Granite, LFM e Qwen entre os modelos para download.',
          'A [página de privacidade da NobodyWho](https://www.nobodywho.ai/privacy/) situa a empresa em Copenhague, na Dinamarca; o Google Play cita a NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é feita pelas lojas, sem terminal.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone, iPad',
            'Como obter': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            'Opção': 'Android',
            'Como obter': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'A App Store indica iOS 16.4 ou superior e também Macs com Apple M1 ou mais recentes. O app é gratuito.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Recursos e modelos locais',
        content: [
          '**Os recursos abaixo são descritos pelo autor e não foram testados aqui.**',
        ],
        items: [
          '**Chat e raciocínio.** As respostas chegam aos poucos; alguns modelos mostram o raciocínio.',
          '**Imagens e áudio.** Modelos multimodais aceitam uma foto ou um trecho de som.',
          '**Voz.** Assistente de voz e ditado chegaram em versões posteriores.',
          '**Ferramentas.** Alguns modelos chamam funções como conversão de unidades, previsão do tempo ou consulta a enciclopédia; as online enviam só o item consultado, segundo a política.',
          '**Tamanho dos modelos.** A lista que o app lê trazia, na consulta, modelos de chat de cerca de 0,5 a 3,8 GB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política, as conversas são processadas e guardadas no celular e o autor não mantém servidores para elas.** Os arquivos de modelo vêm do Hugging Face e a lista vem do GitHub, que veem seu endereço IP como em qualquer download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do autor. O PromptQuorum não analisou o tráfego de rede do app.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** para quem quer um chat offline gratuito sem configuração.',
          '**Serve:** para quem usa um dos cinco idiomas listados.',
          '**Não serve:** se você não aceita relatórios de diagnóstico.',
          '**Não serve:** se quer carregar seus próprios arquivos de modelo; o README e as lojas não mencionam essa importação.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Escolha quando',
        ],
        rows: [
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Licença': 'MIT',
            'Escolha quando': 'você quer importar seus próprios arquivos de modelo',
          },
          {
            App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
            Plataformas: 'iOS, Android',
            'Licença': 'MIT',
            'Escolha quando': 'você quer perguntar sobre documentos no aparelho',
          },
          {
            App: '[Off Grid](/pt/power-local-llm/off-grid-ai-review)',
            Plataformas: 'iOS, Android, desktop',
            'Licença': 'MIT / AGPL-3.0',
            'Escolha quando': 'você também quer uma versão para desktop',
          },
        ],
        note: 'Licença e plataformas vêm de cada ficha do diretório; nenhum foi comparado na prática.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O NobodyWho Chat é gratuito?',
            a: 'Sim, as lojas o listam como grátis e o autor diz que não há assinaturas.',
          },
          {
            q: 'É de código aberto?',
            a: 'O repositório do app é público sob EUPL-1.2.',
          },
          {
            q: 'Por que na loja ele se chama Local AI?',
            a: 'O título na loja é Local AI by NobodyWho; o texto do autor o chama de NobodyWho Chat.',
          },
          {
            q: 'Que celular eu preciso?',
            a: 'Depende do modelo. As páginas lidas não informam requisitos para Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Um jeito simples e gratuito de experimentar modelos no celular, atualizado em 21 de dezembro de 2026 e com código publicado. Decida se aceita os diagnósticos do Sentry e lembre que a busca na web vai para a internet.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página na App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) e [página no Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), lidas em 25 de dezembro de 2026.',
          '[Política de privacidade](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), datada de 25 de novembro de 2026.',
          '[Repositório](https://github.com/nobodywho-ooo/NobodyWho-Chat) e [filtro de memória](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[Texto do autor](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[Página de privacidade da NobodyWho](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — carregue seus próprios modelos no celular.',
          '[Private Mind](/pt/power-local-llm/private-mind-review) — chat offline com documentos.',
          '[Diretório de IA local](/pt/directory) — mais aplicativos de IA local.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat: دردشة دون اتصال لكنها ترسل تقارير الأعطال',
    seoTitle: 'NobodyWho Chat: دردشة دون اتصال لكنها ترسل تقارير الأعطال',
    intro: 'NobodyWho Chat، المدرج في المتاجر باسم Local AI by NobodyWho، تطبيق مجاني يشغّل نموذجاً لغوياً على الهاتف. يعرض App Store [الإصدار 1.6.2 بتاريخ 21 ديسمبر 2026](https://apps.apple.com/us/app/nobodywho-chat/id6781001350). تستند هذه المراجعة إلى صفحات المتاجر والمستودع وسياسة الخصوصية ومقال المطوّر كما قرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'يشغّل NobodyWho Chat نماذج الذكاء الاصطناعي على الهاتف دون حساب، لكنه يرسل تقارير الأعطال إلى Sentry. النماذج والبحث واللغات والبدائل.',
    twitterDescription: 'مراجعة NobodyWho Chat: دردشة مجانية دون اتصال على iPhone وAndroid ترسل مع ذلك بيانات تشخيصية.',
    audience: 'من يريد تطبيق دردشة مجانياً يعمل على هاتفه ويحتاج إلى معرفة البيانات التي تغادر الجهاز رغم ذلك.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة NobodyWho Chat',
    targetKeywords: [
      'nobodywho chat',
      'مراجعة nobodywho chat',
      'local ai by nobodywho',
      'دردشة ذكاء اصطناعي دون اتصال iphone',
      'دردشة ذكاء اصطناعي دون اتصال android',
      'خصوصية nobodywho',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat تطبيق دردشة مجاني مفتوح المصدر لهواتف iPhone وAndroid يشغّل النماذج على الجهاز.** **العمل دون اتصال لا يعني أنه لا يُرسل شيء أبداً: تقول سياسة الخصوصية إن تقارير أعطال مجهولة الهوية وبيانات أداء من عيّنة من الجلسات تُرسل إلى خدمة التشخيص Sentry.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل NobodyWho Chat دون إنترنت؟',
        answer: 'نعم بعد تنزيل نموذج، بحسب المطوّر. يحتاج البحث في الويب وبعض الاستعلامات المدمجة إلى اتصال، وتُرسل التقارير التشخيصية عند الاتصال التالي.',
        bullets: [
          'لا حساب ولا اشتراك.',
          'تُنزَّل النماذج داخل التطبيق.',
          'البحث في الويب مغلق حتى تفعّله.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو NobodyWho Chat؟',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'how-it-works',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
        anchor: 'who-should-use',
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
        label: 'الحكم',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءة ذات صلة',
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
            text: 'NobodyWho Chat تطبيق للهاتف يشغّل نموذجاً لغوياً منزّلاً على هاتفك.',
          },
          {
            type: 'plain-terms',
            text: 'تختار نموذجاً وتنتظر تنزيله ثم تحادثه كتابةً أو صوتاً دون إرسال المحادثة إلى خادم.',
          },
        ],
        items: [
          'البيانات: يقول المطوّر إن المطالبات والإجابات تبقى على الجهاز.',
          'التشخيص: لا تصف السياسة مفتاحاً لإيقاف تقارير Sentry.',
          'اللغات: يذكر App Store الإنجليزية والدنماركية والفرنسية والبرتغالية والإسبانية، دون العربية.',
          'الرخصة: شيفرة التطبيق منشورة برخصة EUPL-1.2.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'بالاستناد إلى صفحات المتاجر والمستودع وسياسة الخصوصية كما قرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقس أداءه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت NobodyWho Chat',
        content: '**تحقّق مما يغادر الهاتف ومن كفاية ذاكرته.**',
        items: [
          'تقول [سياسة الخصوصية](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) إن التقارير تشمل نوع الخطأ وإصداري التطبيق والنظام وطراز الجهاز واسم النموذج المستخدم، لا رسائلك.',
          'يذكر [Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile) جمع بيانات معلومات التطبيق وأدائه وإمكان مشاركتها.',
          'عند تفعيل البحث تُرسل استعلامات قصيرة إلى DuckDuckGo أو Brave Search أو Mojeek، ثم يحمّل التطبيق صفحات من تلك المواقع.',
          '[يرشّح التطبيق النماذج حسب ذاكرة الجهاز](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)، لذا تُعرض على الهواتف ذات الذاكرة الأقل خيارات أقل.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'ما هو NobodyWho Chat؟',
        content: [
          '**هو تطبيق الدردشة من NobodyWho، وهي شركة تطوّر محركاً مفتوح المصدر لتشغيل النماذج على الأجهزة.** يستخدم المحرك llama.cpp. ويذكر [مقال المطوّر](https://www.nobodywho.ai/posts/nobodywho-chat-app) من النماذج القابلة للتنزيل Gemma 4 وMinistral وGranite وLFM وQwen.',
          'تقول [صفحة خصوصية NobodyWho](https://www.nobodywho.ai/privacy/) إن الشركة في كوبنهاغن بالدنمارك، ويذكر Google Play اسم NobodyWho ApS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**يُثبَّت من المتاجر دون الحاجة إلى طرفية.**',
        ],
        columns: [
          'الطريقة',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الطريقة': 'iPhone وiPad',
            'كيفية الحصول عليه': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            'الطريقة': 'Android',
            'كيفية الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            'الطريقة': 'الموقع',
            'كيفية الحصول عليه': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            'الطريقة': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            'الطريقة': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'يذكر App Store الإصدار iOS 16.4 أو أحدث، وكذلك أجهزة Mac بمعالج Apple M1 أو أحدث. التطبيق مجاني.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**الميزات التالية كما يصفها المطوّر ولم تُختبر هنا.**',
        ],
        items: [
          '**الدردشة والتفكير.** تظهر الإجابات تدريجياً، وتعرض بعض النماذج تفكيرها.',
          '**الصور والصوت.** تقبل النماذج متعددة الوسائط صورة أو مقطعاً صوتياً.',
          '**الصوت.** أضيف المساعد الصوتي والإملاء في إصدارات لاحقة.',
          '**الأدوات.** تستدعي نماذج مختارة وظائف مثل تحويل الوحدات والطقس والبحث الموسوعي، وترسل المتصلة منها العنصر المطلوب فقط بحسب السياسة.',
          '**أحجام النماذج.** كانت نماذج الدردشة في القائمة التي يقرؤها التطبيق عند الاطلاع بين 0.5 و3.8 GB تقريباً.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**بحسب السياسة تُعالَج المحادثات وتُحفظ على الهاتف ولا يشغّل المطوّر خوادم لها.** تأتي ملفات النماذج من Hugging Face وقائمتها من GitHub، وكلاهما يرى عنوان IP كما في أي تنزيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر، ولم يحلّل PromptQuorum حركة الشبكة للتطبيق.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** من يريد دردشة مجانية دون اتصال وبلا إعداد.',
          '**يناسب:** من تكفيه إحدى اللغات الخمس المذكورة في الواجهة.',
          '**لا يناسب:** من لا يقبل إرسال تقارير تشخيصية.',
          '**لا يناسب:** من يريد تحميل ملفات نماذجه، إذ لا يذكر ملف README ولا المتاجر هذه الإمكانية.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS, Android',
            'الترخيص': 'MIT',
            'اختره إذا': 'تريد استيراد ملفات نماذجك',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS, Android',
            'الترخيص': 'MIT',
            'اختره إذا': 'تريد طرح أسئلة على مستندات داخل الجهاز',
          },
          {
            'التطبيق': '[Off Grid](/ar/power-local-llm/off-grid-ai-review)',
            'المنصات': 'iOS, Android, desktop',
            'الترخيص': 'MIT / AGPL-3.0',
            'اختره إذا': 'تريد أيضاً نسخة لسطح المكتب',
          },
        ],
        note: 'الرخص والمنصات من بطاقات الدليل، ولم تُقارَن أي منها عملياً.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل NobodyWho Chat مجاني؟',
            a: 'نعم، تدرجه المتاجر مجانياً ويقول المطوّر إنه لا توجد اشتراكات.',
          },
          {
            q: 'هل هو مفتوح المصدر؟',
            a: 'مستودع التطبيق منشور برخصة EUPL-1.2.',
          },
          {
            q: 'لماذا اسمه Local AI في المتجر؟',
            a: 'عنوان الصفحة في المتجر Local AI by NobodyWho، ويسميه مقال المطوّر NobodyWho Chat.',
          },
          {
            q: 'أي هاتف أحتاج؟',
            a: 'يتوقف على النموذج. لا تذكر الصفحات المقروءة متطلبات Android.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'طريقة بسيطة ومجانية لتجربة النماذج على الهاتف، حُدّثت في 21 ديسمبر 2026 وشيفرتها منشورة. قرّر هل تقبل تقارير Sentry، وتذكّر أن البحث في الويب يتصل بالإنترنت.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350) و[صفحة Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)، قرئتا في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/) بتاريخ 25 نوفمبر 2026.',
          '[المستودع](https://github.com/nobodywho-ooo/NobodyWho-Chat) و[مرشّح الذاكرة](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[مقال المطوّر](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[صفحة خصوصية NobodyWho](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — حمّل نماذجك على الهاتف.',
          '[Private Mind](/ar/power-local-llm/private-mind-review) — دردشة دون اتصال مع المستندات.',
          '[دليل الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'NobodyWho Chat 리뷰: 오프라인이지만 오류 보고는 전송',
    seoTitle: 'NobodyWho Chat 리뷰: 오프라인이지만 오류 보고는 전송',
    intro: 'NobodyWho Chat은 스토어에 Local AI by NobodyWho라는 이름으로 올라 있는, 휴대폰에서 언어 모델을 실행하는 무료 앱입니다. App Store에는 [2026년 12월 21일 출시된 버전 1.6.2](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)가 표시됩니다. 이 글은 2026년 12월 25일에 읽은 스토어 정보, 저장소, 개인정보처리방침, 개발사 글을 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'NobodyWho Chat은 계정 없이 휴대폰에서 AI 모델을 실행하지만 오류 보고는 Sentry로 보냅니다. 내려받는 모델, 웹 검색, 지원 언어, 대안을 정리했습니다.',
    twitterDescription: 'NobodyWho Chat 리뷰: iPhone과 Android용 무료 오프라인 채팅. 다만 진단 데이터는 전송됩니다.',
    audience: '휴대폰에서 동작하는 무료 채팅 앱을 원하면서도 어떤 데이터가 기기를 벗어나는지 알아야 하는 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'NobodyWho Chat 리뷰',
    targetKeywords: [
      'nobodywho chat',
      'nobodywho chat 리뷰',
      'local ai by nobodywho',
      '오프라인 ai 채팅 아이폰',
      '오프라인 ai 채팅 안드로이드',
      'nobodywho 개인정보',
    ],
    current_models_mentioned: [
      'Gemma 4',
      'Qwen3.5',
      'Ministral 3',
      'Granite 4.1',
      'LFM2.5',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**NobodyWho Chat은 모델을 기기에서 실행하는 iPhone·Android용 무료 오픈소스 채팅 앱입니다.** **오프라인이라고 아무것도 보내지 않는 것은 아닙니다. 개인정보처리방침에 따르면 익명의 충돌 보고와 일부 세션의 성능 데이터가 진단 서비스 Sentry로 전송됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'NobodyWho Chat은 인터넷 없이 작동합니까?',
        answer: '개발사에 따르면 모델을 내려받은 뒤에는 작동합니다. 웹 검색과 일부 내장 조회는 연결이 필요하며, 진단 보고는 다음에 연결될 때 전송됩니다.',
        bullets: [
          '계정과 구독이 필요 없습니다.',
          '모델은 앱 안에서 내려받습니다.',
          '웹 검색은 켜기 전까지 꺼져 있습니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'NobodyWho Chat이란?',
        anchor: 'what-is-nobodywho-chat',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 그렇지 않은 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '경쟁 도구와 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '평가',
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
            text: 'NobodyWho Chat은 내려받은 언어 모델을 내 휴대폰에서 실행하는 모바일 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 고르고 다운로드를 마치면 대화를 서버로 보내지 않고 글이나 음성으로 채팅할 수 있습니다.',
          },
        ],
        items: [
          '데이터: 개발사는 질문과 답변이 기기에 남는다고 말합니다.',
          '진단: 방침에는 Sentry 보고를 끄는 설정이 설명되어 있지 않습니다.',
          '언어: App Store에는 영어, 덴마크어, 프랑스어, 포르투갈어, 스페인어가 표시되며 한국어는 없습니다.',
          '라이선스: 앱 코드는 EUPL-1.2로 공개되어 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 스토어 정보, 저장소, 개인정보처리방침을 바탕으로 합니다. PromptQuorum은 앱을 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'NobodyWho Chat 설치 전 확인',
        content: '**휴대폰 밖으로 나가는 정보와 메모리가 충분한지 확인하십시오.**',
        items: [
          '[개인정보처리방침](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)에 따르면 보고에는 오류 유형, 앱과 OS 버전, 기기 모델, 사용 중인 AI 모델 이름이 담기며 메시지는 포함되지 않습니다.',
          '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)는 앱 정보와 성능 데이터를 수집하며 공유할 수 있다고 표시합니다.',
          '웹 검색을 켜면 짧은 검색어가 DuckDuckGo, Brave Search 또는 Mojeek로 전송되고 앱이 해당 결과 페이지를 불러옵니다.',
          '앱은 [기기 메모리에 따라 모델을 걸러](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts)내므로 메모리가 적은 휴대폰에는 선택지가 적습니다.',
        ],
      },
      overview: {
        id: 'what-is-nobodywho-chat',
        title: 'NobodyWho Chat이란?',
        content: [
          '**기기에서 모델을 실행하는 오픈소스 엔진을 개발하는 NobodyWho의 채팅 앱입니다.** 엔진은 llama.cpp를 사용합니다. [개발사 글](https://www.nobodywho.ai/posts/nobodywho-chat-app)은 내려받을 수 있는 모델로 Gemma 4, Ministral, Granite, LFM, Qwen 등을 듭니다.',
          '[NobodyWho 개인정보 페이지](https://www.nobodywho.ai/privacy/)는 회사가 덴마크 코펜하겐에 있다고 밝히며 Google Play에는 NobodyWho ApS로 표시됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**스토어에서 설치하며 터미널은 필요 없습니다.**',
        ],
        columns: [
          '방법',
          '설치 안내',
        ],
        rows: [
          {
            '방법': 'iPhone, iPad',
            '설치 안내': '[App Store](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)',
          },
          {
            '방법': 'Android',
            '설치 안내': '[Google Play](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile)',
          },
          {
            '방법': '웹사이트',
            '설치 안내': '[nobodywho.ai](https://www.nobodywho.ai/)',
          },
          {
            '방법': '소스 코드',
            '설치 안내': '[GitHub](https://github.com/nobodywho-ooo/NobodyWho-Chat)',
          },
          {
            '방법': '개인정보처리방침',
            '설치 안내': '[NobodyWho Chat](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/)',
          },
        ],
        note: 'App Store에는 iOS 16.4 이상이며 Apple M1 이상 Mac도 지원한다고 표시됩니다. 무료입니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '기능과 로컬 모델',
        content: [
          '**아래 기능은 개발사 설명이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**채팅과 추론.** 답변이 실시간으로 표시되며 일부 모델은 사고 과정을 보여 줍니다.',
          '**이미지와 오디오.** 멀티모달 모델은 사진이나 음성 클립을 받을 수 있습니다.',
          '**음성.** 음성 비서와 받아쓰기는 이후 버전에서 추가되었습니다.',
          '**도구.** 일부 모델은 단위 변환, 날씨, 백과사전 조회 같은 기능을 호출합니다. 방침에 따르면 온라인 기능은 조회 항목만 보냅니다.',
          '**모델 크기.** 확인 당시 앱이 읽는 모델 목록의 채팅 모델은 약 0.5~3.8GB였습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**방침에 따르면 대화는 휴대폰에서 처리되고 저장되며 개발사는 대화용 서버를 운영하지 않습니다.** 모델 파일은 Hugging Face, 모델 목록은 GitHub에서 받으므로 일반 다운로드처럼 IP 주소가 전달됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 분석하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 그렇지 않은 사용자',
        items: [
          '**적합:** 설정 없이 무료 오프라인 채팅을 원하는 사용자.',
          '**적합:** 표시된 다섯 언어 중 하나의 화면으로 충분한 사용자.',
          '**부적합:** 진단 보고를 받아들일 수 없는 사용자.',
          '**부적합:** 직접 가진 모델 파일을 불러오려는 사용자. README와 스토어 정보에 그런 가져오기 기능은 나오지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '라이선스': 'MIT',
            '이럴 때 선택': '직접 가진 모델 파일을 가져오고 싶을 때',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, Android',
            '라이선스': 'MIT',
            '이럴 때 선택': '기기에서 문서에 대해 질문하고 싶을 때',
          },
          {
            '앱': '[Off Grid](/ko/power-local-llm/off-grid-ai-review)',
            '플랫폼': 'iOS, Android, desktop',
            '라이선스': 'MIT / AGPL-3.0',
            '이럴 때 선택': '데스크톱 버전도 필요할 때',
          },
        ],
        note: '라이선스와 플랫폼은 각 디렉터리 항목의 정보이며 직접 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'NobodyWho Chat은 무료입니까?',
            a: '예. 스토어에 무료로 표시되며 개발사는 구독이 없다고 말합니다.',
          },
          {
            q: '오픈소스입니까?',
            a: '앱 저장소는 EUPL-1.2로 공개되어 있습니다.',
          },
          {
            q: '스토어에서 이름이 Local AI인 이유는 무엇입니까?',
            a: '스토어 제목은 Local AI by NobodyWho이며 개발사 글은 NobodyWho Chat이라고 부릅니다.',
          },
          {
            q: '어떤 휴대폰이 필요합니까?',
            a: '모델에 따라 다릅니다. 확인한 페이지에는 Android 요구 사항이 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평가',
        content: '휴대폰에서 온디바이스 모델을 무료로 간단히 써 볼 수 있는 앱으로, 2026년 12월 21일에 업데이트되었고 소스도 공개되어 있습니다. Sentry 진단 전송을 받아들일 수 있는지 확인하고 웹 검색은 온라인으로 나간다는 점을 기억하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store 정보](https://apps.apple.com/us/app/nobodywho-chat/id6781001350)와 [Google Play 정보](https://play.google.com/store/apps/details?id=ai.nobodywho.mobile), 2026년 12월 25일 확인.',
          '[개인정보처리방침](https://www.nobodywho.ai/privacy-policies/nobodywho-chat/), 2026년 11월 25일자.',
          '[저장소](https://github.com/nobodywho-ooo/NobodyWho-Chat)와 [메모리 필터 코드](https://github.com/nobodywho-ooo/NobodyWho-Chat/blob/main/app/helpers/deviceMemory.ts).',
          '[개발사 글](https://www.nobodywho.ai/posts/nobodywho-chat-app).',
          '[NobodyWho 개인정보 페이지](https://www.nobodywho.ai/privacy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review) — 휴대폰에서 직접 가진 모델을 불러옵니다.',
          '[Private Mind](/ko/power-local-llm/private-mind-review) — 문서도 다루는 오프라인 채팅.',
          '[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
