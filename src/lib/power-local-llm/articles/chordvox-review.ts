// ChordVox Review (desktop dictation with local speech engines)
// Slug: chordvox-review. Companion to: openwhispr-review, handy-review, speakoflow-review.
// Sources (all read 2026-12-25, no hands-on testing): chordvox.com (home, privacy updated 2026-12-12, terms updated 2026-08-31),
// github.com/GravityPoet/ChordVox (README, LICENSE, NOTICE, release v1.5.147 of 2026-12-18, commits; last substantive commit 2026-12-24).
// Prices are vendor-billed in CNY only. No founder badge. HQ not stated.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://chordvox.com',
    nugget: {
      angle: 'diagnostics are on by default',
      fact: 'The privacy policy says error reports and native crash dumps default to on for new installations from version 1.5.147, and an older off setting without a preference marker is switched on once on upgrade, while the README calls diagnostics telemetry opt-in.',
      sourceUrl: 'https://chordvox.com/privacy.html',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'ChordVox Diagnostics Are On by Default: Check First',
    seoTitle: 'ChordVox Diagnostics Are On by Default: Check First',
    intro: '[ChordVox](https://chordvox.com) is a desktop dictation app for macOS, Windows and Linux that turns speech into text with engines running on your computer and types it where your cursor is. This review is based on the official website, its privacy policy and terms, and the project\'s GitHub repository, checked on 25 December 2026; PromptQuorum has not installed or tested ChordVox.',
    metaDescription: 'ChordVox review: local dictation for Mac, Windows and Linux. Error reports default to on, and local AI polish needs the paid Pro tier. What to check.',
    twitterDescription: 'ChordVox runs speech recognition on your computer, but its privacy policy says diagnostics are on by default. What to check before installing.',
    audience: 'People comparing dictation apps who want to know what ChordVox sends by default, what the free tier leaves out and which platforms it supports.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox review',
    targetKeywords: [
      'chordvox review',
      'chordvox',
      'chordvox privacy',
      'chordvox pro price',
      'local dictation app windows linux',
      'offline voice input mac',
      'openwhispr alternative',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox transcribes on your own computer, but its [privacy policy](https://chordvox.com/privacy.html) says diagnostics (error reports and crash dumps) are switched on by default from version 1.5.147.** **Turn them off during setup or in Privacy & Permissions if you do not want them sent.**',
    quickAnswerTop: {
      en: {
        question: 'Is ChordVox fully local?',
        answer: 'Speech recognition is, in local mode: the privacy policy says audio is not sent to ChordVox servers. Cloud transcription and cloud AI polish are optional, and the app still contacts online services for licence activation and, unless you switch them off, diagnostics.',
        bullets: [
          'Runs on macOS 14 or later (Apple Silicon), Windows 10 or 11 (64-bit) and Linux x64.',
          'Local dictation is free with no account, per the maker.',
          'AI rewriting and your own models need a paid Pro key.',
          'Based on the MIT-licensed OpenWhispr project.',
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
        label: 'Before You Install ChordVox',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is ChordVox?',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox is a desktop voice input app that recognizes speech locally and pastes the text into the app you are using.',
          },
          {
            type: 'plain-terms',
            text: 'You press a hotkey, speak and release, and a speech model on your own machine writes the words for you.',
          },
        ],
        items: [
          'Maintenance: version 1.5.147 was released on 18 December 2026 and the last upstream update was 24 December 2026.',
          'Engines: Whisper, Parakeet, Paraformer, Granite Speech and Cohere Transcribe, per the README.',
          'Free and Pro: the free tier gives raw transcription; Pro adds polishing, batch files and your own models.',
          'Licence: the community source is AGPL-3.0; the official builds are offered with a paid Pro licence.',
          'Maker: the GitHub account GravityPoet; the privacy policy and terms name no company or country.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker\'s website and repository. PromptQuorum has not installed, run or benchmarked ChordVox, so accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install ChordVox',
        content: '**Check the diagnostics switch before your first dictation.**',
        items: [
          'What the quick download does not tell you: the [README](https://github.com/GravityPoet/ChordVox) calls diagnostics telemetry opt-in, while the [privacy policy](https://chordvox.com/privacy.html) says it is on by default. Go by the switch in the app.',
          'Known limit: the README says the macOS build uses a self-signed certificate and is not notarized by Apple, so the first launch needs "Open Anyway". There is no Intel Mac build.',
          'Be careful: per the privacy policy, crash memory dumps are not text-filtered and may contain personal content. See Data Flow and Privacy below.',
          'Alternatives: [OpenWhispr](/power-local-llm/openwhispr-review), [Handy](/power-local-llm/handy-review) or [SpeakoFlow](/power-local-llm/speakoflow-review).',
          'What this page adds: the default settings, the free and paid split and the source differences in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'What Is ChordVox?',
        content: [
          '**ChordVox is an Electron desktop app for voice input: speak, and the text lands in your editor, browser or chat window.** It bundles native speech engines, so no Python setup is needed, and lists more than 58 speech languages and 10 interface languages.',
          'Its [NOTICE file](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) says it derives from the MIT-licensed OpenWhispr project with substantial changes. The [public repository](https://github.com/GravityPoet/ChordVox) holds the AGPL-3.0 community source, and prebuilt installers ship through GitHub Releases.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**ChordVox is downloaded as an installer from the official website, which fetches the file from GitHub Releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': '[DMG for Apple Silicon](https://chordvox.com/download?platform=mac-arm64), macOS 14 or later',
          },
          {
            Option: 'Windows',
            'How to get it': '[Setup .exe](https://chordvox.com/download?platform=win), Windows 10 or 11, 64-bit',
          },
          {
            Option: 'Linux',
            'How to get it': '[AppImage](https://chordvox.com/download?platform=linux); .deb, .rpm and .tar.gz on [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            Option: 'Website',
            'How to get it': '[chordvox.com](https://chordvox.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), updated 12 December 2026',
          },
          {
            Option: 'Source code',
            'How to get it': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; Pro at CNY 21 a month, CNY 188 a year or CNY 258 once, before tax',
          },
        ],
        note: 'Current version 1.5.147, released on 18 December 2026; last upstream update 24 December 2026. The lifetime key covers the 1.x line and the site describes it as limited to 999 copies. Each key activates on one device with a one-time online check, per the maker.',
      },
      features: {
        id: 'at-a-glance',
        title: 'At a Glance',
        content: [
          '**These are the maker\'s statements about features; none has been tested here.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Speech languages',
            'What the sources say': 'More than 58, with automatic detection or manual choice',
          },
          {
            Item: 'Local engines',
            'What the sources say': 'Whisper (Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            Item: 'CPU or GPU',
            'What the sources say': 'The README says the engines run directly on CPU or GPU',
          },
          {
            Item: 'Local API server',
            'What the sources say': 'Not stated',
          },
          {
            Item: 'Free tier',
            'What the sources say': 'Offline transcription, built-in models, input at the cursor, basic dictionary and history',
          },
          {
            Item: 'Pro tier',
            'What the sources say': 'AI polish and rewriting, batch audio and video transcription, your own API key or local LLM, Prompt Studio',
          },
        ],
        note: 'Prices and the tier split come from chordvox.com. The site shows yuan amounts only and says tax is added at checkout, processed by Creem.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**In local mode the audio stays on your device, according to the [privacy policy](https://chordvox.com/privacy.html).** Optional cloud transcription sends recorded audio to the service you pick, and optional cloud AI polish sends the text to that provider. Local GGUF models through llama.cpp keep polishing offline, as a Pro feature. The README says local history is stored encrypted.',
          'Diagnostics are the part to check. From version 1.5.147 one switch covers error reports and native crash dumps, and it is on for new installations; an earlier off setting without a preference marker is switched on once when you upgrade. Reports go through the Sentry SDK to a service ChordVox runs and can include device details, a random installation ID and recent events such as clicks and request paths. The policy says ordinary reports attach no recordings or transcripts, keeps diagnostic events up to 90 days and server logs with IP addresses 190 days. [Read the policy](https://chordvox.com/privacy.html) before you dictate anything sensitive.',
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
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / license': 'Free local dictation, paid cloud plans / MIT',
            'Key difference': 'The project ChordVox derives from; adds an iPhone app',
          },
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Small open-source app with local Whisper or Parakeet',
          },
          {
            App: '[SpeakoFlow](/power-local-llm/speakoflow-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Adds a voice assistant and meeting notes',
          },
        ],
        note: 'Details come from our directory entries; check each project before choosing. None was tested against ChordVox.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does ChordVox work without an internet connection?',
            a: 'The maker says local transcription works offline once a model is downloaded. Licence activation needs one online check, and PromptQuorum has not tested offline use.',
          },
          {
            q: 'Is there a ChordVox app for iPhone or Android?',
            a: 'No. The README says ChordVox is desktop-only.',
          },
          {
            q: 'Can I get a refund for Pro?',
            a: 'The terms say delivered licence keys are non-refundable unless the law requires it or a billing or activation error is confirmed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ChordVox offers a broad set of local speech engines on three desktop systems and keeps plain transcription free. Against that, the privacy policy puts diagnostics on by default, the README and privacy policy describe them differently, the Mac build is not notarized and the text polishing many people want is paid. It suits desktop users, including on Linux, who will check the switch first; if you want no paid tier, look at Handy or SpeakoFlow.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[chordvox.com](https://chordvox.com) — features, plans and downloads, read 25 December 2026.',
          '[Privacy policy](https://chordvox.com/privacy.html) and [terms](https://chordvox.com/terms.html) — data handling and licence terms.',
          '[GitHub repository](https://github.com/GravityPoet/ChordVox) — README, licence and release 1.5.147 of 18 December 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — origin of the code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenWhispr](/power-local-llm/openwhispr-review) — the upstream project, with local or cloud transcription.',
          '[Handy](/power-local-llm/handy-review) — a compact free dictation app.',
          '[SpeakoFlow](/power-local-llm/speakoflow-review) — free desktop dictation with meeting notes.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'ChordVox Diagnostics Are On by Default: Check First',
      description: 'ChordVox review: local dictation for Mac, Windows and Linux. Error reports default to on, and local AI polish needs the paid Pro tier. What to check.',
      url: 'https://www.promptquorum.com/power-local-llm/chordvox-review',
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
        audienceType: 'Desktop users evaluating local dictation',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'ChordVox',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '1.5.147',
          license: 'AGPL-3.0 (community source); paid Pro licence',
          url: 'https://chordvox.com',
        },
        {
          '@type': 'Thing',
          name: 'Local AI dictation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/chordvox-review',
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
          name: 'ChordVox Review',
          item: 'https://www.promptquorum.com/power-local-llm/chordvox-review',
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
    title: 'ChordVox sendet Diagnosedaten ab Werk: vorab prüfen',
    seoTitle: 'ChordVox sendet Diagnosedaten ab Werk: vorab prüfen',
    intro: '[ChordVox](https://chordvox.com) ist eine Diktier-App für macOS, Windows und Linux, die Sprache mit Engines auf Ihrem Rechner in Text umwandelt und an der Cursorposition einfügt. Grundlage dieses Berichts sind die offizielle Website, die Datenschutzerklärung, die Nutzungsbedingungen und das GitHub-Repository, geprüft am 25. Dezember 2026; PromptQuorum hat ChordVox weder installiert noch getestet.',
    metaDescription: 'ChordVox im Überblick: lokales Diktat für Mac, Windows und Linux. Fehlerberichte sind ab Werk aktiv, lokale KI-Überarbeitung kostet Pro. Das prüfen.',
    twitterDescription: 'ChordVox erkennt Sprache auf Ihrem Rechner, doch laut Datenschutzerklärung sind Diagnosedaten ab Werk aktiv. Das sollten Sie vor der Installation prüfen.',
    audience: 'Für alle, die Diktier-Apps vergleichen und wissen wollen, was ChordVox standardmäßig sendet, was die Gratisversion auslässt und welche Systeme unterstützt werden.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox Test',
    targetKeywords: [
      'chordvox',
      'chordvox erfahrungen',
      'chordvox datenschutz',
      'chordvox pro preis',
      'diktiersoftware lokal windows linux',
      'offline spracheingabe mac',
      'openwhispr alternative',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox transkribiert auf Ihrem eigenen Rechner, doch laut [Datenschutzerklärung](https://chordvox.com/privacy.html) sind Diagnosedaten (Fehlerberichte und Absturzabbilder) ab Version 1.5.147 standardmäßig eingeschaltet.** **Schalten Sie sie bei der Einrichtung oder unter „Privacy & Permissions“ ab, wenn nichts gesendet werden soll.**',
    quickAnswerTop: {
      de: {
        question: 'Arbeitet ChordVox vollständig lokal?',
        answer: 'Die Spracherkennung im lokalen Modus schon: Laut Datenschutzerklärung gehen keine Audiodaten an ChordVox-Server. Cloud-Transkription und Cloud-KI sind freiwillig; online geht die App dennoch für die Lizenzaktivierung und, sofern nicht abgeschaltet, für Diagnosedaten.',
        bullets: [
          'Läuft unter macOS 14 oder neuer (Apple Silicon), Windows 10 oder 11 (64 Bit) und Linux x64.',
          'Lokales Diktat ist laut Anbieter kostenlos und ohne Konto.',
          'KI-Überarbeitung und eigene Modelle brauchen einen kostenpflichtigen Pro-Schlüssel.',
          'Basiert auf dem MIT-lizenzierten Projekt OpenWhispr.',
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
        label: 'Bevor Sie ChordVox installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist ChordVox?',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox ist eine Desktop-App zur Spracheingabe, die lokal erkennt und den Text in die aktive Anwendung einfügt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Tastenkombination, sprechen, lassen los, und ein Sprachmodell auf Ihrem Rechner schreibt die Wörter.',
          },
        ],
        items: [
          'Pflege: Version 1.5.147 erschien am 18. Dezember 2026, die letzte Aktualisierung im Repository war am 24. Dezember 2026.',
          'Engines: laut README Whisper, Parakeet, Paraformer, Granite Speech und Cohere Transcribe.',
          'Gratis und Pro: Gratis liefert den Rohtext; Pro ergänzt Überarbeitung, Stapelverarbeitung und eigene Modelle.',
          'Lizenz: Der Community-Quellcode steht unter AGPL-3.0; für die offiziellen Builds gibt es eine kostenpflichtige Pro-Lizenz.',
          'Anbieter: das GitHub-Konto GravityPoet; Datenschutzerklärung und Bedingungen nennen weder Firma noch Land.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dieser Bericht stützt sich auf Website und Repository des Anbieters. PromptQuorum hat ChordVox nicht installiert, ausgeführt oder gemessen; Genauigkeit und Tempo werden daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie ChordVox installieren',
        content: '**Prüfen Sie den Diagnose-Schalter vor dem ersten Diktat.**',
        items: [
          'Was der schnelle Download nicht sagt: Die [README](https://github.com/GravityPoet/ChordVox) nennt die Diagnosedaten freiwillig („opt-in“), die [Datenschutzerklärung](https://chordvox.com/privacy.html) sagt, sie seien ab Werk aktiv. Maßgeblich ist der Schalter in der App.',
          'Bekannte Grenze: Laut README ist der macOS-Build selbst signiert und nicht von Apple notarisiert, beim ersten Start ist „Trotzdem öffnen“ nötig. Für Intel-Macs gibt es keinen Build.',
          'Vorsicht: Laut Datenschutzerklärung werden Speicherabbilder bei Abstürzen nicht gefiltert und können persönliche Inhalte enthalten. Mehr unter Datenfluss und Datenschutz.',
          'Alternativen: [OpenWhispr](/de/power-local-llm/openwhispr-review), [Handy](/de/power-local-llm/handy-review) oder [SpeakoFlow](/de/power-local-llm/speakoflow-review).',
          'Was diese Seite ergänzt: Voreinstellungen, Gratis- und Bezahlumfang und Widersprüche der Quellen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'Was ist ChordVox?',
        content: [
          '**ChordVox ist eine Electron-Desktop-App zur Spracheingabe: Sie sprechen, und der Text erscheint in Editor, Browser oder Chatfenster.** Die Engines sind nativ eingebaut, eine Python-Einrichtung ist nicht nötig; genannt werden mehr als 58 Sprachen für die Erkennung und 10 Oberflächensprachen.',
          'Laut [NOTICE-Datei](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) stammt die App mit erheblichen Änderungen vom MIT-lizenzierten Projekt OpenWhispr ab. Das [öffentliche Repository](https://github.com/GravityPoet/ChordVox) enthält den Community-Quellcode unter AGPL-3.0, fertige Installer liegen in den GitHub-Releases.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**ChordVox wird als Installer über die offizielle Website geladen; die Datei kommt aus den GitHub-Releases.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So erhalten Sie es': '[DMG für Apple Silicon](https://chordvox.com/download?platform=mac-arm64), macOS 14 oder neuer',
          },
          {
            Option: 'Windows',
            'So erhalten Sie es': '[Setup-.exe](https://chordvox.com/download?platform=win), Windows 10 oder 11, 64 Bit',
          },
          {
            Option: 'Linux',
            'So erhalten Sie es': '[AppImage](https://chordvox.com/download?platform=linux); .deb, .rpm und .tar.gz unter [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[chordvox.com](https://chordvox.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), Stand 12. Dezember 2026',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Gratis; Pro für CNY 21 im Monat, CNY 188 im Jahr oder einmalig CNY 258, jeweils vor Steuern',
          },
        ],
        note: 'Aktuelle Version 1.5.147 vom 18. Dezember 2026; letzte Aktualisierung im Repository am 24. Dezember 2026. Der Lifetime-Schlüssel gilt für die 1.x-Reihe und ist laut Website auf 999 Stück begrenzt. Jeder Schlüssel wird laut Anbieter mit einer einmaligen Online-Prüfung auf einem Gerät aktiviert.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        content: [
          '**Dies sind Angaben des Anbieters; nichts davon wurde hier getestet.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Sprachen',
            'Das sagen die Quellen': 'Mehr als 58, automatisch erkannt oder manuell gewählt',
          },
          {
            Punkt: 'Lokale Engines',
            'Das sagen die Quellen': 'Whisper (Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            Punkt: 'CPU oder GPU',
            'Das sagen die Quellen': 'Laut README laufen die Engines direkt auf CPU oder GPU',
          },
          {
            Punkt: 'Lokaler API-Server',
            'Das sagen die Quellen': 'Nicht angegeben',
          },
          {
            Punkt: 'Gratisversion',
            'Das sagen die Quellen': 'Offline-Transkription, eingebaute Modelle, Eingabe am Cursor, einfaches Wörterbuch und Verlauf',
          },
          {
            Punkt: 'Pro-Version',
            'Das sagen die Quellen': 'KI-Überarbeitung, Stapel-Transkription von Audio und Video, eigener API-Schlüssel oder lokales LLM, Prompt Studio',
          },
        ],
        note: 'Preise und Aufteilung stammen von chordvox.com. Die Seite zeigt nur Yuan-Beträge; die Steuer wird an der Kasse (Creem) ergänzt.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Im lokalen Modus bleibt das Audio laut [Datenschutzerklärung](https://chordvox.com/privacy.html) auf Ihrem Gerät.** Die optionale Cloud-Transkription sendet Aufnahmen an den gewählten Dienst, die optionale Cloud-Überarbeitung den Text an den jeweiligen Anbieter. Lokale GGUF-Modelle über llama.cpp halten auch die Überarbeitung offline, als Pro-Funktion. Laut README wird der lokale Verlauf verschlüsselt gespeichert.',
          'Die Diagnosedaten sind der Punkt zum Nachsehen. Ab Version 1.5.147 steuert ein Schalter Fehlerberichte und native Absturzabbilder; bei Neuinstallationen ist er an, und eine frühere Aus-Einstellung ohne Merker wird beim Update einmal eingeschaltet. Die Berichte gehen über das Sentry SDK an einen von ChordVox betriebenen Dienst und können Gerätedaten, eine zufällige Installations-ID und jüngste Ereignisse wie Klicks und Anfragepfade enthalten. Laut Richtlinie hängen normale Berichte keine Aufnahmen oder Transkripte an; Diagnoseereignisse werden bis zu 90 Tage, Serverprotokolle mit IP-Adressen 190 Tage gespeichert. [Lesen Sie die Erklärung](https://chordvox.com/privacy.html), bevor Sie Sensibles diktieren.',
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
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Lokales Diktat gratis, Cloud-Tarife kostenpflichtig / MIT',
            'Wichtigster Unterschied': 'Das Projekt, von dem ChordVox abstammt; hat zusätzlich eine iPhone-App',
          },
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Kleine Open-Source-App mit lokalem Whisper oder Parakeet',
          },
          {
            App: '[SpeakoFlow](/de/power-local-llm/speakoflow-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Zusätzlich Sprachassistent und Besprechungsnotizen',
          },
        ],
        note: 'Die Angaben stammen aus unseren Verzeichniseinträgen; prüfen Sie jedes Projekt selbst. Keines wurde gegen ChordVox getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert ChordVox ohne Internet?',
            a: 'Laut Anbieter läuft die lokale Transkription nach dem Modell-Download offline. Die Lizenzaktivierung braucht eine Online-Prüfung; den Offline-Betrieb hat PromptQuorum nicht getestet.',
          },
          {
            q: 'Gibt es ChordVox für iPhone oder Android?',
            a: 'Nein. Laut README ist ChordVox nur für den Desktop gedacht.',
          },
          {
            q: 'Kann ich Pro zurückgeben?',
            a: 'Laut Bedingungen sind ausgelieferte Schlüssel nicht erstattungsfähig, außer das Gesetz verlangt es oder ein Abrechnungs- oder Aktivierungsfehler ist bestätigt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ChordVox bringt viele lokale Sprach-Engines auf drei Desktop-Systeme und lässt die reine Transkription kostenlos. Dagegen stehen Diagnosedaten, die laut Datenschutzerklärung ab Werk an sind, unterschiedliche Angaben in README und Datenschutzerklärung, ein nicht notarisierter Mac-Build und kostenpflichtige Textüberarbeitung. Passend für Desktop-Nutzer, auch unter Linux, die zuerst den Schalter prüfen; wer keine Bezahlstufe will, sieht sich Handy oder SpeakoFlow an.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[chordvox.com](https://chordvox.com) — Funktionen, Tarife und Downloads, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://chordvox.com/privacy.html) und [Nutzungsbedingungen](https://chordvox.com/terms.html) — Datenverarbeitung und Lizenz.',
          '[GitHub-Repository](https://github.com/GravityPoet/ChordVox) — README, Lizenz und Release 1.5.147 vom 18. Dezember 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — Herkunft des Codes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenWhispr](/de/power-local-llm/openwhispr-review) — das Ursprungsprojekt mit lokaler oder Cloud-Transkription.',
          '[Handy](/de/power-local-llm/handy-review) — eine kompakte, kostenlose Diktier-App.',
          '[SpeakoFlow](/de/power-local-llm/speakoflow-review) — kostenloses Desktop-Diktat mit Besprechungsnotizen.',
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
    title: 'ChordVox : diagnostics activés, à vérifier d’abord',
    seoTitle: 'ChordVox : diagnostics activés, à vérifier d’abord',
    intro: '[ChordVox](https://chordvox.com) est une application de dictée pour macOS, Windows et Linux qui transforme la parole en texte avec des moteurs exécutés sur votre ordinateur et le saisit à l’emplacement du curseur. Cette présentation s’appuie sur le site officiel, sa politique de confidentialité, ses conditions et le dépôt GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé ChordVox.',
    metaDescription: 'ChordVox : dictée locale sur Mac, Windows et Linux. Rapports d’erreur activés par défaut, retouche par IA locale en version Pro. Les points à vérifier.',
    twitterDescription: 'ChordVox reconnaît la parole sur votre ordinateur, mais sa politique indique des diagnostics activés par défaut. Les points à vérifier avant installation.',
    audience: 'Pour qui compare des applications de dictée et veut savoir ce que ChordVox envoie par défaut, ce que l’offre gratuite exclut et les systèmes pris en charge.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox avis',
    targetKeywords: [
      'chordvox',
      'chordvox avis',
      'chordvox confidentialité',
      'chordvox pro prix',
      'dictée vocale locale windows linux',
      'saisie vocale hors ligne mac',
      'alternative openwhispr',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox transcrit sur votre ordinateur, mais sa [politique de confidentialité](https://chordvox.com/privacy.html) indique que les diagnostics (rapports d’erreur et vidages mémoire) sont activés par défaut depuis la version 1.5.147.** **Désactivez-les à la configuration ou dans « Privacy & Permissions » si vous ne voulez rien envoyer.**',
    quickAnswerTop: {
      fr: {
        question: 'ChordVox est-il entièrement local ?',
        answer: 'La reconnaissance vocale l’est en mode local : la politique indique que l’audio n’est pas envoyé aux serveurs de ChordVox. La transcription et la retouche dans le cloud sont facultatives ; l’application se connecte néanmoins pour activer la licence et, sauf désactivation, pour les diagnostics.',
        bullets: [
          'Fonctionne sous macOS 14 ou plus récent (Apple Silicon), Windows 10 ou 11 (64 bits) et Linux x64.',
          'La dictée locale est gratuite et sans compte, selon l’éditeur.',
          'La réécriture par IA et vos propres modèles exigent une clé Pro payante.',
          'Dérivé du projet OpenWhispr sous licence MIT.',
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
        label: 'Avant d’installer ChordVox',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que ChordVox ?',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox est une application de saisie vocale qui reconnaît la parole en local et insère le texte dans l’application active.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur un raccourci, parlez, relâchez, et un modèle vocal sur votre machine écrit les mots.',
          },
        ],
        items: [
          'Suivi : la version 1.5.147 est sortie le 18 décembre 2026 et la dernière mise à jour du dépôt date du 24 décembre 2026.',
          'Moteurs : Whisper, Parakeet, Paraformer, Granite Speech et Cohere Transcribe, selon le README.',
          'Gratuit et Pro : l’offre gratuite donne le texte brut ; Pro ajoute la retouche, le traitement par lots et vos modèles.',
          'Licence : le code communautaire est sous AGPL-3.0 ; les versions officielles proposent une licence Pro payante.',
          'Éditeur : le compte GitHub GravityPoet ; la politique et les conditions ne nomment ni société ni pays.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette présentation repose sur le site et le dépôt de l’éditeur. PromptQuorum n’a ni installé, ni exécuté, ni mesuré ChordVox ; précision et vitesse ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer ChordVox',
        content: '**Vérifiez le réglage des diagnostics avant votre première dictée.**',
        items: [
          'Ce que le téléchargement rapide ne dit pas : le [README](https://github.com/GravityPoet/ChordVox) présente la télémétrie de diagnostic comme facultative (« opt-in »), la [politique de confidentialité](https://chordvox.com/privacy.html) la dit activée par défaut. Fiez-vous au réglage dans l’application.',
          'Limite connue : selon le README, la version macOS est auto-signée et non notarisée par Apple ; au premier lancement il faut « Ouvrir quand même ». Aucune version pour Mac Intel.',
          'Prudence : selon la politique, les vidages mémoire après plantage ne sont pas filtrés et peuvent contenir des données personnelles. Voir Flux de données plus bas.',
          'Alternatives : [OpenWhispr](/fr/power-local-llm/openwhispr-review), [Handy](/fr/power-local-llm/handy-review) ou [SpeakoFlow](/fr/power-local-llm/speakoflow-review).',
          'Ce que cette page apporte : les réglages par défaut, le partage gratuit et payant et les écarts entre sources au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'Qu’est-ce que ChordVox ?',
        content: [
          '**ChordVox est une application Electron de saisie vocale : vous parlez et le texte apparaît dans votre éditeur, votre navigateur ou votre messagerie.** Les moteurs natifs sont intégrés, sans installation de Python ; l’éditeur annonce plus de 58 langues de reconnaissance et 10 langues d’interface.',
          'Son [fichier NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) indique qu’elle dérive, avec de fortes modifications, du projet OpenWhispr sous licence MIT. Le [dépôt public](https://github.com/GravityPoet/ChordVox) contient le code communautaire sous AGPL-3.0, et les installateurs sont publiés dans les Releases GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**ChordVox se télécharge comme installateur depuis le site officiel, qui récupère le fichier dans les Releases GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': '[DMG pour Apple Silicon](https://chordvox.com/download?platform=mac-arm64), macOS 14 ou plus récent',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[.exe d’installation](https://chordvox.com/download?platform=win), Windows 10 ou 11, 64 bits',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[AppImage](https://chordvox.com/download?platform=linux) ; .deb, .rpm et .tar.gz dans les [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[chordvox.com](https://chordvox.com)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), mise à jour le 12 décembre 2026',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; Pro à CNY 21 par mois, CNY 188 par an ou CNY 258 une fois, hors taxes',
          },
        ],
        note: 'Version actuelle 1.5.147, publiée le 18 décembre 2026 ; dernière mise à jour du dépôt le 24 décembre 2026. La clé à vie couvre la série 1.x et le site la dit limitée à 999 exemplaires. Chaque clé s’active sur un appareil avec une vérification en ligne unique, selon l’éditeur.',
      },
      features: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        content: [
          '**Il s’agit des déclarations de l’éditeur ; rien n’a été testé ici.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Langues parlées',
            'Ce que disent les sources': 'Plus de 58, détection automatique ou choix manuel',
          },
          {
            'Élément': 'Moteurs locaux',
            'Ce que disent les sources': 'Whisper (Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            'Élément': 'CPU ou GPU',
            'Ce que disent les sources': 'Selon le README, les moteurs tournent directement sur CPU ou GPU',
          },
          {
            'Élément': 'Serveur API local',
            'Ce que disent les sources': 'Non indiqué',
          },
          {
            'Élément': 'Offre gratuite',
            'Ce que disent les sources': 'Transcription hors ligne, modèles intégrés, saisie au curseur, dictionnaire et historique de base',
          },
          {
            'Élément': 'Offre Pro',
            'Ce que disent les sources': 'Retouche et réécriture par IA, transcription par lots d’audio et de vidéo, votre clé API ou un LLM local, Prompt Studio',
          },
        ],
        note: 'Prix et répartition proviennent de chordvox.com. Le site n’affiche que des montants en yuans et précise que les taxes sont ajoutées au paiement (Creem).',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**En mode local, l’audio reste sur votre appareil, d’après la [politique de confidentialité](https://chordvox.com/privacy.html).** La transcription cloud facultative envoie les enregistrements au service choisi et la retouche cloud envoie le texte à ce fournisseur. Des modèles GGUF locaux via llama.cpp gardent la retouche hors ligne, en fonction Pro. Selon le README, l’historique local est chiffré.',
          'Le point à contrôler est le diagnostic. Depuis la version 1.5.147, un seul réglage couvre les rapports d’erreur et les vidages natifs ; il est activé sur les nouvelles installations, et un ancien réglage désactivé sans marqueur est réactivé une fois à la mise à jour. Les rapports passent par le SDK Sentry vers un service géré par ChordVox et peuvent contenir des informations sur l’appareil, un identifiant d’installation aléatoire et des événements récents comme des clics et des chemins de requête. Selon la politique, les rapports ordinaires ne joignent ni enregistrements ni transcriptions ; les événements sont conservés jusqu’à 90 jours et les journaux serveur avec adresses IP 190 jours. [Lisez la politique](https://chordvox.com/privacy.html) avant de dicter un contenu sensible.',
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
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'Dictée locale gratuite, offres cloud payantes / MIT',
            'Différence principale': 'Le projet dont ChordVox est issu ; ajoute une application iPhone',
          },
          {
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Petite application libre avec Whisper ou Parakeet en local',
          },
          {
            Application: '[SpeakoFlow](/fr/power-local-llm/speakoflow-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Ajoute un assistant vocal et des notes de réunion',
          },
        ],
        note: 'Les détails viennent de nos fiches d’annuaire ; vérifiez chaque projet. Aucun n’a été comparé par test à ChordVox.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'ChordVox fonctionne-t-il sans Internet ?',
            a: 'Selon l’éditeur, la transcription locale fonctionne hors ligne une fois le modèle téléchargé. L’activation de la licence demande une vérification en ligne et PromptQuorum n’a pas testé l’usage hors ligne.',
          },
          {
            q: 'Existe-t-il une version iPhone ou Android ?',
            a: 'Non. Le README précise que ChordVox est réservé aux ordinateurs.',
          },
          {
            q: 'Peut-on se faire rembourser Pro ?',
            a: 'Les conditions indiquent que les clés délivrées ne sont pas remboursables, sauf obligation légale ou erreur confirmée de facturation ou d’activation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ChordVox réunit de nombreux moteurs vocaux locaux sur trois systèmes de bureau et laisse la transcription simple gratuite. En face : des diagnostics activés par défaut selon la politique, un README et une politique qui les décrivent différemment, une version Mac non notarisée et une retouche de texte payante. Elle convient aux utilisateurs d’ordinateur, y compris sous Linux, qui contrôlent le réglage d’abord ; sans offre payante, regardez Handy ou SpeakoFlow.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[chordvox.com](https://chordvox.com) — fonctions, offres et téléchargements, consulté le 25 décembre 2026.',
          '[Politique de confidentialité](https://chordvox.com/privacy.html) et [conditions](https://chordvox.com/terms.html) — traitement des données et licence.',
          '[Dépôt GitHub](https://github.com/GravityPoet/ChordVox) — README, licence et version 1.5.147 du 18 décembre 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — origine du code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenWhispr](/fr/power-local-llm/openwhispr-review) — le projet d’origine, en transcription locale ou cloud.',
          '[Handy](/fr/power-local-llm/handy-review) — une application de dictée gratuite et compacte.',
          '[SpeakoFlow](/fr/power-local-llm/speakoflow-review) — dictée gratuite sur ordinateur avec notes de réunion.',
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
    title: 'ChordVox trae diagnósticos activados: revísalo antes',
    seoTitle: 'ChordVox trae diagnósticos activados: revísalo antes',
    intro: '[ChordVox](https://chordvox.com) es una app de dictado para macOS, Windows y Linux que convierte la voz en texto con motores que se ejecutan en tu equipo y lo escribe donde está el cursor. Este análisis se basa en la web oficial, su política de privacidad, sus condiciones y el repositorio de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado ChordVox.',
    metaDescription: 'ChordVox: dictado local para Mac, Windows y Linux. Los informes de error vienen activados y el pulido con IA local exige Pro. Qué revisar antes.',
    twitterDescription: 'ChordVox reconoce la voz en tu equipo, pero su política dice que los diagnósticos vienen activados. Qué revisar antes de instalarlo.',
    audience: 'Para quienes comparan apps de dictado y quieren saber qué envía ChordVox por defecto, qué deja fuera el plan gratuito y en qué sistemas funciona.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox análisis',
    targetKeywords: [
      'chordvox',
      'chordvox opiniones',
      'chordvox privacidad',
      'chordvox pro precio',
      'dictado local windows linux',
      'dictado por voz sin conexión mac',
      'alternativa a openwhispr',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox transcribe en tu propio equipo, pero su [política de privacidad](https://chordvox.com/privacy.html) dice que los diagnósticos (informes de error y volcados de fallo) vienen activados desde la versión 1.5.147.** **Desactívalos en la configuración inicial o en «Privacy & Permissions» si no quieres enviar nada.**',
    quickAnswerTop: {
      es: {
        question: '¿ChordVox es totalmente local?',
        answer: 'El reconocimiento de voz lo es en modo local: la política dice que el audio no se envía a los servidores de ChordVox. La transcripción y el pulido en la nube son opcionales; aun así, la app se conecta para activar la licencia y, si no lo desactivas, para los diagnósticos.',
        bullets: [
          'Funciona en macOS 14 o posterior (Apple Silicon), Windows 10 u 11 (64 bits) y Linux x64.',
          'El dictado local es gratuito y sin cuenta, según el fabricante.',
          'La reescritura con IA y tus propios modelos necesitan una clave Pro de pago.',
          'Deriva del proyecto OpenWhispr, con licencia MIT.',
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
        label: 'Antes de instalar ChordVox',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es ChordVox?',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox es una app de entrada por voz que reconoce el habla en local y pega el texto en la aplicación que estás usando.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas un atajo, hablas, sueltas, y un modelo de voz en tu máquina escribe las palabras.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.5.147 salió el 18 de diciembre de 2026 y la última actualización del repositorio fue el 24 de diciembre de 2026.',
          'Motores: Whisper, Parakeet, Paraformer, Granite Speech y Cohere Transcribe, según el README.',
          'Gratis y Pro: el plan gratuito entrega el texto en bruto; Pro añade pulido, lotes de archivos y tus modelos.',
          'Licencia: el código comunitario es AGPL-3.0; las versiones oficiales ofrecen una licencia Pro de pago.',
          'Autor: la cuenta de GitHub GravityPoet; la política y las condiciones no nombran empresa ni país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se apoya en la web y el repositorio del fabricante. PromptQuorum no ha instalado, ejecutado ni medido ChordVox, así que no valora precisión ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar ChordVox',
        content: '**Revisa el interruptor de diagnósticos antes del primer dictado.**',
        items: [
          'Lo que la descarga rápida no cuenta: el [README](https://github.com/GravityPoet/ChordVox) dice que la telemetría de diagnóstico es voluntaria («opt-in»), y la [política de privacidad](https://chordvox.com/privacy.html) dice que viene activada. Manda lo que marque el interruptor de la app.',
          'Límite conocido: según el README, la versión de macOS está autofirmada y no está notarizada por Apple, así que el primer arranque exige «Abrir igualmente». No hay versión para Mac Intel.',
          'Cuidado: según la política, los volcados de memoria tras un fallo no se filtran y pueden incluir contenido personal. Más abajo, en Flujo de datos.',
          'Alternativas: [OpenWhispr](/es/power-local-llm/openwhispr-review), [Handy](/es/power-local-llm/handy-review) o [SpeakoFlow](/es/power-local-llm/speakoflow-review).',
          'Lo que añade esta página: los valores por defecto, la división gratis y de pago y las diferencias entre fuentes en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: '¿Qué es ChordVox?',
        content: [
          '**ChordVox es una app de escritorio hecha con Electron para dictar: hablas y el texto aparece en tu editor, navegador o chat.** Los motores nativos vienen integrados, sin configurar Python; el fabricante indica más de 58 idiomas de reconocimiento y 10 idiomas de interfaz.',
          'Su [archivo NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) dice que procede, con cambios importantes, del proyecto OpenWhispr con licencia MIT. El [repositorio público](https://github.com/GravityPoet/ChordVox) contiene el código comunitario bajo AGPL-3.0 y los instaladores se publican en las Releases de GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**ChordVox se descarga como instalador desde la web oficial, que obtiene el archivo de las Releases de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac',
            'Cómo conseguirlo': '[DMG para Apple Silicon](https://chordvox.com/download?platform=mac-arm64), macOS 14 o posterior',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[.exe de instalación](https://chordvox.com/download?platform=win), Windows 10 u 11 de 64 bits',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '[AppImage](https://chordvox.com/download?platform=linux); .deb, .rpm y .tar.gz en [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[chordvox.com](https://chordvox.com)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), actualizada el 12 de diciembre de 2026',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis; Pro a CNY 21 al mes, CNY 188 al año o CNY 258 en pago único, sin impuestos',
          },
        ],
        note: 'Versión actual 1.5.147, publicada el 18 de diciembre de 2026; última actualización del repositorio el 24 de diciembre de 2026. La clave de por vida cubre la serie 1.x y la web dice que está limitada a 999 unidades. Cada clave se activa en un dispositivo con una comprobación en línea única, según el fabricante.',
      },
      features: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        content: [
          '**Son afirmaciones del fabricante; aquí no se ha probado ninguna.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Idiomas hablados',
            'Lo que dicen las fuentes': 'Más de 58, con detección automática o elección manual',
          },
          {
            Aspecto: 'Motores locales',
            'Lo que dicen las fuentes': 'Whisper (Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            Aspecto: 'CPU o GPU',
            'Lo que dicen las fuentes': 'El README dice que los motores funcionan directamente en CPU o GPU',
          },
          {
            Aspecto: 'Servidor API local',
            'Lo que dicen las fuentes': 'No se indica',
          },
          {
            Aspecto: 'Plan gratuito',
            'Lo que dicen las fuentes': 'Transcripción sin conexión, modelos incluidos, escritura en el cursor, diccionario e historial básicos',
          },
          {
            Aspecto: 'Plan Pro',
            'Lo que dicen las fuentes': 'Pulido y reescritura con IA, transcripción por lotes de audio y vídeo, tu clave API o un LLM local, Prompt Studio',
          },
        ],
        note: 'Los precios y el reparto proceden de chordvox.com. La web solo muestra importes en yuanes y dice que el impuesto se añade al pagar (Creem).',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**En modo local el audio se queda en tu dispositivo, según la [política de privacidad](https://chordvox.com/privacy.html).** La transcripción en la nube, opcional, envía las grabaciones al servicio elegido, y el pulido en la nube envía el texto a ese proveedor. Los modelos GGUF locales con llama.cpp mantienen el pulido sin conexión, como función Pro. Según el README, el historial local se guarda cifrado.',
          'El diagnóstico es lo que hay que revisar. Desde la versión 1.5.147 un solo interruptor cubre informes de error y volcados nativos; viene activado en instalaciones nuevas y un ajuste anterior desactivado sin marca se activa una vez al actualizar. Los informes van mediante el SDK de Sentry a un servicio de ChordVox y pueden incluir datos del dispositivo, un identificador de instalación aleatorio y eventos recientes como clics y rutas de peticiones. La política dice que los informes normales no adjuntan grabaciones ni transcripciones, que los eventos se conservan hasta 90 días y los registros del servidor con direcciones IP 190 días. [Lee la política](https://chordvox.com/privacy.html) antes de dictar algo sensible.',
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
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'Dictado local gratis, planes en la nube de pago / MIT',
            'Diferencia principal': 'El proyecto del que procede ChordVox; añade app para iPhone',
          },
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Pequeña app de código abierto con Whisper o Parakeet en local',
          },
          {
            App: '[SpeakoFlow](/es/power-local-llm/speakoflow-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Añade asistente de voz y notas de reuniones',
          },
        ],
        note: 'Los datos salen de nuestras fichas del directorio; comprueba cada proyecto. Ninguno se ha probado frente a ChordVox.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿ChordVox funciona sin Internet?',
            a: 'Según el fabricante, la transcripción local funciona sin conexión una vez descargado el modelo. La activación de la licencia requiere una comprobación en línea y PromptQuorum no ha probado el uso sin conexión.',
          },
          {
            q: '¿Hay ChordVox para iPhone o Android?',
            a: 'No. El README dice que ChordVox es solo de escritorio.',
          },
          {
            q: '¿Se puede devolver Pro?',
            a: 'Las condiciones dicen que las claves entregadas no son reembolsables salvo que lo exija la ley o se confirme un error de cobro o de activación.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ChordVox ofrece muchos motores de voz locales en tres sistemas de escritorio y deja gratis la transcripción básica. En contra: diagnósticos activados por defecto según la política, README y política que los describen de forma distinta, versión de Mac sin notarizar y pulido de texto de pago. Encaja con usuarios de escritorio, también en Linux, que revisen antes el interruptor; si no quieres plan de pago, mira Handy o SpeakoFlow.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[chordvox.com](https://chordvox.com) — funciones, planes y descargas, consultado el 25 de diciembre de 2026.',
          '[Política de privacidad](https://chordvox.com/privacy.html) y [condiciones](https://chordvox.com/terms.html) — tratamiento de datos y licencia.',
          '[Repositorio de GitHub](https://github.com/GravityPoet/ChordVox) — README, licencia y versión 1.5.147 del 18 de diciembre de 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — origen del código.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenWhispr](/es/power-local-llm/openwhispr-review) — el proyecto original, con transcripción local o en la nube.',
          '[Handy](/es/power-local-llm/handy-review) — una app de dictado gratuita y compacta.',
          '[SpeakoFlow](/es/power-local-llm/speakoflow-review) — dictado gratuito de escritorio con notas de reuniones.',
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
    title: 'ChordVox vem com diagnósticos ativados: confira antes',
    seoTitle: 'ChordVox vem com diagnósticos ativados: confira antes',
    intro: 'O [ChordVox](https://chordvox.com) é um app de ditado para macOS, Windows e Linux que transforma fala em texto com mecanismos executados no seu computador e digita onde está o cursor. Esta análise se baseia no site oficial, na política de privacidade, nos termos e no repositório do GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o ChordVox.',
    metaDescription: 'ChordVox: ditado local para Mac, Windows e Linux. Relatórios de erro vêm ativados e o polimento por IA local exige o Pro. O que conferir antes.',
    twitterDescription: 'O ChordVox reconhece fala no seu computador, mas a política diz que os diagnósticos vêm ativados. O que conferir antes de instalar.',
    audience: 'Para quem compara apps de ditado e quer saber o que o ChordVox envia por padrão, o que o plano grátis deixa de fora e em quais sistemas roda.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox análise',
    targetKeywords: [
      'chordvox',
      'chordvox é bom',
      'chordvox privacidade',
      'chordvox pro preço',
      'ditado local windows linux',
      'digitação por voz offline mac',
      'alternativa ao openwhispr',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O ChordVox transcreve no seu próprio computador, mas a [política de privacidade](https://chordvox.com/privacy.html) diz que os diagnósticos (relatórios de erro e despejos de falha) vêm ativados a partir da versão 1.5.147.** **Desative-os na configuração inicial ou em “Privacy & Permissions” se não quiser enviar nada.**',
    quickAnswerTop: {
      pt: {
        question: 'O ChordVox é totalmente local?',
        answer: 'O reconhecimento de fala é, no modo local: a política diz que o áudio não vai para os servidores do ChordVox. Transcrição e polimento na nuvem são opcionais; mesmo assim, o app se conecta para ativar a licença e, se você não desligar, para os diagnósticos.',
        bullets: [
          'Roda em macOS 14 ou superior (Apple Silicon), Windows 10 ou 11 (64 bits) e Linux x64.',
          'O ditado local é gratuito e sem conta, segundo o desenvolvedor.',
          'Reescrita por IA e modelos próprios exigem uma chave Pro paga.',
          'Deriva do projeto OpenWhispr, de licença MIT.',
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
        label: 'Antes de instalar o ChordVox',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o ChordVox?',
        anchor: 'what-is-chordvox',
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
            text: 'O ChordVox é um app de entrada por voz que reconhece a fala localmente e cola o texto no aplicativo em uso.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta um atalho, fala, solta, e um modelo de voz na sua máquina escreve as palavras.',
          },
        ],
        items: [
          'Manutenção: a versão 1.5.147 saiu em 18 de dezembro de 2026 e a última atualização do repositório foi em 24 de dezembro de 2026.',
          'Mecanismos: Whisper, Parakeet, Paraformer, Granite Speech e Cohere Transcribe, segundo o README.',
          'Grátis e Pro: o plano grátis entrega o texto bruto; o Pro adiciona polimento, lote de arquivos e seus modelos.',
          'Licença: o código comunitário é AGPL-3.0; as versões oficiais oferecem licença Pro paga.',
          'Responsável: a conta GravityPoet no GitHub; a política e os termos não citam empresa nem país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se apoia no site e no repositório do desenvolvedor. A PromptQuorum não instalou, executou nem mediu o ChordVox, portanto precisão e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o ChordVox',
        content: '**Confira a chave de diagnósticos antes do primeiro ditado.**',
        items: [
          'O que o download rápido não conta: o [README](https://github.com/GravityPoet/ChordVox) chama a telemetria de diagnóstico de opcional (“opt-in”), e a [política de privacidade](https://chordvox.com/privacy.html) diz que vem ligada. Vale o que a chave no app mostrar.',
          'Limite conhecido: segundo o README, a versão do macOS é autoassinada e não é notarizada pela Apple, então o primeiro uso pede “Abrir mesmo assim”. Não há versão para Mac Intel.',
          'Atenção: segundo a política, os despejos de memória de falhas não são filtrados e podem conter dados pessoais. Veja Fluxo de dados abaixo.',
          'Alternativas: [OpenWhispr](/pt/power-local-llm/openwhispr-review), [Handy](/pt/power-local-llm/handy-review) ou [SpeakoFlow](/pt/power-local-llm/speakoflow-review).',
          'O que esta página acrescenta: os padrões de fábrica, a divisão grátis e paga e as diferenças entre as fontes num só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'O que é o ChordVox?',
        content: [
          '**O ChordVox é um app de desktop em Electron para digitar por voz: você fala e o texto aparece no editor, no navegador ou no chat.** Os mecanismos nativos já vêm incluídos, sem configurar Python; o desenvolvedor cita mais de 58 idiomas de reconhecimento e 10 idiomas de interface.',
          'O [arquivo NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) diz que ele deriva, com mudanças grandes, do projeto OpenWhispr, de licença MIT. O [repositório público](https://github.com/GravityPoet/ChordVox) traz o código comunitário sob AGPL-3.0, e os instaladores saem nas Releases do GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O ChordVox é baixado como instalador pelo site oficial, que busca o arquivo nas Releases do GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac',
            'Como obter': '[DMG para Apple Silicon](https://chordvox.com/download?platform=mac-arm64), macOS 14 ou superior',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[.exe de instalação](https://chordvox.com/download?platform=win), Windows 10 ou 11 de 64 bits',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[AppImage](https://chordvox.com/download?platform=linux); .deb, .rpm e .tar.gz nas [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[chordvox.com](https://chordvox.com)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), atualizada em 12 de dezembro de 2026',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis; Pro por CNY 21 ao mês, CNY 188 ao ano ou CNY 258 uma vez, sem impostos',
          },
        ],
        note: 'Versão atual 1.5.147, lançada em 18 de dezembro de 2026; última atualização do repositório em 24 de dezembro de 2026. A chave vitalícia cobre a série 1.x e o site a descreve como limitada a 999 cópias. Cada chave é ativada em um aparelho com uma verificação online única, segundo o desenvolvedor.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Em resumo',
        content: [
          '**São afirmações do desenvolvedor; nada foi testado aqui.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Idiomas falados',
            'O que as fontes dizem': 'Mais de 58, com detecção automática ou escolha manual',
          },
          {
            Item: 'Mecanismos locais',
            'O que as fontes dizem': 'Whisper (Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            Item: 'CPU ou GPU',
            'O que as fontes dizem': 'O README diz que os mecanismos rodam direto na CPU ou GPU',
          },
          {
            Item: 'Servidor de API local',
            'O que as fontes dizem': 'Não informado',
          },
          {
            Item: 'Plano grátis',
            'O que as fontes dizem': 'Transcrição offline, modelos incluídos, digitação no cursor, dicionário e histórico básicos',
          },
          {
            Item: 'Plano Pro',
            'O que as fontes dizem': 'Polimento e reescrita por IA, transcrição em lote de áudio e vídeo, sua chave de API ou LLM local, Prompt Studio',
          },
        ],
        note: 'Preços e divisão vêm de chordvox.com. O site mostra apenas valores em yuans e diz que o imposto é somado no pagamento (Creem).',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**No modo local o áudio fica no seu aparelho, segundo a [política de privacidade](https://chordvox.com/privacy.html).** A transcrição na nuvem, opcional, envia as gravações ao serviço escolhido, e o polimento na nuvem envia o texto a esse provedor. Modelos GGUF locais via llama.cpp mantêm o polimento offline, como recurso Pro. Segundo o README, o histórico local é salvo criptografado.',
          'O diagnóstico é o que precisa de atenção. A partir da versão 1.5.147 uma única chave cobre relatórios de erro e despejos nativos; vem ligada em instalações novas, e um ajuste antigo desligado sem marcador é religado uma vez na atualização. Os relatórios seguem pelo SDK do Sentry para um serviço do próprio ChordVox e podem trazer dados do aparelho, um ID de instalação aleatório e eventos recentes como cliques e caminhos de requisição. A política diz que relatórios comuns não anexam gravações nem transcrições, que os eventos ficam até 90 dias e os registros de servidor com IP 190 dias. [Leia a política](https://chordvox.com/privacy.html) antes de ditar algo sensível.',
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
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'Ditado local grátis, planos de nuvem pagos / MIT',
            'Principal diferença': 'O projeto de onde o ChordVox vem; tem também app para iPhone',
          },
          {
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App pequeno de código aberto com Whisper ou Parakeet local',
          },
          {
            App: '[SpeakoFlow](/pt/power-local-llm/speakoflow-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Traz assistente de voz e notas de reunião',
          },
        ],
        note: 'Os dados vêm das nossas fichas do diretório; confira cada projeto. Nenhum foi testado contra o ChordVox.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O ChordVox funciona sem internet?',
            a: 'Segundo o desenvolvedor, a transcrição local funciona offline depois de baixar o modelo. A ativação da licença exige uma verificação online, e a PromptQuorum não testou o uso offline.',
          },
          {
            q: 'Existe ChordVox para iPhone ou Android?',
            a: 'Não. O README diz que o ChordVox é apenas para desktop.',
          },
          {
            q: 'Dá para pedir reembolso do Pro?',
            a: 'Os termos dizem que chaves entregues não são reembolsáveis, salvo exigência legal ou erro confirmado de cobrança ou ativação.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O ChordVox leva muitos mecanismos de voz locais a três sistemas de desktop e mantém grátis a transcrição simples. Contra ele: diagnósticos ligados por padrão segundo a política, README e política que os descrevem de forma diferente, versão de Mac sem notarização e polimento de texto pago. Serve para quem usa desktop, inclusive Linux, e confere a chave antes; se não quiser plano pago, veja Handy ou SpeakoFlow.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[chordvox.com](https://chordvox.com) — recursos, planos e downloads, consultado em 25 de dezembro de 2026.',
          '[Política de privacidade](https://chordvox.com/privacy.html) e [termos](https://chordvox.com/terms.html) — tratamento de dados e licença.',
          '[Repositório no GitHub](https://github.com/GravityPoet/ChordVox) — README, licença e versão 1.5.147 de 18 de dezembro de 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — origem do código.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[OpenWhispr](/pt/power-local-llm/openwhispr-review) — o projeto original, com transcrição local ou na nuvem.',
          '[Handy](/pt/power-local-llm/handy-review) — um app de ditado gratuito e enxuto.',
          '[SpeakoFlow](/pt/power-local-llm/speakoflow-review) — ditado grátis no desktop com notas de reunião.',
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
    title: 'ChordVoxの診断送信は初期オン：導入前に確認',
    seoTitle: 'ChordVoxの診断送信は初期オン：導入前に確認',
    intro: '[ChordVox](https://chordvox.com)は、手元のコンピュータで動く音声認識エンジンで話した内容を文字にし、カーソル位置に入力するmacOS・Windows・Linux向けアプリです。本記事は公式サイト、プライバシーポリシー、利用規約、GitHubリポジトリを2026年12月25日に確認して作成しました。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'ChordVoxはMac・Windows・Linux向けのローカル音声入力アプリです。エラー報告は初期状態でオン、ローカルAIの文章整形はPro版が必要。導入前の確認点を整理しました。',
    twitterDescription: 'ChordVoxは端末内で音声認識しますが、ポリシーでは診断送信が初期オンです。導入前の確認点をまとめます。',
    audience: '音声入力アプリを比較していて、ChordVoxが初期設定で何を送るか、無料版にないもの、対応OSを知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox レビュー',
    targetKeywords: [
      'chordvox',
      'chordvox レビュー',
      'chordvox プライバシー',
      'chordvox pro 料金',
      'ローカル 音声入力 windows linux',
      'オフライン 音声入力 mac',
      'openwhispr 代替',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVoxの文字起こしは自分のコンピュータ上で行われますが、[プライバシーポリシー](https://chordvox.com/privacy.html)によると、バージョン1.5.147から診断(エラー報告とクラッシュダンプ)は初期状態でオンです。** **送りたくない場合は、初期設定時か「Privacy & Permissions」でオフにしてください。**',
    quickAnswerTop: {
      ja: {
        question: 'ChordVoxは完全にローカルで動きますか？',
        answer: 'ローカルモードの音声認識は端末内で行われ、ポリシーは音声をChordVoxのサーバーに送らないと述べています。クラウド文字起こしとクラウドAI整形は任意です。ただしライセンス認証と、オフにしない限り診断送信でオンラインに接続します。',
        bullets: [
          'macOS 14以降(Apple Silicon)、Windows 10/11(64ビット)、Linux x64で動作します。',
          'ローカル音声入力は開発元によれば無料で、アカウント不要です。',
          'AIによる書き直しや独自モデルには有料のProキーが必要です。',
          'MITライセンスのOpenWhisprを基にしています。',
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
        label: 'ChordVoxをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ChordVoxとは',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVoxは、音声を端末内で認識して使用中のアプリに文章を入力する音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ショートカットを押して話し、離すと、手元の音声モデルが文字にしてくれます。',
          },
        ],
        items: [
          '保守状況：バージョン1.5.147は2026年12月18日公開、リポジトリの最終更新は2026年12月24日です。',
          'エンジン：READMEによるとWhisper、Parakeet、Paraformer、Granite Speech、Cohere Transcribe。',
          '無料とPro：無料版は素の文字起こし、Proは整形、一括処理、独自モデルを追加します。',
          'ライセンス：コミュニティ版ソースはAGPL-3.0で、公式ビルドには有料のProライセンスがあります。',
          '開発者：GitHubアカウントのGravityPoet。ポリシーと規約に会社名や国の記載はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事は開発元のサイトとリポジトリに基づきます。PromptQuorumはChordVoxをインストール・実行・計測していないため、精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ChordVoxをインストールする前に',
        content: '**最初に話す前に、診断の設定を確認してください。**',
        items: [
          '手早いダウンロードでは分からない点：[README](https://github.com/GravityPoet/ChordVox)は診断テレメトリを「opt-in」(任意)と書く一方、[プライバシーポリシー](https://chordvox.com/privacy.html)は初期状態でオンとしています。アプリ内の設定を基準にしてください。',
          '既知の制限：READMEによるとmacOS版は自己署名でAppleの公証がなく、初回は「このまま開く」が必要です。Intel Mac向けはありません。',
          '注意：ポリシーによるとクラッシュ時のメモリダンプはフィルタされず、個人的な内容が含まれる可能性があります。下のデータの流れを参照してください。',
          '代替：[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[Handy](/ja/power-local-llm/handy-review)、[SpeakoFlow](/ja/power-local-llm/speakoflow-review)。',
          'このページが加える情報：初期設定、無料と有料の範囲、情報源の食い違いを一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'ChordVoxとは',
        content: [
          '**ChordVoxはElectron製の音声入力アプリで、話した内容がエディタ、ブラウザ、チャットに入力されます。** ネイティブの認識エンジンを内蔵しPythonの準備は不要です。開発元は58以上の認識言語と10の画面言語を挙げています。日本語の画面表示にも対応しています。',
          '[NOTICEファイル](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE)によると、MITライセンスのOpenWhisprを大きく改変した派生版です。[公開リポジトリ](https://github.com/GravityPoet/ChordVox)にはAGPL-3.0のコミュニティ版ソースがあり、インストーラーはGitHub Releasesで配布されます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式サイトからインストーラーをダウンロードします。ファイル本体はGitHub Releasesから取得されます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': '[Apple Silicon向けDMG](https://chordvox.com/download?platform=mac-arm64)、macOS 14以降',
          },
          {
            '項目': 'Windows',
            '入手方法': '[インストーラー版の.exe](https://chordvox.com/download?platform=win)、64ビットのWindows 10/11',
          },
          {
            '項目': 'Linux',
            '入手方法': '[AppImage](https://chordvox.com/download?platform=linux)。.deb、.rpm、.tar.gzは[Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[chordvox.com](https://chordvox.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html)(2026年12月12日更新)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox)、AGPL-3.0',
          },
          {
            '項目': '価格',
            '入手方法': '無料。Proは月21元、年188元、または買い切り258元(人民元、税抜)',
          },
        ],
        note: '最新版は2026年12月18日公開の1.5.147で、リポジトリの最終更新は2026年12月24日です。買い切りキーは1.x系が対象で、サイトは999本限定としています。開発元によるとキーは1台に紐づき、初回のみオンライン認証が必要です。',
      },
      features: {
        id: 'at-a-glance',
        title: '早見表',
        content: [
          '**以下は開発元の説明で、当サイトでは検証していません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '認識言語',
            '情報源の記載': '58以上。自動判定または手動指定',
          },
          {
            '項目': 'ローカルエンジン',
            '情報源の記載': 'Whisper(Large、Turbo、BELLE Whisper)、Parakeet、Paraformer、Granite Speech、Cohere Transcribe',
          },
          {
            '項目': 'CPU/GPU',
            '情報源の記載': 'READMEはエンジンがCPUまたはGPUで直接動くと説明',
          },
          {
            '項目': 'ローカルAPIサーバー',
            '情報源の記載': '記載なし',
          },
          {
            '項目': '無料版',
            '情報源の記載': 'オフライン文字起こし、内蔵モデル、カーソル位置への入力、基本の辞書と履歴',
          },
          {
            '項目': 'Pro版',
            '情報源の記載': 'AIによる整形と書き直し、音声・動画の一括文字起こし、独自APIキーやローカルLLM、Prompt Studio',
          },
        ],
        note: '価格と範囲はchordvox.comの記載です。サイトは人民元のみを表示し、税は決済(Creem)時に加算されます。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://chordvox.com/privacy.html)によると、ローカルモードでは音声は端末内にとどまります。** 任意のクラウド文字起こしは録音を選んだサービスへ、任意のクラウド整形は文章をその事業者へ送ります。llama.cppのローカルGGUFモデルを使えば整形もオフラインにできます(Pro機能)。READMEによるとローカル履歴は暗号化保存されます。',
          '確認すべきは診断です。1.5.147以降は1つのスイッチでエラー報告とネイティブのクラッシュダンプを管理し、新規インストールではオン、以前オフにしていても目印がなければ更新時に一度オンになります。報告はSentry SDKを通じてChordVox運営のサービスへ送られ、端末情報、ランダムなインストールID、クリックやリクエストのパスなど直近の出来事を含むことがあります。通常の報告に録音や文字起こしは添付せず、診断イベントは最長90日、IPアドレスを含むサーバーログは190日保存とされています。機密内容を話す前に[ポリシー](https://chordvox.com/privacy.html)をお読みください。',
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
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応OS': 'Mac, Windows, Linux, iOS',
            '価格 / ライセンス': 'ローカル音声入力は無料、クラウドは有料 / MIT',
            '主な違い': 'ChordVoxの派生元。iPhoneアプリもあります',
          },
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'WhisperかParakeetをローカルで使う小型のオープンソース',
          },
          {
            'アプリ': '[SpeakoFlow](/ja/power-local-llm/speakoflow-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '音声アシスタントと会議メモ機能を追加',
          },
        ],
        note: '内容は当サイトのディレクトリ掲載情報です。各プロジェクトでご確認ください。ChordVoxとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'インターネットなしで使えますか？',
            a: '開発元によると、モデルのダウンロード後はローカル文字起こしがオフラインで動きます。ライセンス認証には一度オンライン接続が必要で、オフライン動作は当サイトでは未検証です。',
          },
          {
            q: 'iPhone版やAndroid版はありますか？',
            a: 'ありません。READMEはデスクトップ専用と述べています。',
          },
          {
            q: 'Proは返金できますか？',
            a: '規約によると、発行済みキーは、法律上必要な場合や請求・認証の誤りが確認された場合を除き返金されません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'ChordVoxは3つのデスクトップOSで多くのローカル認識エンジンを使え、基本の文字起こしは無料です。一方でポリシー上は診断が初期オンで、READMEとポリシーの説明が異なり、Mac版は公証がなく、文章整形は有料です。設定を先に確認するデスクトップ利用者、特にLinux利用者に向きます。有料枠を避けたい場合はHandyかSpeakoFlowを検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[chordvox.com](https://chordvox.com) — 機能、プラン、ダウンロード(2026年12月25日確認)。',
          '[プライバシーポリシー](https://chordvox.com/privacy.html)と[利用規約](https://chordvox.com/terms.html) — データの扱いとライセンス。',
          '[GitHubリポジトリ](https://github.com/GravityPoet/ChordVox) — README、ライセンス、2026年12月18日の1.5.147。',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — コードの由来。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenWhispr](/ja/power-local-llm/openwhispr-review) — 派生元のプロジェクト。ローカルまたはクラウドで文字起こし。',
          '[Handy](/ja/power-local-llm/handy-review) — 小型の無料音声入力アプリ。',
          '[SpeakoFlow](/ja/power-local-llm/speakoflow-review) — 会議メモも使える無料のデスクトップ音声入力。',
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
    title: 'ChordVox 诊断功能默认开启：安装前请先检查',
    seoTitle: 'ChordVox 诊断功能默认开启：安装前请先检查',
    intro: '[ChordVox](https://chordvox.com) 是一款支持 macOS、Windows 和 Linux 的听写应用，用运行在你电脑上的语音引擎把话转成文字并输入到光标处。本文依据官网、隐私政策、服务条款和 GitHub 仓库撰写（查阅日期 2026 年 12 月 25 日），PromptQuorum 未安装或测试过它。',
    metaDescription: 'ChordVox 是支持 Mac、Windows 和 Linux 的本地听写应用。错误报告默认开启，本地 AI 润色需购买 Pro 版。本文整理了安装前应核对的隐私设置、价格和系统要求。',
    twitterDescription: 'ChordVox 在你的电脑上识别语音，但隐私政策显示诊断默认开启。安装前请先核对。',
    audience: '适合正在比较听写应用、想了解 ChordVox 默认发送什么、免费版缺什么以及支持哪些系统的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox 评测',
    targetKeywords: [
      'chordvox',
      'chordvox 评测',
      'chordvox 隐私',
      'chordvox pro 价格',
      '本地 语音输入 windows linux',
      'mac 离线 语音输入',
      'openwhispr 替代',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox 在你自己的电脑上转写语音，但其[隐私政策](https://chordvox.com/privacy.html)称，从 1.5.147 版起，诊断（错误报告和崩溃转储）默认开启。** **如果不想发送，请在初次设置时或在“Privacy & Permissions”中关闭。**',
    quickAnswerTop: {
      zh: {
        question: 'ChordVox 是完全本地运行的吗？',
        answer: '本地模式下语音识别在设备上完成，政策称音频不会发送到 ChordVox 服务器。云端转写和云端 AI 润色为可选项；但激活许可证时仍需联网，未关闭诊断时也会发送诊断数据。',
        bullets: [
          '支持 macOS 14 及以上（Apple 芯片）、64 位 Windows 10/11 和 Linux x64。',
          '开发者称本地听写免费、无需账号。',
          'AI 改写和自带模型需要付费的 Pro 密钥。',
          '基于 MIT 许可的 OpenWhispr 项目。',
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
        label: '安装 ChordVox 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'ChordVox 是什么？',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox 是一款在本地识别语音、把文字输入到当前应用的语音输入工具。',
          },
          {
            type: 'plain-terms',
            text: '按下快捷键说话，松开后，电脑上的语音模型就会替你打出文字。',
          },
        ],
        items: [
          '维护情况：1.5.147 版于 2026 年 12 月 18 日发布，仓库最近一次更新为 2026 年 12 月 24 日。',
          '引擎：README 列出 Whisper、Parakeet、Paraformer、Granite Speech 和 Cohere Transcribe。',
          '免费与 Pro：免费版输出原始文字；Pro 增加润色、批量处理和自带模型。',
          '许可：社区版源码采用 AGPL-3.0，官方安装包另有付费 Pro 许可。',
          '开发者：GitHub 账号 GravityPoet；隐私政策和条款未注明公司或国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于开发者的网站和仓库。PromptQuorum 未安装、运行或测量过 ChordVox，因此不评价准确率和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 ChordVox 之前',
        content: '**第一次听写之前，请先检查诊断开关。**',
        items: [
          '快速下载页面不会告诉你的事：[README](https://github.com/GravityPoet/ChordVox) 称诊断遥测为自愿开启（opt-in），而[隐私政策](https://chordvox.com/privacy.html)称默认开启。请以应用内开关为准。',
          '已知限制：README 称 macOS 版使用自签名证书、未经 Apple 公证，首次打开需选择“仍要打开”；没有 Intel Mac 版本。',
          '需要留意：政策称崩溃时的内存转储不做文本过滤，可能包含个人内容。见下文“数据流向与隐私”。',
          '替代方案：[OpenWhispr](/zh/power-local-llm/openwhispr-review)、[Handy](/zh/power-local-llm/handy-review) 或 [SpeakoFlow](/zh/power-local-llm/speakoflow-review)。',
          '本页补充：把默认设置、免费与付费范围和来源之间的差异放在一处。',
        ],
        note: '查阅日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'ChordVox 是什么？',
        content: [
          '**ChordVox 是基于 Electron 的桌面语音输入应用：开口说话，文字就出现在编辑器、浏览器或聊天窗口中。** 语音引擎为内置原生组件，无需配置 Python；开发者称支持 58 种以上语言识别和 10 种界面语言。',
          '其 [NOTICE 文件](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE)说明，它由 MIT 许可的 OpenWhispr 项目大幅修改而来。[公开仓库](https://github.com/GravityPoet/ChordVox)包含 AGPL-3.0 社区版源码，安装包通过 GitHub Releases 发布。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**从官网下载安装包，文件实际来自 GitHub Releases。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方式': '[Apple 芯片版 DMG](https://chordvox.com/download?platform=mac-arm64)，macOS 14 及以上',
          },
          {
            '选项': 'Windows',
            '获取方式': '[安装版 .exe](https://chordvox.com/download?platform=win)，64 位 Windows 10/11',
          },
          {
            '选项': 'Linux',
            '获取方式': '[AppImage](https://chordvox.com/download?platform=linux)；.deb、.rpm 和 .tar.gz 见 [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            '选项': '官网',
            '获取方式': '[chordvox.com](https://chordvox.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html)，2026 年 12 月 12 日更新',
          },
          {
            '选项': '源代码',
            '获取方式': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox)，AGPL-3.0',
          },
          {
            '选项': '价格',
            '获取方式': '免费；Pro 月付 21 元、年付 188 元或一次性 258 元（人民币，不含税）',
          },
        ],
        note: '当前版本为 2026 年 12 月 18 日发布的 1.5.147，仓库最近更新为 2026 年 12 月 24 日。终身密钥适用于 1.x 版本线，网站称限量 999 份。开发者称每个密钥绑定一台设备，需一次联网激活。',
      },
      features: {
        id: 'at-a-glance',
        title: '一览',
        content: [
          '**以下为开发者的说法，本站均未测试。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': '识别语言',
            '来源说法': '58 种以上，可自动检测或手动选择',
          },
          {
            '项目': '本地引擎',
            '来源说法': 'Whisper（Large、Turbo、BELLE Whisper）、Parakeet、Paraformer、Granite Speech、Cohere Transcribe',
          },
          {
            '项目': 'CPU 或 GPU',
            '来源说法': 'README 称引擎直接在 CPU 或 GPU 上运行',
          },
          {
            '项目': '本地 API 服务',
            '来源说法': '未说明',
          },
          {
            '项目': '免费版',
            '来源说法': '离线转写、内置模型、光标处输入、基础词典和历史记录',
          },
          {
            '项目': 'Pro 版',
            '来源说法': 'AI 润色改写、音视频批量转写、自带 API 密钥或本地 LLM、Prompt Studio',
          },
        ],
        note: '价格与版本划分来自 chordvox.com。网站只标注人民币价格，并说明税费在结账时（由 Creem 处理）另行计算。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**根据[隐私政策](https://chordvox.com/privacy.html)，本地模式下音频保留在你的设备上。** 可选的云端转写会把录音发给所选服务，可选的云端润色会把文字发给相应服务商。用 llama.cpp 运行本地 GGUF 模型可让润色也保持离线（Pro 功能）。README 称本地历史记录加密保存。',
          '需要核对的是诊断功能。从 1.5.147 版起，一个开关同时控制错误报告和原生崩溃转储；新安装默认开启，之前关闭但没有偏好标记的旧设置会在升级时被打开一次。报告通过 Sentry SDK 发送到 ChordVox 自营服务，可能包含设备信息、随机安装 ID，以及点击、请求路径等近期事件。政策称普通报告不附带录音或转写文本，诊断事件最长保留 90 天，含 IP 地址的服务器日志保留 190 天。听写敏感内容前请先[阅读政策](https://chordvox.com/privacy.html)。',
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
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac, Windows, Linux, iOS',
            '价格 / 许可证': '本地听写免费，云端套餐付费 / MIT',
            '主要区别': 'ChordVox 的来源项目，另有 iPhone 应用',
          },
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '本地运行 Whisper 或 Parakeet 的小型开源应用',
          },
          {
            '应用': '[SpeakoFlow](/zh/power-local-llm/speakoflow-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '另带语音助手和会议纪要',
          },
        ],
        note: '信息来自本站目录条目，请向各项目核实。我们未将它们与 ChordVox 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不联网能用吗？',
            a: '开发者称下载模型后本地转写可离线使用。激活许可证需要联网一次，本站未测试离线使用。',
          },
          {
            q: '有 iPhone 或 Android 版吗？',
            a: '没有。README 说明 ChordVox 仅支持桌面系统。',
          },
          {
            q: 'Pro 可以退款吗？',
            a: '条款称已发放的密钥不予退款，法律要求或确认为扣费、激活错误的除外。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ChordVox 在三大桌面系统上提供多种本地语音引擎，基础转写免费。不足之处是按隐私政策诊断默认开启、README 与隐私政策说法不一、Mac 版未公证，且文字润色需付费。适合会先检查开关的桌面用户（包括 Linux）；不想要付费版的可看看 Handy 或 SpeakoFlow。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[chordvox.com](https://chordvox.com) — 功能、套餐与下载，2026 年 12 月 25 日查阅。',
          '[隐私政策](https://chordvox.com/privacy.html)与[服务条款](https://chordvox.com/terms.html) — 数据处理与许可。',
          '[GitHub 仓库](https://github.com/GravityPoet/ChordVox) — README、许可证及 2026 年 12 月 18 日的 1.5.147 版。',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — 代码来源。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenWhispr](/zh/power-local-llm/openwhispr-review) — 来源项目，支持本地或云端转写。',
          '[Handy](/zh/power-local-llm/handy-review) — 小巧的免费听写应用。',
          '[SpeakoFlow](/zh/power-local-llm/speakoflow-review) — 带会议纪要的免费桌面听写。',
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
    title: 'ChordVox يرسل بيانات التشخيص افتراضياً: افحصه أولاً',
    seoTitle: 'ChordVox يرسل بيانات التشخيص افتراضياً: افحصه أولاً',
    intro: '[ChordVox](https://chordvox.com) تطبيق إملاء لأنظمة macOS وWindows وLinux يحوّل الكلام إلى نص بمحركات تعمل على حاسوبك ويكتبه عند موضع المؤشر. يستند هذا العرض إلى الموقع الرسمي وسياسة الخصوصية والشروط ومستودع GitHub كما اطّلعنا عليها في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'ChordVox إملاء محلي على Mac وWindows وLinux. تقارير الأخطاء مفعّلة افتراضياً، وتحسين النص بذكاء اصطناعي محلي يتطلب Pro. ما يجب فحصه.',
    twitterDescription: 'يتعرّف ChordVox على الكلام في حاسوبك، لكن سياسته تقول إن التشخيص مفعّل افتراضياً. ما يجب فحصه قبل التثبيت.',
    audience: 'لمن يقارن تطبيقات الإملاء ويريد معرفة ما يرسله ChordVox افتراضياً وما تخلو منه النسخة المجانية والأنظمة المدعومة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ChordVox',
    targetKeywords: [
      'chordvox',
      'مراجعة chordvox',
      'خصوصية chordvox',
      'سعر chordvox pro',
      'إملاء صوتي محلي ويندوز لينكس',
      'كتابة صوتية دون إنترنت ماك',
      'بديل openwhispr',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يحوّل ChordVox الكلام إلى نص على حاسوبك، لكن [سياسة الخصوصية](https://chordvox.com/privacy.html) تقول إن التشخيص (تقارير الأخطاء وملفات تفريغ الأعطال) مفعّل افتراضياً ابتداءً من الإصدار 1.5.147.** **أوقفه أثناء الإعداد أو من «Privacy & Permissions» إن لم ترد إرسال شيء.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ChordVox محلي بالكامل؟',
        answer: 'التعرّف على الكلام في الوضع المحلي كذلك: تقول السياسة إن الصوت لا يُرسل إلى خوادم ChordVox. التحويل والتحسين السحابيان اختياريان؛ ومع ذلك يتصل التطبيق لتفعيل الترخيص، ولإرسال التشخيص ما لم توقفه.',
        bullets: [
          'يعمل على macOS 14 أو أحدث (Apple Silicon) وWindows 10 أو 11 (64 بت) وLinux x64.',
          'الإملاء المحلي مجاني ودون حساب وفق المطوّر.',
          'إعادة الصياغة بالذكاء الاصطناعي ونماذجك تتطلب مفتاح Pro مدفوعاً.',
          'مشتق من مشروع OpenWhispr برخصة MIT.',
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
        label: 'قبل تثبيت ChordVox',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ChordVox؟',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox تطبيق إدخال صوتي يتعرّف على الكلام محلياً ويلصق النص في التطبيق الذي تستخدمه.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط اختصاراً وتتكلم ثم ترفع إصبعك، فيكتب نموذج صوتي على جهازك كلماتك.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.5.147 في 18 ديسمبر 2026 وآخر تحديث للمستودع كان في 24 ديسمبر 2026.',
          'المحركات: Whisper وParakeet وParaformer وGranite Speech وCohere Transcribe وفق README.',
          'المجاني وPro: النسخة المجانية تعطي النص الخام، وPro يضيف التحسين ومعالجة دفعات الملفات ونماذجك.',
          'الترخيص: شيفرة المجتمع برخصة AGPL-3.0، والإصدارات الرسمية لها ترخيص Pro مدفوع.',
          'المطوّر: حساب GravityPoet على GitHub؛ لا تذكر السياسة ولا الشروط شركة أو بلداً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يعتمد هذا العرض على موقع المطوّر ومستودعه. لم يثبّت PromptQuorum التطبيق ولم يشغّله أو يقِسه، لذا لا نقيّم الدقة أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت ChordVox',
        content: '**تحقّق من مفتاح التشخيص قبل أول إملاء.**',
        items: [
          'ما لا يقوله التنزيل السريع: يصف [README](https://github.com/GravityPoet/ChordVox) بيانات التشخيص بأنها اختيارية (opt-in)، بينما تقول [سياسة الخصوصية](https://chordvox.com/privacy.html) إنها مفعّلة افتراضياً. اعتمد على المفتاح داخل التطبيق.',
          'قيد معروف: وفق README فإن نسخة macOS موقّعة ذاتياً وغير موثّقة من Apple، فيتطلب التشغيل الأول «الفتح على أي حال». ولا توجد نسخة لأجهزة Mac بمعالج Intel.',
          'احذر: وفق السياسة لا تُصفّى ملفات تفريغ الذاكرة عند الأعطال وقد تحوي محتوى شخصياً. انظر «تدفق البيانات» أدناه.',
          'البدائل: [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [Handy](/ar/power-local-llm/handy-review) أو [SpeakoFlow](/ar/power-local-llm/speakoflow-review).',
          'ما تضيفه هذه الصفحة: الإعدادات الافتراضية وحدود المجاني والمدفوع واختلاف المصادر في مكان واحد.',
        ],
        note: 'تم الاطلاع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'ما هو ChordVox؟',
        content: [
          '**ChordVox تطبيق مكتبي مبني بـ Electron للإدخال الصوتي: تتكلم فيظهر النص في المحرر أو المتصفح أو نافذة الدردشة.** المحركات الأصلية مدمجة دون إعداد Python، ويذكر المطوّر أكثر من 58 لغة للتعرّف و10 لغات للواجهة.',
          'يوضّح [ملف NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) أنه مشتق مع تعديلات كبيرة من مشروع OpenWhispr برخصة MIT. يضم [المستودع العام](https://github.com/GravityPoet/ChordVox) شيفرة المجتمع برخصة AGPL-3.0، وتُنشر ملفات التثبيت عبر GitHub Releases.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزّل ChordVox كملف تثبيت من الموقع الرسمي الذي يجلبه من GitHub Releases.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': '[ملف DMG لأجهزة Apple Silicon](https://chordvox.com/download?platform=mac-arm64)، macOS 14 أو أحدث',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[ملف .exe للتثبيت](https://chordvox.com/download?platform=win)، Windows 10 أو 11 بنظام 64 بت',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[AppImage](https://chordvox.com/download?platform=linux)؛ وملفات .deb و.rpm و.tar.gz في [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[chordvox.com](https://chordvox.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html)، محدّثة في 12 ديسمبر 2026',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox)، AGPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني؛ Pro بـ 21 يواناً شهرياً أو 188 سنوياً أو 258 مرة واحدة، قبل الضريبة',
          },
        ],
        note: 'الإصدار الحالي 1.5.147 الصادر في 18 ديسمبر 2026، وآخر تحديث للمستودع في 24 ديسمبر 2026. يغطي مفتاح مدى الحياة سلسلة 1.x ويصفه الموقع بأنه محدود بـ 999 نسخة. ووفق المطوّر يُفعَّل كل مفتاح على جهاز واحد بفحص واحد عبر الإنترنت.',
      },
      features: {
        id: 'at-a-glance',
        title: 'لمحة سريعة',
        content: [
          '**هذه أقوال المطوّر، ولم نختبر أياً منها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'اللغات المنطوقة',
            'ما تقوله المصادر': 'أكثر من 58، باكتشاف تلقائي أو اختيار يدوي',
          },
          {
            'البند': 'المحركات المحلية',
            'ما تقوله المصادر': 'Whisper (Large وTurbo وBELLE Whisper) وParakeet وParaformer وGranite Speech وCohere Transcribe',
          },
          {
            'البند': 'CPU أو GPU',
            'ما تقوله المصادر': 'يقول README إن المحركات تعمل مباشرة على CPU أو GPU',
          },
          {
            'البند': 'خادم API محلي',
            'ما تقوله المصادر': 'غير مذكور',
          },
          {
            'البند': 'النسخة المجانية',
            'ما تقوله المصادر': 'تحويل دون اتصال ونماذج مدمجة وكتابة عند المؤشر وقاموس وسجل أساسيان',
          },
          {
            'البند': 'نسخة Pro',
            'ما تقوله المصادر': 'تحسين وإعادة صياغة بالذكاء الاصطناعي وتحويل دفعات من الصوت والفيديو ومفتاح API خاص أو LLM محلي وPrompt Studio',
          },
        ],
        note: 'الأسعار والتقسيم من chordvox.com. يعرض الموقع المبالغ باليوان فقط ويقول إن الضريبة تضاف عند الدفع (Creem).',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**في الوضع المحلي يبقى الصوت على جهازك وفق [سياسة الخصوصية](https://chordvox.com/privacy.html).** التحويل السحابي الاختياري يرسل التسجيلات إلى الخدمة التي تختارها، والتحسين السحابي يرسل النص إلى ذلك المزوّد. ونماذج GGUF المحلية عبر llama.cpp تُبقي التحسين دون اتصال (ميزة Pro). ووفق README يُحفظ السجل المحلي مشفّراً.',
          'ما ينبغي فحصه هو التشخيص. ابتداءً من 1.5.147 يتحكم مفتاح واحد بتقارير الأخطاء وتفريغ الأعطال؛ وهو مفعّل في التثبيتات الجديدة، ويُفعَّل مرة عند الترقية إعدادٌ قديم متوقف بلا علامة تفضيل. تُرسل التقارير عبر Sentry SDK إلى خدمة يديرها ChordVox وقد تتضمن تفاصيل الجهاز ومعرّف تثبيت عشوائياً وأحداثاً حديثة كالنقرات ومسارات الطلبات. تقول السياسة إن التقارير العادية لا ترفق تسجيلات أو نصوصاً محوّلة، وتُحفظ الأحداث حتى 90 يوماً وسجلات الخادم التي تضم عناوين IP لمدة 190 يوماً. [اقرأ السياسة](https://chordvox.com/privacy.html) قبل إملاء أي شيء حساس.',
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
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac, Windows, Linux, iOS',
            'السعر / الترخيص': 'إملاء محلي مجاني وخطط سحابية مدفوعة / MIT',
            'الفرق الرئيسي': 'المشروع الذي اشتُق منه ChordVox، وله تطبيق iPhone',
          },
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر صغير يشغّل Whisper أو Parakeet محلياً',
          },
          {
            'التطبيق': '[SpeakoFlow](/ar/power-local-llm/speakoflow-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'يضيف مساعداً صوتياً وملاحظات اجتماعات',
          },
        ],
        note: 'المعلومات من سجلات دليلنا؛ تحقّق من كل مشروع. لم نختبر أياً منها مقارنةً بـ ChordVox.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل ChordVox دون إنترنت؟',
            a: 'يقول المطوّر إن التحويل المحلي يعمل دون اتصال بعد تنزيل النموذج. يتطلب تفعيل الترخيص فحصاً عبر الإنترنت، ولم يختبر PromptQuorum العمل دون اتصال.',
          },
          {
            q: 'هل يوجد تطبيق لـ iPhone أو Android؟',
            a: 'لا. يذكر README أن ChordVox للحواسيب فقط.',
          },
          {
            q: 'هل يمكن استرداد ثمن Pro؟',
            a: 'تنص الشروط على أن المفاتيح المسلَّمة لا تُسترد إلا إذا فرض القانون ذلك أو ثبت خطأ في الفوترة أو التفعيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يوفّر ChordVox محركات صوت محلية كثيرة على ثلاثة أنظمة مكتبية ويُبقي التحويل البسيط مجانياً. في المقابل: التشخيص مفعّل افتراضياً وفق السياسة، وREADME والسياسة يصفانه بشكل مختلف، ونسخة Mac غير موثّقة، وتحسين النص مدفوع. يناسب مستخدمي الحاسوب، ومنهم مستخدمو Linux، ممن يفحصون المفتاح أولاً؛ وإن لم ترد خطة مدفوعة فانظر Handy أو SpeakoFlow.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[chordvox.com](https://chordvox.com) — الميزات والخطط والتنزيلات، اطُّلع عليه في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://chordvox.com/privacy.html) و[الشروط](https://chordvox.com/terms.html) — التعامل مع البيانات والترخيص.',
          '[مستودع GitHub](https://github.com/GravityPoet/ChordVox) — README والترخيص والإصدار 1.5.147 بتاريخ 18 ديسمبر 2026.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — مصدر الشيفرة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenWhispr](/ar/power-local-llm/openwhispr-review) — المشروع الأصلي بتحويل محلي أو سحابي.',
          '[Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني صغير.',
          '[SpeakoFlow](/ar/power-local-llm/speakoflow-review) — إملاء مكتبي مجاني مع ملاحظات الاجتماعات.',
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
    title: 'ChordVox 진단 전송은 기본 켜짐: 설치 전 확인',
    seoTitle: 'ChordVox 진단 전송은 기본 켜짐: 설치 전 확인',
    intro: '[ChordVox](https://chordvox.com)는 내 컴퓨터에서 실행되는 음성 엔진으로 말을 글자로 바꿔 커서 위치에 입력하는 macOS·Windows·Linux용 받아쓰기 앱입니다. 이 글은 공식 웹사이트, 개인정보 처리방침, 이용약관, GitHub 저장소를 2026년 12월 25일에 확인해 작성했으며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'ChordVox는 Mac·Windows·Linux용 로컬 받아쓰기 앱입니다. 오류 보고는 기본으로 켜져 있고 로컬 AI 다듬기는 Pro가 필요합니다. 확인할 점.',
    twitterDescription: 'ChordVox는 내 컴퓨터에서 음성을 인식하지만 처리방침상 진단이 기본으로 켜져 있습니다. 설치 전 확인할 점.',
    audience: '받아쓰기 앱을 비교하며 ChordVox가 기본으로 무엇을 보내는지, 무료판에 없는 것과 지원 OS를 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ChordVox 리뷰',
    targetKeywords: [
      'chordvox',
      'chordvox 리뷰',
      'chordvox 개인정보',
      'chordvox pro 가격',
      '로컬 음성 입력 windows linux',
      'mac 오프라인 음성 입력',
      'openwhispr 대안',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
      'Paraformer',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**ChordVox는 내 컴퓨터에서 음성을 글로 바꾸지만, [개인정보 처리방침](https://chordvox.com/privacy.html)에 따르면 버전 1.5.147부터 진단(오류 보고와 크래시 덤프)이 기본으로 켜져 있습니다.** **보내고 싶지 않다면 초기 설정이나 "Privacy & Permissions"에서 끄십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'ChordVox는 완전히 로컬로 동작합니까?',
        answer: '로컬 모드의 음성 인식은 그렇습니다. 방침은 음성을 ChordVox 서버로 보내지 않는다고 설명합니다. 클라우드 받아쓰기와 AI 다듬기는 선택 사항이지만, 라이선스 인증과 (끄지 않으면) 진단 전송에는 온라인 연결을 사용합니다.',
        bullets: [
          'macOS 14 이상(Apple Silicon), 64비트 Windows 10/11, Linux x64에서 실행됩니다.',
          '개발사에 따르면 로컬 받아쓰기는 무료이며 계정이 필요 없습니다.',
          'AI 고쳐쓰기와 자체 모델은 유료 Pro 키가 필요합니다.',
          'MIT 라이선스의 OpenWhispr 프로젝트를 바탕으로 합니다.',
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
        label: 'ChordVox 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'ChordVox란?',
        anchor: 'what-is-chordvox',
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
            text: 'ChordVox는 음성을 로컬에서 인식해 사용 중인 앱에 글을 입력하는 음성 입력 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누르고 말한 뒤 떼면 내 컴퓨터의 음성 모델이 글을 써 줍니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.5.147은 2026년 12월 18일에 출시되었고 저장소의 마지막 업데이트는 2026년 12월 24일입니다.',
          '엔진: README에 따르면 Whisper, Parakeet, Paraformer, Granite Speech, Cohere Transcribe입니다.',
          '무료와 Pro: 무료판은 원문 그대로, Pro는 다듬기·일괄 처리·자체 모델을 더합니다.',
          '라이선스: 커뮤니티 소스는 AGPL-3.0이며 공식 빌드에는 유료 Pro 라이선스가 있습니다.',
          '개발자: GitHub 계정 GravityPoet이며 방침과 약관에 회사나 국가는 명시되어 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 개발사의 웹사이트와 저장소에 근거합니다. PromptQuorum은 ChordVox를 설치·실행·측정하지 않았으므로 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ChordVox 설치 전에 확인할 점',
        content: '**첫 받아쓰기 전에 진단 스위치를 확인하십시오.**',
        items: [
          '빠른 다운로드 화면이 알려 주지 않는 점: [README](https://github.com/GravityPoet/ChordVox)는 진단 원격 측정을 선택 사항(opt-in)이라 하지만, [개인정보 처리방침](https://chordvox.com/privacy.html)은 기본으로 켜져 있다고 합니다. 앱의 스위치를 기준으로 하십시오.',
          '알려진 제한: README에 따르면 macOS 빌드는 자체 서명이며 Apple 공증을 받지 않아 첫 실행 때 "그래도 열기"가 필요합니다. Intel Mac용은 없습니다.',
          '주의: 방침상 크래시 메모리 덤프는 필터링되지 않아 개인 정보가 담길 수 있습니다. 아래 데이터 흐름을 참고하십시오.',
          '대안: [OpenWhispr](/ko/power-local-llm/openwhispr-review), [Handy](/ko/power-local-llm/handy-review), [SpeakoFlow](/ko/power-local-llm/speakoflow-review).',
          '이 페이지가 더하는 것: 기본 설정, 무료와 유료 범위, 출처 간 차이를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-chordvox',
        title: 'ChordVox란?',
        content: [
          '**ChordVox는 Electron 기반의 음성 입력 앱으로, 말하면 편집기·브라우저·채팅 창에 글이 입력됩니다.** 네이티브 음성 엔진이 내장되어 Python 설정이 필요 없으며, 개발사는 58개 이상의 인식 언어와 10개의 화면 언어를 안내합니다. 화면 언어 목록에 한국어는 없습니다.',
          '[NOTICE 파일](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE)에 따르면 MIT 라이선스의 OpenWhispr를 크게 수정한 파생판입니다. [공개 저장소](https://github.com/GravityPoet/ChordVox)에는 AGPL-3.0 커뮤니티 소스가 있고 설치 파일은 GitHub Releases로 배포됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**공식 웹사이트에서 설치 파일을 받으며, 파일은 GitHub Releases에서 제공됩니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '설치 방법': '[Apple Silicon용 DMG](https://chordvox.com/download?platform=mac-arm64), macOS 14 이상',
          },
          {
            '항목': 'Windows',
            '설치 방법': '[설치형 .exe](https://chordvox.com/download?platform=win), 64비트 Windows 10/11',
          },
          {
            '항목': 'Linux',
            '설치 방법': '[AppImage](https://chordvox.com/download?platform=linux), .deb·.rpm·.tar.gz는 [Releases](https://github.com/GravityPoet/ChordVox/releases)',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[chordvox.com](https://chordvox.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '[chordvox.com/privacy.html](https://chordvox.com/privacy.html), 2026년 12월 12일 갱신',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox), AGPL-3.0',
          },
          {
            '항목': '가격',
            '설치 방법': '무료. Pro는 월 21위안, 연 188위안 또는 영구 258위안(세금 별도)',
          },
        ],
        note: '현재 버전은 2026년 12월 18일에 출시된 1.5.147이며 저장소의 마지막 업데이트는 2026년 12월 24일입니다. 영구 키는 1.x 계열에 적용되며 사이트는 999개 한정이라고 안내합니다. 개발사에 따르면 키 하나는 한 기기에서 한 번의 온라인 확인으로 활성화됩니다.',
      },
      features: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        content: [
          '**아래는 개발사의 설명이며 여기서 시험한 것은 없습니다.**',
        ],
        columns: [
          '항목',
          '출처에 적힌 내용',
        ],
        rows: [
          {
            '항목': '인식 언어',
            '출처에 적힌 내용': '58개 이상, 자동 감지 또는 수동 선택',
          },
          {
            '항목': '로컬 엔진',
            '출처에 적힌 내용': 'Whisper(Large, Turbo, BELLE Whisper), Parakeet, Paraformer, Granite Speech, Cohere Transcribe',
          },
          {
            '항목': 'CPU 또는 GPU',
            '출처에 적힌 내용': 'README는 엔진이 CPU나 GPU에서 직접 실행된다고 설명',
          },
          {
            '항목': '로컬 API 서버',
            '출처에 적힌 내용': '명시 없음',
          },
          {
            '항목': '무료판',
            '출처에 적힌 내용': '오프라인 받아쓰기, 내장 모델, 커서 입력, 기본 사전과 기록',
          },
          {
            '항목': 'Pro판',
            '출처에 적힌 내용': 'AI 다듬기와 고쳐쓰기, 음성·영상 일괄 받아쓰기, 자체 API 키 또는 로컬 LLM, Prompt Studio',
          },
        ],
        note: '가격과 구성은 chordvox.com의 내용입니다. 사이트는 위안화만 표시하며 세금은 결제(Creem) 시 더해진다고 안내합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://chordvox.com/privacy.html)에 따르면 로컬 모드에서 음성은 기기에 남습니다.** 선택 사항인 클라우드 받아쓰기는 녹음을 선택한 서비스로, 클라우드 다듬기는 글을 해당 업체로 보냅니다. llama.cpp의 로컬 GGUF 모델을 쓰면 다듬기도 오프라인으로 할 수 있습니다(Pro 기능). README에 따르면 로컬 기록은 암호화해 저장합니다.',
          '확인할 부분은 진단입니다. 1.5.147부터 하나의 스위치가 오류 보고와 네이티브 크래시 덤프를 관리하며, 새로 설치하면 켜져 있고 표시가 없는 기존의 끔 설정은 업그레이드 때 한 번 켜집니다. 보고는 Sentry SDK를 거쳐 ChordVox가 운영하는 서비스로 가며 기기 정보, 무작위 설치 ID, 클릭과 요청 경로 같은 최근 이벤트가 포함될 수 있습니다. 일반 보고에는 녹음이나 받아쓴 글을 첨부하지 않으며, 진단 이벤트는 최대 90일, IP 주소가 담긴 서버 로그는 190일 보관한다고 합니다. 민감한 내용을 말하기 전에 [방침](https://chordvox.com/privacy.html)을 읽으십시오.',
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
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '로컬 받아쓰기 무료, 클라우드 요금제 유료 / MIT',
            '주요 차이': 'ChordVox의 원 프로젝트이며 iPhone 앱도 있음',
          },
          {
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Whisper나 Parakeet을 로컬에서 쓰는 소형 오픈소스 앱',
          },
          {
            '앱': '[SpeakoFlow](/ko/power-local-llm/speakoflow-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '음성 비서와 회의록 기능 추가',
          },
        ],
        note: '내용은 본 사이트 디렉터리 항목을 따랐습니다. 각 프로젝트에서 확인하십시오. ChordVox와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '인터넷 없이 사용할 수 있습니까?',
            a: '개발사는 모델을 내려받은 뒤에는 로컬 받아쓰기가 오프라인으로 된다고 합니다. 라이선스 활성화에는 온라인 확인이 한 번 필요하며, PromptQuorum은 오프라인 사용을 시험하지 않았습니다.',
          },
          {
            q: 'iPhone이나 Android 앱이 있습니까?',
            a: '없습니다. README는 데스크톱 전용이라고 밝힙니다.',
          },
          {
            q: 'Pro는 환불됩니까?',
            a: '약관에 따르면 발급된 키는 법에서 요구하거나 결제·활성화 오류가 확인된 경우를 제외하고 환불되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ChordVox는 세 가지 데스크톱 OS에서 다양한 로컬 음성 엔진을 제공하고 기본 받아쓰기는 무료입니다. 반면 방침상 진단이 기본으로 켜져 있고 README와 방침의 설명이 다르며 Mac 빌드는 공증되지 않았고 글 다듬기는 유료입니다. 스위치를 먼저 확인할 데스크톱 사용자(Linux 포함)에게 맞습니다. 유료 요금제를 원하지 않으면 Handy나 SpeakoFlow를 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[chordvox.com](https://chordvox.com) — 기능, 요금제, 다운로드(2026년 12월 25일 확인).',
          '[개인정보 처리방침](https://chordvox.com/privacy.html)과 [이용약관](https://chordvox.com/terms.html) — 데이터 처리와 라이선스.',
          '[GitHub 저장소](https://github.com/GravityPoet/ChordVox) — README, 라이선스, 2026년 12월 18일의 1.5.147.',
          '[NOTICE](https://github.com/GravityPoet/ChordVox/blob/main/NOTICE) — 코드의 출처.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenWhispr](/ko/power-local-llm/openwhispr-review) — 원 프로젝트로 로컬 또는 클라우드 받아쓰기.',
          '[Handy](/ko/power-local-llm/handy-review) — 작고 무료인 받아쓰기 앱.',
          '[SpeakoFlow](/ko/power-local-llm/speakoflow-review) — 회의록도 되는 무료 데스크톱 받아쓰기.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
