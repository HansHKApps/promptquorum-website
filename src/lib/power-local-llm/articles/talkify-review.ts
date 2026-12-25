// Talkify Review (macOS dictation on Apple's on-device speech engine)
// Slug: talkify-review. Companion to: yap-dictation-review, fluidvoice-review, voiceink-review.
// Sources (all read 2026-12-25, no hands-on testing): usetalkify.app, github.com/tornikegomareli/Talkify (README, LICENSE,
// releases v1.1.0 of 2026-12-22, issues #133 and #142 as user reports). Free everywhere, no prices to localize. No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://usetalkify.app',
    nugget: {
      angle: 'daily update check',
      fact: 'The website says Talkify makes no network requests, while the README says it makes a daily update check and downloads a speech model once when the user taps Download.',
      sourceUrl: 'https://github.com/tornikegomareli/Talkify',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Talkify Checks for Updates Daily: Before You Install',
    seoTitle: 'Talkify Checks for Updates Daily: Before You Install',
    intro: '[Talkify](https://usetalkify.app) is a free, open-source dictation app for Apple Silicon Macs on macOS 26: hold a key, speak, release, and the text is typed into the app in front. This review is based on the official website and the project\'s GitHub repository, release notes and issue tracker, checked on 25 December 2026; PromptQuorum has not installed or tested Talkify.',
    metaDescription: 'Talkify review: free Mac dictation on Apple’s on-device speech engine. It checks for updates daily and pastes via the clipboard. What to check first.',
    twitterDescription: 'Talkify is free local dictation for macOS 26. Its README lists a daily update check that the website does not mention.',
    audience: 'Mac users who want to know what Talkify needs, when it goes online and where dictated text passes through.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify review',
    targetKeywords: [
      'talkify review',
      'talkify',
      'talkify mac',
      'talkify dictation',
      'free mac dictation app macos 26',
      'apple speechanalyzer dictation',
      'offline dictation notch',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify recognizes speech on your Mac, but the [website\'s](https://usetalkify.app) "no network requests" is not the whole picture: the [README](https://github.com/tornikegomareli/Talkify) says it makes a daily update check and downloads a speech model when you ask.** **The README also says nothing you say is ever sent.**',
    quickAnswerTop: {
      en: {
        question: 'Does Talkify send my voice anywhere?',
        answer: 'Not according to the project: recognition, translation and prompt shaping run on the Mac, and the README says nothing you say is sent. PromptQuorum has not inspected the app’s network traffic.',
        bullets: [
          'Needs macOS 26 (Tahoe) on Apple Silicon.',
          'Free and MIT-licensed, with no account.',
          'Uses Apple Speech by default; Whisper is an optional download.',
          'Dictated text is pasted through the system clipboard.',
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
        label: 'Before You Install Talkify',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Talkify?',
        anchor: 'what-is-talkify',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'Data Flow and Privacy',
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
            text: 'Talkify is a Mac menu-bar and notch app that turns held-key speech into typed text using on-device recognition.',
          },
          {
            type: 'plain-terms',
            text: 'You hold a key, talk, let go, and your words land where the cursor is.',
          },
        ],
        items: [
          'Maintenance: version 1.1.0 was released on 22 December 2026, which is also the last upstream update.',
          'Engines: Apple SpeechAnalyzer by default; Whisper large-v3-turbo since 1.1.0.',
          'Languages: 30 locales across 10 languages, per the website.',
          'Extras: file transcription, translation, Read Aloud and prompt shaping (beta).',
          'Maker: Tornike Gomareli, per the GitHub repository and website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the project\'s website, repository and public issues. PromptQuorum has not installed, run or benchmarked Talkify, so accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Talkify',
        content: '**Know your macOS version and what touches your clipboard.**',
        items: [
          'Not said on the front page: per the [README](https://github.com/tornikegomareli/Talkify), inserted text passes through the system clipboard for up to about half a second, so a clipboard manager or Universal Clipboard can see it.',
          'Known problems, as user reports open on 25 December 2026: [pasting old clipboard contents on macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) and [the app not responding under rapid dictation](https://github.com/tornikegomareli/Talkify/issues/142).',
          'Be careful: it asks for Microphone, Speech Recognition, Accessibility and Input Monitoring permissions.',
          'Alternatives: [Yap](/power-local-llm/yap-dictation-review), [FluidVoice](/power-local-llm/fluidvoice-review) or [VoiceInk](/power-local-llm/voiceink-review).',
          'What this page adds: the network and clipboard facts, the Whisper limits and open reports in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'What Is Talkify?',
        content: [
          '**Talkify is a Swift app that lives in the menu bar and the MacBook notch and shows a live visual while it listens.** Besides dictation it can transcribe dropped audio and video files, translate what you say through Apple\'s Translation framework and read selected text aloud.',
          'The code is public at [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify) under the MIT licence. Its website says the app is small because it carries no speech model of its own and uses the one macOS provides.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Talkify is downloaded as a DMG from the website or GitHub Releases, or installed with Homebrew.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'DMG',
            'How to get it': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) from the latest release',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            Option: 'Website',
            'How to get it': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found; privacy statements are on the website and in the README',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            Option: 'Price',
            'How to get it': 'Free',
          },
        ],
        note: 'Current version 1.1.0, released on 22 December 2026; that is also the last upstream update. Requires macOS 26 on Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'At a Glance',
        content: [
          '**These are the project\'s statements; none has been tested here.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Speech engine',
            'What the sources say': 'Apple SpeechAnalyzer; optional Whisper large-v3-turbo (649 MB)',
          },
          {
            Item: 'Whisper limits',
            'What the sources say': 'English only, macOS 26.7 or later, no live draft',
          },
          {
            Item: 'Languages',
            'What the sources say': '30 locales across 10 languages, including German, Japanese, Korean and Chinese',
          },
          {
            Item: 'Live draft',
            'What the sources say': 'Yes with Apple Speech',
          },
          {
            Item: 'Local API server',
            'What the sources say': 'Not stated',
          },
          {
            Item: 'CPU or GPU',
            'What the sources say': 'Not stated',
          },
        ],
        note: 'The website still describes the app as carrying no speech model; the Whisper option arrived with release 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project says recognition happens entirely on the Mac.** Its [README](https://github.com/tornikegomareli/Talkify) states that no audio is stored, that only local usage figures are kept for the Insights screen, and that apart from the daily update check the app connects only to download a speech model when you tap Download. The [1.1.0 release notes](https://github.com/tornikegomareli/Talkify/releases) say that download comes from Hugging Face.',
          'The website states that Talkify makes no network requests. Treat the README as the more detailed description: an update check is a network request, though the project says it carries none of your speech. Separately, Read Aloud copies a selection through the clipboard where it cannot read it directly, such as on web pages, and restores the old clipboard afterwards.',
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
            App: '[Yap](/power-local-llm/yap-dictation-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Also built for macOS 26 with Apple’s Speech framework',
          },
          {
            App: '[FluidVoice](/power-local-llm/fluidvoice-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Local speech models and optional local text cleanup',
          },
          {
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            Platforms: 'Mac',
            'Price / license': 'Paid / GPL-3.0 source',
            'Key difference': 'Offers Whisper and Parakeet models and an iPhone app sold separately',
          },
        ],
        note: 'Details come from our directory entries; check each project. None was tested against Talkify.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Talkify work on an Intel Mac?',
            a: 'No. The requirements name Apple Silicon and macOS 26.',
          },
          {
            q: 'Can Talkify teach itself names and jargon?',
            a: 'There is a Vocabulary setting; the 1.1.0 release notes say the list is used by Whisper and made no difference to Apple Speech in the project’s testing.',
          },
          {
            q: 'What happens if prompt shaping fails?',
            a: 'Per the README, after an error or a ten-second timeout your raw words are inserted unchanged.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Talkify is a focused, free Mac dictation app that uses what macOS already ships, with open code and a clear local design. Its limits are the macOS 26 and Apple Silicon requirement, the clipboard route for inserted text, open reports about pasting and freezing, and a website that says less about network use than the README does. It suits people on a current Mac who want simple dictation; on an older macOS or for more model choice, look at FluidVoice or VoiceInk.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[usetalkify.app](https://usetalkify.app) — features, requirements and statements, read 25 December 2026.',
          '[GitHub README](https://github.com/tornikegomareli/Talkify) — privacy, requirements and licence.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — version 1.1.0 of 22 December 2026.',
          'Issues [133](https://github.com/tornikegomareli/Talkify/issues/133) and [142](https://github.com/tornikegomareli/Talkify/issues/142) — user reports, open on 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Yap](/power-local-llm/yap-dictation-review) — free dictation on Apple’s Speech framework.',
          '[FluidVoice](/power-local-llm/fluidvoice-review) — open-source Mac dictation with local models.',
          '[VoiceInk](/power-local-llm/voiceink-review) — paid Mac dictation with local models.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Talkify Checks for Updates Daily: Before You Install',
      description: 'Talkify review: free Mac dictation on Apple’s on-device speech engine. It checks for updates daily and pastes via the clipboard. What to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/talkify-review',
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
        audienceType: 'Mac users evaluating local dictation',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Talkify',
          operatingSystem: 'macOS 26',
          softwareVersion: '1.1.0',
          license: 'MIT',
          url: 'https://usetalkify.app',
        },
        {
          '@type': 'Thing',
          name: 'Local AI dictation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/talkify-review',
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
          name: 'Talkify Review',
          item: 'https://www.promptquorum.com/power-local-llm/talkify-review',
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
    title: 'Talkify prüft täglich auf Updates: vor Installation',
    seoTitle: 'Talkify prüft täglich auf Updates: vor Installation',
    intro: '[Talkify](https://usetalkify.app) ist eine kostenlose Open-Source-Diktier-App für Apple-Silicon-Macs mit macOS 26: Taste halten, sprechen, loslassen, und der Text steht in der aktiven App. Grundlage sind die offizielle Website sowie Repository, Versionshinweise und Issue-Tracker auf GitHub, geprüft am 25. Dezember 2026; PromptQuorum hat Talkify weder installiert noch getestet.',
    metaDescription: 'Talkify im Überblick: Gratis-Diktat am Mac mit Apples Spracherkennung. Tägliche Update-Prüfung, Einfügen über die Zwischenablage. Das vorab prüfen.',
    twitterDescription: 'Talkify ist kostenloses lokales Diktat für macOS 26. Die README nennt eine tägliche Update-Prüfung, die die Website nicht erwähnt.',
    audience: 'Für Mac-Nutzer, die wissen wollen, was Talkify braucht, wann es online geht und welchen Weg der diktierte Text nimmt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify Test',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify erfahrungen',
      'talkify diktieren',
      'kostenlose diktier-app macos 26',
      'spracheingabe mac offline',
      'speechanalyzer diktat',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify erkennt Sprache auf Ihrem Mac, doch „keine Netzwerkanfragen“ auf der [Website](https://usetalkify.app) ist nicht das ganze Bild: Laut [README](https://github.com/tornikegomareli/Talkify) prüft die App täglich auf Updates und lädt auf Wunsch ein Sprachmodell.** **Laut README wird nichts gesendet, was Sie sagen.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet Talkify meine Stimme irgendwohin?',
        answer: 'Laut Projekt nicht: Erkennung, Übersetzung und Textformung laufen auf dem Mac, und die README sagt, nichts Gesprochenes werde gesendet. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        bullets: [
          'Benötigt macOS 26 (Tahoe) auf Apple Silicon.',
          'Kostenlos und MIT-lizenziert, ohne Konto.',
          'Standard ist Apple Speech; Whisper ist ein optionaler Download.',
          'Diktierter Text wird über die Zwischenablage eingefügt.',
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
        label: 'Bevor Sie Talkify installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Talkify?',
        anchor: 'what-is-talkify',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Konkurrenten und Alternativen',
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
            text: 'Talkify ist eine Menüleisten- und Notch-App für den Mac, die bei gedrückter Taste Gesprochenes lokal in Text umsetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie halten eine Taste, sprechen, lassen los, und die Wörter stehen an der Cursorposition.',
          },
        ],
        items: [
          'Pflege: Version 1.1.0 erschien am 22. Dezember 2026, das ist zugleich die letzte Aktualisierung.',
          'Engines: standardmäßig Apple SpeechAnalyzer; seit 1.1.0 auch Whisper large-v3-turbo.',
          'Sprachen: laut Website 30 Regionalvarianten in 10 Sprachen.',
          'Extras: Dateitranskription, Übersetzung, Vorlesen und Textformung per Prompt (Beta).',
          'Anbieter: Tornike Gomareli laut Repository und Website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dieser Bericht stützt sich auf Website, Repository und öffentliche Issues. PromptQuorum hat Talkify nicht installiert, ausgeführt oder gemessen; Genauigkeit und Tempo werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Talkify installieren',
        content: '**Kennen Sie Ihre macOS-Version und wissen Sie, was die Zwischenablage berührt.**',
        items: [
          'Was nicht auf der Startseite steht: Laut [README](https://github.com/tornikegomareli/Talkify) liegt eingefügter Text bis zu etwa einer halben Sekunde in der Zwischenablage, sodass ein Clipboard-Manager oder die universelle Zwischenablage ihn sehen kann.',
          'Bekannte Probleme, als Nutzerberichte, offen am 25. Dezember 2026: [altes Einfügen aus der Zwischenablage unter macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) und [keine Reaktion bei schnell aufeinanderfolgendem Diktat](https://github.com/tornikegomareli/Talkify/issues/142).',
          'Vorsicht: Verlangt Zugriff auf Mikrofon, Spracherkennung, Bedienungshilfen und Eingabeüberwachung.',
          'Alternativen: [Yap](/de/power-local-llm/yap-dictation-review), [FluidVoice](/de/power-local-llm/fluidvoice-review) oder [VoiceInk](/de/power-local-llm/voiceink-review).',
          'Was diese Seite ergänzt: Fakten zu Netzwerk und Zwischenablage, Grenzen von Whisper und offene Berichte an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'Was ist Talkify?',
        content: [
          '**Talkify ist eine Swift-App in Menüleiste und MacBook-Notch, die beim Zuhören eine Live-Anzeige zeigt.** Neben dem Diktat transkribiert sie abgelegte Audio- und Videodateien, übersetzt Gesprochenes mit Apples Translation-Framework und liest markierten Text vor.',
          'Der Code liegt unter MIT-Lizenz bei [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify). Laut Website ist die App klein, weil sie kein eigenes Sprachmodell mitbringt, sondern das von macOS nutzt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Talkify gibt es als DMG von der Website oder den GitHub-Releases oder per Homebrew.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'DMG',
            'So erhalten Sie es': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) aus dem neuesten Release',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine eigene Seite gefunden; Angaben stehen auf der Website und in der README',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos',
          },
        ],
        note: 'Aktuelle Version 1.1.0 vom 22. Dezember 2026, zugleich die letzte Aktualisierung. Voraussetzung: macOS 26 auf Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        content: [
          '**Dies sind Angaben des Projekts; nichts davon wurde hier getestet.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Sprach-Engine',
            'Das sagen die Quellen': 'Apple SpeechAnalyzer; optional Whisper large-v3-turbo (649 MB)',
          },
          {
            Punkt: 'Grenzen von Whisper',
            'Das sagen die Quellen': 'Nur Englisch, ab macOS 26.7, ohne Live-Entwurf',
          },
          {
            Punkt: 'Sprachen',
            'Das sagen die Quellen': '30 Regionalvarianten in 10 Sprachen, darunter Deutsch, Japanisch, Koreanisch und Chinesisch',
          },
          {
            Punkt: 'Live-Entwurf',
            'Das sagen die Quellen': 'Ja mit Apple Speech',
          },
          {
            Punkt: 'Lokaler API-Server',
            'Das sagen die Quellen': 'Nicht angegeben',
          },
          {
            Punkt: 'CPU oder GPU',
            'Das sagen die Quellen': 'Nicht angegeben',
          },
        ],
        note: 'Die Website beschreibt die App noch ohne eigenes Sprachmodell; die Whisper-Option kam mit Version 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt geschieht die Erkennung vollständig auf dem Mac.** Laut [README](https://github.com/tornikegomareli/Talkify) wird kein Audio gespeichert, nur lokale Nutzungszahlen für die Insights-Ansicht, und abgesehen von der täglichen Update-Prüfung verbindet sich die App nur zum Herunterladen eines Sprachmodells, wenn Sie „Download“ antippen. Die [Versionshinweise zu 1.1.0](https://github.com/tornikegomareli/Talkify/releases) nennen Hugging Face als Quelle.',
          'Die Website sagt, Talkify stelle keine Netzwerkanfragen. Die README ist die genauere Beschreibung: Eine Update-Prüfung ist eine Netzwerkanfrage, enthält laut Projekt aber nichts Gesprochenes. Außerdem kopiert die Vorlesefunktion eine Markierung über die Zwischenablage, wenn sie sie nicht direkt lesen kann, etwa auf Webseiten, und stellt danach den alten Inhalt wieder her.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Yap](/de/power-local-llm/yap-dictation-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Ebenfalls für macOS 26 mit Apples Speech-Framework',
          },
          {
            App: '[FluidVoice](/de/power-local-llm/fluidvoice-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Gratis / GPL-3.0',
            'Wichtigster Unterschied': 'Lokale Sprachmodelle und optionale lokale Textbereinigung',
          },
          {
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenpflichtig / GPL-3.0-Quellcode',
            'Wichtigster Unterschied': 'Whisper- und Parakeet-Modelle; iPhone-App separat',
          },
        ],
        note: 'Angaben aus unseren Verzeichniseinträgen; prüfen Sie jedes Projekt. Keines wurde gegen Talkify getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft Talkify auf einem Intel-Mac?',
            a: 'Nein. Die Voraussetzungen nennen Apple Silicon und macOS 26.',
          },
          {
            q: 'Kann Talkify Namen und Fachbegriffe lernen?',
            a: 'Es gibt eine Vokabel-Einstellung; laut Hinweisen zu 1.1.0 nutzt Whisper die Liste, bei Apple Speech machte sie in Tests des Projekts keinen Unterschied.',
          },
          {
            q: 'Was passiert, wenn die Textformung scheitert?',
            a: 'Laut README wird bei Fehler oder nach zehn Sekunden Ihr Rohtext unverändert eingefügt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Talkify ist ein schlankes, kostenloses Mac-Diktat, das nutzt, was macOS mitbringt, mit offenem Code und klar lokalem Aufbau. Grenzen: macOS 26 und Apple Silicon als Voraussetzung, der Umweg über die Zwischenablage, offene Berichte zu Einfügen und Hängern und eine Website, die weniger über Netzwerkzugriffe sagt als die README. Passend für Nutzer aktueller Macs, die einfach diktieren wollen; für ältere macOS-Versionen oder mehr Modellauswahl lieber FluidVoice oder VoiceInk ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[usetalkify.app](https://usetalkify.app) — Funktionen, Voraussetzungen und Aussagen, gelesen am 25. Dezember 2026.',
          '[GitHub-README](https://github.com/tornikegomareli/Talkify) — Datenschutz, Voraussetzungen und Lizenz.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — Version 1.1.0 vom 22. Dezember 2026.',
          'Issues [133](https://github.com/tornikegomareli/Talkify/issues/133) und [142](https://github.com/tornikegomareli/Talkify/issues/142) — Nutzerberichte, offen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Yap](/de/power-local-llm/yap-dictation-review) — kostenloses Diktat mit Apples Speech-Framework.',
          '[FluidVoice](/de/power-local-llm/fluidvoice-review) — quelloffenes Mac-Diktat mit lokalen Modellen.',
          '[VoiceInk](/de/power-local-llm/voiceink-review) — kostenpflichtiges Mac-Diktat mit lokalen Modellen.',
          '[Verzeichnis für lokale KI-Apps](/de/directory)',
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
    title: 'Talkify vérifie chaque jour les mises à jour : à savoir',
    seoTitle: 'Talkify vérifie chaque jour les mises à jour : à savoir',
    intro: '[Talkify](https://usetalkify.app) est une application de dictée gratuite et libre pour Mac Apple Silicon sous macOS 26 : on maintient une touche, on parle, on relâche, et le texte est saisi dans l’application active. Cette présentation s’appuie sur le site officiel et sur le dépôt, les notes de version et le suivi des tickets GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Talkify.',
    metaDescription: 'Talkify : dictée gratuite sur Mac avec la reconnaissance vocale d’Apple. Vérification quotidienne des mises à jour et presse-papiers. À vérifier avant.',
    twitterDescription: 'Talkify est une dictée locale gratuite pour macOS 26. Son README mentionne une vérification quotidienne absente du site.',
    audience: 'Pour les utilisateurs de Mac qui veulent savoir ce que Talkify exige, quand il se connecte et par où passe le texte dicté.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify avis',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify avis',
      'dictée talkify',
      'application dictée gratuite macos 26',
      'dictée hors ligne mac',
      'speechanalyzer dictée',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify reconnaît la parole sur votre Mac, mais le « aucune requête réseau » du [site](https://usetalkify.app) ne dit pas tout : d’après le [README](https://github.com/tornikegomareli/Talkify), l’application vérifie chaque jour les mises à jour et télécharge un modèle vocal à votre demande.** **Le README précise que rien de ce que vous dites n’est envoyé.**',
    quickAnswerTop: {
      fr: {
        question: 'Talkify envoie-t-il ma voix quelque part ?',
        answer: 'Pas d’après le projet : reconnaissance, traduction et mise en forme s’exécutent sur le Mac et le README dit que rien de ce qui est dit n’est envoyé. PromptQuorum n’a pas inspecté le trafic réseau.',
        bullets: [
          'Exige macOS 26 (Tahoe) sur Apple Silicon.',
          'Gratuit, sous licence MIT, sans compte.',
          'Apple Speech par défaut ; Whisper en téléchargement facultatif.',
          'Le texte dicté est collé via le presse-papiers.',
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
        label: 'Avant d’installer Talkify',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Talkify ?',
        anchor: 'what-is-talkify',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
      },
      {
        label: 'Flux de données et confidentialité',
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
            text: 'Talkify est une application Mac, dans la barre des menus et l’encoche, qui transforme en texte local ce que vous dites en maintenant une touche.',
          },
          {
            type: 'plain-terms',
            text: 'Vous maintenez une touche, parlez, relâchez, et vos mots arrivent à l’emplacement du curseur.',
          },
        ],
        items: [
          'Suivi : la version 1.1.0 est sortie le 22 décembre 2026, date aussi de la dernière mise à jour.',
          'Moteurs : Apple SpeechAnalyzer par défaut ; Whisper large-v3-turbo depuis la 1.1.0.',
          'Langues : 30 variantes dans 10 langues, selon le site.',
          'En plus : transcription de fichiers, traduction, lecture à voix haute et mise en forme par prompt (bêta).',
          'Éditeur : Tornike Gomareli, d’après le dépôt et le site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette présentation repose sur le site, le dépôt et les tickets publics du projet. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Talkify ; précision et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Talkify',
        content: '**Vérifiez votre version de macOS et ce qui passe par le presse-papiers.**',
        items: [
          'Ce que la page d’accueil ne dit pas : d’après le [README](https://github.com/tornikegomareli/Talkify), le texte inséré transite par le presse-papiers jusqu’à une demi-seconde environ ; un gestionnaire de presse-papiers ou le presse-papiers universel peut donc le voir.',
          'Problèmes connus, signalements d’utilisateurs ouverts au 25 décembre 2026 : [collage d’un ancien contenu sous macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) et [application qui ne répond plus lors de dictées rapprochées](https://github.com/tornikegomareli/Talkify/issues/142).',
          'Prudence : l’application demande Micro, Reconnaissance vocale, Accessibilité et Surveillance de la saisie.',
          'Alternatives : [Yap](/fr/power-local-llm/yap-dictation-review), [FluidVoice](/fr/power-local-llm/fluidvoice-review) ou [VoiceInk](/fr/power-local-llm/voiceink-review).',
          'Ce que cette page apporte : réseau, presse-papiers, limites de Whisper et signalements au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'Qu’est-ce que Talkify ?',
        content: [
          '**Talkify est une application Swift logée dans la barre des menus et l’encoche du MacBook, avec un visuel en direct pendant l’écoute.** Outre la dictée, elle transcrit des fichiers audio et vidéo déposés, traduit la parole avec le framework Translation d’Apple et lit à voix haute un texte sélectionné.',
          'Le code est public sur [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify) sous licence MIT. Le site explique sa petite taille par l’absence de modèle vocal embarqué : l’application utilise celui de macOS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Talkify se télécharge en DMG depuis le site ou les Releases GitHub, ou s’installe avec Homebrew.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'DMG',
            'Comment l’obtenir': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) de la dernière version',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Pas de page distincte trouvée ; les déclarations figurent sur le site et dans le README',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit',
          },
        ],
        note: 'Version actuelle 1.1.0, publiée le 22 décembre 2026, également dernière mise à jour. Il faut macOS 26 sur Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        content: [
          '**Ce sont les déclarations du projet ; rien n’a été testé ici.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Moteur vocal',
            'Ce que disent les sources': 'Apple SpeechAnalyzer ; Whisper large-v3-turbo en option (649 MB)',
          },
          {
            'Élément': 'Limites de Whisper',
            'Ce que disent les sources': 'Anglais seulement, macOS 26.7 ou plus, sans brouillon en direct',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': '30 variantes dans 10 langues, dont l’allemand, le japonais, le coréen et le chinois',
          },
          {
            'Élément': 'Brouillon en direct',
            'Ce que disent les sources': 'Oui avec Apple Speech',
          },
          {
            'Élément': 'Serveur API local',
            'Ce que disent les sources': 'Non indiqué',
          },
          {
            'Élément': 'CPU ou GPU',
            'Ce que disent les sources': 'Non indiqué',
          },
        ],
        note: 'Le site présente encore l’application sans modèle vocal ; l’option Whisper est arrivée avec la 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, la reconnaissance se fait entièrement sur le Mac.** Le [README](https://github.com/tornikegomareli/Talkify) indique qu’aucun audio n’est stocké, seulement des chiffres d’usage locaux pour l’écran Insights, et qu’en dehors de la vérification quotidienne l’application ne se connecte que pour télécharger un modèle quand vous cliquez sur « Download ». Les [notes de la 1.1.0](https://github.com/tornikegomareli/Talkify/releases) précisent que ce téléchargement vient de Hugging Face.',
          'Le site affirme que Talkify n’effectue aucune requête réseau. Le README est la description la plus précise : une vérification de mise à jour est une requête réseau, même si, d’après le projet, elle ne contient rien de votre voix. Par ailleurs, la lecture à voix haute copie la sélection via le presse-papiers quand elle ne peut pas la lire directement, par exemple sur une page web, puis restaure l’ancien contenu.',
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
            Application: '[Yap](/fr/power-local-llm/yap-dictation-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Aussi conçu pour macOS 26 avec le framework Speech d’Apple',
          },
          {
            Application: '[FluidVoice](/fr/power-local-llm/fluidvoice-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Modèles vocaux locaux et nettoyage de texte local facultatif',
          },
          {
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Payant / code GPL-3.0',
            'Différence principale': 'Modèles Whisper et Parakeet ; application iPhone vendue séparément',
          },
        ],
        note: 'Les détails viennent de nos fiches d’annuaire ; vérifiez chaque projet. Aucun n’a été comparé par test à Talkify.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Talkify fonctionne-t-il sur un Mac Intel ?',
            a: 'Non. Les prérequis citent Apple Silicon et macOS 26.',
          },
          {
            q: 'Talkify peut-il apprendre des noms et du jargon ?',
            a: 'Un réglage Vocabulaire existe ; selon les notes de la 1.1.0, Whisper utilise la liste et elle n’a rien changé à Apple Speech dans les essais du projet.',
          },
          {
            q: 'Que se passe-t-il si la mise en forme échoue ?',
            a: 'D’après le README, en cas d’erreur ou après dix secondes, vos mots bruts sont insérés tels quels.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Talkify est une dictée Mac ciblée et gratuite qui exploite ce que macOS fournit déjà, avec un code ouvert et une conception clairement locale. Ses limites : macOS 26 et Apple Silicon obligatoires, texte inséré via le presse-papiers, signalements ouverts sur le collage et les blocages, et un site qui en dit moins que le README sur le réseau. Elle convient aux possesseurs d’un Mac récent qui veulent dicter simplement ; pour un Mac plus ancien ou plus de modèles, voyez FluidVoice ou VoiceInk.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[usetalkify.app](https://usetalkify.app) — fonctions, prérequis et déclarations, consulté le 25 décembre 2026.',
          '[README GitHub](https://github.com/tornikegomareli/Talkify) — confidentialité, prérequis et licence.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — version 1.1.0 du 22 décembre 2026.',
          'Tickets [133](https://github.com/tornikegomareli/Talkify/issues/133) et [142](https://github.com/tornikegomareli/Talkify/issues/142) — signalements d’utilisateurs, ouverts au 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Yap](/fr/power-local-llm/yap-dictation-review) — dictée gratuite avec le framework Speech d’Apple.',
          '[FluidVoice](/fr/power-local-llm/fluidvoice-review) — dictée Mac libre avec modèles locaux.',
          '[VoiceInk](/fr/power-local-llm/voiceink-review) — dictée Mac payante avec modèles locaux.',
          '[Annuaire des applications d’IA locale](/fr/directory)',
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
    title: 'Talkify busca actualizaciones a diario: léelo antes',
    seoTitle: 'Talkify busca actualizaciones a diario: léelo antes',
    intro: '[Talkify](https://usetalkify.app) es una app de dictado gratuita y de código abierto para Mac con Apple Silicon y macOS 26: mantienes una tecla, hablas, sueltas y el texto se escribe en la app que tienes delante. Este análisis se basa en la web oficial y en el repositorio, las notas de versión y las incidencias de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Talkify.',
    metaDescription: 'Talkify: dictado gratis en Mac con el reconocimiento de voz de Apple. Busca actualizaciones a diario y pega con el portapapeles. Qué revisar antes.',
    twitterDescription: 'Talkify es dictado local gratuito para macOS 26. Su README menciona una comprobación diaria que la web no menciona.',
    audience: 'Para usuarios de Mac que quieren saber qué requiere Talkify, cuándo se conecta y por dónde pasa el texto dictado.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify análisis',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify opiniones',
      'dictado talkify',
      'app de dictado gratis macos 26',
      'dictado sin conexión mac',
      'speechanalyzer dictado',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify reconoce la voz en tu Mac, pero el «sin peticiones de red» de la [web](https://usetalkify.app) no lo cuenta todo: según el [README](https://github.com/tornikegomareli/Talkify), busca actualizaciones a diario y descarga un modelo de voz cuando se lo pides.** **El README también dice que nada de lo que dices se envía.**',
    quickAnswerTop: {
      es: {
        question: '¿Talkify envía mi voz a algún sitio?',
        answer: 'Según el proyecto, no: el reconocimiento, la traducción y el formato se ejecutan en el Mac y el README dice que nada hablado se envía. PromptQuorum no ha inspeccionado el tráfico de red.',
        bullets: [
          'Requiere macOS 26 (Tahoe) en Apple Silicon.',
          'Gratis, con licencia MIT y sin cuenta.',
          'Usa Apple Speech por defecto; Whisper es una descarga opcional.',
          'El texto dictado se pega a través del portapapeles.',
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
        label: 'Antes de instalar Talkify',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Talkify?',
        anchor: 'what-is-talkify',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Flujo de datos y privacidad',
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
            text: 'Talkify es una app de la barra de menús y la muesca del Mac que convierte en texto lo que dices mientras mantienes una tecla, con reconocimiento en el equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Mantienes una tecla, hablas, sueltas, y tus palabras aparecen donde está el cursor.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.1.0 salió el 22 de diciembre de 2026, que es también la última actualización.',
          'Motores: Apple SpeechAnalyzer por defecto; Whisper large-v3-turbo desde la 1.1.0.',
          'Idiomas: 30 variantes en 10 idiomas, según la web.',
          'Extras: transcripción de archivos, traducción, lectura en voz alta y formato por prompt (beta).',
          'Autor: Tornike Gomareli, según el repositorio y la web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se apoya en la web, el repositorio y las incidencias públicas. PromptQuorum no ha instalado, ejecutado ni medido Talkify; no valora precisión ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Talkify',
        content: '**Comprueba tu versión de macOS y qué toca el portapapeles.**',
        items: [
          'Lo que no dice la portada: según el [README](https://github.com/tornikegomareli/Talkify), el texto insertado pasa por el portapapeles hasta medio segundo aproximadamente, así que un gestor de portapapeles o el portapapeles universal pueden verlo.',
          'Problemas conocidos, como informes de usuarios abiertos el 25 de diciembre de 2026: [pega contenido antiguo en macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) y [la app no responde con dictados muy seguidos](https://github.com/tornikegomareli/Talkify/issues/142).',
          'Cuidado: pide permisos de Micrófono, Reconocimiento de voz, Accesibilidad y Monitorización de entrada.',
          'Alternativas: [Yap](/es/power-local-llm/yap-dictation-review), [FluidVoice](/es/power-local-llm/fluidvoice-review) o [VoiceInk](/es/power-local-llm/voiceink-review).',
          'Lo que añade esta página: la red, el portapapeles, los límites de Whisper y los informes abiertos en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: '¿Qué es Talkify?',
        content: [
          '**Talkify es una app en Swift que vive en la barra de menús y en la muesca del MacBook y muestra una animación en directo mientras escucha.** Además de dictar, transcribe archivos de audio y vídeo que sueltes encima, traduce lo que dices con el framework Translation de Apple y lee en voz alta el texto seleccionado.',
          'El código es público en [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify) con licencia MIT. La web explica que la app es pequeña porque no trae modelo de voz propio y usa el de macOS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Talkify se descarga como DMG desde la web o las Releases de GitHub, o se instala con Homebrew.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'DMG',
            'Cómo conseguirlo': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) de la última versión',
          },
          {
            'Opción': 'Homebrew',
            'Cómo conseguirlo': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': 'No se ha encontrado página propia; las declaraciones están en la web y en el README',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis',
          },
        ],
        note: 'Versión actual 1.1.0, del 22 de diciembre de 2026, que es también la última actualización. Requiere macOS 26 en Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        content: [
          '**Son afirmaciones del proyecto; aquí no se ha probado ninguna.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Motor de voz',
            'Lo que dicen las fuentes': 'Apple SpeechAnalyzer; Whisper large-v3-turbo opcional (649 MB)',
          },
          {
            Aspecto: 'Límites de Whisper',
            'Lo que dicen las fuentes': 'Solo inglés, macOS 26.7 o posterior, sin borrador en directo',
          },
          {
            Aspecto: 'Idiomas',
            'Lo que dicen las fuentes': '30 variantes en 10 idiomas, entre ellos alemán, japonés, coreano y chino',
          },
          {
            Aspecto: 'Borrador en directo',
            'Lo que dicen las fuentes': 'Sí con Apple Speech',
          },
          {
            Aspecto: 'Servidor API local',
            'Lo que dicen las fuentes': 'No se indica',
          },
          {
            Aspecto: 'CPU o GPU',
            'Lo que dicen las fuentes': 'No se indica',
          },
        ],
        note: 'La web aún describe la app sin modelo de voz; la opción Whisper llegó con la versión 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, el reconocimiento ocurre por completo en el Mac.** El [README](https://github.com/tornikegomareli/Talkify) dice que no se guarda audio, solo cifras de uso locales para la pantalla Insights, y que aparte de la comprobación diaria la app solo se conecta para descargar un modelo cuando pulsas «Download». Las [notas de la 1.1.0](https://github.com/tornikegomareli/Talkify/releases) indican que la descarga viene de Hugging Face.',
          'La web afirma que Talkify no hace peticiones de red. El README es la descripción más precisa: comprobar actualizaciones es una petición de red, aunque según el proyecto no lleva nada de tu voz. Además, la lectura en voz alta copia la selección por el portapapeles cuando no puede leerla directamente, como en páginas web, y después restaura el contenido anterior.',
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
            App: '[Yap](/es/power-local-llm/yap-dictation-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'También pensada para macOS 26 con el framework Speech de Apple',
          },
          {
            App: '[FluidVoice](/es/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Modelos de voz locales y limpieza de texto local opcional',
          },
          {
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'De pago / código GPL-3.0',
            'Diferencia principal': 'Modelos Whisper y Parakeet; la app de iPhone se vende aparte',
          },
        ],
        note: 'Los datos salen de nuestras fichas del directorio; comprueba cada proyecto. Ninguno se ha probado frente a Talkify.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Talkify en un Mac Intel?',
            a: 'No. Los requisitos indican Apple Silicon y macOS 26.',
          },
          {
            q: '¿Puede aprender nombres y jerga?',
            a: 'Hay un ajuste de Vocabulario; según las notas de la 1.1.0, Whisper usa la lista y en las pruebas del proyecto no cambió nada en Apple Speech.',
          },
          {
            q: '¿Qué pasa si falla el formato por prompt?',
            a: 'Según el README, ante un error o a los diez segundos se insertan tus palabras sin cambios.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Talkify es un dictado para Mac centrado y gratuito que aprovecha lo que macOS ya trae, con código abierto y un diseño claramente local. Sus límites: exige macOS 26 y Apple Silicon, el texto pasa por el portapapeles, hay informes abiertos sobre pegado y bloqueos y la web cuenta menos que el README sobre la red. Encaja con quien tenga un Mac reciente y quiera dictar sin complicaciones; con un macOS anterior o si quieres más modelos, mira FluidVoice o VoiceInk.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[usetalkify.app](https://usetalkify.app) — funciones, requisitos y declaraciones, consultado el 25 de diciembre de 2026.',
          '[README de GitHub](https://github.com/tornikegomareli/Talkify) — privacidad, requisitos y licencia.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — versión 1.1.0 del 22 de diciembre de 2026.',
          'Incidencias [133](https://github.com/tornikegomareli/Talkify/issues/133) y [142](https://github.com/tornikegomareli/Talkify/issues/142) — informes de usuarios, abiertos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Yap](/es/power-local-llm/yap-dictation-review) — dictado gratuito con el framework Speech de Apple.',
          '[FluidVoice](/es/power-local-llm/fluidvoice-review) — dictado para Mac de código abierto con modelos locales.',
          '[VoiceInk](/es/power-local-llm/voiceink-review) — dictado de pago para Mac con modelos locales.',
          '[Directorio de apps de IA local](/es/directory)',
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
    title: 'Talkify verifica atualizações todo dia: veja antes',
    seoTitle: 'Talkify verifica atualizações todo dia: veja antes',
    intro: 'O [Talkify](https://usetalkify.app) é um app de ditado gratuito e de código aberto para Macs Apple Silicon com macOS 26: segure uma tecla, fale, solte e o texto é digitado no app em uso. Esta análise se baseia no site oficial e no repositório, nas notas de versão e nas issues do GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Talkify.',
    metaDescription: 'Talkify: ditado grátis no Mac com o reconhecimento de voz da Apple. Verifica atualizações diariamente e cola pela área de transferência. O que conferir.',
    twitterDescription: 'O Talkify é ditado local gratuito para macOS 26. O README cita uma verificação diária que o site não menciona.',
    audience: 'Para usuários de Mac que querem saber o que o Talkify exige, quando ele se conecta e por onde passa o texto ditado.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify análise',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify é bom',
      'ditado talkify',
      'app de ditado grátis macos 26',
      'ditado offline mac',
      'speechanalyzer ditado',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Talkify reconhece a fala no seu Mac, mas o “sem requisições de rede” do [site](https://usetalkify.app) não conta tudo: segundo o [README](https://github.com/tornikegomareli/Talkify), ele verifica atualizações todo dia e baixa um modelo de voz quando você pede.** **O README também diz que nada do que você fala é enviado.**',
    quickAnswerTop: {
      pt: {
        question: 'O Talkify envia minha voz para algum lugar?',
        answer: 'Segundo o projeto, não: reconhecimento, tradução e formatação rodam no Mac e o README diz que nada falado é enviado. A PromptQuorum não inspecionou o tráfego de rede.',
        bullets: [
          'Exige macOS 26 (Tahoe) em Apple Silicon.',
          'Grátis, sob licença MIT e sem conta.',
          'Usa Apple Speech por padrão; o Whisper é um download opcional.',
          'O texto ditado é colado pela área de transferência.',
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
        label: 'Antes de instalar o Talkify',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Talkify?',
        anchor: 'what-is-talkify',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Em resumo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Fluxo de dados e privacidade',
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
            text: 'O Talkify é um app de barra de menus e notch que transforma em texto, no próprio Mac, o que você fala segurando uma tecla.',
          },
          {
            type: 'plain-terms',
            text: 'Você segura uma tecla, fala, solta, e as palavras caem onde está o cursor.',
          },
        ],
        items: [
          'Manutenção: a versão 1.1.0 saiu em 22 de dezembro de 2026, que também é a última atualização.',
          'Mecanismos: Apple SpeechAnalyzer por padrão; Whisper large-v3-turbo desde a 1.1.0.',
          'Idiomas: 30 variantes em 10 idiomas, segundo o site.',
          'Extras: transcrição de arquivos, tradução, leitura em voz alta e formatação por prompt (beta).',
          'Autor: Tornike Gomareli, conforme o repositório e o site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se apoia no site, no repositório e nas issues públicas. A PromptQuorum não instalou, executou nem mediu o Talkify; precisão e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Talkify',
        content: '**Confira sua versão do macOS e o que passa pela área de transferência.**',
        items: [
          'O que a página inicial não diz: segundo o [README](https://github.com/tornikegomareli/Talkify), o texto inserido passa pela área de transferência por até cerca de meio segundo, e um gerenciador de área de transferência ou a área universal podem vê-lo.',
          'Problemas conhecidos, como relatos de usuários abertos em 25 de dezembro de 2026: [colagem de conteúdo antigo no macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) e [app sem resposta com ditados muito seguidos](https://github.com/tornikegomareli/Talkify/issues/142).',
          'Atenção: pede permissões de Microfone, Reconhecimento de Fala, Acessibilidade e Monitoramento de Entrada.',
          'Alternativas: [Yap](/pt/power-local-llm/yap-dictation-review), [FluidVoice](/pt/power-local-llm/fluidvoice-review) ou [VoiceInk](/pt/power-local-llm/voiceink-review).',
          'O que esta página acrescenta: rede, área de transferência, limites do Whisper e relatos abertos num só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'O que é o Talkify?',
        content: [
          '**O Talkify é um app em Swift que fica na barra de menus e no notch do MacBook, com um visual ao vivo enquanto ouve.** Além do ditado, ele transcreve arquivos de áudio e vídeo soltos sobre ele, traduz a fala com o framework Translation da Apple e lê em voz alta o texto selecionado.',
          'O código é público em [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify) sob licença MIT. O site explica que o app é pequeno porque não traz modelo de voz próprio e usa o do macOS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Talkify é baixado como DMG pelo site ou pelas Releases do GitHub, ou instalado com o Homebrew.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'DMG',
            'Como obter': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) da versão mais recente',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página própria encontrada; as declarações estão no site e no README',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis',
          },
        ],
        note: 'Versão atual 1.1.0, de 22 de dezembro de 2026, também a última atualização. Exige macOS 26 em Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Em resumo',
        content: [
          '**São afirmações do projeto; nada foi testado aqui.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Mecanismo de voz',
            'O que as fontes dizem': 'Apple SpeechAnalyzer; Whisper large-v3-turbo opcional (649 MB)',
          },
          {
            Item: 'Limites do Whisper',
            'O que as fontes dizem': 'Só inglês, macOS 26.7 ou superior, sem rascunho ao vivo',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': '30 variantes em 10 idiomas, entre eles alemão, japonês, coreano e chinês',
          },
          {
            Item: 'Rascunho ao vivo',
            'O que as fontes dizem': 'Sim com Apple Speech',
          },
          {
            Item: 'Servidor de API local',
            'O que as fontes dizem': 'Não informado',
          },
          {
            Item: 'CPU ou GPU',
            'O que as fontes dizem': 'Não informado',
          },
        ],
        note: 'O site ainda descreve o app sem modelo de voz; a opção Whisper chegou com a versão 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, o reconhecimento acontece inteiramente no Mac.** O [README](https://github.com/tornikegomareli/Talkify) diz que nenhum áudio é guardado, só números de uso locais para a tela Insights, e que além da verificação diária o app só se conecta para baixar um modelo quando você toca em “Download”. As [notas da 1.1.0](https://github.com/tornikegomareli/Talkify/releases) informam que o download vem do Hugging Face.',
          'O site afirma que o Talkify não faz requisições de rede. O README é a descrição mais precisa: verificar atualizações é uma requisição de rede, embora, segundo o projeto, não leve nada da sua voz. Além disso, a leitura em voz alta copia a seleção pela área de transferência quando não consegue lê-la diretamente, como em páginas web, e depois restaura o conteúdo anterior.',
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
            App: '[Yap](/pt/power-local-llm/yap-dictation-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Também feito para macOS 26 com o framework Speech da Apple',
          },
          {
            App: '[FluidVoice](/pt/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Modelos de voz locais e limpeza de texto local opcional',
          },
          {
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pago / código GPL-3.0',
            'Principal diferença': 'Modelos Whisper e Parakeet; o app de iPhone é vendido à parte',
          },
        ],
        note: 'Os dados vêm das nossas fichas do diretório; confira cada projeto. Nenhum foi testado contra o Talkify.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Talkify roda em Mac Intel?',
            a: 'Não. Os requisitos citam Apple Silicon e macOS 26.',
          },
          {
            q: 'Ele aprende nomes e jargões?',
            a: 'Há um ajuste de Vocabulário; segundo as notas da 1.1.0, o Whisper usa a lista e, nos testes do projeto, ela não mudou nada no Apple Speech.',
          },
          {
            q: 'O que acontece se a formatação falhar?',
            a: 'Segundo o README, após erro ou dez segundos suas palavras são inseridas sem alteração.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Talkify é um ditado para Mac focado e gratuito que aproveita o que o macOS já traz, com código aberto e desenho claramente local. Limites: exige macOS 26 e Apple Silicon, o texto passa pela área de transferência, há relatos abertos sobre colagem e travamentos e o site diz menos que o README sobre a rede. Serve para quem tem um Mac recente e quer ditar sem complicação; com um macOS anterior ou para ter mais modelos, veja FluidVoice ou VoiceInk.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[usetalkify.app](https://usetalkify.app) — recursos, requisitos e declarações, consultado em 25 de dezembro de 2026.',
          '[README no GitHub](https://github.com/tornikegomareli/Talkify) — privacidade, requisitos e licença.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — versão 1.1.0 de 22 de dezembro de 2026.',
          'Issues [133](https://github.com/tornikegomareli/Talkify/issues/133) e [142](https://github.com/tornikegomareli/Talkify/issues/142) — relatos de usuários, abertos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Yap](/pt/power-local-llm/yap-dictation-review) — ditado grátis com o framework Speech da Apple.',
          '[FluidVoice](/pt/power-local-llm/fluidvoice-review) — ditado para Mac de código aberto com modelos locais.',
          '[VoiceInk](/pt/power-local-llm/voiceink-review) — ditado pago para Mac com modelos locais.',
          '[Diretório de apps de IA local](/pt/directory)',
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
    title: 'Talkifyは毎日更新を確認：導入前に知ること',
    seoTitle: 'Talkifyは毎日更新を確認：導入前に知ること',
    intro: '[Talkify](https://usetalkify.app)はmacOS 26のApple Silicon Mac向けの無料オープンソース音声入力アプリで、キーを押して話し、離すと使用中のアプリに文字が入力されます。本記事は公式サイトと、GitHubのリポジトリ、リリースノート、課題一覧を2026年12月25日に確認して作成しました。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'TalkifyはAppleの端末内音声認識を使う無料のMac音声入力アプリです。毎日の更新確認とクリップボード経由の入力があります。導入前の確認点を整理します。',
    twitterDescription: 'TalkifyはmacOS 26向けの無料ローカル音声入力。READMEには、サイトに書かれていない毎日の更新確認があります。',
    audience: 'Talkifyに何が必要で、いつ通信し、入力した文章がどこを通るかを知りたいMacユーザー向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify レビュー',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify レビュー',
      'talkify 音声入力',
      'mac 無料 音声入力 macos 26',
      'mac オフライン 音声入力',
      'speechanalyzer 音声入力',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkifyの音声認識はMac上で行われますが、[公式サイト](https://usetalkify.app)の「ネットワーク通信なし」がすべてではありません。[README](https://github.com/tornikegomareli/Talkify)によると毎日更新を確認し、ユーザーの操作で音声モデルもダウンロードします。** **READMEは、話した内容は送信されないとも述べています。**',
    quickAnswerTop: {
      ja: {
        question: 'Talkifyは音声をどこかに送りますか？',
        answer: 'プロジェクトによれば送りません。認識、翻訳、文章整形はMac上で行われ、READMEは話した内容は送信されないと述べています。PromptQuorumは通信内容を調べていません。',
        bullets: [
          'Apple SiliconのmacOS 26(Tahoe)が必要です。',
          '無料でMITライセンス、アカウント不要です。',
          '標準はApple Speech、Whisperは任意のダウンロードです。',
          '入力した文章はクリップボード経由で貼り付けられます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Talkifyをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Talkifyとは',
        anchor: 'what-is-talkify',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '早見表',
        anchor: 'at-a-glance',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替',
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
            text: 'Talkifyは、メニューバーとノッチに常駐し、キーを押している間の話し声を端末内で文字にするMac用アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーを押して話し、離すと、カーソル位置に文章が現れます。',
          },
        ],
        items: [
          '保守状況：バージョン1.1.0は2026年12月22日公開で、これが最新の更新でもあります。',
          'エンジン：標準はApple SpeechAnalyzer。1.1.0からWhisper large-v3-turboも使えます。',
          '言語：公式サイトによると10言語・30ロケール。',
          '追加機能：ファイルの文字起こし、翻訳、読み上げ、プロンプトによる整形(ベータ)。',
          '開発者：リポジトリと公式サイトによるとTornike Gomareli氏。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事は公式サイト、リポジトリ、公開された課題に基づきます。PromptQuorumはインストール・実行・計測していないため、精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Talkifyをインストールする前に',
        content: '**macOSのバージョンと、クリップボードを通るものを確認してください。**',
        items: [
          'トップページにない点：[README](https://github.com/tornikegomareli/Talkify)によると、入力する文章は最大で約0.5秒クリップボードを通るため、クリップボード管理ツールやユニバーサルクリップボードから見える可能性があります。',
          '既知の問題(2026年12月25日時点で未解決の利用者報告)：[macOS 27で以前のクリップボード内容が貼り付けられる](https://github.com/tornikegomareli/Talkify/issues/133)、[短い間隔の入力でアプリが応答しなくなる](https://github.com/tornikegomareli/Talkify/issues/142)。',
          '注意：マイク、音声認識、アクセシビリティ、入力監視の許可を求めます。',
          '代替：[Yap](/ja/power-local-llm/yap-dictation-review)、[FluidVoice](/ja/power-local-llm/fluidvoice-review)、[VoiceInk](/ja/power-local-llm/voiceink-review)。',
          'このページが加える情報：通信、クリップボード、Whisperの制限、未解決の報告を一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'Talkifyとは',
        content: [
          '**TalkifyはメニューバーとMacBookのノッチに常駐するSwift製アプリで、聞き取り中はライブ表示が出ます。** 音声入力に加え、ドロップした音声・動画ファイルの文字起こし、AppleのTranslationフレームワークによる翻訳、選択テキストの読み上げができます。',
          'コードは[tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify)でMITライセンスで公開されています。公式サイトは、独自の音声モデルを持たずmacOSのものを使うためアプリが小さいと説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式サイトかGitHub ReleasesからDMGをダウンロードするか、Homebrewでインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'DMG',
            '入手方法': '最新リリースの[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg)',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '専用ページは見つからず、説明は公式サイトとREADMEにあります',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/tornikegomareli/Talkify)、MIT',
          },
          {
            '項目': '価格',
            '入手方法': '無料',
          },
        ],
        note: '最新版は2026年12月22日の1.1.0で、直近の更新もこの日です。Apple SiliconのmacOS 26が必要です。',
      },
      features: {
        id: 'at-a-glance',
        title: '早見表',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは検証していません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '音声エンジン',
            '情報源の記載': 'Apple SpeechAnalyzer。任意でWhisper large-v3-turbo(649 MB)',
          },
          {
            '項目': 'Whisperの制限',
            '情報源の記載': '英語のみ、macOS 26.7以降、ライブ下書きなし',
          },
          {
            '項目': '言語',
            '情報源の記載': '10言語・30ロケール(日本語、ドイツ語、韓国語、中国語を含む)',
          },
          {
            '項目': 'ライブ下書き',
            '情報源の記載': 'Apple Speech使用時は対応',
          },
          {
            '項目': 'ローカルAPIサーバー',
            '情報源の記載': '記載なし',
          },
          {
            '項目': 'CPU/GPU',
            '情報源の記載': '記載なし',
          },
        ],
        note: '公式サイトは今も音声モデルを持たないと説明していますが、Whisperの選択肢は1.1.0で加わりました。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、認識はすべてMac上で行われます。** [README](https://github.com/tornikegomareli/Talkify)は、音声は保存せず、Insights画面用の利用統計だけを端末に残し、毎日の更新確認を除けば「Download」を押してモデルを取得するときだけ接続すると述べています。[1.1.0のリリースノート](https://github.com/tornikegomareli/Talkify/releases)によると、取得元はHugging Faceです。',
          '公式サイトはTalkifyはネットワークリクエストをしないと述べています。より詳しいのはREADMEの説明です。更新確認は通信ですが、プロジェクトによれば話した内容は含まれません。また、読み上げ機能はウェブページのように直接読めない場合、選択範囲をクリップボード経由でコピーし、後で元の内容に戻します。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Yap](/ja/power-local-llm/yap-dictation-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '同じくmacOS 26向けでAppleのSpeechフレームワークを使用',
          },
          {
            'アプリ': '[FluidVoice](/ja/power-local-llm/fluidvoice-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '無料 / GPL-3.0',
            '主な違い': 'ローカル音声モデルと任意のローカル文章整理',
          },
          {
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '有料 / ソースはGPL-3.0',
            '主な違い': 'WhisperとParakeetのモデル。iPhone版は別売り',
          },
        ],
        note: '内容は当サイトのディレクトリ掲載情報です。各プロジェクトで確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Intel Macで使えますか？',
            a: '使えません。要件はApple SiliconとmacOS 26です。',
          },
          {
            q: '固有名詞や専門用語を覚えられますか？',
            a: '語彙の設定があります。1.1.0のリリースノートによると、一覧はWhisperが利用し、プロジェクトの検証ではApple Speechに違いはありませんでした。',
          },
          {
            q: '整形に失敗するとどうなりますか？',
            a: 'READMEによると、エラーや10秒超過の場合は話したままの文章がそのまま入力されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'TalkifyはmacOS標準の機能を活かした無料の音声入力アプリで、コードは公開され、ローカル中心の設計です。制限は、macOS 26とApple Siliconが必須なこと、文章がクリップボードを通ること、貼り付けや応答停止の報告が未解決なこと、通信について公式サイトの説明がREADMEより少ないことです。新しいMacで手軽に入力したい人向けで、古いmacOSやモデル選択を重視するならFluidVoiceやVoiceInkを検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[usetalkify.app](https://usetalkify.app) — 機能、要件、説明(2026年12月25日確認)。',
          '[GitHubのREADME](https://github.com/tornikegomareli/Talkify) — プライバシー、要件、ライセンス。',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — 2026年12月22日の1.1.0。',
          '課題[133](https://github.com/tornikegomareli/Talkify/issues/133)と[142](https://github.com/tornikegomareli/Talkify/issues/142) — 利用者の報告(2026年12月25日時点で未解決)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Yap](/ja/power-local-llm/yap-dictation-review) — AppleのSpeechフレームワークを使う無料音声入力。',
          '[FluidVoice](/ja/power-local-llm/fluidvoice-review) — ローカルモデルのオープンソースMac音声入力。',
          '[VoiceInk](/ja/power-local-llm/voiceink-review) — ローカルモデルの有料Mac音声入力。',
          '[ローカルAIアプリ一覧](/ja/directory)',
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
    title: 'Talkify 每天检查更新：安装前需要知道的事',
    seoTitle: 'Talkify 每天检查更新：安装前需要知道的事',
    intro: '[Talkify](https://usetalkify.app) 是一款免费开源的 Mac 听写应用，面向运行 macOS 26 的 Apple 芯片机型：按住按键说话，松开后文字就输入到当前应用。本文依据官网以及 GitHub 仓库、版本说明和问题列表撰写（查阅日期 2026 年 12 月 25 日），PromptQuorum 未安装或测试过它。',
    metaDescription: 'Talkify 是使用 Apple 设备端语音识别的免费 Mac 听写应用。它每天检查更新，并经剪贴板输入文字。本文整理安装前应核对的隐私、系统要求与已知问题。',
    twitterDescription: 'Talkify 是面向 macOS 26 的免费本地听写。README 提到官网没写的每日更新检查。',
    audience: '适合想了解 Talkify 有哪些系统要求、何时联网、口述文字经过哪里的 Mac 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify 评测',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify 评测',
      'talkify 听写',
      '免费 mac 听写 macos 26',
      'mac 离线 语音输入',
      'speechanalyzer 听写',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify 在你的 Mac 上识别语音，但[官网](https://usetalkify.app)所说的“没有任何网络请求”并非全部：[README](https://github.com/tornikegomareli/Talkify) 称它每天检查一次更新，并在你要求时下载语音模型。** **README 同时称你说的内容不会被发送。**',
    quickAnswerTop: {
      zh: {
        question: 'Talkify 会把我的声音发到哪里吗？',
        answer: '项目称不会：识别、翻译和提示词整理都在 Mac 上完成，README 称口述内容不会被发送。PromptQuorum 未检查过其网络流量。',
        bullets: [
          '需要 Apple 芯片上的 macOS 26（Tahoe）。',
          '免费、MIT 许可、无需账号。',
          '默认使用 Apple Speech，Whisper 为可选下载。',
          '口述文字通过系统剪贴板粘贴。',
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
        label: '安装 Talkify 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Talkify 是什么？',
        anchor: 'what-is-talkify',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '同类产品与替代方案',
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
            text: 'Talkify 是常驻菜单栏和刘海区域的 Mac 应用，按住按键说话即可在本机转成文字。',
          },
          {
            type: 'plain-terms',
            text: '按住按键、说话、松开，文字就出现在光标处。',
          },
        ],
        items: [
          '维护情况：1.1.0 版于 2026 年 12 月 22 日发布，这也是最近一次更新。',
          '引擎：默认 Apple SpeechAnalyzer；1.1.0 起可选 Whisper large-v3-turbo。',
          '语言：官网称支持 10 种语言的 30 个地区变体。',
          '附加功能：文件转写、翻译、朗读和提示词整理（测试版）。',
          '开发者：据仓库和官网为 Tornike Gomareli。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于项目官网、仓库和公开问题。PromptQuorum 未安装、运行或测量过 Talkify，因此不评价准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Talkify 之前',
        content: '**先确认系统版本，以及哪些内容会经过剪贴板。**',
        items: [
          '首页没写的一点：[README](https://github.com/tornikegomareli/Talkify) 称插入的文字会在系统剪贴板停留约半秒以内，剪贴板管理器或通用剪贴板可能看到它。',
          '已知问题（用户报告，2026 年 12 月 25 日仍未关闭）：[macOS 27 上粘贴出旧的剪贴板内容](https://github.com/tornikegomareli/Talkify/issues/133)和[连续快速听写时应用无响应](https://github.com/tornikegomareli/Talkify/issues/142)。',
          '需要留意：它要求麦克风、语音识别、辅助功能和输入监控权限。',
          '替代方案：[Yap](/zh/power-local-llm/yap-dictation-review)、[FluidVoice](/zh/power-local-llm/fluidvoice-review) 或 [VoiceInk](/zh/power-local-llm/voiceink-review)。',
          '本页补充：把联网、剪贴板、Whisper 限制和未关闭的报告放在一处。',
        ],
        note: '查阅日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'Talkify 是什么？',
        content: [
          '**Talkify 是一款 Swift 应用，常驻菜单栏和 MacBook 刘海区域，聆听时显示实时动画。** 除了听写，它还能转写拖入的音频和视频文件，用 Apple 的 Translation 框架翻译口述内容，并朗读选中的文字。',
          '代码以 MIT 许可发布在 [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify)。官网解释说应用体积小是因为不自带语音模型，而是使用 macOS 提供的模型。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**可从官网或 GitHub Releases 下载 DMG，或用 Homebrew 安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'DMG',
            '获取方式': '最新版本的 [Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg)',
          },
          {
            '选项': 'Homebrew',
            '获取方式': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            '选项': '官网',
            '获取方式': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '未找到单独页面，相关说明见官网和 README',
          },
          {
            '选项': '源代码',
            '获取方式': '[GitHub](https://github.com/tornikegomareli/Talkify)，MIT',
          },
          {
            '选项': '价格',
            '获取方式': '免费',
          },
        ],
        note: '当前版本为 2026 年 12 月 22 日发布的 1.1.0，这也是最近一次更新。需要 Apple 芯片上的 macOS 26。',
      },
      features: {
        id: 'at-a-glance',
        title: '一览',
        content: [
          '**以下为项目方说法，本站均未测试。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': '语音引擎',
            '来源说法': 'Apple SpeechAnalyzer；可选 Whisper large-v3-turbo（649 MB）',
          },
          {
            '项目': 'Whisper 限制',
            '来源说法': '仅英语，需 macOS 26.7 及以上，没有实时草稿',
          },
          {
            '项目': '语言',
            '来源说法': '10 种语言 30 个地区变体，含中文、德语、日语、韩语',
          },
          {
            '项目': '实时草稿',
            '来源说法': '使用 Apple Speech 时支持',
          },
          {
            '项目': '本地 API 服务',
            '来源说法': '未说明',
          },
          {
            '项目': 'CPU 或 GPU',
            '来源说法': '未说明',
          },
        ],
        note: '官网仍称应用不带语音模型；Whisper 选项随 1.1.0 版加入。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称识别完全在 Mac 上进行。** [README](https://github.com/tornikegomareli/Talkify) 称不保存任何音频，只在本地保留供 Insights 页面使用的使用统计；除每日更新检查外，仅当你点击“Download”下载语音模型时才联网。[1.1.0 版本说明](https://github.com/tornikegomareli/Talkify/releases)称下载来源是 Hugging Face。',
          '官网称 Talkify 不发起任何网络请求。README 的说明更详细：检查更新本身就是一次网络请求，但项目称其中不含你口述的内容。另外，当朗读功能无法直接读取选区（例如网页）时，会通过剪贴板复制内容，之后恢复原剪贴板。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Yap](/zh/power-local-llm/yap-dictation-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '同样面向 macOS 26，使用 Apple 的 Speech 框架',
          },
          {
            '应用': '[FluidVoice](/zh/power-local-llm/fluidvoice-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / GPL-3.0',
            '主要区别': '本地语音模型，可选本地文本整理',
          },
          {
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '平台': 'Mac',
            '价格 / 许可证': '付费 / 源码 GPL-3.0',
            '主要区别': '支持 Whisper 和 Parakeet 模型；iPhone 版另售',
          },
        ],
        note: '信息来自本站目录条目，请向各项目核实。我们未将它们与 Talkify 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Intel Mac 能用吗？',
            a: '不能。要求是 Apple 芯片和 macOS 26。',
          },
          {
            q: '能学会人名和术语吗？',
            a: '有词汇设置；1.1.0 版本说明称该词表由 Whisper 使用，在项目测试中对 Apple Speech 没有影响。',
          },
          {
            q: '提示词整理失败怎么办？',
            a: 'README 称出错或超过十秒时，会原样插入你说的内容。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Talkify 是一款专注、免费的 Mac 听写工具，利用 macOS 自带能力，代码公开，设计以本地为主。局限在于：必须 macOS 26 和 Apple 芯片、文字经过剪贴板、关于粘贴和卡死的问题尚未关闭，且官网对联网的说明少于 README。适合想简单听写的新款 Mac 用户；旧版 macOS 或想要更多模型可看 FluidVoice 或 VoiceInk。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[usetalkify.app](https://usetalkify.app) — 功能、要求与说明，2026 年 12 月 25 日查阅。',
          '[GitHub README](https://github.com/tornikegomareli/Talkify) — 隐私、要求与许可。',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — 2026 年 12 月 22 日的 1.1.0 版。',
          '问题 [133](https://github.com/tornikegomareli/Talkify/issues/133) 和 [142](https://github.com/tornikegomareli/Talkify/issues/142) — 用户报告，2026 年 12 月 25 日仍未关闭。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Yap](/zh/power-local-llm/yap-dictation-review) — 基于 Apple Speech 框架的免费听写。',
          '[FluidVoice](/zh/power-local-llm/fluidvoice-review) — 开源 Mac 听写，使用本地模型。',
          '[VoiceInk](/zh/power-local-llm/voiceink-review) — 付费 Mac 听写，使用本地模型。',
          '[本地 AI 应用目录](/zh/directory)',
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
    title: 'Talkify يتحقق من التحديثات يومياً: اعرف قبل التثبيت',
    seoTitle: 'Talkify يتحقق من التحديثات يومياً: اعرف قبل التثبيت',
    intro: '[Talkify](https://usetalkify.app) تطبيق إملاء مجاني مفتوح المصدر لأجهزة Mac بشرائح Apple Silicon على macOS 26: اضغط مفتاحاً وتكلّم ثم ارفع إصبعك فيُكتب النص في التطبيق الأمامي. يستند هذا العرض إلى الموقع الرسمي ومستودع GitHub وملاحظات الإصدارات وسجل المشكلات كما اطّلعنا عليها في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'Talkify إملاء مجاني على Mac بمحرك Apple المحلي. يتحقق من التحديثات يومياً ويلصق النص عبر الحافظة. ما ينبغي فحصه قبل التثبيت.',
    twitterDescription: 'Talkify إملاء محلي مجاني لنظام macOS 26. يذكر README تحققاً يومياً لا يرد في الموقع.',
    audience: 'لمستخدمي Mac الذين يريدون معرفة متطلبات Talkify ومتى يتصل بالشبكة وأين يمر النص المُملى.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Talkify',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'مراجعة talkify',
      'إملاء talkify',
      'تطبيق إملاء مجاني macos 26',
      'إملاء دون إنترنت ماك',
      'speechanalyzer إملاء',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يتعرّف Talkify على الكلام على جهازك، لكن عبارة «لا طلبات شبكة» في [الموقع](https://usetalkify.app) ليست الصورة كاملة: يقول [README](https://github.com/tornikegomareli/Talkify) إنه يتحقق من التحديثات يومياً وينزّل نموذجاً صوتياً عند طلبك.** **ويقول README أيضاً إن ما تقوله لا يُرسل أبداً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Talkify صوتي إلى أي مكان؟',
        answer: 'لا بحسب المشروع: التعرّف والترجمة وصياغة النص تجري على جهاز Mac ويقول README إن ما تقوله لا يُرسل. لم يفحص PromptQuorum حركة الشبكة.',
        bullets: [
          'يتطلب macOS 26 (Tahoe) على Apple Silicon.',
          'مجاني برخصة MIT ودون حساب.',
          'يستخدم Apple Speech افتراضياً، وWhisper تنزيل اختياري.',
          'يُلصق النص المُملى عبر حافظة النظام.',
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
        label: 'قبل تثبيت Talkify',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Talkify؟',
        anchor: 'what-is-talkify',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'لمحة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'تدفق البيانات والخصوصية',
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
        label: 'الحكم',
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
            text: 'Talkify تطبيق في شريط القوائم ونتوء Mac يحوّل ما تقوله أثناء ضغط مفتاح إلى نص على الجهاز نفسه.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مفتاحاً وتتكلم ثم ترفعه، فتظهر كلماتك عند المؤشر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.1.0 في 22 ديسمبر 2026 وهو أيضاً آخر تحديث.',
          'المحركات: Apple SpeechAnalyzer افتراضياً، وWhisper large-v3-turbo منذ 1.1.0.',
          'اللغات: 30 نسخة إقليمية في 10 لغات بحسب الموقع.',
          'إضافات: تحويل الملفات والترجمة والقراءة بصوت عالٍ وصياغة النص بالتوجيهات (تجريبية).',
          'المطوّر: Tornike Gomareli بحسب المستودع والموقع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يعتمد هذا العرض على الموقع والمستودع والمشكلات العامة. لم يثبّت PromptQuorum التطبيق ولم يشغّله أو يقِسه، لذا لا نقيّم الدقة أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Talkify',
        content: '**تأكد من إصدار macOS وممّا يمر عبر الحافظة.**',
        items: [
          'ما لا تذكره الصفحة الرئيسية: يقول [README](https://github.com/tornikegomareli/Talkify) إن النص المُدرج يمر بحافظة النظام لمدة تصل إلى نحو نصف ثانية، فقد يراه مدير الحافظة أو الحافظة العامة.',
          'مشكلات معروفة، تقارير مستخدمين مفتوحة في 25 ديسمبر 2026: [لصق محتوى قديم على macOS 27](https://github.com/tornikegomareli/Talkify/issues/133) و[توقف التطبيق عن الاستجابة مع الإملاء المتتابع](https://github.com/tornikegomareli/Talkify/issues/142).',
          'احذر: يطلب أذونات الميكروفون والتعرّف على الكلام وإمكانية الوصول ومراقبة الإدخال.',
          'البدائل: [Yap](/ar/power-local-llm/yap-dictation-review) أو [FluidVoice](/ar/power-local-llm/fluidvoice-review) أو [VoiceInk](/ar/power-local-llm/voiceink-review).',
          'ما تضيفه هذه الصفحة: الشبكة والحافظة وقيود Whisper والتقارير المفتوحة في مكان واحد.',
        ],
        note: 'تم الاطلاع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'ما هو Talkify؟',
        content: [
          '**Talkify تطبيق مكتوب بـ Swift يستقر في شريط القوائم ونتوء MacBook ويعرض مؤثراً حيّاً أثناء الاستماع.** وإلى جانب الإملاء يحوّل ملفات الصوت والفيديو المُفلتة عليه إلى نص، ويترجم كلامك عبر إطار Translation من Apple، ويقرأ النص المحدد بصوت عالٍ.',
          'الشيفرة عامة في [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify) برخصة MIT. ويفسّر الموقع صغر حجمه بأنه لا يحمل نموذجاً صوتياً بل يستخدم نموذج macOS.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزّل Talkify كملف DMG من الموقع أو من GitHub Releases، أو يُثبّت عبر Homebrew.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'DMG',
            'طريقة الحصول': '[Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg) من أحدث إصدار',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة مستقلة؛ البيانات في الموقع وREADME',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/tornikegomareli/Talkify)، MIT',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني',
          },
        ],
        note: 'الإصدار الحالي 1.1.0 بتاريخ 22 ديسمبر 2026 وهو أيضاً آخر تحديث. يتطلب macOS 26 على Apple Silicon.',
      },
      features: {
        id: 'at-a-glance',
        title: 'لمحة سريعة',
        content: [
          '**هذه أقوال المشروع، ولم نختبر أياً منها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'محرك الصوت',
            'ما تقوله المصادر': 'Apple SpeechAnalyzer؛ وWhisper large-v3-turbo اختياري (649 MB)',
          },
          {
            'البند': 'قيود Whisper',
            'ما تقوله المصادر': 'الإنجليزية فقط، macOS 26.7 أو أحدث، دون مسودة حية',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': '30 نسخة إقليمية في 10 لغات منها الألمانية واليابانية والكورية والصينية',
          },
          {
            'البند': 'المسودة الحية',
            'ما تقوله المصادر': 'نعم مع Apple Speech',
          },
          {
            'البند': 'خادم API محلي',
            'ما تقوله المصادر': 'غير مذكور',
          },
          {
            'البند': 'CPU أو GPU',
            'ما تقوله المصادر': 'غير مذكور',
          },
        ],
        note: 'ما زال الموقع يصف التطبيق بلا نموذج صوتي؛ وقد أُضيف خيار Whisper مع الإصدار 1.1.0.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع يجري التعرّف كلياً على جهاز Mac.** يقول [README](https://github.com/tornikegomareli/Talkify) إنه لا يُحفظ أي صوت، بل أرقام استخدام محلية لشاشة Insights فقط، وإنه فيما عدا التحقق اليومي لا يتصل إلا لتنزيل نموذج صوتي حين تضغط «Download». وتذكر [ملاحظات 1.1.0](https://github.com/tornikegomareli/Talkify/releases) أن التنزيل من Hugging Face.',
          'يقول الموقع إن Talkify لا يرسل أي طلبات شبكة. أما README فوصفه أدق: التحقق من التحديثات طلب شبكة، وإن كان بحسب المشروع لا يحمل شيئاً من كلامك. كذلك تنسخ القراءة بصوت عالٍ النص المحدد عبر الحافظة حين يتعذر قراءته مباشرة، كصفحات الويب، ثم تعيد محتوى الحافظة السابق.',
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
            'التطبيق': '[Yap](/ar/power-local-llm/yap-dictation-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مبني أيضاً لـ macOS 26 بإطار Speech من Apple',
          },
          {
            'التطبيق': '[FluidVoice](/ar/power-local-llm/fluidvoice-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الرئيسي': 'نماذج صوت محلية وتنقيح نصي محلي اختياري',
          },
          {
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مدفوع / شيفرة GPL-3.0',
            'الفرق الرئيسي': 'نماذج Whisper وParakeet؛ تطبيق iPhone يُباع منفصلاً',
          },
        ],
        note: 'المعلومات من سجلات دليلنا؛ تحقّق من كل مشروع. لم نختبر أياً منها مقارنةً بـ Talkify.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل على Mac بمعالج Intel؟',
            a: 'لا. المتطلبات تنص على Apple Silicon وmacOS 26.',
          },
          {
            q: 'هل يتعلم الأسماء والمصطلحات؟',
            a: 'يوجد إعداد للمفردات؛ وتقول ملاحظات 1.1.0 إن Whisper يستخدم القائمة وإنها لم تُحدث فرقاً مع Apple Speech في اختبارات المشروع.',
          },
          {
            q: 'ماذا يحدث إذا فشلت الصياغة؟',
            a: 'بحسب README، عند خطأ أو بعد عشر ثوانٍ تُدرج كلماتك كما قلتها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Talkify إملاء مركّز ومجاني على Mac يستفيد مما يوفره macOS، بشيفرة مفتوحة وتصميم محلي واضح. حدوده: يشترط macOS 26 وApple Silicon، ويمر النص بالحافظة، وهناك تقارير مفتوحة عن اللصق والتجمّد، ويقول الموقع عن الشبكة أقل مما يقوله README. يناسب أصحاب الأجهزة الحديثة الراغبين في إملاء بسيط؛ ولإصدارات macOS الأقدم أو لمزيد من النماذج انظر FluidVoice أو VoiceInk.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[usetalkify.app](https://usetalkify.app) — الميزات والمتطلبات والتصريحات، اطُّلع عليه في 25 ديسمبر 2026.',
          '[README في GitHub](https://github.com/tornikegomareli/Talkify) — الخصوصية والمتطلبات والترخيص.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — الإصدار 1.1.0 بتاريخ 22 ديسمبر 2026.',
          'المشكلتان [133](https://github.com/tornikegomareli/Talkify/issues/133) و[142](https://github.com/tornikegomareli/Talkify/issues/142) — تقارير مستخدمين مفتوحة في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Yap](/ar/power-local-llm/yap-dictation-review) — إملاء مجاني بإطار Speech من Apple.',
          '[FluidVoice](/ar/power-local-llm/fluidvoice-review) — إملاء مفتوح المصدر على Mac بنماذج محلية.',
          '[VoiceInk](/ar/power-local-llm/voiceink-review) — إملاء مدفوع على Mac بنماذج محلية.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Talkify는 매일 업데이트를 확인: 설치 전 체크',
    seoTitle: 'Talkify는 매일 업데이트를 확인: 설치 전 체크',
    intro: '[Talkify](https://usetalkify.app)는 macOS 26을 쓰는 Apple Silicon Mac용 무료 오픈소스 받아쓰기 앱입니다. 키를 누른 채 말하고 떼면 사용 중인 앱에 글이 입력됩니다. 이 글은 공식 웹사이트와 GitHub 저장소, 릴리스 노트, 이슈 목록을 2026년 12월 25일에 확인해 작성했으며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Talkify는 Apple 온디바이스 음성 인식을 쓰는 무료 Mac 받아쓰기 앱입니다. 매일 업데이트를 확인하고 클립보드로 입력합니다. 설치 전 확인할 점.',
    twitterDescription: 'Talkify는 macOS 26용 무료 로컬 받아쓰기입니다. README에는 웹사이트에 없는 일일 업데이트 확인이 있습니다.',
    audience: 'Talkify의 요구 사항, 온라인 연결 시점, 받아쓴 글이 거치는 경로를 알고 싶은 Mac 사용자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Talkify 리뷰',
    targetKeywords: [
      'talkify',
      'talkify mac',
      'talkify 리뷰',
      'talkify 받아쓰기',
      '무료 mac 받아쓰기 macos 26',
      'mac 오프라인 음성 입력',
      'speechanalyzer 받아쓰기',
    ],
    current_models_mentioned: [
      'Apple SpeechAnalyzer',
      'Whisper large-v3-turbo',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Talkify는 Mac에서 음성을 인식하지만 [웹사이트](https://usetalkify.app)의 "네트워크 요청 없음"이 전부는 아닙니다. [README](https://github.com/tornikegomareli/Talkify)에 따르면 매일 업데이트를 확인하고, 요청하면 음성 모델을 내려받습니다.** **README는 말한 내용은 전송되지 않는다고도 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Talkify가 내 음성을 어딘가로 보냅니까?',
        answer: '프로젝트 설명으로는 보내지 않습니다. 인식, 번역, 문장 다듬기는 Mac에서 처리되며 README는 말한 내용이 전송되지 않는다고 합니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
        bullets: [
          'Apple Silicon의 macOS 26(Tahoe)이 필요합니다.',
          '무료이며 MIT 라이선스, 계정이 필요 없습니다.',
          '기본은 Apple Speech이며 Whisper는 선택 다운로드입니다.',
          '받아쓴 글은 시스템 클립보드를 통해 붙여 넣습니다.',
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
        label: 'Talkify 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Talkify란?',
        anchor: 'what-is-talkify',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Talkify는 메뉴 막대와 노치에 자리하며 키를 누른 동안의 말을 기기에서 글로 바꾸는 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '키를 누르고 말한 뒤 떼면 커서 위치에 글이 나타납니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.1.0은 2026년 12월 22일에 출시되었고 이것이 마지막 업데이트입니다.',
          '엔진: 기본은 Apple SpeechAnalyzer이며 1.1.0부터 Whisper large-v3-turbo를 고를 수 있습니다.',
          '언어: 웹사이트에 따르면 10개 언어 30개 지역 변형입니다.',
          '추가 기능: 파일 받아쓰기, 번역, 읽어 주기, 프롬프트 다듬기(베타).',
          '개발자: 저장소와 웹사이트에 따르면 Tornike Gomareli.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 웹사이트, 저장소, 공개 이슈에 근거합니다. PromptQuorum은 설치·실행·측정하지 않았으므로 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Talkify 설치 전에 확인할 점',
        content: '**macOS 버전과 클립보드를 거치는 내용을 확인하십시오.**',
        items: [
          '첫 화면에 없는 점: [README](https://github.com/tornikegomareli/Talkify)에 따르면 입력되는 글은 최대 약 0.5초 동안 클립보드를 거치므로 클립보드 관리자나 유니버설 클립보드가 볼 수 있습니다.',
          '알려진 문제(2026년 12월 25일 기준 열려 있는 사용자 제보): [macOS 27에서 이전 클립보드 내용이 붙여 넣어짐](https://github.com/tornikegomareli/Talkify/issues/133), [연속 받아쓰기 시 앱이 응답하지 않음](https://github.com/tornikegomareli/Talkify/issues/142).',
          '주의: 마이크, 음성 인식, 손쉬운 사용, 입력 모니터링 권한을 요청합니다.',
          '대안: [Yap](/ko/power-local-llm/yap-dictation-review), [FluidVoice](/ko/power-local-llm/fluidvoice-review), [VoiceInk](/ko/power-local-llm/voiceink-review).',
          '이 페이지가 더하는 것: 네트워크, 클립보드, Whisper 제한, 열린 제보를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-talkify',
        title: 'Talkify란?',
        content: [
          '**Talkify는 메뉴 막대와 MacBook 노치에 자리하는 Swift 앱으로, 듣는 동안 실시간 시각 효과를 보여 줍니다.** 받아쓰기 외에도 끌어다 놓은 음성·영상 파일을 글로 바꾸고, Apple Translation 프레임워크로 말을 번역하며, 선택한 글을 읽어 줍니다.',
          '코드는 [tornikegomareli/Talkify](https://github.com/tornikegomareli/Talkify)에 MIT 라이선스로 공개되어 있습니다. 웹사이트는 자체 음성 모델 없이 macOS의 모델을 쓰기 때문에 앱이 작다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**웹사이트나 GitHub Releases에서 DMG를 받거나 Homebrew로 설치합니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'DMG',
            '설치 방법': '최신 릴리스의 [Talkify.dmg](https://github.com/tornikegomareli/Talkify/releases/latest/download/Talkify.dmg)',
          },
          {
            '항목': 'Homebrew',
            '설치 방법': '`brew install --cask tornikegomareli/talkify/talkify`',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[usetalkify.app](https://usetalkify.app)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '별도 페이지를 찾지 못했고 설명은 웹사이트와 README에 있습니다',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GitHub](https://github.com/tornikegomareli/Talkify), MIT',
          },
          {
            '항목': '가격',
            '설치 방법': '무료',
          },
        ],
        note: '현재 버전은 2026년 12월 22일에 출시된 1.1.0이며 마지막 업데이트이기도 합니다. Apple Silicon의 macOS 26이 필요합니다.',
      },
      features: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        content: [
          '**아래는 프로젝트의 설명이며 여기서 시험한 것은 없습니다.**',
        ],
        columns: [
          '항목',
          '출처에 적힌 내용',
        ],
        rows: [
          {
            '항목': '음성 엔진',
            '출처에 적힌 내용': 'Apple SpeechAnalyzer, 선택 Whisper large-v3-turbo(649 MB)',
          },
          {
            '항목': 'Whisper 제한',
            '출처에 적힌 내용': '영어만, macOS 26.7 이상, 실시간 초안 없음',
          },
          {
            '항목': '언어',
            '출처에 적힌 내용': '10개 언어 30개 지역 변형(한국어, 독일어, 일본어, 중국어 포함)',
          },
          {
            '항목': '실시간 초안',
            '출처에 적힌 내용': 'Apple Speech 사용 시 지원',
          },
          {
            '항목': '로컬 API 서버',
            '출처에 적힌 내용': '명시 없음',
          },
          {
            '항목': 'CPU 또는 GPU',
            '출처에 적힌 내용': '명시 없음',
          },
        ],
        note: '웹사이트는 여전히 음성 모델이 없다고 설명합니다. Whisper 옵션은 1.1.0에서 추가되었습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 인식은 전부 Mac에서 이루어집니다.** [README](https://github.com/tornikegomareli/Talkify)는 음성을 저장하지 않고 Insights 화면용 사용 수치만 로컬에 남기며, 매일 업데이트 확인 외에는 "Download"를 눌러 음성 모델을 받을 때만 연결한다고 설명합니다. [1.1.0 릴리스 노트](https://github.com/tornikegomareli/Talkify/releases)에 따르면 다운로드는 Hugging Face에서 옵니다.',
          '웹사이트는 Talkify가 네트워크 요청을 하지 않는다고 합니다. 더 자세한 설명은 README입니다. 업데이트 확인도 네트워크 요청이지만 프로젝트에 따르면 말한 내용은 담기지 않습니다. 또한 읽어 주기 기능은 웹 페이지처럼 직접 읽을 수 없는 경우 선택 영역을 클립보드로 복사한 뒤 이전 내용을 되돌립니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Yap](/ko/power-local-llm/yap-dictation-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '역시 macOS 26용이며 Apple Speech 프레임워크 사용',
          },
          {
            '앱': '[FluidVoice](/ko/power-local-llm/fluidvoice-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '로컬 음성 모델과 선택형 로컬 문장 정리',
          },
          {
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '유료 / 소스 GPL-3.0',
            '주요 차이': 'Whisper와 Parakeet 모델, iPhone 앱은 별도 판매',
          },
        ],
        note: '내용은 본 사이트 디렉터리 항목을 따랐습니다. 각 프로젝트에서 확인하십시오. Talkify와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Intel Mac에서 쓸 수 있습니까?',
            a: '쓸 수 없습니다. 요구 사항은 Apple Silicon과 macOS 26입니다.',
          },
          {
            q: '이름이나 전문 용어를 배울 수 있습니까?',
            a: '어휘 설정이 있습니다. 1.1.0 릴리스 노트에 따르면 목록은 Whisper가 사용하며 프로젝트 시험에서 Apple Speech에는 차이가 없었습니다.',
          },
          {
            q: '다듬기가 실패하면 어떻게 됩니까?',
            a: 'README에 따르면 오류가 나거나 10초가 지나면 말한 그대로 입력합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Talkify는 macOS에 이미 있는 기능을 활용하는 무료 Mac 받아쓰기 앱으로, 코드가 공개되어 있고 로컬 중심 설계입니다. 한계는 macOS 26과 Apple Silicon 필수, 글이 클립보드를 거침, 붙여 넣기와 멈춤에 관한 열린 제보, 그리고 네트워크에 대해 README보다 적게 말하는 웹사이트입니다. 최신 Mac에서 간단히 받아쓰려는 분께 맞고, 이전 macOS를 쓰거나 다양한 모델을 원하면 FluidVoice나 VoiceInk를 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[usetalkify.app](https://usetalkify.app) — 기능, 요구 사항, 설명(2026년 12월 25일 확인).',
          '[GitHub README](https://github.com/tornikegomareli/Talkify) — 개인정보, 요구 사항, 라이선스.',
          '[Releases](https://github.com/tornikegomareli/Talkify/releases) — 2026년 12월 22일의 1.1.0.',
          '이슈 [133](https://github.com/tornikegomareli/Talkify/issues/133), [142](https://github.com/tornikegomareli/Talkify/issues/142) — 사용자 제보(2026년 12월 25일 기준 열림).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Yap](/ko/power-local-llm/yap-dictation-review) — Apple Speech 프레임워크 기반 무료 받아쓰기.',
          '[FluidVoice](/ko/power-local-llm/fluidvoice-review) — 로컬 모델을 쓰는 오픈소스 Mac 받아쓰기.',
          '[VoiceInk](/ko/power-local-llm/voiceink-review) — 로컬 모델을 쓰는 유료 Mac 받아쓰기.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
