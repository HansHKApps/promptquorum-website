// Nomily review. Slug: nomily-review
// Sources read 2026-12-25 (no hands-on testing): geekis.com (home, llms.txt, llms-full.txt with FAQ, terms, privacy), nomily-ai/nomily-app (README, LICENSE, release), Apple lookup records.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://geekis.com/en/',
    nugget: {"angle": "no-subscription voice notes for iPhone, Apple Watch and Android with optional on-device transcription", "fact": "Nomily AI is a no-subscription voice notes app for iPhone, Apple Watch and Android with optional on-device transcription, free for personal use and for companies of up to 10 users.", "sourceUrl": "https://geekis.com/en/terms.html", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Nomily Review: No-Subscription Voice Notes on iPhone',
    seoTitle: 'Nomily Review: No-Subscription Voice Notes on iPhone',
    intro: 'Nomily AI is an app for iPhone, Apple Watch and Android that imports recordings, transcribes them and writes summaries with a model on your phone or with providers you choose. This review is based on the [Nomily website](https://geekis.com/en/), its terms and privacy policy, the GitHub repository and the Apple listing, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Nomily AI is a no-subscription voice notes app for iPhone, Apple Watch and Android with optional on-device transcription. Free for up to 10 people at work.',
    twitterDescription: 'Nomily AI is a no-subscription voice notes app for iPhone, Apple Watch and Android with optional on-device transcription. Free for up to 10 people at work.',
    audience: 'People with a voice recorder, iPhone or Android phone who want transcripts and summaries without a subscription.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'nomily ai app',
      'nomily recorder app',
      'vobot v05e app',
      'on-device transcription iphone',
      'byok voice notes app',
      'nomily self-host',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI is a no-subscription voice notes app for iPhone, Apple Watch and Android with optional on-device transcription.** **It is free for personal use and for companies where no more than 10 people use it; larger teams need a paid licence.**',
    quickAnswerTop: {
      en: {
        question: 'Is Nomily free?',
        answer: 'For personal use yes. At work only up to 10 users, and cloud providers you connect bill you themselves.',
        bullets: [
          'Offline transcription uses a SenseVoice model that you download in the app.',
          'Summaries need an AI provider or your own Ollama server.',
          'On 25 December 2026, no iPhone listing was found in several EU App Stores.',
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
        label: 'Before You Install Nomily',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Nomily?',
        anchor: 'what-is-nomily',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits and Open Points',
        anchor: 'limits',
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
            text: 'Nomily AI turns recordings from a phone, a watch or some Bluetooth recorders into transcripts and summaries.',
          },
          {
            type: 'plain-terms',
            text: 'You record or import audio, the app writes it out as text, and an AI model of your choice makes a summary and a to-do list.',
          },
        ],
        items: [
          'Licence: source-available under the Nomily Small Team License 1.0.0, not an open-source licence in the OSI sense.',
          'Accounts: none; the privacy policy says the maker runs no server that receives your content.',
          'Recorders: Vobot V05E, TicNote, DingTalk A1 and Soundcore Work, plus Apple Watch and the phone microphone.',
          'Version: 1.1.1 on the App Store, updated 17 December 2026.',
          'Status: the terms call the software a preview.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or tested Nomily. Product behaviour is described as the maker states it.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Nomily',
        content: '**Count the people who will use it and check your App Store before you buy a recorder for it.**',
        items: [
          'What the home page does not lead with: the [terms](https://geekis.com/en/terms.html) and [licence](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) require a paid commercial licence once more than 10 people in a company use it.',
          'Availability: on 25 December 2026 Apple’s lookup service returned no iPhone listing for Germany, France, Spain, Italy, Austria or the Netherlands, while the US, UK, Swiss, Japanese and Korean stores listed it.',
          'Speaker labels: the README ties speaker separation to Azure Speech, a cloud service with its own costs.',
          'Recording law: the terms put consent on you. Ask the people you record. This is not legal advice.',
          'Alternatives on a computer: [Meetily](/power-local-llm/meetily-review), [Anarlog](/power-local-llm/anarlog-review) or [Vibe](/power-local-llm/vibe-transcribe-review).',
          'What this page adds: the licence limit, store coverage and data routes in one place.',
        ],
        note: 'Store listings can change. Checked on 25 December 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'What Is Nomily?',
        content: [
          '**Nomily is a library for recordings plus a pipeline: import or record, transcribe, summarise, then ask questions.** The maker describes mind maps, to-dos and answers that cite the recording.',
          'The website also promotes the Vobot V05E recorder; the maker says Vobot builds the hardware and Nomily is an independent app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The mobile app is free to download and works without any server of your own.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'iPhone / Apple Watch',
            Details: '[App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) (iOS 16 or later)',
          },
          {
            Option: 'Android',
            Details: '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            Option: 'Optional server',
            Details: '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            Option: 'Website',
            Details: '[geekis.com](https://geekis.com/en/)',
          },
          {
            Option: 'Privacy policy',
            Details: '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            Option: 'Source code',
            Details: '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'Version reviewed: 1.1.1 (iPhone), released 17 December 2026 per the App Store, which is also the last upstream update checked, so no stale-project warning applies.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**From the README and website; none tested here.**',
        ],
        items: [
          '**On-device transcription** with SenseVoice, without an API key.',
          '**Other transcription routes:** Azure Speech with your key, or a faster-whisper server on your network.',
          '**Summaries and Q&A** through OpenAI, Anthropic, Gemini, OpenRouter, Ollama or another OpenAI-compatible endpoint.',
          '**Optional self-hosted server** (Docker, Node and Postgres) for sync, share links and webhooks; the README asks for 2 vCPU and 2 GB RAM.',
          '**MCP access:** the README lists 52 tools for agents such as Claude Desktop or Cursor, through that server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Your audio stays on your devices until you use a cloud provider.** The [privacy policy](https://geekis.com/en/privacy.html), updated 14 December 2026, says audio or text then goes straight from your device to the provider you configured, after a consent prompt.',
          'It also says the app contains no third-party analytics, advertising or crash-reporting kit. The website itself uses error monitoring and, after consent, a Reddit pixel.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Points',
        items: [
          '**Not tested:** transcription accuracy, recorder pairing, battery use and the self-hosted server.',
          '**Devices:** the maker does not list Plaud recorders as supported, and DingTalk A1 needs a one-time credential import.',
          '**Company location:** neither the terms nor the privacy policy names a country.',
          '**Android version:** the version number above is for iPhone.',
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
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free + Pro / MIT',
            'Key difference': 'A desktop meeting assistant with local transcription and summaries',
          },
          {
            App: '[Anarlog](/power-local-llm/anarlog-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free + Pro / MIT',
            'Key difference': 'A desktop meeting notepad with local or cloud AI',
          },
          {
            App: '[Vibe](/power-local-llm/vibe-transcribe-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop transcription of audio and video files',
          },
        ],
        note: 'These run on computers, not phones. Check each project page for current terms.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Nomily work without the Vobot recorder?',
            a: 'Yes. The maker lists other recorders, Apple Watch, the phone microphone and importing audio files.',
          },
          {
            q: 'Can it run completely without the cloud?',
            a: 'The privacy policy says a local transcription server plus a local model keeps data on your device or network.',
          },
          {
            q: 'Is Nomily open source?',
            a: 'No. The maker calls it source-available; the code is published but team use above 10 people is restricted.',
          },
          {
            q: 'Is there a Wear OS app?',
            a: 'Not yet, according to the README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nomily fits individuals and small teams who own a supported recorder or an Apple Watch and want to choose their own transcription and summary providers. Larger companies should clear the licence first, and EU iPhone users should check their store.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — terms of use, updated 14 December 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — privacy policy, updated 14 December 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README and licence, read 25 December 2026.',
          '[Nomily website](https://geekis.com/en/) — product page and FAQ, read 25 December 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — App Store record, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Meetily](/power-local-llm/meetily-review) — local meeting assistant for desktop.',
          '[Anarlog](/power-local-llm/anarlog-review) — meeting notepad for desktop.',
          '[Vibe](/power-local-llm/vibe-transcribe-review) — file transcription on your computer.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Nomily Review: No-Subscription Voice Notes on iPhone',
      description: 'Nomily AI is a no-subscription voice notes app for iPhone, Apple Watch and Android with optional on-device transcription. Free for up to 10 people at work.',
      url: 'https://www.promptquorum.com/power-local-llm/nomily-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a voice recording app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Nomily AI',
        },
        {
          '@type': 'Thing',
          name: 'Speech transcription',
        },
        {
          '@type': 'Thing',
          name: 'iPhone',
        },
        {
          '@type': 'Thing',
          name: 'Android',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nomily-review',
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
          name: 'Nomily Review',
          item: 'https://www.promptquorum.com/power-local-llm/nomily-review',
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
    title: 'Nomily im Check: Sprachnotizen ohne Abo fürs iPhone',
    seoTitle: 'Nomily im Check: Sprachnotizen ohne Abo fürs iPhone',
    intro: 'Nomily AI ist eine App für iPhone, Apple Watch und Android, die Aufnahmen importiert, transkribiert und mit einem Modell auf dem Telefon oder mit selbst gewählten Anbietern zusammenfasst. Dieses Review stützt sich auf die [Nomily-Website](https://geekis.com/en/), Nutzungsbedingungen und Datenschutzerklärung, das GitHub-Repository und den Apple-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Nomily AI ist eine Sprachnotiz-App ohne Abo für iPhone, Apple Watch und Android mit optionaler Transkription auf dem Gerät.',
    twitterDescription: 'Nomily AI ist eine Sprachnotiz-App ohne Abo für iPhone, Apple Watch und Android mit optionaler Transkription auf dem Gerät.',
    audience: 'Für Menschen mit Aufnahmegerät, iPhone oder Android-Handy, die ohne Abo Transkripte und Zusammenfassungen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'nomily ai app',
      'nomily rekorder app',
      'vobot v05e app',
      'transkription offline iphone',
      'sprachnotizen app eigener api key',
      'nomily self-host',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI ist eine Sprachnotiz-App ohne Abo für iPhone, Apple Watch und Android mit optionaler Transkription auf dem Gerät.** **Kostenlos ist sie privat und in Unternehmen mit höchstens 10 Nutzern; größere Teams brauchen eine kostenpflichtige Lizenz.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Nomily kostenlos?',
        answer: 'Privat ja. Im Unternehmen nur bis 10 Nutzer, und verbundene Cloud-Anbieter rechnen selbst ab.',
        bullets: [
          'Offline transkribiert ein SenseVoice-Modell, das Sie in der App laden.',
          'Zusammenfassungen brauchen einen KI-Anbieter oder einen eigenen Ollama-Server.',
          'Am 25. Dezember 2026 fand sich im deutschen App Store kein iPhone-Eintrag.',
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
        label: 'Vor der Installation von Nomily',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Nomily?',
        anchor: 'what-is-nomily',
      },
      {
        label: 'Download',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und offene Punkte',
        anchor: 'limits',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'Nomily AI macht aus Aufnahmen von Telefon, Uhr oder bestimmten Bluetooth-Rekordern Transkripte und Zusammenfassungen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nehmen Ton auf oder importieren ihn, die App schreibt ihn als Text aus, und ein KI-Modell Ihrer Wahl erstellt Zusammenfassung und Aufgabenliste.',
          },
        ],
        items: [
          'Lizenz: quelloffen einsehbar unter der Nomily Small Team License 1.0.0, keine Open-Source-Lizenz im Sinne der OSI.',
          'Konto: keines; laut Datenschutzerklärung betreibt der Anbieter keinen Server, der Ihre Inhalte empfängt.',
          'Rekorder: Vobot V05E, TicNote, DingTalk A1 und Soundcore Work, dazu Apple Watch und Handymikrofon.',
          'Version: 1.1.1 im App Store, aktualisiert am 17. Dezember 2026.',
          'Stand: Die Bedingungen bezeichnen die Software als Vorschau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Nomily weder installiert noch getestet. Das Verhalten wird so beschrieben, wie der Anbieter es angibt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Nomily',
        content: '**Zählen Sie die Nutzer und prüfen Sie Ihren App Store, bevor Sie dafür einen Rekorder kaufen.**',
        items: [
          'Was die Startseite nicht voranstellt: Laut [Nutzungsbedingungen](https://geekis.com/en/terms.html) und [Lizenz](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) ist eine kostenpflichtige Lizenz nötig, sobald mehr als 10 Personen eines Unternehmens die App nutzen.',
          'Verfügbarkeit: Am 25. Dezember 2026 lieferte Apples Abfragedienst keinen iPhone-Eintrag für Deutschland, Frankreich, Spanien, Italien, Österreich und die Niederlande; in den USA, Großbritannien, der Schweiz, Japan und Korea war die App gelistet.',
          'Sprechertrennung: Die README bindet sie an Azure Speech, einen Cloud-Dienst mit eigenen Kosten.',
          'Aufnahmerecht: Laut Bedingungen sind Sie für die Einwilligung verantwortlich. Fragen Sie die Aufgenommenen. Dies ist keine Rechtsberatung.',
          'Alternativen am Computer: [Meetily](/de/power-local-llm/meetily-review), [Anarlog](/de/power-local-llm/anarlog-review) oder [Vibe](/de/power-local-llm/vibe-transcribe-review).',
          'Was diese Seite ergänzt: Lizenzgrenze, Store-Verfügbarkeit und Datenwege an einer Stelle.',
        ],
        note: 'Store-Einträge können sich ändern. Geprüft am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'Was ist Nomily?',
        content: [
          '**Nomily ist eine Bibliothek für Aufnahmen mit einer Verarbeitungskette: importieren oder aufnehmen, transkribieren, zusammenfassen, Fragen stellen.** Der Anbieter nennt Mindmaps, Aufgaben und Antworten mit Verweis auf die Aufnahme.',
          'Die Website bewirbt auch den Rekorder Vobot V05E; laut Anbieter baut Vobot die Hardware, Nomily ist eine unabhängige App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download',
        content: [
          '**Die Mobil-App ist kostenlos herunterzuladen und funktioniert ohne eigenen Server.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'iPhone / Apple Watch',
            Angaben: '[App Store](https://apps.apple.com/gb/app/nomily-ai/id6811033606) (britischer Store, iOS 16 oder neuer)',
          },
          {
            Option: 'Android',
            Angaben: '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            Option: 'Optionaler Server',
            Angaben: '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            Option: 'Website',
            Angaben: '[geekis.com](https://geekis.com/en/)',
          },
          {
            Option: 'Datenschutzerklärung',
            Angaben: '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'Geprüfte Version: 1.1.1 (iPhone), laut App Store am 17. Dezember 2026 erschienen; das ist auch die letzte geprüfte Aktualisierung, daher kein Hinweis auf ein ruhendes Projekt.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Aus README und Website; hier nichts getestet.**',
        ],
        items: [
          '**Transkription auf dem Gerät** mit SenseVoice, ohne API-Schlüssel.',
          '**Weitere Wege:** Azure Speech mit eigenem Schlüssel oder ein faster-whisper-Server im Netzwerk.',
          '**Zusammenfassungen und Fragen** über OpenAI, Anthropic, Gemini, OpenRouter, Ollama oder einen anderen OpenAI-kompatiblen Endpunkt.',
          '**Optionaler eigener Server** (Docker, Node und Postgres) für Abgleich, Freigabelinks und Webhooks; die README nennt 2 vCPU und 2 GB RAM.',
          '**MCP-Zugriff:** Die README nennt über diesen Server 52 Werkzeuge für Agenten wie Claude Desktop oder Cursor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Ihr Ton bleibt auf Ihren Geräten, bis Sie einen Cloud-Anbieter nutzen.** Laut [Datenschutzerklärung](https://geekis.com/en/privacy.html) vom 14. Dezember 2026 gehen Audio oder Text dann direkt an den eingestellten Anbieter, nach einer Einwilligungsabfrage.',
          'Sie erklärt außerdem, die App enthalte keine Analyse-, Werbe- oder Absturzmelde-Kits von Dritten. Die Website selbst nutzt Fehlerüberwachung und nach Zustimmung ein Reddit-Pixel.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Punkte',
        items: [
          '**Nicht getestet:** Transkriptionsgenauigkeit, Kopplung, Akkuverbrauch und der eigene Server.',
          '**Geräte:** Plaud-Rekorder werden nicht unterstützt; DingTalk A1 braucht einen einmaligen Import von Zugangsdaten.',
          '**Firmensitz:** Weder Bedingungen noch Datenschutzerklärung nennen ein Land.',
          '**Android:** Die Versionsnummer oben gilt für das iPhone.',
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
            App: '[Meetily](/de/power-local-llm/meetily-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos + Pro / MIT',
            'Wichtigster Unterschied': 'Desktop-Besprechungsassistent mit lokaler Transkription und Zusammenfassung',
          },
          {
            App: '[Anarlog](/de/power-local-llm/anarlog-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos + Pro / MIT',
            'Wichtigster Unterschied': 'Desktop-Notizblock für Meetings mit lokaler oder Cloud-KI',
          },
          {
            App: '[Vibe](/de/power-local-llm/vibe-transcribe-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Transkription von Audio- und Videodateien am Desktop',
          },
        ],
        note: 'Diese laufen auf Computern, nicht auf Telefonen. Aktuelle Bedingungen stehen auf den Projektseiten.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert Nomily ohne den Vobot-Rekorder?',
            a: 'Ja. Der Anbieter nennt andere Rekorder, Apple Watch, das Handymikrofon und den Import von Audiodateien.',
          },
          {
            q: 'Geht es komplett ohne Cloud?',
            a: 'Laut Datenschutzerklärung bleiben die Daten mit lokalem Transkriptionsserver und lokalem Modell auf Gerät oder Netzwerk.',
          },
          {
            q: 'Ist Nomily Open Source?',
            a: 'Nein. Der Anbieter nennt es quelloffen einsehbar; der Code ist veröffentlicht, die Nutzung im Team über 10 Personen ist eingeschränkt.',
          },
          {
            q: 'Gibt es eine Wear-OS-App?',
            a: 'Laut README noch nicht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nomily passt zu Einzelpersonen und kleinen Teams mit unterstütztem Rekorder oder Apple Watch, die Anbieter für Transkription und Zusammenfassung selbst wählen wollen. Größere Firmen sollten die Lizenz klären, iPhone-Nutzer in der EU ihren Store prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — Nutzungsbedingungen, Stand 14. Dezember 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — Datenschutzerklärung, Stand 14. Dezember 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README und Lizenz, gelesen am 25. Dezember 2026.',
          '[Nomily website](https://geekis.com/en/) — Produktseite und FAQ, gelesen am 25. Dezember 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — App-Store-Eintrag, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Meetily](/de/power-local-llm/meetily-review) — lokaler Besprechungsassistent für den Desktop.',
          '[Anarlog](/de/power-local-llm/anarlog-review) — Meeting-Notizblock für den Desktop.',
          '[Vibe](/de/power-local-llm/vibe-transcribe-review) — Dateien am eigenen Rechner transkribieren.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Nomily: notas de voz sin suscripción en iPhone',
    seoTitle: 'Nomily: notas de voz sin suscripción en iPhone',
    intro: 'Nomily AI es una app para iPhone, Apple Watch y Android que importa grabaciones, las transcribe y las resume con un modelo en el teléfono o con proveedores que eliges. Esta review se basa en la [web de Nomily](https://geekis.com/en/), sus condiciones y privacidad, el repositorio de GitHub y la ficha de Apple, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Nomily AI es una app de notas de voz sin suscripción para iPhone, Apple Watch y Android con transcripción opcional en el dispositivo.',
    twitterDescription: 'Nomily AI es una app de notas de voz sin suscripción para iPhone, Apple Watch y Android con transcripción opcional en el dispositivo.',
    audience: 'Para quien tiene una grabadora, un iPhone o un Android y quiere transcripciones y resúmenes sin suscripción.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'app nomily ai',
      'app grabadora nomily',
      'app vobot v05e',
      'transcripción en el dispositivo iphone',
      'notas de voz con tu propia clave api',
      'nomily autoalojado',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI es una app de notas de voz sin suscripción para iPhone, Apple Watch y Android, con transcripción opcional en el dispositivo.** **Es gratis para uso personal y en empresas donde la usen como máximo 10 personas; los equipos mayores necesitan una licencia de pago.**',
    quickAnswerTop: {
      es: {
        question: '¿Nomily es gratis?',
        answer: 'Para uso personal, sí. En empresas, solo hasta 10 usuarios, y los proveedores en la nube cobran por su cuenta.',
        bullets: [
          'Sin conexión transcribe un modelo SenseVoice que descargas en la app.',
          'Los resúmenes requieren un proveedor de IA o tu servidor Ollama.',
          'El 25 de diciembre de 2026 no apareció ficha para iPhone en varias App Store de la UE.',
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
        label: 'Antes de instalar Nomily',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Nomily?',
        anchor: 'what-is-nomily',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Límites y puntos abiertos',
        anchor: 'limits',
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
            text: 'Nomily AI convierte grabaciones del móvil, del reloj o de ciertas grabadoras Bluetooth en transcripciones y resúmenes.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas o importas audio, la app lo pasa a texto y un modelo de IA que elijas crea un resumen y una lista de tareas.',
          },
        ],
        items: [
          'Licencia: código disponible bajo Nomily Small Team License 1.0.0, que no es de código abierto según la OSI.',
          'Cuenta: ninguna; según la privacidad, el desarrollador no opera servidores que reciban tu contenido.',
          'Grabadoras: Vobot V05E, TicNote, DingTalk A1 y Soundcore Work, además de Apple Watch y el micrófono.',
          'Versión: 1.1.1 en App Store, actualizada el 17 de diciembre de 2026.',
          'Estado: las condiciones llaman al software versión preliminar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni probado Nomily. El comportamiento se describe según el fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Nomily',
        content: '**Cuenta los usuarios y revisa tu App Store antes de comprar una grabadora para usarla.**',
        items: [
          'Lo que la portada no destaca: las [condiciones](https://geekis.com/en/terms.html) y la [licencia](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) exigen licencia comercial de pago cuando más de 10 personas de una empresa la usan.',
          'Disponibilidad: el 25 de diciembre de 2026 el servicio de consulta de Apple no devolvió ficha para iPhone en España, Alemania, Francia, Italia, Austria ni Países Bajos; sí en EE. UU., Reino Unido, México, Japón y Corea.',
          'Hablantes: el README vincula la separación de hablantes a Azure Speech, un servicio en la nube con coste propio.',
          'Ley de grabación: las condiciones te hacen responsable del consentimiento. Pregunta a quienes grabes. Esto no es asesoramiento legal.',
          'Alternativas en ordenador: [Meetily](/es/power-local-llm/meetily-review), [Anarlog](/es/power-local-llm/anarlog-review) o [Vibe](/es/power-local-llm/vibe-transcribe-review).',
          'Lo que añade esta página: el límite de licencia, la cobertura de tiendas y las rutas de datos juntos.',
        ],
        note: 'Las fichas de las tiendas pueden cambiar. Comprobado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: '¿Qué es Nomily?',
        content: [
          '**Nomily es una biblioteca de grabaciones con un proceso: importar o grabar, transcribir, resumir y preguntar.** El fabricante describe mapas mentales, tareas y respuestas que citan la grabación.',
          'La web también promociona la grabadora Vobot V05E; el fabricante dice que Vobot hace el hardware y que Nomily es una app independiente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La app móvil se descarga gratis y funciona sin servidor propio.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            'Opción': 'iPhone / Apple Watch',
            Detalles: '[App Store](https://apps.apple.com/mx/app/nomily-ai/id6811033606) (tienda de México, iOS 16 o posterior)',
          },
          {
            'Opción': 'Android',
            Detalles: '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            'Opción': 'Servidor opcional',
            Detalles: '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            'Opción': 'Sitio web',
            Detalles: '[geekis.com](https://geekis.com/en/)',
          },
          {
            'Opción': 'Política de privacidad',
            Detalles: '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            'Opción': 'Código fuente',
            Detalles: '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'Versión revisada: 1.1.1 (iPhone), publicada el 17 de diciembre de 2026 según App Store, que es también la última actualización comprobada, por lo que no hay aviso de proyecto parado.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Según el README y la web; nada probado aquí.**',
        ],
        items: [
          '**Transcripción en el dispositivo** con SenseVoice, sin clave API.',
          '**Otras vías:** Azure Speech con tu clave o un servidor faster-whisper en tu red.',
          '**Resúmenes y preguntas** con OpenAI, Anthropic, Gemini, OpenRouter, Ollama u otro endpoint compatible con OpenAI.',
          '**Servidor propio opcional** (Docker, Node y Postgres) para sincronizar, compartir enlaces y webhooks; el README pide 2 vCPU y 2 GB de RAM.',
          '**Acceso MCP:** el README cita 52 herramientas para agentes como Claude Desktop o Cursor a través de ese servidor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Tu audio se queda en tus dispositivos hasta que usas un proveedor en la nube.** La [política de privacidad](https://geekis.com/en/privacy.html) del 14 de diciembre de 2026 dice que entonces va directo al proveedor configurado, tras pedir consentimiento.',
          'También afirma que la app no incluye analítica, publicidad ni informes de fallos de terceros. La web sí usa monitorización de errores y, con consentimiento, un píxel de Reddit.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y puntos abiertos',
        items: [
          '**Sin probar:** precisión de la transcripción, emparejamiento, batería y servidor propio.',
          '**Dispositivos:** las grabadoras Plaud no están admitidas y DingTalk A1 necesita importar credenciales una vez.',
          '**País de la empresa:** ni las condiciones ni la privacidad nombran un país.',
          '**Android:** el número de versión indicado es el de iPhone.',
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
            App: '[Meetily](/es/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis + Pro / MIT',
            'Diferencia principal': 'Asistente de reuniones de escritorio con transcripción y resumen locales',
          },
          {
            App: '[Anarlog](/es/power-local-llm/anarlog-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis + Pro / MIT',
            'Diferencia principal': 'Bloc de notas de reuniones de escritorio con IA local o en la nube',
          },
          {
            App: '[Vibe](/es/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Transcripción de audio y vídeo en el ordenador',
          },
        ],
        note: 'Funcionan en ordenadores, no en teléfonos. Revisa las condiciones actuales en cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Nomily sin la grabadora Vobot?',
            a: 'Sí. El fabricante cita otras grabadoras, Apple Watch, el micrófono y la importación de audio.',
          },
          {
            q: '¿Puede funcionar sin nube?',
            a: 'La política de privacidad dice que con un servidor local de transcripción y un modelo local los datos no salen del dispositivo o la red.',
          },
          {
            q: '¿Es Nomily de código abierto?',
            a: 'No. El fabricante lo llama de código disponible; el uso en equipos de más de 10 personas está limitado.',
          },
          {
            q: '¿Hay app para Wear OS?',
            a: 'Todavía no, según el README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nomily encaja con particulares y equipos pequeños con una grabadora compatible o Apple Watch que quieran elegir sus proveedores. Las empresas grandes deben aclarar la licencia y los usuarios de iPhone en la UE, su tienda.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — condiciones de uso, actualizadas el 14 de diciembre de 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — política de privacidad, actualizada el 14 de diciembre de 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README y licencia, leídos el 25 de diciembre de 2026.',
          '[Nomily website](https://geekis.com/en/) — página y preguntas frecuentes, leídas el 25 de diciembre de 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — ficha de App Store, leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Meetily](/es/power-local-llm/meetily-review) — asistente local de reuniones para escritorio.',
          '[Anarlog](/es/power-local-llm/anarlog-review) — bloc de notas de reuniones.',
          '[Vibe](/es/power-local-llm/vibe-transcribe-review) — transcripción de archivos en tu ordenador.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Nomily : notes vocales sans abonnement sur iPhone',
    seoTitle: 'Nomily : notes vocales sans abonnement sur iPhone',
    intro: 'Nomily AI est une application pour iPhone, Apple Watch et Android qui importe des enregistrements, les transcrit et les résume avec un modèle sur le téléphone ou des fournisseurs de votre choix. Cette review s’appuie sur le [site de Nomily](https://geekis.com/en/), ses conditions et sa politique de confidentialité, le dépôt GitHub et la fiche Apple, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Nomily AI est une appli de notes vocales sans abonnement pour iPhone, Apple Watch et Android, avec transcription optionnelle sur l’appareil.',
    twitterDescription: 'Nomily AI est une appli de notes vocales sans abonnement pour iPhone, Apple Watch et Android, avec transcription optionnelle sur l’appareil.',
    audience: 'Pour les personnes avec un enregistreur, un iPhone ou un Android qui veulent transcriptions et résumés sans abonnement.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'application nomily ai',
      'application enregistreur nomily',
      'application vobot v05e',
      'transcription sur l’appareil iphone',
      'notes vocales avec sa propre clé api',
      'nomily auto-hébergé',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI est une application de notes vocales sans abonnement pour iPhone, Apple Watch et Android, avec transcription facultative sur l’appareil.** **Elle est gratuite pour un usage personnel et dans les entreprises où au plus 10 personnes l’utilisent ; au-delà, une licence payante est requise.**',
    quickAnswerTop: {
      fr: {
        question: 'Nomily est-elle gratuite ?',
        answer: 'Pour un usage personnel, oui. En entreprise seulement jusqu’à 10 utilisateurs, et les fournisseurs cloud facturent eux-mêmes.',
        bullets: [
          'Hors ligne, un modèle SenseVoice téléchargé dans l’application transcrit.',
          'Les résumés demandent un fournisseur d’IA ou votre serveur Ollama.',
          'Le 25 décembre 2026, aucune fiche iPhone n’apparaissait dans plusieurs App Store de l’UE.',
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
        label: 'Avant d’installer Nomily',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Nomily ?',
        anchor: 'what-is-nomily',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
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
            text: 'Nomily AI transforme les enregistrements d’un téléphone, d’une montre ou de certains enregistreurs Bluetooth en transcriptions et résumés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous enregistrez ou importez de l’audio, l’application le met en texte et le modèle d’IA choisi produit un résumé et une liste de tâches.',
          },
        ],
        items: [
          'Licence : code consultable sous Nomily Small Team License 1.0.0, qui n’est pas une licence open source au sens de l’OSI.',
          'Compte : aucun ; selon la politique de confidentialité, l’éditeur n’exploite pas de serveur recevant vos contenus.',
          'Enregistreurs : Vobot V05E, TicNote, DingTalk A1 et Soundcore Work, plus Apple Watch et le micro.',
          'Version : 1.1.1 sur l’App Store, mise à jour le 17 décembre 2026.',
          'État : les conditions qualifient le logiciel de préversion.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni testé Nomily. Le fonctionnement est décrit tel que l’éditeur l’indique.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Nomily',
        content: '**Comptez les utilisateurs et vérifiez votre App Store avant d’acheter un enregistreur pour cette application.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : les [conditions](https://geekis.com/en/terms.html) et la [licence](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) exigent une licence commerciale payante dès que plus de 10 personnes d’une entreprise l’utilisent.',
          'Disponibilité : le 25 décembre 2026, le service de recherche d’Apple n’a renvoyé aucune fiche iPhone pour la France, l’Allemagne, l’Espagne, l’Italie, l’Autriche et les Pays-Bas ; elle existait aux États-Unis, au Royaume-Uni, en Suisse, au Japon et en Corée.',
          'Locuteurs : le README lie la séparation des voix à Azure Speech, service cloud au coût propre.',
          'Droit d’enregistrement : les conditions vous rendent responsable du consentement. Demandez-le. Ceci n’est pas un conseil juridique.',
          'Alternatives sur ordinateur : [Meetily](/fr/power-local-llm/meetily-review), [Anarlog](/fr/power-local-llm/anarlog-review) ou [Vibe](/fr/power-local-llm/vibe-transcribe-review).',
          'Ce que cette page ajoute : la limite de licence, la présence en boutique et le trajet des données réunis.',
        ],
        note: 'Les fiches des boutiques peuvent changer. Vérifié le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'Qu’est-ce que Nomily ?',
        content: [
          '**Nomily est une bibliothèque d’enregistrements avec une chaîne de traitement : importer ou enregistrer, transcrire, résumer, interroger.** L’éditeur décrit des cartes mentales, des tâches et des réponses citant l’enregistrement.',
          'Le site met aussi en avant l’enregistreur Vobot V05E ; selon l’éditeur, Vobot fabrique le matériel et Nomily est une application indépendante.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**L’application mobile se télécharge gratuitement et fonctionne sans serveur personnel.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'iPhone / Apple Watch',
            'Détails': '[App Store](https://apps.apple.com/ch/app/nomily-ai/id6811033606) (boutique suisse, iOS 16 ou plus récent)',
          },
          {
            Option: 'Android',
            'Détails': '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            Option: 'Serveur facultatif',
            'Détails': '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            Option: 'Site web',
            'Détails': '[geekis.com](https://geekis.com/en/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Détails': '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            Option: 'Code source',
            'Détails': '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'Version examinée : 1.1.1 (iPhone), publiée le 17 décembre 2026 selon l’App Store, qui est aussi la dernière mise à jour vérifiée : pas d’alerte de projet à l’arrêt.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l’application',
        content: [
          '**D’après le README et le site ; rien n’a été testé ici.**',
        ],
        items: [
          '**Transcription sur l’appareil** avec SenseVoice, sans clé API.',
          '**Autres voies :** Azure Speech avec votre clé ou un serveur faster-whisper sur votre réseau.',
          '**Résumés et questions** via OpenAI, Anthropic, Gemini, OpenRouter, Ollama ou un autre point d’accès compatible OpenAI.',
          '**Serveur personnel facultatif** (Docker, Node et Postgres) pour synchroniser, partager des liens et des webhooks ; le README demande 2 vCPU et 2 Go de RAM.',
          '**Accès MCP :** le README cite 52 outils pour des agents comme Claude Desktop ou Cursor via ce serveur.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Votre audio reste sur vos appareils tant que vous n’utilisez pas de fournisseur cloud.** La [politique de confidentialité](https://geekis.com/en/privacy.html) du 14 décembre 2026 indique qu’il part alors directement chez le fournisseur choisi, après demande de consentement.',
          'Elle affirme aussi que l’application n’intègre aucun outil tiers d’analyse, de publicité ou de rapport de plantage. Le site, lui, utilise un suivi des erreurs et, après accord, un pixel Reddit.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Non testé :** précision de la transcription, appairage, batterie et serveur personnel.',
          '**Appareils :** les enregistreurs Plaud ne sont pas pris en charge et DingTalk A1 nécessite un import d’identifiants.',
          '**Pays de l’éditeur :** ni les conditions ni la politique ne nomment un pays.',
          '**Android :** le numéro de version indiqué vaut pour l’iPhone.',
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
            Application: '[Meetily](/fr/power-local-llm/meetily-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit + Pro / MIT',
            'Différence principale': 'Assistant de réunion de bureau avec transcription et résumé locaux',
          },
          {
            Application: '[Anarlog](/fr/power-local-llm/anarlog-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit + Pro / MIT',
            'Différence principale': 'Bloc-notes de réunion de bureau avec IA locale ou cloud',
          },
          {
            Application: '[Vibe](/fr/power-local-llm/vibe-transcribe-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Transcription de fichiers audio et vidéo sur ordinateur',
          },
        ],
        note: 'Ces outils tournent sur ordinateur, pas sur téléphone. Vérifiez les conditions sur chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Nomily fonctionne-t-elle sans l’enregistreur Vobot ?',
            a: 'Oui. L’éditeur cite d’autres enregistreurs, l’Apple Watch, le micro et l’import de fichiers audio.',
          },
          {
            q: 'Peut-elle fonctionner sans cloud ?',
            a: 'La politique de confidentialité indique qu’avec un serveur de transcription et un modèle locaux, les données restent sur l’appareil ou le réseau.',
          },
          {
            q: 'Nomily est-elle open source ?',
            a: 'Non. L’éditeur la dit à code consultable ; l’usage en équipe au-delà de 10 personnes est restreint.',
          },
          {
            q: 'Existe-t-il une application Wear OS ?',
            a: 'Pas encore, selon le README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nomily convient aux particuliers et petites équipes dotés d’un enregistreur compatible ou d’une Apple Watch qui veulent choisir leurs fournisseurs. Les grandes entreprises doivent clarifier la licence, et les utilisateurs d’iPhone dans l’UE vérifier leur boutique.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — conditions d’utilisation, mises à jour le 14 décembre 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — politique de confidentialité, mise à jour le 14 décembre 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README et licence, lus le 25 décembre 2026.',
          '[Nomily website](https://geekis.com/en/) — page produit et FAQ, lues le 25 décembre 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — fiche App Store, lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Meetily](/fr/power-local-llm/meetily-review) — assistant de réunion local pour ordinateur.',
          '[Anarlog](/fr/power-local-llm/anarlog-review) — bloc-notes de réunion.',
          '[Vibe](/fr/power-local-llm/vibe-transcribe-review) — transcription de fichiers sur votre ordinateur.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Nomily：サブスク不要のボイスメモアプリ',
    seoTitle: 'Nomily：サブスク不要のボイスメモアプリ',
    intro: 'Nomily AIはiPhone、Apple Watch、Android向けのアプリで、録音を取り込み、端末内のモデルや自分で選んだ事業者を使って文字起こしと要約を行います。本記事は2026年12月25日に確認した[公式サイト](https://geekis.com/en/)、利用規約、プライバシーポリシー、GitHubリポジトリ、Appleの掲載情報に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Nomily AIはiPhone、Apple Watch、Android向けのサブスク不要のボイスメモアプリで、端末内文字起こしも選べます。職場では10人までなら無料です。',
    twitterDescription: 'Nomily AIはiPhone、Apple Watch、Android向けのサブスク不要のボイスメモアプリで、端末内文字起こしも選べます。職場では10人までなら無料です。',
    audience: '録音機、iPhone、Androidをお使いで、サブスクなしで文字起こしと要約を求める方向けです。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily レビュー',
    targetKeywords: [
      'nomily レビュー',
      'nomily ai アプリ',
      'nomily 録音アプリ',
      'vobot v05e アプリ',
      'iphone オフライン文字起こし',
      'apiキー持ち込み 音声メモ',
      'nomily セルフホスト',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AIはiPhone、Apple Watch、Android向けのサブスク不要の音声メモアプリで、端末内の文字起こしも選べます。** **個人利用と、利用者が10人以下の企業は無料です。それを超える場合は有料ライセンスが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Nomilyは無料ですか。',
        answer: '個人利用は無料です。企業では10人までで、接続するクラウド事業者の料金は別に発生します。',
        bullets: [
          'オフラインではアプリ内でダウンロードするSenseVoiceモデルが文字起こしします。',
          '要約にはAI事業者か自前のOllamaサーバーが必要です。',
          '日本のApp Storeには無料で掲載されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Nomilyをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Nomilyとは',
        anchor: 'what-is-nomily',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '制限と未確認の点',
        anchor: 'limits',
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
        label: 'まとめ',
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
            text: 'Nomily AIはスマートフォン、時計、一部のBluetooth録音機の音声を文字起こしと要約に変えるアプリです。',
          },
          {
            type: 'plain-terms',
            text: '録音または音声を取り込むと文字になり、選んだAIモデルが要約とToDoを作ります。',
          },
        ],
        items: [
          'ライセンス：Nomily Small Team License 1.0.0でソースは公開されていますが、OSIの定義するオープンソースではありません。',
          'アカウント：不要。提供元はコンテンツを受け取るサーバーを運営していないとしています。',
          '対応録音機：Vobot V05E、TicNote、DingTalk A1、Soundcore Work。Apple Watchと本体マイクも使えます。',
          'バージョン：App Storeの1.1.1（2026年12月17日更新）。',
          '状態：規約ではプレビュー版とされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはNomilyをインストールもテストもしていません。動作は提供元の説明に基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nomilyをインストールする前に',
        content: '**専用の録音機を買う前に、利用人数とお使いのApp Storeを確認してください。**',
        items: [
          'トップページで前面に出ていない点：[利用規約](https://geekis.com/en/terms.html)と[ライセンス](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE)により、企業内で10人を超えて使う場合は有料の商用ライセンスが必要です。',
          '配信状況：2026年12月25日のAppleの照会サービスでは、ドイツ、フランス、スペイン、イタリア、オーストリア、オランダ向けのiPhone版掲載が返りませんでした。米国、英国、スイス、日本、韓国では掲載されていました。',
          '話者分離：READMEではクラウドサービスのAzure Speechによる機能とされ、別途費用がかかります。',
          '録音の法律：規約上、同意の確認は利用者の責任です。相手の了承を得てください。これは法的助言ではありません。',
          'PCで使う代替候補：[Meetily](/ja/power-local-llm/meetily-review)、[Anarlog](/ja/power-local-llm/anarlog-review)、[Vibe](/ja/power-local-llm/vibe-transcribe-review)。',
          '本ページの追加情報：ライセンスの上限、配信国、データの流れをまとめています。',
        ],
        note: 'ストアの掲載は変わることがあります。2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'Nomilyとは',
        content: [
          '**Nomilyは録音ライブラリと処理の流れを持つアプリです。取り込みや録音、文字起こし、要約、質問と進みます。** 提供元はマインドマップ、ToDo、録音を引用する回答を挙げています。',
          '公式サイトは録音機Vobot V05Eも紹介しています。提供元によるとハードウェアはVobot製で、Nomilyは独立したアプリです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**モバイルアプリは無料でダウンロードでき、自前のサーバーがなくても使えます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'iPhone / Apple Watch',
            '内容': '[App Store](https://apps.apple.com/jp/app/nomily-ai/id6811033606) （日本のストアで無料、iOS 16以降）',
          },
          {
            '項目': 'Android',
            '内容': '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            '項目': '任意のサーバー',
            '内容': '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            '項目': '公式サイト',
            '内容': '[geekis.com](https://geekis.com/en/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: '確認したバージョン：1.1.1（iPhone）。App Storeによると2026年12月17日公開で、確認できた最新の更新でもあるため、更新停止の警告はありません。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**READMEと公式サイトの記載で、当サイトでは試していません。**',
        ],
        items: [
          '**端末内文字起こし**：SenseVoiceを使い、APIキーは不要です。',
          '**その他の方法**：自分のキーでAzure Speech、または自宅ネットワーク上のfaster-whisperサーバー。',
          '**要約と質問**：OpenAI、Anthropic、Gemini、OpenRouter、OllamaやOpenAI互換エンドポイント。',
          '**任意の自前サーバー**（Docker、Node、Postgres）：同期、共有リンク、Webhook。READMEは2 vCPUと2 GB RAMを挙げています。',
          '**MCP接続**：このサーバー経由で、Claude DesktopやCursorなど向けに52のツールがあるとしています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**クラウド事業者を使わない限り、音声は端末に留まります。** 2026年12月14日付の[プライバシーポリシー](https://geekis.com/en/privacy.html)によると、使う場合は同意確認のうえ、設定した事業者へ直接送られます。',
          'アプリには第三者の解析、広告、クラッシュ報告の仕組みがないとしています。一方、公式サイトはエラー監視と、同意後のRedditピクセルを使います。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**未検証：** 文字起こしの精度、ペアリング、電池消費、自前サーバー。',
          '**対応機器：** Plaudの録音機は対象外で、DingTalk A1は認証情報の取り込みが1回必要です。',
          '**提供元の所在国：** 規約にもポリシーにも国名の記載がありません。',
          '**Android：** 上記のバージョン番号はiPhone版です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 + Pro / MIT',
            '主な違い': 'ローカル文字起こしと要約を行うPC向け会議アシスタント',
          },
          {
            'アプリ': '[Anarlog](/ja/power-local-llm/anarlog-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 + Pro / MIT',
            '主な違い': 'ローカルまたはクラウドAIを選べるPC向け会議ノート',
          },
          {
            'アプリ': '[Vibe](/ja/power-local-llm/vibe-transcribe-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'PCで音声・動画ファイルを文字起こし',
          },
        ],
        note: 'いずれもスマートフォンではなくPCで動きます。最新の条件は各公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Vobotの録音機がなくても使えますか。',
            a: 'はい。提供元は他の録音機、Apple Watch、本体マイク、音声ファイルの取り込みを挙げています。',
          },
          {
            q: '完全にクラウドなしで使えますか。',
            a: 'ポリシーによると、ローカルの文字起こしサーバーとローカルモデルを使えばデータは端末やLAN内に留まります。',
          },
          {
            q: 'Nomilyはオープンソースですか。',
            a: 'いいえ。ソース公開型で、10人を超える組織利用には制限があります。',
          },
          {
            q: 'Wear OS版はありますか。',
            a: 'READMEによると、まだありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Nomilyは対応録音機やApple Watchを持ち、事業者を自分で選びたい個人や少人数チームに向いています。大きな組織は先にライセンスを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — 利用規約（2026年12月14日更新）。',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — プライバシーポリシー（2026年12月14日更新）。',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — READMEとライセンス。2026年12月25日確認。',
          '[Nomily website](https://geekis.com/en/) — 製品ページとFAQ。2026年12月25日確認。',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — App Storeの情報。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Meetily](/ja/power-local-llm/meetily-review) — PC向けのローカル会議アシスタント。',
          '[Anarlog](/ja/power-local-llm/anarlog-review) — PC向けの会議ノート。',
          '[Vibe](/ja/power-local-llm/vibe-transcribe-review) — PCでのファイル文字起こし。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。',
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
    title: 'Nomily: notas de voz sem assinatura no iPhone',
    seoTitle: 'Nomily: notas de voz sem assinatura no iPhone',
    intro: 'O Nomily AI é um app para iPhone, Apple Watch e Android que importa gravações, transcreve e resume com um modelo no celular ou com provedores que você escolhe. Este review se baseia no [site do Nomily](https://geekis.com/en/), nos termos e na política de privacidade, no repositório do GitHub e na ficha da Apple, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Nomily AI é um app de notas de voz sem assinatura para iPhone, Apple Watch e Android, com transcrição opcional no aparelho.',
    twitterDescription: 'Nomily AI é um app de notas de voz sem assinatura para iPhone, Apple Watch e Android, com transcrição opcional no aparelho.',
    audience: 'Para quem tem gravador, iPhone ou Android e quer transcrições e resumos sem assinatura.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'app nomily ai',
      'app gravador nomily',
      'app vobot v05e',
      'transcrição no aparelho iphone',
      'notas de voz com sua própria chave api',
      'nomily auto-hospedado',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**O Nomily AI é um app de notas de voz sem assinatura para iPhone, Apple Watch e Android, com transcrição opcional no aparelho.** **É grátis para uso pessoal e em empresas com no máximo 10 usuários; equipes maiores precisam de licença paga.**',
    quickAnswerTop: {
      pt: {
        question: 'O Nomily é grátis?',
        answer: 'Para uso pessoal, sim. Em empresas, só até 10 usuários, e os provedores na nuvem cobram à parte.',
        bullets: [
          'Offline, um modelo SenseVoice baixado no app faz a transcrição.',
          'Resumos exigem um provedor de IA ou seu servidor Ollama.',
          'Na App Store do Brasil ele aparece como grátis.',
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
        label: 'Antes de instalar o Nomily',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Nomily?',
        anchor: 'what-is-nomily',
      },
      {
        label: 'Onde baixar',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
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
            text: 'O Nomily AI transforma gravações do celular, do relógio ou de alguns gravadores Bluetooth em transcrições e resumos.',
          },
          {
            type: 'plain-terms',
            text: 'Você grava ou importa áudio, o app converte em texto e um modelo de IA escolhido cria resumo e lista de tarefas.',
          },
        ],
        items: [
          'Licença: código disponível sob a Nomily Small Team License 1.0.0, que não é open source segundo a OSI.',
          'Conta: nenhuma; a política diz que o fabricante não opera servidor que receba seu conteúdo.',
          'Gravadores: Vobot V05E, TicNote, DingTalk A1 e Soundcore Work, além do Apple Watch e do microfone.',
          'Versão: 1.1.1 na App Store, atualizada em 17 de dezembro de 2026.',
          'Estágio: os termos chamam o software de prévia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem testou o Nomily. O funcionamento é descrito como o fabricante informa.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Nomily',
        content: '**Conte os usuários e confira sua App Store antes de comprar um gravador para usar com ele.**',
        items: [
          'O que a página inicial não destaca: os [termos](https://geekis.com/en/terms.html) e a [licença](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) exigem licença comercial paga quando mais de 10 pessoas de uma empresa usam o app.',
          'Disponibilidade: em 25 de dezembro de 2026, o serviço de consulta da Apple não retornou a ficha de iPhone para Alemanha, França, Espanha, Itália, Áustria e Países Baixos; havia ficha nos EUA, Reino Unido, Brasil, Japão e Coreia.',
          'Falantes: o README liga a separação de vozes ao Azure Speech, serviço na nuvem com custo próprio.',
          'Lei de gravação: os termos deixam o consentimento com você. Peça autorização a quem gravar. Isto não é aconselhamento jurídico.',
          'Alternativas no computador: [Meetily](/pt/power-local-llm/meetily-review), [Anarlog](/pt/power-local-llm/anarlog-review) ou [Vibe](/pt/power-local-llm/vibe-transcribe-review).',
          'O que esta página acrescenta: o limite da licença, as lojas e o caminho dos dados juntos.',
        ],
        note: 'As fichas das lojas podem mudar. Conferido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'O que é o Nomily?',
        content: [
          '**O Nomily é uma biblioteca de gravações com um fluxo: importar ou gravar, transcrever, resumir e perguntar.** O fabricante descreve mapas mentais, tarefas e respostas que citam a gravação.',
          'O site também divulga o gravador Vobot V05E; o fabricante diz que a Vobot faz o hardware e que o Nomily é um app independente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**O app móvel é baixado de graça e funciona sem servidor próprio.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            'Opção': 'iPhone / Apple Watch',
            Detalhes: '[App Store](https://apps.apple.com/br/app/nomily-ai/id6811033606) (grátis na loja brasileira, iOS 16 ou mais novo)',
          },
          {
            'Opção': 'Android',
            Detalhes: '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            'Opção': 'Servidor opcional',
            Detalhes: '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            'Opção': 'Site',
            Detalhes: '[geekis.com](https://geekis.com/en/)',
          },
          {
            'Opção': 'Política de privacidade',
            Detalhes: '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            'Opção': 'Código-fonte',
            Detalhes: '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'Versão analisada: 1.1.1 (iPhone), lançada em 17 de dezembro de 2026 segundo a App Store, também a última atualização conferida, portanto sem alerta de projeto parado.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Conforme o README e o site; nada foi testado aqui.**',
        ],
        items: [
          '**Transcrição no aparelho** com SenseVoice, sem chave de API.',
          '**Outras rotas:** Azure Speech com sua chave ou um servidor faster-whisper na sua rede.',
          '**Resumos e perguntas** via OpenAI, Anthropic, Gemini, OpenRouter, Ollama ou outro endpoint compatível com OpenAI.',
          '**Servidor próprio opcional** (Docker, Node e Postgres) para sincronizar, compartilhar links e webhooks; o README pede 2 vCPU e 2 GB de RAM.',
          '**Acesso MCP:** o README cita 52 ferramentas para agentes como Claude Desktop ou Cursor por esse servidor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Seu áudio fica nos aparelhos até você usar um provedor na nuvem.** A [política de privacidade](https://geekis.com/en/privacy.html) de 14 de dezembro de 2026 diz que então ele vai direto ao provedor configurado, após um pedido de consentimento.',
          'Ela também afirma que o app não traz ferramentas de terceiros de análise, anúncios ou relatórios de falha. O site usa monitoramento de erros e, com consentimento, um pixel do Reddit.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Não testado:** precisão da transcrição, pareamento, bateria e servidor próprio.',
          '**Aparelhos:** gravadores Plaud não são suportados e o DingTalk A1 exige importar credenciais uma vez.',
          '**País da empresa:** nem os termos nem a política citam um país.',
          '**Android:** o número de versão acima é do iPhone.',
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
            App: '[Meetily](/pt/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis + Pro / MIT',
            'Principal diferença': 'Assistente de reuniões para desktop com transcrição e resumo locais',
          },
          {
            App: '[Anarlog](/pt/power-local-llm/anarlog-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis + Pro / MIT',
            'Principal diferença': 'Bloco de notas de reuniões para desktop com IA local ou na nuvem',
          },
          {
            App: '[Vibe](/pt/power-local-llm/vibe-transcribe-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Transcrição de arquivos de áudio e vídeo no computador',
          },
        ],
        note: 'Eles rodam em computadores, não em celulares. Veja as condições atuais em cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Nomily funciona sem o gravador Vobot?',
            a: 'Sim. O fabricante cita outros gravadores, Apple Watch, o microfone e a importação de áudio.',
          },
          {
            q: 'Dá para usar sem nuvem?',
            a: 'A política diz que com servidor local de transcrição e modelo local os dados ficam no aparelho ou na rede.',
          },
          {
            q: 'O Nomily é open source?',
            a: 'Não. O fabricante o chama de código disponível; o uso por equipes acima de 10 pessoas é restrito.',
          },
          {
            q: 'Há app para Wear OS?',
            a: 'Ainda não, segundo o README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Nomily atende pessoas e equipes pequenas com gravador compatível ou Apple Watch que queiram escolher os provedores. Empresas maiores devem esclarecer a licença antes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — termos de uso, atualizados em 14 de dezembro de 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — política de privacidade, atualizada em 14 de dezembro de 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README e licença, lidos em 25 de dezembro de 2026.',
          '[Nomily website](https://geekis.com/en/) — página e perguntas frequentes, lidas em 25 de dezembro de 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — ficha da App Store, lida em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Meetily](/pt/power-local-llm/meetily-review) — assistente local de reuniões para desktop.',
          '[Anarlog](/pt/power-local-llm/anarlog-review) — bloco de notas de reuniões.',
          '[Vibe](/pt/power-local-llm/vibe-transcribe-review) — transcrição de arquivos no seu computador.',
          '[Diretório de software para LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Nomily: ملاحظات صوتية دون اشتراك',
    seoTitle: 'Nomily: ملاحظات صوتية دون اشتراك',
    intro: 'Nomily AI تطبيق لأجهزة iPhone وApple Watch وAndroid يستورد التسجيلات ويفرّغها نصًا ويلخصها بنموذج على الهاتف أو بمزودين تختارهم. تعتمد هذه المراجعة على [موقع Nomily](https://geekis.com/en/) وشروطه وسياسة خصوصيته ومستودع GitHub وصفحة Apple، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'Nomily AI تطبيق ملاحظات صوتية بلا اشتراك للآيفون وApple Watch وأندرويد مع نسخ نصي اختياري على الجهاز. مجاني للشركات حتى 10 أشخاص.',
    twitterDescription: 'Nomily AI تطبيق ملاحظات صوتية بلا اشتراك للآيفون وApple Watch وأندرويد مع نسخ نصي اختياري على الجهاز. مجاني للشركات حتى 10 أشخاص.',
    audience: 'لمن لديه مسجل صوت أو هاتف iPhone أو Android ويريد تفريغًا وملخصات دون اشتراك.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily review',
    targetKeywords: [
      'nomily review',
      'تطبيق nomily ai',
      'تطبيق مسجل nomily',
      'تطبيق vobot v05e',
      'تفريغ صوتي على الجهاز iphone',
      'ملاحظات صوتية بمفتاح api الخاص',
      'nomily استضافة ذاتية',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI تطبيق ملاحظات صوتية بلا اشتراك لأجهزة iPhone وApple Watch وAndroid مع تفريغ اختياري على الجهاز.** **وهو مجاني للاستخدام الشخصي وللشركات التي لا يزيد مستخدموه فيها على 10؛ أما الفرق الأكبر فتحتاج إلى رخصة مدفوعة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Nomily مجاني؟',
        answer: 'للاستخدام الشخصي نعم. وفي العمل حتى 10 مستخدمين فقط، ويحاسبك مزودو السحابة مباشرة.',
        bullets: [
          'دون اتصال يتولى التفريغ نموذج SenseVoice تنزّله داخل التطبيق.',
          'تحتاج الملخصات إلى مزود ذكاء اصطناعي أو خادم Ollama خاص بك.',
          'في 25 ديسمبر 2026 لم يظهر التطبيق لهواتف iPhone في عدة متاجر أوروبية.',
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
        label: 'قبل تثبيت Nomily',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Nomily؟',
        anchor: 'what-is-nomily',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود والنقاط المفتوحة',
        anchor: 'limits',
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
            text: 'يحوّل Nomily AI تسجيلات الهاتف أو الساعة أو بعض مسجلات Bluetooth إلى نصوص وملخصات.',
          },
          {
            type: 'plain-terms',
            text: 'تسجّل الصوت أو تستورده، فيكتبه التطبيق نصًا، ثم يصنع نموذج تختاره ملخصًا وقائمة مهام.',
          },
        ],
        items: [
          'الترخيص: الشيفرة متاحة وفق Nomily Small Team License 1.0.0، وليست مفتوحة المصدر بمفهوم OSI.',
          'الحساب: لا حاجة إليه، وتنص سياسة الخصوصية على أن المطوّر لا يشغّل خادمًا يستقبل محتواك.',
          'المسجلات: Vobot V05E وTicNote وDingTalk A1 وSoundcore Work، إضافة إلى Apple Watch والميكروفون.',
          'الإصدار: 1.1.1 على App Store، حُدِّث في 17 ديسمبر 2026.',
          'الحالة: تصف الشروط البرنامج بأنه نسخة تمهيدية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Nomily ولم تختبره. يُوصف عمله كما يذكره المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Nomily',
        content: '**احسب عدد المستخدمين وتحقق من متجر App Store لديك قبل شراء مسجل لاستخدامه معه.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تشترط [الشروط](https://geekis.com/en/terms.html) و[الترخيص](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE) رخصة تجارية مدفوعة حين يزيد مستخدموه في شركة على 10.',
          'التوفر: في 25 ديسمبر 2026 لم تُرجع خدمة استعلام Apple صفحة iPhone في ألمانيا وفرنسا وإسبانيا وإيطاليا والنمسا وهولندا، وكانت موجودة في الولايات المتحدة وبريطانيا والسعودية والإمارات ومصر.',
          'تمييز المتحدثين: يربطه README بخدمة Azure Speech السحابية ولها تكلفتها.',
          'قانون التسجيل: تحمّلك الشروط مسؤولية الموافقة. استأذن من تسجّلهم. هذا ليس استشارة قانونية.',
          'بدائل على الحاسوب: [Meetily](/ar/power-local-llm/meetily-review) أو [Anarlog](/ar/power-local-llm/anarlog-review) أو [Vibe](/ar/power-local-llm/vibe-transcribe-review).',
          'ما تضيفه هذه الصفحة: حد الترخيص وتوفر المتاجر ومسارات البيانات معًا.',
        ],
        note: 'قد تتغير صفحات المتاجر. جرى التحقق في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'ما هو Nomily؟',
        content: [
          '**Nomily مكتبة للتسجيلات مع مسار معالجة: استيراد أو تسجيل، ثم تفريغ، ثم تلخيص، ثم أسئلة.** ويذكر المطوّر الخرائط الذهنية والمهام وإجابات تستشهد بالتسجيل.',
          'يروّج الموقع أيضًا لمسجل Vobot V05E، ويقول المطوّر إن Vobot تصنع العتاد وإن Nomily تطبيق مستقل.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تنزيل تطبيق الهاتف مجاني ويعمل دون خادم خاص بك.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'iPhone / Apple Watch',
            'التفاصيل': '[App Store](https://apps.apple.com/sa/app/nomily-ai/id6811033606) (متجر السعودية، iOS 16 أو أحدث)',
          },
          {
            'الخيار': 'Android',
            'التفاصيل': '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            'الخيار': 'خادم اختياري',
            'التفاصيل': '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'التفاصيل': '[geekis.com](https://geekis.com/en/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: 'الإصدار المُراجَع: 1.1.1 (iPhone)، صدر في 17 ديسمبر 2026 بحسب App Store، وهو أيضًا آخر تحديث جرى التحقق منه، لذا لا يوجد تحذير بتوقف المشروع.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**من README والموقع، ولم يُختبر شيء منها هنا.**',
        ],
        items: [
          '**تفريغ على الجهاز** باستخدام SenseVoice دون مفتاح API.',
          '**طرق أخرى:** Azure Speech بمفتاحك أو خادم faster-whisper على شبكتك.',
          '**ملخصات وأسئلة** عبر OpenAI وAnthropic وGemini وOpenRouter وOllama أو أي نقطة نهاية متوافقة مع OpenAI.',
          '**خادم خاص اختياري** (Docker وNode وPostgres) للمزامنة وروابط المشاركة وWebhooks، ويطلب README معالجين افتراضيين و2 GB من الذاكرة.',
          '**وصول MCP:** يذكر README‏ 52 أداة لوكلاء مثل Claude Desktop أو Cursor عبر ذلك الخادم.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يبقى صوتك على أجهزتك ما لم تستخدم مزودًا سحابيًا.** تقول [سياسة الخصوصية](https://geekis.com/en/privacy.html) المؤرخة في 14 ديسمبر 2026 إنه يُرسل حينها مباشرة إلى المزود الذي ضبطته بعد طلب موافقتك.',
          'وتنص أيضًا على أن التطبيق لا يتضمن أدوات تحليلات أو إعلانات أو تقارير أعطال من طرف ثالث. أما الموقع فيستخدم مراقبة الأخطاء، وبعد الموافقة Reddit Pixel.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود والنقاط المفتوحة',
        items: [
          '**لم يُختبر:** دقة التفريغ والاقتران واستهلاك البطارية والخادم الخاص.',
          '**الأجهزة:** مسجلات Plaud غير مدعومة، ويحتاج DingTalk A1 إلى استيراد بيانات اعتماد مرة واحدة.',
          '**بلد الشركة:** لا تذكر الشروط ولا سياسة الخصوصية بلدًا.',
          '**Android:** رقم الإصدار أعلاه خاص بنسخة iPhone.',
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
            'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني + Pro / MIT',
            'الفرق الرئيسي': 'مساعد اجتماعات لسطح المكتب بتفريغ وتلخيص محليين',
          },
          {
            'التطبيق': '[Anarlog](/ar/power-local-llm/anarlog-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني + Pro / MIT',
            'الفرق الرئيسي': 'دفتر اجتماعات لسطح المكتب بذكاء محلي أو سحابي',
          },
          {
            'التطبيق': '[Vibe](/ar/power-local-llm/vibe-transcribe-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تفريغ ملفات الصوت والفيديو على الحاسوب',
          },
        ],
        note: 'تعمل هذه على الحواسيب لا الهواتف. راجع الشروط الحالية في صفحة كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Nomily دون مسجل Vobot؟',
            a: 'نعم. يذكر المطوّر مسجلات أخرى وApple Watch وميكروفون الهاتف واستيراد الملفات الصوتية.',
          },
          {
            q: 'هل يمكن استخدامه دون سحابة؟',
            a: 'تقول سياسة الخصوصية إن خادم تفريغ محليًا ونموذجًا محليًا يبقيان البيانات على الجهاز أو الشبكة.',
          },
          {
            q: 'هل Nomily مفتوح المصدر؟',
            a: 'لا. يصفه المطوّر بأنه متاح الشيفرة، واستخدامه في فرق تزيد على 10 أشخاص مقيّد.',
          },
          {
            q: 'هل يوجد تطبيق Wear OS؟',
            a: 'ليس بعد بحسب README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Nomily الأفراد والفرق الصغيرة ممن لديهم مسجل مدعوم أو Apple Watch ويريدون اختيار مزوديهم. وعلى الشركات الأكبر توضيح الترخيص أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — شروط الاستخدام، آخر تحديث 14 ديسمبر 2026.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — سياسة الخصوصية، آخر تحديث 14 ديسمبر 2026.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README والترخيص، قُرئا في 25 ديسمبر 2026.',
          '[Nomily website](https://geekis.com/en/) — صفحة المنتج والأسئلة الشائعة، قُرئت في 25 ديسمبر 2026.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — سجل App Store، قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي للحاسوب.',
          '[Anarlog](/ar/power-local-llm/anarlog-review) — دفتر اجتماعات للحاسوب.',
          '[Vibe](/ar/power-local-llm/vibe-transcribe-review) — تفريغ الملفات على حاسوبك.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Nomily：无需订阅的语音笔记应用',
    seoTitle: 'Nomily：无需订阅的语音笔记应用',
    intro: 'Nomily AI 是适用于 iPhone、Apple Watch 和 Android 的应用，可导入录音，并用手机上的模型或你自选的服务商进行转写和总结。本文依据 2026年12月25日读取的[官网](https://geekis.com/en/)、使用条款、隐私政策、GitHub 仓库和 Apple 商店信息编写；PromptQuorum 未安装或测试过。',
    metaDescription: 'Nomily AI 是适用于 iPhone、Apple Watch 和 Android 的免订阅语音笔记应用，可选设备端转写。工作场景下 10 人以内免费。',
    twitterDescription: 'Nomily AI 是适用于 iPhone、Apple Watch 和 Android 的免订阅语音笔记应用，可选设备端转写。工作场景下 10 人以内免费。',
    audience: '有录音设备、iPhone 或 Android 手机，希望免订阅获得转写和总结的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily 评测',
    targetKeywords: [
      'nomily 评测',
      'nomily ai 应用',
      'nomily 录音应用',
      'vobot v05e 应用',
      'iphone 本机转写',
      '自带 api 密钥语音笔记',
      'nomily 自托管',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI 是适用于 iPhone、Apple Watch 和 Android 的免订阅语音笔记应用，可选本机转写。** **个人使用以及公司内不超过 10 人使用时免费，更大团队需要付费许可。**',
    quickAnswerTop: {
      zh: {
        question: 'Nomily 免费吗？',
        answer: '个人使用免费。公司使用仅限 10 人以内，所连接的云服务商另行收费。',
        bullets: [
          '离线转写使用在应用内下载的 SenseVoice 模型。',
          '总结需要 AI 服务商或你自己的 Ollama 服务器。',
          '2026年12月25日查询时，部分欧盟国家的 App Store 没有 iPhone 版。',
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
        label: '安装 Nomily 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Nomily 是什么？',
        anchor: 'what-is-nomily',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '限制与未确认事项',
        anchor: 'limits',
      },
      {
        label: '同类应用与替代方案',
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
            text: 'Nomily AI 把手机、手表或部分蓝牙录音设备的录音变成文字稿和摘要。',
          },
          {
            type: 'plain-terms',
            text: '录音或导入音频后，应用转成文字，再由你选的 AI 模型生成摘要和待办清单。',
          },
        ],
        items: [
          '许可证：源代码按 Nomily Small Team License 1.0.0 公开，但不属于 OSI 定义的开源许可。',
          '账户：无需账户；隐私政策称开发方不运营接收用户内容的服务器。',
          '录音设备：Vobot V05E、TicNote、钉钉 A1、Soundcore Work，另支持 Apple Watch 和手机麦克风。',
          '版本：App Store 上的 1.1.1，2026年12月17日更新。',
          '阶段：使用条款称该软件为预览版。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装或测试 Nomily。功能描述以开发方说法为准。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Nomily 之前',
        content: '**在为它购买录音设备之前，先数清使用人数并确认你所在地区的应用商店。**',
        items: [
          '首页没有突出说明的一点：[使用条款](https://geekis.com/en/terms.html)和[许可证](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE)规定，公司内超过 10 人使用即需付费商业许可。',
          '可用地区：2026年12月25日，Apple 查询服务未返回德国、法国、西班牙、意大利、奥地利和荷兰的 iPhone 版条目；中国大陆也未返回。美国、英国、日本、韩国和台湾地区商店可查到。',
          '说话人区分：README 将其与云服务 Azure Speech 关联，需另付费用。',
          '录音法规：条款要求由用户取得同意，录音前请告知对方。本文不构成法律建议。',
          '电脑端替代选择：[Meetily](/zh/power-local-llm/meetily-review)、[Anarlog](/zh/power-local-llm/anarlog-review) 或 [Vibe](/zh/power-local-llm/vibe-transcribe-review)。',
          '本页补充：许可上限、商店覆盖和数据流向汇总。',
        ],
        note: '商店条目可能变化。核实日期：2026年12月25日。',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'Nomily 是什么？',
        content: [
          '**Nomily 是录音资料库加处理流程：导入或录音、转写、总结、提问。** 开发方介绍了思维导图、待办事项和引用录音原文的回答。',
          '官网也推广 Vobot V05E 录音卡；开发方称硬件由 Vobot 制造，Nomily 是独立应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**手机应用可免费下载，无需自建服务器即可使用。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'iPhone / Apple Watch',
            '说明': '[App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606)（美国区，需 iOS 16 或更高）',
          },
          {
            '项目': 'Android',
            '说明': '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            '项目': '可选服务器',
            '说明': '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            '项目': '官网',
            '说明': '[geekis.com](https://geekis.com/en/)',
          },
          {
            '项目': '隐私政策',
            '说明': '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            '项目': '源代码',
            '说明': '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: '评测版本：1.1.1（iPhone），据 App Store 于 2026年12月17日发布，也是本次核实到的最新更新，因此不显示项目停更警告。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下内容来自 README 和官网，本站均未测试。**',
        ],
        items: [
          '**本机转写**使用 SenseVoice，无需 API 密钥。',
          '**其他方式：**用自己的密钥调用 Azure Speech，或连接局域网内的 faster-whisper 服务器。',
          '**总结与问答**支持 OpenAI、Anthropic、Gemini、OpenRouter、Ollama 或其他 OpenAI 兼容接口。',
          '**可选自托管服务器**（Docker、Node 和 Postgres）提供同步、分享链接和 Webhook；README 要求 2 vCPU 和 2 GB 内存。',
          '**MCP 接入：**README 称通过该服务器向 Claude Desktop、Cursor 等智能体提供 52 个工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**只要不使用云服务商，音频就留在你的设备上。** 2026年12月14日的[隐私政策](https://geekis.com/en/privacy.html)称，使用时会在征得同意后直接发送给你配置的服务商。',
          '政策还称应用不含第三方分析、广告或崩溃上报组件。官网本身使用错误监控，并在同意后启用 Reddit 像素。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未确认事项',
        items: [
          '**未测试：**转写准确度、配对、耗电和自托管服务器。',
          '**设备：**不支持 Plaud 录音设备，钉钉 A1 需要一次性导入凭据。',
          '**公司所在地：**条款和隐私政策均未写明国家。',
          '**Android：**上述版本号指 iPhone 版。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Meetily](/zh/power-local-llm/meetily-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 + Pro / MIT',
            '主要区别': '本地转写和总结的桌面会议助手',
          },
          {
            '应用': '[Anarlog](/zh/power-local-llm/anarlog-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 + Pro / MIT',
            '主要区别': '可选本地或云端 AI 的桌面会议笔记',
          },
          {
            '应用': '[Vibe](/zh/power-local-llm/vibe-transcribe-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '在电脑上转写音频和视频文件',
          },
        ],
        note: '这些工具运行在电脑上而非手机上，最新条款请见各项目页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '没有 Vobot 录音卡能用 Nomily 吗？',
            a: '可以。开发方列出了其他录音设备、Apple Watch、手机麦克风和音频导入。',
          },
          {
            q: '能完全不用云端吗？',
            a: '隐私政策称，使用本地转写服务器和本地模型时，数据留在设备或局域网内。',
          },
          {
            q: 'Nomily 是开源软件吗？',
            a: '不是。开发方称其为源码可见，超过 10 人的团队使用受限。',
          },
          {
            q: '有 Wear OS 版吗？',
            a: 'README 称尚未发布。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nomily 适合拥有受支持录音设备或 Apple Watch、希望自选服务商的个人和小团队。较大的公司应先确认许可。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — 使用条款，2026年12月14日更新。',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — 隐私政策，2026年12月14日更新。',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README 与许可证，2026年12月25日读取。',
          '[Nomily website](https://geekis.com/en/) — 产品页与常见问题，2026年12月25日读取。',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — App Store 信息，2026年12月25日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Meetily](/zh/power-local-llm/meetily-review) — 本地桌面会议助手。',
          '[Anarlog](/zh/power-local-llm/anarlog-review) — 桌面会议笔记。',
          '[Vibe](/zh/power-local-llm/vibe-transcribe-review) — 在电脑上转写文件。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Nomily: 구독 없는 음성 메모 앱',
    seoTitle: 'Nomily: 구독 없는 음성 메모 앱',
    intro: 'Nomily AI는 iPhone, Apple Watch, Android용 앱으로, 녹음을 가져와 휴대전화의 모델이나 직접 고른 제공사를 통해 받아쓰고 요약합니다. 이 리뷰는 2026년 12월 25일에 확인한 [공식 사이트](https://geekis.com/en/), 이용약관, 개인정보 처리방침, GitHub 저장소와 Apple 스토어 정보를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Nomily AI는 iPhone, Apple Watch, Android용 구독 없는 음성 메모 앱으로 기기 내 문자 변환을 선택할 수 있습니다. 직장에서는 10명까지 무료입니다.',
    twitterDescription: 'Nomily AI는 iPhone, Apple Watch, Android용 구독 없는 음성 메모 앱으로 기기 내 문자 변환을 선택할 수 있습니다. 직장에서는 10명까지 무료입니다.',
    audience: '녹음기, iPhone, Android를 쓰며 구독 없이 받아쓰기와 요약을 원하는 분을 위한 글입니다.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'nomily 리뷰',
    targetKeywords: [
      'nomily 리뷰',
      'nomily ai 앱',
      'nomily 녹음 앱',
      'vobot v05e 앱',
      '아이폰 오프라인 받아쓰기',
      'api 키 직접 입력 음성 메모',
      'nomily 셀프호스팅',
    ],
    current_models_mentioned: [
      'SenseVoice',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Apple Watch',
      'Vobot V05E',
    ],
    leadAnswerBlock: '**Nomily AI는 iPhone, Apple Watch, Android용 구독 없는 음성 메모 앱이며 기기 내 받아쓰기를 선택할 수 있습니다.** **개인 용도와 회사 내 사용자 10명 이하는 무료이고, 더 큰 팀은 유료 라이선스가 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Nomily는 무료입니까?',
        answer: '개인 용도는 무료입니다. 회사에서는 10명까지이며 연결한 클라우드 제공사 요금은 별도입니다.',
        bullets: [
          '오프라인에서는 앱에서 내려받은 SenseVoice 모델이 받아씁니다.',
          '요약에는 AI 제공사나 직접 운영하는 Ollama 서버가 필요합니다.',
          '한국 App Store에는 무료로 등록되어 있습니다.',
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
        label: 'Nomily 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Nomily란?',
        anchor: 'what-is-nomily',
      },
      {
        label: '다운로드',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '한계와 미확인 사항',
        anchor: 'limits',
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
        label: '함께 읽기',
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
            text: 'Nomily AI는 휴대전화, 시계, 일부 블루투스 녹음기의 녹음을 글과 요약으로 바꿉니다.',
          },
          {
            type: 'plain-terms',
            text: '녹음하거나 음성 파일을 가져오면 글로 바뀌고, 고른 AI 모델이 요약과 할 일 목록을 만듭니다.',
          },
        ],
        items: [
          '라이선스: Nomily Small Team License 1.0.0으로 소스를 공개하지만 OSI 기준의 오픈 소스는 아닙니다.',
          '계정: 필요 없으며, 개발사는 사용자 콘텐츠를 받는 서버를 운영하지 않는다고 합니다.',
          '녹음기: Vobot V05E, TicNote, DingTalk A1, Soundcore Work와 Apple Watch, 휴대전화 마이크.',
          '버전: App Store의 1.1.1, 2026년 12월 17일 업데이트.',
          '상태: 약관은 이 소프트웨어를 프리뷰라고 부릅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Nomily를 설치하거나 테스트하지 않았습니다. 동작은 개발사 설명 기준입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nomily 설치 전 확인 사항',
        content: '**녹음기를 사기 전에 사용 인원과 사용 중인 App Store를 확인하십시오.**',
        items: [
          '첫 화면에서 강조하지 않는 점: [이용약관](https://geekis.com/en/terms.html)과 [라이선스](https://github.com/nomily-ai/nomily-app/blob/main/LICENSE)에 따라 회사에서 10명을 넘게 쓰면 유료 상업용 라이선스가 필요합니다.',
          '제공 지역: 2026년 12월 25일 Apple 조회 서비스는 독일, 프랑스, 스페인, 이탈리아, 오스트리아, 네덜란드의 iPhone 항목을 반환하지 않았습니다. 미국, 영국, 스위스, 일본, 한국에는 등록되어 있었습니다.',
          '화자 구분: README는 이를 별도 비용이 드는 클라우드 서비스 Azure Speech와 연결합니다.',
          '녹음 관련 법: 약관상 동의 확보는 사용자 책임입니다. 녹음 상대의 동의를 받으십시오. 법률 자문이 아닙니다.',
          '컴퓨터용 대안: [Meetily](/ko/power-local-llm/meetily-review), [Anarlog](/ko/power-local-llm/anarlog-review), [Vibe](/ko/power-local-llm/vibe-transcribe-review).',
          '이 페이지의 추가 정보: 라이선스 한도, 스토어 제공 현황, 데이터 경로를 한곳에 모았습니다.',
        ],
        note: '스토어 정보는 바뀔 수 있습니다. 2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-nomily',
        title: 'Nomily란?',
        content: [
          '**Nomily는 녹음 보관함과 처리 흐름을 갖춘 앱입니다. 가져오기나 녹음, 받아쓰기, 요약, 질문 순입니다.** 개발사는 마인드맵, 할 일, 녹음을 인용하는 답변을 소개합니다.',
          '사이트는 Vobot V05E 녹음기도 홍보합니다. 개발사에 따르면 하드웨어는 Vobot이 만들며 Nomily는 독립 앱입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**모바일 앱은 무료로 내려받으며 자체 서버 없이도 작동합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'iPhone / Apple Watch',
            '내용': '[App Store](https://apps.apple.com/kr/app/nomily-ai/id6811033606) (한국 스토어에서 무료, iOS 16 이상)',
          },
          {
            '항목': 'Android',
            '내용': '[Google Play](https://play.google.com/store/apps/details?id=com.nomily.app)',
          },
          {
            '항목': '선택형 서버',
            '내용': '[self-host](https://github.com/nomily-ai/nomily-app/tree/main/self-host)',
          },
          {
            '항목': '웹사이트',
            '내용': '[geekis.com](https://geekis.com/en/)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[geekis.com/en/privacy](https://geekis.com/en/privacy.html)',
          },
          {
            '항목': '소스 코드',
            '내용': '[nomily-ios](https://github.com/Nomily-Ai/nomily-ios), [nomily-android](https://github.com/Nomily-Ai/nomily-android), [nomily-app](https://github.com/nomily-ai/nomily-app)',
          },
        ],
        note: '검토 버전: 1.1.1(iPhone). App Store 기준 2026년 12월 17일 출시로, 확인한 최신 업데이트이기도 하여 개발 중단 경고는 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**README와 사이트 내용이며 여기서 테스트한 것은 없습니다.**',
        ],
        items: [
          '**기기 내 받아쓰기:** SenseVoice 사용, API 키 불필요.',
          '**다른 방식:** 자신의 키로 Azure Speech를 쓰거나 내 네트워크의 faster-whisper 서버 연결.',
          '**요약과 질의응답:** OpenAI, Anthropic, Gemini, OpenRouter, Ollama 또는 OpenAI 호환 엔드포인트.',
          '**선택형 자체 서버**(Docker, Node, Postgres): 동기화, 공유 링크, 웹훅. README는 2 vCPU와 2 GB RAM을 요구합니다.',
          '**MCP 접근:** README는 이 서버를 통해 Claude Desktop, Cursor 같은 에이전트에 52개 도구를 제공한다고 합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**클라우드 제공사를 쓰기 전까지 음성은 기기에 남습니다.** 2026년 12월 14일자 [개인정보 처리방침](https://geekis.com/en/privacy.html)은 사용할 경우 동의를 받은 뒤 설정한 제공사로 직접 전송한다고 밝힙니다.',
          '또한 앱에 제3자 분석, 광고, 오류 보고 도구가 없다고 합니다. 웹사이트는 오류 모니터링과 동의 시 Reddit 픽셀을 사용합니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계와 미확인 사항',
        items: [
          '**미검증:** 받아쓰기 정확도, 페어링, 배터리 사용, 자체 서버.',
          '**기기:** Plaud 녹음기는 지원하지 않으며 DingTalk A1은 인증 정보를 한 번 가져와야 합니다.',
          '**회사 소재국:** 약관과 처리방침 모두 국가를 명시하지 않습니다.',
          '**Android:** 위 버전 번호는 iPhone 기준입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Meetily](/ko/power-local-llm/meetily-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 + Pro / MIT',
            '주요 차이': '로컬 받아쓰기와 요약을 지원하는 데스크톱 회의 도우미',
          },
          {
            '앱': '[Anarlog](/ko/power-local-llm/anarlog-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 + Pro / MIT',
            '주요 차이': '로컬 또는 클라우드 AI를 고르는 데스크톱 회의 노트',
          },
          {
            '앱': '[Vibe](/ko/power-local-llm/vibe-transcribe-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '컴퓨터에서 음성·영상 파일 받아쓰기',
          },
        ],
        note: '모두 휴대전화가 아닌 컴퓨터용입니다. 최신 조건은 각 프로젝트 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Vobot 녹음기 없이도 쓸 수 있습니까?',
            a: '네. 개발사는 다른 녹음기, Apple Watch, 휴대전화 마이크, 음성 파일 가져오기를 안내합니다.',
          },
          {
            q: '클라우드 없이 완전히 쓸 수 있습니까?',
            a: '처리방침에 따르면 로컬 받아쓰기 서버와 로컬 모델을 쓰면 데이터가 기기나 네트워크에 남습니다.',
          },
          {
            q: 'Nomily는 오픈 소스입니까?',
            a: '아닙니다. 소스 공개형이며 10명을 넘는 팀 사용은 제한됩니다.',
          },
          {
            q: 'Wear OS 앱이 있습니까?',
            a: 'README에 따르면 아직 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Nomily는 지원 녹음기나 Apple Watch가 있고 제공사를 직접 고르려는 개인과 소규모 팀에 맞습니다. 규모가 큰 회사는 라이선스를 먼저 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Nomily terms of use](https://geekis.com/en/terms.html) — 이용약관, 2026년 12월 14일 갱신.',
          '[Nomily privacy policy](https://geekis.com/en/privacy.html) — 개인정보 처리방침, 2026년 12월 14일 갱신.',
          '[nomily-app on GitHub](https://github.com/nomily-ai/nomily-app) — README와 라이선스, 2026년 12월 25일 확인.',
          '[Nomily website](https://geekis.com/en/) — 제품 페이지와 FAQ, 2026년 12월 25일 확인.',
          '[Nomily AI on the App Store](https://apps.apple.com/us/app/nomily-ai/id6811033606) — App Store 정보, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Meetily](/ko/power-local-llm/meetily-review) — 로컬 데스크톱 회의 도우미.',
          '[Anarlog](/ko/power-local-llm/anarlog-review) — 데스크톱 회의 노트.',
          '[Vibe](/ko/power-local-llm/vibe-transcribe-review) — 내 컴퓨터에서 파일 받아쓰기.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
