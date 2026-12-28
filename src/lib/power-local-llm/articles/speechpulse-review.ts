// SpeechPulse Review: Whisper voice typing for Windows and macOS (AVBEAM)
// Slug: speechpulse-review
// Sources (all read 2026-12-25, no hands-on testing): speechpulse.com home, /updates, /download, /buy, /help, /refunds, /privacy, /terms.
// Latest entries: 10.24.1 macOS 2026-11-28, Windows 2026-11-16. Prices USD (vendor billed via 2Checkout).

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
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://speechpulse.com',
    nugget: {"angle": "offline Whisper voice typing for Windows and macOS with a one-time price", "fact": "SpeechPulse is a paid voice typing program for Windows and macOS that types your speech into other apps and offers offline speech recognition.", "sourceUrl": "https://speechpulse.com/", "readDate": "2026-12-25"},
    title: 'SpeechPulse Review: Offline Whisper Voice Typing',
    seoTitle: 'SpeechPulse Review: Offline Whisper Voice Typing',
    intro: 'SpeechPulse is a closed-source voice typing program for Windows and Apple Silicon Macs from [AVBEAM](https://speechpulse.com), based in Sri Lanka. It transcribes with Whisper models on your computer and can optionally call cloud services. The latest version is 10.24.1, with the macOS entry dated 28 November 2026. This review is based on the maker’s website, help page and policies, read on 25 December 2026; PromptQuorum has not installed or tested SpeechPulse.',
    metaDescription: 'SpeechPulse is a one-time-price voice typing program for Windows and macOS that types your speech into other apps, with offline Whisper recognition.',
    twitterDescription: 'SpeechPulse is a one-time-price voice typing program for Windows and macOS that types your speech into other apps, with offline Whisper recognition.',
    audience: 'Windows and Mac users who want local voice typing and need to know the hardware needs and purchase terms first.',
    readTime: '4 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse review',
    targetKeywords: [
      'speechpulse review',
      'speechpulse',
      'speechpulse price',
      'whisper voice typing',
      'offline dictation windows',
      'offline dictation mac',
      'speechpulse refund',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse is a paid voice typing program that types your speech into other apps on Windows and macOS.** **Sales are final: the maker does not refund software, so settle accuracy and speed on your own hardware during the trial.**',
    quickAnswerTop: {
      en: {
        question: 'Does SpeechPulse work offline?',
        answer: 'Yes with offline speech recognition: the maker says voice and text data then stay on your machine. Cloud speech APIs and language model APIs can be added, and those send data to the provider you choose.',
        bullets: [
          'Windows 10 (1809 or later) or 11, 64-bit; macOS 13 or later on Apple Silicon only.',
          'Price: $99 plus tax per platform, or $159 plus tax for both.',
          'Trial: 30 days.',
          'The installer contains only the English base model; larger models are downloaded in the app.',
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
        label: 'Before You Install SpeechPulse',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SpeechPulse?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data and Privacy',
        anchor: 'privacy',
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
            text: 'SpeechPulse is desktop dictation software that turns speech into text in any input field using speech models on your computer.',
          },
          {
            type: 'plain-terms',
            text: 'You speak, and the words appear where your cursor is, either live or after you release a hotkey.',
          },
        ],
        items: [
          'Maintenance: macOS 10.24.1 is dated 28 November 2026 and Windows 10.24.1 is dated 16 November 2026.',
          'Models: Whisper, with GPU execution for Parakeet V3 added in 10.24.0.',
          'Files: audio transcription with speaker diarization and SRT or VTT subtitles.',
          'Cost: a one-time purchase, not a subscription, with current and future updates.',
          'Maker: AVBEAM, Sri Lanka.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run SpeechPulse, so accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SpeechPulse',
        content: '**Read the refund policy and the model hardware notes before you pay.**',
        items: [
          'Not on the first screen: all software sales are final and non-refundable, per the [refund policy](https://speechpulse.com/refunds/).',
          'Hardware: the maker recommends an NVIDIA GPU for medium and large models in live dictation; its example takes under 2 seconds on an RTX 3060 and 16 seconds on a Core i5-12400 CPU.',
          'Known limit: real-time mode and Type mode do not currently work in Windows 11 Notepad.',
          'Alternatives: [Handy](/power-local-llm/handy-review) if you want free open source, [VoiceTypr](/power-local-llm/voicetypr-review) for another one-time licence.',
          'What this page adds: purchase terms, hardware notes and the cloud options in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'What Is SpeechPulse?',
        content: [
          '**SpeechPulse types transcribed speech into text editors, browsers and office applications, in real time or by push-to-talk.** The site lists transcription in 99 languages and translation into English.',
          'Optional AI templates send text to language models or LLM APIs for grammar correction, summaries or email formatting, and the help page shows how to add OpenAI-compatible speech APIs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**SpeechPulse is downloaded from the maker’s website; licences are sold through 2Checkout.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[speechpulse.com](https://speechpulse.com)',
          },
          {
            Item: 'Download',
            Details: '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            Item: 'Windows',
            Details: '$99 plus tax',
          },
          {
            Item: 'macOS',
            Details: '$99 plus tax, Apple Silicon only',
          },
          {
            Item: 'Bundle',
            Details: '$159 plus tax for Windows and macOS',
          },
          {
            Item: 'Licence',
            Details: 'Up to 6 computers for your own use; not transferable',
          },
          {
            Item: 'Privacy policy',
            Details: '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'Prices as shown on 25 December 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These functions are described by the maker; none has been tested.**',
        ],
        items: [
          '**Speech input modes.** Real time, push-to-talk and automatic start.',
          '**Punctuation.** Automatic or spoken manual commands, plus prompts to steer the output.',
          '**Word training.** Version 10 can learn new words, with custom vocabularies and mappings.',
          '**System audio mode.** Live transcription of microphone and computer audio into an internal editor.',
          '**Files and subtitles.** Common audio formats, speaker names and subtitle export.',
          '**Parakeet V3 on GPU.** Added in version 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data and Privacy',
        content: [
          '**With offline recognition the maker says your voice and text do not leave your machine.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The privacy policy on the site covers the website and purchases; it does not describe the app’s network behaviour. Cloud APIs you add are governed by their providers. No traffic was inspected.',
          },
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
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Free, open source push-to-talk',
          },
          {
            App: '[VoiceTypr](/power-local-llm/voicetypr-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Paid / AGPL-3.0',
            'Key difference': 'One-time licence with public source',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Local or cloud, with paid plans',
          },
        ],
        note: 'None of these was tested against SpeechPulse; check current prices on each maker’s page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which GPU memory do large models need?',
            a: 'The maker states a minimum of 4 GB of NVIDIA VRAM for the Multi (large) model and offers a built-in downloader for the CUDA libraries.',
          },
          {
            q: 'Why does it not type into some programs?',
            a: 'On Windows it runs without administrator rights by default and cannot type into apps started as administrator, unless you run it as administrator too.',
          },
          {
            q: 'Is Linux supported?',
            a: 'No Linux download is listed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpeechPulse offers a wide set of dictation and transcription features for a one-time price, with offline recognition as an option. Because there are no refunds, run the trial on the computer and in the programs you will use, especially if you have no NVIDIA GPU.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SpeechPulse website](https://speechpulse.com): features and company address, read 25 December 2026.',
          '[Updates](https://speechpulse.com/updates/): version dates, read 25 December 2026.',
          '[Download page](https://speechpulse.com/download/): system requirements and notes, read 25 December 2026.',
          '[Buy page](https://speechpulse.com/buy/): prices and licence terms, read 25 December 2026.',
          '[Refund policy](https://speechpulse.com/refunds/): read 25 December 2026.',
          '[Help page](https://speechpulse.com/help/): APIs and modes, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy Review](/power-local-llm/handy-review): free open-source dictation.',
          '[VoiceTypr Review](/power-local-llm/voicetypr-review): one-time licence dictation for Mac and Windows.',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review): local and cloud dictation.',
          '[Local AI App Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SpeechPulse Review: Offline Whisper Voice Typing',
      description: 'SpeechPulse is a one-time-price voice typing program for Windows and macOS that types your speech into other apps, with offline Whisper recognition.',
      url: 'https://www.promptquorum.com/power-local-llm/speechpulse-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Windows and Mac users choosing a local voice typing tool',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SpeechPulse',
        },
        {
          '@type': 'Thing',
          name: 'Voice typing',
        },
        {
          '@type': 'Thing',
          name: 'Whisper',
        },
        {
          '@type': 'Thing',
          name: 'Dictation software',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/speechpulse-review',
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
          name: 'SpeechPulse Review',
          item: 'https://www.promptquorum.com/power-local-llm/speechpulse-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse im Check: Offline-Whisper-Sprachtippen',
    seoTitle: 'SpeechPulse im Check: Offline-Whisper-Sprachtippen',
    intro: 'SpeechPulse ist eine Sprach-Tipp-Software mit geschlossenem Quellcode für Windows und Apple-Silicon-Macs von [AVBEAM](https://speechpulse.com) aus Sri Lanka. Sie transkribiert mit Whisper-Modellen auf Ihrem Rechner und kann wahlweise Cloud-Dienste aufrufen. Die neueste Version ist 10.24.1, der macOS-Eintrag ist auf den 28. November 2026 datiert. Dieser Test stützt sich auf Website, Hilfeseite und Richtlinien des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat SpeechPulse weder installiert noch getestet.',
    metaDescription: 'SpeechPulse ist ein Sprachtipp-Programm für Windows und macOS zum Einmalpreis, das Gesprochenes in andere Apps tippt, mit Offline-Whisper-Erkennung.',
    twitterDescription: 'SpeechPulse ist ein Sprachtipp-Programm für Windows und macOS zum Einmalpreis, das Gesprochenes in andere Apps tippt, mit Offline-Whisper-Erkennung.',
    audience: 'Windows- und Mac-Nutzer, die lokal diktieren wollen und zuerst Hardwarebedarf und Kaufbedingungen kennen müssen.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpeechPulse Test',
    targetKeywords: [
      'SpeechPulse Test',
      'SpeechPulse',
      'SpeechPulse Preis',
      'Whisper Spracheingabe',
      'Offline Diktat Windows',
      'Offline Diktat Mac',
      'SpeechPulse Erstattung',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse ist eine kostenpflichtige Software, die Ihre Sprache unter Windows und macOS in andere Apps tippt.** **Käufe sind endgültig: Der Hersteller erstattet Software nicht, prüfen Sie Genauigkeit und Tempo also in der Testphase auf Ihrer Hardware.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert SpeechPulse offline?',
        answer: 'Mit Offline-Spracherkennung ja: Laut Hersteller bleiben Sprach- und Textdaten dann auf Ihrem Rechner. Cloud-Sprach- und Sprachmodell-APIs lassen sich ergänzen; dabei gehen Daten an den gewählten Anbieter.',
        bullets: [
          'Windows 10 (ab 1809) oder 11, 64-bit; macOS 13 oder neuer nur auf Apple Silicon.',
          'Preis: $99 plus Steuer je Plattform oder $159 plus Steuer für beide.',
          'Testzeit: 30 Tage.',
          'Der Installer enthält nur das englische Basismodell; größere Modelle lädt die App nach.',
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
        label: 'Bevor Sie SpeechPulse installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SpeechPulse?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Daten und Datenschutz',
        anchor: 'privacy',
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
            text: 'SpeechPulse ist Desktop-Diktiersoftware, die Sprache mit Modellen auf Ihrem Rechner in jedes Eingabefeld schreibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie sprechen, und die Wörter erscheinen am Cursor, live oder nach Loslassen eines Tastenkürzels.',
          },
        ],
        items: [
          'Pflege: macOS 10.24.1 ist auf den 28. November 2026, Windows 10.24.1 auf den 16. November 2026 datiert.',
          'Modelle: Whisper, GPU-Ausführung für Parakeet V3 seit 10.24.0.',
          'Dateien: Audiotranskription mit Sprechertrennung und SRT- oder VTT-Untertiteln.',
          'Kosten: Einmalkauf statt Abo, inklusive aktueller und künftiger Updates.',
          'Hersteller: AVBEAM, Sri Lanka.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat SpeechPulse nicht installiert oder ausgeführt; Genauigkeit und Tempo werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie SpeechPulse installieren',
        content: '**Lesen Sie vor dem Kauf die Erstattungsregel und die Hardwarehinweise zu den Modellen.**',
        items: [
          'Nicht auf dem ersten Bildschirm: Alle Softwarekäufe sind endgültig und nicht erstattungsfähig, so die [Erstattungsrichtlinie](https://speechpulse.com/refunds/).',
          'Hardware: Für mittlere und große Modelle beim Live-Diktat empfiehlt der Hersteller eine NVIDIA-GPU; sein Beispiel braucht unter 2 Sekunden auf einer RTX 3060 und 16 Sekunden auf einer Core-i5-12400-CPU.',
          'Bekannte Grenze: Echtzeit- und Tippmodus funktionieren derzeit nicht im Editor (Notepad) von Windows 11.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review) als kostenloses Open Source, [VoiceTypr](/de/power-local-llm/voicetypr-review) mit einmaliger Lizenz.',
          'Was diese Seite ergänzt: Kaufbedingungen, Hardwarehinweise und Cloud-Optionen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'Was ist SpeechPulse?',
        content: [
          '**SpeechPulse tippt transkribierte Sprache in Editoren, Browser und Office-Programme, in Echtzeit oder per Push-to-Talk.** Die Website nennt Transkription in 99 Sprachen und Übersetzung ins Englische.',
          'Optionale KI-Vorlagen schicken Text an Sprachmodelle oder LLM-APIs zur Grammatikkorrektur, Zusammenfassung oder E-Mail-Formatierung; die Hilfe zeigt, wie man OpenAI-kompatible Sprach-APIs ergänzt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**SpeechPulse wird von der Website des Herstellers geladen; Lizenzen verkauft 2Checkout.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[speechpulse.com](https://speechpulse.com)',
          },
          {
            Punkt: 'Download',
            Angaben: '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            Punkt: 'Windows',
            Angaben: '$99 plus Steuer',
          },
          {
            Punkt: 'macOS',
            Angaben: '$99 plus Steuer, nur Apple Silicon',
          },
          {
            Punkt: 'Bundle',
            Angaben: '$159 plus Steuer für Windows und macOS',
          },
          {
            Punkt: 'Lizenz',
            Angaben: 'Bis zu 6 eigene Rechner; nicht übertragbar',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'Preise vom 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen beschreibt der Hersteller; keine wurde getestet.**',
        ],
        items: [
          '**Eingabemodi.** Echtzeit, Push-to-Talk und automatischer Start.',
          '**Zeichensetzung.** Automatisch oder per gesprochenem Befehl, dazu Prompts zur Steuerung.',
          '**Worttraining.** Version 10 lernt neue Wörter, mit eigenen Vokabularen und Ersetzungen.',
          '**Systemaudio.** Live-Transkription von Mikrofon und Computerton in einen internen Editor.',
          '**Dateien und Untertitel.** Gängige Audioformate, Sprechernamen und Untertitelexport.',
          '**Parakeet V3 auf GPU.** Seit Version 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Daten und Datenschutz',
        content: [
          '**Mit Offline-Erkennung verlassen Stimme und Text laut Hersteller Ihren Rechner nicht.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Datenschutzerklärung der Website betrifft Website und Käufe; das Netzwerkverhalten der App beschreibt sie nicht. Für ergänzte Cloud-APIs gelten die Bedingungen ihrer Anbieter. Kein Datenverkehr wurde untersucht.',
          },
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
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kostenloses quelloffenes Push-to-Talk',
          },
          {
            App: '[VoiceTypr](/de/power-local-llm/voicetypr-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig / AGPL-3.0',
            'Wichtigster Unterschied': 'Einmallizenz mit offenem Quellcode',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Lokal oder Cloud, mit Bezahlplänen',
          },
        ],
        note: 'Keines wurde gegen SpeechPulse getestet; prüfen Sie aktuelle Preise beim jeweiligen Anbieter.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel Grafikspeicher brauchen große Modelle?',
            a: 'Der Hersteller nennt mindestens 4 GB NVIDIA-VRAM für das Modell Multi (large) und bietet einen eingebauten Downloader für die CUDA-Bibliotheken.',
          },
          {
            q: 'Warum tippt es in manche Programme nicht?',
            a: 'Unter Windows läuft es standardmäßig ohne Administratorrechte und kann nicht in als Administrator gestartete Apps tippen, außer Sie starten es ebenso.',
          },
          {
            q: 'Wird Linux unterstützt?',
            a: 'Ein Linux-Download ist nicht gelistet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SpeechPulse bietet viele Diktier- und Transkriptionsfunktionen zum Einmalpreis, mit Offline-Erkennung als Option. Weil es keine Erstattung gibt, testen Sie es auf dem Rechner und in den Programmen, die Sie nutzen, besonders ohne NVIDIA-GPU.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von SpeechPulse](https://speechpulse.com): Funktionen und Firmenanschrift, gelesen am 25. Dezember 2026.',
          '[Updates](https://speechpulse.com/updates/): Versionsdaten, gelesen am 25. Dezember 2026.',
          '[Downloadseite](https://speechpulse.com/download/): Systemanforderungen und Hinweise, gelesen am 25. Dezember 2026.',
          '[Kaufseite](https://speechpulse.com/buy/): Preise und Lizenzbedingungen, gelesen am 25. Dezember 2026.',
          '[Erstattungsrichtlinie](https://speechpulse.com/refunds/): gelesen am 25. Dezember 2026.',
          '[Hilfeseite](https://speechpulse.com/help/): APIs und Modi, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Handy im Test](/de/power-local-llm/handy-review): kostenloses quelloffenes Diktat.',
          '[VoiceTypr im Test](/de/power-local-llm/voicetypr-review): Diktat mit Einmallizenz für Mac und Windows.',
          '[OpenWhispr im Test](/de/power-local-llm/openwhispr-review): lokales und Cloud-Diktat.',
          '[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse : saisie vocale Whisper hors ligne',
    seoTitle: 'SpeechPulse : saisie vocale Whisper hors ligne',
    intro: 'SpeechPulse est un logiciel de saisie vocale propriétaire pour Windows et Mac Apple Silicon, édité par [AVBEAM](https://speechpulse.com), basé au Sri Lanka. Il transcrit avec des modèles Whisper sur votre ordinateur et peut, en option, appeler des services cloud. La version la plus récente est la 10.24.1, l’entrée macOS étant datée du 28 novembre 2026. Cet avis repose sur le site, l’aide et les conditions de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SpeechPulse.',
    metaDescription: 'SpeechPulse est un programme de saisie vocale à prix unique pour Windows et macOS qui tape votre voix dans d’autres apps, avec Whisper hors ligne.',
    twitterDescription: 'SpeechPulse est un programme de saisie vocale à prix unique pour Windows et macOS qui tape votre voix dans d’autres apps, avec Whisper hors ligne.',
    audience: 'Utilisateurs Windows et Mac qui veulent dicter en local et connaître d’abord le matériel requis et les conditions d’achat.',
    readTime: '4 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse avis',
    targetKeywords: [
      'speechpulse avis',
      'speechpulse',
      'speechpulse prix',
      'saisie vocale whisper',
      'dictée hors ligne windows',
      'dictée hors ligne mac',
      'speechpulse remboursement',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse est un logiciel payant qui saisit votre voix dans d’autres applications sous Windows et macOS.** **Les ventes sont définitives : aucun remboursement, réglez donc précision et vitesse sur votre matériel pendant l’essai.**',
    quickAnswerTop: {
      fr: {
        question: 'SpeechPulse fonctionne-t-il hors ligne ?',
        answer: 'Oui avec la reconnaissance hors ligne : l’éditeur dit que voix et texte restent alors sur votre machine. Des API vocales ou de modèles de langage peuvent être ajoutées ; elles envoient les données au fournisseur choisi.',
        bullets: [
          'Windows 10 (1809 ou plus) ou 11, 64 bits ; macOS 13 ou plus récent sur Apple Silicon uniquement.',
          'Prix : $99 hors taxes par plateforme, ou $159 hors taxes pour les deux.',
          'Essai : 30 jours.',
          'L’installateur ne contient que le modèle anglais de base ; les plus grands se téléchargent dans l’app.',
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
        label: 'Avant d’installer SpeechPulse',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SpeechPulse ?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Données et confidentialité',
        anchor: 'privacy',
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
            text: 'SpeechPulse est un logiciel de dictée qui écrit la voix dans n’importe quel champ avec des modèles sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous parlez et les mots apparaissent au curseur, en direct ou après avoir relâché un raccourci.',
          },
        ],
        items: [
          'Suivi : macOS 10.24.1 est daté du 28 novembre 2026, Windows 10.24.1 du 16 novembre 2026.',
          'Modèles : Whisper, avec exécution GPU de Parakeet V3 depuis la 10.24.0.',
          'Fichiers : transcription avec identification des locuteurs et sous-titres SRT ou VTT.',
          'Coût : achat unique sans abonnement, mises à jour présentes et futures incluses.',
          'Éditeur : AVBEAM, Sri Lanka.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni lancé SpeechPulse ; précision et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SpeechPulse',
        content: '**Lisez la politique de remboursement et les notes matérielles avant de payer.**',
        items: [
          'Absent du premier écran : toutes les ventes de logiciels sont définitives et non remboursables, selon la [politique de remboursement](https://speechpulse.com/refunds/).',
          'Matériel : l’éditeur recommande un GPU NVIDIA pour les modèles moyens et grands en direct ; son exemple prend moins de 2 secondes sur une RTX 3060 et 16 secondes sur un CPU Core i5-12400.',
          'Limite connue : les modes temps réel et frappe ne fonctionnent pas actuellement dans le Bloc-notes de Windows 11.',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review) gratuit et open source, [VoiceTypr](/fr/power-local-llm/voicetypr-review) à licence unique.',
          'Apport de cette page : conditions d’achat, notes matérielles et options cloud réunies.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'Qu’est-ce que SpeechPulse ?',
        content: [
          '**SpeechPulse saisit la parole transcrite dans les éditeurs, navigateurs et logiciels bureautiques, en temps réel ou en push-to-talk.** Le site annonce 99 langues et la traduction vers l’anglais.',
          'Des modèles IA optionnels envoient le texte à des modèles de langage ou des API LLM pour la correction, le résumé ou la mise en forme d’e-mails ; l’aide montre comment ajouter des API vocales compatibles OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**SpeechPulse se télécharge sur le site de l’éditeur ; les licences sont vendues via 2Checkout.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[speechpulse.com](https://speechpulse.com)',
          },
          {
            'Élément': 'Téléchargement',
            Détails: '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            'Élément': 'Windows',
            Détails: '$99 hors taxes',
          },
          {
            'Élément': 'macOS',
            Détails: '$99 hors taxes, Apple Silicon uniquement',
          },
          {
            'Élément': 'Pack',
            Détails: '$159 hors taxes pour Windows et macOS',
          },
          {
            'Élément': 'Licence',
            Détails: 'Jusqu’à 6 ordinateurs personnels ; non transférable',
          },
          {
            'Élément': 'Confidentialité',
            Détails: '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'Prix relevés le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Ces fonctions sont décrites par l’éditeur ; aucune n’a été testée.**',
        ],
        items: [
          '**Modes de saisie.** Temps réel, push-to-talk et démarrage automatique.',
          '**Ponctuation.** Automatique ou dictée, avec des prompts pour orienter le résultat.',
          '**Apprentissage de mots.** La version 10 apprend de nouveaux mots, avec vocabulaires et remplacements.',
          '**Audio système.** Transcription en direct du micro et du son de l’ordinateur dans un éditeur interne.',
          '**Fichiers et sous-titres.** Formats audio courants, noms des locuteurs et export de sous-titres.',
          '**Parakeet V3 sur GPU.** Depuis la version 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Données et confidentialité',
        content: [
          '**Avec la reconnaissance hors ligne, l’éditeur dit que voix et texte ne quittent pas votre machine.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La politique de confidentialité porte sur le site et les achats ; elle ne décrit pas le comportement réseau de l’application. Les API cloud ajoutées relèvent de leurs fournisseurs. Aucun trafic n’a été examiné.',
          },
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
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Push-to-talk gratuit et open source',
          },
          {
            Application: '[VoiceTypr](/fr/power-local-llm/voicetypr-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant / AGPL-3.0',
            'Différence principale': 'Licence unique, code public',
          },
          {
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Local ou cloud, offres payantes',
          },
        ],
        note: 'Aucun n’a été testé face à SpeechPulse ; vérifiez les prix sur les sites des éditeurs.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelle mémoire graphique pour les grands modèles ?',
            a: 'L’éditeur indique au moins 4 Go de VRAM NVIDIA pour le modèle Multi (large) et fournit un téléchargeur des bibliothèques CUDA.',
          },
          {
            q: 'Pourquoi ne tape-t-il pas dans certains programmes ?',
            a: 'Sous Windows, il tourne sans droits administrateur par défaut et ne peut pas écrire dans des applis lancées en administrateur, sauf à le lancer de même.',
          },
          {
            q: 'Linux est-il pris en charge ?',
            a: 'Aucun téléchargement Linux n’est listé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpeechPulse offre de nombreuses fonctions de dictée et de transcription pour un paiement unique, avec la reconnaissance hors ligne en option. Comme il n’y a pas de remboursement, essayez-le sur votre ordinateur et dans vos logiciels, surtout sans GPU NVIDIA.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site SpeechPulse](https://speechpulse.com) : fonctions et adresse de l’entreprise, lu le 25 décembre 2026.',
          '[Mises à jour](https://speechpulse.com/updates/) : dates des versions, lu le 25 décembre 2026.',
          '[Page de téléchargement](https://speechpulse.com/download/) : configuration et remarques, lu le 25 décembre 2026.',
          '[Page d’achat](https://speechpulse.com/buy/) : prix et licence, lu le 25 décembre 2026.',
          '[Politique de remboursement](https://speechpulse.com/refunds/) : lu le 25 décembre 2026.',
          '[Page d’aide](https://speechpulse.com/help/) : API et modes, lu le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Handy](/fr/power-local-llm/handy-review) : dictée gratuite et open source.',
          '[Avis VoiceTypr](/fr/power-local-llm/voicetypr-review) : dictée à licence unique sur Mac et Windows.',
          '[Avis OpenWhispr](/fr/power-local-llm/openwhispr-review) : dictée locale et cloud.',
          '[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse: dictado por voz Whisper sin conexión',
    seoTitle: 'SpeechPulse: dictado por voz Whisper sin conexión',
    intro: 'SpeechPulse es un programa de dictado por voz de código cerrado para Windows y Mac con Apple Silicon, de [AVBEAM](https://speechpulse.com), con sede en Sri Lanka. Transcribe con modelos Whisper en tu ordenador y, opcionalmente, puede llamar a servicios en la nube. La versión más reciente es la 10.24.1, y la entrada de macOS es del 28 de noviembre de 2026. Este análisis se basa en la web, la ayuda y las políticas del fabricante, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SpeechPulse.',
    metaDescription: 'SpeechPulse es un programa de dictado por voz de pago único para Windows y macOS que escribe lo que dices en otras apps, con Whisper sin conexión.',
    twitterDescription: 'SpeechPulse es un programa de dictado por voz de pago único para Windows y macOS que escribe lo que dices en otras apps, con Whisper sin conexión.',
    audience: 'Usuarios de Windows y Mac que quieren dictar en local y conocer primero el hardware y las condiciones de compra.',
    readTime: '4 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse análisis',
    targetKeywords: [
      'speechpulse análisis',
      'speechpulse',
      'speechpulse precio',
      'dictado por voz whisper',
      'dictado sin conexión windows',
      'dictado sin conexión mac',
      'speechpulse reembolso',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse es un programa de pago que escribe tu voz en otras aplicaciones en Windows y macOS.** **Las ventas son definitivas: no hay reembolsos, así que comprueba precisión y velocidad en tu equipo durante la prueba.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona SpeechPulse sin conexión?',
        answer: 'Sí con el reconocimiento sin conexión: el fabricante dice que entonces voz y texto se quedan en tu equipo. Se pueden añadir API de voz o de modelos de lenguaje, que envían datos al proveedor que elijas.',
        bullets: [
          'Windows 10 (1809 o posterior) u 11 de 64 bits; macOS 13 o posterior solo en Apple Silicon.',
          'Precio: $99 más impuestos por plataforma, o $159 más impuestos por las dos.',
          'Prueba: 30 días.',
          'El instalador solo trae el modelo base en inglés; los mayores se descargan en la app.',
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
        label: 'Antes de instalar SpeechPulse',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SpeechPulse?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Datos y privacidad',
        anchor: 'privacy',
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
            text: 'SpeechPulse es software de dictado que escribe la voz en cualquier campo usando modelos en tu ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Hablas y las palabras aparecen en el cursor, en directo o al soltar un atajo.',
          },
        ],
        items: [
          'Mantenimiento: macOS 10.24.1 es del 28 de noviembre de 2026 y Windows 10.24.1 del 16 de noviembre de 2026.',
          'Modelos: Whisper, con ejecución en GPU de Parakeet V3 desde la 10.24.0.',
          'Archivos: transcripción con separación de hablantes y subtítulos SRT o VTT.',
          'Coste: compra única sin suscripción, con actualizaciones actuales y futuras.',
          'Fabricante: AVBEAM, Sri Lanka.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado SpeechPulse; no se valoran precisión ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SpeechPulse',
        content: '**Lee la política de reembolso y las notas de hardware antes de pagar.**',
        items: [
          'No está en la primera pantalla: todas las ventas de software son definitivas y no reembolsables, según la [política de reembolso](https://speechpulse.com/refunds/).',
          'Hardware: el fabricante recomienda una GPU NVIDIA para modelos medianos y grandes en directo; su ejemplo tarda menos de 2 segundos en una RTX 3060 y 16 segundos en una CPU Core i5-12400.',
          'Límite conocido: los modos en tiempo real y de tecleo no funcionan ahora en el Bloc de notas de Windows 11.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review) gratis y de código abierto, [VoiceTypr](/es/power-local-llm/voicetypr-review) con licencia única.',
          'Qué aporta esta página: condiciones de compra, notas de hardware y opciones en la nube juntas.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: '¿Qué es SpeechPulse?',
        content: [
          '**SpeechPulse escribe la voz transcrita en editores, navegadores y programas de oficina, en tiempo real o con pulsar para hablar.** La web anuncia 99 idiomas y traducción al inglés.',
          'Unas plantillas de IA opcionales envían texto a modelos de lenguaje o API LLM para corregir, resumir o dar formato a correos; la ayuda muestra cómo añadir API de voz compatibles con OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**SpeechPulse se descarga de la web del fabricante; las licencias se venden a través de 2Checkout.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Web',
            Detalles: '[speechpulse.com](https://speechpulse.com)',
          },
          {
            Elemento: 'Descarga',
            Detalles: '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            Elemento: 'Windows',
            Detalles: '$99 más impuestos',
          },
          {
            Elemento: 'macOS',
            Detalles: '$99 más impuestos, solo Apple Silicon',
          },
          {
            Elemento: 'Paquete',
            Detalles: '$159 más impuestos para Windows y macOS',
          },
          {
            Elemento: 'Licencia',
            Detalles: 'Hasta 6 equipos propios; no transferible',
          },
          {
            Elemento: 'Privacidad',
            Detalles: '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'Precios del 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Estas funciones las describe el fabricante; ninguna se ha probado.**',
        ],
        items: [
          '**Modos de entrada.** Tiempo real, pulsar para hablar e inicio automático.',
          '**Puntuación.** Automática o dictada, con prompts para orientar el resultado.',
          '**Aprendizaje de palabras.** La versión 10 aprende palabras nuevas, con vocabularios y sustituciones.',
          '**Audio del sistema.** Transcripción en directo del micrófono y del sonido del equipo en un editor interno.',
          '**Archivos y subtítulos.** Formatos habituales, nombres de hablantes y exportación de subtítulos.',
          '**Parakeet V3 en GPU.** Desde la versión 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datos y privacidad',
        content: [
          '**Con reconocimiento sin conexión, el fabricante dice que voz y texto no salen de tu equipo.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La política de privacidad cubre la web y las compras; no describe el comportamiento de red de la app. Las API en la nube que añadas se rigen por sus proveedores. No se examinó tráfico.',
          },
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
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Pulsar para hablar gratis y abierto',
          },
          {
            App: '[VoiceTypr](/es/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago / AGPL-3.0',
            'Diferencia principal': 'Licencia única con código público',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Local o en la nube, con planes de pago',
          },
        ],
        note: 'Ninguno se ha probado frente a SpeechPulse; revisa los precios en la web de cada uno.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánta memoria gráfica necesitan los modelos grandes?',
            a: 'El fabricante indica al menos 4 GB de VRAM NVIDIA para el modelo Multi (large) y ofrece un descargador de las bibliotecas CUDA.',
          },
          {
            q: '¿Por qué no escribe en algunos programas?',
            a: 'En Windows se ejecuta sin permisos de administrador y no puede escribir en apps abiertas como administrador, salvo que lo abras igual.',
          },
          {
            q: '¿Hay versión para Linux?',
            a: 'No aparece ninguna descarga para Linux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SpeechPulse reúne muchas funciones de dictado y transcripción por un pago único, con reconocimiento sin conexión opcional. Como no hay reembolsos, pruébalo en tu equipo y en tus programas, sobre todo si no tienes GPU NVIDIA.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de SpeechPulse](https://speechpulse.com): funciones y dirección de la empresa, leído el 25 de diciembre de 2026.',
          '[Actualizaciones](https://speechpulse.com/updates/): fechas de versiones, leído el 25 de diciembre de 2026.',
          '[Página de descarga](https://speechpulse.com/download/): requisitos y notas, leído el 25 de diciembre de 2026.',
          '[Página de compra](https://speechpulse.com/buy/): precios y licencia, leído el 25 de diciembre de 2026.',
          '[Política de reembolso](https://speechpulse.com/refunds/): leído el 25 de diciembre de 2026.',
          '[Página de ayuda](https://speechpulse.com/help/): API y modos, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Handy](/es/power-local-llm/handy-review): dictado gratuito y abierto.',
          '[Análisis de VoiceTypr](/es/power-local-llm/voicetypr-review): dictado con licencia única en Mac y Windows.',
          '[Análisis de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado local y en la nube.',
          '[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse: digitação por voz Whisper offline',
    seoTitle: 'SpeechPulse: digitação por voz Whisper offline',
    intro: 'O SpeechPulse é um programa de digitação por voz de código fechado para Windows e Macs com Apple Silicon, da [AVBEAM](https://speechpulse.com), do Sri Lanka. Ele transcreve com modelos Whisper no seu computador e pode, opcionalmente, usar serviços na nuvem. A versão mais recente é a 10.24.1, com a entrada de macOS datada de 28 de novembro de 2026. Esta análise se baseia no site, na ajuda e nas políticas do desenvolvedor, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o SpeechPulse.',
    metaDescription: 'SpeechPulse é um programa de digitação por voz de preço único para Windows e macOS que digita sua fala em outros apps, com reconhecimento Whisper offline.',
    twitterDescription: 'SpeechPulse é um programa de digitação por voz de preço único para Windows e macOS que digita sua fala em outros apps, com reconhecimento Whisper offline.',
    audience: 'Usuários de Windows e Mac que querem ditar localmente e saber antes o hardware necessário e as condições de compra.',
    readTime: '4 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse análise',
    targetKeywords: [
      'speechpulse análise',
      'speechpulse',
      'speechpulse preço',
      'digitação por voz whisper',
      'ditado offline windows',
      'ditado offline mac',
      'speechpulse reembolso',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O SpeechPulse é um programa pago que digita sua fala em outros aplicativos no Windows e no macOS.** **As vendas são definitivas: não há reembolso, então confirme precisão e velocidade no seu hardware durante o teste.**',
    quickAnswerTop: {
      pt: {
        question: 'O SpeechPulse funciona offline?',
        answer: 'Sim, com o reconhecimento offline: o desenvolvedor diz que voz e texto ficam no seu computador. É possível adicionar APIs de voz ou de modelos de linguagem, que enviam dados ao provedor escolhido.',
        bullets: [
          'Windows 10 (1809 ou mais recente) ou 11 de 64 bits; macOS 13 ou mais recente só em Apple Silicon.',
          'Preço: $99 mais impostos por plataforma, ou $159 mais impostos pelas duas.',
          'Teste: 30 dias.',
          'O instalador traz apenas o modelo base em inglês; os maiores são baixados no app.',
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
        label: 'Antes de instalar o SpeechPulse',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SpeechPulse?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Dados e privacidade',
        anchor: 'privacy',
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
            text: 'O SpeechPulse é um software de ditado que escreve a fala em qualquer campo usando modelos no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você fala e as palavras aparecem no cursor, ao vivo ou depois de soltar um atalho.',
          },
        ],
        items: [
          'Manutenção: o macOS 10.24.1 é de 28 de novembro de 2026 e o Windows 10.24.1 de 16 de novembro de 2026.',
          'Modelos: Whisper, com execução em GPU do Parakeet V3 desde a 10.24.0.',
          'Arquivos: transcrição com identificação de falantes e legendas SRT ou VTT.',
          'Custo: compra única sem assinatura, com atualizações atuais e futuras.',
          'Desenvolvedor: AVBEAM, Sri Lanka.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem executou o SpeechPulse; precisão e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SpeechPulse',
        content: '**Leia a política de reembolso e as notas de hardware antes de pagar.**',
        items: [
          'Não está na primeira tela: todas as vendas de software são definitivas e sem reembolso, segundo a [política de reembolso](https://speechpulse.com/refunds/).',
          'Hardware: o desenvolvedor recomenda uma GPU NVIDIA para modelos médios e grandes ao vivo; o exemplo dele leva menos de 2 segundos em uma RTX 3060 e 16 segundos em uma CPU Core i5-12400.',
          'Limite conhecido: os modos em tempo real e de digitação não funcionam hoje no Bloco de Notas do Windows 11.',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review) gratuito e de código aberto, [VoiceTypr](/pt/power-local-llm/voicetypr-review) com licença única.',
          'O que esta página acrescenta: condições de compra, notas de hardware e opções de nuvem juntas.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'O que é o SpeechPulse?',
        content: [
          '**O SpeechPulse digita a fala transcrita em editores, navegadores e programas de escritório, em tempo real ou com apertar para falar.** O site anuncia 99 idiomas e tradução para o inglês.',
          'Modelos de IA opcionais enviam o texto a modelos de linguagem ou APIs de LLM para corrigir, resumir ou formatar e-mails; a ajuda mostra como adicionar APIs de voz compatíveis com a OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O SpeechPulse é baixado no site do desenvolvedor; as licenças são vendidas pela 2Checkout.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[speechpulse.com](https://speechpulse.com)',
          },
          {
            Item: 'Download',
            Detalhes: '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            Item: 'Windows',
            Detalhes: '$99 mais impostos',
          },
          {
            Item: 'macOS',
            Detalhes: '$99 mais impostos, só Apple Silicon',
          },
          {
            Item: 'Pacote',
            Detalhes: '$159 mais impostos para Windows e macOS',
          },
          {
            Item: 'Licença',
            Detalhes: 'Até 6 computadores próprios; intransferível',
          },
          {
            Item: 'Privacidade',
            Detalhes: '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'Preços de 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Estes recursos são descritos pelo desenvolvedor; nenhum foi testado.**',
        ],
        items: [
          '**Modos de entrada.** Tempo real, apertar para falar e início automático.',
          '**Pontuação.** Automática ou ditada, com prompts para orientar o resultado.',
          '**Aprendizado de palavras.** A versão 10 aprende palavras novas, com vocabulários e substituições.',
          '**Áudio do sistema.** Transcrição ao vivo do microfone e do som do computador em um editor interno.',
          '**Arquivos e legendas.** Formatos comuns, nomes de falantes e exportação de legendas.',
          '**Parakeet V3 na GPU.** Desde a versão 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dados e privacidade',
        content: [
          '**Com reconhecimento offline, o desenvolvedor diz que voz e texto não saem do seu computador.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A política de privacidade cobre o site e as compras; não descreve o comportamento de rede do app. As APIs na nuvem que você adicionar seguem as regras dos provedores. Nenhum tráfego foi examinado.',
          },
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
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Apertar para falar grátis e aberto',
          },
          {
            App: '[VoiceTypr](/pt/power-local-llm/voicetypr-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago / AGPL-3.0',
            'Principal diferença': 'Licença única com código público',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Local ou nuvem, com planos pagos',
          },
        ],
        note: 'Nenhum foi testado contra o SpeechPulse; confira os preços no site de cada um.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanta memória de vídeo os modelos grandes exigem?',
            a: 'O desenvolvedor informa no mínimo 4 GB de VRAM NVIDIA para o modelo Multi (large) e oferece um baixador das bibliotecas CUDA.',
          },
          {
            q: 'Por que ele não digita em alguns programas?',
            a: 'No Windows ele roda sem direitos de administrador e não consegue digitar em apps abertos como administrador, a não ser que seja aberto assim também.',
          },
          {
            q: 'Há suporte a Linux?',
            a: 'Nenhum download para Linux é listado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SpeechPulse reúne muitas funções de ditado e transcrição por um pagamento único, com reconhecimento offline opcional. Como não há reembolso, teste no seu computador e nos programas que usa, principalmente sem GPU NVIDIA.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do SpeechPulse](https://speechpulse.com): recursos e endereço da empresa, lido em 25 de dezembro de 2026.',
          '[Atualizações](https://speechpulse.com/updates/): datas das versões, lido em 25 de dezembro de 2026.',
          '[Página de download](https://speechpulse.com/download/): requisitos e observações, lido em 25 de dezembro de 2026.',
          '[Página de compra](https://speechpulse.com/buy/): preços e licença, lido em 25 de dezembro de 2026.',
          '[Política de reembolso](https://speechpulse.com/refunds/): lido em 25 de dezembro de 2026.',
          '[Página de ajuda](https://speechpulse.com/help/): APIs e modos, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Handy](/pt/power-local-llm/handy-review): ditado grátis e de código aberto.',
          '[Análise do VoiceTypr](/pt/power-local-llm/voicetypr-review): ditado com licença única no Mac e no Windows.',
          '[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado local e na nuvem.',
          '[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse：オフラインWhisper音声入力',
    seoTitle: 'SpeechPulse：オフラインWhisper音声入力',
    intro: 'SpeechPulseは、スリランカの[AVBEAM](https://speechpulse.com)が提供する、WindowsとApple Silicon Mac向けのクローズドソース音声入力ソフトです。自分のコンピューター上のWhisperモデルで文字起こしし、任意でクラウドサービスも利用できます。最新版は10.24.1で、macOS版の記載日は2026年11月28日です。このレビューは2026年12月25日に確認した公式サイト、ヘルプ、各ポリシーに基づき、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'SpeechPulseは買い切り型の音声入力ソフトで、WindowsとmacOSの他のアプリに話した内容を入力します。オフラインのWhisper認識に対応します。',
    twitterDescription: 'SpeechPulseは買い切り型の音声入力ソフトで、WindowsとmacOSの他のアプリに話した内容を入力します。オフラインのWhisper認識に対応します。',
    audience: 'ローカルで音声入力をしたいWindows・Mac利用者で、必要なハードウェアと購入条件を先に知りたい方。',
    readTime: '4分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse レビュー',
    targetKeywords: [
      'speechpulse レビュー',
      'speechpulse',
      'speechpulse 価格',
      'whisper 音声入力',
      'windows オフライン 音声入力',
      'mac オフライン 音声入力',
      'speechpulse 返金',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulseは、WindowsとmacOSで他のアプリに音声を入力する有料ソフトです。** **販売は確定で返金はありません。精度と速度は試用期間中に自分の環境で確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'SpeechPulseはオフラインで使えますか？',
        answer: 'オフライン認識を使えば使えます。開発元は、その場合は音声と文字データが端末外に出ないと説明しています。クラウドの音声APIや言語モデルAPIを追加すると、選んだ事業者にデータが送られます。',
        bullets: [
          'Windows 10（1809以降）／11の64bit、macOSは13以降のApple Siliconのみ。',
          '価格：1プラットフォーム$99（税別）、両方で$159（税別）。',
          '試用期間：30日。',
          'インストーラーは英語の基本モデルのみで、大きなモデルはアプリ内で取得します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'SpeechPulseをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SpeechPulseとは？',
        anchor: 'what-is-speechpulse',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: 'データとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替候補',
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
          {
            type: 'one-sentence',
            text: 'SpeechPulseは、端末内のモデルを使って任意の入力欄に音声を書き込むデスクトップ音声入力ソフトです。',
          },
          {
            type: 'plain-terms',
            text: '話すと、リアルタイムまたはショートカットを離した後に、カーソル位置に文字が現れます。',
          },
        ],
        items: [
          '更新状況：macOS版10.24.1は2026年11月28日付、Windows版10.24.1は2026年11月16日付です。',
          'モデル：Whisper。10.24.0でParakeet V3のGPU実行に対応。',
          'ファイル：話者分離付きの文字起こしと、SRT／VTT字幕。',
          '費用：定期購読ではない買い切りで、今後の更新も含みます。',
          '開発元：AVBEAM（スリランカ）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはSpeechPulseをインストールも実行もしておらず、精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpeechPulseをインストールする前に',
        content: '**支払い前に、返金方針とモデルに必要なハードウェアを確認してください。**',
        items: [
          '最初の画面にない点：[返金ポリシー](https://speechpulse.com/refunds/)によると、ソフトの販売はすべて確定で返金されません。',
          'ハードウェア：開発元は中・大モデルのリアルタイム利用にNVIDIA GPUを推奨しています。例ではRTX 3060で2秒未満、Core i5-12400のCPUで16秒です。',
          '既知の制限：リアルタイムモードとタイプモードは、現在Windows 11のメモ帳では動きません。',
          '代替：無料のオープンソースなら[Handy](/ja/power-local-llm/handy-review)、買い切りなら[VoiceTypr](/ja/power-local-llm/voicetypr-review)。',
          'このページの役割：購入条件、ハードウェア、クラウド機能をまとめています。',
        ],
        note: '2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'SpeechPulseとは？',
        content: [
          '**SpeechPulseは、エディター、ブラウザー、オフィスソフトに、リアルタイムまたはプッシュトゥトークで文字を入力します。** サイトは99言語の文字起こしと英語への翻訳をうたっています。',
          '任意のAIテンプレートは、文法修正や要約、メール整形のために言語モデルやLLM APIへ文章を送ります。ヘルプにはOpenAI互換の音声APIの追加方法があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**SpeechPulseは開発元サイトからダウンロードし、ライセンスは2Checkoutで購入します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[speechpulse.com](https://speechpulse.com)',
          },
          {
            '項目': 'ダウンロード',
            '内容': '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            '項目': 'Windows',
            '内容': '$99（税別）',
          },
          {
            '項目': 'macOS',
            '内容': '$99（税別）、Apple Siliconのみ',
          },
          {
            '項目': 'セット',
            '内容': 'WindowsとmacOSで$159（税別）',
          },
          {
            '項目': 'ライセンス',
            '内容': '自分用に最大6台。譲渡不可',
          },
          {
            '項目': 'プライバシー',
            '内容': '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: '2026年12月25日時点の価格です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下は開発元の説明で、いずれも未検証です。**',
        ],
        items: [
          '**入力モード。** リアルタイム、プッシュトゥトーク、自動開始。',
          '**句読点。** 自動または音声コマンド。プロンプトで出力を調整できます。',
          '**単語の学習。** バージョン10は新しい単語を学習でき、独自語彙や置換も使えます。',
          '**システム音声。** マイクとPCの音声を内蔵エディターにリアルタイム文字起こし。',
          '**ファイルと字幕。** 一般的な音声形式、話者名、字幕の書き出し。',
          '**GPUのParakeet V3。** 10.24.0から対応。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データとプライバシー',
        content: [
          '**開発元は、オフライン認識なら音声と文章が端末外に出ないと説明しています。**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'サイトのプライバシーポリシーはサイトと購入が対象で、アプリの通信は説明していません。追加したクラウドAPIは各事業者の規約に従います。通信は調べていません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '無料のオープンソース音声入力',
          },
          {
            'アプリ': '[VoiceTypr](/ja/power-local-llm/voicetypr-review)',
            '対応環境': 'Mac、Windows',
            '価格／ライセンス': '有料／AGPL-3.0',
            '主な違い': '買い切りでソース公開',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応環境': 'Mac、Windows、Linux、iOS',
            '価格／ライセンス': 'フリーミアム／MIT',
            '主な違い': 'ローカルかクラウド、有料プランあり',
          },
        ],
        note: 'いずれもSpeechPulseとの比較テストはしていません。最新価格は各公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '大きなモデルに必要なグラフィックメモリは？',
            a: '開発元はMulti (large)モデルにNVIDIAのVRAM 4 GB以上が必要とし、CUDAライブラリのダウンローダーを内蔵しています。',
          },
          {
            q: '一部のソフトに入力できないのはなぜ？',
            a: 'Windowsでは既定で管理者権限なしで動くため、管理者として起動したアプリには入力できません。同じく管理者で実行すれば入力できます。',
          },
          {
            q: 'Linuxに対応していますか？',
            a: 'Linux版のダウンロードは掲載されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'SpeechPulseは、多くの音声入力・文字起こし機能を買い切りで提供し、オフライン認識も選べます。返金がないため、特にNVIDIA GPUがない場合は、実際に使うPCとソフトで試用してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[SpeechPulse公式サイト](https://speechpulse.com) — 機能と所在地。2026年12月25日確認。',
          '[更新履歴](https://speechpulse.com/updates/) — 版の日付。2026年12月25日確認。',
          '[ダウンロードページ](https://speechpulse.com/download/) — 必要環境と注意点。2026年12月25日確認。',
          '[購入ページ](https://speechpulse.com/buy/) — 価格とライセンス。2026年12月25日確認。',
          '[返金ポリシー](https://speechpulse.com/refunds/) — 2026年12月25日確認。',
          '[ヘルプ](https://speechpulse.com/help/) — APIとモード。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handyレビュー](/ja/power-local-llm/handy-review) — 無料オープンソースの音声入力。',
          '[VoiceTyprレビュー](/ja/power-local-llm/voicetypr-review) — MacとWindowsの買い切り音声入力。',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review) — ローカルとクラウドの音声入力。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse：离线 Whisper 语音输入',
    seoTitle: 'SpeechPulse：离线 Whisper 语音输入',
    intro: 'SpeechPulse 是斯里兰卡 [AVBEAM](https://speechpulse.com) 推出的闭源语音输入软件，支持 Windows 和 Apple Silicon Mac。它用本机上的 Whisper 模型转写，也可选择调用云端服务。最新版本为 10.24.1，macOS 版记录日期为 2026 年 11 月 28 日。本文依据 2026 年 12 月 25 日读取的官网、帮助页和政策，PromptQuorum 未安装或测试 SpeechPulse。',
    metaDescription: 'SpeechPulse 是一次性付费的语音输入程序，可把语音输入到 Windows 和 macOS 的其他应用，支持离线 Whisper 识别。',
    twitterDescription: 'SpeechPulse 是一次性付费的语音输入程序，可把语音输入到 Windows 和 macOS 的其他应用，支持离线 Whisper 识别。',
    audience: '想在本地语音输入、需要先了解硬件要求和购买条件的 Windows 与 Mac 用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse 评测',
    targetKeywords: [
      'speechpulse 评测',
      'speechpulse',
      'speechpulse 价格',
      'whisper 语音输入',
      'windows 离线听写',
      'mac 离线听写',
      'speechpulse 退款',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse 是一款付费软件，在 Windows 和 macOS 上把你说的话输入到其他应用中。** **售出不退：开发者不提供软件退款，请在试用期内用自己的硬件确认准确率和速度。**',
    quickAnswerTop: {
      zh: {
        question: 'SpeechPulse 能离线使用吗？',
        answer: '使用离线识别时可以：开发者称此时语音和文字不会离开你的电脑。也可添加云端语音或语言模型 API，数据会发送给你选择的服务商。',
        bullets: [
          'Windows 10（1809 及以上）或 11 的 64 位系统；macOS 13 及以上且仅限 Apple Silicon。',
          '价格：单平台 $99（不含税），两个平台 $159（不含税）。',
          '试用期：30 天。',
          '安装包只含英文基础模型，更大的模型在应用内下载。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 SpeechPulse 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 SpeechPulse？',
        anchor: 'what-is-speechpulse',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据与隐私',
        anchor: 'privacy',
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
            text: 'SpeechPulse 是用本机模型把语音写入任意输入框的桌面听写软件。',
          },
          {
            type: 'plain-terms',
            text: '开口说话，文字就实时或在松开快捷键后出现在光标处。',
          },
        ],
        items: [
          '维护情况：macOS 版 10.24.1 日期为 2026 年 11 月 28 日，Windows 版 10.24.1 为 2026 年 11 月 16 日。',
          '模型：Whisper；10.24.0 起支持在 GPU 上运行 Parakeet V3。',
          '文件：带说话人区分的转写，以及 SRT 或 VTT 字幕。',
          '费用：一次性购买而非订阅，包含现有和将来的更新。',
          '开发者：AVBEAM，斯里兰卡。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行 SpeechPulse，未评价准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SpeechPulse 之前',
        content: '**付款前请阅读退款政策和模型硬件说明。**',
        items: [
          '首屏未提及：据[退款政策](https://speechpulse.com/refunds/)，所有软件销售一经完成不予退款。',
          '硬件：开发者建议中大型模型实时听写使用 NVIDIA 显卡；其示例在 RTX 3060 上不到 2 秒，在 Core i5-12400 CPU 上需 16 秒。',
          '已知限制：实时模式和打字模式目前无法用于 Windows 11 记事本。',
          '替代方案：免费开源可看 [Handy](/zh/power-local-llm/handy-review)，一次性授权可看 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。',
          '本页补充：把购买条件、硬件说明和云端选项放在一起。',
        ],
        note: '读取日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: '什么是 SpeechPulse？',
        content: [
          '**SpeechPulse 把转写文字输入到编辑器、浏览器和办公软件中，支持实时或按键说话。** 官网称支持 99 种语言的转写并可翻译成英文。',
          '可选的 AI 模板会把文本发送给语言模型或 LLM API，用于语法纠正、摘要或邮件排版；帮助页说明如何添加兼容 OpenAI 的语音 API。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        itemHeadings: true,
        content: [
          '**SpeechPulse 从开发者官网下载，授权通过 2Checkout 购买。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[speechpulse.com](https://speechpulse.com)',
          },
          {
            '项目': '下载',
            '说明': '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            '项目': 'Windows',
            '说明': '$99（不含税）',
          },
          {
            '项目': 'macOS',
            '说明': '$99（不含税），仅 Apple Silicon',
          },
          {
            '项目': '套装',
            '说明': 'Windows 与 macOS 合计 $159（不含税）',
          },
          {
            '项目': '授权',
            '说明': '本人最多 6 台电脑使用，不可转让',
          },
          {
            '项目': '隐私政策',
            '说明': '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: '价格为 2026 年 12 月 25 日所示。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下功能为开发者的说明，均未经测试。**',
        ],
        items: [
          '**输入方式。** 实时、按键说话和自动开始。',
          '**标点。** 自动或语音命令，并可用提示词调整输出。',
          '**词语训练。** 版本 10 可学习新词，支持自定义词汇和替换规则。',
          '**系统音频。** 将麦克风和电脑声音实时转写到内置编辑器。',
          '**文件与字幕。** 常见音频格式、说话人姓名和字幕导出。',
          '**GPU 版 Parakeet V3。** 10.24.0 起支持。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据与隐私',
        content: [
          '**开发者称使用离线识别时，语音和文字不会离开你的电脑。**',
        ],
        callouts: [
          {
            type: 'note',
            text: '官网隐私政策针对网站和购买，未描述应用的联网行为。你添加的云端 API 受各服务商条款约束。本文未检查流量。',
          },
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
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '免费开源的按键听写',
          },
          {
            '应用': '[VoiceTypr](/zh/power-local-llm/voicetypr-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '付费 / AGPL-3.0',
            '主要区别': '一次性授权且源码公开',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac、Windows、Linux、iOS',
            '价格 / 许可': '免费增值 / MIT',
            '主要区别': '本地或云端，含付费套餐',
          },
        ],
        note: '均未与 SpeechPulse 做过对比测试；价格请查看各自官网。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '大模型需要多少显存？',
            a: '开发者称 Multi (large) 模型至少需要 4 GB NVIDIA 显存，并内置 CUDA 库下载器。',
          },
          {
            q: '为什么有些程序里无法输入？',
            a: 'Windows 上默认以非管理员方式运行，无法向以管理员身份启动的应用输入；同样以管理员运行即可。',
          },
          {
            q: '支持 Linux 吗？',
            a: '没有列出 Linux 下载。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SpeechPulse 以一次性价格提供丰富的听写和转写功能，并可选离线识别。由于不退款，请在实际使用的电脑和软件上试用，尤其是没有 NVIDIA 显卡时。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[SpeechPulse 官网](https://speechpulse.com)：功能与公司地址，2026 年 12 月 25 日读取。',
          '[更新记录](https://speechpulse.com/updates/)：版本日期，2026 年 12 月 25 日读取。',
          '[下载页](https://speechpulse.com/download/)：系统要求与说明，2026 年 12 月 25 日读取。',
          '[购买页](https://speechpulse.com/buy/)：价格与授权，2026 年 12 月 25 日读取。',
          '[退款政策](https://speechpulse.com/refunds/)：2026 年 12 月 25 日读取。',
          '[帮助页](https://speechpulse.com/help/)：API 与模式，2026 年 12 月 25 日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Handy 评测](/zh/power-local-llm/handy-review)：免费开源听写。',
          '[VoiceTypr 评测](/zh/power-local-llm/voicetypr-review)：Mac 和 Windows 的一次性授权听写。',
          '[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)：本地与云端听写。',
          '[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse: كتابة صوتية بـ Whisper دون إنترنت',
    seoTitle: 'SpeechPulse: كتابة صوتية بـ Whisper دون إنترنت',
    intro: 'SpeechPulse برنامج كتابة بالصوت مغلق المصدر لنظام Windows وأجهزة Mac بمعالجات Apple Silicon من شركة [AVBEAM](https://speechpulse.com) في سريلانكا. يحوّل الكلام إلى نص بنماذج Whisper على جهازك، ويمكنه اختياريًا استدعاء خدمات سحابية. أحدث إصدار هو 10.24.1، وقيد macOS مؤرخ في 28 نوفمبر 2026. تستند هذه المراجعة إلى موقع المطوّر وصفحة المساعدة والسياسات التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'SpeechPulse برنامج كتابة صوتية بسعر لمرة واحدة لويندوز وmacOS يكتب كلامك في تطبيقات أخرى، مع تعرّف Whisper دون إنترنت.',
    twitterDescription: 'SpeechPulse برنامج كتابة صوتية بسعر لمرة واحدة لويندوز وmacOS يكتب كلامك في تطبيقات أخرى، مع تعرّف Whisper دون إنترنت.',
    audience: 'مستخدمو Windows وMac الراغبون في الإملاء محليًا ومعرفة متطلبات العتاد وشروط الشراء أولًا.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SpeechPulse',
    targetKeywords: [
      'مراجعة SpeechPulse',
      'SpeechPulse',
      'سعر SpeechPulse',
      'الكتابة بالصوت Whisper',
      'إملاء دون اتصال Windows',
      'إملاء دون اتصال Mac',
      'استرداد SpeechPulse',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse برنامج مدفوع يكتب كلامك داخل التطبيقات الأخرى على Windows وmacOS.** **البيع نهائي ولا يُسترد ثمن البرنامج، لذا تحقق من الدقة والسرعة على جهازك خلال التجربة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل SpeechPulse دون اتصال؟',
        answer: 'نعم مع التعرف دون اتصال: يقول المطوّر إن الصوت والنص يبقيان على جهازك حينها. ويمكن إضافة واجهات سحابية للصوت أو النماذج اللغوية ترسل البيانات إلى المزوّد الذي تختاره.',
        bullets: [
          'Windows 10 (1809 فأحدث) أو 11 بنظام 64 بت، وmacOS 13 فأحدث على Apple Silicon فقط.',
          'السعر: ‏$99 دون الضريبة لكل منصة، أو $159 دون الضريبة للاثنتين.',
          'مدة التجربة: 30 يومًا.',
          'يحتوي المثبّت على النموذج الإنجليزي الأساسي فقط، وتُنزّل النماذج الأكبر داخل التطبيق.',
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
        label: 'قبل تثبيت SpeechPulse',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SpeechPulse؟',
        anchor: 'what-is-speechpulse',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'SpeechPulse برنامج إملاء مكتبي يكتب الكلام في أي حقل إدخال بنماذج على جهازك.',
          },
          {
            type: 'plain-terms',
            text: 'تتكلم فتظهر الكلمات عند المؤشر مباشرة أو بعد إفلات اختصار.',
          },
        ],
        items: [
          'الصيانة: إصدار macOS 10.24.1 مؤرخ في 28 نوفمبر 2026، وWindows 10.24.1 في 16 نوفمبر 2026.',
          'النماذج: Whisper، مع تشغيل Parakeet V3 على المعالج الرسومي منذ 10.24.0.',
          'الملفات: تفريغ مع تمييز المتحدثين وترجمات بصيغة SRT أو VTT.',
          'التكلفة: شراء لمرة واحدة دون اشتراك يشمل التحديثات الحالية والمقبلة.',
          'المطوّر: AVBEAM في سريلانكا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج SpeechPulse ولم تشغّله، ولا تقيّم الدقة أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SpeechPulse',
        content: '**اقرأ سياسة الاسترداد وملاحظات عتاد النماذج قبل الدفع.**',
        items: [
          'ما لا يظهر في الشاشة الأولى: كل مبيعات البرامج نهائية وغير قابلة للاسترداد وفق [سياسة الاسترداد](https://speechpulse.com/refunds/).',
          'العتاد: ينصح المطوّر ببطاقة NVIDIA للنماذج المتوسطة والكبيرة أثناء الإملاء المباشر، ويستغرق مثاله أقل من ثانيتين على RTX 3060 و16 ثانية على معالج Core i5-12400.',
          'حد معروف: وضعا الوقت الفعلي والكتابة لا يعملان حاليًا في المفكرة على Windows 11.',
          'بدائل: [Handy](/ar/power-local-llm/handy-review) المجاني مفتوح المصدر، و[VoiceTypr](/ar/power-local-llm/voicetypr-review) برخصة لمرة واحدة.',
          'ما تضيفه هذه الصفحة: شروط الشراء وملاحظات العتاد والخيارات السحابية معًا.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'ما هو SpeechPulse؟',
        content: [
          '**يكتب SpeechPulse الكلام المحوَّل في المحررات والمتصفحات وبرامج المكتب فوريًا أو بالضغط للتحدث.** ويعلن الموقع دعم 99 لغة مع الترجمة إلى الإنجليزية.',
          'ترسل قوالب ذكاء اصطناعي اختيارية النص إلى نماذج لغوية أو واجهات LLM للتصحيح أو التلخيص أو تنسيق البريد، وتشرح المساعدة إضافة واجهات صوت متوافقة مع OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُنزَّل SpeechPulse من موقع المطوّر، وتُباع التراخيص عبر 2Checkout.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[speechpulse.com](https://speechpulse.com)',
          },
          {
            'البند': 'التنزيل',
            'التفاصيل': '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            'البند': 'Windows',
            'التفاصيل': '$99 دون الضريبة',
          },
          {
            'البند': 'macOS',
            'التفاصيل': '$99 دون الضريبة، Apple Silicon فقط',
          },
          {
            'البند': 'الحزمة',
            'التفاصيل': '$159 دون الضريبة لـ Windows وmacOS',
          },
          {
            'البند': 'الترخيص',
            'التفاصيل': 'حتى 6 أجهزة لاستخدامك الخاص، غير قابل للنقل',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: 'الأسعار كما ظهرت في 25 ديسمبر 2026.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه الوظائف وفق وصف المطوّر، ولم يُختبر أي منها.**',
        ],
        items: [
          '**أوضاع الإدخال.** وقت فعلي، وضغط للتحدث، وبدء تلقائي.',
          '**الترقيم.** تلقائي أو بأوامر منطوقة، مع مطالبات لتوجيه الناتج.',
          '**تدريب الكلمات.** يتعلم الإصدار 10 كلمات جديدة مع مفردات مخصصة وقواعد استبدال.',
          '**صوت النظام.** تفريغ مباشر للميكروفون وصوت الحاسوب في محرر داخلي.',
          '**ملفات وترجمات.** صيغ صوت شائعة وأسماء المتحدثين وتصدير الترجمة.',
          '**Parakeet V3 على المعالج الرسومي.** منذ الإصدار 10.24.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'البيانات والخصوصية',
        content: [
          '**يقول المطوّر إن الصوت والنص لا يغادران جهازك عند التعرف دون اتصال.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تخص سياسة الخصوصية الموقع والمشتريات ولا تصف سلوك التطبيق على الشبكة. وتخضع الواجهات السحابية التي تضيفها لشروط مزوّديها. لم تُفحص حركة الشبكة.',
          },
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
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إملاء بالضغط مجاني ومفتوح',
          },
          {
            'التطبيق': '[VoiceTypr](/ar/power-local-llm/voicetypr-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مدفوع / AGPL-3.0',
            'الفرق الرئيسي': 'رخصة لمرة واحدة بمصدر علني',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac وWindows وLinux وiOS',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'محلي أو سحابي مع خطط مدفوعة',
          },
        ],
        note: 'لم يُختبر أي منها مقابل SpeechPulse، فتحقق من الأسعار في مواقع المطوّرين.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم من ذاكرة الرسوميات تحتاج النماذج الكبيرة؟',
            a: 'يذكر المطوّر حدًا أدنى 4 GB من ذاكرة NVIDIA لنموذج Multi (large) مع أداة مدمجة لتنزيل مكتبات CUDA.',
          },
          {
            q: 'لماذا لا يكتب في بعض البرامج؟',
            a: 'يعمل على Windows دون صلاحيات المسؤول افتراضيًا، فلا يكتب في تطبيقات شُغّلت كمسؤول إلا إن شغّلته كذلك.',
          },
          {
            q: 'هل يدعم Linux؟',
            a: 'لا يوجد تنزيل لنظام Linux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يقدّم SpeechPulse وظائف إملاء وتفريغ كثيرة مقابل دفعة واحدة مع خيار التعرف دون اتصال. ولأنه لا استرداد، جرّبه على جهازك وفي برامجك، خاصة إن لم تكن لديك بطاقة NVIDIA.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع SpeechPulse](https://speechpulse.com): الميزات وعنوان الشركة، قُرئ في 25 ديسمبر 2026.',
          '[التحديثات](https://speechpulse.com/updates/): تواريخ الإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[صفحة التنزيل](https://speechpulse.com/download/): المتطلبات والملاحظات، قُرئت في 25 ديسمبر 2026.',
          '[صفحة الشراء](https://speechpulse.com/buy/): الأسعار والترخيص، قُرئت في 25 ديسمبر 2026.',
          '[سياسة الاسترداد](https://speechpulse.com/refunds/): قُرئت في 25 ديسمبر 2026.',
          '[صفحة المساعدة](https://speechpulse.com/help/): الواجهات والأوضاع، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Handy](/ar/power-local-llm/handy-review): إملاء مجاني ومفتوح المصدر.',
          '[مراجعة VoiceTypr](/ar/power-local-llm/voicetypr-review): إملاء برخصة لمرة واحدة على Mac وWindows.',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): إملاء محلي وسحابي.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeechPulse: 오프라인 Whisper 음성 입력',
    seoTitle: 'SpeechPulse: 오프라인 Whisper 음성 입력',
    intro: 'SpeechPulse는 스리랑카의 [AVBEAM](https://speechpulse.com)이 만든 Windows와 Apple Silicon Mac용 비공개 소스 음성 입력 프로그램입니다. 컴퓨터의 Whisper 모델로 받아쓰며 선택적으로 클라우드 서비스를 호출할 수 있습니다. 최신 버전은 10.24.1이고 macOS 항목은 2026년 11월 28일자입니다. 이 리뷰는 2026년 12월 25일에 확인한 제조사 웹사이트, 도움말, 정책을 바탕으로 하며, PromptQuorum은 SpeechPulse를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SpeechPulse는 일회성 가격의 음성 입력 프로그램으로, Windows와 macOS의 다른 앱에 말한 내용을 입력하며 오프라인 Whisper 인식을 지원합니다.',
    twitterDescription: 'SpeechPulse는 일회성 가격의 음성 입력 프로그램으로, Windows와 macOS의 다른 앱에 말한 내용을 입력하며 오프라인 Whisper 인식을 지원합니다.',
    audience: '로컬 음성 입력을 원하며 필요한 하드웨어와 구매 조건을 먼저 알고 싶은 Windows·Mac 사용자.',
    readTime: '4분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speechpulse 리뷰',
    targetKeywords: [
      'speechpulse 리뷰',
      'speechpulse',
      'speechpulse 가격',
      'whisper 음성 입력',
      'windows 오프라인 받아쓰기',
      'mac 오프라인 받아쓰기',
      'speechpulse 환불',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet V3',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060',
      'Intel Core i5-12400',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SpeechPulse는 Windows와 macOS에서 말한 내용을 다른 앱에 입력하는 유료 프로그램입니다.** **판매는 확정되며 환불이 없으므로, 체험 기간에 본인 장비에서 정확도와 속도를 확인하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'SpeechPulse는 오프라인에서 작동하나요?',
        answer: '오프라인 인식을 쓰면 가능합니다. 개발자는 이 경우 음성과 텍스트 데이터가 컴퓨터를 벗어나지 않는다고 밝힙니다. 클라우드 음성 API나 언어 모델 API를 추가하면 선택한 제공업체로 데이터가 전송됩니다.',
        bullets: [
          'Windows 10(1809 이상) 또는 11 64비트, macOS는 Apple Silicon의 13 이상만.',
          '가격: 플랫폼당 $99(세금 별도), 둘 다 $159(세금 별도).',
          '체험: 30일.',
          '설치 파일에는 영어 기본 모델만 있고 큰 모델은 앱에서 내려받습니다.',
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
        label: 'SpeechPulse 설치 전 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'SpeechPulse란 무엇인가요?',
        anchor: 'what-is-speechpulse',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터와 개인정보',
        anchor: 'privacy',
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
            text: 'SpeechPulse는 컴퓨터의 모델로 어떤 입력란에든 음성을 적어 주는 데스크톱 받아쓰기 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '말하면 실시간으로 또는 단축키를 뗀 뒤 커서 위치에 글자가 나타납니다.',
          },
        ],
        items: [
          '유지 관리: macOS 10.24.1은 2026년 11월 28일자, Windows 10.24.1은 2026년 11월 16일자입니다.',
          '모델: Whisper. 10.24.0부터 Parakeet V3를 GPU에서 실행.',
          '파일: 화자 구분 받아쓰기와 SRT·VTT 자막.',
          '비용: 구독이 아닌 일회 구매이며 현재와 향후 업데이트 포함.',
          '개발사: AVBEAM, 스리랑카.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 SpeechPulse를 설치하거나 실행하지 않았으며 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpeechPulse 설치 전 확인할 점',
        content: '**결제 전에 환불 정책과 모델 하드웨어 안내를 읽으세요.**',
        items: [
          '첫 화면에 없는 점: [환불 정책](https://speechpulse.com/refunds/)에 따르면 모든 소프트웨어 판매는 확정이며 환불되지 않습니다.',
          '하드웨어: 개발자는 중·대형 모델의 실시간 받아쓰기에 NVIDIA GPU를 권장합니다. 예시는 RTX 3060에서 2초 미만, Core i5-12400 CPU에서 16초입니다.',
          '알려진 제한: 실시간 모드와 타이핑 모드는 현재 Windows 11 메모장에서 작동하지 않습니다.',
          '대안: 무료 오픈소스는 [Handy](/ko/power-local-llm/handy-review), 일회 라이선스는 [VoiceTypr](/ko/power-local-llm/voicetypr-review).',
          '이 페이지가 더하는 것: 구매 조건, 하드웨어 안내, 클라우드 옵션을 함께 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-speechpulse',
        title: 'SpeechPulse란 무엇인가요?',
        content: [
          '**SpeechPulse는 편집기, 브라우저, 오피스 프로그램에 실시간 또는 눌러 말하기 방식으로 받아쓴 글을 입력합니다.** 사이트는 99개 언어 받아쓰기와 영어 번역을 안내합니다.',
          '선택형 AI 템플릿은 문법 교정, 요약, 이메일 정리를 위해 텍스트를 언어 모델이나 LLM API로 보냅니다. 도움말에는 OpenAI 호환 음성 API 추가 방법이 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**SpeechPulse는 개발자 사이트에서 내려받고 라이선스는 2Checkout으로 구매합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[speechpulse.com](https://speechpulse.com)',
          },
          {
            '항목': '다운로드',
            '내용': '[speechpulse.com/download](https://speechpulse.com/download/)',
          },
          {
            '항목': 'Windows',
            '내용': '$99(세금 별도)',
          },
          {
            '항목': 'macOS',
            '내용': '$99(세금 별도), Apple Silicon 전용',
          },
          {
            '항목': '묶음',
            '내용': 'Windows와 macOS $159(세금 별도)',
          },
          {
            '항목': '라이선스',
            '내용': '본인용 최대 6대, 양도 불가',
          },
          {
            '항목': '개인정보',
            '내용': '[speechpulse.com/privacy](https://speechpulse.com/privacy/)',
          },
        ],
        note: '2026년 12월 25일 표시 가격입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**다음은 개발자의 설명이며 검증하지 않았습니다.**',
        ],
        items: [
          '**입력 방식.** 실시간, 눌러 말하기, 자동 시작.',
          '**문장 부호.** 자동 또는 음성 명령, 프롬프트로 출력을 조정.',
          '**단어 학습.** 버전 10은 새 단어를 학습하며 사용자 어휘와 치환을 지원.',
          '**시스템 오디오.** 마이크와 컴퓨터 소리를 내장 편집기에 실시간 받아쓰기.',
          '**파일과 자막.** 일반 오디오 형식, 화자 이름, 자막 내보내기.',
          '**GPU의 Parakeet V3.** 10.24.0부터 지원.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터와 개인정보',
        content: [
          '**개발자는 오프라인 인식을 쓰면 음성과 텍스트가 컴퓨터를 벗어나지 않는다고 밝힙니다.**',
        ],
        callouts: [
          {
            type: 'note',
            text: '사이트 개인정보 정책은 웹사이트와 구매에 관한 것이며 앱의 네트워크 동작은 설명하지 않습니다. 추가한 클라우드 API는 각 제공업체 약관을 따릅니다. 트래픽은 검사하지 않았습니다.',
          },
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
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '무료 오픈소스 눌러 말하기',
          },
          {
            '앱': '[VoiceTypr](/ko/power-local-llm/voicetypr-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료 / AGPL-3.0',
            '주요 차이': '일회 라이선스, 소스 공개',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '로컬 또는 클라우드, 유료 요금제',
          },
        ],
        note: '어느 것도 SpeechPulse와 비교 테스트하지 않았습니다. 최신 가격은 각 사이트에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '큰 모델에는 그래픽 메모리가 얼마나 필요한가요?',
            a: '개발자는 Multi (large) 모델에 최소 4 GB의 NVIDIA VRAM이 필요하다고 밝히며 CUDA 라이브러리 다운로더를 내장했습니다.',
          },
          {
            q: '일부 프로그램에 입력되지 않는 이유는?',
            a: 'Windows에서 기본적으로 관리자 권한 없이 실행되어, 관리자로 실행한 앱에는 입력할 수 없습니다. 같은 권한으로 실행하면 됩니다.',
          },
          {
            q: 'Linux를 지원하나요?',
            a: 'Linux 다운로드는 안내되어 있지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'SpeechPulse는 다양한 받아쓰기·변환 기능을 일회 결제로 제공하며 오프라인 인식도 선택할 수 있습니다. 환불이 없으므로, 특히 NVIDIA GPU가 없다면 실제로 쓸 컴퓨터와 프로그램에서 체험하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SpeechPulse 웹사이트](https://speechpulse.com): 기능과 회사 주소. 2026년 12월 25일 확인.',
          '[업데이트](https://speechpulse.com/updates/): 버전 날짜. 2026년 12월 25일 확인.',
          '[다운로드 페이지](https://speechpulse.com/download/): 시스템 요구 사항과 안내. 2026년 12월 25일 확인.',
          '[구매 페이지](https://speechpulse.com/buy/): 가격과 라이선스. 2026년 12월 25일 확인.',
          '[환불 정책](https://speechpulse.com/refunds/): 2026년 12월 25일 확인.',
          '[도움말](https://speechpulse.com/help/): API와 모드. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy 리뷰](/ko/power-local-llm/handy-review): 무료 오픈소스 받아쓰기.',
          '[VoiceTypr 리뷰](/ko/power-local-llm/voicetypr-review): Mac·Windows 일회 라이선스 받아쓰기.',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 로컬과 클라우드 받아쓰기.',
          '[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
