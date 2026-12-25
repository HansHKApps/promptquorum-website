// Muesli review, added 2026-12-25. Facts and sources: docs/name-search-facts/muesli.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://muesli.works',
    nugget: {
      angle: 'anonymous analytics runs until you switch it off',
      fact: 'The privacy policy says Muesli uses TelemetryDeck for aggregate usage and error analytics; the app has a "Disable anonymous analytics" setting, and the source code leaves analytics enabled until it is used.',
      sourceUrl: 'https://github.com/Muesli-HQ/muesli/blob/main/native/MuesliNative/Sources/MuesliNativeApp/TelemetryPrivacy.swift',
      readDate: '2026-12-25',
    },
    title: 'Muesli for Mac Sends Analytics Unless You Turn It Off',
    seoTitle: 'Muesli for Mac Sends Analytics Unless You Turn It Off',
    intro: 'Muesli is a free, MIT-licensed Mac app for dictation and meeting transcription that runs speech recognition on the device by default. This review rests on the official site, its privacy policy and terms, the GitHub repository and the release notes, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Muesli, a free Mac dictation and meeting app, collects anonymous analytics until you disable it. What stays local, what can leave and what it needs.',
    twitterDescription: 'Muesli, a free Mac dictation and meeting app, collects anonymous analytics until you disable it. What stays local, what can leave and what it needs.',
    audience: 'Mac users who want local dictation and meeting notes and need to check requirements, analytics and recording duties first.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli review',
    targetKeywords: [
      'muesli review',
      'muesli mac app',
      'muesli privacy',
      'local meeting transcription mac',
      'free mac dictation',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli is a free Mac app that types what you dictate and transcribes meetings on your own Apple Silicon machine.** **It sends anonymous usage analytics until you switch on "Disable anonymous analytics" in its Privacy settings.**',
    quickAnswerTop: {
      en: {
        question: 'Does Muesli keep everything on your Mac?',
        answer: 'Speech recognition and transcripts stay local by default, but anonymous usage and error analytics go to TelemetryDeck until you disable them.',
        bullets: [
          'The policy says analytics exclude audio, transcripts and calendar content.',
          'Cloud summaries and dictation are optional and send text or audio to your provider.',
          'iCloud sync moves text, never audio.',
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
        label: 'What Is Muesli?',
        anchor: 'what-is-muesli',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
            text: 'Muesli is a native macOS app that turns a held hotkey into typed text and records meetings from your computer’s audio without adding a bot.',
          },
          {
            type: 'plain-terms',
            text: 'Hold Right Cmd, speak and release; the text is pasted where you were typing.',
          },
        ],
        items: [
          'Maintenance: version 0.8.8 was released on 18 December 2026 and code was merged on 24 December 2026, so no stale-project warning applies.',
          'Price and licence: free under the MIT licence; the terms promise no future pricing model.',
          'Platform: Apple Silicon Macs with macOS 14.2 or later; an iPhone version is marked coming soon on the site.',
          'AI: summaries can use Ollama or LM Studio on your Mac, or hosted providers.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official pages and repository, checked on 25 December 2026. PromptQuorum did not install Muesli, so transcription quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Hardware.** An Apple Silicon Mac with macOS 14.2 or later is required; some models need macOS 15 or 26, and Intel Macs are not supported.',
          '**Permissions.** Dictation needs Microphone, Accessibility and Input Monitoring; meeting capture also needs system audio recording.',
          '**Downloads.** Speech models download when selected, from 153 MB for small Whisper variants to several GB.',
          '**Recording law.** The terms make you responsible for getting consent before recording or transcribing others.',
          '**Reported issue.** An open GitHub issue from a user says dictation does not paste on macOS 27.3; it was not confirmed here.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'What Is Muesli?',
        content: [
          '**Muesli combines push-to-talk dictation with meeting transcription in one native Swift app.** The repository lists Pranav Hari as copyright holder.',
          'Meetings get speaker labels, optional live captions and Markdown or PDF export, and you can import audio files. A bundled command-line tool lets coding agents read transcripts, and there is a plugin for ChatGPT and Codex.',
          'Speech models include Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe and Bodhan models for 22 Indian languages. Experimental features such as screen-history search are off until you enable them.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download the disk image from the releases page or install with Homebrew.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'How to get it': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), macOS 14.2 or later',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install --cask muesli`',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, MIT licence',
          },
          {
            Option: 'Website',
            'How to get it': '[muesli.works](https://muesli.works)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'The site’s help section covers the macOS message that the app is damaged: use Open Anyway in Privacy & Security.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The policy says recordings and transcripts stay in local storage by default.** Optional OpenAI, OpenRouter or ChatGPT summaries receive the transcript; Google Calendar access is read-only.',
          'Model downloads and update checks use the network. Text shared with a hosted coding agent becomes part of that provider’s context.',
          'Anonymous analytics can include app version, OS version, device model, feature state and error categories.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users** who dictate often and want local transcription without a subscription.',
          '**People who take call notes** and prefer not to invite a bot, after telling participants.',
          '**Not for Intel Macs, Windows or Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[FluidVoice](/power-local-llm/fluidvoice-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Dictation app with a command mode; newer versions also transcribe meetings',
          },
          {
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            Platforms: 'Mac',
            'Price / license': 'Paid / GPL-3.0',
            'Key difference': 'Dictation app; compiled app sold under a licence',
          },
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Meeting assistant for Mac, Windows and Linux',
          },
        ],
        note: 'Prices and licences differ by edition; check each project page. None was tested against Muesli.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Muesli summarise meetings with a local model?',
            a: 'Yes. It can send transcripts to Ollama or LM Studio running on your Mac.',
          },
          {
            q: 'Does it record video?',
            a: 'Yes, optionally: a chosen window or display with meeting audio, played back locally.',
          },
          {
            q: 'Can Claude Code or Codex read my meetings?',
            a: 'With local shell access they can use the bundled muesli-cli; shared text then reaches that model provider.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Muesli is a strong candidate for Apple Silicon owners who want free dictation and meeting notes in one local-first app. Switch off analytics if you want no usage data sent, check which features call a hosted provider and get consent before recording. Accuracy and speed claims are the project’s own.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official site](https://muesli.works)',
          '[Privacy policy](https://muesli.works/privacy)',
          '[Terms of service](https://muesli.works/terms)',
          '[GitHub repository](https://github.com/Muesli-HQ/muesli)',
          '[Release 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[FluidVoice Review](/power-local-llm/fluidvoice-review)',
          '[VoiceInk Review](/power-local-llm/voiceink-review)',
          '[Meetily Review](/power-local-llm/meetily-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Muesli for Mac Sends Analytics Unless You Turn It Off',
      description: 'Muesli, a free Mac dictation and meeting app, collects anonymous analytics until you disable it. What stays local, what can leave and what it needs.',
      url: 'https://www.promptquorum.com/power-local-llm/muesli-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Muesli',
        },
        {
          '@type': 'Thing',
          name: 'Dictation and meeting transcription for Mac',
        },
      ],
      author: authorPerson(),
    mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/muesli-review',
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
          name: 'Muesli Review',
          item: 'https://www.promptquorum.com/power-local-llm/muesli-review',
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
    title: 'Muesli für Mac sendet Analysen, bis Sie es abschalten',
    seoTitle: 'Muesli für Mac sendet Analysen, bis Sie es abschalten',
    intro: 'Muesli ist eine kostenlose Mac-App unter MIT-Lizenz für Diktat und Meeting-Transkription, die die Spracherkennung standardmäßig auf dem Gerät ausführt. Diese Rezension stützt sich auf die offizielle Seite, Datenschutzerklärung und Nutzungsbedingungen, das GitHub-Repository und die Versionshinweise, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Muesli, eine kostenlose Mac-App für Diktat und Meetings, sendet anonyme Analysen, bis Sie sie abschalten. Was lokal bleibt und was Ihr Mac braucht.',
    twitterDescription: 'Muesli, eine kostenlose Mac-App für Diktat und Meetings, sendet anonyme Analysen, bis Sie sie abschalten. Was lokal bleibt und was Ihr Mac braucht.',
    audience: 'Mac-Nutzer, die lokal diktieren und Meetings protokollieren wollen und vorher Anforderungen, Analysen und Aufnahmepflichten prüfen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli rezension',
    targetKeywords: [
      'muesli rezension',
      'muesli mac app',
      'muesli datenschutz',
      'lokale meeting transkription mac',
      'kostenloses mac diktat',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli ist eine kostenlose Mac-App, die Diktiertes eintippt und Meetings auf Ihrem Apple-Silicon-Mac transkribiert.** **Sie sendet anonyme Nutzungsanalysen, bis Sie in den Datenschutz-Einstellungen "Disable anonymous analytics" aktivieren.**',
    quickAnswerTop: {
      de: {
        question: 'Bleibt bei Muesli alles auf dem Mac?',
        answer: 'Spracherkennung und Transkripte bleiben standardmäßig lokal, anonyme Nutzungs- und Fehleranalysen gehen jedoch an TelemetryDeck, bis Sie sie abschalten.',
        bullets: [
          'Laut Richtlinie ohne Audio, Transkripte oder Kalenderinhalte.',
          'Cloud-Zusammenfassungen und -Diktat sind optional und senden Text oder Audio an Ihren Anbieter.',
          'Die iCloud-Synchronisation überträgt Text, nie Audio.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Muesli?',
        anchor: 'what-is-muesli',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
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
            text: 'Muesli ist eine native macOS-App, die bei gehaltener Taste Text eintippt und Meetings über den Computerton aufzeichnet, ohne einen Bot einzuladen.',
          },
          {
            type: 'plain-terms',
            text: 'Rechte Befehlstaste halten, sprechen, loslassen; der Text erscheint an der Schreibstelle.',
          },
        ],
        items: [
          'Pflege: Version 0.8.8 erschien am 18. Dezember 2026, am 24. Dezember 2026 wurde noch Code übernommen; kein Warnhinweis nötig.',
          'Preis und Lizenz: kostenlos unter MIT-Lizenz; die Bedingungen sagen kein künftiges Preismodell zu.',
          'Plattform: Apple-Silicon-Macs ab macOS 14.2; eine iPhone-Version wird auf der Seite als demnächst angekündigt.',
          'KI: Zusammenfassungen laufen über Ollama oder LM Studio auf dem Mac oder über gehostete Anbieter.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind die offiziellen Seiten und das Repository, geprüft am 25. Dezember 2026. PromptQuorum hat Muesli nicht installiert; Transkriptionsqualität und Tempo werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Hardware.** Nötig ist ein Apple-Silicon-Mac ab macOS 14.2; einige Modelle verlangen macOS 15 oder 26, Intel-Macs werden nicht unterstützt.',
          '**Berechtigungen.** Diktieren braucht Mikrofon, Bedienungshilfen und Eingabeüberwachung; Meeting-Aufnahmen zusätzlich die Systemton-Aufnahme.',
          '**Downloads.** Sprachmodelle laden bei Auswahl, von 153 MB für kleine Whisper-Varianten bis zu mehreren GB.',
          '**Aufnahmerecht.** Laut Bedingungen müssen Sie vor dem Aufzeichnen anderer deren Einwilligung einholen.',
          '**Gemeldetes Problem.** Eine offene GitHub-Meldung eines Nutzers beschreibt, dass unter macOS 27.3 nichts eingefügt wird; hier nicht bestätigt.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'Was ist Muesli?',
        content: [
          '**Muesli vereint Diktat per Tastendruck und Meeting-Transkription in einer nativen Swift-App.** Als Rechteinhaber nennt das Repository Pranav Hari.',
          'Meetings erhalten Sprecherlabels, optionale Live-Untertitel und Export als Markdown oder PDF; Audiodateien lassen sich importieren. Ein mitgeliefertes Kommandozeilenwerkzeug lässt Coding-Agenten Transkripte lesen, dazu gibt es ein Plugin für ChatGPT und Codex.',
          'Zur Wahl stehen Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe und Bodhan-Modelle für 22 indische Sprachen. Experimentelles wie die Suche im Bildschirmverlauf ist erst nach Aktivierung an.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Laden Sie das Disk-Image von der Release-Seite oder installieren Sie mit Homebrew.**',
        ],
        columns: ['Option', 'So erhalten Sie es'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'So erhalten Sie es': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), ab macOS 14.2',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': '`brew install --cask muesli`',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos, MIT-Lizenz',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[muesli.works](https://muesli.works)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'Der Hilfebereich der Seite erklärt die macOS-Meldung, die App sei beschädigt: in Datenschutz & Sicherheit "Trotzdem öffnen" wählen.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Richtlinie bleiben Aufnahmen und Transkripte standardmäßig im lokalen Speicher.** Optionale Zusammenfassungen über OpenAI, OpenRouter oder ChatGPT erhalten das Transkript; der Google-Kalenderzugriff ist nur lesend.',
          'Modell-Downloads und Update-Prüfungen nutzen das Netz. Text, den Sie mit einem gehosteten Coding-Agenten teilen, landet beim jeweiligen Anbieter.',
          'Die anonymen Analysen können App- und Systemversion, Gerätemodell, Funktionsstatus und Fehlerkategorien enthalten.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Nutzer**, die oft diktieren und lokal ohne Abo transkribieren wollen.',
          '**Wer Gesprächsnotizen führt** und keinen Bot einladen möchte, nachdem die Teilnehmer informiert sind.',
          '**Nicht für Intel-Macs, Windows oder Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[FluidVoice](/de/power-local-llm/fluidvoice-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Diktat-App mit Befehlsmodus; neuere Versionen transkribieren auch Meetings',
          },
          {
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenpflichtig / GPL-3.0',
            'Wichtigster Unterschied': 'Diktat-App; fertige App gegen Lizenz',
          },
          {
            App: '[Meetily](/de/power-local-llm/meetily-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Meeting-Assistent für Mac, Windows und Linux',
          },
        ],
        note: 'Preise und Lizenzen unterscheiden sich je Ausgabe; siehe Projektseiten. Keine App wurde gegen Muesli getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann Muesli Meetings mit einem lokalen Modell zusammenfassen?',
            a: 'Ja. Es kann Transkripte an Ollama oder LM Studio auf Ihrem Mac schicken.',
          },
          {
            q: 'Zeichnet es auch Video auf?',
            a: 'Ja, optional: ein gewähltes Fenster oder Display mit Meeting-Ton, lokal abspielbar.',
          },
          {
            q: 'Können Claude Code oder Codex meine Meetings lesen?',
            a: 'Mit lokalem Shell-Zugriff nutzen sie das mitgelieferte muesli-cli; geteilter Text erreicht dann deren Anbieter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Muesli ist ein starker Kandidat für Besitzer eines Apple-Silicon-Macs, die Diktat und Meeting-Notizen kostenlos in einer lokal orientierten App wollen. Schalten Sie die Analysen ab, wenn keine Nutzungsdaten gehen sollen, prüfen Sie, welche Funktionen einen Anbieter anrufen, und holen Sie vor Aufnahmen die Einwilligung ein. Genauigkeit und Tempo sind Angaben des Projekts.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Seite](https://muesli.works)',
          '[Datenschutzerklärung](https://muesli.works/privacy)',
          '[Nutzungsbedingungen](https://muesli.works/terms)',
          '[GitHub-Repository](https://github.com/Muesli-HQ/muesli)',
          '[Release 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[FluidVoice-Rezension](/de/power-local-llm/fluidvoice-review)',
          '[VoiceInk-Rezension](/de/power-local-llm/voiceink-review)',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review)',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Muesli sur Mac envoie des statistiques sauf réglage',
    seoTitle: 'Muesli sur Mac envoie des statistiques sauf réglage',
    intro: 'Muesli est une application Mac gratuite sous licence MIT pour la dictée et la transcription de réunions, qui exécute la reconnaissance vocale sur l’appareil par défaut. Cette fiche s’appuie sur le site officiel, sa politique de confidentialité et ses conditions, le dépôt GitHub et les notes de version, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Muesli, dictée et réunions gratuites sur Mac, envoie des statistiques anonymes tant que vous ne les coupez pas. Ce qui reste local et les prérequis.',
    twitterDescription: 'Muesli, dictée et réunions gratuites sur Mac, envoie des statistiques anonymes tant que vous ne les coupez pas. Ce qui reste local et les prérequis.',
    audience: 'Les utilisateurs de Mac qui veulent dicter et noter leurs réunions en local, et vérifier prérequis, statistiques et obligations d’enregistrement.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli avis',
    targetKeywords: [
      'muesli avis',
      'muesli application mac',
      'muesli confidentialité',
      'transcription de réunion locale mac',
      'dictée mac gratuite',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli est une application Mac gratuite qui saisit votre dictée et transcrit vos réunions sur votre propre Mac Apple Silicon.** **Elle envoie des statistiques d’usage anonymes tant que vous n’activez pas « Disable anonymous analytics » dans les réglages de confidentialité.**',
    quickAnswerTop: {
      fr: {
        question: 'Muesli garde-t-il tout sur le Mac ?',
        answer: 'La reconnaissance et les transcriptions restent locales par défaut, mais des statistiques anonymes d’usage et d’erreurs partent vers TelemetryDeck tant que vous ne les désactivez pas.',
        bullets: [
          'La politique exclut l’audio, les transcriptions et le calendrier.',
          'Les résumés et la dictée cloud sont facultatifs et envoient texte ou audio à votre fournisseur.',
          'La synchronisation iCloud transfère du texte, jamais l’audio.',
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
        label: 'Qu’est-ce que Muesli ?',
        anchor: 'what-is-muesli',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse l’application',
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
        label: 'Pour aller plus loin',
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
            text: 'Muesli est une application macOS native qui saisit le texte pendant que vous maintenez une touche et enregistre les réunions via le son de l’ordinateur, sans robot.',
          },
          {
            type: 'plain-terms',
            text: 'Maintenez la touche Cmd droite, parlez, relâchez : le texte s’insère là où vous écriviez.',
          },
        ],
        items: [
          'Suivi : version 0.8.8 publiée le 18 décembre 2026 et code fusionné le 24 décembre 2026, aucun avertissement requis.',
          'Prix et licence : gratuite sous licence MIT ; les conditions ne promettent aucun modèle tarifaire futur.',
          'Plateforme : Mac Apple Silicon sous macOS 14.2 ou plus récent ; une version iPhone est annoncée « bientôt » sur le site.',
          'IA : les résumés passent par Ollama ou LM Studio sur le Mac, ou par des fournisseurs hébergés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur les pages officielles et le dépôt, consultés le 25 décembre 2026. PromptQuorum n’a pas installé Muesli : qualité et vitesse de transcription ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Matériel.** Un Mac Apple Silicon sous macOS 14.2 ou plus est requis ; certains modèles exigent macOS 15 ou 26, et les Mac Intel ne sont pas pris en charge.',
          '**Autorisations.** La dictée demande le micro, l’accessibilité et la surveillance de la saisie ; les réunions exigent aussi la capture du son système.',
          '**Téléchargements.** Les modèles se téléchargent à la sélection, de 153 Mo pour les petits Whisper à plusieurs Go.',
          '**Droit à l’enregistrement.** Les conditions vous chargent d’obtenir le consentement avant d’enregistrer ou de transcrire autrui.',
          '**Problème signalé.** Un ticket GitHub ouvert par un utilisateur indique que rien n’est collé sous macOS 27.3 ; non vérifié ici.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'Qu’est-ce que Muesli ?',
        content: [
          '**Muesli réunit la dictée par raccourci et la transcription de réunions dans une application Swift native.** Le dépôt désigne Pranav Hari comme titulaire des droits.',
          'Les réunions reçoivent des étiquettes d’intervenants, des sous-titres en direct facultatifs et un export Markdown ou PDF ; des fichiers audio peuvent être importés. Un outil en ligne de commande fourni permet aux agents de code de lire les transcriptions, et une extension existe pour ChatGPT et Codex.',
          'Au choix : Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe et des modèles Bodhan pour 22 langues indiennes. Les fonctions expérimentales, comme la recherche dans l’historique d’écran, sont désactivées par défaut.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Téléchargez l’image disque depuis la page des versions ou installez avec Homebrew.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Mac (Apple Silicon)',
            'Comment l’obtenir': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), macOS 14.2 ou plus',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install --cask muesli`',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence MIT',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[muesli.works](https://muesli.works)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'L’aide du site traite du message macOS indiquant que l’application est endommagée : choisir « Ouvrir quand même » dans Confidentialité et sécurité.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La politique indique que les enregistrements et transcriptions restent par défaut dans le stockage local.** Les résumés facultatifs via OpenAI, OpenRouter ou ChatGPT reçoivent la transcription ; l’accès à Google Agenda est en lecture seule.',
          'Les téléchargements de modèles et les vérifications de mise à jour utilisent le réseau. Un texte partagé avec un agent hébergé entre dans le contexte de ce fournisseur.',
          'Les statistiques anonymes peuvent contenir versions de l’app et du système, modèle d’appareil, état des fonctions et catégories d’erreurs.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’application',
        items: [
          '**Utilisateurs de Mac** qui dictent souvent et veulent transcrire en local sans abonnement.',
          '**Personnes qui prennent des notes d’appel** sans inviter de robot, après avoir prévenu les participants.',
          '**Pas pour les Mac Intel, Windows ou Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[FluidVoice](/fr/power-local-llm/fluidvoice-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Dictée avec mode commande ; les versions récentes transcrivent aussi les réunions',
          },
          {
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Payant / GPL-3.0',
            'Différence principale': 'Dictée ; application compilée vendue sous licence',
          },
          {
            Application: '[Meetily](/fr/power-local-llm/meetily-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Assistant de réunion pour Mac, Windows et Linux',
          },
        ],
        note: 'Prix et licences varient selon l’édition ; voyez chaque projet. Aucune n’a été testée face à Muesli.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Muesli peut-il résumer les réunions avec un modèle local ?',
            a: 'Oui. Il peut envoyer les transcriptions à Ollama ou LM Studio sur votre Mac.',
          },
          {
            q: 'Enregistre-t-il la vidéo ?',
            a: 'Oui, en option : une fenêtre ou un écran choisi avec le son de la réunion, lu en local.',
          },
          {
            q: 'Claude Code ou Codex peuvent-ils lire mes réunions ?',
            a: 'Avec un accès shell local, ils utilisent muesli-cli fourni ; le texte partagé parvient alors à leur fournisseur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Muesli est un sérieux candidat pour les possesseurs de Mac Apple Silicon qui veulent dictée et notes de réunion gratuites dans une application d’abord locale. Coupez les statistiques si vous ne voulez rien envoyer, vérifiez quelles fonctions appellent un fournisseur et recueillez le consentement avant d’enregistrer. Précision et vitesse restent les affirmations du projet.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel](https://muesli.works)',
          '[Politique de confidentialité](https://muesli.works/privacy)',
          '[Conditions d’utilisation](https://muesli.works/terms)',
          '[Dépôt GitHub](https://github.com/Muesli-HQ/muesli)',
          '[Version 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Fiche FluidVoice](/fr/power-local-llm/fluidvoice-review)',
          '[Fiche VoiceInk](/fr/power-local-llm/voiceink-review)',
          '[Fiche Meetily](/fr/power-local-llm/meetily-review)',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Muesli para Mac envía analíticas si no las desactiva',
    seoTitle: 'Muesli para Mac envía analíticas si no las desactiva',
    intro: 'Muesli es una aplicación gratuita para Mac, con licencia MIT, de dictado y transcripción de reuniones que ejecuta el reconocimiento de voz en el dispositivo por defecto. Esta reseña se basa en el sitio oficial, su política de privacidad y condiciones, el repositorio de GitHub y las notas de versión, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Muesli, dictado y reuniones gratis en Mac, envía analíticas anónimas hasta que las desactive. Qué se queda en local, qué puede salir y qué necesita.',
    twitterDescription: 'Muesli, dictado y reuniones gratis en Mac, envía analíticas anónimas hasta que las desactive. Qué se queda en local, qué puede salir y qué necesita.',
    audience: 'Usuarios de Mac que quieren dictar y tomar notas de reuniones en local y revisar antes requisitos, analíticas y obligaciones al grabar.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli reseña',
    targetKeywords: [
      'muesli reseña',
      'muesli app mac',
      'muesli privacidad',
      'transcripción de reuniones local mac',
      'dictado gratis mac',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli es una aplicación gratuita para Mac que escribe lo que dicta y transcribe reuniones en su propio Mac con Apple Silicon.** **Envía analíticas de uso anónimas hasta que active «Disable anonymous analytics» en los ajustes de privacidad.**',
    quickAnswerTop: {
      es: {
        question: '¿Muesli lo guarda todo en el Mac?',
        answer: 'El reconocimiento y las transcripciones se quedan en local por defecto, pero las analíticas anónimas de uso y errores van a TelemetryDeck hasta que las desactive.',
        bullets: [
          'La política excluye audio, transcripciones y calendario.',
          'Los resúmenes y el dictado en la nube son opcionales y envían texto o audio a su proveedor.',
          'La sincronización con iCloud mueve texto, nunca audio.',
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
        label: '¿Qué es Muesli?',
        anchor: 'what-is-muesli',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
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
            text: 'Muesli es una app nativa de macOS que escribe mientras mantiene una tecla y graba reuniones con el audio del equipo sin añadir un bot.',
          },
          {
            type: 'plain-terms',
            text: 'Mantenga Cmd derecha, hable y suelte; el texto se pega donde estaba escribiendo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.8.8 salió el 18 de diciembre de 2026 y el 24 de diciembre de 2026 se integró código; no hace falta aviso.',
          'Precio y licencia: gratis con licencia MIT; las condiciones no prometen ningún modelo de precios futuro.',
          'Plataforma: Mac con Apple Silicon y macOS 14.2 o posterior; la web anuncia una versión para iPhone como «próximamente».',
          'IA: los resúmenes usan Ollama o LM Studio en el Mac, o proveedores alojados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las páginas oficiales y el repositorio, consultados el 25 de diciembre de 2026. PromptQuorum no instaló Muesli, por lo que no evalúa calidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Hardware.** Se necesita un Mac con Apple Silicon y macOS 14.2 o posterior; algunos modelos piden macOS 15 o 26, y los Mac Intel no son compatibles.',
          '**Permisos.** El dictado requiere micrófono, accesibilidad y monitorización de entrada; las reuniones además la captura de audio del sistema.',
          '**Descargas.** Los modelos se descargan al elegirlos, desde 153 MB para Whisper pequeños hasta varios GB.',
          '**Ley de grabación.** Las condiciones le obligan a obtener consentimiento antes de grabar o transcribir a otros.',
          '**Problema notificado.** Una incidencia abierta de un usuario en GitHub dice que no pega texto en macOS 27.3; aquí no se ha confirmado.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: '¿Qué es Muesli?',
        content: [
          '**Muesli reúne dictado por atajo y transcripción de reuniones en una app Swift nativa.** El repositorio señala a Pranav Hari como titular de los derechos.',
          'Las reuniones tienen etiquetas de hablante, subtítulos en directo opcionales y exportación a Markdown o PDF; se pueden importar audios. Una herramienta de línea de órdenes incluida permite a agentes de código leer transcripciones, y existe un complemento para ChatGPT y Codex.',
          'Ofrece Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe y modelos Bodhan para 22 lenguas de la India. Las funciones experimentales, como buscar en el historial de pantalla, vienen desactivadas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Descargue la imagen de disco desde la página de versiones o instale con Homebrew.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            Opción: 'Mac (Apple Silicon)',
            'Cómo obtenerlo': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), macOS 14.2 o posterior',
          },
          {
            Opción: 'Homebrew',
            'Cómo obtenerlo': '`brew install --cask muesli`',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia MIT',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[muesli.works](https://muesli.works)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'La ayuda del sitio trata el mensaje de macOS de que la app está dañada: usar «Abrir igualmente» en Privacidad y seguridad.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La política dice que grabaciones y transcripciones quedan por defecto en el almacenamiento local.** Los resúmenes opcionales con OpenAI, OpenRouter o ChatGPT reciben la transcripción; el acceso a Google Calendar es de solo lectura.',
          'Las descargas de modelos y las comprobaciones de actualización usan la red. El texto compartido con un agente alojado pasa a ese proveedor.',
          'Las analíticas anónimas pueden incluir versiones de app y sistema, modelo de dispositivo, estado de funciones y categorías de error.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac** que dictan a menudo y quieren transcribir en local sin suscripción.',
          '**Quienes toman notas de llamadas** sin invitar un bot, tras avisar a los participantes.',
          '**No para Mac Intel, Windows ni Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[FluidVoice](/es/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia clave': 'Dictado con modo de órdenes; las versiones recientes también transcriben reuniones',
          },
          {
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'De pago / GPL-3.0',
            'Diferencia clave': 'Dictado; la app compilada se vende con licencia',
          },
          {
            App: '[Meetily](/es/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Asistente de reuniones para Mac, Windows y Linux',
          },
        ],
        note: 'Precios y licencias varían según la edición; consulte cada proyecto. Ninguna se probó frente a Muesli.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede resumir reuniones con un modelo local?',
            a: 'Sí. Puede enviar las transcripciones a Ollama o LM Studio en su Mac.',
          },
          {
            q: '¿Graba vídeo?',
            a: 'Sí, como opción: una ventana o pantalla elegida con el audio de la reunión, reproducible en local.',
          },
          {
            q: '¿Pueden Claude Code o Codex leer mis reuniones?',
            a: 'Con acceso local a la terminal usan el muesli-cli incluido; el texto compartido llega a su proveedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Muesli es un candidato sólido para quienes tienen un Mac con Apple Silicon y quieren dictado y notas de reuniones gratis en una app local por defecto. Desactive las analíticas si no quiere enviar datos, revise qué funciones llaman a un proveedor y pida consentimiento antes de grabar. Precisión y velocidad son afirmaciones del proyecto.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio oficial](https://muesli.works)',
          '[Política de privacidad](https://muesli.works/privacy)',
          '[Condiciones de servicio](https://muesli.works/terms)',
          '[Repositorio de GitHub](https://github.com/Muesli-HQ/muesli)',
          '[Versión 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de FluidVoice](/es/power-local-llm/fluidvoice-review)',
          '[Reseña de VoiceInk](/es/power-local-llm/voiceink-review)',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review)',
          '[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Muesli no Mac envia análises até você desativar isso',
    seoTitle: 'Muesli no Mac envia análises até você desativar isso',
    intro: 'Muesli é um aplicativo gratuito para Mac, com licença MIT, para ditado e transcrição de reuniões que executa o reconhecimento de fala no próprio aparelho por padrão. Esta análise se baseia no site oficial, na política de privacidade e nos termos, no repositório do GitHub e nas notas de versão, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'Muesli, ditado e reuniões grátis no Mac, envia análises anônimas até você desativar. O que fica local, o que pode sair e o que o seu Mac precisa.',
    twitterDescription: 'Muesli, ditado e reuniões grátis no Mac, envia análises anônimas até você desativar. O que fica local, o que pode sair e o que o seu Mac precisa.',
    audience: 'Usuários de Mac que querem ditar e anotar reuniões localmente e conferir antes requisitos, análises e deveres ao gravar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli análise',
    targetKeywords: [
      'muesli análise',
      'muesli app mac',
      'muesli privacidade',
      'transcrição de reunião local mac',
      'ditado grátis mac',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli é um aplicativo gratuito para Mac que digita o que você dita e transcreve reuniões no seu Mac com Apple Silicon.** **Ele envia análises anônimas de uso até você ativar "Disable anonymous analytics" nas configurações de privacidade.**',
    quickAnswerTop: {
      pt: {
        question: 'O Muesli mantém tudo no Mac?',
        answer: 'Reconhecimento e transcrições ficam locais por padrão, mas análises anônimas de uso e erros vão para o TelemetryDeck até você desativá-las.',
        bullets: [
          'A política exclui áudio, transcrições e calendário.',
          'Resumos e ditado na nuvem são opcionais e enviam texto ou áudio ao seu provedor.',
          'A sincronização pelo iCloud move texto, nunca áudio.',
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
        label: 'O que é o Muesli?',
        anchor: 'what-is-muesli',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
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
            text: 'Muesli é um app nativo de macOS que digita enquanto você segura uma tecla e grava reuniões pelo áudio do computador, sem bot.',
          },
          {
            type: 'plain-terms',
            text: 'Segure o Cmd direito, fale e solte; o texto é colado onde você estava escrevendo.',
          },
        ],
        items: [
          'Manutenção: a versão 0.8.8 saiu em 18 de dezembro de 2026 e houve código integrado em 24 de dezembro de 2026; sem aviso.',
          'Preço e licença: gratuito sob licença MIT; os termos não prometem modelo de preço futuro.',
          'Plataforma: Macs com Apple Silicon e macOS 14.2 ou mais novo; o site anuncia versão para iPhone como "em breve".',
          'IA: resumos usam Ollama ou LM Studio no Mac, ou provedores hospedados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas oficiais e no repositório, verificados em 25 de dezembro de 2026. O PromptQuorum não instalou o Muesli, então não avalia qualidade nem velocidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Hardware.** É preciso um Mac com Apple Silicon e macOS 14.2 ou mais novo; alguns modelos pedem macOS 15 ou 26, e Macs Intel não são suportados.',
          '**Permissões.** O ditado pede microfone, acessibilidade e monitoramento de entrada; reuniões também exigem captura do áudio do sistema.',
          '**Downloads.** Os modelos são baixados ao serem escolhidos, de 153 MB para Whisper pequenos a vários GB.',
          '**Lei de gravação.** Os termos exigem que você obtenha consentimento antes de gravar ou transcrever outras pessoas.',
          '**Problema relatado.** Uma issue aberta por um usuário no GitHub diz que o texto não é colado no macOS 27.3; não confirmado aqui.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'O que é o Muesli?',
        content: [
          '**Muesli junta ditado por atalho e transcrição de reuniões em um app Swift nativo.** O repositório aponta Pranav Hari como detentor dos direitos.',
          'As reuniões têm identificação de falantes, legendas ao vivo opcionais e exportação em Markdown ou PDF; dá para importar áudios. Uma ferramenta de linha de comando incluída permite que agentes de código leiam transcrições, e há um plugin para ChatGPT e Codex.',
          'Traz Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe e modelos Bodhan para 22 línguas da Índia. Recursos experimentais, como busca no histórico de tela, vêm desligados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe a imagem de disco na página de versões ou instale com o Homebrew.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            Opção: 'Mac (Apple Silicon)',
            'Como obter': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), macOS 14.2 ou mais novo',
          },
          {
            Opção: 'Homebrew',
            'Como obter': '`brew install --cask muesli`',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Gratuito, licença MIT',
          },
          {
            Opção: 'Site',
            'Como obter': '[muesli.works](https://muesli.works)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'A ajuda do site explica a mensagem do macOS de que o app está danificado: usar "Abrir Mesmo Assim" em Privacidade e Segurança.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A política diz que gravações e transcrições ficam por padrão no armazenamento local.** Resumos opcionais com OpenAI, OpenRouter ou ChatGPT recebem a transcrição; o acesso ao Google Agenda é somente leitura.',
          'Downloads de modelos e verificações de atualização usam a rede. Texto compartilhado com um agente hospedado vai para esse provedor.',
          'As análises anônimas podem incluir versões do app e do sistema, modelo do aparelho, estado de recursos e categorias de erro.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Mac** que ditam muito e querem transcrever localmente sem assinatura.',
          '**Quem anota chamadas** sem convidar um bot, depois de avisar os participantes.',
          '**Não serve para Macs Intel, Windows ou Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[FluidVoice](/pt/power-local-llm/fluidvoice-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Ditado com modo de comandos; versões recentes também transcrevem reuniões',
          },
          {
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pago / GPL-3.0',
            'Principal diferença': 'Ditado; app compilado vendido sob licença',
          },
          {
            App: '[Meetily](/pt/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Assistente de reuniões para Mac, Windows e Linux',
          },
        ],
        note: 'Preços e licenças variam por edição; veja cada projeto. Nenhum foi testado contra o Muesli.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Ele resume reuniões com um modelo local?',
            a: 'Sim. Pode enviar as transcrições ao Ollama ou LM Studio no seu Mac.',
          },
          {
            q: 'Ele grava vídeo?',
            a: 'Sim, opcionalmente: uma janela ou tela escolhida com o áudio da reunião, reproduzida localmente.',
          },
          {
            q: 'Claude Code ou Codex leem minhas reuniões?',
            a: 'Com acesso local ao terminal usam o muesli-cli incluído; o texto compartilhado chega ao provedor deles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Muesli é um bom candidato para donos de Mac com Apple Silicon que querem ditado e notas de reunião grátis em um app local por padrão. Desative as análises se não quiser enviar dados, confira quais recursos chamam um provedor e peça consentimento antes de gravar. Precisão e velocidade são alegações do projeto.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial](https://muesli.works)',
          '[Política de privacidade](https://muesli.works/privacy)',
          '[Termos de serviço](https://muesli.works/terms)',
          '[Repositório no GitHub](https://github.com/Muesli-HQ/muesli)',
          '[Versão 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do FluidVoice](/pt/power-local-llm/fluidvoice-review)',
          '[Análise do VoiceInk](/pt/power-local-llm/voiceink-review)',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review)',
          '[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'MuesliのMac版は無効化まで利用解析を送信',
    seoTitle: 'MuesliのMac版は無効化まで利用解析を送信',
    intro: 'Muesliは音声入力と会議の文字起こしを行うMITライセンスの無料Macアプリで、既定では音声認識を端末内で実行します。この記事は公式サイト、プライバシーポリシーと利用規約、GitHubリポジトリ、リリースノートを2026年12月25日に確認してまとめたもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: '無料のMac音声入力・会議アプリMuesliは、無効にするまで匿名の利用解析を送信します。端末内に残るもの、外に出うるもの、必要条件を解説します。',
    twitterDescription: '無料のMac音声入力・会議アプリMuesliは、無効にするまで匿名の利用解析を送信します。端末内に残るもの、外に出うるもの、必要条件を解説します。',
    audience: 'Macでローカルに音声入力と会議メモを使いたく、必要条件、解析送信、録音時の義務を先に確認したい人。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli レビュー',
    targetKeywords: ['muesli レビュー', 'muesli mac アプリ', 'muesli プライバシー', 'mac 会議 文字起こし ローカル', 'mac 無料 音声入力'],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesliは、話した内容を入力し会議を手元のApple Silicon Macで文字起こしする無料アプリです。** **プライバシー設定の「Disable anonymous analytics」を有効にするまで、匿名の利用解析が送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'Muesliはすべてをmac内に保ちますか。',
        answer: '音声認識と文字起こしは既定でローカルですが、匿名の利用・エラー解析は無効にするまでTelemetryDeckに送られます。',
        bullets: [
          'ポリシーによると音声、文字起こし、カレンダーは含まれません。',
          'クラウドの要約や音声入力は任意で、本文や音声を提供元に送ります。',
          'iCloud同期はテキストのみで、音声は送りません。',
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
        label: 'Muesliとは',
        anchor: 'what-is-muesli',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
            text: 'Muesliはキーを押している間の発話を入力し、ボットを参加させずにPCの音声から会議を記録するmacOSアプリです。',
          },
          {
            type: 'plain-terms',
            text: '右Cmdキーを押したまま話して離すと、入力中の場所に文章が貼り付けられます。',
          },
        ],
        items: [
          '保守状況：0.8.8は2026年12月18日公開、12月24日にもコードが統合されており警告は不要です。',
          '価格とライセンス：MITで無料。規約は将来の料金体系を約束していません。',
          '対応：macOS 14.2以降のApple Silicon Mac。iPhone版はサイトで「近日公開」とされています。',
          'AI：要約はMac上のOllamaやLM Studio、またはホスト型サービスを使えます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ページとリポジトリを2026年12月25日に確認した内容です。インストールしていないため、品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**ハードウェア。** macOS 14.2以降のApple Silicon Macが必要です。一部のモデルはmacOS 15や26を要し、Intel Macは対象外です。',
          '**権限。** 音声入力はマイク、アクセシビリティ、入力監視が必要で、会議録音にはシステム音声の収録も必要です。',
          '**ダウンロード。** 音声モデルは選択時に取得し、小型Whisperの153MBから数GBまであります。',
          '**録音の法律。** 規約は、他人の録音や文字起こし前の同意取得を利用者の責任としています。',
          '**報告された不具合。** macOS 27.3で貼り付けられないというユーザーのGitHub報告が未解決です。当サイトでは未確認です。',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'Muesliとは',
        content: [
          '**Muesliはホットキー式の音声入力と会議文字起こしを1つにしたSwift製ネイティブアプリです。** リポジトリはPranav Hari氏を著作権者としています。',
          '会議には話者ラベル、任意のライブ字幕、MarkdownやPDFの書き出しがあり、音声ファイルの取り込みもできます。同梱のCLIでコーディングエージェントが文字起こしを読め、ChatGPTとCodex向けのプラグインもあります。',
          'Parakeet、Whisper、Qwen3 ASR、Cohere Transcribe、インドの22言語向けBodhanモデルを選べます。画面履歴検索などの実験機能は有効化するまでオフです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**リリースページのディスクイメージか、Homebrewで導入します。**'],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'Mac（Apple Silicon）',
            '入手方法': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases)、macOS 14.2以降',
          },
          {
            '項目': 'Homebrew',
            '入手方法': '`brew install --cask muesli`',
          },
          {
            '項目': '価格',
            '入手方法': '無料、MITライセンス',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[muesli.works](https://muesli.works)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: '「アプリが壊れている」というmacOSの表示は、公式ヘルプが扱っています。「プライバシーとセキュリティ」で「このまま開く」を選びます。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ポリシーは、録音と文字起こしは既定で端末内に保存されるとしています。** 任意のOpenAI、OpenRouter、ChatGPTの要約には文字起こしが送られ、Googleカレンダーは読み取り専用です。',
          'モデル取得と更新確認には通信を使います。ホスト型のエージェントに渡した文章はその事業者に届きます。',
          '匿名解析には、アプリとOSのバージョン、機種、機能の状態、エラー分類が含まれ得ます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**よく音声入力するMacユーザー**で、サブスクなしのローカル文字起こしを望む人。',
          '**通話メモを取る人**で、参加者に伝えたうえでボットを招きたくない場合。',
          '**Intel Mac、Windows、Linuxには向きません。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[FluidVoice](/ja/power-local-llm/fluidvoice-review)',
            '対応OS': 'Mac',
            '価格／ライセンス': '無料 / GPL-3.0',
            '主な違い': 'コマンドモード付きの音声入力。新しい版は会議の文字起こしにも対応',
          },
          {
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対応OS': 'Mac',
            '価格／ライセンス': '有料 / GPL-3.0',
            '主な違い': '音声入力アプリ。ビルド版はライセンス販売',
          },
          {
            'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'フリーミアム / MIT',
            '主な違い': 'Mac・Windows・Linux向けの会議アシスタント',
          },
        ],
        note: '価格とライセンスは版により異なります。各公式ページを確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルで会議を要約できますか。',
            a: 'できます。Mac上のOllamaやLM Studioに文字起こしを送れます。',
          },
          {
            q: '動画も録画できますか。',
            a: '任意で、選んだウィンドウか画面を会議音声とともに記録し、端末内で再生できます。',
          },
          {
            q: 'Claude CodeやCodexは会議を読めますか。',
            a: 'ローカルのシェル権限があれば同梱のmuesli-cliを使えます。共有した本文はその提供元に届きます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Muesliは、音声入力と会議メモを無料の1本でローカル中心に使いたいApple Silicon Macの持ち主に有力な候補です。利用データを送りたくなければ解析を無効にし、どの機能が外部サービスを呼ぶか確認し、録音前に同意を得てください。精度と速度はプロジェクトの説明です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト](https://muesli.works)',
          '[プライバシーポリシー](https://muesli.works/privacy)',
          '[利用規約](https://muesli.works/terms)',
          '[GitHubリポジトリ](https://github.com/Muesli-HQ/muesli)',
          '[リリース0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[FluidVoiceレビュー](/ja/power-local-llm/fluidvoice-review)',
          '[VoiceInkレビュー](/ja/power-local-llm/voiceink-review)',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Muesli Mac版会发送匿名统计，需手动关闭',
    seoTitle: 'Muesli Mac版会发送匿名统计，需手动关闭',
    intro: 'Muesli 是一款采用 MIT 许可证的免费 Mac 听写与会议转写应用，默认在设备上运行语音识别。本文依据官网、隐私政策与条款、GitHub 仓库和版本说明整理，读取日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试过它。',
    metaDescription: '免费的 Mac 听写与会议应用 Muesli 会发送匿名使用统计，直到你手动关闭。本文说明哪些数据留在本地、哪些可能外传，以及运行它需要什么条件。',
    twitterDescription: '免费的 Mac 听写与会议应用 Muesli 会发送匿名使用统计，直到你手动关闭。本文说明哪些数据留在本地、哪些可能外传，以及运行它需要什么条件。',
    audience: '想在 Mac 上本地听写和记录会议，并希望事先了解系统要求、统计数据和录音义务的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli 评测',
    targetKeywords: ['muesli 评测', 'muesli mac 应用', 'muesli 隐私', 'mac 本地会议转写', 'mac 免费听写'],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli 是一款免费 Mac 应用，在你自己的 Apple Silicon 电脑上听写输入并转写会议。** **它会发送匿名使用统计，直到你在隐私设置中启用“Disable anonymous analytics”。**',
    quickAnswerTop: {
      zh: {
        question: 'Muesli 会把所有数据都留在 Mac 上吗？',
        answer: '语音识别和文字记录默认留在本地，但匿名的使用与错误统计会发送到 TelemetryDeck，除非你关闭。',
        bullets: [
          '隐私政策称统计不含音频、文字记录和日历内容。',
          '云端摘要和听写是可选项，会把文字或音频发给你选择的服务商。',
          'iCloud 同步只传输文字，不传音频。',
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
        label: 'Muesli 是什么？',
        anchor: 'what-is-muesli',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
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
            text: 'Muesli 是一款原生 macOS 应用：按住快捷键说话即可输入文字，并通过电脑声音记录会议，无需会议机器人。',
          },
          {
            type: 'plain-terms',
            text: '按住右 Command 键说话，松开后文字就粘贴到你正在输入的位置。',
          },
        ],
        items: [
          '维护情况：0.8.8 版发布于 2026 年 12 月 18 日，12 月 24 日仍有代码合并，无需停更警告。',
          '价格与许可证：MIT 许可证，免费；条款未承诺今后的收费方式。',
          '平台：macOS 14.2 及以上的 Apple Silicon Mac；官网称 iPhone 版即将推出。',
          'AI：摘要可用本机的 Ollama 或 LM Studio，也可用托管服务商。',
        ],
        callouts: [
          {
            type: 'note',
            text: '内容依据官方页面和仓库，核对日期 2026 年 12 月 25 日。我们没有安装 Muesli，因此不评价转写质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**硬件。** 需要 macOS 14.2 及以上的 Apple Silicon Mac；部分模型要求 macOS 15 或 26，不支持 Intel Mac。',
          '**权限。** 听写需要麦克风、辅助功能和输入监控；会议录制还需要系统音频录制权限。',
          '**下载。** 语音模型在选择时下载，小型 Whisper 约 153 MB，大的可达数 GB。',
          '**录音法律。** 条款规定，录制或转写他人之前需由你取得同意。',
          '**用户反馈的问题。** GitHub 上有用户报告 macOS 27.3 下无法粘贴，问题仍未关闭，我们未核实。',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'Muesli 是什么？',
        content: [
          '**Muesli 把快捷键听写和会议转写放在一个 Swift 原生应用里。** 仓库显示版权人为 Pranav Hari。',
          '会议记录带说话人标签、可选实时字幕，可导出 Markdown 或 PDF，也可导入音频文件。自带命令行工具让编程代理读取记录，并提供 ChatGPT 和 Codex 插件。',
          '可选 Parakeet、Whisper、Qwen3 ASR、Cohere Transcribe 以及面向 22 种印度语言的 Bodhan 模型。屏幕历史搜索等实验功能默认关闭。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**从发布页下载磁盘映像，或用 Homebrew 安装。**'],
        columns: ['项目', '获取方式'],
        rows: [
          {
            '项目': 'Mac（Apple Silicon）',
            '获取方式': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases)，macOS 14.2 及以上',
          },
          {
            '项目': 'Homebrew',
            '获取方式': '`brew install --cask muesli`',
          },
          {
            '项目': '价格',
            '获取方式': '免费，MIT 许可证',
          },
          {
            '项目': '官网',
            '获取方式': '[muesli.works](https://muesli.works)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: '如果 macOS 提示应用已损坏，官网帮助页有说明：在“隐私与安全性”中选择“仍要打开”。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**隐私政策称录音和文字记录默认保存在本地。** 可选的 OpenAI、OpenRouter 或 ChatGPT 摘要会收到文字记录；Google 日历只读访问。',
          '下载模型和检查更新需要联网。分享给托管编程代理的文字会进入该服务商。',
          '匿名统计可能包括应用与系统版本、机型、功能状态和错误类别。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**经常听写的 Mac 用户**，想要免订阅的本地转写。',
          '**做通话记录的人**，在告知参会者后不想邀请机器人。',
          '**不适合 Intel Mac、Windows 或 Linux。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: ['应用', '平台', '价格／许可证', '主要区别'],
        rows: [
          {
            '应用': '[FluidVoice](/zh/power-local-llm/fluidvoice-review)',
            '平台': 'Mac',
            '价格／许可证': '免费 / GPL-3.0',
            '主要区别': '带命令模式的听写工具；新版本也可转写会议',
          },
          {
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '平台': 'Mac',
            '价格／许可证': '付费 / GPL-3.0',
            '主要区别': '听写应用；编译版需购买许可',
          },
          {
            '应用': '[Meetily](/zh/power-local-llm/meetily-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可证': '免费增值 / MIT',
            '主要区别': '支持 Mac、Windows、Linux 的会议助手',
          },
        ],
        note: '各版本价格和许可不同，请查看各项目页面；我们没有做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能用本地模型做会议摘要吗？',
            a: '可以，它能把文字记录发给本机运行的 Ollama 或 LM Studio。',
          },
          {
            q: '能录视频吗？',
            a: '可选功能：录制指定窗口或屏幕及会议声音，在本地回放。',
          },
          {
            q: 'Claude Code 或 Codex 能读取我的会议吗？',
            a: '在有本地终端权限时，它们可使用自带的 muesli-cli；分享的文字会到达其服务商。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对想用一个免费且本地优先的应用完成听写和会议记录的 Apple Silicon 用户，Muesli 是有力选择。不想发送使用数据就关闭统计，确认哪些功能会调用外部服务，并在录音前取得同意。准确率和速度仍是项目方的说法。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站](https://muesli.works)',
          '[隐私政策](https://muesli.works/privacy)',
          '[服务条款](https://muesli.works/terms)',
          '[GitHub 仓库](https://github.com/Muesli-HQ/muesli)',
          '[0.8.8 版本说明](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[FluidVoice 评测](/zh/power-local-llm/fluidvoice-review)',
          '[VoiceInk 评测](/zh/power-local-llm/voiceink-review)',
          '[Meetily 评测](/zh/power-local-llm/meetily-review)',
          '[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。',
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
    title: 'تطبيق Muesli على Mac يرسل تحليلات مجهولة حتى تعطّلها',
    seoTitle: 'تطبيق Muesli على Mac يرسل تحليلات مجهولة حتى تعطّلها',
    intro: 'Muesli تطبيق مجاني لنظام Mac بترخيص MIT للإملاء وتفريغ الاجتماعات، يشغّل التعرف على الكلام على الجهاز افتراضيًا. تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية والشروط ومستودع GitHub وملاحظات الإصدار، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'تطبيق Muesli المجاني للإملاء والاجتماعات على Mac يرسل تحليلات مجهولة إلى أن تعطّلها. ما يبقى محليًا، وما قد يغادر، وما يحتاجه جهازك.',
    twitterDescription: 'تطبيق Muesli المجاني للإملاء والاجتماعات على Mac يرسل تحليلات مجهولة إلى أن تعطّلها. ما يبقى محليًا، وما قد يغادر، وما يحتاجه جهازك.',
    audience: 'مستخدمو Mac الذين يريدون إملاءً وملاحظات اجتماعات محلية ويريدون التحقق أولًا من المتطلبات والتحليلات وواجبات التسجيل.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة muesli',
    targetKeywords: [
      'مراجعة muesli',
      'تطبيق muesli على mac',
      'خصوصية muesli',
      'تفريغ اجتماعات محلي mac',
      'إملاء مجاني على mac',
    ],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli تطبيق مجاني على Mac يكتب ما تمليه ويفرّغ الاجتماعات على جهاز Apple Silicon الخاص بك.** **لكنه يرسل تحليلات استخدام مجهولة إلى أن تفعّل خيار "Disable anonymous analytics" في إعدادات الخصوصية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يبقي Muesli كل شيء على Mac؟',
        answer: 'يبقى التعرف على الكلام والنصوص محليًا افتراضيًا، لكن تحليلات الاستخدام والأخطاء المجهولة تُرسل إلى TelemetryDeck حتى تعطّلها.',
        bullets: [
          'تقول السياسة إنها لا تشمل الصوت أو النصوص أو التقويم.',
          'الملخصات والإملاء السحابي اختياريان ويرسلان النص أو الصوت إلى مزوّدك.',
          'مزامنة iCloud تنقل النص ولا تنقل الصوت.',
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
        label: 'ما هو Muesli؟',
        anchor: 'what-is-muesli',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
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
            text: 'Muesli تطبيق أصلي لنظام macOS يكتب ما تقوله أثناء الضغط على مفتاح، ويسجّل الاجتماعات من صوت الحاسوب دون روبوت.',
          },
          {
            type: 'plain-terms',
            text: 'اضغط باستمرار على Cmd الأيمن وتحدث ثم أفلته، فيُلصق النص حيث كنت تكتب.',
          },
        ],
        items: [
          'الصيانة: صدر 0.8.8 في 18 ديسمبر 2026 ودُمجت شيفرة في 24 ديسمبر 2026، فلا حاجة إلى تحذير.',
          'السعر والترخيص: مجاني بترخيص MIT، ولا تعد الشروط بنموذج تسعير مستقبلي.',
          'المنصة: أجهزة Mac بمعالج Apple Silicon ونظام macOS 14.2 أو أحدث، ويعلن الموقع نسخة iPhone "قريبًا".',
          'الذكاء الاصطناعي: تُنتج الملخصات عبر Ollama أو LM Studio على Mac أو عبر مزوّدين سحابيين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الصفحات الرسمية والمستودع بتاريخ 25 ديسمبر 2026. لم نثبّت Muesli، لذلك لا نقيّم جودة التفريغ أو سرعته.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**العتاد.** يلزم Mac بمعالج Apple Silicon وmacOS 14.2 أو أحدث، وتحتاج بعض النماذج إلى macOS 15 أو 26، ولا تُدعم أجهزة Intel.',
          '**الأذونات.** يحتاج الإملاء إلى الميكروفون وإمكانية الوصول ومراقبة الإدخال، ويحتاج تسجيل الاجتماعات أيضًا إلى التقاط صوت النظام.',
          '**التنزيلات.** تُنزّل النماذج عند اختيارها، من 153 MB لنسخ Whisper الصغيرة إلى عدة GB.',
          '**قانون التسجيل.** تحمّلك الشروط مسؤولية الحصول على الموافقة قبل تسجيل الآخرين أو تفريغ كلامهم.',
          '**مشكلة مُبلَّغ عنها.** بلاغ مفتوح من مستخدم على GitHub يقول إن اللصق لا يعمل على macOS 27.3، ولم نتحقق منه.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'ما هو Muesli؟',
        content: [
          '**يجمع Muesli بين الإملاء باختصار لوحة المفاتيح وتفريغ الاجتماعات في تطبيق Swift أصلي.** ويذكر المستودع Pranav Hari صاحبًا لحقوق النشر.',
          'تحصل الاجتماعات على تمييز للمتحدثين وترجمة حية اختيارية وتصدير Markdown أو PDF، ويمكن استيراد ملفات صوتية. وتتيح أداة سطر أوامر مرفقة لوكلاء البرمجة قراءة النصوص، وتوجد إضافة لـ ChatGPT وCodex.',
          'تتوفر نماذج Parakeet وWhisper وQwen3 ASR وCohere Transcribe ونماذج Bodhan لاثنتين وعشرين لغة هندية. والميزات التجريبية مثل البحث في سجل الشاشة معطلة حتى تفعّلها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**نزّل صورة القرص من صفحة الإصدارات أو ثبّت عبر Homebrew.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'Mac (Apple Silicon)',
            'طريقة الحصول': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases)، macOS 14.2 أو أحدث',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install --cask muesli`',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، ترخيص MIT',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[muesli.works](https://muesli.works)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: 'يشرح قسم المساعدة رسالة macOS بأن التطبيق تالف: اختر "الفتح على أي حال" من الخصوصية والأمان.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول السياسة إن التسجيلات والنصوص تبقى افتراضيًا في التخزين المحلي.** أما الملخصات الاختيارية عبر OpenAI أو OpenRouter أو ChatGPT فتتلقى النص، ووصول تقويم Google للقراءة فقط.',
          'تستخدم تنزيلات النماذج وفحص التحديثات الشبكة. والنص المشارَك مع وكيل سحابي يصل إلى ذلك المزوّد.',
          'قد تشمل التحليلات المجهولة إصدار التطبيق والنظام وطراز الجهاز وحالة الميزات وفئات الأخطاء.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac** الذين يملون كثيرًا ويريدون تفريغًا محليًا دون اشتراك.',
          '**من يدوّنون مكالماتهم** دون دعوة روبوت، بعد إبلاغ المشاركين.',
          '**لا يناسب أجهزة Intel أو Windows أو Linux.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[FluidVoice](/ar/power-local-llm/fluidvoice-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الأساسي': 'تطبيق إملاء بوضع أوامر، والإصدارات الأحدث تفرّغ الاجتماعات أيضًا',
          },
          {
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مدفوع / GPL-3.0',
            'الفرق الأساسي': 'تطبيق إملاء، والنسخة الجاهزة تباع بترخيص',
          },
          {
            'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / MIT',
            'الفرق الأساسي': 'مساعد اجتماعات لأنظمة Mac وWindows وLinux',
          },
        ],
        note: 'تختلف الأسعار والتراخيص حسب الإصدار، فراجع كل مشروع. لم نختبر أيًا منها مقابل Muesli.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يلخص الاجتماعات بنموذج محلي؟',
            a: 'نعم. يمكنه إرسال النص إلى Ollama أو LM Studio على جهازك.',
          },
          {
            q: 'هل يسجل الفيديو؟',
            a: 'نعم اختياريًا: نافذة أو شاشة محددة مع صوت الاجتماع، وتُشغَّل محليًا.',
          },
          {
            q: 'هل يقرأ Claude Code أو Codex اجتماعاتي؟',
            a: 'بوصول محلي إلى الطرفية يستخدمان muesli-cli المرفق، ويصل النص المشارَك إلى مزوّدهما.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يعد Muesli مرشحًا قويًا لأصحاب أجهزة Apple Silicon الذين يريدون إملاءً وملاحظات اجتماعات مجانية في تطبيق محلي أولًا. عطّل التحليلات إن لم ترغب في إرسال بيانات الاستخدام، وتحقق من الميزات التي تتصل بمزوّد، واحصل على الموافقة قبل التسجيل. وتبقى الدقة والسرعة ادعاءات المشروع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي](https://muesli.works)',
          '[سياسة الخصوصية](https://muesli.works/privacy)',
          '[شروط الخدمة](https://muesli.works/terms)',
          '[مستودع GitHub](https://github.com/Muesli-HQ/muesli)',
          '[الإصدار 0.8.8](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة FluidVoice](/ar/power-local-llm/fluidvoice-review)',
          '[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review)',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review)',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Muesli Mac 앱, 끄기 전까지 익명 통계 전송',
    seoTitle: 'Muesli Mac 앱, 끄기 전까지 익명 통계 전송',
    intro: 'Muesli는 받아쓰기와 회의 전사를 위한 MIT 라이선스 무료 Mac 앱으로, 기본적으로 음성 인식을 기기에서 실행합니다. 이 글은 공식 사이트, 개인정보 처리방침과 약관, GitHub 저장소, 릴리스 노트를 2026년 12월 25일에 확인해 정리한 것이며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: '무료 Mac 받아쓰기·회의 앱 Muesli는 끄기 전까지 익명 사용 통계를 보냅니다. 기기에 남는 것과 나갈 수 있는 것, 필요 조건을 정리했습니다.',
    twitterDescription: '무료 Mac 받아쓰기·회의 앱 Muesli는 끄기 전까지 익명 사용 통계를 보냅니다. 기기에 남는 것과 나갈 수 있는 것, 필요 조건을 정리했습니다.',
    audience: 'Mac에서 로컬 받아쓰기와 회의 메모를 원하며 필요 조건, 통계 전송, 녹음 의무를 먼저 확인하려는 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'muesli 리뷰',
    targetKeywords: ['muesli 리뷰', 'muesli mac 앱', 'muesli 개인정보', 'mac 로컬 회의 전사', 'mac 무료 받아쓰기'],
    current_models_mentioned: ['Parakeet', 'Whisper', 'Qwen3 ASR', 'Gemma'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Muesli는 말한 내용을 입력하고 사용자의 Apple Silicon Mac에서 회의를 전사하는 무료 앱입니다.** **개인정보 설정에서 "Disable anonymous analytics"를 켜기 전까지 익명 사용 통계를 전송합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Muesli는 모든 데이터를 Mac에 남깁니까?',
        answer: '음성 인식과 전사본은 기본적으로 로컬이지만, 익명 사용·오류 통계는 끄기 전까지 TelemetryDeck으로 전송됩니다.',
        bullets: [
          '처리방침에 따르면 음성, 전사본, 일정 내용은 포함되지 않습니다.',
          '클라우드 요약과 받아쓰기는 선택 사항이며 글이나 음성을 업체로 보냅니다.',
          'iCloud 동기화는 텍스트만 옮기고 음성은 옮기지 않습니다.',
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
        label: 'Muesli란?',
        anchor: 'what-is-muesli',
      },
      {
        label: '다운로드 방법',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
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
        label: '총평',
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
            text: 'Muesli는 키를 누른 채 말하면 글을 입력하고, 봇 없이 컴퓨터 음성으로 회의를 기록하는 macOS 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '오른쪽 Cmd를 누른 채 말하고 떼면 입력 중이던 곳에 글이 붙습니다.',
          },
        ],
        items: [
          '유지 관리: 0.8.8은 2026년 12월 18일 공개, 12월 24일에도 코드가 병합되어 경고가 필요 없습니다.',
          '가격과 라이선스: MIT 무료이며 약관은 향후 요금 방식을 약속하지 않습니다.',
          '플랫폼: macOS 14.2 이상의 Apple Silicon Mac. iPhone 버전은 사이트에서 "출시 예정"입니다.',
          'AI: 요약은 Mac의 Ollama·LM Studio 또는 호스팅 업체를 사용합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 페이지와 저장소를 2026년 12월 25일에 확인한 내용입니다. 설치하지 않았으므로 품질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**하드웨어.** macOS 14.2 이상의 Apple Silicon Mac이 필요합니다. 일부 모델은 macOS 15나 26이 필요하며 Intel Mac은 지원하지 않습니다.',
          '**권한.** 받아쓰기에는 마이크, 손쉬운 사용, 입력 모니터링이, 회의 녹음에는 시스템 오디오 녹음 권한도 필요합니다.',
          '**다운로드.** 음성 모델은 선택할 때 받으며 소형 Whisper 153MB부터 수 GB까지입니다.',
          '**녹음 법규.** 약관상 다른 사람을 녹음하거나 전사하기 전에 동의를 받을 책임은 사용자에게 있습니다.',
          '**보고된 문제.** macOS 27.3에서 붙여넣기가 안 된다는 사용자 GitHub 이슈가 열려 있으며 저희가 확인하지는 않았습니다.',
        ],
      },
      overview: {
        id: 'what-is-muesli',
        title: 'Muesli란?',
        content: [
          '**Muesli는 단축키 받아쓰기와 회의 전사를 하나로 묶은 Swift 네이티브 앱입니다.** 저장소는 Pranav Hari를 저작권자로 표시합니다.',
          '회의에는 화자 구분, 선택형 실시간 자막, Markdown·PDF 내보내기가 있고 음성 파일도 가져올 수 있습니다. 함께 제공되는 명령줄 도구로 코딩 에이전트가 전사본을 읽고, ChatGPT·Codex 플러그인도 있습니다.',
          'Parakeet, Whisper, Qwen3 ASR, Cohere Transcribe, 인도 22개 언어용 Bodhan 모델을 고를 수 있습니다. 화면 기록 검색 같은 실험 기능은 켜기 전까지 꺼져 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 방법',
        content: ['**릴리스 페이지의 디스크 이미지를 받거나 Homebrew로 설치합니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'Mac(Apple Silicon)',
            '받는 방법': '[Muesli .dmg](https://github.com/Muesli-HQ/muesli/releases), macOS 14.2 이상',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': '`brew install --cask muesli`',
          },
          {
            '항목': '가격',
            '받는 방법': '무료, MIT 라이선스',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[muesli.works](https://muesli.works)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[muesli.works/privacy](https://muesli.works/privacy)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/Muesli-HQ/muesli](https://github.com/Muesli-HQ/muesli)',
          },
        ],
        note: '앱이 손상되었다는 macOS 메시지는 공식 도움말에서 다룹니다. 개인정보 보호 및 보안에서 "확인 없이 열기"를 선택합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**처리방침은 녹음과 전사본이 기본적으로 로컬 저장소에 남는다고 밝힙니다.** 선택형 OpenAI, OpenRouter, ChatGPT 요약은 전사본을 받으며 Google 캘린더 접근은 읽기 전용입니다.',
          '모델 다운로드와 업데이트 확인에는 네트워크를 씁니다. 호스팅 에이전트와 공유한 글은 해당 업체로 갑니다.',
          '익명 통계에는 앱·OS 버전, 기기 모델, 기능 상태, 오류 분류가 포함될 수 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**받아쓰기를 자주 하는 Mac 사용자** 중 구독 없는 로컬 전사를 원하는 분.',
          '**통화 메모를 하는 분** 중 참석자에게 알린 뒤 봇 초대를 원치 않는 경우.',
          '**Intel Mac, Windows, Linux에는 맞지 않습니다.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[FluidVoice](/ko/power-local-llm/fluidvoice-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '명령 모드가 있는 받아쓰기 앱, 최신 버전은 회의 전사도 지원',
          },
          {
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '유료 / GPL-3.0',
            '주요 차이': '받아쓰기 앱, 빌드 버전은 라이선스 판매',
          },
          {
            '앱': '[Meetily](/ko/power-local-llm/meetily-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': 'Mac·Windows·Linux용 회의 도우미',
          },
        ],
        note: '가격과 라이선스는 판본마다 다르므로 각 프로젝트를 확인하십시오. 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델로 회의를 요약할 수 있습니까?',
            a: '가능합니다. Mac의 Ollama나 LM Studio로 전사본을 보낼 수 있습니다.',
          },
          {
            q: '영상도 녹화합니까?',
            a: '선택 사항으로 지정한 창이나 화면을 회의 음성과 함께 기록해 로컬에서 재생합니다.',
          },
          {
            q: 'Claude Code나 Codex가 회의를 읽을 수 있습니까?',
            a: '로컬 셸 권한이 있으면 포함된 muesli-cli를 사용하며, 공유한 글은 해당 업체에 전달됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '받아쓰기와 회의 메모를 무료의 로컬 우선 앱 하나로 원하는 Apple Silicon Mac 사용자에게 Muesli는 유력한 후보입니다. 사용 데이터를 보내고 싶지 않다면 통계를 끄고, 어떤 기능이 외부 업체를 호출하는지 확인하며, 녹음 전에 동의를 받으십시오. 정확도와 속도는 프로젝트의 주장입니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 사이트](https://muesli.works)',
          '[개인정보 처리방침](https://muesli.works/privacy)',
          '[서비스 약관](https://muesli.works/terms)',
          '[GitHub 저장소](https://github.com/Muesli-HQ/muesli)',
          '[0.8.8 릴리스](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.8)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[FluidVoice 리뷰](/ko/power-local-llm/fluidvoice-review)',
          '[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review)',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
